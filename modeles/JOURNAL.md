# Journal de production • Valberg

Les triangles suivent l’ordre LOD0 / LOD1 / LOD2. Les quatre notes sur cinq évaluent les proportions, les matières, la silhouette puis la ressemblance. Les fichiers GLB sont statiques. Les rendus des rochers masquent la partie enterrée sauf en vue filaire.

| Modèle | État | Triangles | Notes | Choix et limites |
|---|---|---|---|---|
| fourgon | fini | 8870 / 1736 / 404 | 5 / 4 / 4 / 4 | Jumper tôlé L2H2, roues séparées. Optiques simplifiées. Refus du contrôleur pour les trois plafonds de triangles relevés à la demande du joueur. |
| lampadaire | fini | 1428 / 364 / 52 | 5 / 4 / 5 / 4 | Lanterne hexagonale, vitrage opaque chaud. Éclairage à gérer en jeu. |
| glissiere | fini | 1040 / 176 / 32 | 5 / 4 / 4 / 4 | Profil en W, réflecteur central. Zinc un peu lisse au loin. |
| glissiere_embout | fini | 1298 / 378 / 60 | 5 / 4 / 4 / 4 | Retour à 180° sur potelet. Courbe anguleuse au LOD2. |
| jalon | fini | 796 / 220 / 56 | 5 / 4 / 4 / 4 | Perche synthétique. Les bagues disparaissent à distance. |
| balise_piste | fini | 720 / 184 / 52 | 5 / 4 / 4 / 4 | Disque neutre, pied bleu. La teinte locale reste à appliquer en jeu. |
| filet | fini | 1052 / 82 / 30 | 5 / 4 / 4 / 4 | Mailles en découpe alpha. Risque de scintillement à distance. |
| matelas_pylone | fini | 896 / 304 / 56 | 5 / 4 / 4 / 4 | Alésage nominal de 70 cm. Boucles et plis simplifiés. |
| perche_neige | fini | 1480 / 202 / 60 | 5 / 4 / 4 / 4 | Deux rangées de cinq buses, flexibles simplifiés. |
| ventilateur_neige | fini | 1444 / 296 / 52 | 5 / 4 / 4 / 4 | Couronne de seize buses. Grille allégée et tambour fermé à distance. |
| rocher_1 | fini | 1044 / 306 / 56 | 5 / 4 / 4 / 4 | Bloc compact. Strates marquées à cette échelle. |
| rocher_2 | fini | 1044 / 306 / 56 | 5 / 4 / 4 / 4 | Bloc incliné. Arêtes inférieures assez vives. |
| rocher_3 | fini | 1044 / 306 / 56 | 5 / 4 / 4 / 4 | Bloc large avec décrochement. Cassures assez régulières. |
| rocher_4 | fini | 1044 / 306 / 56 | 5 / 4 / 4 / 4 | Dalle basse. Relief des strates simplifié en LOD1. |
| rocher_5 | fini | 1044 / 306 / 56 | 5 / 4 / 4 / 4 | Crête décalée. Grain moins fin à grande échelle. |

Le contrôle du lot 1 accepte les 16 fichiers. Les 14 nouveaux GLB contiennent chacun la même planche PBR de 2048 px, soit environ 12 Mo par fichier. Les zones de matière sont réutilisées sur plusieurs pièces, donc l’occlusion reste volontairement légère. Les GLB déjà validés conservent leurs textures intégrées d’origine.

Le contrôle du lot 3 accepte la citadine. Le SUV et le monospace déjà produits dépassent les cotes génériques et certains budgets. Le fourgon dépasse les budgets uniquement. Les dimensions réelles et la dérogation sur les triangles ont été conservées.

## Lot 2 • Télésiège quatre places

| Modèle | État | Triangles | Notes | Choix et limites |
|---|---|---|---|---|
| siege | fini | 2260 / 528 / 80 | 5 / 4 / 4 / 4 | Pince fixe, quatre coussins et deux repose-pieds doubles. Repose-pieds réunis et pince simplifiée au LOD2. |
| pylone | fini | 3288 / 784 / 120 | 5 / 4 / 4 / 4 | Quatre galets par brin et deux passerelles. Galets regroupés au LOD2. |
| gare_basse | fini | 11868 / 2354 / 396 | 5 / 4 / 4 / 4 | Motorisation sous capot avec deux ventilations. Vitrage teinté opaque et local sans intérieur. |
| gare_haute | fini | 10184 / 1830 / 368 | 5 / 4 / 4 / 4 | Retour à carter bas avec trappe centrale. Même local de commande, mécanique interne simplifiée. |

Les quatre GLB sont acceptés par le contrôle du lot 2. Les points de pivot et les dimensions des pièces ont été vérifiés après réimportation dans Blender. Les modèles ne contiennent ni câble ni animation. Le jeu choisit un seul LOD par pièce.

Dans Blender, la montée vers +X se fait à Y = +2,60 m, avec la suspente déportée vers l’extérieur. Le siège tourne de 180° sur le retour. Le garde-corps fermé est enfant de chair et se relève autour de son axe Y local. Les roues tournent autour de Z. Le pied culmine à 0,50 m, le premier module commence à cette hauteur. Pour n modules, placer le pivot de head à 1,102 + 2n mètres sur le pylône vertical. Les deux locaux indépendants ont leur origine à Y = 8 m. Après conversion en glTF, le haut est +Y et la gauche −Z.

La planche PBR commune utilise des zones de matière réutilisées. Chaque GLB intègre ses propres PNG. Les essais dans le moteur du jeu et la simulation du mouvement restent à faire.

## Lot 4 • Matériel de glisse et VTT

Deux niveaux seulement, LOD0 / LOD1. Notes sur cinq dans l’ordre proportions, matières, silhouette et ressemblance.

| Modèle | État | Triangles | Notes | Choix et limites |
|---|---|---|---|---|
| skis | fini | 1144 / 272 | 5 / 4 / 4 / 4 | 1,70 m, patin de 80 mm, spatules relevées et pivots séparés sous les chaussures. Fixations simplifiées au loin. |
| snowboard | fini | 1188 / 220 | 5 / 4 / 4 / 4 | 1,56 m, fixations divergentes et dessin de crêtes. Sangles épaisses et boucles fixes. |
| baton | fini | 294 / 58 | 5 / 4 / 4 / 4 | 1,20 m, poignée centrée sur le pivot. Dragonne anguleuse et réduite à un ruban en LOD1. |
| luge | fini | 1952 / 356 | 5 / 4 / 4 / 4 | Coque bleue de 1,05 m avec poignées, repose-pieds et patins. Frein central articulable. Roulettes fixes. |
| vtt | fini | 15278 / 2830 | 5 / 4 / 5 / 4 | Roues de 29 pouces, empattement de 1,26 m. Chaîne simplifiée et suspensions statiques. |

Le contrôle du lot 4 accepte les cinq fichiers. Après réimportation dans Blender, la hiérarchie, les pivots, la position des semelles et le contact des pneus au sol ont été vérifiés. Les trois PNG de 2048 px sont identiques dans les cinq GLB et dans textures/. Les animations restent à gérer dans le jeu.

Dans Blender, les roues, le pédalier, les pédales et le frein tournent autour de Y. La direction du VTT suit l’axe incliné du tube de direction, de vecteur approximatif (−0,069, 0, 0,132) autour de Fork. Les pédales suivent Crank et la roue avant suit Fork. Le jeu doit afficher un seul niveau à la fois.

## Lot 5 • Arbres des Alpes du Sud

Triangles dans l’ordre LOD0 / LOD1 / LOD2 / LOD3. Notes sur cinq pour les proportions, les matières, la silhouette et la ressemblance.

| Modèle | État | Triangles | Notes | Choix et limites |
|---|---|---|---|---|
| epicea_8 | fini | 1076 / 419 / 59 / 4 | 5 / 4 / 4 / 4 | Branches basses et port large. Cartes visibles sous certains angles rapprochés. |
| epicea_18 | fini | 1124 / 433 / 59 / 4 | 5 / 4 / 4 / 4 | Port conique et branches retombantes. Étages plus marqués au LOD1. |
| epicea_28 | fini | 1196 / 449 / 59 / 4 | 5 / 4 / 4 / 4 | Fût dégagé et cime fine. Quelques rameaux très fins au sommet. |
| meleze_8 | fini | 916 / 431 / 59 / 4 | 5 / 4 / 4 / 4 | Couronne dissymétrique, plus fournie sur un côté. Les brindilles nues sont fines. |
| meleze_18 | fini | 1036 / 399 / 59 / 4 | 5 / 4 / 4 / 4 | Houppier étagé et irrégulier. Différence de densité sensible au LOD2. |
| meleze_28 | fini | 1140 / 443 / 59 / 4 | 5 / 4 / 4 / 4 | Fût haut et légèrement courbé. Les plans croisés changent le relief à distance. |
| epicea_mort | fini | 1176 / 403 / 59 / 4 | 5 / 4 / 4 / 4 | Cime à 15 m, bois grisé, branches cassées. Petits rameaux discrets à distance. |

