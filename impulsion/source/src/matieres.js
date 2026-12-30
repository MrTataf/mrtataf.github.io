// Matières et tableaux de marqueterie, tous dessinés par le code : aucune image téléchargée.
import * as THREE from 'three';
export { THREE };
const toile = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')] };
export const alea = g => { let s = (g * 2654435761 >>> 0) || 1; return () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0, ((s ^ s >>> 13) >>> 0) / 4294967296) };
const tex = (c, brut) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (!brut) t.colorSpace = THREE.SRGBColorSpace; return t };
const C = {}, memo = (k, f) => C[k] ||= f();
// ---- trois moments de la journée
export const MOMENTS = {
  matin: { bois: ['#edcf9c', '#e2b87a', '#d49f60', '#f3ddb2', '#c98d52', '#b07342'], barre: '#6d3f24', cadre: '#d8a868', filet: '#7a4527', cle: '#fff0d8', force: 2.8, ciel: '#ffe9cf', sol: '#c79a78', amb: .8, fond: ['#8fc6d6', '#3f7fae', '#1f4a86'], lueurs: '#fff2cf', trait: '#1540c4', nuit: 0 },
  dore: { bois: ['#e9b878', '#d99a58', '#c57b43', '#f1cf98', '#a9592f', '#8c4426'], barre: '#4c2417', cadre: '#c07f45', filet: '#5a2a18', cle: '#ffd29a', force: 3.1, ciel: '#ffc9b0', sol: '#93543a', amb: .9, fond: ['#ffb36b', '#d4577a', '#54245f'], lueurs: '#ffdf9e', trait: '#1b2fc2', nuit: 0 },
  nuit: { bois: ['#3b3a63', '#2c2f58', '#4a4470', '#262748', '#5d5179', '#6f5f80'], barre: '#e2b57c', cadre: '#6b4530', filet: '#e0ab55', cle: '#cfd6ff', force: 2, ciel: '#8f9cff', sol: '#3b2a4a', amb: .85, fond: ['#2b3f8f', '#1a1f57', '#0b0d2c'], lueurs: '#ffd98a', trait: '#7fe0ff', nuit: 1 },
};
// fil du bois en gris, à multiplier sur une couleur
const veine = () => memo('veine', () => {
  const n = 512, [c, x] = toile(n), r = alea(11); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n);
  for (let k = 0; k < 14; k++) { x.globalAlpha = .06; x.fillStyle = '#5a3a20'; x.fillRect(0, r() * n, n, 14 + r() * 50) } x.strokeStyle = '#4a2c16';
  for (let k = 0; k < 190; k++) { const y = r() * n * 1.1 - 20, a = 2 + r() * 7, p = r() * 7, f = 1 + (r() * 2 | 0); x.globalAlpha = .05 + r() * .2; x.lineWidth = .5 + r() * 1.5; x.beginPath(); for (let u = 0; u <= n; u += 8) x.lineTo(u, y + Math.sin(u / n * 6.2832 * f + p) * a + Math.sin(u / n * 6.2832 * 3 + p) * a * .2); x.stroke() }
  for (let k = 0; k < 1300; k++) { x.globalAlpha = .07 + r() * .1; x.fillStyle = r() < .7 ? '#4a2c16' : '#fff'; x.fillRect(r() * n, r() * n, 4 + r() * 18, 1) } return c;
});
const teinte = (k, bruit = 0) => memo('t' + k + bruit, () => { const n = 512, [c, x] = toile(n); x.fillStyle = k; x.fillRect(0, 0, n, n); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .85; x.drawImage(veine(), 0, 0); return c });
export const bois = k => memo('bois' + k, () => new THREE.MeshPhysicalMaterial({ map: tex(teinte(k)), roughness: .42, clearcoat: .55, clearcoatRoughness: .28, envMapIntensity: .75 }));
function brosse(g) { const n = 256, [c, x] = toile(n), r = alea(g); x.fillStyle = '#8f8f8f'; x.fillRect(0, 0, n, n); for (let k = 0; k < 1500; k++) { const v = 85 + r() * 130 | 0; x.globalAlpha = .26; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(r() * n - 40, r() * n, 40 + r() * 160, 1) } return tex(c, 1) }
const Std = o => new THREE.MeshStandardMaterial(o), Phy = o => new THREE.MeshPhysicalMaterial(o);
export const mat = {
  laiton: () => memo('laiton', () => Std({ color: '#f0bb55', metalness: 1, roughness: .4, roughnessMap: brosse(7), envMapIntensity: 1.35 })),
  cuivre: () => memo('cuivre', () => Std({ color: '#e58a5e', metalness: 1, roughness: .42, roughnessMap: brosse(8), envMapIntensity: 1.3 })),
  acier: () => memo('acier', () => Std({ color: '#d3dbe4', metalness: 1, roughness: .5, roughnessMap: brosse(3), envMapIntensity: 1.2 })),
  gomme: () => memo('gomme', () => Phy({ color: '#ff4a4f', roughness: .5, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: .8 })),
  feutre: () => memo('feutre', () => { const n = 128, [c, x] = toile(n), r = alea(5); x.fillStyle = '#1f7a62'; x.fillRect(0, 0, n, n); for (let k = 0; k < 2600; k++) { x.globalAlpha = .25; x.fillStyle = r() < .5 ? '#125141' : '#3fa287'; x.fillRect(r() * n, r() * n, 1 + r() * 3, 1) } const t = tex(c); t.repeat.set(2, 2); return Std({ map: t, roughness: 1, envMapIntensity: .2 }) }),
  verre: () => memo('verre', () => Phy({ color: '#dff4ff', roughness: .05, transparent: true, opacity: .42, clearcoat: 1, side: THREE.DoubleSide, envMapIntensity: 2, depthWrite: false })),
  voile: () => memo('voile', () => Phy({ color: '#e8f7ff', roughness: .04, transparent: true, opacity: .13, clearcoat: 1, side: THREE.DoubleSide, envMapIntensity: 2.2, depthWrite: false })),
  ivoire: () => memo('ivoire', () => Phy({ color: '#fff3de', roughness: .35, clearcoat: .6, envMapIntensity: .8 })),
  sombre: () => memo('sombre', () => Std({ color: '#140f22', roughness: .9, envMapIntensity: .2 })),
  laque: k => memo('laque' + k, () => Phy({ color: k, roughness: .3, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1 })),
};
export const lueur = (k, i = .35) => new THREE.MeshPhysicalMaterial({ color: k, emissive: k, emissiveIntensity: i, roughness: .18, clearcoat: 1, envMapIntensity: 1.2 });
// couleur de chaque signal : bouton, fil et mécanisme portent la même
export const SIGNAUX = { a: '#ff3f7a', b: '#18b7a6', c: '#8a5bff', d: '#ff9a1f', e: '#2f9bff', f: '#7ac52b' };
// Billes de verre. Chaque couleur a aussi son dessin : on les distingue sans voir les couleurs.
export const COULEURS = [{ f: '#1238d6', g: '#0a1c86', t: '#bfe9ff', m: 'spirale' }, { f: '#ff9417', g: '#d9560a', t: '#fff1c4', m: 'rayures' }, { f: '#ef2f56', g: '#9c0f3a', t: '#ffd9de', m: 'pois' }, { f: '#cfd8e2', g: '#8f9bab', t: '#5b6675', m: 'acier' }];
export const PEAUX = { cobalt: COULEURS[0], jade: { f: '#0f9a78', g: '#05574f', t: '#d6ffe6', m: 'spirale' }, braise: { f: '#ff5a1f', g: '#8d1010', t: '#ffe27a', m: 'veines' }, galaxie: { f: '#3a1c8c', g: '#120a3c', t: '#ffc8f4', m: 'etoiles' }, perle: { f: '#f7efe9', g: '#d9c4d8', t: '#9fd8e8', m: 'veines' }, or: { f: '#ffc53a', g: '#c98310', t: '#fff7d2', m: 'spirale', metal: 1 } };
export function matBille(d) {
  return memo('bille' + JSON.stringify(d), () => {
    const W = 512, H = 256, [c, x] = toile(W, H), r = alea(4), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, d.g); g.addColorStop(.5, d.f); g.addColorStop(1, d.g); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = d.t;
    const onde = (y0, a, f, p, l, al) => { x.globalAlpha = al; x.lineWidth = l; x.beginPath(); for (let u = -8; u <= W + 8; u += 8) x.lineTo(u, y0 + Math.sin(u / W * 6.2832 * f + p) * a); x.stroke() };
    if (d.m === 'spirale') { onde(H / 2, 62, 1, 0, 30, .95); onde(H / 2, 62, 1, .5, 9, .6); onde(H / 2, 62, 1, -.55, 5, .5); onde(H / 2, 70, 1, 3.1, 14, .45) }
    if (d.m === 'rayures') for (let k = 0; k < 6; k++) { x.globalAlpha = .9; x.fillRect(k * W / 6, 0, W / 16, H) }
    if (d.m === 'pois') for (let k = 0; k < 6; k++) for (const v of [.3, .7]) { x.beginPath(); x.ellipse((k + (v > .5 ? .5 : 0)) / 6 * W, v * H, 22, 18, 0, 0, 7); x.fill() }
    if (d.m === 'acier') { x.globalAlpha = .8; x.fillRect(0, H / 2 - 9, W, 18); x.fillRect(W / 4 - 9, 0, 18, H); x.fillRect(W * .75 - 9, 0, 18, H) }
    if (d.m === 'veines') for (let k = 0; k < 20; k++) onde(r() * H, 10 + r() * 40, 1 + (r() * 2 | 0), r() * 7, 1 + r() * 8, .3 + r() * .5);
    if (d.m === 'etoiles') { onde(H / 2, 40, 1, 0, 46, .22); onde(H / 2, 34, 1, .3, 16, .35); for (let k = 0; k < 130; k++) { x.globalAlpha = .4 + r() * .6; x.beginPath(); x.arc(r() * W, r() * H, .8 + r() * 3, 0, 7); x.fill() } }
    const metal = d.metal || d.m === 'acier', t = tex(c); return Phy({ map: t, emissiveMap: t, emissive: '#fff', emissiveIntensity: metal ? 0 : .16, roughness: metal ? .14 : .06, metalness: metal ? 1 : 0, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: metal ? 1.4 : 1.15 });
  });
}
// ---- le tableau : des feuilles de bois découpées et assemblées, chacune avec son fil
export function marqueterie(motif, moment, graine = 1, k = 80) {
  const M = MOMENTS[moment], W = 10 * k, H = 16 * k, [c, x] = toile(W, H), r = alea(graine * 7 + 3), B = M.bois; const X = u => u * k, Y = v => H - v * k;
  const piece = (path, b, angle, filet = 1) => { x.save(); x.beginPath(); path(); x.clip(); x.fillStyle = x.createPattern(teinte(B[b]), 'repeat'); x.translate(r() * 400, r() * 400); x.rotate(angle); x.fillRect(-3 * H, -3 * H, 6 * H, 6 * H); x.restore(); if (filet) { x.beginPath(); path(); x.lineWidth = k * .035; x.strokeStyle = M.nuit ? '#12122c' : '#5a3418'; x.globalAlpha = .55; x.stroke(); x.globalAlpha = 1 } };
  const incruste = (path, l = .03, a = .9) => { x.beginPath(); path(); x.lineWidth = k * l; x.strokeStyle = M.nuit ? '#e9b75c' : '#c08a3c'; x.globalAlpha = a; x.stroke(); x.globalAlpha = 1 }; const rect = (a, b, w, h) => () => x.rect(X(a), Y(b + h), X(w), X(h)), disque = (a, b, q) => () => x.arc(X(a), Y(b), X(q), 0, 7), secteur = (a, b, q, u, v) => () => { x.moveTo(X(a), Y(b)); x.arc(X(a), Y(b), X(q), -v, -u); x.closePath() };
  const colline = (y, a, f, p) => () => { x.moveTo(0, H); for (let u = 0; u <= 10.01; u += .2) x.lineTo(X(u), Y(y + Math.sin(u * f + p) * a + Math.sin(u * f * 2.3 + p) * a * .3)); x.lineTo(W, H); x.closePath() };
  piece(rect(0, 0, 10, 16), 0, Math.PI / 2, 0);
  if (motif === 'soleil') { const n = 22, o = [5, 6.4]; for (let i = 0; i < n; i++) piece(secteur(o[0], o[1], 20, i / n * 6.2832, (i + 1) / n * 6.2832), i % 2 ? 0 : 3, -i / n * 6.2832); piece(disque(o[0], o[1], 2.7), 1, .6); piece(disque(o[0], o[1], 2.1), 2, 2); incruste(disque(o[0], o[1], 2.4)); piece(colline(4.2, .5, .7, 1), 1, .1); piece(colline(2.6, .5, .9, 3), 2, -.1); piece(colline(1.2, .3, 1.2, 0), 4, .05) }
  if (motif === 'collines') { piece(disque(7.4, 12, 1.7), 3, .5); incruste(disque(7.4, 12, 2)); for (let i = 0; i < 6; i++) piece(colline(9.6 - i * 1.75, .75, .55 + i * .08, i * 1.9), [3, 1, 0, 1, 2, 4][i], (i % 2 ? .18 : -.16)) }
  if (motif === 'vagues') for (let j = 0; j < 9; j++) for (let i = -1; i < 6; i++) { const a = i * 2.2 + (j % 2) * 1.1, b = 15 - j * 2; for (const [q, t] of [[1.55, j % 3 ? 1 : 0], [1.1, 3], [.65, 0], [.28, 2]]) piece(disque(a, b, q), t, i * .7 + q) }
  if (motif === 'eventail') { const o = [5, -1.5], n = 15; for (let i = 0; i < n; i++) piece(secteur(o[0], o[1], 21, i / n * Math.PI, (i + 1) / n * Math.PI), [0, 3, 1][i % 3], -(i + .5) / n * Math.PI); for (const q of [5, 9.5, 14]) incruste(disque(o[0], o[1], q), .05); for (let i = 0; i < n; i++) piece(secteur(o[0], o[1], 5, i / n * Math.PI, (i + 1) / n * Math.PI), [1, 2, 4][i % 3], -(i + .5) / n * Math.PI) }
  if (motif === 'montagnes') { piece(disque(3, 11.6, 1.5), 3, .4); incruste(disque(3, 11.6, 1.8)); for (const [a, b, l, t] of [[7, 11.6, 4.6, 1], [2.6, 9, 4.4, 0], [8.4, 7.6, 4, 2], [4.4, 6.2, 4.4, 1], [1, 4.4, 3.4, 2], [7.4, 3.6, 4.4, 4]]) { piece(() => { x.moveTo(X(a), Y(b)); x.lineTo(X(a - l), Y(-1)); x.lineTo(X(a), Y(-1)); x.closePath() }, t, -1.1); piece(() => { x.moveTo(X(a), Y(b)); x.lineTo(X(a + l), Y(-1)); x.lineTo(X(a), Y(-1)); x.closePath() }, t === 4 ? 5 : t === 0 ? 1 : t === 1 ? 2 : 4, 1.1) } }
  if (motif === 'feuilles') { const f = (a, b, l, an, t) => { const ux = Math.cos(an), uy = Math.sin(an), p = [a + ux * l, b + uy * l]; for (const s of [1, -1]) piece(() => { x.moveTo(X(a), Y(b)); x.quadraticCurveTo(X(a + ux * l * .45 - uy * l * .34 * s), Y(b + uy * l * .45 + ux * l * .34 * s), X(p[0]), Y(p[1])); x.closePath() }, s > 0 ? t : [1, 2, 4, 0, 5, 4][t], -an + .5 * s) }; for (const [tx, dx] of [[1.6, .5], [5.2, -.4], [8.7, .3]]) { incruste(() => { x.moveTo(X(tx), Y(-1)); x.quadraticCurveTo(X(tx + dx * 3), Y(8), X(tx + dx), Y(16)) }, .06); for (let i = 0; i < 8; i++) { const v = i * 2.1 - .4, q = v / 16, cx = tx + dx * 6 * q * (1 - q) + dx * q * q; f(cx, v, 2.3 - q * .5, i % 2 ? .75 : 2.35, [1, 3, 2][(i + (tx | 0)) % 3]) } } }
  if (motif === 'lune') { for (let i = 0; i < 5; i++) piece(disque(6.6, 11.4, 9 - i * 1.7), [1, 0, 2, 0, 4][i], i * .8); piece(disque(6.6, 11.4, 1.7), 5, .4); x.globalAlpha = .95; piece(disque(7.15, 11.75, 1.42), 4, 1.4); piece(colline(4, .7, .7, 2), 3, .1); piece(colline(2, .5, 1, 0), 1, -.1); ciel(46) }
  if (motif === 'constellation') { for (let i = 0; i < 8; i++) piece(secteur(5, 8, 20, i * .7854, (i + 1) * .7854), i % 2 ? 0 : 1, i); ciel(60); const P = []; for (let i = 0; i < 11; i++) P.push([.9 + r() * 8.2, 1 + i * 1.35 + r() * .6]); incruste(() => P.forEach((p, i) => i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))), .025, .7); for (const p of P) { x.fillStyle = '#f2c66a'; x.beginPath(); for (let j = 0; j < 10; j++) { const a = j * .62832, q = k * (j % 2 ? .07 : .2); x.lineTo(X(p[0]) + Math.sin(a) * q, Y(p[1]) - Math.cos(a) * q) } x.fill() } }
  if (motif === 'rosace') { for (let q = 7; q > 0; q--) for (let i = 0; i < 12; i++) piece(secteur(5, 8, q * 1.45, i / 12 * 6.2832 + (q % 2) * .26, (i + 1) / 12 * 6.2832 + (q % 2) * .26), [0, 1, 2, 4, 1, 0, 3][(i + q) % (M.nuit ? 4 : 3) + (q % 3 === 0 ? 1 : 0)], i * .52 + q); for (const q of [2.9, 5.8, 8.7]) incruste(disque(5, 8, q), .045) }
  function ciel(n) { for (let i = 0; i < n; i++) { x.globalAlpha = .35 + r() * .6; x.fillStyle = '#f2c66a'; x.beginPath(); x.arc(r() * W, r() * H * .75, k * (.015 + r() * .035), 0, 7); x.fill() } x.globalAlpha = 1 }
  // filet de laiton et ombre douce au bord du tableau
  x.strokeStyle = M.nuit ? '#e9b75c' : '#b57a35'; x.lineWidth = k * .05; x.strokeRect(X(.22), X(.22), W - X(.44), H - X(.44)); for (const [a, b, d, e] of [[0, 0, X(.7), 0], [W, 0, W - X(.7), 0], [0, 0, 0, X(1.1)]]) { const g = x.createLinearGradient(a, b, d, e); g.addColorStop(0, 'rgba(20,8,20,.42)'); g.addColorStop(1, 'rgba(20,8,20,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H) }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// fond flou derrière le tableau
export const fond = m => memo('fond' + m, () => { const n = 512, [c, x] = toile(n), M = MOMENTS[m], r = alea(m.length * 5), g = x.createLinearGradient(0, 0, n * .25, n); M.fond.forEach((k, i) => g.addColorStop(i / 2, k)); x.fillStyle = g; x.fillRect(0, 0, n, n); for (let i = 0; i < 26; i++) { const a = r() * n, b = r() * n, q = 10 + r() * 34, h = x.createRadialGradient(a, b, q * .7, a, b, q); h.addColorStop(0, M.lueurs); h.addColorStop(1, 'transparent'); x.globalAlpha = .05 + r() * .13; x.fillStyle = h; x.fillRect(a - q, b - q, q * 2, q * 2) } const t = tex(c); return new THREE.MeshBasicMaterial({ map: t, toneMapped: false }) });
// lumière d'atelier : de grandes fenêtres, c'est elles qu'on voit briller sur les billes
export function environnement(r) {
  const s = new THREE.Scene(), P = (w, h, x, y, z, k, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: '#6b6f8c', side: THREE.BackSide }))); P(40, 12, 0, -12, 0, '#8a5b3c', 1); for (const a of [-1, 1]) for (const b of [-1, 1]) P(2.6, 3.4, -6 + a * 1.5, 6.5 + b * 1.9, 9, '#fff6e2', 11); P(7, 3, 9, 3, 6, '#ffc28a', 3.2); P(12, 2, 0, 12, -2, '#bcd4ff', 4); P(3, 9, 12, 0, -6, '#7f9bff', 2.5); P(16, 16, 4, -4, 15, '#ffeed6', .85);
  const g = new THREE.PMREMGenerator(r), t = g.fromScene(s, .012).texture; g.dispose(); return t;
}
