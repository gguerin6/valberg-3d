# 1786 et 1798 route des Launes : modèle détaillé, cotes relevées (laser, photos libres IGN, capture de référence)
import numpy as np,math,json,sys
rng=np.random.default_rng(4)
CR,PL,RU,WO,WW,CO,AS,ME,GL,IN=range(10) # crépi, enduit lisse, moellons, bois verni, bois usé, béton, enrobé, métal, vitre, intérieur
Q=[] # (4 points, matière, teinte, uv 4x2, densité lumière)
def h(c):return tuple(int(c[i:i+2],16)/255 for i in(1,3,5))
def quad(a,b,c,d,m,t,dens=12,uv=None,rot=False):
    if m in(WO,WW):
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
        j=(i+1)%4;ww=np.linalg.norm(A[j]-A[i]);quad(A[j],A[i],B[i],B[j],m,t,dens,[(o+ww,o),(o,o),(o,o+L),(o+ww,o+L)] if m!=WO and m!=WW else [(o,o+ww),(o,o),(o+L,o),(o+L,o+ww)])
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
def garage(f,u0,u1,y0,y1,d,t,var=.16,leaf=3,tr=.38):
    fr=h('#4a5052');w=(u1-u0)/leaf;box(f,u0,u1,y1-.06,y1,d-.05,d+.02,ME,fr,60,'b')
    for i in range(leaf):
        a,b=u0+i*w,u0+(i+1)*w;frame(f,a+.004,b-.004,y0+.02,y1-.06,d+.012,.042,.05,ME,fr,60);box(f,a+.04,b-.04,y1-.06-tr-.045,y1-.06-tr,d-.03,d+.012,ME,fr,60,'blr');p=f.p
        quad(p(a+.045,y1-.06-tr,d-.01),p(b-.045,y1-.06-tr,d-.01),p(b-.045,y1-.10,d-.01),p(a+.045,y1-.10,d-.01),GL,(.55,.6,.6),30);quad(p(a+.04,y1-.06-tr,d-.10),p(b-.04,y1-.06-tr,d-.10),p(b-.04,y1-.06,d-.10),p(a+.04,y1-.06,d-.10),IN,(.30,.32,.32),6)
        boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.088,d,WW,t,var,80,gap=.005,th=.02)
    box(f,u0+w*1.05,u0+w*1.05+.11,y0+1.02,y0+1.045,d+.03,d+.055,ME,h('#c9ccce'),20)
def roof(f,W,ur,yr,sl,ul,urr,d0,d1,met,sof,th=.20,snow=0):
    p=f.p;Y=lambda u:yr-sl*abs(u-ur)
    for a,b in((ul,ur),(ur,urr)):
        quad(p(a,Y(a),d1),p(b,Y(b),d1),p(b,Y(b),d0),p(a,Y(a),d0),ME,met,14)
        # nervures du bac acier
        n=int((d1-d0)/.33)
        for i in range(n+1):d=d1-.02-i*(d1-d0-.04)/n;q0,q1=p(a,Y(a)+.014,d),p(b,Y(b)+.014,d);beam(q0,q1,.03,.03,(0,1,0),ME,met,3)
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
A=F(1489.95,-1011.02,.021);W=10.3;G=1550.08;cre=h('#d9cdb6');stA=h('#bdb09a');SHA=h('#875943');rf=lambda u:1561.93-.448*abs(u-5.45)
yb=1559.4;win=[(1.27,2.47,1557.52,1558.72),(4.42,5.62,1557.50,1558.70),(7.53,8.73,1557.48,1558.70)];pf=[(1.42,2.55,1553.16,1555.50),(4.62,5.78,1553.16,1555.48),(7.58,8.72,1553.16,1555.46)]
gA=(7.0,9.2,G,1552.42)
wall(A,0,W,1552.98,yb,win+pf,CR,cre,85,rm=CR,rt=tuple(min(1,c*1.03) for c in cre))
wall(A,0,W,G-.6,1552.98,[gA],RU,stA,85,rev=.16,rm=CO,rt=h('#b9ab92'))
quad(A.p(0,yb,0),A.p(W,yb,0),A.p(W,yb,-.03),A.p(0,yb,-.03),CR,cre,20)
top=lambda u:rf(u)-.205
lu=(4.75,5.28,1560.62,1561.12)
boards(A,0,lu[0],yb,top,.092,-.012,WO,h('#b87a50'),.11,75);boards(A,lu[1],5.45,yb,top,.085,-.012,WO,h('#b87a50'),.11,75);boards(A,5.45,W,yb,top,.092,-.012,WO,h('#b87a50'),.11,75)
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
    sash(A,a,b,c,e,-.13,h('#a4532f'),.42,2,'full');shutter(A,a-.62,a-.04,c+.03,e-.0,SHA,1,.13);shutter(A,b+.04,b+.62,c+.03,e-.0,SHA,0,.13)
