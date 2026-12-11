// Altura 120 se ha mudado a https://medirdesdeelaire.com/altura-120/app/
// Este service worker borra la caché antigua, se da de baja y recarga la página, que redirige a la nueva dirección.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
  })());
});
