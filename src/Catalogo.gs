// Regra dos cards: cada painel aparece no card da sua divisão.

/** Cards na ordem da aba Divisoes, só os que têm painel visível. */
function montarCatalogo(paineis = lerPaineis()) {
  return agrupar_(paineis, lerDivisoes());
}

function agrupar_(paineis, divisoes) {
  const visiveis = paineis.filter(p => STATUS_VISIVEIS.includes(p.status));
  return divisoes
    .map(d => ({
      sigla: d.sigla,
      cor: d.cor,
      paineis: visiveis
        .filter(p => p.divisao === d.sigla)
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    }))
    .filter(c => c.paineis.length);
}

/** Prints dos painéis visíveis em data URI, pedidos pela tela depois de abrir. */
function carregarPrints() {
  const prints = {};
  lerPaineis()
    .filter(p => p.print && STATUS_VISIVEIS.includes(p.status))
    .forEach(p => {
      try {
        const blob = DriveApp.getFileById(p.print).getBlob();
        prints[p.id] = `data:${blob.getContentType()};base64,${Utilities.base64Encode(blob.getBytes())}`;
      } catch (e) {
        // Arquivo apagado ou sem acesso: o card fica com a capa padrão.
      }
    });
  return prints;
}
