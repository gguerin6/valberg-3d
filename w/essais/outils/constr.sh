# constr.sh : page seule (correctifs + assemblage), sans refaire les relevés ; puis contrôle des modules
D=C:/valberg/travail; W="C:/valberg/projet/w"; export PYTHONUTF8=1; cd "$W" || exit 1; t0=$(date +%s)
bash b.sh > $D/r_b.txt 2>&1 || { echo "ÉCHEC de la page"; tail -12 $D/r_b.txt | cut -c1-500; exit 1; }; tail -1 $D/r_b.txt | cut -c1-200; echo "page $(($(date +%s)-t0)) s"; bash $D/essai_mod.sh
