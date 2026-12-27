# 1798 route des Launes (maison ouest, A) et sa voisine de l est (B) : modèle détaillé, cotes relevées (laser, photos libres IGN, capture de référence)
import numpy as np,math,json,sys
rng=np.random.default_rng(4)
CR,PL,RU,WO,WW,CO,AS,ME,GL,IN,TN,WP,SN,BK,GR,BL,FB,LF=range(18) # crépi, enduit lisse, moellons, bois verni, bois usé, béton, enrobé, métal, vitre, intérieur
Q=[] # (4 points, matière, teinte, uv 4x2, densité lumière)
def h(c):return tuple(int(c[i:i+2],16)/255 for i in(1,3,5))
def quad(a,b,c,d,m,t,dens=12,uv=None,rot=False):
    P=np.array([a,b,c,d],float)
    if uv is None:
        U=np.hypot(*np.array([np.linalg.norm(P[1]-P[0]),0]));V=np.linalg.norm(P[3]-P[0]);L2=np.linalg.norm(P[2]-P[3]);o=(P[0]*[.731,.0,.417]).sum()%7;uv=[(o,P[0][1]%50),(o+U,P[1][1]%50),(o+U,P[1][1]%50+np.linalg.norm(P[2]-P[1])),(o,P[0][1]%50+V)]
        if rot:uv=[(v,u) for u,v in uv]
    Q.append((P,m,t,np.array(uv,float),dens))
class F: # repère de façade : u le long du mur, y, d vers l'extérieur
    def __init__(s,x,z,k,flip=1):
        n=math.hypot(1,k);s.o=np.array([x,0,z]);s.u=np.array([1,0,k])/n;s.n=np.array([-k,0,1])/n
    def side(s,u,d,sg): # repère d'un mur latéral, sg=+1 : regarde vers +u
        f=F.__new__(F);f.o=s.p(u,0,d);f.u=-s.n*sg if sg>0 else s.n;f.n=s.u*sg;return f
    def p(s,u,y,d):r=s.o+s.u*u+s.n*d;return np.array([r[0],y,r[2]])
def box(f,u0,u1,y0,y1,d0,d1,m,t,dens=12,skip='',var=0,rot=False):
    if var:k=1+rng.normal(0,var);t=tuple(min(1,max(0,c*k*(1+rng.normal(0,var*.06)))) for c in t)
    p=f.p;o=rng.random()*5;L,H,D=u1-u0,y1-y0,d1-d0
    def u4(a,b):r=[(o,o),(o+a,o),(o+a,o+b),(o,o+b)];return [(y,x) for x,y in r] if rot else r
    if 'f' not in skip:quad(p(u0,y0,d1),p(u1,y0,d1),p(u1,y1,d1),p(u0,y1,d1),m,t,dens,u4(L,H))
    if 'b' not in skip:quad(p(u1,y0,d0),p(u0,y0,d0),p(u0,y1,d0),p(u1,y1,d0),m,t,dens*.4,u4(L,H))
    if 'r' not in skip:quad(p(u1,y0,d1),p(u1,y0,d0),p(u1,y1,d0),p(u1,y1,d1),m,t,dens*.6,u4(D,H))
    if 'l' not in skip:quad(p(u0,y0,d0),p(u0,y0,d1),p(u0,y1,d1),p(u0,y1,d0),m,t,dens*.6,u4(D,H))
    if 't' not in skip:quad(p(u0,y1,d1),p(u1,y1,d1),p(u1,y1,d0),p(u0,y1,d0),m,t,dens*.6,u4(L,D))
    if 'o' not in skip:quad(p(u0,y0,d0),p(u1,y0,d0),p(u1,y0,d1),p(u0,y0,d1),m,t,dens*.6,u4(L,D))
def beam(a,b,w,e,up,m,t,dens=12): # poutre de a à b, largeur w selon up, épaisseur e
    a,b=np.array(a,float),np.array(b,float);d=b-a;L=np.linalg.norm(d);d/=L;up=np.array(up,float);s=np.cross(d,up);s/=np.linalg.norm(s);v=np.cross(s,d);W=[(-1,-1),(1,-1),(1,1),(-1,1)];A=[a+s*x*e/2+v*y*w/2 for x,y in W];B=[b+s*x*e/2+v*y*w/2 for x,y in W];o=rng.random()*4
    for i in range(4):
        j=(i+1)%4;ww=np.linalg.norm(A[j]-A[i]);quad(A[j],A[i],B[i],B[j],m,t,dens,[(o+ww,o),(o,o),(o,o+L),(o+ww,o+L)] if m not in(WO,WW,WP) else [(o,o+ww),(o,o),(o+L,o),(o+L,o+ww)])
    quad(A[0],A[1],A[2],A[3],m,t,dens);quad(B[3],B[2],B[1],B[0],m,t,dens)
def tube(pts,r,n,m,t,dens=1,cap=False,arc=(0,1)):
    pts=np.array(pts,float);R=[];r=np.broadcast_to(r,(len(pts),))
    ref=None
    for i,p in enumerate(pts):
        d=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)];d/=np.linalg.norm(d)+1e-9
        if ref is None:ref=np.array([0,1,0]) if abs(d[1])<.8 else np.array([1,0,0])
        s=np.cross(d,ref);s/=np.linalg.norm(s)+1e-9;v=np.cross(s,d);ref=v;R.append([p+r[i]*(s*math.cos(a)+v*math.sin(a)) for a in 2*np.pi*(arc[0]+(arc[1]-arc[0])*np.arange(n+1)/n)])
    for i in range(len(pts)-1):
        L0=np.linalg.norm(pts[1:i+1]-pts[:i],axis=1).sum() if i else 0.;L1=L0+np.linalg.norm(pts[i+1]-pts[i])
        for k in range(n):c0,c1=2*np.pi*r[i]*k/n,2*np.pi*r[i]*(k+1)/n;quad(R[i][k+1],R[i][k],R[i+1][k],R[i+1][k+1],m,t,dens,[(c1,L0),(c0,L0),(c0,L1),(c1,L1)])
def wall(f,u0,u1,y0,y1,holes,m,t,dens,d=0,rev=.2,rm=None,rt=None):
    U=sorted({u0,u1,*[v for h_ in holes for v in h_[:2] if u0<v<u1]});Y=sorted({y0,y1,*[v for h_ in holes for v in h_[2:4] if y0<v<y1]})
    for a,b in zip(U,U[1:]):
        run=None
        for c,e in zip(Y,Y[1:]):
            inn=any(h_[0]<=(a+b)/2<=h_[1] and h_[2]<=(c+e)/2<=h_[3] for h_ in holes)
            if inn:
                if run:Q_(f,a,b,*run,d,m,t,dens);run=None
            else:run=(run[0],e) if run else (c,e)
        if run:Q_(f,a,b,*run,d,m,t,dens)
    for a,b,c,e in[h_[:4] for h_ in holes]:
        if not(u0-.01<=a and b<=u1+.01 and y0-.3<=c and e<=y1+.3):continue
        M,T=rm if rm is not None else m,rt or t;p=f.p
        quad(p(a,c,d),p(a,c,d-rev),p(a,e,d-rev),p(a,e,d),M,T,40);quad(p(b,c,d-rev),p(b,c,d),p(b,e,d),p(b,e,d-rev),M,T,40);quad(p(a,e,d-rev),p(b,e,d-rev),p(b,e,d),p(a,e,d),M,T,30);quad(p(a,c,d),p(b,c,d),p(b,c,d-rev),p(a,c,d-rev),M,T,40)
def Q_(f,a,b,c,e,d,m,t,dens):
    p=f.p;n=max(1,int((b-a)/6)+1)
    for i in range(n):
        s,r=a+(b-a)*i/n,a+(b-a)*(i+1)/n;quad(p(s,c,d),p(r,c,d),p(r,e,d),p(s,e,d),m,t,dens,[(s,c%50),(r,c%50),(r,c%50+e-c),(s,c%50+e-c)])
def boards(f,u0,u1,y0,yt,w,d,m,t,var,dens,horiz=False,ug=None,gap=.006,th=.018):
    if horiz: # lattes horizontales ; ug(y) donne l'étendue
        n=int(round((yt-y0)/w))
        for i in range(n):
            a,b=y0+i*w,y0+(i+1)*w-gap;l,r=ug((a+b)/2)
            if r-l>.05:box(f,l,r,a,b,d-th,d,m,t,dens,'b',var)
        return
    n=max(1,int(round((u1-u0)/w)));w=(u1-u0)/n
    for i in range(n):
        a,b=u0+i*w+gap/2,u0+(i+1)*w-gap/2
        if callable(yt):
            k=1+rng.normal(0,var);T=tuple(min(1,c*k) for c in t);o=rng.random()*6;p=f.p;ya,yb=yt(a),yt(b)
            mid=[(a,b,ya,yb)]
            for s,e,g,q in mid:
                quad(p(s,y0,d),p(e,y0,d),p(e,q,d),p(s,g,d),m,T,dens,[(o,o),(o,o+e-s),(o+q-y0,o+e-s),(o+g-y0,o)]);quad(p(s,y0,d-th),p(s,y0,d),p(s,g,d),p(s,g,d-th),m,T,6);quad(p(e,y0,d),p(e,y0,d-th),p(e,q,d-th),p(e,q,d),m,T,6)
        else:box(f,a,b,y0,yt,d-th,d,m,t,dens,'b',var,rot=True)
def frame(f,u0,u1,y0,y1,d,w,e,m,t,dens=30):
    box(f,u0,u0+w,y0,y1,d-e,d,m,t,dens,'b',rot=True);box(f,u1-w,u1,y0,y1,d-e,d,m,t,dens,'b',rot=True);box(f,u0+w,u1-w,y0,y0+w,d-e,d,m,t,dens,'blr');box(f,u0+w,u1-w,y1-w,y1,d-e,d,m,t,dens,'blr')
def curtain(f,u0,u1,y0,y1,d,t=(.93,.93,.90)):
    n=max(6,int((u1-u0)/.035));p=f.p;D=[d+.012+.007*math.sin(i*1.3)+.004*math.sin(i*.5) for i in range(n+1)]
    for i in range(n):a,b=u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n;quad(p(a,y0,D[i]),p(b,y0,D[i+1]),p(b,y1,D[i+1]),p(a,y1,D[i]),IN,tuple(c*(.93+.05*math.sin(i*1.3+.6)+.02*math.sin(i*.45)) for c in t),10)
def sash(f,u0,u1,y0,y1,d,t,panel=0,bars=0,cur=None,wood=WO):
    um=(u0+u1)/2;frame(f,u0,u1,y0,y1,d,.05,.06,wood,t)
    for a,b in((u0+.05,um),(um,u1-.05)):
        frame(f,a,b,y0+.05,y1-.05,d+.015,.055,.045,wood,tuple(c*1.08 for c in t));g0=y0+.10
        if panel:box(f,a+.05,b-.05,y0+.10,y0+.10+panel,d-.03,d,wood,t,30,'blr');box(f,a+.05,b-.05,y0+.10+panel,y0+.15+panel,d-.03,d+.012,wood,t,30,'blr');g0=y0+.15+panel
        for k in range(bars):y=g0+(y1-.1-g0)*(k+1)/(bars+1);box(f,a+.05,b-.05,y-.012,y+.012,d-.02,d+.01,wood,t,20,'blr')
        p=f.p;quad(p(a+.05,g0,d-.02),p(b-.05,g0,d-.02),p(b-.05,y1-.10,d-.02),p(a+.05,y1-.10,d-.02),GL,(1,1,1),20)
        if cur=='full':curtain(f,a+.05,b-.05,g0,y1-.1,d-.07)
        elif cur=='side':curtain(f,a+.05 if a==u0+.05 else b-.2,a+.2 if a==u0+.05 else b-.05,g0,y1-.1,d-.07)
    p=f.p;quad(p(u0,y0,d-.35),p(u1,y0,d-.35),p(u1,y1,d-.35),p(u0,y1,d-.35),IN,(.035,.033,.03),4)
def shutter(f,u0,u1,y0,y1,t,z=0,var=.12,d=.07,n=5,brace=True):
    boards(f,u0,u1,y0,y1,(u1-u0)/n,d,WW,t,var,70,th=.028,gap=.004);p=f.p;T=tuple(c*.92 for c in t)
    if brace:
        a,b=y0+.18*(y1-y0),y1-.10*(y1-y0)
        for y in(a,b):box(f,u0+.02,u1-.02,y-.045,y+.045,d,d+.022,WW,T,60,'b',.05)
        beam(p(u0+.05,a+.05,d+.011) if z else p(u1-.05,a+.05,d+.011),p(u1-.05,b-.05,d+.011) if z else p(u0+.05,b-.05,d+.011),.085,.022,f.n*0+np.cross(p(1,1,0)-p(0,0,0),f.n),WW,T,60)
    else:
        for y in(y0+.12*(y1-y0),y1-.12*(y1-y0)):box(f,u0-.03,u1+.01,y-.015,y+.015,d,d+.006,ME,h('#2b2623'),40,'b')
    for y in(y0+.16*(y1-y0),y1-.13*(y1-y0)):box(f,u0 if z else u1-.02,u0+.02 if z else u1,y-.03,y+.03,d-.01,d+.012,ME,h('#2b2623'),30,'b')
