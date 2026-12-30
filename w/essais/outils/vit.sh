# vit.sh PORT… (sous nav.sh) : vm5.js sur chaque version, dans l'ordre donné, sortie tal/vit.txt
D=C:/valberg/travail; cd $D
for p in "$@"; do bash solrech.sh $p >/dev/null; echo "$p $(timeout 100 node dis2.mjs vm5.js | tail -1)" | tee -a tal/vit.txt; done
