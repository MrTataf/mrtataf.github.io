import { fabriquerOrchestre, fabriquerSolo } from './atelier.js';
onmessage = e => { const { id, genre, P } = e.data; try { postMessage({ id, m: genre === 'solo' ? fabriquerSolo(P) : fabriquerOrchestre(P) }) } catch (x) { postMessage({ id, ko: x.message }) } };
