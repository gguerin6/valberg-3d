# Intégrer la maison dans le village

Document destiné à la session qui gère le village. Elle doit d'abord analyser **son** projet, puis choisir. Ne pas introduire un second moteur de rendu, ne pas reconstruire le village, ne pas modifier les fichiers importés.

## 1. Contenu

`models/house.glb` : un nœud par objet (670 environ), hiérarchie `house-1798-beuil > niveau > niveau_categorie > objet > partie`. Le nom de chaque nœud est son identifiant permanent, répété dans `extras.id`. Toutes les portes y sont **fermées** ; l'état par défaut est dans `data/interactions.json`.

- `rdc` : garage de la maison, garages sous terrasse, local à skis réaffectable, local technique, abri à vélos.
- `n1` : logement 1 (séjour-cuisine, 2 chambres dont une avec douche et WC, salle d'eau, WC).
- `n2` + `combles` : logement 2 (séjour, cuisine, salle d'eau, WC en bas ; 3 chambres et salle d'eau en haut), reliés par `n2-escalier`.
- `ext` : façades, toit, balcon, terrasse, cour, escalier et passage est ; neige facultative ; terrain, routes, voisins et environs de démonstration.

Il n'y a **aucun passage intérieur** entre le rez-de-chaussée, le logement 1 et le logement 2. C'est voulu.

## 2. Vérifier que c'est la bonne maison

| | Cette maison (ouest) | Voisine est, à ne pas confondre |
|---|---|---|
| Emprise maçonnerie | 10,0 × 7,05 m | 8,0 × 7,4 m |
| Faîtage | ≈ 1561,9 m | ≈ 1559,9 m |
| Façade sud, 1er | 3 portes-fenêtres sur balcon bois | 2 portes-fenêtres |
| Façade sud, 2e | 3 fenêtres, pas de balcon | 2 portes-fenêtres avec balcon |

Si le village a été construit avec les cotes de droite pour « le 1798 », son enveloppe ne correspondra pas : le signaler à l'utilisateur avant d'aligner quoi que ce soit.

## 3. Placer, orienter, mettre à l'échelle

Une seule transformation, sur le nœud racine, à garder dans `placement.json`. Ne jamais déplacer les objets un par un, ne jamais recentrer sur la boîte englobante.

- GLB : mètres, droitier, **Y vers le haut**, X = est, Z = sud. Origine : angle sud-ouest de la maçonnerie, sol du garage.
- `data/*.json` : mêmes mètres, mais **Z vers le haut** (x est, y nord). Conversion : `X = x, Y = z, Z = -y`. Une rotation autour de z garde le même angle autour de +Y.
- Moteur Z vers le haut (Unreal, Blender) : l'importateur glTF convertit seul ; appliquer ensuite la même conversion aux JSON. Moteur gaucher (Unity, Unreal) : miroir d'un axe, les angles de porte changent de signe.

Si le village est géoréférencé, `data/repere.json > georeference` donne l'origine en Lambert 93 (EPSG:2154), l'altitude et la rotation (2,06° dans le sens trigonométrique par rapport à l'axe est de la grille), à ±0,4 m. Sinon, aligner deux ancres : `anc-angle-so` pour la position, `anc-angle-se` pour l'orientation. L'échelle doit rester 1 si le village est en mètres.

## 4. Raccorder à l'enveloppe existante

Ancres dans `data/ancres.json` : angles, faîtage, sols, centre et taille de chaque baie, seuils. `connu: false` signale un point proposé ou supposé. Couches masquables dans `data/couches.json` ; celles à masquer au départ y portent `visible_par_defaut: false`, comme leur nœud dans le GLB (glTF ne sait pas cacher un nœud : sans ce tri, la neige apparaît).

| Stratégie | Quand | Masquer |
|---|---|---|
| A. Garder la façade du village, ajouter l'intérieur | Baies et niveaux coïncident à moins de 15 cm | profil `interieur_seul` |
| B. Remplacer une partie (façades, toit ou menuiseries) | La façade du village est simplifiée ou une texture sans vraies ouvertures | ce que le village garde |
| C. Remplacer toute la maison | Les cotes ne concordent pas | profil `maison_complete` |
| D. Intérieur dans une scène séparée, avec transition | Moteur ou budget incompatible | `interieur_seul` |

Préférer A ou C pour une entrée sans coupure. `terrain_demo` et `neige_demo` sont toujours à masquer : relief, routes, voisins et maisons alentour jusqu'à 115 m ne servent qu'à l'application autonome. `neige` ne couvre que la maison, la terrasse et la cour ; elle est masquée par défaut, le profil `maison_hiver` la garde. `vehicules` contient voitures, vélos et luges de démonstration. `abords` contient l'appentis et le bûcher, que le village possède peut-être déjà.

Risques à contrôler :

- **Surfaces confondues** : la façade et la face intérieure des murs sont deux nappes séparées de 55 cm. Si le mur du village est plus fin ou plus épais, la nappe extérieure du village doit rester hors de `x 0–10, y 0–7,05`.
- **Trous** : en stratégie A, les ouvertures du village doivent être de vraies ouvertures ; sinon on ne voit ni n'entre.
- **Menuiseries en double** : fenêtres et portes sont dans `menuiseries`. Masquer celles du village ou celles-ci.
- **Terrain** : l'arrière est haut. Le sol est à environ 5,74 m (au-dessus du sol du garage) devant la porte nord et 4,25 m plus à l’ouest ; il ne doit pas entrer dans les étages.
- **Marche de 15 cm** entre la terrasse (2,75) et le logement 1 (2,90).
- **Toit** : sous-face intérieure à 11,37 m au faîtage, toit extérieur à 11,72 m.

## 5. Entrer et sortir

`data/entrees.json` donne pour chaque entrée : seuil, sens, point dehors, point dedans, zone de déclenchement, porte associée.

Toutes les entrées sont opérationnelles : le vantail existe, sa charnière et son animation aussi.

- `ent-n1-terrasse` : logement 1. On y monte depuis la cour par l'escalier et le passage est, puis la terrasse. Vérifier que ce trajet existe dans le village.
- `ent-n2-nord` : logement 2, de plain-pied depuis la route du Camp, au nord.
- `ent-rdc-garage`, `ent-rdc-garages-ouest`, `ent-rdc-garages-est` : garages, côté cour. `ent-rdc-abri-velos` : appentis.
- Trois portes-fenêtres donnent sur le balcon, sans accès depuis la rue.

## 6. Collisions et navigation

- `house-collisions.glb` : boîtes nommées `col-<objet>-n`, groupes `col_obstacles`, `col_portes` (actives si la porte est fermée), `col_sols`, `col_rampes`. À utiliser comme corps statiques, invisibles.
- `house-navmesh.glb` : surfaces libres sans marge d'agent, limitées à 1,75 m de hauteur libre dans les combles. Éroder du rayon du personnage, ou régénérer un navmesh avec l'outil du moteur à partir des collisions.
- `data/navigation.json` : les mêmes données en nombres. L'escalier intérieur est une rampe équivalente, bien plus stable que 16 marches ; l'escalier est, la remontée nord-est et les pentes de la cour aussi.
- `points_apparition` : places libres où faire apparaître le personnage, une par point de vue ; `prise_de_vue` y ajoute le cadrage de la photo d'intérieur.
- `agent_origine` (rayon 20 cm, yeux à 1,62 m) décrit l'application autonome, pas le village. Passages les plus étroits : 46 cm au pied du grand lit des combles, 54 cm dans la salle d'eau et vers le rangement bas des combles et à la douche du 1er. Avec un rayon de plus de 23 cm, le personnage ne fait plus le tour de ce lit ; au-delà de 26 cm, il n'entre plus partout.
- Combles : hauteur libre = `11,37 − |x − 5| × 0,43 − 8,72`. Prévoir l'accroupissement ou un mur invisible.

## 7. Interactions

`data/interactions.json` définit l'axe, l'angle, l'état par défaut, la durée, la zone et le vantail lié, sans dépendre d'aucune interface. Deux façons de faire : jouer l'animation glTF `ouvrir:<objet>`, ou tourner le nœud soi-même autour de son pivot (déjà placé sur la charnière). Couper la collision de la porte à partir de 35 % d'ouverture. Au premier affichage, appliquer `etat_par_defaut`. Une porte coulissante (`n2-porte-salon`) glisse de `translation_ouverte_m` au lieu de tourner.

## 8. Matières et lumière

Matières PBR standard (couleur, rugosité, métal, relief), textures incluses dans le GLB. Le relief suit la convention OpenGL (+Y) ; inverser le vert pour DirectX. `verre` est transparent. `miroir` est un métal parfait : il lui faut des réflexions, ou un miroir plan du moteur.

Aucune lumière n'est dans le GLB. Le village garde la sienne. Trois possibilités :

1. **Lumière du village** seule, plus des lumières intérieures placées d'après `data/lumieres.json` (95 sources ; en regrouper une ou deux par pièce).
2. **Lumière précalculée** : très réaliste, mais figée en journée ensoleillée. Cartes dans `assets/lightmaps/`, formules dans `contract.json > lumiere`.
3. **Mélange** : précalculée, multipliée par un facteur jour/nuit.

Avec la solution 1 et sans ombres intérieures, la lumière du soleil traverse les murs : activer les ombres ou exclure l'intérieur de la lumière directionnelle.

## 9. Chargement et performances

Mesuré : <!-- mesures --> 1 245 000 triangles, 1 699 lots de dessin, 103 matières, 65 Mo, dont plus d'un tiers pour les canapés, les lits et les banquettes (1.0.0 : 578 000 triangles, 631 lots, 75 matières, 37 Mo). **Non mesuré** : coût dans le village.

- Ne charger qu'à l'approche (par exemple 40 m) et décharger plus loin (60 m), avec une marge pour éviter les allers-retours.
- N'afficher que l'étage occupé, et `n2` + `combles` ensemble à cause de la trémie. Dehors, seules les couches extérieures suffisent.
- Si nécessaire : fusionner par matière dans chaque pièce, instancier chaises et chevets, convertir les textures en KTX2 et la géométrie en Meshopt. Garder ces dérivés dans `generated/`, jamais dans `imported-model/`.

## 10. Organisation conseillée côté village

```
buildings/house-1798-beuil/
  imported-model/          contenu de l'archive, remplaçable, ne jamais modifier
  previous-model/          version précédente, pour revenir en arrière
  installed-version.json   écrit par l'outil
  placement.json           position, rotation, échelle
  overrides.json           adaptations locales et identifiants utilisés
  integration/             code propre au moteur du village
  generated/               dérivés (navmesh, textures compressées, diagnostic)
```

`node outils/installer.mjs . <village>/buildings/house-1798-beuil` crée cette organisation. À adapter si le village a la sienne.

## 11. Exemple

`examples/three-chargement.js` charge, place, masque et ouvre les portes avec les classes three.js du village. C'est un exemple, pas une obligation. Pour un autre moteur, l'ordre est le même : charger le GLB, appliquer `placement.json`, masquer les couches, ajouter les collisions, appliquer l'état des portes, brancher les interactions.

Une erreur d'architecture constatée ici ne se corrige pas dans le village : la noter pour le projet intérieur, seule source de vérité.
