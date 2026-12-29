// Atelier : cherche des architectures par famille d'idées. node outils/chercher.mjs <famille> [graine] [nombre]
import * as M from '../src/moteur.js';
import { resoudre } from '../src/solveur.js';
import { controle } from './essaie.mjs';
let gr = +(process.argv[3] || 1); const al = () => { gr = (gr + 0x6D2B79F5) | 0; let t = Math.imul(gr ^ (gr >>> 15), 1 | gr); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }, de = (a, b) => a + Math.floor(al() * (b - a + 1)), un = t => t[Math.floor(al() * t.length)];
const Q = 'eswn', tour = (t, q) => t.replace(/(^|\s)([eswn])(?=[+\-_]?\d)/g, (_, a, c) => a + Q[(Q.indexOf(c) + q) % 4]).replace(/:([eswn])(?=\s|$)/g, (_, c) => ':' + Q[(Q.indexOf(c) + q) % 4]);
const F = { // a : entrée côté ouest
  droit: () => `@a:w e${de(2, 3)} @b:e`, court: () => `@a:w e1 @b:e`,
  coude: () => `@a:w e${de(1, 3)} ${un('ns')}${de(1, 3)} @b:?`,
  esc: () => `@a:w e1 e${un('+-')}${de(1, 2)} e1 @b:e`,
  escoude: () => { const c = un('ns'); return `@a:w e${de(1, 2)} ${c}${un('+-')}${de(1, 2)} ${c}1 @b:?` },
  grand: () => { const c = un('ns'); return `@a:w e1 e+2 e1 ${c}+1 ${c}1 @b:?` },
  te: () => `@a:w e${de(1, 2)} ( n${de(1, 2)} @b:n ) s${de(1, 2)} @c:s`,
  croix: () => `@a:w e1 ( n1 @b:n ) ( s1 @c:s ) e1 @d:e`,
  tedroit: () => `@a:w e1 ( ${un('ns')}${de(1, 2)} @c:? ) e${de(1, 2)} @b:e`,
  tehaut: () => `@a:w e1 ( n+1 n1 @b:n ) s${de(1, 2)} @c:s`,
};
const poseq = t => { let d = 'e'; return t.split(' ').map(x => { const m = /^([eswn])[+\-]?\d/.exec(x); if (m) d = m[1]; return x.replace('?', d) }).join(' ') };
const entree = t => t.replace('@a:w ', 'S ');
const fin = () => un([`@a:w e${de(1, 2)} X:w`, `@a:w e1 e+${de(1, 2)} e1 X:w`, `@a:w e1 ${un('ns')}${de(1, 2)} X:?`]).replace('X:?', 'X:?');
const cote = (t, nom) => new RegExp('@' + nom + ':([eswn])').exec(t)?.[1];
const noms = t => [...t.matchAll(/@(\w):/g)].map(m => m[1]);
function sortieVers(t) { // la porte regarde l'arrivée
  let d = 'e'; return t.split(' ').map(x => { const m = /^([eswn])[+\-]?\d/.exec(x); if (m) d = m[1]; return x === 'X:?' || x === 'X:w' ? 'X:' + M.OPP[d] : x }).join(' ') }
