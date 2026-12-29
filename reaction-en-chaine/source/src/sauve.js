// Sauvegarde locale, versionnée. Rien ne part sur Internet.
const K = 'reaction-en-chaine'; const V0 = () => ({ v: 1, n: {}, opt: { lang: (navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en', mus: .7, eff: 1, asmr: 0, vib: 1, reduit: matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0, q: 'auto', cam: 1, grille: 1 }, st: { lances: 0, gagnes: 0, dominos: 0, longue: 0, chaine: 0, oeufs: 0 }, su: {}, peau: 'rouge', vu: {}, bac: [], dernier: '1-1' });
let D; export function charger() { D = V0(); try { const s = JSON.parse(localStorage.getItem(K)); if (s && s.v === 1) D = { ...D, ...s, opt: { ...D.opt, ...s.opt }, st: { ...D.st, ...s.st } } } catch { } return D }
export const sauver = () => { try { localStorage.setItem(K, JSON.stringify(D)) } catch { } };
