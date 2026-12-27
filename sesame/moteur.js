// Sésame — moteur : caméra, rendu, animations, doigts, porte et mécanismes
import * as T from './three.js';
import { MONDES, batirMonde, lueur, SOL } from './decor.js';
import { son } from './son.js';
export { T };
export const borne = (x, a, b) => Math.max(a, Math.min(b, x));
export const COULEURS = [0xff3b46, 0x2f86ff, 0xffc61a, 0x23cf6f, 0xa95cff, 0xff8420, 0x25d8e8, 0xff8fc4];

/* ---------- animations ---------- */
let anims = []; export const vitesse = { x: 1 };
export const courbes = { io: k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, out: k => 1 - (1 - k) ** 3, in: k => k * k * k, ret: k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2, lin: k => k };
export const anime = (d, fn, c = 'io') => new Promise(ok => { anims.push({ t: 0, d: d / vitesse.x, fn, c: courbes[c], ok }); });
export const attendre = d => anime(d, () => 0);
export const vers = (o, but, d = .3, c = 'io') => { const de = {}; for (const k in but) de[k] = o[k]; return anime(d, k => { for (const n in but) o[n] = de[n] + (but[n] - de[n]) * k; }, c); };

/* ---------- rendu ---------- */
let R, scene, cam, comp, bloom, monde, iMonde = -1, pmrem, envs = {}, q = 0, niveauQ = 0, tQ = 0, nQ = 0, canvas;
const vue = { d: 1.7, x: 0, y: 0, cy: .1, tangage: 0 }, but = { x: 0, y: 0 };
export let plateau = null, actif = null;
export function lancer(cv) {
  canvas = cv; R = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05;
  scene = new T.Scene(); cam = new T.PerspectiveCamera(35, 1, .5, 70); pmrem = new T.PMREMGenerator(R);
  const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 }); comp = new T.EffectComposer(R, rt); comp.addPass(new T.RenderPass(scene, cam)); bloom = new T.UnrealBloomPass(new T.Vector2(256, 256), .26, .5, 1.05); comp.addPass(bloom); comp.addPass(new T.OutputPass());
  addEventListener('resize', taille); taille(); entrees(cv); R.setAnimationLoop(image);
}
export function qualite(n) { niveauQ = n; bloom.enabled = n < 3; taille(); }
function taille() { const w = innerWidth, h = innerHeight, pr = Math.min(devicePixelRatio || 1, [2, 1.5, 1.15, 1][niveauQ]); R.setPixelRatio(pr); R.setSize(w, h, false); comp.setPixelRatio(pr); comp.setSize(w, h); bloom.setSize(w * pr / 2, h * pr / 2); cam.aspect = w / h; cam.updateProjectionMatrix(); }
let avant = 0; export const essai = { arret: false };
function image(ms) { let dt = Math.min(.05, (ms - avant) / 1000 || 0); const brut = ms - avant; avant = ms; if (essai.arret) return; pasA(dt); if (!document.hidden && brut < 400) { tQ += brut; if (++nQ >= 80) { const m = tQ / nQ; if (m > 27 && niveauQ < 3 && !essai.fixe) qualite(niveauQ + 1); tQ = nQ = 0; } } }
export function pasA(dt, dessine = true) {
  q += dt; const l = anims; anims = []; for (const a of l) { a.t += dt; const k = Math.min(1, a.t / a.d); a.fn(a.c(k)); if (k < 1) anims.push(a); else a.ok(); }
  monde?.anim.forEach(f => f(q, dt)); actif?.vie?.(q, dt); plateau?.vie.forEach(f => f(q, dt));
  vue.x += (but.x - vue.x) * Math.min(1, dt * 3); vue.y += (but.y - vue.y) * Math.min(1, dt * 3);
  const tg = Math.tan(cam.fov * Math.PI / 360), D = Math.max(3.72 / 2 / (tg * cam.aspect), (cam.aspect > 1 ? 5.7 : 7.7) / 2 / tg) + .3, z = D * vue.d;
  cam.position.set(vue.x * .5 + Math.sin(q * .23) * .1, vue.cy + vue.y * .3 + Math.sin(q * .31) * .06 + (vue.d - 1) * .5, Math.max(z, -1.2)); cam.lookAt(vue.x * .1, vue.cy + vue.tangage, Math.min(0, cam.position.z - 3));
  if (dessine) dessiner();
}
export const dessiner = () => bloom.enabled ? comp.render() : R.render(scene, cam);
export const camera = vue; let voyage = 0;
export const bouger = (but, d, c) => { const v = ++voyage, de = {}; for (const k in but) de[k] = vue[k]; return anime(d, k => { if (v === voyage) for (const n in but) vue[n] = de[n] + (but[n] - de[n]) * k; }, c); };

