# Fabriquer les modèles avec Astra

Ouvre Codex **dans le dossier `modeles`** : il lit les fiches lui-même, il n'y a rien d'autre à coller que les phrases ci-dessous.

| Lot | Fiche | Modèles |
|---|---|---|
| 1 | `1_bord_de_route.md` | Bord de route et station |
| 2 | `2_telesiege.md` | Télésiège quatre places |
| 3 | `3_voitures.md` | Voitures |
| 4 | `4_glisse.md` | Matériel de glisse et VTT |
| 5 | `5_arbres.md` | Arbres des Alpes du Sud |
| 6 | `6_motos.md` | Moto de cross et moto de trial |
| 7 | `7_personnage.md` | Personnage articulé |
| 8 | `8_mobilier_public.md` | Mobilier public de Valberg et Beuil |
| 9 | `9_facades_toits.md` | Pièces de façade et de toit |
| 10 | `10_ruelles_beuil.md` | Ruelles du vieux Beuil : pièces et quatre surfaces |
| 10 bis | `10b_retouches.md` | Lot 10 : cinq retouches |
| 11 | `11_vehicules_terrasses.md` | Véhicules de la station (compacte, navette, tracteur, chasse-neige, dameuse) et terrasses |
| 12 | `12_facades_mobilier_valberg.md` | Devantures, pièces de façade et mobilier de Valberg |
| 13 | `13_teleskis_rues.md` | Téléskis, lampadaires, glissières et clôtures en bois, murs de Valberg |
| 14 | `14_feuillages.md` | Feuillages, haies et fleurs : deux planches d'images |

Commande pour l'ouvrir au bon endroit (choisis ensuite Astra avec `/model`) :
```powershell
codex -C "C:\chemin\vers\le\projet\modeles" -s workspace-write
```

## 1. Les premiers modèles, avec ta validation
> Lis `prompts/1_bord_de_route.md` et fabrique seulement le banc, la glissière et le lampadaire. Attends mon accord après chaque étape.

Quand ils te plaisent, copie leurs `.glb`, `.blend` et rendus dans `modeles/valides/`. Ils servent de modèle de qualité pour la suite.

## 2. La suite, en série
Ajoute `-a never` à la commande : Codex ne pose plus de question et ne peut écrire que dans `modeles`.

> Lis `prompts/SERIE.md` et applique-le au reste du lot 1, puis aux lots 2, 3 et 4.

Ensuite, les lots 5 et 6 de la même façon. Le lot 7 (personnage) est à faire seul, avec ta validation : c'est le plus difficile.

S'il s'arrête en route :
> Continue `prompts/SERIE.md`, reprends d'après `JOURNAL.md`.

## 3. L'intégration
Dis à Claude « intègre les modèles livrés ». Il relance `controle.py`, compare avant et après, et ne garde que ce qui améliore le jeu.

`controle.py` vérifie les noms, tailles, triangles, matériaux, textures et origines. Il ne juge pas la beauté : la planche `rendus/planche.png` reste à regarder.
