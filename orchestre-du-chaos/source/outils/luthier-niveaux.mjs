// npm run niveaux : construit chaque niveau autour de sa vraie solution, essaie TOUTES les constructions possibles, refuse les niveaux ambigus, écrit src/niveaux.js
import { writeFileSync, readFileSync, existsSync } from 'node:fs'; import { cascade, alea, ecartSegs } from '../src/luthier.js'; import { Monde, segPiece } from '../src/moteur.js'; import { fabriquer, PREROLL } from '../src/orchestrion.js'; import { jouer, juger, TOL } from '../src/regles.js'; import { l, rep } from '../src/partitions.js'; import { plan } from './plan.mjs';
const X = 3.95, HAUT = 12.4, mel = (s, bpm, inst, t0 = .34, d = 0) => l(s).map(([b, note]) => ({ t: +(t0 + d + b * 60 / bpm).toFixed(6), note, inst }));
const lanc = (id, x, temps, o) => ({ t: 'lanceur', id, x, y: HAUT, temps, ...o }), seq = (P, k, v) => ({ p: P, k, ...v });
// une voix = une bille et ses lames
const D = [
  { nom: ['Trois notes', 'Three notes'], h: 6, voix: [{ x: -2.4, n: mel('60 62 64', 96, 'xylo') }], ech: 'tout' },
  { nom: ['Bonjour Jacques', 'Hello Jacques'], h: 7.6, voix: [{ x: 2, n: mel('60 62 64 60 60', 104, 'xylo') }], ech: 'tout' },
  { nom: ['Trop tôt, trop tard', 'Too soon, too late'], h: 7.5, voix: [{ x: -1, n: mel('67 64 65 60', 92, 'marimba') }], tiges: [[0, 1, .38, 5]] },
  { nom: ['Au clair de la lune', 'Au clair de la lune'], h: 11, voix: [{ x: 0, n: mel('60 60 60 62 64:2 62:1.5 60 64 62 62 60', 132, 'xylo') }], ech: [1, 3, 4, 6, 7, 8] },
  { nom: ['La rampe', 'The ramp'], h: 11, avant: g => [{ t: 'rampe', id: 'r0', x: -1.7, y: 10.9, a: -.38, L: 2.6 }], voix: [{ x: -2.5, y: 12, ramp: 1, n: mel('72 71 69 67 64 67', 112, 'vibra', 1.02) }], vars: [{ p: 'r0', k: 'rot', a: [.38, 0, -.38, -.75] }], ech: [1, 2, 4] },
  { nom: ['Le tambour s’en mêle', 'Enter the drum'], h: 12, voix: [{ x: -2, xmax: .4, n: mel('60:1.5 64:1.5 67:1 64:1 60', 120, 'marimba') }, { x: 2.4, xmin: .4, n: [0, 1, 2, 3, 4, 5].map((b, i) => ({ t: .34 + b * .5, note: i % 2 ? -2 : -1, inst: i % 2 ? 'claire' : 'grosse' })) }], ech: 'tout' },
  { nom: ['À deux', 'Together'], h: 9, voix: [{ x: -2.6, xmax: 0, n: mel('60 64 67', 104, 'xylo') }, { x: 2.6, xmin: 0, n: mel('72 71 67 64', 104, 'glock', .34), d: 3 }], cadrans: [[1, [0, 1, 2, 3, 4, 5], 104]], ech: [0, 2, 3, 5] },
  { nom: ['La fausse note', 'The wrong note'], h: 12.4, voix: [{ x: 1, n: mel('64 64 65 67 67 65 64 62 60 60 62 64 64:1.5 62:.5 62', 144, 'piano') }], ech: 'tout', melange: 2 },
  { nom: ['L’aiguillage', 'The switch'], h: 11.5, aig: 1, voix: [{ x: 0, xmin: -.1, n: mel('60 64 67', 100, 'xylo', .62), s: 1 }, { x: 0, xmax: .1, n: mel('65 64 62', 100, 'xylo', .62), s: -1, d: 3 }], tours: 2, bpm: 100, ech: 'tout' },
  { nom: ['L’accord', 'The chord'], h: 11, L: .7, multi: 40, voix: [{ x: -2.6, xmax: -1.25, n: mel('60 60 59', 96, 'piano', .5) }, { x: 0, xmin: -1.4, xmax: 1.4, n: mel('64 65 62', 96, 'piano', .4) }, { x: 2.6, xmin: 1.25, n: mel('67 69 67', 96, 'piano', .3) }], xx: 1, accord: [.5, .4, .3], ech: 'tout' },
  { nom: ['Saute-mouton', 'Leapfrog'], h: 11, voix: [{ x: -3, n: [...mel('67 71', 120, 'celesta'), { t: 1.34, saut: 9 }, ...mel('74 71 69 67', 120, 'celesta', 2.34)] }], tigeRes: 1, ech: [0, 1, 3, 4, 5, 6] },
  { nom: ['Le canon', 'The canon'], h: 12.4, voix: [{ x: -.5, n: mel('60 62 64 60 60 62 64 60 64 65 67:1.9 64 65 67', 160, 'musique') }], canon: [8, [2, 4, 6, 8, 10], 160], ech: [1, 3, 5, 8, 10, 12] },
  { nom: ['Petite musique de nuit', 'A little night music'], h: 12.4, voix: [{ x: -2, n: mel('67:1.5 62:.5 67:1.5 62:.5 67:.5 62:.5 67:.5 71:.5 74', 116, 'clavecin') }], tiges: [[0, 1, .3, 4]], rots: [[2, [0, .5, -.5]]], ech: [3, 4, 5, 6, 7, 8] },
];
const O = [
  { nom: ['La boîte qui tourne', 'The turning box'], P: { bpm: 120, temps: 16, pistes: [{ inst: 'musique', notes: l('72 76 79 76 74 77 81:2 72 76 79 76 74 71 72:2') }] }, ech: c => c.inst === 'musique', melange: 5 },
  { nom: ['Le premier orchestre', 'The first orchestra'], P: { bpm: 116, temps: 16, pistes: [{ inst: 'celesta', notes: l('72 72 79 79 81 81 79:2 77 77 76 76 74 74 72:2') }, { inst: 'basse', notes: [48, 53, 53, 43].flatMap((g, i) => [[i * 4, g], [i * 4 + 2, 48]]) }, { inst: 'perc', notes: rep([[0, -1], [1, -7], [2, -2], [3, -7]], 4, 4) }] }, ech: () => true, melange: 9 },
];
const perms = (cont, but) => cont;
function construireCascade(d, i, graine) {
  const g = graine, V = d.voix, pieces = d.avant ? d.avant(g) : [], chemins = [], bas = HAUT - d.h, att = [], lames = [], R = .2; let k = 0; if (d.aig) pieces.push({ t: 'aiguille', id: 'a0', x: 0, y: HAUT - 1.9, L: .9, s: 1 });
  for (const [j, v] of V.entries()) {
    const dec = v.d ? v.d * 60 / (d.bpm || 104) : 0, p2 = pieces.map(p => p.t === 'aiguille' ? { ...p, s: v.s } : p); const r = cascade(v.n, { x0: v.x + (v.ramp ? 0 : 0), y0: v.y || HAUT, xmin: v.xmin ?? -X, xmax: v.xmax ?? X, ymin: bas, graine: g * 7 + j, pieces: p2, chemins, L: d.L || 1.05, pre: 'v' + j + '_', permis: v.ramp || d.aig, essais: 8, noeuds: 900, sortie: 1, descente: d.desc || .58, marge: .1 }); if (!r) return null;
    pieces.push(...r.pieces); chemins.push(r.chemin); lames.push(...r.pieces); const T = [0]; if (d.canon) T.push(d.canon[0] * 60 / d.canon[2]); if (d.tours) for (let q = 1; q < d.tours; q++) T.push(q * V.length * 3 * 60 / d.bpm);
    for (const t of T) for (const n of v.n) if (n.inst) att.push({ t: n.t + dec + t, note: n.note, inst: n.inst });
    v._t = T.map(t => t + dec)
  }
  if (d.aig) pieces.push(lanc('L0', 0, V.flatMap(v => v._t).sort((a, b) => a - b))); else V.forEach((v, j) => pieces.push({ ...lanc('L' + j, v.x, v._t), y: v.y || HAUT, coul: j }));
  if (d.accord) { const m = Math.max(...d.accord); V.forEach((v, j) => { const L = pieces.find(p => p.id === 'L' + j), q = m - d.accord[j]; L.temps = [q]; v._d = q }); att.length = 0; V.forEach(v => v.n.forEach(n => att.push({ t: n.t + v._d, note: n.note, inst: n.inst }))) }
  att.sort((a, b) => a.t - b.t || b.note - a.note);
  // réglages : la première valeur de « sol » est la bonne
  const vars = [], sol = [], rnd = alea(g + 5), libre = (p, moi) => { const s = segPiece(p); return pieces.every(q => q === moi || !q.L || ecartSegs(segPiece(q), s) > .24) }; const ajoute = (p, k, vals, bon) => { vars.push({ p, k, vals }); sol.push(bon) };
  for (const [a, b, pas, n] of [...(d.tiges || []).map(t => [t[0], t[1], t[2], t[3]]), ...(d.tigeRes ? [['res', 0, .4, 4]] : [])]) { const p = a === 'res' ? pieces.find(p => p.t === 'ressort') : lames[b], bon = Math.floor(rnd() * n), vals = Array.from({ length: n }, (_, i) => ({ x: p.x, y: p.y + (i - bon) * pas })); if (!vals.every(v => libre({ ...p, ...v }, p) && v.y > bas - .2 && v.y < HAUT - .8)) return null; ajoute(p.id, 'tige', vals, bon) }
  for (const [b, A] of d.rots || []) { const p = lames[b], o = A.map(x => x + p.a).sort((x, y) => x - y); if (!o.every(a => libre({ ...p, a }, p))) return null; ajoute(p.id, 'rot', o.map(a => ({ a })), o.indexOf(p.a)) }
  for (const v of d.vars || []) { const p = pieces.find(q => q.id === v.p); ajoute(v.p, v.k, v.a.map(a => ({ a })), v.a.indexOf(p.a)) }
  for (const [j, T, bpm] of d.cadrans || []) { const p = pieces.find(q => q.id === 'L' + j); ajoute(p.id, 'cadran', T.map(t => ({ temps: [t * 60 / bpm] })), T.indexOf(d.voix[j].d)) }
  if (d.accord) V.forEach((v, j) => { const o = [0, .1, .2, .3, .4], p = 'L' + j; ajoute(p, 'cadran', o.map(t => ({ temps: [t] })), o.findIndex(t => Math.abs(t - v._d) < 1e-9)) });
  if (d.canon) ajoute('L0', 'cadran', d.canon[1].map(t => ({ temps: [0, t * 60 / d.canon[2]] })), d.canon[1].indexOf(d.canon[0]));
  if (d.aig) ajoute('a0', 'aiguille', [{ s: 1 }, { s: -1 }], 0);
  const L = lames.filter(p => p.inst), ech = d.ech === 'tout' ? L.map(p => p.id) : (d.ech || []).map(q => lames[q].id), par = Object.fromEntries(lames.map(p => [p.id, p])), contenus = ech.map(id => ({ note: par[id].note, inst: par[id].inst }));
  return { nom: d.nom, R, haut: d.h, y0: bas - .8, y1: HAUT + .7, pieces, vars, ech, contenus, sol: { v: sol, ech: ech.map((_, i) => i) }, attendu: att, fin: att.at(-1).t + .9 }
}
// toutes les positions des réglages ; pour chacune, existe-t-il un rangement des lames qui joue la bonne musique ?
function toutes(N) {
  let S = []; const T = N.vars.map(v => v.vals.length), tot = T.reduce((a, b) => a * b, 1); for (let c = 0; c < tot; c++) {
    const v = []; let r = c; for (const n of T) { v.push(r % n); r = Math.floor(r / n) } const w = jouer(N, { v, ech: N.sol.ech }), n = w.notes, a = N.attendu; if (n.length !== a.length) continue; if (n.length === a.length && !n.every((q, i) => a.some(z => Math.abs(z.t - q.t) <= TOL))) continue;
    // rangement : chaque support mobile doit toujours sonner la même note ; on cherche en profondeur
    const cont = {}, reste = N.contenus.map(c => c.note), fixe = new Set(N.ech), pris = new Set(); let nb = 0; const O = n.map((_, i) => i); const va = i => { if (nb > 50) return; if (i === O.length) { nb++; return } const q = n[i], mob = fixe.has(q.piece); a.forEach((z, j) => { if (pris.has(j) || Math.abs(z.t - q.t) > TOL) return; if (mob) { if (cont[q.piece] !== undefined) { if (cont[q.piece] !== z.note) return; pris.add(j); va(i + 1); pris.delete(j) } else { const r = reste.indexOf(z.note); if (r < 0) return; reste.splice(r, 1); cont[q.piece] = z.note; pris.add(j); va(i + 1); pris.delete(j); delete cont[q.piece]; reste.push(z.note) } } else if (q.note === z.note) { pris.add(j); va(i + 1); pris.delete(j) } }) }; va(0); if (nb) S.push({ v, nb })
  } return { S, tot }
}
function melanger(N, d, g) { const rnd = alea(g * 31 + 7), e = N.sol.ech.slice(), note = i => N.contenus[i].note + '/' + N.contenus[i].inst; let v = N.sol.v; for (let k = 0; k < 400; k++) { v = N.vars.map((q, i) => { let x; do x = Math.floor(rnd() * q.vals.length); while (x === N.sol.v[i]); return x }); const m = d.melange || 99; if (m === 2) { const i = Math.floor(rnd() * e.length); const js = e.map((_, j) => j).filter(j => Math.abs(j - i) > 3 && note(j) !== note(i)); const j = js[Math.floor(rnd() * js.length)], q = N.sol.ech.slice(); if (j === undefined) continue; q[i] = j; q[j] = i; return { v, ech: q } } for (let i = e.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1));[e[i], e[j]] = [e[j], e[i]] } const faux = e.filter((c, i) => note(c) !== note(i)).length; if (!e.length || faux >= Math.min(m, Math.ceil(e.length * .7))) break } return { v, ech: e } }
const SEUL = process.argv[2] ? process.argv[2].split(',').map(Number) : null; let anciens = []; if (SEUL && existsSync(new URL('../src/niveaux.js', import.meta.url))) anciens = (await import('../src/niveaux.js')).NIVEAUX;
const sortie = [], RD = x => typeof x === 'number' ? x : x;
for (const [i, d] of D.entries()) {
  if (SEUL && !SEUL.includes(i + 1)) { sortie.push(anciens[i]); continue } let best = null, vus = 0, rej = { bat: 0, ver: 0, multi: 0 }; for (let g = 1; g < 1500 && vus < 12; g++) {
    const N = construireCascade(d, i, g); if (!N) { rej.bat++; continue } N.bas = Math.min(...N.pieces.map(p => p.y)) - 1.35; { const w0 = jouerNu(N); let m = 3; for (const p of N.pieces) m = Math.max(m, Math.abs(p.x) + 1.05); N.mur = Math.max(m, w0 + .3) } const w = jouer(N, N.sol), j = juger(N.attendu, w.notes); if (!j.fin) { rej.ver++; continue } const { S, tot } = toutes(N); if (!S.some(s => s.v.join() === N.sol.v.join()) || S.length > (d.multi || (N.vars.length > 1 ? 3 : 2))) { rej.multi++; continue }
    vus++; const lam = N.pieces.filter(p => p.inst), xs = lam.map(p => p.x), et = Math.max(...xs) - Math.min(...xs), vm = Math.min(...w.notes.map(n => n.v)); let pr = 9; for (const a of lam) for (const b of lam) if (a !== b) pr = Math.min(pr, ecartSegs(segPiece(a), segPiece(b))); const sc = et * .6 + pr * 3 + Math.min(vm, 3) * .5 - lam.filter(p => Math.abs(p.a) > .75).length * .4 - S.length; if (!best || sc > best.sc) best = { N, sc, g, S, tot }
  }
  if (!best) { console.log(i + 1, d.nom[0], 'ÉCHEC', rej); if (!SEUL) process.exitCode = 1; sortie.push(anciens[i] || null); continue } const { N, g, S, tot } = best; N.id = i + 1; N.depart = melanger(N, d, g); const jd = juger(N.attendu, jouer(N, N.depart).notes); if (jd.ok) throw Error('départ déjà juste ' + (i + 1)); N.preuve = { essais: tot, chemins: S.length }; sortie.push(N); console.log(i + 1, d.nom[0], 'graine', g, 'notes', N.attendu.length, 'réglages', tot, 'réussis', S.map(s => s.v.join('')).join(' '), 'départ', JSON.stringify(N.depart), rej.bat, rej.ver, rej.multi); const w = jouer(N, N.sol); plan(new Monde({ R: N.R, pieces: N.pieces }), `/tmp/n${i + 1}.svg`, { x0: -4.2, x1: 4.2, y0: N.y0, y1: N.y1, ech: 34, traces: traces(N) })
}
function jouerNu(N) { const w = new Monde({ R: N.R, pieces: N.pieces, vide: N.bas }); let m = 0; while (w.t < N.fin) { w.pas(); if (w.n % 8 === 0) for (const b of w.billes) m = Math.max(m, Math.abs(b.x)) } return m }
function traces(N) { const w = new Monde({ R: N.R, pieces: N.pieces, vide: -1 }), T = {}; while (w.t < N.fin) { w.pas(); if (w.n % 8 === 0) for (const b of w.billes) (T[b.id] ??= []).push([b.x, b.y]) } return Object.values(T) }
for (const [k, d] of O.entries()) {
  const i = D.length + k; if (SEUL && !SEUL.includes(i + 1)) { sortie.push(anciens[i]); continue } const { M, r } = fabriquer(d.P); if (!M) { console.log(i + 1, 'ÉCHEC', r); continue } const C = M.pieces.flatMap(e => e.canaux), E = C.filter(d.ech), N = { id: i + 1, nom: d.nom, genre: 'orchestrion', machine: M, vars: [], ech: E.map(c => c.id), contenus: E.map(c => ({ note: c.note, inst: c.inst })), attendu: [] }; N.sol = { v: [], ech: E.map((_, i) => i) }; N.attendu = C.flatMap(c => c.temps.map(t => ({ t: PREROLL + t, note: c.note, inst: c.inst }))).sort((a, b) => a.t - b.t || b.note - a.note); N.fin = PREROLL + M.boucle - .02; N.y0 = -.4; N.y1 = M.haut + .2; N.depart = melanger(N, d, 3 + k); const a = juger(N.attendu, jouer(N, N.sol).notes), b = juger(N.attendu, jouer(N, N.depart).notes); if (!a.fin || b.ok) throw Error('orchestrion ' + (i + 1)); N.preuve = { boucles: Math.round((r.tient - PREROLL) / M.boucle), ecart: r.max }; sortie.push(N); console.log(i + 1, d.nom[0], 'notes', N.attendu.length, 'écart', (r.max * 1000).toFixed(2), 'ms', 'canaux', C.length)
}
writeFileSync(new URL('../src/niveaux.js', import.meta.url), '// Écrit par outils/luthier-niveaux.mjs. Ne pas retoucher à la main.\nexport const NIVEAUX = ' + JSON.stringify(sortie) + ';\n');
