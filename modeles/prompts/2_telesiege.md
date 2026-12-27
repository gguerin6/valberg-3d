# Lot 2 : Télésiège quatre places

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
Quatre fichiers partageant une seule planche de 2048 px. Télésiège à pinces fixes des Alpes, acier galvanisé, assises sombres, usure légère. Aucun câble modélisé.
La ligne avance vers +X. Les deux brins du câble sont à Y = +2,60 et Y = −2,60 m.

**`siege`** (3 000 / 700 / 80 triangles)
- `chair` : siège quatre places de 2,10 m de large, suspente et pince. **Origine au point d'accroche sur le câble**, dessus de l'assise à 2,70 m en dessous.
- `bar` : garde-corps avec repose-pieds, enfant de `chair`, origine sur sa charnière, modélisé fermé.

**`pylone`** (3 500 / 900 / 120 en tout)
- `pied` : massif de béton et bride, de Z = −0,30 à 0,50 m.
- `module` : tronçon de fût de 2,00 m exactement, diamètre constant 0,70 m, échelle comprise, origine en bas. Empilable sans trace : le jeu en pose autant qu'il faut.
- `head` : potence, passerelle et balanciers à galets sur les deux brins, origine au centre de la potence à hauteur du câble. Le jeu l'incline selon la pente.
- Dans le fichier, monte-les l'un sur l'autre avec un seul module.

**`gare_basse`** et **`gare_haute`** (12 000 / 3 500 / 600 chacune)
- `station` : structure et carter arrondi, câble à 3,30 m du sol. Couloir plat et vide de 3 m de large sous chaque brin.
- `bullwheel` : grande roue horizontale de 5,20 m de diamètre, origine en son centre, axe vertical.
- `hut` : local de commande vitré en bois et métal, 3 x 3 m, origine au sol en son centre, posé à Y = 8 m. Le jeu peut le déplacer.
- La gare basse a son moteur, la haute est plus légère : elles doivent se distinguer.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 2` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
