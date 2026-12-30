# BOUNCE CHAOS — Une bille au départ. Le chaos à l'arrivée.
Roguelite d'arcade à billes. En ligne : https://mrtataf.github.io/bounce-chaos/

## Commandes
```
cd bounce-chaos/source && npm install
npm test                 # 66 tests : moteur, chaque amélioration, relique et synergie, limites, reprise, photo
npm run valider          # chaque tableau gagnable avec des améliorations communes seulement
npm run equilibre        # parties complètes jouées par des joueurs simulés (débutant, habitué, 3 lanceurs)
npm run construire       # assemble le jeu dans bounce-chaos/ (LISIBLE=1 pour un code non réduit)
node outils/plan.mjs     # plan de tous les tableaux dans /tmp/plan.png
python3 tests/navigateur.py   # joue dans Chrome (serveur sur le port 8123 à la racine du dépôt)
python3 outils/icone.py  # refait les icônes et l'image de partage
```
Changer `version` dans package.json **et** `VERSION` dans src/jeu.js.

## État réel (version 0.1 = première version jouable, étapes 1 à 20 de la méthode)
| Partie | État |
|---|---|
| Moteur, visée, tirs, récupérateur, reprise en plein tableau | Terminé, testé |
| CHAOS ENGINE, 5 paliers | Terminé, testé |
| Améliorations | 39 sur 150, toutes testées une par une |
| Synergies nommées | 8, testées ; les autres naissent des réactions |
| Reliques | 10 sur 40, testées |
| Lanceurs | 3 sur 10 (Classique, Volt, Titan) |
| Tableaux | 10 : 9 tableaux et le boss 1 en 3 phases. 2 de plus au laboratoire (1 000 cibles, Arène) |
| Univers graphiques | 3 sur 10 (Atelier, Mines de cristal, Cœur du Chaos) |
| Carte, marchand, forge, coffre, cristal instable, réserve, tableau corsé | Terminé, vérifié dans Chrome |
| Laboratoire, code de partage, configurations gardées | Terminé, vérifié dans Chrome |
| Relecture (pause, image par image, ¼, ×2, cadrage, pincer pour zoomer) | Terminé : meilleur tir du tableau, dernier tir du laboratoire. Pas de sauvegarde des replays |
| Studio vidéo | Export MP4 1080 × 1920 avec son, vérifié dans Chrome sur ordinateur. Manquent les 9 formats automatiques (un seul est faisable à la main : 1 bille contre 1 000 cibles) |
| Français, anglais, hors ligne, accessibilité | Terminé |
| Fluidité et export vidéo sur un vrai téléphone | **Pas mesurés** (testé sans carte graphique) |
| Actes 2 à 5, Chaos Level, Chaos infini, Chaos du jour, classements, compte, encyclopédie complète, 9 formats vidéo | Pas commencés, donc absents du menu. Supabase pas utilisé |

Suite prévue : retour de François sur le plaisir de jeu → Chaos infini (le plus de rejouabilité pour le moins de risque) → acte 2 et boss 2 → formats vidéo automatiques → Chaos du jour (Supabase, vérification des parties en les rejouant côté serveur).

## Décisions
- **Moteur maison** (`physique.js`, `moteur.js`) à 240 pas/s plutôt que Rapier : seulement + − × ÷ √, donc même tir = même résultat partout. Un test interdit Math.sin, pow, random… dans la simulation.
- Une seule forme : la boîte arrondie. La physique et l'image utilisent la même distance signée, elles ne peuvent pas se contredire.
- `moteur.js` raconte ce qui se passe dans `ev` ; image, son et textes ne font que lire. Ralentis et avance rapide changent la vitesse de lecture, jamais le résultat.
- Une partie = graine + choix + tirs [angle en 1/20 °, numéro du pas]. On reprend un tableau en rejouant ses tirs : impossible de tricher en quittant.
- Améliorations = données (`ameliorations.js`) : réglages `st` + réactions `on`. Ordre d'exécution = ordre du fichier.
- Réactions différées de quelques pas et plafonnées (`LIM`) : la cascade se voit et ne peut pas s'emballer. Les limites sont écrites dans Collection > Règles.
- À partir du 3e tableau, une des trois propositions prolonge toujours une famille déjà choisie (moins de chance pure).
- Rendu WebGL2 maison (`rendu/`) : tout est dessiné par des shaders, aucune image. Lumières des explosions, réfraction du verre, trous noirs qui déforment l'écran.
- Son : tout est synthétisé, accordé à la gamme du monde, une couche de musique par palier. Le même code fabrique la bande-son des vidéos.
- Changer le moteur ou les tableaux : relancer test, valider, equilibre, puis augmenter `VERSION_MOTEUR`.

## Ajouter
- Un tableau : `tableaux.js`, son nom dans `textes.js`, sa solidité dans `RESISTE` (`partie.js`), puis plan, test, valider.
- Une amélioration : `ameliorations.js`, texte dans `textes.js`, dessin dans `icones.js`. Le test la prend en compte tout seul.
