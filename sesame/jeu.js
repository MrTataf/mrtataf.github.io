// Sésame — déroulement du jeu, menus, sauvegarde, classement
import * as M from './moteur.js';
import { MONDES } from './decor.js';
import { FAMILLES, BUTS, hasard } from './enigmes.js';
import { PORTES } from './niveaux.js';
import * as S from './son.js';
const VERSION = '1.3';
// Classement en ligne (Supabase). Mettre '' à la place de l'adresse pour tout couper : le bouton disparaît, le jeu marche pareil.
const EN_LIGNE = 'https://wnslwzysltikdmxxqmop.supabase.co', CLE = 'sb_publishable_b_wloQIHDCDBTA2A9OcyAQ_OUZ92kP6';
const $ = s => document.querySelector(s), attendre = M.attendre, ETOILE = '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/></svg>';
let sv = { faits: {}, vus: {}, muet: false, nom: '', code: '' }; try { sv = { ...sv, ...JSON.parse(localStorage.sesame || '{}') }; } catch (e) { } const garde = () => { try { localStorage.sesame = JSON.stringify(sv); } catch (e) { } };
const suivante = () => { for (let i = 0; i < PORTES.length; i++) if (!sv.faits[i]) return i; return PORTES.length - 1; }, ouverte = i => i <= suivante() || sv.faits[i];
let n = 0, etape = 0, partie = 0, P = null, E = null, aides = 0, coups = 0, dernier = 0, libre = false, ici = '', neuve = false, chercher = () => { };

const voile = async (v, d = .35, c) => { const e = $('#voile'); if (c) e.style.setProperty('--v', c); const a = +e.style.opacity || (e.style.opacity === '' ? 1 : 0); await M.anime(d, k => e.style.opacity = a + (v - a) * k, 'lin'); };
const ecran = id => { ici = id; for (const e of ['accueil', 'carte', 'top', 'autres', 'boite', 'fin']) $('#' + e).classList.toggle('off', e !== id); $('#hud').classList.toggle('off', id !== 'jeu'); M.autorise.oui = id === 'jeu'; };
const hex = c => '#' + new M.T.Color(c).getHexString();
function decor(k) { M.changerMonde(k); document.documentElement.style.setProperty('--l', hex(MONDES[k].lueur)); S.musique(MONDES[k]); }

/* ---------- une porte ---------- */
const etapes = i => PORTES[i].sceaux || [PORTES[i]];
async function porte(i, o = {}) {
  const moi = ++partie; ici = 'jeu'; n = i; etape = 0; aides = 0; libre = false; const k = i / 10 | 0; cacheMain(); $('#but').classList.remove('on'); $('#sceaux').replaceChildren();
  if (+($('#voile').style.opacity || 1) < 1) await voile(1, .35, o.eclair ? hex(new M.T.Color(MONDES[(i ? i - 1 : 0) / 10 | 0].lueur).lerp(new M.T.Color(0xffffff), .6)) : '#0b070c'); if (moi !== partie) return;
  M.finPlateau(); decor(k); M.nuit(false, .01); M.numero(i + 1); M.fermer(); M.remettre(); ecran('jeu'); $('#hud').classList.add('off');
  const T = etapes(i).length; if (T > 1) $('#sceaux').replaceChildren(...Array.from({ length: T }, () => document.createElement('b')));
  const nv = o.monde || (i % 10 === 0 && !sv.faits[i]); poser(); P.g.scale.setScalar(.001); const arr = M.arriver(nv); voile(0, .7);
  if (nv) { S.son('monde'); const m = $('#monde'); m.children[0].textContent = 'Monde ' + (k + 1); m.children[1].textContent = MONDES[k].nom; attendre(.4).then(() => { if (moi === partie) m.classList.remove('off'); return attendre(1.7); }).then(() => m.classList.add('off')); await attendre(1.5); }
  if (moi !== partie) return; await attendre(.35); await M.anime(.6, q => P.g.scale.setScalar(Math.max(.001, q)), 'ret'); await arr; if (moi !== partie) return; pret();
}
function poser() {
  P = M.creerPlateau(); const [f, p] = etapes(n)[etape], g = P; P.famille = f; P.gagne = () => { if (g.fini || g !== P) return; g.fini = true; reussi(g); }; P.auDoigt = () => { dernier = performance.now(); cacheMain(); $('#aide').classList.remove('appel'); };
  E = FAMILLES[f](P, p, hasard(n * 17 + etape * 7 + 3)); M.activer(E); $('#raz').style.display = E.raz ? '' : 'none';
}
function pret() { libre = true; $('#hud').classList.remove('off'); const f = P.famille; $('#but').textContent = BUTS[f]; $('#but').classList.add('on'); dernier = performance.now(); if (!sv.vus[f]) montrer(); }
async function reussi(g) {
  const moi = partie; libre = false; cacheMain(); sv.vus[g.famille] = 1; garde(); $('#aide').classList.remove('appel'); await attendre(.45); if (moi !== partie) return; const noir = etapes(n)[etape][1].noir; if (noir) M.nuit(false, .7);
  const T = etapes(n).length; if (T > 1) $('#sceaux').children[etape].classList.add('on');
  if (etape < T - 1) { S.son('sceau'); await attendre(.55); if (moi !== partie) return; const v = P.g; await M.anime(.32, k => v.rotation.y = k * Math.PI / 2, 'in'); if (moi !== partie) return; M.finPlateau(); etape++; poser(); P.g.rotation.y = -Math.PI / 2; const w = P.g; await M.anime(.4, k => w.rotation.y = -Math.PI / 2 * (1 - k), 'out'); if (moi === partie) pret(); return; }
  $('#hud').classList.add('off'); $('#but').classList.remove('on'); const premier = !sv.faits[n]; sv.faits[n] = Math.max(sv.faits[n] || 0, aides ? 1 : 2); garde(); if (premier || !aides) envoyer(); S.son('gagne'); navigator.vibrate?.(60); await attendre(.75); if (moi !== partie) return;
  await Promise.all([M.ouvrir((n + (n / 10 | 0)) % 3), attendre(2.4).then(() => moi === partie && voile(1, .75, hex(new M.T.Color(MONDES[n / 10 | 0].lueur).lerp(new M.T.Color(0xffffff), .6))))]); if (moi !== partie) return;
  if (n === PORTES.length - 1 && premier) { M.finPlateau(); M.fermer(); M.remettre(); M.camera.d = 1.7; M.camera.cy = .35; ecran('fin'); S.son('monde'); return voile(0, .9); }
  if (n === PORTES.length - 1) return accueil(); porte(n + 1, { eclair: 1 });
}

