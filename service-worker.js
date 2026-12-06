const CACHE = 'mindtrack-demo-build19';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
 const r=event.request; if(r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
 if(r.mode === 'navigate') { event.respondWith(fetch(r).catch(() => caches.open(CACHE).then(c => c.match('./index.html')))); return; }
 if(ASSETS.some(a => new URL(a,self.registration.scope).href === r.url)) event.respondWith(caches.open(CACHE).then(c => c.match(r)).then(hit => hit || fetch(r)));
});
