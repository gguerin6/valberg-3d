# Maison du 1798, Beuil : paquet d'intégration

Modèle 3D complet de la maison (deux logements, garage, combles), à placer dans un village 3D existant. Indépendant de Claude, de toute interface et de tout moteur : glTF 2.0 et JSON.

| Pour | Lire |
|---|---|
| Première intégration | `INTEGRATION.md` |
| Remplacer une version | `UPDATE.md` |
| Demander le travail à Claude Code | `PROMPTS.md` |
| Règles garanties | `contract.json` |
| Ce qui a changé | `CHANGELOG.md` |

```
node outils/verifier.mjs          # intégrité du paquet
models/house.glb                  # maison, un nœud par objet
models/house-collisions.glb       # boîtes et rampe
models/house-navmesh.glb          # surfaces de marche, portes ouvertes
data/                             # repère, ancres, entrées, interactions, pièces, objets…
assets/lightmaps/                 # lumière précalculée, facultative
screenshots/  plans/              # références visuelles et plans cotés
```

**Statut** : modèle généré, validé (validateur Khronos) et chargé avec succès dans three.js 0.170. **Jamais essayé dans le village** : les contrôles à y faire sont dans `validation/rapport.json`.

**À savoir avant de commencer** : la maison est le bâtiment **ouest** du 1798. Une première série de cotes décrivait par erreur la maison voisine à l'est. Vérifier laquelle le village représente (INTEGRATION.md, § 2).
