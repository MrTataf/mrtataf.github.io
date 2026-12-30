// npm run dessiner : construit src/niveaux.json (format 1). Chaque tableau est dessiné avec des formes, puis enregistré comme de simples données.
import { readFileSync, writeFileSync } from 'node:fs';
const T = Math.PI * 2, R = v => Math.round(v * 1000) / 1000;
class Plan {
  constructor(o) { Object.assign(this, { format: 1, cibles: [], murs: [], groupes: [], bumpers: [], ressorts: [], deco: [], portails: [], anneaux: [], aimants: [] }, o) }
  c(k, x, y, p = {}) { this.cibles.push({ k, x: R(x), y: R(y), ...p, ...(p.b != null ? { b: R(p.b) } : {}) }); return this.cibles.length - 1 }
  sym(k, x, y, p = {}) { this.c(k, -x, y, { ...p, ...(p.b != null ? { b: -p.b } : {}) }); return this.c(k, x, y, p) }
  mur(L, p = {}) { for (let i = 0; i + 3 < L.length; i += 2) this.murs.push({ p: L.slice(i, i + 4).map(R), ...p }) }
  arc(cx, cy, r, a, b, n, p) { const L = []; for (let i = 0; i <= n; i++) L.push(cx + r * Math.cos(a + (b - a) * i / n), cy + r * Math.sin(a + (b - a) * i / n)); this.mur(L, p) }
  // cibles espacées régulièrement le long d'une courbe f(u) → [x, y]
  perles(f, u0, u1, pas, k, p = {}) { let l = 0, i = 0, a = f(u0); const N = 900, poser = q => { this.c(typeof k === 'function' ? k(i) : k, q[0], q[1], p); i++ }; if (!p.saute) poser(a); for (let j = 1; j <= N; j++) { const b = f(u0 + (u1 - u0) * j / N); l += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; if (l >= pas) { l -= pas; poser(b) } } return i }
  // boucle fermée : n cibles à égale distance
  boucle(f, n, k, p = {}) { const N = 1200, L = [0]; let a = f(0); for (let j = 1; j <= N; j++) { const b = f(T * j / N); L.push(L[j - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); a = b } for (let i = 0, j = 0; i < n; i++) { while (L[j] < L[N] * i / n) j++; const q = f(T * j / N); this.c(typeof k === 'function' ? k(i) : k, q[0], q[1], p) } }
  // lingots posés bout à bout le long d'une courbe
  lingots(f, u0, u1, n, k, p = {}) { for (let i = 0; i < n; i++) { const u = u0 + (u1 - u0) * (i + .5) / n, e = (u1 - u0) * 1e-3, a = f(u - e), b = f(u + e), c = f(u), q = typeof k === 'function' ? k(i) : k; if (q) this.c(q, c[0], c[1], { ...p, b: Math.atan2(b[1] - a[1], b[0] - a[0]) }) } }
  rond(cx, cy, r, n, k, p = {}, ph = 0) { for (let i = 0; i < n; i++) { const a = T * i / n + ph, q = typeof k === 'function' ? k(i) : k; if (q) this.c(q, cx + Math.cos(a) * r, cy + Math.sin(a) * r, p) } }
  g(o) { this.groupes.push(o); return this.groupes.length - 1 }
}
const P = [];

{ // 1 — La Grande Fleur : huit pétales, un cœur, deux feuilles, deux papillons
  const n = new Plan({ id: 'fleur', monde: 'jardin', nom: { fr: 'La Grande Fleur', en: 'The Great Bloom' }, billes: 10, objectif: 'or', bac: { l: 1.05, a: 3.7, T: 5.2 } }), X = 0, Y = 8.1;
  n.c('verte', X, Y); for (let i = 0; i < 6; i++) { const a = T * i / 6 + T / 12; n.c(i % 3 === 1 ? 'or' : 'bleue', X + Math.cos(a) * .92, Y + Math.sin(a) * .92) }
  for (let k = 0; k < 8; k++) { // un pétale : deux bords en lingots, une pointe, un cœur
    const a = T * k / 8 + T / 16, q = (l, t) => [X + Math.cos(a) * l - Math.sin(a) * t, Y + Math.sin(a) * l + Math.cos(a) * t];
    for (const s of [-1, 1]) { n.c('bleue', ...q(2.02, s * .5), { b: a + s * .5 }); n.c(s > 0 ? 'or' : 'bleue', ...q(3.02, s * .66), { b: a - s * .22 }) }
    n.c(k % 4 === 1 ? 'rouge' : 'bleue', ...q(2.5, 0)); n.c('bleue', ...q(3.82, 0));
  }
  for (const s of [-1, 1]) { // feuilles en lingots
    const F = [[.75, 3.05, .5], [1.62, 3.42, .28], [2.55, 3.55, 0], [3.4, 3.3, -.55]]; F.forEach(([x, y, b], i) => n.c(i === 2 ? 'or' : 'bleue', s * x, y, { b: s * b }));
    // papillons
    const px = s * 3.75, py = 12; n.c('violette', px, py); for (const q of [-1, 1]) { n.c('bleue', px + q * .72, py + .42); n.c(q === s ? 'or' : 'bleue', px + q * .62, py - .5) }
  }
  n.c('bleue', 0, 3.4); n.c('bleue', 0, 2.6); n.c('or', 0, 12.2);
  n.etoiles = { score: 130000, second: { t: 'billes', v: 3 } }; P.push(n);
}
const cercle = (x, y, r, ry = r) => a => [x + Math.cos(a) * r, y + Math.sin(a) * ry], PI = Math.PI, jardin = (id, fr, en, o = {}) => { const n = new Plan({ id, monde: 'jardin', nom: { fr, en }, billes: 10, objectif: 'or', bac: { l: 1.05, a: 3.7, T: 5.2 }, ...o }); P.push(n); return n };
const chaque = (n, a = 'or', b = 'bleue', d = 0) => i => (i + d) % n === 0 ? a : b;

{ // 2 — L'escargot : une coquille en spirale
  const n = jardin('escargot', 'L’Escargot', 'The Snail'); n.perles(u => [.75 + Math.cos(u) * (.35 + u * .205), 8.3 + Math.sin(u) * (.35 + u * .205)], .6, 14.2, .74, i => i === 12 ? 'verte' : i === 25 ? 'rouge' : i % 4 === 1 ? 'or' : 'bleue');
  n.lingots(u => [u, 4.25 + Math.sin((u + 4) * .8) * .16], -3.4, 4, 6, chaque(3)); n.c('bleue', -4.05, 4.75); n.c('or', -4.2, 5.5); n.c('bleue', -3.4, 5.3); n.c('bleue', -3.55, 6.1); n.c('bleue', -4.3, 6.35); n.c('violette', -4.35, 7.25); n.c('violette', -3.35, 6.95);
}
{ // 3 — Les arceaux : des arches emboîtées
  const n = jardin('arceaux', 'Les Arceaux', 'The Arches'); [[1.25, 3], [2.3, 5], [3.35, 7], [4.4, 9]].forEach(([r, k], j) => n.lingots(cercle(0, 3.9, r, r * 1.12), .12, PI - .12, k, i => i === (k >> 1) && j % 2 ? 'rouge' : (i + j) % 3 === 0 ? 'or' : 'bleue')); n.c('verte', 0, 4); n.c('bleue', -.62, 3.3); n.c('bleue', .62, 3.3);
  for (const x of [-3.1, 0, 3.1]) n.rond(x, x ? 10.9 : 11.6, .8, 5, i => i === 0 ? 'or' : 'bleue', {}, -PI / 2); n.c('violette', 0, 11.6); n.sym('bleue', 1.6, 10); n.sym('bleue', 4.4, 9.5);
}
{ // 4 — Le papillon
  const n = jardin('papillon', 'Le Papillon', 'The Butterfly'); for (const s of [-1, 1]) { const A = (x, y, rx, ry, t) => a => [s * (x + Math.cos(a) * rx * Math.cos(t) - Math.sin(a) * ry * Math.sin(t)), y + Math.cos(a) * rx * Math.sin(t) + Math.sin(a) * ry * Math.cos(t)]; n.boucle(A(2.6, 9.5, 2.05, 1.55, .5), 14, chaque(3)); n.boucle(A(2.6, 9.5, 1.0, .74, .5), 6, i => i === 3 ? 'rouge' : 'bleue'); n.boucle(A(2.2, 5.5, 1.75, 1.3, -.6), 12, chaque(4)); n.c('violette', s * 2.6, 9.5); n.c('verte', s * 2.2, 5.5) }
  for (let i = 0; i < 6; i++) n.c(i === 5 ? 'or' : 'bleue', 0, 4.4 + i * 1.08); n.sym('bleue', .55, 10.9); n.sym('bleue', .95, 11.75);
}
{ // 5 — Les tournesols : trois fleurs qui tournent
  const n = jardin('tournesols', 'Les Tournesols', 'Sunflowers'); [[0, 9.9, .5], [-2.4, 5.9, -.6], [2.4, 5.9, .6]].forEach(([x, y, w], j) => { const g = n.g({ t: 'rot', x, y, w, vue: 'fleur', r: 1.5 }); n.c(j ? 'violette' : 'verte', x, y, { g }); n.rond(x, y, .62, 4, chaque(2), { g }, T / 16); for (let k = 0; k < 8; k++) { const a = T * k / 8; n.c(k % 4 === 0 ? 'or' : 'bleue', x + Math.cos(a) * 1.5, y + Math.sin(a) * 1.5, { g, b: a }) } });
  n.rond(0, 5.6, .01, 1, 'rouge'); for (let i = 0; i < 3; i++) n.c('bleue', 0, 2.5 + i * .85); n.sym('bleue', 1.1, 3.1); n.sym('or', 2.6, 2.6); n.sym('bleue', 3.9, 2.7); n.sym('or', 3.9, 10.2); n.sym('bleue', 3.4, 11.2); n.sym('bleue', 4.4, 11.3);
}
{ // 6 — Le moulin : quatre grandes ailes
  const n = jardin('moulin', 'Le Moulin', 'The Windmill', { bac: { l: 1.05, a: 3.7, T: 5 } }), Y = 8.4, g = n.g({ t: 'rot', x: 0, y: Y, w: .42, vue: 'moulin', r: 4.1 }); n.bumpers.push({ x: 0, y: Y, r: .6 });
  for (let k = 0; k < 4; k++) { const a = T * k / 4, p = (r, d) => [Math.cos(a) * r - Math.sin(a) * d, Y + Math.sin(a) * r + Math.cos(a) * d]; for (const r of [1.55, 2.75, 3.95]) n.c(r > 3 ? 'or' : k % 2 && r < 2 ? 'rouge' : 'bleue', ...p(r, 0), { g }); for (const r of [2.15, 3.35]) n.c(r > 3 ? 'bleue' : 'or', ...p(r, .72), { g, b: a }) }
  for (let j = 0; j < 3; j++) for (let i = 0; i <= j + 1; i++) n.c(j === 2 && (i === 0 || i === 3) ? 'or' : 'bleue', (i - (j + 1) / 2) * 1.02, 3.55 - j * .72); n.c('verte', 0, 12.9); n.sym('bleue', 4.4, 12.6); n.sym('or', 4.4, 3.2); n.sym('bleue', 4.4, 4); n.sym('bleue', 3.6, 2.6); n.sym('violette', 4.4, 11.7);
}
{ // 7 — La ruche : une mosaïque de miel, des abeilles autour
  const n = jardin('ruche', 'La Ruche', 'The Beehive'), Y = 7.8; for (let q = -3; q <= 3; q++) for (let r = Math.max(-3, -q - 3); r <= Math.min(3, -q + 3); r++) { const d = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)); n.c(d === 0 ? 'verte' : d === 2 && (q === 0 || r === 0) ? 'rouge' : d === 1 || d === 3 && (q === 0 || r === 0 || q + r === 0) ? 'or' : 'bleue', (q + r / 2) * 1.0, Y + r * .87) }
  const g = n.g({ t: 'rot', x: 0, y: Y, w: .55 }); for (let k = 0; k < 4; k++) for (const [d, c] of [[-.17, 'bleue'], [0, k % 2 ? 'violette' : 'or'], [.17, 'bleue']]) { const a = T * k / 4 + d; n.c(c, Math.cos(a) * 4.15, Y + Math.sin(a) * 4.15, { g }) } n.sym('bleue', 1.4, 2.6); n.c('bleue', 0, 2.3);
}
{ // 8 — Les champignons : ça rebondit de partout
  const n = jardin('champignons', 'Les Champignons', 'Mushrooms'); [[0, 10.4, .62], [-2.9, 8.6, .6], [2.9, 8.6, .6], [0, 6.7, .66], [-2.7, 4.6, .56], [2.7, 4.6, .56]].forEach(([x, y, r], j) => { n.bumpers.push({ x, y, r }); n.rond(x, y, 1.38, 7, i => i === 3 ? j === 3 ? 'verte' : 'rouge' : i % 2 === 0 ? 'or' : 'bleue', {}, -PI / 2 - 3 * .62 * 1.4486) });
  n.sym('bleue', 4.4, 11.2); n.sym('violette', 4.4, 12.1); n.sym('bleue', 1.7, 12.2); n.c('bleue', 0, 2.6);
}
{ // 9 — La coccinelle : ses points explosent en chaîne
  const n = jardin('coccinelle', 'La Coccinelle', 'The Ladybird'), Y = 7.3; n.lingots(cercle(0, Y, 3.75, 3.5), -PI / 2 + .12, PI * 1.5 - .12, 17, i => i === 7 || i === 9 ? null : i % 4 === 0 ? 'or' : 'bleue'); for (let i = 0; i < 6; i++) n.c(i === 2 ? 'verte' : 'bleue', 0, Y - 2.6 + i * 1.02);
  for (const [x, y] of [[1.25, 1.75], [2.35, .35], [1.25, -1.2]]) { n.sym('rouge', x, Y + y); for (let k = 0; k < 4; k++) { const a = T * k / 4 + .75; n.sym(k === 0 ? 'or' : 'bleue', x + Math.cos(a) * .72, Y + y + Math.sin(a) * .72) } }
  n.perles(cercle(0, Y + 3.7, 1.45, 1.35), .35, PI - .35, .8, chaque(2)); n.sym('bleue', 1.6, 12.8); n.sym('violette', 2.4, 12.4);
}
{ // 10 — Le grand chêne : des branches, et des glands qui libèrent des billes
  const n = jardin('chene', 'Le Grand Chêne', 'The Great Oak'); for (const s of [-1, 1]) { n.mur([s * .5, 1.9, s * .42, 4.6, s * .9, 5.6, s * 2.9, 6.9]); n.mur([s * .3, 7.9, s * 1.9, 9.1]) } n.mur([-.42, 5.3, 0, 5.75, .42, 5.3]);
  const F = (y, r, m, d) => { for (let i = 0; i < m; i++) { const u = m > 1 ? i / (m - 1) * 2 - 1 : 0; n.c((i + d) % 4 === 0 ? 'or' : (i * 3 + d) % 11 === 0 ? 'rouge' : 'bleue', u * r, y - u * u * .75) } }; F(12.4, 2.4, 6, 1); F(11.4, 3.9, 8, 2); F(10.3, 4.4, 9, 0); n.sym('cocon', 3.4, 7.9); n.sym('cocon', 1, 6.75); n.sym('or', 2.3, 8.0); n.c('verte', 0, 8.9); n.sym('bleue', 4.3, 7.4); n.sym('bleue', 4.3, 6.5); n.sym('or', 3.5, 5.7); n.sym('bleue', 2.5, 5.3); n.sym('bleue', 4.3, 4.9); n.sym('bleue', 3.2, 4.4); n.sym('or', 1.8, 4); n.sym('bleue', 4.1, 3.5); n.sym('bleue', 2.7, 3); n.sym('violette', 1.4, 2.6);
}
{ // 11 — Les lucioles : elles s'allument et s'éteignent
  const n = jardin('lucioles', 'Les Lucioles', 'Fireflies'); n.lingots(cercle(-1.2, 10.9, 1.9, 1.7), 1.0, PI * 2 - 1.0, 6, chaque(3, 'or', 'bleue', 1)); n.lingots(cercle(-.2, 10.9, 1.45, 1.25), 2.0, PI * 2 - 2.0, 2, 'bleue');
  [0, 1, 2, 3, 4].forEach(j => { const m = j % 2 ? 6 : 7; for (let i = 0; i < m; i++) { const x = (i - (m - 1) / 2) * 1.38, y = 7.9 - j * 1.28 + Math.sin(i * 1.7 + j) * .24, l = (i + j) % 2 === 0; n.c(j === 2 && i === 3 ? 'verte' : (i + j * 2) % 3 === 0 ? 'or' : (i + j) % 7 === 5 ? 'rouge' : 'bleue', x, y, l ? { f: R((i * .23 + j * .31) % 1) } : {}) } });
  n.perles(u => [2 + u * 2.4, 12.4 - u * u * 3], 0, 1, .85, chaque(2, 'or')); n.sym('violette', 3, 9.2, { f: .5 });
}
{ // 12 — Le toboggan : on descend d'étage en étage
  const n = jardin('toboggan', 'Le Toboggan', 'The Slide', { bac: { l: 1.1, a: 3.6, T: 4.8 } }); [[-4.95, 11.2, 2.5, 9.7, 1], [4.95, 8.7, -2.5, 7.2, -1], [-4.95, 6.2, 2.5, 4.7, 1]].forEach(([x0, y0, x1, y1, s], j) => { n.mur([x0, y0, x1, y1, x1 + s * .55, y1 + .1]); for (let i = 0; i < 6; i++) { const u = .1 + i * .165; n.c(i % 2 === 0 ? 'or' : i === 3 ? 'rouge' : 'bleue', x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + .95) } for (let i = 0; i < 5; i++) { const u = .22 + i * .18; n.c(i === 2 ? j === 1 ? 'verte' : 'violette' : 'bleue', x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - .75) } n.c('or', s * 4.2, y1 + .5); n.c('bleue', s * 4.2, y1 - .4) });
  n.bumpers.push({ x: 3.4, y: 3.1, r: .5 }, { x: -3.4, y: 2.9, r: .5 }); n.sym('bleue', 1.2, 2.5); n.c('or', 0, 2.9); for (let i = 0; i < 4; i++) n.c('bleue', 1 + i * 1.05, 12.3 - i * .25);
}
{ // 13 — Les libellules : quatre vols croisés au-dessus de l'étang
  const n = jardin('libellules', 'Les Libellules', 'Dragonflies'); [[-1.6, 11.3, 0], [1.6, 9.2, PI], [-1.6, 7.1, 1.6], [1.6, 5, 4.7]].forEach(([x, y, ph], j) => { const g = n.g({ t: 'va', x: 0, y: 0, dx: 1.35, dy: .25, T: 4.4 + j * .5, ph }); n.deco.push({ t: 'libellule', x, y, g }); n.c('bleue', x - .75, y, { g, b: 0 }); n.c(j === 1 ? 'verte' : 'or', x + .45, y, { g }); n.c('or', x + 1.05, y, { g }); for (const d of [-1, 1]) n.c(j % 2 ? 'bleue' : d > 0 ? 'or' : 'bleue', x + d * .55, y + .72, { g, b: d * .7 }) });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) n.c(i === 3 ? 'violette' : 'bleue', s * 4.45, 2.4 + i * .78); n.lingots(u => [u, 2.7 + Math.cos(u * 1.3) * .35], -3.3, 3.3, 5, chaque(4)); n.c('rouge', 0, 3.8);
}
{ // 14 — La carpe : un poisson et ses bulles
  const n = jardin('carpe', 'La Carpe', 'The Carp'), C = u => [-.75 - Math.cos(u) * 3.2, 7.2 + Math.sin(u) * 2.35 * (1 - .28 * (1 - Math.cos(u)) / 2)]; n.boucle(C, 19, chaque(4)); for (const [x, y] of [[2.9, 7.2], [3.5, 8], [3.5, 6.4], [4.15, 8.7], [4.15, 5.7], [4.3, 7.2]]) n.c(x > 4.2 ? 'or' : 'bleue', x, y);
  for (let j = 0; j < 3; j++) n.lingots(cercle(-1.35 + j * 1.35, 7.2, 1.0, 1.35), -1.15, 1.15, 2, i => (i + j) % 2 ? 'or' : 'bleue'); n.c('metal', -2.75, 7.85); n.c('verte', -.9, 7.2); n.c('rouge', .5, 7.2); n.c('cocon', -3.6, 10.2); n.c('cocon', -2.6, 11.5); n.c('cocon', 2.7, 10.4); n.rond(-.2, 11.2, 1.05, 6, chaque(3)); n.c('violette', -.2, 11.2); n.rond(3.2, 12, .75, 5, chaque(5)); n.perles(u => [u, 3 + Math.sin(u * 1.6) * .4], -4.3, 4.4, .98, chaque(3));
}
{ // 15 — La toile : l'araignée monte et descend
  const n = jardin('toile', 'La Toile', 'The Web'), Y = 7.9; for (let k = 0; k < 8; k++) { const a = T * k / 8 + T / 16, u = (r, d = 0) => [Math.cos(a) * r - Math.sin(a) * d, Y + Math.sin(a) * r + Math.cos(a) * d]; n.c(k % 2 ? 'or' : 'bleue', ...u(3.05)); n.c(k % 4 === 1 ? 'rouge' : 'bleue', ...u(4.15)); const b = a + T / 16, v = r => [Math.cos(b) * r, Y + Math.sin(b) * r]; n.c(k % 4 === 0 ? 'or' : 'bleue', ...v(2.05), { b: b + PI / 2 }); if (Math.abs(Math.cos(b)) < .95) n.c('bleue', ...v(3.75), { b: b + PI / 2 }) }
  const g = n.g({ t: 'va', x: 0, y: 0, dx: 0, dy: .75, T: 3.6 }); n.deco.push({ t: 'araignee', x: 0, y: Y, g }); n.c('metal', 0, Y, { g, r: .34 }); n.sym('or', .72, Y + .3, { g }); n.sym('or', .62, Y - .45, { g }); n.c('verte', 0, 2.7); n.sym('bleue', 1.1, 2.5); n.sym('violette', 4.3, 12.4); n.sym('bleue', 3.4, 12.7); n.sym('or', 4.3, 2.9);
}
{ // 16 — Le hérisson : des piquants en métal
  const n = jardin('herisson', 'Le Hérisson', 'The Hedgehog'), X = .55, Y = 4.7; [[1.5, 5, 0], [2.75, 8, 1], [4, 11, 2]].forEach(([r, m, j]) => { for (let i = 0; i < m; i++) { const a = .16 + (PI - .5) * i / (m - 1); if (X + Math.cos(a) * (r + .5) > 4.7) continue; n.c((i + j) % 3 === 0 ? 'or' : 'bleue', X + Math.cos(a) * r, Y + Math.sin(a) * r, { b: a }) } }); for (let i = 0; i < 6; i++) { const a = .72 + 1.95 * i / 5; n.c(i % 2 ? 'metal' : 'rouge', X + Math.cos(a) * 5.05, Y + Math.sin(a) * 5.05) }
  n.c('verte', X, Y + .1); n.c('bleue', X - .7, Y - .3); n.c('bleue', X + .7, Y - .3); n.perles(u => [u, 3.35], -2.6, 3.6, .9, chaque(3)); n.c('or', -4.35, 3.7); n.c('bleue', -3.6, 3.3); n.c('bleue', -3.6, 4.2); n.c('violette', -3.7, 5.1); n.sym('bleue', 4.3, 11.3); n.sym('or', 4.3, 12.2); n.sym('bleue', 1.6, 12.4);
}
{ // 17 — Les sapins : un terrier relie le bas et le haut
  const n = jardin('sapins', 'Les Sapins', 'The Firs'); for (const s of [-1, 1]) { [[0, 11.7], [1, 10.8], [2, 9.9], [0, 9.0], [1, 8.1], [2, 7.2], [3, 6.3]].forEach(([k, y], j) => { for (let i = 0; i <= k; i++) n.c((i + j) % 3 === 0 ? 'or' : j === 3 ? 'rouge' : 'bleue', s * 2.75 + (i - k / 2) * .95, y) }); n.mur([s * 2.5, 5.6, s * 2.5, 4.3]); n.mur([s * 3, 5.6, s * 3, 4.3]) }
  n.portails.push({ x: 0, y: 4.9, v: 1 }, { x: 0, y: 12.5, v: 0 }); const a = n.c('jumelle', -4.4, 11.4), b = n.c('jumelle', 4.4, 4.3), c = n.c('jumelle', 4.4, 11.4), d = n.c('jumelle', -4.4, 4.3); n.cibles[a].j = b; n.cibles[b].j = a; n.cibles[c].j = d; n.cibles[d].j = c; n.sym('bleue', .75, 9.4); n.c('verte', 0, 8.2); n.sym('bleue', .62, 6.9); n.anneaux.push({ x: 0, y: 10.6 }); n.perles(u => [u, 2.7 + Math.abs(u) * .1], -3.6, 3.6, .9, chaque(4, 'or', 'bleue', 2)); n.sym('violette', 1.35, 3.8);
}
{ // 18 — Le labyrinthe de buis
  const n = jardin('buis', 'Le Labyrinthe', 'The Hedge Maze', { bac: { l: 1.1, a: 3.6, T: 5 } }), M = (...L) => n.mur(L, { r: .16 }); M(-4.9, 11.35, -2.4, 10.95); M(-.9, 11.2, 1.9, 10.8, 1.9, 9.6); M(4.9, 11.2, 3.5, 10.9); M(4.9, 9.1, 3.2, 8.7); M(-4.9, 7.7, -3.6, 7.4); M(-2, 7.2, 1.2, 7.7, 1.2, 8.8); M(2.6, 6.9, 4.9, 7.4); M(-3.4, 5.9, -.4, 5.4); M(-4.9, 4.2, -2.6, 3.7); M(4.9, 3.9, 3.2, 3.5);
  const L = [[-4.2, 12, 'or'], [-3.1, 11.9, 'bleue'], [-.3, 12, 'bleue'], [.8, 11.9, 'or'], [4.2, 11.9, 'or'], [2.7, 12, 'bleue'], [-4.3, 10.3, 'or'], [-3, 10.2, 'bleue'], [-1.8, 10.1, 'bleue'], [.2, 10.1, 'rouge'], [1.1, 10, 'or'], [2.9, 9.9, 'bleue'], [4.3, 9.9, 'or'], [-4.3, 8.5, 'bleue'], [-2.6, 8.4, 'or'], [-1.3, 8.2, 'bleue'], [.3, 8.4, 'or'], [2.2, 8.1, 'verte'], [4.2, 8.1, 'or'], [-4.2, 6.6, 'or'], [-2.8, 6.7, 'bleue'], [-1.4, 6.3, 'rouge'], [0, 6.3, 'bleue'], [1.6, 6.5, 'bleue'], [3.4, 6.1, 'or'], [4.4, 6.2, 'bleue'], [-4.2, 5, 'or'], [-3, 4.9, 'bleue'], [-1.6, 4.7, 'or'], [0, 4.6, 'violette'], [1.7, 4.8, 'bleue'], [2.7, 4.3, 'or'], [4.2, 4.7, 'bleue'], [-3.8, 2.8, 'bleue'], [-1.6, 2.7, 'or'], [.3, 2.8, 'bleue'], [2.2, 2.7, 'or'], [4, 2.6, 'bleue']]; for (const [x, y, k] of L) n.c(k, x, y);
}
{ // 19 — L'horloge fleurie : tout tourne d'un cran après chaque tir
  const n = jardin('horloge', 'L’Horloge fleurie', 'The Flower Clock'), Y = 7.7, a = n.g({ t: 'tour', x: 0, y: Y, a: PI / 3, d: .9 }), b = n.g({ t: 'tour', x: 0, y: Y, a: -PI / 4, d: .9 }), c = n.g({ t: 'tour', x: 0, y: Y, a: PI / 6, d: .9, vue: 'cadran', r: 4.15 });
  n.c('verte', 0, Y); n.rond(0, Y, .95, 6, chaque(2), { g: a }); n.arc(0, Y, 1.95, PI * .72, PI * 1.98, 9, { g: b, r: .12 }); n.rond(0, Y, 2.95, 12, i => i % 3 === 0 ? 'or' : i % 6 === 2 ? 'rouge' : 'bleue', { g: b }); n.lingots(cercle(0, Y, 4.12), 0, T, 12, i => i % 3 === 2 ? null : i % 4 === 0 ? 'or' : 'bleue', { g: c }); n.sym('violette', 4.35, 12.4); n.sym('bleue', 3.4, 12.2); n.sym('bleue', 4.35, 3); n.sym('or', 3.4, 2.6); n.sym('bleue', 1.4, 2.5); n.c('or', 0, 2.4);
}
{ // 20 — La reine des fleurs : la grande machine du jardin
  const n = jardin('reine', 'La Reine des Fleurs', 'Queen of Flowers', { billes: 12, bac: { l: 1, a: 3.75, T: 4.6 } }), Y = 8.1, ext = n.g({ t: 'rot', x: 0, y: Y, w: .3, vue: 'fleur', r: 4.05 }), pg = n.g({ t: 'bascule', x: -2.15, y: Y - .6, a: 1.7, d: 1 }), pd = n.g({ t: 'bascule', x: 2.15, y: Y - .6, a: -1.7, d: 1 }), co = n.g({ t: 'tour', x: 0, y: Y, a: PI / 5, d: .9, vue: 'fleur', r: 1.3 });
  for (let k = 0; k < 20; k++) { if (k % 5 === 4) continue; const a = T * k / 20; n.c(k % 5 === 1 ? 'or' : k % 10 === 3 ? 'rouge' : 'bleue', Math.cos(a) * 4.1, Y + Math.sin(a) * 4.1, { g: ext }) }
  n.arc(0, Y, 2.3, PI, PI / 2 + .02, 5, { g: pg, r: .12 }); n.arc(0, Y, 2.3, 0, PI / 2 - .02, 5, { g: pd, r: .12 }); n.arc(0, Y, 2.3, PI * 1.12, PI * 1.36, 2, { r: .12 }); n.arc(0, Y, 2.3, -PI * .12, -PI * .36, 2, { r: .12 });
  n.c('verte', 0, Y); for (let k = 0; k < 5; k++) { const a = T * k / 5 + PI / 2; n.c('or', Math.cos(a) * .85, Y + Math.sin(a) * .85, { g: co }); n.c('bleue', Math.cos(a + T / 10) * 1.42, Y + Math.sin(a + T / 10) * 1.42, { g: co }) }
  n.sym('levier', 4.35, 12.5); n.cibles.at(-2).o = pg; n.cibles.at(-1).o = pd; n.sym('cocon', 1.7, 12.9); n.sym('bleue', 3, 12.7); n.bumpers.push({ x: -2.7, y: 2.9, r: .55 }, { x: 2.7, y: 2.9, r: .55 }); n.sym('or', 4.3, 3.2); n.sym('bleue', 4.3, 2.3); n.c('cocon', 0, 3); n.sym('or', .9, 2.4); n.sym('violette', 4.35, 11.5); for (const s of [-1, 1]) n.ressorts.push({ p: s < 0 ? [-4.85, 1.35, -4.35, .85] : [4.35, .85, 4.85, 1.35] });
}
{ // 2 — La Grande Roue : une roue de huit nacelles, deux manèges, trois bumpers
  const n = new Plan({ id: 'roue', monde: 'foire', nom: { fr: 'La Grande Roue', en: 'The Big Wheel' }, billes: 9, objectif: 'or', bac: { l: 1, a: 3.75, T: 4.6 } }), Y = 8.2;
  const g = n.g({ t: 'rot', x: 0, y: Y, w: .32, vue: 'roue', r: 3.15 }), m1 = n.g({ t: 'rot', x: -3, y: 3.5, w: -.7, vue: 'manege', r: 1.02 }), m2 = n.g({ t: 'rot', x: 3, y: 3.5, w: .7, vue: 'manege', r: 1.02 });
  n.bumpers.push({ x: 0, y: Y, r: .62 }, { x: 0, y: 3.1, r: .55 });
  for (let k = 0; k < 8; k++) { const a = T * k / 8, c = Math.cos(a), s = Math.sin(a), p = (r, d = 0) => [c * r - s * d, Y + s * r + c * d]; n.c(k % 2 ? 'or' : k % 4 ? 'rouge' : 'verte', ...p(1.55), { g }); n.c('bleue', ...p(2.3), { g }); n.c('or', ...p(3.15), { g }); n.c('bleue', ...p(3.02, .68), { g }); n.c('bleue', ...p(3.02, -.68), { g }) }
  [[m1, -3], [m2, 3]].forEach(([q, x]) => { for (let k = 0; k < 6; k++) { const a = T * k / 6; n.c(k % 3 === 0 ? 'or' : 'bleue', x + Math.cos(a) * 1.02, 3.5 + Math.sin(a) * 1.02, { g: q }) } n.c('violette', x, 3.5) });
  for (const s of [-1, 1]) { for (let k = 0; k < 6; k++) { const u = k / 5; n.c(k === 2 ? 'or' : 'bleue', s * (4.55 - u * 3.1), 12.75 - Math.sin(u * Math.PI) * .85) } n.ressorts.push({ p: s < 0 ? [-4.85, 1.5, -4.3, .95] : [4.3, .95, 4.85, 1.5] }) }
  n.c('double', 0, 12.6); n.sym('bleue', 4.35, 6.4); n.sym('bleue', 4.35, 5.6); n.sym('or', 4.35, 9.9);
  n.etoiles = { score: 180000, second: { t: 'combo', v: 20 } }; P.push(n);
}
{ // 3 — Court-circuit : le cœur du réseau est enfermé ; deux leviers ouvrent ses portes
  const n = new Plan({ id: 'circuit', monde: 'neon', nom: { fr: 'Court-circuit', en: 'Short Circuit' }, billes: 10, objectif: 'or', bac: { l: 1, a: 3.75, T: 4.2 } }), Y = 9.4;
  const pg = n.g({ t: 'bascule', x: -1.75, y: Y, a: 2.1, d: .8 }), pd = n.g({ t: 'bascule', x: 1.75, y: Y, a: -2.1, d: .8 }), v1 = n.g({ t: 'va', x: 0, y: 0, dx: .65, dy: 0, T: 4 }), v2 = n.g({ t: 'va', x: 0, y: 0, dx: .65, dy: 0, T: 4, ph: 3.14159 });
  // portes en chevron au-dessus du cœur
  n.murs.push({ p: [-1.75, Y, 0, Y + 1.5], g: pg, r: .13 }, { p: [1.75, Y, 0, Y + 1.5], g: pd, r: .13 });
  n.arc(0, Y - .25, 1.78, Math.PI, Math.PI * 1.27, 3, { r: .1 }); n.arc(0, Y - .25, 1.78, 0, -Math.PI * .27, 3, { r: .1 });
  n.c('or', 0, Y); n.c('or', -.72, Y - .55); n.c('or', .72, Y - .55); n.c('or', 0, Y - 1.05); n.c('verte', 0, Y + .72);
  n.sym('levier', 3.3, 11.55); n.cibles.at(-2).o = pg; n.cibles.at(-1).o = pd;
  n.portails.push({ x: -4.3, y: 12.6, v: 1 }, { x: 0, y: 6.4, v: 0 }, { x: 4.3, y: 12.6, v: 3 }, { x: 0, y: 12.9, v: 2 }); n.portails[2].v = 1; n.portails[1].v = 0; n.portails.pop();
  // voitures volantes
  [[v1, -3.15, 10.3], [v2, 3.15, 7.5], [v1, -3.15, 7.1]].forEach(([g, x, y], i) => { n.c('bleue', x - .62, y, { g }); n.c(i === 1 ? 'or' : 'bleue', x, y + .16, { g }); n.c('bleue', x + .62, y, { g }); n.deco.push({ t: 'voiture', x, y, g }) });
  // gratte-ciel : fenêtres
  const H = [[-4.35, 5, 'or'], [-3.55, 3, 'bleue'], [-2.45, 6, 'metal'], [-1.6, 4, 'or'], [1.6, 5, 'or'], [2.45, 3, 'metal'], [3.55, 6, 'or'], [4.35, 4, 'or']];
  H.forEach(([x, h, k], i) => { for (let j = 0; j < h; j++) n.c(j === h - 1 ? k : j === 1 && i % 3 === 1 ? 'rouge' : j === 0 && i % 4 === 0 ? 'or' : 'bleue', x, 1.95 + j * .72) });
  const j1 = n.c('jumelle', -4.4, 9.1), j2 = n.c('jumelle', 4.4, 9.1); n.cibles[j1].j = j2; n.cibles[j2].j = j1;
  n.c('bleue', 0, 2.3, { b: 0 }); n.sym('bleue', .75, 3.25, { b: .5 }); n.c('violette', 0, 4.1); n.anneaux.push({ x: 0, y: 5.1 }); n.sym('or', 1.5, 12.2); n.sym('bleue', 2.2, 12.6); n.aimants.push({ x: 0, y: 4.1, r: 1.7, f: 13 });
  n.etoiles = { score: 100000, second: { t: 'fever', v: 1 } }; P.push(n);
}
// Nombre de dorées voulu : on en retire ou on en ajoute à intervalles réguliers
const ORS = { escargot: 8, papillon: 12, tournesols: 11, chene: 9, toboggan: 6, horloge: 10, reine: 16, carpe: 18, champignons: 18 }; for (const n of P) if (ORS[n.id]) { const o = n.cibles.filter(c => c.k === 'or'), b = n.cibles.filter(c => c.k === 'bleue'), d = o.length - ORS[n.id], L = d > 0 ? o : b, q = Math.abs(d); for (let i = 0; i < q; i++) L[Math.floor((i + .5) * L.length / q)].k = d > 0 ? 'bleue' : 'or' }
{ const O = ['-3.1,11.9', '4.2,11.9', '-1.3,8.2', '0.3,8.4', '-4.2,6.6', '0,6.3', '-1.6,4.7', '4.2,4.7'], B = P.find(n => n.id === 'buis'); for (const c of B.cibles) { const q = O.includes(c.x + ',' + c.y); if (q) c.k = 'or'; else if (c.k === 'or') c.k = 'bleue' } }
P.filter(n => n.monde === 'jardin').forEach((n, i) => { n.amb = ['jour', 'automne', 'nuit', 'crepuscule'][i / 5 | 0] });
const REG = JSON.parse(readFileSync(new URL('reglages.json', import.meta.url))); for (const n of P) { const r = REG[n.id]; if (r) { n.billes = r.billes; n.etoiles = { score: r.score, second: r.second } } else n.etoiles ||= { score: 100000, second: { t: 'combo', v: 15 } } }
// Une cible bleue posée sur une autre est retirée (les renvois des jumelles et leviers sont recalculés)
for (const n of P) { const L = n.cibles, bar = c => c.b == null ? [[c.x, c.y, .27]] : [-1, 0, 1].map(q => [c.x + Math.cos(c.b) * .45 * q, c.y + Math.sin(c.b) * .45 * q, .17]), G = L.filter((c, i) => ['fleur', 'roue', 'circuit'].includes(n.id) || c.k !== 'bleue' || !L.some((d, j) => j !== i && (d.g ?? -1) === (c.g ?? -1) && (d.k !== 'bleue' || j < i) && bar(c).some(a => bar(d).some(b => Math.hypot(a[0] - b[0], a[1] - b[1]) < a[2] + b[2] - .13)))); for (const c of G) if (c.j != null) c.j = G.indexOf(L[c.j]); if (G.length < L.length) console.log(n.id, 'retirées', L.length - G.length); n.cibles = G }
// Contrôle : aucune cible collée à une autre, aucune fente où une bille se coincerait
for (const n of P) { const L = n.cibles; for (let i = 0; i < L.length; i++) { for (const b of n.bumpers) if (Math.hypot(b.x - L[i].x, b.y - L[i].y) < b.r + .27) console.log(n.id, 'sur un bumper', i, L[i]); if ((L[i].g ?? -1) < 0) for (const m of n.murs) if ((m.g ?? -1) < 0) { const [a, c, d, e] = m.p, q = Math.max(0, Math.min(1, ((L[i].x - a) * (d - a) + (L[i].y - c) * (e - c)) / ((d - a) ** 2 + (e - c) ** 2))), z = Math.hypot(a + (d - a) * q - L[i].x, c + (e - c) * q - L[i].y); if (z < .4) console.log(n.id, 'sur un mur', z.toFixed(2), JSON.stringify(L[i])) } if (L[i].y > 13.1 || L[i].y < 1.9) console.log(n.id, 'hauteur', L[i]); if (L[i].x < -4.75 || L[i].x > 4.75) console.log(n.id, 'hors cadre', i, L[i]); for (let j = 0; j < i; j++) if ((L[i].g ?? -1) === (L[j].g ?? -1)) { const d = Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y); if (d < .57 && L[i].b == null && L[j].b == null) console.log(n.id, 'trop proches', d.toFixed(2), L[j], L[i]) } } }
writeFileSync(new URL('../src/niveaux.json', import.meta.url), '[\n' + P.map(n => JSON.stringify(n)).join(',\n') + '\n]\n');
for (const n of P) console.log(n.id, n.cibles.length, 'cibles', n.cibles.filter(c => c.k === 'or').length, 'dorées');
