import sys
from fac import *
lo,la=map(float,sys.argv[1:3]);x,z=AP(lo,la);B=buildings();L=json.load(open('v8/site/d/launes.json'))
for d,i in sorted((float(np.hypot(*(q.mean(0)-[x,z]))),i) for i,(b,q) in enumerate(B))[:16]:
    q=B[i][1];l=L.get(str(i),{});print(i,round(d),'m',(q.mean(0)-[x,z]).round().tolist(),'relevé' if l.get('a') else 'inventé',l.get('m'),'A',l.get('A'))
A=json.load(open('osm/pano.json'));P={p['id']:p for p in loadposes()}
for d,k in sorted((math.dist(AP(*p['geometry']['coordinates'][:2]),(x,z)),k) for k,p in enumerate(A))[:14]:
    p=A[k];o=P.get(p['id']);print(p['id'],p['properties']['datetime'][:16],round(d),'m',('calée %.2f'%o['inl']) if o else 'non calée')
