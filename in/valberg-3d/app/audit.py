import json,math,numpy as np
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
from shapely import STRtree
exec(open('mk.py').read().split("near=np.vstack([zig(")[0])
J=json.load(open('data.json'))
m=lambda lo,la:((lo-6.95)*KX,(la-44.082)*KY)
runs=[];lifts=[]
for e in J['osm']:
    t=e.get('tags',{})
    if t.get('piste:type')=='downhill':runs.append((t['name'],LineString([m(g['lon'],g['lat']) for g in e['geometry']])))
    if 'aerialway' in t:lifts.append((t['aerialway'],t['name'],LineString([m(g['lon'],g['lat']) for g in e['geometry']])))
B=[Polygon([m(*v) for v in b['r']]).buffer(0) for b in J['bat']]
p=[Point(*m(a,b)) for a,b in LID[:,:2]];h=LID[:,3]
R=unary_union([r.buffer(8) for _,r in runs]);U=unary_union(B)
on=[i for i,q in enumerate(p) if R.contains(q)];print('LiDAR sur une piste (±8 m):',len(on),'dont >=3 m de haut:',[(LID[i,0].round(5),LID[i,1],h[i]) for i in on if h[i]>=3])
ib=[i for i,q in enumerate(p) if U.contains(q)];print('LiDAR dans un bâtiment:',len(ib),'hauteurs',[h[i] for i in ib])
# routes
k_=math.cos(math.radians((S0+N0)/2));X0,X1=W0*111319.49079,E0*111319.49079;lm=lambda la:R_*math.log(math.tan(math.pi/4+math.radians(la)/2));R_=6378137;Y0,Y1=lm(S0),lm(N0);cx,cy=(X0+X1)/2,(Y0+Y1)/2
def ll(x,z):return m((x/k_+cx)/111319.49079,math.degrees(2*math.atan(math.exp((-z/k_+cy)/R_))-math.pi/2))
rd=[];bufs=[]
for r in J['rd']:
    q=[(ll(r[i]/10,r[i+1]/10),r[i+3]/100) for i in range(2,len(r),4)];rd.append(LineString([a for a,_ in q]));bufs+=[LineString([q[i][0],q[i+1][0]]).buffer(min(q[i][1],q[i+1][1])) for i in range(len(q)-1)]
RU=unary_union(bufs);on=[i for i,q in enumerate(p) if RU.contains(q)];print('LiDAR sur chaussée:',len(on),[h[i] for i in on])
print('bâtiments mordant sur la chaussée >2 m² :',sum(b.intersection(RU).area>2 for b in B),'sur',len(B),'surface',round(sum(b.intersection(RU).area for b in B)))
# fidélité axe lissé / sommets IGN d'origine
raw=[]
for fn,w in(('rn.txt',0),('rw.txt',1)):
    for l in open(D+fn):
        for q in l.strip().split(';')[1].split(','):
            a,b=map(int,q.split());raw.append(Point(*m((6.8+a/1e5 if a>=8000 else 6.9+a/1e5) if w else (7+a/1e5 if a<1000 else 6.9+a/1e5),44+b/1e5 if b>5000 else 44.1+b/1e5)))
T=STRtree(rd);d=T.query_nearest(raw,return_distance=True)[1];print('sommets IGN → axe affiché : médian',np.median(d).round(2),'p99',np.percentile(d,99).round(2),'max',d.max().round(1),'>3 m:',(d>3).sum())
# pistes OSM contre remontées IGN : départ/arrivée
Rl=unary_union([r for _,r in runs])
for k,n,l in lifts:print(k,n,'bas/haut → piste la plus proche',round(Rl.distance(Point(l.coords[0]))),round(Rl.distance(Point(l.coords[-1]))),'croise bâtiments',sum(l.crosses(b) for b in B))
z=[Polygon]
print('---- forêt')
Z=np.load('z.npy');NY,NX=Z.shape
from scipy.ndimage import map_coordinates
def zg(lo,la):
    i=(np.asarray(lo)*111319.49079-X0)/(X1-X0)*NX-.5;j=(Y1-np.array([lm(a) for a in np.atleast_1d(la)]))/(Y1-Y0)*NY-.5;return map_coordinates(Z,[j,i],order=1,mode='nearest')
h3=np.array(open(D+'lidar3.txt').read().split(),float);lo3=6.925+np.arange(len(h3))*.019/149
lo=np.r_[LID[:,0],lo3];la=np.r_[LID[:,1],np.full(len(lo3),44.0896)];hh=np.r_[LID[:,3],h3]
q=[Point(*m(a,b)) for a,b in zip(lo,la)];clear=unary_union([U.buffer(3),RU.buffer(3),R])
ok=np.array([not clear.contains(a) for a in q])&(hh>=0);lo,la,hh=lo[ok],la[ok],hh[ok];y=(hh>=3).astype(float)
print('mesures hors pistes/routes/bâtiments',len(y),'boisées',y.mean().round(2),'haut. médiane arbres',np.median(hh[hh>=3]),'p90',np.percentile(hh[hh>=3],90))
dx=30/KX;dz=30/KY;e0=zg(lo,la);gx=(zg(lo+dx,la)-zg(lo-dx,la))/60;gz=(zg(lo,la-dz)-zg(lo,la+dz))/60;sl=np.hypot(gx,gz);no=gz/(sl+.12)
def hs(x,y):
    s=np.sin(x*127.1+y*311.7)*43758.5453;return s-np.floor(s)
def vn(x,y):
    i=np.floor(x);j=np.floor(y);u=x-i;v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return (hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v
AX=np.array([((a*111319.49079-cx)*k_,-(lm(b)-cy)*k_) for a,b in zip(lo,la)]);x,z=AX.T
n=vn(x/330,z/330)*.5+vn(x/110,z/110)*.3+vn(x/38,z/38)*.2
v=n+no*.27+np.minimum(.12,sl*.25)-np.maximum(0,(e0-1930)/420)-np.maximum(0,(sl-1)*.8)
print('ancienne règle : exact',((v>.435)==(y>0)).mean().round(3),'part boisée',(v>.435).mean().round(2))
F=np.c_[np.ones(len(y)),no,sl,(e0-1650)/150,((e0-1650)/150)**2]
def fit(F,y):
    w=np.zeros(F.shape[1])
    for _ in range(60):
        p_=1/(1+np.exp(-F@w));H=(F*(p_*(1-p_))[:,None]).T@F+np.eye(len(w))*.5;w+=np.linalg.solve(H,F.T@(y-p_)-.5*w)
    return w
d=np.hypot(x[:,None]-x,z[:,None]-z)
for name,sig in(('régression seule',0),('+ voisinage 60 m',60),('+ 90 m',90),('+ 140 m',140)):
  for gap in(1,90):
    c=0;pp=[]
    for i in range(len(y)):
        t=d[i]>=gap
        w=fit(F[t],y[t]) if gap==90 or i%20==0 else w
        s=F[i]@w
        if sig:
            k=np.exp(-d[i][t]**2/2/sig**2);s+=((2*y[t]-1)*k).sum()/(k.sum()+.35)*2.2
        c+=(s>0)==(y[i]>0)
    print(name,'points à plus de',gap,'m : exact',round(c/len(y),3))
print('coef',fit(F,y).round(3))
json.dump([[round(float(a),1),round(float(b),1),int(c)] for a,b,c in zip(x,z,hh)],open('forest.json','w'),separators=(',',':'))
