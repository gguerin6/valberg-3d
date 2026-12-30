import json,sys,collections
p=json.load(open(sys.argv[1],encoding='utf8'));N={n['id']:n for n in p['nodes']};dt=p['timeDeltas'];S=collections.Counter()
for i,s in enumerate(p['samples']):S[s]+=dt[i]
par={c:n['id'] for n in p['nodes'] for c in n.get('children',[])}
nom=lambda n:(n['callFrame']['functionName'] or '?')+':'+str(n['callFrame']['lineNumber'])
own=collections.Counter();cum=collections.Counter()
for i,t in S.items():
    n=N[i];own[nom(n)]+=t;vu=set();j=i
    while j is not None:
        k=nom(N[j])
        if k not in vu:cum[k]+=t;vu.add(k)
        j=par.get(j)
tot=sum(S.values());print('total %.1f s'%(tot/1e6))
print('PROPRE');[print('%7.2f s  %s'%(t/1e6,k)) for k,t in own.most_common(int(sys.argv[2]) if len(sys.argv)>2 else 30)]
print('CUMULE');[print('%7.2f s  %s'%(t/1e6,k)) for k,t in cum.most_common(int(sys.argv[3]) if len(sys.argv)>3 else 70)]
