const C='paperscan-v8-cun-wifi',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('paperscan-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok){const y=r.clone();caches.open(C).then(c=>c.put(q.url,y))}return r}).catch(()=>caches.match(q.url,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
