# 1786 et 1798 route des Launes : modèle détaillé, cotes relevées (laser, photos libres IGN, capture de référence)
import numpy as np,math,json,sys
rng=np.random.default_rng(4)
CR,PL,RU,WO,WW,CO,AS,ME,GL,IN,TN,WP=range(12) # crépi, enduit lisse, moellons, bois verni, bois usé, béton, enrobé, métal, vitre, intérieur
Q=[] # (4 points, matière, teinte, uv 4x2, densité lumière)
def h(c):return tuple(int(c[i:i+2],16)/255 for i in(1,3,5))
def quad(a,b,c,d,m,t,dens=12,uv=None,rot=False):
    if m in(WO,WW,WP):
        g=.3*t[0]+.59*t[1]+.11*t[2];t=tuple(min(1,(g+(c_-g)*.72)*1.13) for c_ in t)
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
    if var:k=1+rng.normal(0,var);t=tuple(min(1,max(0,c*k*(1+rng.normal(0,var*.25)))) for c in t)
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
        for k in range(n):quad(R[i][k+1],R[i][k],R[i+1][k],R[i+1][k+1],m,t,dens)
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
        quad(p(a,c,d-rev),p(a,c,d),p(a,e,d),p(a,e,d-rev),M,T,40);quad(p(b,c,d),p(b,c,d-rev),p(b,e,d-rev),p(b,e,d),M,T,40);quad(p(a,e,d),p(b,e,d),p(b,e,d-rev),p(a,e,d-rev),M,T,30);quad(p(a,c,d-rev),p(b,c,d-rev),p(b,c,d),p(a,c,d),M,T,40)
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
def curtain(f,u0,u1,y0,y1,d,t=(.80,.80,.78)):
    n=max(6,int((u1-u0)/.035));p=f.p;D=[d-.03+.018*math.sin(i*1.9)+.008*math.sin(i*.7) for i in range(n+1)]
    for i in range(n):a,b=u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n;quad(p(a,y0,D[i]),p(b,y0,D[i+1]),p(b,y1,D[i+1]),p(a,y1,D[i]),IN,t,10)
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
def garage(f,u0,u1,y0,y1,d,t,var=.16,leaf=3,tr=.34,wm=None):
    fr=h('#4a5052');w=(u1-u0)/leaf;box(f,u0,u1,y1-.06,y1,d-.05,d+.02,ME,fr,60,'b')
    for i in range(leaf):
        a,b=u0+i*w,u0+(i+1)*w;frame(f,a+.004,b-.004,y0+.02,y1-.06,d+.012,.042,.05,ME,fr,60);box(f,a+.04,b-.04,y1-.06-tr-.045,y1-.06-tr,d-.03,d+.012,ME,fr,60,'blr');p=f.p
        quad(p(a+.045,y1-.06-tr,d-.01),p(b-.045,y1-.06-tr,d-.01),p(b-.045,y1-.10,d-.01),p(a+.045,y1-.10,d-.01),GL,(.55,.6,.6),30);quad(p(a+.04,y1-.06-tr,d-.10),p(b-.04,y1-.06-tr,d-.10),p(b-.04,y1-.06,d-.10),p(a+.04,y1-.06,d-.10),IN,(.30,.32,.32),6)
        boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.088,d,wm or WW,t,var,80,gap=.005,th=.02)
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
            s,e=a+(b-a)*i/m,a+(b-a)*(i+1)/m;k=1+rng.normal(0,.09);T=tuple(c*k for c in sof);c=th+(.006 if i%2 else 0);o=rng.random()*5
            quad(p(s,Y(s)-c,d0),p(e,Y(e)-c,d0),p(e,Y(e)-c,d1-.03),p(s,Y(s)-c,d1-.03),WO,T,34,[(o,o),(o,o+.1),(o+d1-d0,o+.1),(o+d1-d0,o)])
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
# ============================== 1786 : maison de gauche
A=F(1491.05,-1011.0,.021);W=9.9;G=1550.80;cre=h('#ece5d6');och=h('#cdb68c');stA=h('#bdb09a');SHA=h('#875943');rf=lambda u:1561.95-.43*abs(u-4.75)
yb=1558.86;win=[(1.62,2.78,1556.96,1558.08),(4.48,5.64,1556.96,1558.08),(7.30,8.46,1556.96,1558.08)];pf=[(1.75,2.83,1553.24,1555.36),(4.72,5.72,1553.24,1555.36),(7.42,8.42,1553.24,1555.36)]
gA=(6.92,8.92,G,1552.80)
wall(A,0,W,1553.02,yb,win+pf,CR,cre,85,rm=CR,rt=tuple(min(1,c*1.03) for c in cre))
wall(A,0,W,G-.6,1553.02,[gA],RU,stA,85,rev=.16,rm=CO,rt=h('#b9ab92'))
quad(A.p(0,yb,0),A.p(W,yb,0),A.p(W,yb,-.03),A.p(0,yb,-.03),CR,cre,20)
top=lambda u:rf(u)-.205
lu=(4.80,5.28,1559.88,1560.36)
boards(A,0,lu[0],yb,top,.092,-.012,WO,h('#b87a50'),.11,75);boards(A,lu[1],5.30,yb,top,.085,-.012,WO,h('#b87a50'),.11,75);boards(A,5.30,W,yb,top,.092,-.012,WO,h('#b87a50'),.11,75)
boards(A,lu[0],lu[1],yb,lu[2],.09,-.012,WO,h('#b87a50'),.11,75);boards(A,lu[0],lu[1],lu[3],top,.09,-.012,WO,h('#b87a50'),.11,75)
quad(A.p(lu[0],lu[2],-.18),A.p(lu[1],lu[2],-.18),A.p(lu[1],lu[3],-.18),A.p(lu[0],lu[3],-.18),IN,(.05,.04,.035),20);frame(A,lu[0]-.02,lu[1]+.02,lu[2]-.02,lu[3]+.02,.0,.04,.16,WO,h('#8a4f30'))
box(A,0,W,yb-.015,yb+.02,-.02,.012,WO,h('#7a4429'),60,'b')
for i,(a,b,c,e) in enumerate(win): # linteaux débordants, coffre, lisse d'appui
    box(A,a-.24,b+.26,e+.08,e+.20,-.05,.16,CO,h('#e2d6bf'),70,'b');brn=h('#6d4128')
    box(A,a,b,e-.16,e,-.2,-.12,WO,brn,40,'b');sash(A,a,b,c+.02,e-.16,-.13,h('#875232'));box(A,a,b,c+.24,c+.30,-.10,-.05,WO,h('#5a3726'),50)
    for u in(a+.3,(a+b)/2,b-.3):box(A,u-.02,u+.02,c,c+.24,-.09,-.06,WO,h('#5a3726'),20)
