# place des Launes : bâtiments et mobilier relevés sur les photos de rue libres de l'IGN (façades redressées) et le laser
import numpy as np,math,cv2
import paire as P0
from paire import *
Q.clear()
import solp;from solp import SOL,ILN,ILS,ILO,ROB,ROH,MUR,MCH,RTE
from fac import roof as _roof,buildings
import pickle
BB=buildings();RF_=pickle.load(open('/home/claude/w/osm/refoot.pkl','rb'))
rng=np.random.default_rng(77);P0.rng=rng
ys_=lambda x,z:float(SOL(np.array([x]),np.array([z]))[0])
def fr(p,r,off=0,u0=0):
    f=F.__new__(F);p,r=np.array(p,float),np.array(r,float);u=(r-p)/np.hypot(*(r-p));f.u=np.array([u[0],0,u[1]]);f.n=np.array([-u[1],0,u[0]]);f.o=np.array([p[0],0,p[1]])+f.n*off+f.u*u0;return f
def arete(i,e,off):
    q=np.array(RF_[i]['q'] if i in RF_ else BB[i][1]);n=len(q);return fr(q[(e+1)%n],q[e],off)
xz=lambda v:(v[0],v[2])
def mur(f,L0,L1,y0,top,B,holes=(),rev=.18,rm=None,rt=None,d=0): # mur percé, bandes de matières, haut libre
    tp=top if callable(top) else(lambda u:top);p=f.p
    U=sorted({L0,L1,*[v for h_ in holes for v in h_[:2] if L0<v<L1],*np.arange(math.ceil(L0),L1,1.0 if callable(top) else 6.)})
    Y=sorted({y0,*[b[0] for b in B[1:]],*[v for h_ in holes for v in h_[2:4]],99999.})
    for a,b in zip(U,U[1:]):
        if b-a<.004:continue
        ta,tb=tp(a),tp(b)
        for c,e in zip(Y,Y[1:]):
            if any(h_[0]<=(a+b)/2<=h_[1] and h_[2]-.001<=(c+min(e,c+.01))/2<=h_[3] and c<h_[3]-.001 for h_ in holes):continue
            if c>=max(ta,tb):continue
            M,T,dn=[x for x in B if x[0]<=c+.001][-1][1:];ca,cb=min(c,ta),min(c,tb);ea,eb=min(e,ta),min(e,tb)
            quad(p(a,ca,d),p(b,cb,d),p(b,eb,d),p(a,ea,d),M,T,dn,[(a-L0,ca%50),(b-L0,cb%50),(b-L0,eb%50),(a-L0,ea%50)])
    for a,b,c,e in[h_[:4] for h_ in holes]:
        M,T,_=[x for x in B if x[0]<=c+.05][-1][1:];M,T=(M,T) if rm is None else(rm,rt)
        quad(p(a,c,d),p(a,c,d-rev),p(a,e,d-rev),p(a,e,d),M,T,16);quad(p(b,c,d-rev),p(b,c,d),p(b,e,d),p(b,e,d-rev),M,T,16);quad(p(a,e,d-rev),p(b,e,d-rev),p(b,e,d),p(a,e,d),M,T,16);quad(p(a,c,d),p(b,c,d),p(b,c,d-rev),p(a,c,d-rev),M,T,16)
class Toit: # deux pans autour d'un faîtage
    def __init__(s,o,ax,zr,sa,sb,wa,wb,s0,s1):s.o=np.array([o[0],0,o[1]]);s.a=np.array([ax[0],0,ax[1]])/math.hypot(*ax);s.c=np.array([-s.a[2],0,s.a[0]]);s.zr,s.sa,s.sb,s.wa,s.wb,s.s0,s.s1=zr,sa,sb,wa,wb,s0,s1
    def y(s,w):return s.zr+(s.sa*w if w<0 else -s.sb*w)
    def p(s,t,w,dy=0):r=s.o+s.a*t+s.c*w;return np.array([r[0],s.y(w)+dy,r[2]])
    def haut(s,f,m=.16):
        def g(u):r=f.p(u,0,0)-s.o;return s.y(float(r@s.c))-m
        return g
