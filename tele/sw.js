// Notificação do painel do entregador: tocar abre o painel; "Aceitar" aceita a entrega sem abrir.
self.addEventListener('notificationclick', e => {
  const d = e.notification.data || {};
  e.notification.close();
  if (e.action === 'aceitar') {
    e.waitUntil(fetch(d.api + '?f=aceitar&a=' + encodeURIComponent(JSON.stringify([d.cod, d.ct, d.ent || '']))));
    return;
  }
  e.waitUntil(clients.matchAll({ type: 'window' }).then(cs => {
    const aberto = cs.find(x => x.url === d.url);
    return aberto ? aberto.focus() : clients.openWindow(d.url);
  }));
});
