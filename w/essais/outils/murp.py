# photos des murs de tal/murv.json, visées comme dans le jeu
import sys,json,math
sys.path.insert(0,'C:/valberg/travail/tal')
import aref
from PIL import Image
S=aref.S;O=json.load(open(S+'tal/murv.json'));E=json.load(open(S+'tal/murv_e_8125.json'))
for i,g in enumerate(O):
    if 'ph' not in g:continue
    im=aref.vue(aref.A[g['ph']],math.degrees(math.atan2(g['x']-g['px'],-(g['z']-g['pz']))),E[i],g['f'],480,480);im.save(S+f'tal/ref/mu_{i}.png')
print('photos',sum('ph' in g for g in O))
