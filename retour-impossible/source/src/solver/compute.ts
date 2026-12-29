/** Calculs demandés par l'interface. Utilisé par le worker, et directement si le navigateur refuse les workers. */
import { parseLevel } from '../engine/parse';
import { solve } from './solver';
import { readActs, report } from './analyse';
import { daily } from '../generator/generator';
import { step } from '../engine/rules';
import { S, State } from '../engine/types';
export interface Job { kind: 'solve' | 'daily'; rows: string[]; state?: State; limit?: number; key: string }
export function compute(j: Job, tick: (p: number) => void) {
  if (j.kind === 'daily') return daily(j.key, tick);
  const L = parseLevel({ rows: j.rows }), from = j.state ?? L.init, r = solve(L, from, j.limit ?? 150000), a = r.verdict === 'solved' ? readActs(L, r.moves, from).acts : [];
  let s = from; const path = r.moves.map(d => { const p = s[S.P]; s = step(L, s, d)!; return p });
  return { ...r, acts: a, path, report: r.verdict === 'solved' && !j.state ? report(L, r) : null };
}
