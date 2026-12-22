// Parte del service worker que muestra el aviso de «Ofrecer por un amigo» (docs/OFRECER.md). La carga sw.js
// (vite.config.ts, workbox.importScripts). El texto llega ya hecho y sin nombres.
self.addEventListener('push', (e) => {
  let texto = '🙏 Hoy te están encomendando a Dios.';
  try {
    const d = e.data && e.data.json();
    if (d && typeof d.texto === 'string' && d.texto) texto = d.texto;
  } catch {
    /* se queda el texto general */
  }
  e.waitUntil(self.registration.showNotification('Traditio', { body: texto, icon: 'icons/icon-192.png', tag: 'ofrecer', lang: 'es' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
      const abierta = l.find((c) => c.url.startsWith(self.registration.scope));
      return abierta ? abierta.focus() : self.clients.openWindow(self.registration.scope);
    }),
  );
});
