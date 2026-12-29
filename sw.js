/* E-101 OKAY çevrimdışı çalışma. Büyük dosyayı sayfanın kendisi 'e101okay-veri' içinde saklar. */
const S='e101okay-3967713e', L=['./','index.html','manifest.webmanifest','simge-192.png','simge-512.png','simge-512-dolu.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(S).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('e101okay-')&&x!==S&&x!=='e101okay-veri').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.url.includes('masa-')) return;
  e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,3000))]).then(y=>{ if(y.ok){ const k=y.clone(); caches.open(S).then(c=>c.put(r,k)); } return y; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(y=>y||(r.mode==='navigate'?caches.match('index.html'):Response.error())))); });
