// Moteur : aucune image, aucun hasard, aucune horloge. Mêmes pièces => même réaction, partout.
import { World, Settings, Polygon, Circle, Chain, RevoluteJoint, PrismaticJoint, PulleyJoint, GearJoint, Vec2, testOverlap, Transform } from 'planck';
import { sinus, cosinus } from './calcul.js';

export const VERSION_MOTEUR = 1, DT = 1 / 120, SOUS = 2, IMG = 60; // 120 pas par seconde, une image enregistrée tous les 2 pas
const RAD = Math.PI / 180, V = (x, y) => new Vec2(x, y);
export const rond = x => Math.round(x * 1000) / 1000;

/* ---------- pièces ---------- */
const boite = (l, h, x = 0, y = 0) => ({ v: [[x - l / 2, y - h / 2], [x + l / 2, y - h / 2], [x + l / 2, y + h / 2], [x - l / 2, y + h / 2]] });
const rondF = (r, x = 0, y = 0) => ({ c: [x, y, r] });
const barre = (x1, y1, x2, y2, e) => { const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * e / 2, ny = dx / l * e / 2; return { v: [[x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x2 - nx, y2 - ny], [x2 + nx, y2 + ny]] } };
export const RC = 1.6; // rayon de la rampe courbe
const arc = r => { const o = []; for (let k = 0; k <= 16; k++) { const a = Math.PI + k / 16 * Math.PI / 2; o.push([0.8 + r * cosinus(a), 0.8 + r * sinus(a)]) } return o };
const arcs = () => { const a = arc(RC), b = arc(RC + .16), o = []; for (let k = 0; k < 16; k += 2) o.push({ v: [a[k], b[k], b[k + 1], b[k + 2], a[k + 2], a[k + 1]] }); return o };

const bille = (r, d, rest, mat, f = .4) => ({
  cat: 'bille', mobile: 1, r, mat, formes: () => [rondF(r)],
  faire(m, p, i) {
    const b = m.corps(p, i, 'b', p.tenue ? 'static' : 'dynamic', { bullet: true, angularDamping: .25 });
    b.createFixture(new Circle(r), { density: d, friction: f, restitution: rest, userData: { i, mat } });
    if (p.tenue) m.quand(p.tenue === 1 ? 'go' : p.tenue, () => { b.setDynamic(); b.setAwake(true); m.evt('lache', i, p.x, p.y) }, p.tenue === 1 ? .35 : 0);
  }
});
const bloc = (l, h, d, mat, f = .5) => ({
  cat: 'bloc', mobile: 1, pose: h, l, h, mat, formes: () => [boite(l, h)],
  faire(m, p, i) { const b = m.corps(p, i, 'b', 'dynamic'); b.createFixture(new Polygon(boite(l, h).v.map(q => V(...q))), { density: d, friction: f, restitution: .02, userData: { i, mat } }); return b }
});
const domino = (l, h, mat, ev) => { const D = bloc(l, h, 1, mat, .32); return { ...D, cat: 'bloc', faire(m, p, i) { const b = D.faire(m, p, i); let f = 0; m.suit(() => { if (!f && Math.abs(b.getAngle()) > .6) { f = 1; m.etat[i] = 1; m.evt(ev, i, b.getPosition().x, b.getPosition().y); if (ev === 'cible') m.but(i) } }) } } };
const fixe = (formes, extra = {}) => ({
  cat: 'rampe', tourne: 1, mat: 'bois', formes, ...extra,
  faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'); for (const f of formes(p)) m.forme(b, p, f, { friction: .5, restitution: .08, userData: { i, mat: extra.mat || 'bois' } }) }
});
const engrene = (r, extra = {}) => ({
  cat: 'rouage', couche: 2, rouage: r, mat: 'metal', formes: () => [rondF(r)], ...extra,
  faire(m, p, i) {
    const b = m.corps(p, i, 'b', 'dynamic', { angularDamping: .05 });
    b.createFixture(new Circle(r * .8), { density: .5 / r, isSensor: true, filterMaskBits: 0, userData: { i, mat: 'metal' } });
    const j = m.monde.createJoint(new RevoluteJoint({ enableMotor: true, motorSpeed: 0, maxMotorTorque: .004 }, m.sol, b, V(p.x, p.y)));
    m.rouages.push({ i, p, r, j, b }); extra.plus && extra.plus(m, p, i, b, j);
  }
});