Le contrôle du lot 5 accepte les sept GLB. Les quatre niveaux réimportés ont leur base à −0,40 m, leur origine au sol et leur cime à la hauteur nominale. Le LOD3 utilise deux plans croisés avec une projection de chaque arbre. Les rendus isolés montrent aussi les 40 cm destinés à être enterrés.

Les fichiers partagent les mêmes trois PNG intégrés. Remplacer arbres_ete.png par arbres_automne.png ou arbres_hiver.png sur la couleur uniquement. Conserver les normales, l’ORM, la découpe alpha à 0,405 et le rendu double face. Le jeu sélectionne un seul LOD par instance. Les performances en forêt dense et les distances de transition restent à tester dans le jeu.

## Lot 7 • Personnage articulé

Triangles par niveau LOD0 / LOD1 / LOD2. Notes sur cinq pour les proportions, les matières, la silhouette et la ressemblance. Le statut visuel est distinct de la validation des fichiers.

| Modèle | État | Triangles | Notes | Choix et limites |
|---|---|---|---|---|
| personnage_ski | à revoir | 38416 / 6700 / 990 | 4 / 4 / 4 / 3 | Veste grise à empiècements foncés, masque bleu. Plis encore anguleux derrière les genoux en flexion profonde. |
| personnage_moto | à revoir | 39270 / 6992 / 1030 | 4 / 4 / 4 / 3 | Blouson noir par défaut, masque de teinte séparé. Coudes et prise du guidon à ajuster sur la moto finale. |
| personnage_cross | à revoir | 37730 / 6940 / 996 | 4 / 4 / 4 / 3 | Maillot gris, renforts orange, bottes hautes. Plis schématiques à 120° et détails simplifiés du casque. |
| personnage_rando | à revoir | 33470 / 6838 / 1158 | 4 / 3 / 4 / 3 | Visage inventé. Le regard, les oreilles, la chevelure et la jonction des doigts restent stylisés en gros plan. |

Les quatre GLB sont acceptés par le contrôleur. Ils utilisent chacun un matériau, un squelette identique de 21 os, trois niveaux et une planche PBR de 2048 px. Les matrices de liaison sont identiques sur les quatre tenues. Le masque externe de chaque tenue utilise le blanc pour la teinte. Ne rendre qu’un niveau à la fois.

Tests effectués dans Blender après réimportation, sans animation enregistrée dans les GLB. Les deux côtés des quatre tenues ont été testés à 120° aux hanches, aux genoux et aux coudes. Des pincements et chevauchements persistent en flexion extrême. La pose de ski utilise les skis du lot 4 et des bâtons de test. L’essai moto utilise un gabarit de selle, de repose-pieds et de guidon. Le lot 6 et la MT07 restent intacts. L’ajustement sur un véhicule complet et les tests en jeu restent à faire.


### Lot 7 — Reprise du visage, des mains et du tissu

| Modèle | État visuel | Triangles LOD0 / 1 / 2 | Proportions / matières / silhouette / ressemblance | Limites après reprise |
| --- | --- | --- | --- | --- |
| personnage_ski | à revoir | 37980 / 6544 / 990 | 4 / 3 / 4 / 3 | Manche et gant encore rigides, pincement derrière le genou en position de ski. |
| personnage_moto | à revoir | 39002 / 6836 / 1030 | 4 / 3 / 4 / 3 | Plis du blouson peu marqués, jonction de l’épaule et compression du jean au genou visibles sur le gabarit. |
| personnage_cross | à revoir | 37198 / 6784 / 996 | 4 / 3 / 4 / 3 | Maillot trop lisse au torse et renforts peu intégrés en flexion. |
| personnage_rando | à revoir | 39786 / 6826 / 1158 | 4 / 3 / 3 / 3 | Regard fixe, frange crénelée, raccords des doigts et du pouce visibles, paume sans sillons. |

Quatre GLB acceptés par controle.py et avatar_verif.py. Rendus après réimportation, matrices de liaison communes aux 21 os, trois niveaux de détail, textures incorporées vérifiées. Essais de ski et de conduite sur gabarit, flexion bilatérale mesurée à 120° aux hanches, genoux et coudes. Aucun essai dans le jeu. Les comparatifs rendus/lot7_avant_apres_*.png utilisent la sauvegarde rendus/lot7_avant_reprise et les fichiers de livraison.

### Lot 7 — Troisième version, optimisation et contrôle visuel

| Modèle | État visuel | Triangles LOD0 / 1 / 2 | Proportions / matières / silhouette / ressemblance | Limites restantes |
| --- | --- | --- | --- | --- |
| personnage_ski | à revoir | 36426 / 6354 / 920 | 4 / 4 / 4 / 3 | Plis renforcés sur les manches et les flancs. La flexion marque encore le creux du genou. |
| personnage_moto | à revoir | 37448 / 6646 / 960 | 4 / 4 / 4 / 3 | Poignet réorienté dans la pose de test. L’épaule paraît rigide et le jean se pince en flexion. |
| personnage_cross | à revoir | 35644 / 6594 / 926 | 4 / 3 / 4 / 3 | Genouillères incurvées et plis obliques. Les plis du maillot restent trop réguliers. |
| personnage_rando | à revoir | 37520 / 6732 / 1088 | 4 / 3 / 4 / 3 | Main nue continue au LOD0, paume texturée et bretelles ajustées. Le regard reste fixe, la jonction du cou et le profil de l’œil restent visibles en gros plan. |

Les quatre GLB sont acceptés par controle.py et avatar_verif.py. Le script avatar_cout.py confirme les poids normalisés et les mêmes 21 os et matrices de liaison que dans rendus/lot7_reference_v2. Les exports sont sans animation. Tests bilatéraux de flexion à 120° et de prise sur cylindre de 32 mm, conduite sur gabarit et position de ski dans Blender après réimportation. La pose moto de comparaison change aussi l’orientation du poignet.

Choix de performance pour le navigateur. Coupe courte et détails fins dans les textures, plis fixes entraînés par le squelette, un seul matériau et trois niveaux à afficher alternativement. Pour les quatre LOD0 cumulés, 147038 triangles et 100614 sommets contre 153966 et 105359 auparavant. Les quatre GLB pèsent 42726556 octets contre 44834400. Dimensions des textures inchangées. Aucun test de FPS, de chargement ou de latence dans le jeu.

## Lot 8 — Mobilier public de Valberg et Beuil

Les notes sur 5 suivent l’ordre proportions, matières, silhouette et ressemblance. Cette dernière est estimée à partir des descriptions de la fiche, sans comparaison photographique sur site. Le dossier valides/ était vide. Les rendus du banc et de la corbeille du lot 1 ont servi de repères de finition.

| Objet | État | Triangles LOD0 / 1 / 2 | Notes | Choix et limites |
|---|---|---:|---|---|
| barriere_bois | fini | 2048 / 344 / 72 | 5 / 4 / 5 / 4 | 18 barreaux alternés et pieds en rondins. Épaisseur des barreaux simplifiée à distance. |
| conteneur_grand | fini | 2444 / 592 / 72 | 5 / 4 / 5 / 4 | 48 lames patinées et trappe fermée. Anneau simplifié à distance. |
| conteneur_petit | fini | 2204 / 592 / 72 | 5 / 4 / 5 / 4 | 36 lames et couvercle assorti au grand modèle. Même patine de famille. |
| colonne_tri | fini | 2408 / 492 / 80 | 5 / 4 / 4 / 4 | Volet fermé, deux bandes à teinter. Arrondis plus anguleux au dernier niveau. |
| jardiniere_bois | fini | 1572 / 252 / 62 | 5 / 4 / 4 / 4 | Planches grises et poteaux bruns. Terre sans végétation, relief en texture. |
| bac_lavande | fini | 1524 / 236 / 62 | 5 / 4 / 4 / 4 | Rondins sombres et traverses en bois. Quelques motifs d’écorce se répètent. |
| tronc_creuse | fini | 1288 / 488 / 52 | 5 / 4 / 4 / 4 | Cernes aux extrémités, encoches obturées et deux frettes. Écorce peu saillante. |
| corbeille_bois | fini | 2000 / 452 / 48 | 5 / 4 / 4 / 4 | Sac ouvert très sombre. Lattes regroupées au loin. |
| panneau_info | fini | 1228 / 144 / 60 | 5 / 4 / 5 / 4 | Deux faces vierges sous couverture sombre. Dessin à ajouter dans le jeu. |
| mat_directionnel | fini | 1332 / 132 / 30 | 5 / 4 / 4 / 4 | Six flèches vierges, trois par sens. Section du fût simplifiée de loin. |
| poteau_incendie | fini | 2164 / 532 / 72 | 5 / 4 / 4 / 4 | Fonte peinte et bouchons fermés. Rouges assez uniformes. |
| boite_lettres | fini | 1344 / 412 / 68 | 5 / 4 / 4 / 4 | Porte fermée avec serrure. Peinture jaune encore régulière. |
| table_pique_nique | fini | 1620 / 216 / 68 | 5 / 4 / 5 / 4 | Assises à 46 cm et plateau à 76 cm. Pieds simplifiés de loin. |
| abribus_bois | fini | 5700 / 816 / 144 | 5 / 4 / 5 / 4 | Banc au fond, toit à joints debout. Intérieur sombre sous l’auvent. |

