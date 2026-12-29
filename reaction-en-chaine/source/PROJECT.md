# Réaction en chaîne (Chain Reaction)
Jeu de réflexion : compléter une machine, appuyer sur DÉCLENCHER, regarder. En ligne : https://mrtataf.github.io/reaction-en-chaine/

## Commandes
```
cd reaction-en-chaine/source && npm install
npm run niveaux      # rejoue chaque solution, mesure la tolérance au doigt, écrit src/preuves.js
npm test             # moteur, reproductibilité, niveaux
npm run construire   # assemble le jeu dans reaction-en-chaine/ (LISIBLE=1 pour un code non réduit)
node outils/voir.mjs 1-4        # dessine un niveau et ses trajectoires dans /tmp/plan.png
node outils/chercher.mjs 1-4    # cherche des solutions et leur tolérance
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur, 37 pièces | Terminé et testé |
| Campagne | 20 niveaux sur 100 : L'Atelier et L'Horlogerie |
| Construction, lecture, analyse des échecs, indices, étoiles | Terminé |
| Bac à sable | Terminé : 90 pièces au plus, 4 pesanteurs, partage par lien |
| Studio vidéo | Terminé : 3 formats, MP4 1080 × 1920, 30 ou 60 images/s. Essayé dans Chrome sur ordinateur, pas encore sur un vrai téléphone |
| Collection, billes, succès, français et anglais, hors ligne | Terminé |
| Machine du jour, classements, éditeur de niveaux, communauté | Pas commencé, donc absent du menu |
| Mondes 3 à 10 | Pas commencés. Tapis, ventilateur, aimant, portail, canon existent déjà dans le bac à sable |
| Android | Installable depuis Chrome (PWA). Aucune application Play Store fabriquée |

## Décisions
- **Planck** (Box2D) à pas fixe, 120 pas/s. `src/calcul.js` remplace sinus, cosinus et arc tangente, branchés par `outils/planck.mjs` : même résultat sur tous les appareils. Ne jamais utiliser Math.sin, cos ou atan2 dans `moteur.js` pour la physique.
- Le moteur calcule en avance et **enregistre** chaque image. Pause, ralenti, vidéo : on relit l'enregistrement, on ne recalcule jamais.
- Les pièces sont triées avant la construction du monde : l'ordre de pose ne change rien.
- Mécanismes simplifiés exprès : ressort à vitesse fixe, portes et trappes animées, canon qui capture la bille.
- **Plateaux en hauteur** : jouables au pouce et déjà au format des vidéos verticales.
- Les trous du panneau sont la grille magnétique. Jaune = se déplace, bois = fixe. Une zone perforée = là où l'on peut poser.
- Toutes les textures et tous les sons sont fabriqués par le code.
- Changer le moteur peut changer les résultats : relancer `npm run niveaux` et `npm test`, augmenter `VERSION_MOTEUR`.

## Ajouter un niveau
Écrire l'entrée dans `src/niveaux.js` et ses textes dans `NV` (`src/textes.js`). `npm run niveaux` refuse : un niveau gagné sans rien poser, une solution hors inventaire ou mal placée, une solution trop précise pour un doigt (moins de 70 % de réussite à ± 0,07 près), une étoile jamais obtenue.
Pour un nouveau monde : `MONDES` (`src/matieres.js`) et `MONDE` (`src/textes.js`).
