/** Calculs lourds hors du fil d'affichage. */
import { compute } from './compute';
onmessage = e => { const { id, ...j } = e.data; try { postMessage({ id, ok: compute(j, p => postMessage({ id, tick: p })) }) } catch (x) { postMessage({ id, err: String(x) }) } };