Les 14 GLB ont été réimportés dans Blender. Les 14 contrôles sont acceptés. Les trois pièces teinte sont distinctes et les PNG intégrés sont identiques aux sources de chaque famille. Les UV réutilisent des zones de bois et de métal. L’occlusion partagée reste approximative aux assemblages, avec des intersections aux emboîtements. Les modèles lointains utilisent quelques surfaces double face.

Total pour un exemplaire de chaque objet par niveau de détail, 28 876 / 5 700 / 962 triangles. Les 14 GLB autonomes occupent 150 561 580 octets. En jeu, mutualiser les textures des deux familles et afficher un seul niveau à la fois. FPS et temps de chargement non mesurés.


## Lot 9 — Pièces de façade et de toit

Série réalisée dans l’ordre des cinq groupes demandés. Références de finition prises parmi les modèles et rendus du lot 8. Les notes sur 5 se lisent dans l’ordre proportions, matières, silhouette et ressemblance. Elles expriment mon appréciation d’après les formes décrites pour les maisons du secteur, sans relevé photographique supplémentaire.

| Pièce | État | Triangles LOD0 / LOD1 / LOD2 | Notes | Choix et limites |
|---|---|---:|---|---|
| volet_barres | fini | 436 / 136 / 16 | 5 / 4 / 5 / 4 | Six planches, trois traverses et écharpe en deux tronçons. Pentures fixes, vis en relief de texture. |
| volet_lames | fini | 588 / 92 / 16 | 5 / 4 / 5 / 4 | Seize lames inclinées. Les lames deviennent des surfaces minces au niveau intermédiaire. |
| fenetre | fini | 504 / 104 / 16 | 5 / 4 / 5 / 4 | Deux vantaux et six jours ouverts. Poignée sobre, feuillures réduites. |
| porte_fenetre | fini | 584 / 128 / 16 | 5 / 4 / 5 / 4 | Six jours et deux panneaux pleins en partie basse. Veinage élargi sur les panneaux. |
| porte_entree | fini | 548 / 144 / 16 | 5 / 4 / 4 / 4 | Six lames et seuil minéral. Usure du bas de porte discrète et serrure simplifiée. |
| porte_garage | fini | 488 / 144 / 16 | 5 / 4 / 4 / 4 | Deux vantaux de six lames chacun. La poignée disparaît au niveau intermédiaire. |
| balcon_bois | fini | 568 / 104 / 16 | 5 / 4 / 5 / 4 | Six balustres chantournés. Fil raccordé sur les lisses, motif répété au mètre. |
| balcon_poteau | fini | 216 / 68 / 14 | 5 / 4 / 4 / 4 | Coiffe à quatre pans. La moulure disparaît à distance. |
| balcon_fer | fini | 552 / 136 / 16 | 5 / 4 / 5 / 4 | Dix barreaux et bagues de fer peint. Six barreaux au niveau lointain. |
| console_bois | fini | 224 / 36 / 16 | 5 / 4 / 4 / 4 | Console triangulée et deux chevilles sombres de chaque côté. Trous de fixation simulés. |
| cheminee_pierre | fini | 1148 / 108 / 28 | 5 / 4 / 4 / 4 | Quatre piliers et chapeau de lauze. Relief de maçonnerie plus marqué sur deux côtés. |
| cheminee_enduite | fini | 648 / 216 / 28 | 5 / 4 / 5 / 4 | Deux boisseaux creux. Les salissures sur l’enduit restent légères. |
| conduit_inox | fini | 400 / 112 / 16 | 5 / 4 / 5 / 4 | Fût de 20 cm, collerette, cerclages et chapeau. Double paroi suggérée au débouché. |
| fenetre_toit | fini | 360 / 72 / 12 | 5 / 4 / 4 / 4 | Cadre et solin de métal gris, vitrage opaque sombre. Pas de reflet dynamique intégré. |
| arret_neige | fini | 260 / 60 / 16 | 5 / 4 / 5 / 4 | Deux tubes ouverts en bout et une patte par mètre. Sections triangulaires à grande distance. |
| gouttiere | fini | 228 / 74 / 16 | 5 / 4 / 5 / 4 | Profil demi-rond et crochet central. Extrémités ouvertes pour le raccord. |
| descente | fini | 272 / 80 / 14 | 5 / 4 / 5 / 4 | Fût de 10 cm et collier sombre. Section simplifiée à distance. |
| parabole | fini | 948 / 248 / 28 | 5 / 4 / 4 / 4 | Réflecteur de 75 cm sur bras coudé. Légères facettes visibles en lumière rasante. |
| lanterne | fini | 500 / 212 / 24 | 5 / 4 / 5 / 4 | Applique hexagonale, métal sombre et diffuseur dépoli. Aucun éclairage intégré. |
| tas_bois | fini | 1200 / 134 / 14 | 5 / 4 / 4 / 4 | Soixante bûches à six pans. Sections anguleuses vues de près, empilement en texture à distance. |

Les 20 GLB sont acceptés par controle.py. Après réimportation dans Blender, contrôle visuel des six vues par pièce, du balcon de cinq modules avec poteaux, de la fenêtre flanquée de deux volets et du toit équipé. Le script facades_verif.py vérifie aussi les budgets stricts, la position des bases et des dos, les profils aux raccords de chaque module et le centre des six jours de chaque menuiserie aux trois niveaux. Les assemblages sont des scènes de contrôle. Les supports de présentation ne font pas partie des GLB.

Pour une occurrence de chaque pièce, 10 672 triangles de près, 2 408 à moyenne distance, 354 de loin. Deux jeux de trois PNG 2048 × 2048, embarqués à l’identique dans chaque GLB de leur famille. Environ 161 Mo de GLB au total dont 16 Mo de PNG distincts. Prévoir la mutualisation des textures et l’instanciation par géométrie, matériau et niveau dans le jeu. Aucun test de FPS sur les 1 800 maisons.

Les bandes UV et l’occlusion sont partagées. Des motifs de bois se répètent sur les grandes séries. L’occlusion aux assemblages est approximative et quelques emboîtements se chevauchent. Les modules continus sont ouverts en bout. Aux niveaux les plus légers, plusieurs pièces fines utilisent des surfaces double face.


## Lot 10 — Ruelles du vieux Beuil

Sept photos consultées comme repères visuels. Les cartes ont été générées par calcul, sans échantillonnage des photos. Les notes sur 5 se lisent dans l’ordre proportions, matières, silhouette ou relief, ressemblance.

| Surface ou pièce | État | Triangles LOD0 / 1 / 2 | Notes | Choix et limites |
|---|---|---:|---|---|
| pave_beuil | fini | — | 5 / 4 / 4 / 4 | Module de 2 m. Joints sableux et léger rose. Pose régulière. |
| pierre_beuil | fini | — | 5 / 4 / 4 / 4 | Module de 3 m. Relief de moellons à joints affleurants. La cadence des ocres reste perceptible de loin. |
| bardeaux_beuil | fini | — | 5 / 4 / 4 / 4 | Module de 3 m. Dix rangs décalés. Les fentes les plus fines se perdent avec la distance. |
| tole_rouillee | fini | — | 5 / 4 / 5 / 4 | Module de 2 m. 26 ondes et deux recouvrements. Oxydation moins contrastée que sur le pan de toit de la place. |
| rampe_bois_fer | fini | 652 / 156 / 20 | 5 / 4 / 5 / 4 | Barreaux rouillés espacés de 10 cm, lisses et main courante équarrie. Six barreaux au loin. |
| rampe_poteau | fini | 256 / 72 / 14 | 5 / 4 / 4 / 4 | Les jonctions de fer rejoignent les deux lisses. Enfoncer le pied de 10 cm par rapport à la rampe. |
| muret_pierre | fini | 1100 / 252 / 24 | 5 / 4 / 4 / 4 | Moellons traversant le raccord, deux demi-pierres forment une pierre. Le motif reste repérable sur cinq mètres. |
| marche_pierre | fini | 436 / 66 / 12 | 5 / 4 / 4 / 4 | Nez plus bas et émoussé au centre. Petites épaufrures principalement en texture. |
| arc_pierre | fini | 1916 / 428 / 72 | 5 / 4 / 5 / 4 | Dix-neuf claveaux en vue rapprochée. Ouverture libre de 2,40 × 2,80 m à la clé, arc facetté au loin. |
| chaine_angle | fini | 592 / 96 / 20 | 5 / 4 / 4 / 4 | Quatre assises alternées. Ailes de 45 cm et saillie de 3 cm. L’alternance disparaît au dernier niveau. |
| porte_ancienne | fini | 820 / 168 / 22 | 5 / 4 / 4 / 4 | Linteau, sept planches, loquet et ferrures fixes. Répartition des gris interprétée. |
| balcon_vieux | fini | 1124 / 240 / 26 | 5 / 4 / 5 / 4 | Solive, plancher, lattes et lisses. Les planches restent plus droites que certains exemples anciens. |
| debord_toit | fini | 588 / 108 / 12 | 5 / 4 / 4 / 4 | Deux chevrons, sept voliges et dessus à zéro. L’inclinaison est laissée au jeu. |
| lanterne_potence | fini | 748 / 164 / 38 | 5 / 4 / 5 / 4 | Potence noire et lanterne à quatre pans. Le verre clair est simulé en matériau opaque. |
| applique_globe | fini | 776 / 132 / 28 | 5 / 4 / 4 / 4 | Réflecteur incliné comme sur la photo. Bord du globe légèrement facetté. |
| croix_passion | fini | 1012 / 172 / 60 | 5 / 4 / 4 / 4 | Silhouette du coq interprétée de profil, socle sobre selon la fiche. Détails éloignés peu lisibles sur la photo. |

