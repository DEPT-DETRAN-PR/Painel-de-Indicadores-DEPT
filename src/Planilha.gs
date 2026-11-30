// Estrutura da planilha, leitura e gravação do catálogo de painéis.

/** Cria o que falta (abas, pasta dos prints, painéis iniciais). Pode rodar de novo sem apagar nada. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const paineis = criarAba_(ss, ABA_PAINEIS, COLUNAS_PAINEIS);
  const validar = (nomeCol, lista) => paineis
    .getRange(2, COLUNAS_PAINEIS.indexOf(nomeCol) + 1, paineis.getMaxRows() - 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(lista).build());
  validar('Status', STATUS);
  validar('Divisão', DIVISOES);

  const divisoes = criarAba_(ss, ABA_DIVISOES, ['Sigla', 'Cor']);
  if (divisoes.getLastRow() === 1) {
    const linhas = DIVISOES.map(s => [s, CORES_INICIAIS[s]]);
    divisoes.getRange(2, 1, linhas.length, 2).setValues(linhas);
  }

  const admins = criarAba_(ss, ABA_ADMINS, ['Email']);
  if (admins.getLastRow() === 1) {
    admins.appendRow([Session.getEffectiveUser().getEmail()]);
  }

  pastaPrints_();

  if (paineis.getLastRow() === 1) {
    PAINEIS_INICIAIS.forEach(p => gravarPainel_({ ...p, responsavel: '', status: 'Ativo', print: '' }));
  }
}

function criarAba_(ss, nome, cabecalho) {
  let aba = ss.getSheetByName(nome);
  if (!aba) aba = ss.insertSheet(nome);
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, cabecalho.length).setValues([cabecalho]).setFontWeight('bold');
    aba.setFrozenRows(1);
  }
  return aba;
}

function aba_(nome) {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nome);
}

/** Pasta dos prints, na mesma pasta da planilha. Cria na primeira vez. */
function pastaPrints_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty(PROP_PASTA_PRINTS);
  if (id) return DriveApp.getFolderById(id);

  const arquivo = DriveApp.getFileById(SpreadsheetApp.getActiveSpreadsheet().getId());
  const pai = arquivo.getParents().hasNext() ? arquivo.getParents().next() : DriveApp.getRootFolder();
  const pasta = pai.createFolder(NOME_PASTA_PRINTS);
  props.setProperty(PROP_PASTA_PRINTS, pasta.getId());
  return pasta;
}

function lerPaineis() {
  const [cab, ...linhas] = aba_(ABA_PAINEIS).getDataRange().getValues();
  const col = nome => cab.indexOf(nome);
  return linhas
    .filter(l => l[col('ID')])
    .map(l => ({
      id: l[col('ID')],
      nome: l[col('Painel')],
      descricao: l[col('Descrição')],
      tema: l[col('Tema')],
      url: l[col('URL')],
      divisao: l[col('Divisão')],
      responsavel: l[col('Responsável')],
      status: l[col('Status')],
      print: l[col('Print')],
    }));
}

function lerDivisoes() {
  const [, ...linhas] = aba_(ABA_DIVISOES).getDataRange().getValues();
  return linhas.filter(l => l[0]).map(l => ({ sigla: l[0], cor: l[1] }));
}

/**
 * Cria (sem id) ou atualiza (com id) um painel. Devolve o id.
 * imagem: { dados (base64), tipo } quando o admin escolheu um print novo.
 * O print só muda por aqui: o id do arquivo nunca vem da tela.
 */
function salvarPainel(p, imagem) {
  exigirAdmin_();
  validarPainel_(p);

  const atual = p.id ? lerPaineis().find(x => x.id === p.id) : null;
  if (p.id && !atual) throw new Error('Painel não encontrado.');
  let print = atual ? atual.print : '';

  if (imagem) {
    const novo = salvarPrint_(imagem, p.nome);
    if (print) {
      // O antigo vai para a lixeira do Drive (dá para recuperar por 30 dias).
      try { DriveApp.getFileById(print).setTrashed(true); } catch (e) { /* já não existia */ }
    }
    print = novo;
  }
  return gravarPainel_({ ...p, print });
}

function salvarPrint_(imagem, nome) {
  if (!/^image\/(webp|jpeg|png)$/.test(imagem.tipo || '')) throw new Error('O print precisa ser uma imagem.');
  const bytes = Utilities.base64Decode(imagem.dados);
  if (bytes.length > TAMANHO_MAX_PRINT) throw new Error('Imagem grande demais. Tente um print menor.');
  const extensao = imagem.tipo.split('/')[1].replace('jpeg', 'jpg');
  const blob = Utilities.newBlob(bytes, imagem.tipo, `${nome.trim()}.${extensao}`);
  return pastaPrints_().createFile(blob).getId();
}

function gravarPainel_(p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const aba = aba_(ABA_PAINEIS);
    let linha = aba.getLastRow() + 1;
    if (p.id) {
      const ids = aba.getRange(1, 1, aba.getLastRow()).getValues().flat();
      linha = ids.indexOf(p.id) + 1;
      if (linha < 2) throw new Error('Painel não encontrado.');
    }

    const id = p.id || Utilities.getUuid();
    const valores = [
      id, p.nome.trim(), (p.descricao || '').trim(), (p.tema || '').trim(), p.url.trim(),
      p.divisao, (p.responsavel || '').trim(), p.status, p.print || '',
      new Date(), usuario_(),
    ];
    aba.getRange(linha, 1, 1, valores.length).setValues([valores]);
    return id;
  } finally {
    lock.releaseLock();
  }
}

function validarPainel_(p) {
  if (!p.nome || !p.nome.trim()) throw new Error('Informe o nome do painel.');
  if (!/^https:\/\//.test((p.url || '').trim())) throw new Error('A URL precisa começar com https://');
  if (!STATUS.includes(p.status)) throw new Error('Status inválido.');
  if (!DIVISOES.includes(p.divisao)) throw new Error('Escolha a divisão.');
}
