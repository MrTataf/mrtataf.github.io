import fr from './fr'; import en from './en'; import es from './es'; import de from './de'; import it from './it'; import pt from './pt';
export const LANGS: Record<string, [string, Record<string, string>]> = { fr: ['Français', fr], en: ['English', en], es: ['Español', es], de: ['Deutsch', de], it: ['Italiano', it], pt: ['Português', pt] };
let cur = fr;
export function setLang(l: string) { cur = (LANGS[l] ?? LANGS.fr)[1]; if (typeof document !== 'undefined') document.documentElement.lang = l in LANGS ? l : 'fr' }
export const t = (k: string) => cur[k] ?? fr[k] ?? k;
