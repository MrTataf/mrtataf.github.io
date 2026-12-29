// node outils/essaie.mjs 3- [états max] [échos max] : nombre minimal d'ÉCHOS, solution naturelle la plus courte, astuces
import { NIVEAUX } from '../src/niveaux.js'; import { resous, resousNaturel, ordonne } from '../src/solveur.js'; import { code } from '../src/moteur.js';
const f = process.argv[2] || '', max = +(process.argv[3] || 4e5), jusque = +(process.argv[4] || 3);
for (const L of NIVEAUX) { if (!L.id.startsWith(f)) continue; const o = []; const t0 = Date.now(); let fini = 0;
  for (let e = 0; e <= Math.min(L.e, jusque) && !fini; e++) { let r = resousNaturel(L, e, { max }), n = 'NAT'; if (!r.boucles) { o.push(`${e}É:${r.non ? 'non' : '?'}(${r.nb})`); if (e) { r = resous(L, e, { max }); n = 'PARA'; if (r.boucles) { const z = ordonne(L, r.boucles); r = z ? { ...r, boucles: z.boucles } : {} } else if (!r.non) o.push('para?') } } else fini = 1;
    if (r.boucles) o.push(`${e}É:${n} ${r.actions}act/${r.pas}pas ${code(r.boucles)}`) }
  console.log(L.id, 'T' + L.t, o.join('  '), (Date.now() - t0) + 'ms') }
