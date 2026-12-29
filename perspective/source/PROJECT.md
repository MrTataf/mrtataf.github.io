# PERSPECTIVE : carnet du projet

Jeu en ligne : https://mrtataf.github.io/perspective/ (dossier `perspective/`, sources dans `perspective/source/`).

## Reprendre le travail
```
cd perspective/source && npm install
npm run niveaux      # habille et prouve la campagne et la réserve du jour (réécrit src/niveaux.js, solutions.js, reserve.js)
npm test             # moteur, 30 niveaux, 60 architectures du jour
npm run construire   # assemble le jeu dans perspective/
python3 -m http.server 8123   # depuis la racine du dépôt, puis :
python3 tests/campagne.py http://localhost:8123/perspective/   # joue toute la campagne dans le vrai jeu
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js. Le nom du cache hors ligne change tout seul.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur de perspective, navigation, traversées | Terminé, testé (40 tests + campagne jouée en navigateur) |
| Campagne | 30 niveaux sur 100 : mondes 1 à 3 complets (L'Éveil, Jardins suspendus, Cité des sables) |
| Mécaniques | Rotation, illusions, escaliers, ponts et tours tournants, plateformes coulissantes, ascenseurs, plaques, corps jumelés, transport du héros par un mécanisme |
| Constellations secrètes | 30, une par niveau |
| Indices | Trois paliers, calculés depuis l'état présent par le solveur |
| Perspective du jour | 60 architectures prouvées, la même pour tous. Pas de classement |
| Studio | Photo et vidéo, 4 formats, 3 mises en scène, 15 à 90 s. Essayé sous Chrome de bureau ; vidéo à essayer sur un vrai téléphone |
| Carte, collection, 7 capes, réglages, accessibilité, FR/EN, hors ligne | Terminé |
| Android | Installable depuis Chrome (PWA). `capacitor.config.json` prêt, application non fabriquée |

À faire, dans l'ordre : mondes 4 à 10 (miroirs, eau, engrenages, ombres, gravité, paradoxes, infini) ; classements ; éditeur ; niveaux communautaires ; histoire complète et fin. Rien de tout cela n'apparaît dans le jeu.

## Le moteur (`src/moteur.js`)
- Aucun lien avec l'affichage. Repère entier : x est, y haut, z sud.
- Huit vues, directions `VUES`. Paires : isométriques (1,1,1)…, impaires : de face (0,1,1)… Dans une vue de direction d, deux points séparés de k·d se confondent à l'écran. La hauteur de caméra suit l'angle pour tomber juste dans les huit.
- Un **port** est le milieu d'un bord de dalle. Deux ports opposés au même endroit : passage physique. Deux **seuils dorés** opposés, séparés de k·d (k≠0) et visibles sur toute la bande du bord : passage d'illusion. Aucune superposition sans seuils ne relie quoi que ce soit.
- Loi à retenir pour dessiner : le morceau qui part vers le spectateur doit être le plus proche (k>0), sinon la tranche de l'autre dalle le cache.
- Traversée : le héros est déplacé le long de d, ce que la vue orthographique ne peut pas montrer. Test : jamais plus de 0,07 case entre deux images.
- Gestes : tourner ne compte que si l'on traverse ensuite. Regarder est gratuit.

## Écrire un niveau (`outils/bruts.mjs`)
`{ v: vue de départ, g: { a: { n: crans, s0: départ, libre: false si commandé par une plaque } }, p: [pièces] }`
Pièce : `id`, `t` tracé, placée par `at: [x,y,z]` ou par `col: [seuil visé, vue, k, mon seuil, cran de mon groupe, cran du groupe visé]` (k = 0 : contact réel). Mobile : `g` groupe, avec `r: [x,z]` pivot (`sens: -1` à l'envers) ou `d: [dx,dy,dz]` par cran.
Tracé : `e3` trois dalles à l'est (e s w n), `e+2` deux marches montantes, `e-2` descendantes, `@a:e` seuil a côté est, `S` départ, `X:w` porte tournée vers l'ouest, `o:p=1` plaque qui met le groupe p au cran 1, `( )` embranchement.
`outils/chercher.mjs <famille> <graine> <nombre> <secondes>` propose des énigmes ; `outils/essaie.mjs 2-3` les contrôle ; `outils/decorer.mjs 2-3` les habille. Le décorateur refuse tout élément qui change une illusion, en crée une fausse ou cache le chemin.

## Affichage
`geo.js` sculpte tout par le code (aucun modèle importé), `matiere.js` éclaire (cube d'ambiance à 6 teintes, soleil, ombre), `themes.js` une palette par monde qui glisse sur 10 niveaux, `perso.js` Iris, `partie.js` relie moteur et affichage, `studio.js`, `son.js` (entièrement synthétisé).