/* ---------- la main qui montre ---------- */
let geste = 0; const main = $('#main'), cacheMain = () => { geste++; main.style.opacity = 0; };
async function montrer() {
  const g = ++geste; while (E.pret && !E.pret()) { await attendre(.1); if (g !== geste) return; } const d = E.demo?.(); if (!d) return; const q = p => { const [x, y] = M.surEcran(p[0], p[1]); main.style.transform = `translate(${x}px,${y}px)`; }; await attendre(.5);
  for (let t = 0; t < 3 && g === geste; t++) { const f = v => M.anime(.22, k => { if (g === geste) main.style.opacity = v ? k : 1 - k; }, 'lin'), clic = () => M.anime(.35, k => { if (g === geste) main.firstElementChild.style.transform = `scale(${1 - .22 * Math.sin(k * Math.PI)})`; }, 'lin');
    q(d[0]); await f(1); if (d.length === 1 || d[1] === null) await clic(); for (let i = 1; i < d.length && g === geste; i++) { if (!d[i]) continue; const a = d[i - 1] || d[i - 2], b = d[i]; await M.anime(d[i - 1] ? .38 : .5, k => { if (g === geste) q([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); }); if (!d[i - 1]) await clic(); } if (g !== geste) return; await f(0); await attendre(.5); }
}
setInterval(() => { if (ici === 'jeu' && libre && performance.now() - dernier > 45000) $('#aide').classList.add('appel'); }, 3000);

/* ---------- boutons ---------- */
const clic = (s, f) => $(s).addEventListener('click', e => { S.demarrer(); S.son('tap'); f(e); });
clic('#jouer', () => porte(suivante(), { monde: suivante() % 10 === 0 })); clic('#bcarte', () => carte()); clic('#men', () => { partie++; cacheMain(); carte(); }); clic('#btop', () => classement());
clic('#raz', () => { if (libre) { P.auDoigt(); E.raz?.(); } }); clic('#aide', () => { if (!libre) return; cacheMain(); $('#aide').classList.remove('appel'); $('#o2').hidden = !!sv.faits[n + 1] || n === PORTES.length - 1; ecran('boite'); $('#hud').classList.remove('off'); });
clic('#o3', () => ecran('jeu')); clic('#o1', async () => { ecran('jeu'); if (!libre) return; aides++; dernier = performance.now(); S.son('aide'); await attendre(.25); await E.aide(); }); clic('#o2', () => { sv.faits[n] ||= 1; garde(); envoyer(); libre = false; porte(n + 1); }); $('#boite').addEventListener('click', e => { if (e.target.id === 'boite') ecran('jeu'); });
document.querySelectorAll('[data-ret]').forEach(b => b.addEventListener('click', () => { S.son('tap'); accueil(); })); clic('#ffin', () => carte());
const etatSon = () => { $('#bson .w').style.display = sv.muet ? 'none' : ''; $('#bson .x').style.display = sv.muet ? '' : 'none'; S.couper(sv.muet); }; clic('#bson', () => { sv.muet = !sv.muet; garde(); etatSon(); });
async function accueil() { if (neuve) return location.reload(); chercher(); const moi = ++partie; cacheMain(); $('#but').classList.remove('on'); $('#sceaux').replaceChildren(); libre = false; await voile(1, .25, '#0b070c'); if (moi !== partie) return; M.finPlateau(); const s = suivante(); decor(s / 10 | 0); M.nuit(false, .01); M.numero(s + 1); M.fermer(); M.remettre(); M.camera.d = 2.1; M.camera.cy = .7; M.bouger({ d: 1.62, cy: .45 }, 2.5, 'out'); $('#jouer').textContent = Object.keys(sv.faits).length ? 'Porte ' + (s + 1) : 'Jouer'; ecran('accueil'); voile(0, .6); }
function carte() {
  const nb = Object.keys(sv.faits).length, et = Object.values(sv.faits).filter(x => x > 1).length, s = suivante(); $('#tot').innerHTML = `${nb}/${PORTES.length} &nbsp;${ETOILE}${et}`;
  $('#mondes').replaceChildren(...MONDES.map((w, k) => { const d = document.createElement('section'), f = [...Array(10).keys()].filter(i => sv.faits[k * 10 + i]).length; d.className = 'mo' + (ouverte(k * 10) ? '' : ' ferme'); d.style.setProperty('--a', hex(new M.T.Color(w.porte[1]).lerp(new M.T.Color(0), .45))); d.style.setProperty('--z', hex(new M.T.Color(w.brume).lerp(new M.T.Color(w.lueur), .16))); d.innerHTML = `<h3>${w.nom}<small>${f}/10</small></h3><div class="pts"></div>`;
    for (let i = 0; i < 10; i++) { const a = k * 10 + i, b = document.createElement('button'); b.className = 'pt' + (a === s && !sv.faits[a] ? ' act' : sv.faits[a] ? ' ok' : ''); b.disabled = !ouverte(a); b.innerHTML = (sv.faits[a] > 1 ? ETOILE : '') + (a + 1); b.setAttribute('aria-label', 'Porte ' + (a + 1)); b.onclick = () => { S.demarrer(); S.son('tap'); porte(a); }; d.lastChild.append(b); } return d; }));
  ecran('carte'); $('#but').classList.remove('on'); setTimeout(() => $('.pt.act')?.scrollIntoView({ block: 'center' }), 30);
}
addEventListener('popstate', () => { if (ici === 'boite') ecran('jeu'); else if (ici === 'jeu') { partie++; cacheMain(); carte(); } else if (ici !== 'accueil') accueil(); history.pushState(1, ''); }); history.pushState(1, '');
document.addEventListener('visibilitychange', () => S.pause(document.hidden)); addEventListener('pointerdown', () => S.demarrer());

/* ---------- classement ---------- */
const rpc = async (f, b) => { const q = await fetch(`${EN_LIGNE}/rest/v1/rpc/sesame_${f}`, { method: 'POST', headers: { apikey: CLE, 'content-type': 'application/json' }, body: JSON.stringify(b || {}) }); if (!q.ok) throw Error(q.status); return q.json(); };
const recevoir = d => { sv.nom = d.nom; for (const k in d.faits) sv.faits[k] = Math.max(sv.faits[k] || 0, d.faits[k]); garde(); };
async function envoyer() { if (!EN_LIGNE || !sv.code) return; try { const d = await rpc('sync', { p_code: sv.code, p_faits: sv.faits }); if (d.faits) recevoir(d); else if (d.erreur === 'code') { sv.code = sv.nom = ''; garde(); } } catch (e) { } }
const dire = t => $('#msg').textContent = t; let modeCode = false;
async function classement() {
  ecran('top'); dire(''); const ins = !!sv.code; $('#ins').hidden = ins; $('#dejacode').hidden = ins; $('#partir').hidden = !ins; $('#moi').hidden = !ins; if (ins) { $('#moi').innerHTML = 'Ton code pour un autre appareil : <b></b>'; $('#moi b').textContent = sv.code; }
  try { await envoyer(); const l = await rpc('classement'); $('#liste').replaceChildren(...l.map((j, i) => { const li = document.createElement('li'); if (j.nom === sv.nom) li.className = 'moi'; for (const [t, x] of [['b', i + 1], ['span', j.nom], ['em', `${j.portes} portes`], ['em', `★ ${j.etoiles}`]]) { const e = document.createElement(t); e.textContent = x; li.append(e); } return li; })); } catch (e) { dire('Pas de connexion'); }
}
$('#ins').addEventListener('submit', async e => { e.preventDefault(); const v = $('#nom').value.trim(); if (!v) return; dire(''); try { if (modeCode) { const d = await rpc('sync', { p_code: v, p_faits: sv.faits }); if (d.erreur) return dire('Code inconnu'); sv.code = v.toUpperCase().replace(/[^A-Z0-9]/g, ''); recevoir(d); } else { const d = await rpc('creer', { p_nom: v }); if (d.erreur) return dire({ pris: 'Ce pseudo est déjà pris', nom: 'De 2 à 14 lettres' }[d.erreur] || 'Réessaie plus tard'); sv.code = d.code; sv.nom = d.nom; garde(); } document.activeElement?.blur(); classement(); } catch (x) { dire('Pas de connexion'); } });
clic('#dejacode', () => { modeCode = !modeCode; $('#nom').value = ''; $('#nom').placeholder = modeCode ? 'Ton code' : 'Ton pseudo'; $('#dejacode').textContent = modeCode ? 'Choisir un pseudo' : 'J’ai déjà un code'; });
let sur = 0; clic('#partir', async () => { const b = $('#partir'); if (Date.now() - sur > 3000) { sur = Date.now(); b.textContent = 'Vraiment ?'; setTimeout(() => b.textContent = 'Me retirer', 3000); return; } try { await rpc('supprimer', { p_code: sv.code }); sv.code = sv.nom = ''; garde(); classement(); } catch (e) { dire('Pas de connexion'); } }); if (!EN_LIGNE) $('#btop').hidden = true;

/* ---------- autres jeux (liste commune à tous les jeux : dossier jeux du dépôt) ---------- */
clic('#baut', async () => {
  ecran('autres'); const o = $('#aliste'); if (o.querySelector('a')) return; o.textContent = '';
  try { const l = await (await fetch('../jeux/liste.json')).json(); o.replaceChildren(...l.filter(j => !['sesame', 'bong', 'pas-de-pitie', 'duel-du-jour', 'rien-ne-marette'].includes(j.id)).map(j => { const a = document.createElement('a'), i = new Image(800, 420), b = document.createElement('b'), t = document.createElement('i'); a.href = `https://mrtataf.github.io/${j.id}/`; i.loading = 'lazy'; i.alt = ''; i.src = `../jeux/${j.id}.jpg`; b.textContent = j.nom; t.textContent = j.mot; a.append(i, b, t); return a; })); } catch (e) { o.textContent = 'Pas de connexion'; }
});

/* ---------- départ ---------- */
// plein écran dès le premier appui sur un téléphone (cache la barre du haut)
if (matchMedia('(pointer:coarse)').matches) addEventListener('click', e => { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen && !e.target.closest('a,input')) d.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }); });
$('#ver').textContent = 'V' + VERSION; etatSon();
await Promise.all([document.fonts.load('400 170px Federo'), document.fonts.load('600 150px Jost')]).catch(() => { }); let ok3d = true; try { M.lancer($('#c')); accueil(); } catch (e) { ok3d = false; const v = $('#voile'); v.style.cssText = 'background:#140d12;display:grid;place-items:center;padding:30px;text-align:center;font-size:20px'; v.textContent = 'La 3D est désactivée sur ce navigateur'; }
// une nouvelle version s'installe toute seule au passage par l'accueil (à chaque mise en ligne : changer le numéro dans sw.js)
if ('serviceWorker' in navigator) { const w = navigator.serviceWorker; let avant = !!w.controller; w.addEventListener('controllerchange', () => { if (!avant) { avant = true; return; } neuve = true; if (ici === 'accueil') location.reload(); }); w.register('sw.js').then(r => { chercher = () => r.update().catch(() => { }); document.addEventListener('visibilitychange', () => { if (!document.hidden) chercher(); }); }).catch(() => { }); }
if (ok3d && location.hash === '#test') window.JEU = { M, porte, sv, get P() { return P; }, get E() { return E; }, get libre() { return libre; }, get n() { return n; }, get etape() { return etape; }, etapes, PORTES };
