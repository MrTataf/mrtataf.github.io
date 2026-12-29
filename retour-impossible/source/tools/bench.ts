import { daily } from '../src/generator/generator';
for (const k of ['2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']){const t=Date.now();const m=daily(k)!;console.log(k,m.world,Date.now()-t+'ms','score',m.score,'moves',m.moves.length,'states',m.states);console.log(m.rows.join('\n'))}
