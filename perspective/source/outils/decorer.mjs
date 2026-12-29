// Habille les énigmes brutes sans jamais toucher à leurs règles : chaque élément posé est rejeté s'il change une illusion,
// en crée une fausse, touche une autre pièce ou cache le chemin de la solution. Écrit src/niveaux.js.
import { writeFileSync, readFileSync, existsSync } from 'fs';
import * as M from '../src/moteur.js';
import { resoudre } from '../src/solveur.js';
import { controle } from './essaie.mjs';
import { graine } from '../src/geo.js';
import { BRUTS } from './bruts.mjs';
const HAUTS = [
  [['pavillon', 3], ['cypres', 5, 1.2, 1.9], ['tourelle', 4, 1, 2.6], ['statue', 2, 1.5, 1.8], ['dome', 2], ['vasque', 1], ['lanterne', 1], ['jarre', 1]],
  [['arbre', 7, 1.4, 2], ['cypres', 3, 1.3, 2], ['pavillon', 3], ['vasque', 3], ['tourelle', 2, 1, 2], ['buisson', 2], ['statue', 1, 1.5, 1.7]],
  [['palmier', 5, 1.5, 2.3], ['obelisque', 4, 1.8, 2.8], ['tourelle', 5, 1, 2.8], ['pavillon', 2], ['statue', 2, 1.6, 2], ['jarre', 2], ['pyramide', 2]]];
