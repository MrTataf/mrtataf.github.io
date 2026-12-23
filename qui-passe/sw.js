const V = 'qp-2', F = ['./', 'style.css', 'app.js', 'visages.js', 'exemple.js', 'chiffres.woff2', 'texte.woff2', 'icon-192.png', 'manifest.json', 'admin.html', 'admin.css', 'admin.js', 'qr.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('qp-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// réseau d'abord, copie gardée si pas de connexion
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch { } e.waitUntil(self.registration.showNotification(d.titre || 'Qui passe ?', { body: d.corps || '', icon: 'icon-192.png', badge: 'badge.png', lang: 'fr', data: { lien: d.lien || './' } })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => { const lien = e.notification.data?.lien || './', adm = lien.includes('admin'), c = l.find(x => x.url.startsWith(self.registration.scope) && x.url.includes('admin.html') === adm); return c ? c.focus() : self.clients.openWindow(lien); })); });
