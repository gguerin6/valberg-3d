# Lot 13 : Téléskis, éclairage, clôtures et murs de Valberg

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est Valberg, station de ski des Alpes du Sud (1 700 m), hiver et été.
Ces objets sont encore dessinés avec des formes simples dans le jeu, et on les voit partout : 14 téléskis, 160 lampadaires, plusieurs kilomètres de glissières et de clôtures en bois.

## Outils
- Dossier de travail : `modeles`. N'écris nulle part ailleurs et ne touche pas à `MT07.glb` ni `MT07.blend`.
- Blender 5.2 est installé : `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P script.py`. Écris des scripts Python (bpy) et garde-les dans `scripts/`.
- N'installe rien et ne télécharge rien (ni modèle, ni texture). Fabrique les textures toi-même : matériaux procéduraux de Blender cuits en images.

## Règles communes
- Mètres, taille réelle exacte. Rotation et échelle appliquées sur tous les maillages.
- Dans Blender : avant de l'objet vers +X, gauche vers +Y, haut vers +Z. Origine : voir chaque tableau.
- Un fichier `.glb` et un `.blend` par objet, dans `livraison/`, avec le nom exact demandé.
- Chaque pièce est un objet vide (Empty) portant le nom exact demandé, placé sur son axe de rotation. Ses maillages sont ses enfants : `<pièce>_LOD0`, `<pièce>_LOD1`, `<pièce>_LOD2`. Une pièce qui n'apporte rien au LOD2 peut y être absente.
- Tous les LOD : même silhouette, même origine, même planche de textures.
- 1 seul matériau par objet. PBR : couleur, normales, et une image ORM (rouge occlusion, vert rugosité, bleu métal).
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. **Trois planches partagées** pour tout le lot, dont tu gardes les images dans `textures/` : `bois13_*`, `metal13_*`, `pierre13_*` (`_couleur`, `_normales`, `_ORM`). Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, soudures, fil du bois) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure irrégulière, rugosité variée : bois grisé et fendu, peinture ternie et écaillée, acier patiné. Rien ne doit avoir l'air neuf ni en plastique.
- Donne les vraies couleurs des photos : le jeu ne teinte rien dans ce lot.
- Aucune neige sur les modèles : le jeu l'ajoute. Aucune plante non plus, sauf la mousse dans la texture des murs.
- Dessin original : aucun logo, aucune marque, aucun texte.

## Photos de référence
Regarde d'abord les images de `references/valberg/` : ce sont les vrais objets à représenter. Le nom de l'image est donné pour chacun.
- Elles servent à juger formes, proportions, matières et usure. **N'en tire jamais une texture.**
- Les cotes ci-dessous servent au jeu : respecte-les. Pour tout le reste, **la photo a raison** contre la description.
- Un objet peut être penché ou flou sur la photo : redresse-le. N'ajoute rien qu'elle ne montre pas.

## 1. Téléski (le plus important)
Vieux téléski à perches débrayables, tout en acier peint **bleu-vert** passé. Un joueur à skis passe à 2 m. Aucun câble modélisé.
La ligne monte vers +X. Les deux brins du câble sont à Y = +1,10 et Y = −1,10 m. Planche `metal13`.

**`teleski_pylone`** (2 500 / 600 / 80 triangles en tout). Photos `teleski_pylone`, `_2`, `_3`.
- `pied` : massif de béton et bride, de Z = −0,30 à 0,40 m.
- `module` : tronçon de fût de 1,00 m exactement, diamètre constant 0,36 m, échelons d'un côté, origine en bas. Empilable sans trace : le jeu en pose autant qu'il faut.
- `head` : haut du fût, bras et poulies à galets des deux brins, origine au centre du fût à hauteur du câble. Les deux bras ne sont pas à la même hauteur sur la photo : garde cet aspect, mais fais passer les deux câbles à Z = 0 de `head`.
- Dans le fichier, monte-les l'un sur l'autre avec un seul module.

