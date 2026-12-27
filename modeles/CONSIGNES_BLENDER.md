# Modèles Blender : corrections aux prompts

Relu le 27 décembre 2026 par rapport au code du jeu. Tes prompts sont bons dans l'ensemble ; seules les lignes ci-dessous changent.

## Bloc commun (à remplacer)
- **Matériaux** : 1 seul par LOD, plus 1 pour le vitrage si besoin (au lieu de 3). Chaque matériau multiplie le nombre d'envois à la carte graphique dès qu'un objet est répété.
- **Textures** : une planche par famille d'objets, PNG, 2048 au plus au total. Je les convertis moi-même. La page pèse déjà 45 Mo à télécharger.
- **Teinte de couleur** : la zone à colorer (carrosserie, veste) en gris clair neutre, avec un masque dans le canal alpha de la texture ORM (blanc = se colore). Sinon phares, joints et pneus se colorent aussi.
- **Pièces mobiles** : objets séparés, origine sur l'axe de rotation, noms exacts, aucune animation.
- **Pas de neige** sur les modèles : le jeu la pose lui-même.
- **LOD** : même silhouette, même origine, même planche de texture.
- Inchangé : mètres, avant +X, haut +Z, transformations appliquées, .glb et .blend, aucune marque.

## 1. Personnage
- Le corps actuel a environ 83 000 triangles pour le joueur : à 14 000, ce serait un recul de près. Viser **40 000 / 8 000 / 1 200**.
- **Ajouter les os** `fingers.L/R` et `fingertips.L/R` : le jeu ferme les mains sur les guidons, les bâtons et les barres. `chest` peut rester, je le fusionne avec `spine`.
- Un seul squelette et les mêmes proportions pour les quatre tenues. Casques, lunettes et sacs en objets séparés, sur l'os `head` ou `spine`.
- Visage neutre, inventé, pas celui d'une personne réelle. C'est le point le plus faible du jeu : le soigner en priorité.

## 2. Voitures
- **8 000 / 1 600 / 300** triangles. Il y a 507 voitures garées dans la station, à environ 1 700 triangles chacune aujourd'hui : LOD1 et LOD2 comptent plus que LOD0.
- Une seule roue modélisée, posée quatre fois, axe de rotation Y.
- Ajouter `indicator_L` et `indicator_R` : le jeu a des clignotants. `lights_rear` sert aussi de feu stop.
- Vitres opaques et sombres : pas d'habitacle.

## 3. Arbres (le plus gros changement)
- Jusqu'à 3 600 arbres proches par essence sont affichés en même temps, à environ 500 triangles chacun. À 2 500, ce serait trop lourd.
- Viser **1 200** (moins de 25 m) **/ 450 / 60**, puis plans croisés.
- **Mélèze** : nu en hiver, vert en été, doré en automne. Les trois états sur la planche.
- Tronc prolongé de 40 cm sous le sol, pour les pentes.
- Cartes de branches larges et peu nombreuses : les surfaces transparentes qui se recouvrent coûtent plus cher que les triangles.

## 4. Télésiège
- `chair` : `bar` séparée, origine sur sa charnière. Origine du siège à la pince du câble : bien.
- `pylon` : ajouter `head` (la potence et ses galets) séparée du fût. Le jeu étire le fût selon la hauteur réelle et incline la tête selon le câble.
- Donner l'écart entre les deux brins du câble : il doit être le même sur le pylône et les gares.
- Gare : laisser libre un couloir d'embarquement de 3 m de large, à plat, dans l'axe du câble.

## 5. Moto de cross
- Noms de pièces : exactement ceux que mon convertisseur attend, rien à changer.
- **45 000 / 8 000 / 2 000** : il y a cinq adversaires en course, LOD1 doit être léger.
- Déjà présente dans le jeu, faite par le code : ce modèle la remplacera. Une moto de **trial** sur le même principe serait plus utile que des LOD parfaits.

## 6. Matériel de glisse
- Skis : origine sous la chaussure, pas à l'avant. Fixations comprises.
- Bâton : origine au milieu de la poignée.
- **Ajouter un snowboard** (1,56 m) : le jeu en a un.
- VTT : origine de la fourche sur l'axe de direction, manivelles sur l'axe du pédalier.

## 7. Bord de route et station
- Glissière : 4 m exactement, raccord invisible bout à bout, origine à une extrémité (pas au centre).
- Filet : même règle.
- Rochers : base ouverte et enfoncée de 30 cm.
- Banc, corbeille, lampadaire : modèles sobres. Je ne les pose qu'aux emplacements réels.

## Ordre conseillé
1. Personnage (le plus visible). 2. Voitures. 3. Télésiège. 4. Arbres. 5. Bord de route. 6. Glisse. 7. Moto de cross.

Commencer par **un seul modèle**, le LOD0 et le LOD1 du personnage en tenue de ski : je l'intègre, on compare, puis on lance le reste.
Déposer les fichiers dans `modeles/`.