def garage(f,u0,u1,y0,y1,d,t,var=.16,leaf=3,tr=.34,wm=None,gv=None):
    fr=h('#4a5052');w=(u1-u0)/leaf;box(f,u0,u1,y1-.06,y1,d-.05,d+.02,ME,fr,60,'b')
    for i in range(leaf):
        a,b=u0+i*w,u0+(i+1)*w;frame(f,a+.004,b-.004,y0+.02,y1-.06,d+.012,.042,.05,ME,fr,60);box(f,a+.04,b-.04,y1-.06-tr-.045,y1-.06-tr,d-.03,d+.012,ME,fr,60,'blr');p=f.p
        quad(p(a+.045,y1-.06-tr,d-.01),p(b-.045,y1-.06-tr,d-.01),p(b-.045,y1-.10,d-.01),p(a+.045,y1-.10,d-.01),GR,gv or (.74,.79,.77),40);pass
        [box(f,(a if (i+k)%2 else b)-.012,(a if (i+k)%2 else b)+.012,y0+q*(y1-y0)-.05,y0+q*(y1-y0)+.05,d,d+.03,ME,h('#2e3234'),20) for k in(0,1) for q in(.14,.55,.90) if i in(0,leaf-1)];boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.082,d,wm or WW,t,var,80,gap=.005,th=.02)
    box(f,u0+w*1.05,u0+w*1.05+.11,y0+1.02,y0+1.045,d+.03,d+.055,ME,h('#c9ccce'),20)
def roof(f,W,ur,yr,sl,ul,urr,d0,d1,met,sof,th=.20,snow=0):
    p=f.p;Y=lambda u:yr-sl*abs(u-ur)
    for a,b in((ul,ur),(ur,urr)):
        quad(p(a,Y(a),d1),p(b,Y(b),d1),p(b,Y(b),d0),p(a,Y(a),d0),TN,met,14)
        # nervures du bac acier
        n=int((d1-d0)/.33)
        for i in range(n+1):d=d1-.02-i*(d1-d0-.04)/n;q0,q1=p(a,Y(a)+.014,d),p(b,Y(b)+.014,d);beam(q0,q1,.035,.035,(0,1,0),TN,met,3)
        # rives : tôle grise pliée, planche dessous
        beam(p(a,Y(a)-.055,d1),p(b,Y(b)-.055,d1),.15,.03,(0,1,0),ME,h('#a9aca8'),60);beam(p(a,Y(a)-.165,d1-.015),p(b,Y(b)-.165,d1-.015),.09,.025,(0,1,0),WO,tuple(c*.8 for c in sof),60);beam(p(a,Y(a)-.10,d0),p(b,Y(b)-.10,d0),.2,.03,(0,1,0),WO,sof,4)
        # sous-face en lames
        L=math.hypot(b-a,Y(b)-Y(a));m=int(L/.105)
        for i in range(m):
            s,e=a+(b-a)*i/m,a+(b-a)*(i+1)/m;k=1+rng.normal(0,.09);T=tuple(c*k for c in sof);c=th;o=rng.random()*5
            quad(p(s,Y(s)-c,d0),p(e,Y(e)-c,d0),p(e,Y(e)-c,d1-.03),p(s,Y(s)-c,d1-.03),WO,T,34,[(o,o),(o,o+.1),(o+d1-d0,o+.1),(o+d1-d0,o)])
    for a,b in((ul,ur),(ur,urr)):quad(p(a,Y(a)-th+.02,d1-.03),p(b,Y(b)-th+.02,d1-.03),p(b,Y(b)-th+.02,d0),p(a,Y(a)-th+.02,d0),IN,(.08,.05,.035),3)
    for u in(ul,urr):q=[p(u,Y(u)-.2,d0),p(u,Y(u)-.2,d1),p(u,Y(u),d1),p(u,Y(u),d0)];quad(*(q if u==ul else q[::-1]),WO,tuple(c*.7 for c in sof),10)
    return Y
def gutter(f,u,y,d0,d1,t=h('#a3a7a6')):
    tube([f.p(u,y,d1),f.p(u,y,d0)],.065,8,ME,t,8,arc=(.0,.5) if 0 else (0,1))
def pipe(P,t=h('#b4b7b5'),r=.045):tube(P,r,8,ME,t,14)
def scroll(c,ux,uy,r,turn,s,t):
    P=[]
    for i in range(18):a=i/17*turn*2*np.pi;q=r*(1-i/17*.8);P.append(np.array(c)+ux*math.cos(a)*q*s+uy*math.sin(a)*q)
    tube(P,.006,3,ME,t,1)
def ironrail(f,u0,u1,y,d,t,step=.122,H=.95,belly=.13):
    p=f.p;prof=[(0,0),(.05,.45),(.12,.85),(.22,1),(.33,.82),(.44,.42),(.54,.10),(.66,-.05),(.80,0),(1,0)]
    def run(P0,dirv,out,L):
        n=max(2,int(round(L/step)));up=np.array([0,1,0])
        for i in range(n+1):
            b=P0+dirv*(L*i/n);k=.012 if i%8 else .02;tube([b+up*(.07+(H-.07)*a)+out*belly*o for a,o in prof],k*.62,4,ME,t,1)
        for hh,e,w in((H,.04,.012),(H-.075,.012,.012),(.075,.016,.014)):beam(P0+up*hh,P0+dirv*L+up*hh,w,e,up,ME,t,30)
        for q in range(max(1,int(L/2.4))):
            c=P0+dirv*(L*(q+.5)/max(1,int(L/2.4)))+up*(H-.16)
            for s in(-1,1):scroll(c+dirv*s*.12,dirv,up,.07,1.3,s,t);scroll(c+dirv*s*.27+up*.01,dirv,up,.05,1.2,-s,t)
    L=u1-u0;run(p(u0,y,d),f.u,f.n,L);run(p(u0,y,.03),f.n,-f.u,d-.03);run(p(u1,y,.03),f.n,f.u,d-.03)
# ============================== A : 1798, maison de gauche
A=F(1491.05,-1011.0,.021);W=9.9;G=1550.80;cre=h('#ece5d6');och=h('#cbb591');stA=h('#afa596');SHA=h('#9c7159');rf=lambda u:1561.95-.43*abs(u-4.75)
yb=1558.86;win=[(1.62,2.78,1556.96,1558.08),(4.48,5.64,1556.96,1558.08),(7.30,8.46,1556.96,1558.08)];pf=[(1.75,2.83,1553.24,1555.36),(4.72,5.72,1553.24,1555.36),(7.42,8.42,1553.24,1555.36)]
gA=(6.92,8.92,G,1552.80)
wall(A,0,W,1553.02,yb,win+pf,CR,cre,85,rm=CR,rt=tuple(min(1,c*1.03) for c in cre))
wall(A,0,W,G-.6,1553.02,[gA],BL,stA,85,rev=.16,rm=CO,rt=h('#b9ab92'))
quad(A.p(0,yb,0),A.p(W,yb,0),A.p(W,yb,-.03),A.p(0,yb,-.03),CR,cre,20)
top=lambda u:rf(u)-.205
lu=(4.80,5.28,1559.88,1560.36)
boards(A,0,lu[0],yb,top,.092,-.012,WO,h('#ad7352'),.11,75);boards(A,lu[1],5.30,yb,top,.085,-.012,WO,h('#ad7352'),.11,75);boards(A,5.30,W,yb,top,.092,-.012,WO,h('#ad7352'),.11,75)
boards(A,lu[0],lu[1],yb,lu[2],.09,-.012,WO,h('#ad7352'),.11,75);boards(A,lu[0],lu[1],lu[3],top,.09,-.012,WO,h('#ad7352'),.11,75)
quad(A.p(lu[0],lu[2],-.18),A.p(lu[1],lu[2],-.18),A.p(lu[1],lu[3],-.18),A.p(lu[0],lu[3],-.18),IN,(.05,.04,.035),20);frame(A,lu[0]-.02,lu[1]+.02,lu[2]-.02,lu[3]+.02,.0,.04,.16,WO,h('#8a4f30'))
box(A,0,W,yb-.015,yb+.02,-.02,.012,WO,h('#7a4429'),60,'b')
for i,(a,b,c,e) in enumerate(win): # linteaux débordants, coffre, lisse d'appui
    box(A,a-.24,b+.26,e+.08,e+.20,-.05,.16,CO,h('#e2d6bf'),70,'b');brn=h('#6d4128')
    box(A,a,b,e-.16,e,-.2,-.12,WO,brn,40,'b');sash(A,a,b,c+.02,e-.16,-.13,h('#875232'));box(A,a,b,c+.24,c+.30,-.10,-.05,WO,h('#5a3726'),50)
    for u in(a+.3,(a+b)/2,b-.3):box(A,u-.02,u+.02,c,c+.24,-.09,-.06,WO,h('#5a3726'),20)
for a,b,c,e in pf:box(A,a-.45,b+.42,e+.10,e+.23,-.05,.14,CO,h('#e2d6bf'),70,'b')
a,b,c,e=pf[0];shutter(A,a,(a+b)/2-.004,c,e,SHA,0,.16,-.05,6,False);shutter(A,(a+b)/2+.004,b,c,e,SHA,1,.16,-.05,6,False)
for a,b,c,e in pf[1:]:
    sash(A,a,b,c,e,-.13,h('#a85f3a'),.42,2,'full');shutter(A,a-.58,a-.04,c+.03,e-.0,SHA,1,.13);shutter(A,b+.04,b+.58,c+.03,e-.0,SHA,0,.13)
for u,y,r in((6.95,1555.98,.09),(7.95,1555.95,.11),(9.42,1555.90,.12)): # reprises de ciment
    P=[A.p(u+r*(.7+.6*rng.random())*math.cos(k)*1.2,y+r*(.7+.5*rng.random())*math.sin(k),.004) for k in np.arange(0,6.28,.3927)]
    for i in range(0,16,2):quad(A.p(u,y,.004),P[i],P[(i+1)%16],P[(i+2)%16],CO,h('#b9b4a6'),30)
# balcon de bois : cotes relevées sur les vues rapprochées
bu0,bu1,by,bd=.40,9.68,1553.26,1.20;wd=h('#8a6250')
for i in range(9):box(A,bu0,bu1,by-.045,by,.02+i*.133,.02+(i+1)*.133-.008,WW,h('#8d7a66'),26,'',.08)
for u in(.62,2.05,3.45,4.85,6.25,7.62,8.89,9.58): # consoles d'acier scellées dans le mur
    box(A,u-.045,u+.045,by-.055,by-.045,-.1,bd-.02,ME,h('#34302d'),16);box(A,u-.004,u+.004,by-.14,by-.05,-.1,bd-.02,ME,h('#34302d'),16);box(A,u-.045,u+.045,by-.15,by-.14,-.1,bd-.02,ME,h('#3a3430'),16)
box(A,bu0,bu1,by-.10,by+.012,bd-.02,bd+.015,WW,h('#94775a'),50,'',0);box(A,bu0,bu1,by+.012,by+.03,bd-.05,bd+.03,WW,h('#4c3b30'),40,'',0)
box(A.side(bu1,0,1),0,bd,by-.10,by+.012,-.01,.02,WW,h('#6e5642'),30,'',0)
PB=[(0,.036),(.025,.050),(.075,.054),(.115,.050),(.145,.038),(.175,.036),(.215,.047),(.265,.053),(.315,.047),(.345,.037),(.375,.037),(.415,.047),(.465,.053),(.515,.047),(.55,.037),(.58,.038),(.61,.049),(.645,.050),(.672,.036)]
def bal(f,P0,dv,out,L,posts):
    up=np.array([0,1,0.])
    for a,b in zip(posts,posts[1:]):
        n=int(round((b-a)/.186))-1
        for i in range(n):
            c=P0+dv*(a+(b-a)*(i+1)/(n+1))+out*.012;k=1+rng.normal(0,.10);g=rng.random()*.35;T=tuple((q*(1-g)+w*g)*k for q,w in zip(wd,h('#8a8074')));o=rng.random()*4;c=c+dv*rng.normal(0,.003);z0=.105+rng.normal(0,.004);S=PB
            for (ya,wa),(yb_,wb) in zip(S,S[1:]):
                ya+=z0;yb_+=z0;q=[c+up*ya-dv*wa,c+up*ya+dv*wa,c+up*yb_+dv*wb,c+up*yb_-dv*wb]
                for e,sg in((.012,1),(-.012,-1)):
                    r=[v+out*e for v in q];r=r if sg>0 else r[::-1];U=[(o+ya,o+.06-wa),(o+ya,o+.06+wa),(o+yb_,o+.06+wb),(o+yb_,o+.06-wb)];quad(*r,WW,T,26,U if sg>0 else U[::-1])
                for x0,x1,s in((-wa,-wb,-1),(wa,wb,1)):
                    r=[c+up*ya+dv*x0-out*.012,c+up*ya+dv*x0+out*.012,c+up*yb_+dv*x1+out*.012,c+up*yb_+dv*x1-out*.012];quad(*(r if s>0 else r[::-1]),WW,T,3)
    for y,w,t in((.205,.075,h('#a48d72')),(.665,.075,h('#957a60'))):beam(P0+up*y-out*.02,P0+dv*L+up*y-out*.02,w,.035,up,WW,t,30)
    beam(P0+up*.845,P0+dv*L+up*.845,.045,.055,up,WW,h('#8e7c69'),44)
    for u in posts:beam(P0+dv*u,P0+dv*u+up*.83,.05,.05,dv,WW,h('#735646'),24)
