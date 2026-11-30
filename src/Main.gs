// Entrada do web app.

function doGet() {
  const tela = HtmlService.createTemplateFromFile('Index');
  // "<" escapado para nenhum texto cadastrado fechar a tag <script> da página.
  tela.dados = JSON.stringify(dadosDaTela_()).replace(/</g, '\\u003c');
  return tela.evaluate()
    .setTitle('Portal de Indicadores')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Tudo que a página precisa. A lista completa (com os fora do ar) só vai para admin. */
function dadosDaTela_() {
  const admin = ehAdmin();
  const paineis = lerPaineis();
  return {
    cards: montarCatalogo(paineis),
    divisoes: DIVISOES,
    admin: admin,
    todos: admin ? paineis : [],
  };
}

/** Chamado pela tela de gerenciamento. Grava e devolve os dados atualizados. */
function salvarPeloPortal(p, imagem) {
  salvarPainel(p, imagem || null);
  return dadosDaTela_();
}
