/** Sauvegarde locale unique, tolérante : une donnée absente ou abîmée ne casse jamais le jeu. */
import type { LevelData } from '../engine/types';
const KEY = 'retour-impossible', SPARE = KEY + '-secours';
export interface Save {
  v: 1; best: Record<string, number>; stars: Record<string, number>; runes: string[]; trophies: string[]; look: string;
  set: { music: number; sfx: number; vib: boolean; pad: boolean; lang: string; calm: boolean };
  stats: { moves: number; undos: number; wins: number; hints: number; time: number; clean: number; made: number; echo: number };
  daily: { last: string; streak: number; done: Record<string, number>; cache?: { key: string; level: LevelData } };
  cur: { id: string; moves: number[] } | null; /** version des salles jouées */ rev: number; /** date d'écriture, pour départager les copies */ t: number; last: string; mine: LevelData[]; owned: string[];
}
const fresh = (): Save => ({ v: 1, best: {}, stars: {}, runes: [], trophies: [], look: 'oko', set: { music: .6, sfx: .8, vib: true, pad: false, lang: 'fr', calm: false }, stats: { moves: 0, undos: 0, wins: 0, hints: 0, time: 0, clean: 0, made: 0, echo: 0 }, daily: { last: '', streak: 0, done: {} }, cur: null, rev: 0, t: 0, last: '', mine: [], owned: [] });
/** Une rubrique du mauvais type reprend sa valeur de départ, le reste est gardé. */
function mend(o: Save, f: Save): Save { for (const k of Object.keys(f) as (keyof Save)[]) { const a = o[k] as unknown, b = f[k] as unknown; if (k !== 'cur' && (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || a === null)) (o as any)[k] = b } if (o.cur && (typeof o.cur.id !== 'string' || !Array.isArray(o.cur.moves))) o.cur = null; return o }
export const save: Save = (() => { const f = fresh(); for (const k of [KEY, SPARE]) try { const o = JSON.parse(localStorage.getItem(k) || '{}'); if (o && o.v === 1) return mend({ ...f, ...o, set: { ...f.set, ...o.set }, stats: { ...f.stats, ...o.stats }, daily: { ...f.daily, ...o.daily } }, f) } catch { /* illisible : on essaie la copie */ } return f })();
let tm = 0, writes = 0;
export function flush() { clearTimeout(tm); tm = 0; save.t = Math.max(Date.now(), save.t + 1); void disk(save); try { const s = JSON.stringify(save); localStorage.setItem(KEY, s); if (++writes % 8 === 1) localStorage.setItem(SPARE, s) } catch { /* plein ou interdit */ } }
export function store() { if (!tm) tm = window.setTimeout(flush, 120) }
export function wipe() { const s = save.set, m = save.mine; Object.assign(save, fresh(), { set: s, mine: m }); flush() }
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush() });

/* Le navigateur n'écrit localStorage sur le téléphone que quelques secondes plus tard : une appli tuée d'un coup perdait
   ses derniers coups. IndexedDB, lui, sait confirmer l'écriture tout de suite. On garde les deux et on relit la plus récente. */
let db: IDBDatabase | null = null, busy = false, again = false;
function disk(s: Save) {
  if (!db) return; if (busy) { again = true; return } busy = true;
  try { const x = db.transaction('s', 'readwrite', { durability: 'strict' }), end = () => { busy = false; if (again) { again = false; disk(save) } }; x.oncomplete = x.onabort = x.onerror = end; x.objectStore('s').put(JSON.stringify(s), 'jeu') } catch { busy = false }
}
/** À attendre avant de lancer le jeu. N'échoue jamais et n'attend pas plus d'une seconde. */
export function ready(): Promise<void> {
  const open = new Promise<void>(ok => {
    try {
      const r = indexedDB.open(KEY, 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onerror = r.onblocked = () => ok();
      r.onsuccess = () => { db = r.result; db.onversionchange = () => { db?.close(); db = null }; const g = db.transaction('s').objectStore('s').get('jeu'); g.onerror = () => ok(); g.onsuccess = () => { if (!late) try { const o = JSON.parse(g.result ?? 'null'); if (o?.v === 1 && (o.t ?? 0) > (save.t ?? 0)) { const f = fresh(); Object.assign(save, mend({ ...f, ...o, set: { ...f.set, ...o.set }, stats: { ...f.stats, ...o.stats }, daily: { ...f.daily, ...o.daily } }, f)) } } catch { /* copie illisible */ } ok() } };
    } catch { ok() }
  });
  let late = false; try { void navigator.storage?.persist?.().catch(() => { }) } catch { /* sans importance */ }
  return Promise.race([open, new Promise<void>(ok => setTimeout(() => { late = true; ok() }, 1000))]);
}
