# recale chaque contour sur l'emprise réelle du toit mesurée au laser, puis réajuste la pente
from fac import *
import pickle
B=buildings();x0,z1=AP(6.9572,44.0845);x1,z0=AP(6.9742,44.0940)
i0,j0=int((x0-40+W2/2)/M),int((z0-40+H2/2)/M);i1,j1=int((x1+40+W2/2)/M),int((z1+40+H2/2)/M);SS=3
H=np.array(MNS[j0:j1,i0:i1])-np.array(MNT[j0:j1,i0:i1]);S=np.array(MNS[j0:j1,i0:i1]);T=np.array(MNT[j0:j1,i0:i1]);ir=np.load('ign/irc.npy',mmap_mode='r')[j0:j1,i0:i1].astype(np.float32);nd=(ir[...,2]-ir[...,1])/(ir[...,2]+ir[...,1]+1);nd=cv2.GaussianBlur(nd,(0,0),.8)
big=lambda a:cv2.resize(a,None,fx=SS,fy=SS,interpolation=cv2.INTER_LINEAR);Hb,nb=big(H.astype(np.float32)),big(nd)
pix=lambda q:np.c_[((q[:,0]+W2/2)/M-i0)*SS-.5,((q[:,1]+H2/2)/M-j0)*SS-.5]
idx=[i for i,(b,q) in enumerate(B) if x0-20<q[:,0].mean()<x1+20 and z0-20<q[:,1].mean()<z1+20];lab=np.zeros(Hb.shape,np.int32);dist=np.full(Hb.shape,1e9,np.float32)
for i in idx:
    p=pix(B[i][1]);a=np.maximum(0,p.min(0).astype(int)-16);c=p.max(0).astype(int)+17;m=np.ones((c[1]-a[1],c[0]-a[0]),np.uint8);cv2.fillPoly(m,[np.round((p-a)*8).astype(np.int32)],0,shift=3);d=cv2.distanceTransform(m,cv2.DIST_L2,3);y=slice(a[1],a[1]+m.shape[0]);x=slice(a[0],a[0]+m.shape[1]);sub=dist[y,x];d=d[:sub.shape[0],:sub.shape[1]];k=d<sub;sub[k]=d[k];lab[y,x][k]=i
def shape(q,dl):
    n=len(q);e=np.roll(q,-1,0)-q;L=np.hypot(*e.T);o=np.c_[e[:,1],-e[:,0]]/L[:,None];out=[]
    for i in range(n):
        a,b=o[i-1],o[i];D=a[0]*b[1]-a[1]*b[0]
        if abs(D)<.25:out.append(q[i]+b*(dl[i]+dl[i-1])/2);continue
        A=a@q[i]+dl[i-1];C=b@q[i]+dl[i];out.append([(A*b[1]-C*a[1])/D,(a[0]*C-b[0]*A)/D])
    return np.array(out)
def good(q,r):
    e=np.roll(q,-1,0)-q;f=np.roll(r,-1,0)-r;return ((e*f).sum(1)>0).all()
