/** Atelier : cherche de bonnes énigmes, une famille par processus. Usage : tsx tools/mine.ts nom graines pas */
import { evolve, evaluate, prune, Spec, Made } from '../src/generator/generator';
import { parseLevel } from '../src/engine/parse';
import { useless, readActs } from '../src/solver/analyse';
import { SPECS } from './specs';
import { appendFileSync } from 'fs';
const [names, seeds, steps] = [process.argv[2].split(','), +process.argv[3], +process.argv[4]];
for (const name of names) {
  const sp = SPECS[name], out: (Made & { u: number })[] = [];
  if (!evaluate(sp.base, { ...sp, limit: 200000 } as Spec)) { console.log(name, 'BASE INVALIDE'); continue }
  for (let s = 0; s < seeds; s++) { const m = evolve({ seed: s * 101 + 7 + +(process.argv[5] ?? 0), steps, limit: 5000, min: 16, max: 40, ...sp } as Spec); if (!m) continue; Object.assign(m, prune(m, 20000, sp.hold)); Object.assign(m, evaluate(m.rows, { ...sp, limit: 60000, max: sp.max ?? 40, maxEnt: 99 } as Spec) ?? {}); const L = parseLevel({ rows: m.rows }); out.push({ ...m, u: useless(L, m.moves.length).length }) }
  out.sort((a, b) => b.score - b.u * 14 - (a.score - a.u * 14));
  for (const m of out.slice(0, 3)) { const a = readActs(parseLevel({ rows: m.rows }), m.moves); const t = `== ${name} score ${m.score} coups ${m.moves.length} états ${m.states} inutiles ${m.u} | ${a.acts.map(x => x.kind[0] + (x.kind === 'use' ? '!' : '')).join('')} | ${m.moves.map(d => '^>v<'[d]).join('')}\n${m.rows.map(r => '"' + r + '",').join('\n')}\n`; console.log(t); appendFileSync('mined.txt', t) }
}
