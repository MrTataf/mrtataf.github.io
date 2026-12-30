// Le relief de chaque type de cible : une forme, une couleur et un symbole propres à chacun.
import * as THREE from 'three'; import { pre, uni, tour, anneau, extr, etoile, poly, trait, gelule, boule, T } from './matiere.js';
export const COUL = { bleue: '#1f8bff', or: '#ffb300', violette: '#a63bff', verte: '#19c95f', rouge: '#ff3b2f', metal: '#a9b7c9', double: '#ff5fb0', jumelle: '#12cfd8', levier: '#fff1d6' };
export const COULD = { ...COUL, bleue: '#2a55c9', or: '#ffe600', verte: '#e8fff4', rouge: '#d45500', violette: '#e58cff' }; // palette daltonienne : écarts de clarté marqués
const CR = '#fff6e0', dome = [[.222, .02], [.214, .09], [.17, .155], [.1, .19], [0, .2]], socle = k => pre(tour([[0, -.14], [.24, -.14], [.268, -.07], [.27, .01], [.25, .045], [.218, .05]]), k, .95, .24);
const tete = {
  bleue: C => [socle('#c7d6ea'), pre(tour(dome), C.bleue, .05, .1, .16), pre(anneau(.12, .013, 0, 0, .178), '#bfe2ff', 0, .2, .3)],
  or: C => [socle('#fff0b8'), pre(tour(dome), C.or, .55, .2, .22), pre(extr(etoile(5, .165, .075), .05, .15), '#fff4b0', .3, .2, .55)],
  violette: C => [socle('#e9d2ff'), pre(new THREE.CylinderGeometry(.09, .235, .2, 6, 1).rotateX(Math.PI / 2).translate(0, 0, .12).toNonIndexed(), C.violette, .1, .06, .28), pre(new THREE.CylinderGeometry(0, .09, .05, 6, 1).rotateX(Math.PI / 2).translate(0, 0, .245).toNonIndexed(), '#f0d9ff', 0, .1, .5)],
  verte: C => [socle('#d5ffe0'), pre(tour(dome), C.verte, .05, .12, .24), pre(extr(poly([[.03, .17], [-.1, -.02], [-.015, -.02], [-.04, -.17], [.1, .035], [.015, .035], [.075, .17]]), .05, .15, .01), CR, 0, .3, .8)],
  rouge: C => [pre(extr(etoile(9, .285, .215), .1, -.08, .012), '#5a0f16', .3, .4), pre(tour(dome), C.rouge, .1, .16, .28), pre(extr(etoile(4, .14, .05), .05, .15), '#ffd9a8', 0, .3, .8)],
  metal: C => { const h = etoile(3, .27, .27, 0), t = new THREE.Path(); t.absarc(0, 0, .11, 0, T, true); h.holes.push(t); return [pre(extr(h, .2, -.1, .02), C.metal, 1, .28), pre(tour([[0, .02], [.12, .02]], 20), '#2b3444', .6, .5), pre(anneau(.17, .014, 0, 0, .12), '#e8f0fa', 1, .2)] },
  double: C => [socle('#ffd3ea'), pre(tour([[.222, .02], [.21, .12], [.18, .15], [0, .15]]), C.double, .05, .15, .25), pre(uni([trait([[-.14, .055], [-.04, -.055]], .034, .05, .17), trait([[-.14, -.055], [-.04, .055]], .034, .05, .17), trait([[.02, .06], [.06, .1], [.11, .1], [.14, .06], [.025, -.095], [.15, -.095]], .034, .05, .17)]), CR, 0, .3, .85)],
  jumelle: C => [socle('#c8fbff'), pre(tour(dome), C.jumelle, .05, .12, .24), pre(anneau(.07, .02, -.05, 0, .19, T, 18), CR, 0, .3, .8), pre(anneau(.07, .02, .05, 0, .2, T, 18), CR, 0, .3, .8)],
  levier: C => [pre(tour([[0, -.14], [.27, -.14], [.27, .06], [.24, .09], [0, .09]], 8), '#ff7a3c', .4, .3, .25), pre(anneau(.13, .028, 0, 0, .12, T * .74, 20), C.levier, 0, .3, .9), pre(extr(poly([[.04, -.2], [.04, -.05], [-.07, -.13]]), .04, .1, .006), C.levier, 0, .3, .9)]
};
const barre = (k, C) => { const s = k === 'or' ? '#fff0b8' : '#c7d6ea'; return [pre(gelule(.17, .9).scale(1, 1, .8).translate(0, 0, -.05), s, .95, .24), pre(gelule(.132, .88).scale(1, 1, .9).translate(0, 0, .07), C[k], k === 'or' ? .5 : .05, .13, .2), ...(k === 'or' ? [pre(extr(etoile(5, .12, .055), .04, .175), '#fff4b0', .3, .2, .55)] : [pre(gelule(.02, .5).translate(0, .045, .185), '#cfe8ff', 0, .2, .4)])] };
export const geoCible = (k, b, C = COUL) => uni((b ? barre(k, C) : tete[k](C)).map(g => g.index ? g.toNonIndexed() : g));
