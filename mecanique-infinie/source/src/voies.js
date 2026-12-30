// Voies : toute surface où une bille roule est une courbe échantillonnée, avec un profil en gouttière ou en tube.
export const RB = .16, JEU = .05, MUR = .2, PAS = .05;   // rayon des billes, jeu dans la gouttière, hauteur utile des bords, pas d'échantillonnage
export const MATS = { // k : frottement, son : timbre
  bois: { k: .3, prix: 1, son: 0 }, laiton: { k: .18, prix: 2, son: 1 }, verre: { k: .12, prix: 4, son: 2, tube: 1 }, acier: { k: .07, prix: 6, son: 3 } };

/** Construit une voie à partir de points [x,y,z] et, si besoin, de verticales locales. */
export function voie(cle, P, o = {}) {
  // ré-échantillonnage à pas régulier
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const len = L[L.length - 1], n = Math.max(2, Math.round(len / PAS)), h = len / n, C = new Float64Array((n + 1) * 3), T = new Float64Array((n + 1) * 3), U = new Float64Array((n + 1) * 3);
  for (let i = 0, j = 1; i <= n; i++) { const s = i * h; while (j < P.length - 1 && L[j] < s) j++; const f = Math.min(1, (s - L[j - 1]) / (L[j] - L[j - 1] || 1)); for (let k = 0; k < 3; k++) { C[i * 3 + k] = P[j - 1][k] + (P[j][k] - P[j - 1][k]) * f; if (o.haut) U[i * 3 + k] = o.haut[j - 1][k] + (o.haut[j][k] - o.haut[j - 1][k]) * f } }
  for (let i = 0; i <= n; i++) {
    const a = Math.max(0, i - 1) * 3, b = Math.min(n, i + 1) * 3; let x = C[b] - C[a], y = C[b + 1] - C[a + 1], z = C[b + 2] - C[a + 2], m = Math.hypot(x, y, z); x /= m; y /= m; z /= m; const q = i * 3; T[q] = x; T[q + 1] = y; T[q + 2] = z;
    let ux = o.haut ? U[q] : 0, uy = o.haut ? U[q + 1] : 1, uz = o.haut ? U[q + 2] : 0; const d = ux * x + uy * y + uz * z; ux -= d * x; uy -= d * y; uz -= d * z; m = Math.hypot(ux, uy, uz) || 1; U[q] = ux / m; U[q + 1] = uy / m; U[q + 2] = uz / m }
  const M = MATS[o.mat || 'laiton'];
  return { cle, n, h, len, C, T, U, mat: o.mat || 'laiton', k: M.k, son: M.son, tube: o.tube ?? !!M.tube, mur: o.mur ?? MUR, suiv: null, prec: null, portes: [], piece: o.piece ?? null, rail: o.rail ?? null, nu: o.nu };
}
const F = { cx: 0, cy: 0, cz: 0, tx: 0, ty: 0, tz: 0, ux: 0, uy: 0, uz: 0 };
/** Repère de la voie à l'abscisse s (objet partagé : à lire tout de suite). */
export function repere(v, s, o = F) {
  const f = Math.max(0, Math.min(v.n - 1e-9, s / v.h)), i = f | 0, a = f - i, b = 1 - a, p = i * 3, q = p + 3, { C, T, U } = v;
  o.cx = C[p] * b + C[q] * a; o.cy = C[p + 1] * b + C[q + 1] * a; o.cz = C[p + 2] * b + C[q + 2] * a; o.tx = T[p] * b + T[q] * a; o.ty = T[p + 1] * b + T[q + 1] * a; o.tz = T[p + 2] * b + T[q + 2] * a; o.ux = U[p] * b + U[q] * a; o.uy = U[p + 1] * b + U[q + 1] * a; o.uz = U[p + 2] * b + U[q + 2] * a; return o;
}

