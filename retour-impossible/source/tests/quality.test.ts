/** Exigences de la campagne, vérifiées à chaque modification. */
import { describe, expect, it } from 'vitest';
import { LEVELS, SECRETS } from '../src/data/levels';
import { nb, parseLevel } from '../src/engine/parse';
import { signals, stateKey, step } from '../src/engine/rules';
import { solve } from '../src/solver/solver';
import { HEAD, Level, S, State } from '../src/engine/types';
import { audit, walkDist } from '../tools/audit';
const ALL = [...LEVELS, ...SECRETS], A = new Map(ALL.map(l => [l.id, audit(l, 80000)!]));

/** Existe-t-il une solution où Oko ne s'éloigne jamais de la sortie ? */
function straight(L: Level) { const D = walkDist(L), q: State[] = [L.init], seen = new Set([stateKey(L, L.init)]); for (let i = 0; i < q.length; i++) for (let d = 0; d < 4; d++) { const n = step(L, q[i], d); if (!n || D[n[S.P]] > D[q[i][S.P]]) continue; if (n[S.WON]) return true; const k = stateKey(L, n); if (!seen.has(k)) { seen.add(k); q.push(n) } } return false }
/** Second solveur, volontairement naïf : compare l'état complet octet par octet, sans signature. */
function naive(L: Level) { const seen = new Set([L.init.join()]); let front = [L.init]; for (let n = 1; front.length; n++) { const next: State[] = []; for (const s of front) for (let d = 0; d < 4; d++) { const q = step(L, s, d); if (!q) continue; if (q[S.WON]) return n; const k = q.join(); if (!seen.has(k)) { seen.add(k); next.push(q) } } front = next } return -1 }

describe('chaque salle', () => { for (const l of ALL) it(l.id, () => {
  const L = parseLevel(l), a = A.get(l.id)!;
  expect(a.par, 'trois étoiles = minimum prouvé').toBe(l.par); expect(naive(L), 'second solveur').toBe(l.par);
  expect(l.two!, 'deux étoiles atteignables').toBeGreaterThanOrEqual(l.par! + 3); expect(l.two!).toBeLessThanOrEqual(Math.ceil(l.par! * 1.45));
  expect(straight(L), 'impossible sans tourner le dos à la sortie').toBe(false); expect(a.turns).toBeGreaterThanOrEqual(1); expect(a.extra, 'aucun élément inutile').toBe(0); expect(a.states, 'indices calculables sur téléphone').toBeLessThan(60000);
}, 60000) });
it('la difficulté monte dans chaque monde et d’un monde à l’autre', () => { const d = (w: number, k: number) => A.get(`${w}-${k}`)!.difficulty; for (let w = 1; w <= 10; w++) { expect(d(w, 2)).toBeGreaterThan(d(w, 1)); expect(d(w, 3)).toBeGreaterThan(d(w, 2)); if (w > 1) for (const k of [1, 2, 3]) expect(d(w, k), `${w}-${k}`).toBeGreaterThan(d(w - 1, k)) } });
it('la signature d’état ne confond jamais deux avenirs différents', () => {
  let seed = 5; const R = () => (seed = seed * 1103515245 + 12345 & 0x7fffffff) / 0x7fffffff;
  for (const l of ALL) { const L = parseLevel(l), by = new Map<string, State>(); for (let g = 0; g < 60; g++) { let s = L.init; for (let i = 0; i < 60; i++) { const n = step(L, s, R() * 4 | 0); if (!n) continue; if (n[S.WON]) break; s = n; const k = stateKey(L, s), o = by.get(k); if (o) { expect(signals(L, o)).toEqual(signals(L, s)); for (let d = 0; d < 4; d++) { const x = step(L, o, d), y = step(L, s, d); expect(!x).toBe(!y); if (x && y) { expect(x[S.WON]).toBe(y[S.WON]); expect(stateKey(L, x)).toBe(stateKey(L, y)) } } } else by.set(k, s) } } }
}, 60000);
it('jamais deux objets au même endroit, jamais dans un mur', () => { let seed = 9; const R = () => (seed = seed * 1103515245 + 12345 & 0x7fffffff) / 0x7fffffff; for (const l of ALL) { const L = parseLevel(l); let s = L.init; const count = (x: State) => x.slice(HEAD, HEAD + L.n).filter(Boolean).length; for (let i = 0; i < 1500; i++) { const n = step(L, s, R() * 4 | 0); if (!n) continue; expect(count(n)).toBeLessThanOrEqual(count(s)); for (let c = 0; c < L.n; c++) if (n[HEAD + c]) { expect([0, 2, 3, 9, 11, 12, 16, 21, 22, 23]).not.toContain(L.t[c]); expect(n[S.P]).not.toBe(c) } s = n[S.WON] ? L.init : n } } void nb; });