OUT={};st=[]
for i in idx:
    b,q=B[i];n=len(q);p=pix(q);a=np.maximum(0,p.min(0).astype(int)-18);c=p.max(0).astype(int)+19;y=slice(a[1],c[1]);x=slice(a[0],c[0]);h=Hb[y,x];mine=(lab[y,x]==i)&(dist[y,x]<13.5)
    def ras(r):m=np.zeros(h.shape,np.uint8);cv2.fillPoly(m,[np.round((pix(r)-a)*8).astype(np.int32)],1,shift=3);return m>0
    in0=ras(q);v=h[in0&(nb[y,x]<.16)]
    if len(v)<60 or np.median(v)<1.6 or b['k']==2:OUT[i]=dict(q=q.tolist(),d=[0]*n);continue
    th=max(1.5,np.percentile(v,60)*.55);mk=mine&(h>th)&(h<np.percentile(v,95)*1.5+1)&(nb[y,x]<.17);mk=cv2.morphologyEx(mk.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8));mk=cv2.morphologyEx(mk,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))>0
    if mk.sum()<.35*in0.sum():OUT[i]=dict(q=q.tolist(),d=[0]*n);continue
    iou=lambda r:(lambda m:(m&mk).sum()/max(1,(m|mk).sum()))(ras(r));i_0=iou(q);best=(i_0,np.zeros(n))
    for dx in np.arange(-3,3.1,.5):
        for dz in np.arange(-3,3.1,.5):
            e=np.roll(q,-1,0)-q;o=np.c_[e[:,1],-e[:,0]]/np.hypot(*e.T)[:,None];d=o@[dx,dz];s=iou(q+[dx,dz])-.002*math.hypot(dx,dz)
            if s>best[0]:best=(s,d)
    s,d=best
    for step in(1,.5,.25):
        for _ in range(8):
            ch=False
            for e in range(n):
                for sg in(1,-1):
                    t=d.copy();t[e]+=sg*step
                    if not -5<=t[e]<=3.6:continue
                    r=shape(q,t)
                    if not good(q,r):continue
                    v=iou(r)-.001
                    if v>s+.0008:s,d,ch=v,t,True
            if not ch:break
    r=shape(q,d);st.append((i_0,iou(r)))
    # toit
    m=cv2.erode(ras(r).astype(np.uint8),np.ones((4,4),np.uint8));yy,xx=np.nonzero(cv2.resize(m,None,fx=1/SS,fy=1/SS,interpolation=cv2.INTER_NEAREST) if 0 else m[SS//2::SS,SS//2::SS]);gx=(a[0]+xx*SS+SS//2+.5)/SS+i0;gy=(a[1]+yy*SS+SS//2+.5)/SS+j0;X=gx*M-W2/2;Z=gy*M-H2/2
    if len(xx)<6:OUT[i]=dict(q=r.round(2).tolist(),d=d.round(2).tolist());continue
    zz=cv2.remap(S.astype(np.float32),(gx-i0-.5).astype(np.float32)[None],(gy-j0-.5).astype(np.float32)[None],cv2.INTER_LINEAR)[0];g=cv2.remap(T.astype(np.float32),(gx-i0-.5).astype(np.float32)[None],(gy-j0-.5).astype(np.float32)[None],cv2.INTER_LINEAR)[0];k=(zz-g>th*.8)&(zz<np.percentile(zz,96)+1.2);X,Z,zz=X[k],Z[k],zz[k]
    o=dict(q=r.round(2).tolist(),d=d.round(2).tolist())
    if len(zz)>=8:
        rob=lambda v:(lambda s:float(np.sqrt((s[:max(3,int(len(s)*.85))]**2).mean())))(np.sort(np.abs(v)));f0=float(np.median(zz));bb=(rob(zz-f0)+.14,0,0,f0,0,0);e=np.roll(r,-1,0)-r;cand=[]
        for w in np.argsort(-np.hypot(*e.T))[:5]:
            t=math.atan2(e[w,1],e[w,0])%(math.pi/2)
            if all(abs((t-u+math.pi/4)%(math.pi/2)-math.pi/4)>.08 for u in cand):cand.append(t)
        for t in cand:
            for u in(t,t+math.pi/2):
                w=-X*math.sin(u)+Z*math.cos(u);wp=-r[:,0]*math.sin(u)+r[:,1]*math.cos(u);w0,w1=wp.min(),wp.max();hf=(w1-w0)/2
                for of in(0,-.1,.1,-.2,.2,-.36,.36):
                    v=np.abs(w-(w0+w1)/2-of*hf);A=np.c_[np.ones(len(v)),v];kk=np.ones(len(v),bool)
                    for _ in range(4):co=np.linalg.lstsq(A[kk],zz[kk],rcond=None)[0];rs=np.abs(zz-A@co);kk=rs<=max(.2,np.percentile(rs,82))
                    if -1.15<co[1]<-.10:
                        q_=rob(zz-A@co)+.05*abs(of)
                        if q_<bb[0]:bb=(q_,1,u,float(co[0]),float(-co[1]),of)
                A=np.c_[np.ones(len(w)),w-(w0+w1)/2];co=np.linalg.lstsq(A,zz,rcond=None)[0]
                if .09<abs(co[1])<.55 and rob(zz-A@co)+.06<bb[0]:bb=(rob(zz-A@co)+.06,3,u,float(co[0]),float(co[1]),0)
        o.update(res=bb[0],k=bb[1],t=round(bb[2],3),z=round(bb[3],2),p=round(bb[4],3),o=bb[5])
    OUT[i]=o
st=np.array(st);print(len(OUT),'bâtiments, recalés',len(st),'recouvrement médian',st.mean(0).round(3),np.median(st,0).round(3),'p10',np.percentile(st,10,axis=0).round(2));pickle.dump(OUT,open('osm/refoot.pkl','wb'))
D=np.array([v for o in OUT.values() for v in o['d']]);print('déplacement des murs |d| p50/p90',np.percentile(np.abs(D),[50,90]).round(2))
for i in(9,1734,2506,8,2507,1735,1747,196,2504):print(i,OUT[i])