const SIGLE = d => JSON.stringify([[...d.liens].sort(), [...d.faux].sort(), d.pb]);
export function habiller(def, m, s) {
  const al = graine(s * 101 + m * 7 + 3), de = (a, b) => a + al() * (b - a), r1 = v => Math.round(v * 10) / 10; def = JSON.parse(JSON.stringify(def)); def.p.forEach(p => { p.a = []; if (p.col) p.col = p.col.map(x => x === null ? undefined : x) });
  { // la vue de départ : aucun passage offert, le héros bien visible, et le plus de dalles possible
    let best = null; const c0 = resoudre(M.batir(def)).cout; for (let v = 0; v < 8; v++) { const N = M.batir({ ...def, v }), e = M.etat0(N), S = M.solides(N, e); if (M.liensIllusion(N, e, v, S).L.length) continue; const r = resoudre(N); if (!r || r.cout < c0) continue; const p = M.pos(N, e, N.depart); let n = 0; for (const h of [.02, .4, .7]) if (!M.cache(S, [p[0], p[1] + h, p[2]], M.VUES[v])) n += 6; for (const q of N.noeuds) { const p = M.pos(N, e, q.i); if (!M.cache(S, [p[0], p[1] + (q.esc ? .55 : .02), p[2]], M.VUES[v])) n++ } if (v % 2 === 0) n += 2; if (v === def.v) n += 1; if (!best || n > best[0]) best = [n, v] } if (best) def.v = best[1] }
  const N0 = M.batir(def), base = SIGLE(controle(def, '', 1)), sol = resoudre(N0); const pas = []; { let e = M.etat0(N0); pas.push(e); for (const x of sol.s) pas.push(e = x.e) }
  // points de la solution (et du départ) masqués par le décor : ce nombre ne doit jamais augmenter
  const masques = N => { let k = 0; for (const [i, e] of pas.entries()) { const S = M.solides(N, e), p = M.pos(N, e, e.n), q = N.noeuds[e.n]; if (q.sortie) continue; const y = q.esc ? .55 : .02; for (const h of [0, .32, .62]) if (M.cache(S, [p[0], p[1] + y + h, p[2]], M.VUES[e.v])) k += i ? 1 : 3 } const e0 = pas[0], S = M.solides(N, e0); for (const q of N.noeuds) { const p = M.pos(N, e0, q.i); if (M.cache(S, [p[0], p[1] + (q.esc ? .55 : .02), p[2]], M.VUES[e0.v])) k += .34 } return k };
  let m0 = masques(N0);
  const essaie = (p, L) => { const av = p.a.length; p.a.push(...L); let ok = false; try { const c = controle(def, '', 1); ok = SIGLE(c) === base && masques(c.N) <= m0 + .35 } catch { } if (!ok) p.a.length = av; return ok };
  const occ = new Set(), pos = (p, n) => [n.x, n.y, n.z];
  for (const [k, p] of def.p.entries()) {
    const tr = M.trace(p.t).n, plats = tr.filter(n => !n.esc), cle = (x, y, z) => x + ',' + y + ',' + z, pris = new Set(tr.map(n => cle(n.x, n.y, n.z))), porte = tr.some(n => n.sortie), mob = !!p.g;
    if (mob) { continue }
    // porteurs
    const ordre = plats.slice().sort(() => al() - .5); let nb = 0; const vouluS = plats.length > 5 ? 3 : 2;
    for (const n of ordre) { if (nb >= vouluS) break; for (let z = 0; z < 5; z++) { const l = r1(de(1.2, 5.2) * (1 - z * .12)), t = al() < .55 ? 'tour' : 'colonne'; if (essaie(p, [[t, n.x, n.y - .5, n.z, l]])) { nb++; break } } }
    if (!nb) for (const n of plats) if (essaie(p, [['colonne', n.x, n.y - .5, n.z, .8]])) { nb++; break }
    // terrasses et ce qu'elles portent
    const cand = []; for (const n of plats) for (const c of 'eswn') { const D = M.DIR[c]; if (n.or[c] || n.sortie === c) continue; const x = n.x + D[0], z = n.z + D[2]; if ([-1, 0, 1].some(d => pris.has(cle(x, n.y + d, z)))) continue; cand.push([x, n.y, z, c]) }
    cand.sort(() => al() - .5); let t = 0; const max = porte ? 3 : def.p.length > 5 ? 2 : m === 1 ? 3 : 2; const fait = [];
    for (const [x, y, z, c] of cand) { if (t >= max) break; if (fait.some(f => f[0] === x && f[2] === z)) continue; for (let e = 0; e < 5; e++) { const L = HAUTS[m], tot = L.reduce((a, b) => a + b[1], 0); let u = al() * tot, h; for (h of L) if ((u -= h[1]) < 0) break; const l = r1(de(1.2, 5.5) * (1 - e * .15)); const arg = h[2] ? r1(de(h[2], h[3]) * (1 - e * .08)) : h[0] === 'dome' ? { r: .45 } : h[0] === 'pyramide' ? { r: .5 } : undefined;
        const obj = [h[0], x, y, z]; if (arg !== undefined) obj.push(h[0] === 'arbre' ? { l: arg, f: al() < .6 ? 1 + Math.floor(al() * 3) : 0 } : arg); const li = [['tour', x, y, z, l], obj]; if (['vasque', 'statue', 'cypres', 'arbre', 'palmier', 'jarre'].includes(h[0]) && al() < .7) li.push(['fleurs', x, y, z, 10]); if (essaie(p, li)) { t++; fait.push([x, y, z]); break } } }
    // ce qui pend : ni l'un ni l'autre ne compte pour les règles
    for (const n of plats) for (const c of 'eswn') { const D = M.DIR[c], x = n.x + D[0], z = n.z + D[2]; if (n.or[c] || pris.has(cle(x, n.y, z)) || pris.has(cle(x, n.y - 1, z)) || pris.has(cle(x, n.y + 1, z)) || fait.some(f => f[0] === x && f[2] === z)) continue; const q = al(); if (m === 1 ? q < .3 : q < .05) p.a.push(['vigne', n.x, n.y - .03, n.z, { c, l: r1(de(.5, 1.3)) }]); else if (m !== 1 && q > .87) p.a.push(['banniere', n.x, n.y - .02, n.z, { c, l: r1(de(.6, 1)) }]) }
    // un rocher sous la pièce la plus basse ou la plus large
    if ((m === 1 && al() < .75) || al() < .22) { const n = plats[Math.floor(plats.length / 2)]; for (const [r, l] of [[1.7, 2.8], [1.4, 2.2], [1.1, 1.8], [.9, 1.4]]) if (essaie(p, [['roc', n.x, n.y - .58, n.z, { r, l }]])) break }
  }
  const N = M.batir(def), c = controle(def, ''); return { def, c, n: def.p.reduce((a, p) => a + p.a.length, 0) };
}
const F = new URL('../src/niveaux.js', import.meta.url), S = new URL('../src/solutions.js', import.meta.url);
if (process.argv[1].endsWith('decorer.mjs')) {
  const q = process.argv.slice(2), anc = existsSync(F) && q.length ? (await import(F + '?x=' + Date.now())).MONDES : []; const out = [], sols = {}; let mauvais = 0;
  BRUTS.forEach((L, m) => { out[m] = { niveaux: [] }; L.forEach((b, j) => { const nom = `${m + 1}-${j + 1}`, vieux = anc[m]?.niveaux[j]; const faire = !q.length || q.includes(nom) || q.includes(String(m + 1)) || !vieux; const s = b.s || j + 1; const { s: _, ...d } = b;
    const r = faire ? habiller(d, m, s) : { def: vieux, c: controle(vieux, ''), n: '=' }; if (r.c.pb.length) { mauvais++; console.log('!!', nom, r.c.pb) } out[m].niveaux.push(r.def); console.log(nom, 'gestes', r.c.gestes, 'illusions', r.c.illusions, 'décors', r.n, 'faux', r.c.faux.length, r.c.sol);
    const N = M.batir(r.def), R = resoudre(N); sols[nom] = { gestes: R.cout, s: R.s.map(x => x.t === "v" ? "v" + x.a : x.t === "g" ? x.id + x.a : 'm' + x.a).join(' ') } }) });
  writeFileSync(F, '// Écrit par outils/decorer.mjs à partir de outils/bruts.mjs. Ne pas modifier à la main.\nexport const VERSION_FORMAT = 1;\nexport const MONDES = [\n' + out.map(w => '{ niveaux: [\n' + w.niveaux.map(n => JSON.stringify(n)).join(',\n') + '\n] }').join(',\n') + '\n];\n');
  writeFileSync(S, '// Solutions de référence, rejouées par les tests avec le vrai moteur.\nexport const SOLUTIONS = ' + JSON.stringify(sols).replace(/"(\d+-\d+)"/g, '\n"$1"') + ';\n'); console.log(mauvais ? mauvais + ' niveaux à revoir' : 'tout est bon');
}
