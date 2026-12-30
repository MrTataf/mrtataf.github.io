// Joueurs simulés. Le débutant regarde quelques angles au hasard et tremble ; l'habitué cherche une cible rouge et tremble peu.
import { AMAX } from '../src/moteur.js';
export function viser(M, al, niveau) {
  const n = niveau ? 26 : 5, tremble = niveau ? 14 : 60; let m = -1e9, r = 0; for (let k = 0; k < n; k++) { const a = Math.round((al.n() * 2 - 1) * AMAX * .85), P = M.prevoir(a, 1), [x, y] = P.at(-1); let s = al.n() * 2; for (const e of M.E) if (e.vif && !e.solide && !e.sens && M.touchable(e)) { const d = Math.sqrt((e.x - x) ** 2 + (e.y - y) ** 2); if (d < e.eng + .4) s += e.or ? 9 : 2; else if (e.or) s += 3 / (1 + d) } else if (e.vif && e.k === 'levier' && !M.leviers[e.id] && Math.abs(e.x - x) < .7 && Math.abs(e.y - y) < .7) s += 8; if (s > m) { m = s; r = a } } return r + Math.round((al.n() * 2 - 1) * tremble);
}
export function jouerTableau(M, al, niveau) { while (!M.fini) { for (let k = al.e(200); k--;) M.tic(); M.tirer(viser(M, al, niveau)); while (M.vol) M.tic(); M.ev.length = 0 } return M }
