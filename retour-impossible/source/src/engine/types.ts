/** Vocabulaire du moteur. Aucune dépendance au rendu. */
export const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; // haut, droite, bas, gauche
export const opp = (d: number) => (d + 2) & 3;

export const T = {
  VOID: 0, FLOOR: 1, WALL: 2, SECRET: 3, PIT: 4, ICE: 5, FRAGILE: 6, ONEWAY: 7, CONV: 8, EXIT: 9,
  PLATE: 10, LEVER: 11, TIMER: 12, DOOR: 13, BRIDGE: 14, RISER: 15, INVERTER: 16, KEY: 17, LOCK: 18,
  TELE: 19, ECHO: 20, LASER: 21, RECV: 22, PIVOT: 23, RUNE: 24,
} as const;
/** Objets mobiles */
export const O = { NONE: 0, CRATE: 1, MAGNET: 2, MIRROR_A: 3 /* / */, MIRROR_B: 4 /* \ */ } as const;

/** Entête de l'état : indices fixes, puis objets[N], puis dyn[N]. */
export const S = { P: 0, KEYS: 1, INV: 2, E: 3, MODE: 4, IDX: 5, WON: 6, RUNE: 7, PAD: 8, REC: 9 } as const;
export const REC_MAX = 12, HEAD = S.REC + REC_MAX, NONE = 255;
export const MODE = { OFF: 0, REC: 1, PLAY: 2, DONE: 3 } as const;

export interface LevelData {
  v: 1; id: string; name?: string; world: number; rows: string[];
  /** Nombre optimal prouvé par le solveur, et seuil des deux étoiles. */
  par?: number; two?: number;
}
export interface Level {
  w: number; h: number; n: number;
  t: Uint8Array; /** couleur, direction ou identifiant */ a: Uint8Array; /** second attribut */ b: Uint8Array;
  init: Uint8Array; exit: number; pair: Int16Array;
  inputs: number[]; doors: number[]; convs: number[]; lasers: number[]; timers: number[]; dynCells: number[];
}
export type State = Uint8Array;
export type Ev =
  | { k: 'move'; who: 0 | 1; from: number; to: number; d: number; how: 'walk' | 'slide' | 'belt' }
  | { k: 'obj'; from: number; to: number; how: 'push' | 'pull' | 'slide' | 'belt'; fall?: boolean }
  | { k: 'tele'; who: 0 | 1 | 2; from: number; to: number }
  | { k: 'use'; who: 0 | 1; c: number; d: number }
  | { k: 'key' | 'rune' | 'unlock' | 'break' | 'win' | 'rec' | 'ghost' | 'ghostEnd'; c: number }
  | { k: 'bump'; d: number };
