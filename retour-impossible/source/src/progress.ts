/** Progression : ce qui s'ouvre, ce qui se gagne. Les étoiles ne bloquent jamais la campagne. */
import { LEVELS, REVISIONS, SECRETS } from './data/levels';
import { LOOKS } from './render/hero';
import { save, store } from './save/save';
export const WORLDS = 10;
/** Salle finie dans une version précédente : elle reste finie, mais le record ne vaut plus. */
export const OLD = 999;
export function migrate() { for (let r = save.rev + 1; r <= REVISIONS.length; r++) for (const id of REVISIONS[r - 1]) { if (save.best[id] !== undefined) save.best[id] = OLD; if (save.cur?.id === id) save.cur = null } if (save.rev < REVISIONS.length) { save.rev = REVISIONS.length; store() } }
export const inWorld = (w: number) => LEVELS.filter(l => l.world === w);
export const won = (id: string) => save.best[id] !== undefined;
export const starsIn = (w: number) => inWorld(w).reduce((n, l) => n + (save.stars[l.id] ?? 0), 0);
export const allStars = () => [...LEVELS, ...SECRETS].reduce((n, l) => n + (save.stars[l.id] ?? 0), 0);
/** Un monde s'ouvre quand il ne reste au plus qu'une salle à finir dans le précédent. */
export const worldOpen = (w: number): boolean => w === 1 || (worldOpen(w - 1) && inWorld(w - 1).filter(l => !won(l.id)).length <= 1);
/** Dans un monde, on peut toujours essayer une salle d'avance. */
export function levelOpen(id: string) { const s = SECRETS.find(l => l.id === id); if (s) return save.runes.includes(id); const l = LEVELS.find(x => x.id === id)!, k = inWorld(l.world), i = k.indexOf(l); return worldOpen(l.world) && k.slice(0, i).filter(x => !won(x.id)).length <= 1 }
export const nextLevel = () => LEVELS.find(l => !won(l.id) && levelOpen(l.id)) ?? LEVELS[LEVELS.length - 1];
export const percent = () => { const all = [...LEVELS, ...SECRETS]; return Math.floor(100 * (all.filter(l => won(l.id)).length * 2 + allStars()) / (all.length * 5)) };
export const lookOpen = (id: string) => (LOOKS.find(l => l.id === id)?.stars ?? 0) <= allStars();
export const TROPHIES: [string, () => boolean][] = [
  ['first', () => save.stats.wins > 0], ['ten', () => LEVELS.filter(l => won(l.id)).length >= 10], ['all', () => LEVELS.every(l => won(l.id))], ['s30', () => allStars() >= 30], ['s90', () => allStars() >= 90], ['clean', () => save.stats.clean > 0],
  ['undo', () => save.stats.undos >= 200], ['walk', () => save.stats.moves >= 1000], ['echo', () => save.stats.echo > 0], ['rune', () => save.runes.length >= SECRETS.length], ['week', () => save.daily.streak >= 7], ['made', () => save.stats.made > 0],
];
export function earn(): string[] { const n = TROPHIES.filter(([k, f]) => !save.trophies.includes(k) && f()).map(x => x[0]); save.trophies.push(...n); return n }
export const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
