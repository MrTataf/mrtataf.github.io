/** Recherche en largeur sur les vrais états du jeu : la première solution trouvée est prouvée minimale. */
import { Level, S, State } from '../engine/types';
import { step, stateKey } from '../engine/rules';

export type Verdict = 'solved' | 'impossible' | 'unknown';
export interface Solution { verdict: Verdict; moves: number[]; states: number }

export function solve(L: Level, from: State = L.init, limit = 150000): Solution {
  if (from[S.WON]) return { verdict: 'solved', moves: [], states: 1 };
  const seen = new Set<string>([stateKey(L, from)]);
  const st: State[] = [from], par: number[] = [-1], mv: number[] = [0];
  for (let i = 0; i < st.length; i++) {
    for (let d = 0; d < 4; d++) {
      const n = step(L, st[i], d); if (!n) continue;
      if (n[S.WON]) { const moves = [d]; for (let j = i; par[j] >= 0; j = par[j]) moves.push(mv[j]); return { verdict: 'solved', moves: moves.reverse(), states: st.length } }
      const k = stateKey(L, n); if (seen.has(k)) continue;
      seen.add(k); st.push(n); par.push(i); mv.push(d);
    }
    if (st.length > limit) return { verdict: 'unknown', moves: [], states: st.length };
    if (i > 64) st[i - 64] = null as unknown as State; // libère la mémoire déjà explorée
  }
  return { verdict: 'impossible', moves: [], states: st.length };
}