for u,y,r in((7.32,1556.36,.09),(8.40,1556.33,.11),(9.72,1556.26,.12)): # reprises de ciment
    P=[A.p(u+r*(.7+.6*rng.random())*math.cos(k)*1.2,y+r*(.7+.5*rng.random())*math.sin(k),.004) for k in np.arange(0,6.28,.3927)]
    for i in range(0,16,2):quad(A.p(u,y,.004),P[i],P[(i+1)%16],P[(i+2)%16],CR,h('#cdc2ac'),30)
# balcon de bois
bu0,bu1,by,bd=.55,10.02,1553.10,1.22;wd=h('#875a42')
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
garage(A,*gA[:2],G,gA[3],-.13,h('#9a5b40'),.13);box(A,gA[0]-.2,gA[1]+.35,gA[3]+.02,gA[3]+.13,-.05,.05,CO,h('#e0d6c4'),60,'b')
# cabane en tôle ondulée
sh0,sh1,sd=.45,5.55,.75
def corr(f,u0,u1,y0,y1,d,t,amp=.016,w=.076,dens=40):
    n=int((u1-u0)/w*6);p=f.p
    for i in range(n):
        a,b=u0+(u1-u0)*i/n,u0+(u1-u0)*(i+1)/n;da,db=d+amp*math.sin(a/w*2*np.pi),d+amp*math.sin(b/w*2*np.pi);quad(p(a,y0,da),p(b,y0,db),p(b,y1,db),p(a,y1,da),ME,t,dens,[(a,y0%50),(b,y0%50),(b,y0%50+y1-y0),(a,y0%50+y1-y0)])
ta=h('#a89c78');corr(A,sh0,4.05,G-.3,1552.92,sd,ta);corr(A,5.22,sh1,G-.3,1552.92,sd,h('#a0957a'));corr(A,4.05,5.22,1552.42,1552.92,sd,ta)
box(A,4.07,5.20,G+.03,1552.42,sd-.02,sd+.012,ME,h('#b0a274'),60,'b')
for y in(G+.05,G+.95,1552.36):box(A,4.07,5.20,y,y+.05,sd+.012,sd+.03,ME,h('#978a66'),50,'b')
for u in(4.05,5.17):box(A,u,u+.04,G,1552.45,sd,sd+.035,ME,h('#8c8060'),50,'b')
corr(A.side(sh1,sd,1),0,sd,G-.3,1552.92,0,h('#9c9170'));corr(A.side(sh0,0,-1),0,sd,G-.3,1552.92,0,h('#a89868'))
box(A,sh0-.1,sh1+.12,1552.92,1552.95,-.0,sd+.14,ME,h('#8f8a78'),20)
# murs latéraux, arrière
R=A.side(W,0,1);sw=[(4.9,5.75,1556.35,1557.6),(5.6,6.5,1553.05,1555.1)]
wall(R,0,7.4,1553.0,1559.62,sw,CR,h('#cdbd9d'),55);wall(R,0,7.4,G-.6,1553.0,[],RU,stA,12)
sash(R,*sw[0],-.14,h('#5f3a27'));box(R,5.6,6.5,1553.05,1555.1,-.16,-.12,WO,h('#5b3827'),30,'b');box(R,2.55,3.05,1553.0,1559.6,-.02,.14,CR,h('#d3c4a5'),40,'b')
Lf=A.side(0,-7.4,-1);wall(Lf,0,7.4,G-.6,1559.62,[(3,3.8,1556.4,1557.5)],CR,h('#cdbd9d'),20);sash(Lf,3,3.8,1556.4,1557.5,-.14,h('#5f3a27'))
bk=[A.p(W,G,-7.4),A.p(0,G,-7.4),A.p(0,1559.6,-7.4),A.p(W,1559.6,-7.4)];quad(*bk,CR,cre,8);quad(A.p(W,1559.6,-7.4),A.p(0,1559.6,-7.4),A.p(5.45,1561.72,-7.4),A.p(5.45,1561.72,-7.4),WO,h('#8a5233'),8)
Y=roof(A,W,5.45,1561.93,.448,-1.05,11.55,-7.95,1.08,h('#8f9698'),h('#8c4a2c'))
for u in(.02,2.75,8.15,10.18):box(A,u-.10,u+.10,Y(u)-.52,Y(u)-.215,-.05,.98,CO,h('#d6d2c6'),55,'b')
for d in np.arange(-7.5,1.0,.62):
    for u0,u1 in((W+.02,11.5),(-1.0,-.02)):beam(A.p(u0,Y(u0)-.27,d),A.p(u1,Y(u1)-.27,d),.12,.08,(0,1,0),WO,h('#6e3c26'),16)