bal(A,A.p(bu0,by,bd-.03),A.u,A.n,bu1-bu0,[.03,2.4,4.8,7.2,9.25]);bal(A,A.p(bu1-.02,by,.03),A.n,A.u,bd-.06,[0,bd-.06]);bal(A,A.p(bu0+.02,by,.03),A.n,-A.u,bd-.06,[0,bd-.06])
garage(A,*gA[:2],G,gA[3],-.045,h('#8f6853'),.10);box(A,6.62,9.19,1552.80,1552.915,-.05,.05,CO,h('#efe7d6'),70,'b')
# cabane en tôles ondulées translucides adossée sous le balcon : 5,6 m de long, 3,7 à 4,1 m de profondeur, porte sur le flanc est
su0,su1,sdl,sdr=.44,6.03,4.08,3.74;SF=F.__new__(F);SF.o=A.p(su0,0,sdl);_v=A.p(su1,0,sdr)-SF.o;SL=float(np.linalg.norm(_v));SF.u=_v/SL;SF.n=np.array([-SF.u[2],0,SF.u[0]]);yT=lambda d:1553.02-.122*d
def corr(f,u0,u1,yb_,yt_,d,t,amp=.0115,w=.0765,dens=60,flat=False,tv=.05,o=0):
    n=max(1,int(round((u1-u0)/w*(6 if not flat else 1)))) if not flat else 3;p=f.p;fb=yb_ if callable(yb_) else(lambda u:yb_);ft=yt_ if callable(yt_) else(lambda u:yt_)
    for i in range(n):
        a,b=u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n;da,db=(d,d) if flat else(d+amp*math.sin(a/w*2*np.pi),d+amp*math.sin(b/w*2*np.pi));q=[(a+o,fb(a)%50),(b+o,fb(b)%50),(b+o,ft(b)%50),(a+o,ft(a)%50)]
        quad(p(a,fb(a),da),p(b,fb(b),db),p(b,ft(b),db),p(a,ft(a),da),PL if flat else FB,t,dens,q)
FT=lambda u:yT(sdl+(sdr-sdl)*u/SL)-.045
for i,(a,b,t,e,lo) in enumerate(((0,.47,'#d9d2bd',0,0),(.44,1.36,'#dcd5c0',.006,0),(1.33,2.25,'#d6cdb2',0,0),(2.22,3.14,'#d3caae',.006,.0),(3.11,4.03,'#d8cfb4',0,.03),(4.00,4.82,'#d5ccb0',.006,0),(4.79,5.32,'#dad1b6',0,0))):corr(SF,a,b,1550.30+lo,FT,e,h(t),o=i*.0765*37)
corr(SF,5.29,SL+.01,1550.35,FT,.012,h('#d6cdb4'),flat=True,o=31);corr(SF,-.16,.22,1550.30,1551.35,.02,h('#cfc8b2'),o=.0765*500)
SE=F.__new__(F);SE.o=A.p(su1,0,0);SE.u=-A.n;SE.n=A.u # flanc est : u négatif vers l'avant
de0,de1=-1.80,-.98;yd=1552.50
corr(SE,-sdr,-2.86,1550.3,lambda u:yT(-u)-.05,0,h('#a89a76'),o=.0765*650);corr(SE,-2.89,de0-.02,1550.3,lambda u:yT(-u)-.05,.006,h('#a2936c'),o=.0765*780);corr(SE,de0-.02,de1+.02,yd+.03,lambda u:yT(-u)-.05,.004,h('#a89a72'),o=.0765*832);corr(SE,de1+.02,-.02,1550.3,lambda u:yT(-u)-.20,0,h('#a1946f'),o=.0765*910)
corr(SE,de0+.03,de1-.03,1550.74,yd-.02,.012,h('#b3a36f'),o=.0765*1040)
for y in(1550.72,1551.42,1551.78,yd-.03):box(SE,de0+.03,de1-.03,y,y+.035,.0,.030,WW,h('#80724f'),40,'b')
for u in(de0-.005,de1-.02):box(SE,u,u+.025,1550.66,yd+.03,-.02,.022,WW,h('#4a3c2c'),30,'b')
box(SE,de0,de1,yd,yd+.03,-.02,.022,WW,h('#4a3c2c'),30,'b');box(SE,de0+.05,de0+.09,1551.70,1551.80,.03,.06,ME,h('#3a332c'),30)
for y in(1552.0,1551.1):box(SE,de1-.05,de1+.03,y,y+.09,.022,.034,ME,h('#4a3a2e'),30)
quad(SE.p(de1,yT(.9)-.20,-.05),SE.p(-.02,yT(0)-.20,-.05),SE.p(-.02,yT(0),-.05),SE.p(de1,yT(.9),-.05),IN,(.05,.045,.04),10)
beam(SE.p(de1-.1,yT(1.05)-.12,.035),SE.p(-.0,yT(0)-.12,.035),.10,.07,(0,1,0),WW,h('#5d4b38'),20);box(SE,-.99,-.93,yT(.95)-.20,yT(.95)-.06,-.02,.10,WW,h('#6a5640'),20)
SW=F.__new__(F);SW.o=A.p(su0,0,0);SW.u=A.n;SW.n=-A.u # flanc ouest, plus ancien
corr(SW,.02,.55,1550.8,lambda u:yT(u)-.05,0,h('#b3aea0'),w=.13,amp=.018,o=.0765*1170);corr(SW,.52,1.30,1550.7,lambda u:yT(u)-.05,.004,h('#a8a08c'),o=.0765*1235);corr(SW,1.27,2.7,1550.5,lambda u:yT(u)-.05,0,h('#b5a98a'),o=.0765*1300);corr(SW,2.67,sdl,1550.3,lambda u:yT(u)-.05,.006,h('#c4b896'),o=.0765*1430);corr(SW,.85,2.1,1552.12,lambda u:yT(u)-.05,.022,h('#aba694'),o=.0765*1560)
# toit : tôles ondulées, chevrons, neige en plaques
RL=lambda u:sdl+(sdr-sdl)*(u-su0)/(su1-su0);n=int((su1-su0+.36)/.0765*5)
for i in range(n):
    a,b=su0-.16+(su1-su0+.36)*i/n,su0-.16+(su1-su0+.36)*(i+1)/n;f1,f2=[.0115*math.sin(u/.0765*2*np.pi) for u in(a,b)];g1_,g2_=[.02*math.floor((u-su0)/.9)%.04 for u in(a,b)];ea,eb=RL(a)+.15+g1_,RL(b)+.15+g2_;p=A.p;t=h('#a59f8e')
    for d0,d1,e in((0,.5,0),(.5,1,.0)):quad(p(a,yT(ea*d1)+f1,ea*d1),p(b,yT(eb*d1)+f2,eb*d1),p(b,yT(eb*d0)+f2,eb*d0),p(a,yT(ea*d0)+f1,ea*d0),FB,t,14)
for u in(.50,1.02,1.50,2.35,3.20,3.98,4.60,5.24,5.93):beam(A.p(u,yT(0)-.075,.03),A.p(u,yT(RL(u)+.10)-.075,RL(u)+.10),.095,.065,(0,1,0),WW,h('#93603c'),30)
beam(SF.p(0,FT(0)-.03,-.05),SF.p(SL,FT(SL)-.03,-.05),.08,.05,(0,1,0),WW,h('#7a5a3c'),8)
def nap(P,m,t,dens): # nappe lissée : normales rangées dans les coordonnées de texture
    P=np.asarray(P,float);gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N_=np.cross(gu,gv);N_/=np.linalg.norm(N_,axis=2,keepdims=True)+1e-9;N_=np.where(N_[...,1:2]<0,-N_,N_);U=np.stack([N_[...,0]+1,N_[...,2]+1],-1)
    for j in range(P.shape[0]-1):
        for i in range(P.shape[1]-1):
            q=[(j+1,i),(j+1,i+1),(j,i+1),(j,i)];quad(*[P[k] for k in q],m,t,dens,[U[k] for k in q])
import cv2
def bruit(w,h_,s,seed):r=np.random.default_rng(seed);return cv2.resize(r.random((max(2,int(h_/s)+2),max(2,int(w/s)+2))).astype(np.float32),(w,h_),interpolation=cv2.INTER_CUBIC)-.5
un=np.linspace(su0-.10,5.55,74);dn=np.linspace(1.22,1,13);b1,b2=bruit(74,13,7,3),bruit(74,13,2.5,4)
P=np.zeros((13,74,3))
for j in range(13):
    for i,u in enumerate(un):
        e=RL(u)+.17;d=1.15+(e-1.15)*j/12;k=np.clip(1.0+b1[j,i]*2.2+(d-2.6)*.55-max(0,(u-4.7))*1.3,0,1)*min(1,(u-un[0])/.1+.2)*min(1,(un[-1]-u)/.25);th=.055*k*k*(3-2*k)+.012*b2[j,i]*k;P[j,i]=A.p(u,yT(d)+.006+(th if k>.05 else -.03)-(.035 if j==12 else 0),d)
nap(P,SN,(.93,.95,.98),24)
for k,(u,w_) in enumerate(((6.30,.10),(6.42,.06),(6.50,.05))):beam(A.p(u,G+.0,.42+.05*k),A.p(u-.12+.05*k,G+1.15-.2*k,.05),w_,.025,A.n,WW,h('#a08a6c'),30)
box(A,6.16,6.42,G-.02,G+.24,.45,.72,CO,h('#9b968a'),30);kc=[A.p(6.62,G+.02,.42),A.p(6.66,G+.60,.16)]
for k in range(6):q=kc[0]*(1-k/5)+kc[1]*k/5;beam(q-A.u*0,q+A.u*.30,.05,.012,kc[1]-kc[0],WW,h('#b98f58'),40)
for s_ in(0,.29):beam(kc[0]+A.u*s_,kc[1]+A.u*s_,.03,.05,A.u,WW,h('#b98f58'),40)
# murs latéraux, arrière
AD=7.0;R=A.side(W,0,1);sw=[(5.1,5.9,1557.28,1558.46),(4.35,5.10,1553.06,1555.10),(5.75,6.45,1553.75,1554.95)];wt=1559.30
wall(R,0,AD,1553.02,wt,sw,CR,och,60);wall(R,0,AD,G-.6,1553.02,[],BL,stA,8)
sash(R,*sw[0],-.16,h('#6b4430'));sash(R,*sw[2],-.15,h('#8a4a30'));box(R,sw[1][0],sw[1][1],sw[1][2],sw[1][3],-.17,-.12,WO,h('#6e4430'),40,'b')
for u in np.arange(5.2,5.9,.12):box(R,u-.009,u+.009,1557.28,1558.46,-.05,-.03,ME,h('#3c3633'),20)
for u0,u1 in((5.32,5.72),(6.48,6.88)):boards(R,u0,u1,1553.72,1555.0,.1,.05,WW,h('#a2573a'),.08,40)
box(R,3.75,4.10,1555.95,wt,-.02,.20,CR,h('#d2bd95'),45,'b');box(R,3.72,4.13,1555.86,1555.95,-.02,.24,CO,h('#55504a'),20,'b')
Lf=A.side(0,-AD,-1);wall(Lf,0,AD,G-.6,wt,[(3,3.8,1556.8,1557.9)],CR,och,30);sash(Lf,3,3.8,1556.8,1557.9,-.14,h('#5f3a27'))
# pignon arrière en crépi ocre : volet orange, fenêtre à barreaux, reprises de ciment, pannes
N=F.__new__(F);N.o=A.p(W,0,-AD);N.u=-A.u;N.n=-A.n;nu=lambda X:1500.95-X;pB=(nu(1499.55),nu(1497.85),1556.26,1558.40);wB=(nu(1496.35),nu(1495.55),1557.25,1558.35)
wall(N,0,W,1552.8,wt,[pB,wB],CR,och,60);rn=lambda u:1561.95-.43*abs((W-u)-4.75)-.22
nn_=14
for i in range(nn_):a,b=W*i/nn_,W*(i+1)/nn_;p=N.p;quad(p(a,wt,0),p(b,wt,0),p(b,max(wt,rn(b)),0),p(a,max(wt,rn(a)),0),CR,och,60,[(a,wt%50),(b,wt%50),(b,rn(b)%50),(a,rn(a)%50)])
um=W-4.75;quad(N.p(um-.4,rn(um-.4)-.01,0),N.p(um+.4,rn(um+.4)-.01,0),N.p(um,rn(um),0),N.p(um,rn(um),0),CR,och,30)
for k in(0,1):a=pB[0]+k*(pB[1]-pB[0])/2;boards(N,a+.006,a+(pB[1]-pB[0])/2-.006,pB[2]+.02,pB[3]-.02,.14,-.05,WO,h('#c06a35'),.05,60)
box(N,pB[0]-.22,pB[1]+.16,pB[3],pB[3]+.24,-.02,.008,CO,h('#a59f92'),50,'b');sash(N,*wB,-.16,h('#6b4430'))
for u in np.arange(wB[0]+.08,wB[1],.115):box(N,u-.012,u+.012,wB[2],wB[3],-.04,-.015,WW,h('#8a6b48'),30)
def patch(f,u,y,rr,t):
    P=[f.p(u+rr*(.75+.45*rng.random())*math.cos(k),y+rr*(.75+.45*rng.random())*math.sin(k),.006) for k in np.arange(0,6.28,.3927)]
    for i in range(0,16,2):quad(f.p(u,y,.006),P[i],P[(i+1)%16],P[(i+2)%16],CO,t,30)
