// Testes. Rodar pelo editor do Apps Script e conferir o log.

/** Mostra o que o portal enxerga na planilha hoje. */
function testarPlanilha() {
  Logger.log(`Usuário: ${usuario_()} | admin: ${ehAdmin()}`);
  Logger.log(`Pasta dos prints: ${pastaPrints_().getUrl()}`);
  Logger.log(`Divisões: ${lerDivisoes().map(d => d.sigla).join(', ')}`);
  lerPaineis().forEach(p => Logger.log(`[${p.divisao}] ${p.nome} (${p.status})`));
}
