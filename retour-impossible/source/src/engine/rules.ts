/** Règles du jeu : fonction pure (niveau, état, direction) -> nouvel état + événements.
 *  Même code pour le jeu, l'éditeur, le solveur, les indices et le générateur. */
import { Ev, HEAD, Level, MODE, NONE, O, S, State, T, opp, REC_MAX } from './types';
import { nb } from './parse';

const occupied = (L: Level, s: State, i: number) => s[S.P] === i || s[S.E] === i || s[HEAD + i] !== 0;
const isDoor = (t: number) => t === T.DOOR || t === T.BRIDGE || t === T.RISER;

/** Une porte est ouverte si son signal le demande, ou si quelque chose la retient. */
export const doorOpen = (L: Level, s: State, i: number, sig: Uint8Array) => (sig[L.a[i]] ^ L.b[i]) === 1 || occupied(L, s, i);

/** Direction réelle d'un tapis : inversée quand sa couleur est active. */
export const beltDir = (L: Level, i: number, sig: Uint8Array) => L.b[i] && sig[L.b[i] - 1] ? opp(L.a[i]) : L.a[i];

export interface Beam { c: number; din: number; dout: number }
/** Trajet de la lumière. Appelle `hit` sur les récepteurs touchés. */
export function traceLight(L: Level, s: State, sig: Uint8Array, hit: (c: number) => void, path?: Beam[][]) {
  for (const l of L.lasers) {
    let d = L.a[l], c = l; const seg: Beam[] = path ? [{ c: l, din: d, dout: d }] : [];
    for (let k = 0; k < 200; k++) {
      const q = nb(L, c, d); if (q < 0) { seg.push({ c: -1, din: d, dout: d }); break }
      c = q; const t = L.t[q], o = s[HEAD + q], din = d;
      let m = -1;
      if (o === O.MIRROR_A) m = 0; else if (o === O.MIRROR_B) m = 1; else if (t === T.PIVOT) m = s[HEAD + L.n + q];
      if (m === 0) d = [1, 0, 3, 2][d]; else if (m === 1) d = [3, 2, 1, 0][d];
      if (path) seg.push({ c: q, din, dout: d });
      if (m >= 0) continue;
      if (t === T.RECV) { hit(q); break }
      if (o || s[S.P] === q || s[S.E] === q) break;
      if (t === T.WALL || t === T.SECRET || t === T.LEVER || t === T.TIMER || t === T.INVERTER || t === T.LASER) break;
      if (t === T.LOCK && !s[HEAD + L.n + q]) break;
      if ((t === T.DOOR || t === T.RISER) && !doorOpen(L, s, q, sig)) break;
    }
    path?.push(seg);
  }
}

/** Couleurs actives : une couleur s'allume quand TOUTES ses commandes sont actives. */
export function signals(L: Level, s: State, out = new Uint8Array(4)): Uint8Array {
  const lit = new Set<number>(), rounds = L.lasers.length ? 4 : 1;
  for (let r = 0; r < rounds; r++) {
    if (r) { lit.clear(); traceLight(L, s, out, c => lit.add(c)) }
    let has = 0, off = 0;
    for (const i of L.inputs) {
      const t = L.t[i], bit = 1 << L.a[i]; has |= bit;
      const on = t === T.PLATE ? occupied(L, s, i) : t === T.RECV ? lit.has(i) : s[HEAD + L.n + i] > 0;
      if (!on) off |= bit;
    }
    for (let c = 0; c < 4; c++) out[c] = ((has >> c & 1) && !(off >> c & 1) ? 1 : 0) ^ s[S.INV];
  }
  return out;
}

function passable(L: Level, s: State, q: number, d: number, sig: Uint8Array, obj: boolean): boolean {
  const t = L.t[q], dyn = s[HEAD + L.n + q];
  switch (t) {
    case T.FLOOR: case T.ICE: case T.PLATE: case T.TELE: return true;
    case T.SECRET: case T.EXIT: case T.ECHO: case T.RUNE: return !obj;
    case T.KEY: return !obj || dyn === 1;
    case T.LOCK: return dyn === 1;
    case T.PIT: return obj || dyn === 1;
    case T.FRAGILE: return obj || dyn !== 1;
    case T.ONEWAY: return L.a[q] !== opp(d);
    case T.CONV: return beltDir(L, q, sig) !== opp(d);
    case T.DOOR: case T.BRIDGE: case T.RISER: return doorOpen(L, s, q, sig);
    default: return false;
  }
}

