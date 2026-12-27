from pose import *
O=[o for o in json.load(open('/home/claude/w/osm/pose2.json')) if 'res' in o];G=[o for o in O if o['res']<1.4];print(len(O),len(G))
def slope(o,L=3):
    h=o['yaw']+np.pi;p=lambda s,t:(int((o['X']+W2/2+s*math.sin(h)+t*math.cos(h))/M),int((o['Z']+H2/2-s*math.cos(h)+t*math.sin(h))/M));z=lambda s,t:float(MNT[p(s,t)[1],p(s,t)[0]]);return math.degrees(math.atan2(z(L,0)-z(-L,0),2*L)),math.degrees(math.atan2(z(0,1.5)-z(0,-1.5),3))
a=np.array([slope(o)+(o['pt']/rad,o['rl']/rad,o['d'][3],o['d'][2]) for o in G]);print(np.corrcoef(a.T).round(2));print(np.polyfit(a[:,0],a[:,2],1),np.polyfit(a[:,1],a[:,3],1),np.percentile(a[:,4],[10,50,90]),np.percentile(a[:,5],[10,50,90]))
r=a[:,2]-np.polyval(np.polyfit(a[:,0],a[:,2],1),a[:,0]);print('résidu',np.percentile(np.abs(r),[50,80]))
S={s['id']:s for s in json.load(open('/home/claude/w/osm/sel.json'))}
al=[];
for o in G:
    h=S[o['id']]['az']*rad;al.append((o['t'],round(o['d'][0]*math.sin(h)-o['d'][1]*math.cos(h),1),round(o['d'][0]*math.cos(h)+o['d'][1]*math.sin(h),1),round(o['d'][3],1),round(o['res'],2)))
al.sort();print(*al[:60],sep='\n')
J=json.load(open('/home/claude/w/v8/site/d/plan.json'))
from scipy.spatial import cKDTree
P=np.array([(r[i]/10,r[i+1]/10) for r in J['rd'] for i in range(2,len(r),4)]);
Q=[]
for r in J['rd']:
    a=np.array(r[2:]).reshape(-1,4)[:,:2]/10
    for u,v in zip(a,a[1:]):n=max(1,int(np.hypot(*(v-u))));Q+=[u+(v-u)*k/n for k in range(n)]
t=cKDTree(np.array(Q))
gps=lambda o:((mx(S[o['id']]['c'][0])-X0)*K-W2/2,(Y1-my(S[o['id']]['c'][1]))*K-H2/2)
print('GPS → axe',np.percentile(t.query([gps(o) for o in G])[0],[25,50,75]).round(1),'corrigé → axe',np.percentile(t.query([(o['X'],o['Z']) for o in G])[0],[25,50,75]).round(1));print('GPS tous',np.percentile(t.query([gps(o) for o in O])[0],[25,50,75]).round(1))
seq=sorted([s for s in S.values() if s['t'][:10]=='2026-07-15'],key=lambda s:s['t'])
for a,b in list(zip(seq,seq[1:]))[200:215]:
    p=[(mx(q['c'][0])*K,my(q['c'][1])*K) for q in(a,b)];print(a['t'][11:19],round(math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),1),'m cap trajet',round(math.degrees(math.atan2(p[1][0]-p[0][0],p[1][1]-p[0][1]))%360),'az',a['az'])
