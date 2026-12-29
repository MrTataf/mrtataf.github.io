/** Dossier de chaque salle : optimum prouvé deux fois, retours réels, impasses, difficulté. Usage : tsx tools/audit.ts [fichier] */
import { HEAD, Level, LevelData, S, State, T, NONE } from '../src/engine/types';
import { nb, parseLevel } from '../src/engine/parse';
import { step, stateKey } from '../src/engine/rules';
import { solve } from '../src/solver/solver';
import { readActs, useless } from '../src/solver/analyse';

/** Distance de marche jusqu'à la sortie, portes supposées ouvertes : sert à voir quand Oko tourne le dos à la sortie. */
export function walkDist(L: Level) { const D = new Int32Array(L.n).fill(999), q = [L.exit]; D[L.exit] = 0; for (let i = 0; i < q.length; i++) for (let d = 0; d < 4; d++) { const c = nb(L, q[i], d); if (c < 0 || D[c] < 999) continue; const t = L.t[c]; if (([T.VOID, T.WALL, T.LEVER, T.TIMER, T.INVERTER, T.LASER, T.RECV, T.PIVOT] as number[]).includes(t)) continue; D[c] = D[q[i]] + 1; q.push(c); if (t === T.TELE && L.pair[c] >= 0 && D[L.pair[c]] === 999) { D[L.pair[c]] = D[c]; q.push(L.pair[c]) } } return D }

export function audit(l: Pick<LevelData, 'rows'>, limit = 400000) {
  const L = parseLevel(l), r = solve(L, undefined, limit); if (r.verdict !== 'solved') return null;
  const a = readActs(L, r.moves), D = walkDist(L); let s: State = L.init, away = 0, turns = 0, peak = D[s[S.P]], phase = 0, near = 999, far = 0, prev = -1, uturn = 0; const seen = new Set([s[S.P]]); let re = 0;
  r.moves.forEach((d, i) => { const p = s[S.P]; s = step(L, s, d)!; const q = s[S.P]; if (q !== p) { if (seen.has(q)) re++; seen.add(q); if (D[q] > D[p]) { away++; phase++; if (phase === 2) turns++ } else if (D[q] < D[p]) phase = 0; near = Math.min(near, D[q]); if (i < r.moves.length - 1) far = Math.max(far, D[q] - near) } if (prev >= 0 && ((d + 2) & 3) === prev) uturn++; prev = d; void peak });
  // espace complet : impasses et nombre de solutions optimales
  const id = new Map<string, number>(), st: State[] = [L.init], out: number[][] = [], lev = [0]; id.set(stateKey(L, L.init), 0); const win = new Set<number>(); let full = true;
  for (let i = 0; i < st.length; i++) { out[i] = []; if (st.length > limit) { full = false; break } for (let d = 0; d < 4; d++) { const n = step(L, st[i], d); if (!n) continue; if (n[S.WON]) { win.add(i); continue } const k = stateKey(L, n); let j = id.get(k); if (j === undefined) { j = st.length; id.set(k, j); st.push(n); lev.push(lev[i] + 1) } out[i].push(j) } }
  const back: number[][] = st.map(() => []); out.forEach((o, i) => o.forEach(j => back[j].push(i))); const alive = new Set(win), q = [...win]; while (q.length) for (const j of back[q.pop()!]) if (!alive.has(j)) { alive.add(j); q.push(j) }
  const dead = full ? 1 - alive.size / st.length : NaN;
  // marche au hasard parmi les coups qui changent quelque chose : longueur de la « bonne chaîne » de décisions
  const acts = a.acts.length, bits = Math.log2(st.length), useful = acts;
  const difficulty = Math.round(useful * 2 + turns * 4 + a.revisits * .5 + bits * 2.5 + dead * 12 + r.moves.length * .5);
  return { par: r.moves.length, states: st.length, acts, away, turns, re, uturn, near: far, dead: Math.round(dead * 100), extra: useless(L, r.moves.length, 60000).filter(i => L.t[i] !== T.FRAGILE).length, difficulty, moves: r.moves, L };
}
if (process.argv[1].includes('audit')) { const f = process.argv[2] ?? '../src/data/levels.ts'; import(f).then(({ LEVELS, SECRETS }) => { console.log('salle  min  états  actions  demi-tours(phases)  pas contraires  recases  impasses%  superflus  difficulté'); for (const l of [...LEVELS, ...SECRETS] as LevelData[]) { const x = audit(l)!; console.log(l.id.padEnd(6), String(x.par).padStart(3), String(x.states).padStart(7), String(x.acts).padStart(4), String(x.turns).padStart(4), `${x.away}/${x.par}`.padStart(7), String(x.re).padStart(4), String(x.dead).padStart(4), String(x.extra).padStart(3), String(x.difficulty).padStart(5), l.par === x.par ? '' : 'PAR FAUX') } }) }
void HEAD; void NONE;
