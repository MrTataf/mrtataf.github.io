// Boîte 3 : le cylindre oublié. Un labyrinthe gravé sur quatre anneaux couplés, un dessin violet, une longue-vue.
import { TAU, enroule } from '../moteur.js'; const P8 = TAU / 8, PI = Math.PI; export const TOURS3 = 4, FIN3 = TOURS3 * TAU;
// g : sillon vers la gauche, d : vers la droite, r : sillon qui tourne entre la case i et la case i+1 (trouvé et prouvé par outils/labyrinthe.mjs)
export const ANNEAUX = [{ g: [0, 0, 1, 0, 0, 0, 0, 1], d: [0, 0, 1, 0, 1, 0, 0, 0], r: [1, 1, 0, 1, 0, 1, 0, 0] }, { g: [0, 0, 0, 1, 0, 1, 0, 0], d: [0, 0, 0, 1, 0, 0, 1, 0], r: [1, 0, 1, 1, 0, 1, 1, 1] }, { g: [0, 0, 1, 0, 0, 1, 0, 0], d: [0, 0, 0, 1, 1, 0, 0, 0], r: [1, 0, 1, 0, 1, 1, 1, 1] }, { g: [0, 0, 0, 0, 0, 0, 1, 1], d: [1, 0, 0, 1, 0, 0, 0, 0], r: [1, 0, 0, 0, 1, 0, 1, 1] }];
export const CIBLE = [P8, 5 * P8]; // alignement du dessin violet
const mod8 = n => ((n % 8) + 8) % 8, angle = (p, k) => (k % 2 ? p.v.gA : p.v.gB) * (k > 2 ? -1 : 1), cel = (p, k) => mod8(Math.round(-angle(p, k) / P8)), ouvre = (p, k, c) => k === 0 || k === 5 || !!ANNEAUX[k - 1][c][cel(p, k)];
const limAnneau = q => (p, v) => { const x = p.v.curseur, k = Math.round(x); if (Math.abs(x - k) > .03) { const c = Math.round(v / P8) * P8; return [c, c] } if (k < 1 || k > 4 || (k % 2 ? 0 : 1) !== q) return [-Infinity, Infinity];
  const s = k > 2 ? -1 : 1, r = ANNEAUX[k - 1].r, u = -v * s / P8, lo = Math.floor(u + .01), hi = Math.ceil(u - .01); let a = lo, b = hi, n = 0; while (r[mod8(a - 1)] && n++ < 8) a--; n = 0; while (r[mod8(b)] && n++ < 8) b++; const E = [-a * P8 * s, -b * P8 * s]; return [Math.min(...E), Math.max(...E)] };
