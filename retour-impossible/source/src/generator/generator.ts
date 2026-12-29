/** Générateur : part d'une salle qui marche, la fait évoluer, et ne garde que ce que le solveur prouve.
 *  Tout est en entiers et la graine décide de tout : même graine, même salle, sur tous les appareils. */
import { HEAD, S, T } from '../engine/types';
import { COL, Cell, cellToken, parseLevel, parseToken, splitRow } from '../engine/parse';
import { step, stateKey } from '../engine/rules';
import { solve } from '../solver/solver';
import { readActs } from '../solver/analyse';

export const rng = (seed: number) => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0 };

export interface Spec {
  seed: number; base: string[]; /** jetons que la mutation peut poser */ palette: string[];
  steps: number; limit: number; min: number; max: number; /** jetons à garder, avec leur nombre minimal */ keep?: Record<string, number>; maxEnt?: number; /** familles que le nettoyage respecte */ hold?: string;
  /** note sur mesure, pour l'atelier de campagne */ rate?: (rows: string[], moves: number[], states: number, base: number) => number;
}
export interface Made { rows: string[]; score: number; moves: number[]; states: number }
type G = string[][];
const rowsOf = (g: G) => g.map(r => r.join(' '));
const plain = (t: string) => t === '.' || t === '#' || t === '_' || t === '~' || t === '*';
const count = (g: G, k: string) => g.reduce((n, r) => n + r.filter(t => t === k || (k.startsWith('+') ? t.includes(k) : t.split('+')[0].replace(/[0-9!]/g, '').startsWith(k))).length, 0);

export function evaluate(rows: string[], sp: Pick<Spec, 'limit' | 'min' | 'max' | 'maxEnt' | 'rate'>): Made | null {
  let L; try { L = parseLevel({ rows }) } catch { return null }
  const r = solve(L, L.init, sp.limit); if (r.verdict !== 'solved' || r.moves.length < 3) return null;
  const a = readActs(L, r.moves), n = r.moves.length, kinds = new Set(a.acts.map(x => x.kind + x.t)).size;
  const ent = rows.reduce((k, s) => k + splitRow(s).filter(t => !plain(t) && t !== '@' && t !== 'E').length, 0);
  const idle = Math.max(0, n - a.acts.length * 4), bits = 32 - Math.clz32(r.states);
  let gap = 0, prev = 0; for (const x of a.acts) { gap = Math.max(gap, x.at - prev); prev = x.at }
  const score = a.acts.length * 7 + kinds * 5 + a.back * 2 + Math.min(n, sp.max) + bits * 3 - idle * 3 - a.unused * 16 - Math.max(0, n - sp.max) * 14 - Math.max(0, sp.min - n) * 4 - Math.max(0, gap - 7) * 4 - Math.max(0, ent - (sp.maxEnt ?? 12)) * 8;
  return { rows, score: sp.rate ? sp.rate(rows, r.moves, r.states, score) : score, moves: r.moves, states: r.states };
}

function mutate(g: G, sp: Spec, rnd: () => number): G {
  const n = g.map(r => r.slice()), h = n.length, w = n[0].length, k = 1 + (rnd() * 3 | 0), pick = () => [rnd() * h | 0, rnd() * w | 0];
  for (let i = 0; i < k; i++) {
    const [y, x] = pick(), r = rnd(), t = n[y][x], fixed = t.includes('@') || t === 'E';
    if (r < .42) { const [v, u] = pick(); n[y][x] = n[v][u]; n[v][u] = t }
    else if (r < .7) { if (!fixed) n[y][x] = t === '.' ? '#' : '.' }
    else if (!fixed) n[y][x] = sp.palette[rnd() * sp.palette.length | 0];
  }
  return n;
}

export function evolve(sp: Spec, tick?: (p: number) => void): Made | null {
  const rnd = rng(sp.seed); let best = evaluate(sp.base, sp), cur = best; if (!cur) return null;
  const memo = new Set<string>();
  for (let i = 0; i < sp.steps; i++) {
    if (tick && i % 20 === 0) tick(i / sp.steps);
    const g = mutate(cur!.rows.map(splitRow), sp, rnd), rows = rowsOf(g), key = rows.join('/');
    if (memo.has(key)) continue; memo.add(key);
    if (sp.keep && Object.entries(sp.keep).some(([k, v]) => count(g, k) < v)) continue;
    const m = evaluate(rows, sp); if (!m) continue;
    const heat = Math.max(1, 14 - (i * 16 / sp.steps | 0));
    if (m.score >= cur!.score || rnd() * heat > cur!.score - m.score + 1) cur = m;
    if (m.score > best!.score) best = m;
    if (i % (sp.steps >> 2 || 1) === 0) cur = best;
  }
  return best && tidy(best);
}

