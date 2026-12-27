import numpy as np, json, base64, math
from scipy.interpolate import RBFInterpolator
from scipy.spatial import cKDTree
D='/home/claude/w/d/';R=6378137
W0,S0,E0,N0=6.890,44.046,7.010,44.118
KX=111319.49*math.cos(math.radians(44.082));KY=111132
xy=lambda lo,la:((np.asarray(lo)-6.95)*KX,(np.asarray(la)-44.082)*KY)
def path(f,lons,lats):
    # le service IGN répartit les points à intervalles égaux en DEGRÉS, pas en mètres
    z=np.array(open(D+f).read().split(),float);lo=np.array(lons,float);la=np.array(lats,float);d=np.r_[0,np.cumsum(np.hypot(np.diff(lo),np.diff(la)))]
    t=np.linspace(0,d[-1],len(z));x,y=xy(np.interp(t,d,lo),np.interp(t,d,la));return np.c_[x,y,z]
LQ=([6.918,6.962,6.962,6.918,6.918,6.962,6.962,6.918],)
def lidar():
    o=[]
    for f,la in(('lidar1.txt',[44.094,44.094,44.091,44.091,44.088,44.088,44.085,44.085]),('lidar2.txt',[44.082,44.082,44.079,44.079,44.076,44.076,44.073,44.073])):
        lo=np.array(LQ[0]);la=np.array(la);d=np.r_[0,np.cumsum(np.hypot(np.diff(lo),np.diff(la)))];t=np.linspace(0,d[-1],144)
        for v,q in zip(open(D+f).read().split(),t):a,b=v.split('/');o.append((np.interp(q,d,lo),np.interp(q,d,la),float(a),float(b)))
    return np.array(o)
LID=lidar()
def zig(f,rows,a=6.89,b=7.01):
    lo=[];la=[]
    for i,r in enumerate(rows):lo+=[a,b] if i%2==0 else [b,a];la+=[r,r]
    return path(f,lo,la)
near=np.vstack([zig('r0.txt',[44.046,44.0485,44.051],6.893,7.012),zig('r1.txt',[44.0535,44.056,44.0585,44.061]),zig('r2.txt',[44.0635,44.066,44.0685,44.071]),zig('r3.txt',[44.0735,44.076,44.0785,44.081]),zig('r4.txt',[44.0835,44.086,44.0885,44.091]),zig('r5.txt',[44.0935,44.096,44.0985,44.101]),zig('r6.txt',[44.105,44.109,44.113,44.118])])
# contrôle de transcription : écart de chaque point à ses voisins des autres lignes
t=cKDTree(near[:,:2]);_,i=t.query(near[:,:2],9);res=near[:,2]-np.median(near[i[:,1:],2],1);print('écart max au voisinage',np.abs(res).max(),'médian',np.median(np.abs(res)))
lines=np.vstack([path('l0.txt',[6.924,6.9208,6.9375,6.9319,6.9377,6.9385,6.9457,6.9412],[44.0503,44.0604,44.0639,44.0531,44.0584,44.0641,44.0684,44.0749]),
 path('l1.txt',[6.9412,6.9559,6.9564,6.968,6.9717,6.9694,6.9801,6.9834],[44.0749,44.0807,44.0837,44.0756,44.0837,44.0871,44.0848,44.092]),
 path('l2.txt',[6.9412,6.9359,6.9313,6.9407,6.9352,6.9295,6.9264,6.9308],[44.0749,44.0803,44.083,44.0878,44.0909,44.0881,44.0919,44.0935])])
