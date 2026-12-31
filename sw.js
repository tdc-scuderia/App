// Riceve le notifiche e, toccandole, apre la pagina. Non conserva nessun dato.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* si mostra comunque qualcosa: un avviso ricevuto non può restare muto */ }
  e.waitUntil(self.registration.showNotification(d.t || 'Terra dei Cavalieri', { body: d.b || '', icon: 'icona-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
