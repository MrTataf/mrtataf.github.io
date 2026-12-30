// Sauvegarde locale, petits outils d'interface partagés.
import { choisir } from './textes.js'; const CLE = 'bounce-chaos';
export const S = { partie: null, vu: { am: [], rel: [], syn: [] }, st: { parties: 0, victoires: 0, score: 0, loin: 0, billes: 0, detruits: 0, max: 0, chaine: 0, mult: 1, absolus: 0, temps: 0, pris: {} }, lanceur: 'classique', labo: null, labos: [], o: {} };
try { const q = JSON.parse(localStorage.getItem(CLE) || '{}'); Object.assign(S, q, { st: { ...S.st, ...q.st }, vu: { ...S.vu, ...q.vu } }) } catch { }
S.o = { musique: .7, effets: 1, asmr: 0, vibre: 1, sens: 'd', lacher: 0, ralenti: 1, mouv: matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1, doux: 0, dalt: 0, q: 'a', lang: (navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en', ...S.o }; choisir(S.o.lang);
export const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(S)) } catch { } };
export const h = (b, a = {}, ...E) => { const e = document.createElement(b); for (const [k, v] of Object.entries(a || {})) if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v); e.append(...E.flat(9).filter(x => x != null && x !== false)); return e };
export const $ = s => document.querySelector(s), J = { v: '' }; // J : objets vivants (scène, son, fonctions de navigation), rempli par jeu.js
export const vibrer = m => { if (S.o.vibre && navigator.vibrate) try { navigator.vibrate(m) } catch { } };
export const feuille = (E, c = '') => { const f = $('#feuille'); f.className = c; f.replaceChildren(...[E].flat(9).filter(Boolean)); f.hidden = false; f.scrollTop = 0; return f }, ferme = () => { $('#feuille').hidden = true; $('#feuille').replaceChildren() };
export const clic = f => e => { J.son.demarre(); J.son.clic(); f(e) };
export const boite = (E, B) => { $('#boite').replaceChildren(h('div', { class: 'b' }, E, h('div', { class: 'rang' }, B.map(([x, f, c]) => h('button', { class: c || 'petit', onclick: clic(f) }, x))))); $('#boite').hidden = false }, fermerBoite = () => { $('#boite').hidden = true; $('#boite').replaceChildren() };
let mt = 0; export const msg = x => { const m = $('#msg'); m.textContent = x; m.hidden = false; clearTimeout(mt); mt = setTimeout(() => m.hidden = true, 2600) };
