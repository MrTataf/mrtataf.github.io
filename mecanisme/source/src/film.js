// Relecture : la solution de référence rejouée par le vrai moteur, étalée dans le temps. Sert à la contemplation et aux vidéos.
import { Partie, lisse, TAU } from './moteur.js';
export class Relecture {
  constructor(def, outils) {
    const p = new Partie(def, null, outils), K = this.K = [], E = this.E = []; this.def = def; this.p = p; let t = 0; const etat = () => ({ v: { ...p.v }, o: { ...p.o } }); this.init = etat(); let ordre = []; p.ecoute = (n, a, b) => ordre.push([n, a, b]);
    for (const s of def.solution) for (const g of p.gestesDe(s)) {
      const A = etat(); ordre = []; let d, k = g[1], P = def.pieces[k]; if (g[0] === 'va') { const x0 = p.val(k); p.geste(g); const x1 = P.lie ? p.val(k) : ordre.some(o => o[0] === 'acte') && P.ressort && !P.ample ? P.max : g[2], dx = Math.abs(P.boucle ? p.v[k] - A.v[k] : x1 - x0); if (dx < .01) continue; d = P.ample ? dx / TAU * 1.9 : P.t === 'tourne' ? .5 + dx * .55 : .9; const pas = P.cran || P.pas; if (pas) for (let i = 1; i * pas <= dx + .001; i++) E.push([t + d * inv(i * pas / dx), { engrenage: 'dent' }[P.son] || (P.son in { anneau: 1, vis: 1, ressortmonte: 1 } ? P.son : 'cran')]); E.push([t, 'frotte', P.son, d]) } else { p.geste(g); d = g[0] === 'prend' ? .7 : .8; E.push([t + (g[0] === 'pose' ? .5 : .05), g[0] === 'prend' ? 'prise' : g[0] === 'unit' ? 'union' : 'pose']) }
      let q = 0; const actes = ordre.filter(o => o[0] === 'acte').map(o => def.actes[o[1]]); for (const a of actes) { for (const [u, n] of a.sons || []) E.push([t + d + u, n]); for (const f of a.fais || []) q = Math.max(q, f[2] + f[3]); q = Math.max(q, a.film || 0) } K.push({ t, d, q, s, g, A, B: etat(), actes, vue: s.vue, ample: P?.ample && g[0] === 'va' }); t += d + q + .15 }
    this.D = t; E.sort((a, b) => a[0] - b[0]);
  }
  a(t) { // valeurs et objets à l'instant t
    let k = this.K[0]; for (const x of this.K) if (x.t <= t) k = x; if (t <= 0) return { v: { ...this.init.v }, o: this.init.o, k: this.K[0], u: 0 }; const u = Math.min(1, (t - k.t) / k.d), v = { ...k.A.v }, g = k.g, P = this.def.pieces[g[1]]; const but = {}; for (const a of k.actes) for (const f of a.fais || []) but[f[0]] = f;
    if (g[0] === 'va') { const base = P.lie ? P.lie.de : g[1], fin = P.appuie ? P.max : k.B.v[base]; v[base] += (fin - v[base]) * (P.ample ? doux(u) : lisse(u)); if (P.appuie && t > k.t + k.d) v[base] = 0 } if (u >= 1) for (const [b, f] of Object.entries(but)) v[b] += (f[1] - v[b]) * lisse((t - k.t - k.d - f[2]) / f[3]);
    return { v, o: g[0] === 'prend' ? (u > .5 ? k.B.o : k.A.o) : g[0] === 'pose' ? k.B.o : u >= 1 ? k.B.o : k.A.o, k, u, pose: g[0] === 'pose' && u < 1 ? [g[1], g[2], lisse(u)] : null } }
}
const doux = u => { const a = .08; return u < a ? u * u / (2 * a) / (1 - a) : u > 1 - a ? 1 - (1 - u) * (1 - u) / (2 * a) / (1 - a) : (u - a / 2) / (1 - a) }, inv = y => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; doux(m) < y ? a = m : b = m } return a };
