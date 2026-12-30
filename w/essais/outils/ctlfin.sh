# ctlfin.sh : contrôles de fin sur la page neuve 8125 (robot route, activités, position des objets, nombre de nœuds), sous nav.sh
D=C:/valberg/travail; cd $D
bash solrech.sh 8125
echo "--- robot"; timeout 170 node dis2.mjs rt_tout.js | cut -c1-1200
echo "--- objets"; timeout 100 node dis2.mjs tal/verifmat.js | cut -c1-600
echo "--- noeuds"; timeout 40 node dis2.mjs tal/noe3.js | cut -c1-300
echo "--- activites"; timeout 170 node dis2.mjs $TEMP/nr.js | cut -c1-900
echo "--- shaders"; timeout 30 node dis2.mjs ee.js | cut -c1-600
