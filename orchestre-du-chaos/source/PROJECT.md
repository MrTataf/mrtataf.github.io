# ORCHESTRE DU CHAOS (CHAOS ORCHESTRA)
Chaque rebond est une note, chaque machine est une symphonie. En ligne : https://mrtataf.github.io/orchestre-du-chaos/

## Commandes
```
cd orchestre-du-chaos/source && npm install
npm run niveaux              # construit chaque niveau autour de sa solution, essaie toutes les constructions, écrit src/niveaux.js (« node outils/luthier-niveaux.mjs 9,10 » pour certains)
node outils/airs.mjs         # fabrique et vérifie les machines des airs, écrit src/machines.js
npm test                     # moteur, reproductibilité, niveaux, 5 minutes de boucle par air, MIDI
node outils/hasard.mjs 18    # compositions au hasard : combien donnent une machine vérifiée
npm run construire           # assemble le jeu dans orchestre-du-chaos/ (LISIBLE=1 pour un code non réduit)
python3 tests/navigateur.py  # joue les 15 niveaux dans Chrome (serveur sur le port 8123 à la racine du dépôt)
python3 outils/images.py     # icônes, partage, vignette
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js. Après un changement du moteur : niveaux, airs, test, puis `VERSION_MOTEUR`.

## État réel (version 1.0)
| Partie | État |
|---|---|
| Moteur physique maison, impacts datés à moins d'une milliseconde | Terminé, testé |
| Campagne | 15 niveaux sur 150 (monde 1), tous prouvés, joués dans Chrome |
| « Une bille » : une seule bille joue tout un air | Terminé, écart nul, 10 airs + compositions du joueur |
| « Orchestre » : cylindre à picots, jusqu'à 24 tubes, 3 étages, boucle sans fin | Terminé, testé 5 min par air sans note perdue, écart sous 2 ms |
| Compositeur (4 pistes, 19 instruments mélodiques, 8 percussions, gammes, 2 à 8 mesures), import MIDI | Terminé. Croches seulement : pas de triolets ni de doubles croches |
| Salle des machines, 4 caméras, pistes coupées en direct, musique ou machine seules | Terminé |
| Studio vidéo 9:16, 5 formats, 15 à 90 s ou libre, MP4 1080 × 1920 | Terminé dans Chrome sur ordinateur (son calé à 0,00 ms) ; à confirmer sur un vrai téléphone |
| Exports WAV et MIDI | Terminé |
| Indices, étoiles, annuler/refaire, ralenti ×½, français et anglais, hors ligne | Terminé |
| 29 instruments (10 familles d'objets) | Fait ; objectif 40 |
| Mécanismes : lame, rampe, ressort, aiguillage, entonnoir, cadran, glissière, pivot, cylindre à picots, roue en étoile, tube, volet, ascenseur, embrayage, gouttière | 15 ; objectif 80 |
| Mondes 2 à 10, bac à sable, jam complet (changer instruments et tempo en marche), symphonie infinie, mélodie du jour, communauté, comptes, types de billes, replays enregistrés, pistes séparées, trophées | Pas commencés, donc absents du menu |
| Supabase | Rien de créé |
| Android | Installable depuis Chrome (PWA). Aucune application Play Store fabriquée. Fluidité à mesurer sur de vrais appareils |

## Décisions
- **Moteur maison** (`moteur.js`) : que des billes contre des segments, 960 pas/s (480 pour l'orchestre). Jamais Math.sin/cos/atan2 : `calcul.js`. Même machine = même musique, au dernier chiffre.
- **Pas de triche** : une note n'existe que si une bille touche une lame à plus de 0,8. La synchronisation « corrigée » du cahier des charges est inutile : les vrais impacts tombent déjà juste.
- `luthier.js` simule la chute, pose la lame là où la bille sera à l'instant voulu, et revient en arrière si ça coince. Un silence long passe par des ressorts muets.
- `orchestrion.js` mesure les délais de chute, décale les picots, puis impose une épreuve d'au moins 36 s. La roue en étoile rend chaque départ identique : la boucle ne peut pas dériver.
- Géométrie de l'orchestre réglée par essais (`TUNE`) : trous plus larges que les tubes, pas de rebord avant le dernier trou, volet qui s'ouvre comme une trappe. Y toucher = refaire l'endurance.
- Le monde avance de 0,3 s sur l'image : chaque son est programmé d'avance sur l'horloge audio.
- Identité : étui d'instrument en velours capitonné, laque noire, laiton ; partition en carton perforé ; campagne en lames de xylophone.

## Ajouter un niveau
Une entrée dans `D` (cascade) ou `O` (orchestre) de `outils/luthier-niveaux.mjs`. L'outil refuse un niveau dont la solution n'est pas juste ou qui a trop de solutions.
