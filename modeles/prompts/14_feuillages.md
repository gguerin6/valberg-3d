# Lot 14 : Feuillages, haies et fleurs de Valberg

Tu crées des images pour un jeu en temps réel dans le navigateur (three.js), dans un style photoréaliste.
Le décor est Valberg, station des Alpes du Sud (1 700 m), l'été.
Le jeu sait déjà construire les arbres, les haies et les massifs à leurs vraies tailles : il les remplit de cartes portant un **rameau dessiné**. Ces dessins sont trop simples. Tu les remplaces : **deux planches d'images, aucun `.glb`**.

## Outils
- Dossier de travail : `modeles`. N'écris nulle part ailleurs et ne touche pas à `MT07.glb` ni `MT07.blend`.
- Blender 5.2 est installé : `"C:\Program Files\Blender Foundation\Blender 5.2\blender.exe" -b -P script.py`. Écris des scripts Python (bpy) et garde-les dans `scripts/`.
- N'installe rien et ne télécharge rien (ni modèle, ni texture, ni photo de feuille).

## Méthode
1. **Modélise de vraies feuilles** en géométrie : contour exact, nervure en creux, limbe plié et un peu tordu, bord ondulé. Trois ou quatre feuilles différentes par espèce, avec de légers défauts (tache, trou, bord sec).
2. Compose un rameau entier : tige qui ramifie, feuilles attachées par leur pétiole et tournées vers la lumière, certaines vues de dos ou de profil. Du fond vers l'avant, au moins trois épaisseurs.
3. Rends chaque rameau à plat avec une caméra orthographique, **sans lumière ni ombre portée** : une passe par image demandée.
4. Range les cases dans la planche.

## Les deux planches
`feuillage14` et `fleurs14`, dans `livraison/feuillages/`. Chacune fait 2048 × 2048 px, en 4 × 4 cases de 512 px, numérotées de gauche à droite puis de haut en bas.
Trois images PNG par planche, parfaitement superposées :
- `<planche>_couleur.png` : RVB et alpha. Vraie couleur des feuilles, sans ombre ni reflet. Alpha net : plein sur les feuilles et les tiges, vide ailleurs. **Sous les pixels vides, prolonge la couleur des feuilles voisines** : jamais de noir ni de blanc, sinon un liseré apparaît de loin.
- `<planche>_normales.png` : normales tangentes OpenGL, relief des feuilles et leur orientation.
- `<planche>_relief.png` : rouge = profondeur (blanc devant, noir au fond du rameau) ; vert = bois (blanc sur les tiges, noir sur les feuilles) ; bleu = finesse (blanc là où la lumière traverse, plus sombre sur les nervures).

Règles pour chaque case :
- La base de la tige touche le **milieu du bord bas**. Le rameau monte et remplit la case. Rien ne touche les trois autres bords : 8 px de marge.
- Une case représente environ 60 cm de rameau : respecte la taille réelle des feuilles à cette échelle.
- Les pleins couvrent 45 à 65 % de la case, avec de petits trous de ciel bien répartis et un contour irrégulier. Pas de gros paquet au centre, pas de symétrie.
- Les cases d'une même espèce doivent être nettement différentes.
- Pas de couleurs vives : à Valberg, les verts sont sourds, un peu gris ou olive.

### Planche `feuillage14`
| Cases | Contenu | Photo (`references/valberg/`) |
|---|---|---|
| 1, 2 | Grande feuille ovale dentée, dessous blanchâtre, quelques feuilles retournées (alisier) | `feuille_large`, `_2`, `feuille_argentee`, `_2` |
| 3, 4 | Trois folioles par feuille et longues gousses qui pendent (cytise) | `feuille_cytise`, `_2` |
| 5, 6 | Petite feuille ronde dentée sur longs pétioles, rameaux fins (bouleau, tremble) | `feuille_bouleau` |
| 7, 8 | Feuille étroite et longue, gris-vert argenté (saule) | `feuille_saule_2`, `feuille_saule` |
| 9, 10 | Buisson : feuilles ovales opposées, rameaux arqués | `feuille_buisson`, `_2` |
| 11 | Épilobes : hautes tiges serrées, feuilles étroites, **toutes les tiges partent du bord bas**, sans fleurs | `epilobes` |
| 12 | Thuya : rameaux en écailles, aplatis et serrés | `haie_thuya` |
| 13, 14 | Rameaux nus d'hiver, fins et très ramifiés. Couverture de 12 à 20 % seulement | |
| 15 | Touffe de graminées vertes, partant de tout le bord bas, épis légers | `herbes_hautes` |
| 16 | Sept fleurs à cinq pétales, séparées, vues de face, **gris clair neutre** : le jeu les teinte | |

### Planche `fleurs14`
| Cases | Contenu | Photo |
|---|---|---|
| 1, 2 | Érable : grandes feuilles à cinq lobes | `feuille_erable` |
| 3, 4 | Feuilles ovales pourpre sombre (hêtre ou prunier pourpre) | `feuille_pourpre` |
| 5, 6 | Haie taillée feuillue, petites feuilles serrées, vert jaune au soleil | `haie_feuillue` |
| 7, 8 | Géranium de balcon : feuilles rondes et charnues | |
| 9, 10 | Géranium : têtes de fleurs bien fournies sur leurs tiges, **gris clair neutre** : le jeu les teinte | |
| 11 | Marguerites sauvages avec tiges et herbe, partant du bord bas | `fleurs_marguerites` |
| 12 | Grandes ombelles blanches avec tiges, partant du bord bas | `fleurs_ombelles` |
| 13 | Fleurs de prairie jaunes, partant du bord bas | `fleurs_jaunes` |
| 14 | Lavande, partant du bord bas | |
| 15, 16 | Graminées sèches et hautes, épis blonds, partant de tout le bord bas | `herbes_hautes`, `fleurs_ombelles` |

Les photos servent à juger formes, densité et teintes. **N'en tire jamais une texture.** Garde aussi les `.blend` des rameaux.

## Vérification
1. Pour chaque espèce, assemble dans Blender une boule de 2 m avec 60 cartes du rameau, éclairée par un soleil de juillet, et mets le rendu **à côté de la photo** dans `rendus/`. C'est ce rendu qui compte, pas la case seule.
2. Regarde chaque planche réduite à 256 px : pas de liseré, pas de trou devenu plein, espèces reconnaissables.
3. Lance `python prompts/controle.py --feuillages` et corrige jusqu'à ce que tout soit « ACCEPTÉ ». Ne modifie jamais `controle.py`.
4. Note dans `JOURNAL.md`, case par case : la couverture obtenue et ta note de 1 à 5 en ressemblance. Sous 4, reprends.

## Déroulé
Travaille par étapes et attends mon accord après chacune :
1. cases 1 à 4 de `feuillage14`, avec leur boule de contrôle ;
2. le reste de `feuillage14` ;
3. `fleurs14`, puis vérification.
Si la consigne vient de `SERIE.md`, n'attends aucun accord : suis `SERIE.md`.
