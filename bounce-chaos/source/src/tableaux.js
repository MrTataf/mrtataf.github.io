// Tableaux : données pures. Plateau de 10 × 16, y vers le bas, lanceur en haut au centre, panier en bas.
// k : n normale, r renforcée, or cible rouge (obligatoire), x explosive, c cristal, v bobine, m aimant, p doubleur, cage, plaque,
//     mur, bumper, ressort, levier, portail. ph / phf : première et dernière phase. mv : mouvement. prot / tenu : lié à un levier.
const PI = Math.PI, P = (k, x, y, r = .2, o = {}) => ({ k, x: +x.toFixed(4), y: +y.toFixed(4), r, ...o });
const cercle = (n, cx, cy, R, f, a0 = -PI / 2) => Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * PI / n; return f(cx + Math.cos(a) * R, cy + Math.sin(a) * R, i, +a.toFixed(4)) }).flat().filter(Boolean);
const arc = (n, cx, cy, R, a, b, f) => Array.from({ length: n }, (_, i) => { const t = a + (b - a) * (n > 1 ? i / (n - 1) : .5); return f(cx + Math.cos(t) * R, cy + Math.sin(t) * R, i, +t.toFixed(4)) }).filter(Boolean);
const rang = (n, x0, x1, y, f) => Array.from({ length: n }, (_, i) => f(x0 + (x1 - x0) * (n > 1 ? i / (n - 1) : .5), y, i)).filter(Boolean);
const mur = (x, y, l, a = 0, o = {}) => ({ k: 'mur', x, y, hw: l / 2, hh: 0, r: .13, a, ...o }), barre = (k, x, y, hw, hh, a = 0, o = {}) => ({ k, x: +x.toFixed(4), y: +y.toFixed(4), hw, hh, r: .1, a: +a.toFixed(4), ...o });
const tour = (cx, cy, w, droit) => [{ t: 'tour', cx, cy, w, droit }];

