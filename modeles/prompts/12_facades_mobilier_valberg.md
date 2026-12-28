# Lot 12 : Façades et mobilier de Valberg

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est Valberg, station de ski des Alpes du Sud (1 700 m) : chalets, immeubles des années 1970 et rue commerçante, hiver et été.

## Outils
- Dossier de travail : `modeles`. N'écris nulle part ailleurs et ne touche pas à `MT07.glb` ni `MT07.blend`.
- Blender 5.2 est installé : `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P script.py`. Écris des scripts Python (bpy) et garde-les dans `scripts/`.
- N'installe rien et ne télécharge rien (ni modèle, ni texture). Fabrique les textures toi-même : matériaux procéduraux de Blender cuits en images.

## Règles communes
- Mètres, taille réelle exacte. Rotation et échelle appliquées sur tous les maillages.
- Dans Blender : avant de l'objet vers +X, gauche vers +Y, haut vers +Z. Origine : voir plus bas, elle change selon la famille.
- Un fichier `.glb` et un `.blend` par objet, dans `livraison/`, avec le nom exact demandé.
- Chaque pièce est un objet vide (Empty) portant le nom exact demandé, placé sur son axe de rotation. Ses maillages sont ses enfants : `<pièce>_LOD0`, `<pièce>_LOD1`, `<pièce>_LOD2`. Une pièce qui n'apporte rien au LOD2 peut y être absente.
- Tous les LOD : même silhouette, même origine, même planche de textures.
- 1 seul matériau par objet, sauf indication contraire. PBR : couleur, normales, et une image ORM (rouge occlusion, vert rugosité, bleu métal).
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. Deux planches partagées, décrites plus bas, dont tu gardes aussi les images dans `textures/`. Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, coutures, soudures) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure légère et irrégulière, rugosité variée : rien ne doit avoir l'air en plastique neuf.
- Aucune neige sur les modèles : le jeu l'ajoute.
- Dessin original : aucun logo, aucune marque, aucun texte.

## Photos de référence
Regarde d'abord les images de `references/valberg/` : ce sont les vrais objets à représenter. Sur les façades redressées, les graduations donnent les mètres. Le nom de l'image est indiqué dans les tableaux.
- Elles servent à juger formes, proportions, matières et usure. **N'en tire jamais une texture.**
- Les cotes des tableaux sont estimées sur ces photos et servent au jeu : respecte-les. Pour tout le reste, **la photo a raison** contre la description.
- Un objet peut être penché ou un peu flou sur la photo : redresse-le. N'ajoute rien qu'elle ne montre pas.
- Ne recopie ni nom de commerce, ni logo, ni texte.

## 1. Pièces de façade
Posées par centaines, vues à 1 m par un piéton.
- Origine : dos posé sur le mur à **X = 0**, la pièce avance vers +X ; en bas (Z = 0), au milieu de la largeur (Y = 0).
- **Modules** : exactement 1,00 m de bord à bord, sans rien qui dépasse, raccord invisible entre deux modules.
- Planche « façade » de 2048 px, un seul matériau par objet. Images : `facade12_couleur.png`, `facade12_normales.png`, `facade12_ORM.png`.
- Le jeu teinte le bois peint, l'aluminium et la toile : fais-les gris clair neutre, fil du bois visible. Fournis `textures/facade12_masque.png`, mêmes UV : blanc sur ce qui se teinte, noir ailleurs (ferrures, joints, pierre, écharpes claires de `volet_z`).
- **Vitrages : de vrais trous, sans vitre.** Le jeu dessine la vitre et la boutique derrière.
- Le jeu étire les devantures et les portes jusqu'à 25 % : pas de motif qui trahit l'étirement.

