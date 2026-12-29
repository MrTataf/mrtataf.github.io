/** Sauvegarde locale unique, tolérante : une donnée absente ou abîmée ne casse jamais le jeu. */
import type { LevelData } from '../engine/types';
const KEY = 'retour-impossible';
export interface Save {
  v: 1; best: Record<string, number>; stars: Record<string, number>; runes: string[]; trophies: string[]; look: string;
  set: { music: number; sfx: number; vib: boolean; pad: boolean; lang: string; calm: boolean };
  stats: { moves: number; undos: number; wins: number; hints: number; time: number; clean: number; made: number; echo: number };
  daily: { last: string; streak: number; done: Record<string, number>; cache?: { key: string; level: LevelData } };
  cur: { id: string; moves: number[] } | null; last: string; mine: LevelData[]; owned: string[];
}
const fresh = (): Save => ({ v: 1, best: {}, stars: {}, runes: [], trophies: [], look: 'oko', set: { music: .6, sfx: .8, vib: true, pad: false, lang: 'fr', calm: false }, stats: { moves: 0, undos: 0, wins: 0, hints: 0, time: 0, clean: 0, made: 0, echo: 0 }, daily: { last: '', streak: 0, done: {} }, cur: null, last: '', mine: [], owned: [] });
export const save: Save = (() => { const f = fresh(); try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o && o.v === 1) return { ...f, ...o, set: { ...f.set, ...o.set }, stats: { ...f.stats, ...o.stats }, daily: { ...f.daily, ...o.daily } } } catch { /* mode privé */ } return f })();
let tm = 0;
export function flush() { clearTimeout(tm); tm = 0; try { localStorage.setItem(KEY, JSON.stringify(save)) } catch { /* plein ou interdit */ } }
export function store() { if (!tm) tm = window.setTimeout(flush, 250) }
export function wipe() { const s = save.set, m = save.mine; Object.assign(save, fresh(), { set: s, mine: m }); flush() }
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush() });
