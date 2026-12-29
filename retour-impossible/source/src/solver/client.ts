import type { Solution } from './solver';
import type { Act, Report } from './analyse';
import type { Job } from './compute';
import type { State } from '../engine/types';
export interface Answer extends Solution { acts: Act[]; path: number[]; report: Report | null }
let w: Worker | null = null, n = 0; const wait = new Map<number, { ok: (v: any) => void; no: (e: Error) => void; tick?: (p: number) => void }>();
let direct = false;
async function ask(m: object, tick?: (p: number) => void): Promise<any> {
  if (!w && !direct) try {
    w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = e => { const q = wait.get(e.data.id); if (!q) return; if ('tick' in e.data) return q.tick?.(e.data.tick); wait.delete(e.data.id); if ('err' in e.data) q.no(new Error(e.data.err)); else q.ok(e.data.ok) };
    w.onerror = () => { direct = true; w = null; const l = [...wait.values()]; wait.clear(); l.forEach(q => q.no(new Error('worker'))) };
  } catch { direct = true }
  const here = async () => { await new Promise(r => setTimeout(r, 60)); const { compute } = await import('./compute'); return compute(m as Job, tick ?? (() => { })) };
  if (!w) return here();
  try { return await new Promise((ok, no) => { wait.set(++n, { ok, no, tick }); w!.postMessage({ id: n, ...m }) }) } catch (e) { if (direct) return here(); throw e }
}
/** Démarré dès l'ouverture : une mise à jour en cours de partie ne peut plus priver le joueur d'indices. */
export const warm = () => { void ask({ kind: 'solve', rows: ['@ E'] }).catch(() => { }); void import('./compute').catch(() => { }) };
export const solveAsync = (rows: string[], state?: State, limit?: number): Promise<Answer> => ask({ kind: 'solve', rows, state, limit });
export const dailyAsync = (key: string, tick: (p: number) => void): Promise<{ world: number; rows: string[]; moves: number[] } | null> => ask({ kind: 'daily', key }, tick);