patch(N,nu(1495.0),1560.05,.42,h('#a39f95'))
for x,y,q in((1495.6,1560.75,.13),(1496.4,1560.55,.11),(1493.9,1560.2,.12),(1493.2,1559.95,.09),(1498.5,1559.75,.14),(1499.2,1559.6,.08),(1492.3,1559.5,.10),(1500.2,1558.9,.16),(1498.0,1556.0,.2)):patch(N,nu(x),y,q,h('#a8a398'))
for x in(1500.85,1498.1,1493.3,1491.05):u=nu(x);box(N,u-.11,u+.11,rn(u)-.34,rn(u)-.02,-.05,.72,CO,h('#cfcabd'),45,'b')
# bûcher adossé, toit de tôle enneigé
b0,b1=nu(1497.35),nu(1490.4);p=N.p;yg=1554.15
quad(p(b0-.1,1556.62,2.55),p(b1+.1,1556.62,2.55),p(b1+.1,1557.22,0),p(b0-.1,1557.22,0),TN,h('#8b9094'),16);quad(p(b0-.1,1557.19,0),p(b1+.1,1557.19,0),p(b1+.1,1556.59,2.55),p(b0-.1,1556.59,2.55),WW,h('#5b4a3c'),8)
box(N,b0-.1,b1+.1,1556.50,1556.62,2.45,2.53,WW,h('#6b5a4a'),30)
for u in(b0,(b0+b1)/2-.9,(b0+b1)/2+1.2,b1):box(N,u-.07,u+.07,yg,1556.52,2.35,2.49,WW,h('#6f5d4c'),20)
boards(N.side(b0-.02,0,-1),0,2.5,yg,1556.6,.16,0,WW,h('#8b7a68'),.12,24)
for u0,u1 in((b0+.25,(b0+b1)/2-1.0),((b0+b1)/2-.75,(b0+b1)/2+1.1),((b0+b1)/2+1.35,b1-.15)):
    row=0;y=yg+.07
    while y<1556.25:
        u=u0+.07+(row%2)*.065
        while u<u1-.05:
            q=.052+.016*rng.random();c=N.p(u,y+rng.normal(0,.008),2.12+rng.normal(0,.035));t=[h('#a8714a'),h('#8d5c3d'),h('#b98a5e'),h('#76503a')][rng.integers(4)];V_=[c+N.u*q*math.cos(k)+np.array([0,q*math.sin(k),0]) for k in np.arange(0,6.28,1.0472)]
            quad(V_[0],V_[1],V_[2],V_[3],WW,t,14);quad(V_[0],V_[3],V_[4],V_[5],WW,t,14)
            for k in range(6):quad(V_[k],V_[(k+1)%6],V_[(k+1)%6]-N.n*.25,V_[k]-N.n*.25,WW,h('#4e3b2e'),1)
            u+=.128
        y+=.108;row+=1
    quad(N.p(u0,yg,1.9),N.p(u1,yg,1.9),N.p(u1,1556.4,1.9),N.p(u0,1556.4,1.9),IN,(.05,.04,.035),4)
# passerelle enneigée vers la porte et clôture de bois
q0,q1=nu(1501.2),nu(1497.45);box(N,q0,q1,1555.95,1556.20,0,4.2,CO,h('#b9b4a8'),16,'b');box(N,q0,q1,1556.20,1556.30,.02,4.2,SNW:=IN,(.90,.92,.95),24,'bo')
fw=h('#5a4a3c')
for d in(.15,1.45,2.8,4.1):box(N,q0+.04,q0+.13,1556.1,1557.25,d-.045,d+.045,WW,fw,20)
for y in(1556.55,1557.08):beam(N.p(q0+.085,y+rng.normal(0,.03),0),N.p(q0+.085,y+rng.normal(0,.03),4.2),.08,.05,(0,1,0),WW,fw,16)
Y=roof(A,W,4.75,1561.95,.43,-1.25,11.0,-7.95,1.08,h('#8f9698'),h('#96582f'))
for u in(.08,2.40,7.40,9.80):box(A,u-.10,u+.10,Y(u)-.52,Y(u)-.215,-.05,.98,CO,h('#d6d2c6'),55,'b')
for d in np.arange(-7.5,1.0,.62):
    for u0,u1 in((W+.02,10.95),(-1.2,-.02)):beam(A.p(u0,Y(u0)-.27,d),A.p(u1,Y(u1)-.27,d),.12,.08,(0,1,0),WO,h('#6e3c26'),16)
gutter(A,11.07,Y(11.0)-.10,-7.95,1.1);gutter(A,-1.32,Y(-1.25)-.10,-7.95,1.1)
yy=Y(11.0)-.14;pipe([A.p(11.05,yy,.86),A.p(11.0,yy-.12,.84),A.p(10.15,yy-.42,.12),A.p(10.02,yy-.58,.07),A.p(10.0,1555,.07),A.p(9.98,G+.03,.07)]);yy=Y(-1.25)-.14
pipe([A.p(-1.3,yy,.8),A.p(-1.22,yy-.12,.78),A.p(-.2,yy-.40,.12),A.p(-.10,yy-.55,.07),A.p(-.08,G+.05,.07)])
for y in np.arange(1552,1559,1.9):box(A,9.945,10.055,y,y+.022,.0,.118,ME,h('#c4c8c0'),10)
def cheminee(f,u,d,y0,y1,w,e,t):
    box(f,u-w/2,u+w/2,y0,y1,d-e/2,d+e/2,CR,t,40)
    for a in(-1,1):
        for b in(-1,1):box(f,u+a*(w/2-.1)-.08,u+a*(w/2-.1)+.08,y1+.05,y1+.23,d+b*(e/2-.08)-.07,d+b*(e/2-.08)+.07,CO,t,14)
    box(f,u-w/2-.09,u+w/2+.09,y1,y1+.05,d-e/2-.09,d+e/2+.09,CO,h('#8c8a80'),24);box(f,u-w/2-.13,u+w/2+.13,y1+.23,y1+.28,d-e/2-.13,d+e/2+.13,CO,h('#7d7c74'),24)
cheminee(A,5.95,-3.2,1560.9,1562.15,.72,.55,h('#e6e2d8'))
# ============================== garages et terrasse
T=F(1500.98,-1010.78,.005);gy=G+.01;tt=h('#d8d0c1');gg=[(.10,2.22,gy,1552.84),(2.52,4.76,gy,1552.84)]
wall(T,0,5.14,gy-.6,1552.92,gg,PL,tt,85,rev=.12,rm=CO,rt=tt);box(T,-.02,5.22,1552.92,1553.06,-7.2,.10,CO,h('#968b79'),55,'b')
garage(T,*gg[0],-.035,h('#a07261'),.07,wm=WP,gv=(.46,.54,.58));garage(T,*gg[1],-.035,h('#9f715f'),.08,wm=WP,gv=(.42,.50,.55))
Tr=T.side(5.14,0,1);wall(Tr,0,7.2,gy-.6,1552.92,[],PL,tt,40)
ir=h('#4b4540')
def bars(f,u0,u1,y,H,d,t,st=.125):
    for u in np.arange(u0,u1+.01,st):box(f,u-.0048,u+.0048,y+.06,y+H,d-.0048,d+.0048,ME,t,1,'')
    for q,w in((y+H,.022),(y+H-.12,.008),(y+.07,.012)):box(f,u0,u1,q-w/2,q+w/2,d-.016,d+.016,ME,t,30)
    for u in np.arange(u0,u1+.1,(u1-u0)/3):box(f,u-.010,u+.010,y,y+H,d-.010,d+.010,ME,t,8)
[scroll(T.p(u+s_*.13,1553.06+.86,.02),T.u,np.array([0,1,0]),.075,1.3,s_,ir) for u in(.9,2.6,4.3) for s_ in(-1,1)];bars(T,.1,5.14,1553.06,1.0,.02,ir);bars(Tr,0,6.6,1553.06,1.0,.03,ir)
# escalier vers la terrasse
E=F(1506.16,-1010.35,.012);n=14;ew=1.28;g0=1550.50;sr=(1553.0-g0)/n
for i in range(n):
    y=g0+sr*(i+1);d=-.26*i;box(E,0,ew,y-sr,y,d-.30,d,CO,h('#8b7c68'),50,'blr',.05)
box(E,0,ew,1552.9,1553.0,-7,-.26*n,CO,h('#b5aa96'),12,'blr')
wr=[E.p(ew-.04,g0+1.0,.15),E.p(ew-.04,1554.0,-.26*n),E.p(ew-.04,1554.0,-5.2)];tube(wr,.022,7,ME,h('#b9b2a4'),24)
for k in(0,.33,.66,1):q=wr[0]*(1-k)+wr[1]*k;tube([q,q-[0,.98,0]],.016,6,ME,h('#8d877c'),6)
# girouette-moulin sur un petit socle, seau, plaque
mo=T.p(4.95,0,-.05);mo[1]=1553.06;gx=F(mo[0]-.17,mo[2],0);box(gx,0,.34,1553.06,1553.95,-.17,.17,RU,h('#a89c88'),30);box(gx,-.08,.42,1553.95,1554.0,-.25,.25,CO,h('#77736a'),14);box(gx,.05,.29,1554.0,1554.28,-.12,.12,CO,h('#d9d5cb'),14)
for k in range(4):
    a=k*math.pi/2+.35;e=np.array([math.cos(a),math.sin(a),0]);f_=np.array([-math.sin(a),math.cos(a),0]);c=mo+np.array([0,1.22,.2]);quad(c+e*.06-f_*.03,c+e*.42-f_*.11,c+e*.42+f_*.11,c+e*.06+f_*.03,ME,h('#eeeeea'),40)
sx=E.p(ew+.12,g0-.02,.35);pass
# ============================== 1798 : maison de droite
B=F(1507.40,-1010.70,.09);WB=8.0;GB=1550.18;bei=h('#e2d6bd');wh=h('#ece9e2');SB=h('#8d6955');ybB=1557.68;rB=lambda u:1559.90-.394*abs(u-4.0)
wh1=(1.26,2.30,1555.47,1557.44);wh2=(5.86,6.98,1555.47,1557.42);wb1=(1.26,2.30,1552.68,1554.78);wb2=(5.80,6.86,1552.68,1554.78);g1=(1.08,3.58,GB,1552.16);g2=(4.52,6.98,GB,1552.16)
wall(B,0,WB,1552.12,ybB,[wh1,wh2,wb1,wb2],PL,wh,95);wall(B,0,WB,GB-.6,1552.12,[g1,g2],RU,h('#cfc8bb'),85,rev=.18,rm=CO,rt=h('#bdb3a2'))
lB=(3.72,4.40,1558.42,1559.00);lam=h('#7d5a42');uB=lambda y:(max(0,4-(1559.70-y)/.394),min(WB,4+(1559.70-y)/.394))
def ug1(y):l,r=uB(y);return(l,min(r,lB[0])) if lB[2]<y<lB[3] else (l,r)
boards(B,0,0,ybB,1559.68,.050,-.004,WO,lam,.07,75,True,ug1,.010,.022)
boards(B,0,0,lB[2],lB[3],.050,-.004,WO,lam,.07,75,True,lambda y:(lB[1],uB(y)[1]),.010,.022)
quad(B.p(0,ybB,-.03),B.p(WB,ybB,-.03),B.p(WB,rB(WB)-.2,-.03),B.p(4,1559.7,-.03),IN,(.10,.06,.04),8);quad(B.p(0,ybB,-.03),B.p(4,1559.7,-.03),B.p(0,rB(0)-.2,-.03),B.p(0,ybB,-.03),IN,(.10,.06,.04),8)
frame(B,*lB,.02,.05,.14,WO,h('#7a4429'));quad(B.p(lB[0],lB[2],-.08),B.p(lB[1],lB[2],-.08),B.p(lB[1],lB[3],-.08),B.p(lB[0],lB[3],-.08),GL,(1,1,1),20);quad(B.p(lB[0],lB[2],-.3),B.p(lB[1],lB[2],-.3),B.p(lB[1],lB[3],-.3),B.p(lB[0],lB[3],-.3),IN,(.12,.12,.11),8)
sash(B,*wh1,-.13,h('#80583f'),0,0,'side');sash(B,*wb1,-.13,h('#7d5a44'),.36,0,'full');sash(B,*wb2,-.13,h('#86593f'),.40,0,'full')
a,b,c,e=wh2;shutter(B,a,(a+b)/2-.004,c,e,SB,0,.09,-.02,5,False);shutter(B,(a+b)/2+.004,b,c,e,SB,1,.09,-.02,5,False)
for a,b,c,e in(wh1,wb1,wb2):shutter(B,a-.66,a-.06,c+.03,e+.10,SB,1,.08);shutter(B,b+.06,b+.70,c+.03,e+.10,SB,0,.08)
for y,u0,u1 in((1555.42,.12,7.80),(1552.62,.12,8.25)):
    p=B.p;D=1.12;tk=.17;cc=h('#e6dcc6')
    quad(p(u0,y,D),p(u1,y,D),p(u1,y,0),p(u0,y,0),CO,h('#cfc6b4'),50);quad(p(u0,y-.10,D),p(u1,y-.10,D),p(u1,y,D),p(u0,y,D),PL,cc,95);quad(p(u0,y-tk,0),p(u1,y-tk,0),p(u1,y-.10,D),p(u0,y-.10,D),PL,cc,60)
    quad(p(u0,y-tk,0),p(u0,y-.10,D),p(u0,y,D),p(u0,y,0),PL,cc,50);quad(p(u1,y-.10,D),p(u1,y-tk,0),p(u1,y,0),p(u1,y,D),PL,cc,50);ironrail(B,u0+.05,u1-.05,y,D-.07,h('#35302d'))
