# deux motos originales : roadster bicylindre et moto-cross ; x gauche, y haut, z avant ; sol à y=0
import numpy as np,math,sys
from collections import defaultdict
PT=defaultdict(list) # pièce -> (V,F,matière,couleur)
PA,PL,AL,EN,RU,CH,SE,LE,FR,OR,PB,PH,DI=range(13)
COL={PA:(.016,.115,.066),PL:(.028,.029,.032),AL:(.62,.63,.65),EN:(.085,.087,.092),RU:(.022,.022,.023),CH:(.78,.78,.80),SE:(.085,.045,.026),LE:(.75,.80,.85),FR:(.55,.01,.012),OR:(.70,.42,.10),PB:(.62,.36,.13),PH:(1,.97,.9),DI:(.48,.48,.50)}
cur='ch'
def add(V,F,m,c=None):PT[cur].append((np.array(V,float),F,m,c or COL[m]))
def cat(P,n):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        for t in np.arange(n)/n:o.append(.5*(2*Q[i]+(Q[i+1]-Q[i-1])*t+(2*Q[i-1]-5*Q[i]+4*Q[i+1]-Q[i+2])*t*t+(3*Q[i]-Q[i-1]-3*Q[i+1]+Q[i+2])*t**3))
    o.append(P[-1]);return np.array(o)
def anneaux(R,m,c=None,cap=1,fer=1): # R : liste d'anneaux (k,3)
    R=np.array(R);a,k,_=R.shape;V=R.reshape(-1,3).tolist();F=[]
    for i in range(a-1):
        for j in range(k if fer else k-1):q=(j+1)%k;F.append((i*k+j,i*k+q,(i+1)*k+q,(i+1)*k+j))
    if cap:
        for e,s in((0,1),(a-1,-1)):
            b=len(V);V.append(R[e].mean(0).tolist())
            for j in range(k):q=(j+1)%k;F.append((b,e*k+q,e*k+j) if s>0 else (b,e*k+j,e*k+q))
    add(V,F,m,c)
def tube(P,r,m,n=10,k=6,c=None):
    P=cat(P,k) if len(P)>2 else np.array(P,float);rr=np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(r)),r) if hasattr(r,'__len__') else np.full(len(P),r);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];u=np.cross(T[0],[1,0,0] if abs(T[0][0])<.9 else [0,1,0]);R=[]
    for p,t,q in zip(P,T,rr):
        u=u-t*(u@t);u/=np.linalg.norm(u);w=np.cross(t,u);a=np.arange(n)/n*2*np.pi;R.append(p+q*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w))
    anneaux(R,m,c)
def loft(S,m,n=30,k=6,c=None,ax='z',cap=1,cx=0): # sections : (pos, centre y, demi-larg, h haut, h bas, exposant)
    S=cat([list(s)+[2.4]*(6-len(s)) for s in S],k);R=[];a=np.arange(n)/n*2*np.pi+.0001
    for z,y,w,u,d,e in S:
        w=max(w,.001);C,D=np.cos(a),np.sin(a);X=np.sign(C)*np.abs(C)**(2/e)*w;Y=np.sign(D)*np.abs(D)**(2/e)*np.where(D>0,max(u,.001),max(d,.001));R.append(np.c_[X+cx,y+Y,np.full(n,z)] if ax=='z' else np.c_[X+cx,np.full(n,z),y+Y])
    anneaux(R,m,c,cap)
def boite(c,s,m,r=.012,rx=0,ry=0,rz=0,col=None,e=7):
    c,s=np.array(c,float),np.array(s,float)/2;R=[];a=np.arange(28)/28*2*np.pi+.01;r=min(r,*(s*.9));f=lambda q:np.c_[np.sign(np.cos(a))*np.abs(np.cos(a))**(2/e)*(s[0]-q),np.sign(np.sin(a))*np.abs(np.sin(a))**(2/e)*(s[1]-q)]
    for z,q in((-s[2],r),(-s[2]+r*.3,r*.3),(-s[2]+r,0),(s[2]-r,0),(s[2]-r*.3,r*.3),(s[2],r)):p=f(q);R.append(np.c_[p,np.full(28,z)])
    A=rot(rx,ry,rz);anneaux([q@A.T+c for q in R],m,col)
def rot(x,y,z):
    cx,sx,cy,sy,cz,sz=math.cos(x),math.sin(x),math.cos(y),math.sin(y),math.cos(z),math.sin(z);return np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]])@np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
def tour(P,m,c0,n=48,c=None,ax='x',fer=0): # profil (axe, rayon) autour de x
    a=np.arange(n)/n*2*np.pi;R=[np.c_[np.full(n,x),np.cos(a)*r,np.sin(a)*r]+c0 for x,r in P];anneaux(R,m,c,0)
def cyl(c,r,l,m,n=24,b=.006,c_=None):x=l/2;c=np.array(c,float);tour([(-x,.0005),(-x,r-b),(-x+b,r),(x-b,r),(x,r-b),(x,.0005)],m,c,n,c_)
def cyl_y(c,r,l,m):
    a=np.arange(12)/12*2*np.pi;c=np.array(c,float);anneaux([np.c_[np.cos(a)*q,np.full(12,h),np.sin(a)*q]+c for q,h in((r,-l/2),(r,l/2*.7),(r*.8,l/2),(.0005,l/2))],m)
