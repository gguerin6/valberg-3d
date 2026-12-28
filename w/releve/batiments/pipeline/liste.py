from fac3 import *
T=[]
for k,b in LB.items():
    if b.get('a') or b['A']<20 or 'T' not in b:continue
    q=np.array(b['r']).reshape(-1,2);e=[]
    for i,c in enumerate(cotes(q)):
        if c[2]<2.4:continue
        V=vues(k,i,3)
        if V and V[0][0]>=24:e.append((V[0][0]*c[2]**.5,i,[v[1]['id'] for v in V]))
    e.sort(key=lambda t:-t[0])
    if e:T.append((q.mean(0)[0],k,[(i,v) for s,i,v in e[:3]]))
T.sort();json.dump(T,open('vus.json','w'));print(len(T),'bâtiments',sum(len(t[2]) for t in T),'façades')
