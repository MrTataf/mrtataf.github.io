// node outils/equilibrer.mjs [ids] : règle le nombre de billes et les étoiles d'après des joueurs simulés → outils/reglages.json
import { readFileSync, writeFileSync } from 'node:fs'; import { execSync } from 'node:child_process'; import { partie } from './bot.mjs';
const u = f => new URL(f, import.meta.url), lire = f => JSON.parse(readFileSync(u(f))), N = lire('../src/niveaux.json'), R = lire('reglages.json'), F = process.argv.slice(2), J = N.filter(n => n.monde === 'jardin');
for (const n of J) {
  if (n.id === 'fleur' || F.length && !F.includes(n.id)) continue; const i = J.indexOf(n), but = .88 - i / 19 * .36; let b = 10, best = null; const essai = q => { let g = 0; for (let k = 1; k <= 36; k++) g += partie({ ...n, billes: q }, 'spark', { n: 3, flou: 60, g: k * 13 }).p.fini === 'gagne'; return g / 36 }; const vu = {};
  for (let t = 0; t < 6; t++) { if (vu[b] != null) break; const g = vu[b] = essai(b); if (!best || Math.abs(g - but) < Math.abs(best[1] - but)) best = [b, g]; b = Math.max(8, Math.min(12, b + (g < but ? 1 : -1))) }
  n.billes = best[0]; const S = [], C = [], B = []; for (let k = 1; k <= 40; k++) { const { p } = partie(n, ['spark', 'nova', 'duo'][k % 3], { n: 8, flou: 30, g: k * 7 }); C.push(p.maxCombo); if (p.fini === 'gagne') { S.push(p.score); B.push(p.billes) } } const q = (L, x) => L.sort((a, b) => a - b)[Math.min(L.length - 1, L.length * x | 0)] || 0;
  const second = i % 3 === 1 ? { t: 'combo', v: Math.max(8, q(C, .7)) } : i % 3 === 2 ? { t: 'billes', v: Math.max(2, Math.min(5, q(B, .65))) } : { t: 'fever', v: 1 }; R[n.id] = { billes: n.billes, score: Math.max(40000, Math.round(q(S, .55) / 10000) * 10000), second }; console.log(n.id.padEnd(12), JSON.stringify(vu), 'voulu', but.toFixed(2), '→', JSON.stringify(R[n.id]), 'moyen gagne', S.length / 40);
}
writeFileSync(u('reglages.json'), JSON.stringify(R, null, 1)); execSync('node ' + u('dessiner.mjs').pathname);