Les quatre surfaces et les douze GLB sont acceptés par controle.py. Les seize PNG 2048 ont des bords opposés identiques. Les reliefs des pierres et des bardeaux sont modélisés sur des grilles Blender puis cuits par projection orthographique. Les images 4 × 4 simulent un éclairage latéral à partir des normales et de l’occlusion. Les couleurs livrées restent sans éclairage.

Réimportation des GLB, examen des six vues par pièce et des quatre assemblages. Le script beuil_verif.py vérifie aussi les budgets, le matériau, les cartes intégrées, les profils aux raccords horizontaux et des points de passage sous l’arc. Les murs et le fond de voûte des assemblages servent uniquement à la présentation. Des intersections subsistent aux emboîtements. Occlusion approximative sur les zones UV partagées. Le jeu doit mutualiser l’atlas ruelles entre les instances. Pas de mesure des FPS.


## Lot 10b — Retouches de Beuil

Sauvegarde dans rendus/lot10_avant. Après comparaison avec les photos et les versions précédentes, les cinq retouches sont conservées. Les douze pièces ont été réexportées. Les sommets des huit autres pièces sont inchangés aux trois niveaux. Notes sur 5 dans l’ordre proportions, matières, silhouette ou relief, ressemblance.

| Élément | État | Triangles | Notes | Limite |
|---|---|---|---|---|
| chaine_angle | fini | 600 / 100 / 20 | 5 / 4 / 4 / 4 | Cinq pierres en L, érosion encore plus discrète que sur l’angle photographié. |
| arc_pierre | fini | 2596 / 468 / 72 | 5 / 4 / 4 / 4 | 29 claveaux, contour plus régulier que l’original. |
| muret_pierre | fini | 1284 / 332 / 24 | 5 / 4 / 4 / 4 | Moellons sans assises. Motif du module encore perceptible sur 5 m. |
| balcon_vieux | fini | 1124 / 240 / 26 | 5 / 4 / 4 / 4 | Bois brun unifié, lattes moins déformées par le temps. |
| pierre_beuil | fini | surface | 5 / 4 / 4 / 4 | Mortier gris et petits moellons arrondis. Densité plus uniforme que sur le mur réel. |

## Lot 6 — motos de terrain

Notes sur cinq, dans l’ordre proportions, matières, silhouette et ressemblance. Contrôle du GLB réimporté, en pose statique. Aucune chaîne, animation ou marque. Les appuis et les axes sont prioritaires sur les dimensions arrondies. Les îlots de même matière partagent les mêmes zones de la planche, ce qui limite la précision de l’occlusion et des griffures localisées.

| Objet | État | Triangles LOD0 / 1 / 2 | Notes | Observations |
|---|---|---|---|---|
| moto_cross | fini | 40022 / 5544 / 1832 | 5 / 4 / 4 / 4 | Protège-mains conservés au loin, cadre et guide écartés du trajet de chaîne. Flancs jaunes un peu plats et rayons simplifiés au loin. |
| moto_trial | fini | 41520 / 5340 / 1680 | 5 / 4 / 4 / 4 | Empattement de 1,315 m d’après les deux axes. Garde-boue arrière relevé et pavés latéraux resserrés. Le collecteur masque une partie du cylindre et les ouïes restent anguleuses. |

Contrôles finaux dans l’ordre demandé avec Python de Blender. Lot 10 accepté 12/12, surfaces acceptées 4/4 et lot 6 accepté 2/2. Trajets tangents testés sur les GLB au repos avec décalages latéraux de 4 mm. Les débattements avec pilote et les performances dans le jeu restent à tester.

## Reprise des carénages et du muret

| Objet | État | Triangles LOD0 / 1 / 2 | Proportions / matières / silhouette / ressemblance | Bilan |
|---|---|---|---|---|
| moto_cross | fini | 41166 / 5816 / 1816 | 5 / 4 / 4 / 4 | Flancs galbés et décor intégré. Quelques pans visibles sur la bande sombre. |
| moto_trial | fini | 42788 / 5620 / 1712 | 5 / 4 / 4 / 4 | Écopes amincies, radiateur dégagé et raccord sous la selle revu. L’usure reste peu localisée. |
| muret_pierre | fini | 1302 / 332 / 24 | 5 / 4 / 4 / 4 | Deux faces distinctes, moellons traversant le raccord et projection UV corrigée. Le rythme du couronnement reste visible. |

Le comparatif utilise les GLB réimportés. Versions précédentes dans rendus/avant_finition. Pour varier le parement, tourner certaines instances de 180° autour de la verticale, par exemple les modules 2, 3 et 5 de la vue sur cinq mètres. Sans rotation, voir rendus/lot10_muret_droit.png. Le jeu reste inchangé. Sections aux extrémités vérifiées aux trois niveaux. Axes, appuis et passage statique de la chaîne vérifiés. Matériaux, nombre d’images et de primitives inchangés. FPS non mesurés. Contrôles acceptés pour les lots 10, 6 et les surfaces.

## Lot 11 — véhicules de la station et terrasses

Huit GLB et huit fichiers Blender dans livraison/. Référence citadine réimportée et examinée de trois quarts avant et arrière. Volumes, rendu détaillé, puis six vues par GLB réimporté, dont les trois maillages. Planches dans rendus/lot11_planche.png, rendus/lot11_vehicules.png et rendus/lot11_terrasse.png. Pour la comparaison, citadine et fourgon ont été importés en lecture seule. La terrasse réunit deux tables, huit chaises et deux parasols.

| Objet | État du contrôle officiel | Triangles LOD0 / LOD1 / LOD2 | Finition et limites |
|---|---|---|---|
| compacte | ACCEPTÉ | 7918 / 1214 / 194 | Pavillon court, phares ronds, cinq portes. Les optiques ressortent encore et la jonction du montant arrière est plus anguleuse que sur la citadine de référence. |
| navette | ACCEPTÉ | 8842 / 1420 / 230 | Double porte côté droit, girouette vierge, rétroviseurs suspendus. Pare-brise assez plat, bas de caisse sobre. |
| tracteur | REFUSÉ pour les deux axes arrière | 8820 / 1312 / 300 | Capot plongeant, attelage, roues à barrettes. Les pneus restent polygonaux en gros plan. |
| chasse_neige | REFUSÉ pour les quatre axes | 9738 / 1258 / 376 | Trémie, grille, épandeur, fanions, lame en biais et vérins. Circuit hydraulique et usure simplifiés. |
| dameuse | ACCEPTÉ | 12868 / 2140 / 344 | Galets, lame, lisseur, fraise et rampe. Les barrettes en relief restent fixes, la bande peut défiler en U. Lame monobloc sur son pivot, cinématique complète à douze voies non simulée. |
| table_terrasse | ACCEPTÉ | 880 / 200 / 28 | Chant arrondi et fonte à quatre branches. Veinage assez régulier. |
| chaise_terrasse | ACCEPTÉ | 1324 / 188 / 40 | Tubes aluminium et lattes. Courbe du dossier simplifiée au centre. |
| parasol | ACCEPTÉ | 1028 / 260 / 32 | Ourlet, baleines et socle. Toile tendue avec peu de petits plis. |

Les atlas service (2048 px) et terrasse (1024 px), le masque de teinte et les images de chenille (1024 px) sont dans textures/. La réutilisation des mêmes zones UV par matière limite la précision locale des salissures et de l’occlusion. Aucune mesure des FPS ni vérification des animations dans le jeu.

Dernier contrôle officiel via le Python de Blender, 6/8 acceptés. Voir rendus/controle11.txt. Les lignes 158 à 166 de prompts/controle.py imposent les cotes de la fiche à 2 cm près. La ligne 176 impose aussi une hauteur inférieure à 0,45 m sur toutes les roues. Les deux exigences sont incompatibles pour le tracteur à l’arrière (0,65 m) et le chasse-neige (0,50 m). Cotes de la fiche conservées. Aucune modification du contrôleur. Pour lever ces deux refus, la borne générique devrait être réservée aux véhicules sans cotes de roues spécifiques.

Contrôle complémentaire indépendant par scripts/station_verif.py dans rendus/verification11.txt. Les huit GLB respectent les budgets stricts et les hiérarchies attendues. Images PBR embarquées identiques aux PNG externes. Empattements de 2,40 / 4,30 / 2,10 / 3,90 m, roues au sol, axes conformes aux rayons et lames au sol. Cette vérification ne remplace pas le verdict officiel.

## Lot 12 — Valberg, façades et mobilier

11 pièces de façade puis 19 éléments de mobilier. 30 couples GLB et Blend, trois niveaux chacun, un matériau par modèle. Deux jeux de textures procédurales 2048 px avec couleur, ORM et normales. Le masque séparé de façade sert à teinter les surfaces neutres. Les photos de references/valberg/ (Panoramax, IGN 2026, Licence Ouverte 2.0) ont servi uniquement à juger les formes et matières.

