# Passer à une nouvelle version

Chaque archive est complète : on peut sauter autant de versions qu'on veut (1.0.0 → 4.0.0).

```
node outils/verifier.mjs                                        # 1. l'archive est-elle intègre ?
node outils/comparer.mjs <village>/…/imported-model .  --village <village>/buildings/house-1798-beuil
node outils/installer.mjs . <village>/buildings/house-1798-beuil
```

L'installateur vérifie l'archive, l'identité du bâtiment, le contrat, les ancres et les identifiants cités dans `overrides.json`. Au moindre problème il **s'arrête sans rien changer** et écrit `generated/diagnostic-mise-a-jour.json`. Une fois le village adapté, relancer avec `--accepter`.

`placement.json`, `overrides.json` et `integration/` ne sont jamais touchés.

| Catégorie du diagnostic | À faire dans le village |
|---|---|
| 1 visuel | rien |
| 2 géométrie interne | revoir les adaptations posées sur ces objets |
| 3 collisions et navigation | régénérer `generated/`, retester la marche |
| 4 interactions | vérifier les branchements |
| 5 ancres | réaligner baies, seuils ou terrain |
| 6 enveloppe | adapter la façade ou changer de stratégie ; si c'est physiquement incohérent, demander à l'utilisateur |
| 7 rupture de contrat | adapter le code de chargement avant d'installer |

`correspondances` donne les remplaçants des identifiants retirés ; `etapes` liste les migrations à suivre, dans l'ordre.

Ensuite : régénérer les données dérivées, refaire les contrôles de `validation/rapport.json`, comparer les images par seconde avec la version précédente.

**Revenir en arrière** : `node outils/installer.mjs --retour <village>/buildings/house-1798-beuil`. Une seule version précédente est conservée ; garder aussi les ZIP.

Ne jamais modifier `imported-model/` : la modification serait détectée, puis perdue.