gutter(A,11.62,Y(11.55)-.10,-7.95,1.1);gutter(A,-1.12,Y(-1.05)-.10,-7.95,1.1)
yy=Y(11.55)-.14;pipe([A.p(11.60,yy,.86),A.p(11.55,yy-.12,.84),A.p(10.55,yy-.42,.12),A.p(10.42,yy-.58,.07),A.p(10.40,1555,.07),A.p(10.38,G+.05,.07)]);yy=Y(-1.05)-.14
pipe([A.p(-1.1,yy,.8),A.p(-1.02,yy-.12,.78),A.p(-.2,yy-.40,.12),A.p(-.10,yy-.55,.07),A.p(-.08,G+.05,.07)])
for y in np.arange(1551,1559,1.9):box(A,10.33,10.47,y,y+.03,0,.12,ME,h('#8b8e8c'),10)
def cheminee(f,u,d,y0,y1,w,e,t):
    box(f,u-w/2,u+w/2,y0,y1,d-e/2,d+e/2,CR,t,40)
    for a in(-1,1):
        for b in(-1,1):box(f,u+a*(w/2-.1)-.08,u+a*(w/2-.1)+.08,y1+.05,y1+.23,d+b*(e/2-.08)-.07,d+b*(e/2-.08)+.07,CO,t,14)
    box(f,u-w/2-.09,u+w/2+.09,y1,y1+.05,d-e/2-.09,d+e/2+.09,CO,h('#8c8a80'),24);box(f,u-w/2-.13,u+w/2+.13,y1+.23,y1+.28,d-e/2-.13,d+e/2+.13,CO,h('#7d7c74'),24)
cheminee(A,8.0,-2.9,1560.3,1562.0,.95,.62,h('#e6e0d2'))
# ============================== garages et terrasse
T=F(1500.27,-1010.80,.012);gy=G+.02;tt=h('#cdbfa4');gg=[(.12,2.40,gy,1552.50),(2.72,5.16,gy,1552.50)]
wall(T,0,5.62,gy-.6,1552.72,gg,PL,tt,85,rev=.12,rm=CO,rt=tt);box(T,-.02,5.72,1552.72,1552.88,-7.2,.10,CO,h('#c4b8a2'),55,'b')
garage(T,*gg[0],-.10,h('#a1674a'),.09);garage(T,*gg[1],-.10,h('#a96f52'),.09)
Tr=T.side(5.62,0,1);wall(Tr,0,7.2,gy-.6,1552.72,[],PL,tt,40)
ir=h('#4b4540')
def bars(f,u0,u1,y,H,d,t,st=.125):
    for u in np.arange(u0,u1+.01,st):box(f,u-.006,u+.006,y+.06,y+H,d-.006,d+.006,ME,t,1,'')
    for q,w in((y+H,.022),(y+H-.12,.008),(y+.07,.012)):box(f,u0,u1,q-w/2,q+w/2,d-.016,d+.016,ME,t,30)
    for u in np.arange(u0,u1+.1,(u1-u0)/3):box(f,u-.016,u+.016,y,y+H,d-.016,d+.016,ME,t,8)
