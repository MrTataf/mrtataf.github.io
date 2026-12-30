# MONDE DE POCHE : carnet du projet

En ligne : https://mrtataf.github.io/monde-de-poche/ (dossier `monde-de-poche/`, sources dans `monde-de-poche/source/`). Indépendant : aucune base de données, aucun lien avec les autres jeux, sauf la liste commune `jeux/`.

## Reprendre le travail
```
cd monde-de-poche/source && npm install
npm test               # simulation seule : 20 jours de village, déterminisme, absence, création libre
npm run construire     # assemble le jeu dans ../
python3 -m http.server 8200     # depuis la racine du dépôt, puis :
python3 tests/navigateur.py http://localhost:8200/monde-de-poche/   # vraie partie au doigt dans Chrome, vidéos, hors ligne
npm run labo && python3 tests/photo.py nom '{"h":18,"s":2.4,"meteo":"orage","plan":"moulin"}'   # regarder l'image : /tmp/nom.png
python3 outils/images.py http://localhost:8200/monde-de-poche/ [images|film]   # icônes, partage, film
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Sphère : verre, reflets, réfraction au bord, gouttes, givre, eau vue par la tranche, 3 socles | Terminé, vérifié à l'image |
| Village de référence (vitrine), jour et nuit, 4 saisons, 6 météos, aurore, arc-en-ciel, lanternes volantes | Terminé, vérifié à l'image |
| Habitants : besoins, métiers (9), amitiés, routines, transport visible, naissances, déménagements | Terminé, testé |
| Chaîne blé, farine, pain ; bois, pierre, légumes et fruits, poisson | Terminé, testé |
| 23 constructions + 6 arbres, chantier par étapes, chemins au doigt, sentiers tracés par les pas | Terminé, testé |
| Placement assisté (pont, ponton, scierie), refus expliqué | Terminé, testé |
| 22 objectifs, 6 étapes, 5 pouvoirs, 4 découvertes, 4 fêtes | Terminé. Équilibre à sentir en vrai |
| Création libre : tout ouvert, annuler, refaire, déplacer, dupliquer | Terminé. Pas de sélection multiple |
| Contemplation (8 caméras), photo (5 formats) | Terminé, testé |
| Studio vidéo : 7 histoires, 4 formats, 8 à 180 s, MP4 | Terminé. Fabriqué en petit format dans les tests ; pleine taille à essayer sur un vrai téléphone |
| Absence, 6 mondes, codes de partage, hors ligne, FR/EN, réglages, accessibilité | Terminé, testé |
| Sons et musique (calculés) | Terminé. **Rien n'a été écouté par une oreille humaine** |
| Fluidité sur un vrai téléphone | **Pas mesurée.** La netteté, puis la qualité, baissent seules si l'image rame |
| Barrages, canaux, collines, agrandir l'île, argile, métal, tissus, énergie | Pas commencés, absents du jeu |
| Cabinet des mondes, mondes 2 à 15 (Bretagne en premier), portails | Pas commencés, absents du jeu |
| Comptes, galerie, synchronisation Supabase | Pas commencés, absents du jeu |
| Android | PWA installable. Application Capacitor non fabriquée |
| Paiement | Aucun |

## Décisions
- **Un seul état, lu par l'image.** `sim.js` ne connaît pas le rendu : pas fixe de 0,1 s, hasard mémorisé dans la sauvegarde. L'absence rejoue la même simulation sans image, au plus 6 jours du village.
- **Tout est calculé**, aucun modèle ni texture téléchargé, aucune licence à suivre pour la 3D. Polices : Almendra et Alegreya Sans (OFL).
- **De vraies pièces** : chaque tuile, poutre, pierre est une petite géométrie (`geo.js`, `modeles.js`) avec un numéro d'étape `aE`. C'est ce qui permet au chantier de se monter pièce par pièce. Version légère de loin, version aux arêtes adoucies de près (`ouvrier.js`, hors du fil principal).
- **Lumière des lanternes** : une seule texture vue de dessus (`halo`), donc autant de lanternes qu'on veut sans coût.
- **Verre analytique** dans `rendu.js` : pas de maillage de sphère, un calcul par pixel (reflets, bord, eau en coupe, brume).
- **Eau** : toute la nappe basse est à hauteur 0, courant lu dans une carte. Reflet miroir à partir de la qualité Élevé.
- Caméras de cinéma : fonctions du temps dans `camera.js` (`plan`), partagées par contemplation et studio.
- « De deux habitants à un village » relit les dates réelles de fin de chantier (`fi`) et d'arrivée (`ne`).

## Ajouter une construction
Une ligne dans `catalogue.js`, une fonction dans `MOD` (`modeles.js`), son nom dans `textes.js`, puis refaire `bats.webp` avec `vignettes()` du labo (l'ordre est celui du catalogue).

## Suite conseillée
1. Retours du téléphone : fluidité, sons, rythme. 2. Monde 2, Terres de Bretagne : île, phare, ardoise, hortensias, marée. 3. Cabinet des mondes (n'a de sens qu'à partir de deux sphères). 4. Partage en ligne.
