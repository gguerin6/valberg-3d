# arbres, bâtiments (forme et couleur du toit), masques : à partir des rasters IGN
import numpy as np,cv2,json,math
from scipy import ndimage as nd
I='/home/claude/w/ign/';R=6378137
mx=lambda lo:R*np.radians(lo);my=lambda la:R*np.log(np.tan(np.pi/4+np.radians(la)/2))
X0,X1,Y0,Y1=mx(6.89),mx(7.01),my(44.046),my(44.118);NX,NY=9600,8018
px=lambda c:np.c_[(mx(np.asarray(c)[:,0])-X0)/(X1-X0)*NX,(Y1-my(np.asarray(c)[:,1]))/(Y1-Y0)*NY]
load=lambda t:json.load(open(I+t+'.json'))['features']
def polys(f):
    g=f['geometry'];return g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
MNT=np.load(I+'MNT.npy');MNH=np.load(I+'MNH.npy');MNS=np.load(I+'MNS.npy');irc=np.load(I+'irc.npy').astype(np.float32);o=np.load(I+'ortho.npy',mmap_mode='r')
O1=cv2.resize(np.asarray(o),(NX,NY),interpolation=cv2.INTER_AREA);np.save(I+'o1.npy',O1)
ndvi=(irc[...,2]-irc[...,1])/(irc[...,2]+irc[...,1]+1);nir=irc[...,2]
MNH=np.clip(np.nan_to_num(MNH),0,55)
sc=8
def fill(img,rs,v=255):cv2.fillPoly(img,[np.round((r-.5)*sc).astype(np.int32) for r in rs],v,shift=3)
bm=np.zeros((NY,NX),np.uint8);B=[]
for f in load('batiment'):
    for p in polys(f):
        c=np.array([v[:2] for v in p[0]]);B.append((f['properties'],c,px(c)));fill(bm,[px(c)])
np.save(I+'bm.npy',bm)
print('bâtiments',len(B))
# ---- arbres
b2=cv2.dilate(bm,np.ones((5,5),np.uint8))>0
T=MNH.copy();T[b2]=0;T[ndvi<.02]=0;T=cv2.GaussianBlur(T,(0,0),.8)
tops=np.zeros((NY,NX),bool)
for lo,hi,r in((2.2,7,1),(7,14,2),(14,60,2)):
    m=cv2.dilate(T,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)));tops|=(T>=m)&(T>=lo)&(T<hi)
