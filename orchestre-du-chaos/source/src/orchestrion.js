// Orchestrion : transforme une partition en machine à cylindre qui tourne en boucle.
// Chaque note est une vraie bille lâchée par un picot. Les délais de chute sont mesurés, puis corrigés jusqu'à ce que tout tombe juste.
import { Monde, G } from './moteur.js';
export const PREROLL = 2;
// partition : { bpm, temps (durée de la boucle, en temps), pistes:[{inst, notes:[[temps, midi, force?]]}] }
export function canauxDe(P) {
  const sec = 60 / P.bpm, L = []; P.pistes.forEach((q, piste) => { const par = new Map(); for (const [b, n] of q.notes) { const k = n; (par.get(k) || par.set(k, []).get(k)).push(b * sec) } for (const [note, T] of par) { T.sort((a, b) => a - b); const D = P.temps * sec, files = []; for (const t of T) { let f = files.find(f => t - f[f.length - 1] >= .3 && f[0] + D - t >= .3); if (!f) files.push(f = []); f.push(t) } files.flatMap(f => { const k = Math.ceil(f.length / Math.max(4, D * .95)); return Array.from({ length: k }, (_, i) => f.filter((_, j) => j % k === i)) }).forEach(tt => L.push({ piste, inst: q.inst, note, temps: tt })) } }); return L
}
export function construire(P, { parCote = 0, cap = 4, sup = 9 } = {}) {
  const L = canauxDe(P); if (!L.length) throw Error('vide'); if (L.length > 24) throw Error('trop'); const n = L.length, etages = n <= 8 ? 1 : n <= 16 ? 2 : 3, m = parCote || Math.min(4, Math.max(2, Math.ceil(n / etages / 2)));
  // étage du haut : les notes les plus aiguës ; en bas : basses et percussions. Les graves tombent de plus haut.
  const perc = c => c.note < 0 ? -100 + c.note : c.note, tri = L.slice().sort((a, b) => perc(b) - perc(a)), R = .17, H = 9.3, pieces = []; let k = 0;
  for (let e = 0; e < etages; e++) {
    const lot = tri.slice(Math.round(e * n / etages), Math.round((e + 1) * n / etages)), yr = (etages - e) * H - 1.2 - .75, yb = yr - 6.5, charge = { '-1': 0, 1: 0 }, C = [];
    // chaque côté reçoit la même quantité de travail
    lot.slice().sort((a, b) => b.temps.length - a.temps.length).forEach(c => { const g = C.filter(q => q.cote === -1).length, d = C.length - g; const s = g >= m ? 1 : d >= m ? -1 : charge[-1] <= charge[1] ? -1 : 1; charge[s] += c.temps.length; c.cote = s; C.push(c) });
    for (const s of [-1, 1]) C.filter(c => c.cote === s).sort((a, b) => perc(a) - perc(b)).forEach((c, i) => { c.i = i; c.id = 'c' + k++; c.yl = yr - 2.75 - [2.3, 1.55, .95, .5][Math.min(3, i)] });
    pieces.push({ t: 'etage', id: 'e' + e, cx: 0, yr, yg: yr - (cap * 2 + 1.7) * R, yb, y0: yb - 2.2, y1: yr + 2.4, cap, m, canaux: C, sup })
  }
  const boucle = P.temps * 60 / P.bpm; for (const E of pieces) for (const c of E.canaux) c.delai = Math.sqrt(2 * (E.yr - (cap * 2 + 1.7) * R - c.yl) / G); 
  return { v: 1, genre: 'orchestrion', pas: 1 / 480, R, vide: -99, pieces, boucle, m, larg: 2 * (m + .15 + .06 + 2 * R + .3), haut: etages * H, etages, bpm: P.bpm, temps: P.temps }
}
export function conduire(M) { // branche le cylindre sur le monde
  const canaux = M.pieces.flatMap(e => e.canaux); const prog = canaux.flatMap(c => c.temps.map((t, k) => ({ c, k, t: PREROLL + t - c.delai }))).sort((a, b) => a.t - b.t || (a.c.id < b.c.id ? -1 : 1)); const w = new Monde(copie(M)), parId = new Map(w.machine.pieces.flatMap(e => e.canaux).map(c => [c.id, c])); let i = 0, tour = 0; w.prevus = [];
  w.avant = () => { while (true) { const p = prog[i], t = p.t + tour * M.boucle; if (Math.round(t / w.h) > w.n) break; w.prevus.push({ t: PREROLL + p.c.temps[p.k] + tour * M.boucle, id: p.c.id, note: p.c.note, tour, ok: w.liberer(parId.get(p.c.id)) }); if (++i === prog.length) { i = 0; tour++ } } }; return w
}
const copie = M => ({ ...M, pieces: M.pieces.map(e => ({ ...e, canaux: e.canaux.map(c => ({ ...c })) })) });
export function controler(M, tours = 3, strict = true) { const w = conduire(M), T = PREROLL + tours * M.boucle; let fait = tours; for (let k = 1; k <= tours * 8; k++) { w.jusqua(PREROLL + k * M.boucle / 8 + 1.2); if (strict && w.rates) { fait = k / 8; break } } const r = comparer(w, M, fait); r.tient = PREROLL + fait * M.boucle; return r }
export function comparer(w, M, tours) {
  const T = PREROLL + tours * M.boucle, att = w.prevus.filter(p => p.t < T - .001), res = [], pris = new Set(); let manque = 0, max = 0; const ec = new Map();
  const par = new Map(); w.notes.forEach((n, i) => (par.get(n.piece) || par.set(n.piece, []).get(n.piece)).push([n, i])); for (const p of att) { let b = null; for (const [n, i] of par.get(p.id) || []) if (!pris.has(i) && Math.abs(n.t - p.t) < .2 && (!b || Math.abs(n.t - p.t) < Math.abs(b[0].t - p.t))) b = [n, i]; if (!b) { manque++; continue } pris.add(b[1]); const d = b[0].t - p.t; res.push(d); max = Math.max(max, Math.abs(d)); (ec.get(p.id) || ec.set(p.id, []).get(p.id)).push(d) }
  const trop = w.notes.filter((n, i) => !pris.has(i) && n.t < T - .05).length; return { notes: att.length, manque, trop, max, ec, rates: w.rates, ok: !w.rates && !manque && !trop && max < .0025 }
}
// essaie, mesure, corrige
export function fabriquer(P, tours = Math.max(3, Math.ceil(36 / (P.temps * 60 / P.bpm)))) { let der; for (const [cap, sup] of [[5, 14], [5, 11], [6, 14], [5, 18]]) { const M = construire(P, { cap, sup }); for (let e = 0; e < 4; e++) { const r = der = e ? controler(M, tours) : controler(M, 1, false); // premier passage : on mesure les délais ; ensuite : épreuve complète
 r.cap = cap; r.sup = sup; if (e && r.ok) { M.controle = { notes: r.notes, max: r.max, essais: e + 1 }; return { M, r } } let bouge = false; for (const E of M.pieces) for (const c of E.canaux) { const d = r.ec.get(c.id); if (d) { const s = d.slice().sort((a, b) => a - b)[d.length >> 1]; if (Math.abs(s) > .0005) { c.delai += s; bouge = true } } } if (e && (!bouge || r.rates)) break } } return { M: null, r: der } }
