// Ouvrier : sculpte les bâtiments aux arêtes fines hors du fil principal, pour les vues de près.
import { Pate } from './geo.js'; import { modele, pont } from './modeles.js';
self.onmessage = e => { const { k, t, g, L } = e.data; Pate.leger = false; const q = t === 'pont' ? pont(L) : modele(t, g), o = {}, tr = []; for (const n of ['position', 'normal', 'color', 'aM', 'aE']) { o[n] = q.attributes[n].array; tr.push(o[n].buffer) } self.postMessage({ k, o }, tr) };
