# reunir.sh : après fusion.py … ecris : régénère tout le projet (relevés, bâtiments, relief, page), étapes indépendantes en même temps
D=C:/valberg/travail; W="C:/valberg/projet/w"; export PYTHONUTF8=1; cd "$W" || exit 1; t0=$(date +%s)
( cd releve && python bords.py > $D/r_bords.txt 2>&1 || { echo "ÉCHEC bords"; tail -4 $D/r_bords.txt; }; python panneaux.py > $D/r_pan.txt 2>&1 || { echo "ÉCHEC panneaux"; tail -4 $D/r_pan.txt; }; python mobilier.py > $D/r_mob.txt 2>&1 || { echo "ÉCHEC mobilier"; tail -4 $D/r_mob.txt; }; cd .. && python releve/murs_h.py $D/va > $D/r_murs.txt 2>&1 || { echo "ÉCHEC murs_h"; tail -4 $D/r_murs.txt; } ) &
( python batiments.py > $D/r_bat.txt 2>&1 || { echo "ÉCHEC batiments"; tail -6 $D/r_bat.txt; }; tail -1 $D/r_bat.txt; python ruelles.py $D/be > $D/r_rue.txt 2>&1 || { echo "ÉCHEC ruelles"; tail -6 $D/r_rue.txt; } ) &
wait; echo "données $(($(date +%s)-t0)) s"
bash b.sh > $D/r_b.txt 2>&1 || { echo "ÉCHEC de la page"; tail -12 $D/r_b.txt | cut -c1-500; exit 1; }; tail -1 $D/r_b.txt | cut -c1-200; echo "tout $(($(date +%s)-t0)) s"
