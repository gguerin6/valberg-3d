# Prompts pour la session du village

## Première intégration
> Analyse d'abord notre projet de village : moteur, chargement, collisions, déplacement, éclairage, et la maison du 1798 déjà présente à l'extérieur. Puis décompresse `house-integration-vX.Y.Z.zip`, lance `node outils/verifier.mjs` et lis `INTEGRATION.md`. Compare les référentiels, les baies et les niveaux avec notre maison, et dis-moi ce qui ne concorde pas. Propose une stratégie d'intégration avant de coder. Ensuite rends l'intérieur visitable depuis le village, sans coupure si possible, sans second moteur de rendu et sans rien casser. Range les fichiers importés, le placement et nos adaptations séparément pour pouvoir installer une nouvelle version plus tard. Documente les adaptations et fais les contrôles de `validation/rapport.json`.

## Mise à jour
> Voici une nouvelle archive `house-integration-vX.Y.Z.zip`. Lis son `UPDATE.md`. Identifie la version installée, vérifie l'archive, compare les deux versions avec nos adaptations et montre-moi le diagnostic. Si c'est compatible, installe-la en gardant notre placement et nos adaptations, applique les migrations, régénère les données dérivées. Vérifie ensuite entrées, collisions, navigation et performances. Garde le retour à la version précédente possible.
