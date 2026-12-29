// Exploration complète des états d'un niveau. Marcher est gratuit ; changer de vue ou bouger un mécanisme compte pour un geste.
import { graphe, arrive, cle, coups, regler, tourner, gagne, etat0 } from './moteur.js';
export function voisins(N, e, memo) {
  const r = []; for (const l of graphe(N, e, memo)[e.n]) r.push({ c: 0, t: 'm', a: l.a, l, e: arrive(N, e, l.a) });
  for (let v = 0; v < 8; v++) if (v !== e.v) r.push({ c: 1, t: 'v', a: v, e: tourner(e, v) });
  for (const id of N.ids) for (const s of coups(N, id)) if (s !== e.g[id]) r.push({ c: 1, t: 'g', id, a: s, e: regler(e, id, s) });
  return r;
}
export function resoudre(N, depuis = etat0(N), max = 400000) {
  const memo = new Map(), D = new Map(), de = new Map(), k0 = cle(N, depuis); D.set(k0, 0); let q = [depuis], n = 0, cout = 0;
  while (q.length) { const pile = q, suite = []; q = suite;
    while (pile.length) { const e = pile.shift(), k = cle(N, e); if (D.get(k) < cout) continue; if (++n > max) return null;
      if (gagne(N, e)) { const s = []; let z = k; while (z !== k0) { const [p, m] = de.get(z); s.unshift(m); z = p } return { cout, s, n } }
      for (const m of voisins(N, e, memo)) { const z = cle(N, m.e), c = cout + m.c; if (!D.has(z) || D.get(z) > c) { D.set(z, c); de.set(z, [k, m]); (m.c ? suite : pile).push(m.e) } } }
    cout++ }
  return null;
}
// Bilan : tous les états atteignables, et ceux d'où la sortie ne l'est plus
export function bilan(N, max = 300000) {
  const memo = new Map(), vu = new Map(), inv = new Map(), q = [etat0(N)]; vu.set(cle(N, q[0]), q[0]); const fin = [];
  while (q.length) { const e = q.pop(), k = cle(N, e); if (vu.size > max) return null; if (gagne(N, e)) { fin.push(k); continue }
    for (const m of voisins(N, e, memo)) { const z = cle(N, m.e); if (!inv.has(z)) inv.set(z, []); inv.get(z).push(k); if (!vu.has(z)) { vu.set(z, m.e); q.push(m.e) } } }
  const ok = new Set(fin), p = [...fin]; while (p.length) for (const a of inv.get(p.pop()) || []) if (!ok.has(a)) { ok.add(a); p.push(a) }
  return { etats: vu.size, bloques: vu.size - ok.size, noeudsVus: new Set([...vu.values()].map(e => e.n)).size };
}
