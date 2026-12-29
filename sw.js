// Sparar appen i telefonen så att den går att starta utan internet.
const CACHE='fma-app';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
'barlow-latin-400-normal.woff2','barlow-latin-600-normal.woff2','barlow-condensed-latin-600-normal.woff2','barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Visar den sparade kopian direkt och hämtar en eventuell ny version i bakgrunden.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const cached=caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}));
const fresh=fetch(r,{cache:'no-cache'}).then(async res=>{if(res.ok)await(await caches.open(CACHE)).put(r,res.clone());return res});
e.respondWith(cached.then(hit=>hit||fresh));
e.waitUntil(fresh.catch(()=>{}))});
