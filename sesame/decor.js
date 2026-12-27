// Sésame — les 10 mondes : matières fabriquées par calcul, salle, porte, objets, particules
import * as T from './three.js';
const M7 = { eol: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], maj: [0, 2, 4, 5, 7, 9, 11], lyd: [0, 2, 4, 6, 7, 9, 11], phr: [0, 1, 4, 5, 7, 8, 10], jap: [0, 2, 3, 7, 8, 12, 14] };

export const MONDES = [
  { nom: 'Le Manoir', mur: ['pierre', 0x7d6a60], sol: ['bois', 0x6b4128], porte: ['bois', 0x9a5a30], metal: [0xe0a94a, .28], plaque: 0x2a1c18, brume: 0x1c1016, cle: 0xffd9a6, lueur: 0xffa040, appoint: 0x5a4a8a, part: ['poussiere', 0xffd9a0], objets: 'manoir', note: 50, gamme: M7.eol, accords: [0, 5, 3, 4], tempo: 62, arpege: 1 },
  { nom: 'La Serre', mur: ['pierre', 0x8fa583], sol: ['dalles', 0x7f9a78], porte: ['bois', 0x3f7d5c], metal: [0xf0d58a, .3], plaque: 0x142a22, brume: 0x16382f, cle: 0xfff4d8, force: .8, lueur: 0x9dff7a, appoint: 0x3f9bb0, part: ['pollen', 0xe6ff9a], objets: 'serre', note: 53, gamme: M7.maj, accords: [0, 3, 5, 4], tempo: 70, arpege: 1, timbre: 'sine' },
  { nom: 'Le Tombeau', mur: ['blocs', 0xd9a765], sol: ['sable', 0xcf9d5c], porte: ['blocs', 0xe0b070], metal: [0xffc648, .22], plaque: 0x10343c, brume: 0x54301a, cle: 0xffe2ae, lueur: 0x2fe0d0, appoint: 0xb8562a, part: ['poussiere', 0xffe0a0], objets: 'tombeau', note: 52, gamme: M7.phr, accords: [0, 1, 0, 6], tempo: 66, battue: 1 },
  { nom: 'Le Glacier', mur: ['glace', 0x9fd4f2], sol: ['glace', 0xb9e2f7], porte: ['glace', 0x6fb4e6], metal: [0xe8f3fb, .16], plaque: 0x0f2747, brume: 0x2a5a8c, cle: 0xe6f6ff, force: .62, lueur: 0x6fd8ff, appoint: 0x8a6cff, part: ['neige', 0xffffff], objets: 'glacier', note: 57, gamme: M7.lyd, accords: [0, 1, 4, 5], tempo: 58, timbre: 'sine', arpege: 1 },
  { nom: "L'Horlogerie", mur: ['metal', 0x6e4a35], sol: ['metal', 0x51403a], porte: ['metal', 0xa9663a], metal: [0xffbe6a, .25], plaque: 0x221a1c, brume: 0x2b1a14, cle: 0xffdcb0, lueur: 0xff8a3a, appoint: 0x3f7f8a, part: ['vapeur', 0xffd2a8], objets: 'horloge', note: 48, gamme: M7.dor, accords: [0, 3, 0, 4], tempo: 84, tic: 1 },
  { nom: 'Les Abysses', mur: ['roche', 0x2f6f7c], sol: ['sable', 0x4a8a8c], porte: ['metal', 0x2f8a88], metal: [0xf2b48a, .3], plaque: 0x06202c, brume: 0x053246, cle: 0xa8fff2, lueur: 0x3dffd8, appoint: 0xff5f8a, part: ['bulles', 0xbffcff], objets: 'abysses', note: 50, gamme: M7.lyd, accords: [0, 4, 1, 5], tempo: 54, nappe: 'triangle', timbre: 'sine', arpege: 1 },
  { nom: 'Le Volcan', mur: ['roche', 0x54403e], sol: ['roche', 0x3c2e30], porte: ['roche', 0x6a4a44], metal: [0xd0c0b8, .35], plaque: 0x1c1214, brume: 0x3a0e08, cle: 0xffc090, lueur: 0xff5a1a, appoint: 0x6f62b8, part: ['braises', 0xff7a2a], objets: 'volcan', lave: 1, note: 45, gamme: M7.phr, accords: [0, 1, 5, 1], tempo: 76, battue: 1 },
  { nom: 'Le Temple rouge', mur: ['bois', 0x5a2a26], sol: ['bois', 0x8a5a3a], porte: ['laque', 0xd02c22], metal: [0x2a2430, .3], plaque: 0x1d1420, brume: 0x5a2434, cle: 0xffe6d0, lueur: 0xffb347, appoint: 0xff6f9a, part: ['petales', 0xffb3c8], objets: 'temple', note: 57, gamme: M7.jap, accords: [0, 2, 4, 1], tempo: 60, timbre: 'triangle' },
  { nom: 'La Station', mur: ['panneau', 0xb8c4d6], sol: ['panneau', 0x6d7890], porte: ['panneau', 0xe6ecf6], metal: [0x7f90ff, .2], plaque: 0x0e1230, brume: 0x0c1030, cle: 0xf0f4ff, force: .75, lueur: 0x5c7dff, appoint: 0xff3fc0, part: ['etoiles', 0xbfd0ff], objets: 'station', note: 48, gamme: M7.dor, accords: [0, 6, 3, 4], tempo: 92, arpege: 1, nappe: 'sawtooth', timbre: 'square', battue: 1 },
  { nom: 'Le Ciel', mur: ['marbre', 0xb9a8e6], sol: ['marbre', 0xb0a0e0], porte: ['marbre', 0xe6dcff], metal: [0xffcf5a, .18], plaque: 0x2a1f5c, brume: 0x7a62c8, cle: 0xfff4e0, force: .5, lueur: 0xffd76a, appoint: 0x7fb0ff, part: ['etoiles', 0xfff0b0], objets: 'ciel', note: 53, gamme: M7.maj, accords: [0, 4, 5, 3], tempo: 72, arpege: 1, timbre: 'sine' },
];

