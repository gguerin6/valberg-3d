# Valberg – Beuil en 3D

Simulation 3D explorable (three.js 0.180, un seul `index.html` + dossier `d/`). Parler français, réponses courtes et simples ; Claude fait tout lui-même.

Feuille de route : `PLAN.md` (la lire en début de séance, cocher et compléter le journal à la fin).

## Page en ligne
- Artifact « Valberg – Beuil en 3D », identifiant `a228a051-1973-4c5a-b2be-e652a643e38c`, dernière version envoyée : `1798400192-5a60`.
- Toujours mettre à jour CET artifact, jamais en créer un autre, ne pas toucher au partage. Lire la version en ligne avant de remplacer. Des personnes extérieures y ont accès.
- `w/v8/site/` est exactement ce qui est en ligne.

## Construire et regarder
```
cd w/v8 && npm install && cd .. && PYTHONUTF8=1 bash b.sh
cd v8/site && python3 -m http.server 8123
```
- `app.js`, `gfx.js`, `roads.js`, `roadmesh.js` sont RÉGÉNÉRÉS par `patch.py` … `patch28.py` : les modifier par un nouveau patch, à ajouter à la boucle de `b.sh`.
- Édités à la main : `personnage.js`, `gestes.js`, `camera.js`, `reglages.js`, `corps.mjs`, `ski.js`, `moto.js`, `murs.js`, `trafic.js`, `circuit.js`, `motos2.js`, `course.js`, `neige.js`, `ete.js`, `paire.js`, `chalet.js`, `zoneq.js`, `maison.js`, `reseau.js`, `glisse.js`, `remontees.js`, `sols.js`, `allege.js`, `modeles.js`, `foule.js`, `vie.js`, `sports.js`, `temps.js`, `data.js`, `ars.js`, `mobilier.js`, `animaux.js`, `faune.js`, `shell.html`.

