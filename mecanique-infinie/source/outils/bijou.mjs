// Cherche de belles machines : construit au hasard avec les vraies règles du jeu, fait tourner 4 minutes, garde la meilleure. node outils/bijou.mjs [dernière graine] [première graine]
import { writeFileSync } from 'node:fs'; import { Monde } from '../src/monde.js';
let g = 1; const h = () => { g = (g * 1664525 + 1013904223) >>> 0; return g / 4294967296 }, un = L => L[h() * L.length | 0];
const billes = (m, n) => { for (let i = 0; i < n; i++) m.ajouter(i % 9 === 4 ? 'acier' : i % 13 === 6 ? 'lueur' : 'verre', ['rouge', 'bleu', 'vert', 'ambre'][i % 4], i % 5) };
function grande() {
  const m = new Monde({ taille: 7.5, libre: true }), a = m.poser('vis', un([-2, -1, 0, 1, 2]), un([-2, -1, 0, 1, 2]), un([0, 2, 4, 6]), 0, { h: 9 }).piece, b = m.poser('roue', un([-3, 3, -2, 2, 0]), un([-4, 4, 5, -5, 3, -3]), un([0, 2, 4, 6]), 0, { h: 6 }).piece; if (!a || !b) return; m.poser('eau', un([-5.5, 5.5]), un([-5.5, 5.5]), un([0, 1, 2, 3])); m.poser('ressort', un([-5.5, 5.5]), un([-5.5, 5.5]), un([0, 1, 2, 3]));
  if (m.relier([a.id, 0], [b.id, 0], 'laiton').err || m.relier([b.id, 0], [a.id, 0], 'bois').err) return;
  const ins = (t, o) => { for (let k = 0; k < 14; k++) { const r = un(m.rails), v = m.voies.get('r' + r.id); if (v.len < 4) continue; const q = m.inserer(t, r, v.len * (.2 + h() * .6), o); if (q.piece) return q.piece } };
  let n = 0; for (const [t, o] of [['entonnoir'], ['boucle'], ['lames'], ['aiguille'], ['moulin'], ['carillon', { note: 2 }], ['tour', { cadence: 40 }], ['carillon', { note: 6 }]]) {
    const p = ins(t, o); if (p) n++; if (t === 'aiguille') { if (!p) return; const j = ins('jonction'); if (!j) return; n++; const s = m.libres('s').find(q => q.b[0] === p.id), e = m.libres('e').find(q => q.b[0] === j.id); if (!s || !e || m.relier(s.b, e.b, 'verre').err) return; n++ } }
  const M = ['laiton', 'bois', 'verre', 'acier']; m.rails.forEach((r, i) => { r.mat = r.mat === 'verre' ? 'verre' : M[(i * 7 + g) % 4 === 2 ? 0 : (i + g) % 2 ? 1 : 0] }); if (!m.rails.some(r => r.mat === 'verre')) un(m.rails).mat = 'verre'; m.assembler(); billes(m, 42); return { m, n };
}
let best = null; const N = +process.argv[2] || 200;
for (let s = +process.argv[3] || 1; s <= N; s++) { g = s * 7919; const q = grande(); if (!q) continue; const { m, n } = q, d = m.donnees(); if (n < 8 || (best && n < best.n)) continue; m.avancer(240 * 240); const c = m.mesure(120).min, sc = n * 10 + c - m.perdues * 4 - m.stock.length * 2; if (!best || sc > best.sc) { best = { sc, n, c, perdues: m.perdues, d, s }; console.log(s, 'pièces', n, 'cycles/min', c.toFixed(0), 'repêchées', m.perdues, 'attente', m.stock.length) } }
writeFileSync(new URL('../src/bijou.js', import.meta.url), '// Fabriqué par outils/bijou.mjs\nexport const BIJOU = ' + JSON.stringify(best.d) + ';\n');
