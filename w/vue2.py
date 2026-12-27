from vue import *
x,z=AP(6.968757,44.091079);L=[]
for p in P.values():
    d=(p['X']-x,p['Z']-z)
    if -70<d[0]<110 and -45<d[1]<45 and os.path.exists(f"hd/{p['id']}.jpg"):L.append((round(d[0]),round(d[1]),round(p['inl'],2),p['id'],p['t'][11:19]))
for l in sorted(L):print(l)
A=json.load(open('osm/pano.json'))
for p in A:
    q=AP(*p['geometry']['coordinates'][:2]);d=(q[0]-x,q[1]-z)
    if -70<d[0]<110 and -45<d[1]<45 and p['id'] not in P:print('non calée',p['id'][:8],round(d[0]),round(d[1]),p['properties']['datetime'][5:19],p['properties']['view:azimuth'])
