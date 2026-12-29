// Fonctionnement sans réseau : la page est gardée sur le téléphone et rafraîchie quand le réseau est là.
const C='mv-controle-v1',F=['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mv-controle-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const r=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x;});
  if(r){e.waitUntil(n.catch(()=>{}));return r;}return n;}));});
