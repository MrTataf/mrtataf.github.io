// Boîte 1 : le coffret de noyer. Données pures : aucune forme, aucun affichage.
import { TAU } from '../moteur.js'; const P12 = TAU / 12, PI = Math.PI; export const TOURS = 5, FIN = TOURS * TAU;
const mani = (...K) => ({ de: 'manivelle', courbe: K.map(([t, v]) => [t * TAU, v]) });
export default {
  id: 'b1', vues: ['face', 'dos', 'serrure', 'droite', 'dessus', 'socle'],
  pieces: {
    disque: { t: 'tourne', boucle: true, de: 4 * P12, cran: P12, fige: { '@dos': 1 }, son: 'laiton', vue: 'dos' },
    couronne: { t: 'tourne', boucle: true, de: 9 * P12, cran: P12, fige: { '@dos': 1 }, son: 'laiton', vue: 'dos' },
    tiroir: { t: 'glisse', min: 0, max: .55, si: { '@dos': 1 }, son: 'bois', aimant: [.07, .55], vue: 'dos', ouvre: 'tiroir' },
    cleTige: { t: 'tourne', min: 0, max: PI, dans: 'cle', aimant: [0, PI], attire: .5, son: 'laiton' },
    cleDent: { t: 'tourne', min: 0, max: PI / 2, dans: 'cle', si: { cleTige: [2.6, PI] }, aimant: [0, PI / 2], attire: .4, son: 'laiton' },
    ecusson: { t: 'tourne', min: 0, max: 2.2, aimant: [0, 2.2], attire: .5, son: 'laiton', vue: 'serrure' },
    tourneCle: { t: 'tourne', min: 0, max: PI / 2, si: { '#cle': 'serrure' }, fige: { '@flancs': 1 }, aimant: [0, PI / 2], attire: .3, vif: true, son: 'cle', vue: 'serrure' },
    flancs: { t: 'tourne', min: 0, max: 1, fixe: true },
    vis: { t: 'tourne', min: 0, max: 2 * TAU, si: { '#rosace': 'la' }, aimant: 2 * TAU, attire: .5, son: 'vis', pas: P12, vue: 'dessus' },
    manivelle: { t: 'tourne', min: -.5, max: FIN, ressort: p => p.o.rosace !== 'axe' || p.v.manivelle < 0, limite: p => p.o.rosace === 'axe' ? [0, FIN] : [-.5, 0], si: { '@flancs': 1 }, fige: { '@eclos': 1 }, aimant: FIN, attire: .5, vif: true, son: 'engrenage', pas: TAU / 14, vue: 'droite', ample: true, tourneVue: .7, pente: .36 },
    socle: { t: 'glisse', min: 0, max: .34, aimant: [0, .34], son: 'bois', vue: 'socle', ouvre: 'socleT', secret: true },
    tour: { lie: { de: 'manivelle', plat: 0, k: 1 } },
    lune: { lie: mani([.1, 0], [1.4, 1]) }, // les deux moitiés du couvercle
    gradin1: { lie: mani([1.1, 0], [2.3, 1]) }, gradin2: { lie: mani([1.9, 0], [3.1, 1]) }, gradin3: { lie: mani([2.7, 0], [3.9, 1]) },
    petales: { lie: mani([3.7, 0], [4.85, 1]) }, eclat: { lie: mani([4.3, 0], [5, 1]) },
  },
  objets: { cle: { prise: { tiroir: [.32, .6] } }, rosace: { prise: { vis: [2 * TAU - .6, 2 * TAU] } }, fragment: { prise: { '@eclos': 1 } }, photo: { doc: true, prise: { socle: [.2, .4] } } },
  places: { serrure: { objets: ['cle'], si: { ecusson: [1.5, 2.2] }, forme: { cle: { cleTige: PI, cleDent: PI / 2 } }, vue: 'serrure' }, axe: { objets: ['rosace'], si: { '@flancs': 1 }, vue: 'droite' } },
  actes: {
    dos: { quand: { disque: 0, couronne: 0 }, fais: [['tiroir', .07, .35, .35]], sons: [[0, 'verrou'], [.35, 'glisse']], vue: 'dos' },
    flancs: { quand: { tourneCle: PI / 2 }, fais: [['flancs', 1, .5, 2.6]], sons: [[0, 'serrure'], [.5, 'grince'], [2.5, 'bois'], [2.75, 'bois']], vue: 'droite', film: 3.2, tension: 1 },
    eclos: { quand: { manivelle: FIN }, sons: [[0, 'verrou'], [.3, 'cristal']], vue: 'coeur', film: 4, tension: 2 },
  },
  solution: [
    { id: 'disques', vue: 'dos', fait: { '@dos': 1 }, g: [['va', 'disque', 0], ['va', 'couronne', 0]] },
    { id: 'tiroir', vue: 'dos', fait: { '#cle': '!la' }, g: [['va', 'tiroir', .55], ['prend', 'cle']] },
    { id: 'plie', fait: { cleTige: PI, cleDent: PI / 2 }, g: [['va', 'cleTige', PI], ['va', 'cleDent', PI / 2]] },
    { id: 'serrure', vue: 'serrure', fait: { '#cle': 'serrure' }, g: [['va', 'ecusson', 2.2], ['pose', 'cle', 'serrure']] },
    { id: 'tourne', vue: 'serrure', fait: { '@flancs': 1 }, g: [['va', 'tourneCle', PI / 2]] },
    { id: 'rosace', vue: 'dessus', fait: { '#rosace': '!la' }, g: [['va', 'vis', 2 * TAU], ['prend', 'rosace']] },
    { id: 'axe', vue: 'droite', fait: { '#rosace': 'axe' }, g: [['pose', 'rosace', 'axe']] },
    { id: 'manivelle', vue: 'droite', fait: { '@eclos': 1 }, g: [['va', 'manivelle', FIN]] },
    { id: 'fragment', vue: 'coeur', fait: { '#fragment': '!la' }, g: [['prend', 'fragment']] },
  ],
  fin: { '#fragment': 'sac' }, secret: 'photo', secretG: [['va', 'socle', .34], ['prend', 'photo']],
};