def neige(T,w0,w1,s0,s1,ep,couv,seed,bas=0.,dens=14,dy=0,pas=.34): # nappe de neige trouée, bosselée
    n=max(6,int((s1-s0)/pas));m=max(5,int(abs(w1-w0)/pas));b1=bruit(n,m,max(3,n/5),seed);b2=bruit(n,m,2.6,seed+1);b3=bruit(n,m,1.2,seed+2);V=np.zeros((m,n,3));K=np.zeros((m,n))
    for j in range(m):
        for i in range(n):
            t=s0+(s1-s0)*i/(n-1)+.05*b3[j,i];q=j/(m-1);w=w0+(w1-w0)*q;k=(couv-.5)*2.4+b1[j,i]*2.1+b2[j,i]*1.2+bas*(.5-q);e=min(i,n-1-i,j+.6,m-1-j+.4)/1.6;k=np.clip(k+.35,0,1)*np.clip(e,0,1);K[j,i]=k;V[j,i]=T.p(t,w,dy+(ep*k*(1+.5*b2[j,i]) if k>.06 else -.05))
    gu=np.gradient(V,axis=1);gv=np.gradient(V,axis=0);N_=np.cross(gu,gv);N_/=np.linalg.norm(N_,axis=2,keepdims=True)+1e-9;N_=np.where(N_[...,1:2]<0,-N_,N_);U=np.stack([N_[...,0]+1,N_[...,2]+1],-1)
    for j in range(m-1):
        for i in range(n-1):
            q=[(j+1,i),(j+1,i+1),(j,i+1),(j,i)]
            if max(K[k] for k in q)>.05:quad(*[V[k] for k in q],SN,(.93,.95,.98),dens,[U[k] for k in q])
