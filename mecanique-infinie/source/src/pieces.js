// Pièces : données pures. Repère local, la bille voyage vers +x. Ports : [x, y, z, angle] ; corps : cylindres pleins [x, z, rayon, bas, haut].
import { voie, RB } from './voies.js';
const S = Math.sin, K = Math.cos, PI = Math.PI;
const droit = (x0, y0, x1, y1, z = 0) => { const P = []; for (let i = 0; i <= 12; i++) { const f = i / 12; P.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, z]) } return P };
const lisse = f => f * f * (3 - 2 * f);

export const PIECES = {
  /* --- remontées : chemin(l) donne la position de la bille à la distance l parcourue --- */
  godets: { cat: 'lift', prix: 60, bonus: 0, hmin: 2, h: 3, hmax: 12, pas: 1, conso: h => .8 + h * .5, cad: [26, 40, 60], espace: .8, corps: o => [[.05, -.3, .42, 0, o.h + .6]],
    ports: o => ({ e: [[-1, .5, 0, 0]], s: [[1, o.h, 0, 0]] }), lift: o => { const L = o.h - .42; return { lc: L, lt: 2 * L + .9, pos: l => [0, .42 + l, 0] } },
    voies: o => [['e', droit(-1, .5, -.32, .45)], ['s', droit(.02, o.h + .02, 1, o.h)]] },
  vis: { cat: 'lift', prix: 260, bonus: 0, hmin: 2, h: 4, hmax: 12, pas: 1, conso: h => 1.4 + h * .8, cad: [48, 72, 100], espace: .5, corps: o => [[0, 0, .5, 0, o.h + .4]],
    ports: o => ({ e: [[-1.2, .5, 0, 0]], s: [[1.2, o.h, 0, 0]] }), lift: o => { const L = o.h - .42; return { lc: L, lt: Math.ceil(L / .5 + 1) * .5, pos: l => { const f = Math.max(0, (l - (L - .5)) / .5), a = PI * (1 - lisse(f)); return [K(a) * .33, .44 + l, S(a) * .33] } } },
    voies: o => [['e', droit(-1.2, .5, -.66, .45)], ['s', droit(.34, o.h + .03, 1.2, o.h)]] },
  roue: { cat: 'lift', prix: 700, bonus: 0, hmin: 4, h: 5, hmax: 11, pas: 1, conso: h => 2 + h * .7, cad: [70, 100, 140], espace: .82, corps: o => { const R = (o.h - .5) / 2, C = []; for (let k = -3; k <= 3; k++) C.push([k * R / 3, -.15, .36, 0, o.h + .5]); return C },
    ports: o => { const R = (o.h - .5) / 2 + .5; return { e: [[-R, .58, .38, 0]], s: [[R, o.h - .04, .38, 0]] } }, lift: o => { const R = (o.h - .5) / 2, lc = PI * R; return { lc, lt: Math.round(2 * PI * R / .82) * .82, R, pos: l => { const a = -PI / 2 - l / R; return [K(a) * R, .5 + R + S(a) * R, .38 * lisse(Math.max(0, (l - lc + .45) / .45))] } } },
    voies: o => { const R = (o.h - .5) / 2 + .5; return [['e', droit(-R, .58, 0, .48, .38)], ['s', droit(.02, o.h + .02, R, o.h - .04, .38)]] } },
  /* --- mécanismes traversés --- */
  carillon: { cat: 'jeu', prix: 25, bonus: .35, regl: 'note', note: 4, chute: .09, corps: () => [[0, -.38, .3, -.2, 1]], ports: () => ({ e: [[-.7, .09, 0, 0]], s: [[.7, 0, 0, 0]] }), voies: () => [['v', droit(-.7, .09, .7, 0)]], cloche: .7 },
  moulin: { cat: 'jeu', prix: 45, bonus: .5, chute: .16, corps: () => [[0, 0, .3, .3, 1.5]], ports: () => ({ e: [[-.9, .16, 0, 0]], s: [[.9, 0, 0, 0]] }), voies: () => [['v', droit(-.9, .16, .9, 0)]], moulin: { s: .9, y: .72, R: .72, n: 8 } },
  lames: { cat: 'jeu', prix: 90, bonus: .9, chute: 1.75, corps: () => [[-.3, 0, .35, -.1, 1.8], [.5, 0, .35, -.1, 1.2]], ports: () => ({ e: [[-1.3, 1.75, 0, 0]], s: [[1.75, 0, 0, 0]] }),
    lames: { n: 5, x: -.42, y: 1.36, dx: .36, dy: .25, a: -.17, l: .17, z: .24, fx: 1.42 }, voies: () => [['e', droit(-1.3, 1.75, -.72, 1.7)], ['s', droit(1.0, .06, 1.75, 0)]] },
  entonnoir: { cat: 'jeu', prix: 160, bonus: 1.4, chute: 1.45, corps: () => [[0, 0, 1.25, .5, 1.6]], ports: () => ({ e: [[-1.4, 1.45, .92, 0]], s: [[1.4, 0, 0, 0]] }), bol: { y: 1, R: 1.12, trou: .2 },
    voies: () => { const Q = [], H = []; for (let i = 0; i <= 40; i++) { const f = i / 40; if (f < .35) { Q.push([0, 0.86 - f / .35 * .44, 0]); H.push([1, 0, 0]) } else if (f < .7) { const a = (f - .35) / .35 * PI / 2 * .955; Q.push([.36 * (1 - K(a)), .42 - .36 * S(a), 0]); H.push([S(PI / 2 - a), K(PI / 2 - a), 0]) } else { const g = (f - .7) / .3; Q.push([.335 + 1.065 * g, .06 - .06 * g, 0]); H.push([0, 1, 0]) } } return [['e', droit(-1.4, 1.45, 0, 1.36, .92)], ['s', Q, H, 1]] } },
  boucle: { cat: 'jeu', prix: 220, bonus: 2, chute: .35, corps: () => [], ports: () => ({ e: [[-1.5, .35, -.21, 0]], s: [[1.5, 0, .21, 0]] }),
    voies: () => { const P = [], H = [], R = .5; for (let i = 0; i <= 20; i++) { const f = i / 20; P.push([-1.5 + 1.5 * f, .35 - .3 * (f * 1.75 - .75 * f * f), -.21]); H.push([0, 1, 0]) } for (let i = 1; i <= 80; i++) { const a = i / 80 * 2 * PI; P.push([R * S(a), .05 + R * (1 - K(a)), -.21 + .42 * lisse(i / 80)]); H.push([-S(a), K(a), 0]) } for (let i = 1; i <= 20; i++) { const f = i / 20; P.push([1.5 * f, .05 - .05 * f, .21]); H.push([0, 1, 0]) } return [['v', P, H]] } },
  accel: { cat: 'jeu', prix: 180, bonus: .5, conso: () => 1.5, chute: .05, corps: () => [[0, 0, .3, -.3, .3]], ports: () => ({ e: [[-.8, .05, 0, 0]], s: [[.8, 0, 0, 0]] }), voies: () => [['v', droit(-.8, .05, .8, 0)]], accel: { a: .45, b: 1.15, v: 6.2 } },
  /* --- circulation et automatisation --- */
  aiguille: { cat: 'auto', prix: 70, bonus: .2, chute: .1, corps: () => [], ports: () => ({ e: [[-.8, .1, 0, 0]], s: [[1, 0, .7, PI / 4], [1, 0, -.7, -PI / 4]] }), voies: () => Y() },
  trieur: { cat: 'auto', prix: 150, bonus: .5, regl: 'regle', regle: 'rouge', conso: () => .4, chute: .1, corps: () => [], ports: () => ({ e: [[-.8, .1, 0, 0]], s: [[1, 0, .7, PI / 4], [1, 0, -.7, -PI / 4]] }), voies: () => Y() },
  jonction: { cat: 'auto', prix: 60, bonus: .1, chute: .1, corps: () => [], ports: () => ({ e: [[-1, .1, .7, -PI / 4], [-1, .1, -.7, PI / 4]], s: [[.8, 0, 0, 0]] }), voies: () => { const f = z => Y()[z > 0 ? 1 : 2][1].slice().reverse().map(p => [-p[0], .1 - p[1], p[2]]); return [['a', f(1)], ['b', f(-1)], ['s', droit(.05 - .05, .05, .8, 0)]] } },
  tour: { cat: 'auto', prix: 240, bonus: .6, regl: 'cadence', cadence: 30, chute: 1.45, corps: () => [[0, 0, .82, .1, 1.9]], ports: () => ({ e: [[-1.4, 1.45, .6, 0]], s: [[1.4, 0, .6, 0]] }),
    voies: () => { const P = []; for (let i = 0; i <= 12; i++) P.push([-1.4 + 1.4 * i / 12, 1.45 - .05 * i / 12, .6]); for (let i = 1; i <= 220; i++) { const a = i / 220 * 6 * PI; P.push([.6 * S(a), 1.4 - 1.33 * i / 220, .6 * K(a)]) } for (let i = 1; i <= 12; i++) P.push([1.4 * i / 12, .07 - .07 * i / 12, .6]); return [['v', P]] }, sas: 13.35 },
  sas: { cat: 'auto', prix: 110, bonus: .4, regl: 'lot', lot: 4, chute: .3, corps: () => [], ports: () => ({ e: [[-1.5, .3, 0, 0]], s: [[1.5, 0, 0, 0]] }), voies: () => [['v', droit(-1.5, .3, 1.5, 0)]], sas: 2.45 },
  teinture: { cat: 'auto', prix: 200, bonus: 1.2, regl: 'couleur', couleur: 'rouge', conso: () => 1, chute: .12, corps: () => [[0, 0, .45, .35, 1.6]], ports: () => ({ e: [[-.9, .12, 0, 0]], s: [[.9, 0, 0, 0]] }), voies: () => [['v', droit(-.9, .12, .9, 0)]], cuve: .9 + RB, duree: 1.1 },
  /* --- énergie --- */
  ressort: { cat: 'force', prix: 40, force: 6, sol: 1, corps: () => [[0, 0, .6, 0, 1.1]] },
  eau: { cat: 'force', prix: 180, force: 16, sol: 1, corps: () => [[0, 0, .95, 0, 2]] },
  vapeur: { cat: 'force', prix: 650, force: 45, sol: 1, corps: () => [[-.5, 0, .75, 0, 1.9], [.7, 0, .75, 0, 1.7]] },
};
function Y() { return [['e', droit(-.8, .1, 0, .05)], ['g', courbe(.7)], ['d', courbe(-.7)]] }
function courbe(z) { const P = [], a = Math.sign(z); for (let i = 0; i <= 24; i++) { const f = i / 24, u = 1 - f, c = .42; P.push([3 * u * u * f * c + 3 * u * f * f * (1 - c * .7071) + f ** 3, .05 * (1 - f), a * (3 * u * f * f * (.7 - c * .7071) + f ** 3 * .7)]) } return P }
for (const k in PIECES) { const d = PIECES[k]; d.t = k; if (d.cat === 'lift') d.sol = 1 }

