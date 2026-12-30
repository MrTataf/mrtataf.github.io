// npm run dessiner : construit src/niveaux.json (format 1). Chaque tableau est dessiné avec des formes, puis enregistré comme de simples données.
import { writeFileSync } from 'node:fs';
const T = Math.PI * 2, R = v => Math.round(v * 1000) / 1000;
class Plan {
  constructor(o) { Object.assign(this, { format: 1, cibles: [], murs: [], groupes: [], bumpers: [], ressorts: [], deco: [], portails: [], anneaux: [], aimants: [] }, o) }
  c(k, x, y, p = {}) { this.cibles.push({ k, x: R(x), y: R(y), ...p, ...(p.b != null ? { b: R(p.b) } : {}) }); return this.cibles.length - 1 }
  sym(k, x, y, p = {}) { this.c(k, -x, y, { ...p, ...(p.b != null ? { b: -p.b } : {}) }); return this.c(k, x, y, p) }
  mur(L, p = {}) { for (let i = 0; i + 3 < L.length; i += 2) this.murs.push({ p: L.slice(i, i + 4).map(R), ...p }) }
  arc(cx, cy, r, a, b, n, p) { const L = []; for (let i = 0; i <= n; i++) L.push(cx + r * Math.cos(a + (b - a) * i / n), cy + r * Math.sin(a + (b - a) * i / n)); this.mur(L, p) }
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
// Contrôle : aucune cible collée à une autre, aucune fente où une bille se coincerait
for (const n of P) { const L = n.cibles; for (let i = 0; i < L.length; i++) { if (L[i].x < -4.75 || L[i].x > 4.75) console.log(n.id, 'hors cadre', i, L[i]); for (let j = 0; j < i; j++) if ((L[i].g ?? -1) === (L[j].g ?? -1)) { const d = Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y); if (d < .57 && L[i].b == null && L[j].b == null) console.log(n.id, 'trop proches', d.toFixed(2), L[j], L[i]) } } }
writeFileSync(new URL('../src/niveaux.json', import.meta.url), '[\n' + P.map(n => JSON.stringify(n)).join(',\n') + '\n]\n');
for (const n of P) console.log(n.id, n.cibles.length, 'cibles', n.cibles.filter(c => c.k === 'or').length, 'dorées');
