D=C:/valberg/travail
for z in "$@"; do cd $D/$z; echo "== $z $(date +%T)"
python mns.py; python cls.py | cut -c1-200; python orth.py
touch BA.npy; python - <<'P'
import numpy as np;np.save('BA.npy',np.zeros((4,4),bool));np.save('Xg.npy',np.zeros((4,4)));np.save('Zg.npy',np.zeros((4,4)))
P
cp ../ba.py .; python ba.py $z && python contour.py | cut -c1-300 && python anneau.py | cut -c1-500 && python passe1.py; python pans2.py 2>&1| tail -c 400
echo '{}' > plus.json; cp toits2.pkl toits2p.pkl
python couleurs.py 0 & python couleurs.py 1 & wait; python couleurs.py 2 & python couleurs.py 3 & wait; python joint.py; python ../enveloppe.py $z $z | cut -c1-80; rm -f t_*.bin o_*.jpg c_*.png; done; echo "FIN $(date +%T)"
