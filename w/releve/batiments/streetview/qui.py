# tous les batiments vus depuis un point : qui.py la,lo,hd,pt ...
import sys;AR_=sys.argv[1:];sys.argv=sys.argv[:1]
exec(open('pj.py',encoding='utf8').read().split('for arg in')[0])
for arg in AR_:
    la,lo,hd,pt=map(float,arg.split(','));p=loc(la,lo);y=sol(*p)+2.5;o=[]
    for k,b in LB.items():
        q=np.array(b['r']).reshape(-1,2);d=np.hypot(*(q.mean(0)-p))
        if d>95 or 'T' not in b:continue
        TT=Toit(b['T']);P=[pr(np.array([*r,h]),p,y,hd,pt) for r in q for h in(sol(*r),TT.y(*r))]
        if None in P:P=[x for x in P if x]
        if len(P)<3:continue
        x0,x1=min(a[0] for a in P),max(a[0] for a in P);y0,y1=min(a[1] for a in P),max(a[1] for a in P)
        if x1<0 or x0>727:continue
        o.append((d,f"{k}{'*' if b.get('a')==1 else ''} d{d:.0f} x{x0}-{x1} y{y0}-{y1} A{b['A']:.0f}"))
    print('@',arg);print('  '+' | '.join(t for _,t in sorted(o)[:14]))