/** Une dalle fragile s'effondre dès que plus rien ne la charge. */
function leave(L: Level, s: State, c: number, ev?: Ev[]) {
  if (L.t[c] === T.FRAGILE && s[HEAD + L.n + c] === 0 && !occupied(L, s, c)) { s[HEAD + L.n + c] = 1; ev?.push({ k: 'break', c }) }
}
const objCan = (L: Level, s: State, q: number, d: number, sig: Uint8Array) => q >= 0 && !occupied(L, s, q) && passable(L, s, q, d, sig, true);

function moveObj(L: Level, s: State, from: number, d: number, sig: Uint8Array, how: 'push' | 'pull' | 'belt', ev?: Ev[]) {
  let c = from, h: 'push' | 'pull' | 'belt' | 'slide' = how; const k = s[HEAD + c];
  for (; ;) {
    const q = nb(L, c, d);
    if (!objCan(L, s, q, d, sig) || (L.t[c] === T.ONEWAY && L.a[c] === opp(d))) break;
    s[HEAD + c] = 0; s[HEAD + q] = k;
    const hole = (L.t[q] === T.PIT && !s[HEAD + L.n + q]) || (L.t[q] === T.FRAGILE && s[HEAD + L.n + q] === 1);
    ev?.push({ k: 'obj', from: c, to: q, how: h, fall: hole });
    leave(L, s, c, ev);
    if (hole) { s[HEAD + q] = 0; s[HEAD + L.n + q] = L.t[q] === T.PIT ? 1 : 2; return }
    c = q; h = 'slide';
    if (L.t[c] === T.TELE) { const o = L.pair[c]; if (o >= 0 && !occupied(L, s, o)) { s[HEAD + c] = 0; s[HEAD + o] = k; ev?.push({ k: 'tele', who: 2, from: c, to: o }) } return }
    if (L.t[c] !== T.ICE) return;
  }
}

/** Effets d'arrivée puis glissade. */
function arrive(L: Level, s: State, slot: 0 | 3, d: number, sig: Uint8Array, ev?: Ev[]) {
  const who = slot === 0 ? 0 : 1;
  for (; ;) {
    const c = s[slot], t = L.t[c], D = HEAD + L.n + c;
    if (who === 0) {
      if (t === T.EXIT) { s[S.WON] = 1; ev?.push({ k: 'win', c }); return }
      if (t === T.KEY && !s[D]) { s[D] = 1; s[S.KEYS]++; ev?.push({ k: 'key', c }) }
      if (t === T.RUNE && !s[S.RUNE]) { s[S.RUNE] = 1; ev?.push({ k: 'rune', c }) }
      if (t === T.ECHO && s[S.MODE] !== MODE.REC) {
        const e = s[S.E]; s[S.E] = NONE; s[S.MODE] = MODE.REC; s[S.IDX] = 0; s[S.PAD] = c; s.fill(0, S.REC, S.REC + REC_MAX);
        if (e !== NONE) { ev?.push({ k: 'ghostEnd', c: e }); leave(L, s, e, ev) }
        ev?.push({ k: 'rec', c });
      }
    }
    if (t === T.TELE) { const o = L.pair[c]; if (o >= 0 && !s[HEAD + o]) { s[slot] = o; ev?.push({ k: 'tele', who, from: c, to: o }) } return }
    if (t !== T.ICE) return;
    const q = nb(L, c, d);
    if (q < 0 || s[HEAD + q] || !passable(L, s, q, d, sig, false)) return;
    s[slot] = q; ev?.push({ k: 'move', who, from: c, to: q, d, how: 'slide' }); leave(L, s, c, ev);
  }
}

