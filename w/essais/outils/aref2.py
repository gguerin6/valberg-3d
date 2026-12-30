# aref2.py sortie.jpg liste.json [colonnes] : [[nom, 'I4_0' | id8, az|null, el, champ, daz?],…]  vues par azimut (sw : azimut de la vue)
import sys,json,math,os
sys.path.insert(0,'C:/valberg/travail/tal')
import aref
from PIL import Image,ImageDraw
S=aref.S;L=json.load(open(sys.argv[2]));N=int(sys.argv[3]) if len(sys.argv)>3 else 5;I=[]
def sw(n):
    return json.load(open(S+f'sw/{n[0]}.json'))[int(n.split('_')[0][1:])][0]
for t in L:
    nom,r,az,el,fov=t[:5];d=t[5] if len(t)>5 else 0
    i=sw(r) if '_' in r else r;q=next(x for y,x in aref.A.items() if y.startswith(i[:8]))
    im=aref.vue(q,az+d,el,fov);im.save(S+f'tal/ref/{nom}.jpg',quality=92);c=im.resize((400,400));ImageDraw.Draw(c).text((6,6),f'{nom} {r}',fill='#ff0',stroke_width=2,stroke_fill='#000');I.append(c)
P=Image.new('RGB',(400*N,400*((len(I)+N-1)//N)))
for k,c in enumerate(I):P.paste(c,(k%N*400,k//N*400))
P.save(sys.argv[1],quality=85);print(P.size)
