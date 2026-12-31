// Jeu entièrement jouable hors ligne. Une nouvelle version s'installe en silence ; la page ne se recharge qu'à l'accueil.
const C = 'absorb-df7fb337db', F = ["./","index.html","style.css","jeu.js","ouvrier.js","texte.woff2","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('absorb-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return; e.respondWith(caches.match(e.request, { ignoreSearch: true, cacheName: C }).then(r => r || fetch(e.request))) });
