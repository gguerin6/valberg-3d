# Lot 1 : Bord de route et station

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
Un kit de 16 petits objets partageant une seule planche de 2048 px.
Budget par objet : LOD0 1 500 triangles, LOD1 400, LOD2 60.

| Fichier et pièce | Description |
|---|---|
| `banc` | Banc public en lattes de bois et pieds métalliques, 1,80 m de large (axe Y), assise à 0,45 m. |
| `corbeille` | Poubelle publique sobre en métal et bois, 1,00 m de haut. |
| `lampadaire` | Lampadaire de village, mât d'acier foncé et une lanterne, 6,60 m de haut. |
| `glissiere` | Glissière de sécurité en acier galvanisé, section droite de 4,00 m exactement selon X, lisse ondulée tournée vers +Y, haut à 0,75 m, un poteau. **Origine à une extrémité** : X va de 0 à 4. Deux sections mises bout à bout se raccordent sans trace. |
| `glissiere_embout` | Embout de cette glissière, X à partir de 0, qui prolonge la section. |
| `jalon` | Jalon à neige, perche en bois ou plastique rayée rouge et blanc, 2,00 m. |
| `balise_piste` | Balise de bord de piste, mât et disque vierge, 1,90 m. Disque gris clair, le jeu le teinte. |
| `filet` | Filet de sécurité de piste orange, 4,00 m exactement selon X, 2 m de haut environ, deux perches. X va de 0 à 4. Mailles dans la texture, en découpe (alpha clip), pas en géométrie. |
| `matelas_pylone` | Matelas de protection enroulé autour d'un pylône, 2,00 m de haut, diamètre intérieur 0,70 m, sangles. |
| `perche_neige` | Canon à neige perche, mât incliné et tête à buses, 7,00 m de haut. |
| `ventilateur_neige` | Canon à neige ventilateur sur pied, tambour, grille, couronne de buses, environ 2,2 m de haut. |
| `rocher_1` à `rocher_5` | Rochers calcaires gris clair, longueurs selon X : 0,40, 0,80, 1,20, 1,80 et 2,50 m. Formes toutes différentes, strates et arêtes cassées. Base ouverte, enfoncée jusqu'à Z = −0,30 m. |

Seul le matériau de `filet` est en découpe. Les autres sont opaques.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 1` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
