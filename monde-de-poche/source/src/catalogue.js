// Tout ce qui se construit. w, d : emprise ; bois, pierre : coût ; trav : effort ; lit : logements ; poste : [métier, places]
export const BAT = {
  camp: { w: 1.3, d: .85, fam: 'fixe', bois: 0, pierre: 0, trav: 1, lit: 2, et: 9, confort: -4, seuil: 0, porte: 0 },
  chaumiere: { w: 1.1, d: .85, fam: 'maison', bois: 8, pierre: 2, trav: 19, lit: 2, var: 3, ech: .95, porte: -.2, et: 1, confort: 4 },
  colombage: { w: 1.25, d: 1, fam: 'maison', bois: 14, pierre: 6, trav: 32, lit: 4, var: 4, ech: 1.35, porte: -.24, et: 2, confort: 9 },
  pierre: { w: 1.2, d: .88, fam: 'maison', bois: 8, pierre: 16, trav: 37, lit: 4, var: 3, ech: 1.05, et: 3, confort: 13 },
  puits: { w: .5, d: .5, fam: 'vie', bois: 2, pierre: 6, trav: 10, et: 1 },
  potager: { w: 1.15, d: .9, fam: 'travail', champ: 1, bois: 4, pierre: 0, trav: 9, poste: ['jardinier', 1], et: 1, seuil: 1 },
  bucheron: { w: .95, d: .75, fam: 'travail', bois: 6, pierre: 2, trav: 16, poste: ['bucheron', 2], ech: .8, porte: -.15, et: 1 },
  carriere: { w: 1, d: .8, fam: 'travail', bois: 6, pierre: 0, trav: 14, poste: ['tailleur', 2], et: 1 },
  ponton: { w: .55, d: 1.5, fam: 'travail', eau: 1, bois: 8, pierre: 0, trav: 16, poste: ['pecheur', 1], et: 1, porte: 0 },
  pont: { w: 1.9, d: .5, fam: 'chemin', bois: 8, pierre: 2, trav: 13, et: 1, eau: 1 },
  champ: { w: 1.9, d: 1.35, fam: 'travail', champ: 1, bois: 2, pierre: 0, trav: 9, poste: ['fermier', 1], et: 2, seuil: 0 },
  moulin: { w: 1.15, d: 1.15, fam: 'travail', bois: 14, pierre: 18, trav: 43, poste: ['meunier', 1], ech: 1.3, et: 2 },
  boulangerie: { w: 1.3, d: .95, fam: 'travail', bois: 12, pierre: 10, trav: 33, poste: ['boulanger', 1], ech: 1, porte: -.35, et: 2 },
  grange: { w: 1.45, d: 1.05, fam: 'travail', bois: 16, pierre: 4, trav: 29, ech: 1.1, et: 2 },
  scierie: { w: 1.2, d: .95, fam: 'travail', bois: 12, pierre: 8, trav: 32, poste: ['scieur', 1], ech: .95, porte: -.2, et: 3, roue: 1 },
  enclos: { w: 1.6, d: 1.25, fam: 'vie', bois: 8, pierre: 0, trav: 13, et: 2, plat: 0 },
  ruche: { w: .5, d: .3, fam: 'vie', bois: 3, pierre: 0, trav: 4, et: 2 },
  place: { w: 1.75, d: 1.75, fam: 'vie', bois: 2, pierre: 16, trav: 22, et: 2, ras: 1, plat: 1, seuil: 0 },
  auberge: { w: 1.55, d: 1.15, fam: 'vie', bois: 20, pierre: 16, trav: 48, poste: ['aubergiste', 1], ech: 1.4, et: 3 },
  chapelle: { w: 1.7, d: .8, fam: 'vie', bois: 14, pierre: 30, trav: 58, ech: 1.2, et: 3, porte: 0 },
  lanterne: { w: .16, d: .16, fam: 'decor', bois: 1, pierre: 0, trav: 2, et: 1, seuil: 0, beau: 2 },
  banc: { w: .36, d: .16, fam: 'decor', bois: 1, pierre: 0, trav: 2, et: 1, seuil: 0, beau: 1.5 },
  massif: { w: .42, d: .36, fam: 'decor', bois: 0, pierre: 1, trav: 2, var: 4, et: 1, seuil: 0, beau: 3 },
  fontaine: { w: .56, d: .56, fam: 'decor', bois: 0, pierre: 10, trav: 12, et: 3, seuil: 0, beau: 7 }
};
export const RESS = ['bois', 'pierre', 'legume', 'poisson', 'ble', 'farine', 'pain'];