Les 30 fichiers sont acceptés par prompts/controle.py --lot 12. Les budgets par niveau, les extrémités des modules et des points de passage dans les ouvertures ont également été vérifiés sur les GLB. Voir [contrôle](rendus/controle12.txt), [mesures](rendus/verif12.txt) et [planche](rendus/lot12_planche.png). Pas de mesure des FPS dans le navigateur. Les images communes sont embarquées dans chaque GLB. Pour afficher de nombreuses instances, mutualiser les textures au chargement.

Six vues par GLB réimporté, dont les trois maillages. Comparatifs avec les photos [1](rendus/valberg12_comparatif_0.png), [2](rendus/valberg12_comparatif_1.png), [3](rendus/valberg12_comparatif_2.png), [4](rendus/valberg12_comparatif_3.png), [5](rendus/valberg12_comparatif_4.png) et [6](rendus/valberg12_comparatif_5.png). Reprises du capot de la corbeille, des contrastes du bois, du montant sous la couverture du panneau et du tracé des nervures des sanitaires.

Pour la [devanture de 7 m](rendus/lot12_devanture.png), seules les deux instances de 2,40 m passent à 2,75 m de large autour de la porte de 1,50 m. Les fichiers sources gardent les cotes prescrites. [Balcons](rendus/lot12_balcons.png) avec cinq modules par niveau et dalles de présentation. [Fenêtre du lot 9](rendus/lot12_fenetre.png) avec deux volets. [Mobilier](rendus/lot12_mobilier.png) avec repère de 1,75 m.

Notes visuelles sur cinq, dans l’ordre proportions, matières, silhouette et ressemblance. Les LOD2 privilégient le contour, avec pièces minces parfois planes, ferrures absentes et intervalles simplifiés. Le rapprochement des pièces de bois ou de métal peut laisser des faces masquées aux jonctions.

| Modèle | État | Triangles LOD0 / 1 / 2 | Notes | Limite ou choix |
|---|---|---|---|---|
| devanture_alu | fini | 656 / 84 / 16 | 5 / 4 / 4 / 4 | Profilés et feuillures propres, peu de traces de manipulation. |
| devanture_bois | fini | 1068 / 144 / 18 | 5 / 4 / 5 / 4 | Patine du soubassement plus régulière que sur place. |
| porte_commerce | fini | 856 / 168 / 14 | 5 / 4 / 5 / 4 | Poignées simplifiées, pas de mécanisme intérieur. |
| store_banne | fini | 228 / 56 / 12 | 5 / 4 / 4 / 4 | Le tissu tendu ne restitue pas toutes les ondulations. |
| store_bras | fini | 220 / 56 / 12 | 5 / 4 / 4 / 4 | Articulations fixes, axes simplifiés. |
| volet_z | fini | 428 / 120 / 12 | 5 / 4 / 5 / 4 | Deux Z clairs. Veinage répétitif sur les lames. |
| balcon_lisses | fini | 392 / 84 / 14 | 5 / 4 / 4 / 5 | Embouts et assemblages de bois peu marqués. |
| balcon_planches | fini | 568 / 144 / 16 | 5 / 4 / 4 / 5 | La répétition des planches se voit sur cinq mètres. |
| poteau_bois | fini | 34 / 12 / 12 | 5 / 4 / 4 / 4 | Chanfreins discrets, peu de singularités du bois. |
| jambe_force | fini | 232 / 24 / 14 | 5 / 4 / 4 / 4 | Ferrures simplifiées à distance. |
| arcade_pierre | fini | 2256 / 472 / 60 | 5 / 4 / 4 / 4 | Claveaux plus réguliers et moins érodés que sur la photo. |
| panneau_rando | fini | 598 / 118 / 12 | 5 / 4 / 5 / 4 | Profil de crêtes simplifié, bois miel assez uniforme. |
| panneau_toit | fini | 976 / 96 / 14 | 5 / 4 / 4 / 4 | Couverture très propre, rives simplifiées. |
| panneau_poteau | fini | 290 / 82 / 14 | 5 / 4 / 4 / 4 | Fixations arrière simplifiées. |
| panneau_directions | fini | 1034 / 162 / 22 | 5 / 4 / 5 / 4 | Six lames bien distinctes de près, intervalles réduits de loin. |
| panneau_cadre | fini | 686 / 86 / 12 | 5 / 4 / 5 / 4 | Plots en béton peu tachés. |
| borne_toit | fini | 670 / 98 / 18 | 5 / 4 / 4 / 4 | Rives de couverture plus droites que sur place. |
| totem_bois | fini | 376 / 64 / 12 | 5 / 4 / 4 / 5 | Bois moins patiné, panneau noir mat sur les deux faces. |
| totem_brun | fini | 864 / 64 / 24 | 5 / 4 / 4 / 4 | Pierre du socle régulière, brun uniforme sur les deux faces. |
| bac_pierre | fini | 1792 / 288 / 24 | 5 / 4 / 4 / 4 | Assises de moellons trop régulières, terre nue prévue pour le jeu. |
| fontaine_auge | fini | 2230 / 326 / 38 | 5 / 4 / 5 / 4 | Eau plane statique, grisaillement du bois assez uniforme. |
| table_planches | fini | 812 / 156 / 24 | 5 / 4 / 4 / 5 | Usure des chants discrète, fil du bois répétitif. |
| banc_rondins | fini | 652 / 76 / 20 | 5 / 4 / 4 / 5 | Sections des rondins plus rondes que sur place. |
| banc_rustique | fini | 388 / 84 / 22 | 5 / 4 / 4 / 4 | Léger manque de déformation des planches. |
| corbeille_verte | fini | 672 / 150 / 28 | 5 / 4 / 4 / 4 | Ouverture creusée dans le capot. Vert assez soutenu, section simplifiée de loin. |
| conteneur_textile | fini | 690 / 110 / 26 | 5 / 4 / 5 / 4 | Tôle peu bosselée, serrure simplifiée. |
| abri_tri | fini | 1386 / 170 / 28 | 5 / 4 / 4 / 4 | Un module. Vieillissement des lames peu contrasté. |
| sanitaires | fini | 3470 / 222 / 38 | 5 / 4 / 5 / 4 | Quatre portes, nervures parallèles. Inox moins réfléchissant que sur la photo. |
| cadre_photo | fini | 472 / 100 / 14 | 5 / 4 / 5 / 4 | Tranche rouge visible de biais, attaches du pupitre simplifiées. |
| ecran_acier | fini | 316 / 60 / 16 | 5 / 4 / 4 / 4 | Oxydation nuancée mais peu de coulures au bas du cadre. |

### Surfaces réservées aux dessins du jeu

Mesures locales sur le LOD0, en mètres, avant conversion glTF. X vers l’avant, Y vers la gauche, Z vers le haut. Largeur suivant Y et hauteur sur la surface. Inclinaison depuis la verticale, haut vers −X. La dernière colonne indique la face exposée. Lames numérotées de bas en haut. Fonds blanc cassé sauf le titre sombre et les deux totems noir et brun, conformément aux descriptions individuelles.

| Modèle | Zone | Centre X, Y, Z (m) | Largeur × hauteur (m) | Inclinaison | Face |
|---|---|---|---|---|---|
| panneau_rando | Face | 0.0274, 0.0000, 1.2740 | 1.7740 × 1.1670 | 0.00° | +X |
| panneau_toit | Face | 0.0360, 0.0000, 1.6236 | 1.9501 × 1.3967 | 0.00° | +X |
| panneau_toit | Dos | -0.0414, 0.0000, 1.6236 | 1.9501 × 1.3967 | 0.00° | −X |
| panneau_poteau | Face | 0.0786, 0.0000, 1.1505 | 0.9320 × 0.5483 | 11.15° | +X |
| panneau_directions | Lame 1 | 0.0262, 0.0000, 1.3620 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Lame 2 | 0.0262, 0.0000, 1.5370 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Lame 3 | 0.0262, 0.0000, 1.7120 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Lame 4 | 0.0262, 0.0000, 1.8870 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Lame 5 | 0.0262, 0.0000, 2.0620 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Lame 6 | 0.0262, 0.0000, 2.2370 | 1.2218 × 0.1470 | 0.00° | +X |
| panneau_directions | Titre | 0.0362, 0.0000, 2.5250 | 1.2318 × 0.3100 | 0.00° | +X |
| panneau_cadre | Face | 0.0305, 0.0000, 1.9460 | 3.1200 × 1.8800 | 0.00° | +X |
| borne_toit | Face | 0.0579, 0.0000, 1.4597 | 0.6795 × 0.6759 | 0.00° | +X |
| totem_bois | Face | 0.0606, 0.0000, 2.0990 | 1.3030 × 1.8710 | 0.00° | +X |
| totem_bois | Dos | -0.0644, 0.0000, 2.0990 | 1.3030 × 1.8710 | 0.00° | −X |
| totem_brun | Face | 0.0460, 0.0000, 1.9440 | 0.6140 × 2.8060 | 0.00° | +X |
| totem_brun | Dos | -0.0583, 0.0000, 1.9440 | 0.6140 × 2.8060 | 0.00° | −X |
| corbeille_verte | Plaquette | 0.2141, 0.0000, 0.5810 | 0.1210 × 0.1890 | 0.00° | +X |
| conteneur_textile | Étiquette D | 0.4694, -0.2510, 1.1900 | 0.3850 × 0.3280 | 0.00° | +X |
| conteneur_textile | Étiquette G | 0.4694, 0.2510, 1.1900 | 0.3850 × 0.3280 | 0.00° | +X |
| conteneur_textile | Consignes | 0.4703, 0.0000, 0.6880 | 0.6220 × 0.5890 | 0.00° | +X |
| abri_tri | Bandeau | 0.6186, 0.0000, 0.9380 | 0.3078 × 1.6040 | 0.00° | +X |
| sanitaires | Panneau | 1.5973, 1.0580, 1.1563 | 0.5659 × 1.6487 | 0.00° | +X |
| cadre_photo | Bandeau | -0.1985, 0.0000, 3.3330 | 2.8380 × 0.3847 | 8.14° | +X |
| cadre_photo | Pupitre | 0.2627, 0.0000, 1.2314 | 2.2610 × 0.3646 | 53.89° | +X |