def couvre(T,genre,t,sof=h('#6a4a36'),ep=.16,rive=h('#a3a6a4'),lames=None,neig=(.07,.62,.05),seed=1,chev=.9,cot=(1,1),pas=.34):
    for k,(w,sl) in enumerate(((T.wa,T.sa),(T.wb,T.sb))):
        if not cot[k] or abs(w)<.05:continue
        sg=-1 if w<0 else 1;Ls=T.s1-T.s0
        if genre=='tole': # bac acier et nervures
            quad(*[T.p(a,b) for a,b in(((T.s0,w),(T.s1,w),(T.s1,0),(T.s0,0)) if sg>0 else((T.s1,w),(T.s0,w),(T.s0,0),(T.s1,0)))],TN,t,10);n=int(Ls/.5)
            for i in range(n+1):s=T.s0+.02+(Ls-.04)*i/n;beam(T.p(s,0,.012),T.p(s,w,.012),.035,.035,(0,1,0),TN,t,2)
        elif genre=='fibro':
            n=int(Ls/.177*3);S=[0,.34,.67,1.]
            for i in range(n):
                a,b=T.s0+Ls*i/n,T.s0+Ls*(i+1)/n;f1,f2=[.022*math.sin(v/.177*2*np.pi) for v in(a,b)]
                for j in range(3):q0,q1=w*S[j],w*S[j+1];l=-.014*j;tt=tuple(c*(1+.10*math.sin(int(a/.9)*2.3+j*1.7)) for c in t);quad(T.p(a,q1,f1+l),T.p(b,q1,f2+l),T.p(b,q0,f2+l),T.p(a,q0,f1+l),CO,tt,8,[(a,q1%3),(b,q1%3),(b,q1%3+abs(q1-q0)),(a,q1%3+abs(q1-q0))])
        else: # lames de mélèze grisé, rangs qui se recouvrent
            nr=lames or max(2,int(round(abs(w)/.62)));g=np.random.default_rng(seed*7+k)
            for j in range(nr):
                a=T.s0
                while a<T.s1-.03:
                    b=min(T.s1,a+.15+.10*g.random());kk=.80+.42*g.random();tt=tuple(c*kk*(1+g.normal(0,.03)) for c in t);u0=w*j/nr;u1=w*(j+1.14)/nr if j<nr-1 else w*1.02+sg*.04*g.random();h0,h1=.012+.006*g.random(),.055+.015*g.random();o=g.random()*9
                    A=[T.p(a+.006,u1,h1),T.p(b-.006,u1,h1),T.p(b-.006,u0,h0),T.p(a+.006,u0,h0)];Lg=abs(u1-u0)*1.2;quad(*(A if sg>0 else[A[1],A[0],A[3],A[2]]),WW,tt,16,[(o,o),(o,o+b-a),(o+Lg,o+b-a),(o+Lg,o)] if sg>0 else[(o,o+b-a),(o,o),(o+Lg,o),(o+Lg,o+b-a)]);B_=[T.p(a+.006,u1,h1-.035),T.p(b-.006,u1,h1-.035)];quad(B_[0],B_[1],A[1],A[0],WW,tuple(c*.55 for c in tt),8);a=b
        quad(*[T.p(a,b,-ep) for a,b in(((T.s0,0),(T.s1,0),(T.s1,w),(T.s0,w)) if sg>0 else((T.s1,0),(T.s0,0),(T.s0,w),(T.s1,w)))],WO,sof,16)
        beam(T.p(T.s0,w,-ep/2),T.p(T.s1,w,-ep/2),ep*.95,.03,(0,1,0),ME if genre=='tole' else WW,rive,18)
        for s in(T.s0,T.s1):beam(T.p(s,0,-ep/2),T.p(s,w,-ep/2),ep*1.05,.035,(0,1,0),ME if genre=='tole' else WW,rive,24)
        for s in np.arange(T.s0+.35,T.s1,chev):beam(T.p(s,w*.55,-ep-.05),T.p(s,w*.985,-ep-.05),.10,.08,(0,1,0),WW,tuple(c*.8 for c in sof),8)
        if neig:neige(T,w*.03,w*.99,T.s0+.05,T.s1-.05,neig[0],neig[1],seed*10+k*3,neig[2],dy=.05 if genre=='lames' else .03,pas=pas)
    beam(T.p(T.s0,0,.03),T.p(T.s1,0,.03),.05,.24,(0,1,0),ME if genre!='lames' else WW,rive,10)
def balu(P_,dv,out,L,t,H=.95,genre='planche',pas=.17,main=None): # garde-corps
    up=np.array([0,1,0.]);n=max(1,int(round(L/pas)));mt=main or t
    for i in range(n):
        c=P_+dv*(L*(i+.5)/n);k=1+rng.normal(0,.10);T_=tuple(q*k for q in t);o=rng.random()*5
        if genre=='fer':
            beam(c+up*.08,c+up*(H-.02),.013,.013,dv,ME,t,1);continue
        S=[(.08,.050),(H-.06,.050)] if genre=='planche' else[(.08,.034),(.16,.034),(.24,.026),(.34,.058),(.44,.040),(.56,.026),(.68,.034),(H-.06,.034)]
        for(ya,wa),(yb_,wb) in zip(S,S[1:]):
            for sg in(1,-1):
                e=out*.013*sg;q=[c+up*ya-dv*wa+e,c+up*ya+dv*wa+e,c+up*yb_+dv*wb+e,c+up*yb_-dv*wb+e];U=[(o+ya,o),(o+ya,o+2*wa),(o+yb_,o+2*wb),(o+yb_,o)];quad(*(q if sg>0 else q[::-1]),WW,T_,14,U if sg>0 else U[::-1])
            for sg in(1,-1):q=[c+up*ya+dv*wa*sg+out*.013*sg,c+up*ya+dv*wa*sg-out*.013*sg,c+up*yb_+dv*wb*sg-out*.013*sg,c+up*yb_+dv*wb*sg+out*.013*sg];quad(*q,WW,T_,2)
    m=ME if genre=='fer' else WW;beam(P_+up*H,P_+dv*L+up*H,.05 if genre!='fer' else .03,.09 if genre!='fer' else .04,up,m,mt,24);beam(P_+up*.10,P_+dv*L+up*.10,.07 if genre!='fer' else .02,.04 if genre!='fer' else .02,up,m,mt,16)
    for u in np.linspace(0,L,max(2,int(L/2.2)+1)):beam(P_+dv*u,P_+dv*u+up*H,.075 if genre!='fer' else .035,.075 if genre!='fer' else .035,dv,m,mt,14)
