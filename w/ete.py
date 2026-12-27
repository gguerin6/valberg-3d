# données de la version été : luge de Garibeuil, VTT, randonnée, accrobranche, photos au sol, montagnes au loin
import json,math,sys,numpy as np,cv2;sys.path.insert(0,'/home/claude/w')
from zone import *
from scipy.ndimage import gaussian_filter1d as gf
S='/home/claude/w/v8/site/d/'
E=json.load(open('osm/ete.json'))['elements'];WY={e['id']:e for e in E if e['type']=='way'};RL={e['id']:e for e in E if e['type']=='relation'}
ln=lambda i:np.array([AP(p['lon'],p['lat']) for p in WY[i]['geometry']],float)
def zt(x,z):return cv2.remap(MNT.astype(np.float32) if MNT.dtype!=np.float32 else MNT,np.float32([[(x+W2/2)/M-.5]]),np.float32([[(z+H2/2)/M-.5]]),1)[0,0]
def res(l,st):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(l,axis=0).T))];n=max(2,int(round(d[-1]/st))+1);s=np.linspace(0,d[-1],n);return np.c_[np.interp(s,d,l[:,0]),np.interp(s,d,l[:,1])]
def join(ids):
    o=ln(ids[0])
    for i in ids[1:]:
        q=ln(i)
        if np.hypot(*(q[-1]-o[-1]))<np.hypot(*(q[0]-o[-1])):q=q[::-1]
        o=np.r_[o,q[1:] if np.hypot(*(q[0]-o[-1]))<.5 else q]
    return o
# --- luge : axe OSM recalé sur la photo aérienne à 10 cm
X0_,X1_,Z0_,Z1_=-1720,-1480,-1480,-1240;PP=10;im=ortho(X0_,X1_,Z0_,Z1_,PP);print(im.shape)
g=im.astype(np.float32).min(2);g=cv2.GaussianBlur(g,(0,0),2.2)
def recale(l):
    l=res(l,1.0)
    for _ in range(3):
        t=np.gradient(l,axis=0);t/=np.linalg.norm(t,axis=1)[:,None]+1e-9;n=np.c_[-t[:,1],t[:,0]];o=np.arange(-1.6,1.61,.1);off=[]
        for p,k in zip(l,n):
            q=p+o[:,None]*k;v=cv2.remap(g,np.float32((q[:,0]-X0_)*PP)[None],np.float32((q[:,1]-Z0_)*PP)[None],1)[0]-6*np.abs(o)**1.5;i=v.argmax();off.append(o[i] if v[i]>v.mean()+18 else 0)
        off=gf(cv2.medianBlur(np.float32(off)[None],5)[0],2.0);l=l+n*off[:,None];l=res(np.c_[gf(l[:,0],1.2,mode='nearest'),gf(l[:,1],1.2,mode='nearest')],1.0)
    return l
LG=[];BR=[(ln(732439597),0),(ln(1205517774),1)]
for k,ids in enumerate(([732439598,732439597,1205517772],[732439600,1205517774,1205517773])):
    l=recale(join(ids));LG.append(l);print('luge',k,len(l),l[0].round(1),l[-1].round(1))
out=dict(luge=[l.round(2).tolist() for l in LG],pont=[[*b.mean(0).round(2).tolist(),k] for b,k in BR])
v=im.copy()
for l,c in zip(LG,((0,0,255),(255,0,0))):cv2.polylines(v,[np.round((l-[X0_,Z0_])*PP).astype(int)],False,c,2)
cv2.imwrite('ref/luge.jpg',v[400:2300,500:2300])
# sol : on efface les pistes de la photo, remplacées par les volumes
mk=np.zeros(im.shape[:2],np.uint8)
for l in LG:cv2.polylines(mk,[np.round((l-[X0_,Z0_])*PP).astype(int)],False,255,15)
p=cv2.inpaint(im,mk,5,cv2.INPAINT_TELEA);p=cv2.resize(p,(2048,2048),interpolation=cv2.INTER_AREA);cv2.imwrite(S+'e_gari.webp',p,[64,72])
a=ortho(-1420,-1130,-1130,-880,8);a=cv2.resize(a,(2048,1766),interpolation=cv2.INTER_AREA);cv2.imwrite(S+'e_accro.webp',a,[64,72])
out['tapis']=[ln(i).round(2).tolist() for i in(744174869,1035869265)]
# --- VTT
V=[]
for i,n,d in((710341703,'Tétra','easy'),(710341702,'Pinguiller','intermediate'),(710333797,'L’œil du Mélé','advanced'),(535227951,'La Giordy','expert')):
    l=ln(i);h=[zt(*l[0]),zt(*l[-1])]
    if h[0]<h[1]:l=l[::-1]
    l=res(l,3.0);l=np.c_[gf(l[:,0],.7,mode='nearest'),gf(l[:,1],.7,mode='nearest')];z=[zt(*q) for q in l];print(n,len(l)*3,'m',round(z[0]),'->',round(z[-1]),l[0].round(),l[-1].round());V.append(dict(n=n,d=d,l=l.round(1).tolist()))