def sph(c,r,m,s=(1,1,1),col=None):
    R=[];a=np.arange(20)/20*2*np.pi
    for t in np.linspace(.02,np.pi-.02,12):R.append(np.c_[np.sin(t)*np.cos(a)*s[0],np.full(20,np.cos(t)*s[1]),np.sin(t)*np.sin(a)*s[2]]*r+np.array(c))
    anneaux(R[::-1],m,col)
def plaque(P,ep,m,c=None): # contour 3D quasi plan (x constant) extrudé en x
    P=np.array(P,float);k=len(P);d=np.array([ep/2,0,0]);anneaux([P-d*1,P-d*.6+0,P+d*.6,P+d],m,c)
def roue(c,R,W,jante,cross,part,disques,nb):
    global cur;cur=part;c=np.zeros(3);W2=W/2;pr=[];ri=jante
    if cross:P=[(-W2*.62,ri),(-W2*.95,ri+.03),(-W2,R-.055),(-W2*.86,R-.024),(-W2*.45,R-.014),(0,R-.012),(W2*.45,R-.014),(W2*.86,R-.024),(W2,R-.055),(W2*.95,ri+.03),(W2*.62,ri)]
    else:
        P=[(-W2*.80,ri),(-W2*.96,ri+.018),(-W2,ri+(R-ri)*.45)]+[(math.sin(t)*W2,R-W2*.62*(1-math.cos(t))*.98) for t in np.linspace(-1.42,1.42,17)]+[(W2,ri+(R-ri)*.45),(W2*.96,ri+.018),(W2*.80,ri)]
    tour(P,RU,c,72)
    if cross: # crampons
        N=nb
        for i in range(N):
            for j,(x,w,t) in enumerate(((0,.34,0) if i%2 else (-.27,.24,0),(None,0,0) if i%2 else (.27,.24,0),(-.70,.26,-.45),(.70,.26,.45))):
                if x is None:continue
                a=(i+(.5 if j>1 else 0))/N*2*np.pi;rr=R-(.026 if j>1 else .012);s=np.array([w*W2*.95,.026,.026 if j<2 else .030]);A=rot(a,0,0);b=np.array([[u,v,z] for z in(-1,1) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))])*.5*s;b[:,:2]*=np.where(b[:,1:2]>0,.86,1);b=b@rot(0,0,-t).T;b+=[x*W2,rr,0];add(b@A.T,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],RU)
    else: # rainures fines
        pass
    jw=W2*.80;cj=(.70,.42,.10) if not cross else (.03,.03,.034)
    tour([(-jw,ri+.004),(-jw-.006,ri-.004),(-jw+.004,ri-.020),(-jw*.55,ri-.032),(0,ri-.040),(jw*.55,ri-.032),(jw-.004,ri-.020),(jw+.006,ri-.004),(jw,ri+.004)],PA,c,72,cj if cross else (.42,.235,.085))
    if cross:
        for i in range(32):
            a=i/32*2*np.pi;s=1 if i%2 else -1;b=a+(.30 if i%4<2 else -.30);tube([[s*.030,math.cos(b)*.034,math.sin(b)*.034],[0,math.cos(a)*(ri-.036),math.sin(a)*(ri-.036)]],.0020,CH,5)
        cyl(c,.036,.085,PA,20,c_=cj);cyl(c,.052,.010,AL,20)
    else:
        for i in range(5):
            for e in(-.13,.13):
                a=i/5*2*np.pi;b=a+e*1.9;p0=np.array([0,math.cos(a+e*.6)*.040,math.sin(a+e*.6)*.040]);p1=np.array([0,math.cos(b)*(ri-.034),math.sin(b)*(ri-.034)]);d=p1-p0;d/=np.linalg.norm(d);w=np.cross(d,[1,0,0]);A=[]
                for t,q,h in((0,.017,.030),(.25,.012,.022),(.75,.0095,.018),(1,.016,.030)):
                    o=p0+(p1-p0)*t;th=np.arange(12)/12*2*np.pi;A.append([o+w*math.cos(k)*q+np.array([math.sin(k)*h,0,0]) for k in th])
                anneaux(A,PA,(.42,.235,.085))
        cyl(c,.046,.11,PA,28,c_=(.42,.235,.085));cyl(c,.020,.16,AL,18)
    for x,r in disques: # disque ajouré à bords ondulés
        a=np.arange(96)/96*2*np.pi;o=r*(1+.018*np.cos(a*12));i=np.full(96,r*.70);C=lambda q,z:np.c_[np.full(96,z),np.cos(a)*q,np.sin(a)*q];anneaux([C(i,x-.0022),C(o,x-.0022),C(o,x+.0022),C(i,x+.0022),C(i,x-.0022)],DI,None,0);
        for k in range(6):b=k/6*2*np.pi;tube([[x,math.cos(b)*r*.30,math.sin(b)*r*.30],[x,math.cos(b+.22)*r*.72,math.sin(b+.22)*r*.72]],.0065,EN,6)
        for k in range(36):b=k/36*2*np.pi;q=r*(.78+.07*(k%3));cyl((x,math.cos(b)*q,math.sin(b)*q),.0045,.0052,RU,8,.0005)
