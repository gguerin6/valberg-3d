# Lot 7 : Personnage articulé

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
Un adulte de 1,78 m, visage neutre et **inventé** (pas celui d'une personne réelle), proportions réalistes, en pose A, pieds à Z = 0, regard vers +X.
C'est le modèle le plus vu du jeu : visage, mains et plis des vêtements passent avant tout le reste.

Quatre fichiers, même squelette et mêmes proportions, une planche de 2048 px chacun. Budget par fichier : 40 000 / 8 000 / 1 200 triangles.

| Fichier | Tenue | Pièces |
|---|---|---|
| `personnage_ski` | veste et pantalon techniques, gants, chaussures de ski | `corps`, `casque`, `masque` |
| `personnage_moto` | blouson textile noir, jean renforcé, gants, bottines, casque intégral blanc à visière fumée | `corps`, `casque` |
| `personnage_cross` | maillot, pantalon renforcé, bottes hautes, casque à casquette | `corps`, `casque`, `masque` |
| `personnage_rando` | tee-shirt, short, chaussures montantes | `corps`, `sac` |

- Os, noms exacts : `hips`, `spine`, `chest`, `neck`, `head`, puis avec `.L` et `.R` : `upper_arm`, `forearm`, `hand`, `fingers`, `fingertips`, `thigh`, `shin`, `foot`. Gauche vers +Y.
- `fingers` plie les quatre doigts à leur base, `fingertips` à leur milieu : les mains se ferment sur un guidon ou un bâton. Le pouce suit `hand`.
- 4 influences au plus par sommet. Plis propres aux coudes, genoux et hanches jusqu'à 120° : teste-les en posant le personnage assis sur une moto et en position de ski, et rends ces deux poses.
- Casque et masque suivent `head`, le sac suit `chest`. La tête existe en entier sous le casque.
- Les vêtements ont une vraie épaisseur aux cols, manches et bas de pantalon. Aucun morceau de corps caché dessous.
- 2 matériaux au plus.
- Teinte principale de la veste, du maillot et du tee-shirt en gris clair neutre, avec un masque `textures/<fichier>_masque.png` (blanc = se teinte).

Si le visage ou les plis restent peu crédibles après tes corrections, dis-le clairement dans ton compte rendu au lieu de livrer comme si c'était réussi.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 7` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
