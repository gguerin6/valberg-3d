# Lot 10 : Ruelles du vieux Beuil

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est Beuil, vieux village de pierre perché des Alpes du Sud (1 450 m), hiver et été.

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
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. Une planche partagée, décrite plus bas, dont tu gardes aussi les images dans `textures/`. Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, coutures, soudures) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure légère et irrégulière, rugosité variée : rien ne doit avoir l'air en plastique neuf.
- Aucune neige sur les modèles : le jeu l'ajoute.
- Dessin original : aucun logo, aucune marque, aucun texte.

## Photos de référence
Regarde d'abord les sept images de `references/beuil/` : ce sont les vraies ruelles à représenter. Elles servent à juger formes, proportions, matières et usure. **N'en tire jamais une texture**, et n'ajoute rien qu'elles ne montrent pas.

## 1. Les pièces à fabriquer
Elles sont vues à 1 m par un piéton, et posées par dizaines ou par centaines.

**Origines**
- Pièces de mur (`x0` dans le tableau) : dos posé sur le mur à **X = 0**, la pièce avance vers +X. Origine en bas, au milieu de la largeur.
- Autres pièces : base à Z = 0, au centre.
- **Modules** : exactement 1,00 m de bord à bord, sans rien qui dépasse. Deux modules côte à côte se raccordent sans joint visible, et les pierres coupées au bord se prolongent sur le voisin.

Une seule planche « ruelles » de 2048 px au plus, un seul matériau par objet, images gardées aussi dans `textures/` (`ruelles_couleur.png`, `ruelles_normales.png`, `ruelles_ORM.png`).

| Fichier et pièce principale | Origine | Largeur (Y) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|---|---|
| `rampe_bois_fer` | centre | 1,00 m, module | 1,00 m | 700 / 180 / 20 | Garde-corps des ruelles : barreaux de fer minces et rouillés, grosse main courante en bois brun équarri de 12 cm. `place_rampe_pierre`, `rue_napoleon_croix`. |
| `rampe_poteau` | centre | 0,14 m | 1,10 m | 300 / 80 / 16 | Poteau de fer assorti, avec le bout de main courante qui s'y pose. |
| `muret_pierre` | centre | 1,00 m, module | 0,60 m | 1500 / 350 / 40 | Muret de moellons gris et ocre, mortier creusé, épaisseur 0,35 m, dessus en grosses pierres arrondies. |
| `marche_pierre` | centre | 1,20 m | 0,16 m | 500 / 120 / 16 | Une marche en pierre, profondeur (X) 0,40 m, nez usé et arrondi au milieu, arêtes ébréchées. |
| `arc_pierre` | `x0` | 3,00 m | 3,20 m | 3000 / 700 / 80 | Façade d'un passage voûté : ouverture libre de 2,40 m sur 2,80 m sous la clé, arc surbaissé en claveaux irréguliers, piédroits en pierres de taille ocre. 0,25 m d'avancée. Le vide est un vrai trou. `passage_voute_paves`, `arche_chaine_angle`. |
| `chaine_angle` | coin | 0,45 m | 1,00 m, module vertical | 900 / 220 / 24 | Angle de maison en grosses pierres de taille ocre, longues et courtes alternées, qui dépassent du mur de 2 à 4 cm. L'arête du coin est à X = 0, Y = 0 ; les deux ailes de 0,45 m partent vers −X et vers −Y. `arche_chaine_angle`. |
| `porte_ancienne` | `x0` | 0,95 m | 1,90 m | 900 / 220 / 24 | Vieille porte basse en planches sombres et grises, linteau en bois massif, seuil de pierre, loquet et pentures en fer. `maison_haute`, `balcons_vieux_bois`. |
| `balcon_vieux` | `x0` | 1,00 m, module | 1,10 m | 1200 / 280 / 30 | Module de vieux balcon : plancher de 0,90 m d'avancée posé sur une solive, garde-corps en planches étroites verticales, lisse et main courante, bois brun-rouge délavé. Le dessous est visible. `balcons_vieux_bois`, `maison_haute`. |
| `debord_toit` | `x0` | 1,00 m, module | libre | 700 / 160 / 20 | Dessous d'un débord de toit : deux chevrons apparents et voliges grises, 0,80 m d'avancée, à plat (le jeu l'incline). Dos à X = 0, dessus à Z = 0, tout le reste dessous. `maison_haute`. |
| `lanterne_potence` | `x0` | libre | libre | 1200 / 300 / 40 | Lanterne de rue suspendue à une potence en fer noir, verre clair, 0,70 m d'avancée. `place_rampe_pierre`. |
| `applique_globe` | `x0` | libre | libre | 800 / 200 / 30 | Éclairage de mur : globe blanc de 0,35 m sur un bras de métal clair. `arche_chaine_angle`. |
| `croix_passion` | centre | libre | 3,60 m | 2500 / 600 / 70 | Grande croix en bois sombre avec un coq au sommet, posée sur un socle de pierre. `rue_napoleon_croix` : reproduis seulement ce qui se voit. |

- Pierre du pays : calcaire gris et beige, moellons ocre et rouille, joints de mortier clair. Mousse et lichen rares, bas des murs assombri.
- Bois exposé au nord : gris, fendu, fibre en relief ; brun-rouge délavé pour les balcons.
- LOD2 : silhouette simple bien texturée ; `arc_pierre` garde son ouverture à tous les niveaux.

## 2. Les quatre surfaces répétables
Ce sont des images seules, sans modèle, pour habiller les sols, les murs et les toits. À poser dans `livraison/surfaces/`, en PNG de 2048 × 2048 : `<nom>_couleur.png`, `<nom>_normales.png` (convention OpenGL, vert vers le haut), `<nom>_ORM.png`, et `<nom>_hauteur.png` (gris, blanc en haut).

| Nom | Taille réelle | Description et photo |
|---|---|---|
| `pave_beuil` | 2,00 m | Pavés autobloquants en béton clair, en forme de vague, blanc-gris à peine rosé, joints sableux, usure et taches. `passage_voute_paves`, `arche_chaine_angle`. |
| `pierre_beuil` | 3,00 m | Mur de moellons irréguliers, gris, beiges et ocre, joints larges de mortier clair affleurant. `place_rampe_pierre`, `balcons_vieux_bois`. |
| `bardeaux_beuil` | 3,00 m | Toit en bardeaux de mélèze gris-brun, rangs irréguliers, bords fendus ; le bas du toit est en bas de l'image. `toit_bardeaux`. |
| `tole_rouillee` | 2,00 m | Tôle ondulée rouillée brun-rouge, ondes verticales au pas de 7,7 cm environ, recouvrements et clous. `place_rampe_pierre`. |

- **Raccord parfait** sur les quatre bords, sans repère visible quand l'image se répète 4 × 4 : pas de pierre ou de tache qui attire l'œil.
- Couleur sans ombre ni lumière cuite. Pierres et bardeaux modélisés puis cuits, pas un simple bruit.

## Vérification
1. Rends chaque pièce dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan, maillage de chaque LOD. Compare aux photos et corrige ce qui sonne faux.
2. Rends quatre assemblages : six modules de rampe avec poteaux ; cinq modules de muret ; un angle de maison de 4 m avec `chaine_angle`, `pierre_beuil`, `porte_ancienne`, trois modules de `balcon_vieux` et `debord_toit` ; un passage avec `arc_pierre` et le sol `pave_beuil`.
3. Rends chaque surface répétée 4 × 4, à plat, éclairée de côté.
4. Lance `python prompts/controle.py --lot 10` puis `python prompts/controle.py --surfaces`, et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, surfaces, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
