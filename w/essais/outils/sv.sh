# vb.sh sortie saison heure colonnes '[[x,z,azimut,distance,hauteur visée,plongée],…]'
rm -f C:/valberg/travail/im/$1.jpg
sed "s/LISTE/$5/;s/COLS/$4/;s/HEURE/$3/;s/SAI/$2/g" "$TEMP/sv.js" > "$TEMP/sv_$1.js"; bash "$TEMP/dec.sh" sv_$1.js $1 ${6:-60}