/* ---------- Tracé automatique : lignes et arcs de cercle (chemins de Dubins) ---------- */
const TP = Math.PI * 2, mod = a => ((a % TP) + TP) % TP;
/** Chemin entre deux points orientés. mot : LSL, RSR, LSR, RSL. Renvoie [t, p, q, sens1, sens2] ou null. */
function dubins(A, B, R, mot) {
  const dx = (B.x - A.x) / R, dz = (B.z - A.z) / R, D = Math.hypot(dx, dz), th = Math.atan2(dz, dx), a = mod(A.a - th), b = mod(B.a - th), sa = Math.sin(a), sb = Math.sin(b), ca = Math.cos(a), cb = Math.cos(b), cab = Math.cos(a - b); let t, p2, q, tmp;
  if (mot === 'LSL') { p2 = 2 + D * D - 2 * cab + 2 * D * (sa - sb); if (p2 < 0) return null; tmp = Math.atan2(cb - ca, D + sa - sb); t = mod(tmp - a); q = mod(b - tmp) }
  else if (mot === 'RSR') { p2 = 2 + D * D - 2 * cab + 2 * D * (sb - sa); if (p2 < 0) return null; tmp = Math.atan2(ca - cb, D - sa + sb); t = mod(a - tmp); q = mod(tmp - b) }
  else if (mot === 'LSR') { p2 = -2 + D * D + 2 * cab + 2 * D * (sa + sb); if (p2 < 0) return null; const p = Math.sqrt(p2); tmp = Math.atan2(-ca - cb, D + sa + sb) - Math.atan2(-2, p); t = mod(tmp - a); q = mod(tmp - b) }
  else { p2 = -2 + D * D + 2 * cab - 2 * D * (sa + sb); if (p2 < 0) return null; const p = Math.sqrt(p2); tmp = Math.atan2(ca + cb, D - sa - sb) - Math.atan2(2, p); t = mod(a - tmp); q = mod(b - tmp) }
  if (t > TP - 1e-6) t = 0; if (q > TP - 1e-6) q = 0; return [t, Math.sqrt(p2), q, mot[0] === 'L' ? 1 : -1, mot[2] === 'L' ? 1 : -1];
}
export const MOTS = ['LSL', 'RSR', 'LSR', 'RSL'];
/** Tracé au sol [x,z] d'un rail : A et B orientés, points de passage, tours complets ajoutés au premier ou au dernier virage. */
export function traceSol(A, B, via, R, mot, tours, ou) {
  const N = [A, ...via.map(p => ({ x: p[0], z: p[1] })), B]; for (let i = 1; i < N.length - 1; i++) N[i].a = Math.atan2(N[i + 1].z - N[i - 1].z, N[i + 1].x - N[i - 1].x);
  const P = [[A.x, A.z]]; let long = 0;
  for (let i = 1; i < N.length; i++) {
    let d = null; if (N.length === 2) d = dubins(N[0], N[1], R, mot); else for (const m of MOTS) { const e = dubins(N[i - 1], N[i], R, m); if (e && (!d || e[0] + e[1] + e[2] < d[0] + d[1] + d[2])) d = e }
    if (!d) return null; let [t, p, q, s1, s2] = d; if (tours && i === 1 && ou === 0) t += TP * tours; if (tours && i === N.length - 1 && ou === 1) q += TP * tours; long += (t + p + q) * R;
    let { x, z, a } = N[i - 1]; const arc = (g, s) => { const m = Math.ceil(g * R / .06); for (let k = 1; k <= m; k++) { const b = a + s * g * k / m; P.push([x + R * s * (Math.sin(b) - Math.sin(a)), z - R * s * (Math.cos(b) - Math.cos(a))]) } if (m) { [x, z] = P[P.length - 1]; a += s * g } };
    arc(t, s1); { const m = Math.ceil(p * R / .06), x0 = x, z0 = z; for (let k = 1; k <= m; k++) P.push([x0 + Math.cos(a) * p * R * k / m, z0 + Math.sin(a) * p * R * k / m]); if (m) [x, z] = P[P.length - 1] } arc(q, s2);
  }
  return { P, long };
}
export const PENTE_MIN = .035, PENTE_MAX = .85, PORT = -.07;
/** Donne sa hauteur au tracé : pente régulière, raccordée en douceur aux deux bouts. */
export function mettreEnPente(sol, y0, y1) {
  const { P, long } = sol, dy = y1 - y0, moy = dy / long, a = Math.min(.9, long * .3), m0 = Math.max(PORT, moy), ms = (dy - a * m0) / (long - a), O = []; let s = 0;
  const y = s => { const t = long - s; if (s < a) return y0 + m0 * s + (ms - m0) * s * s / (2 * a); if (t < a) return y1 - m0 * t - (ms - m0) * t * t / (2 * a); return y0 + a * (m0 + ms) / 2 + ms * (s - a) };
  for (let i = 0; i < P.length; i++) { if (i) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); O.push([P[i][0], y(Math.min(s, long)), P[i][1]]) }
  return { P: O, pente: -moy, max: -ms };
}
