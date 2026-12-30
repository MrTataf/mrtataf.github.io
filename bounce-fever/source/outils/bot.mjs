// Joueurs automatiques : ils utilisent exactement les mêmes commandes que le joueur (angle entier, instant du tir, Fever).
import { Partie, AMAX } from '../src/partie.js';
export const alea = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
export const finir = p => { while (p.vol) { p.tic(); p.ev.length = 0 } return p };
export const valeur = (p, q) => (p.ors - q.ors) * 12 + q.combo * .7 + (q.billes - p.billes + 1) * 9 + (q.fini === 'gagne' ? 80 + q.billes * 6 : 0) + (q.jauge - p.jauge) * .05 + [...q.decl].filter(x => x >= 0).length * 12;
export function essai(p, a, fever) { const q = p.clone(); q.tirer(a, fever); return finir(q) }
// n : tirs imaginés avant de choisir ; flou : erreur de visée en vingtièmes de degré ; attente : pas entre deux tirs
export function partie(niv, perso, { n = 30, flou = 0, g = 1, attente = 240 } = {}) {
  const r = alea(g), p = new Partie(niv, { perso }), stats = [];
  while (!p.fini) { for (let k = 0; k < attente; k++) p.tic(); const f = p.jauge >= 100; let m = null, mv = -1; for (let k = 0; k < n; k++) { const a = Math.round((r() * 2 - 1) * 1500), v = valeur(p, essai(p, a, f)); if (v > mv) { mv = v; m = a } } const j = m + Math.round((r() + r() - 1) * flou); p.tirer(j, f); finir(p); stats.push([p.combo, p.fever]); p.ev.length = 0 }
  return { p, stats };
}
