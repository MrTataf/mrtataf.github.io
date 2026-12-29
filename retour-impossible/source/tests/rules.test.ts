import { describe, expect, it } from 'vitest';
import { parseLevel, cellToken, parseToken } from '../src/engine/parse';
import { step, signals, doorOpen, stateKey } from '../src/engine/rules';
import { solve } from '../src/solver/solver';
import { Ev, HEAD, MODE, O, S, State, Level, T } from '../src/engine/types';
const U = 0, R = 1, D = 2, G = 3;
const lv = (...rows: string[]) => parseLevel({ rows });
const run = (L: Level, m: number[]) => m.reduce<State>((s, d) => step(L, s, d) ?? s, L.init);
const at = (L: Level, s: State) => [s[S.P] % L.w, s[S.P] / L.w | 0];
const obj = (L: Level, s: State, x: number, y = 0) => s[HEAD + y * L.w + x];

describe('déplacements', () => {
  it('refuse un mur, le vide et un trou sans rien changer', () => { const L = lv('@ ~ E', '# _ _'); expect(step(L, L.init, R)).toBeNull(); expect(step(L, L.init, D)).toBeNull(); expect(step(L, L.init, U)).toBeNull() });
  it('ne modifie jamais l’état reçu (annulation exacte)', () => { const L = lv('@ .+b f Pr Dr E'); const c = L.init.slice(); step(L, L.init, R); expect(L.init).toEqual(c) });
  it('gagne sur la sortie', () => { const L = lv('@ E'); expect(run(L, [R])[S.WON]).toBe(1) });
});
describe('caisses et trous', () => {
  it('pousse une caisse mais pas deux', () => { const L = lv('@ .+b . .+b . E'); let s = run(L, [R]); expect(obj(L, s, 2)).toBe(O.CRATE); expect(step(L, s, R)).toBeNull() });
  it('comble un trou', () => { const L = lv('@ .+b ~ E'); expect(run(L, [R, R, R])[S.WON]).toBe(1) });
  it('ne tombe pas dans le vide', () => { const L = lv('@ .+b _', '. . E'); expect(step(L, L.init, R)).toBeNull() });
  it('l’aimant suit quand on recule', () => { const L = lv('E . . @ .+m .'); const s = run(L, [G]); expect(obj(L, s, 3)).toBe(O.MAGNET); expect(at(L, s)).toEqual([2, 0]) });
});
describe('commandes', () => {
  it('plaque : porte ouverte tant que pressée', () => { const L = lv('@ .+b Pr . . E'); let s = run(L, [R]); expect(signals(L, s)[0]).toBe(1); s = run(L, [R, R, R]); expect(signals(L, s)[0]).toBe(0) });
  it('toutes les commandes d’une couleur sont nécessaires', () => { const L = lv('@ Lr Lr Dr E', '. . . . .'); let s = run(L, [R]); expect(signals(L, s)[0]).toBe(0); s = step(L, run(L, [R, D, R, R]), U)!; expect(signals(L, s)[0]).toBe(1) });
  it('une porte ne se referme pas sur un occupant', () => { const L = lv('@ Pr Dr . E'); const s = run(L, [R, R]); expect(at(L, s)).toEqual([2, 0]); expect(doorOpen(L, s, 2, signals(L, s))).toBe(true); const z = step(L, s, R)!; expect(doorOpen(L, z, 2, signals(L, z))).toBe(false) });
  it('porte inversée', () => { const L = lv('Lr @ Dr! E'); expect(run(L, [G, R, R])[S.WON]).toBe(0); expect(run(L, [R, R])[S.WON]).toBe(1) });
  it('l’inverseur retourne tout', () => { const L = lv('I @ Dr E'); expect(run(L, [R, R])[S.WON]).toBe(0); expect(run(L, [G, R, R])[S.WON]).toBe(1) });
  it('minuterie en déplacements', () => { const L = lv('Tr2 @ . Dr E'); expect(run(L, [G, R, R, R])[S.WON]).toBe(1); const M = lv('Tr2 @ . . Dr E'); expect(run(M, [G, R, R, R, R])[S.WON]).toBe(0) });
  it('clé et serrure', () => { const L = lv('K @ X E'); expect(step(L, L.init, R)).toBeNull(); expect(run(L, [G, R, R, R])[S.WON]).toBe(1) });
});
describe('sols', () => {
  it('fragile : s’effondre après le passage, comblable', () => { const L = lv('. @ f . E'); const s = run(L, [R, R]); expect(step(L, s, G)).toBeNull() });
  it('glace : glisse jusqu’à l’obstacle', () => { const L = lv('@ * * * . E'); expect(at(L, run(L, [R]))).toEqual([4, 0]) });
  it('caisse sur glace', () => { const L = lv('@ .+b * * # E'); expect(obj(L, run(L, [R]), 3)).toBe(O.CRATE) });
  it('sens unique', () => { const L = lv('@ > . E'); const s = run(L, [R]); expect(step(L, s, G)).toBeNull(); expect(step(L, run(L, [R, R]), G)).toBeNull() });
  it('tapis et inversion', () => { const L = lv('@ c> c> . E'); expect(at(L, run(L, [R]))).toEqual([3, 0]); const M = lv('Lr @ c<r . E'); expect(step(M, M.init, R)).toBeNull(); expect(at(M, run(M, [G, R]))).toEqual([3, 0]) });
  it('téléporteur, caisse comprise', () => { const L = lv('@ t1 # t1 E'); expect(at(L, run(L, [R]))).toEqual([3, 0]); const M = lv('@ .+b t1 # t1 E'); expect(obj(M, run(M, [R]), 4)).toBe(O.CRATE) });
});
describe('lumière', () => {
  it('récepteur, blocage par le joueur et miroirs', () => {
    const L = lv('l> . . Rr', '@ . . Dr', '. . . E'); expect(signals(L, L.init)[0]).toBe(1); expect(signals(L, run(L, [R, U]))[0]).toBe(0);
    const M = lv('l> . M/ _', '@ . . .', '_ _ Rr E'); expect(signals(M, M.init)[0]).toBe(0); expect(signals(M, run(M, [R, R, U, G]))[0]).toBe(1);
  });
});
describe('écho', () => {
  it('rejoue exactement la séquence puis reste en place', () => {
    const L = lv('@ e3 . . Pr', '. . . . .', 'E . . . .'); let s = run(L, [R, R, R, R]);
    expect(s[S.MODE]).toBe(MODE.PLAY); expect(s[S.E]).toBe(1);
    for (const d of [D, G, G]) s = step(L, s, d)!;
    expect(s[S.E]).toBe(4); expect(s[S.MODE]).toBe(MODE.DONE); expect(signals(L, s)[0]).toBe(1);
  });
});
describe('solveur', () => {
  it('trouve l’optimum', () => { expect(solve(lv('@ . .', '. # .', '. . E')).moves.length).toBe(4) });
  it('prouve l’impossible', () => { expect(solve(lv('@ ~ E')).verdict).toBe('impossible') });
  it('avoue quand il ne sait pas', () => { expect(solve(lv('@ . . . . .', '. .+b . .+b . .', '. . .+b . . .', '. . . . # E'), undefined, 20).verdict).toBe('unknown') });
  it('le jeu et le solveur sont déterministes', () => { const L = lv('@ . .+b Pr', '. . . Dr', '. . . E'); const m = solve(L).moves; expect(stateKey(L, run(L, m))).toBe(stateKey(L, run(L, m))); expect(run(L, m)[S.WON]).toBe(1) });
});
it('jetons : aller-retour', () => { for (const t of ['_', '.', '#', '%', '~', '*', 'f', '^', 'c>r', 'E', 'Pr', 'Lb1', 'Ty7', 'Dg!', 'Br', 'Wy!', 'I', 'K', 'X', 't3', 'e6', 'l<', 'Rb', 'M\\', 'M/', '.+b', 'Pr+m', '*+/', '.+\\', '@', 'f+@', 'g']) expect(cellToken(parseToken(t))).toBe(t) });
