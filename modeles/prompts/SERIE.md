# Mode série : plusieurs modèles sans validation

Tu fabriques à la suite tous les lots que je t'ai indiqués, **sans me demander d'accord entre les étapes ni entre les modèles**.

## Avant de commencer
1. Lis en entier la fiche de chaque lot demandé (`prompts/<numéro>_*.md`).
2. Regarde les modèles de `valides/` et leurs rendus : j'ai accepté leur style, leur niveau de détail et leur finition. Vise la même qualité.
3. Lis `JOURNAL.md` s'il existe : reprends où il s'arrête, ne refais pas un modèle déjà marqué « fini ».

## Pour chaque modèle, dans l'ordre
1. Volumes simples aux bonnes dimensions. Rends, regarde, corrige.
2. LOD0, UV, textures. Rends, regarde, corrige.
3. Autres LOD, export dans `livraison/`.
4. `python prompts/controle.py <nom>` jusqu'à « ACCEPTÉ ».
5. Rouvre le `.glb` exporté dans une scène vide et rends-le : c'est lui qui compte, pas le `.blend`.
6. Note-toi honnêtement de 1 à 5 sur : proportions, matières, finesse de la silhouette, ressemblance à l'objet réel. Sous 4, reprends le modèle.
7. Ajoute une ligne à `JOURNAL.md` : nom, « fini » ou « à revoir », triangles, notes, défauts restants. Puis passe au suivant.

## Limites
- 4 reprises au plus par modèle. Ensuite, marque-le « à revoir » avec la raison et continue : un échec ne bloque pas la suite.
- Un seul Blender à la fois.
- Ne modifie ni `prompts/`, ni `valides/`, ni les fichiers `MT07`. N'installe rien, ne télécharge rien, n'envoie rien en ligne.
- Dans le doute sur un détail, choisis la solution la plus réaliste, note ton choix dans le journal et continue.
- Arrête-toi seulement si Blender ne se lance plus ou si le disque est plein.

## À la fin
1. Lance `python prompts/controle.py --lot <numéro>` pour chaque lot fait.
2. Fabrique `rendus/planche.png` : tous les nouveaux modèles côte à côte, avec leur nom.
3. Donne-moi un compte rendu court : finis, à revoir, et ce dont tu n'es pas satisfait.
