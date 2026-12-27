// Sésame — les 100 portes. [famille, réglages] ; une porte à sceaux enchaîne plusieurs énigmes. Pour ajouter des portes : compléter la liste (10 par monde).
const V = [
  { N: 5, L: [[2, 2, 0], [2, 2, 1], [4, 2, 0], [3, 2, 1], [3, 2, 0], [0, 2, 0]], s: [0, 1, 1, 1, 1, 0] },
  { N: 5, L: [[2, 2, 0], [3, 2, 0], [3, 2, 1], [4, 2, 1], [0, 2, 0], [0, 2, 0], [4, 3, 0]], s: [0, 3, 1, 1, 2, 0, 2] },
  { N: 6, L: [[2, 2, 0], [3, 2, 1], [0, 3, 0], [3, 2, 1], [2, 2, 1], [1, 3, 0], [1, 2, 1], [4, 3, 1], [5, 3, 1], [0, 2, 0], [0, 2, 1]], s: [0, 2, 1, 4, 2, 1, 4, 1, 2, 4, 3] },
  { N: 6, L: [[2, 2, 0], [1, 2, 0], [5, 3, 1], [0, 2, 1], [3, 2, 0], [5, 2, 0], [4, 3, 1], [4, 2, 0], [5, 2, 0], [3, 2, 0], [1, 2, 1]], s: [0, 2, 0, 3, 4, 4, 0, 3, 0, 2, 3] },
  { N: 6, L: [[2, 2, 0], [2, 3, 1], [5, 2, 1], [0, 2, 1], [0, 3, 0], [5, 2, 0], [3, 3, 1], [1, 3, 1], [1, 2, 0], [3, 2, 0]], s: [0, 2, 4, 0, 2, 2, 2, 3, 4, 4] },
  { N: 6, L: [[2, 2, 0], [1, 2, 0], [1, 2, 1], [5, 3, 1], [0, 2, 1], [4, 3, 0], [3, 2, 1], [2, 3, 1], [0, 2, 1], [0, 2, 0], [5, 2, 0]], s: [0, 4, 3, 3, 0, 2, 2, 0, 4, 3, 3] },
];
const J = (cap, i, q) => ({ cap, dep: cap.map((c, k) => k ? 0 : c), but: [i, q] });
export const PORTES = [
  // 1 — Le Manoir
  ['trace', { c: 3, r: 3, n: 7 }], ['compte', { cibles: 2, nb: 4 }], ['lumieres', { c: 3, r: 3, k: 1 }], ['intrus', { tailles: [[3, 3], [3, 4], [4, 4]] }], ['circuit', { c: 3, r: 3 }],
  ['ombre', { dessins: ['cle'], prof: .8 }], ['paires', { c: 3, r: 4 }], ['anneaux', { n: 2, max: 3 }], ['memoire', { n: 4, l: 4 }], { sceaux: [['trace', { c: 3, r: 4, n: 10 }], ['circuit', { c: 3, r: 3 }], ['lumieres', { c: 3, r: 3, k: 2 }]] },
  // 2 — La Serre
  ['fils', { c: 4, r: 4, n: 3 }], ['balance', { sol: [3, 5], autres: [2, 7] }], ['laser', { c: 4, r: 4, n: 2 }], ['manque', { regles: ['f'], tours: 2, choix: 3 }], ['verrous', V[0]],
  ['taquin', { c: 3, r: 2, k: 6 }], ['trace', { c: 4, r: 4, n: 14 }], ['potions', { n: 3 }], ['compte', { cibles: 3, nb: 4, leurres: 3 }], { sceaux: [['intrus', { tailles: [[4, 4], [4, 5]] }], ['laser', { c: 4, r: 4, n: 3 }], ['anneaux', { n: 2, liens: [[1]], max: 3 }]] },
  // 3 — Le Tombeau
  ['symboles', { type: 1 }], ['circuit', { c: 4, r: 4 }], ['tour', { n: 3 }], ['lumieres', { c: 3, r: 3, k: 2 }], ['ombre', { dessins: ['ancre'], prof: 1 }],
  ['jarres', J([7, 4, 3], 1, 3)], ['places', { vide: 5 }], ['memoire', { n: 4, l: 5 }], ['fils', { c: 5, r: 5, n: 4 }], { sceaux: [['symboles', { type: 1 }], ['balance', { sol: [4, 6], autres: [3, 9] }], ['manque', { regles: ['c'], tours: 2, choix: 4 }]] },
  // 4 — Le Glacier
  ['laser', { c: 4, r: 5, n: 3, gemmes: 2 }], ['paires', { c: 4, r: 4 }], ['verrous', V[1]], ['intrus', { tailles: [[4, 4], [4, 5], [5, 5]], genre: ['angle', 'taille', 'forme'] }], ['taquin', { c: 3, r: 2, k: 14 }],
  ['compte', { cibles: 2, nb: 6, leurres: 5, noir: true }], ['anneaux', { n: 3, liens: [[1]], max: 3 }], ['balance', { sol: [2, 4, 7], autres: [5, 8] }], ['trace', { c: 4, r: 5, n: 18 }], { sceaux: [['places', { vide: 5 }], ['fils', { c: 4, r: 5, n: 4 }], ['ombre', { dessins: ['coeur'], prof: 1 }]] },
  // 5 — L'Horlogerie
  ['manque', { regles: ['f', 'c'], tours: 3, choix: 4 }], ['potions', { n: 4 }], ['symboles', { type: 2 }], ['circuit', { c: 4, r: 5 }], ['jarres', J([5, 3, 2], 0, 4)],
  ['lumieres', { c: 3, r: 4, k: 3 }], ['ombre', { dessins: ['maison', 'chat'], prof: 1 }], ['laser', { c: 5, r: 5, n: 4, gemmes: 2, leurres: 1 }], ['tour', { n: 3 }], { sceaux: [['verrous', V[1]], ['memoire', { n: 5, l: 5 }], ['anneaux', { n: 3, liens: [[1], [2]], max: 2 }]] },
  // 6 — Les Abysses
  ['fils', { c: 5, r: 5, n: 5 }], ['compte', { cibles: 3, nb: 6, leurres: 4, bouge: true }], ['taquin', { c: 3, r: 3, k: 10 }], ['places', { vide: 8 }], ['intrus', { tailles: [[4, 5], [5, 5], [5, 6]], genre: ['miroir', 'teinte', 'angle'] }],
  ['balance', { sol: [3, 5, 9], autres: [4, 6, 11] }], ['trace', { c: 5, r: 5, n: 22 }], ['memoire', { n: 6, l: 5 }], ['paires', { c: 4, r: 5 }], { sceaux: [['symboles', { type: 2 }], ['potions', { n: 4 }], ['ombre', { dessins: ['poisson'], prof: 1.1 }]] },
  // 7 — Le Volcan
  ['circuit', { c: 5, r: 5 }], ['jarres', J([7, 5, 2], 1, 4)], ['laser', { c: 5, r: 6, n: 5, gemmes: 2, leurres: 2 }], ['manque', { regles: ['f', 'n'], tours: 3, choix: 5 }], ['verrous', V[2]],
  ['anneaux', { n: 3, liens: [[1], [2]], max: 4 }], ['symboles', { type: 3 }], ['lumieres', { c: 4, r: 4, k: 3 }], ['ombre', { dessins: ['arbre', 'fusee'], prof: 1.1 }], { sceaux: [['taquin', { c: 3, r: 3, k: 10 }], ['compte', { cibles: 3, nb: 5, leurres: 5, couleurs: true, noir: true }], ['fils', { c: 5, r: 5, n: 4 }]] },
  // 8 — Le Temple rouge
  ['tour', { n: 4 }], ['places', { vide: 10 }], ['potions', { n: 5 }], ['trace', { c: 5, r: 6, n: 27 }], ['balance', { sol: [4, 6, 9], autres: [3, 7, 12, 14] }],
  ['intrus', { tailles: [[5, 5], [5, 6], [5, 6]], genre: ['miroir', 'angle', 'taille'], noir: true }], ['memoire', { n: 6, l: 6 }], ['jarres', J([8, 5, 2], 0, 2)], ['taquin', { c: 3, r: 3, k: 16 }], { sceaux: [['laser', { c: 5, r: 5, n: 5, gemmes: 3, leurres: 2 }], ['manque', { regles: ['f', 'c', 'n'], tours: 2, choix: 5 }], ['verrous', V[2]]] },
  // 9 — La Station
  ['fils', { c: 6, r: 6, n: 6 }], ['symboles', { type: 4 }], ['circuit', { c: 5, r: 6 }], ['anneaux', { n: 4, liens: [[1], [2], [3]], max: 3 }], ['ombre', { dessins: ['parapluie', 'champi', 'note'], prof: 1.15 }],
  ['verrous', V[3]], ['compte', { cibles: 3, nb: 7, leurres: 5, couleurs: true, bouge: true }], ['lumieres', { c: 4, r: 4, k: 4 }], ['paires', { c: 4, r: 6 }], { sceaux: [['jarres', J([7, 4, 3], 2, 2)], ['memoire', { n: 6, l: 6 }], ['laser', { c: 5, r: 6, n: 6, gemmes: 2, leurres: 2 }]] },
  // 10 — Le Ciel
  ['potions', { n: 6 }], ['manque', { regles: ['f', 'c', 'n'], tours: 4, choix: 5 }], ['trace', { c: 6, r: 6, n: 33 }], ['places', { vide: 11 }], ['laser', { c: 6, r: 7, n: 7, gemmes: 3, leurres: 3 }],
  ['symboles', { type: 5 }], ['taquin', { c: 3, r: 3, k: 24 }], ['balance', { sol: [5, 8, 11, 13], autres: [6, 9, 17, 12] }], ['verrous', V[4]], { sceaux: [['circuit', { c: 5, r: 5 }], ['anneaux', { n: 4, liens: [[1], [2], [3]], max: 2 }], ['fils', { c: 5, r: 5, n: 5 }], ['lumieres', { c: 4, r: 4, k: 4 }], ['ombre', { dessins: ['couronne'], prof: 1.2 }]] },
];
