// Opens from the cache at once, refreshes it in the background: an update shows on the next launch.
const CACHE='bright-fire-2',FILES=['./','chart.png','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bright-fire-')&&n!=CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  const key=e.request.mode=='navigate'?'./':e.request;
  const fresh=caches.open(CACHE).then(async c=>{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(key,r.clone());return r});
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(caches.match(key).then(r=>r||fresh));
});
