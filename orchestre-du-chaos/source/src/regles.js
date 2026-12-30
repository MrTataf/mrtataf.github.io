// Règles d'un niveau : construction du joueur -> machine, et comparaison de ce qui a été joué avec ce qui est attendu.
import { Monde } from './moteur.js'; import { conduire, PREROLL } from './orchestrion.js';
export const TOL = .12, FIN = .022;
// etat : { v: [choix de chaque réglage], ech: [contenu posé sur chaque support] }
export function monter(N, etat) {
  if (N.genre === 'orchestrion') { const M = N.machine, C = M.pieces.flatMap(e => e.canaux), par = {}; N.ech.forEach((id, i) => par[id] = N.contenus[etat.ech[i]]); return { ...M, pieces: M.pieces.map(e => ({ ...e, canaux: e.canaux.map(c => par[c.id] ? { ...c, note: par[c.id].note, inst: par[c.id].inst } : { ...c }) })) } }
  const P = N.pieces.map(p => ({ ...p })), par = new Map(P.map(p => [p.id, p])); N.vars.forEach((q, i) => Object.assign(par.get(q.p), q.vals[etat.v[i]])); N.ech.forEach((id, i) => Object.assign(par.get(id), N.contenus[etat.ech[i]])); if (N.mur) for (const x of [-N.mur, N.mur]) P.push({ t: 'mur', id: 'mur' + x, x1: x, y1: N.bas - 2, x2: x, y2: N.y1 + 1, r: .04, e: .35 }); return { R: N.R, pieces: P, vide: (N.bas ?? 0) - .5 }
}
export const mondeDe = (N, etat) => { const M = monter(N, etat); return M.genre === 'orchestrion' ? conduire(M) : new Monde(M) };
export const finDe = N => N.fin;
export function jouer(N, etat) { const w = mondeDe(N, etat); w.jusqua(N.fin); return w }
// chaque note attendue cherche la note jouée la plus proche de même hauteur ; le reste est en trop ou faux
export function juger(att, notes, tol = TOL, large = .3) {
  const pris = new Set(), res = att.map(a => { let b = -1; notes.forEach((n, i) => { if (!pris.has(i) && n.note === a.note && Math.abs(n.t - a.t) < large && (b < 0 || Math.abs(n.t - a.t) < Math.abs(notes[b].t - a.t))) b = i }); if (b < 0) return { a, etat: 'manque' }; pris.add(b); const d = notes[b].t - a.t; return { a, n: b, d, etat: Math.abs(d) <= tol ? 'juste' : d < 0 ? 'tot' : 'tard' } });
  const trop = notes.map((n, i) => i).filter(i => !pris.has(i)), ok = !trop.length && res.every(r => r.etat === 'juste'), ec = res.filter(r => r.d !== undefined).map(r => Math.abs(r.d));
  return { res, trop, ok, max: ec.length ? Math.max(...ec) : 1, fin: ok && ec.every(e => e <= FIN) }
}
export { PREROLL };
