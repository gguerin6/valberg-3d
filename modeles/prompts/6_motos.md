# Lot 6 : Moto de cross et moto de trial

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
Deux fichiers, une planche de 2048 px chacun. Budget par moto : 45 000 / 8 000 / 2 000 triangles.

- **`moto_cross`** : 450 cm3 originale, jaune et blanc, empattement 1,48 m, selle à 0,96 m, roues de 21 pouces à l'avant et 19 à l'arrière, pneus à crampons, protège-mains.
- **`moto_trial`** : 300 cm3 originale, blanc et rouge, empattement 1,32 m, repose-pieds hauts, presque pas de selle (0,66 m), roues de 21 et 18 pouces, pneus tendres à petits pavés.

Hiérarchie articulée, noms exacts :
- `Chassis` (cadre, moteur, réservoir, selle, échappement) ;
- `Steering`, enfant de `Chassis`, origine sur l'axe de direction ;
- `Fork_Slider`, enfant de `Steering` ;
- `Wheel_Front`, enfant de `Fork_Slider`, origine au centre de la roue ;
- `Swingarm`, enfant de `Chassis`, origine sur son axe ;
- `Wheel_Rear`, enfant de `Swingarm`, origine au centre de la roue ;
- `Shock`, enfant de `Chassis`.

Roue avant côté +X, axes des roues selon Y, bas des pneus à Z = 0. Rayons, durites et leviers en géométrie au LOD0. 2 matériaux au plus.

### Le pilote du jeu doit tomber juste
Positions relevées dans le jeu, en mètres (X avant, Y gauche, Z haut), à 1 cm près. X = 0 est à peu près au milieu, entre les roues.

| Point | `moto_cross` | `moto_trial` |
|---|---|---|
| Axe de la roue avant | 0,760 ; 0 ; 0,350 | 0,665 ; 0 ; 0,345 |
| Axe de la roue arrière | −0,720 ; 0 ; 0,340 | −0,650 ; 0 ; 0,340 |
| Axe du bras oscillant | −0,160 ; 0 ; 0,422 | −0,165 ; 0 ; 0,400 |
| Milieu des poignées | 0,295 ; ±0,372 ; 1,185 | 0,318 ; ±0,385 ; 1,108 |
| Dessus des repose-pieds | −0,115 ; ±0,205 ; 0,400 | −0,128 ; ±0,176 ; 0,358 |
| Pignon de sortie : centre et rayon | −0,098 ; 0,062 ; 0,428, rayon 0,034 | −0,103 ; 0,052 ; 0,406, rayon 0,026 |
| Couronne : rayon | 0,122 | 0,088 |

- **Pas de chaîne** : le jeu l'ajoute et la fait défiler, à gauche, à Y = 0,062 (cross) ou 0,052 (trial). Laisse son passage libre et modélise pignon, couronne et guide-chaîne.
- La moto est vue à 3 m derrière, puis de tout près à l'arrêt : l'arrière, les roues, le moteur et le guidon comptent le plus.
- Ce qui fait la différence avec un jouet : tubes et platines soudés, ailettes de radiateur et de cylindre, durites et câbles qui partent et arrivent au bon endroit, vis visibles, plastiques fins aux bords arrondis avec leurs plis, selle en matière antidérapante, pot aux couleurs de chauffe.
- Usure : plastiques griffés aux genoux et aux bottes, repose-pieds polis, pneus mats. Pas de boue : le jeu l'ajoute.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 6` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
