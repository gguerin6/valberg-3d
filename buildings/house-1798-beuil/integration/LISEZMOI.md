# 1798 route des Launes : intérieur visitable

`imported-model/` est l'archive d'origine, jamais modifiée. Tout ce qui est propre au village est ailleurs.

## Adaptations
- **Placement** (`placement.json`) : une seule transformation, calée sur notre façade sud et non sur le GPS (écart d'environ 70 cm nord-sud).
- **Façade** (`w/v8/maison.js`, `retouche`) : fausses vitres retirées quand l'intérieur est là, baies est et nord recoupées aux dimensions du modèle, petite fenêtre nord et quatre fenêtres de toit ajoutées, fenêtre ouest rebouchée, faîtage décalé de 35 cm, marche de 15 cm à la porte nord.
- **Version légère** (`alleger.py` vers `generated/` puis `w/v8/site/d/maison*`) : 10 Mo au lieu de 37, même géométrie, textures réduites. Garage exclu (`overrides.json`).
- **Lumière** : celle cuite dans le modèle, avec une exposition plus faible quand on regarde du dehors. Pas de version nuit.
- **Collisions** : `data/` du modèle, plus deux murs invisibles sous les pentes du toit (moins de 1,75 m).
- **Chargement** : à 42 m, libéré à 64 m. Porte : touche E, bouton à l'écran ou RB à la manette. Vue joueur automatique à l'intérieur.

## Contrôles du 27 décembre 2026
Entrées, pièces, escalier, combles et retour parcourus par un robot ; 224 essais contre les murs sans traversée ; 15 vantaux sur 15 ; terrain 76 cm sous le plancher ; reste du village identique au pixel près sur les vues sans la maison. Coût : 1 à 3 ms par image près de la maison. Mémoire rendue en s'éloignant.
Écarts : baies sud jusqu'à 17 cm (lucarne 24), porte de la terrasse déplacée de 46 cm par rapport à notre ancienne façade.
Non vérifiés : nuit (le village n'en a pas encore), vrai téléphone.

## Installer une prochaine version
1. Dans la nouvelle archive : `node outils/verifier.mjs`
2. `node outils/comparer.mjs <projet>/buildings/house-1798-beuil/imported-model . --village <projet>/buildings/house-1798-beuil`
3. `node outils/installer.mjs . <projet>/buildings/house-1798-beuil`
4. `python alleger.py` (ce dossier), puis reconstruire la page (`w/b.sh`).
5. Si les baies ont bougé : `EST`, `NORD`, `PETITE`, `TOIT` en tête de `w/v8/maison.js`.
6. Refaire les contrôles ci-dessus. Retour arrière : `node outils/installer.mjs --retour <projet>/buildings/house-1798-beuil`.