/* ---------- matières ---------- */
const N = 512, H = new Float32Array(65536); { let s = 7; for (let i = 0; i < H.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; H[i] = s / 0x7fffffff; } }
const h2 = (x, y) => H[((x * 73 + y * 9871) ^ (y << 5)) & 65535];
// bruit répétable : px, py = nombre de cases sur la texture
function bruit(u, v, px, py) { const x = u * px, y = v * py, xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px, y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py; const p = h2(x0, y0), q = h2(x1, y0), r = h2(x0, y1), s = h2(x1, y1); return p + (q - p) * a + (r - p + (p - q - r + s) * a) * b; }
const fbm = (u, v, p, o = 4) => { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * bruit(u, v, p, p); t += a; a *= .5; p *= 2; } return s / t; };
function cellules(u, v, n) { const x = u * n, y = v * n, xi = Math.floor(x), yi = Math.floor(y); let d1 = 9, d2 = 9; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const cx = ((xi + i) % n + n) % n, cy = ((yi + j) % n + n) % n, dx = xi + i + h2(cx, cy) - x, dy = yi + j + h2(cx + 57, cy + 91) - y, d = Math.sqrt(dx * dx + dy * dy); if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return d2 - d1; }
const bord = (x, w) => Math.min(1, Math.min(x, 1 - x) / w), cl = x => Math.max(0, Math.min(1, x));
// chaque matière rend [hauteur, clarté, rugosité]
const RECETTES = {
  bois(u, v) { const p = u * 4, i = Math.floor(p), x = p - i, g = bruit(u * 1 + h2(i, 3), v + h2(i, 9), 64, 4) * .6 + bruit(u, v + h2(i, 1), 128, 10) * .4, j = cl(bord(x, .045)); const w = Math.sin((x * 3 + bruit(u, v + h2(i, 5), 4, 3) * 3) * 9) * .5 + .5; return [j * .75 + g * .16 + w * .06, (.55 + g * .35 + w * .12 + h2(i, 2) * .16) * (.35 + .65 * j), .52 + g * .25]; },
  pierre(u, v) { const r = Math.floor(v * 6), a = u * 3 + (r % 2) * .5, c = Math.floor(a), x = a - c, y = v * 6 - r, n = fbm(u, v, 8, 5), j = Math.min(bord(x, .05 + n * .03), bord(y, .1 + n * .06)); const k = h2((c % 3 + 3) % 3, r + 20); return [j * .6 + n * .4, (.5 + n * .5 + k * .2 - .1) * (.4 + .6 * j), .95 - n * .2]; },
  blocs(u, v) { const r = Math.floor(v * 4), a = u * 2 + (r % 2) * .5, c = Math.floor(a), x = a - c, y = v * 4 - r, n = fbm(u, v, 12, 5), j = Math.min(bord(x, .018), bord(y, .035)); return [j * .5 + n * .22, (.68 + n * .35 + h2(c & 1, r) * .1 - .05) * (.45 + .55 * j), .9]; },
  dalles(u, v) { const a = u * 4, b = v * 4, c = Math.floor(a), d = Math.floor(b), n = fbm(u, v, 8, 5), j = Math.min(bord(a - c, .04 + n * .03), bord(b - d, .04 + n * .03)); return [j * .6 + n * .25, (.55 + n * .5 + h2(c, d) * .16 - .08) * (.35 + .65 * j), .45 + n * .4]; },
  metal(u, v) { const a = u * 2, b = v * 2, x = a % 1, y = b % 1, n = fbm(u, v, 8, 5), g = bruit(u, v, 4, 256), j = Math.min(bord(x, .02), bord(y, .02)); let rv = 0; for (const [p, q] of [[.08, .08], [.92, .08], [.08, .92], [.92, .92]]) { const d = Math.hypot(x - p, y - q); if (d < .035) rv = Math.sqrt(1 - (d / .035) ** 2); } return [j * .45 + rv * .5 + n * .08, (.6 + n * .4 + g * .1) * (.45 + .55 * j), .32 + n * .35]; },
  sable(u, v) { const n = fbm(u, v, 5, 4), w = Math.sin((v * 14 + n * 3) * Math.PI * 2) * .5 + .5; return [w * .4 + n * .4, .75 + n * .2 + w * .12, .95]; },
  glace(u, v) { const c = cellules(u, v, 5), n = fbm(u, v, 6, 5), f = cl(c / .06); return [f * .3 + n * .5, .62 + n * .4 + (1 - f) * .35, .12 + n * .25]; },
  roche(u, v) { const n = fbm(u, v, 5, 6), c = cellules(u + (n - .5) * .08, v, 5), f = cl(c / .16); return [f * .55 + n * .45, (.45 + n * .7) * (.5 + .5 * f), .8 + n * .15, cl(1 - c / .055)]; },
  laque(u, v) { const a = u * 2, x = a % 1, n = fbm(u, v, 6, 3); return [bord(x, .015) * .3 + n * .03, .9 + n * .12, .2 + n * .08]; },
  panneau(u, v) { const a = u * 2, b = v * 3 + (Math.floor(a) % 2) * .5, x = a % 1, y = b % 1, n = fbm(u, v, 8, 3), j = Math.min(bord(x, .018), bord(y, .026)), k = (y > .78 && y < .84 && x > .2 && x < .8) ? 0 : 1; return [j * .4 + k * .25, (.82 + n * .14 + h2(Math.floor(a), Math.floor(b) % 3) * .08) * (.4 + .6 * j) * (.55 + .45 * k), .3 + n * .15]; },
  marbre(u, v) { const n = fbm(u, v, 4, 6), w = Math.abs(fbm(u + .37, v + .11, 3, 6) - .5) * 2, ve = cl(w / .1), a = u * 2 % 1, b = v * 2 % 1, j = Math.min(bord(a, .008), bord(b, .008)); return [j * .2, (.72 + .28 * ve + n * .06) * (.6 + .4 * j), .16 + n * .1]; },
};
const faites = {};
function matiere(nom) {
  if (faites[nom]) return faites[nom];
  const h = new Float32Array(N * N), A = new Uint8ClampedArray(N * N * 4), R = new Uint8ClampedArray(N * N * 4), B = new Uint8ClampedArray(N * N * 4), E = nom === 'roche' ? new Uint8ClampedArray(N * N * 4) : null, fn = RECETTES[nom];
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) { const [a, c, r, e] = fn(x / N, y / N); h[i] = a; const k = i * 4, g = c * 255; A[k] = A[k + 1] = A[k + 2] = g; R[k] = 255; R[k + 1] = r * 255; R[k + 2] = 255; A[k + 3] = R[k + 3] = B[k + 3] = 255; if (E) { E[k] = E[k + 1] = E[k + 2] = e * e * 255; E[k + 3] = 255; } }
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i++) { const dx = (h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N]) * 5, dy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * 5, l = 1 / Math.hypot(dx, dy, 1), k = i * 4; B[k] = (-dx * l * .5 + .5) * 255; B[k + 1] = (dy * l * .5 + .5) * 255; B[k + 2] = (l * .5 + .5) * 255; }
  const tx = (d, srgb) => { const c = document.createElement('canvas'); c.width = c.height = N; c.getContext('2d').putImageData(new ImageData(d, N, N), 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
  return faites[nom] = { map: tx(A, 1), normalMap: tx(B), roughnessMap: tx(R), lave: E && tx(E) };
}
export function materiau(nom, couleur, rep = 1, plus = {}) {
  const t = matiere(nom), c = x => { const y = x.clone(); y.repeat.set(rep, rep); y.needsUpdate = true; return y; };
  const { lave, ...reste } = plus, metal = nom === 'metal' ? .75 : nom === 'glace' ? .1 : 0;
  const m = new T.MeshStandardMaterial({ color: couleur, map: c(t.map), normalMap: c(t.normalMap), roughnessMap: c(t.roughnessMap), roughness: 1, metalness: metal, ...reste });
  if (lave && t.lave) { m.emissive = new T.Color(0xff3a08); m.emissiveMap = c(t.lave); m.emissiveIntensity = lave; }
  return m;
}

/* ---------- salle et porte ---------- */
export const SOL = -3.1;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
function halo(c, r = 64) { const k = document.createElement('canvas'); k.width = k.height = r; const g = k.getContext('2d'), d = g.createRadialGradient(r / 2, r / 2, 0, r / 2, r / 2, r / 2); d.addColorStop(0, '#fff'); d.addColorStop(.25, '#ffffffa0'); d.addColorStop(1, '#ffffff00'); g.fillStyle = d; g.fillRect(0, 0, r, r); return new T.CanvasTexture(k); }
let HALO;
export function lueur(c, s, o = .6) { HALO ||= halo(); const m = new T.Sprite(new T.SpriteMaterial({ map: HALO, color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false })); m.scale.setScalar(s); return m; }

export function dents(r, n, e, trou = .3) { const s = new T.Shape(), d = r * .16; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, p = Math.PI * 2 / n; [[r - d, 0], [r - d, .22], [r, .32], [r, .62], [r - d, .74]].forEach(([q, k], j) => { const x = Math.cos(a + p * k) * q, y = Math.sin(a + p * k) * q; i || j ? s.lineTo(x, y) : s.moveTo(x, y); }); } const h = new T.Path(); h.absarc(0, 0, r * trou, 0, Math.PI * 2, true); s.holes.push(h); if (r > .5) for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283, q = new T.Path(); q.absarc(Math.cos(a) * r * .57, Math.sin(a) * r * .57, r * .16, 0, Math.PI * 2, true); s.holes.push(q); } return new T.ExtrudeGeometry(s, { depth: e, bevelEnabled: true, bevelSize: .015, bevelThickness: .015, bevelSegments: 2, curveSegments: 20 }); }

