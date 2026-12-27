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