const pendule = [
  ...cercle(12, 5, 7.1, 3.35, (x, y, i) => P(i % 3 ? 'n' : 'or', x, y, i % 3 ? .26 : .36, { hp: 1 })),
  ...cercle(18, 5, 7.1, 2.35, (x, y, i) => i % 3 === 1 ? null : P('n', x, y, .17)),
  ...[.75, 1.45].map(d => P('mur', 5, 7.1 + d, .13, { mv: [{ t: 'pend', cx: 5, cy: 7.1, amp: .95, per: 3.6 }] })), P('bumper', 5, 9, .42, { mv: [{ t: 'pend', cx: 5, cy: 7.1, amp: .95, per: 3.6 }] }), P('mur', 5, 7.1, .2),
  ...[0, 1, 2].flatMap(k => rang(6 - k % 2, 1 + k % 2 * .8, 9 - k % 2 * .8, 11.7 + k * .85, (x, y, i) => P(k === 1 && i === 2 ? 'x' : 'n', x, y, .2)))
];
const rouage = (cx, cy, R, n, w, or) => [...cercle(n, cx, cy, R, (x, y, i, a) => barre('n', x, y, .1, .16, a, { mv: tour(cx, cy, w) })), ...cercle(Math.round(n / 2), cx, cy, R * .58, (x, y) => P('n', x, y, .16, { mv: tour(cx, cy, w) })), P('or', cx, cy, .36, { hp: or })];
const rouages = [
  ...rouage(3, 5.3, 1.75, 9, .5, 1), ...rouage(6.95, 7.6, 2.05, 11, -.42, 2), ...rouage(2.95, 10.2, 1.75, 9, .5, 1),
  P('x', 7.6, 3.9, .3), P('x', 6.2, 11.2, .3), ...rang(4, 7.2, 9.4, 11.9, (x, y) => P('n', x, y)), ...rang(3, .7, 1.9, 7.75, (x, y, i) => P('n', x + (i === 2 ? .1 : 0), y)), ...rang(7, 1, 9, 13.4, (x, y, i) => P(i === 3 ? 'p' : 'n', x, y, .2))
];
const cascade = [
  mur(1.55, 4.3, 2.4, .32), mur(8.45, 5.9, 2.4, -.32), mur(1.55, 8.1, 2.4, .32), mur(8.45, 10, 2.4, -.32),
  ...rang(4, .75, 2.4, 3.55, (x, y, i) => P('n', x, y + i * .27, .17)), ...rang(4, 7.6, 9.25, 5.95, (x, y, i) => P('n', x, y - i * .27, .17)), ...rang(4, .75, 2.4, 7.35, (x, y, i) => P('n', x, y + i * .27, .17)), ...rang(4, 7.6, 9.25, 10.05, (x, y, i) => P('n', x, y - i * .27, .17)),
  ...[4.1, 6.6, 9.2, 11.7].flatMap((y, k) => cercle(6, k % 2 ? 4.4 : 5.6, y, .95, (x, z, i) => P(i % 2 ? 'n' : 'r', x, z, .2, { hp: i % 2 ? 1 : 2, mv: tour(k % 2 ? 4.4 : 5.6, y, k % 2 ? -.8 : .8) })).concat(P('or', k % 2 ? 4.4 : 5.6, y, .3, { hp: 2 }))),
  { k: 'ressort', x: .9, y: 13.9, hw: .45, hh: 0, r: .16, a: .35, elan: 15 }, { k: 'ressort', x: 9.1, y: 13.9, hw: .45, hh: 0, r: .16, a: -.35, elan: 15 }, P('bumper', 2.6, 11.9, .42), P('bumper', 7.2, 13.2, .42), ...rang(4, 3.6, 6.2, 13.7, (x, y) => P('n', x, y))
];
const coucou = [
  ...arc(7, 5, 3.6, 0, 0, 0, () => null), ...[0, 1, 2, 3].flatMap(i => [barre('r', 5 - .55 - i * .82, 4 + i * .6, .34, .06, -.63, { hp: 2 }), barre('r', 5 + .55 + i * .82, 4 + i * .6, .34, .06, .63, { hp: 2 })]), P('levier', 5, 3.1, .3, { id: 'porte' }),
  ...[0, 1, 2, 3].flatMap(i => [barre('plaque', 2.35, 6.9 + i * .95, .08, .32, 0, { hp: 2 }), barre('plaque', 7.65, 6.9 + i * .95, .08, .32, 0, { hp: 2 })]), ...rang(5, 3, 7, 10.7, (x, y) => barre('plaque', x, y, .34, .06, 0, { hp: 2 })),
  ...rang(3, 4.1, 5.9, 6.35, (x, y) => barre('mur', x, y, .34, 0, 0, { tenu: 'porte' })), P('or', 5, 8.2, .42, { hp: 4, mv: [{ t: 'va', dx: .9, dy: 0, per: 3 }] }), P('or', 3.35, 9.6, .3, { hp: 2 }), P('or', 6.65, 9.6, .3, { hp: 2 }), P('x', 5, 9.8, .3), ...[3.2, 6.8].map(x => P('n', x, 7.4)),
  ...[1.1, 8.9].flatMap(x => [P('n', x, 5.6), P('n', x, 7), P('or', x, 8.6, .3, { hp: 2 }), P('n', x, 10), P('n', x, 11.3)]), ...rang(6, 1.6, 8.4, 12.3, (x, y, i) => P('n', x, y + (i % 2) * .6)), P('bumper', 3.2, 13.9, .4), P('bumper', 6.8, 13.9, .4)
];
const planetaire = [
  P('or', 5, 8, .62, { hp: 7 }), ...cercle(10, 5, 8, 1.35, (x, y) => P('n', x, y, .16, { mv: tour(5, 8, .9) })),
  ...[[2.15, 3, -.55, .32], [2.95, 4, .4, .36], [3.85, 5, -.28, .4]].flatMap(([R, n, w, r], k) => [...cercle(n, 5, 8, R, (x, y, i) => P(i === 0 ? 'or' : i === 1 ? ['x', 'm', 'p'][k] : 'r', x, y, r, { hp: i ? 2 : 3, mv: tour(5, 8, w) }), k), ...cercle(n * 3, 5, 8, R, (x, y, i) => i % 3 ? P('n', x, y, .13, { mv: tour(5, 8, w) }) : null, k)]),
  ...rang(5, 1.2, 8.8, 13.3, (x, y, i) => P('n', x, y + (i % 2 ? .6 : 0))), ...[.7, 9.3].flatMap(x => [P('n', x, 3.6), P('n', x, 12.2)])
];
const geode = [
  ...cercle(20, 5, 7.8, 3.3, (x, y, i, a) => i % 4 === 0 ? P('or', x, y, .32, { hp: 3, phf: 0 }) : barre('r', x, y, .1, .3, a, { hp: 2, phf: 0, forme: 'roche' })), ...cercle(14, 5, 7.8, 2.55, (x, y, i, a) => barre('c', x, y, .22, .02, a, { phf: 0 })),
  ...cercle(12, 5, 7.8, 1.1, (x, y, i, a) => barre('c', x, y, .3, .03, a, { ph: 1, mv: tour(5, 7.8, .7) })), P('or', 5, 7.8, .5, { hp: 6, ph: 1 }), ...cercle(6, 5, 7.8, 2.3, (x, y, i) => P(i % 2 ? 'x' : 'or', x, y, .3, { hp: 2, ph: 1, mv: tour(5, 7.8, -.45) })), ...cercle(16, 5, 7.8, 3.5, (x, y, i, a) => barre('c', x, y, .24, .03, a, { ph: 1 })),
  ...rang(7, .9, 9.1, 12.6, (x, y, i) => barre('c', x, y + (i % 2) * .7, .05, .24, .3)), ...[1, 9].map(x => P('bumper', x, 4.2, .42))
];
const prisons = [
  ...[[2, 4.6], [8, 4.6], [5, 7], [2, 9.6], [8, 9.6]].flatMap(([x, y], i) => [P('cage', x, y, .5, { hp: 2, n: i === 2 ? 3 : 2, mv: [{ t: 'pend', cx: x, cy: y - 1.6, amp: .3, per: 3 + i * .3, p: i }] }), ...cercle(8, x, y, 1.15, (a, b, j) => j === 0 ? null : P(j % 4 === 2 ? 'c' : 'n', a, b, .17))]),
  P('or', 5, 4.3, .34, { hp: 3 }), P('or', 5, 10.2, .34, { hp: 3 }), P('or', .8, 7.1, .34, { hp: 3 }), P('or', 9.2, 7.1, .34, { hp: 3 }), P('or', 3.4, 12.2, .34, { hp: 3 }), P('or', 6.6, 12.2, .34, { hp: 3 }), P('v', 3.3, 7.1, .28), P('v', 6.7, 7.1, .28), P('p', 5, 12.2, .28), ...rang(6, 1, 9, 13.7, (x, y) => P('n', x, y))
];
const orgue = [
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap(i => { const h = [5, 4, 3, 5, 6, 5, 3, 4, 5][i], x = 1 + i; return Array.from({ length: h }, (_, j) => j === 0 ? P(i % 2 ? 'n' : 'or', x, 11.8 - (h - 1) * 1.05 - .15, .3, { hp: i % 2 ? 1 : 3 }) : barre(j % 3 === 1 ? 'c' : 'r', x, 11.8 - (h - 1 - j) * 1.05, .08, .34, 0, { hp: 2, forme: 'tuyau' })) }),
  P('portail', 1.1, 3.6, .42, { id: 'A', vers: 'B' }), P('portail', 8.9, 14, .42, { id: 'B', vers: 'A' }), P('portail', 8.9, 3.6, .42, { id: 'C', vers: 'D' }), P('portail', 1.1, 14, .42, { id: 'D', vers: 'C' }), P('m', 3.5, 4.8, .3, { hp: 3 }), P('m', 6.5, 4.8, .3, { hp: 3 }), ...rang(5, 2.6, 7.4, 13.6, (x, y, i) => P(i === 2 ? 'x' : 'n', x, y, i === 2 ? .3 : .2)), P('v', 5, 3.7, .28, { mv: [{ t: 'va', dx: 1.6, dy: 0, per: 4 }] })
];
const spirale = [
  ...Array.from({ length: 84 }, (_, i) => { const u = i / 83, a = u * 5.4 * PI, R = .95 + 3.45 * u; return [a, R, i] }).filter(([, , i]) => i % 1 === 0).map(([a, R, i]) => P(i % 21 === 10 ? 'or' : i % 12 === 5 ? 'x' : i % 9 === 0 ? 'r' : 'n', 5 + Math.cos(a) * R, 7.9 + Math.sin(a) * R, i % 21 === 10 ? .3 : i % 12 === 5 ? .24 : .15, { hp: i % 21 === 10 ? 3 : i % 9 === 0 ? 2 : 1, mv: tour(5, 7.9, -.16) })),
  P('or', 5, 7.9, .5, { hp: 8 }), P('v', .8, 13.3, .28), P('v', 9.2, 13.3, .28), P('bumper', 3, 13.6, .4), P('bumper', 7, 13.6, .4), P('p', 5, 13.3, .28)
];
const gardien = [
  // corps : épaules et poings
  mur(1, 5.2, 1.3, .5), mur(9, 5.2, 1.3, -.5), ...[[1.2, 1], [8.8, -1]].flatMap(([x, s], k) => [.8, 1.6].map(d => P('mur', x, 6 + d, .16, { mv: [{ t: 'pend', cx: x, cy: 6, amp: .75, per: 4, p: k * PI }] })).concat(P('bumper', x, 8.7, .5, { mv: [{ t: 'pend', cx: x, cy: 6, amp: .75, per: 4, p: k * PI }] }))),
  // phase 1 : la couronne d'engrenage et ses quatre rivets
  ...cercle(20, 5, 7.6, 2.75, (x, y, i, a) => i % 5 === 0 ? P('or', x, y, .36, { hp: 6, phf: 0, mv: tour(5, 7.6, .45) }) : barre('plaque', x, y, .12, .3, a, { hp: 3, phf: 0, mv: tour(5, 7.6, .45) })), ...cercle(10, 5, 7.6, 1.75, (x, y, i) => P(i % 5 ? 'n' : 'x', x, y, i % 5 ? .2 : .28, { phf: 0, mv: tour(5, 7.6, -.8) })), P('mur', 5, 7.6, .75, { phf: 0, forme: 'masque' }),
  // phase 2 : le masque s'ouvre, les yeux apparaissent
  ...[3.2, 6.8].flatMap((x, k) => [P('or', x, 6.7, .5, { hp: 14, ph: 1, phf: 1 }), ...cercle(6, x, 6.7, 1.02, (a, b, i, t) => i === 5 ? null : barre('plaque', a, b, .08, .3, t, { hp: 3, ph: 1, phf: 1, mv: tour(x, 6.7, k ? -.9 : .9) }))]), ...rang(5, 3.2, 6.8, 9.6, (x, y, i) => barre('r', x, y, .2, .22, 0, { hp: 3, ph: 1, phf: 1, mv: [{ t: 'va', dx: 0, dy: .35, per: 1.6, p: i % 2 * PI }] })), P('v', 5, 5.1, .3, { ph: 1, phf: 1 }), P('x', 5, 7.9, .32, { ph: 1, phf: 1 }),
  // phase 3 : le cœur
  P('or', 5, 7.4, .68, { hp: 34, ph: 2, mv: [{ t: 'va', dx: 1.3, dy: .5, per: 5 }], gen: { per: 600, L: [...cercle(8, 5, 7.4, 3.3, (x, y, i) => P(i % 4 === 1 ? 'x' : 'n', x, y, .26))] } }), ...cercle(12, 5, 7.4, 2.7, (x, y, i, a) => i % 3 ? barre('plaque', x, y, .1, .4, a, { hp: 3, ph: 2, mv: tour(5, 7.4, .7) }) : P('x', x, y, .28, { ph: 2, mv: tour(5, 7.4, .7) })), P('p', 5, 3.6, .28, { ph: 2 }), ...[2.2, 7.800].map(x => P('v', x, 11.3, .28, { ph: 2 })),
  ...rang(6, 1.2, 8.8, 12.6, (x, y, i) => P('n', x, y + (i % 2) * .7)), { k: 'ressort', x: .9, y: 14, hw: .45, hh: 0, r: .16, a: .4, elan: 15.5 }, { k: 'ressort', x: 9.1, y: 14, hw: .45, hh: 0, r: .16, a: -.4, elan: 15.5 }
];
export const TABLEAUX = [
  { id: 'pendule', monde: 'atelier', billes: 7, E: pendule }, { id: 'rouages', monde: 'atelier', billes: 8, E: rouages }, { id: 'cascade', monde: 'atelier', billes: 6, E: cascade }, { id: 'coucou', monde: 'atelier', billes: 8, E: coucou }, { id: 'planetaire', monde: 'atelier', billes: 6, E: planetaire },
  { id: 'geode', monde: 'mines', billes: 8, E: geode }, { id: 'prisons', monde: 'mines', billes: 6, E: prisons }, { id: 'orgue', monde: 'mines', billes: 7, E: orgue }, { id: 'spirale', monde: 'mines', billes: 6, E: spirale }, { id: 'gardien', monde: 'coeur', billes: 9, boss: 1, E: gardien }
].map(t => ({ ...t, E: t.E.filter(e => e.x === e.x) }));
// Tableaux réservés au laboratoire
const mille = []; for (let j = 0; j < 40; j++) for (let i = 0; i < 25; i++) mille.push(P((i * 7 + j * 13) % 97 === 0 ? 'x' : (i * 5 + j * 11) % 131 === 0 ? 'v' : 'n', .32 + i * .39, 2.9 + j * .3, .115)); mille[812].k = 'or';
const arene = [...cercle(26, 5, 8, 3.9, (x, y) => P('n', x, y, .18)), ...cercle(18, 5, 8, 2.8, (x, y, i) => P(i % 6 ? 'n' : 'x', x, y, .2)), ...cercle(10, 5, 8, 1.7, (x, y) => P('r', x, y, .22, { hp: 3 })), P('or', 5, 8, .6, { hp: 40 })];
export const LABO = [{ id: 'mille', monde: 'coeur', billes: 1, tout: 1, E: mille.map(e => e.k === 'or' ? { ...e, k: 'n' } : e) }, { id: 'arene', monde: 'atelier', billes: 1, E: arene }];
export const tableau = id => TABLEAUX.find(t => t.id === id) || LABO.find(t => t.id === id);
