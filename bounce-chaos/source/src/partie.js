// Une partie roguelite : graine, tableaux, propositions, carte, marchand, reliques. Aucune dépendance à l'écran.
import { Alea, graine } from './alea.js'; import { Monde, VERSION_MOTEUR } from './moteur.js'; import { AM, AMI, POIDS } from './ameliorations.js'; import { REL } from './reliques.js'; import { TABLEAUX } from './tableaux.js'; import { LANCEURS } from './lanceurs.js';
export const RESISTE = [1, 1, 1.4, 1.5, 2.3, 2.2, 5, 5, 9, 5.5], PRIX = [10, 15, 24, 36, 50], CARTES = { 1: 1, 3: 1, 5: 1, 7: 1, 8: 1 };
export function nouvelle(g, lanceur = 'classique') { const l = LANCEURS.find(x => x.id === lanceur); return { v: VERSION_MOTEUR, g: g >>> 0, lanceur, i: 0, am: { ...l.am }, rel: [], or: 0, score: 0, etape: 'jeu', tirs: [], n: 0, dons: 0, relances: 1, corse: 0, malus: 0, stats: { billes: 0, max: 0, detruits: 0, chaine: 0, booms: 0, arcs: 0, mult: 1, tirs: 0, absolus: 0 }, syn: [] } }
export const alea = (p, ...k) => new Alea(graine(p.g, p.i, ...k));
export function configurer(p) { const t = TABLEAUX[p.i], l = LANCEURS.find(x => x.id === p.lanceur); return { tab: t, graine: graine(p.g, p.i, 'm'), am: { ...p.am }, rel: [...p.rel], hp: RESISTE[p.i] * (p.corse ? 1.45 : 1), billes: t.billes + l.billes + p.dons - p.malus } }
export const monter = p => new Monde(configurer(p));
// Reprise : on rejoue à toute vitesse les tirs déjà faits, le tableau revient exactement au même état.
export function reprendre(p) { const M = monter(p); for (const [a, t] of p.tirs) { while (M.tick < t) M.tic(); M.tirer(a); while (M.vol) M.tic() } M.ev = []; return M }
// ---- propositions : trois améliorations différentes. À partir du 3e tableau, l'une d'elles prolonge toujours une famille déjà choisie.
export const dispo = (p, f) => AM.filter(a => (p.am[a.id] || 0) < a.max && (!f || f(a)));
export function piocher(al, L, n, sauf = []) { const R = []; L = L.filter(a => !sauf.includes(a.id)); while (R.length < n && L.length) { let s = 0; for (const a of L) s += POIDS[a.r]; let x = al.n() * s, k = 0; while (k < L.length - 1 && (x -= POIDS[L[k].r]) > 0) k++; R.push(L[k].id); L = L.filter((_, j) => j !== k) } return R }
export function proposer(p) { const al = alea(p, 'offre', p.n), min = p.corse ? 1 : 0, F = {}; for (const k in p.am) F[AMI[k].f] = 1; const R = []; if (p.i >= 2) R.push(...piocher(al, dispo(p, a => F[a.f] && a.r >= min), 1)); R.push(...piocher(al, dispo(p, a => a.r >= min), 3 - R.length, R)); return R.sort((a, b) => AMI[a].r - AMI[b].r) }
export const prendre = (p, id) => { p.am[id] = Math.min(AMI[id].max, (p.am[id] || 0) + 1) };
export function terminer(p, M) { // fin d'un tableau
  p.score += M.score; const s = p.stats, m = M.stats; for (const k of ['billes', 'detruits', 'booms', 'arcs']) s[k] += m[k]; for (const k of ['max', 'chaine', 'mult']) s[k] = Math.max(s[k], m[k]); s.tirs += M.tirs; s.absolus += M.nAbs; for (const k in M.synV) if (!p.syn.includes(k)) p.syn.push(k);
  if (M.fini !== 'gagne') { p.etape = 'perdu'; return 0 } const or = Math.round((8 + 2 * M.reserve + M.or + (p.corse ? 25 : 0)) * M.st.or); p.or += or; p.gain = or; p.dons = 0; p.malus = 0; p.tirs = []; if (p.i === TABLEAUX.length - 1) { p.etape = 'victoire'; return or } p.n = 0; p.etape = 'choix'; p.offre = proposer(p); return or;
}
export const avancer = p => { p.corse = 0; if (CARTES[p.i]) { p.etape = 'carte'; const L = ['marchand', 'atelier', 'coffre', 'cristal', 'repos', 'corse'], al = alea(p, 'carte'), R = []; if (p.i === 8 || p.i === 3) R.push('marchand'); while (R.length < 3) { const k = L[al.e(L.length)]; if (!R.includes(k)) R.push(k) } p.lieux = R } else suivant(p) };
export const suivant = p => { p.i++; p.etape = 'jeu'; p.tirs = []; p.offre = null; p.lieux = null; p.shop = null };
export const reliques = (p, n, k) => { const al = alea(p, 'rel', k), L = REL.filter(r => !p.rel.includes(r.id)).map(r => r.id), R = []; while (R.length < n && L.length) R.push(L.splice(al.e(L.length), 1)[0]); return R };
export function etal(p) { const al = alea(p, 'shop', p.n), A = piocher(al, dispo(p), 3); return [...A.map(id => ({ q: 'am', id, prix: PRIX[AMI[id].r] })), ...reliques(p, 1, 'shop' + p.n).map(id => ({ q: 'rel', id, prix: 32 })), { q: 'bille', id: 'bille', prix: 8 }] }
export function transformer(p) { const al = alea(p, 'cristal'), C = Object.keys(p.am).filter(k => AMI[k].r <= 1); if (!C.length) return null; const de = C[al.e(C.length)], R = piocher(al, dispo(p, a => a.r === 2 || a.r === 3), 1); return R.length ? { de, vers: R[0] } : null }