export function batirMonde(k) {
  const w = MONDES[k], g = new T.Group(); g.userData.feu = 1; const anim = [], ombre = (m, c = 1, r = 1) => { m.castShadow = !!c; m.receiveShadow = !!r; return m; };
  const mm = new T.MeshStandardMaterial({ color: w.metal[0], metalness: 1, roughness: w.metal[1] });
  const feu = new T.MeshStandardMaterial({ color: 0, emissive: w.lueur, emissiveIntensity: 2.6 });
  const add = (geo, mat, x = 0, y = 0, z = 0, p = g) => { const m = ombre(new T.Mesh(geo, mat)); m.position.set(x, y, z); p.add(m); return m; };
  // mur percé d'une arche
  const s = new T.Shape(); s.moveTo(-30, SOL - .2); s.lineTo(30, SOL - .2); s.lineTo(30, 14); s.lineTo(-30, 14); const t = new T.Path(); t.moveTo(-1.95, SOL - .1); t.lineTo(-1.95, 2.2); t.absarc(0, 2.2, 1.95, Math.PI, 0, true); t.lineTo(1.95, SOL - .1); s.holes.push(t);
  add(new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false, curveSegments: 40 }), materiau(w.mur[0], w.mur[1], .3, { lave: w.lave && 1.6 }), 0, 0, -.75).castShadow = false;
  const sol = add(new T.PlaneGeometry(60, 40), materiau(w.sol[0], w.sol[1], 1, { lave: w.lave && 2 }), 0, SOL, 14); sol.rotation.x = -Math.PI / 2; for (const c of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) sol.material[c]?.repeat.set(18, 12); sol.material.roughness = .75;
  // encadrement
  const cadre = new T.Shape(); const R = 2.3, r = 1.93; cadre.moveTo(-R, SOL); cadre.lineTo(-R, 2.2); cadre.absarc(0, 2.2, R, Math.PI, 0, true); cadre.lineTo(R, SOL); cadre.lineTo(r, SOL); cadre.lineTo(r, 2.2); cadre.absarc(0, 2.2, r, 0, Math.PI, false); cadre.lineTo(-r, SOL);
  add(new T.ExtrudeGeometry(cadre, { depth: .42, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 4, curveSegments: 40 }), materiau(w.mur[0] === 'roche' ? 'blocs' : w.mur[0], new T.Color(w.mur[1]).lerp(new T.Color(0xffffff), .18), .5), 0, 0, -.25);
  add(new T.TorusGeometry(2.36, .055, 12, 60, Math.PI), mm, 0, 2.2, .24); for (const x of [-1, 1]) { add(new T.CylinderGeometry(.055, .055, 5.3, 12), mm, x * 2.36, -.45, .24); add(new T.RoundedBoxGeometry(.72, .5, .72, 3, .05), mm, x * 2.14, SOL + .25, .06); add(new T.RoundedBoxGeometry(.66, .24, .66, 3, .05), mm, x * 2.14, 2.2, .06); }
  // imposte : demi-lune lumineuse avec rayons
  const imp = new T.Group(); imp.position.set(0, 2.2, 0); g.add(imp);
  const vit = new T.Mesh(new T.CircleGeometry(1.9, 40, 0, Math.PI), new T.MeshStandardMaterial({ color: 0x080808, emissive: w.lueur, emissiveIntensity: .5, roughness: .3 })); vit.position.z = -.12; imp.add(vit); anim.push(q => vit.material.emissiveIntensity = .5 + Math.sin(q * 1.3) * .1);
  for (let i = 0; i < 9; i++) { const a = Math.PI * i / 8, m = add(new T.BoxGeometry(1.15, .05, .1), mm, Math.cos(a) * 1.32, Math.sin(a) * 1.32, 0, imp); m.rotation.z = a; }
  add(new T.TorusGeometry(1.88, .05, 10, 50, Math.PI), mm, 0, 0, 0, imp); add(new T.TorusGeometry(1.35, .025, 8, 40, Math.PI), mm, 0, 0, 0, imp);
  add(new T.CylinderGeometry(.86, .86, .16, 48, 1, false, Math.PI / 2, Math.PI).rotateX(Math.PI / 2), mm, 0, 0, .02, imp).visible = false;
  const med = add(new T.CylinderGeometry(.8, .84, .2, 48).rotateX(Math.PI / 2), mm, 0, .62, .06, imp); add(new T.TorusGeometry(.72, .035, 10, 48), mm, 0, .62, .17, imp);
  const fond = add(new T.CircleGeometry(.69, 40), new T.MeshStandardMaterial({ color: w.plaque, roughness: .5, metalness: .3 }), 0, .62, .165, imp);
  add(new T.BoxGeometry(3.84, .2, .3), mm, 0, 0, .02, imp);
  // vantaux
  const pm = materiau(w.porte[0], w.porte[1], .42, { lave: w.lave && 1.2 }), vantaux = [];
  for (const c of [-1, 1]) {
    const v = new T.Group(); v.position.set(c * 1.92, 0, -.06); g.add(v); vantaux.push(v); const X = -c * .96;
    const gb = new T.RoundedBoxGeometry(1.9, 5.24, .2, 2, .03); const p = gb.attributes.position, uv = gb.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + c * .97, p.getY(i)); add(gb, pm, X, -.5, 0, v);
    for (const y of [-2.82, 1.92]) { add(new T.RoundedBoxGeometry(1.82, .2, .06, 2, .02), mm, X, y, .12, v); for (let i = 0; i < 5; i++) add(new T.SphereGeometry(.045, 12, 8), mm, X - .72 + i * .36, y, .16, v); }
  }
  // lumière derrière la porte
  const ar = new T.Mesh(new T.PlaneGeometry(3.9, 5.4), new T.MeshBasicMaterial({ color: new T.Color(w.lueur).lerp(new T.Color(0xffffff), .55).multiplyScalar(2.2), fog: false })); ar.position.set(0, -.45, -1.6); g.add(ar);
  const ouverture = lueur(w.lueur, 9, 0); ouverture.position.set(0, -.4, .6); g.add(ouverture);
  // lumières
  const hemi = new T.HemisphereLight(new T.Color(w.appoint).lerp(new T.Color(0xffffff), .4), w.brume, .7); g.add(hemi);
  const cle = new T.SpotLight(w.cle, 250 * (w.force || 1), 40, .52, .7, 1.8); cle.position.set(3.6, 7.6, 11); cle.target.position.set(0, -.3, 0); cle.castShadow = true; cle.shadow.mapSize.set(1024, 1024); cle.shadow.bias = -.0006; cle.shadow.normalBias = .02; cle.shadow.radius = 5; cle.shadow.camera.near = 6; cle.shadow.camera.far = 24; g.add(cle, cle.target);
  const app = new T.PointLight(w.appoint, 20, 16, 1.8); app.position.set(-4.4, 1.5, 4); g.add(app);
  const flammes = [-1, 1].map(c => { const l = new T.PointLight(w.lueur, 14, 9, 1.8); l.position.set(c * 3, .9, 1.3); g.add(l); return l; });
  anim.push(q => flammes.forEach((l, i) => l.intensity = 14 * g.userData.feu * (1 + .12 * Math.sin(q * 9 + i * 2) + .1 * Math.sin(q * 15.3 + i * 5))));
  OBJETS[w.objets]({ g, add, mm, feu, w, anim, ombre });
  // particules
  const [type, coul] = w.part, np = 90, pos = new Float32Array(np * 3), gr = []; for (let i = 0; i < np; i++) { pos.set([rnd(-4.5, 4.5), rnd(SOL, 5), rnd(.6, 9)], i * 3); gr.push([rnd(.4, 1), rnd(6.28)]); }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos, 3)); HALO ||= halo();
  const add2 = !['neige', 'petales'].includes(type), pt = new T.Points(pg, new T.PointsMaterial({ map: HALO, color: coul, size: { neige: .11, petales: .15, braises: .1, bulles: .13, vapeur: .5, etoiles: .09 }[type] || .07, transparent: true, opacity: { vapeur: .07 }[type] || .75, depthWrite: false, blending: add2 ? T.AdditiveBlending : T.NormalBlending })); pt.frustumCulled = false; g.add(pt);
  const vy = { neige: -.45, petales: -.35, braises: .8, bulles: .6, vapeur: .3, pollen: .08 }[type] || .04;
  anim.push((q, dt) => { for (let i = 0; i < np; i++) { const [v, a] = gr[i]; let y = pos[i * 3 + 1] + vy * v * dt; if (y > 5) y = SOL; if (y < SOL) y = 5; pos[i * 3 + 1] = y; pos[i * 3] += Math.sin(q * .7 * v + a) * dt * (type === 'petales' ? .5 : .16); } pg.attributes.position.needsUpdate = true; });
  return { g, w, mm, vantaux, ouverture, fond, anim, cle, app, hemi, flammes, ar };
}

