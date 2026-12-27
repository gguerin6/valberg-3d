# itinéraires moto : D28 et D30 recalées sur l'axe IGN, et circuit de cross
import json,sys,numpy as np,cv2;sys.path.insert(0,'/home/claude/w')
from fac import AP,MNT,M,W2,H2
from scipy.ndimage import gaussian_filter1d as gf
from scipy.spatial import cKDTree
S='/home/claude/w/v8/site/d/';E=json.load(open('osm/ete.json'))['elements'];J=json.load(open(S+'plan.json'))
P=[]
for a in J['rd']:
    q=np.array([[a[i]/10,a[i+1]/10,a[i+2]/100,a[i+3]/100] for i in range(2,len(a),4)])
    for u,v in zip(q[:-1],q[1:]):n=max(1,int(np.hypot(*(v-u)[:2])/1.0));P+=[u+(v-u)*k/n for k in range(n)]
P=np.array(P);T=cKDTree(P[:,:2]);inb=lambda p:abs(p[0])<W2/2-90 and abs(p[1])<H2/2-90
def itin(dep,arr):
    import heapq
    G={};key=lambda p:(round(p[0],1),round(p[1],1));PO=dict(secondary=1,tertiary=1.6,primary=1,unclassified=2.6,residential=3)
    for e in E:
        t=e.get('tags',{});h=t.get('highway')
        if e['type']=='way' and h in PO:
            l=[key(AP(p['lon'],p['lat'])) for p in e['geometry']];w=PO[h]*(1 if t.get('ref','').startswith('D') or t.get('junction') else 1.5)
            for a,b in zip(l[:-1],l[1:]):d=np.hypot(a[0]-b[0],a[1]-b[1])*w;G.setdefault(a,[]).append((b,d));G.setdefault(b,[]).append((a,d))
    N=[k for k in G if inb(k)];pr=lambda c:min(N,key=lambda k:np.hypot(k[0]-c[0],k[1]-c[1]));s,e=pr(dep),pr(arr);D={s:(0,None)};H=[(0,s)]
    while H:
        d,k=heapq.heappop(H)
        if d>D[k][0]:continue
        for q,w in G[k]:
            if inb(q) and d+w<D.get(q,(1e9,))[0]:D[q]=(d+w,k);heapq.heappush(H,(d+w,q))
    o=[]
    while e:o.append(e);e=D[e][1]
    return np.array(o[::-1])
def res(l,st):
    d=np.r_[0,np.cumsum(np.hypot(*np.diff(l[:,:2],axis=0).T))];n=int(d[-1]/st)+1;s=np.linspace(0,d[-1],n);return np.column_stack([np.interp(s,d,l[:,k]) for k in range(l.shape[1])])
def cale(l):
    l=res(l,2.);d,i=T.query(l,k=1);print('ecart OSM/IGN',d.mean().round(2),np.percentile(d,98).round(1),d.max().round(1));q=P[i].copy();bad=d>9;q[bad,:2]=l[bad];
    for k in range(4):q[:,k]=np.interp(np.arange(len(q)),np.arange(len(q))[~bad],q[~bad,k]) if k>1 else q[:,k]
    for k,s in((0,1.6),(1,1.6),(2,3),(3,4)):q[:,k]=gf(q[:,k],s,mode='nearest')
    return res(q,3.)
out={}
D28=itin((-3850,-480),(3100,2700));D30=itin((2900,-1560),(4700,-2100))
for n,l in(('D28',D28),('D30',D30)):
    q=cale(l);L=np.hypot(*np.diff(q[:,:2],axis=0).T).sum();print(n,round(L),'m',q[0].round(),q[-1].round(),'alt',q[:,2].min().round(),q[:,2].max().round(),'largeur',(2*q[:,3]).mean().round(1));out[n]=q
if out['D30'][0,2]>out['D30'][-1,2]:out['D30']=out['D30'][::-1]
R={k:dict(l=v.round(2).tolist()) for k,v in out.items()}
# circuit
pts=[(1474,-486),(1474,-520),(1474,-560),(1474,-600),(1474,-640),(1474,-680),(1470,-694),(1462,-699),(1454,-694),(1450,-682),(1450,-650),(1450,-600),(1450,-550),(1450,-520),(1447,-508),(1438,-503),(1429,-508),(1426,-520),(1426,-560),(1426,-610),(1426,-645),(1421,-660),(1408,-668),(1390,-670),(1350,-670),(1310,-670),(1293,-667),(1285,-655),(1291,-643),(1306,-638),(1340,-637),(1375,-637),(1392,-633),(1400,-622),(1402,-606),(1402,-560),(1402,-510),(1404,-492),(1413,-481),(1430,-477),(1450,-475),(1465,-476)]
q=np.array(pts+pts[:1],float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]
from scipy.interpolate import CubicSpline
cs=CubicSpline(d,q,bc_type='periodic');n=int(d[-1]/1.5);s=np.linspace(0,d[-1],n,endpoint=False);q=cs(s);q[:,0]=gf(q[:,0],2.5,mode='wrap');q[:,1]=gf(q[:,1],2.5,mode='wrap');q=np.vstack([q,q[:1]]);q=res(q,1.5)
z=cv2.remap(MNT.astype(np.float32),((q[:,0]+W2/2)/M-.5).astype(np.float32)[None],((q[:,1]+H2/2)/M-.5).astype(np.float32)[None],1)[0];print('circuit',len(q)*1.5,'m, alt',z.min(),z.max());R['cross']=q.round(2).tolist()
json.dump(R,open(S+'route.json','w'),separators=(',',':'));import os;print(os.path.getsize(S+'route.json')//1000,'Ko')
im=np.full((800,960,3),255,np.uint8)
for n,c in(('D28',(200,60,0)),('D30',(0,0,220))):cv2.polylines(im,[np.round((out[n][:,:2]+[W2/2,H2/2])/10).astype(int)],False,c,2)
cv2.imwrite('ref/routes.jpg',im)
