// Les niveaux. Unité : 1 = un domino de haut. Plateau de 10 sur 13, sol à y = 0.
// fixe : la machine déjà en place ; inv : ce que reçoit le joueur ; sol : construction de référence, rejouée par le vrai moteur ;
// eco : nombre de pièces pour la 2e étoile ; e3 : 3e étoile. Une pièce « posable » (domino, manette...) descend seule sur ce qu'il y a dessous.
const b = (t, x, y, o) => ({ t, x, y, ...o }), P = (x, y, a = 0, l = 3) => b('planche', x, y, { a, l });
const dom = (x0, x1, y, pas = .55, t = 'domino') => { const o = []; for (let x = x0; x <= x1 + .001; x += pas) o.push(b(t, Math.round(x * 1000) / 1000, y)); return o };
const go = { tenue: 1 };
export const NIVEAUX = [
  /* ===== 1. L'Atelier ===== */
  { id: '1-1', zones: [[4.5, 5.5, 9, 9.5]], fixe: [b('bille', 1.2, 11.8, go), P(2.2, 10.6, -20), P(3, 5, -20), b('cloche', 5.75, 3.7), b('etoile', 4.25, 6.3)],
    inv: [['planche', 1, { l: 3 }]], sol: [P(6.5, 7.75, 20)], eco: 1, e3: 'etoile' },
  { id: '1-2', zones: [[3.8, 9, 7.6, 10.5]], fixe: [b('bille', 1, 12, go), P(1.8, 10.9, -25, 2.4), P(5.4, 9, 0, 7.6), ...dom(4, 4.6, 9.5), ...dom(6.2, 7.4, 9.5), b('manette', 8, 9.3, { s: 1, e: 'a' }), b('bille', 8.9, 7.6, { tenue: 'a' }), P(7.9, 6.2, 18, 3), P(3.2, 4.4, -12, 3.4), b('cloche', 6.3, 3)],
    inv: [['domino', 2]], sol: [b('domino', 5.1, 9.6), b('domino', 5.65, 9.6)], plus: [[b('domino', 5.5, 9.6)]], eco: 1, e3: { dominos: 7 } },
  { id: '1-3', zones: [[.6, 0, 4, 2], [5.2, 0, 9.4, 2]], fixe: [b('bille', 1.5, 11, go), P(4.6, 1.3, 90, 2.6), b('cloche', 8.8, 5), b('etoile', 4.6, 3.6)],
    inv: [['ressort', 2]], sol: [b('ressort', 1.5, 1.5, { a: -30 })], eco: 1, e3: 'etoile' },
  { id: '1-4', zones: [[3, 6.5, 9.5, 10.5]], fixe: [b('lourde', 1.2, 12, go), P(2.1, 10.8, -20), b('bascule', 5.4, 1.6, { s: 1 }), b('bille', 3.95, 1.5, { c: 'bleu' }), b('panier', 9, 4.5, { c: 'bleu' }), b('etoile', 6.8, 6)],
    inv: [['planche', 2, { l: 3 }]], sol: [P(3.75, 9.5, 20)], eco: 1, e3: 'etoile' },
  { id: '1-5', zones: [[3, 8.5, 9, 10.5]], fixe: [b('bille', 1, 12, go), P(1.8, 10.9, -25, 2.4), P(3.6, 9, 0, 1.6), P(4.8, 8.3, 0, .9), P(6, 9, 0, 1.6), P(7.2, 8.3, 0, .9), P(8.2, 9, 0, 1.2), P(8, 5.5, 18, 3.6), ...dom(1.5, 5, 4, .55), P(3, 3.4, 0, 5), b('cible', .9, 4), b('etoile', 9.5, 7.2)],
    inv: [['cube', 2], ['planche', 1, { l: 3 }]], sol: [b('cube', 4.8, 9), b('cube', 7.2, 9)], plus: [[P(5.5, 9.75, -15)]], eco: 1, e3: 'etoile' },
  { id: '1-6', zones: [[1, 5.6, 9, 9.6]], fixe: [b('oeuf', 1, 12, go), P(1.6, 11.3, -12, 2), P(3.9, 10.4, 12, 2.6), P(7.2, 4.6, 0, 2.4), b('panier', 7.2, 5.2), b('etoile', 5.6, 7.4)],
    inv: [['planche', 3, { l: 3 }]], sol: [P(1.75, 9.25, -12.5), P(4.25, 7.5, -20)], eco: 2, e3: 'etoile' },
  { id: '1-7', zones: [[.8, 6, 5, 11.4]], fixe: [b('bille', 1, 12.4, go), b('cloche', 8.8, 5), b('etoile', 6.6, 6.6)],
    inv: [['courbe', 1], ['planche', 1, { l: 3 }]], sol: [b('courbe', 1.75, 8.5, { a: 20, s: 1 })], eco: 1, e3: 'etoile' },
  { id: '1-8', zones: [[.8, 2, 9.2, 7.6]], fixe: [b('bille', 1, 12, go), P(2.4, 10.8, -20, 4), b('cloche', 8.4, 5.6), b('cloche', 1.3, 3.8), b('etoile', 5, 3.7)],
    inv: [['planche', 3, { l: 3 }]], sol: [P(6.6, 3.6, 10), P(3.6, 2.9, 8)], eco: 2, e3: 'etoile' },
  { id: '1-9', zones: [[2, 5, 9.2, 8.4]], fixe: [b('bille', 1, 12.2, go), P(1.8, 11.2, -22, 2.4), P(5, 9.6, 0, 6), ...dom(4, 7, 10), b('bille', 7.75, 9.96), P(3.56, 4.6, 0, 3.12), b('grand', 4.7, 5.5), b('grand', 2.6, 5.5), b('bille', 2.08, 4.96, { c: 'bleu' }), b('panier', 1, .5, { c: 'bleu' })],
    inv: [['planche', 2, { l: 3 }], ['grand', 1]], sol: [P(7.6, 7, 20), b('grand', 3.65, 5.5)], plus: [[P(7.6, 7, 20)]], eco: 1, e3: { dominos: 9 } },
  { id: '1-10', h: 16, zones: [[.8, 12, 4.4, 14.6], [5.5, 8, 9.2, 10.6]], fixe: [b('bille', .9, 15.4, go), P(6, 11.9, 0, 6.4), ...dom(5, 7.75, 12.5), b('manette', 8.4, 12.2, { e: 'a' }), b('lourde', 9.3, 11, { tenue: 'a' }), P(2.95, 12.2, 90, .5), b('bascule', 3.5, 6.2, { s: 1 }), b('bille', 2.05, 6.1, { c: 'bleu' }), P(8.45, 3.9, 15), P(4.2, 2.6, 0, 5), ...dom(2.5, 6, 3.2, .5), b('manette', 2, 2.9, { s: -1, e: 'b' }), b('fusee', 2.6, .6, { r: 'b' }), b('fusee', 4.2, .6, { r: 'b' }), b('fusee', 5.8, .6, { r: 'b' }), b('etoile', 5, 10.3)],
    inv: [['planche', 3, { l: 3 }], ['courbe', 1]], sol: [P(1.5, 13.5, -15), P(8, 9.75, 25)], plus: [[P(1.5, 13.5, -15)]], eco: 1, e3: 'etoile' },
  /* ===== 2. L'Horlogerie ===== */
  { id: '2-1', zones: [[3, 5, 7.5, 9.5]], fixe: [b('lourde', 2.6, 12, go), b('moulin', 2.2, 8.5), b('cadran', 6.2, 8.5, { e: 'a' }), b('bille', 8.6, 7.4, { tenue: 'a', c: 'bleu' }), P(7.8, 6, 18), P(3.4, 4, -15, 3.4), b('panier', 5.9, .5, { c: 'bleu' })],
    inv: [['roue', 1], ['petit', 3]], sol: [b('roue', 3.7, 8.5), b('petit', 5.2, 8.5)], eco: 2, e3: { sans: 'roue' }, plus: [[b('petit', 3.2, 8.5), b('petit', 4.2, 8.5), b('petit', 5.2, 8.5)]] },
  { id: '2-2', zones: [[2.4, 3.6, 7, 8.4]], fixe: [b('moteur', 2, 6, { s: 1 }), b('moulin', 7, 6), b('bille', 7, 11, { tenue: 1 }), b('panier', 4.6, .5), b('etoile', 5.4, 4)],
    inv: [['roue', 2], ['petit', 4]], sol: [b('roue', 3.5, 6), b('petit', 5, 6), b('petit', 6, 6)], eco: 3, e3: 'etoile' },
  { id: '2-3', zones: [[2, 6.5, 8, 11]], fixe: [b('bille', 1, 12, go), P(1.9, 10.9, -20), P(7.9, 4.6, 0, 2.2), b('bille', 7.3, 4.96, { c: 'bleu' }), P(8.1, 5.9, 0, 2), b('panier', 9.2, .5, { c: 'bleu' })],
    inv: [['pendule', 1], ['planche', 1, { l: 3 }]], sol: [b('pendule', 6, 7)], eco: 1, e3: { vite: 8 } },
  { id: '2-4', zones: [[.8, 0, 7, 2.6]], fixe: [b('bille', 1.4, 12, go), P(2.4, 10.8, -20), b('marteau', 3.4, 8, { s: 1, r: 'a' }), b('bille', 3.9, 6), P(3.2, 5.55, 0, 2), b('gong', 9.1, 4.4)],
    inv: [['bouton', 1, { e: 'a' }], ['planche', 1, { l: 3 }]], sol: [P(6.9, 1.5, 15), b('bouton', 4, .13, { e: 'a' })], eco: 2, e3: { vite: 8.5 } },
  { id: '2-5', zones: [[1, 1, 9, 5]], fixe: [b('bille', 1, 12, go), P(1.8, 11, -20, 2.4), b('bouton', 3.93, 9.8, { e: 'a', a: -6 }), P(4.6, 9.5, -6, 3.6), P(8.2, 8, 12, 3.2), P(4.4, 7, 0, 1.6), b('trappe', 6, 7, { s: 1, r: 'b' }), b('cloche', 6.3, 5.4)],
    inv: [['minuterie', 1, { r: 'a', e: 'b', d: 1 }], ['minuterie', 1, { r: 'a', e: 'b', d: 2 }], ['minuterie', 1, { r: 'a', e: 'b', d: 4 }]], sol: [b('minuterie', 3, 3, { r: 'a', e: 'b', d: 2 })], eco: 1, e3: { vite: 9 } },
  { id: '2-6', zones: [[1, 1, 4.4, 11.5], [1, 8, 9, 11.5]], fixe: [b('moteur', 1.5, 1.5, { s: 1 }), b('cadran', 8.5, 10.5, { e: 'a' }), P(7, 6, 14, 5), b('bille', 8.7, 8, { tenue: 'a' }), b('cloche', 3, 4.6)],
    inv: [['roue', 7], ['petit', 4]], sol: [b('roue', 1.5, 3), b('roue', 1.5, 5), b('roue', 1.5, 7), b('roue', 1.5, 9), b('roue', 3.4, 9.6), b('roue', 5.4, 9.6), b('petit', 6.9, 9.8), b('petit', 7.7, 10.2)], plus: [[[1.657, 2.992], [1.866, 4.981], [2.075, 6.97], [2.284, 8.959], [4.284, 8.959], [6.163, 8.275], [7.066, 10.059]].map(([x, y]) => b('roue', x, y))], eco: 7, e3: { sans: 'petit' } },
  { id: '2-7', zones: [[2.4, 8, 7, 10]], fixe: [b('lourde', 1, 12, go), P(1.5, 7.75, -28, 2.4), b('pendule', 3.4, 9), b('pendule', 4.12, 9), b('pendule', 6.28, 9), P(7.35, 6.6, 0, 1), b('bille', 7.05, 6.96, { c: 'bleu' }), P(7.7, 4.4, 14, 4), b('panier', 4, .5, { c: 'bleu' })],
    inv: [['pendule', 2], ['planche', 1, { l: 3 }]], sol: [b('pendule', 4.84, 9), b('pendule', 5.56, 9)], eco: 2, e3: { vite: 9.6 } },
  { id: '2-8', zones: [[1, 6.8, 9, 11]], fixe: [b('lourde', 8.8, 12, go), P(7.9, 10.9, 18, 2.4), b('poulie', 4, 6, { s: 1 }), b('bouton', 5.5, 5.34, { a: 180, e: 'a' }), b('coffre', 8.3, 3, { r: 'a' }), P(8.3, 2.4, 0, 2.2)],
    inv: [['planche', 2, { l: 3 }]], sol: [P(5.5, 7.25, 15)], eco: 1, e3: { vite: 4.3 } },
  { id: '2-9', h: 16, zones: [[3.2, 11.4, 6.5, 14], [3.5, 6, 8, 9.2], [2, 0, 7, 2]], fixe: [b('lourde', 1.1, 15.3, go), b('moulin', 1.7, 12.5), b('cadran', 5.7, 12.5, { e: 'a' }), b('bille', 2, 9.9, { tenue: 'a' }), P(2.9, 8.9, -20), P(7.9, 4.6, 0, 2.2), b('bille', 7.3, 4.96, { c: 'bleu' }), P(8.1, 5.9, 0, 2), P(8.2, 2.8, 16, 3), P(1.2, .4, 90, .8), b('marteau', 6.8, 11, { s: 1, r: 'b' }), b('gong', 8.8, 10.6)],
    inv: [['roue', 1], ['petit', 1], ['pendule', 1], ['bouton', 1, { e: 'b' }]], sol: [b('roue', 3.2, 12.5), b('petit', 4.7, 12.5), b('pendule', 6.4, 7.1), b('bouton', 5.2, .13, { e: 'b' })], plus: [[b('roue', 3.2, 12.5), b('petit', 4.7, 12.5), b('bouton', 5.2, .13, { e: 'b' })]], eco: 3, e3: { vite: 14 } },
  { id: '2-10', h: 16, zones: [[3.4, 12.6, 7.4, 14], [4.5, 9.5, 8.5, 11.5], [2, 1, 6.6, 4.4]], fixe: [b('bille', .9, 15.5, go), P(1.8, 14.5, -20, 2.4), P(5.7, 12.6, 0, 6), b('domino', 3.9, 13), ...dom(5.6, 7.25, 13.1), b('manette', 7.9, 12.9, { e: 'a' }), b('moteur', 8.6, 10.5, { r: 'a', s: 1 }), b('cadran', 4.6, 10.5, { e: 'b' }), b('marteau', 2.7, 10, { s: 1, r: 'b' }), P(2.7, 7.6, 0, 1.8), b('bille', 3.2, 7.96), P(8.5, 4.6, 14), b('bouton', .85, .13, { e: 'c' }), b('fusee', 2.8, .6, { r: 'c' }), b('fusee', 4.4, .6, { r: 'c' }), b('fusee', 6, .6, { r: 'c' }), b('fusee', 7.6, .6, { r: 'c' })],
    inv: [['domino', 2], ['roue', 1], ['petit', 2], ['planche', 1, { l: 3 }]], sol: [b('domino', 4.45, 13.1), b('domino', 5, 13.1), b('roue', 7.1, 10.5), b('petit', 5.6, 10.5), P(4.9, 2.9, 12)], plus: [[b('domino', 4.75, 13.1), b('roue', 7.1, 10.5), b('petit', 5.6, 10.5), P(4.9, 2.9, 12)]], eco: 4, e3: { dominos: 6 } },
];
let fait = 0;
export function prepare(M) { if (fait) return NIVEAUX; fait = 1; for (const n of NIVEAUX) { for (const p of n.fixe) if (M.T[p.t].pose) M.descendre(p, n.fixe); for (const L of [n.sol, ...(n.plus || [])]) L.forEach((p, i) => { if (M.T[p.t].pose) M.descendre(p, [...n.fixe, ...L.slice(0, i)]); M.accrocher(p, [...n.fixe, ...L.slice(0, i)]) }) } return NIVEAUX }
