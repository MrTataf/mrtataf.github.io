// « ÉCHO du jour » : tirage déterministe parmi des salles dont la solution a été vérifiée. Même code sur le téléphone et sur le serveur.
import { RESERVE } from './reserve.js'; import { decode, code } from './moteur.js';
export const jourActuel = (ms = Date.now()) => Math.floor((ms + 36e5) / 864e5); // change à minuit, heure française d'hiver
const FL = { '<': '>', '>': '<' }, DX_ = [0, 3, 2, 1];
export function miroir(L) { return { ...L, map: L.map.map(r => [...r].reverse().map(c => FL[c] || c).join('')), r: [L.r[0], L.r[1], code(decode(L.r[2]).map(b => b.map(a => a < 4 ? DX_[a] : a)))] } }
export function salleDuJour(j) { const n = RESERVE.length, tour = Math.floor(j / n), i = (j * 7 + tour * 3) % n; let L = RESERVE[n % 7 ? i : j % n]; if (tour % 2) L = miroir(L); return { L: { ...L, id: 'jour' }, m: (j * 3 + 1) % 9 } }
