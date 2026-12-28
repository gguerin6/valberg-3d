# Lot 11 : Véhicules de la station et terrasses

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est une station de ski des Alpes du Sud (Valberg, 1 700 m), hiver et été.
Ces objets sont les derniers véhicules encore dessinés par des formes simples dans le jeu : ils jurent à côté de tes voitures.

## Outils
- Dossier de travail : `modeles`. N'écris nulle part ailleurs et ne touche pas à `MT07.glb` ni `MT07.blend`.
- Blender 5.2 est installé : `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P script.py`. Écris des scripts Python (bpy) et garde-les dans `scripts/`.
- N'installe rien et ne télécharge rien (ni modèle, ni texture). Fabrique les textures toi-même : matériaux procéduraux de Blender cuits en images.

## Règles communes
- Mètres, taille réelle exacte. Rotation et échelle appliquées sur tous les maillages.
- Dans Blender : avant de l'objet vers +X, gauche vers +Y, haut vers +Z. Origine au sol, au centre.
- Un fichier `.glb` et un `.blend` par objet, dans `livraison/`, avec le nom exact demandé.
- Chaque pièce est un objet vide (Empty) portant le nom exact demandé, placé sur son axe de rotation. Ses maillages sont ses enfants : `<pièce>_LOD0`, `<pièce>_LOD1`, `<pièce>_LOD2`. Une pièce qui n'apporte rien au LOD2 peut y être absente.
- Tous les LOD : même silhouette, même origine, même planche de textures.
- 1 seul matériau par objet, sauf indication contraire. PBR : couleur, normales, et une image ORM (rouge occlusion, vert rugosité, bleu métal).
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. Une planche partagée par famille, dont tu gardes aussi les images dans `textures/`. Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, coutures, soudures) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure légère et irrégulière, rugosité variée : rien ne doit avoir l'air en plastique neuf.
- Aucune neige sur les modèles : le jeu l'ajoute.
- Dessin original : aucun logo, aucune marque, aucun texte.

## 1. Les véhicules
Cinq fichiers, sur **une seule planche « service » de 2048 px**. Images gardées aussi dans `textures/` (`service_couleur.png`, `service_normales.png`, `service_ORM.png`). Même niveau de finition que `livraison/citadine.glb`, à regarder d'abord.

Les cotes sont celles du jeu, à 4 % près. L'empattement est la distance entre les axes, à 2 cm près ; les deux essieux sont à égale distance de l'origine.

| Fichier | Longueur (X) | Largeur (Y) | Hauteur (Z) | Empattement | Rayon des roues | Triangles LOD0 / 1 / 2 |
|---|---|---|---|---|---|---|
| `compacte` | 3,70 m | 1,75 m | 1,50 m | 2,40 m | 0,31 m | 8 000 / 1 600 / 300 |
| `navette` | 7,50 m | 2,16 m | 2,85 m | 4,30 m | 0,40 m | 10 000 / 2 000 / 350 |
| `tracteur` | 3,90 m | 1,96 m | 2,75 m | 2,10 m | 0,42 m avant, 0,65 m arrière | 9 000 / 1 800 / 350 |
| `chasse_neige` | 7,10 m, lame comprise | 3,10 m à la lame, 2,40 m ailleurs | 3,10 m | 3,90 m | 0,50 m | 12 000 / 2 400 / 450 |
| `dameuse` | 9,00 m, lame et fraise comprises | 4,30 m | 2,95 m | sans objet | sans objet | 14 000 / 2 800 / 500 |

