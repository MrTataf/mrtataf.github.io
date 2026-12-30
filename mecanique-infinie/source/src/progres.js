// Inventions, prix et commandes de l'atelier.
import { PIECES } from './pieces.js'; import { MATS } from './voies.js';
export const TECHS = [ // o : ce qui devient possible
  { id: 'laiton', prix: 60, o: ['laiton'] }, { id: 'meca', prix: 120, o: ['moulin', 'lames'] }, { id: 'table1', prix: 160, taille: 5 }, { id: 'haut1', prix: 220, h: 6, r: 'laiton' }, { id: 'eau', prix: 260, o: ['eau'], r: 'meca' }, { id: 'aig', prix: 380, o: ['aiguille', 'jonction'], r: 'laiton' }, { id: 'ent', prix: 520, o: ['entonnoir'], r: 'haut1' }, { id: 'verre', prix: 640, o: ['verre'], r: 'laiton' }, { id: 'vis', prix: 850, o: ['vis'], r: 'eau' },
  { id: 'tri', prix: 1000, o: ['trieur'], r: 'aig' }, { id: 'table2', prix: 1100, taille: 6.5, r: 'table1' }, { id: 'stock', prix: 1300, o: ['tour', 'sas'], r: 'aig' }, { id: 'haut2', prix: 1500, h: 9, r: 'haut1' }, { id: 'boucle', prix: 1700, o: ['boucle', 'accel'], r: 'haut2' }, { id: 'acier', prix: 2000, o: ['acier', 'b_acier'], r: 'verre' }, { id: 'teint', prix: 2200, o: ['teinture'], r: 'tri' }, { id: 'vap', prix: 2600, o: ['vapeur'], r: 'vis' }, { id: 'roue', prix: 3400, o: ['roue'], r: 'vap' }, { id: 'matiere', prix: 4200, o: ['b_gomme', 'b_lueur'], r: 'acier' }, { id: 'table3', prix: 5200, taille: 8, r: 'table2' }, { id: 'haut3', prix: 6500, h: 12, r: 'haut2' } ];
const BASE = ['godets', 'carillon', 'ressort', 'bois', 'b_verre'];
export const possible = (A, k) => A.libre || BASE.includes(k) || TECHS.some(q => A.techs.includes(q.id) && q.o?.includes(k));
export const hautMax = A => A.libre ? 12 : Math.max(4, ...TECHS.filter(q => q.h && A.techs.includes(q.id)).map(q => q.h));
export const taille = A => A.libre ? 9 : Math.max(4, ...TECHS.filter(q => q.taille && A.techs.includes(q.id)).map(q => q.taille));
export const prixBille = (A, m, g = 'verre') => A.libre ? 0 : Math.round(8 * 1.17 ** m.toutes().length * { verre: 1, acier: 2.2, gomme: 2.6, lueur: 4.5 }[g]);
export const prixRail = (A, mat, long) => A.libre ? 0 : Math.round(MATS[mat].prix * long * .8);
const DEBUT = [{ k: 'cycles', n: 2, g: 25 }, { k: 'billes', n: 3, g: 30 }, { k: 'piece', x: 'carillon', n: 1, g: 45 }, { k: 'billes', n: 6, g: 70 }];
export function commande(A, m) {
  if (A.nc < DEBUT.length) return { ...DEBUT[A.nc], f: 0 }; const me = m.mesure(120), base = Math.max(6, me.min), g = Math.round(Math.max(60, me.gain * 2.2) / 5) * 5, C = [], al = Math.random, der = A.dk;
  C.push({ k: 'cycles', n: Math.round(base * 3 / 5) * 5 + 10, g }); const cs = [...new Set(m.toutes().filter(b => b.g === 'verre').map(b => b.c))]; if (cs.length) { const x = cs[al() * cs.length | 0], part = m.toutes().filter(b => b.g === 'verre' && b.c === x).length / m.toutes().length; C.push({ k: 'couleur', x, n: Math.max(4, Math.round(base * 3 * part)), g }) }
  const P = [...new Set(m.pieces.filter(p => PIECES[p.t].bonus && p.t !== 'jonction').map(p => p.t))]; if (P.length) C.push({ k: 'passe', x: P[al() * P.length | 0], n: Math.max(5, Math.round(base * 1.5)), g });
  // cadence demandée : jamais au-delà de ce que les remontées de l'atelier peuvent fournir
  let cap = 0; for (const p of m.pieces) if (PIECES[p.t].cat === 'lift') cap += PIECES[p.t].cad[(p.n || 1) - 1] * m.ratio; if (me.min > 4 && me.min < cap * .8) C.push({ k: 'cadence', n: Math.max(6, Math.round(Math.min(cap * .85, me.min * 1.3))), g: g * 1.6 | 0 });
  const N = Object.keys(PIECES).filter(k => possible(A, k) && !m.pieces.some(p => p.t === k) && PIECES[k].cat !== 'force'); if (N.length) C.push({ k: 'piece', x: N[al() * N.length | 0], n: 1, g: g * 1.4 | 0 });
  const L = C.filter(c => c.k !== der); return { ...(L[al() * L.length | 0] || C[0]), f: 0 };
}
/** Avance une commande d'après un cycle réellement validé. */
export function suivre(c, e, m) { if (c.k === 'cycles') c.f++; else if (c.k === 'couleur') { if (e.g === 'verre' && e.c === c.x) c.f++ } else if (c.k === 'passe') { if (e.vus.some(i => m.piece(i)?.t === c.x)) c.f++ } }
export function constater(c, m) { if (c.k === 'billes') c.f = m.toutes().length; else if (c.k === 'piece') c.f = m.pieces.some(p => p.t === c.x) ? 1 : 0; else if (c.k === 'cadence') { const q = m.mesure(30); c.f = q.sur >= 30 ? Math.min(c.n, Math.round(q.min)) : 0 } return c.f >= c.n }
