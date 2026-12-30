// npm run valider : chaque tableau doit avoir une partie gagnante, rejouée à l'identique, jouable au doigt et sans être une loterie. Écrit src/preuves.json.
import { readFileSync, writeFileSync } from 'node:fs'; import { Partie, rejouer, VERSION_MOTEUR } from '../src/partie.js'; import { partie, essai, valeur, finir } from './bot.mjs';
const N = JSON.parse(readFileSync(new URL('../src/niveaux.json', import.meta.url))), P = { moteur: VERSION_MOTEUR }; let faute = 0;
// Tirs de référence choisis pour rester bons même visés de travers (± 0,25° et ± 1/10 s) : précision d'un doigt.
function solide(niv, perso) { const p = new Partie(niv, { perso }); while (!p.fini) { for (let k = 0; k < 240; k++) p.tic(); const f = p.jauge >= 100; let b = 0, bv = -1; const L = []; for (let a = -1440; a <= 1440; a += 18) L.push([valeur(p, essai(p, a, f)), a]); L.sort((x, y) => y[0] - x[0]); for (const [v, a] of L.slice(0, 14)) { let s = v; for (const d of [-5, 5]) s += valeur(p, essai(p, a + d, f)); if (s > bv) { bv = s; b = a } } p.tirer(b, f); finir(p) } return p }
for (const n of N) {
  const p = solide(n, 'spark'), r = rejouer(n, 'spark', p.coups), ok = p.fini === 'gagne' && r && r.score === p.score && r.fini === p.fini; let deb = 0, moy = 0, max = 0; for (let g = 1; g <= 40; g++) { deb += partie(n, 'spark', { n: 3, flou: 60, g }).p.fini === 'gagne'; moy += partie(n, 'spark', { n: 8, flou: 30, g }).p.fini === 'gagne' }
  P[n.id] = { perso: 'spark', coups: p.coups, score: p.score, billes: p.billes }; const bon = ok && deb >= 10 && moy > deb - 3; if (!bon) faute++; console.log(bon ? 'OK  ' : 'NON ', n.id, `référence ${p.n} tirs, ${p.score} pts, ${p.billes} billes`, `débutant ${deb / .4 | 0} %, moyen ${moy / .4 | 0} %`);
}
writeFileSync(new URL('../src/preuves.json', import.meta.url), JSON.stringify(P)); process.exit(faute ? 1 : 0);
