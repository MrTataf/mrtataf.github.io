// L'île : relief, rivière, courant. Aucune dépendance au rendu, la simulation s'en sert aussi.
import { clamp, mix, lisse, bruit, fbm } from './alea.js';
export const R = 10, CY = 1.8, BORD = 9.4, FOND = -1.6, N = 256, DEMI = 10.4; // sphère : rayon, hauteur du centre ; l'eau est à y = 0
const catmull = (P, n) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))) } } o.push(P[P.length - 1]); return o };
export { catmull };
// Rivière basse : du bassin de la cascade à la mer. [x, z, demi-largeur]
export const RIV = catmull([[-2.05, -2.95, .85], [-1.55, -1.85, .5], [-.2, -1.25, .42], [1.15, -.55, .42], [1.35, .75, .44], [.15, 1.75, .46], [-.55, 2.95, .46], [.25, 4.35, .5], [1.05, 5.7, .6], [1.25, 7.2, .85], [1.3, 9, 1.4]], 12);
// Ruisseau haut : de la source au bord de la falaise. [x, z]
export const SOURCE = [-3.75, -5.75], CHUTE = [-2.52, -3.92];
export const RUI = catmull([[-3.75, -5.75], [-3.1, -5.35], [-3.15, -4.75], [-2.72, -4.4], [-2.52, -3.92]], 10);
const proche = (L, x, z) => { let m = 1e9, k = 0, t = 0; for (let i = 0; i < L.length - 1; i++) { const [ax, az] = L[i], bx = L[i + 1][0] - ax, bz = L[i + 1][1] - az, u = clamp(((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz)), d = (x - ax - bx * u) ** 2 + (z - az - bz * u) ** 2; if (d < m) { m = d; k = i; t = u } } return [Math.sqrt(m), k, t] };
export const rive = (x, z) => { const [d, k, t] = proche(RIV, x, z); return { d, w: mix(RIV[k][2], RIV[k + 1][2], t), k, t } };
const cote = a => 8.12 + .55 * Math.sin(a * 2 + .6) + .35 * Math.sin(a * 3 - 1.1) + .22 * Math.sin(a * 7 + 2) + .12 * Math.sin(a * 13);
function relief(x, z) {
  const r = Math.hypot(x, z), a = Math.atan2(z, x), c = cote(a);
  let h = .36 + (fbm(x * .38 + 9, z * .38 + 4, 3) - .5) * .42 + (fbm(x * 1.7, z * 1.7, 2) - .5) * .05;
  h += 1.05 * lisse(2.5, .5, Math.hypot(x - 4.35, (z + 3.35) * 1.05)); // butte du moulin
  h += .5 * lisse(2.4, .3, Math.hypot(x + 5.3, z - 1.6));
  // colline de la source, à gradins
  const dx = x + 3.55, dz = z + 5.05, dh = Math.hypot(dx * .82, dz * 1.02) + (fbm(x * .9 + 3, z * .9, 3) - .5) * .9;
  let col = lisse(3.15, .55, dh) * 2.95; const g = col * 2.1, m = Math.floor(g), f = g - m; col = mix(col, (m + lisse(.35, .8, f)) / 2.1, .72); h += col;
  { const d = Math.hypot(x + 2.95, z + 4.75), e = proche([[-3.3, -4.9], [-2.6, -4.12]], x, z)[0] + (bruit(x * 4, z * 4) - .5) * .22; h = mix(h, 2.62 + .12 * bruit(x * 3, z * 3), lisse(.92, .5, e)) }
  // côte : plage douce au sud, falaises au nord
  const nord = lisse(-1.5, -6, z), k = lisse(c + mix(.35, .1, nord), c - mix(1.15, .3, nord), r); h = mix(-.55 - .55 * lisse(c, BORD, r), h, k);
  // lit de la rivière
  const v = rive(x, z), lit = lisse(v.w * .55, v.w * 1.0 + .34, v.d); h = mix(Math.min(h, -.42 + .1 * bruit(x * 3, z * 3)), h, lit);
  // entaille du ruisseau
  const [d2, k2, t2] = proche(RUI, x, z); if (d2 < .8 && h > .9) h -= .24 * lisse(.4, .1, d2);
  return mix(h, FOND + .16 * (fbm(a * 2 + 20, 3, 2) - .5), lisse(BORD - .9, BORD, r));
}
export const H = new Float32Array(N * N);
for (let j = 0; j < N; j++)for (let i = 0; i < N; i++)H[j * N + i] = relief((i / (N - 1) * 2 - 1) * DEMI, (j / (N - 1) * 2 - 1) * DEMI);
export function sol(x, z) { const u = clamp((x / DEMI + 1) / 2 * (N - 1), 0, N - 1.001), v = clamp((z / DEMI + 1) / 2 * (N - 1), 0, N - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return mix(mix(H[k], H[k + 1], a), mix(H[k + N], H[k + N + 1], a), b) }
export const pente = (x, z, e = .12) => Math.hypot(sol(x + e, z) - sol(x - e, z), sol(x, z + e) - sol(x, z - e)) / (2 * e);
// Courant de surface, pour l'eau et les feuilles qui dérivent
export function courant(x, z) { const v = rive(x, z), a = RIV[v.k], b = RIV[v.k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = lisse(v.w * 1.7, v.w * .4, v.d) * lisse(8.6, 6.6, z), r = Math.hypot(x, z) || 1; return [mix(-x / r * .16, (b[0] - a[0]) / l, s), mix(-z / r * .16, (b[1] - a[1]) / l, s), s] }
