// Bibliothèque de formes paramétriques : engrenages, vis, colonnes tournées, rails balayés. Matières fabriquées par le code.
import * as T from 'three'; import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const V = (x, y, z) => new T.Vector3(x, y, z), TAU = Math.PI * 2;
const alea = (g => () => ((g = (g * 1664525 + 1013904223) >>> 0) / 4294967296))(7);
const toile = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c };
const tex = (c, rx = 1, ry = 1, srgb) => { const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t };
/** Veinage de bois : u dans le fil. Dessiné ligne par ligne, raccord parfait sur les bords. */
function veines(base, fonce, clair, n = 90) { return toile(512, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { const y = alea() * h, a = 1 + alea() * 5, k = 1 + (alea() * 2 | 0), ph = alea() * TAU, ep = .4 + alea() * 2.4; g.strokeStyle = alea() < .62 ? fonce : clair; g.globalAlpha = .05 + alea() * .2; g.lineWidth = ep; for (const d of [-h, 0, h]) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + d + Math.sin(x / w * TAU * k + ph) * a); g.stroke() } } for (let i = 0; i < 700; i++) { g.globalAlpha = .1 + alea() * .16; g.fillStyle = fonce; g.fillRect(alea() * w, alea() * h, 4 + alea() * 16, .7) } }) }
const brosse = () => toile(256, 256, (g, w, h) => { g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 90 + alea() * 120 | 0; g.globalAlpha = .16; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, alea() * h, w, .5 + alea()) } for (let i = 0; i < 26; i++) { g.globalAlpha = .06; g.fillStyle = '#fff'; g.beginPath(); g.arc(alea() * w, alea() * h, 6 + alea() * 26, 0, TAU); g.fill() } });
export let MAT = null;
export function matieres() {
  if (MAT) return MAT; const br = tex(brosse(), 1, 1), P = o => new T.MeshPhysicalMaterial(o), S = o => new T.MeshStandardMaterial(o), er = tex(veines('#d9a066', '#8a4f22', '#f3cf9b'), .5, 1, 1), no = tex(veines('#7d4a2c', '#3a1c0d', '#a8683f'), .5, 1, 1);
  MAT = {
    bois: P({ map: er, roughness: .5, clearcoat: .55, clearcoatRoughness: .22, bumpMap: er, bumpScale: .4 }), noyer: P({ map: no, roughness: .46, clearcoat: .7, clearcoatRoughness: .18 }),
    laiton: S({ color: '#e0aa4c', metalness: 1, roughness: .44, roughnessMap: br }), cuivre: S({ color: '#d9764a', metalness: 1, roughness: .46, roughnessMap: br }), acier: S({ color: '#cfd4da', metalness: 1, roughness: .34, roughnessMap: br }), noir: S({ color: '#3b3f47', metalness: .9, roughness: .62, roughnessMap: br }),
    verre: P({ color: '#dff1f4', roughness: .04, metalness: 0, transparent: true, opacity: .17, envMapIntensity: 2.4, depthWrite: false, side: T.DoubleSide, specularIntensity: 1 }),
    cuir: S({ color: '#4b2a1c', roughness: .85 }), email: P({ color: '#1f6f78', roughness: .3, clearcoat: 1, clearcoatRoughness: .08 }), rouge: P({ color: '#b5342b', roughness: .32, clearcoat: 1, clearcoatRoughness: .08 }), eau: P({ color: '#6fc3d6', roughness: .05, transparent: true, opacity: .55, envMapIntensity: 1.6 }), braise: S({ color: '#ff8a3a', emissive: '#ff6a1a', emissiveIntensity: 2.2 }), lampe: S({ color: '#ffe2ae', emissive: '#ffc978', emissiveIntensity: 2.4 }) };
  return MAT;
}
/** Assemble des géométries par matière : une machine détaillée = une poignée de dessins. */
export class Lot {
  constructor() { this.m = {} }
  met(g, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, e = 1) { const M = new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), typeof e === 'number' ? V(e, e, e) : V(...e)); return this.brut(g.clone().applyMatrix4(M), mat) }
  brut(g, mat) { if (g.index) g = g.toNonIndexed(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); g.morphAttributes = {}; (this.m[mat] ||= []).push(g); return this }
  groupe(ombre = true) { const G = new T.Group(); for (const k in this.m) { const g = mergeGeometries(this.m[k]), o = new T.Mesh(g, matieres()[k]); o.castShadow = ombre && k !== 'verre' && k !== 'eau'; o.receiveShadow = k !== 'verre'; if (k === 'verre') o.renderOrder = 3; G.add(o) } return G }
}
const cache = {}, memo = (k, f) => cache[k] ||= f();
export const cyl = (r, h, n = 24, r2 = r) => memo(['c', r, h, n, r2].join(), () => new T.CylinderGeometry(r2, r, h, n));
export const boite = (x, y, z, b = .02) => memo(['b', x, y, z, b].join(), () => { const s = new T.Shape(), a = x / 2 - b, c = y / 2 - b; s.moveTo(-a, -c); s.lineTo(a, -c); s.lineTo(a, c); s.lineTo(-a, c); const g = new T.ExtrudeGeometry(s, { depth: Math.max(.001, z - 2 * b), bevelSize: b, bevelThickness: b, bevelSegments: 2, steps: 1 }); g.translate(0, 0, -(z - 2 * b) / 2); uvBoite(g); return g });
function uvBoite(g) { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; g.computeBoundingBox(); const s = g.boundingBox.getSize(V()), L = [s.x, s.y, s.z], a = L.indexOf(Math.max(...L)); for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)], m = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], b = [0, 1, 2].filter(k => k !== a).sort((x, y) => m[x] - m[y])[0]; u.setXY(i, q[a] * .6 + .3, q[b] * 1.1 + .4) } }
export const tore = (R, r, a = TAU, n = 40) => memo(['t', R, r, a, n].join(), () => new T.TorusGeometry(R, r, 8, n, a));
export const tour = (P, n = 28) => memo('l' + P.join(), () => new T.LatheGeometry(P.map(p => new T.Vector2(p[0], p[1])), n));
export const boule = (r, n = 20) => memo('s' + r + n, () => new T.SphereGeometry(r, n, n * .7 | 0));
/** Engrenage : z dents, module m (rayon primitif = m z / 2), axe z. */
export const engrenage = (z, m = .05, e = .1, bras = 5) => memo(['e', z, m, e, bras].join(), () => {
  const R = m * z / 2, ra = R + m * .9, rf = R - m * 1.1, s = new T.Shape(), p = TAU / z; for (let i = 0; i < z; i++) for (const [a, r] of [[-.29, rf], [-.17, ra], [.17, ra], [.29, rf]]) { const t = (i + a) * p; s[i || a > -.29 ? 'lineTo' : 'moveTo'](Math.cos(t) * r, Math.sin(t) * r) } s.closePath();
  const moy = Math.max(.05, R * .2), jan = rf - Math.max(.035, R * .16); if (jan - moy > .06) for (let i = 0; i < bras; i++) { const a = TAU / bras, d1 = .045 / jan + .04, d0 = Math.min(a * .42, .035 / moy), h = new T.Path(); h.absarc(0, 0, jan, i * a + d1, (i + 1) * a - d1, false); h.absarc(0, 0, moy, (i + 1) * a - d0, i * a + d0, true); s.holes.push(h) }
  const c = new T.Path(); c.absarc(0, 0, Math.min(.03, moy * .5), 0, TAU, true); s.holes.push(c); const g = new T.ExtrudeGeometry(s, { depth: e - .02, bevelSize: .008, bevelThickness: .01, bevelSegments: 1, curveSegments: 10 }); g.translate(0, 0, -e / 2 + .01); return g });
