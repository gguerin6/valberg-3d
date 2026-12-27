# reprend le détourage des quatre photos d'épicéas (rangée du haut) : fond resté entre les branches, bord et pied coupés droit
# lancé une fois depuis w/v8 ; part de l'original gardé dans git (152d4dd)
import subprocess,io,sys
import numpy as np
from PIL import Image,ImageFilter
R=lambda f:Image.open(io.BytesIO(subprocess.check_output(['git','show','152d4dd:w/v8/site/d/'+f])))
a=np.asarray(R('arbres_a.webp').convert('L')).astype(float)/255;c=np.asarray(R('arbres_c.webp').convert('RGB')).astype(float)/255
H,W=a.shape;h=H//2;w=W//4;rng=np.random.default_rng(4);out=a.copy()
bl=lambda x,r:np.asarray(Image.fromarray((np.clip(x,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(float)/255
def bruit(n,m):
    b=rng.random((n,m));return np.asarray(Image.fromarray((b*255).astype(np.uint8)).resize((w,h),Image.BICUBIC)).astype(float)/255
for k in range(4):
    S=np.s_[:h,k*w:(k+1)*w];A=a[S];C=c[S];l=C@np.array([.3,.6,.1])
    det=bl(np.abs(l-bl(l,3)),4)*1.0          # détail local : les branches en ont, le fond est lisse
    vert=C[...,1]-C[...,0]
    fond=np.clip((l-.30)/.08,0,1)*np.clip((vert-.004)/.012,0,1)*np.clip((.030-det)/.012,0,1)
    y=np.linspace(1,0,h)[:,None];x=np.abs((np.arange(w)+.5)/w-.5)*2
    j=bruit(34,5)*.6+bruit(90,14)*.4         # bouts de branches inégaux
    # bord propre à chaque photo : largeur maximale selon la hauteur
    cx=(A*np.arange(w)).sum()/A.sum() if A.sum() else w/2
    X=(np.arange(w)-cx)/(w/2)
    lim=(np.array([.95,1.02,.80,.62])[k]*(1.06-y)**.75+.05)*(.72+.52*j)
    bord=np.clip((lim-np.abs(X))/.03+.5,0,1)
    pied=np.clip((y-(.030+.055*bruit(3,26)*(.35+1.1*np.abs(X))))/.008+.5,0,1)
    B=A*(1-fond)*np.maximum(bord,(y>.62)*1.)*pied
    out[S]=B;print(k,'gardé %.0f%%'%(100*B.sum()/A.sum()),'fond %.1f%%'%(100*(A*fond).sum()/A.sum()))
im=Image.fromarray((out*255).round().astype(np.uint8));Image.merge('RGB',(im,)*3).save('site/d/arbres_a.webp',quality=90,method=6)
if len(sys.argv)>1:
    v=Image.new('RGB',(W,h),(200,60,200));v.paste(Image.fromarray((c[:h]*255).astype(np.uint8)),mask=im.crop((0,0,W,h)));v.resize((1200,450)).save(sys.argv[1])
