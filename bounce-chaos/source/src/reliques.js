// Reliques : elles changent les règles de toute la partie. Certaines ont une contrepartie.
export const REL = [
  { id: 'coeur', st: s => { s.absolu += 1 } },
  { id: 'cyclone', st: s => { s.centre = (s.centre || 0) + 2.2 } },
  { id: 'espoir', st: s => { s.derniere += 1 }, on: { tir(M) { if (!M.reserve) M.pluie(4) } } },
  { id: 'couronne', st: s => { s.acier *= 1.8 } },
  { id: 'miroir', on: { tir(M, n, a) { if (M.tirs % 2 === 1) { const b = M.lancer(-a, 1); if (b) b.lancee = 0 } } } },
  { id: 'quantique', on: { faille(M, n, b) { if (b.gen < 3 && M.tous('quant', 2)) M.enfant(b, -b.vx + 2, b.vy) } } },
  { id: 'fragsuper', on: { boom(M, n, x, y, R, prof) { if (prof < 90 && M.tous('fragsuper', 12)) M.plus(16, 'boom', { x, y, R: 2.6, d: 5, prof: 2, src: 'nova' }) } } },
  { id: 'bombe', st: s => { s.souffle *= 1.5; s.boomD += 1; s.reserve -= 1 }, on: { impact(M, n, b) { if (!b.gen && b.imp === 1) M.plus(2, 'boom', { x: b.x, y: b.y, R: 1, d: 2, prof: 0 }) } } },
  { id: 'sablier', st: s => { s.g *= .8; s.lent *= .88 }, on: {} },
  { id: 'ressortor', on: { capte(M, n, b) { if (!b.gen) M.pluie(3) } }, st: s => { s.panier *= 1.2 } }
];
