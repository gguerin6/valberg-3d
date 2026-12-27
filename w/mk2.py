import numpy as np,json,math,cv2
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
R=6378137;W0,S0,E0,N0=6.890,44.046,7.010,44.118
lat2m=lambda la:R*math.log(math.tan(math.pi/4+math.radians(la)/2));m2lat=lambda m:np.degrees(2*np.arctan(np.exp(m/R))-math.pi/2);m2lon=lambda m:m/111319.49079
X0,X1=W0*111319.49079,E0*111319.49079;Y0,Y1=lat2m(S0),lat2m(N0)
MZ=cv2.GaussianBlur(np.load('/home/claude/w/ign/MNT.npy'),(0,0),1)
V=json.load(open('/home/claude/w/ign/vec.json'));B=V['bat']
def ZS(p):
    w=(X1-X0)*k_;h=(Y1-Y0)*k_;return map_coordinates(MZ,[(p[:,1]+h/2)/h*8018-.5,(p[:,0]+w/2)/w*9600-.5],order=1,mode='nearest').astype(float)
# ---- réseau routier : axes, largeurs IGN ; altitude lissée le long de la route
from collections import defaultdict
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
from shapely import STRtree
import scipy.sparse as sp
CXm,CYm=(X0+X1)/2,(Y0+Y1)/2
def AP(lo,la):return ((lo*111319.49079-CXm)*k_,-(lat2m(la)-CYm)*k_)
k_=math.cos(math.radians((S0+N0)/2))
def INV(x,z):return m2lon(np.asarray(x)/k_+CXm),m2lat(-np.asarray(z)/k_+CYm)
raw=[];seen=set()
BR=[]
for f_ in json.load(open('/home/claude/w/ign/troncon_de_route.json'))['features']:
    p_=f_['properties'];n_=p_['nature']
    if not(n_.startswith('Route à') or n_=='Rond-point') or p_['etat_de_l_objet']!='En service' or p_['fictif']:continue
    w=p_['largeur_de_chaussee'] or 3.5
    if n_=='Route à 2 chaussées':w=max(w,4)
    p=[]
    for c in f_['geometry']['coordinates']:
        v=tuple(round(t,2) for t in AP(c[0],c[1]))
        if not p or p[-1]!=v:p.append(v)
    if len(p)<2:continue
    if p_['position_par_rapport_au_sol'] not in('0',None):BR.append(LineString(p).buffer(4))
    raw.append((float(w),p))
# largeur mesurée sur l'infrarouge : distance au bord végétalisé de chaque côté
_i=np.load('/home/claude/w/ign/irc.npy',mmap_mode='r');_a=_i[...,2].astype(np.float32);_b=_i[...,1].astype(np.float32);nd_=cv2.GaussianBlur((_a-_b)/(_a+_b+1),(0,0),.8);del _a,_b
bmk=np.load('/home/claude/w/ign/bm.npy',mmap_mode='r');chg=[];r2=[];WW=(X1-X0)*k_;HHh=(Y1-Y0)*k_
for w,p in raw:
    ls=LineString(p);S=[]
    for d in np.arange(2,max(2.1,ls.length-1),4):
        a=ls.interpolate(d);b=ls.interpolate(min(ls.length,d+1));c=ls.interpolate(max(0,d-1));dx,dz=b.x-c.x,b.y-c.y;L=math.hypot(dx,dz) or 1;t=0
        for s in(-1,1):
            e=0
            for q in np.arange(.5,6.1,.5):
                i=int((a.x-dz/L*q*s+WW/2)/WW*9600);j=int((a.y+dx/L*q*s+HHh/2)/HHh*8018)
                if not(0<=i<9600 and 0<=j<8018) or nd_[j,i]>.045 or bmk[j,i]:break
                e=q
            t+=e
        S.append(t+.3)
    v=float(np.percentile(S,35)) if len(S)>2 else 0;n=min(9.,max(w,v*.93)) if v else w;chg.append(n-w);r2.append((round(n*2)/2,p))
raw=r2;print('largeur mesurée : +',np.round(np.percentile(chg,[25,50,75,90]),1),'m')
nn=len(raw);print('ouvrages (ponts, tunnels)',len(BR))
HW,HH=(X1-X0)*k_/2,(Y1-Y0)*k_/2
raw=[(w,p) for w,p in raw if all(abs(x)<HW-14 and abs(z)<HH-14 for x,z in p) or 0] + [(w,[v for v in p if abs(v[0])<HW-14 and abs(v[1])<HH-14]) for w,p in raw if not all(abs(x)<HW-14 and abs(z)<HH-14 for x,z in p)]
raw=[(w,p) for w,p in raw if len(p)>1]
# sommets communs à 1,3 m près : même point
K={};
def snap(v):
    g=(round(v[0]/1.4),round(v[1]/1.4))
    for i in(0,-1,1):
        for j in(0,-1,1):
            q=K.get((g[0]+i,g[1]+j))
            if q and math.dist(q,v)<1.35:return q
    K[g]=v;return v
