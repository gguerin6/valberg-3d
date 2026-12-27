# photos aériennes des villages : ombres et pieds de murs remplacés par la couleur du sol voisin éclairé (originaux dans photos_origine/)
import json,math,os,shutil,numpy as np
from PIL import Image,ImageDraw,ImageFilter
p=json.load(open('site/d/plan.json'));NX,NY=p['nx'],p['ny']
R=6378137;rad=math.pi/180;w,s,e,n=6.890,44.046,7.010,44.118
mx=lambda l:R*l*rad;my=lambda l:R*math.log(math.tan(math.pi/4+l*rad/2));K=math.cos((s+n)/2*rad);W=(mx(e)-mx(w))*K;H=(my(n)-my(s))*K
def g(A,s):
    A=A.astype(np.float32)
    r=max(1,int(round(s*.95)))
    for _ in range(3):
        for ax in(0,1):
            C=np.cumsum(np.pad(A,[(r+1,r) if k==ax else (0,0) for k in(0,1)],mode='edge'),axis=ax,dtype=np.float64);m=2*r+1
            A=((np.take(C,range(m,C.shape[ax]),ax)-np.take(C,range(0,C.shape[ax]-m),ax))/m).astype(np.float32)
    return A
os.makedirs('../photos_origine',exist_ok=True)
import sys
for q,a in enumerate(p['pa']):
    if len(sys.argv)>1 and str(q) not in sys.argv[1:]:continue
    f=f'site/d/photo{q}.webp';o=f'../photos_origine/photo{q}.webp'
    if not os.path.exists(o):shutil.copy(f,o)
    im=np.asarray(Image.open(o).convert('RGB'),np.float32)/255;h,wd=im.shape[:2]
    x0=a['i']/NX*W-W/2;z0=a['j']/NY*H-H/2;px=wd/(a['w']/(a.get('n') or 3)/NX*W)
    L=np.where(im<=.04045,im/12.92,((im+.055)/1.055)**2.4).astype(np.float32);l=L@np.array([.3,.6,.1],np.float32)
    vert=(L[...,1]>L[...,0])&(L[...,1]>L[...,2]*1.12)&(l<.30)
    B=Image.new('L',(wd,h));d=ImageDraw.Draw(B)
    for b in p['bat']:
        r=[((b['w'][k]/100-x0)*px,(b['w'][k+1]/100-z0)*px) for k in range(0,len(b['w']),2)]
        if -50<r[0][0]<wd+50 and -50<r[0][1]<h+50:d.polygon(r,fill=255)
    B=np.asarray(B.filter(ImageFilter.MaxFilter(int(3*px)|1)))>0
    som=(l<.045)|((L[...,2]>L[...,1]*1.18)&(l<.22));som=g(som,1)>.2
    M=(~som)&(~B)&(~vert)&(l>.15);V=(~som)&(~B)&(~M);bourg=np.clip(g(B,40)*16,0,1);T=som|B;gr=.86+.28*np.random.default_rng(3).random((h,wd)).astype(np.float32)
    F=np.zeros_like(L);reste=np.ones((h,wd),np.float32)  # du voisinage immédiat au plus large
    for sg in(3,9,22,48):
        wm,wv=g(M,sg),g(V,sg);tot=wm+wv;cm=np.dstack([g(L[...,k]*M,sg) for k in range(3)])/np.maximum(wm,1e-4)[...,None];cv=np.dstack([g(L[...,k]*V,sg) for k in range(3)])/np.maximum(wv,1e-4)[...,None]
        t=reste*np.clip((tot-.05)/.12,0,1)*(1 if sg<4 else bourg);pm=np.clip((wm/np.maximum(tot,1e-4)-.35)/.15,0,1)[...,None];F+=(cm*pm+cv*(1-pm))*t[...,None];reste=reste-t
    k=T.astype(np.float32);F+=L*reste[...,None];O=L*(1-k[...,None])+F*(k*np.where(reste<.9,gr,1))[...,None]
    S=np.where(O<=.0031308,O*12.92,1.055*np.maximum(O,1e-6)**(1/2.4)-.055)
    out=Image.fromarray((np.clip(S,0,1)*255+.5).astype(np.uint8));out.save(f,quality=80);print(q,os.path.getsize(o),os.path.getsize(f),round(px,2))
    if q==0 and os.environ.get('VUE'):out.crop((300,0,1700,1000)).save(os.environ['VUE'])