| Fichier et pièce principale | Largeur (Y) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|---|
| `devanture_alu` | 2,40 m | 2,40 m | 800 / 200 / 24 | Vitrine des immeubles des années 1970 : cadre fin en aluminium, deux vitrages, seuil bas. `devantures_alu_balcons`. |
| `devanture_bois` | 2,40 m | 2,40 m | 1 200 / 280 / 30 | Vitrine en bois peint : soubassement à panneaux, trois vitrages hauts, traverse et bandeau. `devanture_bois`. |
| `porte_commerce` | 1,50 m | 2,20 m | 900 / 220 / 24 | Porte de commerce assortie, à deux vantaux vitrés, soubassement plein, poignées en métal. `devanture_bois`. |
| `store_banne` | 1,00 m, module | libre | 300 / 80 / 12 | Store déployé : toile en pente légèrement creusée, 1,50 m d'avancée, lambrequin droit devant, tube d'enroulement au mur. Le dessous est visible. Haut du store à Z = 0, tout le reste dessous. `terrasse_stores`. |
| `store_bras` | 0,08 m | libre | 250 / 60 / 12 | Bras articulé replié sous la toile, même avancée, même origine que `store_banne`. |
| `volet_z` | 0,50 m | 1,20 m | 500 / 130 / 16 | Un battant de volet à planches verticales, avec barres et écharpe en Z claires, en relief. `facade_volets_z_arcades`. |
| `balcon_lisses` | 1,00 m, module | 1,00 m | 400 / 100 / 16 | Garde-corps à larges planches **horizontales** espacées, main courante. `balcon_lisses_jambes`. |
| `balcon_planches` | 1,00 m, module | 1,00 m | 600 / 150 / 16 | Garde-corps à planches **verticales** étroites, espacées et dépassant de la lisse haute. `devantures_alu_balcons`. |
| `poteau_bois` | 0,22 m | 1,00 m, module vertical | 200 / 50 / 12 | Tronçon de gros poteau en bois équarri, fendu, qui porte les balcons. Section carrée, dos à X = 0. `balcon_poteaux`. |
| `jambe_force` | 0,16 m | 1,40 m | 400 / 100 / 16 | Jambe de force en bois sous un balcon ou un débord de toit : pièce oblique et semelle murale, 1,20 m d'avancée. `balcon_lisses_jambes`, `facade_volets_z_arcades`. |
| `arcade_pierre` | 2,60 m | 2,70 m | 2 500 / 600 / 70 | Encadrement d'arcade en pierre du pays : ouverture libre de 2,00 m sur 2,40 m sous la clé, arc arrondi, moellons gris et ocre, 0,15 m d'avancée. Le vide est un vrai trou à tous les niveaux. `facade_arcades`, `facade_volets_z_arcades`. |

## 2. Mobilier
Objets rares mais bien visibles dans la station.
- Origine : base à Z = 0, au centre. L'avant (côté que l'on lit ou que l'on utilise) est vers +X.
- Planche « mobilier » de 2048 px, un seul matériau par objet. Images : `mobilier12_couleur.png`, `mobilier12_normales.png`, `mobilier12_ORM.png`. Pas de teinte par le jeu : donne les vraies couleurs.
- **Surfaces d'affichage** : un rectangle parfaitement plan, vide et blanc cassé. Le jeu y pose son dessin. Note dans `JOURNAL.md` la position du centre, la largeur, la hauteur et l'inclinaison de chacune.
- Aucune plante : le jeu les ajoute.

