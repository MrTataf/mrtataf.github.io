const C="nains-v6";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","jeu.js","regles.js","niveaux.js","scene.js","modeles.js","son.js","voix.mp3","three.js","titre.woff2","texte.woff2","manifest.json","icon-192.png"].map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("nains-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  const fixe=/three\.js|woff2|icon|voix/.test(u.pathname),net=()=>fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
  e.respondWith(fixe?caches.match(e.request).then(r=>r||net()):net().catch(()=>caches.match(e.request)))});
