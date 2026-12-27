from fac import *
import collections
P=loadposes();a=(6.9572,6.9742,44.0845,44.0940);S={s['id']:s for s in json.load(open('osm/sel.json'))}
In=lambda c:a[0]<c[0]<a[1] and a[2]<c[1]<a[3]
L=[p for p in P if In(S[p['id']]['c'])];tot=[s for s in S.values() if In(s['c'])];print('photos Launes',len(tot),'calées',len(L),sorted([round(p['inl'],2) for p in L])[::-1][:40])
B=buildings();x0,z1=AP(a[0],a[2]);x1,z0=AP(a[1],a[3]);n=[i for i,(b,q) in enumerate(B) if x0<q[0,0]<x1 and z0<q[0,1]<z1];print('bâtiments',len(n),'cadre',x0,x1,z0,z1)
al=[x for x in json.load(open('osm/pano.json')) if In(x['geometry']['coordinates'])];print(len(al),collections.Counter(x['properties']['datetime'][:10] for x in al))
for p in sorted(L,key=lambda p:-p['inl'])[:16]:print(p['id'][:8],p['t'][11:19],[round(v,5) for v in S[p['id']]['c']],round(p['inl'],2),round(math.degrees(p['yaw'])%360))
