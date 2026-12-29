import { DX, DY, HEAD, Level, LevelData, NONE, O, REC_MAX, S, T } from './types';

/* Une case = un jeton, éventuellement suivi d'un objet : ".+b", "Pr", "c>r+m".
   Couleurs r b y g ; directions ^ > v < ; objets b caisse, m aimant, / et \ miroirs, @ joueur. */
export const COL = 'rbyg', DIR = '^>v<';
const SIMPLE: Record<string, number> = { _: T.VOID, '.': T.FLOOR, '#': T.WALL, '%': T.SECRET, '~': T.PIT, '*': T.ICE, f: T.FRAGILE, E: T.EXIT, I: T.INVERTER, K: T.KEY, X: T.LOCK, g: T.RUNE };
const COLORED: Record<string, number> = { P: T.PLATE, L: T.LEVER, T: T.TIMER, D: T.DOOR, B: T.BRIDGE, W: T.RISER, R: T.RECV };
const OBJ: Record<string, number> = { b: O.CRATE, m: O.MAGNET, '/': O.MIRROR_A, '\\': O.MIRROR_B };
export interface Cell { t: number; a: number; b: number; o: number; p: boolean }

export function parseToken(tok: string): Cell {
  const c: Cell = { t: T.FLOOR, a: 0, b: 0, o: 0, p: false };
  const plus = tok.indexOf('+'), base = plus < 0 ? tok : tok.slice(0, plus), obj = plus < 0 ? '' : tok.slice(plus + 1);
  if (base === '@') c.p = true;
  else if (base in SIMPLE) c.t = SIMPLE[base];
  else if (base.length === 1 && DIR.includes(base)) { c.t = T.ONEWAY; c.a = DIR.indexOf(base) }
  else if (base[0] === 'c') { c.t = T.CONV; c.a = DIR.indexOf(base[1]); c.b = base[2] ? COL.indexOf(base[2]) + 1 : 0 }
  else if (base[0] === 'l') { c.t = T.LASER; c.a = DIR.indexOf(base[1]) }
  else if (base[0] === 't') { c.t = T.TELE; c.a = +base.slice(1) || 1 }
  else if (base[0] === 'e') { c.t = T.ECHO; c.a = Math.min(REC_MAX, +base.slice(1) || 6) }
  else if (base[0] === 'M') { c.t = T.PIVOT; c.a = base[1] === '\\' ? 1 : 0 }
  else if (base[0] in COLORED) {
    c.t = COLORED[base[0]]; c.a = COL.indexOf(base[1]);
    if (c.t === T.TIMER) c.b = +base.slice(2) || 5;
    else if (c.t === T.LEVER) c.b = base[2] === '1' ? 1 : 0;
    else c.b = base[2] === '!' ? 1 : 0;
  } else throw new Error('Case inconnue : ' + tok);
  if (c.a < 0 || c.b < 0) throw new Error('Case mal écrite : ' + tok);
  if (obj === '@') c.p = true; else if (obj) { if (!(obj in OBJ)) throw new Error('Objet inconnu : ' + tok); c.o = OBJ[obj] }
  return c;
}
const inv = (m: Record<string, number>, v: number) => Object.keys(m).find(k => m[k] === v);
export function cellToken(c: Cell): string {
  let s = inv(SIMPLE, c.t);
  if (!s) switch (c.t) {
    case T.ONEWAY: s = DIR[c.a]; break;
    case T.CONV: s = 'c' + DIR[c.a] + (c.b ? COL[c.b - 1] : ''); break;
    case T.LASER: s = 'l' + DIR[c.a]; break;
    case T.TELE: s = 't' + c.a; break;
    case T.ECHO: s = 'e' + c.a; break;
    case T.PIVOT: s = 'M' + '/\\'[c.a]; break;
    case T.TIMER: s = 'T' + COL[c.a] + c.b; break;
    case T.LEVER: s = 'L' + COL[c.a] + (c.b ? '1' : ''); break;
    default: s = inv(COLORED, c.t)! + COL[c.a] + (c.b ? '!' : '');
  }
  if (c.p) return s === '.' ? '@' : s + '+@';
  return c.o ? s + '+' + inv(OBJ, c.o) : s!;
}

export const splitRow = (r: string) => r.trim().split(/\s+/);

/** `lenient` : accepte une salle inachevée, pour l'éditeur. Les erreurs sont des codes traduits par l'interface. */
export function parseLevel(d: Pick<LevelData, 'rows'>, lenient = false): Level {
  const g = d.rows.map(splitRow), h = g.length, w = Math.max(...g.map(r => r.length)), n = w * h;
  if (n > 250 || w > 16 || h > 16) throw new Error('big');
  const L: Level = { w, h, n, t: new Uint8Array(n), a: new Uint8Array(n), b: new Uint8Array(n), init: new Uint8Array(HEAD + 2 * n), exit: -1, pair: new Int16Array(n).fill(-1), inputs: [], doors: [], convs: [], lasers: [], timers: [], dynCells: [] };
  let start = -1; const tele: Record<number, number[]> = {};
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, c = parseToken(g[y][x] ?? '_');
    L.t[i] = c.t; L.a[i] = c.a; L.b[i] = c.b; L.init[HEAD + i] = c.o;
    if (c.p) { if (start >= 0) throw new Error('start2'); start = i }
    if (c.t === T.EXIT) { if (L.exit >= 0) throw new Error('exit2'); L.exit = i }
    if (c.t === T.PLATE || c.t === T.LEVER || c.t === T.TIMER || c.t === T.RECV) L.inputs.push(i);
    if (c.t === T.DOOR || c.t === T.BRIDGE || c.t === T.RISER) L.doors.push(i);
    if (c.t === T.CONV) L.convs.push(i);
    if (c.t === T.LASER) L.lasers.push(i);
    if (c.t === T.TIMER) L.timers.push(i);
    if (c.t === T.TELE) (tele[c.a] ??= []).push(i);
    if (c.t === T.LEVER && c.b) L.init[HEAD + n + i] = 1;
    if (c.t === T.PIVOT) L.init[HEAD + n + i] = c.a;
    if (([T.PIT, T.FRAGILE, T.LEVER, T.TIMER, T.KEY, T.LOCK, T.PIVOT] as number[]).includes(c.t)) L.dynCells.push(i);
  }
  if (!lenient && start < 0) throw new Error('noStart');
  if (!lenient && L.exit < 0) throw new Error('noExit');
  for (const k in tele) { const v = tele[k]; if (v.length !== 2) { if (lenient) continue; throw new Error('pair') } L.pair[v[0]] = v[1]; L.pair[v[1]] = v[0] }
  L.init[S.P] = start < 0 ? NONE : start; L.init[S.E] = NONE;
  return L;
}
export const nb = (L: Level, i: number, d: number) => {
  const x = i % L.w + DX[d], y = (i / L.w | 0) + DY[d];
  return x < 0 || y < 0 || x >= L.w || y >= L.h ? -1 : y * L.w + x;
};
