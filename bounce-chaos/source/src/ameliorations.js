// Catalogue des améliorations. Chaque entrée : famille, rareté, niveau maximum, réglages (st) et réactions (on).
// Ordre d'exécution = ordre de cette liste. `n` est le niveau possédé.
// f : multi, feu, volt, aimant, physique, cosmos, ruse — r : 0 commune, 1 peu commune, 2 rare, 3 épique, 4 légendaire
import { sin, cos } from './physique.js';
const tourne = (b, a) => { const c = cos(a), s = sin(a); return [b.vx * c - b.vy * s, b.vx * s + b.vy * c] };
export const AM = [
  // ---- MULTIPLICATION
  { id: 'dedouble', f: 'multi', r: 0, max: 3, on: { impact(M, n, b) { if (b.gen || b.imp !== 1) return; for (let i = 0; i < n; i++) { const [x, y] = tourne(b, (i % 2 ? -1 : 1) * (.45 + .25 * (i >> 1))); M.enfant(b, x, y) } } } },
  { id: 'couvee', f: 'multi', r: 1, max: 3, on: { detruit(M, n, e, cause) { if (cause !== 'fin' && M.tous('couvee', 9 - 2 * n)) { const b = M.bille({ x: e.x, y: e.y, vx: M.al.entre(-4, 4), vy: M.al.entre(-6, -2), gen: 1 }); if (b) M.emet('naissance', { x: e.x, y: e.y }) } } } },
  { id: 'heritage', f: 'multi', r: 1, max: 2, on: { perdue(M, n, b) { if (b.gen) return; for (let i = 0; i < n + 1; i++) { const q = M.bille({ x: b.x, y: 15.9, vx: M.al.entre(-4, 4), vy: M.al.entre(-17, -13), gen: 1 }); if (q) M.emet('naissance', { x: b.x, y: 15.9 }) } } } },
  { id: 'mitose', f: 'multi', r: 2, max: 2, on: { impact(M, n, b) { if (b.gen && b.imp === 8 - 2 * n) { const [x, y] = tourne(b, .7); M.enfant(b, x, y) } } } },
  { id: 'averse', f: 'multi', r: 3, max: 2, on: { detruit(M, n, e, cause) { if (cause !== 'fin' && M.combo === 20) M.pluie(5 + 4 * n) } } },
  { id: 'echo', f: 'multi', r: 3, max: 1, on: { tir(M, n, a) { M.plus(140, 'tir', { a }) } } },
  // ---- FEU
  { id: 'etincelle', f: 'feu', r: 0, max: 3, on: { impact(M, n, b) { if (!b.gen && b.imp === 1) M.plus(2, 'boom', { x: b.x, y: b.y, R: .9 + .2 * n, d: 1 + n, prof: 0 }) } } },
  { id: 'meche', f: 'feu', r: 0, max: 3, on: { impact(M, n, b) { if (M.tous('meche', 12 - 2 * n)) M.plus(2, 'boom', { x: b.x, y: b.y, R: 1.05, d: M.st.boomD, prof: 0 }) } } },
  { id: 'souffle', f: 'feu', r: 0, max: 4, st: (s, n) => { s.souffle *= 1 + .18 * n; s.boomD += n * .5 } , on: { impact(M, n, b, e) { if (e.or && !b.boumOr) { b.boumOr = 1; M.plus(3, 'boom', { x: b.x, y: b.y, R: .6, d: 1, prof: 0 }) } } } },
  { id: 'fragment', f: 'feu', r: 1, max: 3, st: (s, n) => { s.eclats += 2 + 2 * n } },
  { id: 'poudriere', f: 'feu', r: 2, max: 3, on: { detruit(M, n, e, cause, b, prof) { if (cause !== 'fin' && M.tous('poudre', 4 - n)) M.plus(10, 'boom', { x: e.x, y: e.y, R: .75 + .1 * n, d: 1 + .5 * n, prof: prof + 1 }) } } },
  { id: 'berceau', f: 'feu', r: 3, max: 2, on: { boom(M, n, x, y) { if (M.tous('berceau', 6 - n)) { const b = M.bille({ x, y, vx: M.al.entre(-6, 6), vy: M.al.entre(-9, -3), gen: 2 }); if (b) M.emet('naissance', { x, y }) } } } },
  // ---- ÉLECTRICITÉ
  { id: 'arc', f: 'volt', r: 0, max: 3, st: (s, n) => { s.arcD += (n - 1) * .5 }, on: { impact(M, n, b, e) { if (M.tick - (b.ta || -99) < 30) return; b.ta = M.tick; const c = M.proche(e.x, e.y, M.st.portee, [e.i]); if (c) M.arc(e.x, e.y, c, M.st.sauts, 1) } } },
  { id: 'chaine', f: 'volt', r: 1, max: 3, st: (s, n) => { s.sauts += n; s.portee += .2 * n }, on: { impact(M, n, b, e) { if (M.tous('chaine', 7)) { const c = M.proche(e.x, e.y, M.st.portee, [e.i]); if (c) M.arc(e.x, e.y, c, M.st.sauts, 1) } } } },
  { id: 'conduc', f: 'volt', r: 0, max: 2, st: (s, n) => { s.portee += .25 * n }, on: { impact(M, n, b, e) { e.cond = M.tick + 360 * n }, arc(M, n, e) { e.cond = M.tick + 720 * n } } },
  { id: 'accu', f: 'volt', r: 2, max: 2, on: { impact(M, n, b) { charger(M, n, b, 1) }, mur(M, n, b) { if (M.st.murCharge) charger(M, n, b, 1, true) } } },
  { id: 'filtendu', f: 'volt', r: 2, max: 2, on: { pas(M, n) { if (M.tick % 48 || M.B.length < 2) return; let c = 0; const B = M.B; for (let i = 0; i < B.length && c < 6 * n; i++) for (let j = i + 1; j < B.length && c < 6 * n; j++) { const dx = B[j].x - B[i].x, dy = B[j].y - B[i].y, d2 = dx * dx + dy * dy; if (d2 > 6.8 || d2 < .3) continue; const e = M.proche((B[i].x + B[j].x) / 2, (B[i].y + B[j].y) / 2, .9); if (!e) continue; c++; M.emet('fil', { x: B[i].x, y: B[i].y, x2: B[j].x, y2: B[j].y }); M.arc(B[i].x, B[i].y, e, M.st.sauts, 1); break } } } },
  { id: 'court', f: 'volt', r: 1, max: 2, on: { boom(M, n, x, y, R, prof) { const v = []; for (let k = 0; k < n + 1; k++) { const e = M.proche(x, y, M.st.portee + 1.2, v); if (!e) break; v.push(e.i); M.arc(x, y, e, M.st.sauts, 1, prof) } } } },
  // ---- MAGNÉTISME
  { id: 'aimant', f: 'aimant', r: 0, max: 3, st: (s, n) => { s.attire += 5.5 * n } },
  { id: 'empreinte', f: 'aimant', r: 1, max: 2, on: { impact(M, n, b) { if (M.tous('empreinte', 13 - 3 * n)) M.champ(b.x, b.y) } } },
  { id: 'poles', f: 'aimant', r: 0, max: 2, st: (s, n) => { s.repousse += 26 * n }, on: { impact(M, n, b, e) { b.vx *= 1 + .04 * n; b.vy *= 1 + .04 * n; if (e.or) { b.vx *= 1.1; b.vy *= 1.1 } } } },
  { id: 'fronde', f: 'aimant', r: 1, max: 1, st: s => { s.champV = 1 }, on: { impact(M, n, b, e) { if (e.or && M.champs.length < 3 && M.tous('fronde', 2)) M.champ(e.x, e.y) } } },
  // ---- PHYSIQUE
  { id: 'plomb', f: 'physique', r: 0, max: 4, st: (s, n) => { s.degats += n; s.taille *= 1 + .1 * n; s.second *= 1 + .04 * n } },
  { id: 'gomme', f: 'physique', r: 0, max: 3, st: (s, n) => { s.resti += .055 * n; s.mur += 2.4 * n } },
  { id: 'elan', f: 'physique', r: 0, max: 3, st: (s, n) => { s.elan += .8 * n; s.vit *= 1 + .06 * n } },
  { id: 'plume', f: 'physique', r: 0, max: 2, st: (s, n) => { s.g *= 1 - .16 * n } },
  { id: 'tremplin', f: 'physique', r: 1, max: 3, st: (s, n) => { s.tramp += n } },
  { id: 'foret', f: 'physique', r: 2, max: 1, st: s => { s.foret = 1; s.degats += .5 } },
  // ---- COSMOS
  { id: 'satellite', f: 'cosmos', r: 1, max: 4, st: (s, n) => { s.sat += n + 1; s.satD = 1 + .5 * (n - 1) } },
  { id: 'faille', f: 'cosmos', r: 2, max: 2, st: (s, n) => { s.faille += n } },
  { id: 'comete', f: 'cosmos', r: 2, max: 2, on: { pas(M, n) { if (M.tick % 24) return; for (const b of M.B) { if (b.gen > n - 1) continue; const a = M.tick - b.ne; if (!b.comete && a >= 600 && a < 624) { b.comete = M.tick + 480 * n; M.emet('comete', { x: b.x, y: b.y }) } else if (b.comete && b.comete < M.tick) { b.comete = 0; if (M.st.cometeBoom) { M.revele('supernova', b.x, b.y); M.plus(1, 'boom', { x: b.x, y: b.y, R: 2.4, d: 5, prof: 1, src: 'nova' }) } } } } } },
  { id: 'trounoir', f: 'cosmos', r: 4, max: 2, on: { tir(M) { M.c.trou = 0 }, impact(M, n, b) { M.c.trou = (M.c.trou || 0) + 1; if (M.c.trou === 14) M.trouNoir(b.x, b.y, 480 + 240 * n) } } },
  { id: 'renverse', f: 'cosmos', r: 3, max: 1, on: { detruit(M, n, e, cause) { if (cause !== 'fin' && M.combo === 12) { M.inverse = M.tick + 420; M.emet('renverse', {}) } } } },
  // ---- RUSE
  { id: 'poche', f: 'ruse', r: 0, max: 3, st: (s, n) => { s.reserve += n } },
  { id: 'oeil', f: 'ruse', r: 0, max: 3, st: (s, n) => { s.previ += n }, on: { impact(M, n, b, e) { if (!b.gen && b.imp === 1 && e.or) { M.or += n; M.emet('piece', { x: e.x, y: e.y }) } } } },
  { id: 'panier', f: 'ruse', r: 0, max: 3, st: (s, n) => { s.panier *= 1 + .3 * n } },
  { id: 'dernier', f: 'ruse', r: 1, max: 2, st: (s, n) => { s.derniere += 2 * n } },
  { id: 'catalyse', f: 'ruse', r: 2, max: 2, st: (s, n) => { s.chaos *= 1 + .3 * n; s.absolu += .3 * n } },
  { id: 'bourse', f: 'ruse', r: 0, max: 2, st: (s, n) => { s.or += .5 * n }, on: { detruit(M, n, e, cause) { if (cause !== 'fin' && M.tous('bourse', 12)) { M.or += n; M.emet('piece', { x: e.x, y: e.y }) } } } }
];
function charger(M, n, b, q, mur) { b.charge += q; if (b.charge < 11 - 2 * n) return; b.charge = 0; const v = []; M.emet('decharge', { x: b.x, y: b.y }); if (mur) M.revele('dynamo', b.x, b.y); for (let k = 0; k < 5; k++) { const e = M.proche(b.x, b.y, 3.6, v); if (!e) break; v.push(e.i); M.arc(b.x, b.y, e, M.st.sauts, 2) } }
export const AMI = Object.fromEntries(AM.map(a => [a.id, a]));
export const FAM = ['multi', 'feu', 'volt', 'aimant', 'physique', 'cosmos', 'ruse'];
export const POIDS = [46, 28, 16, 7, 3];