def balcon(f,u0,u1,y,d,ep,Md,td,tg,genre,H=.95,pas=.17,cotes=(1,1)):
    box(f,u0,u1,y-ep,y,0,d,Md,td,30);p=f.p;balu(p(u0+.04,y,d-.05),f.u,f.n,u1-u0-.08,tg,H,genre,pas)
    if cotes[0]:balu(p(u0+.04,y,.03),f.n,-f.u,d-.08,tg,H,genre,pas)
    if cotes[1]:balu(p(u1-.04,y,.03),f.n,f.u,d-.08,tg,H,genre,pas)
    box(f,u0+.1,u1-.1,y,y+.05,.25,d-.14,SN if 0 else CO,(.90,.91,.93),10)
def volets(f,a,b,c,e,t,w=None,var=.10,z=True,g=1,dr=1):
    w=w or(b-a)*.5
    if g:shutter(f,a-w-.04,a-.04,c+.02,e,t,1,var,n=5,brace=z)
    if dr:shutter(f,b+.04,b+w+.04,c+.02,e,t,0,var,n=5,brace=z)
def ferme(f,a,b,c,e,t,d=-.05):m=(a+b)/2;shutter(f,a,m-.004,c,e,t,0,.10,d,5,False);shutter(f,m+.004,b,c,e,t,1,.10,d,5,False)
def fond(f,a,b,c,e,d,t=(.05,.045,.04)):quad(f.p(a,c,d),f.p(b,c,d),f.p(b,e,d),f.p(a,e,d),IN,t,3)
def porte(f,a,b,c,e,t,d=-.10,lun=False):
    frame(f,a,b,c,e,d+.03,.07,.08,WO,tuple(q*.85 for q in t),24)
    for i in range(2):
        for j in range(3):box(f,a+.12+i*(b-a-.2)/2,a+.04+(i+1)*(b-a-.2)/2+.04,c+.12+j*(e-c-.55 if lun else e-c-.2)/3,c+.04+(j+1)*(e-c-.55 if lun else e-c-.2)/3,d,d+.018,WO,t,24,'b')
    box(f,a+.06,b-.06,c+.03,e-.06,d-.03,d,WO,t,24,'b')
    if lun:
        for k in range(5):a0,a1=math.pi*k/5+.05,math.pi*(k+1)/5-.05;m=(a+b)/2;r=(b-a)*.28;y=e-.42;quad(f.p(m,y,d+.02),f.p(m+r*math.cos(a0),y+r*math.sin(a0),d+.02),f.p(m+r*math.cos((a0+a1)/2),y+r*math.sin((a0+a1)/2),d+.02),f.p(m+r*math.cos(a1),y+r*math.sin(a1),d+.02),IN,(.75,.80,.85),30)
    box(f,b-.17,b-.13,c+1.0,c+1.04,d+.02,d+.07,ME,h('#8a8d8c'),12)
