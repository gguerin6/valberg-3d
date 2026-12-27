# Lot 4 : Matériel de glisse et VTT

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
Cinq fichiers, une seule planche de 2048 px.

- **`skis`** (1 200 / 300 triangles) : `ski_L` et `ski_R`, alpins, 1,70 m, avec fixations. Lignes de cotes et spatules réalistes. Origine de chaque ski sous le milieu de la chaussure, semelle à Z = 0, `ski_L` à Y = +0,10 et `ski_R` à Y = −0,10.
- **`snowboard`** (1 200 / 300) : `snowboard`, 1,56 m selon X, fixations avec sangles, origine au centre, semelle à Z = 0.
- **`baton`** (300 / 60) : `baton`, 1,20 m, **origine au milieu de la poignée**, pointe vers −Z, dragonne et rondelle.
- **`luge`** (2 000 / 500) : `luge`, luge d'été monoplace bleue sur rail, 1,05 m selon X, patins, et `brake`, levier de frein central, enfant de `luge`, origine sur sa charnière.
- **`vtt`** (16 000 / 4 000) : VTT de descente à roues de 29 pouces, empattement 1,26 m, tout suspendu. Pièces `Frame`, `Fork` (origine sur l'axe de direction), `Wheel_Front` (enfant de `Fork`), `Wheel_Rear`, `Crank` (origine sur l'axe du pédalier), `Pedal_L` et `Pedal_R` (enfants de `Crank`, origine sur leur axe). Roues : origine au centre, axe selon Y. Roue avant côté +X, bas des pneus à Z = 0.

Deux LOD seulement pour ce lot : LOD0 et LOD1.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 4` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
