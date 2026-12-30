# avap.sh : mêmes vues dans la version en ligne (8126) et la nouvelle (8125) : Les Launes et Beuil l'été, hiver, nuit ; im/av_<série>_<port>.jpg
D=C:/valberg/travail; cd $D
J(){ python -I -c "import json,sys;o=json.load(open('tal/avap.json'));print(json.dumps(eval(sys.argv[1],{'o':o}),separators=(',',':')))" "$1"; }
for p in ${PORTS:-8126 8125}; do bash solrech.sh $p >/dev/null; timeout 60 node dis2.mjs ee.js
 bash $TEMP/sv.sh av_ete_$p 1 11 4 "$(J "o['la']+o['be']")" 60 | cut -c1-160
 bash $TEMP/sv.sh av_hiv_$p 0 12 4 "$(J "o['la'][:4]+o['be'][:4]+o['va'][:8]")" 60 | cut -c1-160
 bash $TEMP/sv.sh av_nui_$p 1 21.8 4 "$(J "o['la'][4:6]+o['be'][4:6]+o['va'][:4]")" 60 | cut -c1-160
 timeout 30 node dis2.mjs ee.js; done
