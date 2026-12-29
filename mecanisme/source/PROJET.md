# MÉCANISME : carnet du projet

En ligne : https://mrtataf.github.io/mecanisme/ (dossier `mecanisme/`, sources dans `mecanisme/source/`). Projet indépendant : aucune base de données, aucun lien avec les autres jeux, sauf la liste commune `jeux/`.

## Reprendre le travail
```
cd mecanisme/source && npm install
npm test             # règles, cycles impossibles, solutions, sauvegarde, 1 200 parties au hasard
npm run construire   # refuse de publier une boîte insoluble (LISIBLE=1 : code non réduit)
python3 -m http.server 8200   # depuis la racine du dépôt, puis :
python3 tests/campagne.py http://localhost:8200/mecanisme/ 390x844 /tmp/photos [0|1|2]   # joue les boîtes au pointeur dans Chrome
python3 tests/divers.py http://localhost:8200/mecanisme/    # vidéo, doigts, hors ligne, interruption
python3 outils/images.py http://localhost:8200/mecanisme/ [images|film]   # icônes, photos, film ; puis construire
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur mécanique, verrous, dépendances, actes, sauvegarde | Terminé, testé |
| Boîtes 1 à 3 du chapitre 1 | Terminées, jouées en entier au pointeur dans un navigateur, un secret chacune |
| Doigt : tourner, tirer, soulever, appuyer, visser, glisser un objet, pincer | Terminé, testé en navigateur |
| Inventaire 3D (examiner, déplier, assembler), Œil à trois bagues | Terminé. Lecture au travers de l'Œil vérifiée à l'image |
| Indices à 4 niveaux calculés depuis l'état réel, démonstration du geste | Terminé |
| Atelier 3D, étagère, journal, titres, 3 trophées | Terminé, version simple |
| Contemplation : relecture, ralenti, éclaté, lumière, ASMR | Terminé |
| Studio vidéo : 4 formats, 15 à 90 s, MP4 1080 × 1920 | Terminé. Fabrication complète testée en petit format ; pleine taille à essayer sur un vrai téléphone |
| Sons et musique (calculés), FR/EN, hors ligne, installable | Terminé. Rien n'a été écouté par une oreille humaine |
| Fluidité sur un vrai téléphone ou une tablette | **Pas mesurée.** La netteté baisse seule si l'image rame |
| Boîtes 4 et 5 (Le coffret du voyageur, Le premier testament) | Pas commencées, absentes du jeu |
| Chapitres 2 à 10 | Pas commencés |
| Le Secret du jour, matériaux alternatifs, boîtes bonus | Pas commencés, absents du jeu |
| Compte, synchronisation Supabase | Pas commencés. Rien n'en a besoin pour l'instant |
| Mode daltonien | Les encres de l'Œil ont chacune une forme (rond, triangle, carré) ; pas d'autre réglage |
| Android | PWA. Application Capacitor non fabriquée |

## Décisions
- **Mécanique exacte, pas de moteur physique.** Une pièce = une valeur, des limites, un verrou. L'état final d'un acte est inscrit tout de suite, l'image suit : couper le jeu en pleine animation ne casse rien.
- **Métamorphoses au doigt.** Manivelle, couronne et clé commandent la transformation en continu, dans les deux sens, par des courbes (`lie: { de, courbe }`).
- **Guidage du doigt** : le jeu calcule où irait le point touché si la pièce bougeait (`sonde`), et en déduit le mouvement. Marche sous tous les angles, sans réglage par pièce. `bout` force le point de prise d'un petit levier.
- **Aucune image téléchargée** : bois, métaux, cuir cuits par la carte graphique au lancement ; toutes les formes sont calculées. Polices : IM Fell French Canon et La Belle Aurore (OFL).
- **Emblème** : la mite, papillon de nuit attiré par la lumière. Elle sert de motif, de signature et d'énigme.
- Supabase : seulement quand un vrai besoin arrive (Secret du jour partagé, sauvegarde entre appareils).

## Écrire une boîte
`src/boites/bN.js` : données pures (pièces, objets, places, actes, solution, secret). `src/modeles/mN.js` : volumes, `m.F` (valeurs vers positions), `m.vues`, `m.encre`, `m.eclate`. Ajouter à `boites/index.js`, à `MOD` dans jeu.js, les textes dans `textes.js`. Conditions : `{ piece: valeur | [min, max], '@acte': 1, '#objet': 'lieu' }`. Un piège : une fois un groupe tourné, vérifier que rien ne cache la pièce à saisir ; `campagne.py` le voit.

## Fil de l'histoire (révélations !)
Elias Varenne perdait la mémoire. Les cristaux conservent des instants. La projection de la boîte 3 montre l'atelier dessiné comme une boîte : **la pièce où se tient le joueur est la cinquantième boîte**. La porte de l'atelier s'entrouvre après la boîte 3. Élise, sa sœur, est la voix dans le premier cristal. La dernière boîte réunit les fragments et la pièce entière se transforme.
