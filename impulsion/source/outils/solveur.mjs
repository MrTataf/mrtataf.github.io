// Essaie des milliers de tirs réels et mesure la marge de réussite autour de chacun.
export function explorer(M, n, { da = 2, dp = .04 } = {}) {
  const C = [], [a0, a1, p0 = 0] = n.balayage || [-10, 190]; for (let a = a0; a <= a1; a += da) for (let p = Math.max(dp, p0); p <= 1.0001; p += dp) { const t = M.arrondir({ a, p }), m = new M.Machine(n, t).resultat(); C.push({ ...t, g: m.fini.gagne, e: m.etoiles || 0, T: m.fini.t, c: m.chaine }) } return C;
}
export const DOIGT = [1, .015]; // ce qu'un doigt rate sans réglage fin : 1 degré, 1,5 % de puissance
export function marge(M, n, t, bits = 1, [A, P] = DOIGT) { let ok = 0, k = 0; for (const u of [-1, -.5, 0, .5, 1]) for (const v of [-1, -.5, 0, .5, 1]) { const m = new M.Machine(n, M.arrondir({ a: t.a + u * A, p: t.p + v * P })).resultat(); k++; if (m.fini.gagne && (m.etoiles & bits) === bits) ok++ } return ok / k }
export function meilleur(M, n, C, bits = 1, garde = 26) {
  let L = C.filter(c => c.g && (c.e & bits) === bits); const v = c => L.reduce((s, q) => s + (Math.abs(q.a - c.a) < 4.1 && Math.abs(q.p - c.p) < .081 ? 1 : 0), 0); L.forEach(c => c.v = v(c)); L.sort((a, b) => b.v - a.v); let best = null;
  const essai = c => { const q = new M.Machine(n, { a: c.a, p: c.p }).resultat(); if (!q.fini.gagne || (q.etoiles & bits) !== bits) return 0; const m = marge(M, n, c, bits); if (!best || m > best.m) best = { a: c.a, p: c.p, m }; return m };
  for (const c of L.slice(0, garde)) { if (essai(c) >= 1) break } if (best && best.m < 1) for (const [x, y] of [[.7, 0], [-.7, 0], [0, .01], [0, -.01], [.7, .01], [-.7, -.01], [.7, -.01], [-.7, .01]]) essai(M.arrondir({ a: best.a + x, p: best.p + y })); return best;
}
