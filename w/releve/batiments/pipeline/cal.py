# pose de chaque photo ajustée sur les arêtes des toits laser
import sys;from fac3 import *;from multiprocessing import Pool
PT=[]  # points d'arête : X,Y,Z, direction 3D, batiment, normale
for k,b in LB.items():
    if 'T' not in b:continue
    q=np.array(b['r']).reshape(-1,2);T=Toit(b['T'])
    for p,r,l,d,o in cotes(q):
        n=max(2,int(l/.4));s=(np.arange(n)+.5)/n;ys=[T.y(*(p+(r-p)*t-o*.15)) for t in s]
        for a in range(n):
            y0=ys[max(0,a-1)];y1=ys[min(n-1,a+1)];e=(min(n-1,a+1)-max(0,a-1))*l/n
            if abs(y1-y0)>1.5*e:continue
            X=p+(r-p)*s[a];PT.append((X[0],ys[a],X[1],d[0],(y1-y0)/e,d[1],o[0],o[1]))
PT=np.array(PT)
def grads(id):
    im=Image.open(f'sd/{id}.jpg').convert('RGB');a=np.asarray(im).astype('f4')[200:640];o=[]
    a=np.log(a+12)
    def bl(a,s):
        x=np.arange(-3*s,3*s+1);k=np.exp(-x*x/2/s/s);k/=k.sum();p=len(x)//2
        b=np.pad(a,((p,p),(0,0),(0,0)),'edge');b=sum(k[i]*b[i:i+a.shape[0]] for i in range(len(k)));b2=np.concatenate([b[:,-p:],b,b[:,:p]],1);return sum(k[i]*b2[:,i:i+a.shape[1]] for i in range(len(k)))
    R=[]
    for s in(4,2,1):
        g=bl(a,s);gy=np.zeros_like(g);gy[1:-1]=g[2:]-g[:-2];gx=np.roll(g,-1,1)-np.roll(g,1,1);j=np.abs(gx).sum(2)+np.abs(gy).sum(2);q=np.percentile(j,92);i=(np.abs(gx)+np.abs(gy)).argmax(2)[...,None];gx=np.take_along_axis(gx,i,2)[...,0]/q*3;gy=np.take_along_axis(gy,i,2)[...,0]/q*3;R.append((gx,gy))
    return R
def proj(P,c,o):
    x,z,y,h,p,r=c;dx,dy,dz=P[:,0]-x,P[:,1]-y,P[:,2]-z;az=np.arctan2(dx,-dz);D=np.hypot(dx,dz);e=np.arctan2(dy,D);u=((az-h)/(2*np.pi)+.5)%1;e=e+p*np.cos((u-.5)*2*np.pi)+r*np.sin((u-.5)*2*np.pi);return u*2048,(.5-e/np.pi)*1024-200,D
def score(P,c,G,w):
    u,v,D=proj(P,c,0);Q=P.copy();Q[:,:3]+=P[:,3:6]*.3;u2,v2,_=proj(Q,c,0);du=(u2-u+1024)%2048-1024;dv=v2-v;n=np.hypot(du,dv)+1e-6;ui=u.astype(int)%2048;vi=v.astype(int);ok=(vi>=0)&(vi<440);vi=np.clip(vi,0,439);g=np.abs(G[0][vi,ui]*(-dv/n)+G[1][vi,ui]*(du/n));return float((np.minimum(g,2.2)*w*ok).sum()/w.sum())
def cale(o):
    x,z,y,h,p,r=cam(o);d=np.hypot(PT[:,0]-x,PT[:,2]-z);P=PT[(d<75)&(d>3)];f=((x-P[:,0])*P[:,6]+(z-P[:,2])*P[:,7])>-.5*np.hypot(P[:,0]-x,P[:,2]-z);P=P[f]
    if len(P)<25:return o['id'],None
    P=P[[libre(x,z,p_) for p_ in P[:,[0,2]]+P[:,6:8]*.3]]
    if len(P)<25:return o['id'],None
    dd=np.hypot(P[:,0]-x,P[:,2]-z);w=1/np.maximum(dd,8)**.7;G=grads(o['id']);S=lambda c,l:score(P,c,G[l],w)-.012*((c[0]-x)**2+(c[1]-z)**2)/4-.02*((c[3]-h)/.05)**2-.03*((c[4]/.05)**2+(c[5]/.05)**2)-.03*((c[2]-y)/.5)**2
    s0=S((x,z,y,h,p,r),1);C=[]
    for a in np.arange(-5,5.1,1):
        for b in np.arange(-5,5.1,1):
            if a*a+b*b>26:continue
            for yw in(-.06,-.03,0,.03,.06):c=(x+a,z+b,y,h+yw,0,0);C.append((S(c,0),c))
    C.sort(key=lambda t:-t[0]);B=[]
    for s,c in C[:6]:
        c=list(c);st=[.7,.7,.4,.02,.02,.02]
        for l in(0,1,1,2,2):
            v=S(c,l)
            for it in range(3):
                for j in range(6):
                    for m in(-1,-.5,.5,1):
                        e=list(c);e[j]+=m*st[j];t=S(e,l)
                        if t>v:v=t;c=e
            st=[x_*.55 for x_ in st]
        B.append((v,c))
    B.sort(key=lambda t:-t[0]);v,c=B[0];s0=S((x,z,y,h,p,r),2);return o['id'],dict(dx=c[0]-x,dz=c[1]-z,h=c[2]-y+2.35,dy=c[3]-h,p=c[4],r=c[5],s=v,s0=s0,n=len(P))
if __name__=='__main__':
    L_=A if len(sys.argv)<2 else A[:int(sys.argv[1])]
    with Pool(5) as p:R=dict(p.imap_unordered(cale,L_,2))
    json.dump({k:v for k,v in R.items() if v},open('cal.json','w'));v=[r for r in R.values() if r];print(len(v),'calées; score avant/après',np.median([r['s0'] for r in v]),np.median([r['s'] for r in v]));print(np.percentile([np.hypot(r['dx'],r['dz']) for r in v],[10,50,90]),np.percentile([r['h'] for r in v],[10,50,90]),np.percentile([abs(r['dy']) for r in v],[50,90]))
