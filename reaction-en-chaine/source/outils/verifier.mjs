// npm run niveaux : rejoue chaque construction avec le vrai moteur. Écrit src/preuves.js, que le jeu utilise pour les indices et l'analyse des échecs.
import { moteurNode } from './planck.mjs'; import { tolerance } from './chercher.mjs'; import { writeFileSync } from 'node:fs';
const M = await moteurNode(); const { NIVEAUX, prepare } = await import('../src/niveaux.js'); prepare(M); const seuls = process.argv.slice(2); let mal = 0; const preuves = {};
for (const n of NIVEAUX) {
  if (seuls.length && !seuls.includes(n.id)) continue; const E = [], w = n.w || 10, h = n.h || 13;
  n.fixe.forEach((p, i) => { if (M.horsCadre(p, w, h)) E.push('fixe hors cadre ' + p.t); n.fixe.slice(i + 1).forEach(q => { if (M.seTouchent(p, q, .05)) E.push(`fixes qui se touchent ${p.t}@${p.x},${p.y} ${q.t}@${q.x},${q.y}`) }) });
  const vide = M.niveauMachine(n, []); vide.tout(); if (vide.fini.gagne) E.push('gagné sans rien poser'); let et = 0; const det = [];
  [n.sol, ...(n.plus || [])].forEach((S, k) => {
    const nom = k ? 'plus' + k : 'sol'; const reste = n.inv.map(([t, c, o]) => ({ t, c, o })); S.forEach((p, i) => { const r = reste.find(r => r.t === p.t && r.c > 0 && Object.entries(r.o || {}).every(([a, b]) => p[a] === b)); if (r) r.c--; else E.push(nom + ' hors inventaire ' + p.t); if (!M.posable(p, [...n.fixe, ...S.slice(0, i)], w, h, n.zones)) E.push(`${nom} mal placée ${p.t}@${p.x},${p.y}`) });
    const m = M.niveauMachine(n, S), m2 = M.niveauMachine(n, [...S].reverse()); m.tout(); m2.tout(); if (!m.fini.gagne) { E.push(nom + ' ne gagne pas'); return } if (m.n !== m2.n || m.gagneA !== m2.gagneA) E.push('résultat non reproductible'); const e = M.noter(n, S, m); et |= e; const tol = tolerance(M, n, S, 24); if (!k && tol < .7 || k && tol < .3) E.push(`${nom} trop précise ${tol.toFixed(2)}`); det.push(`${nom} ét${e} ${m.gagneA.toFixed(1)}s tol ${tol.toFixed(2)}`);
    if (!k) { const vu = new Set(); preuves[n.id] = m.ev.filter(e => !['choc', 'lache', 'casse'].includes(e.n) && !vu.has(e.i) && vu.add(e.i)).map(e => [e.n, m.pieces[e.i].t, m.pieces[e.i].x, m.pieces[e.i].y, +e.t.toFixed(1)]); for (let i = 0; i < S.length; i++) { const x = M.niveauMachine(n, S.filter((_, j) => j !== i)); x.tout(); if (x.fini.gagne) det.push(`gagne aussi sans ${S[i].t}`) } }
  });
  if (et !== 7) E.push('étoiles prouvées ' + et); if (E.length) mal++; console.log(n.id, E.length ? '✗ ' + E.join(' ; ') : '✓', '|', det.join(' | '));
}
if (!seuls.length) writeFileSync(new URL('../src/preuves.js', import.meta.url), '// Fait par outils/verifier.mjs, ne pas modifier : ce qui se passe dans la construction de référence.\nexport const PREUVES = ' + JSON.stringify(preuves) + ';\n'); console.log(NIVEAUX.length, 'niveaux,', mal, 'à revoir'); process.exit(mal ? 1 : 0);