| Fichier et pièce principale | Largeur (Y) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|---|
| `panneau_rando` | 2,20 m | 2,20 m | 1 200 / 280 / 30 | Grand panneau de randonnée : deux montants massifs en bois miel aux têtes biaises, bandeau, grande surface d'affichage, haut découpé en ligne de crêtes. `panneau_rando`. |
| `panneau_toit` | 2,40 m | 2,80 m | 1 200 / 280 / 30 | Panneau à deux poteaux, grande surface d'affichage des deux côtés, petit toit clair à deux pans. `panneau_toit`. |
| `panneau_poteau` | 0,95 m | 1,55 m | 500 / 120 / 16 | Panneau rectangulaire incliné vers le lecteur, sur **un seul** poteau rond en bois. `panneau_poteau`. |
| `panneau_directions` | 1,55 m | 2,75 m | 1 200 / 280 / 30 | Deux poteaux bruns sur platines métalliques, bandeau de titre sombre et six lames horizontales claires, vides. `panneau_directions`, `panneau_directions_2`. |
| `panneau_cadre` | 3,40 m | 3,00 m | 800 / 200 / 24 | Grand cadre en bois miel, surface d'affichage de 3,12 × 1,88 m, pieds dans des plots en béton. `panneau_cadre`. |
| `borne_toit` | 0,95 m | 2,10 m | 1 000 / 240 / 30 | Borne d'affichage sur un poteau, vitrine en bois et petit toit de planches à deux pans. `borne_toit`. |
| `totem_bois` | 1,60 m | 3,10 m | 900 / 220 / 24 | Totem : deux montants miel et panneau noir mat, vide, des deux côtés. `totem_bois`. |
| `totem_brun` | 1,10 m | 3,35 m | 900 / 220 / 24 | Haut totem étroit de 0,62 m en métal brun, vide des deux côtés, sur un socle en pierre. `totem_brun`. |
| `bac_pierre` | 1,85 m | 0,75 m | 1 800 / 420 / 40 | Bac maçonné en moellons ocre et gris, couronnement en pierre, terre à l'intérieur, 1,05 m de profondeur (X). `bac_pierre`. |
| `fontaine_auge` | 4,20 m | 1,60 m | 2 500 / 600 / 60 | Vieil abreuvoir : longue auge grise, lisses usées, paroi de planches grises et inégales derrière, gros poteau. Eau plane dans l'auge. `fontaine_auge`. |
| `table_planches` | 1,80 m | 0,77 m | 1 000 / 240 / 30 | Table et ses deux bancs séparés, plateaux en planches grises usées sur des pieds massifs. L'ensemble fait 1,90 m de profondeur (X). `table_planches`, `table_planches_2`. |
| `banc_rondins` | 1,80 m | 0,45 m | 700 / 170 / 20 | Banc sans dossier : épais plateau de bois posé sur des rondins. `banc_rondins`. |
| `banc_rustique` | 1,80 m | 0,85 m | 900 / 220 / 24 | Banc rustique à dossier, planches grises et pieds massifs. `banc_rustique`. |
| `corbeille_verte` | 0,45 m | 1,10 m | 900 / 220 / 30 | Corbeille ovale en plastique vert vif, un peu passé, capot noir à ouverture, fixée sur un poteau. `corbeille_verte`, `corbeille_verte_2`. |
| `conteneur_textile` | 1,12 m | 2,05 m | 1 200 / 280 / 30 | Conteneur à textile en tôle bleue : haut en pans coupés, deux trappes, porte à serrure, quatre pieds. Étiquettes blanches vides. `conteneur_textile`. |
| `abri_tri` | 1,95 m | 1,80 m | 1 500 / 350 / 40 | Un seul des trois conteneurs habillés de lames grises : cadre en métal, bandeau vertical clair, deux ouvertures. 1,25 m de profondeur (X). `abri_tri`. |
| `sanitaires` | 6,70 m | 3,40 m | 4 000 / 900 / 100 | Petit bâtiment : murs en lames horizontales de bois brun, quatre portes en inox et un panneau étroit, toit à quatre pans en bac acier gris, large débord. 3,70 m de profondeur (X), toit compris. `sanitaires`. |
| `cadre_photo` | 2,90 m | 3,55 m | 1 000 / 240 / 30 | Cadre géant blanc, légèrement incliné en arrière : grand vide, tranche intérieure rouge sombre, pupitre en biais, bandeau haut vide. Sans le plancher ni le banc. `cadre_photo`. |
| `ecran_acier` | 1,30 m, module | 1,90 m | 500 / 120 / 16 | Panneau d'acier rouillé brun sombre, sans découpe, dans un cadre fin sur deux pieds. `ecran_acier`. |

## Vérification
1. Rends chaque pièce dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan, maillage de chaque LOD. Mets chaque rendu **à côté de sa photo** et corrige ce qui sonne faux.
2. Rends quatre assemblages : une devanture de 7 m (`devanture_bois`, `porte_commerce`, `devanture_bois`, avec store et bras) ; un balcon de cinq modules de chaque type sur `poteau_bois` et `jambe_force` ; une fenêtre du lot 9 avec deux `volet_z` ; tout le mobilier aligné à côté d'une silhouette de 1,75 m.
3. Lance `python prompts/controle.py --lot 12` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