export const T = {
  bille: bille(.26, 2, .18, 'laque'), lourde: bille(.3, 7, .06, 'metal'), legere: bille(.29, .3, .25, 'liege'), ballon: bille(.36, .55, .78, 'gomme', .7),
  oeuf: (() => { const B = bille(.27, 1.2, .05, 'coquille'); return { ...B, fragile: 4.2 } })(),
  domino: domino(.18, .96, 'domino', 'domino'), grand: domino(.3, 1.6, 'domino', 'domino'), cible: { ...domino(.16, 1.15, 'bois', 'cible'), cat: 'but', but: 1 },
  cube: bloc(.7, .7, .5, 'bois'), metal: bloc(.7, .7, 6, 'metal', .35),
  planche: fixe(p => [boite(p.l || 3, .18)]),
  courbe: { cat: 'rampe', tourne: 1, miroir: 1, mat: 'bois', formes: arcs, faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'), a = arc(RC), c = arc(RC + .16).reverse(); b.createFixture(new Chain([...a, ...c].map(q => V(q[0] * (p.s || 1), q[1])), true), { friction: .5, restitution: .02, userData: { i, mat: 'bois' } }) } },
  entonnoir: fixe(() => [barre(-1.15, .75, -.42, -.2, .13), barre(1.15, .75, .42, -.2, .13), barre(-.42, -.2, -.42, -.75, .13), barre(.42, -.2, .42, -.75, .13)], { mat: 'metal' }),
  bascule: {
    cat: 'levier', miroir: 1, mat: 'bois', formes: p => [{ v: tourneF(boite(3.4, .16), 17 * (p.s || 1), 0) }, rondF(.16, 0, -.1)],
    faire(m, p, i) {
      const s = p.s || 1, a = 17 * RAD, b = m.corps(p, i, 'b', 'dynamic', { angle: a * s }); // s = 1 : bout gauche en bas
      b.createFixture(new Polygon(boite(3.4, .16).v.map(q => V(...q))), { density: .55, friction: .6, restitution: .02, userData: { i, mat: 'bois' } });
      for (const x of [-1.66, 1.66]) b.createFixture(new Polygon(boite(.08, .16, x, .14).v.map(q => V(...q))), { density: .1, friction: .4, userData: { i, mat: 'bois' } });
      m.monde.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: (s > 0 ? -2 * a : 0), upperAngle: (s > 0 ? 0 : 2 * a), enableMotor: true, motorSpeed: 0, maxMotorTorque: .35 }, m.sol, b, V(p.x, p.y)));
      let f = 0; m.suit(() => { if (!f && Math.abs(b.getAngle() - a * s) > a) { f = 1; m.evt('bascule', i, p.x, p.y) } });
    }
  },
  ressort: {
    cat: 'levier', tourne: 1, mat: 'metal', formes: () => [boite(1.1, .42)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), a = (p.a || 0) * RAD, nx = -sinus(a), ny = cosinus(a), F = p.v || 8.5;
      m.forme(b, p, boite(1.1, .3, 0, -.06), { friction: .4, userData: { i, mat: 'metal' } });
      m.forme(b, p, boite(1, .1, 0, .16), { friction: .3, restitution: 0, userData: { i, mat: 'gomme', touche(o) { if (m.t < (this.q || 0)) return; this.q = m.t + .2; m.apres(() => { const v = o.getLinearVelocity(), n = v.x * nx + v.y * ny; o.setLinearVelocity(V((v.x - n * nx) * .6 + nx * F, (v.y - n * ny) * .6 + ny * F)); o.setAwake(true); m.etat[i] = 1; m.evt('ressort', i, p.x, p.y) }) } } });
      m.suit(() => { m.etat[i] = Math.max(0, m.etat[i] - .03) });
    }
  },
  pendule: {
    cat: 'levier', mat: 'metal', formes: () => [rondF(.12), rondF(.34, 0, -2)],
    faire(m, p, i) { const b = m.corps(p, i, 'b', 'dynamic', { angularDamping: .12 }); b.createFixture(new Circle(V(0, -2), .34), { density: 4, friction: .3, restitution: .25, userData: { i, mat: 'metal' } }); m.monde.createJoint(new RevoluteJoint({}, m.sol, b, V(p.x, p.y))); let f = 0; m.suit(() => { if (!f && Math.abs(b.getAngle()) > .15) { f = 1; m.evt('pendule', i, p.x, p.y - 2) } }) }
  },
  marteau: { // tenu levé, s = 1 : levé à gauche, frappe vers la droite
    cat: 'levier', miroir: 1, recoit: 1, mat: 'metal', formes: p => { const a = -100 * RAD * (p.s || 1); return [rondF(.14), rondF(.4, 2 * sinus(a), -2 * cosinus(a))] },
    faire(m, p, i) {
      const s = p.s || 1, b = m.corps(p, i, 'b', 'dynamic', { angle: -100 * RAD * s });
      b.createFixture(new Polygon(boite(.7, .44, 0, -2).v.map(q => V(...q))), { density: 4, friction: .3, restitution: .1, userData: { i, mat: 'metal' } });
      const j = m.monde.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: 0, upperAngle: 0 }, m.sol, b, V(p.x, p.y)));
      m.quand(p.r || 'go', () => { j.enableLimit(false); b.setAwake(true); m.evt('marteau', i, p.x, p.y) }, p.r ? 0 : .35);
    }
  },
  manette: { // levier vertical à renverser, émet un signal. s = 1 : penchée à gauche, à pousser vers la droite
    cat: 'levier', miroir: 1, emet: 1, pose: .24, mat: 'metal', formes: p => [boite(.7, .24), { v: tourneF(boite(.12, 1, 0, .5), 24 * (p.s || 1), 0) }],
    faire(m, p, i) {
      const s = p.s || 1, a = 24 * RAD, g = m.corps(p, i, 'g', 'static'), b = m.corps(p, i, 'b', 'dynamic', { angle: a * s });
      m.forme(g, p, boite(.7, .24), { friction: .4, userData: { i, mat: 'metal' } });
      b.createFixture(new Polygon(boite(.12, .8, 0, .55).v.map(q => V(...q))), { density: .4, friction: .2, userData: { i, mat: 'metal' } }); b.createFixture(new Circle(V(0, .98), .15), { density: .4, friction: .2, userData: { i, mat: 'laque' } });
      m.monde.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: s > 0 ? -2 * a : 0, upperAngle: s > 0 ? 0 : 2 * a, enableMotor: true, motorSpeed: 0, maxMotorTorque: .3 }, m.sol, b, V(p.x, p.y)));
      let f = 0; m.suit(() => { if (!f && Math.abs(b.getAngle() - a * s) > a) { f = 1; m.etat[i] = 1; m.evt('manette', i, p.x, p.y + .5); m.signal(p.e) } });
    }
  },
  bouton: {
    cat: 'signal', tourne: 1, emet: 1, mat: 'metal', formes: () => [boite(1, .24)],
    faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'); m.forme(b, p, boite(1, .16, 0, -.04), { friction: .5, userData: { i, mat: 'metal' } }); m.forme(b, p, boite(.74, .1, 0, .09), { friction: .5, userData: { i, mat: 'metal', touche() { if (m.etat[i]) return; m.etat[i] = 1; m.apres(() => { m.evt('bouton', i, p.x, p.y); m.signal(p.e) }) } } }) }
  },
  trappe: {
    cat: 'signal', miroir: 1, recoit: 1, mat: 'bois', formes: () => [boite(1.6, .16)],
    faire(m, p, i) {
      const s = p.s || 1, b = m.corps({ x: p.x - .8 * s, y: p.y }, i, 'b', 'kinematic'); b.createFixture(new Polygon(boite(1.6, .16, .8 * s, 0).v.map(q => V(...q))), { friction: .5, userData: { i, mat: 'bois' } });
      let f = 0; m.quand(p.r || 'go', () => { f = 1; b.setAngularVelocity(-7 * s); m.evt('trappe', i, p.x, p.y) }); m.suit(() => { if (f === 1 && Math.abs(b.getAngle()) > 1.5) { f = 2; b.setAngularVelocity(0) } });
    }
  },
  porte: {
    cat: 'signal', recoit: 1, mat: 'metal', formes: () => [boite(.2, 1.6)],
    faire(m, p, i) { const b = m.corps(p, i, 'b', 'kinematic'); b.createFixture(new Polygon(boite(.2, 1.6).v.map(q => V(...q))), { friction: .2, userData: { i, mat: 'metal' } }); let f = 0; m.quand(p.r || 'go', () => { f = 1; b.setLinearVelocity(V(0, 3.4)); m.evt('porte', i, p.x, p.y) }); m.suit(() => { if (f === 1 && b.getPosition().y > p.y + 1.55) { f = 2; b.setLinearVelocity(V(0, 0)) } }) }
  },
  poulie: { // deux plateaux reliés par une corde ; h : longueur de corde à gauche et à droite
    cat: 'levier', miroir: 1, mat: 'bois', formes: p => { const s = p.s || 1; return [rondF(.3, -1.5, 0), rondF(.3, 1.5, 0), boite(1.3, .14, -1.5, -(s > 0 ? 1.2 : 3)), boite(1.3, .14, 1.5, -(s > 0 ? 3 : 1.2))] },
    faire(m, p, i) {
      const s = p.s || 1, L = [s > 0 ? 1.2 : 3, s > 0 ? 3 : 1.2], B = [];
      for (const k of [0, 1]) {
        const x = p.x + (k ? 1.5 : -1.5), b = m.corps({ x, y: p.y - L[k] }, i, 'b' + k, 'dynamic', { fixedRotation: true });
        for (const f of [boite(1.3, .14), boite(.08, .3, -.61, .2), boite(.08, .3, .61, .2)]) b.createFixture(new Polygon(f.v.map(q => V(...q))), { density: .9, friction: .6, userData: { i, mat: 'bois' } });
        m.monde.createJoint(new PrismaticJoint({ enableLimit: true, lowerTranslation: -(3.4 - L[k]), upperTranslation: L[k] - .8, enableMotor: true, motorSpeed: 0, maxMotorForce: .25 }, m.sol, b, b.getPosition(), V(0, 1))); B.push(b);
      }
      m.monde.createJoint(new PulleyJoint({}, B[0], B[1], V(p.x - 1.5, p.y), V(p.x + 1.5, p.y), B[0].getPosition(), B[1].getPosition(), 1));
      let f = 0; m.suit(() => { if (!f && Math.abs(B[0].getPosition().y - p.y + L[0]) > .3) { f = 1; m.evt('poulie', i, p.x, p.y) } });
    }
  },
  petit: engrene(.5), roue: engrene(1),
  moulin: engrene(.5, {
    formes: () => [rondF(1.05)], couche: 1, plus(m, p, i, b) { for (let k = 0; k < 6; k++) { const a = (k * 60 + 30) * RAD, c = cosinus(a), s = sinus(a); b.createFixture(new Polygon(barre(c * .2, s * .2, c * 1.05, s * 1.05, .1).v.map(q => V(...q))), { density: .5, friction: .3, restitution: .02, userData: { i, mat: 'metal' } }) } let f = 0; m.suit(() => { if (!f && Math.abs(b.getAngle()) > .4) { f = 1; m.evt('moulin', i, p.x, p.y) } }) }
  }),
  cadran: engrene(.5, { emet: 1, plus(m, p, i, b) { let f = 0; m.suit(() => { if (f) return; m.etat[i] = Math.min(1, Math.abs(b.getAngle()) / Math.PI); if (m.etat[i] >= 1) { f = 1; m.evt('cadran', i, p.x, p.y); m.signal(p.e) } }) } }),
  moteur: engrene(.5, { recoit: 1, plus(m, p, i, b, j) { m.quand(p.r || 'go', () => { j.setMaxMotorTorque(6); j.setMotorSpeed(2.4 * (p.s || 1)); b.setAwake(true); m.etat[i] = 1; m.evt('moteur', i, p.x, p.y) }) }, miroir: 1 }),
  tapis: {
    cat: 'machine', miroir: 1, recoit: 1, tourne: 1, mat: 'gomme', formes: p => [boite(p.l || 3, .36)],
    faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'), u = { i, mat: 'gomme', tapis: 0 }; m.forme(b, p, boite((p.l || 3), .36), { friction: .9, userData: u }); const go = () => { u.tapis = 2.6 * (p.s || 1); m.etat[i] = 1; for (let q = m.monde.getBodyList(); q; q = q.getNext()) q.isDynamic() && q.setAwake(true) }; p.r ? m.quand(p.r, () => { go(); m.evt('tapis', i, p.x, p.y) }) : go() }
  },
  ventilateur: {
    cat: 'machine', tourne: 1, recoit: 1, mat: 'metal', formes: () => [boite(1.2, .5)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), a = (p.a || 0) * RAD, nx = -sinus(a), ny = cosinus(a), L = 5.5; m.forme(b, p, boite(1.2, .5), { friction: .4, userData: { i, mat: 'metal' } });
      const go = () => { m.etat[i] = 1 }; p.r ? m.quand(p.r, () => { go(); m.evt('ventilateur', i, p.x, p.y) }) : go();
      m.suit(() => { if (!m.etat[i]) return; for (const o of m.billes) { if (!o.b.isDynamic() || !o.b.isActive()) continue; const q = o.b.getPosition(), dx = q.x - p.x, dy = q.y - p.y, d = dx * nx + dy * ny, e = Math.abs(dx * ny - dy * nx); if (d < 0 || d > L || e > .85) continue; const v = o.b.getLinearVelocity(), f = 2.1 * (1 - d / L) * o.r / .3 * Math.max(0, 1 - (v.x * nx + v.y * ny) / 7); o.b.applyForceToCenter(V(nx * f, ny * f), true) } });
    }
  },
  aimant: {
    cat: 'machine', tourne: 1, recoit: 1, mat: 'metal', formes: () => [boite(.9, .7)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), k = p.n ? -1 : 1; m.forme(b, p, boite(.9, .7), { friction: .7, userData: { i, mat: 'metal' } });
      const go = () => { m.etat[i] = 1 }; p.r ? m.quand(p.r, () => { go(); m.evt('aimant', i, p.x, p.y) }) : go();
      m.suit(() => { if (!m.etat[i]) return; for (const o of m.aimantes) { if (!o.isDynamic()) continue; const q = o.getPosition(), dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy; if (d2 > 9) continue; const d = Math.sqrt(d2), f = k * o.getMass() * Math.min(34, 26 / (d2 + .25)) * (1 - d / 3); o.applyForceToCenter(V(dx / d * f, dy / d * f), true) } });
    }
  },
  portail: {
    cat: 'machine', tourne: 1, lien: 1, mat: 'verre', formes: () => [boite(1.2, .2)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), n = m; m.forme(b, p, boite(1.1, .14, 0, -.06), { friction: .4, userData: { i, mat: 'metal' } });
      m.forme(b, p, boite(.9, .14, 0, .06), { isSensor: true, userData: { i, touche(o) { const j = n.pieces.findIndex((q, k) => k !== i && q.t === 'portail' && (q.q || 'a') === (p.q || 'a')); if (j < 0 || n.t < (o._tp || 0)) return; o._tp = n.t + .25; const q = n.pieces[j]; n.apres(() => { const v = o.getLinearVelocity(), da = ((q.a || 0) - (p.a || 0) + 180) * RAD, c = cosinus(da), s = sinus(da), a2 = (q.a || 0) * RAD; o.setTransform(V(q.x - sinus(a2) * .5, q.y + cosinus(a2) * .5), o.getAngle()); o.setLinearVelocity(V(v.x * c - v.y * s, v.x * s + v.y * c)); n.etat[i] = n.etat[j] = 1; n.evt('portail', j, q.x, q.y) }) } } });
      m.suit(() => { m.etat[i] = Math.max(0, m.etat[i] - .02) });
    }
  },
  canon: {
    cat: 'machine', tourne: 1, mat: 'metal', formes: () => [boite(.9, 1.2)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), a = (p.a || 0) * RAD, nx = -sinus(a), ny = cosinus(a);
      for (const f of [boite(.12, 1.2, -.42, 0), boite(.12, 1.2, .42, 0), boite(.9, .3, 0, -.45)]) m.forme(b, p, f, { friction: .4, userData: { i, mat: 'metal' } });
      m.forme(b, p, boite(.6, .5, 0, 0), { isSensor: true, userData: { i, touche(o) { if (n.t < (o._cn || 0)) return; o._cn = n.t + 1.2; n.apres(() => { o.setLinearVelocity(V(0, 0)); o.setAngularVelocity(0); o.setTransform(V(p.x, p.y), 0); o.setActive(false); n.etat[i] = .01; n.evt('charge', i, p.x, p.y); n.dans(.6, () => { o.setActive(true); o.setTransform(V(p.x + nx * .7, p.y + ny * .7), 0); o.setLinearVelocity(V(nx * (p.v || 10), ny * (p.v || 10))); o.setAwake(true); n.etat[i] = 1; n.evt('canon', i, p.x, p.y) }) }) } } }); const n = m;
      m.suit(() => { if (m.etat[i] > .02) m.etat[i] = Math.max(0, m.etat[i] - .02) });
    }
  },
  minuterie: { cat: 'signal', emet: 1, recoit: 1, couche: 2, mat: 'metal', formes: () => [rondF(.5)], faire(m, p, i) { m.corps(p, i, 'b', 'static'); const d = p.d || 2; let t0 = -1; m.quand(p.r || 'go', () => { t0 = m.t; m.evt('minuterie', i, p.x, p.y); m.dans(d, () => { m.evt('dring', i, p.x, p.y); m.signal(p.e) }) }); m.suit(() => { if (t0 >= 0) m.etat[i] = Math.min(1, (m.t - t0) / d) }) } },
  /* objectifs */
  cloche: { cat: 'but', but: 1, mat: 'cloche', formes: () => [{ v: [[-.52, -.95], [.52, -.95], [.3, -.2], [-.3, -.2]] }], faire(m, p, i) { suspendu(m, p, i, new Polygon([V(-.52, -.95), V(.52, -.95), V(.3, -.2), V(-.3, -.2)]), 'cloche', .5) } },
  gong: { cat: 'but', but: 1, mat: 'gong', formes: () => [rondF(.75, 0, -1.1)], faire(m, p, i) { suspendu(m, p, i, new Circle(V(0, -1.1), .75), 'gong', 3.2) } },
  panier: {
    cat: 'but', but: 1, mat: 'osier', formes: () => [boite(1.5, .12, 0, -.44), boite(.12, 1, -.72, 0), boite(.12, 1, .72, 0)],
    faire(m, p, i) {
      const b = m.corps(p, i, 'b', 'static'), n = p.n || 1, dedans = new Map(); let ok = 0;
      for (const f of [boite(1.5, .12, 0, -.44), barre(-.66, -.4, -.76, .5, .12), barre(.66, -.4, .76, .5, .12)]) m.forme(b, p, f, { friction: .8, restitution: 0, userData: { i, mat: 'osier' } });
      m.suit(() => { let c = 0; for (const o of m.billes) { const q = o.b.getPosition(), in_ = o.b.isDynamic() && o.b.isActive() && Math.abs(q.x - p.x) < .7 && q.y > p.y - .5 && q.y < p.y + .45 && (!p.c || p.c === m.pieces[o.i].c); if (!in_) { dedans.delete(o); continue } const t = dedans.get(o) ?? m.t; dedans.set(o, t); if (m.t - t > .35) c++ } if (c > ok) { ok = c; m.etat[i] = Math.min(1, c / n); if (c >= n) m.but(i); else m.evt('panier', i, p.x, p.y) } });
    }
  },
  ampoule: recepteur('ampoule', [rondF(.42, 0, .1), boite(.4, .4, 0, -.45)]), coffre: { ...recepteur('coffre', [boite(1.4, .95)]), pose: .95 }, fusee: { ...recepteur('fusee', [boite(.4, 1.3)]), pose: 1.3 },
  etoile: { cat: 'but', couche: 3, mat: 'laiton', formes: () => [rondF(.34)], faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'); b.createFixture(new Circle(.34), { isSensor: true, userData: { i, touche() { if (m.etat[i]) return; m.etat[i] = 1; m.apres(() => m.evt('etoile', i, p.x, p.y)) } } }) } },
};
function tourneF(f, a, _) { const c = cosinus(a * RAD), s = sinus(a * RAD); return f.v.map(([x, y]) => [x * c - y * s, x * s + y * c]) }
function suspendu(m, p, i, forme, mat, seuil) {
  const b = m.corps(p, i, 'b', 'dynamic', { angularDamping: .5 }); let ok = 0;
  b.createFixture(forme, { density: 1.4, friction: .3, restitution: .3, userData: { i, mat, choc(v) { if (v > seuil) { m.etat[i] = 1; if (!ok) { ok = 1; m.apres(() => m.but(i)) } } } } });
  m.monde.createJoint(new RevoluteJoint({ enableLimit: true, lowerAngle: -.9, upperAngle: .9 }, m.sol, b, V(p.x, p.y)));
}
function recepteur(n, formes) { return { cat: 'but', but: 1, recoit: 1, mat: n === 'coffre' ? 'bois' : 'verre', formes: () => formes, faire(m, p, i) { const b = m.corps(p, i, 'b', 'static'); for (const f of formes) m.forme(b, p, f, { friction: .5, restitution: .1, userData: { i, mat: n === 'coffre' ? 'bois' : 'verre' } }); m.quand(p.r || 'a', () => { m.etat[i] = 1; m.but(i) }) } } }
for (const k in T) T[k].t = k;