def linteau(f,a,b,e,t=h('#5c3f2e'),hh=.15,s=.22):box(f,a-s,b+s,e,e+hh,-.05,.05,WW,t,30,'b')
def chemine(o,y0,y1,w,e,t,M=CR):
    f=F(o[0],o[1],0);box(f,-w/2,w/2,y0,y1,-e/2,e/2,M,t,24);box(f,-w/2-.08,w/2+.08,y1,y1+.06,-e/2-.08,e/2+.08,CO,h('#8c8a80'),16)
    for a in(-1,1):
        for b in(-1,1):box(f,a*(w/2-.08)-.05,a*(w/2-.08)+.05,y1+.06,y1+.24,b*(e/2-.08)-.05,b*(e/2-.08)+.05,CO,t,8)
    box(f,-w/2-.10,w/2+.10,y1+.24,y1+.30,-e/2-.10,e/2+.10,CO,h('#75746c'),16);nap(np.array([[[o[0]+a*(w/2+.06),y1+.30+.09*max(0,1-a**4)*max(0,1-b**4),o[1]+b*(e/2+.06)] for a in np.linspace(-1,1,6)] for b in np.linspace(1,-1,6)]),SN,(.93,.95,.98),14)
def goutt(T,w,t=h('#a3a7a6')):sg=1 if w>0 else -1;tube([T.p(T.s0,w+sg*.07,-.08),T.p(T.s1,w+sg*.07,-.08)],.065,8,ME,t,8)
def desc(f,u,y1,y0,t=h('#a9acaa'),d=.07,av=.8):tube([f.p(u,y1,av),f.p(u,y1-.25,av*.55),f.p(u,y1-.75,d),f.p(u,y0,d)],.045,8,ME,t,12)
def muret(P_,yt,ep,M,t,dens=30,cop=None,nei=True,fond_=.8,seed=5): # mur de soutènement le long d'une ligne
    P_=[np.array(q,float) for q in P_];s=0
    for k,(a,b) in enumerate(zip(P_,P_[1:])):
        L=np.hypot(*(b-a));u=(b-a)/L;n=np.array([-u[1],u[0]]);m=max(1,int(L/1.2))
        for i in range(m):
            c,e=a+(b-a)*i/m,a+(b-a)*(i+1)/m;y0,y1=yt(*c),yt(*e);g=min(ys_(*(c+n*.3)),ys_(*(e+n*.3)))-fond_;V=lambda q,o,y:np.array([q[0]+n[0]*o,y,q[1]+n[1]*o]);l=L/m
            quad(V(c,ep/2,g),V(e,ep/2,g),V(e,ep/2,y1),V(c,ep/2,y0),M,t,dens,[(s,g%50),(s+l,g%50),(s+l,y1%50),(s,y0%50)]);quad(V(e,-ep/2,g),V(c,-ep/2,g),V(c,-ep/2,y0),V(e,-ep/2,y1),M,t,dens*.5,[(s,g%50),(s+l,g%50),(s+l,y1%50),(s,y0%50)]);quad(V(c,ep/2+.02,y0+.01),V(e,ep/2+.02,y1+.01),V(e,-ep/2-.02,y1+.01),V(c,-ep/2-.02,y0+.01),CO,cop or t,14);s+=l
    e0=[(P_[0],P_[1]),(P_[-1],P_[-2])]
    for a,b in e0:u=(b-a)/np.hypot(*(b-a));n=np.array([-u[1],u[0]]);y=yt(*a);g=ys_(*a)-fond_;quad(*[np.array([a[0]+n[0]*o,yy,a[1]+n[1]*o]) for o,yy in((ep/2,g),(-ep/2,g),(-ep/2,y),(ep/2,y))],M,t,14)
    if nei:
        L=np.r_[0,np.cumsum([np.hypot(*(b-a)) for a,b in zip(P_,P_[1:])])];A=np.array(P_);n=max(5,int(L[-1]/.3));b1=bruit(n,5,3,seed);V=np.zeros((5,n,3))
        for i in range(n):
            t_=L[-1]*i/(n-1);c=np.array([np.interp(t_,L,A[:,0]),np.interp(t_,L,A[:,1])]);c2=np.array([np.interp(min(L[-1],t_+.1),L,A[:,0]),np.interp(min(L[-1],t_+.1),L,A[:,1])]);c1=np.array([np.interp(max(0,t_-.1),L,A[:,0]),np.interp(max(0,t_-.1),L,A[:,1])]);u=(c2-c1)/np.hypot(*(c2-c1));nn=np.array([-u[1],u[0]])
            for j in range(5):o=(j/4-.5)*(ep+.04);k=max(0,1-(o/(ep/2+.03))**4)*np.clip(1.0+2.2*b1[j,i],0,1.4)*(i not in(0,n-1));V[j,i]=[c[0]-nn[0]*o,yt(*c)+.005+.11*k,c[1]-nn[1]*o]
        nap(V,SN,(.93,.95,.98),12)
