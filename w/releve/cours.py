# cours et abords goudronnés de Valberg, lus sur la photo aérienne (BD ORTHO 0,2 m) et le laser -> transparence de ../v8/site/d/photo*.webp
# python releve/cours.py <dossier de ortho.jpg, MNT.npy, MNS.npy>  (depuis w/, PYTHONUTF8=1 ; rasters non fournis) ; à relancer après batiments.py si des contours changent
import sys,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
Image.MAX_IMAGE_PIXELS=None
D=sys.argv[1];X0,Z0=-2060,-2220;C=.5                      # grille de travail : 0,5 m, celle du laser
MT=np.load(D+'/MNT.npy',mmap_mode='r');MS=np.load(D+'/MNS.npy',mmap_mode='r');h,w=MT.shape
im=Image.open(D+'/ortho.jpg').convert('RGB');W,H=int(im.width*.2/C),int(im.height*.2/C);im=im.resize((W,H),Image.BOX);w=min(w,W);h=min(h,H)
P=np.asarray(im,np.float32)[:h,:w]/255;MT=np.asarray(MT[:h,:w],np.float32);dz=np.asarray(MS[:h,:w],np.float32)-MT
def flou(a,r):  # moyenne glissante carrée, deux passes
    for _ in range(2):
        for ax in(0,1):
            n=2*r+1;p=np.pad(a,[(r+1,r) if i==ax else(0,0) for i in(0,1)],mode='edge');c=np.cumsum(p,axis=ax,dtype=np.float64)
            a=((c[n:]-c[:-n]) if ax==0 else(c[:,n:]-c[:,:-n])).astype(np.float32)/n
    return a
mx=P.max(2);mn=P.min(2);l=P.mean(2);sat=(mx-mn)/np.maximum(mx,.02);vert=P[...,1]*1.02-(P[...,0]+P[...,2])/2;chaud=P[...,0]-P[...,2]
gy,gx=np.gradient(flou(MT,1),C);pen=np.hypot(gx,gy)
sol=dz<.6
gou=((sat<.15)&(l>.42)&(l<.80)&(chaud<.075)&sol).astype(np.float32);clair=gou.copy();her=(((sat>.21)|(vert>.03))&(l>.2)&sol).astype(np.float32)
# à l'ombre : le goudron est bleuté, l'herbe reste verte ; preuve plus faible
omb=(l<=.36)&sol;gou+=omb*(P[...,2]-P[...,1]>.03)*.35;her+=omb*(P[...,1]-P[...,2]>.012)*.35
N,G=flou(gou+her,3),flou(gou,3);N2,G2=flou(gou+her,10),flou(gou,10)
f=(G+.15*G2+.004)/(N+.15*N2+.010)
f=np.where(pen>.30,0,np.where(pen>.2,f*(.30-pen)/.10,f))
# seulement près d'une maison ou d'une route
LA=json.load(open('v8/site/d/launes.json',encoding='utf8'));B=Image.new('L',(w,h));d=ImageDraw.Draw(B)
for k,b in LA.items():
    if isinstance(b,dict) and 'r' in b:
        r=b['r'];d.polygon([((r[i]-X0)/C,(r[i+1]-Z0)/C) for i in range(0,len(r),2)],fill=255)
bat=np.asarray(B,np.float32)/255;pres=flou(bat,44)>.002
m=(f>.5)&pres
# petits îlots retirés (moins de 20 m²), petits trous bouchés
def nettoie(m,s,t=None):
    from collections import deque
    k=2;c=t[:h//k*k,:w//k*k].reshape(h//k,k,w//k,k).mean((1,3)) if t is not None else None;q=m[:h//k*k,:w//k*k].reshape(h//k,k,w//k,k).mean((1,3))>.5;vu=np.zeros_like(q);o=m.copy()
    for a in range(q.shape[0]):
        for b in np.flatnonzero(q[a]&~vu[a]):
            if vu[a,b]:continue
            F=[(a,b)];vu[a,b]=1;i=0
            while i<len(F):
                y,x=F[i];i+=1
                for v,u in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
                    if 0<=v<q.shape[0] and 0<=u<q.shape[1] and q[v,u] and not vu[v,u]:vu[v,u]=1;F.append((v,u))
            if len(F)*(k*C)**2<s or c is not None and sum(c[y,x] for y,x in F)<.30*len(F):
                for y,x in F:o[y*k:y*k+k,x*k:x*k+k]=0
    return o
m=nettoie(m,20,clair);m=~nettoie(~m,12)
# terrains de sport : aucune herbe dessous
F=Image.new('L',(w,h));d=ImageDraw.Draw(F)
for q in([(-1252,-1102.3),(-1217,-1106),(-1213,-1094),(-1212,-1087),(-1247.4,-1077.6)],[(-1309.5,-1125.5),(-1294,-1129.2),(-1285,-1095.5),(-1309,-1090.5)],[(-1316.4,-1087.3),(-1284.3,-1095),(-1275.2,-1060),(-1306.5,-1053)],[(-1278,-1090.5),(-1257,-1090.5),(-1249.6,-1062.2),(-1269,-1057)]):d.polygon([((x-X0)/C,(z-Z0)/C) for x,z in q],fill=255)
m=m|(np.asarray(F)>0)
vm=flou(m.astype(np.float32),1)>.5;m=vm;g=flou(m.astype(np.float32),2)
# rangé dans la transparence de la photo du sol : 255 rien, 127 goudron (l'image opaque d'origine est gardée dans photos_origine/)
import os,math,shutil
p=json.load(open('v8/site/d/plan.json'));NX,NY=p['nx'],p['ny'];R=6378137;rad=math.pi/180;w_,s_,e_,n_=6.890,44.046,7.010,44.118
my=lambda v:R*math.log(math.tan(math.pi/4+v*rad/2));K=math.cos((s_+n_)/2*rad);LW=R*(e_-w_)*rad*K;LH=(my(n_)-my(s_))*K;a_,b_=LW/NX,LH/NY
for i,q in enumerate(p['pa']):
    n=q.get('n') or 3;x0=(q['i']+.5)*a_-LW/2;z0=(q['j']+.5)*b_-LH/2;x1=x0+(q['w']-1)*a_/n;z1=z0+(q['h']-1)*b_/n
    if x1<X0 or x0>X0+w*C or z1<Z0 or z0>Z0+h*C:continue
    f=f'v8/site/d/photo{i}.webp';o=f'photos_origine/photo{i}_sol.webp'
    if not os.path.exists(o):
        assert Image.open(f).mode=='RGB';shutil.copy(f,o)
    ph=Image.open(o).convert('RGB');G_=Image.fromarray((np.clip(g,0,1)*255).astype(np.uint8)).transform(ph.size,Image.AFFINE,((x1-x0)/ph.width/C,0,(x0-X0)/C,0,(z1-z0)/ph.height/C,(z0-Z0)/C),Image.BILINEAR)
    al=255-(np.asarray(G_).astype(int)>>1)//4*4;ph.putalpha(Image.fromarray(al.astype(np.uint8)));ph.save(f,quality=90,method=6);print(i,ph.size,round(x0),round(z0),round((x1-x0)/ph.width,2),'m/px',os.path.getsize(o),os.path.getsize(f),'goudron',round(float((al<200).mean()),3))
print(w,h,round(float(m.mean()*w*h*C*C)),'m2')
if len(sys.argv)>2:
    q=(P*255).astype(np.uint8);q[...,0]=np.where(m&(bat<.5),np.minimum(255,q[...,0].astype(int)+110),q[...,0]);Image.fromarray(q).save(sys.argv[2],quality=85)