def fourche(tete,axe,ec,r1,r2,coul,inv=1): # deux bras, tés
    t,a=np.array(tete,float),np.array(axe,float);d=(a-t)/np.linalg.norm(a-t)
    for x in(-ec,ec):
        o=np.array([x,0,0]);tube([t+o-d*.05,t+o+d*.40],r1,OR if inv else CH,18,c=coul);tube([t+o+d*.38,a+o-d*.0],[r2,r2],CH,16);boite(a+o+d*.0,(.036,.075,.055),EN,.01,rx=-math.atan2(d[2],-d[1]));tube([t+o+d*.385,t+o+d*.40],r1*1.09,EN,18)
    n=np.array([0,-d[2],d[1]])
    for k,h in((.0,.032),(.17,.036)):p=t+d*k;boite(p,(2*ec+.075,h,.075),EN,.012,rx=-math.atan2(d[2],-d[1]))
    cyl(axe,.011,2*ec+.09,AL,16);return d
def bl(c,s,m,rx,col):
    b=np.array([[u,v,z] for z in(-1,1) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))])*.5*np.array(s);add(b@rot(rx,0,0).T+np.array(c),[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,col)
def chaine(x,c0,r0,c1,r1,col):
    c0,c1=np.array(c0),np.array(c1);d=c1-c0;L=np.linalg.norm(d);u=d/L;n=np.array([u[1],-u[0]]);n=n if n[0]>0 else -n;P=[]
    al=math.asin((r0-r1)/L);N1=n*math.cos(al)+u*math.sin(al);N2=-n*math.cos(al)+u*math.sin(al)
    A,B=c0+N1*r0,c1+N1*r1;C,D=c1+N2*r1,c0+N2*r0
    seg=[A+(B-A)*t for t in np.linspace(0,1,60)];a0=math.atan2(*(B-c1));a1=math.atan2(*(C-c1));
    def arc(c,r,p,q,ou):
        a=math.atan2(p[0]-c[0],p[1]-c[1]);b=math.atan2(q[0]-c[0],q[1]-c[1])
        for k in(-1,0,1):
            m=(a+b)/2+k*math.pi;v=np.array([math.sin(m),math.cos(m)])
            if v@ou>.3:
                while b-m>math.pi/2*1.99:b-=2*math.pi
                while m-b>math.pi/2*1.99:b+=2*math.pi
                while m-a>math.pi/2*1.99:a+=2*math.pi
                while a-m>math.pi/2*1.99:a-=2*math.pi
                return [c+r*np.array([math.sin(t),math.cos(t)]) for t in np.linspace(a,b,24)]
        return []
    seg+=arc(c1,r1,B,C,u)+[C+(D-C)*t for t in np.linspace(0,1,60)]+arc(c0,r0,D,A,-u);seg=np.array(seg+[seg[0]]);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(seg,axis=0),axis=1))];m=int(s[-1]/.0159)//2*2;f=lambda t:np.array([np.interp(t%s[-1],s,seg[:,k]) for k in(0,1)])
    for i in range(m):
        a,b=f(i*s[-1]/m),f((i+1)*s[-1]/m);v=b-a;l=np.linalg.norm(v);an=math.atan2(-v[0],v[1]);c=(a+b)/2
        for e in((-.0052,.0052) if i%2 else (-.0076,.0076)):bl((x+e,c[0],c[1]),(.0020,.0130,l*1.55),DI,an,col)
        cyl((x,a[0],a[1]),.0046,.019,DI,6,.001,(.45,.44,.42))
