// Quem está usando o portal e quem pode cadastrar.

function usuario_() {
  return Session.getActiveUser().getEmail().toLowerCase();
}

function ehAdmin() {
  const emails = aba_(ABA_ADMINS).getDataRange().getValues().slice(1).flat()
    .map(e => String(e).trim().toLowerCase())
    .filter(Boolean);
  return emails.includes(usuario_());
}

function exigirAdmin_() {
  if (!ehAdmin()) throw new Error('Você não tem permissão para cadastrar painéis.');
}