/** Nettoyage : ce que rien n'atteint jamais devient mur ou vide. */
export function tidy(m: Made, limit = 60000): Made {
  const L = parseLevel({ rows: m.rows }), g: Cell[] = m.rows.flatMap(r => splitRow(r).map(parseToken)), hit = new Set<number>(), seen = new Set([stateKey(L, L.init)]), q = [L.init];
  for (let i = 0; i < q.length && q.length < limit; i++) {
    const s = q[i]; hit.add(s[S.P]); if (s[S.E] !== 255) hit.add(s[S.E]); for (let c = 0; c < L.n; c++) if (s[HEAD + c]) hit.add(c);
    for (let d = 0; d < 4; d++) { const n = step(L, s, d); if (!n) continue; if (n[S.WON]) { hit.add(n[S.P]); continue } const k = stateKey(L, n); if (!seen.has(k)) { seen.add(k); q.push(n) } }
  }
  if (q.length >= limit) return m;
  for (let c = 0; c < L.n; c++) if (!hit.has(c) && (L.t[c] === T.FLOOR || L.t[c] === T.ICE || L.t[c] === T.PIT && false)) g[c].t = T.WALL;
  const at = (x: number, y: number) => x < 0 || y < 0 || x >= L.w || y >= L.h ? T.VOID : g[y * L.w + x].t;
  const out = g.map((c, i) => { if (c.t !== T.WALL) return c; const x = i % L.w, y = i / L.w | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const t = at(x + u, y + v); if (t !== T.WALL && t !== T.VOID) return c } return { ...c, t: T.VOID as number } });
  const rows = Array.from({ length: L.h }, (_, y) => out.slice(y * L.w, y * L.w + L.w).map(cellToken));
  while (rows.length && rows[0].every(t => t === '_')) rows.shift(); while (rows.length && rows[rows.length - 1].every(t => t === '_')) rows.pop();
  while (rows[0].length && rows.every(r => r[0] === '_')) rows.forEach(r => r.shift()); while (rows[0].length && rows.every(r => r[r.length - 1] === '_')) rows.forEach(r => r.pop());
  const clean = rowsOf(rows), r = solve(parseLevel({ rows: clean }), undefined, limit);
  return r.verdict === 'solved' && r.moves.length === m.moves.length ? { ...m, rows: clean, moves: r.moves, states: r.states } : m;
}

/** Retire ce qui ne change rien à la meilleure solution. */
export function prune(m: Made, limit = 20000, hold = ''): Made {
  let cur = m;
  for (let y = 0; y < m.rows.length; y++) for (let x = 0; x < splitRow(m.rows[y]).length; x++) {
    const g = cur.rows.map(splitRow), t = g[y]?.[x]; if (!t || plain(t) || t.includes('@') || t === 'E' || /^t\d/.test(t) || (hold && hold.includes(t[0]) && !t.includes('+'))) continue;
    for (const r of t.includes('+') ? [t.split('+')[0]] : ['.', '#']) { g[y][x] = r; const rows = rowsOf(g); let L; try { L = parseLevel({ rows }) } catch { continue } const q = solve(L, undefined, limit); if (q.verdict === 'solved' && q.moves.length >= cur.moves.length) { cur = { ...cur, rows, moves: q.moves, states: q.states }; break } }
  }
  return tidy(cur);
}

/** Modèles logiques de départ des défis quotidiens. */
export const TEMPLATES: { world: number; base: string[]; palette: string[]; keep: Record<string, number> }[] = [
  { world: 1, base: ['. . . . # .', '. .+b . Pr # .', '. . . . Dr .', '@ . . . # E', '. . .+b . # .', '. . . . # .'], palette: ['.', '#', '.+b', 'Pr', 'Dr', '~', 'Lb', 'Db'], keep: { P: 1, D: 1 } },
  { world: 2, base: ['K . . . # .', '. .+b . Pr # .', '. . . Dr X .', '@ . . . # E', '. . .+b . # .', '. . . . # .'], palette: ['.', '#', '.+b', 'Pr', 'Dr', 'K', 'X', 'Pb', 'Db'], keep: { K: 1, X: 1, P: 1 } },
  { world: 3, base: ['. f . . # .', '. .+b . f . .', '. . ~ . # f', '@ f . . # E', '. . .+b . ~ .', '. f . . # .'], palette: ['.', '#', 'f', 'f', '.+b', '~', '>', '<', '^', 'v'], keep: { f: 3 } },
  { world: 4, base: ['. . * * * .', '* .+b * * * .', '* * # * . *', '@ * * * . .', '* * *+b * # E', '. * * * # .'], palette: ['.', '#', '*', '*', '*+b', 'Pr', 'Dr'], keep: { '*': 8 } },
  { world: 5, base: ['. . . . # .', '. .+b . Pr # .', '. . . . cvr .', '@ . . . . .', '. . .+b . # E', '. . . . # .'], palette: ['.', '#', '.+b', 'Pr', 'Dr', 'c>r', 'c<r', 'c^r', 'cvr', 'c>', 'cv'], keep: { c: 2, P: 1 } },
  { world: 6, base: ['. t1 . . # .', '. .+b . . # t1', '. . . Pr # .', '@ . . . # Dr', '. . .+b . # E', '. t2 . t2 # .'], palette: ['.', '#', '.+b', 'Pr', 'Dr', '~', 'f'], keep: { t: 4, P: 1 } },
  { world: 8, base: ['. . . I # .', '. .+b . Pr # .', '. . . Dr . .', '@ . . . # Dr!', '. . .+b . # E', '. . . . # .'], palette: ['.', '#', '.+b', 'Pr', 'Dr', 'Dr!', 'I', 'Br'], keep: { I: 1, D: 2 } },
];
export function daily(key: string, tick?: (p: number) => void) {
  const h = hash('retour-' + key), tp = TEMPLATES[h % TEMPLATES.length]; let best: Made | null = null;
  for (let r = 0; r < 5 && (r < 2 || !best || best.score < 150); r++) { const m = evolve({ seed: h + r * 7919, base: tp.base, palette: tp.palette, keep: tp.keep, steps: 420, limit: 2500, min: 14, max: 34, maxEnt: 9 }, p => tick?.((r + p) / 5)); if (m && (!best || m.score > best.score)) best = m }
  return best && { world: tp.world, ...prune(best, 3000) };
}