out['vtt']=V
# --- sentiers balisés : relations recousues
def rel(i):
    seg=[ln(m['ref']) for m in RL[i]['members'] if m['type']=='way' and m['ref'] in WY];ch=[seg.pop(0)]
    while seg:
        e=ch[-1][-1];b=min(((np.hypot(*(s[0]-e)),k,0) for k,s in enumerate(seg)),default=None);c=min(((np.hypot(*(s[-1]-e)),k,1) for k,s in enumerate(seg)));b=min(b,c)
        s=seg.pop(b[1]);s=s[::-1] if b[2] else s
        if b[0]<3:ch[-1]=np.r_[ch[-1],s[1:]]
        else:
            f=ch[-1][0];m=min((np.hypot(*(s[k]-f)),k) for k in(0,-1))
            if m[0]<3:ch[-1]=np.r_[s if m[1]==-1 else s[::-1],ch[-1][1:]]
            else:ch.append(s)
    return ch
R=[]
for i,n in((11130819,'Sentier planétaire'),(8448395,'La Balade des Marmottes')):
    c=rel(i);c=sorted(c,key=lambda l:-len(res(l,5)));print(n,[round(float(np.hypot(*np.diff(l,axis=0).T).sum())) for l in c]);R.append(dict(n=n,l=[res(l,4.).round(1).tolist() for l in c if np.hypot(*np.diff(l,axis=0).T).sum()>60]))
out['rando']=R
# --- accrobranche : plateformes posées sur les grands arbres du relief laser
t=cv2.imread(S+'arbres.png',0);th=t.shape[0]//2;T=[]
for j in range(int((-1005+H2/2)/H2*8018)//4,int((-895+H2/2)/H2*8018)//4):
    for i in range(int((-1405+W2/2)/W2*9600)//4,int((-1225+W2/2)/W2*9600)//4):
        v=int(t[j,i])
        if v and (v&63)>=13:s=int(t[j+th,i]);T.append((round((i*4+(s>>2)+.5)/9600*W2-W2/2,2),round((j*4+(s&3)+.5)/8018*H2-H2/2,2),v&63,v>>6))
T=np.array(T);print('grands arbres',len(T),np.bincount(T[:,3].astype(int)))
rng=np.random.default_rng(4);used=set();CO=[]
def cours(start,n,dmin,dmax,head,seed):
    best=None
    for tr in range(4000):
        r=np.random.default_rng(seed*9999+tr);o=np.hypot(T[:,0]-start[0],T[:,1]-start[1]);cand=[k for k in np.argsort(o)[:9] if k not in used]
        if not cand:continue
        p=[cand[int(r.integers(min(4,len(cand))))]];h=head+r.normal(0,.35);turn=r.choice([-1,1])*2.2*math.pi/n*.62;ok=1
        for _ in range(n-1):
            c=T[p[-1]];d=T[:,:2]-c[:2];L=np.hypot(*d.T);a=np.arctan2(d[:,1],d[:,0]);da=np.abs((a-h+math.pi)%(2*math.pi)-math.pi);sc=np.where((L>dmin)&(L<dmax)&(da<.75),da+abs(L-(dmin+dmax)/2)*.05-T[:,2]*.01,9)
            for q in used|set(p):sc[q]=9
            k=int(sc.argmin())
            if sc[k]>8:ok=0;break
            h=a[k]+turn;p.append(k)
        if not ok:continue
        P=T[p,:2]
        # pas de croisement avec les parcours existants
        def cr(a,b,c,d):
            f=lambda p,q,r:(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return f(a,b,c)*f(a,b,d)<0 and f(c,d,a)*f(c,d,b)<0
        x=sum(cr(P[i],P[i+1],Q[j],Q[j+1]) for Q in[c for c in CO]+[P] for i in range(n-1) for j in range(len(Q)-1) if not(Q is P and abs(i-j)<2))
        s=x*10+np.hypot(*(P[-1]-start))*.05
        if best is None or s<best[0]:best=(s,p)
    return best
out['accro']=[]
for q,(n,d,k,h,a,b,st,hd) in enumerate((('Ouistiti','novice',6,1.4,5,10,(-1275,-986),2.6),('Tic & Tac','easy',7,3.2,6,12,(-1290,-978),1.6),('Koala','intermediate',8,5.2,7,14,(-1318,-990),2.2),('Grand Duc','advanced',9,7.6,8,17,(-1345,-985),2.0),('Dragon','expert',10,10.2,9,22,(-1368,-972),1.2))):
    s,p=cours(np.array(st,float),k,a,b,hd,q+1);used|=set(p);CO.append(T[p,:2]);print(n,round(s,1),T[p].astype(int).tolist());out['accro'].append(dict(n=n,d=d,h=h,a=[[float(u) for u in T[i]] for i in p]))
json.dump(out,open(S+'ete.json','w'),separators=(',',':'),ensure_ascii=False);import os;print(os.path.getsize(S+'ete.json')//1000,'Ko')
f=np.load('ign/far_o.npy');print(f.shape,f.dtype);f=f.astype(np.uint8) if f.dtype!=np.uint8 else f;cv2.imwrite(S+'e_loin.webp',cv2.cvtColor(f,cv2.COLOR_RGB2BGR),[64,70]);print({k:os.path.getsize(S+k)//1000 for k in('e_loin.webp','e_gari.webp','e_accro.webp')})
b=ortho(-1420,-1220,-1010,-890,6)
for c,o in zip(CO,((0,255,0),(255,100,0),(0,0,255),(255,255,255),(0,200,255))):cv2.polylines(b,[np.round((c-[-1420,-1010])*6).astype(int)],False,o,3)
cv2.imwrite('ref/accro.jpg',b)
