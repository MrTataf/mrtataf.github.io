// node outils/chercher.mjs 1-4 [essais] : cherche des constructions gagnantes en posant des pièces sur les trajectoires, et mesure leur tolérance.
import { moteurNode } from './planck.mjs'; import { fork } from 'node:child_process'; import { fileURLToPath } from 'node:url'; import os from 'node:os';
const enfant = process.env.GRAINE; const [id, N = 4000] = process.argv.slice(2);
export function hasard(g) { let s = g >>> 0; return () => (s = Math.imul(s ^ s >>> 15, 2246822519) + 0x9e3779b9 >>> 0, ((s ^ s >>> 13) >>> 0) / 4294967296) }
export function tolerance(M, n, sol, K = 12, d = .07, da = 1.5) { const r = hasard(12345); let ok = 0; for (let k = 0; k < K; k++) { const q = sol.map(p => { const o = { ...p, x: p.x + (r() * 2 - 1) * d, y: p.y + (r() * 2 - 1) * d }; if (M.T[p.t].tourne) o.a = (p.a || 0) + (r() * 2 - 1) * da; return o }); q.forEach((p, i) => { if (M.T[p.t].pose) M.descendre(p, [...n.fixe, ...q.slice(0, i)]); M.accrocher(p, [...n.fixe, ...q.slice(0, i)]) }); const m = M.niveauMachine(n, q); m.tout(); if (m.fini.gagne) ok++ } return ok / K }
if (enfant) {
  const M = await moteurNode(); const { NIVEAUX, prepare } = await import('../src/niveaux.js'); prepare(M); const n = NIVEAUX.find(q => q.id === id); n.max = 15; const W = n.w || 10, H = n.h || 13, r = hasard(+enfant * 7919 + 13), out = []; let val = 0, gag = 0;
  const base = M.niveauMachine(n, []); base.tout(); const sac = n.inv.flatMap(([t, c, o]) => Array.from({ length: c }, () => ({ t, ...o })));
  for (let e = 0; e < N; e++) {
    let poses = [], m = base; const s = [...sac].sort(() => r() - .5), nb = 1 + Math.floor(r() * s.length);
    for (let k = 0; k < nb; k++) {
      let p; for (let essai = 0; essai < 30; essai++) {
        const mob = m.parties.map((q, j) => j).filter(j => m.parties[j].b.isDynamic() || M.T[m.pieces[m.parties[j].i].t].cat === 'bille'); const j = mob[Math.floor(r() * mob.length)], f = m.images[Math.floor(r() * m.images.length)]; let x, y;
        if (r() < .8 && f[j * 3] > 0) { x = f[j * 3] + (r() - .5) * 2.4; y = f[j * 3 + 1] - r() * 1.4 } else { const z = (n.zones || [[0, 0, W, H]])[Math.floor(r() * (n.zones || [1]).length)]; x = z[0] + r() * (z[2] - z[0]); y = z[1] + r() * (z[3] - z[1]) }
        p = { ...s[k], x: Math.round(x * 4) / 4, y: Math.round(y * 4) / 4 }; const T = M.T[p.t]; if (T.tourne) p.a = T.cat === 'rampe' ? Math.round((r() * 2 - 1) * 9) * 5 : Math.round((r() * 2 - 1) * (p.t === 'ressort' ? 6 : 12)) * (p.t === 'ressort' ? 10 : 15); if (T.miroir) p.s = r() < .5 ? 1 : -1;
        const A = [...n.fixe, ...poses]; if (T.pose) M.descendre(p, A); M.accrocher(p, A); if (M.posable(p, A, W, H, n.zones)) break; p = null
      } if (!p) break; poses = [...poses, p]; m = M.niveauMachine(n, poses); m.tout(); val++; if (m.fini.gagne) break
    }
    if (m.fini.gagne && poses.length) { gag++; const tol = tolerance(M, n, poses); out.push({ tol, n: poses.length, e: M.noter(n, poses, m), t: +m.gagneA.toFixed(1), sol: poses }) }
  }
  process.send({ val, gag, out }); process.exit();
} else if (process.argv[1].endsWith('chercher.mjs')) {
  const C = Math.max(2, os.cpus().length), R = await Promise.all(Array.from({ length: C }, (_, k) => new Promise(f => fork(fileURLToPath(import.meta.url), [id, String(Math.ceil(N / C))], { env: { ...process.env, GRAINE: String(k + 1 + (+process.env.G || 0)) } }).on('message', f))));
  const all = R.flatMap(x => x.out).sort((a, b) => (b.tol - a.tol) || a.n - b.n), val = R.reduce((a, x) => a + x.val, 0); console.log(id, 'simulations', val, 'gagnées', all.length, 'solides', all.filter(x => x.tol >= .85).length, 'min pièces', Math.min(...all.map(x => x.n)), 'avec étoile 3', all.filter(x => x.e & 4).length);
  const vus = new Set(), nb = +process.env.NB || 6; for (const s of [...all.filter(x => x.e & 4).slice(0, 3), ...all]) { const c = s.n + s.sol.map(p => p.t + Math.round(p.x) + '/' + Math.round(p.y)).sort().join(); if (vus.has(c)) continue; vus.add(c); console.log(`tol ${s.tol.toFixed(2)} ét ${s.e} ${s.t}s ` + s.sol.map(p => `${p.t}(${p.x},${p.y}${p.a !== undefined ? ',a' + p.a : ''}${p.s ? ',s' + p.s : ''})`).join(' ')); if (vus.size > nb) break }
}