export const FAMILLES = {
  // Monde 1 : le regard seul
  m1a: { f: ['droit', 'coude', 'esc'], n: [1, 1], cout: [2, 3], ill: 2, vues: [0, 2, 4, 6] },
  m1b: { f: ['esc', 'escoude'], n: [1, 2], cout: [2, 3], ill: 2, vues: [0, 2, 4, 6] },
  m1c: { f: ['te', 'coude', 'escoude'], n: [3, 3], cout: [3, 5], ill: 3, leurre: 1 },
  m1d: { f: ['te', 'tedroit', 'escoude', 'grand', 'tehaut'], n: [4, 4], cout: [4, 6], ill: 4, leurre: 1 },
  m1e: { f: ['croix', 'te', 'grand', 'tehaut', 'escoude'], n: [5, 5], cout: [5, 7], ill: 5, leurre: 1 },
  // ponts tournants
  tourne1: { f: ['droit', 'coude'], n: [1, 1], cout: [2, 3], ill: 1, g: [{ k: 't', p: 'pont' }] },
  tourne2: { f: ['coude', 'escoude', 'te'], n: [2, 2], cout: [4, 6], ill: 2, g: [{ k: 't', p: 'pont' }] },
  tourneL: { f: ['coude', 'escoude', 'te'], n: [2, 3], cout: [4, 7], ill: 2, g: [{ k: 't', p: 'angle' }] },
  glisse1: { f: ['droit', 'coude', 'esc'], n: [1, 2], cout: [3, 5], ill: 2, g: [{ k: 'g', p: 'barque' }] },
  glisse2: { f: ['coude', 'te', 'escoude'], n: [2, 3], cout: [4, 7], ill: 3, g: [{ k: 'g', p: 'barque' }] },
  graine: { f: ['te', 'tedroit', 'tehaut'], n: [1, 2], cout: [3, 8], ill: 3, plaque: 1, g: [{ k: 'g', p: 'barque', cache: 1 }] },
  graine2: { f: ['te', 'tehaut', 'escoude'], n: [2, 3], cout: [4, 9], ill: 3, plaque: 1, g: [{ k: 't', p: 'angle', cache: 1 }] },
  jardin: { f: ['te', 'coude', 'escoude', 'tehaut'], n: [1, 2], cout: [5, 11], ill: 3, g: [{ k: 't', p: 'pont' }, { k: 'g', p: 'barque' }] },
  jardinfin: { f: ['te', 'tehaut', 'escoude'], n: [1, 2], cout: [5, 12], ill: 3, plaque: 1, g: [{ k: 't', p: 'angle' }, { k: 'g', p: 'barque', cache: 1 }] },
  // cité : tours, ascenseurs, corps jumelés
  asc1: { f: ['droit', 'coude', 'esc'], n: [1, 2], cout: [3, 5], ill: 2, g: [{ k: 'a', p: 'plateau' }] },
  asc2: { f: ['te', 'coude', 'escoude'], n: [2, 3], cout: [5, 8], ill: 3, g: [{ k: 'a', p: 'plateau' }] },
  tour1: { f: ['coude', 'droit'], n: [1, 2], cout: [3, 6], ill: 2, g: [{ k: 't', p: 'tourelle' }] },
  tour2: { f: ['te', 'coude', 'escoude'], n: [2, 3], cout: [5, 8], ill: 2, g: [{ k: 't', p: 'tourelle' }] },
  jumeaux: { f: ['coude', 'droit', 'escoude'], n: [1, 2], cout: [3, 8], ill: 2, g: [{ k: 't', p: 'tourelle', id: 'g' }, { k: 't', p: 'pont', id: 'g', sens: -1 }] },
  jumeaux2: { f: ['coude', 'te', 'escoude'], n: [2, 3], cout: [5, 9], ill: 3, g: [{ k: 't', p: 'angle', id: 'g' }, { k: 'a', p: 'plateau', id: 'g' }] },
  secret: { f: ['te', 'tehaut', 'escoude'], n: [2, 3], cout: [4, 9], ill: 3, plaque: 1, g: [{ k: 'a', p: 'plateau', cache: 1 }] },
  cite: { f: ['te', 'coude', 'escoude', 'tehaut'], n: [1, 2], cout: [6, 11], ill: 3, g: [{ k: 't', p: 'tourelle' }, { k: 'a', p: 'plateau' }] },
  citefin: { f: ['te', 'tehaut', 'escoude'], n: [1, 2], cout: [5, 14], ill: 3, plaque: 1, g: [{ k: 't', p: 'tourelle' }, { k: 'a', p: 'plateau', cache: 1 }] },
};
const MOB = { pont: () => ({ t: '@a:w e2 @b:e', r: [1, 0] }), angle: () => un([{ t: '@a:w e1 s1 @b:s', r: [1, 0] }, { t: '@a:w e1 n1 @b:n', r: [1, 0] }, { t: '@a:w e2 s1 @b:s', r: [2, 0] }]),
  tourelle: () => un([{ t: '@a:w e1 e+1 e1 @b:e', r: [1, 0] }, { t: '@a:w e1 s+1 s1 @b:s', r: [1, 0] }, { t: '@a:w e1 e+2 e1 @b:e', r: [1, 0] }]), barque: () => un([{ t: '@a:w e1 @b:e' }, { t: '@a:w e1 s1 @b:s' }, { t: '@a:w e1 n1 @b:n' }]), plateau: () => un([{ t: '@a:w e1 @b:e' }, { t: '@a:w e1 n1 @b:n' }, { t: '@a:w e1 s1 @b:s' }]) };