**`teleski_motrice`** (6 000 / 1 500 / 200). Station de départ. Photos `teleski_motrice`, `_2`, `_3`, `_4`, `_5`.
- `station` : gros fût de 0,50 m de diamètre et 7,50 m de haut, plateforme du moteur à mi-hauteur avec son capot et sa cage grillagée, jambes de force, échelle, petits haubans au sommet, rail où attendent les perches. Origine au sol, au centre du fût.
- `bullwheel` : roue motrice horizontale de 2,20 m de diamètre sous la plateforme, axe vertical, origine en son centre à Z = 4,60 m (hauteur du câble).
- `poulie` : grande poulie verticale à rayons, en bout de bras, bien visible sur `_3`. Origine en son centre, axe selon Y.
- `perches` : une dizaine de perches en attente, serrées sur leur rail, avec leurs tubes courbés qui pendent (photos `_2` et `_5`).
- Couloir vide de 1,60 m de large et 2,30 m de haut sous chaque brin : les skieurs y passent.

**`teleski_retour`** (3 000 / 700 / 100). Station d'arrivée. Pas de photo : même famille que la motrice, sans moteur, sans cage et sans perches.
- `station` et `bullwheel`, mêmes origines, même hauteur de câble, même couloir vide.

**`teleski_perche`** (700 / 160 / 24). Affichée par centaines. Photos `teleski_motrice_2` et `_5`.
- `pince` : attache sur le câble. Origine sur l'axe du câble, tout le reste est en dessous.
- `tube` : enfant de `pince`, origine à son articulation. Tube principal, légèrement courbé en haut.
- `tige` : enfant de `tube`, même axe. Tige qui coulisse, poignée coudée et rondelle d'assise au bout. Au repos, la rondelle est à 2,70 m sous le câble ; le jeu fait descendre `tige` de 1,80 m de plus, sans qu'un vide apparaisse entre les deux.

## 2. Éclairage public
Origine au sol, au centre du mât ; la lanterne avance vers +X (la chaussée). Planche `metal13`.
La vasque est en verre clair légèrement sali, **sans lumière**. Note dans `JOURNAL.md` la position du centre de chaque vasque : le jeu y met la lumière.

| Fichier et pièces | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|
| `lampadaire_crosse` : `mat`, `crosse` | 8,50 m | 1 400 / 350 / 50 | Mât conique en acier galvanisé et, tenue par deux colliers, une crosse en arc avec sa lanterne en cloche gris foncé (centre à X = 2,15, Z = 7,95). `mat` et `crosse` ont la même origine : le jeu pose une deuxième `crosse` tournée de 180° pour le modèle double. `lampadaire_crosse`, `_2`, `lampadaire_double`. |
| `lampadaire_droit` | 8,35 m | 1 000 / 250 / 40 | Mât fin, courte crosse et tête ronde : coque en métal et grande vasque ronde où l'on voit l'ampoule (centre à X = 0,66, Z = 8,10). `lampadaire_droit`, `_2`. |
| `lampadaire_plat` | 8,25 m | 700 / 180 / 30 | Mât fin et tête plate horizontale au bout d'un bras court (centre à X = 0,74). `lampadaire_plat`, `_2`. |
| `lampadaire_ancien` | 8,35 m | 800 / 200 / 30 | Mât blanc en deux diamètres, longue crosse courbe et petite tête en amande (centre à X = 1,72). `lampadaire_ancien`. |
| `lampadaire_bras` | libre | 500 / 120 / 20 | Seulement le bras et la tête, à fixer sur un poteau de bois existant. Origine sur la face du poteau (X = 0), au collier du bas ; 1,20 m d'avancée. `lampadaire_bras`, `_2`. |
| `lampadaire_lyre` | 4,95 m | 2 000 / 450 / 60 | Mât bleu nuit, trois bras en J et trois lanternes coniques en verre strié. `lampadaire_lyre`, `_2`. |

## 3. Glissières et clôtures
Posées bout à bout sur des kilomètres. **Module exact selon X, de X = 0 à sa longueur, rien qui dépasse, raccord invisible.** Axe de la clôture à Y = 0, côté rue vers +Y. Un poteau au début du module, pas à la fin. Planche `bois13`, sauf le grillage (`metal13`).

