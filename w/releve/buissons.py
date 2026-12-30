# buissons et petits feuillus de Valberg, mesurés au laser (hauteur au-dessus du sol) et triés sur la couleur de la photo aérienne -> ../v8/buissons_data.js
# python releve/buissons.py <dossier de ortho.jpg, MNT.npy, MNS.npy> <arbres.txt> <routes.txt>  (depuis w/ ; arbres et routes : exportés du jeu)
import sys,json,re,base64,numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
D=sys.argv[1];X0,Z0,C=-2060,-2220,.5
MT=np.load(D+'/MNT.npy',mmap_mode='r');h,w=MT.shape
im=Image.open(D+'/ortho.jpg').convert('RGB');W,H=int(im.width*.2/C),int(im.height*.2/C);im=im.resize((W,H),Image.BOX);w=min(w,W);h=min(h,H)
P=np.asarray(im,np.float32)[:h,:w]/255;MT=np.asarray(MT[:h,:w],np.float32);dz=np.asarray(np.load(D+'/MNS.npy',mmap_mode='r')[:h,:w],np.float32)-MT
# masque : maisons (+1 m), chaussées, arbres déjà en jeu
B=Image.new('L',(w,h));d=ImageDraw.Draw(B);G=lambda x,z:((x-X0)/C,(z-Z0)/C)
LA=json.load(open('v8/site/d/launes.json',encoding='utf8'));PL=[b['r'] for b in LA.values() if isinstance(b,dict) and 'r' in b]
for r in PL:
    q=[G(r[i],r[i+1]) for i in range(0,len(r),2)];d.polygon(q,fill=1);d.line(q+[q[0]],fill=1,width=6)
for i,p in json.load(open(sys.argv[3])):
    for a,b in zip(p,p[1:]):
        if abs(a[0]-b[0])+abs(a[1]-b[1])<40:d.line([G(*a[:2]),G(*b[:2])],fill=1,width=int(2*(a[2]+.35)/C)+1)
for s in open(sys.argv[2],encoding='utf8').read().split('§')[1].split(';'):
    x,z,t=map(float,s.strip().strip('"').split(','));x,z=G(x,z);r=max(1.3,min(2.6,t*.16))/C;d.ellipse([x-r,z-r,x+r,z+r],fill=1)
# goudron des parvis
s=open('v8/parvis.js',encoding='utf8').read();s=s[s.index('PARVIS=['):s.index('PEIGNES')]
for m in re.findall(r'\[(\[-?\d[^\[\]]*\](?:,\[-?\d[^\[\]]*\])+)\]',s):
    q=[G(*map(float,c.split(',')[:2])) for c in re.findall(r'\[([^\]]*)\]',m)]
    if len(q)>2:d.polygon(q,fill=1)
no=np.asarray(B)>0;B2=Image.new('L',(w,h));d2=ImageDraw.Draw(B2)
for r in PL:
    q=[G(r[i],r[i+1]) for i in range(0,len(r),2)];d2.polygon(q,fill=1);d2.line(q+[q[0]],fill=1,width=18)
pres=np.asarray(B2)>0
def mx(a,r):
    o=a.copy()
    for ax in(0,1):
        s=o.copy()
        for k in range(1,r+1):
            for g in(k,-k):s=np.maximum(s,np.roll(o,g,ax))
        o=s
    return o
def moy(a,r):
    for ax in(0,1):a=sum(np.roll(a,k,ax) for k in range(-r,r+1))/(2*r+1)
    return a
l=moy(P.mean(2),1);vert=moy(P[...,1]-(P[...,0]+P[...,2])/2,1);bleu=moy(P[...,2]-P[...,0],1)
t=np.where(no,0,np.clip(moy(np.clip(dz,0,30),1),0,30));gros=moy((dz>.45).astype(np.float32),2)
R=[]
for rr,lo,hi in((2,.55,1.6),(3,1.6,3.2),(5,3.2,14)):
    pic=(t>=mx(t,rr)-1e-6)&(t>lo)&(t<=hi)&(gros>.25)
    if hi>3.3:pic&=(vert>.045)&(l>.30)          # au-delà : feuillus clairs seulement, les conifères sont déjà posés
    else:pic&=(vert>.022)|((l<.30)&(vert>.004)&~pres)               # plus gris : pierre, voiture, muret
    pic&=~pres|(vert>.055)
    j,i=np.nonzero(pic)
    for a,b in zip(j,i):
        n=(dz[max(0,a-6):a+7,max(0,b-6):b+7]>max(.4,t[a,b]*.45)).sum()*C*C
        R.append((b*C+X0,a*C+Z0,float(np.max(dz[a-1:a+2,b-1:b+2])),min(3.2,max(.45,(n/3.14)**.5*.8)),float(l[a,b])))
R.sort(key=lambda r:-r[2]*r[3]);oc={};K=[]
for r in R:
    k=(int(r[0]//4),int(r[1]//4));v=[q for i in(-1,0,1) for j in(-1,0,1) for q in oc.get((k[0]+i,k[1]+j),[])]
    if any(np.hypot(q[0]-r[0],q[1]-r[1])<.62*(q[3]+min(r[3],r[2]*.9)) for q in v):continue
    r=(*r[:3],min(r[3],r[2]*1.1),r[4]);K.append(r);oc.setdefault(k,[]).append(r)
print(len(R),len(K),[sum(1 for r in K if a<r[2]<=b) for a,b in((0,1),(1,2),(2,3.2),(3.2,6),(6,20))])
if len(sys.argv)>4:
    v=im.resize((W*2,H*2)).copy();d=ImageDraw.Draw(v)
    for r in K:
        x,z=G(*r[:2]);q=r[3]/C*2;d.ellipse([x*2-q,z*2-q,x*2+q,z*2+q],outline=(255,60,60) if r[2]>3.2 else (255,230,0))
    v.save(sys.argv[4])
A=np.array([[round((r[0]+2100)*20),round((r[1]+2260)*20),min(255,round(r[2]*20)),min(255,round(r[3]*60))] for r in K])
b=A[:,:2].astype('<u2').tobytes()+A[:,2:].astype('u1').tobytes();open('v8/buissons_data.js','w').write(f"// fabriqué par releve/buissons.py : n × (x,z u16, 5 cm) puis n × (hauteur, rayon u8)\nexport const BUI='{base64.b64encode(b).decode()}';\n");print(len(b))