function ambiance(w) { // reflets propres à chaque monde
  const s = new T.Scene(), c = new T.Color(w.brume), b = new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true })), p = b.geometry.attributes.position, co = []; const haut = new T.Color(w.appoint).multiplyScalar(.55), bas = c.clone().multiplyScalar(.6), t = new T.Color(); for (let i = 0; i < p.count; i++) { t.copy(bas).lerp(haut, borne(p.getY(i) / 40 + .5, 0, 1)); co.push(t.r, t.g, t.b); } b.geometry.setAttribute('color', new T.Float32BufferAttribute(co, 3)); s.add(b);
  const pan = (x, y, z, l, h, k, i) => { const m = new T.Mesh(new T.PlaneGeometry(l, h), new T.MeshBasicMaterial({ color: new T.Color(k).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  pan(6, 10, 9, 7, 5, w.cle, 4.5); pan(-10, 3, 8, 2.5, 9, w.appoint, 3.5); pan(9, -2, 8, 2, 7, w.lueur, 2.2); pan(0, 14, -2, 12, 4, 0xffffff, 2.5); const e = pmrem.fromScene(s, .03).texture; return e;
}
export function changerMonde(k) {
  if (k === iMonde) return; iMonde = k; if (monde) { scene.remove(monde.g); monde.g.traverse(o => { o.geometry?.dispose(); if (o.material && !o.isSprite) { for (const m of [].concat(o.material)) { for (const c of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) m[c]?.dispose(); m.dispose(); } } }); }
  const w = MONDES[k]; monde = batirMonde(k); scene.add(monde.g); scene.background = new T.Color(w.brume).multiplyScalar(.6); scene.fog = new T.Fog(w.brume, 20, 60); scene.environment = envs[k] ||= ambiance(w); scene.environmentIntensity = .75; monde.base = { env: .75, cle: monde.cle.intensity, app: monde.app.intensity };
}
export const leMonde = () => monde;

/* ---------- textes gravés ---------- */
const textes = {};
export function texte(s, couleur = '#fff', police = '600 150px Jost') { const k = s + couleur + police; if (textes[k]) return textes[k]; const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); let p = police; x.font = p; const l = x.measureText(s).width; if (l > 236) x.font = p.replace(/(\d+)px/, (_, n) => (n * 236 / l | 0) + 'px'); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const m = x.measureText('0'); x.fillStyle = couleur; x.fillText(s, 128, 128 + m.actualBoundingBoxAscent / 2); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return textes[k] = t; }
export function etiquette(s, taille, couleur = '#fff', lum = 1, police) { const m = new T.Mesh(new T.PlaneGeometry(taille, taille), new T.MeshBasicMaterial({ map: texte(String(s), couleur, police), transparent: true, depthWrite: false, toneMapped: false })); m.material.color.setScalar(lum); m.renderOrder = 3; m.ecrire = t => { m.material.map = texte(String(t), couleur, police); }; return m; }

/* ---------- formes en relief ---------- */
const FORMES = {
  rond: s => s.absarc(0, 0, .46, 0, Math.PI * 2), carre: s => poly(s, [[-.4, -.4], [.4, -.4], [.4, .4], [-.4, .4]]), triangle: s => poly(s, [[-.48, -.38], [.48, -.38], [0, .46]]), losange: s => poly(s, [[0, -.52], [.4, 0], [0, .52], [-.4, 0]]),
  etoile: s => poly(s, Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .22 : .53; return [Math.cos(a) * r, Math.sin(a) * r - .02]; })), hexa: s => poly(s, Array.from({ length: 6 }, (_, i) => [Math.cos(i * Math.PI / 3) * .49, Math.sin(i * Math.PI / 3) * .49])),
  coeur: s => { s.moveTo(0, -.45); s.bezierCurveTo(-.75, .02, -.45, .55, -.18, .42); s.bezierCurveTo(-.08, .38, 0, .28, 0, .22); s.bezierCurveTo(0, .28, .08, .38, .18, .42); s.bezierCurveTo(.45, .55, .75, .02, 0, -.45); },
  lune: s => { s.absarc(0, 0, .48, .75, Math.PI * 2 - .75, false); s.absarc(.24, 0, .345, Math.PI * 2 - 1.25, 1.25, true); }, goutte: s => { s.moveTo(0, .52); s.bezierCurveTo(.12, .2, .37, .05, .37, -.14); s.absarc(0, -.14, .37, 0, -Math.PI, true); s.bezierCurveTo(-.37, .05, -.12, .2, 0, .52); },
  croix: s => { const a = .16, b = .46; poly(s, [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]]); }, eclair: s => poly(s, [[.1, .52], [-.32, -.06], [-.04, -.06], [-.12, -.52], [.32, .1], [.04, .1]]),
  fleche: s => poly(s, [[0, .5], [.42, .04], [.16, .04], [.16, -.48], [-.16, -.48], [-.16, .04], [-.42, .04]]), feuille: s => { s.moveTo(-.42, -.42); s.bezierCurveTo(-.55, .25, -.05, .5, .45, .45); s.bezierCurveTo(.5, -.1, .2, -.55, -.42, -.42); },
  drapeau: s => poly(s, [[-.34, -.5], [-.2, -.5], [-.2, .02], [.42, .24], [-.2, .5], [-.34, .5]]), virgule: s => { s.moveTo(-.1, .45); s.lineTo(.12, .45); s.lineTo(.12, -.18); s.lineTo(.4, -.18); s.lineTo(.4, -.42); s.lineTo(-.1, -.42); },
};
const poly = (s, p) => p.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y));
export const NOMS = ['triangle', 'rond', 'etoile', 'carre', 'coeur', 'lune', 'losange', 'goutte', 'croix', 'hexa', 'eclair', 'feuille'];
const geos = {};
export function geoForme(n, e = .16) { return geos[n + e] ||= (() => { const s = new T.Shape(); FORMES[n](s); const g = new T.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 4, curveSegments: 18 }); g.translate(0, 0, -e / 2); return g; })(); }