/* ---------- objets de chaque monde ---------- */
const cyl = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n), boule = (r, n = 20) => new T.SphereGeometry(r, n, n * .7 | 0), mat = (c, r = .6, m = 0, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...o });
const deux = f => [-1, 1].forEach(f);
const OBJETS = {
  manoir({ g, add, mm, feu, w, anim }) {
    const cire = mat(0xf6e6c4, .6, 0, { emissive: 0xff9a40, emissiveIntensity: .25 });
    deux(c => { add(new T.RoundedBoxGeometry(.3, .8, .1, 2, .04), mm, c * 2.95, .3, -.15); for (const k of [-1, 0, 1]) { const x = c * 2.95 + k * .28, y = .45 + (k ? 0 : .22), z = .25; add(new T.TorusGeometry(.14, .025, 8, 20, Math.PI), mm, x - k * .14, y - .1, .1).rotation.z = Math.PI; add(cyl(.12, .05, .08), mm, x, y - .02, z); add(cyl(.05, .05, .34), cire, x, y + .18, z); const fl = add(new T.SphereGeometry(.05, 12, 12).scale(1, 2, 1), feu, x, y + .44, z); fl.castShadow = false; const l = lueur(w.lueur, .9, .55); l.position.set(x, y + .45, z + .05); g.add(l); anim.push(t => { const s = 1 + .18 * Math.sin(t * 11 + k * 3 + c); fl.scale.set(1, s, 1); l.material.opacity = .45 + .12 * s; }); } });
    const tapis = add(new T.PlaneGeometry(3.3, 22), mat(0x7a1622, .95), 0, SOL + .012, 11); tapis.rotation.x = -Math.PI / 2; deux(c => { const b = add(new T.PlaneGeometry(.14, 22), mat(0xd9a13f, .6, .3), c * 1.42, SOL + .018, 11); b.rotation.x = -Math.PI / 2; });
    deux(c => { const a = add(new T.RoundedBoxGeometry(1.7, 2.2, .08, 2, .03), mm, c * 5.1, 1, -.2); const t = add(new T.PlaneGeometry(1.45, 1.95), mat(0x2b3a4a, .4), c * 5.1, 1, -.15); add(new T.CircleGeometry(.42, 30), mat(0xf2d9a0, .7), c * 5.1 + .2, 1.35, -.14); add(new T.CircleGeometry(.8, 3), mat(0x18242e, .8), c * 5.1, .3, -.13).rotation.z = Math.PI / 2; });
  },
  serre({ g, add, mm, w, anim }) {
    const f = new T.Shape(); f.moveTo(0, 0); f.quadraticCurveTo(.2, .35, 0, 1); f.quadraticCurveTo(-.2, .35, 0, 0); const fg = new T.ShapeGeometry(f, 8), verts = [0x3f9a4e, 0x5cc062, 0x2f7d55, 0x8fd060].map(c => mat(c, .55, 0, { side: T.DoubleSide }));
    deux(c => { for (let l = 0; l < 7; l++) { const lian = new T.Group(); lian.position.set(c * (1.9 + l * .42 + rnd(.2)), 4.5 - l * .1, .35 + rnd(.3)); g.add(lian); const n = 7 + (rnd(7) | 0); for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const m = new T.Mesh(fg, verts[(i + l) % 4]); m.scale.setScalar(.36 + rnd(.2)); m.position.set(0, -i * .27, 0); m.rotation.set(rnd(-.5, .5), rnd(-.5, .5), s * 2 + rnd(.4)); m.castShadow = true; lian.add(m); } anim.push(t => lian.rotation.z = Math.sin(t * .8 + l) * .035); }
      add(cyl(.55, .38, .8, 24), mat(0xc4683f, .8), c * 2.95, SOL + .4, .9); add(new T.TorusGeometry(.55, .06, 8, 30), mat(0xd07a4c, .8), c * 2.95, SOL + .8, .9).rotation.x = Math.PI / 2; const pl = new T.Group(); pl.position.set(c * 2.95, SOL + .8, .9); g.add(pl); for (let i = 0; i < 26; i++) { const m = new T.Mesh(fg, verts[i % 4]); const a = i * 2.4; m.scale.setScalar(rnd(.8, 1.5)); m.rotation.set(rnd(.15, .9), a, 0, 'YXZ'); m.castShadow = true; pl.add(m); } anim.push(t => pl.rotation.z = Math.sin(t * .9 + c) * .03);
      for (let i = 0; i < 3; i++) { const y = SOL + 1.5 + i * .5, x = c * (2.6 + i * .3); const fl = add(boule(.09), mat(0xff7ab0, .5, 0, { emissive: 0xff3f90, emissiveIntensity: .8 }), x, y, 1.2); const h = lueur(0xff7ab0, .7, .3); h.position.copy(fl.position); g.add(h); } });
  },
  tombeau({ g, add, mm, w, anim }) {
    const or = mat(0xffc648, .25, 1), bleu = mat(0x1a7f8a, .4, .2);
    deux(c => { const o = add(new T.CylinderGeometry(.32, .52, 4.6, 4), materiau('blocs', 0xdca866, .8), c * 3.15, SOL + 2.3, .5); o.rotation.y = Math.PI / 4; add(new T.ConeGeometry(.46, .6, 4), or, c * 3.15, SOL + 4.9, .5).rotation.y = Math.PI / 4; for (let i = 0; i < 4; i++) add(new T.TorusGeometry(.1, .025, 6, 20), i % 2 ? bleu : or, c * 3.15, SOL + 1.3 + i * .7, .93 - i * .035);
      add(cyl(.42, .12, .32, 24), or, c * 2.85, SOL + .95, 2); add(cyl(.07, .2, .8), or, c * 2.85, SOL + .4, 2); const l = lueur(0xff9a30, 1.6, .7); l.position.set(c * 2.85, SOL + 1.35, 2.1); g.add(l); for (let i = 0; i < 4; i++) { const f = add(new T.ConeGeometry(.12, .5, 8), new T.MeshStandardMaterial({ color: 0, emissive: 0xff8a20, emissiveIntensity: 3 }), c * 2.85 + (i % 2 - .5) * .18, SOL + 1.25, 2 + (i > 1) * .14); f.castShadow = false; anim.push(t => { f.scale.y = 1 + .35 * Math.sin(t * 10 + i * 2); l.material.opacity = .6 + .1 * Math.sin(t * 13); }); } });
    deux(c => { const a = add(new T.CylinderGeometry(1.1, 1.1, .1, 30, 1, false, 0, Math.PI), or, c * 5.5, 1.4, -.2); a.rotation.set(Math.PI / 2, c * 0, 0); add(boule(.35), bleu, c * 5.5, 1.4, -.1); });
  },
  glacier({ g, add, w, anim }) {
    const gl = new T.MeshStandardMaterial({ color: 0xbfe8ff, roughness: .08, metalness: .1, transparent: true, opacity: .82, emissive: 0x2a7fd0, emissiveIntensity: .35, flatShading: true });
    deux(c => { for (let i = 0; i < 9; i++) { const h = rnd(.8, 3.4) * (i < 3 ? 1.2 : .7), m = add(new T.ConeGeometry(.14 + h * .09, h, 6), gl, c * (2.65 + rnd(1.8)), SOL + h / 2 - .1, rnd(.2, 2.2)); m.rotation.set(rnd(-.2, .2), rnd(3), -c * rnd(.02, .3)); } });
    for (let i = 0; i < 26; i++) { const h = rnd(.4, 1.5), m = add(new T.ConeGeometry(.05 + h * .06, h, 6), gl, rnd(-6, 6), 5.3 - h / 2 + Math.abs(rnd(-1, 1)), rnd(.1, .8)); m.rotation.x = Math.PI; }
    deux(c => { const l = lueur(w.lueur, 3, .25); l.position.set(c * 3, -1.4, 1); g.add(l); });
  },
  horloge({ g, add, mm, w, anim }) {
    const cu = [mat(0xb5622e, .32, 1), mat(0xd9a24a, .28, 1), mat(0x7d8a8c, .35, 1)];
    [[2.95, 1.9, .75, 14], [3.9, 1.05, .55, 10], [3.1, -.1, .9, 16], [4.3, -.7, .5, 9], [3.0, -1.75, .6, 11], [4.7, 2.3, .95, 17], [2.2, 4.3, .6, 11], [.0, 4.75, .45, 9]].forEach(([x, y, r, n], i) => deux(c => { if (!x && c > 0) return; const m = add(dents(r, n, .12), cu[i % 3], c * x, y, -.15 + (i % 2) * .17); const v = (i % 2 ? 1 : -1) * c * 4 / n; anim.push(t => m.rotation.z = Math.floor(t * 2) * v * .2 + Math.min(1, (t * 2 % 1) * 5) * v * .2); }));
    deux(c => { add(cyl(.13, .13, 8, 20), cu[0], c * 5.5, 0, .1); add(cyl(.09, .09, 8, 20), cu[1], c * 5.15, 0, .1); const p = new T.Group(); p.position.set(c * 2.7, SOL + 2.2, .9); g.add(p); add(cyl(.02, .02, 1.6), cu[1], 0, -.8, 0, p); add(cyl(.28, .28, .06, 30).rotateX(Math.PI / 2), cu[1], 0, -1.6, 0, p); anim.push(t => p.rotation.z = Math.sin(t * Math.PI) * .28); });
  },
  abysses({ g, add, w, anim }) {
    const co = [0xff6f8f, 0xffa35c, 0xc77dff, 0x4fe0c0].map(c => mat(c, .5, 0, { emissive: c, emissiveIntensity: .28 }));
    deux(c => { for (let k = 0; k < 6; k++) { const b = (x, y, z, a, l, r, n) => { const m = add(new T.CapsuleGeometry(r, l, 4, 8), co[k % 4], x + Math.sin(a) * l / 2, y + Math.cos(a) * l / 2, z); m.rotation.z = -a; if (n) for (const d of [-.45, .1, .5]) b(x + Math.sin(a) * l, y + Math.cos(a) * l, z + rnd(-.1, .1), a + d, l * .7, r * .72, n - 1); }; b(c * (2.7 + k * .4), SOL, .4 + rnd(1.8), rnd(-.15, .15), rnd(.35, .6), .075, 2); }
      const al = []; for (let i = 0; i < 9; i++) { const m = add(new T.PlaneGeometry(.16, rnd(2, 4), 1, 10).translate(0, 1.5, 0), mat(0x1f9a78, .6, 0, { side: T.DoubleSide }), c * (2.9 + rnd(2.4)), SOL - .2, rnd(-.1, .5)); al.push(m); const p = m.geometry.attributes.position; anim.push(t => { for (let j = 0; j < p.count; j++) p.setX(j, (j % 2 - .5) * .16 + Math.sin(t * 1.2 + p.getY(j) * 1.4 + i) * .06 * (p.getY(j) + .5)); p.needsUpdate = true; }); } });
    for (let i = 0; i < 4; i++) { const m = new T.Group(), c = i % 2 ? 1 : -1; m.position.set(c * rnd(2.5, 3.6), rnd(0, 3), rnd(.6, 2)); g.add(m); const cl = [0x7ff5ff, 0xff9ad8][i % 2]; add(new T.SphereGeometry(.26, 20, 12, 0, 6.3, 0, 1.6), mat(cl, .2, 0, { transparent: true, opacity: .6, emissive: cl, emissiveIntensity: .7, side: T.DoubleSide }), 0, 0, 0, m); for (let j = 0; j < 6; j++) add(cyl(.012, .004, .6, 5), mat(cl, .4, 0, { emissive: cl, emissiveIntensity: .6 }), Math.cos(j) * .15, -.3, Math.sin(j) * .15, m); const l = lueur(cl, 1.2, .3); m.add(l); const y = m.position.y; anim.push(t => { m.position.y = y + Math.sin(t * .6 + i * 2) * .35; const s = 1 + .1 * Math.sin(t * 2.2 + i); m.scale.set(s, 2 - s, s); }); }
  },
  volcan({ g, add, w, anim }) {
    const ro = materiau('roche', 0x5a4644, 1, { lave: 3.5 });
    deux(c => { for (let i = 0; i < 9; i++) { const r = rnd(.3, .8), m = add(new T.IcosahedronGeometry(r, 1), ro, c * (2.7 + rnd(2.6)), SOL + r * .4 + (i < 3 ? rnd(1.2) : 0), rnd(.1, 2.6)); m.rotation.set(rnd(3), rnd(3), 0); m.scale.y = rnd(.8, 1.7); }
      const lv = new T.Mesh(new T.PlaneGeometry(.5, 9), new T.MeshStandardMaterial({ color: 0, emissive: 0xff5a14, emissiveIntensity: 2.4, emissiveMap: matiere('roche').map.clone() })); lv.material.emissiveMap.repeat.set(.4, 2); lv.position.set(c * 3.2, 1, -.22); g.add(lv); const l = lueur(0xff4a10, 4, .35); l.position.set(c * 3.2, SOL + .4, .5); g.add(l); anim.push(t => { lv.material.emissiveMap.offset.y = t * .12; l.material.opacity = .3 + .08 * Math.sin(t * 3 + c); }); });
  },
  temple({ g, add, w, anim }) {
    const rouge = mat(0xc42a20, .3), noir = mat(0x1a1418, .4), pap = mat(0xffe0b0, .8, 0, { emissive: 0xff8a30, emissiveIntensity: .95 });
    deux(c => { add(cyl(.2, .24, 8, 24), rouge, c * 3.05, 1, .5); add(cyl(.28, .3, .5, 24), noir, c * 3.05, SOL + .25, .5); });
    add(new T.RoundedBoxGeometry(8.4, .32, .45, 2, .05), rouge, 0, 4.55, .5); add(new T.RoundedBoxGeometry(9.4, .2, .6, 2, .05), noir, 0, 4.95, .5);
    deux(c => [[2.55, 2.6, 1.2, .32], [3.8, 1.9, 1, .42], [4.7, 3, .7, .3]].forEach(([x, y, z, r], i) => { const p = new T.Group(); p.position.set(c * x, 4.5, z); g.add(p); const d = 4.5 - y; add(cyl(.01, .01, d, 5), noir, 0, -d / 2, 0, p); const b = add(new T.SphereGeometry(r, 24, 16), pap, 0, -d, 0, p); b.scale.y = 1.12; for (let k = -2; k < 3; k++) { const q = add(new T.TorusGeometry(r * Math.cos(k * .5) * 1.005, .01, 5, 30), noir, 0, -d + Math.sin(k * .5) * r * 1.12, 0, p); q.rotation.x = Math.PI / 2; } add(cyl(r * .5, r * .5, .08), noir, 0, -d + r * 1.1, 0, p); add(cyl(r * .5, r * .5, .08), noir, 0, -d - r * 1.1, 0, p); const l = lueur(0xff9a40, r * 5, .4); l.position.y = -d; p.add(l); anim.push(t => p.rotation.z = Math.sin(t * .9 + i + c) * .05); }));
    deux(c => { for (let i = 0; i < 46; i++) add(new T.IcosahedronGeometry(rnd(.08, .2), 0), mat([0xffb3c8, 0xff8fb0, 0xffd6e2][i % 3], .8), c * (2.5 + rnd(3.2)), 3.4 + rnd(-.9, 1.4), rnd(.9, 2)).castShadow = i % 3 == 0; });
  },
  station({ g, add, mm, w, anim }) {
    const neon = c => new T.MeshStandardMaterial({ color: 0, emissive: c, emissiveIntensity: 3 }), bl = neon(0x5c7dff), ro = neon(0xff3fc0), gris = mat(0x39425c, .35, .7);
    deux(c => { add(new T.RoundedBoxGeometry(.09, 7.2, .08, 2, .03), bl, c * 2.75, .4, -.05); add(new T.RoundedBoxGeometry(.05, 7.2, .08, 2, .02), ro, c * 2.95, .4, -.05); add(new T.RoundedBoxGeometry(.5, 9, .5, 3, .08), gris, c * 3.6, 0, .2);
      const hu = add(new T.CircleGeometry(.95, 48), new T.MeshBasicMaterial({ map: espace() }), c * 5.1, 1.1, -.18); add(new T.TorusGeometry(.98, .12, 14, 48), gris, c * 5.1, 1.1, -.15); add(new T.TorusGeometry(1.12, .03, 8, 48), bl, c * 5.1, 1.1, -.12);
      const b = add(new T.PlaneGeometry(.07, 24), bl, c * 1.9, SOL + .02, 12); b.rotation.x = -Math.PI / 2;
      add(new T.RoundedBoxGeometry(.95, .95, .95, 3, .07), gris, c * 2.95, SOL + .48, 1); add(new T.RoundedBoxGeometry(.5, .06, .97, 2, .02), ro, c * 2.95, SOL + .6, 1.01); });
    anim.push(t => ro.emissiveIntensity = 2.6 + Math.sin(t * 2) * .7);
  },
  ciel({ g, add, mm, w, anim }) {
    const ma = materiau('marbre', 0xffffff, 1), nu = mat(0xffffff, .9, 0, { emissive: 0xb8a0ff, emissiveIntensity: .25 });
    deux(c => { [3.1, 4.9].forEach(x => { add(cyl(.3, .34, 7, 24), ma, c * x, .4, .5); add(cyl(.42, .42, .25, 24), mm, c * x, SOL + .12, .5); add(cyl(.45, .34, .3, 24), mm, c * x, 3.9, .5); });
      for (let i = 0; i < 12; i++) { const r = rnd(.25, .6); add(boule(r, 16), nu, c * (2.6 + rnd(3)), SOL + r * .3, rnd(.9, 3)).scale.y = .7; } });
    for (let i = 0; i < 7; i++) { const a = add(i % 2 ? new T.OctahedronGeometry(.16) : boule(.13), mm, (i % 2 ? 1 : -1) * rnd(2.35, 3), rnd(-1.5, 4), rnd(.8, 2)), y = a.position.y; const l = lueur(w.lueur, .9, .3); g.add(l); anim.push(t => { a.position.y = y + Math.sin(t * .8 + i) * .2; a.rotation.y = t + i; l.position.copy(a.position); }); }
  },
};
function espace() { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(90, 170, 10, 128, 128, 200); g.addColorStop(0, '#5a3fd0'); g.addColorStop(.4, '#1b1a5a'); g.addColorStop(1, '#04050f'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 130; i++) { x.fillStyle = `rgba(255,255,255,${rnd(.3, 1)})`; const s = rnd(2.2); x.fillRect(rnd(256), rnd(256), s, s); } const p = x.createRadialGradient(150, 90, 5, 165, 105, 52); p.addColorStop(0, '#ffd9a0'); p.addColorStop(.6, '#e0704a'); p.addColorStop(1, '#5a1f3a'); x.fillStyle = p; x.beginPath(); x.arc(165, 105, 48, 0, 7); x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
