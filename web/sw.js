// La app se ha mudado: se quita la caché antigua para que siempre salga el aviso. No toca los datos guardados.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.registration.unregister())));
