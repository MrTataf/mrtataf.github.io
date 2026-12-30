# MÉCANIQUE INFINIE (Infinite Mechanics)
Construire des machines à billes, les automatiser, les regarder tourner. En ligne : https://mrtataf.github.io/mecanique-infinie/

## Commandes
```
cd mecanique-infinie/source && npm install
npm test                       # 29 tests du moteur
npm run construire             # assemble le jeu dans mecanique-infinie/ (LISIBLE=1 : code non réduit)
python3 tests/navigateur.py    # joue une partie dans Chrome (serveur sur le port 8123 à la racine du dépôt)
node outils/equilibre.mjs      # joue l'atelier seul, pour régler les prix
node outils/bijou.mjs 883 883  # refait la sculpture de l'accueil (à relancer si une pièce change de forme)
python3 outils/vignettes.py    # vignettes des pièces     python3 outils/images.py icones|clip
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur de billes (gravité, chocs, masse, rebond, frottement, rotation) | Terminé, testé : 1 h simulée avec 42 billes, aucune perdue ni doublée |
| 18 pièces et 4 rails | Terminé. Les 12 mécanismes et les 3 remontées ont chacun leur test |
| Construction : poser, insérer dans un rail, déplacer, tourner, hauteur, tours, relier, annuler, refaire | Terminé, essayé dans Chrome (écran tactile simulé) |
| Atelier : crédits, 21 inventions, commandes, améliorations, énergie, absence | Terminé. Un joueur automatique met environ 3 h à tout inventer |
| Tableau de bord, flux colorés | Terminé, valeurs lues dans la simulation |
| Bac à sable, contemplation, photo, français et anglais, hors ligne | Terminé |
| Studio vidéo : 4 mises en scène, 15 à 90 s, MP4 1080 × 1920 avec le son | Terminé, essayé dans Chrome sur ordinateur, **pas sur un vrai téléphone** |
| Vitesse d'affichage sur téléphone | **Pas mesurée.** La qualité baisse seule si l'appareil peine |
| Époque 1 et début de l'époque 2 | Fait (bois, laiton, premières machines). Époques 3 à 8 : pas commencées |
| Duplication, sélection multiple, plans réutilisables, règles logiques, fabrication de billes, campagne, défis, Machine du jour, replays, mode musical, étages, communauté, comptes | Pas commencé, donc absent du menu |
| Android | Installable depuis Chrome (PWA). Aucune application Play Store fabriquée |

## Décisions
- **Moteur maison plutôt que Rapier.** Une bille sur un rail en triangles saute à chaque arête. Ici une voie est une courbe lisse : le contact bille/gouttière est calculé exactement. 240 pas/s fixes. Mesuré sur ordinateur : 0,5 ms par image pour 100 billes en route (la sculpture de l’accueil plafonne à 134 en route, le reste attend).
- Dans un creux, la voie dévie la bille sans lui voler d'énergie (`surVoie`), et le roulement est légèrement stabilisé.
- Remontées = contrainte mécanique : une bille par logement, cadence réelle. Si la sortie est bouchée, la remontée s'arrête.
- **Le joueur ne pose pas de petits bouts de rail** : il relie deux points, `Monde.chercher` essaie des dizaines de tracés (arcs + lignes, tours en spirale) et ne garde qu'un tracé vérifié : pente, virages, obstacles.
- Un cycle n'est payé que lorsqu'une remontée reprend la bille ; chaque mécanisme compte une fois par trajet.
- Bille tombée ou coincée : repêchée et remise en circulation, cycle non payé.
- Absence : quart de la cadence mesurée, 4 h au plus. Machine bloquée = zéro.
- Limite : 300 billes dans l'interface. Une remontée sature bien avant.
- Tout est fabriqué par le code : modèles, textures, sons.

## Fichiers
`voies.js` courbes et tracés · `pieces.js` données des pièces · `monde.js` machine et simulation · `progres.js` économie · `geo.js` engrenages, rails, matières · `formes.js` apparence des pièces · `bille.js` verre · `scene.js` atelier et caméra · `son.js` · `film.js` studio · `jeu.js` interface.

## Ajouter une pièce
1. Données dans `PIECES` (`pieces.js`) : ports, corps, voies, prix. 2. Comportement éventuel dans `mecanismes()` (`monde.js`). 3. Forme dans `F` (`formes.js`). 4. Nom dans `textes.js`, déblocage dans `TECHS`. 5. `npm test`, `outils/vignettes.py`.

## Suite conseillée
Règles « si… alors » et capteurs, plans réutilisables, fabrication de billes et silos (époque 3), puis campagne.
