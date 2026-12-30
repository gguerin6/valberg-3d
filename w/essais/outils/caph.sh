# caph.sh NOM VUES… (sous nav.sh) : photo | jeu à l'heure de chaque photo ; NEUF=1 recharge la page ; sortie im/NOM_c.jpg
D=C:/valberg/travail; cd $D; n=$1; shift
[ -n "$NEUF" ] && { bash solrech.sh 8125; timeout 60 node dis2.mjs ee.js; }
rm -f im/${n}_g*.jpg
python -I tal/heures.py "$@" > tal/_grp.txt
while read -r h l; do V=$(node tal/vues.mjs $l </dev/null); bash $TEMP/sv.sh ${n}_g${h/./_} 1 $h 2 "$V" 25 </dev/null | cut -c1-120; done < tal/_grp.txt
python -I tal/coteh.py $n "$@"