bars(T,.1,5.62,1552.88,1.02,.02,ir);bars(Tr,0,4.2,1552.88,1.02,.03,ir)
# escalier vers la terrasse
E=F(1505.98,-1010.55,.012);n=15;ew=1.42;sr=(1552.82-(G-.05))/n
for i in range(n):
    y=G-.05+sr*(i+1);d=-.26*i;box(E,0,ew,y-sr,y,d-.30,d,CO,h('#8b7c68'),50,'blr',.05)
box(E,0,ew,1552.72,1552.82,-8,-.26*n,CO,h('#b5aa96'),12,'blr')
wr=[E.p(ew+.03,G+1.0,.15),E.p(ew+.03,1552.82+1.0,-.26*n),E.p(ew+.03,1553.85,-5.2)];tube(wr,.022,7,ME,h('#b9b2a4'),24)
for k in(0,.33,.66,1):q=wr[0]*(1-k)+wr[1]*k;tube([q,q-[0,.98,0]],.016,6,ME,h('#8d877c'),6)
# ============================== 1798 : maison de droite
B=F(1507.30,-1010.71,.09);WB=8.15;GB=1549.70;wh=h('#ece9e2');SB=h('#855642');ybB=1558.10;rB=lambda u:1559.90-.394*abs(u-4.0)
wh1=(1.22,2.38,1555.47,1557.62);wh2=(6.02,7.20,1555.47,1557.66);wb1=(1.22,2.38,1552.68,1554.82);wb2=(6.02,7.18,1552.68,1554.86);g1=(1.05,3.72,GB,1552.12);g2=(4.68,7.28,GB,1552.12)
wall(B,0,WB,1552.12,ybB,[wh1,wh2,wb1,wb2],PL,wh,95);wall(B,0,WB,GB-.6,1552.12,[g1,g2],RU,h('#c4b8a3'),85,rev=.18,rm=CO,rt=h('#bdb3a2'))
lB=(3.80,4.62,1558.80,1559.32);lam=h('#93603f');uB=lambda y:(max(0,4-(1559.70-y)/.394),min(WB,4+(1559.70-y)/.394))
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
Bl=B.side(0,-7.6,-1);wall(Bl,0,7.6,GB-.6,1558.15,[(2.2,3.0,1553.0,1555.0)],PL,h('#e4dfd3'),45);box(Bl,2.2,3.0,1553,1555,-.16,-.12,WO,h('#5b3827'),16,'b')
Br=B.side(WB,0,1);wall(Br,0,7.6,GB-.6,1558.15,[],PL,h('#ddd4c2'),25)
quad(B.p(WB,GB,-7.6),B.p(0,GB,-7.6),B.p(0,1558.1,-7.6),B.p(WB,1558.1,-7.6),PL,wh,6);quad(B.p(WB,1558.1,-7.6),B.p(0,1558.1,-7.6),B.p(4,1559.7,-7.6),B.p(4,1559.7,-7.6),WO,lam,6)
YB=roof(B,WB,4.0,1559.90,.394,-.62,8.80,-8.1,1.30,h('#8f9698'),h('#74412a'))
for u in(.05,1.75,6.1,8.02):
    q0,q1=B.p(u,YB(u)-.30,-.02),B.p(u,YB(u)-.30,1.18);beam(q0,q1,.17,.11,(0,1,0),WO,h('#7d452b'),50);beam(B.p(u,YB(u)-.86,.02),B.p(u,YB(u)-.36,.72),.10,.09,B.n,WO,h('#85492d'),40)
for d in np.arange(-7.6,1.2,.6):
    for u0,u1 in((-.58,-.01),(WB+.01,8.76)):beam(B.p(u0,YB(u0)-.26,d),B.p(u1,YB(u1)-.26,d),.11,.08,(0,1,0),WO,h('#5b3322'),16)
