// Le moteur d'IMPULSION. Il ne connaît ni l'écran, ni le son, ni le doigt : un niveau + un tir donnent un enregistrement, toujours le même.
// Planck (Box2D) à pas fixe. Sinus, cosinus et arc tangente viennent de calcul.js : jamais Math.sin ici.
import { World, Vec2, Circle, Box, Chain, RevoluteJoint, Settings } from 'planck';
import { sinus, cosinus, arctan2 } from './calcul.js';
export const VERSION_MOTEUR = 1, PAS = 1 / 120, IMG = 60, G = 16, R = .3, VMIN = 3, VMAX = 18, L = 10, H = 16;
Settings.velocityThreshold = .45; Settings.maxTranslation = 4;
const RAD = Math.PI / 180, V = (x, y) => new Vec2(x, y), doux = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
const tourne = (x, y, a) => { const c = cosinus(a), s = sinus(a); return [x * c - y * s, x * s + y * c] };
// e : rebond, f : frottement
export const MATIERES = { bois: { e: .6, f: .22 }, metal: { e: .72, f: .1 }, gomme: { e: 1, f: .3 }, feutre: { e: .06, f: .9 }, feuille: { e: .3, f: .5 }, verre: { e: .5, f: .02 }, laiton: { e: .7, f: .1 } };
// Chaque bille a sa vraie masse et son vrai rebond.
export const BILLES = { classique: { d: 1, e: 1, eau: 1.9 }, verre: { d: .55, e: 1.12, eau: 2.6 }, acier: { d: 7, e: .72, eau: .25 }, elastique: { d: .8, e: 1.45, eau: 2.1 } };
export const vitesse = p => VMIN + (VMAX - VMIN) * p;

// ---- chemins arrondis : une liste de points, chaque angle devient un arc
export function chemin(P, r = 1.2, n = 9) {
  const o = [P[0]]; for (let i = 1; i < P.length - 1; i++) {
    const [a, b, c] = [P[i - 1], P[i], P[i + 1]], u = Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2), v = Math.sqrt((c[0] - b[0]) ** 2 + (c[1] - b[1]) ** 2), k = Math.min(r, u * .5, v * .5);
    const A = [b[0] + (a[0] - b[0]) * k / u, b[1] + (a[1] - b[1]) * k / u], C = [b[0] + (c[0] - b[0]) * k / v, b[1] + (c[1] - b[1]) * k / v];
    for (let j = 0; j <= n; j++) { const t = j / n, q = 1 - t; o.push([q * q * A[0] + 2 * q * t * b[0] + t * t * C[0], q * q * A[1] + 2 * q * t * b[1] + t * t * C[1]]) }
  } o.push(P.at(-1)); return o.filter((p, i) => !i || Math.abs(p[0] - o[i - 1][0]) + Math.abs(p[1] - o[i - 1][1]) > .02);
}
export function decale(P, d) { return P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.sqrt(x * x + y * y) || 1; return [p[0] - y / l * d, p[1] + x / l * d] }) }
export const arc = (x, y, r, a, b) => { const n = Math.max(6, Math.ceil(Math.abs(b - a) / 7)); return Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * RAD; return [x + r * cosinus(t), y + r * sinus(t)] }) };
export const trace = p => p.t === 'courbe' ? arc(p.x, p.y, p.r, p.a, p.b) : chemin(p.p, p.r);
export const EP = .1, RT = .43; // demi-épaisseur d'un rail, rayon intérieur d'un tube

