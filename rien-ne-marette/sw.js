/* Rien ne Marette : petit service worker pour que l'appli s'installe et s'ouvre même sans réseau.
   La page est toujours chargée en ligne d'abord (pour recevoir les mises à jour), la copie sert seulement hors connexion.
   Les scores (Supabase) ne passent jamais par le cache. */
const CACHE='rnm-v6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  /* la page elle-même est toujours revérifiée auprès du serveur (pas de vieille copie gardée 10 minutes) */
  const nav=e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  e.respondWith((nav?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request)).then(r=>{if(r.status===200){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});

/* rappel du soir (envoyé par le serveur, au plus une fois par jour) */
/* accusé de réception : dit au serveur si la notification a bien été affichée (pour dépanner) */
const ACK=(ok,err)=>self.registration.pushManager.getSubscription().then(s=>fetch('https://wnslwzysltikdmxxqmop.supabase.co/rest/v1/rpc/duel_push_ack',{method:'POST',headers:{apikey:'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6','Content-Type':'application/json'},body:JSON.stringify({p_ep:s?s.endpoint.slice(-60):'?',p_ok:ok,p_err:err||null})})).catch(()=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){}
  e.waitUntil(self.registration.showNotification(d.titre||'Rien ne Marette !',{body:d.texte||'Le défi du jour t\'attend.',icon:'icon-192.png',badge:'badge.png',tag:'rappel',renotify:false})
    .then(()=>ACK(true,(self.Notification&&Notification.permission)||''),err=>ACK(false,String(err&&err.message||err))))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws)if('focus'in w)return w.focus();return clients.openWindow('./')}))});
