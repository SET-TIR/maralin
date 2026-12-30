const cacheName='maralin-atlas-32ef43410a9e';
const base=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 const response=await fetch(base,{cache:'reload'});
 if(!response.ok||response.redirected)throw Error('Загрузка атласа');
 await cache.put(base,response); await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==cacheName&&key.startsWith('maralin-atlas-'))await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||e.request.mode!=='navigate')return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin||![new URL(base).pathname,new URL('index.html',base).pathname].includes(url.pathname))return;
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName);
  const old=await cache.match(base);
  if(old)return old;
  return fetch(e.request);
 })());
});