## Lot 12 — Reprise pierre, bois et inox

30 GLB et leurs fichiers Blender réexportés pour conserver deux jeux de textures partagés. Les versions précédentes sont dans rendus/avant12b/. Le masque de teinte reste identique octet pour octet. Comparaison des GLB réimportés dans Cycles au même cadrage et sous le même éclairage, sans extraction de texture depuis les références.

- [Bac, banc et sanitaires](rendus/lot12_avant_apres.png). Le bac passe à 1 576 / 288 / 24 triangles grâce au retrait des fonds des pierres enterrés dans le mortier. Assises ondulées, largeurs variables, faces bombées et ocre adouci. Fibres blanchies, gerces, cernes en coupe sur les rondins. Portes des sanitaires avec zone dédiée dans la texture du mobilier, rugosité et normales pour le brossage. La tôle du toit conserve son propre traitement.
- [Arcade, panneau et abreuvoir](rendus/lot12_avant_apres_details.png). Arêtes des claveaux plus irrégulières, grain minéral nuancé, bois miel et bois grisé patinés. Décalage du fil sur la paroi de l’abreuvoir. Les pièces teintables gardent une base neutre.
- [Mesures avant et après](rendus/cout12b.txt). Pour un exemplaire de chaque pièce, 25 312 → 25 096 triangles au LOD0, 3 876 au LOD1 et 606 au LOD2 inchangés. Sommets exportés au LOD0 de 46 368 à 47 336 en raison des ruptures de normales et d’UV. Un matériau par objet, six images PBR distinctes de 2048 × 2048 pour tout le lot, toujours embarquées dans chaque GLB concerné. Taille cumulée des GLB de 412,7 à 418,4 Mo. Les FPS dans le navigateur restent à mesurer.
- [Contrôle](rendus/controle12.txt) 30 sur 30 acceptés. Limites visibles en gros plan, couronnement encore rectiligne, certains motifs de fibres répétés et aspect de l’inox tributaire des reflets de la scène. Les notes et mesures de la première livraison sont conservées ci-dessus comme historique.


## Parc automobile complémentaire — trois créations originales

[Planche des véhicules](rendus/parc_vehicules.png). Carrosseries neutres sans marques, matériel PBR service du lot 11, masque textures/service_masque.png. Les deux matériaux sont service et vitres. Quatre roues, blocs optiques et clignotants séparés pour animation par le jeu. Pas de cockpit ni animation intégrée. Largeurs avec rétroviseurs. Notes sur cinq dans l’ordre proportions, matières, silhouette, ressemblance à la catégorie.

| Modèle | État | Dimensions m | Empattement m | Triangles LOD0 / 1 / 2 | Notes | Limites |
|---|---|---|---|---|---|---|
| tout_terrain | fini | 3,84 × 1,95 × 1,765 | 2,35 | 7724 / 1356 / 202 | 4 / 4 / 4 / 4 | Pare-chocs anguleux, roue de secours fixe. |
| pickup_double | fini | 5,32 × 2,15 × 1,845 | 3,11 | 7842 / 1382 / 214 | 4 / 4 / 4 / 4 | Benne nervurée avec arceau au niveau proche, hayon fixe. |
| coupe_sport | fini | 4,24 × 2,04 × 1,29 | 2,461 | 7856 / 1284 / 194 | 4 / 4 / 4 / 4 | Optiques et grilles encore simplifiées de près. |

Les trois noms sont hors catalogue. scripts/parc_verif.py déclare les dimensions en mémoire et appelle les contrôles du lot 3 sans modifier prompts/controle.py. Vérifications des dix pièces aux trois niveaux, des axes, des appuis, des budgets stricts et des textures embarquées dans [le rapport](rendus/parc_verif.txt). GLB réimportés et rendus. Les modèles ne sont pas encore référencés dans le jeu. Performances en circulation non mesurées.

## Parc complémentaire — reprise sur photos

Les GLB et Blend conservent leurs noms. Les versions antérieures et les scripts correspondants sont dans rendus/parc_avant/. Références extérieures consultées sous plusieurs angles, sans extraction de texture. Versions sans logos ni lettrage. Les couleurs de démonstration sont appliquées avec service_masque.png dans les scènes comparatives. Les GLB gardent la peinture neutre, les vitres opaques et les dix pièces séparées. Aucun habitacle ni animation intégrée. Les gabarits et l’emplacement des roues ont changé, donc relire les pivots et ajuster les collisions lors de l’intégration.

