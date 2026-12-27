const C="pizzeria-v1",BASE=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;
e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)))});
