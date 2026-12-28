import sys;D,H=sys.argv[1:3];sys.path.insert(0,H)
from com import *
A={o['id']:o for o in json.load(open(D+'/lagf/acc.json'))};O={o['id']:o for o in json.load(open(D+'/rel/acc.json'))};B=json.load(open(H+'/panneaux_bruts.json'))
I={r[3] for r in json.load(open(H+'/photos.json'))}|{r[0] for r in json.load(open(H+'/mobilier_photos.json'))}|{m[0] for s in B for m in s['m']}
R={}
for i in I:
    a,o=A[i],O[i];c,s,g=a['c'],a['s'],a['g'];ok=a['d']<9 and a['al']>.85
    if not ok:c,s,g=o['c'],o['s']+o['g']*a.get('dep',0),o['g']
    R[i]=[round(a['x'],1),round(a['z'],1),round(a['hd'][0],4),round(a['hd'][1],4),c,round(s,1),g,a['j'],int(ok)]
json.dump(R,open(H+'/recalage.json','w'),separators=(',',':'))
d=np.array([A[i].get('dep',0) for i in I if A[i]['j']]);print(len(R),'photos ; deplacement',np.percentile(d,[5,25,50,75,95]).round(1),'chgt voie',sum(A[i]['c']!=O[i]['c'] for i in I))
