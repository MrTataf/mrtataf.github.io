# IMPULSION (IMPULSE)
Un seul geste. On vise, on lance une bille, la physique fait le reste. En ligne : https://mrtataf.github.io/impulsion/

## Commandes
```
cd impulsion/source && npm install
npm run niveaux        # essaie des milliers de tirs par niveau, mesure la marge au doigt, écrit src/preuves.js (8 min ; « node outils/verifier.mjs 1-11 » pour un seul)
npm test               # moteur, reproductibilité, solutions, cristaux, défis
npm run construire     # assemble le jeu dans impulsion/ (LISIBLE=1 pour un code non réduit)
node outils/chercher.mjs 1-4 && python3 outils/planches.py 4   # carte des tirs gagnants, dans /tmp/plans.png
node outils/suivre.mjs 1-14 -7 .5     # raconte un tir pas à pas
node outils/boucles.mjs               # repère les niveaux où un tir raté tourne en rond ou traîne : à lancer pour chaque nouveau monde
python3 tests/navigateur.py           # joue les 15 niveaux dans Chrome (serveur sur le port 8123 à la racine du dépôt)
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 1.2)
| Partie | État |
|---|---|
| Moteur, visée, relance, tir exact au 0,1° et 0,5 % | Terminé, testé (45 tests) |
| Campagne | 30 niveaux sur 150 : mondes 1 (Les premiers rebonds) et 2 (Le jardin mécanique), tous prouvés avec leur marge. Le monde suivant s'ouvre après 5 niveaux réussis (`CLE` dans jeu.js) |
| Mécanismes utilisés dans les niveaux | 27, listés dans la Collection |
| Déjà dans le moteur, pas encore dans un niveau | portail, accélérateur, trappe, billes verre et élastique jouables, pesanteur par niveau |
| Relecture, tirs gardés, lien de partage, 5 caméras | Terminé, testé dans Chrome |
| Studio vidéo | 5 formats (réussir ?, A/B/C, un millimètre, viser, réaction en chaîne), ASMR, 15 à 90 s ou durée libre, MP4 1080 × 1920. Exporté et contrôlé dans Chrome sur ordinateur, pas encore sur un vrai téléphone |
| Étoiles, billes, succès, réglages, symboles daltoniens, français et anglais, hors ligne | Terminé |
| Mondes 3 à 10, arcade, cascade, bac à sable, impulsion du jour, éditeur, communauté, classements, compte | Pas commencés, donc absents du menu |
| Formats vidéo « course » | Pas commencé |
| Supabase | Rien de créé : aucune fonction en ligne pour l'instant |
| Android | Installable depuis Chrome (PWA). Aucune application Play Store fabriquée. Fluidité à confirmer sur de vrais appareils |

## Décisions
- **Planck** (Box2D) à pas fixe, 120 pas/s. `calcul.js` remplace sinus, cosinus et arc tangente : même résultat partout. Jamais Math.sin, cos ou atan2 dans `moteur.js`.
- Le moteur calcule en avance et **enregistre** 60 images/s. Écran, ralenti, relecture et vidéo relisent l'enregistrement. Le ralenti près du trou se déclenche aussi quand la bille va rater.
- La ligne de visée est une vraie simulation arrêtée tôt.
- Tout ce qui bouge (roue, navette) démarre avec le tir : aucun hasard, aucun chronométrage à faire.
- Au lever du doigt, on garde le réglage d'il y a 55 ms : le doigt glisse toujours un peu.
- **Tableaux de marqueterie** : 12 motifs × 6 ambiances (matin, doré, nuit ; rosée, midi, lucioles pour le jardin), dessinés par le code. Pièces foncées sur bois clair, claires la nuit.
- **Eau** : poussée, freinage et courant sont de vraies forces ; `eau` dans BILLES dit si la bille flotte. **Vent** : force dans un rectangle orienté. **Fleur** : retient la bille `d` secondes puis la relance à vitesse fixe.
- Un signal = une couleur (et un symbole en option) + un fil incrusté qui s'allume.
- Changer le moteur peut changer les résultats : `npm run niveaux`, `npm test`, puis augmenter `VERSION_MOTEUR`.

## Ajouter un niveau
Écrire l'entrée dans `src/niveaux.js`, son nom dans `N` (`src/textes.js`). Nouveau monde : ajouter son nom dans `mondes` (textes.js), `NM` dans jeu.js, ses ambiances dans `MOMENTS` et leur musique dans son.js. `npm run niveaux` refuse un niveau sans solution, sans cristal ou défi atteignable, ou réussi moins de 55 fois sur 100 avec un doigt qui se trompe de ±1° et ±1,5 %.