g0=RBFInterpolator(near[:,:2],near[:,2],neighbors=48,kernel='thin_plate_spline',smoothing=2);e=g0(lines[:,:2])-lines[:,2];print('grille seule vs profils : écart médian',np.median(np.abs(e)),'p95',np.percentile(np.abs(e),95))
A,B_=6.915,6.985
def z3(f,la,b=B_):return path(f,[A,b,b,A,A,b],[la[0],la[0],la[1],la[1],la[2],la[2]])
dense=np.vstack([z3('m0.txt',[44.05225,44.05475,44.05725]),z3('m1.txt',[44.05975,44.06225,44.06475]),z3('m2.txt',[44.06725,44.06975,44.07225]),z3('m3.txt',[44.07475,44.07725,44.07975]),z3('m4.txt',[44.08225,44.08475,44.08725]),z3('m5.txt',[44.08975,44.09225,44.09475],6.995)])
g1=RBFInterpolator(np.vstack([near,dense])[:,:2],np.vstack([near,dense])[:,2],neighbors=48,kernel='thin_plate_spline',smoothing=2);e=g1(lines[:,:2])-lines[:,2];print('avec grille dense : médian',np.median(np.abs(e)),'p95',np.percentile(np.abs(e),95))
def zz(f,a,b,la):return path(f,[a if i%2==0 else b for i in range(len(la))],la)
vil=np.vstack([zz('z0.txt',6.925,6.944,[44.0880,44.0884,44.0888,44.0892,44.0896,44.09,44.0904]),zz('z1.txt',6.925,6.944,[44.0904,44.0908,44.0912,44.0916,44.0920,44.0924,44.0928]),zz('z2.txt',6.925,6.944,[44.0928,44.0932,44.0936,44.0940,44.0944,44.0948,44.0952]),zz('z3.txt',6.925,6.944,[44.0952,44.0956,44.0960,44.0964,44.0968,44.0972,44.0976]),
 zz('z4.txt',6.984,6.993,[44.0928,44.0932,44.0936,44.0940,44.0944,44.0948,44.0952,44.0956]),zz('z5.txt',6.961,6.9735,[44.0870,44.0878,44.0886,44.0894,44.0902,44.0910,44.0918,44.0926])])
_x,_y=xy(LID[:,0],LID[:,1]);near=np.vstack([np.c_[_x,_y,LID[:,2]],vil,lines,dense,near])
AT={}
for l in open(D+'at.txt'):
    v=l.split();AT[(int(v[0]),int(v[1]))]=[None if q=='-' else q for q in v[2:]]
base=1000
pre=RBFInterpolator(near[:,:2],near[:,2],neighbors=40,kernel='thin_plate_spline',smoothing=2)
m_=lambda a,b:((int(a)/1e5-.05)*KX,(int(b)/1e5-.082)*KY)
extra=[];RAT=[];chk=[]
for fn in('v1.txt','v2.txt','v3.txt'):
    for l in open(D+fn):
        h,p=l.strip().split(';');q=[c.split() for c in p.split(',')];k=(int(q[0][0]),int(q[0][1]));a=AT.get(k)
        if a is None:a=next((AT[(k[0]+i,k[1]+j)] for i in(-1,0,1) for j in(-1,0,1) if (k[0]+i,k[1]+j) in AT),None)
        c=np.array([m_(*z) for z in q])
        if a and a[4]:
            s=1000+float(a[4]);g=pre(c);
            if a[2] and h and abs((float(a[3] or a[2])-float(a[4]))-float(h))>4:a=None
            else:
                chk.append(g.min()-s)
                if abs(g.min()-s)<9:extra.append([*c[g.argmin()],s])
        RAT.append((float(h),c,a))
