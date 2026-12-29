// Calcule et contrôle la solution de référence de chaque niveau, puis écrit src/solutions.js.
// npm run niveaux            -> ne recalcule que les niveaux nouveaux ou modifiés
import { writeFileSync, existsSync } from 'node:fs'; import { createHash } from 'node:crypto';
import { NIVEAUX } from '../src/niveaux.js'; import { resous, resousNaturel, ordonne, plan, naturel } from '../src/solveur.js'; import { code, decode, verifie } from '../src/moteur.js';
const f = new URL('../src/solutions.js', import.meta.url), anc = existsSync(f) ? (await import(f)).SOL : {}, SOL = {}; let ko = 0;
const max = +(process.argv[2] || 1.2e6);
for (const L of NIVEAUX) {
  const h = createHash('md5').update(JSON.stringify(L)).digest('hex').slice(0, 8), a = anc[L.id];
  if (a?.h === h && verifie(L, decode(a.s)).ok) { SOL[L.id] = a; continue }
  let b = null, min = 0, prouve = true; const t0 = Date.now();
  if (L.plan) { try { b = plan(L, L.plan) } catch (e) { console.log(L.id, e.message) } prouve = false }
  else for (let e = 0; e <= L.e && !b; e++) { const r = resousNaturel(L, e, { max }); if (r.boucles) b = r.boucles; else if (!r.non) prouve = false; if (!b && e && L.id[0] >= '7') { const q = resous(L, e, { max }), z = q.boucles && ordonne(L, q.boucles); if (z) b = z.boucles } }
  const net = b?.map((r, i) => { if (i === b.length - 1) return r; let n = r.length; while (n > 1 && r[n - 1] === 4) n--; return r.slice(0, n) }), v = b && verifie(L, net);
  if (!v?.ok) { ko++; console.log('✗', L.id, 'AUCUNE SOLUTION'); continue }
  SOL[L.id] = { h, e: v.echos, a: v.actions, p: v.pas, nat: naturel(L, net) ? 1 : 0, ok: prouve ? 1 : 0, s: code(net) };
  console.log('✓', L.id, `${v.echos}/${L.e} ÉCHO(S), ${v.actions} actions, boucle ${L.t}`, SOL[L.id].nat ? '' : 'paradoxe', prouve ? '' : '(minimum non prouvé)', Date.now() - t0 + 'ms');
  writeFileSync(f, '// Écrit par outils/verifier.mjs — ne pas modifier à la main.\nexport const SOL = ' + JSON.stringify(SOL).replace(/("\d+-\d+":)/g, '\n$1') + ';\n');
}
writeFileSync(f, '// Écrit par outils/verifier.mjs — ne pas modifier à la main.\nexport const SOL = ' + JSON.stringify(SOL).replace(/("\d+-\d+":)/g, '\n$1') + ';\n');
console.log(ko ? ko + ' niveau(x) sans solution' : NIVEAUX.length + ' niveaux validés'); process.exit(ko ? 1 : 0);