/* ---------- plateau d'une énigme ---------- */
const mats = {};
export const gemme = (c, e = .28) => mats['g' + c + e] ||= new T.MeshStandardMaterial({ color: c, roughness: .14, metalness: .05, emissive: c, emissiveIntensity: e });
export const mat = (c, r = .5, m = 0, plus = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...plus });
export const boite = (l, h, p, r = .04) => new T.RoundedBoxGeometry(l, h, p, 3, Math.min(r, l / 2.01, h / 2.01, p / 2.01));
const PY = -.35, PZ = .1;
export function creerPlateau() {
  const g = new T.Group(), w = monde.w; g.position.set(0, PY, PZ); const contenu = new T.Group(); contenu.position.z = .14; g.add(contenu);
  const socle = new T.Mesh(boite(3.3, 4.3, .14, .07), monde.mm), fond = new T.Mesh(boite(3.08, 4.08, .1, .05), mat(w.plaque, .55, .25)); socle.position.z = .02; fond.position.z = .06; socle.castShadow = socle.receiveShadow = fond.receiveShadow = true; g.add(socle, fond);
  for (const x of [-1, 1]) for (const y of [-1, 1]) { const v = new T.Mesh(new T.SphereGeometry(.07, 16, 10), monde.mm); v.position.set(x * 1.58, y * 2.08, .1); g.add(v); }
  scene.add(g); const P = { g, contenu, vie: [], prises: [], global: null, w, mm: monde.mm, occupe: false, fini: false, gagne: null };
  P.pose = (geo, m, x = 0, y = 0, z = 0, parent = contenu) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  P.groupe = (x = 0, y = 0, z = 0, parent = contenu) => { const o = new T.Group(); o.position.set(x, y, z); parent.add(o); return o; };
  P.prise = (o, h) => { o.userData.prise = h; P.prises.push(o); return o; };
  P.dalle = mat(new T.Color(w.plaque).lerp(new T.Color(0xffffff), .16), .5, .35); P.dalle2 = mat(new T.Color(w.plaque).lerp(new T.Color(0xffffff), .3), .45, .35); P.creux = mat(new T.Color(w.plaque).multiplyScalar(.45), .8);
  P.lum = (c = w.lueur, i = 2) => mat(0x050505, .4, 0, { emissive: c, emissiveIntensity: i });
  P.eteint = () => mat(new T.Color(w.plaque).lerp(new T.Color(0xc4c9d6), .5), .35, .4, { emissive: w.lueur, emissiveIntensity: 0 });
  P.son = son; P.refuse = async o => { son('non'); navigator.vibrate?.(30); const x = o.position.x; await anime(.32, k => o.position.x = x + Math.sin(k * 19) * .06 * (1 - k), 'lin'); o.position.x = x; };
  P.eclat = (x, y, c = w.lueur, n = 10) => { for (let i = 0; i < n; i++) { const s = lueur(c, .16, .9); s.position.set(x, y, .3); contenu.add(s); const a = Math.random() * 6.3, d = .3 + Math.random() * .5; anime(.6, k => { s.position.x = x + Math.cos(a) * d * k; s.position.y = y + Math.sin(a) * d * k; s.material.opacity = .9 * (1 - k); }, 'out').then(() => contenu.remove(s)); } };
  P.detruire = () => { scene.remove(g); }; plateau = P; return P;
}
export const finPlateau = () => { plateau?.detruire(); plateau = null; actif = null; };
export const activer = a => { actif = a; };
export function nuit(oui, d = .8) { const b = monde.base, a = scene.environmentIntensity, l = monde.cle.intensity, p = monde.app.intensity, h = monde.hemi.intensity, fe = monde.g.userData.feu, m = monde, A = oui ? .03 : b.env, L = oui ? 1 : b.cle, Q = oui ? .2 : b.app; return anime(d, k => { scene.environmentIntensity = a + (A - a) * k; monde.cle.intensity = l + (L - l) * k; monde.app.intensity = p + (Q - p) * k; m.hemi.intensity = h + ((oui ? .05 : .7) - h) * k; m.g.userData.feu = fe + ((oui ? .06 : 1) - fe) * k; }); }