chk=np.array(chk);print('sol des bâtiments : écart au relief avant calage, médian',round(np.median(np.abs(chk)),2),'p95',round(np.percentile(np.abs(chk),95),1),len(extra),'points')
near=np.vstack([np.array(extra),near])
_,u=np.unique(np.round(near[:,:2]/5),axis=0,return_index=True);near=near[u]
f=RBFInterpolator(near[:,:2],near[:,2],neighbors=36,kernel='thin_plate_spline',smoothing=1)
lat2m=lambda la:R*math.log(math.tan(math.pi/4+math.radians(la)/2));m2lat=lambda m:np.degrees(2*np.arctan(np.exp(m/R))-math.pi/2);m2lon=lambda m:m/111319.49079
X0,X1=W0*111319.49079,E0*111319.49079;Y0,Y1=lat2m(S0),lat2m(N0);k=math.cos(math.radians((S0+N0)/2))
NX=960;NY=round(NX*(Y1-Y0)/(X1-X0))
lon=m2lon(X0+(np.arange(NX)+.5)/NX*(X1-X0));lat=m2lat(Y1-(np.arange(NY)+.5)/NY*(Y1-Y0))
LO,LA=np.meshgrid(lon,lat);x,y=xy(LO,LA);Z=f(np.c_[x.ravel(),y.ravel()]).reshape(NY,NX)
print(NX,NY,Z.min(),Z.max())
def zat(lo,la):return float(f(np.c_[xy([lo],[la])])[0])
for n,lo,la,ref in[('Croix du Sapet',6.92952,44.08814,1821),('Tête du Sapet',6.93132,44.08304,1852),('Tête des Éguilles',6.941,44.07481,1884),('Barzès haut',6.92102,44.06055,None),('Barzès bas',6.9375,44.06386,None),('Raton a',6.93192,44.05307,None),('Raton b',6.93771,44.05837,None),('Dreccia a',6.93847,44.06408,None),('Dreccia b',6.94572,44.06836,None),('Eguilles bas',6.95594,44.08069,None),('Beuil',6.9885,44.0945,1450),('Pra Brulé',6.92378,44.05035,None)]:print(n,round(zat(lo,la)),ref)
# lointain
far=np.vstack([zig('f0.txt',[43.9,43.95,44.0,44.03],6.67,7.23),zig('f1.txt',[44.14,44.17,44.22,44.28],6.67,7.23)]);far=far[far[:,2]>0]
bx=np.abs(near[:,0]/ (KX*.06))>.93;by=np.abs(near[:,1]/(KY*.036))>.9
pts=np.vstack([far,near[bx|by],near[::9]]);_,u=np.unique(np.round(pts[:,:2]/40),axis=0,return_index=True);pts=pts[u]
F=RBFInterpolator(pts[:,:2],pts[:,2],neighbors=24,kernel='linear')
NF=352;FAR=22000;g=(np.arange(NF)+.5)*2*FAR/NF-FAR;GX,GY=np.meshgrid(g,-g);ZF=F(np.c_[GX.ravel(),GY.ravel()]).reshape(NF,NF)
from scipy.ndimage import zoom,gaussian_filter
rng=np.random.default_rng(3);n=np.zeros((NF,NF))
for c,a in[(11,1),(23,.65),(47,.42),(94,.26),(170,.14)]:
    q=zoom(rng.random((c+3,c+3))*2-1,(NF+12)/(c+3),order=3)[:NF,:NF];n+=a*(.5-np.abs(q))
d=np.maximum(np.abs(GX)-KX*.06,np.abs(GY)-KY*.036);ZF+=n*430*np.clip((d-600)/3000,0,1);ZF=np.clip(ZF,250,3100)
ex=np.clip(GX,-KX*.0598,KX*.0598);ey=np.clip(GY,-KY*.0358,KY*.0358);dd=np.hypot(GX-ex,GY-ey);mk=dd<2600
e=f(np.c_[ex[mk],ey[mk]]);bl=np.clip(1-dd[mk]/2600,0,1);bl=bl*bl*(3-2*bl);ZF[mk]=ZF[mk]*(1-bl)+(e+(ZF[mk]-F(np.c_[ex[mk],ey[mk]]))*.6*(1-bl))*bl
enc=lambda a:base64.b64encode(np.round(a*10).astype('<u2').tobytes()).decode()
# vecteurs
El=[];G=lambda p:[dict(lon=round(float(a),6),lat=round(float(b),6)) for a,b in p]
DIF={'0':'','1':'novice','2':'easy','3':'intermediate','4':'advanced','10':'freeride'};TY={'1':'downhill','2':'nordic','5':'hike'}
np_=0
for l in open(D+'p1.txt'):
    i,df,ty,n,c=l.strip().split('|');p=[tuple(map(float,q.split())) for q in c.split(',')]
    p=[(m2lon(a),float(m2lat(b))) for a,b in p]
    st=max(math.hypot((p[j][0]-p[j-1][0])*KX,(p[j][1]-p[j-1][1])*KY) for j in range(1,len(p)));
    if st>420:print('grand pas',n,i,round(st))
    El.append(dict(type='way',tags={'piste:type':TY[ty],'piste:difficulty':DIF[df],'name':n},geometry=G(p)));np_+=1
