// Fabrique des salles pour « l'ÉCHO du jour ». Chaque salle est prouvée : impossible sans ÉCHO, et résolue par le vrai moteur.
// node outils/generer.mjs <graine> <secondes> <sortie.json>
import { writeFileSync } from 'node:fs'; import { resous, resousNaturel } from '../src/solveur.js'; import { code, compiler, verifie } from '../src/moteur.js';
let g = +process.argv[2] || 1; const h = n => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) % n }, pris = l => l[h(l.length)];
const fin = Date.now() + (+process.argv[3] || 60) * 1000, out = []; let essais = 0;
const REC = ['ab', 'ab*', 'ab', 'al', 'aq', 'ao', 'a~', 'ab,', 'u', 'uw,', 'pb', 'aT', 'lT*', 'ab>', 'ar', 'br*', 'aqN', 'uo', 'lb~', 'ab_o'];
function salle() {
  const W = 5 + h(2), H = 6 + h(2), m = Array.from({ length: H }, () => Array(W).fill('.')), d = {}, r = pris(REC), libre = () => { for (let i = 0; i < 50; i++) { const x = h(W), y = h(H); if (m[y][x] === '.') return [x, y] } return [0, 0] }, met = c => { const [x, y] = libre(); m[y][x] = c };
  // deux murs horizontaux percés de portes découpent la salle
  const y1 = 2 + h(2), y2 = y1 + 2 + h(Math.max(1, H - y1 - 3)); for (const y of [y1, y2]) if (y < H - 1) for (let x = 0; x < W; x++) m[y][x] = '#';
  const c = r.includes('u') || r.includes('p') || r.includes('l') ? 'a' : 'a', c2 = /b/.test(r) ? 'b' : 'a';
  m[y1][h(W)] = 'A'; if (y2 < H - 1) m[y2][h(W)] = 'B'; d.A = { k: 'porte', c: 'a' }; d.B = { k: 'porte', c: c2, ...(c2 === 'a' && h(2) && { inv: 1 }) };
  const haut = c => { for (let i = 0; i < 60; i++) { const x = h(W), y = h(y1); if (m[y][x] === '.') return m[y][x] = c } };
  haut('S'); { const y = H - 1, x = h(W); m[y][x] = 'E' }
  for (const k of r) { if (k === 'a') h(3) ? haut('a') : met('a'); if (k === 'b') h(2) ? haut('b') : met('b'); if (k === 'l') { haut('l'); d.l = { k: 'levier', c: 'a' } } if (k === 'q') { met('q'); d.q = { k: 'levier', c: 'a' } } if (k === 'p') { haut('p'); d.p = { k: 'plaque', c: 'a', tps: 5 + h(5) } } if (k === 'u') { haut('u'); haut('u'); d.u = { k: 'duo', c: 'a', w: 1 } } if (k === 'T') { met('T'); met('T'); d.T = { k: 'tele' } } if (k === '*') { met('*'); h(2) && met('*') } if ('o~_>'.includes(k)) { met(k === '>' ? pris(['>', '<', 'v']) : k); if (k !== 'o' && h(2)) met(k === '>' ? 'v' : k) } if (k === ',') for (let i = 0; i < 4; i++) met(','); if (k === 'N') met('N'); if (k === 'r') m[y1][m[y1].indexOf('A')] = 'R', d.R = { k: 'porte', c: 'a', ry: [6, 3, h(6)] } }
  for (let i = h(6); i--;) met('#');
  if (r.includes('w')) met('w' === 'x' ? '.' : ' ');
  return { t: 26 + h(20), e: 2, map: m.map(l => l.join('')), d };
}
const net = L => { const u = new Set(L.map.join('')); return { ...L, d: Object.fromEntries(Object.entries(L.d).filter(([k]) => u.has(k))) } };
function note(L) { for (let e = 0; e <= 2; e++) { const r = resousNaturel(L, e, { max: e < 2 ? 25000 : 15000 }); if (r.boucles) return { e, r }; if (!r.non) return null } return null }
while (Date.now() < fin) {
  essais++; let L = net(salle()), n; try { n = note(L) } catch { continue } if (!n || n.e < 1 || n.r.actions < 13 + n.e * 2) continue;
  // retire tout ce qui ne sert à rien
  for (let y = 0; y < L.map.length; y++) for (let x = 0; x < L.map[0].length; x++) { const c = L.map[y][x]; if ('.SE# '.includes(c)) continue; const M = L.map.map((r, i) => i === y ? r.slice(0, x) + '.' + r.slice(x + 1) : r), Q = net({ ...L, map: M }); try { const z = note(Q); if (z && z.e >= n.e && z.r.actions >= n.r.actions) { L = Q; n = z } } catch { } }
  const sp = new Set(L.map.join('').replace(/[.S#E ]/g, '')); if (sp.size < 3 || n.r.boucles.some(b => b.filter(a => a < 4).length < 3)) continue;
  const p = resous(L, n.e - 1, { max: 60000 }); if (!p.non) continue; // aucune astuce ne doit permettre de faire mieux
  const b = n.r.boucles.map((r, i, t) => { if (i === t.length - 1) return r; let k = r.length; while (k > 1 && r[k - 1] === 4) k--; return r.slice(0, k) });
  L.t = Math.max(18, Math.min(L.t, n.r.pas + 14)); L.e = n.e + 1; if (!verifie(L, b).ok) continue;
  out.push({ ...L, r: [n.e, n.r.actions, code(b)], x: n.r.actions + 6 * n.e + sp.size * 2 }); writeFileSync(process.argv[4], JSON.stringify(out));
}
console.log(essais, 'essais,', out.length, 'salles');