def rocher(x,z,y,a,b,c,t,cap=True,seed=None): # bloc irrégulier, coiffé de neige
    g=np.random.default_rng(int(abs(x*917+z*331))%99991);th=g.random()*6.28;n=5;D=g.normal(0,1,(9,3));D/=np.linalg.norm(D,axis=1,keepdims=True);R_=.72+.32*g.random(9)
    def pt(v):
        v=np.array(v,float);v/=np.linalg.norm(v);r=min([1.12]+[q/max(1e-3,v@d) for d,q in zip(D,R_) if v@d>.05]);v=v*r*(1+.03*math.sin(v[0]*17+v[1]*13+x));e=np.array([v[0]*a,v[1]*b,v[2]*c]);return np.array([x+e[0]*math.cos(th)-e[2]*math.sin(th),y+e[1],z+e[0]*math.sin(th)+e[2]*math.cos(th)])
    ax=np.eye(3)
    for i in range(3):
        for sg in(1,-1):
            if i==1 and sg<0:continue
            u,v=ax[(i+1)%3],ax[(i+2)%3]
            G=[[pt(ax[i]*sg+u*math.tan(p*.785)*sg+v*math.tan(q*.785)) for p in np.linspace(-1,1,n)] for q in np.linspace(-1,1,n)]
            for j in range(n-1):
                for k in range(n-1):quad(G[j][k],G[j][k+1],G[j+1][k+1],G[j+1][k],CO,t,7,[(G[j][k][0]+G[j][k][2],G[j][k][1]%50),(G[j][k+1][0]+G[j][k+1][2],G[j][k+1][1]%50),(G[j+1][k+1][0]+G[j+1][k+1][2],G[j+1][k+1][1]%50),(G[j+1][k][0]+G[j+1][k][2],G[j+1][k][1]%50)])
    if cap:
        r=.74;V=np.zeros((7,7,3))
        for j,q in enumerate(np.linspace(-1,1,7)):
            for i,p in enumerate(np.linspace(-1,1,7)):
                e=max(abs(p),abs(q));s=math.sqrt(max(0,1-.5*(p*p+q*q)*1.0));w=pt([p*.75,1.0,q*.75]);V[j,i]=w+[0,(.10*b/.5)*(1-e**4)+(.02 if e<1 else -.05),0]
        nap(V,SN,(.93,.95,.98),10)
def congere(P_,larg,ht,seed,pas=.19,nz=11,cote=0): # bourrelet laissé par la lame
    A=np.array(P_,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(A,axis=0).T))];n=int(L[-1]/pas);b1,b2,b3,w1=bruit(n,nz,11,seed),bruit(n,nz,3.4,seed+1),bruit(n,nz,1.5,seed+2),bruit(n,1,18,seed+3)[0];f=lambda s:np.array([np.interp(s,L,A[:,0]),np.interp(s,L,A[:,1])]);V=np.zeros((nz,n,3))
    for i in range(n):
        s=L[-1]*i/(n-1);c=f(s);u=f(min(L[-1],s+.5))-f(max(0,s-.5));u/=np.hypot(*u);nn=np.array([-u[1],u[0]]);W_=larg*(1+.8*w1[i])
        for j in range(nz):
            v=(j/(nz-1)-.5)*2;k=max(0,1-v*v)**.75*min(1,i/5,(n-1-i)/5)*np.clip(.8+1.9*b1[j,i]+.9*w1[i],0,1.6);o=v*W_/2+.08*b2[j,i]+cote;x,z=c[0]-nn[0]*o,c[1]-nn[1]*o;V[j,i]=[x+.04*b3[j,i],ys_(x,z)+k*ht+(.22*b2[j,i]+.24*b3[j,i])*min(1,k*2.4)*ht/.3-.03,z]
    nap(V,SN,(.93,.945,.97),9);g=np.random.default_rng(seed)
    for _ in range(int(L[-1]*1.1)):s=g.random()*L[-1];c=f(s);u=f(min(L[-1],s+.5))-f(max(0,s-.5));u/=np.hypot(*u);o=g.normal(0,larg*.62);x,z=c[0]-u[1]*o,c[1]+u[0]*o;P0.motte(x,z,ys_(x,z)+.02,.03+.10*g.random()**2.4)
