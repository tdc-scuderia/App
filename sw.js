// Riceve le notifiche e, toccandole, apre la pagina. Non conserva nessun dato.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* si mostra comunque qualcosa: un avviso ricevuto non può restare muto */ }
  // il saluto apre il testo: il titolo resta vuoto, perché il nome del maneggio lo mette già il telefono
  const saluto = d.t && !/[.!?,:]$/.test(d.t) ? d.t + '!' : d.t;
  const testo = [saluto, d.b].filter(Boolean).join(' ');
  e.waitUntil(self.registration.showNotification(testo ? '' : 'Terra dei Cavalieri', { body: testo, icon: 'icona-192.png' }));
});
// una versione nuova vale subito, senza aspettare che la pagina venga chiusa
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