for l in open(D+'lifts.txt'):
    k,n,c=l.strip().split('|');El.append(dict(type='way',tags={'aerialway':k,'name':n},geometry=G([tuple(map(float,q.split(','))) for q in c.split()])))
pf=lambda s:float(s)/1e4
for n,lo,la,k in[('Valberg',6.9318,44.0952,'village'),('Beuil',6.9892,44.0945,'village'),('Les Launes',6.9690,44.0912,'village')]:El.append(dict(type='node',lon=lo,lat=la,tags=dict(place=k,name=n)))
for n,lo,la,e in[('Croix du Sapet',6.9293,44.0880,1821),('Tête du Sapet',6.9312,44.0830,1852),('Tête des Éguilles',6.9408,44.0747,1884)]:El.append(dict(type='node',lon=lo,lat=la,tags=dict(natural='peak',name=n,ele=str(e))))
from matplotlib.path import Path
B=[];rings=[]
def area(r):x,y=r[:,0],r[:,1];return abs(x@np.roll(y,-1)-y@np.roll(x,-1))/2
def add(h,q,a=None):
    q=np.array(q);A=area(q)
    if A<7:return
    c=q.mean(0);k=max(np.hypot(*(q-c).T))
    if k>75:print('contour suspect',h,q[:2],round(k));return
    for q2,c2,A2 in rings:
        if np.hypot(*(c-c2))<4 and .5<A/A2<2 or (np.hypot(*(c-c2))<20 and Path(q2).contains_point(c) and A<A2*1.05):return
    rings.append((q,c,A));ll=[[round(6.95+p[0]/KX,6),round(44.082+p[1]/KY,6)] for p in q];d=dict(r=ll+[ll[0]],h=h)
    if a:
        d['m']=a[1] or '';d['e']=int(a[0] or 0)
        for k_,i_ in(('f',2),('g',3),('s',4)):
            if a[i_]:d[k_]=round(1000+float(a[i_]),1)
    B.append(d)
m=lambda a,b:((int(a)/1e5-.05)*KX,(int(b)/1e5-.082)*KY)
L=sorted(RAT,key=lambda t:-area(t[1]))
for h,q,a in L:add(h,q,a)
print('avec caractéristiques',sum('s' in b for b in B),'faîtage',sum('f' in b for b in B))
print('contours réels',len(B))
print('pistes',np_,'bâtiments',len(B))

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
def load(fn,west):
    for l in open(D+fn):
        if ';' not in l:continue
        w,c=l.strip().split(';');p=[]
        for q in c.split(','):
            a,b=map(int,q.split());lo=(6.8+a/1e5 if a>=8000 else 6.9+a/1e5) if west else (7+a/1e5 if a<1000 else 6.9+a/1e5);la=44+b/1e5 if b>5000 else 44.1+b/1e5
            v=tuple(round(t,2) for t in AP(lo,la))
            if not p or p[-1]!=v:p.append(v)
        if len(p)<2:continue
        st=max(math.dist(p[i],p[i-1]) for i in range(1,len(p)))
        if st>130:print('pas suspect',w,c[:40],round(st))
        kk=(min(p[0],p[-1]),max(p[0],p[-1]),round(LineString(p).length/3))
        if kk in seen:continue
        seen.add(kk);raw.append((float(w),p))