gutter(B,-.70,YB(-.62)-.09,-8.1,1.32);gutter(B,8.88,YB(8.8)-.09,-8.1,1.32)
yy=YB(-.62)-.13;pipe([B.p(-.68,yy,1.0),B.p(-.62,yy-.16,.95),B.p(.10,yy-.55,.12),B.p(.14,yy-.72,.07),B.p(.16,1553,.07),B.p(.18,GB,.07)]);yy=YB(8.8)-.13;pipe([B.p(8.86,yy,1.0),B.p(8.78,yy-.14,.95),B.p(8.05,yy-.50,.12),B.p(8.02,yy-.66,.07),B.p(8.02,GB,.07)])
cheminee(B,2.4,-3.2,1558.6,1560.3,.8,.6,h('#e2dccf'))
def dish(c,n,r,t,arm):
    n=np.array(n,float);n/=np.linalg.norm(n);a=np.cross(n,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(a,n);c=np.array(c);K=[0,.4,.75,1];M=24
    pt=lambda k,i:c+(a*math.cos(i/M*6.2832)+b*math.sin(i/M*6.2832)*1.08)*r*k+n*r*.28*k*k
    for j in range(3):
        for i in range(M):quad(pt(K[j],i),pt(K[j],i+1),pt(K[j+1],i+1),pt(K[j+1],i),ME,t,24)
    f=c+n*r*1.05-b*r*.15;tube([c-b*r*.95,f],.014,5,ME,h('#9c9c98'),2);tube([f,f+(c-f)*.12],.035,8,ME,h('#dddddd'),6);tube([c,c-n*.12,np.array(arm)],.022,6,ME,h('#8d8f8d'),6)
dish(B.p(-.02,1557.15,.40),[-.15,.42,1],.30,h('#e6e6e2'),B.p(.05,1556.75,0))
dish(B.p(8.55,1553.95,.95),[.35,.35,1],.46,h('#d9cfc6'),B.p(8.05,1553.75,.05))
ax=B.p(3.92,1559.55,1.36);tube([ax-[0,.55,0],ax+[0,.35,0]],.014,6,ME,h('#7d7f7c'),6);bm=B.u*.75+np.array([0,.32,0])
beam(ax-bm*.62,ax+bm*.62,.018,.018,(0,1,0),ME,h('#a5a7a4'),6)
for k in np.linspace(-.6,.6,8):q=ax+bm*k;pv=np.array([-.36,.93,0])*(.26-.05*k);tube([q-pv,q+pv],.006,4,ME,h('#b9bbb8'),2)
# ============================== végétation d'hiver
def branch(p,d,L,r,lv,t,leaf=0):
    P=[np.array(p,float)];d=np.array(d,float);n=4
    for i in range(n):d=d+rng.normal(0,.16,3)+[0,.05,0];d/=np.linalg.norm(d);P.append(P[-1]+d*L/n)
    tube(P,np.linspace(r,r*.55,n+1),3 if r<.012 else 5,WW,t,1)
    if leaf and lv<=1:
        for _ in range(leaf):
            c=P[rng.integers(1,n+1)]+rng.normal(0,.05,3);a=rng.normal(0,1,3);a/=np.linalg.norm(a);b=np.cross(a,rng.normal(0,1,3));b/=np.linalg.norm(b);s=.028+.025*rng.random();col=[h('#8a8f3a'),h('#6f7d32'),h('#a8893a'),h('#8d4f2a')][rng.integers(4)];quad(c-a*s,c-b*s*.7,c+a*s,c+b*s*.7,IN,col,1)
    if lv>0:
        for i in range(1,n+1):
            for _ in range(2 if i>1 else 1):e=d*.55+rng.normal(0,.55,3)+[0,.12,0];branch(P[i],e/np.linalg.norm(e),L*(.45+.25*rng.random()),r*.5,lv-1,t,leaf)
for x,z,s in((1.0,1.9,1.0),(2.3,2.3,1.15),(3.3,1.7,.8),(-.4,2.2,.9)):
    for k in range(3):a=rng.random()*6.28;branch(A.p(x+.15*math.cos(a),G+.2,z+.15*math.sin(a)),[.45*math.cos(a),1,.45*math.sin(a)],1.75*s,.022*s,2,h('#7d6a58'))
for k in range(4):branch(B.p(.25+.12*k,GB+.4,.18),[.05*k-.05,1,.12],1.35,.014,2,h('#6f5a48'),2)
if __name__=='__main__':print(len(Q),'quadrilatères',{m:sum(q[1]==m for q in Q) for m in range(10)})
