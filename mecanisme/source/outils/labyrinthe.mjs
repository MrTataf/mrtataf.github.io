// Cherche des labyrinthes cylindriques : 4 anneaux, un curseur, anneaux couplés 1-3 et 2-4. node outils/labyrinthe.mjs graine essais
let s = +process.argv[2] || 1; const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
export const pas = (A, [x, a, b]) => { // états voisins
  const R = [], rot = k => (k % 2 ? a : b) * (k > 2 ? -1 : 1), cel = k => ((-rot(k)) % 8 + 8) % 8, ouv = (k, c) => k === 0 || k === 5 ? true : !!A[k - 1][c][cel(k)];
  if (x < 5 && ouv(x, 'd') && ouv(x + 1, 'g')) R.push([x + 1, a, b]); if (x > 0 && ouv(x, 'g') && ouv(x - 1, 'd')) R.push([x - 1, a, b]);
  for (const q of [0, 1]) for (const d of [1, -1]) { if (x >= 1 && x <= 4 && (x % 2 ? 0 : 1) === q) { const dl = -d * (x > 2 ? -1 : 1), c = cel(x), e = dl > 0 ? c : (c + 7) % 8; if (!A[x - 1].r[e]) continue } R.push(q ? [x, a, (b + d + 8) % 8] : [x, (a + d + 8) % 8, b]) } return R };
function largeur(A, dep) { const cle = e => e[0] * 64 + e[1] * 8 + e[2], P = new Map([[cle(dep), null]]); let F = [dep]; while (F.length) { const G = []; for (const e of F) { if (e[0] === 5) { const ch = []; let q = e; while (q) { ch.unshift(q); q = P.get(cle(q)) } return ch } for (const n of pas(A, e)) if (!P.has(cle(n))) { P.set(cle(n), e); G.push(n) } } F = G } return null }
const coups = ch => { let n = 0, d = ''; for (let i = 1; i < ch.length; i++) { const t = ch[i][0] !== ch[i - 1][0] ? 'x' + Math.sign(ch[i][0] - ch[i - 1][0]) : ch[i][1] !== ch[i - 1][1] ? 'a' : 'b'; if (t !== d) n++; d = t } return n };
let best = null; const N = +process.argv[3] || 200000;
for (let i = 0; i < N; i++) { const A = [0, 1, 2, 3].map(() => { const g = Array(8).fill(0), d = Array(8).fill(0), r = Array(8).fill(0); for (let j = 0; j < 2; j++) g[rnd() * 8 | 0] = 1; for (let j = 0; j < 2; j++) d[rnd() * 8 | 0] = 1; for (let j = 0; j < 8; j++) r[j] = rnd() < .62 ? 1 : 0; return { g, d, r } });
  const ch = largeur(A, [0, 0, 0]); if (!ch) continue; const c = coups(ch), rec = ch.filter((e, i) => i && e[0] < ch[i - 1][0]).length; const note = -Math.abs(c - 11) - (rec ? 0 : 9); if (!best || note > best.note) { best = { note, c, rec, A, ch }; } }
console.log(best.c, best.rec, JSON.stringify(best.A)); console.log(best.ch.map(e => e.join('')).join(' '));