R2=[]
for w,p in raw:
    q=[]
    for v in p:
        v=snap(v)
        if not q or q[-1]!=v:q.append(v)
    if len(q)>1:R2.append((w,q))
# double emploi : tronçon entièrement posé sur un autre
deg=defaultdict(int);ed=set();E_=[]
for w,p in R2:
    cur=[p[0]]
    for a,b in zip(p,p[1:]):
        e=(min(a,b),max(a,b))
        if e in ed:
            if len(cur)>1:E_.append((w,cur))
            cur=[b];continue
        ed.add(e);deg[a]+=1;deg[b]+=1;cur.append(b)
    if len(cur)>1:E_.append((w,cur))
S_=[]
for w,p in E_:
    cur=[p[0]]
    for i,v in enumerate(p[1:],1):
        cur.append(v)
        if deg[v]!=2 or i==len(p)-1:S_.append((w,cur));cur=[v]
inc=defaultdict(list)
for i,(w,p) in enumerate(S_):inc[p[0]].append((i,0));inc[p[-1]].append((i,1))
mate={}
def ang(i,e):
    p=S_[i][1];a,b=(p[0],p[min(2,len(p)-1)]) if e==0 else (p[-1],p[max(-3,-len(p))]);return math.atan2(b[1]-a[1],b[0]-a[0])
for v,l in inc.items():
    c=[]
    for x in range(len(l)):
        for y_ in range(x+1,len(l)):
            d=abs((ang(*l[x])-ang(*l[y_])+math.pi)%(2*math.pi)-math.pi);dv=180-math.degrees(d)
            if l[x][0]!=l[y_][0]:c.append((dv+9*abs(S_[l[x][0]][0]-S_[l[y_][0]][0]),dv,l[x],l[y_]))
    for sc_,dv,x,y_ in sorted(c):
        if x in mate or y_ in mate or (dv>50 and len(l)>2):continue
        mate[x]=y_;mate[y_]=x
used=set();CH=[]
def trace(i,e):
    out=[]
    while i not in used:
        used.add(i);w,p=S_[i];p=p if e==0 else p[::-1];out+=[(v,w) for v in (p if not out else p[1:])]
        n_=mate.get((i,1-e))
        if not n_:break
        i,e=n_
    return out
for i in range(len(S_)):
    for e in(0,1):
        if i not in used and (i,e) not in mate:CH.append(trace(i,e))
for i in range(len(S_)):
    if i not in used:CH.append(trace(i,0))
# courbe passant par tous les sommets (Catmull-Rom centripète), pas de 2,5 m
ids={};PX=[];PWid=[];paths=[];edges=[]
def pid(v,w,key=None):
    if key is not None and key in ids:return ids[key]
    PX.append(v);PWid.append(w)
    if key is not None:ids[key]=len(PX)-1
    return len(PX)-1
