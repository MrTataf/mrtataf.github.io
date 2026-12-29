/** Lecture d'une solution : combien d'idées, de retours, d'éléments utiles. Sert au générateur, à la difficulté et aux indices. */
import { DX, DY, Ev, HEAD, Level, S, State, T } from '../engine/types';
import { signals, step } from '../engine/rules';
import { solve, Solution } from './solver';

export interface Act { at: number; kind: 'push' | 'pull' | 'use' | 'key' | 'unlock' | 'tele' | 'plate' | 'echo' | 'exit'; c: number; t: number }
export interface Report { moves: number; states: number; acts: Act[]; kinds: number; back: number; unused: number; difficulty: 1 | 2 | 3 | 4 | 5 }

/** Déroule la solution et note chaque action qui change vraiment la salle. */
export function readActs(L: Level, moves: number[], from: State = L.init) {
  const acts: Act[] = []; let s = from, last = '', back = 0; const touched = new Set<number>(), seen = new Map<number, number>();
  const ex = L.exit % L.w, ey = L.exit / L.w | 0, objs = new Map<number, number>();
  for (let i = 0; i < L.n; i++) if (from[HEAD + i]) objs.set(i, i);
  moves.forEach((d, at) => {
    const ev: Ev[] = [], b = signals(L, s), n = step(L, s, d, ev); if (!n) return;
    const px = s[S.P] % L.w, py = s[S.P] / L.w | 0;
    if (Math.abs(px + DX[d] - ex) + Math.abs(py + DY[d] - ey) > Math.abs(px - ex) + Math.abs(py - ey)) back++;
    let tag = '';
    for (const e of ev) {
      if (e.k === 'move') { if (e.who === 0) seen.set(e.to, (seen.get(e.to) ?? 0) + 1); touched.add(e.to) }
      if (e.k === 'obj') {
        const id = objs.get(e.from) ?? -1; objs.delete(e.from); if (!e.fall) objs.set(e.to, id); touched.add(-1 - id); touched.add(e.to);
        if (e.how === 'push' || e.how === 'pull') { tag = e.how + id + d; if (tag !== last) acts.push({ at, kind: e.how, c: e.from, t: 0 }) }
      }
      if (e.k === 'use') { touched.add(e.c); acts.push({ at, kind: 'use', c: e.c, t: L.t[e.c] }) }
      if (e.k === 'key' || e.k === 'unlock') { touched.add(e.c); acts.push({ at, kind: e.k, c: e.c, t: L.t[e.c] }) }
      if (e.k === 'tele') { touched.add(e.from); touched.add(e.to); if (e.who === 2) { const id = objs.get(e.from) ?? -1; objs.delete(e.from); objs.set(e.to, id) } acts.push({ at, kind: 'tele', c: e.from, t: T.TELE }) }
      if (e.k === 'ghost') acts.push({ at, kind: 'echo', c: e.c, t: T.ECHO });
      if (e.k === 'win') acts.push({ at, kind: 'exit', c: e.c, t: T.EXIT });
    }
    last = tag;
    const a = signals(L, n); if (L.inputs.length && a.some((v, c) => v !== b[c]) && !ev.some(e => e.k === 'use')) { const pl = L.inputs.find(i => L.t[i] === T.PLATE && a[L.a[i]] !== b[L.a[i]]); if (pl !== undefined) acts.push({ at, kind: 'plate', c: pl, t: T.PLATE }) }
    s = n;
  });
  let unused = 0;
  for (let i = 0; i < L.n; i++) {
    if (from[HEAD + i] && !touched.has(-1 - i)) unused++;
    const t = L.t[i]; if (([T.PLATE, T.LEVER, T.TIMER, T.INVERTER, T.KEY, T.LOCK, T.PIVOT, T.TELE, T.ONEWAY, T.ECHO, T.CONV] as number[]).includes(t) && !touched.has(i)) unused++;
  }
  return { acts, back, unused, revisits: [...seen.values()].reduce((a, v) => a + v - 1, 0) };
}

export function report(L: Level, sol: Solution): Report {
  const r = readActs(L, sol.moves), kinds = new Set(r.acts.map(a => a.kind + a.t)).size, bits = 32 - Math.clz32(sol.states);
  const v = r.acts.length * 3 + sol.moves.length + r.back + bits * 3;
  return { moves: sol.moves.length, states: sol.states, acts: r.acts, kinds, back: r.back, unused: r.unused, difficulty: v < 45 ? 1 : v < 72 ? 2 : v < 100 ? 3 : v < 135 ? 4 : 5 };
}

/** Un mécanisme est utile si, sans lui, la meilleure solution change. */
export function useless(L: Level, best: number, limit = 30000): number[] {
  const out: number[] = [];
  for (let i = 0; i < L.n; i++) {
    const t = L.t[i], o = L.init[HEAD + i], plain = t <= T.PIT || t === T.EXIT || t === T.RUNE;
    if (plain && !o) continue;
    if (o) { const M = { ...L, init: L.init.slice() }; M.init[HEAD + i] = 0; const r = solve(M, M.init, limit); if (r.verdict === 'solved' && r.moves.length === best) out.push(i) }
    if (!plain && t !== T.TELE && t !== T.CONV && t !== T.ICE) {
      const M = { ...L, t: L.t.slice() }; M.t[i] = T.FLOOR; M.inputs = L.inputs.filter(x => x !== i); M.lasers = L.lasers.filter(x => x !== i);
      const r = solve(M, M.init, limit); if (r.verdict === 'solved' && r.moves.length === best) out.push(i);
    }
  }
  return out;
}