ys,xs=np.nonzero(tops);h=np.maximum(MNH[ys,xs],T[ys,xs]);print('cimes',len(h),'hauteur p10/50/90/99',np.percentile(h,[10,50,90,99]).round(1),'couvert>3m',(T>3).mean().round(3))
nb=cv2.GaussianBlur(nir,(0,0),1.2)[ys,xs];nv=cv2.GaussianBlur(ndvi,(0,0),1.2)[ys,xs]
print('NIR',np.percentile(nb,[5,25,50,75,95]).round(),'NDVI',np.percentile(nv,[5,25,50,75,95]).round(2))
np.savez(I+'tops.npz',x=xs,y=ys,h=h,nir=nb,nv=nv)
import collections
# ---- toits
kx=math.cos(math.radians(44.082))*(X1-X0)/NX;ky=math.cos(math.radians(44.082))*(Y1-Y0)/NY
YY,XX=np.mgrid[0:NY,0:NX].astype(np.float32) if 0 else (None,None)
out=[];st=collections.Counter()
for pr,c,q in B:
    if not((q[:,0]>25)&(q[:,0]<NX-25)&(q[:,1]>25)&(q[:,1]<NY-25)).all():continue
    a0,b0=np.floor(q.min(0)).astype(int)-2;a1,b1=np.ceil(q.max(0)).astype(int)+3
    m=np.zeros((b1-b0,a1-a0),np.uint8);fill(m,[q-[a0,b0]]);area=(m>0).sum()*kx*ky
    if area<7:continue
    mi=cv2.erode(m,np.ones((3,3),np.uint8)) if area>45 else m
    if (mi>0).sum()<6:mi=m
    ii=mi>0;gz=MNT[b0:b1,a0:a1];sz=MNS[b0:b1,a0:a1];hh=sz-gz
    g0=float(np.percentile(gz[m>0],8));y,x=np.nonzero(ii);z=sz[y,x];X=(x+.5+a0)*kx;Y=(y+.5+b0)*ky
    # couleur du toit sur la photo (médiane des pixels éclairés)
    col=O1[b0:b1,a0:a1][ii].astype(float);l=col.sum(1);col=np.median(col[l>=np.percentile(l,45)],0)[::-1]
    med=float(np.median(hh[ii]));d=dict(r=c,col=[int(v) for v in col],s=g0,A=area)
    leg=pr.get('construction_legere');H=pr.get('hauteur');veg=float(np.median(ndvi[b0:b1,a0:a1][ii]))
    d['mat']=pr.get('materiaux_des_murs') or '';d['e']=pr.get('nombre_d_etages') or 0;d['n']=pr['nature']
    if med<1.4: # absent du laser : construit après, démoli ou serre
        st['sans hauteur laser']+=1;hx=H or 0
        if med<.6 and not(H and pr.get('date_de_confirmation')):
            if hx<2.5:continue
        d['g']=g0+max(2.4,hx*.85);d['f']=d['g']+.8;d['ax']=None;d['k']=2;out.append(d);continue
    # arbres au-dessus du toit : coupe haute
    cap=np.percentile(z,50)+max(4,(np.percentile(z,50)-g0)*.6);k=(z<cap)&(z>g0+1);z,X,Y=z[k],X[k],Y[k]
    if len(z)<5:continue
    P=np.c_[(px(c)[:,0])*kx,(px(c)[:,1])*ky];best=None
    # axes candidats : côtés du contour
    e=np.diff(P,axis=0);L=np.hypot(*e.T);cand=[]
    for i in np.argsort(-L)[:6]:
        if L[i]<1.5:continue
        t=math.atan2(e[i,1],e[i,0])%(math.pi/2)
        if all(abs((t-u+math.pi/4)%(math.pi/2)-math.pi/4)>.07 for u in cand):cand.append(t)
    def rob(res):r=np.sort(np.abs(res));return float(np.sqrt((r[:max(3,int(len(r)*.88))]**2).mean()))
    f0=np.median(z);best=(rob(z-f0)+.16,'flat',0,f0,f0,0)
    for t in cand:
        for u in(t,t+math.pi/2):
            w=-X*math.sin(u)+Y*math.cos(u);wp=-P[:,0]*math.sin(u)+P[:,1]*math.cos(u);w0,w1=wp.min(),wp.max();hf=(w1-w0)/2
            if hf<1:continue
            for off in(0,-.18,.18,-.36,.36):
                wr=(w0+w1)/2+off*hf;v=np.abs(w-wr);A_=np.c_[np.ones(len(v)),v]
                keep=np.ones(len(v),bool)
                for _ in range(3):
                    co=np.linalg.lstsq(A_[keep],z[keep],rcond=None)[0];rs=np.abs(z-A_@co);keep=rs<=max(.25,np.percentile(rs,85))
                if co[1]<-.10 and co[1]>-1.15:
                    s=rob(z-A_@co)+.03*(off!=0)
                    if s<best[0]:best=(s,'gable',u,co[0],-co[1],off)
            # un seul pan
            A_=np.c_[np.ones(len(w)),w-(w0+w1)/2];co=np.linalg.lstsq(A_,z,rcond=None)[0]
            if .09<abs(co[1])<(.3 if hf<2.2 else .5):
                s=rob(z-A_@co)+.07
                if s<best[0]:best=(s,'mono',u,co[0],co[1],0)
    st[best[1]]+=1;d.update(k={'flat':0,'gable':1,'mono':3}[best[1]],res=best[0],t=best[2],top=float(best[3]),sl=float(best[4]),off=best[5]);out.append(d)
print(st,len(out),'résidu médian (m)',np.median([d['res'] for d in out if 'res' in d]).round(2),'p90',np.percentile([d['res'] for d in out if 'res' in d],90).round(2))
import pickle;pickle.dump(out,open(I+'bat.pkl','wb'))
