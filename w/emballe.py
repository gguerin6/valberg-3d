# lumière cuite + géométrie -> fichiers du site
import numpy as np,cv2,pickle,json,base64,os,sys;sys.path.insert(0,'/home/claude/w')
from paire import Q,GL
from orient import oriente
Q=oriente(Q)
R,AW,AH=pickle.load(open('/home/claude/w/osm/atlas_p.pkl','rb'));O=np.array([1500.,1550.,-1010.]);S='/home/claude/w/v8/site/d/'
s=np.array([-.30,.42,.94]);s/=np.linalg.norm(s);sun=np.load('/home/claude/w/osm/lm_sun.npy');amb=np.load('/home/claude/w/osm/lm_ind.npy')+np.load('/home/claude/w/osm/lm_sky.npy')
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
enc=lambda a:(np.sqrt(np.clip(a/1.6,0,1))*255).round().astype(np.uint8);cv2.imwrite(S+'pl_a.webp',enc(A)[...,::-1],[64,88]);cv2.imwrite(S+'pl_s.webp',(vis*255).astype(np.uint8),[64,86])
g=np.load('/home/claude/w/osm/lg_sun.npy')[...,0]/(E0*s[1]);ga=cv2.GaussianBlur(np.load('/home/claude/w/osm/lg_ind.npy')+np.load('/home/claude/w/osm/lg_sky.npy'),(0,0),1.6);from cour import masques,gx,gz
# auréoles noires sous le pied des blocs de neige : comblées avec la lumière voisine
_h,_w=g.shape;ZZ=gz[0]+(np.arange(_h)+.5)/_h*(gz[-1]-gz[0]);tr=(ga.sum(2)<.17)&(ZZ[:,None]>-1010.0)&~((gx[0]+(np.arange(_w)+.5)/_w*(gx[-1]-gx[0])<1498.9)[None]&(ZZ[:,None]<-1006.9));tr=cv2.dilate(tr.astype(np.uint8),np.ones((13,13)))>0;ok=(~tr).astype(np.float32);bl=lambda q,s_:cv2.GaussianBlur(q*(ok if q.ndim==2 else ok[...,None]),(0,0),s_)/((lambda d:d if q.ndim==2 else d[...,None])(cv2.GaussianBlur(ok,(0,0),s_)+1e-4));g=np.where(tr,bl(g.astype(np.float32),22),g);ga=np.where(tr[...,None],bl(ga,22),ga)
ma,mb,_=masques();W_=g.shape[1];rz=lambda m:cv2.resize((np.clip(m,0,1)*255).astype(np.uint8),(W_,g.shape[0]),interpolation=cv2.INTER_AREA)[...,::-1]
cv2.imwrite(S+'pg.webp',np.vstack([np.dstack([enc(ga)[...,2],enc(ga)[...,0],(np.clip(g,0,1)*255).astype(np.uint8)]),rz(ma),rz(mb)]),[64,88])

def compact(S,nom,Q,R,AW,AH,O,sc,of,extra):
    n=len(Q);u=lambda a:np.round(a).astype(np.int64)
    pos=u((np.array([q[0] for q in Q])-O+of)*sc).reshape(n,12);assert pos.min()>=0 and pos.max()<65536,(pos.min(),pos.max())
    tu=np.array([q[3] for q in Q],float).reshape(n,4,2);mt=np.array([q[1] for q in Q]);tu-=np.where((mt==12)[:,None,None],0,np.floor(tu.min(1,keepdims=True)));tu=u(np.clip(tu,0,32)*2000).reshape(n,8);col=np.array([[int(np.clip(c,0,1)*255) for c in q[2]]+[q[1]] for q in Q],np.uint8)
    for a,k in((pos,3),(tu,2)):a[:,k:]-=np.tile(a[:,:k],a.shape[1]//k-1)
    B=[]
    for a in(pos,tu,R.astype(np.int64)):
        a=a%65536
        for c in range(a.shape[1]):B+=[(a[:,c]&255).astype(np.uint8),(a[:,c]>>8).astype(np.uint8)]
    B+=[col[:,c] for c in range(4)];b=np.concatenate(B);W=2048;b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);cv2.imwrite(S+nom+'.png',b,[cv2.IMWRITE_PNG_COMPRESSION,9])
    json.dump(dict(n=n,o=list(map(float,O)),aw=AW,ah=AH,s=sc,f=of,**extra),open(S+nom+'.json','w'),separators=(',',':'));print({f:os.path.getsize(S+f)//1000 for f in(nom+'.png',nom+'.json')})
c=np.load('/home/claude/w/osm/cour.npz');compact(S,'paire',Q,R,AW,AH,O,1000,32,dict(g=dict(x=c['x'].round(3).tolist(),z=c['z'].round(3).tolist(),y=c['y'].round(3).ravel().tolist())))