for a,b,c,e in pf:box(A,a-.45,b+.42,e+.10,e+.23,-.05,.14,CO,h('#e2d6bf'),70,'b')
a,b,c,e=pf[0];shutter(A,a,(a+b)/2-.004,c,e,SHA,0,.16,-.05,6,False);shutter(A,(a+b)/2+.004,b,c,e,SHA,1,.16,-.05,6,False)
for a,b,c,e in pf[1:]:
    sash(A,a,b,c,e,-.13,h('#a4532f'),.42,2,'full');shutter(A,a-.58,a-.04,c+.03,e-.0,SHA,1,.13);shutter(A,b+.04,b+.58,c+.03,e-.0,SHA,0,.13)
for u,y,r in((6.95,1555.98,.09),(7.95,1555.95,.11),(9.42,1555.90,.12)): # reprises de ciment
    P=[A.p(u+r*(.7+.6*rng.random())*math.cos(k)*1.2,y+r*(.7+.5*rng.random())*math.sin(k),.004) for k in np.arange(0,6.28,.3927)]
    for i in range(0,16,2):quad(A.p(u,y,.004),P[i],P[(i+1)%16],P[(i+2)%16],CO,h('#b9b4a6'),30)
# balcon de bois
bu0,bu1,by,bd=.40,9.68,1553.20,1.20;wd=h('#875a42')
for i in range(9):box(A,bu0,bu1,by-.045,by,.02+i*.133,.02+(i+1)*.133-.008,WW,h('#8d7f70'),26,'',.08)
for u in np.arange(bu0+.15,bu1,1.55):box(A,u-.05,u+.05,by-.20,by-.045,-.1,bd-.02,WW,h('#5d4636'),22,'',.1);beam(A.p(u,by-.72,.02),A.p(u,by-.2,.62),.09,.08,A.n,WW,h('#5d4636'),16)
box(A,bu0,bu1,by-.17,by-.02,bd-.03,bd+.01,WW,h('#9a8f80'),50,'',0)
def bal(f,P0,dv,out,L):
    up=np.array([0,1,0.]);n=int(round(L/.178));N=13;H0,H1=.06,.93
    for i in range(n):
        c=P0+dv*(L*(i+.5)/n);k=1+rng.normal(0,.15);T=tuple(max(.02,q*k*(1+rng.normal(0,.05))) for q in wd);o=rng.random()*4;S=[]
        for j in range(N+1):
            t=j/N;w=.040+.012*math.cos(t*4*np.pi*1.5)+(.010 if .4<t<.6 else 0);w=w*(.45 if j in(0,N) else .85 if j in(1,N-1) else 1);S.append((H0+(H1-H0)*t,w))
        for (ya,wa),(yb_,wb) in zip(S,S[1:]):
            q=[c+up*ya-dv*wa,c+up*ya+dv*wa,c+up*yb_+dv*wb,c+up*yb_-dv*wb]
            for e,sg in((.013,1),(-.013,-1)):
                r=[v+out*e for v in q];r=r if sg>0 else r[::-1];quad(*r,WW,T,14,[(o+ya,o),(o+ya,o+.1),(o+yb_,o+.1),(o+yb_,o)])
            for x0,x1,s in((-wa,-wb,-1),(wa,wb,1)):
                r=[c+up*ya+dv*x0-out*.013,c+up*ya+dv*x0+out*.013,c+up*yb_+dv*x1+out*.013,c+up*yb_+dv*x1-out*.013];quad(*r,WW,T,1)
    for y,w,t in((.20,.075,h('#8b7a69')),(.82,.075,h('#6e5443'))):beam(P0+up*y-out*.035,P0+dv*L+up*y-out*.035,w,.04,up,WW,t,30)
    tube([P0+up*1.02,P0+dv*L+up*1.02],.026,7,ME,h('#c3c0b8'),40)
    for u in np.arange(0,L+.01,L/max(1,round(L/2.4))):beam(P0+dv*u,P0+dv*u+up*1.02,.06,.06,dv,WW,h('#6b4a38'),16)
