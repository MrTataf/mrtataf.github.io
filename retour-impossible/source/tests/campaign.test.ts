import { describe, expect, it } from 'vitest';
import { DEMO, LEVELS, SECRETS } from '../src/data/levels';
import { parseLevel } from '../src/engine/parse';
import { step } from '../src/engine/rules';
import { solve } from '../src/solver/solver';
import { daily } from '../src/generator/generator';
import { HEAD, S, State, T } from '../src/engine/types';
import { LANGS } from '../src/i18n';
import { clean } from '../src/services/share';

describe('campagne', () => {
  it('30 salles, 10 mondes, 3 secrètes', () => { expect(LEVELS.length).toBe(30); for (let w = 1; w <= 10; w++) expect(LEVELS.filter(l => l.world === w).length).toBe(3); expect(SECRETS.length).toBe(3) });
  it('aucune salle en double', () => expect(new Set([...LEVELS, ...SECRETS].map(l => l.rows.join())).size).toBe(33));
  for (const l of [...LEVELS, ...SECRETS]) it(`${l.id} : solution prouvée en ${l.par}, annulation exacte`, () => {
    const L = parseLevel(l), r = solve(L, undefined, 400000); expect(r.verdict).toBe('solved'); expect(r.moves.length).toBe(l.par); expect(l.two!).toBeGreaterThan(l.par!);
    const hist: State[] = [L.init], copy = [L.init.slice()]; for (const d of r.moves) { const n = step(L, hist[hist.length - 1], d)!; hist.push(n); copy.push(n.slice()) } expect(hist[hist.length - 1][S.WON]).toBe(1); hist.forEach((s, i) => expect(s).toEqual(copy[i]));
  });
  it('chaque cristal caché est atteignable, puis la sortie aussi', () => { for (const w of [3, 6, 9]) { const l = LEVELS.find(x => x.world === w && x.rows.join().includes('g'))!, L = parseLevel(l), rune = L.t.indexOf(T.RUNE), M = { ...L, t: L.t.slice(), exit: rune }; M.t[rune] = T.EXIT; M.t[L.exit] = T.WALL; const a = solve(M); expect(a.verdict).toBe('solved'); } });
  it('démonstrations de l’accueil valides', () => { for (const d of DEMO) { const L = parseLevel(d); let s = L.init; for (const m of d.moves) s = step(L, s, m)!; expect(s[S.WON]).toBe(1) } });
});
describe('défi du jour', () => { for (const k of ['2026-12-29', '2027-01-15', '2027-03-02', '2027-07-14']) it(`${k} : reproductible et réalisable`, () => { const a = daily(k)!, b = daily(k)!; expect(a.rows).toEqual(b.rows); const r = solve(parseLevel(a)); expect(r.verdict).toBe('solved'); expect(r.moves.length).toBe(a.moves.length); expect(r.moves.length).toBeGreaterThan(9) }, 60000) });
it('traductions complètes', () => { const k = Object.keys(LANGS.fr[1]); for (const l in LANGS) { expect(Object.keys(LANGS[l][1])).toEqual(k); expect(Object.values(LANGS[l][1]).every(Boolean)).toBe(true) } for (const l of [...LEVELS, ...SECRETS]) expect(k).toContain('n.' + l.id) });
it('import : refuse un fichier abîmé', () => { expect(() => clean({})).toThrow(); expect(() => clean({ rows: ['zz'] })).toThrow(); expect(clean({ rows: ['@ E'], name: '<b>' }).rows).toEqual(['@ E']) }); void HEAD;
