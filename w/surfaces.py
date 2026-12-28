# Bardeaux et tôle rouillée d'Astra (lot 10) -> d/toits_c.webp, d/toits_n.webp : deux couches de 1024 px, ajoutées derrière mat_c / mat_n. À lancer depuis w/.
# Image retournée : le haut du toit suit les v croissants. Normales : rouge et vert, rugosité dans le bleu, comme mat_n.
import numpy as np
from PIL import Image
L='../modeles/livraison/surfaces/';S='v8/site/d/';C=[];N=[]
for n in('bardeaux_beuil','tole_rouillee'):
    f=lambda k:Image.open(L+n+'_'+k+'.png').convert('RGB').resize((1024,1024),Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM)
    C.append(np.array(f('couleur')));m=np.array(f('normales'));m[...,2]=np.array(f('ORM'))[...,1];N.append(m);print(n,C[-1].reshape(-1,3).mean(0),m[...,2].mean())
Image.fromarray(np.concatenate(C)).save(S+'toits_c.webp',quality=88,method=6);Image.fromarray(np.concatenate(N)).save(S+'toits_n.webp',quality=90,method=6)