| Fichier et pièce | Longueur (X) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|---|
| `glissiere_rondins` | 4,00 m | 0,80 m | 900 / 200 / 24 | Glissière de route : gros rondin écorcé de 0,20 m, axe à 0,62 m, porté par deux poteaux ronds à tête biseautée (X = 0 et X = 2). Un joint net entre deux rondins à X = 2. Bois blond grisé, fentes profondes. `glissiere_rondins`, `_2`. |
| `cloture_lisses` | 2,00 m | 1,10 m | 400 / 100 / 16 | Poteaux carrés et deux lisses plates, bois brun foncé. `cloture_lisses`, `_2`. |
| `cloture_rondins` | 2,00 m | 1,00 m | 500 / 120 / 16 | Deux lisses en rondins gris, un peu irrégulières, sur poteaux ronds. `cloture_rondins`. |
| `cloture_barreaux` | 2,00 m | 1,20 m | 900 / 200 / 24 | Garde-corps en rondins : deux lisses légèrement cintrées et neuf barreaux ronds de 5 cm, gros poteau plus haut. Bois gris argenté. `cloture_barreaux`. |
| `cloture_palines` | 2,00 m | 0,95 m | 800 / 180 / 20 | Barrière à palines verticales à tête ronde, bois clair, deux traverses derrière. `cloture_palines`. |
| `palissade_planches` | 2,00 m | 1,80 m | 700 / 160 / 16 | Palissade de vieilles planches verticales jointives, haut irrégulier, gris-brun délavé. `palissade_planches`. |
| `grillage_vert` | 2,50 m | 1,50 m | 300 / 80 / 12 | Grillage plastifié vert à mailles losange, poteaux ronds verts. Mailles en découpe (alpha clip), jamais de mélange ; double face. `grillage_vert`, `_2`. |

## 4. Murs
Origine en bas (Z = 0), au milieu de la largeur, dos à X = 0, face visible vers +X. Planche `pierre13`.

| Fichier et pièce | Largeur (Y) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description et photo |
|---|---|---|---|---|
| `mur_alveoles` | 2,00 m | 1,00 m | 1 500 / 350 / 40 | Mur de soutènement en éléments de béton empilés en quinconce : bacs en U de 0,50 m de large et 0,33 m de haut, lèvre qui avance de 0,25 m, terre brune dans les creux. Béton sombre, coulures, mousse. **Module répétable à droite, à gauche, au-dessus et au-dessous**, sans raccord visible. Vertical : le jeu l'incline. `mur_alveoles`, `_2`. |
| `bloc_1` | 1,00 m | 0,70 m | 500 / 120 / 24 | Gros bloc de carrière d'un mur d'enrochement, 0,80 m de profondeur (X). Face avant presque plane, arêtes cassées, gris et ocre, traces de rouille. `blocs`, `_2`, `_3`. |
| `bloc_2` | 1,30 m | 0,80 m | 500 / 120 / 24 | Même famille, 0,80 m de profondeur, plutôt gris foncé. |
| `bloc_3` | 1,60 m | 0,90 m | 500 / 120 / 24 | Même famille, 0,90 m de profondeur, plutôt ocre clair. |
| `bloc_4` | 1,80 m | 1,00 m | 500 / 120 / 24 | Même famille, 0,90 m de profondeur, forme en coin. |

Les quatre blocs doivent se distinguer nettement et rester crédibles tournés de 180°.

## Vérification
1. Rends chaque pièce dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan, maillage de chaque LOD. Mets chaque rendu **à côté de sa photo** et corrige ce qui sonne faux.
2. Rends trois assemblages : un téléski complet (motrice, deux pylônes de six modules, retour, dix perches dont une étirée) avec une silhouette de 1,75 m ; 12 m de chaque clôture et glissière bout à bout ; un mur de 6 × 4 m en alvéoles et un mur de douze blocs.
3. Lance `python prompts/controle.py --lot 13` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
