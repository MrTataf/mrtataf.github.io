/** Partage sans serveur : la salle entière tient dans le lien. Un futur catalogue en ligne n'aura qu'à fournir la même interface. */
import type { LevelData } from '../engine/types';
import { parseLevel } from '../engine/parse';
export interface LevelShare { link(l: LevelData): string; read(hash: string): LevelData | null }
export function clean(o: unknown): LevelData {
  const l = o as LevelData; if (!l || !Array.isArray(l.rows) || l.rows.length > 16 || !l.rows.every(r => typeof r === 'string' && r.length < 200)) throw new Error('format');
  parseLevel(l); const n = (v: unknown, a: number, b: number) => typeof v === 'number' && v >= a && v <= b ? Math.round(v) : undefined;
  return { v: 1, id: '', name: String(l.name ?? '').slice(0, 24), world: n(l.world, 1, 10) ?? 1, rows: l.rows.map(String), par: n(l.par, 1, 999), two: n(l.two, 1, 999) };
}
const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const share: LevelShare = {
  link: l => location.href.split('#')[0] + '#salle-' + b64(JSON.stringify([l.name, l.world, l.rows, l.par, l.two])),
  read: h => { if (!h.startsWith('#salle-')) return null; try { const [name, world, rows, par, two] = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h.slice(7).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); return clean({ name, world, rows, par, two }) } catch { return null } },
};
