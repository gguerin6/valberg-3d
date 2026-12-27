# Lot 5 : Arbres des Alpes du Sud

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
Épicéa commun et mélèze d'Europe, trois tailles chacun, et un épicéa mort. Un fichier par arbre.
Fichiers et pièces : `epicea_8`, `epicea_18`, `epicea_28`, `meleze_8`, `meleze_18`, `meleze_28`, `epicea_mort` (environ 15 m). Le nombre est la hauteur de la cime en mètres.

Budget : LOD0 **1 200** triangles, LOD1 **450**, LOD2 **60**, LOD3 **8** au plus (deux plans croisés avec l'image de l'arbre). Ce budget est strict : des milliers d'arbres s'affichent ensemble.

- Tronc en géométrie, prolongé jusqu'à Z = −0,40 m pour les pentes.
- Branches en cartes de feuillage, un seul matériau en découpe (alpha clip, jamais de mélange), double face. Peu de cartes, larges, ajustées au plus près des aiguilles : les pixels vides coûtent plus cher que les triangles.
- Normales du feuillage arrondies vers l'extérieur de l'arbre.
- Ports réalistes : épicéa conique et serré, branches tombantes ; mélèze clair, étagé, irrégulier. Deux arbres de tailles différentes ne sont pas le même agrandi.
- Une planche de 2048 px, en trois versions aux mêmes UV, dans `textures/` : `arbres_ete.png`, `arbres_automne.png` (mélèze doré), `arbres_hiver.png` (mélèze nu, brun-gris). Le `.glb` contient la version d'été.
- Épicéas verts toute l'année, sans neige. L'épicéa mort est gris, sans aiguilles.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 5` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