function act(L: Level, s: State, slot: 0 | 3, d: number, ev?: Ev[]): boolean {
  const who = slot === 0 ? 0 : 1, p = s[slot], sig = signals(L, s), q = nb(L, p, d);
  if (q < 0 || (L.t[p] === T.ONEWAY && L.a[p] === opp(d))) return false;
  const t = L.t[q], D = HEAD + L.n + q;
  if (t === T.LEVER || t === T.TIMER || t === T.INVERTER || t === T.PIVOT) {
    if (t === T.LEVER || t === T.PIVOT) s[D] ^= 1; else if (t === T.TIMER) s[D] = L.b[q] + 1; else s[S.INV] ^= 1;
    ev?.push({ k: 'use', who, c: q, d }); return true;
  }
  if (t === T.LOCK && !s[D]) { if (who || !s[S.KEYS]) return false; s[S.KEYS]--; s[D] = 1; ev?.push({ k: 'unlock', c: q }) }
  if (s[HEAD + q]) {
    if (L.t[q] === T.ONEWAY && L.a[q] === opp(d)) return false;
    if (!objCan(L, s, nb(L, q, d), d, sig)) return false;
    // la porte occupée par l'objet reste franchissable pour celui qui le pousse
    moveObj(L, s, q, d, sig, 'push', ev);
    if (!passable(L, s, q, d, sig, false) && !isDoor(t)) return true; // la dalle a cédé sous la caisse
  } else if (!passable(L, s, q, d, sig, false)) return false;
  s[slot] = q; ev?.push({ k: 'move', who, from: p, to: q, d, how: 'walk' });
  const r = nb(L, p, opp(d));
  if (r >= 0 && s[HEAD + r] === O.MAGNET && !(L.t[r] === T.ONEWAY && L.a[r] === opp(d)) && objCan(L, s, p, d, sig)) moveObj(L, s, r, d, sig, 'pull', ev);
  leave(L, s, p, ev);
  arrive(L, s, slot, d, sig, ev);
  return true;
}

/** Les tapis emportent tout jusqu'à leur bout. */
function belts(L: Level, s: State, ev?: Ev[]) {
  if (!L.convs.length) return;
  for (let r = 0; r < 40 && !s[S.WON]; r++) {
    const sig = signals(L, s); let moved = false;
    for (const c of L.convs) {
      if (!occupied(L, s, c)) continue;
      const d = beltDir(L, c, sig), q = nb(L, c, d); if (q < 0) continue;
      if (s[HEAD + c]) { if (objCan(L, s, q, d, sig)) { moveObj(L, s, c, d, sig, 'belt', ev); moved = true } continue }
      for (const slot of [0, 3] as const) if (s[slot] === c && !s[HEAD + q] && passable(L, s, q, d, sig, false)) {
        s[slot] = q; ev?.push({ k: 'move', who: slot ? 1 : 0, from: c, to: q, d, how: 'belt' }); arrive(L, s, slot, d, sig, ev); moved = true;
      }
    }
    if (!moved) break;
  }
}

/** Joue un tour. Renvoie null si le déplacement est refusé (rien ne change). */
export function step(L: Level, prev: State, d: number, ev?: Ev[]): State | null {
  if (prev[S.WON]) return null;
  const s = prev.slice(), mode0 = s[S.MODE], idx0 = s[S.IDX];
  if (!act(L, s, S.P, d, ev)) { ev?.push({ k: 'bump', d }); return null }
  if (s[S.WON]) return s;
  if (mode0 === MODE.REC) {
    s[S.REC + idx0] = d; s[S.IDX] = idx0 + 1;
    if (s[S.IDX] >= L.a[s[S.PAD]]) { s[S.MODE] = MODE.PLAY; s[S.IDX] = 0; s[S.E] = s[S.PAD]; ev?.push({ k: 'ghost', c: s[S.PAD] }) }
  } else if (mode0 === MODE.PLAY && s[S.MODE] === MODE.PLAY) {
    const m = s[S.REC + idx0]; act(L, s, S.E, m, ev); s[S.REC + idx0] = 0; s[S.IDX] = idx0 + 1;
    if (s[S.IDX] >= L.a[s[S.PAD]]) s[S.MODE] = MODE.DONE;
  }
  belts(L, s, ev);
  for (const i of L.timers) if (s[HEAD + L.n + i]) s[HEAD + L.n + i]--;
  return s;
}

/** Signature d'un état, sans ce qui ne change pas l'avenir de la partie. */
export function stateKey(L: Level, s: State): string {
  let k = String.fromCharCode(s[S.P], s[S.KEYS] | s[S.INV] << 4 | s[S.MODE] << 5, s[S.E]);
  if (s[S.MODE] === MODE.REC || s[S.MODE] === MODE.PLAY) { k += String.fromCharCode(s[S.IDX], s[S.PAD]); let v = 0, n = 0; for (let i = 0; i < REC_MAX; i++) { v = v << 2 | s[S.REC + i]; if (++n === 6) { k += String.fromCharCode(v); v = n = 0 } } }
  let v = 0, n = 0;
  for (const i of L.dynCells) { v = v << 4 | s[HEAD + L.n + i]; if (++n === 3) { k += String.fromCharCode(v); v = n = 0 } }
  k += String.fromCharCode(v);
  for (let i = 0; i < L.n; i++) if (s[HEAD + i]) k += String.fromCharCode(i << 3 | s[HEAD + i]);
  return k;
}
