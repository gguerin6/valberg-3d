# Lot 8 : Mobilier public de Valberg et Beuil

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
- Textures incluses dans le `.glb`, en PNG, carrées, 2048 px au plus. Planches partagées comme indiqué plus bas, dont tu gardes aussi les images dans `textures/`. Occlusion cuite, UV sans étirement, marge de 5 % autour des îlots.
- Export glTF : +Y vers le haut, sans compression Draco ni Meshopt, sans lumière, caméra ni animation.
- Détails fins (vis, joints, coutures, soudures) dans la texture de normales. La silhouette, elle, doit être en géométrie : arêtes biseautées, vraies épaisseurs, aucune forme réduite à des boîtes.
- Maillage propre : pas de faces internes, pas de doublons, normales vers l'extérieur.
- Usure légère et irrégulière, rugosité variée : rien ne doit avoir l'air en plastique neuf.
- Aucune neige sur les modèles : le jeu l'ajoute.
- Dessin original : aucun logo, aucune marque, aucun texte.

## À fabriquer
Le mobilier public de Valberg et de Beuil : 14 objets qui existent vraiment sur place, relevés sur photo. Ils remplacent des versions actuelles trop simples, vues de très près par un piéton.
Avant vers +X, largeur selon Y. Budget par objet : LOD0 2 500 triangles, LOD1 600, LOD2 80 (abribus : 6 000, 1 500, 200).
**Deux planches** de 2048 px au plus, toujours un seul matériau par objet :
- planche « bois » : `barriere_bois`, `jardiniere_bois`, `bac_lavande`, `tronc_creuse`, `corbeille_bois`, `panneau_info`, `mat_directionnel`, `table_pique_nique`, `abribus_bois` ;
- planche « services » : `conteneur_grand`, `conteneur_petit`, `colonne_tri`, `poteau_incendie`, `boite_lettres`.

| Fichier et pièce principale | Description |
|---|---|
| `barriere_bois` | Barrière basse mobile en bois brun miel, 2,66 m de large, 1,05 m de haut : trois poteaux carrés, lisse haute, deux lisses basses, 18 barreaux verticaux alternant étroits bruns et larges gris clair, deux rondins couchés en guise de pieds. |
| `conteneur_grand` | Conteneur à déchets semi-enterré rond, diamètre 2,18 m, environ 1,45 m de haut : cuve bardée de lames verticales en bois gris patiné, couvercle bombé en plastique gris anthracite, anneau de levage, trappe. |
| `conteneur_petit` | Même famille, diamètre 1,50 m, environ 1,35 m de haut. |
| `colonne_tri` | Colonne de tri aérienne, 1,64 m de large, 1,42 m de profondeur, environ 1,85 m de haut : coque gris clair aux angles très arrondis qui se resserre vers le haut, ouverture en façade, anneau de levage, socle. |
| `jardiniere_bois` | Bac rectangulaire en planches de bois gris, 1,71 m de large, 0,95 m de profondeur, 0,66 m de haut, quatre poteaux d'angle bruns, terre à l'intérieur. |
| `bac_lavande` | Bac long en rondins et planches empilés, 1,77 m de large, 0,70 m de profondeur, 0,52 m de haut, terre à l'intérieur. |
| `tronc_creuse` | Tronc couché creusé en jardinière, 1,90 m de long selon Y, environ 0,50 m de diamètre, posé sur deux cales rondes, haut à 0,72 m, cernes visibles aux deux bouts, deux cerclages de fer, terre à l'intérieur. |
| `corbeille_bois` | Corbeille carrée, environ 0,42 m de côté, 1,00 m de haut : lattes verticales en bois miel, montants et petit toit plat en acier gris, sac sombre à l'intérieur. |
| `panneau_info` | Panneau d'information : deux poteaux de bois espacés, 2,10 m de large en tout, environ 2,40 m de haut, petit toit à deux pans, cadre avec un **panneau blanc cassé vierge** (le jeu y pose le dessin). |
| `mat_directionnel` | Poteau carré en bois brun foncé, environ 2,45 m de haut, six lames fléchées en bois pointant à gauche ou à droite (axe Y), **sans texte**. |
| `poteau_incendie` | Poteau d'incendie rouge, environ 0,95 m de haut : corps en fonte, prises latérales à bouchon, carré de manœuvre, socle en béton. |
| `boite_lettres` | Boîte aux lettres de rue jaune sur pied, environ 1,60 m de haut, dessus arrondi, fente, porte. Aucun logo. |
| `table_pique_nique` | Table de pique-nique en bois gris, plateau de 1,90 m selon Y à 0,76 m de haut, deux bancs solidaires à 0,46 m, pieds croisés. |
| `abribus_bois` | Abri de bus en bois : 3,40 m de large toit compris (2,80 m au sol), environ 1,60 m de profondeur au sol, 2,60 m au faîtage, ouvert vers +X, trois côtés en planches horizontales, banc au fond, toit à deux pans qui déborde de 0,30 m. |

Pièce supplémentaire `teinte` dans `conteneur_grand`, `conteneur_petit` et `colonne_tri` : un second Empty qui porte seulement les parties colorées selon le tri (opercule du conteneur, volet et bandes de la colonne), avec `teinte_LOD0` à `teinte_LOD2`. Couleur de base gris très clair : le jeu la teinte en jaune, vert ou anthracite.

- **Aucune plante** : le jeu les ajoute. La terre s'arrête 4 cm sous le bord.
- Bois : vrai fil dans le sens de chaque pièce, gerces, nœuds, bouts de fil aux extrémités, grisaillement plus fort en haut et près du sol. Pas de répétition visible d'une planche à l'autre.
- Montagne : bas des objets marqué par le sel, la boue et l'humidité, peinture un peu passée au soleil.
- Un objet vu à 1 m doit rester crédible : épaisseur des planches, jeu entre elles, têtes de boulons (en normales), légers défauts d'alignement.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Lance `python prompts/controle.py --lot 8` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
