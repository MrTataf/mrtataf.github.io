import { SPECS } from './specs'; import { evaluate } from '../src/generator/generator'; import { parseLevel } from '../src/engine/parse'; import { solve } from '../src/solver/solver';
for (const k in SPECS) { const L = parseLevel({ rows: SPECS[k].base }); const r = solve(L, undefined, 200000); console.log(k, r.verdict, r.moves.length, r.states) }