# ================= roadster =================
def roadster():
    global cur
    B=PA;AXA=np.array([0,.300,.700]);AXR=np.array([0,.315,-.700])
    cur='ch'
    # réservoir en goutte, arête de carre, bande crème sertie de filets, genouillères
    T_=[(.415,.900,.020,.020,.03,2.2),(.40,.902,.060,.055,.06,2.2),(.34,.905,.118,.092,.085,2.25),(.24,.902,.150,.112,.095,2.3),(.12,.892,.146,.112,.095,2.3),(.0,.872,.122,.094,.085,2.3),(-.10,.848,.090,.066,.07,2.3),(-.155,.832,.058,.036,.05,2.3),(-.175,.826,.020,.012,.02,2.2)];loft(T_,PA,56,9)
    def bande(e0,e1,k,m,c=None):
        S_=cat([list(q) for q in T_],9)
        for s in(-1,1):
            R=[]
            for z,y,w,u,d,e in S_[6:-9]:
                an=np.linspace(e0,e1,9);X=np.sign(np.cos(an))*np.abs(np.cos(an))**(2/e)*(w+k);Y=np.sign(np.sin(an))*np.abs(np.sin(an))**(2/e)*np.where(np.sin(an)>0,u+k,d+k);q=np.c_[X*s,y+Y,np.full(9,z)];q2=np.c_[X[::-1]*s*.985,y+Y[::-1]*.985,np.full(9,z)];R.append(np.vstack([q,q2]) if s<0 else np.vstack([q,q2])[::-1])
            anneaux(R,m,c)
    bande(.36,.86,.0012,PA,(.74,.70,.60));bande(.325,.352,.0018,PA,(.62,.36,.13));bande(.868,.895,.0018,PA,(.62,.36,.13))
    for s in(-1,1): # caoutchouc strié sous les genoux
        for i in range(9):
            z=.10-.024*i;tube([(s*(.146-.0020*i*i*.45),.862-.0025*i,z),(s*(.139-.0020*i*i*.45),.832-.0025*i,z)],.0062,RU,8)
    a=np.arange(40)/40*2*np.pi;anneaux([np.c_[np.cos(a)*r,np.full(40,h),np.sin(a)*r+.205] for r,h in((.050,1.004),(.050,1.022),(.045,1.027),(.034,1.027),(.031,1.024),(.001,1.024))],AL)
    for k in range(6):b=k/6*6.283;cyl_y((math.cos(b)*.040,1.027,.205+math.sin(b)*.040),.0040,.006,CH)
    # plaques latérales ovales, filet et vis
    for s in(-1,1):
        th=np.arange(40)/40*2*np.pi
        for k,m,x,c in((1,PA,.128,(.74,.70,.60)),(1.06,PA,.122,(.62,.36,.13))):
            f=lambda q,o:np.c_[np.full(40,s*(x+o)),.690+np.sin(th)*.082*q,-.165+np.cos(th)*.125*q+np.sin(th)*.02];R=[f(k*.98,-.012),f(k,-.006),f(k,.0),f(k*.97,.004),f(k*.5,.006),f(.01,.006)];anneaux(R if s<0 else [r[::-1] for r in R],m,c)
        for dz,dy in((-.085,.0),(.085,.0)):cyl((s*.135,.690+dy,-.165+dz),.0070,.006,CH,12,.0015)
        boite((s*.108,.700,-.17),(.024,.10,.20),PL,.015)
    # selle pilote et passager, dosseret
    loft([(.0,.812,.045,.020,.03,3),(-.04,.812,.075,.030,.035,3),(-.14,.796,.120,.030,.035,3.2),(-.28,.792,.142,.032,.035,3.4),(-.39,.806,.135,.040,.035,3.4),(-.435,.830,.105,.045,.04,3)],SE,30,6)
    loft([(-.41,.862,.080,.020,.03,3),(-.45,.876,.098,.026,.03,3.2),(-.58,.892,.092,.026,.03,3.2),(-.70,.902,.066,.020,.02,3)],SE,26,5)
    loft([(-.33,.770,.085,.030,.05,2.8),(-.46,.815,.112,.040,.065,2.8),(-.62,.855,.102,.034,.050,2.6),(-.76,.892,.070,.022,.028,2.4),(-.83,.912,.030,.010,.012,2.2)],B,40,7)
    for i in range(9):
        z=-.12-.030*i;w=.112+.018*math.sin((i+2)*.32);tube([(-w,.806,z),(-w*.6,.8255,z),(0,.829,z),(w*.6,.8255,z),(w,.806,z)],.0030,SE,6,5,c=(.10,.055,.030))
    for s in(-1,1):tube([(s*.078,.815,-.04),(s*.122,.803,-.14),(s*.143,.799,-.28),(s*.136,.813,-.39)],.0040,SE,6,c=(.22,.13,.07))
    boite((0,.878,-.795),(.105,.022,.05),FR,.008,rx=-.25)
    # cadre tubulaire
    for s in(-1,1):
        tube([(s*.035,.93,.375),(s*.120,.80,.25),(s*.150,.63,.04),(s*.128,.47,-.17)],.0175,EN,12);tube([(s*.030,.84,.42),(s*.125,.69,.28),(s*.152,.60,.06)],.0145,EN,12);tube([(s*.120,.70,.13),(s*.085,.76,-.18),(s*.078,.83,-.52)],.012,EN,10);tube([(s*.130,.50,-.14),(s*.092,.66,-.30),(s*.080,.79,-.46)],.0115,EN,10);boite((s*.135,.455,-.165),(.035,.16,.09),EN,.014,rx=.15)
        # repose-pieds, platines, cale-pied passager
        boite((s*.158,.40,-.235),(.014,.13,.05),AL,.008,rx=.45);tube([(s*.150,.365,-.265),(s*.262,.365,-.265)],.0095,AL,10);tube([(s*.185,.365,-.265),(s*.262,.365,-.265)],.0125,RU,10);tube([(s*.105,.60,-.37),(s*.125,.52,-.46),(s*.200,.515,-.48)],.008,EN,8);tube([(s*.150,.355,-.10),(s*.215,.365,-.085)],.007,AL,8);tube([(s*.158,.365,-.25),(s*.160,.355,-.10)],.006,AL,8)
        # rétros
        tube([(s*.265,1.075,.365),(s*.30,1.16,.375),(s*.355,1.195,.365)],.0055,EN,8);R=[];th=np.arange(22)/22*2*np.pi
        for dz,k in((.020,.35),(.022,.8),(.010,1),(-.008,1),(-.012,.93)):R.append(np.c_[s*.385+np.cos(th)*.062*k,1.212+np.sin(th)*.040*k+np.cos(th)*.010*s,np.full(22,.365+dz)])
        anneaux(R,PL);R=[np.c_[s*.385+np.cos(th)*.056*k,1.212+np.sin(th)*.034*k+np.cos(th)*.010*s,np.full(22,.352)] for k in(1,.01)];anneaux(R,CH,None,0)
        tube([(s*.09,.815,.475),(s*.175,.812,.480)],.006,PL,8);sph((s*.192,.812,.480),.018,LE,(1.6,.9,.9),(.8,.33,.03));tube([(0,.755,-.835),(s*.10,.758,-.835)],.006,PL,8);sph((s*.115,.758,-.835),.017,LE,(1.6,.9,.9),(.8,.33,.03))
    # moteur : carter, deux cylindres inclinés, couvercles, visserie
    loft([(-.17,.445,.095,.055,.075,4),(-.13,.445,.130,.085,.105,4.5),(.05,.440,.140,.080,.125,5),(.22,.435,.125,.070,.110,4.5),(.27,.430,.085,.045,.07,4)],EN,34,5);loft([(-.05,.335,.085,.03,.035,4),(.0,.330,.100,.04,.055,4),(.16,.330,.095,.04,.050,4),(.22,.335,.07,.03,.03,4)],EN,26,4,c=(.05,.05,.053))
    th=.34
    for i,h in enumerate(np.linspace(0,1,15)): # cylindres et culasse
        y=.500+.225*h;z=.135+.080*h;w=.128 if h<.62 else .138;l=.165 if h<.62 else .185;boite((0,y,z),(w*2,.0125 if h<.62 else .017,l),EN if h<.62 else AL,.004,rx=-th,col=(.10,.102,.108) if h<.62 else (.16,.165,.175),e=9)
    boite((0,.612,.174),(.236,.24,.150),EN,.01,rx=-th);boite((0,.748,.220),(.250,.050,.170),EN,.018,rx=-th,col=(.065,.067,.072))
    for s in(-1,1):
        cyl((s*.150,.425,-.045 if s<0 else .0),.090 if s<0 else .078,.045,EN,40,.012,(.13,.133,.14));cyl((s*.172,.425,-.045 if s<0 else .0),.058,.014,EN,34,.005,(.20,.20,.21));cyl((s*.145,.425,.135),.058,.035,EN,32,.01,(.11,.113,.12))
        for k in range(9):b=k/9*6.283;r=.080 if s<0 else .069;cyl((s*.176,.425+math.cos(b)*r,(-.045 if s<0 else 0)+math.sin(b)*r),.0055,.010,CH,8,.001)
    for x in(-.06,.06):tube([(x,.735,.300),(x*1.05,.665,.375),(x*1.1,.500,.390),(x*.9,.330,.340),(x*.6-.01,.270,.215),(-.030,.255,.05)],.0205,CH,16,7,c=(.55,.47,.38))
    loft([(.08,.255,.050,.045,.045,2.5),(.0,.258,.115,.055,.050,3),(-.14,.262,.125,.060,.052,3),(-.24,.275,.085,.050,.045,2.6)],EN,30,5,c=(.09,.09,.093),cx=-.02);tube([(-.09,.285,-.20),(-.145,.325,-.28),(-.165,.385,-.40)],[.036,.040,.036],EN,20,6,c=(.10,.10,.105));tube([(-.165,.384,-.398),(-.166,.392,-.418)],[.030,.030],CH,20)
    # radiateur, bocal, durites
    boite((0,.660,.435),(.285,.215,.026),EN,.006,rx=-.12)
    for i in range(34):boite((0,.565+.0058*i,.449-.0007*i),(.265,.0016,.006),AL,.0006,rx=-.12,col=(.22,.22,.23),e=9)
    for s in(-1,1):boite((s*.150,.660,.435),(.022,.225,.036),PL,.008,rx=-.12)
    tube([(.12,.755,.42),(.13,.79,.33),(.09,.76,.26)],.014,RU,12);tube([(-.12,.565,.44),(-.15,.52,.36),(-.12,.47,.26)],.014,RU,12)
    # optique, bulle courte, compteur, guidon
    cur='fo'
    H=np.array([0,.955,.372]);d=fourche(H,AXA,.105,.0275,.0215,(.70,.42,.10))
    C0=np.array([0,.885,.0]);th=np.arange(56)/56*2*np.pi;rg=lambda r,z:np.c_[np.cos(th)*r,np.sin(th)*r+.885,np.full(56,z)]
    anneaux([rg(r,z) for r,z in((.004,.448),(.040,.452),(.070,.475),(.088,.515),(.093,.560),(.093,.578))],PL,None,0);anneaux([rg(r,z) for r,z in((.093,.574),(.0985,.578),(.0985,.592),(.093,.598),(.087,.598),(.086,.590))],CH,None,0)
    anneaux([rg(r,z) for r,z in((.0865,.592),(.080,.601),(.060,.608),(.030,.612),(.001,.613))],LE,None,0,1);anneaux([rg(r,z) for r,z in((.085,.585),(.060,.560),(.030,.545),(.001,.542))],CH,None,0)
    for r in(.050,):anneaux([rg(r+.004*math.cos(k),.590+.004*math.sin(k)) for k in np.linspace(0,6.283,9)],PH,None,0)
    sph((0,.885,.580),.020,PH)
    for s in(-1,1):boite((s*.100,.885,.520),(.012,.050,.050),AL,.005);cyl((s*.108,.885,.530),.010,.010,CH,12,.002)
    boite((0,1.045,.470),(.150,.092,.024),PL,.012,rx=-.85);boite((0,1.050,.462),(.128,.070,.012),LE,.004,rx=-.85,col=(.012,.016,.02))
    boite((0,.985,.455),(.055,.055,.030),AL,.008)
    tube([(-.375,1.062,.300),(-.24,1.078,.362),(-.10,1.045,.385),(0,1.030,.388),(.10,1.045,.385),(.24,1.078,.362),(.375,1.062,.300)],.0112,EN,14,7)
    for s in(-1,1):
        tube([(s*.262,1.076,.353),(s*.375,1.062,.300)],.0165,RU,14);sph((s*.383,1.061,.296),.0170,AL,(1,1,1));tube([(s*.235,1.078,.385),(s*.29,1.066,.410),(s*.368,1.048,.378)],.0055,AL,8);boite((s*.232,1.080,.366),(.045,.040,.050),PL,.012,ry=s*-.35);boite((s*.045,1.000,.385),(.030,.065,.036),AL,.008)
    sph((-.215,1.118,.372),.022,PL,(1.1,1,1.1));tube([(-.20,1.08,.37),(-.12,.95,.44),(-.11,.60,.55),(-.09,.36,.62)],.0045,RU,6,8);tube([(.20,1.07,.37),(.10,.95,.45),(.02,.86,.40)],.005,RU,6,8)
    a=np.arange(9);g=[] # garde-boue
    for t in np.linspace(.35,2.35,16):r=.322;an=np.linspace(-1,1,9);g.append(np.vstack([np.c_[an*.066,.300+math.sin(t)*(r-abs(an)**2.4*.030),.700+math.cos(t)*(r-abs(an)**2.4*.030)],np.c_[an[::-1]*.062,.300+math.sin(t)*(r-.004-abs(an)**2.4*.030),.700+math.cos(t)*(r-.004-abs(an)**2.4*.030)]]))
    anneaux(g,PL)
    for s in(-1,1):boite((s*.075,.345,.655),(.034,.115,.052),OR,.012,rx=.45,col=(.12,.12,.13));tube([(s*.075,.60,.61),(s*.068,.47,.585),(s*.064,.44,.64)],.008,PL,8)
    # bras oscillant et amortisseur
    cur='br'
    for s in(-1,1):R=[];
    for s in(-1,1):
        q=[]
        for t in np.linspace(0,1,9):z=-.165-.535*t;y=.420-.105*t+.045*math.sin(t*3.0);w=.017;h=.040-.012*t;x=s*(.080+.028*min(1,t*3));a=np.arange(16)/16*2*np.pi;q.append(np.c_[x+np.sign(np.cos(a))*np.abs(np.cos(a))**.4*w,y+np.sign(np.sin(a))*np.abs(np.sin(a))**.4*h,np.full(16,z)])
        anneaux(q,EN,(.10,.102,.108));cyl((s*.125,.315,-.700),.017,.022,CH,16)
    cyl((0,.420,-.165),.030,.20,EN,20);boite((0,.440,-.29),(.15,.055,.05),EN,.012);boite((-.075,.400,-.60),(.030,.060,.075),PL,.01)
    for i in range(9):b=i/9;tour([(0,.0)],EN,np.zeros(3)) if 0 else None
    t0=np.array([0,.66,-.12]);t1=np.array([0,.44,-.30]);tube([t0,t1],.014,CH,12);u=(t1-t0);L=np.linalg.norm(u);u/=L;v=np.array([1,0,0]);w=np.cross(u,v);tube([t0+u*(.03+.20*k/60)+(v*math.cos(k*.75)+w*math.sin(k*.75))*.034 for k in range(61)],.0055,OR,7,1,c=(.55,.03,.03))
    P=[] # chaîne et couronne
    cyl((.098,.315,-.700),.098,.006,DI,40,.001,(.30,.30,.31));cyl((.098,.425,-.150),.036,.010,DI,20,.001)
    chaine(.098,(.315,-.700),.098,(.425,-.150),.036,(.20,.19,.17))
    # support de plaque
    cur='ch';tube([(0,.875,-.72),(0,.79,-.82),(0,.64,-.90)],.013,PL,10);boite((0,.62,-.915),(.20,.125,.008),AL,.004,rx=.35,col=(.80,.80,.78))
    roue(None,.300,.120,.216,0,'av',((-.066,.150),(.066,.150)),0);roue(None,.315,.180,.216,0,'ar',((-.095,.122),),0);return AXA,AXR