/* ---------- doigts ---------- */
const ray = new T.Raycaster(), pt = new T.Vector2(), plan = new T.Plane(new T.Vector3(0, 0, 1), -(PZ + .22)), pv = new T.Vector3();
let tenu = null; export const autorise = { oui: true };
function entrees(cv) {
  const loc = e => { pt.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); ray.setFromCamera(pt, cam); ray.ray.intersectPlane(plan, pv); return { x: pv.x, y: pv.y - PY, px: e.clientX, py: e.clientY }; };
  cv.addEventListener('pointerdown', e => { but.x = pt.x; const p = loc(e); if (!plateau || plateau.fini || !autorise.oui || tenu) return; try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    plateau.auDoigt?.(); let h = plateau.global; const t = ray.intersectObjects(plateau.prises, true)[0]; if (t) { let o = t.object; while (o && !o.userData.prise) o = o.parent; if (o) h = o.userData.prise; } if (!h) return; tenu = { h, id: e.pointerId, p }; h.debut?.(p); });
  cv.addEventListener('pointermove', e => { const p = loc(e); if (e.pointerType === 'mouse' || tenu) { but.x = pt.x * .6; but.y = pt.y * .6; } if (plateau?.survol) plateau.survol(p); if (tenu && tenu.id === e.pointerId) tenu.h.bouge?.(p, tenu.p); });
  const fin = e => { if (!tenu || tenu.id !== e.pointerId) return; const { h, p } = tenu, r = loc(e); tenu = null; if (!plateau || plateau.fini) return; if (h.tape && Math.hypot(r.px - p.px, r.py - p.py) < 26) h.tape(r); h.fin?.(r, p); };
  cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
}
export const surEcran = (x, y) => { const v = new T.Vector3(x, y + PY, PZ + .2).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };

/* ---------- mise en scène ---------- */
let num; export function numero(n) { if (num) monde.fond.parent.remove(num); num = etiquette(n, 1.15, '#ffffff', 1, '400 170px Federo'); num.material.color = new T.Color(monde.w.lueur).lerp(new T.Color(0xffffff), .55).multiplyScalar(1.25); num.position.set(0, .62, .19); monde.fond.parent.add(num); }
export function fermer() { monde.vantaux.forEach(v => { v.rotation.y = 0; v.position.y = 0; v.position.x = Math.sign(v.position.x) * 1.92; }); monde.ouverture.material.opacity = 0; }
export async function arriver(long) { fermer(); vue.tangage = 0; vue.d = long ? 2.3 : 1.55; vue.cy = long ? .9 : .3; await bouger({ d: 1, cy: .1 }, long ? 2.6 : 1.3, 'io'); }
export const reculer = (d = 1.55) => bouger( { d, cy: .35 }, 1.1);
export async function ouvrir(style) {
  const P = plateau; son('porte'); navigator.vibrate?.([40, 60, 120]); reculer(1.28);
  if (P) { await anime(.55, k => { P.g.scale.setScalar(1 - k * .999); P.g.rotation.z = k * .5; }, 'in'); P.g.visible = false; P.eclat; }
  const [a, b] = monde.vantaux; const o = monde.ouverture.material, lum = anime(1.6, k => o.opacity = .6 * k);
  if (style === 1) await anime(1.7, k => { a.position.x = -1.92 - k * 1.92; b.position.x = 1.92 + k * 1.92; a.position.z = b.position.z = -.06 - Math.min(1, k * 6) * .72; });
  else if (style === 2) await anime(1.8, k => { a.position.y = b.position.y = k * 5.6; a.position.z = b.position.z = -.06 - Math.min(1, k * 6) * .72; });
  else await anime(1.7, k => { a.rotation.y = k * 1.75; b.rotation.y = -k * 1.75; });
  await lum; son('air'); await bouger({ d: .06, cy: -.4 }, 1.15, 'in');
}
export function remettre() { monde.vantaux.forEach(v => v.position.z = -.06); }
