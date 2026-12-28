# Lot 9 : Pièces de façade et de toit

Tu crées des modèles 3D pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est une station de ski des Alpes du Sud (Valberg, 1 700 m), hiver et été.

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

## À fabriquer
Les pièces que le jeu pose sur ses 1 800 maisons (Valberg, Beuil, Péone, hameaux) : vieilles maisons de pierre ou enduites, chalets en bois, petits immeubles des années 1970. Elles remplacent des formes simples et sont vues de près par un piéton, mais aussi **par milliers** : chaque triangle compte, surtout aux LOD1 et LOD2.

**Origines**
- Pièces de mur : le dos est posé sur le mur, à **X = 0**, et la pièce avance vers +X. Rien ne passe derrière. Origine en bas (Z = 0), au milieu de la largeur (Y = 0).
- Pièces de toit : base à Z = 0, au centre.
- **Modules** (balcon, arrêt de neige, gouttière, descente) : exactement 1,00 m, de bord à bord, sans rien qui dépasse. Deux modules côte à côte doivent se raccorder sans joint visible ni motif cassé.

**Deux planches** de 2048 px au plus, un seul matériau par objet :
- planche « bois » : `volet_barres`, `volet_lames`, `porte_entree`, `porte_garage`, `fenetre`, `porte_fenetre`, `balcon_bois`, `balcon_poteau`, `console_bois`, `tas_bois` ;
- planche « toit et métal » : `balcon_fer`, `cheminee_pierre`, `cheminee_enduite`, `conduit_inox`, `fenetre_toit`, `arret_neige`, `gouttiere`, `descente`, `parabole`, `lanterne`.

Budget LOD0 / LOD1 / LOD2 : **600 / 150 / 16** triangles. Exceptions : `tas_bois`, `cheminee_pierre`, `cheminee_enduite`, `parabole` et `lanterne`, 1 200 / 250 / 30.

| Fichier et pièce principale | Largeur (Y) | Hauteur (Z) | Description |
|---|---|---|---|
| `volet_barres` | 0,50 m | 1,20 m | Un battant de volet en planches verticales, trois barres horizontales vissées et une écharpe en biais, deux pentures en fer. |
| `volet_lames` | 0,50 m | 1,20 m | Un battant persienné : cadre et lames inclinées. |
| `porte_entree` | 1,00 m | 2,10 m | Porte de maison de montagne en planches larges, cadre, poignée et serrure en fer, seuil usé. |
| `porte_garage` | 2,40 m | 2,10 m | Porte de garage ou de grange à deux vantaux, planches verticales, ferrures. |
| `fenetre` | 1,00 m | 1,20 m | Fenêtre à deux vantaux avec petits bois et appui. **Les carreaux sont de vrais trous, sans vitre** : le jeu dessine la pièce derrière. |
| `porte_fenetre` | 1,40 m | 2,10 m | Même famille, soubassement plein, carreaux en vrais trous. |
| `balcon_bois` | 1,00 m | 1,00 m | Module de garde-corps : main courante, lisse basse, balustres découpés simples comme sur les chalets. |
| `balcon_poteau` | 0,12 m | 1,00 m | Poteau d'angle assorti, avec tête biseautée. |
| `balcon_fer` | 1,00 m | 1,00 m | Module de garde-corps en fer peint, barreaux droits, main courante plate. |
| `console_bois` | 0,14 m | 0,70 m | Équerre en bois qui porte un balcon ou un débord de toit, 0,80 m d'avancée. |
| `cheminee_pierre` | 0,70 m | 1,40 m | Souche en pierre, quatre petits piliers et une dalle de lauze en chapeau. |
| `cheminee_enduite` | 0,60 m | 1,30 m | Souche enduite, couronnement et deux boisseaux en terre cuite. |
| `conduit_inox` | libre | 1,20 m | Conduit rond double paroi, 0,20 m de diamètre, chapeau pare-pluie, collerette. |
| `fenetre_toit` | 0,80 m | libre | Fenêtre de toit posée à plat (l'objet est couché, longueur 1,20 m selon X) : cadre en aluminium gris, vitre sombre et opaque. |
| `arret_neige` | 1,00 m | libre | Module de barre d'arrêt de neige : deux tubes et une patte de fixation. |
| `gouttiere` | 1,00 m | libre | Module de gouttière demi-ronde en zinc avec un crochet, dos à X = 0. |
| `descente` | libre | 1,00 m | Module de descente d'eau ronde de 0,10 m en zinc avec un collier, dos à X = 0. |
| `parabole` | libre | libre | Antenne parabolique de 0,75 m sur bras mural, légèrement salie. |
| `lanterne` | libre | libre | Applique extérieure simple en métal noir, verre dépoli clair. |
| `tas_bois` | 2,00 m | 1,30 m | Bûches empilées contre un mur, bouts sciés visibles, tailles et tons variés. |

- **Bois et métal peints dans des tons clairs et neutres** (gris-beige) pour `volet_barres`, `volet_lames`, `porte_entree`, `porte_garage`, `fenetre`, `porte_fenetre`, `balcon_bois`, `balcon_poteau`, `console_bois` et `balcon_fer` : le jeu les teinte maison par maison. Le fil du bois doit rester visible après la teinte. Ferrures sombres.
- Le jeu étire les volets, portes et fenêtres jusqu'à 25 % : évite les motifs ronds et les détails qui trahissent l'étirement.
- LOD2 : de simples plaques bien texturées. Pour les garde-corps et les fenêtres, garde les vides en géométrie au LOD0 et au LOD1 ; au LOD2, une plaque avec les barreaux peints suffit.
- Montagne : bas des portes taché par la neige fondue et le sel, bois plus gris au soleil, peinture légèrement écaillée, coulures sous les ferrures.
- Vu à 1 m, chaque objet doit rester crédible : épaisseur des planches, jeu entre elles, léger défaut d'alignement.

## Vérification
1. Rends chaque objet dans `rendus/` : trois quarts avant, trois quarts arrière, gros plan d'un détail, et le maillage de chaque LOD. Regarde vraiment ces images, compare-les à l'objet réel et corrige ce qui sonne faux (proportions, épaisseurs, matières).
2. Rends aussi trois assemblages : un balcon de cinq modules avec ses poteaux, une façade avec une fenêtre et ses deux volets, un toit avec cheminée, arrêt de neige et gouttière. Vérifie les raccords.
3. Lance `python prompts/controle.py --lot 9` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. volumes simples aux bonnes dimensions, avec rendus ;
2. LOD0 détaillé, UV et textures ;
3. autres LOD, export, vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
