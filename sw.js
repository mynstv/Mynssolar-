const C='myns-v1';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN='https://cdn.tailwindcss.com/3.4.17';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);try{await c.put(CDN,await fetch(CDN,{mode:'no-cors'}))}catch{}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