box(B,.6,7.95,1552.12,1552.45,-.02,.05,PL,h('#e4dcca'),70,'b')
garage(B,*g1[:2],GB+.02,g1[3],-.03,h('#9a7464'),.05,gv=(.26,.31,.34));garage(B,*g2[:2],GB+.02,g2[3],-.03,h('#9b7565'),.05,gv=(.24,.29,.32))
[box(B,2.0+k*.06,2.06+k*.06,1552.21+.018*math.sin(k*.75+.4),1552.40+.022*math.sin(k*.75+1.2),.05,.072,WO,h('#a5673f'),60,'b') for k in range(9)];box(B,3.93,4.07,1552.24,1552.38,.05,.20,ME,h('#a08d72'),40,'b') # enseigne ondulée, applique
box(B,3.98,4.32,1551.15,1551.50,0,.15,ME,h('#6b706e'),40,'b')
BD=7.4;wB2=1558.02;Bl=B.side(0,-BD,-1);fw_=(.45,1.20,1556.32,1557.50);dw_=(1.60,2.30,1555.38,1557.48);db_=(1.65,2.35,1553.02,1555.0)
wall(Bl,0,BD,GB-.6,wB2,[fw_,dw_,db_],PL,bei,60);sash(Bl,*fw_,-.13,h('#5f3f2e'))
for y in np.arange(1556.42,1557.5,.2):box(Bl,.43,1.22,y,y+.014,.03,.045,ME,ir,10)
for u in np.arange(.5,1.2,.13):box(Bl,u,u+.014,1556.3,1557.52,.03,.045,ME,ir,10)
for q in(dw_,db_):
    frame(Bl,*q,-.08,.07,.06,WO,h('#74402a'),40)
    for i in range(6):
        for k in(0,1):a=q[0]+.09+k*(q[1]-q[0]-.16)/2;b=a+(q[1]-q[0]-.22)/2;c=q[2]+.12+i*(q[3]-q[2]-.2)/6;box(Bl,a,b,c,c+(q[3]-q[2]-.2)/6-.05,-.14,-.12,GL if i>1 else WO,(1,1,1) if i>1 else h('#74402a'),30,'btlro')
    quad(Bl.p(q[0],q[2],-.3),Bl.p(q[1],q[2],-.3),Bl.p(q[1],q[3],-.3),Bl.p(q[0],q[3],-.3),IN,(.09,.07,.05),6);box(Bl,q[0],q[1],q[2],q[3],-.16,-.15,WO,h('#74402a'),30,'btlro') if 0 else None
box(Bl,.2,3.7,1555.20,1555.36,0,.95,PL,bei,45,'b');ironrail(Bl,1.45,3.65,1555.36,.90,ir)
for i in range(3):box(Bl,.2-.3*(i+1),.2-.3*i,1554.9,1555.36-.15*(i+1),0,.95,CO,h('#b9ad98'),20,'b')
tube([Bl.p(-.75,1555.75,.92),Bl.p(.2,1556.32,.92),Bl.p(1.45,1556.32,.92)],.016,6,ME,ir,8)
for u in np.arange(-.7,1.45,.13):y=1555.36-.16*max(0,(.2-u)/.3);tube([Bl.p(u,y-.0,.92),Bl.p(u,min(1556.32,1555.78+.6*(u+.75)),.92)],.007,4,ME,ir,1)
for u0 in(.45,1.7,2.9):beam(Bl.p(u0,1554.45,.02),Bl.p(u0,1555.2,.75),.12,.1,Bl.n,PL,bei,12)
Br=B.side(WB,0,1);wall(Br,0,BD,GB-.6,wB2,[],PL,h('#ddd4c2'),25)
# pignon arrière : porte de grenier, escalier de bois, volets clos, conduit saillant
M_=F.__new__(F);M_.o=B.p(WB,0,-BD);M_.u=-B.u;M_.n=-B.n;mu=lambda X:(1515.38-X);gd=(mu(1512.35),mu(1511.65),1557.62,1559.30);vo=(mu(1514.55),mu(1513.45),1556.05,1557.25)
rm_=lambda u:1559.90-.394*abs((WB-u)-4.0)-.22
wall(M_,0,WB,1554.0,wB2,[vo,(gd[0],gd[1],gd[2],wB2)],PL,bei,60)
for i in range(16):
    a,b=WB*i/16,WB*(i+1)/16;p=M_.p;ya,yb2=max(wB2,rm_(a)),max(wB2,rm_(b))
    if a<gd[1] and b>gd[0]:
        if b>gd[1]:quad(p(gd[1],wB2,0),p(b,wB2,0),p(b,yb2,0),p(gd[1],rm_(gd[1]),0),PL,bei,40)
        if a<gd[0]:quad(p(a,wB2,0),p(gd[0],wB2,0),p(gd[0],rm_(gd[0]),0),p(a,ya,0),PL,bei,40)
        a2,b2=max(a,gd[0]),min(b,gd[1]);quad(p(a2,gd[3],0),p(b2,gd[3],0),p(b2,max(gd[3],rm_(b2)),0),p(a2,max(gd[3],rm_(a2)),0),PL,bei,40);continue
    quad(p(a,wB2,0),p(b,wB2,0),p(b,yb2,0),p(a,ya,0),PL,bei,40)
boards(M_,gd[0],gd[1],gd[2],gd[3],.12,-.10,WO,h('#8a5638'),.06,50);sm=(vo[0]+vo[1])/2;shutter(M_,vo[0],sm-.004,vo[2],vo[3],h('#6b3d2c'),0,.05,-.02,4,False);shutter(M_,sm+.004,vo[1],vo[2],vo[3],h('#6b3d2c'),1,.05,-.02,4,False)
cu_=mu(1509.55);box(M_,cu_-.36,cu_+.36,1554.0,rm_(cu_)+.1,-.02,.34,PL,bei,50,'b')
sw_=h('#7a4530');s0=mu(1512.6);box(M_,s0-.1,gd[1]+.15,1557.52,1557.60,0,.85,WW,sw_,30,'b')
u0,u1=gd[1]+.15,gd[1]+1.95
for d in(.10,.78):beam(M_.p(u0,1557.50,d),M_.p(u1,1554.95,d),.20,.05,(0,1,0),WW,sw_,30);beam(M_.p(u0,1558.45,d+.02),M_.p(u1,1555.9,d+.02),.08,.05,(0,1,0),WW,sw_,24)
for i in range(11):t=(i+.5)/11;u=u0+(u1-u0)*t;y=1557.5+(1554.95-1557.5)*t;box(M_,u-.11,u+.11,y-.02,y+.02,.10,.78,WW,sw_,24,'',.05)
for u,y0,y1 in((u0,1557.5,1558.5),(u1,1554.8,1555.95),(s0-.05,1557.5,1558.5)):
    for d in(.12,.80):box(M_,u-.04,u+.04,y0,y1,d-.04,d+.04,WW,sw_,20)
box(M_,s0-.05,u0,1558.42,1558.50,.78,.84,WW,sw_,20);box(M_,s0-.05,u0,1557.95,1558.03,.78,.83,WW,sw_,20)
for u in np.arange(u1-.02,u1+.72,.14):box(M_,u,u+.10,1554.95,1555.85,.8,.83,WW,h('#8a4a30'),24)
for u in(.12,WB/2-1.6,WB/2+1.7,WB-.12):q=rm_(u);box(M_,u-.08,u+.08,q-.26,q-.02,-.05,.62,WO,h('#7a4a33'),30,'b')
YB=roof(B,WB,4.0,1559.90,.394,-.70,8.72,-8.1,1.30,h('#8f9698'),h('#6e4b2f'))
for u in(.05,1.75,6.1,8.02):
    q0,q1=B.p(u,YB(u)-.30,-.02),B.p(u,YB(u)-.30,1.18);beam(q0,q1,.17,.11,(0,1,0),WO,h('#7d452b'),50);beam(B.p(u,YB(u)-.86,.02),B.p(u,YB(u)-.36,.72),.10,.09,B.n,WO,h('#85492d'),40)
for d in np.arange(-7.6,1.2,.6):
    for u0,u1 in((-.58,-.01),(WB+.01,8.76)):beam(B.p(u0,YB(u0)-.26,d),B.p(u1,YB(u1)-.26,d),.11,.08,(0,1,0),WO,h('#5b3322'),16)
