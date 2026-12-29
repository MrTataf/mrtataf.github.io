# ARCHITECTE : carnet du projet

Jeu en ligne : https://mrtataf.github.io/architecte/ (dossier `architecte/`, sources dans `architecte/source/`). Projet indépendant : aucune base de données, aucun lien avec les autres jeux, sauf la liste commune `jeux/`.

## Reprendre le travail
```
cd architecte/source && npm install
npm run niveaux      # rejoue la construction de référence de chaque niveau, refuse une étoile non prouvée
npm test             # 34 essais : règles de pose, solidité, marche, mécanismes, reproductibilité, niveaux
npm run construire   # assemble le jeu dans architecte/ (LISIBLE=1 : code non réduit)
python3 -m http.server 8200   # depuis la racine du dépôt, puis :
python3 tests/campagne.py http://localhost:8200/architecte/      # joue les 20 niveaux au doigt dans un vrai navigateur
python3 tests/video.py http://localhost:8200/architecte/ 1-5 pont 15 1 /tmp/film.mp4
python3 outils/images.py …    # icônes, image de partage, photos des niveaux (à relancer si un niveau change), puis construire
python3 outils/vitrine.py …   # vignette et film de la page des jeux
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js. Le nom du cache hors ligne change tout seul.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur : pose, appuis, portée, marche, mécanismes | Terminé, testé |
| Campagne | 20 niveaux sur 100 : monde 1 (Les premiers pas), monde 2 (La forêt des inventeurs). Trois étoiles prouvées par niveau |
| Pièces | 24 sur 80 visées |
| Personnages | 5 : Colette, Basile, Puce, Anatole, Zélie. Mécanicien pas commencé |
| Construction au doigt, annuler et refaire, solidité, chemin prévu, indices | Terminé, joué au doigt en navigateur |
| Expédition : pause, vitesses, suivi, revoir la fin, analyse des échecs | Terminé |
| Bac à sable : relief, voyageurs, 70 objets, sauvegarde, copie, partage par lien | Terminé, essayé rapidement |
| Studio : 4 formats vidéo, 3 cadres, 15 à 90 s, photo | Terminé. MP4 1080 × 1920 fabriqué sous Chrome de bureau ; à essayer sur un vrai téléphone |
| Collection, tenues, titres, trophées, FR/EN, ASMR, hors ligne | Terminé |
| Chantier du jour, classements, éditeur d'énigmes, communauté, comptes | Pas commencé, donc absent du jeu |
| Mondes 3 à 10, électricité, glace, eau mobile, futurisme | Pas commencés |
| Fluidité sur téléphone, tablette | Pas mesurée : la qualité baisse seule si l'image rame |
| Android | Installable depuis Chrome (PWA). `capacitor.config.json` prêt, application non fabriquée |

## Décisions
- **Marche** : tout droit, sinon à droite, sinon à gauche, sinon demi-tour. Une seule règle, jamais d'exception ; le panneau la remplace. Dans une nacelle, on attend.
- **Temps** : simulation par pas entiers, calculée d'avance et enregistrée en « actes ». Ralenti, reprise et vidéo relisent l'enregistrement. Quand un mécanisme bouge, tout le monde s'arrête et regarde.
- **Pas de moteur physique général.** Les règles sont entières et exactes, donc identiques sur tous les appareils. La chute des débris et des parapluies est décorative et ne change jamais un résultat.
- **Solidité** : portée = cases sans appui entre deux appuis. Bois 6, 4, 3, 2, 1, 0 pour 1 à 6 cases ; cuivre 9, 8, 6, 5, 4… Un porte-à-faux de n cases compte 2n + 1. La charge est celle de toute la travée.
- **Pose au doigt** : le jeu calcule toutes les poses permises et choisit la plus proche à l'écran, en préférant celles qui touchent le chemin. ↻ passe aux autres façons de poser au même endroit. C'est ce qui règle l'ambiguïté des hauteurs en vue isométrique.
- **Look** : maquette en couches de bois sur un plan bleu. Le vide montre le papier. Tout est sculpté, peint et sonorisé par le code.
- Une situation déjà vécue à l'identique met fin à l'expédition : on montre alors le premier endroit où quelqu'un a cherché son chemin.

## Fichiers (`src/`)
`moteur.js` règles, sans affichage · `niveaux.js` données · `textes.js` FR/EN · `geo.js` sculpture · `pieces.js`, `persos.js`, `decor.js` modèles · `matiere.js` lumière, ombres, flou de maquette · `scene.js` caméra et lecture · `jeu.js` écrans et construction · `film.js`, `studio.js` vidéo · `son.js` musique et bruitages.

## Écrire un niveau
Une lettre par case : `.` vide, `~` eau, chiffre = hauteur. Border le chemin de hauteurs différentes, sinon les personnages errent sur le plateau. `ref` = solution économe, `ref2` = solution qui décroche le bonus. `node outils/essaie.mjs 2-3 30` cherche d'autres solutions et révèle les raccourcis ; `node outils/film.mjs 2-3` écrit le journal pas à pas.