const listeSignaux = s => s === undefined ? [] : Array.isArray(s) ? s : [s];
export class Machine {
  // tir : { a: degrés, p: 0..1 } ; sans tir, la machine reste au repos
  constructor(niv, tir) {
    this.niv = niv; this.tir = tir; this.t = 0; this.k = 0; this.w = new World({ gravity: V(0, -(niv.g ?? G)), allowSleep: true }); this.sol = this.w.createBody();
    this.billes = []; this.mob = []; this.act = []; this.images = []; this.roule = []; this.ev = []; this.sons = []; this.sig = {}; this.apres = []; this.fini = null; this.rebonds = 0; this.touches = new Set(); this.chaine = 0;
    this.max = niv.max || 24; this.zones = niv.pieces.filter(p => p.t === 'eau' || p.t === 'vent'); this.flot = []; this.lance = false; this.dernierChoc = new Map(); this.P = niv.pieces;
    const B = MATIERES.bois, cote = (a, b, c, d) => { const f = this.sol.createFixture(new Chain([V(a, b), V(c, d)], false), { friction: B.f }); f.u = { m: 'bois', bord: 1 } };
    cote(0, -3, 0, H); cote(L, H, L, -3); cote(0, H, L, H);
    const d = niv.depart; this.bille({ x: d[0], y: d[1], k: niv.bille || 'classique', c: 0 }, true);
    this.P.forEach((p, i) => this.poser(p, i));
    this.buts = this.P.map((p, i) => i).filter(i => this.P[i].t === 'but'); this.recu = {};
    this.w.on('begin-contact', c => this.contact(c)); this.enregistrer();
  }
  bille(o, tenue, vue = true) { const T = BILLES[o.k || 'classique'], b = this.w.createBody({ type: tenue ? 'static' : 'dynamic', position: V(o.x, o.y), bullet: true, linearDamping: .015, angularDamping: 1.1 }); const r = o.r || R, f = b.createFixture(new Circle(r), { density: T.d, friction: .35 }); const q = { b, r, k: o.k || 'classique', c: o.c || 0, tenue, vue, i: o.i, prise: null, por: 0 }; f.u = { bille: q }; if (!vue) b.setActive(false); this.billes.push(q); return q }
  boite(b, w, h, m, o = {}) { const f = b.createFixture(new Box(w / 2, h / 2, V(o.x || 0, o.y || 0), o.a || 0), { density: o.d || 1, friction: MATIERES[m].f, filterGroupIndex: o.g || 0 }); f.u = { m, i: o.i, role: o.role }; return f }
  ruban(b, P, e, m, i) { const a = decale(P, e), c = decale(P, -e).reverse(), f = b.createFixture(new Chain([...a, ...c].map(q => V(q[0], q[1])), true), { friction: MATIERES[m].f }); f.u = { m, i }; for (const q of [P[0], P.at(-1)]) { const z = b.createFixture(new Circle(V(q[0], q[1]), e), { friction: MATIERES[m].f }); z.u = { m, i } } }
  corps(type, p, a = 0) { return this.w.createBody({ type, position: V(p.x, p.y), angle: a }) }
  mobile(i, b, cle = '') { this.mob.push({ i, b, cle }); return b }
  poser(p, i) {
    const a = (p.a || 0) * RAD, m = p.m || 'bois';
    switch (p.t) {
      case 'mur': this.boite(this.corps('static', p, a), p.l, p.e || .36, m, { i }); break;
      case 'plot': { const f = this.corps('static', p).createFixture(new Circle(p.r || .22), { friction: .2 }); f.u = { m: m === 'bois' ? 'laiton' : m, i }; break }
      case 'rail': case 'courbe': this.ruban(this.sol, trace(p), EP, m === 'bois' ? 'laiton' : m, i); break;
      case 'tube': { const P = trace(p); for (const s of [1, -1]) this.ruban(this.sol, decale(P, s * (RT + .05)), .05, 'verre', i); break }
      case 'entonnoir': { const w = p.l / 2, h = p.h || 1.4, g = .46; for (const s of [-1, 1]) this.ruban(this.sol, [[p.x + s * w, p.y + h], [p.x + s * g, p.y], [p.x + s * g, p.y - .55]], EP, p.m || 'laiton', i); break }
      case 'bumper': { const f = this.corps('static', p).createFixture(new Circle(p.r || .55), { friction: .1 }); f.u = { m: 'gomme', i, role: 'bumper' }; break }
      case 'ressort': { const b = this.corps('static', p, a); this.boite(b, 1.3, .3, 'metal', { i, role: 'ressort' }); break }
      case 'bouton': { const b = this.corps('static', p, a); this.boite(b, p.l || .8, .2, 'metal', { i, y: -.16 }); this.boite(b, (p.l || .8) - .26, .26, 'metal', { i, role: 'bouton', y: .04 }); break }
      case 'porte': case 'pont': case 'ascenseur': { const b = this.mobile(i, this.corps('kinematic', p, a)); this.boite(b, p.l, p.e || .3, p.t === 'porte' ? 'metal' : 'bois', { i }); this.act.push({ i, p, b, a }); break }
      case 'trappe': { const s = p.s2 || 1, b = this.mobile(i, this.corps('kinematic', p, a)); this.boite(b, p.l, .24, 'bois', { i, x: s * p.l / 2 }); this.act.push({ i, p, b, a, pivot: 1 }); break }
      case 'rotor': { const b = this.mobile(i, this.corps('kinematic', p, a)); for (let k = 0; k < (p.n || 1); k++) this.boite(b, p.l, .24, m, { i, a: k * Math.PI / (p.n || 1) }); this.act.push({ i, p, b, a, tour: 1 }); break }
      case 'navette': { const b = this.mobile(i, this.corps('kinematic', p, a)); this.boite(b, p.l, .3, m, { i }); this.act.push({ i, p, b, a, va: 1 }); break }
      case 'bascule': { const b = this.mobile(i, this.corps('dynamic', p, a)); this.boite(b, p.l, .22, m, { i, d: .35 }); if (p.bord) for (const z of [-1, 1]) this.boite(b, .18, .7, 'bois', { i, d: .2, x: z * (p.l / 2 - .09), y: .4 }); if (p.bord) for (const z of [-1, 1]) this.boite(b, .16, .5, 'bois', { i, d: .2, x: z * (p.l / 2 - 1.25), y: .3 }); b.setAngularDamping(.4); if (p.s) this.act.push({ i, p, b, guet: 1 }); this.w.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: -(p.lim || 24) * RAD - a, upperAngle: (p.lim || 24) * RAD - a }, this.sol, b, V(p.x, p.y))); break }
      case 'moulinet': { const b = this.mobile(i, this.corps('dynamic', p, a)); for (let k = 0; k < 2; k++) this.boite(b, p.l, .2, 'bois', { i, a: k * Math.PI / 2, d: .5 }); b.setAngularDamping(.5); if (p.s) this.act.push({ i, p, b, guet: 1 }); this.w.createJoint(new RevoluteJoint({}, this.sol, b, V(p.x, p.y))); break }
      case 'nenuphar': { const b = this.mobile(i, this.corps('dynamic', p, a)); this.boite(b, p.l, .18, 'feuille', { i, d: 1.1 }); b.setAngularDamping(3); b.setLinearDamping(.3); this.flot.push({ b, l: p.l }); break }
      case 'fleur': this.act.push({ i, p, fleur: 1 }); break;
      case 'pendule': { const q = tourne(0, -p.l, a), b = this.mobile(i, this.corps('dynamic', { x: p.x + q[0], y: p.y + q[1] }, a)); const f = b.createFixture(new Circle(p.r || .45), { density: 1.6, friction: .2 }); f.u = { m: 'metal', i }; this.boite(b, .1, p.l - .4, 'metal', { i, y: p.l / 2 + .2, d: .2 }); this.w.createJoint(new RevoluteJoint({}, this.sol, b, V(p.x, p.y))); if (p.s) b.setStatic(); this.act.push({ i, p, b, pend: 1 }); break }
      case 'domino': { const b = this.mobile(i, this.corps('dynamic', p, a)); this.boite(b, .22, 1, 'bois', { i, d: .9 }); break }
      case 'cage': { for (let k = 0; k < (p.n || 1); k++) this.bille({ x: p.x, y: p.y, k: p.k, c: p.c ?? 1, i, r: p.r }, true, k === 0); this.act.push({ i, p, cage: this.billes.slice(-(p.n || 1)), n: 0 }); break }
    }
  }
  libre(x, y) { return this.billes.every(q => { if (q.tenue || q.prise || !q.vue) return true; const c = q.b.getPosition(); return (c.x - x) ** 2 + (c.y - y) ** 2 > .4 }) }
  signaux(s) { let t = 0; for (const q of listeSignaux(s)) { if (this.sig[q] === undefined) return; t = Math.max(t, this.sig[q]) } return t }
  signal(nom, i, x, y) { if (nom === undefined || this.sig[nom] !== undefined) return; this.sig[nom] = this.t; this.evt('signal', i, x, y) }
  evt(n, i, x, y, o) { this.ev.push({ t: this.t, n, i, x, y, ...o }); if (n !== 'perdue' && n !== 'plouf' && n !== 'vent') this.chaine++ }
  contact(c) {
    const A = c.getFixtureA(), B = c.getFixtureB(), a = A.u, b = B.u; if (!a || !b) return; const q = a.bille || b.bille; const wm = c.getWorldManifold(null); const n = wm && wm.normal, pt = wm && wm.points[0]; if (!pt) return;
    const ba = A.getBody(), bb = B.getBody(), va = ba.getLinearVelocityFromWorldPoint(pt), vb = bb.getLinearVelocityFromWorldPoint(pt), vn = Math.abs((va.x - vb.x) * n.x + (va.y - vb.y) * n.y);
    if (q) {
      const o = a.bille ? b : a, s = a.bille ? -1 : 1, nx = n.x * s, ny = n.y * s; // normale vers la bille
      if (o.bille) { c.setRestitution(.82); c.setFriction(.1) } else c.setRestitution(Math.min(.98, MATIERES[o.m].e * BILLES[q.k].e));
      if (o.role) this.apres.push({ q, i: o.i, role: o.role, nx, ny, x: pt.x, y: pt.y });
      if (q === this.billes[0] || (o.bille === this.billes[0])) { if (vn > .8) this.rebonds++; if (o.i !== undefined) this.touches.add(o.i) }
      if (o.bille && vn > .3 && !q.tenue && !o.bille.tenue && !o.bille.frappe) { q.frappe = o.bille.frappe = 1; this.evt('billes', o.bille.i, pt.x, pt.y) }
    } else { c.setRestitution(.1); const z = a.role === 'bouton' ? a : b.role === 'bouton' ? b : null; if (z) this.apres.push({ i: z.i, role: 'bouton', x: pt.x, y: pt.y }) }
    if (vn > .35) { const k = (a.i ?? 'b' + (a.bille ? this.billes.indexOf(a.bille) : '')) + '|' + (b.i ?? 'b' + (b.bille ? this.billes.indexOf(b.bille) : '')), d = this.dernierChoc.get(k); if (d === undefined || this.t - d > .05) { this.dernierChoc.set(k, this.t); this.sons.push({ t: this.t, v: vn, x: pt.x, y: pt.y, nx: n.x, ny: n.y, a: a.bille ? 'bille' : a.m, b: b.bille ? 'bille' : b.m, ia: a.i, ib: b.i, p: q === this.billes[0] }) } }
  }
  lancer() { const q = this.billes[0], a = this.tir.a * RAD, v = vitesse(this.tir.p); this.lance = true; q.tenue = false; q.b.setDynamic(); q.b.setLinearVelocity(V(v * cosinus(a), v * sinus(a))); q.b.setAngularVelocity(-v * cosinus(a) * .6) }
  pas() {
    if (!this.lance) { if (this.tir) this.lancer(); else return }
    const t1 = this.t + PAS;
    for (const m of this.act) {
      const { p, b } = m;
      if (m.guet) { if (this.sig[p.s] === undefined && (p.t === 'moulinet' ? Math.abs(b.getAngle() - (p.a || 0) * RAD) > 1.2 : b.getAngle() * (p.cote || 1) > (p.lim || 24) * RAD * .8)) this.signal(p.s, m.i, p.x, p.y); continue }
      if (m.fleur) { for (const q of this.billes) if (q.dans === m.i && this.t >= q.sort) { q.dans = undefined; q.tenue = false; q.b.setDynamic(); q.b.setAwake(true); const [ux, uy] = tourne(0, 1, (p.a || 0) * RAD), k = p.v || 13; q.b.setLinearVelocity(V(ux * k, uy * k)); q.b.setAngularVelocity(0); this.evt('souffle', m.i, p.x, p.y) } continue }
      if (m.tour) b.setAngularVelocity((p.w || 1) * (p.s === undefined ? 1 : this.signaux(p.s) === undefined ? 0 : 1));
      else if (m.va) { const u = (1 - cosinus(t1 * 2 * Math.PI / (p.T || 3))) / 2, c = b.getPosition(); b.setLinearVelocity(V((p.x + (p.dx || 0) * u - c.x) / PAS, (p.y + (p.dy || 0) * u - c.y) / PAS)) }
      else if (m.cage) { const s = p.s === undefined ? 0 : this.signaux(p.s); if (s !== undefined && m.n < m.cage.length && this.t >= s + (p.d || 0) && this.t >= (m.pret || 0) && this.libre(p.x, p.y)) { m.pret = this.t + (p.inter || .16); const q = m.cage[m.n++]; q.tenue = false; q.vue = true; q.b.setActive(true); q.b.setDynamic(); q.b.setAwake(true); if (p.v) q.b.setLinearVelocity(V(p.v[0] * (m.n % 2 ? 1 : -1), p.v[1])); if (m.n === 1) this.evt('libre', m.i, p.x, p.y) } }
      else if (m.pend) { if (p.s && b.isStatic() && this.signaux(p.s) !== undefined) { b.setDynamic(); this.evt('libre', m.i, p.x, p.y) } }
      else { const s = this.signaux(p.s), D = p.v || .5; let u = 0; if (s !== undefined) { const z = t1 - s - (p.d || 0); u = doux(z / D); if (p.dur) u -= doux((z - D - p.dur) / D); if (z >= 0 && !m.vu) { m.vu = 1; this.evt(p.t, m.i, p.x, p.y) } } if (m.pivot) b.setAngularVelocity((m.a + (p.da || -80) * RAD * u - b.getAngle()) / PAS); else { const c = b.getPosition(); b.setLinearVelocity(V((p.x + (p.dx || 0) * u - c.x) / PAS, (p.y + (p.dy || 0) * u - c.y) / PAS)) } if (u !== m.u) { m.u = u; b.setAwake(true) } }
    }
    if (this.zones.length) this.milieux();
    const av = this.billes.map(q => { const c = q.b.getPosition(); return [c.x, c.y] }); this.w.step(PAS, 8, 4); this.t = t1; this.k++;
    for (const e of this.apres) this.effet(e); this.apres.length = 0;
    this.billes.forEach((q, j) => { if (!q.tenue && q.vue && !q.prise) this.passer(q, av[j], j) });
    if (this.k % (120 / IMG) === 0) this.enregistrer(); this.juger();
  }
  // eau (poussée d'Archimède, freinage, courant) et vent : de vraies forces, appliquées à chaque pas
  milieux() {
    for (const p of this.zones) {
      const c = cosinus((p.a || 0) * RAD), s = sinus((p.a || 0) * RAD), haut = p.y + p.h / 2;
      for (const q of this.billes) { if (q.tenue || q.prise || !q.vue) continue; const b = q.b, o = b.getPosition(), v = b.getLinearVelocity(), M = b.getMass();
        if (p.t === 'eau') { const dans = o.x > p.x - p.l / 2 && o.x < p.x + p.l / 2 && o.y > p.y - p.h / 2 - .3, u = dans ? Math.max(0, Math.min(1, (haut - o.y + q.r) / (2 * q.r))) : 0; if (u > 0) { b.applyForceToCenter(V(M * u * 2.4 * ((p.c || 0) - v.x), M * u * ((this.niv.g ?? G) * BILLES[q.k].eau - 3 * v.y)), true); if (!q.eau && v.y < -1.5 && this.t > (q.tp || 0)) q.tp = this.t + .6, this.evt('plouf', this.P.indexOf(p), o.x, haut, { v: -v.y }) } if (dans || q.eau === p) q.eau = u > 0 ? p : null }
        else { const dx = o.x - p.x, dy = o.y - p.y, a = dx * c + dy * s, h = -dx * s + dy * c; if (a * a < p.l * p.l / 4 && h * h < p.h * p.h / 4) { const w = v.x * c + v.y * s, f = M * (p.k || 4) * ((p.v || 8) - w) * (q.k === 'acier' ? .12 : 1), e = -M * .8 * (-v.x * s + v.y * c); b.applyForceToCenter(V(f * c - e * s, f * s + e * c), true); if (q.vent !== p) { q.vent = p; if (this.t > (q.tv || 0)) q.tv = this.t + 1.5, this.evt('vent', this.P.indexOf(p), o.x, o.y) } } else if (q.vent === p) q.vent = null } }
      if (p.t === 'eau') for (const n of this.flot) { const v = n.b.getLinearVelocity(), M = n.b.getMass(), o = n.b.getPosition(); if (o.x < p.x - p.l / 2 || o.x > p.x + p.l / 2) continue; for (const k of [-1, 1]) { const z = n.b.getWorldPoint(V(k * n.l * .42, 0)), u = Math.max(0, Math.min(1, (haut - z.y + .16) / .32)); n.b.applyForce(V(M * .5 * u * 2 * ((p.c || 0) - v.x), M * .5 * u * ((this.niv.g ?? G) * 3 - 5 * v.y)), z, true) } }
    }
  }
  effet({ q, i, role, nx, ny, x, y }) {
    const p = this.P[i]; if (role === 'bouton') return this.signal(p.s, i, x, y); if (q.prise) return; const v = q.b.getLinearVelocity();
    if (role === 'bumper') { const vn = v.x * nx + v.y * ny, k = Math.max(0, (p.v || 9) - vn); q.b.setLinearVelocity(V(v.x + nx * k, v.y + ny * k)); this.evt('bumper', i, x, y); this.signal(p.s, i, x, y) }
    if (role === 'ressort') { const [ux, uy] = tourne(0, 1, (p.a || 0) * RAD); if (nx * ux + ny * uy > .7) { const k = p.v || 14; q.b.setLinearVelocity(V(ux * k, uy * k)); q.b.setAngularVelocity(0); this.evt('ressort', i, x, y); this.signal(p.s, i, x, y) } }
  }
  passer(q, [x0, y0], j) {
    const c = q.b.getPosition(), dx = c.x - x0, dy = c.y - y0, l2 = dx * dx + dy * dy || 1e-9; if (c.y < -.6) { q.prise = 'perdue'; q.b.setActive(false); this.evt('perdue', undefined, c.x, 0, { j }); return }
    const pres = p => { let u = ((p.x - x0) * dx + (p.y - y0) * dy) / l2; u = u < 0 ? 0 : u > 1 ? 1 : u; const a = x0 + dx * u - p.x, b = y0 + dy * u - p.y; return a * a + b * b };
    for (let i = 0; i < this.P.length; i++) { const p = this.P[i];
      if (p.t === 'cristal') { if (!this.recu[i] && pres(p) < .3) { this.recu[i] = 1; this.evt('cristal', i, p.x, p.y) } }
      else if (p.t === 'fleur') { const d = pres(p); if (q.fleur === i) { if (d > .8) q.fleur = undefined } else if (d < .22) { q.fleur = i; q.dans = i; q.sort = this.t + (p.d || .7); q.tenue = true; q.b.setLinearVelocity(V(0, 0)); q.b.setAngularVelocity(0); q.b.setPosition(V(p.x, p.y)); q.b.setStatic(); this.evt('fleur', i, p.x, p.y); this.signal(p.s, i, p.x, p.y); return } }
      else if (p.t === 'but') { const n = p.n || 1; if ((this.recu[i] || 0) < n && (p.s === undefined || this.signaux(p.s) !== undefined) && (p.c === undefined || p.c === q.c) && pres(p) < (p.n ? .5 : p.ra ? p.ra * p.ra : .16)) { this.recu[i] = (this.recu[i] || 0) + 1; q.prise = i; q.b.setActive(false); this.evt('but', i, p.x, p.y, { j, nb: this.recu[i] }); return } }
      else if (p.t === 'anneau') { if (this.recu[i]) continue; const [nx, ny] = tourne(1, 0, (p.a || 0) * RAD), a = (x0 - p.x) * nx + (y0 - p.y) * ny, b = (c.x - p.x) * nx + (c.y - p.y) * ny; if (a * b < 0 || (a === 0 && b !== 0)) { const u = a / (a - b), h = (x0 + dx * u - p.x) * -ny + (y0 + dy * u - p.y) * nx; if (h * h < .5) { this.recu[i] = 1; this.evt('anneau', i, p.x, p.y); this.signal(p.s, i, p.x, p.y) } } }
      else if (p.t === 'accel') { const [ax, ay] = tourne(1, 0, (p.a || 0) * RAD), u = (c.x - p.x) * ax + (c.y - p.y) * ay, h = (c.x - p.x) * -ay + (c.y - p.y) * ax; if (u * u < .5 && h * h < .4) { if (q.acc !== i) { q.acc = i; const v = q.b.getLinearVelocity(), k = p.v || 14; q.b.setLinearVelocity(V(ax * k, ay * k)); this.evt('accel', i, c.x, c.y) } } else if (q.acc === i) q.acc = undefined }
      else if (p.t === 'portail' && this.t > q.por) { const [nx, ny] = tourne(1, 0, (p.a || 0) * RAD), a = (x0 - p.x) * nx + (y0 - p.y) * ny, b = (c.x - p.x) * nx + (c.y - p.y) * ny; if (a > 0 && b <= 0) { const u = a / (a - b), h = (x0 + dx * u - p.x) * -ny + (y0 + dy * u - p.y) * nx; if (h * h < .64) { const o = this.P.find((z, k) => k !== i && z.t === 'portail' && z.g === p.g), da = ((o.a || 0) - (p.a || 0) + 180) * RAD, v = q.b.getLinearVelocity(), w = tourne(v.x, v.y, da), [mx, my] = tourne(1, 0, (o.a || 0) * RAD); q.b.setPosition(V(o.x + mx * .06 + my * h, o.y + my * .06 - mx * h)); q.b.setLinearVelocity(V(w[0], w[1])); q.por = this.t + .12; this.evt('portail', i, p.x, p.y); q.saut = this.images.length; return } } }
    }
  }
  enregistrer() {
    const n = this.billes.length, f = new Float32Array((n + this.mob.length) * 3); let k = 0, ro = 0;
    for (const q of this.billes) { const c = q.b.getPosition(); f[k++] = !q.vue || q.prise === 'perdue' ? -99 : c.x; f[k++] = c.y; f[k++] = q.b.getAngle(); if (!q.tenue && !q.prise && q.vue) for (let e = q.b.getContactList(); e; e = e.next) if (e.contact.isTouching()) { const v = q.b.getLinearVelocity(); ro = Math.max(ro, Math.min(1, Math.sqrt(v.x * v.x + v.y * v.y) / 9)); break } }
    for (const m of this.mob) { const c = m.b.getPosition(); f[k++] = c.x; f[k++] = c.y; f[k++] = m.b.getAngle() } this.images.push(f); this.roule.push(ro);
  }
  get gagne() { return this.buts.every(i => (this.recu[i] || 0) >= (this.P[i].n || 1)) && this.P.every((p, i) => p.t !== 'anneau' || !p.oblige || this.recu[i]) }
  juger() {
    if (this.fini) { if (this.t > this.fin) this.stop = true; return } const q = this.billes[0];
    const clore = (g, r, d) => { this.fini = { t: this.t, gagne: g, raison: r }; this.fin = this.t + d; if (g) this.etoiles = this.noter() };
    if (this.gagne) return clore(true, 'but', 1.8); if (this.t > this.max) return clore(false, 'temps', 0);
    let vif = false; for (const b of this.billes) if (b.dans !== undefined) { vif = true; break } else if (b.vue && !b.tenue && !b.prise) { const v = b.b.getLinearVelocity(); if (v.x * v.x + v.y * v.y > .03) { vif = true; break } }
    if (!vif) for (const m of this.act) { const p = m.p, s = p.s === undefined ? undefined : this.signaux(p.s); if (m.cage ? m.n < m.cage.length && (p.s === undefined || s !== undefined) : s !== undefined && this.t < s + (p.d || 0) + (p.v || .5) * (p.dur ? 2 : 1) + (p.dur || 0) + .2) { vif = true; break } }
    // une bille qui fait du surplace (flotte, danse dans le vent) sans rien déclencher : inutile d'attendre
    if (this.k % 300 === 0) { const P = this.billes.map(b => { const c = b.b.getPosition(); return [c.x, c.y, b.dans] }), S = this.chaine; if (this.la && this.la.S === S && P.every(([x, y, d], i) => d === undefined && (x - this.la.P[i][0]) ** 2 + (y - this.la.P[i][1]) ** 2 < .16)) this.fige = (this.fige || 0) + 1; else this.fige = 0; this.la = { P, S }; if (this.fige > 0 && !this.act.some(m => m.p.s !== undefined && !m.vu && !m.cage && this.signaux(m.p.s) !== undefined && this.t < this.signaux(m.p.s) + (m.p.d || 0) + 1)) return clore(false, 'arret', 0) }
    this.repos = vif ? 0 : (this.repos || 0) + 1; const dehors = q.prise === 'perdue';
    if (dehors && !this.niv.relais) return clore(false, 'perdue', .45); if (this.repos > 90) return clore(false, dehors ? 'perdue' : 'arret', 0);
  }
  // étoile 1 : but ; étoile 2 : cristal ; étoile 3 : défi du niveau
  noter() { let e = 1; const c = this.P.map((p, i) => i).filter(i => this.P[i].t === 'cristal'); if (c.length && c.every(i => this.recu[i])) e |= 2; const [k, v] = this.niv.defi || []; if (k === 'force' && this.tir.p <= v / 100 + 1e-9 || k === 'rebonds' && this.rebonds <= v || k === 'bonds' && this.rebonds >= v || k === 'sans' && !this.P.some((p, i) => p.t === v && this.touches.has(i)) || k === 'avec' && this.P.every((p, i) => p.t !== v || this.touches.has(i) || this.recu[i]) || k === 'vite' && this.t <= v || k === 'signaux' && Object.keys(this.sig).length >= v) e |= 4; return e }
  tout() { while (!this.stop && !(this.fini && this.fin <= this.t) && this.k < 6000) this.pas(); return this }
  resultat() { while (!this.fini && this.k < 6000) this.pas(); return this }
  // calcule jusqu'à l'instant t (secondes), utile pour garder de l'avance sur l'affichage
  avancer(t, budget = 1e9, h = () => 0) { const d = h(); while (!this.stop && this.t < t && h() - d < budget) this.pas(); return this.t }
}
// La ligne de visée : la vraie simulation, arrêtée tôt. mode : 0 rien, 1 courte, 2 premier rebond, 3 après le rebond
export function viser(niv, tir, mode) {
  if (!mode) return []; const m = new Machine(niv, tir), o = []; let choc = 0; const max = mode === 1 ? .34 : mode === 2 ? 1.5 : 2.2;
  while (m.t < max && !m.fini) { m.pas(); const q = m.billes[0], c = q.b.getPosition(); if (q.prise !== null && q.prise !== undefined) break; o.push([c.x, c.y]); if (!choc && m.sons.some(s => s.p)) { if (mode < 3) break; choc = m.t } if (choc && m.t > choc + .3) break } return o;
}
// tirs réglables au dixième de degré et au demi pour cent : ce que l'écran affiche est exactement ce qui est simulé
export const arrondir = ({ a, p }) => ({ a: Math.round((((a % 360) + 540) % 360 - 180) * 10) / 10, p: Math.round(Math.max(0, Math.min(1, p)) * 200) / 200 });