def bordure(P_,ferme_=True):
    A=[np.array(q,float) for q in P_]+([np.array(P_[0],float)] if ferme_ else []);A=[a+(b-a)*k for a,b in zip(A,A[1:]) for k in(0,.5)]+[A[-1]]
    for a,b in zip(A,A[1:]):
        L=np.hypot(*(b-a));m=max(1,int(L/1.6))
        for i in range(m):c,e=a+(b-a)*i/m,a+(b-a)*((i+1)/m-.008/L);kb=.90+.16*rng.random();beam([c[0],ys_(*c)-.02,c[1]],[e[0],ys_(*e)-.02,e[1]],.22,.15,(0,1,0),CO,tuple(q*kb for q in h('#a5a097')),12)
def panneau(x,z,H,cap_,genre,t=None): # poteau et disque
    y=ys_(x,z);tube([[x,y-.2,z],[x,y+H,z]],.030,8,ME,h('#9aa0a2'),10);f=F(x,z,0);a=math.radians(cap_);f.u=np.array([math.cos(a),0,math.sin(a)]);f.n=np.array([-f.u[2],0,f.u[0]])
    def disque(r,c,d,t,m=ME,n=20):
        V=[f.p(r*math.cos(k),c+r*math.sin(k),d) for k in np.arange(n)*2*np.pi/n];[quad(f.p(0,c,d),V[i],V[(i+1)%n],V[(i+2)%n],m,t,24) for i in range(0,n,2)]
    def dosd(r,c,n=20):V=[f.p(-r*math.cos(k),c+r*math.sin(k),.03) for k in np.arange(n)*2*np.pi/n];[quad(f.p(0,c,.03),V[i],V[(i+1)%n],V[(i+2)%n],ME,h('#8f9496'),14) for i in range(0,n,2)]
    c=y+H-.36
    if genre=='sens':disque(.33,c,.036,h('#e8e6e0'));disque(.31,c,.039,h('#b01620'));box(f,-.22,.22,c-.055,c+.055,.036,.043,ME,h('#ecebe6'),30,'b');dosd(.33,c)
    elif genre=='dos':
        disque(.33,c,.036,h('#8f9496'));dosd(.33,c)
    elif genre=='fleche':box(f,-.25,.25,c-.25,c+.25,.03,.045,ME,h('#1d4f9e'),30);box(f,-.035,.035,c-.18,c+.08,.045,.050,ME,h('#ecebe6'),30,'b');quad(f.p(-.12,c+.06,.05),f.p(.12,c+.06,.05),f.p(0,c+.20,.05),f.p(0,c+.20,.05),ME,h('#ecebe6'),30)
    elif genre=='stop':
        V=[f.p(.34*math.cos(k),c+.34*math.sin(k),.036) for k in np.arange(8)*np.pi/4+.3927];[quad(f.p(0,c,.036),V[i],V[(i+1)%8],V[(i+2)%8],ME,h('#b01620'),24) for i in(0,2,4,6)];box(f,-.21,.21,c-.06,c+.06,.036,.040,ME,h('#ecebe6'),30,'b');dosd(.34,c)
    elif genre=='parking':box(f,-.62,.62,c-.70,c-.44,.03,.045,ME,h('#e9e8e2'),30);box(f,-.58,-.36,c-.68,c-.46,.045,.048,ME,h('#1d4f9e'),30,'b');ecrit(f,'P',-.52,c-.65,.15,.05,h('#ecebe6'),e=.03);ecrit(f,'ENTREE PARKING',-.32,c-.61,.074,.047,h('#2c3036'),e=.011);disque(.33,c,.036,h('#9a9ea0'));dosd(.33,c)
    return f,y