gutter(B,-.78,YB(-.70)-.09,-8.1,1.32);gutter(B,8.80,YB(8.72)-.09,-8.1,1.32)
yy=YB(-.62)-.13;pipe([B.p(-.68,yy,1.0),B.p(-.62,yy-.16,.95),B.p(.10,yy-.55,.12),B.p(.14,yy-.72,.07),B.p(.16,1553,.07),B.p(.18,GB,.07)]);yy=YB(8.8)-.13;pipe([B.p(8.86,yy,1.0),B.p(8.78,yy-.14,.95),B.p(8.05,yy-.50,.12),B.p(8.02,yy-.66,.07),B.p(8.02,GB,.07)])
cheminee(B,2.6,-2.9,1558.7,1560.45,.55,.5,h('#e6dfd0'));cheminee(B,2.1,-7.05,1558.4,1561.25,.72,.6,bei);cheminee(B,3.5,-5.4,1559.0,1561.0,.62,.55,h('#e6dfd0'))
def dish(c,n,r,t,arm):
    n=np.array(n,float);n/=np.linalg.norm(n);a=np.cross(n,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(a,n);c=np.array(c);K=[0,.4,.75,1];M=24
    pt=lambda k,i:c+(a*math.cos(i/M*6.2832)+b*math.sin(i/M*6.2832)*1.08)*r*k+n*r*.28*k*k
    for j in range(3):
        for i in range(M):quad(pt(K[j],i),pt(K[j],i+1),pt(K[j+1],i+1),pt(K[j+1],i),ME,t,24)
    f=c+n*r*1.05-b*r*.15;tube([c-b*r*.95,f],.014,5,ME,h('#9c9c98'),2);tube([f,f+(c-f)*.12],.035,8,ME,h('#dddddd'),6);tube([c,c-n*.12,np.array(arm)],.022,6,ME,h('#8d8f8d'),6)
dish(B.p(.02,1556.95,.45),[-.35,.35,1],.38,h('#ecece8'),B.p(.05,1556.55,0))
dish(B.p(7.22,1553.58,1.44),[-.12,.22,1],.38,h('#d9c6b8'),B.p(7.22,1553.45,1.10)) # parabole fixée au garde-corps
ax=B.p(3.92,1559.55,1.36);tube([ax-[0,.55,0],ax+[0,.35,0]],.014,6,ME,h('#7d7f7c'),6);bm=B.u*.75+np.array([0,.32,0])
beam(ax-bm*.62,ax+bm*.62,.018,.018,(0,1,0),ME,h('#a5a7a4'),6)
for k in np.linspace(-.6,.6,8):q=ax+bm*k;pv=np.array([-.36,.93,0])*(.26-.05*k);tube([q-pv,q+pv],.006,4,ME,h('#b9bbb8'),2)
# ============================== végétation, talus, neige : positions relevées sur les vues rapprochées
rng=np.random.default_rng(11)
def tige(p,az,inc,L,r0,lv,t,feu=0,m=BK,cb=.13): # rameau courbe
    P=[np.array(p,float)];n=max(3,int(L/.21));d=np.array([math.cos(az)*math.sin(inc),math.cos(inc),math.sin(az)*math.sin(inc)]);dr=rng.normal(0,.05,3);kk=1+rng.normal(0,.12)
    for i in range(n):d=d+rng.normal(0,cb,3)+dr*.5+[0,.05,0];d/=np.linalg.norm(d);P.append(P[-1]+d*L/n)
    r=np.linspace(r0,r0*.38,n+1);tube(P,r,7 if r0>.017 else 5 if r0>.008 else 3,m,tuple(c*kk for c in t),1.4 if r0>.012 else .8)
    if lv>0:
        for i in range(max(1,int(n*.35)),n+1):
            for _ in range(int(rng.random()<.85)):
                a=az+rng.normal(0,1.2);tige(P[i],a,min(1.25,.25+abs(rng.normal(.35,.3))),L*(.30+.25*rng.random())*(1-.35*i/n),max(.0022,r[i]*.55),lv-1,t,feu,m,cb*1.15)
    if feu and lv<=1:
        for _ in range(rng.poisson(feu)):feuille(P[rng.integers(max(1,n//2),n+1)]+rng.normal(0,.03,3),.017+.013*rng.random(),[h('#86623f'),h('#96703f'),h('#6e4c33'),h('#7d6a42')][rng.integers(4)])
def feuille(c,s,col,plat=False):
    a=rng.normal(0,1,3);a[1]*=.15 if plat else 1;a/=np.linalg.norm(a);b=np.cross(a,[0,1,0] if plat else rng.normal(0,1,3));b/=np.linalg.norm(b)+1e-9;c=np.array(c);k=.75+.45*rng.random();cl=tuple(q*k for q in col);w=np.cross(a,b)*s*.35;quad(c-a*s,c-b*s*.55+a*s*.25+w,c+a*s*1.1,c,LF,cl,1);quad(c-a*s,c,c+a*s*1.1,c+b*s*.55+a*s*.2+w,LF,cl,1)
def ys(X,Z): # talus devant la cabane
    zl=-1006.1+(1497.2-X)*.21;k=np.clip((Z-(-1007.05-.02*(1497-X)))/(zl+1007.1),0,1);return 1550.60-.012*(1497-X)-.27*k
gris=h('#8a7f70');clair=h('#968571')
# érable étêté, penché, souche évasée
q0=A.p(2.10,0,4.46);q1=A.p(2.56,0,4.57);ax_=[[q0[0]+(q1[0]-q0[0])*t,1550.42+2.22*t,q0[2]+(q1[2]-q0[2])*t] for t in(0,.05,.12,.25,.42,.6,.78,.9,.97,1)]
for i in range(1,9):ax_[i][0]+=.02*math.sin(i*1.7);ax_[i][2]+=.015*math.cos(i*2.1)
tube(ax_,[.30,.235,.195,.172,.163,.158,.160,.172,.168,.12],18,BK,h('#8a7d6d'),40)
c=np.array(ax_[-1]);[quad(c+[0,.03,0],c+[.12*math.cos(a),0,.12*math.sin(a)],c+[.12*math.cos(a+.7),0,.12*math.sin(a+.7)],c+[.12*math.cos(a+1.4),0,.12*math.sin(a+1.4)],SN,(.93,.95,.98),20,[(1,1)]*4) for a in np.arange(0,6.28,1.4)]
def cepee(u,d,n,L,sp,t,r,feu,az0=0,lv=2,cut=0,ray=.12,inc=.32):
    b=A.p(u,0,d);y=float(ys(b[0],b[2]))-.04
    for i in range(n):
        a=az0+i*2.399+rng.normal(0,.2);q=[b[0]+ray*math.cos(a)*rng.random()**.5*sp[0],y,b[2]+ray*math.sin(a)*sp[1]*rng.random()**.5];tige(q,a,abs(rng.normal(inc,.12)),L*(.72+.38*rng.random()),r*(.7+.6*rng.random()),lv,t,feu)
    for i in range(cut):
        a=rng.random()*6.28;c=np.array([b[0]+(ray+.05)*math.cos(a),y+.03,b[2]+(ray+.03)*abs(math.sin(a))]);dv=np.array([.4*math.cos(a),.75,.4*abs(math.sin(a))+.25]);dv/=np.linalg.norm(dv);r_=.028+.02*rng.random();e=c+dv*(.10+.10*rng.random());tube([c,e],[r_*1.1,r_],8,BK,t,2)
        s1=np.cross(dv,[0,1,0]);s1/=np.linalg.norm(s1);s2_=np.cross(s1,dv);V_=[e+dv*.002+(s1*math.cos(k)+s2_*math.sin(k))*r_ for k in np.arange(0,6.28,.7854)]
        for k in(0,2,4,6):quad(e+dv*.003,V_[(k+2)%8],V_[(k+1)%8],V_[k],WW,h('#d59a68'),40)
cepee(3.24,4.30,10,3.3,(1.2,.7),gris,.027,1.6,.5,3,9);cepee(5.22,4.10,6,2.9,(1.1,.6),gris,.022,1.2,1.1,3,6)
cepee(6.62,3.60,11,3.5,(2.2,2.4),clair,.020,.4,.3,2,0,.16,.22);cepee(6.75,2.75,11,2.8,(1.6,2.6),clair,.013,.35,2,2,0,.18,.28);cepee(6.60,1.95,9,1.9,(1.4,2.4),clair,.007,.4,1,1,0,.15,.42)
shrub_=A.p(9.0,0,0)
# bordure de rondins en deux rangs, piquets et corde
Lz=lambda X:-1006.1+(1497.2-X)*.21
for k,(y,dz) in enumerate(((1550.10,.05),(1550.26,-.01))):
    X=1497.25-.12*k
    while X>1488.6:
        l=2.1+.8*rng.random();x2=max(1488.4,X-l);tube([[X,y+rng.normal(0,.01),Lz(X)+dz],[(X+x2)/2,y+rng.normal(0,.012),Lz((X+x2)/2)+dz+rng.normal(0,.015)],[x2,y+rng.normal(0,.01),Lz(x2)+dz]],[.076,.082,.070],10,BK,[h('#a59a86'),h('#938672'),h('#9d8f78')][rng.integers(3)],26);c=np.array([X+.001,y,Lz(X)+dz]);V_=[c+[0,.082*math.cos(a),.082*math.sin(a)] for a in np.arange(0,6.28,.7854)];[quad(c,V_[j],V_[(j+1)%8],V_[(j+2)%8],WW,h('#a98a62'),30) for j in(0,2,4,6)];X=x2-.03
pk=[(1497.05,-1006.45),(1496.75,-1006.35),(1494.6,-1005.95),(1492.4,-1005.5),(1490.3,-1005.35),(1489.9,-1006.9)]
for i,(x,z) in enumerate(pk):y=float(ys(x,z)) if x>1491 else 1550.5;tube([[x,y-.1,z],[x+rng.normal(0,.05),y+.62+.15*(i==1),z+rng.normal(0,.05)]],.013,6,BK,h('#7d4a33'),12)
co_=[(1498.25,1550.95,-1007.5)]+[(x,(float(ys(x,z)) if x>1491 else 1550.5)+.5,z) for x,z in pk]
for a,b in zip(co_,co_[1:]):a,b=np.array(a),np.array(b);tube([a+(b-a)*t-[0,.16*4*t*(1-t)*np.linalg.norm(b-a)/2.2,0] for t in np.linspace(0,1,8)],.006,4,WW,h('#b9b7ad'),3)
# herbes sèches, touffes d'iris, feuilles mortes
def brin(x,z,y,L,w,col,pen):
    a=rng.random()*6.28;d=np.array([math.cos(a),0,math.sin(a)]);s_=np.array([-d[2],0,d[0]])*w;b=np.array([x,y-.01,z]);m1=b+[0,L*.62,0]+d*L*pen*.35;m2=b+[0,L*(1-.35*pen),0]+d*L*pen;quad(b-s_,b+s_,m1+s_*.8,m1-s_*.8,LF,col,1);quad(m1-s_*.8,m1+s_*.8,m2+s_*.12,m2-s_*.12,LF,col,1)
hc=[h('#8f7a48'),h('#a08a55'),h('#7a6a3c'),h('#6f7438'),h('#5f6b30'),h('#93683a')]
for _ in range(2600):
    x=1490.8+7.3*rng.random();z0=-1007.0-.02*(1497-x);z1=Lz(x)-.05;z=z0+(z1-z0)*rng.random();brin(x,z,float(ys(x,z)),.04+.09*rng.random()**2,.0022+.002*rng.random(),hc[rng.choice(6,p=[.25,.25,.15,.15,.08,.12])],.3+.8*rng.random())
for _ in range(620): # pied des rejets, à l'angle est
    x=1497.35+.85*rng.random();z=-1006.6-2.0*rng.random();brin(x,z,1550.52+.05*rng.random()+.05*(-1006.6-z),.14+.30*rng.random(),.005+.006*rng.random(),hc[rng.choice(6,p=[.2,.25,.1,.2,.15,.1])],.5+.8*rng.random())
for _ in range(900):
    x=1490.8+7.4*rng.random();z=-1007.0+(Lz(x)+1006.95)*rng.random();feuille([x,float(ys(x,z))+.012,z],.022+.02*rng.random(),[h('#7b4f2b'),h('#96683a'),h('#5f4128'),h('#a4773f')][rng.integers(4)],True)
for _ in range(420): # feuilles au pied des murs et de la cabane
    x=1497.4+6*rng.random()**1.6;z=-1010.75+.10+.9*rng.random()**2.5+(.3 if x<1498.6 else 0);feuille([x,1550.86 if z<-1010 else 1550.80,z],.018+.02*rng.random(),[h('#7b4f2b'),h('#96683a'),h('#5f4128')][rng.integers(3)],True)
# herbes folles au pied des façades
for x,z,y,n_,H in((1500.75,-1010.55,1550.80,70,.20),(1500.2,-1010.5,1550.80,40,.13),(1506.2,-1009.95,1550.45,90,.18),(1508.6,-1010.1,1550.15,110,.26),(1507.7,-1010.0,1550.2,60,.18),(1503.4,-1010.65,1550.82,18,.10)):
    for _ in range(n_):brin(x+rng.normal(0,.17),z+abs(rng.normal(0,.07)),y,H*(.4+.8*rng.random()),.003+.003*rng.random(),hc[rng.choice(6,p=[.2,.2,.1,.25,.2,.05])],.4+.8*rng.random())
# bourrelet de neige au bord de la route, blocs et creux
def bourrelet(xs,zc,larg,ht,seed,y0f,nz=15):
    n=len(xs);b1,b2,b3=bruit(n,nz,9,seed),bruit(n,nz,3.2,seed+1),bruit(n,nz,1.4,seed+2);P=np.zeros((nz,n,3));w1=bruit(n,1,14,seed+3)[0]
    for j in range(nz):
        v_=(j/(nz-1)-.5)*2
        for i,x in enumerate(xs):
            L_=larg*(1+.9*w1[i]);k=max(0,1-v_*v_)**.8*min(1,(i+.3)/4,(n-1-i+.3)/4);k*=np.clip(.75+2.0*b1[j,i]+.9*w1[i],0,1.5);z=zc(x)+v_*L_/2+.06*b2[j,i];yy=k*ht+(.15*b2[j,i]+.12*b3[j,i])*min(1,k*2.5)-.03+(-.02 if k<.05 else 0);P[j,i]=[x+.03*b3[j,i],y0f(x,z)+yy,z]
    nap(P,SN,(.93,.945,.97),16)
import os
def sol_(x,z): # niveau de la cour (même maillage que la page)
    return float(SOL(np.array([x]),np.array([z]))[0])
from cour import SOL
bourrelet(np.arange(1498.9,1528.6,.105),lambda x:-1007.45+.10*math.sin(x*.9)-.035*(x-1504),1.05,.19,21,sol_)
bourrelet(np.arange(1488.6,1498.7,.105),lambda x:Lz(x)+.62+.08*math.sin(x*1.3),.85,.17,31,sol_)
bourrelet(np.arange(1498.4,1501.2,.09),lambda x:-1008.45+.18*(x-1500),.55,.07,41,sol_,9)
bourrelet(np.arange(1497.0,1498.9,.08),lambda x:-1009.55-.25*(x-1497.5),.45,.10,51,sol_,9)
# ============================== voisin de gauche (1775) : terrasse sur garage, véranda de bois brun, escalier de pierre, boîte aux lettres
rng=np.random.default_rng(17)
VS=F(1484.4,-1006.95,.03);tb_=h('#dccdb0');br=h('#6b4230');bf=h('#5f4535')
wall(VS,0,4.45,1549.4,1552.05,[(.55,3.35,1549.7,1551.75)],PL,tb_,40,rev=.25,rm=PL,rt=tb_);box(VS,-.1,4.55,1552.05,1552.35,-7.4,.10,CO,h('#e2d8c4'),40,'b');frame(VS,.5,3.4,1549.65,1551.82,.02,.09,.08,WO,h('#7b4632'),30)
quad(VS.p(.3,1549.7,-3.5),VS.p(3.6,1549.7,-3.5),VS.p(3.6,1551.9,-3.5),VS.p(.3,1551.9,-3.5),PL,h('#8d8574'),8);quad(VS.p(.45,1549.7,-3.5),VS.p(.45,1549.7,-.2),VS.p(.45,1551.9,-.2),VS.p(.45,1551.9,-3.5),PL,h('#8d8574'),8);quad(VS.p(3.5,1549.7,-.2),VS.p(3.5,1549.7,-3.5),VS.p(3.5,1551.9,-3.5),VS.p(3.5,1551.9,-.2),PL,h('#9a917e'),8)
VE=VS.side(4.45,0,1);wall(VE,0,7.4,1549.8,1552.05,[],PL,tb_,30)
box(VS,4.05,4.48,1552.35,1553.55,-.40,.03,BL,h('#e6d8bc'),30,'o');box(VS,3.98,4.55,1553.55,1553.63,-.46,.09,CO,h('#d8ccb4'),24)
for k in range(17):u=.05+k*.235;box(VS,u,u+.12,1552.50,1553.28,-.10,-.075,WO,h('#74503e'),24,'',.08)
for y in(1552.58,1553.12):box(VS,0,4.05,y,y+.05,-.14,-.10,WO,h('#80543f'),20)
box(VS,-.05,4.05,1553.28,1553.42,-.17,-.03,WO,h('#6a4634'),24)
boards(VE,1.35,1.95,1552.35,1554.75,.15,.0,WO,bf,.08,24);wv=(1.95,3.35,1553.10,1554.45);dv_=(3.75,4.65,1552.36,1554.45)
boards(VE,1.95,3.35,1552.35,1553.10,.15,.0,WO,bf,.08,24);boards(VE,1.95,4.75,1554.45,1554.80,.15,.0,WO,bf,.08,24);boards(VE,3.35,3.75,1552.35,1554.45,.15,.0,WO,bf,.08,24);boards(VE,4.65,7.4,1552.35,1554.80,.15,.0,WO,bf,.08,20)
frame(VE,*wv,.02,.05,.08,CO,h('#c9b98f'),30);um=(wv[0]+wv[1])/2;box(VE,um-.03,um+.03,wv[2],wv[3],-.05,.03,CO,h('#c9b98f'),30)
quad(VE.p(wv[0],wv[2],-.03),VE.p(wv[1],wv[2],-.03),VE.p(wv[1],wv[3],-.03),VE.p(wv[0],wv[3],-.03),GL,(1,1,1),10);curtain(VE,wv[0]+.8,wv[1]-.05,wv[2]+.05,wv[3]-.05,-.10,(.72,.70,.64));quad(VE.p(wv[0],wv[2],-.4),VE.p(wv[1],wv[2],-.4),VE.p(wv[1],wv[3],-.4),VE.p(wv[0],wv[3],-.4),IN,(.10,.09,.08),6)
sash(VE,*dv_,-.02,h('#a35a30'),.85,0,None);box(VE,2.0,3.3,1552.3,1552.36,0,.9,CO,h('#b9ad98'),12)
VF=VS.p(0,0,-1.35);VG=F(VF[0],VF[2],.03);boards(VG,3.95,4.45,1552.35,1554.8,.15,0,WO,bf,.08,20);boards(VG,0,3.95,1552.35,1552.75,.15,0,WO,bf,.08,16);quad(VG.p(.05,1552.75,-.03),VG.p(3.95,1552.75,-.03),VG.p(3.95,1554.6,-.03),VG.p(.05,1554.6,-.03),GL,(1,1,1),10);quad(VG.p(.05,1552.75,-.6),VG.p(3.95,1552.75,-.6),VG.p(3.95,1554.6,-.6),VG.p(.05,1554.6,-.6),IN,(.32,.31,.29),6)
for u in(0,1.3,2.6,3.9):box(VG,u,u+.09,1552.75,1554.8,-.06,.03,WO,bf,16)
p=VS.p;re_=lambda u:1554.88+.34*(5.05-u)
for a,b in((-.2,2.4),(2.4,5.05)):
    quad(p(a,re_(a),.15),p(b,re_(b),.15),p(b,re_(b),-7.8),p(a,re_(a),-7.8),TN,h('#8b9094'),14);quad(p(a,re_(a)-.14,-7.8),p(b,re_(b)-.14,-7.8),p(b,re_(b)-.14,.15),p(a,re_(a)-.14,.15),WO,h('#4a3226'),14)
beam(p(-.2,re_(-.2)-.09,.16),p(5.05,re_(5.05)-.09,.16),.17,.03,(0,1,0),WO,h('#4a3022'),30);beam(p(5.06,re_(5.05)-.08,.16),p(5.06,re_(5.05)-.08,-7.8),.15,.03,(0,1,0),WO,h('#4a3022'),20)
gx_=np.linspace(-.1,4.95,30);gd_=np.linspace(.10,-7.6,36);b1=bruit(36,30,6,61);P=np.zeros((36,30,3))
for j,d in enumerate(gd_):
    for i,u in enumerate(gx_):P[j,i]=p(u,re_(u)+(.10+.06*b1[i,j] if 0<i<29 and 0<j<35 else -.02),d)
nap(P,SN,(.93,.95,.98),10)
for i in range(9): # escalier de pierre le long de la terrasse
    y=1550.62+.185*i;box(VE,.55+.34*i,.55+.34*(i+1)+.35,y-.35,y+.185,.02,1.25,CO,h('#9d9484'),24,'b',.05)
bx=F(1489.62,-1006.05,.2);box(bx,-.2,.2,1550.05,1551.15,-.2,.2,BL,h('#e2d3b6'),40);box(bx,-.25,.25,1551.15,1551.23,-.25,.25,CO,h('#d8ccb4'),30);box(bx,-.17,.17,1551.23,1551.58,-.15,.15,WO,h('#75503c'),50)
for s_ in(-1,1):q=[bx.p(0,1551.74,.26),bx.p(s_*.29,1551.55,.26),bx.p(s_*.29,1551.55,-.26),bx.p(0,1551.74,-.26)];quad(*(q if s_<0 else q[::-1]),WO,h('#7d5846'),30)
P=np.array([[bx.p(u,1551.76-abs(u)*.62+.07*max(0,1-(u/.25)**2)**.5*max(0,1-(d/.24)**2)**.5,d) for u in np.linspace(-.25,.25,9)] for d in np.linspace(.24,-.24,9)]);nap(P,SN,(.93,.95,.98),30)
# derrière la terrasse : muret, bâche, foyer de briques et arbuste nu (vues de 2011, 2014 et 2024)
rng=np.random.default_rng(23)
bk=T;box(bk,-.1,6.45,1552.9,1555.25,-7.6,-7.25,CO,h('#857b6a'),20,'b');box(bk,-.15,6.5,1555.25,1555.33,-7.7,-7.2,CO,h('#77705f'),16)
nap(np.array([[bk.p(u,1555.30+0+.09*max(0,1-abs(d)/.28)**.6,-7.45+d) for u in np.linspace(-.1,6.4,30)] for d in np.linspace(.26,-.26,7)]),SN,(.93,.95,.98),12)
box(bk,.4,3.3,1553.06,1553.85,-6.9,-6.3,PL,h('#3d4a42'),16);box(bk,.3,3.4,1553.85,1553.9,-7.0,-6.2,PL,h('#46534a'),16)
box(bk,3.9,4.5,1553.06,1553.75,-6.9,-6.4,RU,h('#8a7a68'),24);box(bk,4.05,4.35,1553.75,1554.6,-6.8,-6.5,CO,h('#a4523a'),24)
for _ in range(20):q=T.p(1.7+rng.normal(0,.22),0,-5.3+rng.normal(0,.15));tige([q[0],1553.05,q[2]],rng.random()*6.28,abs(rng.normal(.35,.18)),2.7*(.6+.5*rng.random()),.014,2,h('#5f5348'))
# jardinière au pied de l'escalier, rosier grimpant encore feuillu, rampes de fer
jd=F(1507.62,-1010.62,.05);box(jd,0,.86,1549.9,1550.52,0,.92,CO,h('#b1a68f'),40,'b');box(jd,.06,.80,1550.52,1550.56,.0,.86,CO,h('#54402c'),20)
vf=[h('#8f9440'),h('#a59a3c'),h('#6f7d35'),h('#b08a3a'),h('#7f6a30'),h('#9a7034')]
def fe(c,s):
    a=rng.normal(0,1,3);a/=np.linalg.norm(a);b=np.cross(a,rng.normal(0,1,3));b/=np.linalg.norm(b)+1e-9;c=np.array(c);k=.7+.5*rng.random();cl=tuple(q*k for q in vf[rng.choice(6,p=[.25,.2,.2,.15,.1,.1])]);quad(c-a*s,c-b*s*.7,c+a*s,c+b*s*.7,LF,cl,1)
for k in range(11):
    P=[jd.p(.12+.62*rng.random(),1550.5,.12+.25*rng.random())];hh_=1.6+1.3*rng.random();n_=11;az=rng.normal(0,.05);
    for i in range(n_):P.append(P[-1]+np.array([rng.normal(-.02+az,.05),hh_/n_,rng.normal(-.006,.03)]))
    P=np.array(P);tube(P,np.linspace(.011,.004,n_+1),4,BK,h('#77604a'),1)
    for i in range(3,n_+1):
        for _ in range(rng.poisson(21 if i<9 else 14)):fe(P[i]+rng.normal(0,.11,3)*[1,1,.6],.011+.017*rng.random())
for _ in range(260):q=jd.p(.1+.7*rng.random(),1550.56+.5*rng.random()**1.6,.1+.75*rng.random());brin(q[0],q[2],1550.52,.22+.42*rng.random(),.004+.004*rng.random(),hc[rng.choice(6,p=[.3,.3,.1,.15,.05,.1])],.5+.6*rng.random())
rf_=h('#857e72')
for q0,q1 in((jd.p(-.06,1551.62,.05),jd.p(-.06,1551.25,.90)),(jd.p(-.06,1551.25,.90),jd.p(.98,1551.05,1.0))):beam(q0,q1,.05,.045,(0,1,0),ME,rf_,24)
for q in(jd.p(-.06,1551.25,.90),jd.p(.96,1551.05,1.0)):beam(q-[0,1.15,0],q,.045,.045,(1,0,0),ME,h('#4f4b45'),16)
bs=jd.p(.10,1550.18,1.18);tube([bs,bs+[0,.28,0]],[.125,.16],16,ME,h('#e9e9e4'),30);tube([bs+[0,.275,0],bs+[0,.29,0]],[.168,.168],16,ME,h('#dedfd9'),30)
dp=jd.p(-.02,1551.0,.10);tube([dp,dp-[0,.42,0],jd.p(.04,1550.52,.75),jd.p(.10,1550.48,1.05)],.048,8,ME,h('#c9ccc6'),16)
# mottes de neige roulées par la lame, le long du bourrelet
def motte(x,z,y,r):
    n=7;b=cv2.GaussianBlur(rng.normal(0,.30,(n,n)),(0,0),.8);th=rng.random()*3;P=np.zeros((n,n,3))
    for j in range(n):
        for i in range(n):
            a,c=(i/(n-1)-.5)*2,(j/(n-1)-.5)*2;q=max(0,1-max(abs(a),abs(c))**3);e=q**.5;aa=a*(1+b[j,i]*.6);cc=c*(1+b[i,j]*.6);P[j,i]=[x+r*(aa*math.cos(th)-cc*math.sin(th))*(.82+.18*(1-q)),y+r*(1.05*e*(1+b[j,i])-.15),z+r*(aa*math.sin(th)+cc*math.cos(th))*.9]
    nap(P,SN,(.94,.955,.975),14)
for _ in range(330):
    x=1488.8+39.5*rng.random();zc=(-1007.45+.10*math.sin(x*.9)-.035*(x-1504)) if x>1498.8 else Lz(x)+.62;z=zc+rng.normal(0,.36);r=.03+.10*rng.random()**2.2;motte(x,z,sol_(min(x,1529),z)+(.10*max(0,1-abs(z-zc)/.5)),r)
# ============================== maison blanche de droite, garage et terrasse entre les deux (cotes recoupées sur 3 vues de rue)
rng=np.random.default_rng(31)
VD=F(1520.0,-1009.95,.055);wv_=h('#eee9df');ro=h('#a9725f');WD=6.9;y0_=1549.0
fw2=[(2.28,2.96,1555.40,1556.66),(4.86,5.60,1555.40,1556.66),(2.00,2.78,1553.05,1554.32),(4.92,5.68,1552.50,1554.42),(1.35,2.05,1551.05,1551.86),(5.40,6.10,1551.05,1551.86)];dr_=(3.30,4.50,1549.88,1551.90)
wall(VD,0,WD,y0_,1557.55,fw2+[dr_],PL,wv_,55,rev=.24)
for a,b,c,e in fw2[:3]:
    sash(VD,a,b,c,e,-.18,h('#a45c34'),0,1,'side');box(VD,a-.12,b+.12,c-.07,c,-.05,.10,CO,h('#ddd3c0'),40,'b');w=.46
    shutter(VD,a-w-.03,a-.03,c+.02,e,ro if a>2.29 else h('#6f5544'),1,.09);shutter(VD,b+.03,b+w+.03,c+.02,e,ro,0,.09)
a,b,c,e=fw2[3];sash(VD,a,b,c,e,-.18,h('#8f5230'),.4,0,None);shutter(VD,a-.50,a-.03,c+.05,e,ro,1,.09);shutter(VD,b+.03,b+.50,c+.05,e,ro,0,.09)
for a,b,c,e in fw2[4:]:
    sash(VD,a,b,c,e,-.20,h('#7a5a44'))
    for u in np.arange(a+.06,b,.10):box(VD,u-.007,u+.007,c,e,-.06,-.045,ME,h('#6b4a3a'),12)
quad(VD.p(dr_[0],dr_[2],-.24),VD.p(dr_[1],dr_[2],-.24),VD.p(dr_[1],dr_[3],-.24),VD.p(dr_[0],dr_[3],-.24),IN,(.06,.05,.04),10)
mdr=(dr_[0]+dr_[1])/2;shutter(VD,dr_[0]-.12,mdr-.06,dr_[2]+.03,dr_[3]+.05,h('#ad7a64'),0,.08,.07,6);shutter(VD,mdr+.07,dr_[1]+.12,dr_[2]+.03,dr_[3]+.05,h('#ad7a64'),1,.08,.07,6)
# balcon
ir2=h('#6a4a3a');box(VD,3.85,6.55,1552.36,1552.46,0,.86,CO,h('#a89a86'),40,'b')
for u in(4.1,5.2,6.3):beam(VD.p(u,1552.28,.0),VD.p(u,1552.28,.80),.14,.12,(0,1,0),WW,h('#7a5a42'),24)
bars(VD,3.87,6.53,1552.46,.98,.82,ir2,.115)
for u,s_ in((3.87,-1),(6.53,1)):bars(VD.side(u,.0,1) if s_>0 else VD.side(u,.0,-1),-.80 if s_>0 else .0,0. if s_>0 else .80,1552.46,.98,0,ir2,.115)
# pignon ouest, tôle grise en haut, cheminée
GS=6.5;PG=VD.side(0,0,-1);PG.o=VD.p(0,0,-GS);PG.u=VD.n;PG.n=-VD.u
wall(PG,0,GS,y0_,1557.55,[],PL,h('#dccfb8'),30);rg_=3.25;yr_=1560.42;ty=lambda q:yr_-.87*abs(q-rg_)
corr(PG,0,GS,1557.55,lambda q:max(1557.56,ty(q)-.05),.03,h('#a7a69f'),amp=.012,w=.13,dens=20)
box(PG,2.9,3.5,1557.9,1558.6,.03,.07,WO,h('#7a4a30'),30);box(PG,2.98,3.42,1557.98,1558.52,.03,.075,IN,(.06,.07,.08),20,'btlro')
PE=VD.side(WD,0,1);wall(PE,0,GS,y0_,1557.55,[],PL,h('#dccfb8'),12)
quad(PE.p(0,1557.55,0),PE.p(GS,1557.55,0),PE.p(rg_,yr_,0),PE.p(rg_,yr_,0),PL,h('#dccfb8'),8)
box(VD,.10,.46,1558.2,1561.0,-2.32,-1.98,CR,h('#dcd0b8'),40);box(VD,.04,.52,1561.0,1561.07,-2.38,-1.92,CO,h('#8f7a66'),30);box(VD,.10,.46,1561.17,1561.22,-2.32,-1.98,CO,h('#6a5a4e'),30)
for a in(.12,.38):box(VD,a,a+.07,1561.07,1561.17,-2.30,-2.0,CO,h('#6a5a4e'),12)
# toit de tôles rouillées, débord, consoles
eav=.62;yv=lambda d:yr_-.87*abs(d+rg_);U0,U1=-.42,WD+.05
def pan(d0,d1,dens):
    n=int((U1-U0)/.0765*4);S=[0,.33,.66,1]
    for i in range(n):
        a,b=U0+(U1-U0)*i/n,U0+(U1-U0)*(i+1)/n;f1,f2=[.010*math.sin(u/.0765*2*np.pi) for u in(a,b)];k=int((a-U0)/.83)
        for j in range(3):
            q0,q1=d0+(d1-d0)*S[j],d0+(d1-d0)*S[j+1];r_=np.random.default_rng(k*7+j*3+5);t=[h('#7d5546'),h('#704c40'),h('#94867c'),h('#866253'),h('#a59c92')][r_.integers(5)];quad(VD.p(a,yv(q1)+f1-.012*j,q1),VD.p(b,yv(q1)+f2-.012*j,q1),VD.p(b,yv(q0)+f2-.012*j,q0),VD.p(a,yv(q0)+f1-.012*j,q0),ME,t,dens,[(a*3,j),(b*3,j),(b*3,j+1.5),(a*3,j+1.5)])
pan(-rg_,eav,14);quad(VD.p(U1,yv(-7.1),-7.1),VD.p(U0,yv(-7.1),-7.1),VD.p(U0,yr_,-rg_),VD.p(U1,yr_,-rg_),TN,h('#8f8078'),6)
quad(VD.p(U0,yv(0)-.10,0),VD.p(U1,yv(0)-.10,0),VD.p(U1,yv(eav)-.10,eav),VD.p(U0,yv(eav)-.10,eav),WO,h('#6f4f3a'),24);quad(VD.p(U0,yv(-rg_)-.10,-rg_),VD.p(U0,yv(eav)-.10,eav),VD.p(U0,yv(eav)-.02,eav),VD.p(U0,yv(-rg_)-.02,-rg_),WO,h('#6f4f3a'),16)
beam(VD.p(U0,yv(eav)-.06,eav+.01),VD.p(U1,yv(eav)-.06,eav+.01),.13,.03,(0,1,0),WO,h('#75543f'),24);tube([VD.p(U0,yv(eav)-.05,eav+.09),VD.p(U1+.1,yv(eav)-.08,eav+.09)],.06,8,ME,h('#b0aca4'),14)
for u in(.12,2.45+.95,WD-.35):beam(VD.p(u,1556.45,.03),VD.p(u,yv(eav*.8)-.16,eav*.8),.12,.11,VD.n,WW,h('#7a563f'),24);beam(VD.p(u,yv(0)-.22,-.05),VD.p(u,yv(eav)-.22,eav-.03),.14,.11,(0,1,0),WW,h('#75523c'),24)
tube([VD.p(WD+.0,yv(eav)-.12,eav+.06),VD.p(WD-.05,1556.4,.10),VD.p(WD-.05,1549.6,.10)],.045,8,ME,h('#b5b2aa'),14)
# escalier extérieur maçonné et son garde-corps
xs0,xs1,yh,yb_s=.30,2.62,1551.47,1549.75;ns=9;dw=.92
box(VD,-1.05,xs0,y0_,yh,0,dw,PL,h('#d9cdb8'),45,'bl');box(VD,-1.05,-1.0,y0_,yh,0,dw,PL,h('#cbbfa8'),30,'b')
for i in range(ns):
    a=xs0+(xs1-xs0)*i/ns;b=xs0+(xs1-xs0)*(i+1)/ns;y=yh-(yh-yb_s)*(i+1)/ns;box(VD,a,b,y_:=y0_,y,0,dw-.10,CO,h('#c4b49a'),40,'bo');quad(VD.p(a,y0_,dw),VD.p(b,y0_,dw),VD.p(b,y+.04,dw),VD.p(a,y+.10,dw),PL,h('#d9cdb8'),45);quad(VD.p(b,y0_,dw-.1),VD.p(b,y0_,dw),VD.p(b,y+.04,dw),VD.p(b,y+.04,dw-.1),PL,h('#d9cdb8'),20)
rl=lambda u:(yh if u<xs0 else yh-(yh-yb_s)*(u-xs0)/(xs1-xs0))+.92
for u in np.arange(-1.02,xs1+.02,.115):tube([VD.p(u,rl(u)-.88,dw-.05),VD.p(u,rl(u),dw-.05)],.0065,4,ME,ir2,1)
for q in(0,-.78):tube([VD.p(-1.02,rl(-1)+q,dw-.05),VD.p(xs0,rl(xs0)+q,dw-.05),VD.p(xs1,rl(xs1)+q,dw-.05)],.015,5,ME,ir2,14)
bars(VD.side(-1.02,0,-1),0,dw-.05,yh,1.7,0,ir2,.115)
# garage aux portes rouillées, dalle, terrasse
GR=F(1515.45,-1009.92,.11);gw=3.35;gd_=(.32,3.24,1549.9,1551.92)
wall(GR,0,gw,y0_,1552.66,[gd_],PL,h('#e3d9c6'),55,rev=.16);box(GR,.05,gw+.1,1551.94,1552.12,-.02,.14,ME,h('#7d7a72'),40,'b');box(GR,.05,gw+.1,1552.0,1552.14,.0,.22,CO,h('#8a857a'),30,'b')
for i in range(4):
    a=gd_[0]+i*.73;boards(GR,a+.02,a+.71,gd_[2]+.03,gd_[3]-.03,.077,-.08,WP,h('#8f6c58'),.10,60,gap=.006);frame(GR,a,a+.73,gd_[2],gd_[3],-.062,.035,.03,ME,h('#7b4a3a'),40);box(GR,a+.03,a+.70,1550.88,1550.92,-.08,-.06,ME,h('#7b4a3a'),40,'b')
box(GR,0,gw,1552.60,1552.70,-5.5,.05,CO,h('#cfc4b0'),24,'b');bars(GR,.05,gw-.05,1552.66,.80,.0,ir2,.105)
boards(GR.side(.12,0,1),.35,4.6,1552.7,1553.95,.15,.05,WW,h('#8a5238'),.10,30)
for k in range(8):box(GR.side(.17,0,1),.35,4.6,1552.72+k*.155,1552.86+k*.155,.03,.055,WW,h('#8c553a'),30,'b',.09)
# cabanon de bois sur la terrasse
CB=F(1517.0,-1013.4,.09);boards(CB,0,2.7,1552.7,lambda u:1555.05+.36*u,.12,.02,WO,h('#a5653e'),.08,30);box(CB,1.0,2.1,1553.7,1554.45,.02,.05,IN,(.16,.20,.24),30);frame(CB,.95,2.15,1553.65,1554.5,.06,.07,.05,WO,h('#8c4f30'),30);quad(CB.p(-.4,1554.98,.45),CB.p(3.0,1556.2,.45),CB.p(3.0,1556.2,-2.5),CB.p(-.4,1554.98,-2.5),ME,h('#5c6872'),10);beam(CB.p(-.4,1554.90,.46),CB.p(3.0,1556.12,.46),.16,.03,(0,1,0),ME,h('#5c6872'),30);wall(CB.side(0,0,-1),-2.4,0,1552.7,1555.0,[],WO,h('#8a5436'),12)
# table de pique-nique, boîte à oiseaux, parterre
tx=F(1524.9,-1007.35,.05);tw=h('#a08a70')
for k in range(5):box(tx,0,1.7,1550.38,1550.42,-.35+k*.145,-.22+k*.145,WW,tw,40,'',.06)
for d in(-.72,.66):
    for k in(0,1):box(tx,0,1.7,1550.10,1550.14,d+k*.13-.12,d+k*.13,WW,tw,40,'',.06)
for u in(.25,1.45):beam(tx.p(u,1549.6,-.62),tx.p(u,1550.4,-.1),.09,.045,tx.u,WW,tw,20);beam(tx.p(u,1549.6,.60),tx.p(u,1550.4,.1),.09,.045,tx.u,WW,tw,20);box(tx,u-.03,u+.03,1550.0,1550.09,-.78,.78,WW,tw,20)
pb=B.p(7.7,0,0);box(F(pb[0]-.55,pb[2]+.95,.05),0,1.15,1549.7,1550.22,-.7,.05,CO,h('#b3a78f'),30)
cp=np.array([pb[0]-.1,1550.2,pb[2]+.55]);[tige(cp+[rng.normal(0,.15),0,rng.normal(0,.1)],rng.random()*6.28,abs(rng.normal(.35,.15)),2.1*(.7+.4*rng.random()),.011,2,h('#7d6c5c'),.4) for _ in range(9)]
for _ in range(240):brin(cp[0]+rng.normal(0,.35),cp[2]+rng.normal(0,.18),1550.2,.10+.22*rng.random(),.004+.004*rng.random(),hc[rng.choice(6,p=[.1,.1,.1,.3,.35,.05])],.6+.6*rng.random())
sx=[pb[0]-1.35,1549.95,pb[2]+.75];tube([sx,[sx[0],1550.22,sx[2]]],[.12,.15],14,ME,h('#e6e4dc'),30)
# bac vert et pot rouge au pied de la descente du 1798
gb=A.p(9.75,0,.45);bx2=F(gb[0]-.45,gb[2],.02);box(bx2,0,.95,1550.76,1550.90,-.2,.2,PL,h('#8fae93'),40);tube([[gb[0]-.62,1550.76,gb[2]+.15],[gb[0]-.62,1550.86,gb[2]+.15]],[.06,.07],10,ME,h('#c2453a'),30)
# ============================== patine : coulures, fissures, salissures (calques multipliés sur les murs)
rng=np.random.default_rng(41);DR,FI,SA,TA=18,19,20,21
def calq(f,u0,u1,y0,y1,typ,t,d=.012):quad(f.p(u0,y0,d),f.p(u1,y0,d),f.p(u1,y1,d),f.p(u0,y1,d),typ,t,3,[(.01,.01),(.99,.01),(.99,.99),(.01,.99)])
gr=(.62,.57,.49);nr=(.42,.40,.36);rl_=(.70,.46,.30)
def coul(f,u,y,w,L,t,n=1,d=.012):
    for _ in range(n):a=u+rng.normal(0,.03);l=L*(.6+.7*rng.random());ww=w*(.6+.8*rng.random());calq(f,a-ww/2,a+ww/2,y-l,y,DR,t,d)
for a,b,c,e in win: # appuis et linteaux du 1798
    for u in(a+.02,b-.02):coul(A,u,c,.16,1.0,gr,2)
    coul(A,(a+b)/2,c,b-a,.45,(.80,.77,.70))
    for u in(a-.22,b+.24):coul(A,u,e+.08,.10,.8,gr,2)
for a,b,c,e in pf:
    for u in(a-.43,b+.40):coul(A,u,e+.10,.09,.7,gr,2)
calq(A,0,W,yb-.55,yb,SA+0,(.80,.76,.68));calq(A,8.9,W,1553.1,yb-.1,TA,(.84,.80,.72));calq(A,0,1.5,1553.3,1556.8,TA,(.88,.85,.78));calq(A,2.7,7.6,1555.4,1557.0,TA,(.90,.87,.81))
for u,y,w,k in((8.5,1557.1,.9,1.1),(5.65,1556.9,.5,.9),(1.5,1556.95,.6,1.2),(3.4,1555.6,1.2,1.3),(9.1,1553.6,.6,1.6),(6.2,1555.6,.9,1.2)):pass
for u in(.04,2.30,2.42,4.84,5.0,5.10):coul(T,u,1552.92,.08,1.0,(.60,.54,.45),3)
calq(T,0,5.14,1550.75,1551.3,SA+1 if 0 else TA,(.84,.80,.73));calq(T,2.22,2.52,1550.8,1552.9,TA,(.85,.81,.74));calq(T,4.78,5.14,1550.8,1552.9,TA,(.78,.73,.65))
for y,u0,u1 in((1555.42,.12,7.80),(1552.62,.12,8.25)):
    for _ in range(14):u=u0+(u1-u0)*rng.random();coul(B,u,y,.05+.10*rng.random(),.13,(.66,.62,.55),1,1.128)
for a,b,c,e in(wh1,wb1,wb2,wh2):
    for u in(a-.05,b+.05):coul(B,u,c,.12,.5,(.80,.77,.70),1)
calq(B,0,WB,ybB-.45,ybB,SA,(.86,.83,.77));calq(B,7.2,WB,1552.5,1557.4,TA,(.86,.83,.76));calq(B,0,.9,1552.5,1557.4,TA,(.88,.85,.78))
for u,y,w,k in((3.2,1557.4,.9,1.4),(4.6,1554.9,1.0,1.6),(7.3,1555.2,.6,1.9)):pass
calq(R,0,AD,1553.02,1554.0,TA,(.86,.82,.75));calq(R,0,AD,1558.5,1559.3,TA,(.88,.85,.78));coul(R,3.9,1555.86,.4,1.6,nr,2);[coul(R,u,1559.2,.2,1.8,(.84,.80,.72)) for u in(.8,2.2,3.1,6.6)]
for u,y,w,k in((1.4,1557.6,1.0,2.2),(2.9,1555.4,.9,1.8)):pass
calq(Br,0,BD,1552.6,1554.2,TA,(.78,.73,.64));[coul(Br,u,1557.9,.25,1.9,(.80,.75,.66)) for u in(1.0,2.6,4.1,5.7,6.8)];pass
calq(Bl,0,BD,1550.2,1552.4,TA,(.76,.70,.60))
calq(VD,0,WD,1549.6,1550.7,TA,(.84,.79,.70));calq(VD,.2,2.7,1549.6,1551.5,TA,(.78,.71,.62),dw+.015)
for a,b,c,e in fw2[:3]:[coul(VD,u,c-.07,.12,.7,(.72,.68,.60),2) for u in(a-.08,b+.08)]
for u in(3.9,5.2,6.4):coul(VD,u,1552.36,.2,.8,rl_,2)
calq(GR,0,gw,1552.14,1552.62,DR,(.60,.55,.47));calq(PG,0,GS,1550,1557.5,TA,(.86,.82,.74))

# dalle et sol du garage de gauche
quad(VS.p(.45,1549.74,.05),VS.p(3.5,1549.74,.05),VS.p(3.5,1549.74,-3.5),VS.p(.45,1549.74,-3.5),CO,h('#8f887a'),12);quad(VS.p(.45,1551.92,-3.5),VS.p(3.5,1551.92,-3.5),VS.p(3.5,1551.92,-.2),VS.p(.45,1551.92,-.2),PL,h('#a09884'),8)
# plaque émaillée du numéro, sur le pilier entre les garages
box(T,2.30,2.44,1552.34,1552.44,.0,.012,ME,h('#e8e2d2'),60,'b')
if __name__=='__main__':print(len(Q),'quadrilatères',{m:sum(q[1]==m for q in Q) for m in range(22)})
