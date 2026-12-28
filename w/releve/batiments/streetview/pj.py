# usage: pj.py  lat,lon,hd,pitch,k[,k2..]  ...   -> coins projetes (vue 727x545, champ vertical 90)
from fac3 import *
sys.path.insert(0,W+'releve');import com
def loc(la,lo):
    X=math.radians(lo)*com.R;Y=com.R*math.log(math.tan(math.pi/4+math.radians(la)/2));return np.array([(X-com.cx)*com.K,-(Y-com.cy)*com.K])
def pr(P,p,y,hd,pt):
    d=P[:2]-p;a=math.radians(hd);f=np.array([math.sin(a),-math.cos(a)]);r=np.array([math.cos(a),math.sin(a)])
    F=d@f;R=d@r;H=P[2]-y;t=math.radians(pt);z=F*math.cos(t)+H*math.sin(t);u=-F*math.sin(t)+H*math.cos(t)
    if z<1:return None
    return round(363+272*R/z),round(272-272*u/z)
for arg in sys.argv[1:]:
    la,lo,hd,pt,*ks=arg.split(',');la,lo,hd,pt=map(float,(la,lo,hd,pt));p=loc(la,lo);y=sol(*p)+2.5
    for k in ks:
        b=LB[k];q=np.array(b['r']).reshape(-1,2);TT=Toit(b['T']);c=q.mean(0);print('==',k,'A%d'%b['A'],'a',b.get('a'),'m',b.get('m'),'d%d'%np.hypot(*(c-p)))
        for i,(a,r,l,d,o) in enumerate(cotes(q)):
            m=(a+r)/2
            if l<1.5 or (p-m)@o<=0:continue
            g=[sol(*(a+(r-a)*t+o*.6)) for t in(0,.25,.5,.75,1)];g0=min(g)
            f=lambda P,h:pr(np.array([P[0],P[1],h]),p,y,hd,pt)
            print(f' {i} L{l:.1f} bas{f(a,g0)}..{f(r,g0)} haut{f(a,TT.y(*(a-o*.3)))}..{f(r,TT.y(*(r-o*.3)))} H{TT.y(*(a-o*.3))-g0:.1f}/{TT.y(*(m-o*.3))-g0:.1f}/{TT.y(*(r-o*.3))-g0:.1f}')
