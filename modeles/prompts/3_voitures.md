# Lot 3 : Voitures

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est une station de ski des Alpes du Sud (Valberg, 1 700 m), hiver et été.

## Outils
- Dossier de travail : `modeles`. N'écris nulle part ailleurs et ne touche pas à `MT07.glb` ni `MT07.blend`.
- Blender 5.2 est installé : `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P script.py`. Écris des scripts Python (bpy) et garde-les dans `scripts/`.
- N'installe rien et ne télécharge rien (ni modèle, ni texture). Fabrique les textures toi-même : matériaux procéduraux de Blender cuits en images.

## Règles communes
- Mètres, taille réelle exacte. Rotation et échelle appliquées sur tous les maillages.
- Dans Blender : avant de l'objet vers +X, gauche vers +Y, haut vers +Z. Origine au sol, au centre, sauf indication contraire.
- Un fichier `.glb` et un `.blend` par objet, dans `livraison/`, avec le nom exact demandé.
- Chaque pièce est un objet vide (Empty) portant le nom exact demandé, placé sur son axe de rotation. Ses maillages sont ses enfants : `<pièce>_LOD0`, `<pièce>_LOD1`, `<pièce>_LOD2`. Une pièce qui n'apporte rien au LOD2 peut y être absente.
- Tous les LOD : même silhouette, même origine, même planche de textures.
- 1 seul matériau par objet, sauf indication contraire. PBR : couleur, normales, et une image ORM (rouge occlusion, vert rugosité, bleu métal).
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. Une planche partagée par toute la famille, dont tu gardes aussi les images dans `textures/`. Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, coutures, soudures) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure légère et irrégulière, rugosité variée : rien ne doit avoir l'air en plastique neuf.
- Aucune neige sur les modèles : le jeu l'ajoute.
- Dessin original : aucun logo, aucune marque, aucun texte.

## À fabriquer
Quatre voitures européennes contemporaines et génériques, un fichier chacune, sur une seule planche de 2048 px.
Budget par voiture : 8 000 / 1 600 / 300 triangles. Soigne LOD1 et LOD2 : 500 voitures sont garées dans la station.

| Fichier | Longueur (X) | Hauteur |
|---|---|---|
| `citadine` | 4,05 m | 1,46 m |
| `suv` | 4,40 m | 1,63 m |
| `break` | 4,70 m | 1,47 m |
| `fourgon` (utilitaire tôlé) | 5,40 m | 2,45 m |

- Pièces : `body`, `glass`, `wheel_FL`, `wheel_FR`, `wheel_RL`, `wheel_RR`, `lights_front`, `lights_rear`, `indicator_L`, `indicator_R`. Chaque pièce existe à tous les LOD.
- Une seule roue modélisée, posée quatre fois, origine au centre, axe de rotation selon Y. FL est à +X et +Y.
- 2 matériaux : un opaque pour tout, un pour les vitres nommé `vitres`, sombre et **opaque**, sans habitacle.
- Carrosserie gris clair neutre : le jeu la teinte. Fournis aussi `textures/voitures_masque.png`, mêmes UV : blanc sur la peinture, noir ailleurs (plastiques, joints, phares, jantes, pneus).
- Pas de plaque lisible : une plaque blanche vierge.
- Jeux de portes, poignées et essuie-glaces dans les normales. Rétroviseurs et passages de roue en géométrie.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 3` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
