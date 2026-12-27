#!/bin/bash
# Refabrique tous les animaux (un seul Blender à la fois). À lancer depuis la racine du projet.
B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.2/blender.exe}"; S="$PWD/w/animaux/cuisson"; command -v cygpath >/dev/null && S=$(cygpath -m "$S"); mkdir -p "$S" modeles/animaux
f(){ "$B" -b --factory-startup --python-exit-code 1 -P "w/animaux/$1.py" -- "$S" "${@:2}" 2>&1 | grep "Error\|line [0-9]\| s$"; }
[ $# -gt 0 ] && { f "$@"; mv "$S"/*.glb "$S"/*.blend modeles/animaux/; exit; }
f cervides cerf; f cervides biche; f betes brebis chamois faon chevreuil; f betes renard lievre ecureuil marmotte papillon
f oiseaux aigle vautour chocard corneille cassenoix merle; f oiseaux mesange pinson moineau becroise martinet
mv "$S"/*.glb "$S"/*.blend modeles/animaux/