/* ---------- placement ---------- */
export function formesMonde(p, marge = 0) {
  const s = T[p.t].miroir ? p.s || 1 : 1, a = (T[p.t].tourne ? p.a || 0 : 0) * RAD, c = cosinus(a), n = sinus(a), sym = !['bascule', 'manette', 'marteau', 'poulie'].includes(p.t); // celles-ci tiennent déjà compte du sens
  const tr = (x, y) => { if (sym) x *= s; return [p.x + x * c - y * n, p.y + x * n + y * c] };
  return T[p.t].formes(p).map(f => { if (f.c) { const [x, y] = tr(f.c[0], f.c[1]); return { c: [x, y, Math.max(.03, f.c[2] - marge)] } } let v = f.v; if (marge) { const mx = v.reduce((q, w) => q + w[0], 0) / v.length, my = v.reduce((q, w) => q + w[1], 0) / v.length; let r = 0; for (const w of v) r = Math.max(r, Math.abs(w[0] - mx), Math.abs(w[1] - my)); v = v.map(([x, y]) => { const dx = x - mx, dy = y - my, l = Math.sqrt(dx * dx + dy * dy); return [mx + dx * (1 - Math.min(.5, marge * 1.4 / l)), my + dy * (1 - Math.min(.5, marge * 1.4 / l))] }) } return { v: v.map(w => tr(...w)) } });
}
const enForme = f => f.c ? new Circle(V(f.c[0], f.c[1]), f.c[2]) : new Polygon(f.v.map(q => V(...q)));
const ID = Transform.identity();
export function seTouchent(p, q, marge = .035) {
  const cp = T[p.t].couche || 1, cq = T[q.t].couche || 1, rp = T[p.t].rouage, rq = T[q.t].rouage;
  if (rp && rq) { const d = Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2); if (d < rp + rq - .12) return true; if (cp !== cq) return false }
  if (cp !== cq && cp + cq !== 0) return false;
  const A = formesMonde(p, marge).map(enForme), B = formesMonde(q, marge).map(enForme);
  for (const a of A) for (const b of B) if (testOverlap(a, 0, b, 0, ID, ID)) return true; return false;
}
export function horsCadre(p, w, h) { for (const f of formesMonde(p)) for (const [x, y, r] of f.c ? [f.c] : f.v.map(q => [...q, 0])) if (x - r < -.02 || x + r > w + .02 || y - r < -.03 || y + r > h + .02) return true; return false }
export const dansZone = (p, z) => !z || z.some(q => p.x >= q[0] - .01 && p.x <= q[2] + .01 && p.y >= q[1] - .01 && p.y <= q[3] + .01);
export const posable = (p, autres, w, h, z) => dansZone(p, z) && !horsCadre(p, w, h) && !autres.some(q => q !== p && seTouchent(p, q));
// Une pièce qui se pose descend sur la surface la plus proche sous elle.
export function descendre(p, autres) {
  const H = T[p.t].pose; if (!H) return p; const l = (T[p.t].l || .7) / 2 - .02, dep = p.y + .3; let haut = 0;
  for (const q of autres) { if (q === p || (T[q.t].couche || 1) !== 1 || (T[q.t].cat === 'bille')) continue; for (const f of formesMonde(q)) for (const x of [p.x - l, p.x, p.x + l]) { const y = sommet(f, x); if (y !== null && y <= dep && y > haut) haut = y } }
  p.y = rond(haut + H / 2 + .006); return p;
}
function sommet(f, x) { if (f.c) { const d = f.c[2] ** 2 - (x - f.c[0]) ** 2; return d < 0 ? null : f.c[1] + Math.sqrt(d) } let y = null; for (let k = 0; k < f.v.length; k++) { const [a, b] = f.v[k], [c, d] = f.v[(k + 1) % f.v.length]; if (x < Math.min(a, c) || x > Math.max(a, c)) continue; const z = a === c ? Math.max(b, d) : b + (d - b) * (x - a) / (c - a); if (y === null || z > y) y = z } return y }
// Un engrenage vient s'accrocher aux dents de ses voisins.
export function accrocher(p, autres) {
  const r = T[p.t].rouage; if (!r) return p; const P = autres.filter(q => q !== p && T[q.t].rouage).map(q => ({ q, D: T[q.t].rouage + r, d: Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2) })).filter(o => Math.abs(o.d - o.D) < .45 && o.d > .01).sort((a, b) => Math.abs(a.d - a.D) - Math.abs(b.d - b.D));
  if (P.length > 1) { const [a, b] = P, dx = b.q.x - a.q.x, dy = b.q.y - a.q.y, d = Math.sqrt(dx * dx + dy * dy); if (d < a.D + b.D && d > Math.abs(a.D - b.D)) { const u = (a.D ** 2 - b.D ** 2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a.D ** 2 - u * u)), mx = a.q.x + u * dx / d, my = a.q.y + u * dy / d, c = [[mx - h * dy / d, my + h * dx / d], [mx + h * dy / d, my - h * dx / d]].sort((s, t) => (s[0] - p.x) ** 2 + (s[1] - p.y) ** 2 - (t[0] - p.x) ** 2 - (t[1] - p.y) ** 2)[0]; if ((c[0] - p.x) ** 2 + (c[1] - p.y) ** 2 < .5) { p.x = rond(c[0]); p.y = rond(c[1]); return p } } else if (Math.abs(d - a.D - b.D) < .02) { p.x = rond(a.q.x + dx * a.D / d); p.y = rond(a.q.y + dy * a.D / d); return p } }
  if (P.length) { const { q, D, d } = P[0]; p.x = rond(q.x + (p.x - q.x) * D / d); p.y = rond(q.y + (p.y - q.y) * D / d) } return p;
}