function essai(c) {
  const vues = c.vues || [0, 1, 2, 3, 4, 5, 6, 7], P = [], def = { v: un(vues), p: P }, libres = []; let id = 0; const nid = () => 'ABCDEFGHIJ'[id++];
  const mobs = (c.g || []).map((g, i) => ({ mob: g, ...MOB[g.p]() })), suite = []; for (let i = de(...c.n); i--;) suite.push({ t: poseq(F[un(c.f)]()) });
  for (const m of mobs) suite.splice(de(0, suite.length), 0, m);
  if (c.plaque) { suite.splice(de(1, suite.length), 0, { t: poseq(un([`@a:w e${de(1, 2)}`, `@a:w e1 ${un('ns')}1`, '@a:w e1 e+1 e1'])) + ' o:G=9', cul: 1 }) }
  suite.push({ t: sortieVers(poseq(fin())), fin: 1 });
  const t0 = entree(poseq(F[un(['droit', 'coude', 'esc'])]())); P.push({ id: nid(), at: [0, 0, 0], t: t0 }); let dern = { id: 'A', n: 'b', cote: cote(t0, 'b'), st: undefined, g: null };
  const autres = [];
  for (const q of suite) {
    let cible = dern; if (q.cul) { if (!autres.length) return null; const i = de(0, autres.length - 1); cible = autres.splice(i, 1)[0] }
    const mid = nid(); let st, s2, p = { id: mid }, t = q.t;
    // orientation : l'entrée doit faire face au seuil visé
    let coteC = cible.cote; const want = M.OPP[coteC];
    if (q.mob) { const g = q.mob, gid = g.id || (g.cache ? 'p' : 'abc'[Object.keys(def.g || {}).length]); def.g ||= {}; p.g = gid;
      const n = g.k === 't' ? 4 : 2 + (al() < .45 ? 1 : 0); if (!def.g[gid]) def.g[gid] = { n: g.k === 't' ? 4 : n, s0: 0, ...(g.cache ? { libre: false } : {}) }; const nn = def.g[gid].n;
      if (g.k === 't') { p.r = q.r; if (g.sens) p.sens = g.sens } else p.d = g.k === 'a' ? [0, un([1, 2, -1, -2]), 0] : un([[1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [2, 0, 0], [0, 0, 2], [-2, 0, 0], [0, 0, -2]]);
      st = de(0, nn - 1); s2 = de(0, nn - 1); if (s2 === st) s2 = (st + 1) % nn;
      const qt = Q.indexOf(want) - Q.indexOf('w') - (g.k === 't' ? st * (p.sens || 1) : 0); const ro = ((qt % 4) + 4) % 4; t = tour(t, ro); if (p.r) { let [a, b] = p.r; for (let i = 0; i < ro; i++)[a, b] = [-b, a]; p.r = [a + 0, b + 0] } }
    else t = tour(t, (Q.indexOf(want) - Q.indexOf('w') + 4) % 4);
    p.t = t; let ok = false; P.push(p);
    for (let z = 0; z < 14 && !ok; z++) { const vv = un(vues), D = M.DIR[coteC], pr = D[0] * M.VUES[vv][0] + D[2] * M.VUES[vv][2]; const k = (q.mob || cible.g) && al() < .3 ? 0 : (pr || un([1, -1])) * de(2, 5); p.col = [cible.id + '.' + cible.n, vv, k, 'a', st, cible.st];
      const N = M.batir({ ...def, partiel: 1 }), [W, H] = mesure(N); if (W > (c.W || 9.2) || H > (c.H || 11)) continue; const S = N.corps.map(c => { const s = c.g ? N.groupes[c.g].s0 : 0; return c.b.map(b => { const A = M.place(c, s, b[0], b[1], b[2]), Z = M.place(c, s, b[3], b[4], b[5]); return [Math.min(A[0], Z[0]), A[1] - .5, Math.min(A[2], Z[2]), Math.max(A[0], Z[0]), Z[1] + .9, Math.max(A[2], Z[2])] }) }), der = S.pop();
      ok = !S.some(L => L.some(a => der.some(b => [0, 1, 2].every(j => a[j] < b[j + 3] - .03 && b[j] < a[j + 3] - .03)))) }
    if (!ok) return null;
    if (q.cul || q.fin) continue; const ns = noms(t).filter(x => x !== 'a'), ch = un(ns); const g = q.mob;
    const mk = x => { let co = cote(t, x); if (g && g.k === 't') co = Q[(Q.indexOf(co) + s2 * (p.sens || 1) + 8) % 4]; return { id: mid, n: x, cote: co, st: s2, g: p.g } };
    dern = mk(ch); for (const x of ns) if (x !== ch) autres.push(mk(x));
  }
  if (def.g) { for (const g of Object.values(def.g)) g.s0 = de(0, g.n - 1); if (c.plaque) { const gp = Object.keys(def.g).find(x => def.g[x].libre === false), pl = P.find(p => / o:G=9/.test(p.t)); let s; do s = de(0, def.g[gp].n - 1); while (s === def.g[gp].s0); pl.t = pl.t.replace('G=9', gp + '=' + s) } }
  for (const p of P) if (p.col) { while (p.col.length && p.col.at(-1) === undefined) p.col.pop(); p.col = p.col.map(x => x === undefined ? null : x) }
  return def;
}
export function mesure(N, e0 = M.etat0(N)) { // encombrement projeté, le pire des 8 vues
  let W = 0, H = 0; for (let v = 0; v < 8; v++) { const d = M.VUES[v], h = Math.hypot(d[0], d[2]), L = Math.hypot(...d), r = [d[2] / h, 0, -d[0] / h], u = [-d[0] * d[1] / (h * L), h / L, -d[2] * d[1] / (h * L)]; let a = 1e9, b = -1e9, c = 1e9, f = -1e9;
    for (const q of N.noeuds) { const p = M.pos(N, e0, q.i), X = p[0] * r[0] + p[2] * r[2], Y = p[0] * u[0] + p[1] * u[1] + p[2] * u[2]; a = Math.min(a, X); b = Math.max(b, X); c = Math.min(c, Y); f = Math.max(f, Y) } W = Math.max(W, b - a); H = Math.max(H, f - c) } return [W, H] }
const nettoie = p => { const o = { ...p }; if (o.col) o.col = o.col.map(x => x); return o };
if (process.argv[1].endsWith('chercher.mjs')) {
  const c = FAMILLES[process.argv[2]], voulu = +(process.argv[4] || 6), t0 = Date.now(), T = +(process.argv[5] || 60) * 1000, R = [], st = { nul: 0, bati: 0, sans: 0, cout: 0, c: {}, ill: 0, pb: 0, faux: 0 };
  while (Date.now() - t0 < T) { let d, N; try { d = essai(c); if (!d) { st.nul++; continue } d.p.forEach(p => { if (p.col) p.col = p.col.map(x => x === null ? undefined : x) }); N = M.batir(d) } catch (e) { if (!/collage|face/.test(e.message)) throw e; continue }
    const [W, H] = mesure(N); if (W > (c.W || 9.2) || H > (c.H || 11)) continue;
    st.bati++; const r = resoudre(N, undefined, 30000); if (!r) { st.sans++; continue } if (r.cout < c.cout[0] || r.cout > c.cout[1]) { st.cout++; st.c[r.cout] = (st.c[r.cout] || 0) + 1; continue } const ill = r.s.filter(m => m.t === 'm' && m.l.k).length; if (ill < c.ill) { st.ill++; continue }
    if (N.ids.some(i => N.groupes[i].libre && !r.s.some(m => m.t === 'g' && m.id === i))) continue; if (c.plaque && !r.s.some(m => m.t === 'm' && N.plaques[m.a])) continue;
    const q = controle(d, ''); if (q.pb.length) { st.pb++; continue } if (q.faux.length > (c.faux ?? 2)) { st.faux++; continue }
    // la vue de départ ne doit rien donner tout de suite, et les pièces doivent servir
    if (M.liensIllusion(N, M.etat0(N), N.vue0).L.length) continue;
    const pieces = new Set(r.s.filter(m => m.t === 'm').map(m => N.noeuds[m.a].c)), leurres = q.liens.length - ill, retour = (() => { let n = 0, vu = new Set(), der = -1; for (const m of r.s) if (m.t === 'm') { const k = N.noeuds[m.a].c; if (k !== der && vu.has(k)) n++; vu.add(k); der = k } return n })();
    if (pieces.size < N.corps.length - (c.leurre || 0)) continue; const manege = r.s.some((m, i) => m.t === 'g' && (() => { let n = N.depart; for (let j = 0; j < i; j++) if (r.s[j].t === 'm') n = r.s[j].a; return N.corps[N.noeuds[n].c].g === m.id })());
    const note = r.cout * 1.2 + ill + retour * 2 + (manege ? 1.5 : 0) + Math.min(leurres, 5) * .5 - (W + H) * .15 - q.faux.length * .8; R.push({ note, d, q, W, H, retour, manege }); }
  R.sort((a, b) => b.note - a.note); { const vu = new Set(); for (let i = 0; i < R.length; i++) { const k = R[i].q.sol.replace(/[^A-Z.a-z~]/g, '') + R[i].d.p.map(p => p.t.replace(/\d/g, '').slice(0, 14)).join(); if (vu.has(k)) R.splice(i--, 1); else vu.add(k) } } console.log(R.length + ' trouvés', JSON.stringify(st));
  for (const r of R.slice(0, voulu)) console.log(`// note ${r.note.toFixed(1)} gestes ${r.q.gestes} ill ${r.q.illusions} retour ${r.retour}${r.manege ? ' manège' : ''} ${r.W.toFixed(1)}x${r.H.toFixed(1)} liens ${r.q.liens.length} : ${r.q.sol}\n` + JSON.stringify(nettoie(r.d)));
}