bal(A,A.p(bu0,by,bd),A.u,A.n,bu1-bu0);bal(A,A.p(bu1,by,.05),A.n,A.u,bd-.05);bal(A,A.p(bu0,by,.05),A.n,-A.u,bd-.05)
garage(A,*gA[:2],G,gA[3],-.13,h('#9a5b40'),.13);box(A,gA[0]-.2,gA[1]+.35,gA[3]+.02,gA[3]+.12,-.05,.05,CO,h('#e0d6c4'),60,'b')
# cabane en tôle ondulée
sh0,sh1,sd=-.15,6.0,.75
def corr(f,u0,u1,y0,y1,d,t,amp=.016,w=.076,dens=40):
    n=int((u1-u0)/w*6);p=f.p
    for i in range(n):
        a,b=u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n;da,db=d+amp*math.sin(a/w*2*np.pi),d+amp*math.sin(b/w*2*np.pi);quad(p(a,y0,da),p(b,y0,db),p(b,y1,db),p(a,y1,da),ME,t,dens,[(a,y0%50),(b,y0%50),(b,y0%50+y1-y0),(a,y0%50+y1-y0)])
ta=h('#a89c78');tb=h('#cdc6b4');corr(A,sh0,2.5,G-.5,1552.98,sd,tb);corr(A,2.5,4.28,G-.5,1552.98,sd,ta);corr(A,5.38,sh1,G-.5,1552.98,sd,h('#a0957a'));corr(A,4.28,5.38,1552.62,1552.98,sd,ta)
box(A,4.30,5.36,G+.03,1552.62,sd-.02,sd+.012,ME,h('#b0a274'),60,'b')
for y in(G+.05,G+.90,1552.56):box(A,4.30,5.36,y,y+.05,sd+.012,sd+.03,ME,h('#978a66'),50,'b')
for u in(4.28,5.34):box(A,u,u+.04,G,1552.65,sd,sd+.035,ME,h('#8c8060'),50,'b')
corr(A.side(sh1,sd,1),0,sd,G-.5,1552.98,0,h('#8f8468'));corr(A.side(sh0,0,-1),0,sd,G-.5,1552.98,0,tb)
box(A,sh0-.1,sh1+.12,1552.98,1553.01,-.0,sd+.14,ME,h('#8f8a78'),20)
# murs latéraux, arrière
AD=7.0;R=A.side(W,0,1);sw=[(5.1,5.9,1557.28,1558.46),(4.35,5.10,1553.06,1555.10),(5.75,6.45,1553.75,1554.95)];wt=1559.30
wall(R,0,AD,1553.02,wt,sw,CR,och,60);wall(R,0,AD,G-.6,1553.02,[],RU,stA,8)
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
Y=roof(A,W,4.75,1561.95,.43,-1.25,11.0,-7.95,1.08,h('#8f9698'),h('#8c4a2c'))
for u in(.08,2.40,7.40,9.80):box(A,u-.10,u+.10,Y(u)-.52,Y(u)-.215,-.05,.98,CO,h('#d6d2c6'),55,'b')
for d in np.arange(-7.5,1.0,.62):
    for u0,u1 in((W+.02,10.95),(-1.2,-.02)):beam(A.p(u0,Y(u0)-.27,d),A.p(u1,Y(u1)-.27,d),.12,.08,(0,1,0),WO,h('#6e3c26'),16)
