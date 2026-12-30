# murs de pierre de Beuil et des Launes : regroupe, choisit la photo la plus de face ; écrit tal/murv.json
import sys,json,math
sys.path.insert(0,'C:/valberg/travail/tal')
import aref
S=aref.S;a=[r for r in json.load(open(S+'tal/pierres.json')) if r[1]>1200];G=[]
dz=lambda p,q:abs((p-q+180)%360-180)
for r in sorted(a,key=lambda r:-(r[4]+r[5])*r[6]):
    s=(r[4]+r[5])*r[6]
    for g in G:
        if g['mb']==r[0] and dz(g['az'],r[10])<30 and math.hypot(g['x']-r[1],g['z']-r[3])<9 and abs(g['y']-r[2])<4 and g['k']==r[8]:
            t=g['s']+s
            for k,v in(('x',r[1]),('y',r[2]),('z',r[3])):g[k]=(g[k]*g['s']+v*s)/t
            g['s']=t;break
    else:G.append(dict(mb=r[0],x=r[1],y=r[2],z=r[3],s=s,az=r[10],p=r[6],e=r[7],k=r[8]))
G=[g for g in G if g['s']>4.5];O=[]
for g in sorted(G,key=lambda g:-g['s']):
    B=[]
    for q in aref.A.values():
        dx,dzz=q['x']-g['x'],q['z']-g['z'];d=math.hypot(dx,dzz)
        if not 3.5<d<45:continue
        an=dz(math.degrees(math.atan2(dx,-dzz)),g['az'])
        if an<78:B.append((d+an*.22,d,an,q['id']))
    B.sort();g['n']=len(B)
    if B:g['ph']=B[0][3];g['d']=B[0][1];g['an']=B[0][2];o=aref.A[g['ph']];g['px'],g['pz']=o['x'],o['z']
    else:
        A=math.radians(g['az']);g['px'],g['pz']=g['x']+math.sin(A)*9,g['z']-math.cos(A)*9;g['d']=9
    w=min(9,math.sqrt(g['s']*2.4));g['f']=max(16,min(70,2*math.degrees(math.atan(w*.62/g['d']))));O.append(g)
json.dump(O,open(S+'tal/murv.json','w'))
print(len(O),'murs,',sum('ph' in g for g in O),'avec photo')
for i,g in enumerate(O):print(i,g['mb'],round(g['x']),round(g['z']),round(g['s'],1),'pierre',g['p'],g['k'],'photo' if 'ph' in g else '-',round(g['d']),round(g.get('an',0)),'fov',round(g['f']))
