# ÉCHO : carnet du projet

Jeu en ligne : https://mrtataf.github.io/echo/ (dossier `echo/`, sources dans `echo/source/`).

## Reprendre le travail
```
cd echo/source && npm install
npm run niveaux      # résout et contrôle les salles nouvelles ou modifiées (écrit src/solutions.js)
npm test             # moteur, campagne, salles du jour, contrôles de sécurité
npm run construire   # assemble le jeu dans echo/ et la fonction serveur
python3 tests/campagne.py http://localhost:8123/echo/   # joue les 50 salles dans le vrai jeu
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js. Le nom du cache hors ligne change tout seul.

## État réel (version 1.1)
| Partie | État |
|---|---|
| Moteur temporel, ÉCHOS, rembobinage, aperçu | Terminé et testé |
| Campagne | 50 salles sur 100 : 10 mondes de 5. Histoire et fin complètes |
| ÉCHO du jour | 120 salles prouvées, 240 avec les versions en miroir |
| Classements, comptes facultatifs, salles des joueurs | En ligne, parties rejouées par le serveur |
| Créateur | Tous les éléments, sauf les escaliers et les plateformes commandées |
| Français, anglais | Terminé |
| Android | Installable depuis Chrome (PWA). `capacitor.config.json` est prêt, l'application n'a pas été fabriquée ni essayée |

## Moteur (`src/moteur.js`)
- Aucune dépendance ni hasard, aucun lien avec l'affichage. Un pas = 0,22 s. L'affichage interpole entre deux pas.
- Un ÉCHO rejoue des **actions**, pas des positions. Une action devenue impossible est perdue, l'ÉCHO continue avec la suivante depuis l'endroit où il est vraiment. Jamais de téléportation.
- Ordre d'un pas : ÉCHOS du plus ancien au plus récent, puis le joueur ; plateformes ; gardiens ; silence ; circuits ; portes ; victoire.
- Une porte ou un pont ne se referme jamais sur quelqu'un. Les personnages ne se bloquent pas entre eux. Une caisse ne se pousse pas sur quelqu'un.
- Boucle terminée avant la fin : l'ÉCHO reste où il est et maintient ses interactions.
- Joueur effacé : la boucle recommence sans créer d'ÉCHO. Dernière boucle ratée : on la rejoue.

## Légende des cartes (`src/niveaux.js`)
`.` sol, `#` mur, espace vide, `S` départ, `E` sortie, `o` caisse, `*` cristal, `~` silence, `,` fragile, `_` fosse, `^ > v <` sens unique, `/ \` miroirs, `1` sol haut, `=` escalier, `N` voile du présent (joueur seul), `P` voile du passé (ÉCHOS seuls). `a b c d f g h` dalles, `A B C D F G H` portes du même circuit. Tout autre caractère se définit dans `d`. `mv` plateformes, `gd` gardiens, `t` durée en pas, `e` ÉCHOS permis, `fin: 'echo'` la salle se gagne quand un ÉCHO sort.

## Ajouter des salles
1. Écrire la carte dans `src/niveaux.js` (identifiant monde-numéro, à la suite du monde) et son nom avec son premier indice dans `SALLES` (`src/textes.js`).
2. `node outils/essaie.mjs 3-6` montre le minimum d'ÉCHOS et la solution trouvée. Une salle sans solution est refusée.
3. Au-delà de 3 ÉCHOS, le solveur est trop lent : écrire un `plan`, il est rejoué par le vrai moteur.
La sauvegarde en ligne réserve déjà 10 places par monde.

## Serveur
Projet Supabase « Eureden-bot », schéma `echo` + fonctions `echo_*` + fonction `echo-jeu` (`serveur/`). `effacer.sql` retire tout. Les tables sont fermées au public (RLS sans aucune règle) ; tout passe par les fonctions. Scores du jour, publications et réussites passent par `echo-jeu`, qui rejoue la partie. Le temps de jeu, troisième critère, est déclaré par le téléphone.
Après un changement du moteur, de `jours.js`, `reserve.js` ou `saine.js`, il faut redéployer `serveur/echo-jeu/index.ts`.
Salles signalées par 3 joueurs : masquées automatiquement. Noms de salles pris dans deux listes de mots, donc aucun texte libre à surveiller.