load('rn.txt',0);load('rw.txt',1);nn=len(raw)
U_=unary_union([LineString(p).buffer(28) for w,p in raw])
for l in open(D+'roads.txt'):
    p=[]
    for q in l.strip().split(','):
        a,b=q.split();p.append(AP((7+int(a[1:])/1e4) if len(a)==5 else 6+int(a)/1e4,44+int(b)/1e4))
    r=LineString(p).difference(U_)
    for g in getattr(r,'geoms',[r]):
        if g.length>120:raw.append((6.,[tuple(round(t,2) for t in v) for v in g.coords]))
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
PX=np.array(PX);lo,la=INV(PX[:,0],PX[:,1]);z0_=f(np.c_[xy(lo,la)]);N_=len(PX);e_=np.array(edges);A_=sp.coo_matrix((np.ones(2*len(e_)),(np.r_[e_[:,0],e_[:,1]],np.r_[e_[:,1],e_[:,0]])),shape=(N_,N_)).tocsr();dg=np.maximum(np.asarray(A_.sum(1)).ravel(),1)
zr=z0_.copy();cb=cKDTree(np.array([AP(*v) for b in B for v in b['r']]));dn=cb.query(PX)[0];Ni=np.where(dn<22,50,np.where(np.array(PWid)>=5,420,160))
for _ in range(420):zr=np.where(_<Ni,zr*.5+.5*(A_@zr)/dg,zr)
zr=z0_+np.clip(zr-z0_,-2.6,2.6)
for _ in range(45):zr=zr*.5+.5*(A_@zr)/dg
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
# sol fin des villages : pas de 3,3 m, raccordé au relief général sur les bords
PA=[]
for a,b,c,d in[(6.9235,6.9452,44.0868,44.0984),(6.9826,6.9938,44.0920,44.0986),(6.9572,6.9742,44.0852,44.0934)]:
    I0,I1=[int(np.clip((v*111319.49079-X0)/(X1-X0)*NX-.5,1,NX-2)) for v in(a,b)];J0,J1=[int(np.clip((Y1-lat2m(v))/(Y1-Y0)*NY-.5,1,NY-2)) for v in(d,c)]
    n_x=(I1-I0)*3+1;n_y=(J1-J0)*3+1;gi=I0+np.arange(n_x)/3;gj=J0+np.arange(n_y)/3
    lo_=m2lon(X0+(gi+.5)/NX*(X1-X0));la_=m2lat(Y1-(gj+.5)/NY*(Y1-Y0));A1,A2=np.meshgrid(lo_,la_);px,py=xy(A1,A2);z=f(np.c_[px.ravel(),py.ravel()]).reshape(n_y,n_x)
    from scipy.ndimage import map_coordinates
    GI,GJ=np.meshgrid(gi,gj);bz=map_coordinates(Z,[GJ,GI],order=1);ed=np.minimum(np.minimum(np.arange(n_x),n_x-1-np.arange(n_x))[None,:],np.minimum(np.arange(n_y),n_y-1-np.arange(n_y))[:,None]);w=np.clip(ed/9,0,1);w=w*w*(3-2*w);z=bz*(1-w)+z*w
    PA.append(dict(i=I0,j=J0,w=n_x,h=n_y,z=enc(z)));print('sol fin',n_x,n_y)
o=dict(rd=RD,rn=RN,pa=PA,nx=NX,ny=NY,nf=NF,dem=enc(Z),far=enc(ZF),osm=El,bat=B)
o['fo']=json.load(open('/home/claude/w/v8/forest.json'))
open('/home/claude/w/v8/data.json','w').write(json.dumps(o,separators=(',',':'),ensure_ascii=False));np.save('/home/claude/w/v8/z.npy',Z)