gutter(A,11.07,Y(11.0)-.10,-7.95,1.1);gutter(A,-1.32,Y(-1.25)-.10,-7.95,1.1)
yy=Y(11.0)-.14;pipe([A.p(11.05,yy,.86),A.p(11.0,yy-.12,.84),A.p(10.15,yy-.42,.12),A.p(10.02,yy-.58,.07),A.p(10.0,1555,.07),A.p(9.98,G+.03,.07)]);yy=Y(-1.25)-.14
pipe([A.p(-1.3,yy,.8),A.p(-1.22,yy-.12,.78),A.p(-.2,yy-.40,.12),A.p(-.10,yy-.55,.07),A.p(-.08,G+.05,.07)])
for y in np.arange(1552,1559,1.9):box(A,9.93,10.07,y,y+.03,0,.12,ME,h('#8b8e8c'),10)
def cheminee(f,u,d,y0,y1,w,e,t):
    box(f,u-w/2,u+w/2,y0,y1,d-e/2,d+e/2,CR,t,40)
    for a in(-1,1):
        for b in(-1,1):box(f,u+a*(w/2-.1)-.08,u+a*(w/2-.1)+.08,y1+.05,y1+.23,d+b*(e/2-.08)-.07,d+b*(e/2-.08)+.07,CO,t,14)
    box(f,u-w/2-.09,u+w/2+.09,y1,y1+.05,d-e/2-.09,d+e/2+.09,CO,h('#8c8a80'),24);box(f,u-w/2-.13,u+w/2+.13,y1+.23,y1+.28,d-e/2-.13,d+e/2+.13,CO,h('#7d7c74'),24)
cheminee(A,5.95,-3.2,1560.9,1562.15,.72,.55,h('#e6e2d8'))
# ============================== garages et terrasse
T=F(1500.98,-1010.78,.005);gy=G+.01;tt=h('#cdbfa4');gg=[(.10,2.22,gy,1552.84),(2.52,4.76,gy,1552.84)]
wall(T,0,5.14,gy-.6,1552.92,gg,PL,tt,85,rev=.12,rm=CO,rt=tt);box(T,-.02,5.22,1552.92,1553.06,-7.2,.10,CO,h('#c4b8a2'),55,'b')
garage(T,*gg[0],-.10,h('#a86a4a'),.09,wm=WP);garage(T,*gg[1],-.10,h('#b27a5c'),.10,wm=WP)
Tr=T.side(5.14,0,1);wall(Tr,0,7.2,gy-.6,1552.92,[],PL,tt,40)
ir=h('#4b4540')
def bars(f,u0,u1,y,H,d,t,st=.125):
    for u in np.arange(u0,u1+.01,st):box(f,u-.006,u+.006,y+.06,y+H,d-.006,d+.006,ME,t,1,'')
    for q,w in((y+H,.022),(y+H-.12,.008),(y+.07,.012)):box(f,u0,u1,q-w/2,q+w/2,d-.016,d+.016,ME,t,30)
    for u in np.arange(u0,u1+.1,(u1-u0)/3):box(f,u-.016,u+.016,y,y+H,d-.016,d+.016,ME,t,8)
