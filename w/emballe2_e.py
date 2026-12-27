# lumière cuite + géométrie -> fichiers du site
import numpy as np,cv2,pickle,json,base64,os,sys;sys.path.insert(0,'/home/claude/w')
from place import Q,GL
from orient2 import oriente
Q=oriente(Q)
R,AW,AH=pickle.load(open('/home/claude/w/osm/atlas_q.pkl','rb'));O=np.array([1598.,1553.,-982.]);S='/home/claude/w/v8/site/d/'
s=np.array([-.42,.95,.72]);s/=np.linalg.norm(s);sun=np.load('/home/claude/w/osm/e_qlm_sun.npy');amb=np.load('/home/claude/w/osm/e_qlm_ind.npy')+np.load('/home/claude/w/osm/e_qlm_sky.npy')
vis=np.zeros((AH,AW),np.float32);A=np.zeros((AH,AW,3),np.float32);E0=4.5/np.pi
for (P,m,t,uv,de),(x,y,w,h) in zip(Q,R):
    n=np.cross(P[1]-P[0],P[2]-P[0]);l=np.linalg.norm(n)
    if l<1e-9:n=np.cross(P[2]-P[0],P[3]-P[0]);l=np.linalg.norm(n)+1e-9
    c=max(0,float(n@s/l));sl=(slice(y,y+h),slice(x,x+w));v=np.clip(sun[sl][...,0]/(E0*c),0,1) if c>.04 else np.zeros((h,w));v=v*0 if v.size>40 and (v>.35).mean()<.03 else v;v=v*0 if min(v.shape)<=5 and (v>.35).mean()<.22 else v;vis[sl]=v;a=amb[sl]
    if w>8 and h>8:a=cv2.bilateralFilter(cv2.medianBlur(a,3),5,.08,2.5)
    elif w>8 or h>8:a=cv2.blur(a,(5 if w>8 else 1,5 if h>8 else 1),borderType=cv2.BORDER_REPLICATE)
    A[sl]=a
# neige lissée : lumière moyennée aux sommets communs
from collections import defaultdict
acc=defaultdict(list);NS=[i for i,q in enumerate(Q) if q[1]==12];kk=lambda p:tuple(np.round(p*500).astype(int));val={}
for i in NS:x,y,w,h=R[i];val[i]=(vis[y:y+h,x:x+w].mean(),A[y:y+h,x:x+w].mean((0,1)))
for i in NS:
    for p in Q[i][0]:acc[kk(p)].append(i)
med=np.median([val[i][1].sum() for i in NS])
V_={k:max((val[i] for i in l),key=lambda t:t[1].sum()) if min(val[i][1].sum() for i in l)<.45*med else (np.mean([val[i][0] for i in l]),np.mean([val[i][1] for i in l],0)) for k,l in acc.items()}
SNV={i:[V_[kk(p)] for p in Q[i][0]] for i in NS}
for i in NS:
    x,y,w,h=R[i]
    if w<2 or h<2:continue
    fx=((np.arange(w))/(w-1))[None,:];fy=((np.arange(h))/(h-1))[:,None];W=[(1-fx)*(1-fy),fx*(1-fy),fx*fy,(1-fx)*fy];vis[y:y+h,x:x+w]=sum(a*v[0] for a,v in zip(W,SNV[i]));A[y:y+h,x:x+w]=sum(a[...,None]*v[1] for a,v in zip(W,SNV[i]))
enc=lambda a:(np.sqrt(np.clip(a/1.6,0,1))*255).round().astype(np.uint8);cv2.imwrite(S+'e_ql_a.webp',enc(A)[...,::-1],[64,88]);cv2.imwrite(S+'e_ql_s.webp',(vis*255).astype(np.uint8),[64,86])
from solp import masques,gx,gz,Yn
g=np.load('/home/claude/w/osm/e_qlg_sun.npy')[...,0]/(E0*s[1]);ga=cv2.GaussianBlur(np.load('/home/claude/w/osm/e_qlg_ind.npy')+np.load('/home/claude/w/osm/e_qlg_sky.npy'),(0,0),1.8);tr=cv2.dilate((ga.sum(2)<.10).astype(np.uint8),np.ones((7,7)))>0;ok=(~tr).astype(np.float32);bl=lambda q:cv2.GaussianBlur(q*(ok if q.ndim==2 else ok[...,None]),(0,0),14)/((lambda d:d if q.ndim==2 else d[...,None])(cv2.GaussianBlur(ok,(0,0),14)+1e-4));g=np.where(tr,bl(g.astype(np.float32)),g);ga=np.where(tr[...,None],bl(ga),ga)
cv2.imwrite(S+'e_qg.webp',np.dstack([enc(ga)[...,2],enc(ga)[...,0],(np.clip(g,0,1)*255).astype(np.uint8)]),[64,90])