# ================= moto-cross =================
def cross():
    global cur
    AXA=np.array([0,.350,.760]);AXR=np.array([0,.340,-.720]);J=(.92,.60,.02);N=(.030,.031,.034)
    cur='ch'
    loft([(.30,.930,.030,.03,.05,2.6),(.26,.930,.070,.045,.08,2.8),(.12,.935,.085,.050,.09,3),(.0,.930,.072,.045,.08,3)],PL,26,5)
    loft([(.27,.968,.022,.012,.02,3),(.20,.975,.048,.020,.03,3.2),(.0,.962,.062,.026,.04,3.4),(-.25,.950,.080,.028,.045,3.5),(-.50,.958,.078,.026,.04,3.4),(-.66,.975,.050,.016,.025,3)],SE,30,6)
    for s in(-1,1):
        R=[] # ouïes
        for t in np.linspace(0,1,15):
            z=.44-.50*t;yh=.955-.015*t;yb=.730+.17*t**.75+.06*(1-t)**4;x=.075+.085*math.sin((1-t)**.8*1.57)**.9;q=[[s*(x+.020*math.sin(u*3.14)-.020*(1-u)*(1-t)),yb+(yh-yb)*u,z+.05*u*(1-t)] for u in np.linspace(0,1,12)];q2=[[p[0]-s*.007,p[1],p[2]] for p in q[::-1]];R.append(q+q2 if s>0 else (q+q2)[::-1])
        anneaux(R,PA,J)
        R=[] # plaque latérale
        for t in np.linspace(0,1,12):
            z=-.18-.44*t;yh=.925+.025*t;yb=.715+.17*t**.7+.03*math.sin(t*3.1);q=[[s*(.108-.010*t+.018*math.sin(u*3.14)),yb+(yh-yb)*u,z] for u in np.linspace(0,1,10)];q2=[[p[0]-s*.006,p[1],p[2]] for p in q[::-1]];R.append(q+q2 if s>0 else (q+q2)[::-1])
        anneaux(R,PA,(.85,.85,.83));tube([(s*.035,.93,.335),(s*.105,.80,.20),(s*.112,.62,-.02),(s*.100,.44,-.14)],[.020,.026,.026,.022],AL,14);tube([(s*.030,.86,.36),(s*.060,.62,.36),(s*.065,.40,.28),(s*.060,.33,.10),(s*.085,.36,-.12)],.0145,AL,12);tube([(s*.075,.86,.0),(s*.070,.90,-.30),(s*.060,.93,-.55)],.011,AL,10);tube([(s*.095,.55,-.12),(s*.080,.72,-.30),(s*.062,.88,-.46)],.010,AL,10)
        boite((s*.115,.385,-.10),(.020,.06,.06),EN,.008);boite((s*.190,.385,-.115),(.100,.022,.055),AL,.006)
        for k in range(6):boite((s*(.150+.016*k),.400,-.115+(.025 if k%2 else -.025)),(.006,.014,.008),CH,.001)
        for i in range(22):boite((s*.105,.655+.0095*i,.330-.0015*i),(.085,.0022,.032),AL,.0008,rx=-.18,ry=s*-.18,col=(.25,.25,.26),e=9)
        boite((s*.105,.755,.318),(.100,.235,.022),PL,.006,rx=-.18,ry=s*-.18)
    # garde-boue arrière
    R=[]
    for t in np.linspace(0,1,14):z=-.50-.46*t;y=.955+.075*t+.02*math.sin(t*3);w=.085-.022*t;a=np.linspace(-1,1,11);R.append(np.vstack([np.c_[a*w,y-np.abs(a)**2.2*.045*(1-.4*t),np.full(11,z)],np.c_[a[::-1]*(w-.004),y-.005-np.abs(a)**2.2*.045*(1-.4*t),np.full(11,z)]]))
    anneaux(R,PA,J)
    # monocylindre
    loft([(-.14,.430,.060,.05,.06,4),(-.10,.430,.085,.075,.085,4.5),(.06,.420,.092,.07,.09,5),(.20,.415,.075,.06,.08,4.5),(.235,.41,.05,.04,.05,4)],EN,30,5,c=(.17,.17,.18))
    for h in np.linspace(0,1,13):boite((0,.500+.20*h,.115+.022*h),(.165 if h<.6 else .175,.010 if h<.6 else .017,.150 if h<.6 else .165),EN,.004,rx=-.10,col=(.20,.20,.21) if h<.6 else (.30,.30,.32),e=8)
    boite((0,.60,.125),(.145,.22,.135),EN,.01,rx=-.10);boite((0,.722,.140),(.150,.045,.150),EN,.016,rx=-.10,col=(.42,.03,.02))
    for s in(-1,1):
        cyl((s*.102,.415,-.01),.074,.034,EN,36,.01,(.24,.24,.25));cyl((s*.120,.415,-.01),.050,.012,EN,30,.004,(.42,.03,.02))
        for k in range(7):b=k/7*6.283;cyl((s*.120,.415+math.cos(b)*.064,-.01+math.sin(b)*.064),.005,.009,CH,8,.001)
    tube([(-.02,.69,.215),(-.05,.68,.30),(-.115,.60,.26),(-.128,.62,.10),(-.118,.69,-.10),(-.112,.76,-.24)],[.020,.022,.024,.026,.026,.027],CH,16,7,c=(.60,.55,.48));tube([(-.112,.755,-.23),(-.112,.825,-.42),(-.110,.875,-.62)],[.040,.047,.042],AL,22,6,c=(.50,.50,.52));tube([(-.110,.874,-.615),(-.110,.880,-.645)],[.020,.020],EN,16);loft([(.30,.40,.05,.02,.02,4),(.22,.325,.085,.012,.012,5),(.0,.302,.090,.010,.010,5),(-.12,.330,.07,.010,.010,5)],AL,24,5,c=(.45,.45,.47))
    cur='fo';H=np.array([0,1.015,.395]);d=fourche(H,AXA,.100,.0285,.0225,(.62,.40,.10))
    R=[] # plaque avant
    for t in np.linspace(0,1,10):y=.86+.235*t;w=.085+.035*math.sin(t*2.6);z=.525-.13*t;a=np.linspace(-1,1,11);R.append(np.vstack([np.c_[a*w,np.full(11,y),z-a**2*.055],np.c_[a[::-1]*(w-.004),np.full(11,y),z-.006-a[::-1]**2*.055]]))
    anneaux(R,PA,(.85,.85,.83))
    R=[] # garde-boue avant
    for t in np.linspace(0,1,18):z=.36+.72*t;y=.785+.10*math.sin(t*2.35)-.115*t*t+.02;w=.040+.050*math.sin(min(1,t*1.25+.15)*2.6);a=np.linspace(-1,1,11);R.append(np.vstack([np.c_[a*w,y-np.abs(a)**2.2*.040,np.full(11,z)],np.c_[a[::-1]*(w-.004),y-.005-np.abs(a[::-1])**2.2*.040,np.full(11,z)]]))
    anneaux(R,PA,J)
    tube([(-.405,1.175,.275),(-.25,1.195,.345),(-.10,1.130,.395),(0,1.118,.400),(.10,1.130,.395),(.25,1.195,.345),(.405,1.175,.275)],.0140,EN,14,7,c=(.42,.03,.02));tube([(-.075,1.125,.400),(.075,1.125,.400)],.030,RU,14,c=J)
    for s in(-1,1):
        tube([(s*.29,1.190,.332),(s*.405,1.175,.275)],.0170,RU,14);boite((s*.050,1.075,.398),(.032,.085,.038),AL,.008);tube([(s*.262,1.192,.372),(s*.30,1.180,.395),(s*.372,1.160,.360)],.0055,AL,8)
        q=[]
        for t in np.linspace(0,1,10):x=.245+.175*t;z=.405+.028*math.sin(t*3.14)-.075*t*t;a=np.linspace(-1,1,8);h=.052*(1-.35*abs(t-.45));q.append(np.vstack([np.c_[np.full(8,s*x),1.172+a*h,z-a**2*.012],np.c_[np.full(8,s*x),1.172+a[::-1]*h,z-.005-a[::-1]**2*.012]]))
        anneaux(q if s<0 else [k[::-1] for k in q],PA,J)
        g=[]
        for t in np.linspace(0,1,8):p=H+(AXA-H)*(.52+.46*t);a=np.linspace(-1,1,8);g.append(np.vstack([np.c_[s*.100+a*.036,np.full(8,p[1]),p[2]+.040-a**2*.026],np.c_[s*.100+a[::-1]*.033,np.full(8,p[1]),p[2]+.036-a[::-1]**2*.026]]))
        anneaux(g,PA,N)
    boite((.066,.375,.715),(.030,.085,.045),EN,.01,rx=.4)
    cur='br'
    for s in(-1,1):
        q=[]
        for t in np.linspace(0,1,10):z=-.150-.590*t;y=.425-.085*t+.02*math.sin(t*3);w=.015;h=.044-.016*t;x=s*(.068+.020*min(1,t*3));a=np.arange(16)/16*2*np.pi;q.append(np.c_[x+np.sign(np.cos(a))*np.abs(np.cos(a))**.4*w,y+np.sign(np.sin(a))*np.abs(np.sin(a))**.4*h,np.full(16,z)])
        anneaux(q,AL);cyl((s*.108,.340,-.720),.018,.020,(CH),16)
    cyl((0,.425,-.150),.028,.17,AL,20);boite((0,.440,-.27),(.13,.05,.05),AL,.012);t0=np.array([0,.76,-.13]);t1=np.array([0,.42,-.20]);tube([t0,t1],.015,CH,12);u=t1-t0;L=np.linalg.norm(u);u/=L;v=np.array([1,0,0]);w=np.cross(u,v);tube([t0+u*(.05+.24*k/70)+(v*math.cos(k*.75)+w*math.sin(k*.75))*.036 for k in range(71)],.0055,OR,7,1,c=J)
    cyl((.078,.340,-.720),.108,.005,DI,48,.001,(.42,.03,.02))
    chaine(.078,(.340,-.720),.108,(.420,-.145),.034,(.55,.42,.14))
    roue(None,.350,.085,.272,1,'av',((.050,.130),),36);roue(None,.340,.115,.245,1,'ar',((-.060,.118),),32);return AXA,AXR
