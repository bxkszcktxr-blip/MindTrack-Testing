const CACHE = 'mindtrack-demo-build25';
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url =>
      new Request(url, { cache: 'reload' })
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      key.startsWith('mindtrack-demo-') &&
      key !== CACHE
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const r = event.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return;
  if (!r.url.startsWith(self.registration.scope)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(r, { cache: 'no-cache' });
      if (response.ok) {
        const key = r.mode === 'navigate'
          ? './index.html' : r;
        await cache.put(key, response.clone());
      }
      return response;
    } catch {
      const hit = await cache.match(
        r.mode === 'navigate' ? './index.html' : r
      );
      return hit || Response.error();
    }
  })());
});