bars(T,.1,5.14,1553.06,1.0,.02,ir);bars(Tr,0,6.6,1553.06,1.0,.03,ir)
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
sx=E.p(ew+.12,g0-.02,.35);tube([sx,sx+[0,.26,0]],[.12,.15],14,ME,h('#e9e9e4'),30)
# ============================== 1798 : maison de droite
B=F(1507.40,-1010.70,.09);WB=8.0;GB=1550.18;bei=h('#e2d6bd');wh=h('#ece9e2');SB=h('#855642');ybB=1557.68;rB=lambda u:1559.90-.394*abs(u-4.0)
wh1=(1.26,2.30,1555.47,1557.44);wh2=(5.86,6.98,1555.47,1557.42);wb1=(1.26,2.30,1552.68,1554.78);wb2=(5.80,6.86,1552.68,1554.78);g1=(1.08,3.58,GB,1552.16);g2=(4.52,6.98,GB,1552.16)
wall(B,0,WB,1552.12,ybB,[wh1,wh2,wb1,wb2],PL,wh,95);wall(B,0,WB,GB-.6,1552.12,[g1,g2],RU,h('#c4b8a3'),85,rev=.18,rm=CO,rt=h('#bdb3a2'))
lB=(3.72,4.40,1558.42,1559.00);lam=h('#93603f');uB=lambda y:(max(0,4-(1559.70-y)/.394),min(WB,4+(1559.70-y)/.394))
def ug1(y):l,r=uB(y);return(l,min(r,lB[0])) if lB[2]<y<lB[3] else (l,r)
boards(B,0,0,ybB,1559.68,.050,-.004,WO,lam,.07,75,True,ug1,.010,.022)
boards(B,0,0,lB[2],lB[3],.050,-.004,WO,lam,.07,75,True,lambda y:(lB[1],uB(y)[1]),.010,.022)
quad(B.p(0,ybB,-.03),B.p(WB,ybB,-.03),B.p(WB,rB(WB)-.2,-.03),B.p(4,1559.7,-.03),IN,(.10,.06,.04),8);quad(B.p(0,ybB,-.03),B.p(4,1559.7,-.03),B.p(0,rB(0)-.2,-.03),B.p(0,ybB,-.03),IN,(.10,.06,.04),8)
frame(B,*lB,.02,.05,.14,WO,h('#7a4429'));quad(B.p(lB[0],lB[2],-.08),B.p(lB[1],lB[2],-.08),B.p(lB[1],lB[3],-.08),B.p(lB[0],lB[3],-.08),GL,(1,1,1),20);quad(B.p(lB[0],lB[2],-.3),B.p(lB[1],lB[2],-.3),B.p(lB[1],lB[3],-.3),B.p(lB[0],lB[3],-.3),IN,(.12,.12,.11),8)
sash(B,*wh1,-.13,h('#8a5231'),0,0,'side');sash(B,*wb1,-.13,h('#7f4a2d'),.36,0,'full');sash(B,*wb2,-.13,h('#944a2b'),.40,0,'full')
a,b,c,e=wh2;shutter(B,a,(a+b)/2-.004,c,e,SB,0,.09,-.02,5,False);shutter(B,(a+b)/2+.004,b,c,e,SB,1,.09,-.02,5,False)
for a,b,c,e in(wh1,wb1,wb2):shutter(B,a-.66,a-.06,c+.03,e+.10,SB,1,.08);shutter(B,b+.06,b+.70,c+.03,e+.10,SB,0,.08)
for y,u0,u1 in((1555.42,.12,7.80),(1552.62,.12,8.25)):
    p=B.p;D=1.12;tk=.17;cc=h('#e6dcc6')
    quad(p(u0,y,D),p(u1,y,D),p(u1,y,0),p(u0,y,0),CO,h('#cfc6b4'),50);quad(p(u0,y-.10,D),p(u1,y-.10,D),p(u1,y,D),p(u0,y,D),PL,cc,95);quad(p(u0,y-tk,0),p(u1,y-tk,0),p(u1,y-.10,D),p(u0,y-.10,D),PL,cc,60)
    quad(p(u0,y-tk,0),p(u0,y-.10,D),p(u0,y,D),p(u0,y,0),PL,cc,50);quad(p(u1,y-.10,D),p(u1,y-tk,0),p(u1,y,0),p(u1,y,D),PL,cc,50);ironrail(B,u0+.05,u1-.05,y,D-.07,h('#35302d'))
