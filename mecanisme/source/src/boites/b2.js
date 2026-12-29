// Boîte 2 : la boîte aux symboles. Six faces, un fil invisible, trois tiges à accorder, une lanterne.
import { TAU } from '../moteur.js'; const P8 = TAU / 8, PI = Math.PI; export const TOURS2 = 4, FIN2 = TOURS2 * TAU;
const cour = (...K) => ({ de: 'couronne', courbe: K.map(([t, v]) => [t * TAU, v]) }), med = n => ({ t: 'tourne', boucle: true, de: n * P8, cran: P8, fige: { '@fil': 1 }, son: 'laiton' });
const lev = { t: 'glisse', min: -1, max: 1, cran: 1, si: { '@fil': 1, goupille: [0, .18] }, fige: { '@goupille': 1 }, son: 'laiton', vue: 'coeur' };
export default {
  id: 'b2', vues: ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'coeur', 'haut'],
  pieces: {
    barre: { t: 'glisse', min: 0, max: 1, si: { plaque: 0 }, aimant: [0, 1], attire: .3, son: 'laiton', vue: 'f0' },
    plaque: { t: 'glisse', min: 0, max: 1, si: { barre: 1 }, aimant: [0, 1], attire: .25, son: 'bois', vue: 'f0' },
    bouton: { t: 'appuie', appuie: true, ressort: true, min: 0, max: 1, fige: { '@verre': 1 }, son: 'clic', vue: 'f3' },
    sortie: { t: 'glisse', min: 0, max: 1, fixe: true },
    m1: { ...med(3), vue: 'f1' }, m2: { ...med(6), vue: 'f2' }, m4: { ...med(5), vue: 'f4' }, m5: { ...med(2), vue: 'f5' },
    ailes: { t: 'tourne', min: 0, max: 1, fixe: true },
    la: { ...lev }, lb: { ...lev }, lc: { ...lev },
    t1: { lie: { somme: { la: 1, lb: 1 } } }, t2: { lie: { somme: { lb: 1, lc: 1 } } }, t3: { lie: { somme: { la: 1, lc: 1 }, plus: -2 } },
    goupille: { t: 'glisse', min: 0, max: 1, si: { '@fil': 1 }, fige: { '@goupille': 1 }, aimant: [0, 1], attire: .1, limite: p => { for (const [k, x] of [['t1', .16], ['t2', .47], ['t3', .79]]) if (Math.abs(p.val(k)) > .02) return [0, x]; return [0, 1] }, son: 'laiton', vue: 'coeur' },
    poignees: { t: 'tourne', min: 0, max: 1, fixe: true },
    couronne: { t: 'tourne', min: 0, max: FIN2, si: { '@goupille': 1 }, fige: { '@lanterne': 1 }, aimant: FIN2, attire: .5, vif: true, son: 'engrenage', pas: TAU / 18, vue: 'haut', ample: true, pente: .55 },
    pied: { t: 'tourne', min: 0, max: PI, aimant: [0, PI], attire: .5, son: 'laiton', vue: 'pied', ouvre: 'piedT', secret: true },
    toit: { lie: cour([.1, 0], [2.4, 1]) }, baleines: { lie: cour([1.5, 0], [3.2, 1]) }, cage: { lie: cour([2.3, 0], [3.6, 1]) }, feu: { lie: cour([3.3, 0], [4, 1]) },
  },
  objets: { monture: { prise: { plaque: [.6, 1] } }, verre: { prise: { '@verre': 1 } }, oeil: { de: 'nulle part' }, fragment: { prise: { '@lanterne': 1 } }, croquis: { doc: true, prise: { pied: [2.2, PI] } } },
  unions: [{ a: 'monture', b: 'verre', donne: 'oeil' }], places: {},
  actes: {
    verre: { quand: { bouton: 1 }, fais: [['sortie', 1, .05, .45]], sons: [[0, 'ressort'], [.2, 'verre']], vue: 'f3' },
    fil: { quand: { m1: 0, m2: 0, m4: 0, m5: 0 }, fais: [['ailes', 1, .9, 3.4]], sons: [[0, 'verrou'], [.35, 'verrou'], [.9, 'grince'], [1.5, 'bois'], [2.1, 'bois'], [2.8, 'bois'], [4.1, 'verrou']], vue: 'large', film: 4.6, tension: 1 },
    goupille: { quand: { goupille: 1 }, fais: [['poignees', 1, .5, .9]], sons: [[0, 'serrure'], [.5, 'ressort'], [1.3, 'clic']], vue: 'haut', film: 1.8 },
    lanterne: { quand: { couronne: FIN2 }, sons: [[0, 'verrou'], [.3, 'cristal']], vue: 'large', film: 5, tension: 2 },
  },
  solution: [
    { id: 'plaque', vue: 'f0', fait: { '#monture': '!la' }, g: [['va', 'barre', 1], ['va', 'plaque', 1], ['prend', 'monture']] },
    { id: 'verre', vue: 'f3', fait: { '#verre': '!la' }, g: [['va', 'bouton', 1], ['prend', 'verre']] },
    { id: 'oeil', fait: { '#oeil': '!nulle part' }, g: [['unit', 'monture', 'verre']] },
    { id: 'fil', vue: 'f1', encre: 1, fait: { '@fil': 1 }, g: [['va', 'm1', 0], ['va', 'm2', 0], ['va', 'm4', 0], ['va', 'm5', 0]] },
    { id: 'tiges', vue: 'coeur', fait: { t1: 0, t2: 0, t3: 0 }, g: [['va', 'goupille', 0], ['va', 'la', 1], ['va', 'lb', -1], ['va', 'lc', 1]] },
    { id: 'goupille', vue: 'coeur', fait: { '@goupille': 1 }, g: [['va', 'goupille', 1]] },
    { id: 'couronne', vue: 'haut', fait: { '@lanterne': 1 }, g: [['va', 'couronne', FIN2]] },
    { id: 'fragment', vue: 'large', fait: { '#fragment': '!la' }, g: [['prend', 'fragment']] },
  ],
  fin: { '#fragment': 'sac' }, secret: 'croquis', secretG: [['va', 'pied', PI], ['prend', 'croquis']],
};
