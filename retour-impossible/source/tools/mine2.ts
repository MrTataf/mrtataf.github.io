/** Atelier 1.2 : cherche une salle d'une difficulté visée, qui oblige à revenir sur ses pas. Usage : tsx tools/mine2.ts "4-1:w4a:62,..." graines pas */
import { appendFileSync } from 'fs';
import { evolve, prune, Spec } from '../src/generator/generator';
import { S, State } from '../src/engine/types';
import { parseLevel } from '../src/engine/parse';
import { step } from '../src/engine/rules';
import { readActs } from '../src/solver/analyse';
import { audit, walkDist } from './audit';
import { SPECS } from './specs';
const jobs = process.argv[2].split(',').map(x => x.split(':')), seeds = +process.argv[3], steps = +process.argv[4];
const rater = (target: number, want: number) => (rows: string[], moves: number[], states: number) => {
  const L = parseLevel({ rows }), a = readActs(L, moves), D = walkDist(L); let s: State = L.init, turns = 0, ph = 0, away = 0;
  for (const d of moves) { const p = s[S.P]; s = step(L, s, d)!; const q = s[S.P]; if (q !== p) { if (D[q] > D[p]) { away++; if (++ph === 2) turns++ } else if (D[q] < D[p]) ph = 0 } }
  const est = a.acts.length * 2 + turns * 4 + a.revisits * .5 + Math.log2(states) * 2.5 + 7 + moves.length * .5, kinds = new Set(a.acts.map(x => x.kind + x.t)).size;
  const ent = rows.join(' ').split(' ').filter(t => !['.', '#', '_', '~', '*', '@', 'E', 'f'].includes(t)).length; let gap = 0, pv = 0; for (const x of a.acts) { gap = Math.max(gap, x.at - pv); pv = x.at }
  return 200 - Math.abs(est - target) * 3 + Math.min(turns, want) * 16 + away * 1.5 + kinds * 7 - a.unused * 16 - ent * 2 - Math.max(0, gap - 7) * 4 - Math.max(0, moves.length - a.acts.length * 4 - 4) * 2;
};
for (const [slot, name, tg] of jobs) {
  const sp = SPECS[name], target = +tg, want = slot.endsWith('-1') ? 2 : slot.endsWith('-2') ? 3 : 4, res: any[] = [], rate = rater(target, want);
  for (let k = 0; k < seeds; k++) { const m = evolve({ limit: 7000, ...sp, min: 5, max: 60, maxEnt: 30, seed: k * 97 + target * 13 + 5, steps, rate } as Spec); if (!m) continue; const rows = prune(m, 15000, sp.hold).rows, x = audit({ rows }, 60000); if (!x || Number.isNaN(x.dead)) continue; const lost = Object.entries(sp.keep ?? {}).some(([c, n]) => rows.join(' ').split(' ').filter(t => c.startsWith('+') ? t.includes(c) : t.startsWith(c)).length < Math.min(n, 2)); res.push({ x, rows, v: -Math.abs(x.difficulty - target) * 2 + Math.min(x.turns, want) * 8 - x.extra * 10 - Math.max(0, x.dead - 75) * .5 + (lost ? -25 : 0) }) }
  res.sort((a, b) => b.v - a.v); for (const { x, rows, v } of res.slice(0, 3)) appendFileSync('mined2.txt', `== ${slot} ${name} visé ${target} note ${v.toFixed(0)} | diff ${x.difficulty} min ${x.par} états ${x.states} actions ${x.acts} demi-tours ${x.turns} contraires ${x.away} impasses ${x.dead}% superflus ${x.extra} | ${x.moves.map((d: number) => '^>v<'[d]).join('')}\n${rows.join(' / ')}\n`);
}