for c in CH:
    P_=np.array([v for v,w in c]);Wd=[w for v,w in c];n=len(P_);idx=[pid(c[0][0],Wd[0],c[0][0])]
    for i in range(n-1):
        p1,p2=P_[i],P_[i+1];p0=P_[i-1] if i else 2*p1-p2;p3=P_[i+2] if i+2<n else 2*p2-p1
        L_=np.hypot(*(p2-p1));m_n=max(1,int(round(L_/2.5)));t0=0;t1=t0+max(np.hypot(*(p1-p0)),1e-3)**.5;t2=t1+L_**.5;t3=t2+max(np.hypot(*(p3-p2)),1e-3)**.5
        for j in range(1,m_n):
            t=t1+(t2-t1)*j/m_n;A1_=(t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1;A2_=(t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2;A3_=(t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
            B1=(t2-t)/(t2-t0)*A1_+(t-t0)/(t2-t0)*A2_;B2=(t3-t)/(t3-t1)*A2_+(t-t1)/(t3-t1)*A3_;v=(t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2;idx.append(pid(tuple(v),Wd[i+1]))
        idx.append(pid(c[i+1][0],Wd[i+1],c[i+1][0]))
    paths.append(idx);edges+=list(zip(idx,idx[1:]))
PX=np.array(PX);lo,la=INV(PX[:,0],PX[:,1]);z0_=ZS(PX);N_=len(PX);e_=np.array(edges);A_=sp.coo_matrix((np.ones(2*len(e_)),(np.r_[e_[:,0],e_[:,1]],np.r_[e_[:,1],e_[:,0]])),shape=(N_,N_)).tocsr();dg=np.maximum(np.asarray(A_.sum(1)).ravel(),1)
fr=np.zeros(N_,bool)
if BR:
    U_=unary_union(BR);fr=np.array([U_.contains(Point(v)) for v in PX])
zr=z0_.copy()
for _ in range(3000):
    if not fr.any():break
    zr[fr]=(A_@zr)[fr]/dg[fr]
z1=zr.copy()
for _ in range(60):zr=zr*.5+.5*(A_@zr)/dg
zr=z1+np.clip(zr-z1,-.5,.5)
for _ in range(8):zr=zr*.5+.5*(A_@zr)/dg
hw=np.array(PWid)/2
for _ in range(10):hw=hw*.5+.5*(A_@hw)/dg
# la chaussée se resserre là où une façade avance sur la rue
bp=[Polygon([AP(*v) for v in b['r']]).buffer(0) for b in B];tr=STRtree(bp);nr=0
for i in range(N_):
    q=Point(PX[i]);j=tr.query_nearest(q,max_distance=4.5)
    if len(j):
        d=bp[j[0]].distance(q)
        if d-.35<hw[i]:hw[i]=max(1.35,d-.35);nr+=1
for _ in range(3):hw=np.minimum(hw,hw*.5+.5*(A_@hw)/dg)
gr=[abs(zr[a]-zr[b])/max(np.hypot(*(PX[a]-PX[b])),.5) for a,b in edges]
print('routes',nn,'tronçons IGN →',len(paths),'voies continues',round(sum(np.hypot(*(PX[a]-PX[b])) for a,b in edges)/1000,1),'km ; déblai/remblai médian',round(np.median(np.abs(zr-z0_)),2),'p99',round(np.percentile(np.abs(zr-z0_),99),1),'pente p50/p95/max',np.round(np.percentile(gr,[50,95,100]),2),'resserrés',nr)
nd={ids[v]:1 for v,d in deg.items() if d>2 and v in ids}
RD=[]
for p in paths:
    keep=[0];acc=0
    for i in range(1,len(p)-1):
        a,b,c=PX[p[keep[-1]]],PX[p[i]],PX[p[i+1]];acc=np.hypot(*(b-a));cr=abs((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/max(np.hypot(*(c-a)),.1)
        if cr>.10 or acc>6.4 or p[i] in nd:keep.append(i)
    keep.append(len(p)-1);q=[p[i] for i in keep]
    RD.append([int(p[0] in nd),int(p[-1] in nd)]+[int(round(v)) for i in q for v in(PX[i][0]*10,PX[i][1]*10,zr[i]*100,hw[i]*100)])
RN=[[round(float(PX[i][0]),1),round(float(PX[i][1]),1)] for i in nd]
print('points envoyés',sum((len(r)-2)//4 for r in RD),'carrefours',len(RN))
ok=[];nok=[]
for p in V['park']: # planéité : un parking à plusieurs niveaux n'est pas aplani
    q=np.array([AP(*c) for c in p]);g=Polygon(q).buffer(0);a=q.min(0);b=q.max(0)
    if g.area<200 or not(abs(q[:,0])<HW-60).all() or not(abs(q[:,1])<HH-60).all():continue
    X_,Y_=np.meshgrid(np.linspace(a[0],b[0],30),np.linspace(a[1],b[1],30));s_=np.array([v for v in np.c_[X_.ravel(),Y_.ravel()] if g.contains(Point(v))]);z_=ZS(s_);A3=np.c_[s_-s_.mean(0),np.ones(len(s_))];e=np.abs(z_-A3@np.linalg.lstsq(A3,z_,rcond=None)[0]);r95=np.percentile(e,95)
    print('parking',[round(v,4) for v in p[0]],round(g.area),'m² écart au plan',round(r95,2))
    (ok if r95<1.25 else nok).append(p)
V['park']=ok;V['park2']=nok;print('parkings plans',len(ok))
o=dict(rd=RD,rn=RN,nx=960,ny=802,nf=512,**V,osm=json.load(open('/home/claude/w/v8/data.json'))['osm'])
json.dump(o,open('/home/claude/w/v8/site/d/plan.json','w'),separators=(',',':'),ensure_ascii=False)
import os;print(os.path.getsize('/home/claude/w/v8/site/d/plan.json')//1000,'Ko')