/* ---------- machine ---------- */
export class Machine {
  // pieces : toutes les pièces, fixes et posées. L'ordre n'a aucune influence sur le résultat.
  constructor({ w, h, g = 8, pieces, max = 32 }) {
    this.w = w; this.h = h; this.pieces = pieces; this.max = max; this.monde = new World({ gravity: V(0, -g), allowSleep: true });
    this.n = 0; this.t = 0; this.parties = []; this.etat = pieces.map(() => 0); this.ev = []; this.sons = []; this.images = []; this.etats = []; this.roule = []; this.vit = [];
    this.recus = {}; this.ecoute = {}; this.aSuivre = []; this.file = []; this.reveils = []; this.rouages = []; this.billes = []; this.aimantes = []; this.paires = new Set(); this.muets = new Map();
    this.atteints = new Set(); this.buts = pieces.map((p, i) => T[p.t].but && !p.deco ? i : -1).filter(i => i >= 0); this.fini = null; this.calme = 0; this.gagneA = 0;
    this.sol = this.monde.createBody(); const u = { i: -1, mat: 'bois' };
    for (const [x, y, l, k] of [[w / 2, -.5, w + 4, 1], [-.5, h, 1, h * 4], [w + .5, h, 1, h * 4]]) this.sol.createFixture(new Polygon([V(x - l / 2, y - k / 2), V(x + l / 2, y - k / 2), V(x + l / 2, y + k / 2), V(x - l / 2, y + k / 2)]), { friction: .5, restitution: .05, userData: u });
    const ordre = pieces.map((p, i) => i).sort((a, b) => { const p = pieces[a], q = pieces[b]; return p.t < q.t ? -1 : p.t > q.t ? 1 : p.x - q.x || p.y - q.y || (p.a || 0) - (q.a || 0) || (p.s || 1) - (q.s || 1) });
    this.monde.on('begin-contact', c => this.contact(c)); this.monde.on('pre-solve', c => { const a = c.getFixtureA().getUserData(), b = c.getFixtureB().getUserData(); const v = (a && a.tapis) || (b && b.tapis); if (v) { const nor = c.getManifold() && c.getWorldManifold(null); const k = a && a.tapis ? 1 : -1; if (nor) c.setTangentSpeed(v * k) } });
    for (const i of ordre) { const p = pieces[i]; T[p.t].faire(this, p, i) }
    this.engrener(); this.parties.sort((a, b) => a.i - b.i); this.photo(); this.signal('go');
  }
  corps(p, i, k, type, o = {}) {
    const d = T[this.pieces[i].t], b = this.monde.createBody({ type, position: V(p.x, p.y), angle: type === 'static' && d.tourne ? (p.a || 0) * RAD : 0, ...o }); b.i = i; this.parties.push({ i, k, b });
    if (d.cat === 'bille') this.billes.push({ b, r: d.r, t: d.t, i }); if (d.mobile && d.mat === 'metal') this.aimantes.push(b); return b;
  }
  forme(b, p, f, o) { const s = T[p.t].miroir ? p.s || 1 : 1; b.createFixture(f.c ? new Circle(V(f.c[0] * s, f.c[1]), f.c[2]) : new Polygon(f.v.map(q => V(q[0] * s, q[1]))), o) }
  engrener() { const R = this.rouages; for (let a = 0; a < R.length; a++) for (let b = a + 1; b < R.length; b++) { const A = R[a], B = R[b], d = Math.sqrt((A.p.x - B.p.x) ** 2 + (A.p.y - B.p.y) ** 2); if (Math.abs(d - A.r - B.r) < .06) this.monde.createJoint(new GearJoint({}, A.b, B.b, A.j, B.j, B.r / A.r)) } }
  quand(c, f, d = 0) { (this.ecoute[c] ||= []).push([f, d]) }
  signal(c) { if (!c || c in this.recus) return; this.recus[c] = this.t; for (const [f, d] of this.ecoute[c] || []) d ? this.dans(d, f) : this.apres(f) }
  dans(d, f) { this.reveils.push([this.n + Math.round(d / DT), f]) }
  apres(f) { this.file.push(f) }
  suit(f) { this.aSuivre.push(f) }
  evt(n, i, x, y) { this.ev.push({ t: this.t, n, i, x: rond(x), y: rond(y) }) }
  but(i) { if (this.atteints.has(i)) return; this.atteints.add(i); const p = this.pieces[i]; this.evt('but', i, p.x, p.y); if (this.buts.length && this.buts.every(b => this.atteints.has(b)) && this.casse === undefined) this.gagneA = this.t }
  contact(c) {
    const A = c.getFixtureA(), B = c.getFixtureB(), a = A.getUserData() || {}, b = B.getUserData() || {}, ba = A.getBody(), bb = B.getBody();
    if (a.touche && bb.isDynamic()) a.touche(bb); if (b.touche && ba.isDynamic()) b.touche(ba); if (A.isSensor() || B.isSensor()) return;
    const w = c.getWorldManifold(null); if (!w || !w.points[0]) return; const q = w.points[0], va = ba.getLinearVelocityFromWorldPoint(q), vb = bb.getLinearVelocityFromWorldPoint(q), v = Math.abs((vb.x - va.x) * w.normal.x + (vb.y - va.y) * w.normal.y);
    if (a.choc && b.i !== a.i) a.choc(v); if (b.choc && b.i !== a.i) b.choc(v);
    for (const [u, o] of [[a, ba], [b, bb]]) { const F = u.i >= 0 && T[this.pieces[u.i].t].fragile; if (F && v > F && !o.casse) { o.casse = 1; this.casse = u.i; this.apres(() => { o.setActive(false); this.evt('casse', u.i, q.x, q.y) }) } }
    const k = a.i < b.i ? a.i + '/' + b.i : b.i + '/' + a.i; if (v > .25 && this.t - (this.muets.get(k) ?? -9) > .05) { this.muets.set(k, this.t); this.sons.push({ t: this.t, a: a.mat, b: b.mat, v: rond(v), x: rond(q.x), i: a.i, j: b.i }) }
    if (a.i >= 0 && b.i >= 0 && v > .4 && !this.paires.has(k)) { this.paires.add(k); const mob = T[this.pieces[a.i].t].mobile || ba.isDynamic(), mob2 = T[this.pieces[b.i].t].mobile || bb.isDynamic(); if (mob && mob2) this.evt('choc', T[this.pieces[a.i].t].cat === 'bille' ? b.i : a.i, q.x, q.y) }
  }
  pas() {
    if (this.fini) return; this.n++; this.t = this.n * DT; this.monde.step(DT, 8, 4);
    for (const f of this.aSuivre) f(); if (this.reveils.length) { const r = this.reveils.filter(x => x[0] <= this.n); if (r.length) { this.reveils = this.reveils.filter(x => x[0] > this.n); for (const x of r) x[1]() } }
    while (this.file.length) this.file.shift()();
    if (this.n % SOUS === 0) this.photo(); this.juger();
  }
  photo() {
    const P = this.parties, o = new Float32Array(P.length * 3); let rl = 0, vm = 0, vb = 0;
    P.forEach(({ b, i }, k) => { const q = b.getPosition(), cache = !b.isActive(); o[k * 3] = cache ? -99 : q.x; o[k * 3 + 1] = q.y; o[k * 3 + 2] = b.getAngle(); if (b.isDynamic() && !cache) { const v = b.getLinearVelocity(); const e = Math.max(v.x * v.x + v.y * v.y, b.getAngularVelocity() ** 2 * .1); vm = Math.max(vm, e); if (T[this.pieces[i].t].mobile) vb = Math.max(vb, e) } });
    for (const { b } of this.billes) { if (!b.isDynamic() || !b.isActive()) continue; for (let e = b.getContactList(); e; e = e.next) if (e.contact.isTouching() && !e.contact.getFixtureA().isSensor() && !e.contact.getFixtureB().isSensor()) { rl += Math.min(1, b.getLinearVelocity().length() / 6); break } }
    this.images.push(o); this.etats.push(Float32Array.from(this.etat)); this.roule.push(Math.min(1.5, rl)); this.vm = Math.sqrt(vm); this.vb = Math.sqrt(vb);
  }
  juger() {
    if (this.gagneA && this.t > this.gagneA + 2.2) return this.fin(true);
    if (this.casse !== undefined && !this.gagneA && !this.buts.every(b => this.atteints.has(b)) && this.t > (this._c ??= this.t) + 1.5) return this.fin(false);
    if (this.n % SOUS) return; this.calme = this.vb < .1 && !this.reveils.length ? this.calme + 1 : 0; const der = this.ev.length ? this.ev[this.ev.length - 1].t : 0; // un pendule ou un rouage qui bouge encore peut relancer la réaction : on attend plus longtemps
    if ((!this.gagneA && this.calme > (this.vm < .06 ? 55 : 195) && (this.vm < .06 || this.t - der > 3.2)) || this.t >= this.max) this.fin(!!this.gagneA);
  }
  fin(g) { this.fini = { gagne: g, t: this.t, buts: [...this.atteints], etoiles: this.ev.filter(e => e.n === 'etoile').map(e => e.i), casse: this.casse } }
  tout() { while (!this.fini) this.pas(); return this.fini }
  avancer(ms, clock) { const f = clock() + ms; while (!this.fini && clock() < f) for (let k = 0; k < 8 && !this.fini; k++) this.pas() }
  empreinte() { let h = 2166136261; for (const o of [this.images[this.images.length - 1], this.images[this.images.length >> 1]]) for (const b of new Uint8Array(o.buffer)) h = Math.imul(h ^ b, 16777619); return (h >>> 0).toString(16) + '-' + this.n }
}
// Angles de départ des engrenages pour que les dents s'emboîtent (affichage).
export function dents(pieces) {
  const R = pieces.map((p, i) => ({ p, i, r: T[p.t].rouage })).filter(o => o.r), ph = {};
  for (const o of R) { if (o.i in ph) continue; ph[o.i] = 0; const q = [o]; while (q.length) { const A = q.shift(); for (const B of R) { if (B.i in ph) continue; const dx = B.p.x - A.p.x, dy = B.p.y - A.p.y; if (Math.abs(Math.sqrt(dx * dx + dy * dy) - A.r - B.r) > .06) continue; const f = Math.atan2(dy, dx), na = A.r * 16, nb = B.r * 16; ph[B.i] = f + Math.PI + Math.PI / nb + (f - ph[A.i]) * na / nb; q.push(B) } } } return ph;
}

/* ---------- niveaux ---------- */
export const niveauMachine = (n, poses) => new Machine({ w: n.w || 10, h: n.h || 13, g: n.g, max: n.max, pieces: [...n.fixe, ...poses] });
// Troisième étoile : e3 = 'etoile' (attraper l'étoile), { duree }, { vite }, { sans } ou { dominos }
export function noter(n, poses, m) {
  if (!m.fini || !m.fini.gagne) return 0; const e = n.e3, P = m.pieces;
  const s3 = e === 'etoile' ? P.every((p, i) => p.t !== 'etoile' || m.fini.etoiles.includes(i)) : e.duree ? m.gagneA >= e.duree : e.vite ? m.gagneA <= e.vite : e.sans ? !poses.some(p => p.t === e.sans) : e.dominos ? m.ev.filter(x => x.n === 'domino').length >= e.dominos : false;
  return 1 | (poses.length <= n.eco ? 2 : 0) | (s3 ? 4 : 0);
}