| Fichier | Référence photo | Longueur × largeur avec rétros × hauteur (m) | Empattement (m) | Triangles LOD0 / 1 / 2 | Limite restante |
|---|---|---|---|---|---|
| tout_terrain | [Jimny 2019](https://www.netcarshow.com/suzuki/2019-jimny/) | 3,645 × 1,880 × 1,720 | 2,250 | 7940 / 1268 / 184 | Élargisseurs encore anguleux et cache de roue simplifié. |
| pickup_double | [Ranger Wildtrak X](https://www.netcarshow.com/ford/2023-ranger_wildtrak_x/) | 5,370 × 2,208 × 1,884 | 3,270 | 7852 / 1410 / 196 | Cotes du Wildtrak, face inspirée du X, arceau tubulaire conservé, benne fixe. |
| coupe_sport | [A110 2018](https://www.netcarshow.com/alpine/2018-a110/) | 4,181 × 1,980 × 1,252 | 2,420 | 7838 / 1338 / 172 | Galbe arrière, optiques et diffuseur simplifiés. |

Dimensions générales d’après les brochures [Suzuki](https://media.adtorqueedge.com/new-cars/suzuki-nz-new/jimny-3-door/brochure.pdf), [Ford](https://qvmotors.com/wp-content/uploads/2023/09/abc-ford-ranger-wildtrack-2023.pdf) et [Alpine](https://cdn.group.renault.com/alp/uk/pdf/brochures/GB_BrochureAlpineA110-12.22.pdf.asset.pdf/018831b411.pdf). Largeurs hors tout du Jimny et du Ranger estimées avec rétroviseurs. Les longueurs, hauteurs et empattements sont les cibles de modélisation. Les silhouettes restent des interprétations de jeu.

[Avant et après](rendus/parc_comparatif.png) et comparatifs face oblique, arrière, profil et détail [Jimny](rendus/tout_terrain_comparatif.png), [Ranger](rendus/pickup_double_comparatif.png), [A110](rendus/coupe_sport_comparatif.png). [Contrôles](rendus/parc_verif.txt) via scripts/parc_verif.py avec déclaration en mémoire des trois références hors catalogue, sans changer prompts/controle.py. [Coût](rendus/parc_cout.txt) pour un exemplaire de chaque véhicule. Les triangles passent de 23 422 à 23 630 de près, 4 022 à 4 016 à mi-distance et 610 à 552 au loin. Sommets proches de 39 453 à 41 625. Toujours deux matériaux et dix primitives par niveau par véhicule. Pas de mesure des FPS en jeu.


## Flotte complémentaire — trois voitures hors catalogue

GLB et BLEND livrés, GLB réimportés dans Blender. [Planche teintée](rendus/flotte_vehicules.png) et [maillages](rendus/flotte_controle.png). Les teintes sont des exemples appliqués avec le masque service. Les véhicules sont neutres dans les fichiers.

| Modèle et photos | L × l rétros inclus × H (m) | Empattement (m) | Triangles près / moyen / loin | Limites |
|---|---|---|---|---|
| [r5_electrique](https://www.netcarshow.com/renault/2025-5_e-tech/) | 3,922 × 2,020 × 1,498 | 2,540 | 7668 / 1228 / 168 | Feux verticaux saillants et jantes simplifiées. |
| [duster_iii](https://www.netcarshow.com/dacia/2024-duster/) | 4,343 × 2,069 × 1,659 | 2,657 | 7470 / 1162 / 168 | Custode pleine et feux arrière trop saillants. |
| [model_3](https://www.netcarshow.com/tesla/2024-model_3/) | 4,720 × 2,089 × 1,440 | 2,875 | 7338 / 1228 / 184 | Phares et transitions de la malle encore anguleux. |

Cotes de référence [Renault](https://www.renault.fr/faq-vehicules/r5-e-tech-electrique/dimensions-poids-habitabilite.html), [manuel R5](https://www.user-manual.renault.com/fr/content/renault-5-e-tech-electric-0/technical-specifications-0/information-about-vehicle/dimensions), [Dacia](https://e-brochure.dacia.fr/duster/mobile/m_nouveau_duster_fr_juin_2024.pdf#page=23) et [Tesla](https://service.tesla.com/docs/Public/OwnersManual/model3/en_us/GUID-56562137-FC31-4110-A13C-9A9FC6657BF0.html). Décalage des essieux R5 corrigé à partir des porte-à-faux du manuel.

[Contrôles](rendus/flotte_verif.txt) via scripts/flotte_verif.py et les règles voitures du projet avec inscription en mémoire. Trois acceptations. Deux matériaux, dix primitives par niveau, roues et feux séparés. Habitacles omis et vitres opaques. Environ 11,7 Mo par GLB dont les textures service communes. Mutualiser ces textures et activer un seul niveau à la fois dans le jeu. Aucun test FPS en jeu.

## Vélos complémentaires hors catalogue

[Planche](rendus/cycles_planche.png) · [Détails et maillages](rendus/cycles_controle.png) · [Contrôles](rendus/cycles_verif.txt). Notes sur 5 dans l’ordre proportions, matières, silhouette et ressemblance.

| Vélo | État | Triangles LOD0 / LOD1 | Notes | Limites |
|---|---|---|---|---|
| velo_route | fini | 13 624 / 2 710 | 4 / 4 / 4 / 4 | Empattement 0,996 m. Leviers et dérailleur simplifiés. |
| velo_gravel | fini | 15 140 / 2 770 | 4 / 4 / 4 / 4 | Empattement 1,060 m. Sacoche rigide, crampons peu profonds. |
| velo_ville | fini | 14 936 / 3 666 | 4 / 4 / 4 / 4 | Empattement 1,110 m. Panier ajouré, fixations simplifiées. |

Dessins originaux, atlas PBR du lot 4 réutilisé. Après réimportation des GLB, contrôle des pivots, de la hiérarchie et des pneus au sol. Contrôleur du projet appelé par scripts/cycles_verif.py avec les trois noms déclarés en mémoire. Lot 4 inchangé, 5 sur 5 acceptés. Chaînes fixes sans maillons individuels. Animation à gérer par le jeu, sans mesure de FPS. Axe de direction local dans Blender de H vers J dans scripts/cycles_geo.py.

## Quad utilitaire hors catalogue

quad — fini, GLB et BLEND. [Vues après réimportation](rendus/quad_planche.png). 15 644 / 1 644 / 600 triangles, un matériau PBR du lot 4. Notes sur 5 en proportions, matières, silhouette et ressemblance : 4 / 4 / 4 / 4. Ailes anguleuses en gros plan, compteur simplifié, suspensions fixes. Pas de test FPS en jeu.

[Contrôle](rendus/quad_verif.txt). La règle automobile de controle.py exige plus de 1,50 m d’empattement et 1 m de voie, d’où son erreur de placement. scripts/quad_verif.py vérifie séparément les quatre pivots des trois niveaux à X ±0,66 m, Y ±0,465 m, Z 0,33 m dans Blender, les pneus au sol et les budgets. Contrôles spécifiques réussis. Roues, guidon (handlebar) et groupes de feux indépendants. Animation à gérer par le jeu.

## Véhicules de montagne supplémentaires

[Planche des GLB réimportés](rendus/massif_vehicules.png) · [Détails et maillages](rendus/massif_controle.png) · [Contrôles](rendus/massif_verif.txt). Notes sur 5 en proportions, matières, silhouette et ressemblance.

| Véhicule | État | Triangles près / moyen / loin | Notes | Limites |
|---|---|---|---|---|
| motoneige | fini | 14 906 / 2 202 / 582 | 4 / 4 / 4 / 4 | Pare-brise sombre opaque, suspensions et galets fixes. Skis, guidon et chenille indépendants. Défilement de texture selon U à gérer en jeu. |
| tracteur_chargeur | fini | 11 512 / 1 886 / 466 | 4 / 4 / 4 / 4 | Cabine opaque. Godet bucket enfant de loader_arm. Vérins simplifiés sans simulation hydraulique. Origine entre les essieux. |
| tracteur_alpin | fini | 10 726 / 1 906 / 504 | 4 / 4 / 4 / 4 | Poste ouvert, commandes et attelage simplifiés. |

Trois dessins originaux. GLB et BLEND livrés, axes contrôlés. Scripts massif_geo, massif_build, massif_verif et massif_planche. Références supplémentaires déclarées en mémoire dans le contrôleur, sans modification de prompts. Lot 11 d’origine inchangé, 8 sur 8 acceptés. Les trois GLB embarquent les mêmes textures service, à mutualiser au chargement. Aucune animation intégrée, aucun test de FPS en jeu.

## Attelages supplémentaires

[Seuls et en situation](rendus/attelage_vehicules.png) · [Liaisons et maillages](rendus/attelage_controle.png) · [Rapport](rendus/attelage_verif.txt). GLB réimportés dans Blender. Modèles hors catalogue déclarés en mémoire par scripts/attelage_verif.py, contrôleur inchangé. Notes sur 5 en proportions, matériaux, silhouette et ressemblance.

| Fichier | État | Triangles LOD0 / LOD1 / LOD2 | Notes | Limites |
|---|---|---|---|---|
| traineau_secours | fini | 3400 / 1376 / 328 | 4 / 4 / 4 / 4 | Housse rigide et sangles fixes, fixation visuelle sur la barre arrière. |
| remorque_quad | fini | 7058 / 1606 / 428 | 4 / 4 / 4 / 4 | Grillage simplifié à mi-distance puis omis au loin. |
| benne_agricole | fini | 11916 / 1886 / 484 | 4 / 4 / 4 / 4 | Béquille rentrée fixe, vérin de levage non modélisé. |

Origine de chaque accessoire au sol sous la liaison. Montage en ligne droite sur sol plat en mètres dans le repère du véhicule. Garder la même orientation et appliquer la translation suivante au GLB de l’accessoire.

| Véhicule | Accessoire | X | Y | Z | Hauteur de liaison |
|---|---|---:|---:|---:|---:|
| motoneige | traineau_secours | -1.606 | 0 | 0 | 0.580 |
| quad | remorque_quad | -1.012 | 0 | 0 | 0.408 |
| tracteur_alpin | benne_agricole | -1.681 | 0 | 0 | 0.257 |

Le groupe cover porte la housse et les sangles. Sur les remorques, tailgate désigne le hayon. Sur la benne, tailgate est enfant de bed. Roues de la remorque du quad nommées wheel_L et wheel_R. Sur la benne, wheel_axle1_L et wheel_axle1_R côté timon, wheel_axle2_L et wheel_axle2_R à l’arrière. Rotation des roues et hayons selon Y Blender, soit -Z glTF. Un seul LOD actif à la fois, textures service à mutualiser. Assemblages statiques contrôlés, aucune animation ni simulation de virages, pas de test FPS.

## Front de neige et Stade KL
Sept modèles finis dans livraison/ (.blend et .glb). Contrôle complémentaire scripts/front_verif.py avec les fonctions de controle.py et des dimensions définies pour cette série. 7/7 acceptés, 42 vues des réimports dans rendus/front_controle.png et deux mises en situation dans rendus/front_planche.png.
Triangles LOD0 / LOD1 / LOD2 et repères Blender en mètres
- portillon_forfait — fini, 1640 / 612 / 204. Passage vers +X, pivots arm_L et arm_R en (0.135, ±0.393, 0.785), ouverture autour de Z (+1.48 et -1.48 rad), axe Y en glTF.
- barriere_file — fini, 984 / 464 / 112. Répéter tous les 2 m sur X.
- ratelier_ski — fini, 2792 / 816 / 192. Livré vide, skis.glb uniquement dans la présentation. Crochets simplifiés de loin.
- borne_forfait — fini, 1158 / 200 / 86. Écran vierge vers -X, centre (-0.298, 0, 1.49), taille 0.491 × 0.414.
- piquet_slalom — fini, 480 / 148 / 52. Pivot au sol. Teinter par instance en rouge ou bleu dans glisse.js, écart de 4.8 m entre piquets, parcours raccourci pour la planche.
- depart_chrono — fini, 1136 / 460 / 116. Pivot wand (0, 0.665, 0.84) autour de Z.
- arche_arrivee — fini, 2444 / 564 / 324. Traversée suivant Y, passage libre environ 5.54 × 3.46 m. Pieds simplifiés sans haubans.

Autoévaluation sur 5 pour la série — proportions 4, matières 4, silhouette 4, ressemblance typologique 4. Équipements génériques adaptés au jeu, fidélité aux installations locales non vérifiée. Un matériau par modèle, mêmes cartes 512 px embarquées dans chaque GLB. Mutualiser les textures au chargement, sélectionner un seul LOD à la fois. Occlusion uniforme. Animations, interface et collisions à gérer dans le jeu. FPS non mesurés.

## Halte vélo et belvédère
Fini — triangles du proche au lointain
- arceau_velo 732 / 336 / 160
- pompe_velo 1300 / 702 / 232
- atelier_velo 1436 / 828 / 124
- fontaine_gourde 1100 / 580 / 298
- bain_soleil 1736 / 732 / 420
- jumelles_panorama 2048 / 1112 / 416

Six réimports inspectés, planches halte_planche et halte_controle dans rendus/. Six contrôles réussis avec scripts/halte_verif.py et budgets propres à la série. Sélectionner un seul LOD par pièce, mutualiser les textures front_neige. En glTF, piston en translation Y, azimut autour de Y et optique autour de X. Interactions et collisions à programmer. Les outils disparaissent au dernier LOD. Matériaux peu patinés, modèles génériques, pas de relevé sur place ni de mesure des FPS.

## Lot 13 — Téléskis et rues
22 GLB et 22 sources Blender, 22 acceptés par prompts/controle.py --lot 13 avec le Python de Blender. Les seuls avis concernent la marge de triangles sur les lisses et le grillage. J’ai conservé cette marge. Dossier valides vide, repère de finition pris dans les rendus du lot 12. Photos locales consultées sans prélèvement de texture. Notes sur 5 dans l’ordre proportions, matières, silhouette, ressemblance. Triangles dans l’ordre LOD0 / 1 / 2.

- teleski_pylone — fini — 1604/316/68 — 5/4/4/4 — Galets jumelés fusionnés à distance. Pied de -0,30 à 0,40 m, module à 0,40, head à 2,10 pour un module. Ajouter 1 m par tronçon supplémentaire.
- teleski_motrice — fini — 4700/1168/188 — 5/4/4/4 — Pince et rail simplifiés, capot extrapolé des vues éloignées. Dix tubes au repos au-dessus du passage. Roue à 4,60 m.
- teleski_retour — fini — 1960/692/88 — 5/4/4/4 — Note de ressemblance à la famille mécanique uniquement, pas de vue du retour.
- teleski_perche — fini — 572/106/24 — 5/4/4/4 — Pince simplifiée. Déplacer tige de -1,80 m sur Y glTF. Recouvrement résiduel de 0,139 m. Axe de rondelle à -2,70 m au repos.
- lampadaire_crosse — fini — 1200/284/46 — 5/4/4/4 — Vasque (2.15, 0, 7.95). Dupliquer crosse autour de Z pour le double. Verre simulé.
- lampadaire_droit — fini — 998/164/38 — 5/4/4/4 — Vasque (0.66, 0, 8.10). Ampoule suggérée par la variation de couleur, non visible en transparence.
- lampadaire_plat — fini — 608/78/18 — 5/4/4/4 — Vasque (0.74, 0, 8.088). Dessous peu visible sur la photo.
- lampadaire_ancien — fini — 716/172/20 — 5/4/4/4 — Vasque (1.72, 0, 8.14). Courbe très simplifiée au loin.
- lampadaire_bras — fini — 340/114/10 — 4/4/4/4 — Vasque (1.20, 0, 0.70). Avancée mesurée au centre optique. Collier limité à la face du support.
- lampadaire_lyre — fini — 1696/424/56 — 5/4/4/4 — Vasques (0.538, 0, 4.69), (-0.269, 0.466, 4.69), (-0.269, -0.466, 4.69). Stries simulées dans la matière.
- glissiere_rondins — fini — 612/62/24 — 4/4/4/4 — Les bords de poteaux commencent à 0 et 2 m, axes décalés de 108 mm pour ne pas sortir des 4 m. Fentes moins marquées que sur la photo.
- cloture_lisses — fini — 132/34/6 — 5/4/4/4 — Deux traverses en plans doubles faces à grande distance.
- cloture_rondins — fini — 326/43/10 — 5/4/4/4 — Courbure légère seulement de près.
- cloture_barreaux — fini — 470/115/20 — 5/4/4/4 — Neuf barreaux, cinq de loin.
- cloture_palines — fini — 652/154/20 — 5/4/4/4 — Contour rond simplifié à distance.
- palissade_planches — fini — 616/140/8 — 5/4/4/4 — Variation de hauteur répétée tous les deux mètres.
- grillage_vert — fini — 104/62/10 — 5/4/4/4 — Découpe double face, risque de moiré à distance. Dernière travée de 2 m dans le rendu uniquement.
- mur_alveoles — fini — 1144/216/40 — 4/4/4/4 — Décalages 0/25/12,5 cm pour répéter un nombre impair de rangs sans rangs identiques adjacents. Mousse limitée à la texture.
- bloc_1 — fini — 436/116/20 — 5/4/4/4 — Arêtes un peu régulières.
- bloc_2 — fini — 436/116/20 — 5/4/4/4 — Patine sombre commune au béton.
- bloc_3 — fini — 436/116/20 — 5/4/4/4 — Cassures claires, veinage étiré sur certaines arêtes.
- bloc_4 — fini — 436/116/20 — 5/4/4/4 — Coin très marqué, ajuster la pose des voisins.

Repères des vasques en mètres Blender (X,Y,Z), équivalent glTF (X,Z,-Y). Aucune lampe ni animation embarquée. Verre opaque avec reflets. Les textures procédurales sont calculées par script dans Blender, occlusion locale estimée sur le relief, sans cuisson des ombres de contact entre pièces. Certains assemblages se recouvrent aux jonctions. Trois atlas PNG vérifiés à l’octet près, 66,01 Mo pour les 22 GLB autonomes avec répétition des images. Mutualiser les atlas au chargement. Aucune mesure de FPS en jeu.

Rendus dans rendus/lot13_planche.png, lot13_comparatif_0, _4, _10, _17, lot13_teleski, lot13_depart, lot13_clotures et lot13_murs. Contrôle dans rendus/controle13.txt.

## Lot 14 — Feuillages, haies et fleurs
Deux atlas acceptés par prompts/controle.py --feuillages via le Python de Blender. 32 scènes sources dans livraison/feuillages. Feuilles et ramifications en géométrie, déclinées par script. Projection orthographique calculée dans Blender par un tampon de profondeur commun aux trois passes sans éclairage. Couleur prolongée sous les pixels transparents. Les photos ont servi aux comparaisons uniquement. Contrôles de marge, pied, présence et couverture dans rendus/lot14_controle.txt. Vérification des sept fleurs neutres par composantes connexes. Comparatifs lot14_comparatif_1 à 4, boules Cycles de 60 cartes avec soleil et appoint simulant la transmission. Miniatures vérifiées à 256 px. Aucune intégration ni mesure de performances en jeu.
Notes de ressemblance sur cinq. Sans photo dédiée, estimation sur la silhouette botanique. La sphère accentue les plans des graminées et laisse des vides sur les branches hivernales. Reflets argentés du saule et transmission approximatifs. Les nervures secondaires sont stylisées.
- feuillage14 01 47.73 % — Alisier — fini — 4/5
- feuillage14 02 47.86 % — Alisier — fini — 4/5
- feuillage14 03 45.61 % — Cytise — fini — 4/5
- feuillage14 04 45.94 % — Cytise — fini — 4/5
- feuillage14 05 49.44 % — Bouleau / tremble — fini — 4/5
- feuillage14 06 47.35 % — Bouleau / tremble — fini — 4/5
- feuillage14 07 47.36 % — Saule — fini — 4/5
- feuillage14 08 45.67 % — Saule — fini — 4/5
- feuillage14 09 50.52 % — Buisson — fini — 4/5
- feuillage14 10 51.88 % — Buisson — fini — 4/5
- feuillage14 11 46.71 % — Épilobes — fini — 4/5
- feuillage14 12 50.16 % — Thuya — fini — 4/5
- feuillage14 13 13.30 % — Rameau nu — fini — 4/5
- feuillage14 14 13.95 % — Rameau nu — fini — 4/5
- feuillage14 15 46.14 % — Graminées — fini — 4/5
- feuillage14 16 48.33 % — Fleurs à teinter — fini — 5/5
- fleurs14 01 48.00 % — Érable — fini — 4/5
- fleurs14 02 45.83 % — Érable — fini — 4/5
- fleurs14 03 49.63 % — Feuillage pourpre — fini — 4/5
- fleurs14 04 50.05 % — Feuillage pourpre — fini — 4/5
- fleurs14 05 51.22 % — Haie feuillue — fini — 4/5
- fleurs14 06 46.33 % — Haie feuillue — fini — 4/5
- fleurs14 07 52.71 % — Géranium • feuilles — fini — 4/5
- fleurs14 08 50.58 % — Géranium • feuilles — fini — 4/5
- fleurs14 09 50.24 % — Géranium • fleurs — fini — 4/5
- fleurs14 10 50.87 % — Géranium • fleurs — fini — 4/5
- fleurs14 11 48.18 % — Marguerites — fini — 5/5
- fleurs14 12 46.24 % — Ombelles — fini — 4/5
- fleurs14 13 50.58 % — Fleurs jaunes — fini — 4/5
- fleurs14 14 47.96 % — Lavande — fini — 4/5
- fleurs14 15 48.88 % — Graminées sèches — fini — 4/5
- fleurs14 16 47.50 % — Graminées sèches — fini — 4/5
