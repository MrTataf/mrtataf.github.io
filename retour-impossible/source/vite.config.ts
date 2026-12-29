import { defineConfig, Plugin } from 'vite';
import { createHash } from 'crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'fs';
/** Écrit le service worker : tout le jeu en cache dès la première visite, donc jouable hors connexion. */
const offline = (): Plugin => ({ name: 'offline', apply: 'build', closeBundle() {
  const files: string[] = [], walk = (d: string) => readdirSync('dist' + d).forEach(f => { const p = d + '/' + f; if (statSync('dist' + p).isDirectory()) walk(p); else if (!/partage|sw\.js|icon-(512|mask)/.test(f)) files.push(p.slice(1)) }); walk('');
  const v = createHash('sha1').update(files.map(f => f + readFileSync('dist/' + f).toString('base64')).join()).digest('hex').slice(0, 10);
  writeFileSync('dist/sw.js', `const C="retour-impossible-${v}",F=${JSON.stringify(['./', ...files])};
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("retour-impossible-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!u.href.startsWith(registration.scope))return;const page=e.request.mode==="navigate";e.respondWith(caches.open(C).then(async c=>{if(page){const ici=await c.match("./");try{return await Promise.race([fetch(e.request,{cache:"no-cache"}),...(ici?[new Promise((_,n)=>setTimeout(n,2500))]:[])])}catch{return ici||fetch(e.request)}}return(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)}))});
`);
} });
export default defineConfig({ base: './', plugins: [offline()], build: { target: 'es2021', chunkSizeWarningLimit: 900, assetsDir: 'f', modulePreload: { polyfill: false } }, worker: { format: 'es' } });