export const vis = r => memo('v' + r, () => { const h = new T.CylinderGeometry(r * .8, r, r * .7, 14), a = new T.BoxGeometry(r * 1.5, r * .12, r * .2); a.translate(0, r * .34, 0); return mergeGeometries([h.toNonIndexed(), a.toNonIndexed()]) });
export const ecrou = r => memo('h' + r, () => new T.CylinderGeometry(r, r, r * .8, 6));
/** Colonne tournée, posée sur la table, avec embase et bague. */
export function colonne(L, x, z, h, r = .055, mat = 'laiton') { if (h < .12) return; L.met(cyl(r * 2.6, .05, 28), 'noyer', x, .025, z); L.met(tour([[r * 2.1, 0], [r * 2.1, .02], [r * 1.5, .05], [r * 1.35, .09], [r, .13]].map(p => [p[0], p[1]]), 24), mat, x, .05, z); L.met(cyl(r, 1, 16), mat, x, .05 + (h - .05) / 2, z, 0, 0, 0, [1, h - .05, 1]); if (h > .7) L.met(tour([[r, -.05], [r * 1.5, -.03], [r * 1.7, 0], [r * 1.5, .03], [r, .05]], 20), mat, x, h * .5, z) }
/** Balaye un profil [(u,v)…] le long d'une voie. */
export function balayer(v, prof, ferme, d = 0, f = v.len, pas = 2) {
  const i0 = Math.round(d / v.h), i1 = Math.round(f / v.h), I = []; for (let i = i0; i < i1; i += pas) I.push(i); I.push(i1); const n = prof.length, m = I.length, pos = new Float32Array(m * n * 3), uv = new Float32Array(m * n * 2), idx = []; let per = [0]; for (let j = 1; j < n; j++) per.push(per[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
  I.forEach((i, a) => { const q = i * 3, { C, T: t, U } = v, rx = t[q + 1] * U[q + 2] - t[q + 2] * U[q + 1], ry = t[q + 2] * U[q] - t[q] * U[q + 2], rz = t[q] * U[q + 1] - t[q + 1] * U[q]; for (let j = 0; j < n; j++) { const [u, w] = prof[j], k = (a * n + j) * 3; pos[k] = C[q] + rx * u + U[q] * w; pos[k + 1] = C[q + 1] + ry * u + U[q + 1] * w; pos[k + 2] = C[q + 2] + rz * u + U[q + 2] * w; uv[(a * n + j) * 2] = i * v.h * .6; uv[(a * n + j) * 2 + 1] = per[j] * 1.4 } });
  const nn = ferme ? n : n - 1; for (let a = 0; a < m - 1; a++) for (let j = 0; j < nn; j++) { const p = a * n + j, q = a * n + (j + 1) % n, r = p + n, s = q + n; idx.push(p, q, r, q, s, r) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const rond = (r, x, y, n = 9) => { const P = []; for (let i = 0; i <= n; i++) { const a = -i / n * TAU; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]) } return P };
const arc = (r, a, b, n) => { const P = []; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; P.push([Math.cos(t) * r, Math.sin(t) * r]) } return P };
/** Facettes nettes : chaque arête du profil a ses propres sommets. */
function balayerNet(L, v, segs, mat, d, f) { for (const s of segs) L.brut(balayer(v, s, false, d, f), mat) }
const E = Math.PI, GORGE = [...arc(.212, E * 1.0, E * 2.0, 14)];
const PROFIL = [[...GORGE].reverse(), [[-.212, 0], [-.212, .07], [-.225, .085]].reverse().map(p => p), [[-.225, .085], [-.285, .085], [-.3, .07]].reverse(), [[-.3, .07], [-.3, -.2]].reverse(), [[-.3, -.2], [-.24, -.29]].reverse(), [[-.24, -.29], [.24, -.29]].reverse(), [[.24, -.29], [.3, -.2]].reverse(), [[.3, -.2], [.3, .07]].reverse(), [[.3, .07], [.285, .085], [.225, .085]].reverse(), [[.225, .085], [.212, .07], [.212, 0]].reverse()];
const mPos = (v, s) => { const i = Math.min(v.n, Math.round(s / v.h)) * 3, { C, T: t, U } = v, X = V(t[i], t[i + 1], t[i + 2]), Y = V(U[i], U[i + 1], U[i + 2]), Z = V().crossVectors(X, Y); return new T.Matrix4().makeBasis(X, Y, Z).setPosition(C[i], C[i + 1], C[i + 2]) };
export const poserSur = (L, v, s, g, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const M = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z); L.brut(g.clone().applyMatrix4(M).applyMatrix4(mPos(v, s)), mat) };
/** Habille une voie avec la matière de son rail. */
export function habiller(L, v, mat = v.mat, bouts = true) {
  const n = v.len;
  if (mat === 'bois') { balayerNet(L, v, PROFIL, 'bois'); L.brut(balayer(v, [[-.302, -.055], [-.302, -.075]], false), 'laiton'); L.brut(balayer(v, [[.302, -.075], [.302, -.055]], false), 'laiton'); for (const [s, k] of [[.004, 1], [n - .004, -1]]) { const f = new T.Shape([[-.3, .07], [-.285, .085], [-.225, .085], [-.212, .07], ...arc(.212, E, 2 * E, 12), [.212, .07], [.225, .085], [.285, .085], [.3, .07], [.3, -.2], [.24, -.29], [-.24, -.29], [-.3, -.2]].map(p => new T.Vector2(p[0], p[1]))); const g = new T.ShapeGeometry(f); g.rotateY(k > 0 ? -E / 2 : E / 2); poserSur(L, v, s, g, 'bois') } for (let s = .3; s < n - .15; s += 1.15) for (const z of [-.302, .302]) poserSur(L, v, s, vis(.034), 'laiton', 0, -.15, z, z > 0 ? E / 2 : -E / 2) }
  else if (mat === 'verre') { L.brut(balayer(v, rond(.245, 0, 0, 22), false), 'verre'); const k = Math.max(1, Math.round(n / 1.5)); for (let i = 0; i <= k; i++) poserSur(L, v, Math.min(n - .03, Math.max(.03, n * i / k)), tore(.255, .02), 'laiton', 0, 0, 0, 0, E / 2) }
  else { const m = mat === 'acier' ? 'acier' : 'laiton', r = mat === 'acier' ? .034 : .028; for (const x of [-.13, .13]) L.brut(balayer(v, rond(r, x, -.187 - (r - .028)), false), m); for (const x of [-.238, .238]) L.brut(balayer(v, rond(.015, x, .03, 6), false), m); if (mat === 'acier') L.brut(balayer(v, rond(.05, 0, -.4), false), 'rouge'); const k = Math.max(1, Math.round(n / .55)); for (let i = 0; i <= k; i++) { const s = Math.min(n - .02, Math.max(.02, n * i / k)); poserSur(L, v, s, tore(.24, .016, E, 14), m, 0, .03, 0, E, E / 2); if (mat === 'acier') poserSur(L, v, s, cyl(.018, .18, 8), 'acier', 0, -.3, 0) } }
}
