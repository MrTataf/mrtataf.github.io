/** Point d'entrée unique d'une éventuelle monétisation. Version 1 : tout est ouvert, aucun SDK, aucun achat, aucun bouton.
 *  Règles à garder : jamais de publicité pendant une énigme, jamais d'avantage payant. */
export interface Commerce {
  /** Contenu possédé : « premium », « pack:… », « look:… ». */ owns(item: string): boolean;
  /** Publicité récompensée facultative, uniquement hors niveau. */ rewarded?(place: 'menu'): Promise<boolean>;
}
export const commerce: Commerce = { owns: () => true };
