import json,math,subprocess,os,numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.spatial import cKDTree
F=json.load(open('/home/claude/w/osm/pano.json'));V=json.load(open('/home/claude/w/ign/vec.json'))['bat']
KX=111319.49*math.cos(math.radians(44.082));KY=111132
B=[]
for b in V:
    r=np.array(b['r'])*[KX,KY]
    for p,q in zip(r,r[1:]):
        n=max(1,int(np.hypot(*(q-p))/4));B+=[p+(q-p)*i/n for i in range(n)]
t=cKDTree(np.array(B));boxes=[(6.915,6.952,44.084,44.106),(6.978,6.999,44.088,44.102),(6.952,6.980,44.082,44.0955)]
S=[]
for x in F:
    c=x['geometry']['coordinates'];n=len(t.query_ball_point([c[0]*KX,c[1]*KY],32))
    if n>=3 and any(a<=c[0]<=b and d<=c[1]<=e for a,b,d,e in boxes):S.append(x)
import collections;print(len(S),collections.Counter(x['properties']['datetime'][:10] for x in S))
def go(x):
    f=f"/home/claude/w/pan/{x['id']}.jpg"
    for k in range(4):
        if os.path.exists(f) and os.path.getsize(f)>40000:return 1
        subprocess.run(['curl','-sSL','-m','60','-o',f,x['assets']['sd']['href']],capture_output=True)
    return 0
with ThreadPoolExecutor(5) as p:print(sum(p.map(go,S)),'téléchargés')
json.dump([dict(id=x['id'],c=x['geometry']['coordinates'][:2],az=x['properties']['view:azimuth'],t=x['properties']['datetime'],col=x['collection']) for x in S],open('/home/claude/w/osm/sel.json','w'))
