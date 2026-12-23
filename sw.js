const C='myns-v2';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN='https://cdn.tailwindcss.com/3.4.17';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);for(const u of [CDN,'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js','https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js']){try{await c.put(u,await fetch(u,{mode:'no-cors'}))}catch{}}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
