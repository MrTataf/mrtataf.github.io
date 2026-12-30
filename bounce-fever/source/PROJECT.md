# BOUNCE FEVER — La fièvre du rebond
Jeu d'arcade à billes. En ligne : https://mrtataf.github.io/bounce-fever/

## Commandes
```
cd bounce-fever/source && npm install
npm run dessiner     # construit src/niveaux.json depuis outils/dessiner.mjs
npm run valider      # parties de référence (écrit src/preuves.json) + taux de réussite de joueurs simulés
npm test             # moteur, règles, pouvoirs, score, références
npm run construire   # assemble le jeu dans bounce-fever/ (LISIBLE=1 pour un code non réduit)
node outils/voir.mjs # plan des tableaux et trajectoires dans /tmp/plan.png
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 0.5 : monde 1 complet, étape 16 de la méthode)
| Partie | État |
|---|---|
| Moteur physique, visée, tirs, score, récupérateur | Terminé, 19 tests automatiques |
| 9 types de cibles : bleue, dorée, violette, verte, rouge, métal, ×2, jumelle, levier | Terminé, testé |
| Mécanismes : roue, manèges, bumpers, ressorts, portes, plateformes mobiles, portails, anneau, aimant | Terminé |
| Mode FEVER, FEVER FINALE, exploits | Terminé, vérifié dans Chrome |
| Monde 1, Le Jardin des Rebonds : 20 tableaux, 4 ambiances | Terminé, solvabilité prouvée |
| La Fête foraine (La Grande Roue) et Neon City (Court-circuit) | 1 tableau chacun, mondes à compléter |
| Cocons (libèrent une bille), lucioles (cible à phase `f`), groupes `tour` (tournent d'un cran après chaque tir) | Terminé, testé |
| 3 compagnons sur 12 : Spark, Nova, Duo | Terminé |
| Relecture du meilleur tir (pause, image par image, ralenti, cadrage) | Terminé. Pas encore de sauvegarde ni de partage |
| Sons et musiques | Terminé, mesuré ; l'agrément à l'oreille reste à juger |
| Français, anglais, hors ligne, réglages d'accessibilité | Terminé |
| Fluidité sur un vrai téléphone | **Pas mesurée** (testé dans Chrome sur ordinateur sans carte graphique) |
| Mondes 2 à 12, 9 autres compagnons, arcade, multiball, boss, studio vidéo, Fever du jour, duel, éditeur, communauté, classements | Pas commencé, donc absent du menu. Supabase pas encore utilisé |

Suite prévue : retour de François sur le plaisir de jeu → monde 2, La Fête foraine (19 tableaux) → sauvegarde des replays → mondes suivants.

## Décisions
- **Moteur maison** plutôt que Rapier ou Box2D (`src/physique.js`, 240 pas/s) : instant exact de chaque contact, seulement + − × ÷ √, sinus et cosinus maison. Même tir = même résultat sur tous les appareils, sans rien à télécharger. Jamais de Math.sin/cos/atan2 dans physique.js ni partie.js.
- `partie.js` ne connaît ni l'écran ni le son : il produit des événements. Ralentis et avance rapide changent seulement la vitesse à laquelle on lit les pas.
- Un tir = [angle en 1/20 de degré, numéro du pas, fever]. Une partie entière tient en quelques nombres : base des replays, classements et vidéos.
- La ligne de visée exécute la vraie physique sur une copie. On vise en posant le doigt là où la bille doit passer (Directe), en glissant (Douce, Fine), ou en maintenant la moitié gauche ou droite de l'écran (Gauche / droite).
- Suspense : une copie joue 110 pas d'avance. Impact certain ou frôlement (moins de 0,16 unité) de la dernière dorée → ralenti. La victoire n'est jamais déclenchée avant le contact réel.
- Bille coincée 1,25 s : les cibles allumées autour disparaissent ; si rien ne la retient, elle est rappelée. 45 s maximum par tir.
- Peu de texte à l’écran : la jauge FEVER est dessinée par les ampoules de la machine et par le portrait du compagnon.
- Décors en papier découpé (`decor.js`), relief 3D en une seule matière (`matiere.js`), tout est fabriqué par le code.
- **Rendu** : `lumiere.js` dessine dans un tampon déjà en couleurs d’écran, puis ajoute le halo. Matière `aMat.x` : ≥ 0 métal, -1 bois, -2 verre, -3 verre clair (personnages).
- Changer le moteur : augmenter `VERSION_MOTEUR`, relancer `valider` et `test`.

## Ajouter un tableau
Le dessiner dans `outils/dessiner.mjs`, puis `dessiner`, `node outils/equilibrer.mjs <id>` (nombre de billes et étoiles d'après des joueurs simulés, écrit outils/reglages.json), `valider`, `test`. Seuls les 3 premiers tableaux ont leurs réglages écrits à la main. Validation refusée si la partie de référence perd ou si moins de 25 % des débutants simulés réussissent. Vignette : `t-<id>.webp` (240 × 320).
