D=C:/valberg/travail; cd $D/va; export PYTHONUTF8=1
for n in "$@"; do timeout 60 node $D/dis.mjs $D/im/duo_$n.js > $D/im/duo_t_$n.txt; python duo.py colle $n; done