const rem = (...K) => ({ de: 'remonte', courbe: K.map(([t, v]) => [t * TAU, v]) }), gr = q => ({ t: 'tourne', boucle: true, cran: P8, si: { '@sangles': 1 }, fige: { '@etoile': 1 }, limite: limAnneau(q), son: 'anneau', vue: 'avant' });
const sg = { t: 'tourne', bout: [0, .02, .21], min: 0, max: 1, aimant: [0, 1], attire: .3, fige: { '@sangles': 1 }, son: 'laiton', vue: 'avant' };
export default {
  id: 'b3', vues: ['avant', 'gauche', 'droite', 'dessous'],
  pieces: {
    boucleG: sg, boucleD: { ...sg }, sangles: { t: 'tourne', min: 0, max: 1, fixe: true },
    gA: { ...gr(0) }, gB: { ...gr(1) },
    n1: { t: 'tourne', lie: { de: 'gA', k: 1, tire: true }, son: 'anneau', vue: 'avant' }, n2: { t: 'tourne', lie: { de: 'gB', k: 1, tire: true }, son: 'anneau', vue: 'avant' }, n3: { t: 'tourne', lie: { de: 'gA', k: -1, tire: true }, son: 'anneau', vue: 'avant' }, n4: { t: 'tourne', lie: { de: 'gB', k: -1, tire: true }, son: 'anneau', vue: 'avant' },
    curseur: { t: 'glisse', min: 0, max: 5, cran: 1, si: { '@sangles': 1 }, fige: { '@bout': 1 }, son: 'laiton', vue: 'avant',
      limite: (p, x) => { const cale = q => Math.abs(enroule(p.v[q] - Math.round(p.v[q] / P8) * P8)) < .02; let a = Math.floor(x + .01), b = Math.ceil(x - .01); if (a === b) { const k = a; if (cale('gA') && cale('gB')) { if (k < 5 && ouvre(p, k, 'd') && ouvre(p, k + 1, 'g')) b = k + 1; if (k > 0 && ouvre(p, k, 'g') && ouvre(p, k - 1, 'd')) a = k - 1 } } return [a, b] } },
    capot: { t: 'tourne', min: 0, max: 1, fixe: true }, iris: { t: 'tourne', min: 0, max: 1, fixe: true }, lumiere: { t: 'tourne', min: 0, max: 1, fixe: true },
    remonte: { t: 'tourne', min: 0, max: FIN3, si: { '#remontoir': 'carre' }, fige: { '@longuevue': 1 }, aimant: FIN3, attire: .5, vif: true, son: 'ressortmonte', pas: TAU / 16, vue: 'gauche', ample: true, tourneVue: .3, pente: .24 },
    tirette: { t: 'glisse', min: 0, max: 1, aimant: [0, 1], attire: .3, son: 'bois', vue: 'dessous', ouvre: 'dessousT', secret: true },
    jambes: { lie: rem([.1, 0], [1.5, 1]) }, tube1: { lie: rem([1.2, 0], [2.4, 1]) }, tube2: { lie: rem([2, 0], [3.1, 1]) }, vise: { lie: rem([2.6, 0], [4, 1]) },
  },
  objets: { remontoir: { prise: { '@bout': 1 } }, oeil: { de: 'nulle part' }, fragment: { prise: { '@rayon': 1 } }, bande: { doc: true, prise: { tirette: [.6, 1] } } },
  places: { carre: { objets: ['remontoir'], si: { '@etoile': 1 }, vue: 'gauche' }, oculaire: { objets: ['oeil'], si: { '@longuevue': 1 }, vue: 'bout' } },
  actes: {
    sangles: { quand: { boucleG: 1, boucleD: 1 }, fais: [['sangles', 1, .1, .9]], sons: [[.1, 'cuir'], [.8, 'bois']], vue: 'avant' },
    bout: { quand: { curseur: 5 }, fais: [['capot', 1, .4, 1.2]], sons: [[0, 'verrou'], [.4, 'grince'], [1.5, 'clic']], vue: 'droite', film: 2 },
    etoile: { quand: { '@bout': 1, gA: CIBLE[0], gB: CIBLE[1] }, fais: [['iris', 1, .5, 1.4]], sons: [[0, 'verrou'], [.5, 'iris'], [1.8, 'clic']], vue: 'gauche', film: 2.2 },
    longuevue: { quand: { remonte: FIN3 }, sons: [[0, 'verrou'], [.2, 'cloche']], vue: 'large', film: 2.6, tension: 1 },
    rayon: { quand: { '#oeil': 'oculaire' }, fais: [['lumiere', 1, .5, 2.4]], sons: [[0, 'serrure'], [.6, 'cristal'], [2.6, 'cloche']], vue: 'projection', film: 7, tension: 2 },
    rendu: { quand: { '#fragment': 'sac' }, rend: ['oeil'] },
  },
  solution: [
    { id: 'sangles', vue: 'avant', fait: { '@sangles': 1 }, g: [['va', 'boucleG', 1], ['va', 'boucleD', 1]] },
    { id: 'curseur', vue: 'avant', fait: { '@bout': 1 }, g: [], dyn: 'labyrinthe' },
    { id: 'remontoir', vue: 'droite', fait: { '#remontoir': '!la' }, g: [['prend', 'remontoir']] },
    { id: 'dessin', vue: 'avant', encre: 2, fait: { '@etoile': 1 }, g: [['va', 'gA', CIBLE[0]], ['va', 'gB', CIBLE[1]]] },
    { id: 'carre', vue: 'gauche', fait: { '#remontoir': 'carre' }, g: [['pose', 'remontoir', 'carre']] },
    { id: 'remonte', vue: 'gauche', fait: { '@longuevue': 1 }, g: [['va', 'remonte', FIN3]] },
    { id: 'oculaire', vue: 'bout', fait: { '@rayon': 1 }, g: [['pose', 'oeil', 'oculaire']] },
    { id: 'fragment', vue: 'large', fait: { '#fragment': '!la' }, g: [['prend', 'fragment']] },
  ],
  fin: { '#fragment': 'sac' }, secret: 'bande', secretG: [['va', 'tirette', 1], ['prend', 'bande']],
  // plus court chemin du curseur depuis l'état réel : les indices suivent le joueur où qu'il soit
  labyrinthe(p) {
    const dep = [Math.round(p.v.curseur), mod8(Math.round(p.v.gA / P8)), mod8(Math.round(p.v.gB / P8))], cle = e => e.join(), P = new Map([[cle(dep), null]]); let F = [dep], but = null; const q = { v: {} };
    const pose = e => { q.v.curseur = e[0]; q.v.gA = e[1] * P8; q.v.gB = e[2] * P8 };
    while (F.length && !but) { const G = []; for (const e of F) { if (e[0] === 5) { but = e; break } pose(e); const V = []; if (e[0] < 5 && ouvre(q, e[0], 'd') && ouvre(q, e[0] + 1, 'g')) V.push([e[0] + 1, e[1], e[2]]); if (e[0] > 0 && ouvre(q, e[0], 'g') && ouvre(q, e[0] - 1, 'd')) V.push([e[0] - 1, e[1], e[2]]); for (const g of [0, 1]) { const v = e[g + 1] * P8, [a, b] = limAnneau(g)(q, v); for (const d of [1, -1]) if (v + d * P8 >= a - .01 && v + d * P8 <= b + .01) V.push(g ? [e[0], e[1], mod8(e[2] + d)] : [e[0], mod8(e[1] + d), e[2]]) } for (const n of V) if (!P.has(cle(n))) { P.set(cle(n), e); G.push(n) } } F = G }
    const C = []; for (let e = but; e; e = P.get(cle(e))) C.unshift(e); const g = []; for (let i = 1; i < C.length; i++) { const x = C[i], y = C[i - 1]; const pi = x[0] !== y[0] ? 'curseur' : x[1] !== y[1] ? 'gA' : 'gB', v = pi === 'curseur' ? x[0] : x[pi === 'gA' ? 1 : 2] * P8; g.push(['va', pi, v]) } return g },
};
