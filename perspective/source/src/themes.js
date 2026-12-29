// Une palette par monde. Chaque monde glisse d'une lumière (a) à une autre (b) au fil de ses dix niveaux.
import { mel, hex } from './geo.js';
const T = [
  { // I. L'Éveil : blanc et or, l'aube qui monte
    encre: '#4a3d52', clair: '#fffaf0', coupole: 'dome', joint: .35, nuages: 1, poussiere: 0xffe9b0, monument: 'soleil',
    pierre: 0xfbf4e8, dalle: 0xfff8ec, cote: 0xead9c4, filet: 0xd9b26a, or: 0xe9b64c, toit: 0x5f86ad, toit2: 0x6f97bd, creux: 0x7d7691, lum: 0xffd98a, mosaique: 0x8fb4d0, mob: 0xa9c6dc, mobCote: 0x7ea3c2, accent: 0xd98a6a, bois: 0x8a6a54, tissu: 0xc65a4a, eau: 0x8fd0dc,
    feuille: [0x8aa586, 0xa9bd92, 0xc9d3a6], fleur: [0xf2c3b0, 0xf6dfa0, 0xffffff], roc: [0xd9c7b6, 0xa89bb0], herbe: 0xbcc79a,
    a: { ciel: [0x7f9cc4, 0xe9c9c0, 0xfbe6cc], brume: 0xf3dccb, soleil: 0xfff1cf, cs: 0x4c3a28, amb: [0xd9c3b4, 0xa9acc8, 0xc9c2c2, 0x8f7f94, 0xbfb0bd, 0xb3a9c2], sx: .3 },
    b: { ciel: [0x5fa3d6, 0xbfe0ee, 0xfdf3dc], brume: 0xe8efee, soleil: 0xfffbe8, cs: 0x443828, amb: [0xdccdb8, 0xa3b6d3, 0xc6c9cc, 0x9a94a4, 0xbcbdca, 0xaeb4cc], sx: -.25 } },
  { // II. Les jardins suspendus : vert d'eau, corail, brume de matin
    encre: '#1f4a45', clair: '#fdfbef', coupole: 'pointe', joint: .45, nuages: .8, poussiere: 0xffd3dc, monument: 'arche', jardin: 1,
    pierre: 0xf3eedc, dalle: 0xf7f2df, cote: 0xcfd3ba, filet: 0x6fae92, or: 0xe2ad4a, toit: 0x3f9484, toit2: 0x56a894, creux: 0x4f6a68, lum: 0xffe19a, mosaique: 0x5fb59d, mob: 0xf0a892, mobCote: 0xd67f6e, accent: 0xe07f74, bois: 0x7a5a48, tissu: 0xe07f74, eau: 0x63c3c4,
    feuille: [0x3f8f63, 0x6fb56a, 0xa8d07c], fleur: [0xf7a3b4, 0xffffff, 0xffcf6b, 0xe86f7c], roc: [0xa99a84, 0x6d7a80], herbe: 0x7dbb68,
    a: { ciel: [0x4fa7a8, 0xaedcc6, 0xfdf0cf], brume: 0xd8ecd6, soleil: 0xfff6d2, cs: 0x443d24, amb: [0xd5cfae, 0x93b9b6, 0xc2c9b2, 0x7d9a90, 0xb0bfae, 0x9fbcb8], sx: -.3 },
    b: { ciel: [0x4d7fb0, 0xf0b9b4, 0xffe0b8], brume: 0xf4cfc0, soleil: 0xffe3b0, cs: 0x4e3623, amb: [0xe0bfa4, 0x9aa2c0, 0xc6bdb4, 0x8a8098, 0xc2abab, 0xa9a4bf], sx: .28 } },
  { // III. La cité des sables : ocre et turquoise, du plein soleil au crépuscule
    encre: '#5a2a34', clair: '#fff3dc', coupole: 'bulbe', joint: 1, nuages: .55, poussiere: 0xffdf9a, monument: 'pyramide', sable: 1,
    pierre: 0xf0cd96, dalle: 0xf7daa6, cote: 0xdba56c, filet: 0x2f9c98, or: 0xf0b13e, toit: 0x2b9a98, toit2: 0x47b3ab, creux: 0x6a3a4a, lum: 0xffd27a, mosaique: 0x35aaa4, mob: 0x7fcfc4, mobCote: 0x3f9f9c, accent: 0x2f9c98, bois: 0x8a5f43, tissu: 0xb8423e, eau: 0x4fc0bd,
    feuille: [0x5f9250, 0x8fb45c, 0xb9cc77], fleur: [0xd9683f, 0xf7c65b, 0xfff0d0], roc: [0xc98f5e, 0x8f5a58], herbe: 0xc9a868,
    a: { ciel: [0x2f93b8, 0xa9dcd0, 0xfbe3b4], brume: 0xf3dcb2, soleil: 0xfffbe2, cs: 0x483b22, amb: [0xe2c298, 0xa58fa6, 0xc4b6a0, 0x9a6f68, 0xc09f98, 0xa9929f], sx: .32 },
    b: { ciel: [0x3a2a66, 0xd9606a, 0xf9b46a], brume: 0xe2806a, soleil: 0xffd08a, cs: 0x5c3420, amb: [0xe8a98c, 0x7a6fa8, 0xb299a8, 0x7d4f74, 0xb0809a, 0x8f78a6], sx: -.3 } },
];
export const NB = T.length;
export function theme(m, t = 0) { const o = T[m], r = { ...o, m, t }; for (const k in o) if (typeof o[k] === 'number' && o[k] > 255) r[k] = hex(o[k]); for (const k of ['feuille', 'fleur', 'roc']) r[k] = o[k].map(hex);
  r.ciel = o.a.ciel.map((c, i) => mel(c, o.b.ciel[i], t)); r.brume = mel(o.a.brume, o.b.brume, t); r.soleil = mel(o.a.soleil, o.b.soleil, t); r.cs = mel(o.a.cs, o.b.cs, t); r.amb = o.a.amb.map((c, i) => mel(c, o.b.amb[i], t)); r.haut = r.ciel[0][0] * .3 + r.ciel[0][1] * .59 + r.ciel[0][2] * .11 < .44 ? o.clair : o.encre; r.sx = o.a.sx + (o.b.sx - o.a.sx) * t; return r }
