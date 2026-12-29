// Petit atelier de géométrie : accumule des formes sculptées dans un seul maillage.
import { BufferGeometry, BufferAttribute } from 'three';
export const hex = h => typeof h === 'number' ? [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255] : h;
export const mel = (a, b, t) => { a = hex(a); b = hex(b); return [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t) };
export const graine = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
// matières : 0 pierre, 1 or, 2 feuillage, 3 eau, 4 lumière, 5 ombre intérieure, 6 tissu, 7 mosaïque
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.o = [0, 0, 0]; this.q = 0; this.s = 1 }
  a(x, y, z, q, f, s = 1) { const o = this.o, k = this.q, e = this.s; const r = this.tr(x, y, z); this.o = r; this.q = k + q; this.s = e * s; f(); this.o = o; this.q = k; this.s = e }
  tn(x, z) { const q = ((this.q % 4) + 4) % 4; if (q !== Math.floor(q)) { const a = q * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [x * c - z * s, x * s + z * c] } return q === 0 ? [x, z] : q === 1 ? [-z, x] : q === 2 ? [-x, -z] : [z, -x] }
  tr(x, y, z) { const [a, b] = this.tn(x * this.s, z * this.s); return [a + this.o[0], y * this.s + this.o[1], b + this.o[2]] }
  v(x, y, z, nx, ny, nz, c, m) { const p = this.tr(x, y, z), n = this.tn(nx, nz); this.p.push(p[0], p[1], p[2]); this.n.push(n[0], ny, n[1]); this.c.push(c[0], c[1], c[2]); this.m.push(m) }
  tri(a, b, c, col, m = 0, na, nb, nc) { if (!na) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; na = nb = nc = n.map(x => x / l) } col = hex(col); this.v(...a, ...na, col, m); this.v(...b, ...nb, col, m); this.v(...c, ...nc, col, m) }
  quad(a, b, c, d, col, m = 0) { this.tri(a, b, c, col, m); this.tri(a, c, d, col, m) }
  // boîte chanfreinée. sub : découpe le dessus pour y déposer de l'ombre douce
  boite(x0, y0, z0, x1, y1, z1, col, { b = .02, m = 0, haut, bas = true, sub = 1 } = {}) {
    col = hex(col); haut = haut ? hex(haut) : col; const X = [x0, x1], Y = [y0, y1], Z = [z0, z1]; b = Math.min(b, (x1 - x0) / 2.01, (y1 - y0) / 2.01, (z1 - z0) / 2.01);
    const x = [x0 + b, x1 - b], y = [y0 + b, y1 - b], z = [z0 + b, z1 - b];
    for (let i = 0; i < sub; i++) for (let j = 0; j < sub; j++) { const u0 = x[0] + (x[1] - x[0]) * i / sub, u1 = x[0] + (x[1] - x[0]) * (i + 1) / sub, w0 = z[0] + (z[1] - z[0]) * j / sub, w1 = z[0] + (z[1] - z[0]) * (j + 1) / sub; this.quad([u0, y1, w0], [u0, y1, w1], [u1, y1, w1], [u1, y1, w0], haut, m) }
    if (bas) this.quad([x[0], y0, z[0]], [x[1], y0, z[0]], [x[1], y0, z[1]], [x[0], y0, z[1]], col, m);
    this.quad([x1, y[0], z[0]], [x1, y[1], z[0]], [x1, y[1], z[1]], [x1, y[0], z[1]], col, m); this.quad([x0, y[0], z[0]], [x0, y[0], z[1]], [x0, y[1], z[1]], [x0, y[1], z[0]], col, m);
    this.quad([x[0], y[0], z1], [x[1], y[0], z1], [x[1], y[1], z1], [x[0], y[1], z1], col, m); this.quad([x[0], y[0], z0], [x[0], y[1], z0], [x[1], y[1], z0], [x[1], y[0], z0], col, m);
    if (b > .004) {
      const f = (a, b2, c, d, n) => { const s = Math.hypot(...n), k = n.map(t => t / s), u = [b2[0] - a[0], b2[1] - a[1], b2[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const w = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]; if (w < 0) { this.tri(a, c, b2, col, m, k, k, k); this.tri(a, d, c, col, m, k, k, k) } else { this.tri(a, b2, c, col, m, k, k, k); this.tri(a, c, d, col, m, k, k, k) } };
      for (const i of [0, 1]) for (const j of [0, 1]) { const sx = i * 2 - 1, sy = j * 2 - 1;
        if (bas || j) { f([X[i], y[j], z[0]], [x[i], Y[j], z[0]], [x[i], Y[j], z[1]], [X[i], y[j], z[1]], [sx, sy, 0]); f([x[0], y[j], Z[i]], [x[0], Y[j], z[i]], [x[1], Y[j], z[i]], [x[1], y[j], Z[i]], [0, sy, sx]) }
        f([X[i], y[0], z[j]], [x[i], y[0], Z[j]], [x[i], y[1], Z[j]], [X[i], y[1], z[j]], [sx, 0, sy]) }
    }
  }
  // révolution : profil [[rayon, hauteur], …] du bas vers le haut
  tourne(cx, cy, cz, prof, seg, col, { m = 0, lisse = true, dent = 0, col2 } = {}) {
    col = hex(col); const N = prof.length, pt = (i, j) => { const a = j / seg * Math.PI * 2, r = prof[i][0] * (1 + dent * (j % 2 ? -1 : 1)); return [cx + Math.cos(a) * r, cy + prof[i][1], cz + Math.sin(a) * r] };
    const nn = (i, a) => { const p = prof[Math.max(0, i - 1)], q = prof[Math.min(N - 1, i + 1)]; let dr = q[0] - p[0], dy = q[1] - p[1]; const l = Math.hypot(dr, dy) || 1; return [Math.cos(a) * dy / l, -dr / l, Math.sin(a) * dy / l] };
    for (let i = 0; i < N - 1; i++) for (let j = 0; j < seg; j++) { const A = pt(i, j), B = pt(i, j + 1), C = pt(i + 1, j + 1), D = pt(i + 1, j), c = col2 && j % 2 ? hex(col2) : col;
      if (lisse) { const a0 = j / seg * Math.PI * 2, a1 = (j + 1) / seg * Math.PI * 2, na = nn(i, a0), nb = nn(i, a1), nc = nn(i + 1, a1), nd = nn(i + 1, a0); if (prof[i][0] > 1e-4) this.tri(A, C, B, c, m, na, nc, nb); if (prof[i + 1][0] > 1e-4) this.tri(A, D, C, c, m, na, nd, nc) }
      else { if (prof[i][0] > 1e-4) this.tri(A, C, B, c, m); if (prof[i + 1][0] > 1e-4) this.tri(A, D, C, c, m) } }
  }
  boule(x, y, z, r, col, m = 0, seg = 10, ey = 1) { const p = []; const n = Math.max(4, seg * .6 | 0); for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + Math.PI * i / n; p.push([Math.cos(a) * r, Math.sin(a) * r * ey]) } this.tourne(x, y, z, p, seg, col, { m }) }
  masse(x, y, z, r, col, m, al, ey = 1, col2) { // boule irrégulière, pour les feuillages et les rochers
    const S = 9, R = 6, P = []; for (let i = 0; i <= R; i++) { const a = -Math.PI / 2 + Math.PI * i / R; P.push([...Array(S)].map((_, j) => { const b = j / S * Math.PI * 2, k = r * (.86 + al() * .28); return [x + Math.cos(a) * Math.cos(b) * k, y + Math.sin(a) * k * ey, z + Math.cos(a) * Math.sin(b) * k] })) }
    const c1 = hex(col), c2 = hex(col2 || col), nr = p => { const v = [p[0] - x, (p[1] - y) / ey, p[2] - z], l = Math.hypot(...v) || 1; return v.map(t => t / l) };
    for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) { const a = i === 0 ? P[0][0] : P[i][j], b = i === 0 ? P[0][0] : P[i][(j + 1) % S], c = i === R - 1 ? P[R][0] : P[i + 1][(j + 1) % S], d = i === R - 1 ? P[R][0] : P[i + 1][j], k = mel(c1, c2, (i + al() * .45) / R); if (i > 0) this.tri(a, c, b, k, m, nr(a), nr(c), nr(b)); if (i < R - 1) this.tri(a, d, c, k, m, nr(a), nr(d), nr(c)) }
  }
  // arche : mur percé d'un plein cintre, dans le plan xy, épaisseur sur z
  arche(cx, y0, cz, l, h, ep, ouv, col, { m = 0, seg = 10, pied = y0, bas } = {}) {
    const r = ouv / 2, x0 = cx - l / 2, x1 = cx + l / 2, y1 = y0 + h, ye = bas !== undefined ? bas : Math.min(y1 - .05 - r, y1 - r * 1.12), za = cz - ep / 2, zb = cz + ep / 2; col = hex(col);
    this.boite(x0, y0, za, cx - r, y1, zb, col, { b: .012, m }); this.boite(cx + r, y0, za, x1, y1, zb, col, { b: .012, m });
    for (let i = 0; i < seg; i++) { const a = Math.PI - Math.PI * i / seg, b = Math.PI - Math.PI * (i + 1) / seg, xa = cx + Math.cos(a) * r, xb = cx + Math.cos(b) * r, ya = ye + Math.sin(a) * r, yb = ye + Math.sin(b) * r;
      this.quad([xa, ya, zb], [xb, yb, zb], [xb, y1, zb], [xa, y1, zb], col, m); this.quad([xb, yb, za], [xa, ya, za], [xa, y1, za], [xb, y1, za], col, m);
      const na = [-Math.cos(a), -Math.sin(a), 0], nb = [-Math.cos(b), -Math.sin(b), 0]; this.tri([xa, ya, za], [xb, yb, za], [xb, yb, zb], col, m, na, nb, nb); this.tri([xa, ya, za], [xb, yb, zb], [xa, ya, zb], col, m, na, nb, na) }
    this.quad([cx - r, y1, za], [cx - r, y1, zb], [cx + r, y1, zb], [cx + r, y1, za], col, m);
  }
  vantail(cx, y0, cz, l, h, col, m, seg = 8) { const r = l / 2, ye = y0 + h - r; this.quad([cx - r, y0, cz], [cx + r, y0, cz], [cx + r, ye, cz], [cx - r, ye, cz], col, m); for (let i = 0; i < seg; i++) { const a = Math.PI * i / seg, b = Math.PI * (i + 1) / seg; this.tri([cx, ye, cz], [cx + Math.cos(a) * r, ye + Math.sin(a) * r, cz], [cx + Math.cos(b) * r, ye + Math.sin(b) * r, cz], col, m) } }
  // Occlusion douce, déposée dans les sommets
  fini(boites, port = 1.5) {
    const n = this.p.length / 3, ao = new Float32Array(n).fill(1), memo = new Map(), R = []; for (let i = 0; i < 16; i++) { const y = .12 + .86 * (i + .5) / 16, r = Math.sqrt(1 - y * y), a = i * 2.39996; R.push([r * Math.cos(a), y, r * Math.sin(a)]) }
    const G = new Map(), kk = (a, b, c) => a + ',' + b + ',' + c; (boites || []).forEach(b => { for (let x = Math.floor((b[0] - port) / 2); x <= Math.floor((b[3] + port) / 2); x++) for (let y = Math.floor((b[1] - port) / 2); y <= Math.floor((b[4] + port) / 2); y++) for (let z = Math.floor((b[2] - port) / 2); z <= Math.floor((b[5] + port) / 2); z++) { const k = kk(x, y, z); G.has(k) ? G.get(k).push(b) : G.set(k, [b]) } });
    const P = this.p, N = this.n;
    if (boites && boites.length) for (let i = 0; i < n; i++) { const x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], a = N[i * 3], b = N[i * 3 + 1], c = N[i * 3 + 2], k = (((x * 25 + 4096 | 0) & 8191) * 8192 + ((z * 25 + 4096 | 0) & 8191)) * 262144 + ((y * 25 + 1024 | 0) & 2047) * 128 + (Math.round(a) + 1) * 9 + (Math.round(b) + 1) * 3 + Math.round(c) + 1; let v = memo.get(k);
      if (v === undefined) { const L = G.get(kk(Math.floor(x / 2), Math.floor(y / 2), Math.floor(z / 2))); v = 1;
        if (L) { const t = Math.abs(b) < .9 ? [0, 1, 0] : [1, 0, 0]; let ux = t[1] * c - t[2] * b, uy = t[2] * a - t[0] * c, uz = t[0] * b - t[1] * a; const l = Math.hypot(ux, uy, uz) || 1; ux /= l; uy /= l; uz /= l; const vx = b * uz - c * uy, vy = c * ux - a * uz, vz = a * uy - b * ux; let s = 0, w = 0; const ox = x + a * .03, oy = y + b * .03, oz = z + c * .03;
          for (const r of R) { const dx = ux * r[0] + a * r[1] + vx * r[2], dy = uy * r[0] + b * r[1] + vy * r[2], dz = uz * r[0] + c * r[1] + vz * r[2]; let m = port; w += r[1];
            for (const q of L) { let t0 = 0, t1 = m, o, d; o = ox; d = dx || 1e-9; let e = (q[0] - o) / d, f = (q[3] - o) / d; if (e > f) [e, f] = [f, e]; if (e > t0) t0 = e; if (f < t1) t1 = f; if (t0 > t1) continue; o = oy; d = dy || 1e-9; e = (q[1] - o) / d; f = (q[4] - o) / d; if (e > f) [e, f] = [f, e]; if (e > t0) t0 = e; if (f < t1) t1 = f; if (t0 > t1) continue; o = oz; d = dz || 1e-9; e = (q[2] - o) / d; f = (q[5] - o) / d; if (e > f) [e, f] = [f, e]; if (e > t0) t0 = e; if (f < t1) t1 = f; if (t0 > t1) continue; if (t0 > 0) m = Math.min(m, t0) }
            s += r[1] * m / port } v = s / w } memo.set(k, v) } ao[i] = v }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); g.setAttribute('teinte', new BufferAttribute(new Float32Array(this.c), 3)); g.setAttribute('mat', new BufferAttribute(new Float32Array(this.m), 1)); g.setAttribute('ao', new BufferAttribute(ao, 1)); return g;
  }
}