- **`compacte`** : petite citadine européenne à cinq portes, ronde et courte, différente de `citadine`.
- **`navette`** : minibus de station de 20 à 25 places : grand pare-brise, une porte vitrée double à droite (côté −Y), rangée de grandes vitres, girouette vide au-dessus du pare-brise, rétroviseurs pendants. Carrosserie claire et unie.
- **`tracteur`** : tracteur agricole de montagne, compact, quatre roues motrices : capot plongeant, cabine vitrée à montants fins, ailes arrière, échappement vertical, attelage trois points, pneus à gros barrettes.
- **`chasse_neige`** : camion de déneigement à deux essieux, orange : cabine avancée, saleuse derrière (trémie, grille, disque d'épandage), grande lame orientable à l'avant en biais, tournée vers la droite, avec ses vérins, sa bavette usée et ses fanions. Chaînes absentes.
- **`dameuse`** : engin de damage : cabine panoramique, deux chenilles larges à barrettes en aluminium sur leurs galets, lame articulée à douze voies à l'avant, fraise et lisseur à l'arrière, rampe de phares sur le toit.

**Pièces**, noms exacts, chacune à tous les LOD :
- toutes : `body`, `glass`, `lights_front`, `lights_rear` ;
- `compacte`, `navette` : `wheel_FL`, `wheel_FR`, `wheel_RL`, `wheel_RR`, `indicator_L`, `indicator_R` ;
- `tracteur`, `chasse_neige` : les quatre mêmes roues, et `beacon` (gyrophare orange) ;
- `chasse_neige`, `dameuse` : `blade` (lame), origine sur l'axe de levage, **posée au sol** ;
- `dameuse` : `track_L`, `track_R` (chenilles), `tiller` (fraise et lisseur, origine sur son axe de levage), `beacon`.

Règles des véhicules :
- Une roue modélisée puis copiée, origine au centre, axe de rotation selon Y. FL est à +X et +Y. Sur `tracteur`, une roue avant et une roue arrière.
- **2 matériaux** : `service` pour tout, et `vitres`, sombre et **opaque**, sans habitacle. Pour `dameuse`, un troisième, `chenille` : une texture de 1024 px qui se répète le long de la chenille (le jeu la fait défiler), dans le sens des U.
- Carrosserie gris clair neutre sur `compacte` et `navette`, que le jeu teinte ; tracteur vert, chasse-neige orange, dameuse rouge. Fournis `textures/service_masque.png`, mêmes UV : blanc sur la peinture claire à teinter, noir ailleurs.
- Plaque d'immatriculation blanche et vierge. Jeux de portes, poignées et essuie-glaces dans les normales. Rétroviseurs, passages de roue, vérins et garde-corps en géométrie.
- Un engin travaille : bas de caisse gris de sel et de boue séchée, lame et bavette polies par la route, marches usées. Reste léger.
- Au LOD2, un véhicule se reconnaît encore de loin à sa seule silhouette.

## 2. Les terrasses
Trois fichiers, sur **une seule planche « terrasse » de 1024 px**. Un seul matériau par objet. Ils sont posés par dizaines devant les cafés, vus à 1 m par un piéton.

| Fichier et pièce principale | Largeur (Y) | Hauteur (Z) | Triangles LOD0 / 1 / 2 | Description |
|---|---|---|---|---|
| `table_terrasse` | 0,70 m | 0,74 m | 900 / 220 / 30 | Table de bistrot carrée : plateau stratifié à chant métallique, pied central en fonte à quatre branches. |
| `chaise_terrasse` | 0,46 m | 0,84 m | 1500 / 350 / 40 | Chaise empilable en aluminium et lattes de bois. L'avant (là où vont les genoux) est vers +X. |
| `parasol` | 3,00 m | 2,60 m | 1200 / 300 / 50 | Parasol carré ouvert : toile écrue légèrement creusée entre les baleines, avec une vraie épaisseur aux bords, mât en bois, socle en béton. Le dessous est visible. |

Aucune publicité sur les parasols ni sur les tables.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Rends une planche d'ensemble : les cinq véhicules côte à côte avec `citadine` et `fourgon`, à la même échelle ; puis une terrasse de deux tables, huit chaises et deux parasols.
3. Lance `python prompts/controle.py --lot 11` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
