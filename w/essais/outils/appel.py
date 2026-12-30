import json,sys,collections
p=json.load(open(sys.argv[1],encoding='utf8'));N={n['id']:n for n in p['nodes']};dt=p['timeDeltas'];S=collections.Counter()
for i,s in enumerate(p['samples']):S[s]+=dt[i]
par={c:n['id'] for n in p['nodes'] for c in n.get('children',[])}
nom=lambda n:(n['callFrame']['functionName'] or '?')+':'+str(n['callFrame']['lineNumber']-69)
for F in sys.argv[2:]:
    c=collections.Counter()
    for i,t in S.items():
        j=i;ch=[];ok=False
        while j is not None:
            k=nom(N[j]);
            if ok:ch.append(k)
            if k.startswith(F+':') :ok=True;ch=[]
            j=par.get(j)
        if ok:c[' < '.join(ch[:5])]+=t
    print('==',F,'%.2f s'%(sum(c.values())/1e6));[print('  %6.2f  %s'%(t/1e6,k)) for k,t in c.most_common(7)]
