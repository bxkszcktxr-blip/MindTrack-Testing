importScripts('./coloring-pages.js?v=3.0.33');
const CACHE='mindtrack-3.0.33';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./coloring-pages.js?v=3.0.33',...self.MINDTRACK_COLORING_PAGES.flatMap(page=>['./'+page.artwork,'./'+page.map])];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(e.request);
      if(response.ok)await cache.put(e.request,response.clone());
      return response;
    }catch(err){
      return await cache.match(e.request)||(e.request.mode==='navigate'?await cache.match('./index.html'):null)||Response.error();
    }
  })());
});