box(B,.6,7.95,1552.12,1552.45,-.02,.05,PL,h('#e4dcca'),70,'b')
garage(B,*g1[:2],GB+.02,g1[3],-.10,h('#9c5a3f'),.05);garage(B,*g2[:2],GB+.02,g2[3],-.10,h('#a35c42'),.05)
box(B,2.02,2.55,1552.22,1552.40,.05,.075,WW,h('#8a4b2f'),60,'b') # plaque de bois
box(B,3.98,4.32,1551.15,1551.50,0,.15,ME,h('#2f3436'),40,'b')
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
YB=roof(B,WB,4.0,1559.90,.394,-.70,8.72,-8.1,1.30,h('#8f9698'),h('#74412a'))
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
dish(B.p(8.45,1553.85,.85),[.05,.28,1],.50,h('#dccfc4'),B.p(8.0,1553.75,.05))
ax=B.p(3.92,1559.55,1.36);tube([ax-[0,.55,0],ax+[0,.35,0]],.014,6,ME,h('#7d7f7c'),6);bm=B.u*.75+np.array([0,.32,0])
beam(ax-bm*.62,ax+bm*.62,.018,.018,(0,1,0),ME,h('#a5a7a4'),6)
for k in np.linspace(-.6,.6,8):q=ax+bm*k;pv=np.array([-.36,.93,0])*(.26-.05*k);tube([q-pv,q+pv],.006,4,ME,h('#b9bbb8'),2)
# ============================== végétation d'hiver
def branch(p,d,L,r,lv,t,leaf=0):
    P=[np.array(p,float)];d=np.array(d,float);n=3
    for i in range(n):d=d+rng.normal(0,.16,3)+[0,.05,0];d/=np.linalg.norm(d);P.append(P[-1]+d*L/n)
    tube(P,np.linspace(r,r*.55,n+1),3 if r<.02 else 6,WW,t,1)
    if leaf and lv<=1:
        for _ in range(leaf):
            c=P[rng.integers(1,n+1)]+rng.normal(0,.05,3);a=rng.normal(0,1,3);a/=np.linalg.norm(a);b=np.cross(a,rng.normal(0,1,3));b/=np.linalg.norm(b);s=.028+.025*rng.random();col=[h('#8a8f3a'),h('#6f7d32'),h('#a8893a'),h('#8d4f2a')][rng.integers(4)];quad(c-a*s,c-b*s*.7,c+a*s,c+b*s*.7,IN,col,1)
    if lv>0:
        for i in range(1,n+1):
            for _ in range(2 if i>1 else 1):e=d*.55+rng.normal(0,.55,3)+[0,.12,0];branch(P[i],e/np.linalg.norm(e),L*(.45+.25*rng.random()),r*.5,lv-1,t,leaf)
def shrub(x,z,y,ht,k,t):
    for _ in range(k):a=rng.random()*6.28;c=np.array([x+.2*math.cos(a),y,z+.2*math.sin(a)]);branch(c,[.38*math.cos(a),1,.38*math.sin(a)],ht*(.45+.2*rng.random()),.012*ht,3,t)
for x,z,y,hh_ in((1494.9,-1006.6,1550.05,3.1),(1496.3,-1006.3,1549.95,3.3),(1497.5,-1006.9,1549.95,3.2),(1492.6,-1007.6,1550.6,2.3)):shrub(x,z,y,hh_,2,h('#8a7663'))
tube([[1494.0,1550.0,-1006.9],[1494.05,1551.2,-1006.95],[1493.9,1552.6,-1007.0]],[.2,.17,.13],10,WW,h('#7f7060'),20)
for k in range(4):branch(np.array([1493.9,1552.5,-1007.0]),[.7*math.cos(k*1.6),1,.7*math.sin(k*1.6)],1.3,.05,3,h('#7f7060'))
shrub(1501.75,-1019.6,1555.1,3.0,3,h('#5f4c42'))
for k in range(5):branch(B.p(.22+.10*k,GB+.3,.16),[.05*k-.08,1,.10],1.6,.015,3,h('#6f5a48'),1)
if __name__=='__main__':print(len(Q),'quadrilatères',{m:sum(q[1]==m for q in Q) for m in range(12)})