def tige2(p,az,inc,L,r0,lv,t,feu=0,m=BK,cb=.13):
    P=[np.array(p,float)];n=max(2,int(L/(.24 if L<1 else .46)));d=np.array([math.cos(az)*math.sin(inc),math.cos(inc),math.sin(az)*math.sin(inc)]);dr=rng.normal(0,.06,3);kk=1+rng.normal(0,.12)
    for i in range(n):d=d+rng.normal(0,cb*1.25,3)+dr*.5+[0,.06,0];d/=np.linalg.norm(d);P.append(P[-1]+d*L/n)
    r=np.linspace(r0,r0*.35,n+1);tube(P,r,6 if r0>.03 else 4 if r0>.012 else 3,m,tuple(c*kk for c in t),1.2 if r0>.012 else .8)
    if lv>0:
        for i in range(max(1,int(n*.3)),n+1):
            for _ in range(2 if L>1.6 else 1):tige2(P[i],az+rng.normal(0,1.3),min(1.3,.3+abs(rng.normal(.4,.3))),L*(.28+.22*rng.random())*(1-.3*i/n),max(.0028,r[i]*.5),lv-1,t,feu,m,cb*1.1)
    if feu and lv<=1:
        for _ in range(rng.poisson(feu)):feuille(P[rng.integers(1,n+1)]+rng.normal(0,.03,3),.02+.013*rng.random(),[h('#86623f'),h('#96703f'),h('#6e4c33')][rng.integers(3)])
P0.tige=tige2
def creux(f,a,b,c,e,d,t=(.10,.09,.08)): # intérieur sombre fermé
    p=f.p;quad(p(a,c,d),p(b,c,d),p(b,e,d),p(a,e,d),IN,t,3);quad(p(a,c,0),p(a,c,d),p(a,e,d),p(a,e,0),IN,t,3);quad(p(b,c,d),p(b,c,0),p(b,e,0),p(b,e,d),IN,t,3);quad(p(a,c,0),p(b,c,0),p(b,c,d),p(a,c,d),CO,(.42,.39,.35),4);quad(p(a,e,d),p(b,e,d),p(b,e,0),p(a,e,0),IN,t,3)
GLY_=dict(E=((.6,0,0,0),(0,0,0,1),(0,1,.6,1),(0,.5,.5,.5)),R=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5),(.25,.5,.65,0)),P=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5)),K=((0,0,0,1),(.6,1,0,.45),(.15,.6,.65,0)),G=((.65,1,0,1),(0,1,0,0),(0,0,.65,0),(.65,0,.65,.5),(.65,.5,.35,.5)))
exec(open('/home/claude/w/place_b.py').read());GLY.update(GLY_)
exec(open('/home/claude/w/place_m.py').read())
def _teinte(m,t): # bois moins rouges, pierres plus grises, comme sur les photos
    g=.3*t[0]+.59*t[1]+.11*t[2]
    if m in(WO,WW):return tuple(g+(c-g)*.66 for c in t)
    if m in(BL,RU):return tuple((g+(c-g)*.42)*k for c,k in zip(t,(.86,.875,.90)))
    return t
Q[:]=[(P,m,_teinte(m,t),uv,d) for P,m,t,uv,d in Q]
if __name__=='__main__':
    from collections import Counter
    print(len(Q),'quadrilatères',dict(Counter(q[1] for q in Q)));a=np.array([q[0] for q in Q]);print(a.min((0,1)),a.max((0,1)),np.isfinite(a).all())