## Repères
- Mètres : x est, z sud, y altitude. `P(lon,lat)` convertit.
- `ski.js` : moteur commun (ski, luge, VTT, rando, accrobranche), personnage, sons. `moto.js` : physique moto, trafic, wheelings, caméra. `circuit.js` : cross et trial (10 zones). `neige.js` : traces creusées et projections. `ete.js` : décor d'été.
- `motos2.js` : motos de cross et de trial construites par le code (`machine`, `monture`). `course.js` : grille, adversaires, commissaires, public et juges (`S.MO.CO`). Boue : `MB.boue`.
- `glisse.js` : neige (`S.GL.neige`), reliefs ajoutés (bosses, tremplins ; `rel`), slalom, poses ski et snowboard, autres skieurs, files, télésièges occupés. Jeux : `S.jeu('slalom'|'park'|'bosses')`. `REG.gli` (0 skis, 1 snowboard), `REG.nei` (neige du jour).
- `remontees.js` : files, embarquement, montée, débarquement (`S.GL.RM`) ; un skieur garde sa tenue et passe de la piste à la file, au siège ou à la perche, puis à une piste qui part d'en haut (`apres`, `depuis`). `O.ligne(c,d)` : point du câble ; `c.oc` : occupants.
- `sols.js` : enrobé, terre et empreintes (tuiles faites par la carte graphique), chemins (`pistes`), `VIL` (bourgs piétinés). `w/pistes.py` fabrique `d/pistes.json` depuis la BD TOPO de l'IGN : largeurs réelles des routes, 120 km de chemins.
- Neige commune (`NEIGE`, `LUN` dans `patch22.py`) : terrain, routes et congères ; traces creusées par `O.NE` (`creuse`, `pied`), autour du joueur seulement.
- `allege.js` (branché par `patch23.py`) : `dalles` coupe les gros maillages, `zones` les objets répétés (détail réduit de loin), `libere` rend la mémoire vive après l'envoi : ne plus lire `geometry.attributes.*.array` de `G.builds`, `G.deco`, `G.roads`, `G.lifts`, du terrain après le démarrage. L'objet d'origine passe sur la couche 31, ses dalles suivent son matériau et sa visibilité. `trier` n'envoie que les arbres proches visibles ou qui portent une ombre. Contrôle : `w/essais/_h.js` (`GARDE`, `ECART`, `BILAN`), `_q.js` (mémoire), page ouverte avec `window.__piege=1` pour trouver les relectures.
- `modeles.js` (branché par `patch24.py`) : modèles d'Astra déjà en jeu : `citadine` (Peugeot 208), `suv` (Tesla Model Y), `break` (Mitsubishi Grandis), `banc`, `corbeille`. `w/modeles.py` (lancé depuis `w/`) convertit `modeles/livraison/*.glb` vers `d/modeles.*`, `d/voit_*`, `d/mob_*` ; textures prises dans les `.glb`, masque de peinture : `w/voit_masque.png`, copie de `modeles/textures/voitures_masque.png` à refaire à chaque nouvelle voiture. `O.PV.semis` : objets fixes ; `O.PV.inst` : circulation. Trois niveaux de détail, neige dans le shader (`et.w`). Pour ajouter une voiture : `VOIT`, `GAB`, `TY` de `trafic.js`. Contrôle : `w/essais/_b.js`.
- Modèles Blender à venir, fabriqués par Astra (Codex) : fiches dans `modeles/prompts/` (`LISEZMOI.md`, `SERIE.md`), livrés dans `modeles/livraison/`, contrôlés par `python modeles/prompts/controle.py --tout`. Les intégrer un par un avec comparaison avant/après.
- Arbres (`patch25.py`) : en volume autour de la caméra (`NR3`, réglé dans `patch25.py`), photos au-delà, fondu de 80 cm ; forêt profonde (`patch26.py`, `gridC`) : les bouquets lointains s'effacent devant les vrais arbres, `NRC` doit rester supérieur à `NR3` + 9 m ; écorce à l'échelle (`vTh`). Vitres (`chalet.js`, matière 8) : la couleur du sommet porte largeur/8, hauteur/4 et un tirage (< 0,05 : commerce) ; pièce et rideaux calculés dans le shader. Contrôle : `w/essais/_c.js` (`PJ`, `VC`, `PZ`, `FT`, avec `_u`, `_h`, `_b`).
- Lumière et sol d'été (`patch28.py`) : courbe d'image finale (`makePost`), prairie (`solEte` : touffes, herbe sèche, genévriers, sentes, pierriers), teinte des mélèzes ; intensités du ciel dans `base` de `temps.js` (elles priment sur `app.js`). Détourage des épicéas : `w/arbres_detour.py`. Contrôle : `w/essais/_l.js` (`LGARDE('A')`, `LCOMP('A','B',[…])`, `LCOUT`).
- `reseau.js` : graphe des 86 km de routes, itinéraire qui se prolonge (`NET.route`), choix de rue au carrefour. `REG.aide` (0 débutant, 1 normal, 2 sans aide) et `REG.boite`.
- `foule.js` : foule instanciée (poses cuites, tenues). `vie.js` : commerces relevés dans OpenStreetMap (`LIEUX`), passants, trottoirs d'été, terrasses, bancs, défis, actions contextuelles (`S.VIE`, touche E).
- Animaux : modelés, peints et animés dans Blender par les scripts de `w/animaux/` (`bash w/animaux/tout.sh`, ou `tout.sh betes renard` pour un seul, puis `PYTHONUTF8=1 python w/animaux/emballe.py`, depuis la racine) vers `modeles/animaux/*.glb` et `d/an_*`, `d/at_*`, `d/animaux.json` (4,4 Mo, chargés espèce par espèce). `animaux.js` (`S.AN`) les dessine : trois niveaux de détail, os dans une texture, mélange de deux gestes. `faune.js` (`S.FA`) décide qui, où, quand, et fabrique les cris. Vue libre : hardes fixes (`harde`), rapaces à hauteur de caméra (point `F`), bêtes lointaines grossies jusqu'à ×1,9 (`AN.loupe`), jusqu'à 650 m de haut (`patch27.py`). Contrôle : `w/essais/_e.js` (`AF` de près, `VIT` avance le temps).
- `sports.js` : fantômes (`REG.fan`), chamois, marmottes et vautours, points de vue et sommets nommés (`S.SP`).
- `temps.js` : heure, soleil, météo, saisons, lampes (`REG.heu` −1 par défaut, `REG.met`, `REG.sai` ; `O.heure`, `O.pluie`, `O.mou`, `O.jr`). Le vecteur `sun` partagé porte la nuit (hauteur) et les nuages (longueur < 1) : fonctions GLSL `jrF`, `nuF`, `soC` de `gfx.js`. Lumières de nuit en différé dans `makePost`.
- `personnage.js` : corps (20 os, vêtements dessinés dans le shader, tenues `TEN`, casques) ; il ne lit qu'une pose (pieds, bassin, buste, mains). `corps.sh` refabrique `d/corps.png` depuis `corps.mjs`. Cheveux : la lisière est écrite deux fois à l'identique (`ligne` dans `corps.mjs`, `LG` dans le shader) ; mèches en couches (`look.coq`, 8 ou 4 sur téléphone) pour le joueur seulement. `gestes.js` : marche, saut, chute, montée en selle, fondus. `camera.js` : recul, murs, vibration. `reglages.js` : réglages (`REG`), touches, manette, netteté automatique.
- `murs.js` : collisions (murs, marches, rambardes, glissières, voitures garées) et sol praticable à pied. `trafic.js` : circulation sur tout le réseau (`TRA`, `S.TRA`), piétons à lui signaler dans `S.pietons` ({x,z,y,vx,vz,r,pi:1}). `S.vise`/`S.regard` : clic droit + souris. `S.promene` : marche libre (bouton « À pied »).
- Façades : 199 façades relevées à l'œil d'après leur vraie photo dans `w/facades.txt`, compilées par `python3 ../facades.py` (depuis `w/v8`) vers `d/facades.json` et construites en relief par `chalet.js` ; les autres murs sont dessinés dans `wallMat(…,1)` (`patch12.py`).
- `ars.js` : hameau d'Ars, sa piste et ses murets. `mobilier.js` : mobilier relevé dans OpenStreetMap (`MOB`). `w/sol_photo.py` refait `d/photo0..2.webp` sans ombres à partir de `w/photos_origine/`.
- `maison.js` : intérieur visitable du 1798 (façade recoupée, rendu, portes, chargement à l'approche). Modèle importé, réglages et notice dans `buildings/house-1798-beuil/` ; ne jamais modifier `imported-model/`. La maison ouest de `paire.py` est le 1798, celle de l'est est la voisine.
- Données d'été chargées à la demande (`d/e_*.webp`, `route.json`, `motos.*`, `env.webp`).
- `motocuit.py` (module Python bpy) convertit `modeles/MT07.glb` et la moto de cross vers `d/motos.*`. `neige.py`, `ete.py`, `route.py` : neige, activités d'été, itinéraires.
- Essais dans le navigateur : copier `w/essais/_*.js` dans `site/` (à retirer avant la mise en ligne), charger `_u.js` puis `CHG([...])` ; `ROB` robot route, `RACE` cross, `TRI` trial, `NR` tous les modes, `PF` coût par image, `VT` vues.
- Contrôle : `te.py` + `vues.py` (vues `m*`, `h*` hiver, `j*`, robots `q_*`), `ui.py` (menus tactiles), `perf2.py`. Un seul Chromium à la fois.

## Non fourni (trop lourd, retéléchargeable)
Photos Panoramax HD, rasters IGN, textures brutes, cuissons de lumière intermédiaires (environ 7 Go). Les scripts qui s'en servent (`paire.py`, `place.py`, `cuire*.py`, `emballe*.py`, `ombre*.py`, `route.py`, `ete.py`, `neige.py`) gardent des chemins `/home/claude/w/` à adapter. La construction de la page n'en a pas besoin.

## Consignes de Guillaume
- Photoréalisme et fidélité au réel ; comparer avant/après pour éviter les régressions, sur ordinateur et téléphone.
- Pas de 4x4 devant le 1798 route des Launes.
- Ne pas inventer de commerces ni de lieux : n'afficher que ce qui existe vraiment et se vérifie.
- Street View sert de référence visuelle, jamais de texture.
- Garder toutes les demandes de validation pour la toute fin (liste dans `PLAN.md`) et avancer en attendant.
- Finir par un résumé court et honnête : réel, approché, non vérifié. Jamais testé sur un vrai iPhone.

## Défauts connus
Façades hautes du hameau génériques, toits irréguliers de Valberg simplifiés, visages simples de près, guidage moto qui touche un mur dans deux passages étroits (voir le journal de `PLAN.md`).
