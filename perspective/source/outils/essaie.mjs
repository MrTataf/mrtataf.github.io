// node outils/essaie.mjs [1-3 …] : solution, gestes, blocages, faux raccords
import { MONDES } from '../src/niveaux.js';
import * as M from '../src/moteur.js';
import { resoudre, bilan } from '../src/solveur.js';
export function controle(def, nom, rapide) {
  const out = { nom, pb: [] }; let N; try { N = M.batir(def) } catch (e) { out.pb.push(e.message); return out }
  out.N = N; if (!rapide) { const r = resoudre(N); if (!r) { out.pb.push('SANS SOLUTION') } else {
    out.gestes = r.cout; const nm = i => { const s = N.seuils.filter(s => s.i === i).map(s => s.nom); return s.join('/') || 'n' + i };
    out.sol = r.s.filter(m => m.t !== 'm' || m.l.k).map(m => m.t === 'v' ? 'V' + m.a : m.t === 'g' ? m.id + '=' + m.a : `${N.seuils[m.l.s[0]].nom}~${N.seuils[m.l.s[1]].nom}(${m.l.k})`).join(' '); out.illusions = r.s.filter(m => m.t === 'm' && m.l.k).length }
  const b = bilan(N); if (!b) out.pb.push('trop d’états'); else { out.etats = b.etats; if (b.bloques) out.pb.push(b.bloques + ' états sans issue'); if (b.noeudsVus < N.noeuds.length) out.note = `${b.noeudsVus}/${N.noeuds.length} dalles foulées` }
  }
  // tous les réglages : boîtes qui se rentrent dedans, illusions possibles, faux raccords
  const g = [{}]; for (const id of N.ids) { const n = N.groupes[id].n; for (let i = g.length; i--;) { const o = g.shift(); for (let s = 0; s < n; s++) g.push({ ...o, [id]: s }) } }
  const liens = new Set(), faux = new Set(), choc = new Set(), refus = new Set();
  for (const gg of g) { const e = { v: 0, n: N.depart, g: gg };
    const B = N.corps.map((c, k) => { const s = c.g ? gg[c.g] : 0; return c.b.map(b => { const A = M.place(c, s, b[0], b[1], b[2]), Z = M.place(c, s, b[3], b[4], b[5]); return [Math.min(A[0], Z[0]), A[1], Math.min(A[2], Z[2]), Math.max(A[0], Z[0]), Z[1], Math.max(A[2], Z[2])] }) });
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) for (const p of B[i]) for (const q of B[j]) if ([0, 1, 2].every(a => p[a] < q[a + 3] - .03 && q[a] < p[a + 3] - .03)) choc.add(N.corps[i].id + 'x' + N.corps[j].id + JSON.stringify(gg));
    // dalle dont l'espace de marche est bouché
    const S = B.flat(); for (const q of N.noeuds) { const p = M.pos(N, e, q.i); for (const b of S) if (b[0] < p[0] + .2 && b[3] > p[0] - .2 && b[2] < p[2] + .2 && b[5] > p[2] - .2 && b[1] < p[1] + (q.esc ? 1.9 : 1) && b[4] > p[1] + (q.esc ? 1.02 : .05)) choc.add('marche ' + N.corps[q.c].id + q.i + JSON.stringify(gg)) }
    for (let v = 0; v < 8; v++) { const { L, refus: R } = M.liensIllusion(N, e, v, S); for (const l of L) liens.add(`V${v}${N.ids.map(i => gg[i]).join('')}:${N.seuils[l.a].nom}~${N.seuils[l.b].nom}(${l.k})`); for (const l of R) refus.add(`V${v}${N.ids.map(i => gg[i]).join('')}:${N.seuils[l.a].nom}~${N.seuils[l.b].nom}`);
      const G = M.liensPhysiques(N, e), P = []; for (const q of N.noeuds) for (const co of q.esc ? [q.esc, M.OPP[q.esc]] : 'eswn') if (!G[q.i].some(l => l.co === co)) P.push({ i: q.i, co, ...M.port(N, e, q.i, co), or: q.or[co] });
      for (let a = 0; a < P.length; a++) for (let c = a + 1; c < P.length; c++) if (P[a].i !== P[c].i && !(P[a].or && P[c].or) && P[a].c === M.OPP[P[c].c]) { const k = M.decalage(P[a].p, P[c].p, M.VUES[v]); if (k && M.bordVisible(N, e, S, P[a].i, P[a].co, v) && M.bordVisible(N, e, S, P[c].i, P[c].co, v)) faux.add(`V${v}${N.ids.map(i => gg[i]).join('')}:${N.corps[N.noeuds[P[a].i].c].id}${P[a].i}/${N.corps[N.noeuds[P[c].i].c].id}${P[c].i}`) } } }
  if (choc.size) out.pb.push('chocs ' + [...choc].slice(0, 4).join(' ')); out.liens = [...liens]; out.refus = [...refus]; out.faux = [...faux]; return out;
}
if (process.argv[1].endsWith('essaie.mjs')) { const q = process.argv.slice(2);
  MONDES.forEach((m, i) => m.niveaux.forEach((d, j) => { const nom = `${i + 1}-${j + 1}`; if (q.length && !q.some(x => x === nom || x === String(i + 1))) return; const r = controle(d, nom);
    console.log(`${nom} ${d.id || ''} | gestes ${r.gestes} illusions ${r.illusions} états ${r.etats} ${r.note || ''}\n   ${r.sol}\n   liens ${(r.liens || []).slice(0, 14).join(' ')}${(r.liens || []).length > 14 ? ' …' + r.liens.length : ''}\n   refus ${(r.refus || []).slice(0, 6).join(' ')}  faux raccords ${(r.faux || []).length} ${(r.faux || []).slice(0, 4).join(' ')}${r.pb.length ? '\n   !! ' + r.pb.join(' ; ') : ''}`) })) }
