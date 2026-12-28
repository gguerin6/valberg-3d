# Journal des versions

Cumulatif. Une version = un état du modèle. Rubriques possibles : visuel, géométrie, architecture, navigation, interactions, ancres, enveloppe, contrat, identifiants, migration.

## 2.0.0 — 2026-12-27
Refonte complète de l'aménagement. Raisons, comparaisons et chiffres : `docs/refonte-2026-12.md`.
- **Architecture** : logement 1 pour 6 (8 au plus), logement 2 pour 7 (9 au plus) avec trois vraies chambres dans les combles, mezzanine supprimée, escalier montant de l'entrée vers l'ouest dans la trémie existante (au centre, parallèle à la façade), un WC séparé et deux douches par logement, laverie dans chaque logement.
- **Toit** : faîtage ramené au relevé laser, 11,72 m au lieu de 11,90 m, pente 43 % ; combles redessinés sous cette hauteur (2,65 m au faîtage).
- **Rez-de-chaussée** : deux voitures à l'abri et une dans la cour, recharge électrique, local à skis réaffectable (20 paires, 24 paires de chaussures et 9 vestes au séchage, 20 casiers), local technique, abri à 17 vélos avec poste d'entretien sous l'appentis conservé, recharge des batteries de vélos au garage.
- **Atelier de bricolage** du propriétaire, demandé en cours de projet : garage est sous la terrasse, 13,7 m² fermés, cloison isolante à deux vantaux coulissants vers le garage voisin, porte vitrée au rythme de l'existante, fraiseuse existante du propriétaire (Ernault-Somua Z1C, modélisée d'après photos), établi, perceuse, touret, scie, visserie, aspiration, tableau à clé et arrêt d'urgence, bac à laver dans le garage voisin.
- **Technique** : pompe à chaleur air-eau (sans puissance), cachée derrière la maison sous le bûcher existant, eau chaude, plancher chauffant, ventilation séparée par logement avec ses conduits, coffres et grilles, tableaux, détecteurs, réseaux et Wi-Fi décrits dans `core/data/reseaux.json`.
- **Extérieur** : garages sous terrasse modélisés ; cour, escalier béton, passage, terrasse, remontée, plateforme et bûcher d'après les vues de rue et le LiDAR ; façades des voisins relevées ; relief, routes et 69 maisons à moins de 115 m ; lointain dessiné d'après l'IGN, été et hiver. Fenêtres de toit retirées, trois fenêtres de pignon proposées.
- **Visuel** : textures de sol dessinées pour le projet, plinthes, prises, appareillage, neige à la demande, parois manquantes corrigées ; lumière débruitée en valeurs linéaires, enregistrée sans perte dedans, sans taches ni faces noires ; textiles, chaussures et casques redessinés.
- **Réalisme** : soleil en temps réel avec ombres nettes, retiré de la lumière précalculée ; image affinée à l'arrêt ; outil d'images calculées aux points de vue (`pipeline/photos.py`) ; voitures refaites ; blancs neutres, contraste d'appareil photo, grain et salissures des enduits ; coussins, couettes, plaids, nappes et serviettes aux plis simulés, tapis épais, livres, vaisselle, paniers et vêtements ; points de vue cadrés comme des photos d'intérieur, retour au regard du marcheur dès que l'on bouge.
- **Salons** : aux deux étages, l'aile principale du canapé d'angle regarde l'écran ; 8 places au 1er, 9 au 2e, meuble d'écran avec rangements au 2e.
- **Lumière** : recalculée dans toute la maison pour les nouveaux salons ; luminaire du local technique dégagé des gaines qui le cachaient ; exposition adaptée aux pièces sombres ; `pipeline/bake_piece.py` recalcule une seule pièce.
- **Navigation** : tous les vantaux s'ouvrent, portes d'entrée et de garage comprises ; toute la maison se parcourt à pied, dehors compris ; collisions des meubles bas.
- **Application** : vues à thème, vues éclatées par logement, comparatif avant et après, miroirs limités à ce qui est en vue, maison voisine effacée quand elle passe devant la maquette, image redessinée seulement quand elle change.
- **Sécurité** : barres d'appui aux fenêtres basses, appareils électriques à plus de 60 cm des douches, aération des garages, vingt-trois points à faire vérifier dans `core/data/validations.json`.
- **Outils** : captures et essai du paquet dans three.js avec un simple navigateur installé (`scripts/navigateur.py`) ; `pipeline/glb.py` fonctionne avant même le calcul de la lumière ; `tests/test_navigation.py` (passages, portes, liaisons, 52 cm libres jusque devant chaque équipement), `tests/test_parois.py` (parois vues de dos ou absentes), `scripts/plans_svg.py` (quatre plans) ; les commandes `npm` trouvent Python sous Windows aussi.
- **Contrat** : 1.1.0, ajouts seulement ; couches à masquer au départ signalées (`visible_par_defaut`) dans les données et dans le GLB, points d'apparition toujours sur une place libre, cadrage des photos dans `prise_de_vue` ; l'exemple three.js masque la neige et les abords de démonstration. **Identifiants** depuis la 1.0.0 : 524 ajoutés, 28 remplacés ou divisés, 90 retirés, 857 actifs. **Migration** : `integration/open-world/migrations/index.json`.

## 1.0.0 — 2026-12-27
Premier export. Pas de version antérieure : aucune migration.
- Architecture : garage et locaux au rez-de-chaussée ; logement 1 au 1er (2 chambres) ; logement 2 au 2e et combles (2 chambres, mezzanine).
- Contrat 1.0.0, schémas 1.0.0, 451 identifiants permanents.
- Interactions : 16 vantaux animés ; porte d'entrée nord proposée.
- Correspond à l'artefact publié `1798339022-9693`.

### Avant 1.0.0 (artefact seulement)
1. Première maquette d'après des cotes de la **maison voisine** (est) : abandonnée, bâtiment erroné.
2. Bâtiment ouest remesuré, plans refaits ; 1er avec une seule chambre, dortoir ouvert et poêles.
3. 1er : chambre 2 ajoutée au nord avec la petite fenêtre, salle d'eau et buanderie regroupées, buffet de cuisine.
4. Combles : dortoir devenu chambre 2 fermée pour 3 ; poêle supprimé partout ; 2e optimisé (table pour 6, banquette-coffre, placards sous l'escalier) ; trémie réduite à 2,64 m.
