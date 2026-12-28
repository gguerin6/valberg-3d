# Lot 10, retouches

Le lot 10 est bien construit et accepté par le contrôle. Comparées aux photos de `references/beuil/`, cinq choses sonnent encore faux. Reprends-les en gardant noms, tailles, origines, découpage et budgets de `10_ruelles_beuil.md`. Avant de commencer, copie les versions actuelles dans `rendus/lot10_avant/` pour comparer.

1. **`chaine_angle`** : les blocs sont tous pareils, trop orange, avec un grain étiré comme du bois et une bande verticale lisse sur l'arête. Sur `arche_chaine_angle.jpg`, chaque pierre a sa taille et sa forme, les bords sont rongés, la roche est piquée de petits trous, la teinte va du beige gris à l'ocre éteint, et le mortier gris déborde entre les blocs. L'arête doit être celle des pierres elles-mêmes, irrégulière.
2. **`arc_pierre`** : même matière à corriger. Claveaux étroits, de largeurs différentes, sans alternance orange et gris ; piédroits en blocs inégaux.
3. **`muret_pierre`** : on voit un mur de briques régulières. Il faut des moellons arrondis de tailles très différentes, sans rangs, à moitié noyés dans le mortier, comme sous la rampe de `place_rampe_pierre.jpg`. Dessus en grosses pierres posées à plat.
4. **`balcon_vieux`** : trop rouge, et les planches rouges et grises alternent comme un motif. Un seul bois brun moyen, un peu délavé, avec des écarts légers d'une planche à l'autre.
5. **Surface `pierre_beuil`** : les pierres ressemblent à un dallage emboîté. Sur les photos, ce sont des moellons plus petits et plus ronds (8 à 25 cm), séparés par beaucoup de mortier gris qui recouvre leurs bords. Garde le raccord parfait et évite les ocres vifs.

Les cinq partagent la même pierre et le même mortier : travaille d'abord la matière, puis applique-la partout. La planche « ruelles » étant commune, réexporte les douze pièces avec la nouvelle planche.

## Vérification
1. Refais les rendus des pièces reprises et les assemblages « angle », « passage » et « muret », puis place chaque rendu à côté de la photo et de l'ancienne version.
2. `python prompts/controle.py --lot 10` puis `python prompts/controle.py --surfaces` : tout doit rester « ACCEPTÉ ».
3. Si une retouche n'est pas nettement meilleure que l'ancienne version, garde l'ancienne et dis-le dans `JOURNAL.md`.
