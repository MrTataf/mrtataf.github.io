// Matières et textures, toutes dessinées par le code : rien à télécharger, aucune image d'autrui.
import * as THREE from 'three';
const toile = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')] };
export const alea = g => { let s = g >>> 0; return () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0, ((s ^ s >>> 13) >>> 0) / 4294967296) };
const tex = (c, o = {}) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (!o.brut) t.colorSpace = THREE.SRGBColorSpace; return t };
function bois(clair, fonce, g = 1, n = 512) {
  const [c, x] = toile(n), r = alea(g); x.fillStyle = clair; x.fillRect(0, 0, n, n);
  for (let k = 0; k < 9; k++) { x.globalAlpha = .1; x.fillStyle = r() < .5 ? fonce : '#fff'; const y = r() * n, h = 20 + r() * 70; x.fillRect(0, y, n, h) }
  const N = [[r() * n, r() * n, 26], [r() * n, r() * n, 16]]; x.strokeStyle = fonce;
  for (let k = 0; k < 170; k++) { const y0 = r() * n * 1.1 - n * .05; x.globalAlpha = .06 + r() * .26; x.lineWidth = .5 + r() * 1.7; x.beginPath(); const f = 1 + Math.floor(r() * 2), a = 2 + r() * 6, ph = r() * 7; for (let u = 0; u <= n; u += 8) { let y = y0 + Math.sin(u / n * Math.PI * 2 * f + ph) * a; for (const [kx, ky, kr] of N) { const dx = u - kx, dy = y - ky, d = Math.exp(-(dx * dx / (kr * kr * 5) + dy * dy / (kr * kr * 2.5))); y += Math.sign(dy || 1) * d * kr * .9 } u ? x.lineTo(u, y) : x.moveTo(u, y) } x.stroke() }
  for (const [kx, ky, kr] of N) { x.globalAlpha = .5; const q = x.createRadialGradient(kx, ky, 1, kx, ky, kr * .8); q.addColorStop(0, fonce); q.addColorStop(1, 'transparent'); x.fillStyle = q; x.beginPath(); x.ellipse(kx, ky, kr, kr * .55, 0, 0, 7); x.fill() }
  x.globalAlpha = .1; for (let k = 0; k < 900; k++) { x.fillStyle = r() < .6 ? fonce : '#fff'; x.fillRect(r() * n, r() * n, 5 + r() * 22, 1) } return tex(c);
}
function brosse(g = 3) { const n = 256, [c, x] = toile(n), r = alea(g); x.fillStyle = '#9a9a9a'; x.fillRect(0, 0, n, n); for (let k = 0; k < 1500; k++) { const v = 90 + r() * 140 | 0; x.globalAlpha = .28; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(r() * n - 40, r() * n, 40 + r() * 160, 1) } return tex(c, { brut: 1 }) }
const C = {}; const memo = (k, f) => C[k] ||= f();
export const PEINTURES = ['#f6ead0', '#ef6f5a', '#58b4c9', '#8fc08a', '#8d6bb0'], CABLES = { a: '#ff5a4a', b: '#3fa9ff', c: '#53d06a', d: '#c77bff', e: '#ff9d2e' }, JAUNE = '#ffc21a';
export const MONDES = {
  1: { panneau: '#2f7377', plein: '#235a60', cadre: ['#c98f52', '#6b3d1c'], fixe: ['#e0ab6b', '#8a5228'], cle: '#ffe3b8', ciel: '#9fc4cf', sol: '#6b4a33', fond: ['#3a2a20', '#7a4f2c', '#ffce7a'] },
  2: { panneau: '#7a2f39', plein: '#5c212c', cadre: ['#7a4a2c', '#2c160c'], fixe: ['#b9774a', '#5a2d16'], cle: '#ffdcb0', ciel: '#c9a7b2', sol: '#4a2a22', fond: ['#1f1418', '#5b2d22', '#ffb45c'] },
  0: { panneau: '#4b5a86', plein: '#39456b', cadre: ['#d9a566', '#7c4a24'], fixe: ['#e6b57a', '#92592c'], cle: '#fff0d6', ciel: '#b5c4ee', sol: '#4d4350', fond: ['#232a45', '#50507a', '#ffd9a0'] },
};
const Std = o => new THREE.MeshStandardMaterial(o), Phy = o => new THREE.MeshPhysicalMaterial(o);
export const mat = {
  bois: m => memo('bois' + m, () => Std({ map: bois(...MONDES[m].fixe, 4 + m), roughness: .52, metalness: 0, envMapIntensity: .8 })),
  cadre: m => memo('cadre' + m, () => Std({ map: bois(...MONDES[m].cadre, 9 + m), roughness: .5, envMapIntensity: .7 })),
  jaune: () => memo('jaune', () => Phy({ color: JAUNE, roughness: .34, clearcoat: .8, clearcoatRoughness: .18, envMapIntensity: .9 })),
  peint: k => memo('p' + k, () => Phy({ color: k, roughness: .36, clearcoat: .7, clearcoatRoughness: .2, envMapIntensity: .9 })),
  acier: () => memo('acier', () => Std({ color: '#cfd6dc', metalness: 1, roughness: .62, roughnessMap: brosse(3), envMapIntensity: 1.1 })),
  sombre: () => memo('sombre', () => Std({ color: '#4a5058', metalness: .9, roughness: .6, roughnessMap: brosse(5) })),
  laiton: () => memo('laiton', () => Std({ color: '#e9b653', metalness: 1, roughness: .42, roughnessMap: brosse(7), envMapIntensity: 1.15 })),
  cuivre: () => memo('cuivre', () => Std({ color: '#e08a5c', metalness: 1, roughness: .45, roughnessMap: brosse(8), envMapIntensity: 1.15 })),
  or: () => memo('or', () => Std({ color: '#ffcf4d', metalness: 1, roughness: .18, emissive: '#a86a00', emissiveIntensity: .35, envMapIntensity: 1.4 })),
  gomme: () => memo('gomme', () => Std({ color: '#2b2d33', roughness: .85 })),
  corde: () => memo('corde', () => Std({ color: '#e8d3a4', roughness: .95 })),
  verre: () => memo('verre', () => Phy({ color: '#fff6dd', roughness: .06, metalness: 0, transparent: true, opacity: .38, clearcoat: 1, side: THREE.DoubleSide, envMapIntensity: 1.6, depthWrite: false })),
  lueur: (k, i = 1.6) => Std({ color: '#111', emissive: k, emissiveIntensity: i }),
};
// Billes : le motif tourne avec la bille, et chaque couleur a son propre dessin (utile aux daltoniens).
export const BILLES = {
  rouge: { fond: '#e02a24', motif: 'bande', trait: '#fff1dc' }, bleu: { fond: '#1f7fe0', motif: 'pois', trait: '#ffffff' },
  acier: { fond: '#dfe5ea', motif: 'rien', metal: 1 }, liege: { fond: '#d9a568', motif: 'liege', mat: 1 }, gomme: { fond: '#ff7fa8', motif: 'quartier', trait: '#fff3b0', mat: .5 }, oeuf: { fond: '#fbeed8', motif: 'tache', trait: '#b98b5e', mat: 1 },
};
export const APPARENCES = { rouge: BILLES.rouge, chat: { fond: '#0f8f7e', motif: 'chat', trait: '#ffe66b' }, marbre: { fond: '#f4efe8', motif: 'marbre', trait: '#50596a' }, nuit: { fond: '#1d1c4a', motif: 'nuit', trait: '#ffe9a8' }, braise: { fond: '#ff7a1a', motif: 'marbre', trait: '#7c0f0f' }, or: { fond: '#ffc93c', motif: 'bande', trait: '#fff3c2', metal: 1 } };
let peau = APPARENCES.rouge; export const changerPeau = k => { peau = APPARENCES[k] || APPARENCES.rouge };
export function matBille(nom) {
  const d = nom === 'rouge' ? peau : BILLES[nom], cle = 'bille' + JSON.stringify(d); return memo(cle, () => {
    const W = 512, H = 256, [c, x] = toile(W, H), r = alea(5); x.fillStyle = d.fond; x.fillRect(0, 0, W, H); x.fillStyle = x.strokeStyle = d.trait || '#fff';
    if (d.motif === 'bande') { x.save(); x.beginPath(); for (let u = 0; u <= W; u += 8) x.lineTo(u, H / 2 - 24 + Math.sin(u / W * Math.PI * 2) * 46); for (let u = W; u >= 0; u -= 8) x.lineTo(u, H / 2 + 24 + Math.sin(u / W * Math.PI * 2) * 46); x.fill(); x.restore() }
    if (d.motif === 'pois') for (let k = 0; k < 6; k++) for (const v of [.3, .7]) { x.beginPath(); x.ellipse((k + (v > .5 ? .5 : 0)) / 6 * W, v * H, 21, 17, 0, 0, 7); x.fill() }
    if (d.motif === 'quartier') for (let k = 0; k < 4; k++) x.fillRect(k * W / 4, 0, W / 8, H);
    if (d.motif === 'liege' || d.motif === 'tache') for (let k = 0; k < 240; k++) { x.globalAlpha = .25 + r() * .4; x.fillStyle = d.motif === 'liege' ? (r() < .5 ? '#8a5a2c' : '#f0cb95') : d.trait; x.beginPath(); x.ellipse(r() * W, r() * H, 1 + r() * 6, 1 + r() * 4, r() * 3, 0, 7); x.fill() }
    if (d.motif === 'marbre' || d.motif === 'chat') for (let k = 0; k < (d.motif === 'chat' ? 7 : 26); k++) { x.globalAlpha = .3 + r() * .5; x.lineWidth = d.motif === 'chat' ? 10 + r() * 26 : 1 + r() * 6; x.beginPath(); const y0 = r() * H, a = 10 + r() * 36, p = r() * 7; for (let u = -8; u <= W + 8; u += 8) x.lineTo(u, y0 + Math.sin(u / W * Math.PI * 2 + p) * a + Math.sin(u / W * Math.PI * 6 + p) * a * .3); x.stroke() }
    if (d.motif === 'nuit') { x.lineWidth = 3; x.beginPath(); for (let u = 0; u <= W; u += 8) x.lineTo(u, H / 2 + Math.sin(u / W * Math.PI * 4) * 40); x.stroke(); for (let k = 0; k < 90; k++) { x.beginPath(); x.arc(r() * W, r() * H, 1 + r() * 4, 0, 7); x.fill() } }
    return Phy({ map: tex(c), roughness: d.metal ? .16 : d.mat ? .6 : .12, metalness: d.metal ? 1 : 0, clearcoat: d.mat === 1 ? 0 : 1, clearcoatRoughness: .05, envMapIntensity: 1.3 });
  })
}
// Panneau perforé : un trou tous les demis, exactement comme la grille magnétique.
export const perfore = m => memo('perf' + m, () => { const n = 128, [c, x] = toile(n), r = alea(2); x.fillStyle = MONDES[m].panneau; x.fillRect(0, 0, n, n); x.globalAlpha = .05; for (let k = 0; k < 260; k++) { x.fillStyle = r() < .5 ? '#000' : '#fff'; x.fillRect(r() * n, r() * n, 3, 1) } x.globalAlpha = 1; for (const [a, b] of [[0, 0], [n, 0], [0, n], [n, n]]) { x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.arc(a + 1, b + 2, 12, 0, 7); x.fill(); const g = x.createRadialGradient(a - 1, b - 3, 2, a, b, 11); g.addColorStop(0, '#0a1214'); g.addColorStop(1, '#16282b'); x.fillStyle = g; x.beginPath(); x.arc(a, b, 11, 0, 7); x.fill() } const t = tex(c); return Std({ map: t, roughness: .7, envMapIntensity: .5 }) });
export const lisse = m => memo('lisse' + m, () => { const t = bois('#ffffff', '#b8b8b8', 21); return Std({ color: MONDES[m].plein, map: t, roughness: .62, envMapIntensity: .5 }) });
export const bande = () => { const [c, x] = toile(64, 32); x.fillStyle = '#33363d'; x.fillRect(0, 0, 64, 32); x.fillStyle = '#5d626c'; for (let k = 0; k < 4; k++) x.fillRect(k * 16, 0, 4, 32); x.fillStyle = JAUNE; x.beginPath(); x.moveTo(26, 9); x.lineTo(38, 16); x.lineTo(26, 23); x.fill(); const t = tex(c); return Std({ map: t, roughness: .8 }) };
export const cadranMat = () => memo('cadran', () => { const n = 256, [c, x] = toile(n); x.fillStyle = '#fff6e0'; x.beginPath(); x.arc(128, 128, 128, 0, 7); x.fill(); x.strokeStyle = '#3a2418'; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; x.lineWidth = k % 3 ? 6 : 13; x.beginPath(); x.moveTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); x.lineTo(128 + Math.cos(a) * (k % 3 ? 98 : 84), 128 + Math.sin(a) * (k % 3 ? 98 : 84)); x.stroke() } return Std({ map: tex(c), roughness: .4 }) });
export const cibleMat = () => memo('cible', () => { const [c, x] = toile(256); ['#fff4e0', '#e23b30', '#fff4e0', '#e23b30'].forEach((k, i) => { x.fillStyle = k; x.beginPath(); x.arc(128, 128, 128 - i * 32, 0, 7); x.fill() }); return Std({ map: tex(c), roughness: .45 }) });
// L'atelier au loin : peint tout petit puis étiré, ce qui donne le flou d'un appareil photo.
export const decor = m => memo('decor' + m, () => {
  const W = 176, H = 200, [c, x] = toile(W, H), [a, b, l] = MONDES[m].fond, r = alea(30 + m), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(.6, b); g.addColorStop(1, a); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const lampe = (u, v, q, o) => { const z = x.createRadialGradient(u, v, 0, u, v, q); z.addColorStop(0, l); z.addColorStop(1, 'transparent'); x.globalAlpha = o; x.fillStyle = z; x.fillRect(0, 0, W, H); x.globalAlpha = 1 }; lampe(40, 22, 90, .85); lampe(150, 80, 60, .5);
  for (let e = 0; e < 7; e++) { const y = 26 + e * 27; x.fillStyle = a; x.fillRect(0, y, W, 4); for (let u = 2; u < W;) { const q = 4 + r() * 9, h = 6 + r() * 18; x.globalAlpha = .75; x.fillStyle = ['#c98f52', '#e9b653', a, '#ef6f5a', '#58b4c9', b][r() * 6 | 0]; if (m === 2 && r() < .35) { x.beginPath(); x.arc(u + 7, y - 8, 7, 0, 7); x.fill(); x.fillStyle = a; x.beginPath(); x.arc(u + 7, y - 8, 3, 0, 7); x.fill(); u += 16 } else { x.fillRect(u, y - h, q, h); u += q + 1 + r() * 7 } x.globalAlpha = 1 } }
  lampe(60, 60, 120, .3); const [c2, x2] = toile(W / 2, H / 2); x2.imageSmoothingEnabled = true; x2.drawImage(c, 0, 0, W / 2, H / 2); const [c3, x3] = toile(W * 2, H * 2); x3.imageSmoothingEnabled = true; x3.imageSmoothingQuality = 'high'; for (let k = 0; k < 9; k++) { x3.globalAlpha = 1 / (k + 1); x3.drawImage(c2, (k % 3 - 1) * 4, ((k / 3 | 0) - 1) * 4, W * 2, H * 2) } const t = tex(c3); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(3, 1); t.offset.set(-1, 0); return new THREE.MeshBasicMaterial({ map: t, toneMapped: false });
});
export function environnement(renderer) {
  const s = new THREE.Scene(), P = (k, i, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: '#6a5a50', side: THREE.BackSide }))); P('#ffe9cc', 9, 7, 5, -7, 9, 7); P('#cfe6ff', 4, 3, 9, 11, 2, 5); P('#ffffff', 5, 12, 1.2, 0, 12, 1); P('#ffb870', 3, 5, 5, -10, -3, 5); P('#20160f', 1, 30, 30, 0, -9, 0); P('#ffffff', 6, 1, 5, 4, 5, 11); P('#f3dcc0', 1.5, 20, 9, 0, 6, 15); P('#8a705c', 1.2, 24, 9, 0, -5, 15);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .02).texture; p.dispose(); return t;
}
export { THREE };
