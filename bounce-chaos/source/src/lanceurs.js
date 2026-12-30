// Lanceurs : chacun change les conditions de départ. `faut` = tableaux terminés dans une même partie pour le débloquer.
export const LANCEURS = [
  { id: 'classique', am: {}, billes: 0, faut: 0 },
  { id: 'volt', am: { arc: 1, conduc: 1 }, billes: -2, faut: 3 },
  { id: 'titan', am: { plomb: 2 }, billes: -2, faut: 6 }
];
