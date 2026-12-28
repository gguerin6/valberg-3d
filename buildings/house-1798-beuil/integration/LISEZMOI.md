# 1798 route des Launes : intérieur visitable

Version installée : **2.0.0** (la 1.0.0 est gardée dans `previous-model/`).

`imported-model/` est l'archive d'origine, jamais modifiée. Tout ce qui est propre au village est ailleurs.

## Adaptations
- **Placement** (`placement.json`) : une seule transformation, calée sur notre façade sud et non sur le GPS (écart d'environ 70 cm nord-sud).
- **Façade** (`w/v8/maison.js`, `retouche`) : fausses vitres retirées quand l'intérieur est là, baies est et nord recoupées aux dimensions du modèle, petite fenêtre nord et trois fenêtres de pignon ajoutées (`PIGN`, `PIGNN` ; proposition du modèle, elles remplacent les fenêtres de toit de la 1.0.0), fenêtre ouest rebouchée, faîtage décalé de 35 cm, marche de 15 cm à la porte nord.
- **Version légère** (`alleger.py` vers `generated/` puis `w/v8/site/d/maison*`) : 15 Mo au lieu de 64 pour le seul `house.glb`, même géométrie, textures réduites. Rez-de-chaussée, extérieur et couches terrain_demo, neige_demo et neige exclus (`overrides.json`). Un étage dessiné à la fois quand on est dedans.
- **Lumière** : celle cuite dans le modèle, avec une exposition plus faible quand on regarde du dehors. La nuit, l'intérieur garde cette lumière.
- **Collisions** : `data/` du modèle, plus deux murs invisibles sous les pentes du toit (moins de 1,75 m).
- **Chargement** : à 42 m, libéré à 64 m. Porte : touche E, bouton à l'écran ou RB à la manette. Vue joueur automatique à l'intérieur.

## Contrôles de la 2.0.0 (27 décembre 2026)
Les 25 pièces ou points de vue du modèle atteints depuis l'extérieur par le solveur de collisions ; portes fermées, aucun accès ; deux logements parcourus par le personnage (entrée, escalier, combles, retour) sans blocage ; 200 essais contre les murs sans traversée ; 25 vantaux sur 25 ; chargement 5 à 9 s en arrière-plan, pire à-coup 0,36 s ; géométries et textures rendues en s'éloignant.

## Contrôles de la 1.0.0
Entrées, pièces, escalier, combles et retour parcourus par un robot ; 224 essais contre les murs sans traversée ; 15 vantaux sur 15 ; terrain 76 cm sous le plancher ; reste du village identique au pixel près sur les vues sans la maison. Coût : 1 à 3 ms par image près de la maison. Mémoire rendue en s'éloignant.
Écarts : baies sud jusqu'à 17 cm (lucarne 24), porte de la terrasse déplacée de 46 cm par rapport à notre ancienne façade.
Non vérifiés : nuit (le village n'en a pas encore), vrai téléphone.

## Installer une prochaine version
1. Dans la nouvelle archive : `node outils/verifier.mjs`
2. `node outils/comparer.mjs <projet>/buildings/house-1798-beuil/imported-model . --village <projet>/buildings/house-1798-beuil`
3. `node outils/installer.mjs . <projet>/buildings/house-1798-beuil`
4. `python alleger.py` (ce dossier), puis reconstruire la page (`w/b.sh`).
5. Si les baies ont bougé : `EST`, `NORD`, `PETITE`, `PIGN`, `PIGNN` en tête de `w/v8/maison.js`.
6. Refaire les contrôles ci-dessus. Retour arrière : `node outils/installer.mjs --retour <projet>/buildings/house-1798-beuil`, puis reprendre `overrides.json`, `alleger.py`, `w/v8/maison.js` et `w/v8/site/d/maison*` de la même époque dans l'historique git.