export const COUL = ['rouge', 'bleu', 'vert', 'ambre'];
export const GENRES = { // m : masse, e : rebond, k : roulement, v : valeur
  verre: { m: 1, e: .32, k: 1, v: 1, prix: 1 }, acier: { m: 3, e: .18, k: .6, v: 1.7, prix: 3 }, gomme: { m: .7, e: .72, k: 1.5, v: 2, prix: 4 }, lueur: { m: 1, e: .32, k: .8, v: 3, prix: 8 } };
const opt = (p, d) => ({ h: p.h ?? d.h, ...p });
/** Passe du repère de la pièce à celui de l'atelier. */
export const versMonde = (p, x, y, z) => { const a = p.r * PI / 4, c = K(a), s = S(a); return [p.x + x * c - z * s, (p.y || 0) + y, p.z + x * s + z * c] };
export const versLocal = (p, x, y, z) => { const a = p.r * PI / 4, c = K(a), s = S(a), dx = x - p.x, dz = z - p.z; return [dx * c + dz * s, y - (p.y || 0), -dx * s + dz * c] };
export function ports(p) { const d = PIECES[p.t]; if (!d.ports) return { e: [], s: [] }; const q = d.ports(opt(p, d)), f = a => { const m = versMonde(p, a[0], a[1], a[2]); return { x: m[0], y: m[1], z: m[2], a: a[3] + p.r * PI / 4 } }; return { e: q.e.map(f), s: q.s.map(f) } }
export function corps(p) { const d = PIECES[p.t]; return d.corps(opt(p, d)).map(c => { const m = versMonde(p, c[0], 0, c[1]); return { x: m[0], z: m[2], r: c[2], y0: (p.y || 0) + c[3], y1: (p.y || 0) + c[4] } }) }
export function voiesPiece(p) {
  const d = PIECES[p.t]; if (!d.voies) return []; const a = p.r * PI / 4, c = K(a), s = S(a);
  return d.voies(opt(p, d)).map(([n, P, H, tube]) => voie(p.id + n, P.map(q => versMonde(p, q[0], q[1], q[2])), { piece: p.id, nu: n, mat: 'laiton', tube: !!tube || !!d.sas, haut: H && H.map(h => [h[0] * c - h[2] * s, h[1], h[0] * s + h[2] * c]) }));
}
export const liftDe = p => PIECES[p.t].lift(opt(p, PIECES[p.t]));
export const prixPiece = p => { const d = PIECES[p.t]; return d.cat === 'lift' ? Math.round(d.prix * (1 + ((p.h ?? d.h) - d.h) * .3)) : d.prix };
export const prixNiveau = p => Math.round(PIECES[p.t].prix * [0, 1.6, 4][p.n || 1]);
