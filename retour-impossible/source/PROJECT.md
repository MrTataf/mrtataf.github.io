# RETOUR IMPOSSIBLE — état du projet

« Pour avancer, il faut parfois reculer. » Version 1.2 — 29/12/2026

## Reprendre le travail
```
npm install
npm run dev        # jouer en local
npm test           # 106 tests : règles, qualité de chaque salle, défi du jour, traductions
npm run build      # dossier dist/ prêt à mettre en ligne
```
`?atelier` dans l'adresse expose `window.app` pour les tests.

## Choix techniques
- TypeScript + Vite + **Three.js** (au lieu de Phaser) : vraie 3D, vraies ombres. Vue plongeante non tournée, donc glisser vers le haut = monter.
- Tout est dessiné et joué par le code (décors, textures, sons, musique). Polices Philosopher et Outfit (licence OFL). Rien d'autre à créditer.
- Un état de partie = un seul `Uint8Array`. Annuler = reprendre le tableau précédent : exact par construction.

| Dossier | Rôle |
|---|---|
| `src/engine` | Règles pures, sans affichage. `step(niveau, état, direction)` |
| `src/solver` | Recherche en largeur (optimum prouvé), lecture des solutions, difficulté, worker |
| `src/generator` | Évolution de salles à partir de modèles, nettoyage, défi du jour |
| `src/data/levels.ts` | Campagne **générée** : modifier `tools/source.ts` puis `npx tsx tools/build-levels.ts` |
| `src/render` | Scène, mécanismes, personnage, particules, ambiances (`themes.ts` : une ligne par monde) |
| `src/audio` `src/input` `src/save` `src/ui` `src/editor` | Son, gestes et clavier, sauvegarde, écrans, éditeur |
| `src/i18n` | 6 langues **générées** : modifier `tools/i18n.py` et `tools/names.py` puis `python3 tools/i18n.py` |
| `src/services` | Partage par lien ; point d'entrée unique d'une future monétisation (rien d'actif) |

## Règles du jeu
- Un geste = un tour. Refusé = rien ne change, pas de coup compté.
- Caisse : se pousse, une seule à la fois ; comble un trou ; ne tombe jamais dans le vide.
- Aimant : comme une caisse, et suit quand on s'éloigne tout droit.
- Couleur : active quand **toutes** ses commandes le sont (plaque, levier, sablier, récepteur). Chaque couleur a aussi une forme.
- Porte, pont, mur mobile : même logique ; ne se referment jamais sur un occupant. Version inversée possible.
- Inverseur : retourne toutes les couleurs. Sablier : actif N déplacements.
- Dalle fragile : s'effondre quand plus rien ne pèse dessus. Sens unique : jamais à contresens. Glace : on glisse. Tapis : emporte jusqu'au bout, inversé si sa couleur est active. Téléporteur : bloqué si l'autre côté est encombré.
- Lumière : arrêtée par tout ce qui est plein, y compris Oko et son écho.
- Écho : la dalle enregistre les N déplacements suivants, puis un double les rejoue un par un et reste en place. Il pèse, pousse et actionne comme Oko, mais ne prend pas les clés.
- Ordre d'un tour : Oko, écho, tapis, sabliers.

## Fait
Moteur complet, 30 salles (10 mondes × 3) + 3 secrètes, solveur, générateur, défi du jour, indices en 3 étapes, détection des impasses, étoiles, 12 trophées, statistiques, 8 personnages, éditeur complet (ordinateur, tablette, téléphone), import/export JSON, lien de partage, 6 langues, hors connexion, PWA, `capacitor.config.json`.

## Reste à faire
- 270 salles pour atteindre 300. Méthode : `npx tsx tools/mine.ts <famille> <graines> <pas>` (familles dans `tools/specs.ts`), choisir à la main, coller dans `tools/source.ts`, compiler. `src/progress.ts` accepte déjà plus de 3 salles par monde ; l'écran des mondes devra faire défiler les salles, et les textes « 30 » des trophées seront à revoir.
- Objets portés par Oko autres que les clés.
- Sabliers et murs mobiles : dans le moteur et l'éditeur, pas encore dans la campagne.
- Relire la difficulté avec de vrais joueurs : seul le nombre de coups est prouvé, pas le plaisir.
- Mesurer la fluidité sur téléphones modestes (le jeu baisse seul sa finesse d'image si besoin).
- Android : `npm i @capacitor/core @capacitor/cli @capacitor/android && npx cap add android`, puis Android Studio. Non testé.
- Catalogue de salles en ligne (interface `LevelShare` prête).

## Pièges connus
- Ne jamais écrire `precision mediump` ni de hachage à base de `sin` dans un shader : invisible sur ordinateur, ciel noir sur téléphone (corrigé en 1.1).
- Garder `viewport-fit=cover`, sinon bande blanche autour de la caméra en plein écran.

- Tout effet différé d'un tour passe par `Stage.turn` (jeté à l'annulation), jamais par `later`.
- Une salle modifiée : ajouter une révision dans `REVISIONS` (`tools/build-levels.ts`), sinon d'anciens records deviennent impossibles.
- Toute texture créée par salle : la ranger dans `material.userData.map`, sinon elle n'est pas libérée.

## Version 1.2 : gameplay
Sauvegarde de la 1.1 : branche `sauvegarde/retour-impossible-v1.1`.
- 24 salles de campagne changées (21 nouvelles, 3 déplacées) et 1 secrète ; difficulté croissante dans chaque monde et d'un monde à l'autre. Détail : `NIVEAUX.md`.
- Corrigé : caisse invisible après annulation d'une chute, héros décalé, indice périmé, victoire perdue si on ferme pendant l'animation, coups perdus si l'appli est tuée, fuite de mémoire, indices perdus après une mise à jour, bouton Retour d'Android.
- Recommencer est immédiat et annulable. Environ deux fois moins d'ordres de dessin par image.
- Outils : `tools/audit.ts` (analyse), `tools/mine2.ts` (recherche à difficulté visée), `tools/bilan.ts` (fiche), `tests/quality.test.ts` (exigences).

## Vérifié (dans Chrome sur ordinateur, format téléphone)
Deux solveurs indépendants d'accord sur les 33 minimums ; aucune salle finissable sans s'éloigner de la sortie ; 959 coups et 959 annulations dans le vrai jeu ; 1 094 comparaisons d'image sur 14 salles couvrant tous les mécanismes, annulations en pleine animation comprises ; toutes les salles finies en suivant les seuls indices ; sauvegarde (appli tuée, fichiers abîmés, mise à jour 1.1 vers 1.2, hors connexion) ; mémoire stable sur 165 salles.

## À vérifier
Fluidité, chauffe et batterie sur de vrais téléphones ; difficulté ressentie par de vrais joueurs ; iPhone ; version Android (Capacitor) non fabriquée.
