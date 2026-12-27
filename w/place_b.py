STN=h('#a89e8c');BR=h('#6e4434');BRF=h('#5a3a2d');BLC=h('#ece8de');NOIR=(.05,.045,.04)
# ---------- 1743 : grande maison de pierre à deux balcons
A=arete(1743,2,-1.04);W0,W1=.42,9.65;b=BB[1743][0];q=np.array(RF_[1743]['q']);t_=b['t'];w=lambda p:-p[...,0]*math.sin(t_)+p[...,1]*math.cos(t_);v=w(q);cw=(v.min()+v.max())/2+b['o']*(v.max()-v.min())/2
ax=(math.cos(t_),math.sin(t_));s=q@np.array(ax);sm=(s.min()+s.max())/2;o_=np.array([ax[0]*sm-math.sin(t_)*cw,ax[1]*sm+math.cos(t_)*cw]);zr=1565.75
wf=float((np.array(xz(A.p(5,0,1.10)))-o_)@np.array([-ax[1],ax[0]]));T1=Toit(o_,ax,zr,.60,.62,-(9.4+.4-wf),wf,-6.55,6.75)
couvre(T1,'tole',h('#8f9496'),h('#4c3a30'),.18,h('#9a9d9b'),neig=(.09,.60,.3),seed=3);ht=T1.haut(A,.17)
g0=1553.0;BS=[(g0,BL,STN,42)]
r1=[(1.68,3.45,1553.25,1555.28),(6.05,7.95,1553.2,1555.18)];r2=[(1.65,2.55,1556.0,1557.95),(4.35,5.25,1556.0,1557.95),(7.30,8.25,1556.0,1557.95)];r3=[(1.70,2.58,1559.1,1561.05),(4.45,5.40,1559.1,1561.05),(7.40,8.45,1559.1,1561.10)]
mur(A,W0,W1,g0,ht,BS,r1+r2+r3,.26)
boards(A,1.70,3.43,1553.27,1555.26,.16,-.10,WW,h('#a08449'),.05,40);box(A,3.43,3.66,1553.25,1555.30,-.02,.03,PL,h('#e9e4d8'),30,'b');box(A,1.52,1.70,1553.25,1555.30,-.02,.02,PL,h('#d9d2c2'),30,'b')
creux(A,6.05,7.95,1553.2,1555.18,-3.5);box(A,7.55,8.05,1553.2,1555.22,-.30,.02,PL,h('#e6e0d4'),30,'b');box(A,.52,1.08,1554.80,1555.12,0,.03,ME,h('#e4e2da'),50,'b')
for i,(a,b_,c,e) in enumerate(r2[:2]):sash(A,a,b_,c,e,-.18,h('#8a4a2c'),.5,1,'full');volets(A,a,b_,c,e,BRF,.46)
ferme(A,*r2[2],BRF);ferme(A,*r3[0],BRF);ferme(A,*r3[1],BRF);sash(A,*r3[2],-.18,h('#a8582c'),.5,1,'side');volets(A,*r3[2],h('#b06a35'),.5)
for a,b_,c,e in r2+r3:linteau(A,a,b_,e)
balcon(A,.72,9.85,1555.95,1.02,.15,CO,h('#b9b1a1'),h('#74402c'),'tourne',1.0,.155);balcon(A,.70,9.50,1559.05,1.00,.09,WW,h('#6b5444'),h('#804c3a'),'planche',.98,.165)
for u in np.arange(.9,9.5,.62):box(A,u-.05,u+.05,1558.80,1558.96,-.1,.98,WW,h('#5a4538'),10)
for u in(.55,1.95,3.35,4.75,6.15,7.55,9.35):beam(A.p(u,1560.75,.04),A.p(u,ht(u)-.62+.0,.92),.15,.13,A.n,WW,h('#4e382b'),16)
goutt(T1,T1.wb);desc(A,.50,ht(0)-.55,1553.1,av=1.05)
D1=8.0;E1=A.side(W1,0,1);w1=[(3.0,3.7,1561.9,1562.95),(1.6,2.3,1562.0,1562.9)];mur(E1,0,D1,g0,T1.haut(E1),BS,w1,.22)
for x in w1:ferme(E1,*x,h('#a56238'));linteau(E1,x[0],x[1],x[3])
W_=A.side(W0,-D1,-1);mur(W_,0,D1,g0,T1.haut(W_),BS);Nn=fr(xz(A.p(W1,0,-D1)),xz(A.p(W0,0,-D1)));mur(Nn,0,W1-W0,1555,T1.haut(Nn),BS)
chemine(xz(T1.p(-1.2,-.9)),1564.4,1566.2,.6,.5,h('#c9c1b0'),RU);chemine(xz(T1.p(4.6,.3)),1565.0,1566.5,.55,.45,h('#c9c1b0'),RU)
beam(E1.p(2.4,1560.9,.0),E1.p(5.2,1559.7,.0),.14,1.2,(0,1,0),WW,h('#5a4335'),14)
# garage à gauche, toit-terrasse
mur(A,-2.75,.40,g0,1555.98,BS,[(-2.05,-.22,1553.25,1555.30)],.2,d=-.35);boards(A,-2.03,-.24,1553.27,1555.28,.18,-.47,WO,h('#6d4833'),.06,34,horiz=True,ug=lambda y:(-2.03,-.24));linteau(A,-2.05,-.22,1555.30,h('#7a5a44'),.14,.3)
box(A,-2.85,.45,1555.98,1556.12,-6.2,-.28,CO,h('#b3aa99'),20,'b');mur(A.side(-2.75,-6,-1),0,5.65,1553.6,1555.98,BS);Tg=Toit(xz(A.p(-1.2,0,-3.2)),(A.u[0],A.u[2]),1556.13,0.001,0.001,-2.8,2.8,-1.55,1.5);neige(Tg,-2.75,2.75,-1.5,1.5,.12,.95,71)
# véranda en appentis, mur de soutènement à niche, tronc-jardinière
V=arete(1744,2,0);vt=lambda u:1558.22-.375*(u-.05);yv=1555.72
mur(V,.05,3.05,1554.9,yv,[(1554,BL,STN,34)]);quad(V.p(.42,1555.78,-.06),V.p(2.25,1555.78,-.06),V.p(2.25,1556.72,-.06),V.p(.42,1556.72,-.06),GL,(1,1,1),20);quad(V.p(.42,1556.95,-.06),V.p(2.25,1556.95,-.06),V.p(2.25,vt(2.25)-.18,-.06),V.p(.42,vt(.42)-.18,-.06),GL,(1,1,1),20)
curtain(V,.45,.95,1555.8,1556.7,-.2);curtain(V,1.75,2.2,1555.8,1556.7,-.2);fond(V,.3,2.6,1555.75,1557.9,-1.6,(.20,.17,.14))
for a,b_,c,e in((.22,.42,yv,vt(.3)-.1),(2.25,2.5,yv,vt(2.4)-.12),(.42,2.25,1556.72,1556.95),(.42,2.25,yv,1555.78),(1.28,1.38,1555.78,1556.72),(1.30,1.38,1556.95,1557.45)):box(V,a,b_,c,e,-.12,.02,WO,h('#5f3f2c'),24,'b')
boards(V,2.5,3.05,yv,1556.95,.14,-.03,WO,h('#5a3d2b'),.06,24);VS_=V.side(3.05,0,1);boards(VS_,0,5.6,1555.2,1556.95,.14,0,WO,h('#5a3d2b'),.06,14);mur(VS_,0,5.6,1553.6,1555.25,[(1553,BL,STN,16)])
P_=V.p;quad(P_(-.1,vt(-.1),.75),P_(3.65,vt(3.65),.75),P_(3.65,vt(3.65),-5.9),P_(-.1,vt(-.1),-5.9),TN,h('#8b9094'),10);quad(P_(-.1,vt(-.1)-.16,-5.9),P_(3.65,vt(3.65)-.16,-5.9),P_(3.65,vt(3.65)-.16,.75),P_(-.1,vt(-.1)-.16,.75),WO,h('#7a4a31'),16);beam(P_(-.1,vt(-.1)-.08,.76),P_(3.65,vt(3.65)-.08,.76),.18,.03,(0,1,0),WO,h('#6d4530'),20)
Tv=Toit(xz(V.p(-.1,0,-2.6)),(-V.n[0],-V.n[2]),vt(-.1),.375,.375,-3.7,3.7,-3.3,3.3);sgv=1 if (Tv.c@V.u)>0 else -1;neige(Tv,.1*sgv,3.7*sgv,-3.2,3.2,.10,.75,73,.2)
f2=lambda u:1554.75-.0*u;MV=fr(xz(V.p(-2.2,0,.95)),xz(V.p(5.2,0,.95)));ytv=lambda u:1553.95+.85*np.clip(u/2.2,0,1)
nic=(3.25,3.75,1553.65,1554.12);mur(MV,.35,7.0,1552.7,lambda u:ytv(u),[(1552,BL,h('#a89c86'),34)],[nic],.4);fond(MV,3.2,3.8,1553.6,1554.4,-.42,(.12,.10,.08))
for k in range(8):a0=math.pi*k/8;a1=math.pi*(k+1)/8;c=3.5;quad(MV.p(c+.25*math.cos(a1),1554.12+.25*math.sin(a1),.012),MV.p(c+.42*math.cos(a1),1554.12+.40*math.sin(a1),.012),MV.p(c+.42*math.cos(a0),1554.12+.40*math.sin(a0),.012),MV.p(c+.25*math.cos(a0),1554.12+.25*math.sin(a0),.012),CO,h('#b09a80'),30);quad(MV.p(c,1554.12,.008),MV.p(c+.26*math.cos(a0),1554.12+.26*math.sin(a0),.008),MV.p(c+.26*math.cos(a1),1554.12+.26*math.sin(a1),.008),MV.p(c,1554.12,.008),IN,(.10,.08,.07),20)
box(MV,.35,7.0,1554.74,1554.86,-3.4,.04,CO,h('#a39a88'),14,'bl') if 0 else None
box(MV,1.4,7.4,1552.6,1553.28,0,.55,CO,h('#b9b2a4'),20,'b');quad(MV.p(1.6,1554.80,-.1),MV.p(7,1554.80,-.1),MV.p(7,1554.86,-2.6),MV.p(1.6,1554.86,-2.6),CO,(.86,.87,.90),8)
for a,b_ in((2.2,3.9),(5.1,6.8)):tube([MV.p(a,1555.02,-.12),MV.p(b_,1555.02,-.12)],.16,12,BK,h('#8d7f6c'),16);[tube([MV.p(u,1554.90,-.45),MV.p(u,1554.84,.12)],.09,10,BK,h('#7d6f5e'),12) for u in(a+.2,b_-.3)]
for i in range(8):y=1553.35+.19*i;box(A,9.75,11.4,y-.4,y,-.32*(i+1)-.1+1.6,-.32*i+1.6,CO,h('#9d9484'),18,'b',.05)
# ---------- 1772 : chalet blanc à trois garages
C=arete(1772,1,-1.0);cw0,cw1=-.35,9.95;ST2=h('#a59c8d');brun=h('#6b463a');br2=h('#5b3c33')
T2=Toit(xz(C.p(5.75,0,-4.6)),(C.n[0],C.n[2]),1560.55,.361,.361,0,0,-7.3,5.6);sg2=1 if(T2.c@C.u)>0 else -1;T2.wa,T2.wb=(-8.2,6.4) if sg2>0 else(-6.4,8.2)
couvre(T2,'tole',h('#8d9396'),h('#4a342a'),.20,h('#a9acaa'),neig=(.12,.82,.15),seed=5);hc=T2.haut(C,.2);gb=1550.6;yb2=1553.72
ga=[(.42,2.52,1551.0,1553.38),(3.62,5.62,1551.0,1553.38),(6.82,8.85,1551.0,1553.38)];w1_=[(1.38,2.45,1554.0,1556.0),(4.0,5.0,1554.0,1556.0),(6.62,7.62,1554.0,1556.0)];w2_=[(1.38,2.40,1557.62,1558.50),(3.98,4.88,1556.78,1558.72),(6.58,7.85,1557.72,1558.58)]
mur(C,cw0,cw1,gb,hc,[(gb,RU,ST2,36),(yb2,PL,BLC,50)],ga+w1_+w2_,.2)
for g_ in ga:boards(C,g_[0]+.02,g_[1]-.02,g_[2]+.02,g_[3]-.02,.17,-.12,WW,brun,.05,30);[box(C,g_[0],g_[1],y,y+.02,-.12,-.10,ME,h('#3d2a24'),20,'b') for y in np.arange(g_[2]+.5,g_[3],.55)]
box(C,9.15,9.97,gb,yb2-.1,-.3,.03,BL,h('#b3a893'),36,'b')
for x in w1_[:2]:sash(C,*x,-.12,brun,0,0,'full')
sash(C,*w1_[2],-.12,brun);boards(C,w1_[2][0]+.06,w1_[2][1]-.06,1554.1,1555.95,.10,-.10,ME,h('#c9cccb'),.02,30,horiz=True,ug=lambda y:(w1_[2][0]+.06,w1_[2][1]-.06),gap=.03)
for x,l,r in((w1_[0],.86,0),(w1_[1],1.15,0),(w1_[2],1.15,1.0)):shutter(C,x[0]-l-.02,x[0]-.02,1554.02,1556.0,br2,1,.08,n=6);r and shutter(C,x[1]+.18,x[1]+r+.02,1554.02,1556.0,br2,0,.08,n=6)
sash(C,*w2_[0],-.12,brun,0,0,'side');shutter(C,.52,1.34,1557.64,1558.5,br2,1,.08,n=5);sash(C,*w2_[1],-.12,brun,.3,0,'full');shutter(C,3.30,3.95,1556.8,1558.72,br2,1,.08);shutter(C,5.32,5.98,1556.8,1558.72,br2,0,.08);ferme(C,*w2_[2],br2)
balcon(C,-.35,10.35,1553.95,1.25,.20,CO,h('#d6d0c4'),h('#8a8f92'),'fer',1.05,.12);balcon(C,2.55,7.80,1556.72,1.05,.12,WW,h('#59402f'),h('#5e3e31'),'tourne',1.0,.17)
for u in(3.2,5.1,7.1):beam(C.p(u,1556.15,.03),C.p(u,1556.6,.85),.13,.12,C.n,WW,h('#4e382b'),14)
for u in(3.45,6.65):box(C,u-.13,u+.13,hc(u)-.36,hc(u)-.04,-.05,.78,PL,h('#ddd8cc'),24,'b')
for u,y in((-.33,1556.3),(9.9,1556.3)):box(C,u-.08,u+.08,y,y+.25,.05,.22,ME,h('#2b2d2e'),16);
CE=C.side(cw1,0,1);DC=11.0;we=[(5.6,6.6,1555.12,1555.85),(8.0,9.1,1554.75,1555.85),(6.05,6.85,1557.25,1557.62)];mur(CE,0,DC,gb,T2.haut(CE),[(gb,RU,ST2,20),(yb2,PL,BLC,34)],we,.2)
sash(CE,*we[0],-.12,brun);sash(CE,*we[1],-.12,brun);volets(CE,*we[0],br2,.55,g=1,dr=1);volets(CE,*we[1],br2,.6);box(CE,*we[2],-.1,-.06,IN,(.62,.68,.70),20,'b')
CW=C.side(cw0,-DC,-1);ww=[(3.2,4.2,1554.9,1555.95),(5.4,6.4,1554.9,1555.95),(8.2,9.4,1554.9,1555.95)];mur(CW,0,DC,gb,T2.haut(CW),[(gb,RU,ST2,24),(yb2,PL,BLC,44)],ww,.2)
for x in ww:sash(CW,*x,-.12,brun,0,0,'full');volets(CW,*x,br2,.5)
CN=fr(xz(C.p(cw1,0,-DC)),xz(C.p(cw0,0,-DC)));mur(CN,0,cw1-cw0,1552,T2.haut(CN),[(1550,PL,BLC,12)],[(2,3.1,1555,1556.2),(6,7,1555,1556.2)]);sash(CN,2,3.1,1555,1556.2,-.12,brun);sash(CN,6,7,1555,1556.2,-.12,brun)
for i in range(15):y=1553.75-.185*i;a=DC-5.0+.28*i;box(CW,a,a+.32,gb,y,.02,1.12,CO,h('#c6beae'),20,'b',.03)
box(CW,DC-7.4,DC-5.0,gb,1553.75,.02,1.12,PL,BLC,20,'b')
rs=[CW.p(DC-7.4,1554.75,1.08),CW.p(DC-5.0,1554.75,1.08),CW.p(DC-.8,1551.95,1.08)];tube(rs,.022,6,ME,h('#4b4f52'),10);[tube([CW.p(u,(1554.75 if u<DC-5 else 1554.75-.667*(u-DC+5))-.95,1.08),CW.p(u,(1554.75 if u<DC-5 else 1554.75-.667*(u-DC+5)),1.08)],.008,4,ME,h('#4b4f52'),1) for u in np.arange(DC-7.3,DC-.8,.16)]
for u in(DC-7.2,DC-3.6,DC-.4):beam(CW.p(u,1556.4,.03),CW.p(u,T2.haut(CW,.45)(u)-.62*0-.75,1.6),.14,.12,CW.n,WW,h('#59402f'),14)
chemine(xz(T2.p(-1.5,-2.6*sg2)),1559.0,1561.0,.75,.55,BLC,PL);chemine(xz(T2.p(-2.4,-1.0*sg2)),1559.6,1561.2,.5,.45,BLC,PL)
goutt(T2,T2.wa);goutt(T2,T2.wb)
# annexe est, bûcher ouest
XE=fr(xz(CE.p(1.0,0,0)),xz(CE.p(9.6,0,0)));xf=lambda d:1554.35-.10*d
quad(XE.p(-.2,xf(4),4),XE.p(8.8,xf(4),4),XE.p(8.8,xf(0),0),XE.p(-.2,xf(0),0),TN,h('#8b8f8e'),10);quad(XE.p(-.2,xf(0)-.14,0),XE.p(8.8,xf(0)-.14,0),XE.p(8.8,xf(4)-.14,4),XE.p(-.2,xf(4)-.14,4),WO,h('#6d4a35'),10);beam(XE.p(-.2,xf(4)-.07,4),XE.p(8.8,xf(4)-.07,4),.16,.04,(0,1,0),WW,h('#7a553d'),16)
for u in(0,2.9,5.8,8.6):beam(XE.p(u,1551,3.85),XE.p(u,xf(3.85)-.15,3.85),.14,.14,XE.u,WW,h('#7a5a44'),14)
boards(XE,2.9,8.6,1551.4,1553.6,.16,3.75,WO,h('#7d5038'),.08,14)
Tx=Toit(xz(XE.p(4.3,0,0)),(XE.u[0],XE.u[2]),1554.35,.10,.10,-4,4,-4.4,4.4);sgx=1 if(Tx.c@XE.n)>0 else -1;neige(Tx,.1*sgx,3.9*sgx,-4.3,4.3,.14,.95,79)
BU=fr(xz(CW.p(DC-10.6,0,2.2)),xz(CW.p(DC-6.2,0,2.2)));yb3=ys_(*xz(BU.p(2,0,.6)))
quad(BU.p(-.2,1553.5,.3),BU.p(4.6,1553.5,.3),BU.p(4.6,1553.95,-2.1),BU.p(-.2,1553.95,-2.1),TN,h('#8b8f8e'),10);beam(BU.p(-.2,1553.42,.3),BU.p(4.6,1553.42,.3),.14,.05,(0,1,0),WW,h('#6b4a38'),16)
for u in(0,2.2,4.4):beam(BU.p(u,1551,.2),BU.p(u,1553.4,.2),.13,.13,BU.u,WW,h('#6b4a38'),14)
def buches(f,u0,u1,y0,y1,d):
    r=0;y=y0
    while y<y1:
        u=u0+.07+(r%2)*.07
        while u<u1:
            k=.055+.02*rng.random();c=f.p(u,y,d+rng.normal(0,.03));t=[h('#b98458'),h('#a06f4a'),h('#c89a6c'),h('#8d6245')][rng.integers(4)];V_=[c+f.u*k*math.cos(a)+np.array([0,k*math.sin(a),0]) for a in np.arange(0,6.28,1.0472)];quad(V_[0],V_[1],V_[2],V_[3],WW,t,14);quad(V_[0],V_[3],V_[4],V_[5],WW,t,14);u+=.145
        y+=.125;r+=1
    fond(f,u0,u1,y0,y1,d-.12)
buches(BU,.1,2.1,yb3-.1,1552.7,-.1);buches(BU,2.3,4.3,yb3-.1,1552.6,-.1)
# ---------- 45 et 1761 : maison à bardage brun, aile crème
G=arete(45,1,-.9);gx0,gx1=-1.2,4.85;gg=1549.35;ys1=1552.02;BA=h('#58362c');CRM=h('#e4dabd');STG=h('#918b80')
T4=Toit(xz(G.p(1.9,0,-3.45)),(G.u[0],G.u[2]),1559.45,.80,.80,-4.75,4.75,-3.15,4.35);couvre(T4,'tole',h('#6d7275'),h('#5b372a'),.18,h('#75797a'),neig=(.09,.60,.35),seed=7);hg=T4.haut(G)
wa=[(.35,2.0,1550.6,1551.78),(3.15,4.15,1549.62,1551.78),(.62,2.02,1553.35,1554.72),(3.22,4.15,1552.35,1554.72)];mur(G,gx0,gx1,gg,hg,[(gg,RU,STG,40),(ys1,PL,BLC,48),(1554.95,WO,BA,40)],wa,.2)
sash(G,*wa[0],-.12,h('#7a3d28'),0,0,'full');porte(G,*wa[1],h('#7a3a26'),lun=True);sash(G,*wa[2],-.12,h('#7a3d28'),0,0,'side');sash(G,*wa[3],-.12,h('#7a3d28'),.3,0,None);linteau(G,.35,4.15,1551.86,h('#4a3128'),.12,.1)
box(G,2.4,2.8,1551.05,1551.6,0,.02,ME,h('#6fae3a'),40,'b')
balcon(G,-1.65,4.35,1552.28,1.2,.16,WW,h('#5f463a'),h('#76503f'),'planche',1.05,.17);goutt(T4,T4.wb);desc(G,4.72,1555.75,1549.8,av=.85)
D4=6.9;H4=G.side(gx1,0,1);wh=[(3.35,4.30,1556.05,1557.0),(3.9,4.85,1552.5,1554.35),(5.35,6.25,1553.2,1554.25)];mur(H4,0,D4,1550.2,T4.haut(H4),[(1550,RU,STG,34),(1551.75,PL,BLC,44),(1554.75,WO,BA,40)],wh,.18)
sash(H4,*wh[0],-.1,h('#7a3d28'),0,0,'side');porte(H4,*wh[1],h('#6d3224'),lun=True);sash(H4,*wh[2],-.1,h('#7a3d28'))
balcon(H4,3.75,7.9,1552.42,1.15,.16,WW,h('#5f463a'),h('#76503f'),'planche',1.0,.17);box(H4,5.6,6.6,1550.5,1552.25,.1,1.0,PL,h('#d5cebd'),20)
for u,y in((.55,1555.4),(D4-.55,1555.4)):beam(H4.p(u,y,.03),H4.p(u,T4.haut(H4,.3)(u)-.05,1.1),.13,.12,H4.n,WW,BA,16)
beam(H4.p(1.2,1557.75,1.2),H4.p(D4-1.2,1557.75,1.2),.20,.14,(0,1,0),WW,h('#4e332a'),16)
I4=fr(xz(G.p(gx1,0,-D4)),xz(G.p(gx0,0,-D4)));mur(I4,0,gx1-gx0,1551.6,T4.haut(I4),[(1551,PL,BLC,30),(1555.0,WO,BA,30)]);desc(I4,.15,1555.75,1551.9,av=.85);J4=G.side(gx0,-D4,-1);mur(J4,0,D4,1553.5,T4.haut(J4),[(1553,PL,BLC,16)])
gu0=-7.7;z1=1556.95;T5=Toit(xz(G.p(-4.6,0,-3.6)),(G.u[0],G.u[2]),z1,.28,.28,-4.5,4.25,-3.6,3.35);couvre(T5,'tole',h('#8d9698'),h('#5b4a3e'),.16,h('#8f9493'),neig=(.12,.75,.2),seed=9);h5=T5.haut(G)
wb_=[(-4.55,-2.5,1553.35,1554.45),(-7.35,-5.75,1553.35,1554.45),(-3.6,-1.75,1550.45,1551.72),(-5.35,-4.3,1549.65,1551.72),(-7.5,-6.0,1550.45,1551.72)];mur(G,gu0,gx0,gg,h5,[(gg,RU,h('#b0a690'),34),(1551.75,PL,CRM,44)],wb_,.25)
for x in wb_[:2]:ferme(G,*x,h('#3d2d27'));box(G,x[0]-.1,x[1]+.1,x[2]-.08,x[2],-.03,.12,CO,h('#d8cfba'),24,'b')
for x in wb_[2:]:creux(G,*x,-1.6);[box(G,u-.12,u+.12,gg,1551.75,-.2,.03,PL,CRM,24,'b') for u in(x[0]-.1,x[1]+.1)]
box(G,gu0-.1,gx0+.02,1551.9,1552.08,-.05,.35,CO,h('#d6ccb6'),30,'b');goutt(T5,T5.wb)
K5=G.side(gu0,-6.9,-1);mur(K5,0,6.9,gg,T5.haut(K5),[(gg,PL,CRM,24)]);L5=fr(xz(G.p(gx0,0,-6.9)),xz(G.p(gu0,0,-6.9)));mur(L5,0,gx0-gu0,1551.5,T5.haut(L5),[(1551,PL,CRM,20)]);chemine(xz(T5.p(-1.5,-.6)),1556.3,1558.2,.55,.5,CRM,PL)
# ---------- local de pierre à toit de lames (place)
q=np.array(RF_[124]['q'] if 124 in RF_ else BB[124][1]);S2=fr(q[3],q[2]);S1=fr(q[2],q[1]);Ls=float(np.hypot(*(q[2]-q[3])));gs=1549.55;pt=lambda u:1551.95+.42*u
mur(S2,0,Ls,gs,pt,[(gs,RU,h('#8e8a84'),50)]);ym=pt(Ls);top1=1553.18
mur(S1,0,1.55,gs,1552.0,[(gs,RU,h('#8e8a84'),50)],d=.0);mur(S1,1.55,3.85,gs,1551.95,[(gs,PL,h('#d9d2c4'),40)],[(1.65,3.55,1549.75,1551.85)],.12);box(S1,-.3,4.35,1551.92,1552.08,-3.3,.55,CO,h('#d8cfbf'),30)
for k in(0,1):a=1.68+k*.93;boards(S1,a,a+.90,1549.78,1551.82,.15,-.08,WW,h('#6a4a3c'),.06,40);frame(S1,a,a+.90,1549.76,1551.84,-.06,.05,.03,WW,h('#7a5a4a'),24);box(S1,a,a+.9,1550.78,1550.84,-.08,-.055,WW,h('#7a5a4a'),24,'b')
mur(S1,0,2.35,1552.08,top1,[(1552,PL,h('#ece4d4'),40)],[(.28,1.10,1552.30,1552.80),(1.22,2.10,1552.30,1552.80)],.15,d=-.75);fond(S1,.2,2.2,1552.2,1552.9,-.95,(.22,.22,.21))
SB=fr(q[1],q[0]);mur(S1.side(3.85,0,1),0,3.3,gs+.4,1551.95,[(gs,PL,h('#dcd6c8'),30)]);S3=fr(q[4],q[3]);L3=float(np.hypot(*(q[3]-q[4])));mur(S3,0,L3,gs,1551.95,[(gs,PL,h('#dad4c6'),34)]);S4=fr(q[0],q[4]);L4=float(np.hypot(*(q[4]-q[0])));mur(S4,0,L4,1550.8,lambda u:ym-(ym-1551.95)*u/L4,[(1550,PL,h('#dcd6c8'),24)])
T6=Toit(xz(S2.p(Ls+.15,0,-2.3)),(S2.n[0],S2.n[2]),ym+.22,.42,.42,0,0,-2.75,2.65);sg6=1 if(T6.c@S2.u)>0 else -1;T6.wa,T6.wb=(-4.15,0) if sg6>0 else(0,4.15);couvre(T6,'lames',h('#9a9288'),h('#6d5a4a'),.14,h('#6a6258'),lames=5,neig=(.09,.62,.2),seed=11)
mur(S2,Ls,Ls+.01,1552,ym,[(1552,PL,h('#ece4d4'),10)]);TS=Toit(xz(S1.p(2,0,-1.2)),(S1.u[0],S1.u[2]),1552.09,.001,.001,-1.7,1.7,-2.2,2.2);neige(TS,-1.0,1.65,-2.1,2.1,.12,.92,83)
# ---------- chapelle Sainte-Anne
K=arete(2518,1,-.45);LK=float(10.0);uf=.55;fe=9.75;gc=1549.35;PIE=h('#8f8576');ROS=h('#e3c9b0')
KS=arete(2518,0,-1.25);T7=Toit(xz(K.p(4.9,0,-2.38)),(K.u[0],K.u[2]),1556.05,.93,.93,-3.15,3.15,-5.55,6.35)
couvre(T7,'lames',h('#a39c92'),h('#6e3f2e'),.16,h('#6f6458'),lames=5,neig=(.08,.60,.25),seed=13,chev=1.0);WK=4.75
mur(K,uf,8.25,gc,T7.haut(K),[(gc,RU,PIE,46)]);mur(K,8.25,fe,gc,T7.haut(K),[(gc,PL,ROS,50)]);K2=fr(xz(K.p(fe,0,-WK)),xz(K.p(uf,0,-WK)));mur(K2,1.45,fe-uf,gc+.3,T7.haut(K2),[(gc,RU,PIE,34)]);mur(K2,0,1.45,gc+.3,T7.haut(K2),[(gc,PL,ROS,34)])
K3=fr(xz(K.p(uf,0,-WK)),xz(K.p(uf,0,0)));mur(K3,0,WK,gc+.4,T7.haut(K3),[(gc,RU,PIE,40)]);desc(K,8.75,1552.7,1549.7,h('#6a6460'),av=.55)
KF=K.side(fe,0,1);hk=T7.haut(KF);cx,rx,ya,yo=2.38,1.42,1550.95,1549.62 # porche voûté
arc=lambda u:ya+1.18*math.sqrt(max(0,1-((u-cx)/rx)**2))
for a,b_ in zip(np.linspace(0,WK,39),np.linspace(0,WK,39)[1:]):
    m=(a+b_)/2
    if abs(m-cx)<rx:
        quad(KF.p(a,arc(a),0),KF.p(b_,arc(b_),0),KF.p(b_,hk(b_),0),KF.p(a,hk(a),0),PL,ROS,50,[(a,arc(a)%50),(b_,arc(b_)%50),(b_,hk(b_)%50),(a,hk(a)%50)]);quad(KF.p(a,arc(a),-.55),KF.p(b_,arc(b_),-.55),KF.p(b_,arc(b_),0),KF.p(a,arc(a),0),PL,ROS,24)
    else:quad(KF.p(a,gc,0),KF.p(b_,gc,0),KF.p(b_,hk(b_),0),KF.p(a,hk(a),0),PL,ROS,50,[(a,gc%50),(b_,gc%50),(b_,hk(b_)%50),(a,hk(a)%50)])
for s_ in(-1,1):u=cx+s_*rx;quad(KF.p(u,gc,-.55),KF.p(u,gc,0),KF.p(u,ya,0),KF.p(u,ya,-.55),PL,ROS,24)
box(KF,cx-rx,cx+rx,gc,yo+.38,-.6,.06,PL,h('#dcc3aa'),30,'b');fond(KF,cx-rx,cx+rx,gc,1552.3,-2.2,(.16,.12,.10));quad(KF.p(cx-rx,yo+.38,-2.2),KF.p(cx-rx,yo+.38,-.5),KF.p(cx+rx,yo+.38,-.5),KF.p(cx+rx,yo+.38,-2.2),CO,h('#8f8274'),8)
fer=h('#23211f')
for u in np.arange(cx-rx+.08,cx+rx,.125):beam(KF.p(u,yo+.38,-.35),KF.p(u,arc(u)-.02,-.35),.016,.016,KF.u,ME,fer,2)
for y in(yo+.42,1550.62,1551.15):r_=rx*math.sqrt(max(0,1-max(0,(y-ya)/1.18)**2));beam(KF.p(cx-r_,y,-.35),KF.p(cx+r_,y,-.35),.03,.02,(0,1,0),ME,fer,6)
frame(KF,cx-.5,cx+.5,yo+.38,1551.45,-.33,.04,.03,ME,fer,10)
beam(KF.p(-.1,1552.98,.05),KF.p(WK+.1,1552.98,.05),.12,.10,(0,1,0),WW,h('#5a4335'),20);beam(KF.p(.6,1554.35,.95),KF.p(WK-.6,1554.35,.95),.17,.15,(0,1,0),WW,h('#5a4335'),16);[beam(KF.p(u,1552.95,.1),KF.p(u,1552.95,1.5),.15,.13,(0,1,0),WW,h('#5a4335'),14) for u in(-.02,WK+.02)]
cd=(.62,1551.75) # cadran solaire
frame(KF,cd[0]-.35,cd[0]+.35,cd[1]-.45,cd[1]+.45,.006,.02,.004,PL,h('#8d8073'),30);[beam(KF.p(cd[0],cd[1]+.28,.008),KF.p(cd[0]+.30*math.sin(a),cd[1]+.28-.62*math.cos(a)*(1 if abs(a)<.6 else .8),.008),.008,.004,KF.u,PL,h('#6f6358'),20) for a in np.linspace(-1.1,1.1,9)];beam(KF.p(cd[0],cd[1]+.28,.01),KF.p(cd[0]+.04,cd[1]-.02,.16),.012,.012,KF.u,ME,fer,6)
cl=fr(xz(K.p(8.95,0,-1.72)),xz(K.p(9.75,0,-1.72)));cy=1557.95;cu=.80;cp=1.35 # clocheton
box(cl,0,cu,1554.2,1556.75,-cp,0,PL,ROS,40,'o');
for d0,d1 in((-.32,0),(-cp,-cp+.32)):box(cl,0,cu,1556.75,cy,d0,d1,PL,ROS,40,'o')
for k in range(8):
    a0,a1=math.pi*k/8,math.pi*(k+1)/8;c=-cp/2;r=cp/2-.32
    for u,s_ in((0,-1),(cu,1)):q_=[cl.p(u,1557.42+r*math.sin(a0),c+r*math.cos(a0)),cl.p(u,1557.42+r*math.sin(a1),c+r*math.cos(a1)),cl.p(u,cy,c+r*math.cos(a1)),cl.p(u,cy,c+r*math.cos(a0))];quad(*(q_ if s_<0 else q_[::-1]),PL,ROS,30)
    quad(cl.p(0,1557.42+r*math.sin(a0),c+r*math.cos(a0)),cl.p(cu,1557.42+r*math.sin(a0),c+r*math.cos(a0)),cl.p(cu,1557.42+r*math.sin(a1),c+r*math.cos(a1)),cl.p(0,1557.42+r*math.sin(a1),c+r*math.cos(a1)),PL,ROS,14)
Tc=Toit(xz(cl.p(cu/2,0,-cp/2)),(cl.u[0],cl.u[2]),cy+.52,.62,.62,-.92,.92,-.58,.58);couvre(Tc,'lames',h('#857d73'),h('#5a4335'),.08,h('#5f564c'),lames=2,neig=(.05,.7,0),seed=17,chev=9,pas=.16);[quad(cl.p(u,cy,0),cl.p(u,cy,-cp),cl.p(u,cy+.40,-cp/2),cl.p(u,cy+.40,-cp/2),PL,ROS,20) for u in(0,cu)]
bc=cl.p(cu/2,1557.32,-cp/2);[tube([bc+[0,.05,0],bc,bc-[0,.12,0],bc-[0,.30,0],bc-[0,.40,0]],[.04,.12,.15,.17,.235],14,ME,h('#6d6a4e'),14)];beam(cl.p(cu/2,1557.42,-.25),cl.p(cu/2,1557.42,-cp+.25),.08,.08,(0,1,0),WW,h('#5a4335'),8)
cr=Tc.p(.2,0,.05);beam(cr,cr+[0,.95,0],.03,.03,cl.u,ME,fer,6);beam(cr+[0,.62,0]-cl.n*.25,cr+[0,.62,0]+cl.n*.25,.03,.03,(0,1,0),ME,fer,6)
for a,b_ in((.1,2.6),(3.7,6.9)):f_=lambda u,y:K.p(u,y,1.15);yy=ys_(*xz(K.p((a+b_)/2,0,1.15)));tube([f_(a,yy+.48),f_(b_,yy+.46)],.21,14,BK,h('#8f8270'),18);[tube([K.p(u,yy+.14,.75),K.p(u,yy+.14,1.6)],.14,10,BK,h('#857765'),12) for u in(a+.4,b_-.5)];nap(np.array([[K.p(u,yy+.66+.07*(1-abs(v))*(.7+.3*math.sin(u*5)),1.15-v*.17) for u in np.linspace(a+.05,b_-.05,14)] for v in np.linspace(-1,1,5)]),SN,(.93,.95,.98),12)
for u0,u1 in((-.35,1.35),(3.35,5.2)):yy=ys_(*xz(KF.p((u0+u1)/2,0,.9)));[box(KF,u0,u1,yy+.02+k*.145,yy+.15+k*.145,.62,1.22,WW,h('#8d7a66'),20,'',.08) for k in range(3)];nap(np.array([[KF.p(u,yy+.47+.08*(1-v*v),.92-v*.26) for u in np.linspace(u0+.05,u1-.05,9)] for v in np.linspace(-1,1,5)]),SN,(.93,.95,.98),12)
# ---------- maison blanche aux volets verts, dos peint (location de ski)
M7=arete(75,2,-1.9);g7=1547.05;T8=Toit(xz(M7.p(5.0,0,-4.0)),(M7.n[0],M7.n[2]),1554.15,.72,.66,0,0,-4.6,4.75);sg8=1 if(T8.c@M7.u)>0 else -1;T8.wa,T8.wb=(-5.6,3.75) if sg8>0 else(-3.75,5.6)
if sg8<0:T8.sa,T8.sb=.72,.72
couvre(T8,'fibro',h('#a5a29a'),h('#6e4030'),.13,h('#8b857a'),neig=(.13,.88,.1),seed=19);h7=T8.haut(M7,.16);u7,v7=.45,8.0;GRE=h('#e6e3da')
w7=[(1.6,2.25,1547.4,1548.98),(4.72,6.02,1547.75,1549.35),(4.5,5.62,1550.62,1551.68)];mur(M7,u7,v7,g7,h7,[(g7,CR,GRE,56)],w7,.2)
porte(M7,*w7[0],h('#b5672f'));linteau(M7,1.5,2.35,1549.02,h('#6a5546'),.12,.12);ferme(M7,*w7[1],h('#4d372c'));[box(M7,4.62,6.12,y,y+.06,.0,.03,ME,h('#2b2623'),20,'b') for y in(1548.3,1549.05)]
sash(M7,*w7[2],-.12,h('#7a5548'));VER=h('#5cae90');shutter(M7,3.62,4.28,1550.50,1551.78,VER,1,.04,n=5);shutter(M7,5.68,6.34,1550.50,1551.78,VER,0,.04,n=5)
box(M7,2.35,3.65,1549.42,1549.86,0,.03,ME,h('#4b3550'),60,'b');box(M7,2.35,3.65,1549.64,1549.86,.03,.034,ME,h('#6d4a86'),60,'b')
# lettres LOCATION en petits traits
GLY=dict(L=((0,0,0,1),(0,0,.7,0)),O=((0,0,.7,0),(.7,0,.7,1),(.7,1,0,1),(0,1,0,0)),C=((.7,0,0,0),(0,0,0,1),(0,1,.7,1)),A=((0,0,.35,1),(.35,1,.7,0),(.15,.4,.55,.4)),T=((.35,0,.35,1),(0,1,.7,1)),I=((.35,0,.35,1),),N=((0,0,0,1),(0,1,.7,0),(.7,0,.7,1)))
def ecrit(f,s,u,y,hh,d,t,M=ME,e=.022):
    for ch in s:
        for a,b0,c,d0 in GLY.get(ch,()):beam(f.p(u+a*hh*.8,y+b0*hh,d),f.p(u+c*hh*.8,y+d0*hh,d),e,.004,f.n,M,t,20)
        u+=hh*.86
ecrit(M7,'LOCATION',2.62,1549.69,.12,.038,h('#e9e4ee'))
D7=8.0;E7=M7.side(v7,0,1);mur(E7,0,D7,g7+.6,T8.haut(E7,.16),[(g7,CR,h('#d9d6cd'),34)],[(1.3,1.75,1549.15,1549.5)]);box(E7,.9,2.7,1550.05,1550.12,0,.55,CO,h('#9a958a'),14);O7=M7.side(u7,-D7,-1);mur(O7,0,D7,g7,T8.haut(O7,.16),[(g7,CR,h('#d9d6cd'),20)])
box(E7,.35,1.75,1547.2,1548.85,.0,1.0,WW,h('#8a7462'),20);quad(E7.p(.2,1548.86,1.2),E7.p(1.9,1548.86,1.2),E7.p(1.9,1549.12,0),E7.p(.2,1549.12,0),TN,h('#8b8f8e'),12)
B7=fr(xz(M7.p(v7,0,-D7)),xz(M7.p(u7,0,-D7)));hb=T8.haut(B7,.16);pp=(3.55-.45,4.55-.45,1549.9,1551.55);mur(B7,0,v7-u7,1549.0,hb,[(1549,PL,h('#e3e6ea'),60)],[pp],.1)
boards(B7,pp[0]+.02,pp[1]-.02,pp[2],pp[3],.24,-.04,PL,h('#d9a018'),.03,40);frame(B7,pp[0]-.06,pp[1]+.06,pp[2],pp[3]+.06,.02,.06,.03,PL,h('#3a2f28'),30)
def forme(f,u,y,r,t,g,cont=True): # motif coloré inventé : taches et silhouettes simples cernées de sombre
    n=12;R_=[r*(.72+.42*g.random()) for _ in range(n)];th=g.random()*6
    for e,col,d in((1.13,h('#2a2226'),.006),(1.,t,.010)):
        V_=[f.p(u+R_[i]*e*math.cos(6.283*i/n+th),y+R_[i]*e*.85*math.sin(6.283*i/n+th),d) for i in range(n)];c=f.p(u,y,d);[quad(c,V_[i],V_[(i+1)%n],V_[(i+2)%n],PL,col,14) for i in range(0,n,2)]
g=np.random.default_rng(8);PALM=[h('#d8689a'),h('#e39abf'),h('#d2342c'),h('#e8742c'),h('#efc02e'),h('#b9437f')];pts=[];Lb=v7-u7
for _ in range(4000):
    r=.34 if len(pts)<22 else .13 if len(pts)<80 else .055;u=r*1.2+(Lb-2.4*r)*g.random();y=1549.7+4*g.random()
    if y+r*1.05>hb(u-r)-.02 or y+r*1.05>hb(u+r)-.02 or pp[0]-.12-r<u<pp[1]+.12+r and y<pp[3]+.15+r or any(math.hypot(u-a,y-b_)<(r+c)*1.12 for a,b_,c in pts):continue
    pts.append((u,y,r));forme(B7,u,y,r,PALM[g.integers(6)] if r>.1 else[h('#3563a8'),h('#3a8f8a'),h('#c23a3a'),h('#2a2226'),h('#e0a52a')][g.integers(5)],g)
    if len(pts)>230:break
# ---------- bâtiment jaune (transformateur), kiosque, abri de bois
SJ,EJ=(1621.1,-964.7),(1624.55,-967.2);J=fr(SJ,EJ);LJ=float(np.hypot(EJ[0]-SJ[0],EJ[1]-SJ[1]));WJ=2.95;JA=h('#d9bd7f');gj=1549.7;T9=Toit(xz(J.p(LJ/2,0,-WJ/2)),(J.u[0],J.u[2]),1554.55,.80,.80,-2.0,2.0,-LJ/2-.45,LJ/2+.45)
couvre(T9,'lames',h('#978f85'),h('#6a5444'),.10,h('#6a6056'),lames=2,neig=(.10,.80,.1),seed=23,chev=.8)
mur(J,0,LJ,gj,1552.9,[(gj,PL,JA,50)],[(.35,1.5,1551.95,1552.5)],.06);[box(J,.35,1.5,y,y+.03,-.05,.0,ME,h('#c9b27c'),12,'b') for y in np.arange(1551.97,1552.5,.055)]
JN=J.side(LJ,0,1);JO=J.side(0,-WJ,-1);JB=fr(xz(J.p(LJ,0,-WJ)),xz(J.p(0,0,-WJ)))
for f_ in(JN,JO):mur(f_,0,WJ,gj,1552.9,[(gj,PL,JA,46)]);boards(f_,0,WJ,1552.9,T9.haut(f_,.12),.15,.01,WW,h('#6b5a48'),.12,26) if 0 else mur(f_,0,WJ,1552.9,T9.haut(f_,.10),[(1552,WW,h('#6b5a48'),30)])
mur(JB,0,LJ,gj,1552.9,[(gj,PL,JA,50)],[(2.3,3.2,1550.3,1552.3)],.08);boards(JB,2.32,3.18,1550.32,1552.28,.14,-.05,WO,h('#74432f'),.05,30);[box(JB,.12+k*.40,.48+k*.40,1551.35,1552.05,0,.16,ME,h('#3c4144'),30,'b') for k in range(3)];box(JB,1.36,1.6,1551.4,1551.62,0,.14,ME,h('#d8a81e'),30,'b')
bz=JN.p(1.4,0,.9);yy=ys_(*xz(bz));[box(JN,.6,2.3,yy+.42+0*k,yy+.47,.55+k*.13,.66+k*.13,WW,h('#8a6f58'),14) for k in range(3)];[box(JN,.6,2.3,yy+.62+k*.15,yy+.74+k*.15,.48,.52,WW,h('#8a6f58'),14) for k in range(2)];[box(JN,u,u+.09,yy-.1,yy+.42,.5,.95,WW,h('#6b5444'),8) for u in(.75,2.05)]
kf=fr((1618.45,-969.75),(1618.45,-971.85));yk=ys_(1618.45,-970.8)
for u in(0,2.1):beam(kf.p(u,yk-.2,0),kf.p(u,yk+2.35,0),.20,.20,kf.u,WW,h('#5b4636'),20);[beam(kf.p(u,yk+1.95,0),kf.p(u,yk+2.4,.5*s_),.10,.08,kf.n,WW,h('#5b4636'),12) for s_ in(1,-1)]
for d,s_ in((.05,1),(-.05,-1)):box(kf,.12,1.98,yk+.75,yk+1.78,min(0,d),max(0,d),WW,h('#6a5646'),20);box(kf,.12,1.98,yk+1.92,yk+2.25,min(0,d),max(0,d),WW,h('#4c3a2e'),20)
gk=np.random.default_rng(4)
for s_ in(1,-1):
    for i in range(5):
        for j in range(2):u=.22+i*.35;y=yk+.82+j*.47;d=.056*s_;t=[h('#dfe3e4'),h('#b9d0da'),h('#e4ddc8'),h('#c7d7c0'),h('#d8c4c0')][gk.integers(5)];box(kf,u,u+.27,y,y+.38,min(d,d+.008*s_),max(d,d+.008*s_),PL,t,24)
    P1=[kf.p(.35+.2*i,yk+2.08+.07*math.sin(i*1.9),.058*s_) for i in range(8)];tube(P1,.012,4,WW,h('#c79a3a'),10)
Tk=Toit((1618.45,-970.8),(0,1),yk+2.95,.62,.62,-.95,.95,-1.45,1.45);couvre(Tk,'lames',h('#8d857b'),h('#5b4636'),.07,h('#5b5046'),lames=1,neig=(.13,.95,0),seed=29,chev=.6,pas=.2)
ab=fr((1617.87,-969.04),(1615.36,-966.68));La=3.45;Da=2.0;ya_=ys_(1616.2,-967.4);BA2=h('#4d382c')
ab.o=np.array([1617.87,0,-969.04]);
if ab.n@np.array([-1,0,-1])<0:ab=fr((1615.36,-966.68),(1617.87,-969.04))
for u in(.06,La-.06):
    for d in(0,-Da):beam(ab.p(u,ya_-.2,d),ab.p(u,ya_+2.15,d),.14,.14,ab.u,WW,BA2,18)
Ta=Toit(xz(ab.p(La/2,0,-Da/2)),(ab.n[0],ab.n[2]),ya_+2.95,.34,.34,-2.25,2.25,-Da/2-.45,Da/2+.55);couvre(Ta,'lames',h('#80776d'),h('#4d382c'),.09,h('#4d4238'),lames=2,neig=(.13,.92,.1),seed=31,chev=.7,pas=.24)
ha=Ta.haut(ab,.12);box(ab,0,La,ya_+2.12,ya_+2.30,-.08,.06,WW,BA2,20);mur(ab,0,La,ya_+2.3,ha,[(1500,WW,BA2,24)])
bk_=fr(xz(ab.p(La,0,-Da)),xz(ab.p(0,0,-Da)));mur(bk_,0,La,ya_-.1,Ta.haut(bk_,.12),[(1500,WO,h('#7a4630'),30)]);mur(ab,0,La,ya_-.1,ha,[(1500,WW,h('#3f3027'),20)],d=-Da+.06)
for f_ in(ab.side(La,0,1),ab.side(0,-Da,-1)):boards(f_,0,Da,ya_+.1,ya_+1.0,.15,0,WW,BA2,.08,20);quad(f_.p(.08,ya_+1.05,0),f_.p(Da-.08,ya_+1.05,0),f_.p(Da-.08,ya_+2.1,0),f_.p(.08,ya_+2.1,0),GL,(1,1,1),10)
box(ab,.5,La-.5,ya_+.42,ya_+.48,-Da+.1,-Da+.5,WW,h('#6a5444'),14);box(ab,.7,1.75,ya_+.95,ya_+1.75,-Da+.07,-Da+.10,PL,h('#dfe0dc'),30,'b');box(ab,2.3,2.85,ya_+1.5,ya_+1.75,-Da+.07,-Da+.10,PL,h('#dfe0dc'),30,'b')
# ---------- toilettes publiques de pierre
X0t=fr((1581.96,-947.85),(1584.84,-945.4));gt=1547.0;DB=h('#8d857a');Bq=fr((1584.84,-945.4),(1587.24,-948.18));CRt=h('#e6d9c4')
Lx,Ly=3.78,3.67;mur(X0t,0,Lx,gt,1551.35,[(gt,PL,CRt,40),(1550.3,RU,DB,44)],[(1.0,2.1,1549.55,1550.1),(2.35,3.05,1547.85,1550.0)],.25);box(X0t,3.1,Lx+.03,gt,1551.75,-.75,.04,RU,DB,44);fond(X0t,1.0,2.1,1549.55,1550.1,-.2,(.30,.33,.35));boards(X0t,2.37,3.03,1547.87,1549.98,.13,-.2,WO,h('#7c3a26'),.05,30)
mur(Bq,0,Ly,gt,1551.35,[(gt,PL,CRt,40),(1550.35,RU,DB,44)],[(1.6,2.65,1549.5,1550.05),(.1,.75,1547.85,1549.85)],.25);boards(Bq,.12,.73,1547.87,1549.83,.13,-.18,WO,h('#7c3a26'),.05,30);fond(Bq,1.6,2.65,1549.5,1550.05,-.2,(.30,.33,.35))
Bn=fr((1587.24,-948.18),(1584.12,-950.63));mur(Bn,0,3.97,gt+1,1551.4,[(gt,RU,DB,34)]);Bo=fr((1584.12,-950.63),(1581.96,-947.85));mur(Bo,0,3.52,gt+1,1551.4,[(gt,RU,DB,34)])
Tt=Toit((1584.6,-948.05),(X0t.u[0],X0t.u[2]),1551.05,.001,.001,-1.8,1.8,-1.9,1.9);neige(Tt,-1.75,1.75,-1.85,1.85,.18,1.,37)
for i in range(17):u=.3;p_=np.array([1586.6,-945.0])+np.array([.62,.78])*.31*i;y=1547.75-.165*i;f_=fr(p_,p_+np.array([-.78,.62]));box(f_,-.65,.65,y-.4,y,-.33,0,CO,h('#b5ada0'),14,'b',.04)

# ---------- 2607 : grand chalet de bois sur soubassement de pierre
H7=arete(2607,1,0);cx0,cx1=3.95,13.15;gh=1553.0;BO=h('#96583a');CAD=h('#b47a48');Dh=11.6
T10=Toit(xz(H7.p(7.6,0,-Dh/2)),(H7.n[0],H7.n[2]),1563.15,.42,.42,-7.4,7.0,-Dh/2-.6,Dh/2+1.7)
if (T10.c@H7.u)<0:T10.wa,T10.wb=-7.0,7.4
couvre(T10,'tole',h('#83898b'),h('#5e3a28'),.2,h('#7f8583'),neig=(.13,.9,.1),seed=41);hh7=T10.haut(H7,.2)
wg=[(5.75,7.95,1553.35,1555.75),(9.35,11.75,1553.35,1555.75),(12.35,12.95,1553.3,1555.6)];wo=[(5.5,6.95,1556.35,1558.0),(9.25,10.7,1556.35,1558.0),(8.15,9.95,1559.35,1560.45)]
mur(H7,cx0,cx1,gh,hh7,[(gh,RU,h('#9d958a'),30),(1556.05,WO,BO,34)],wg+wo,.25)
for x in wg[:2]:boards(H7,x[0]+.02,x[1]-.02,x[2],x[3]-.02,.2,-.18,ME,h('#4a4e50'),.03,18)
boards(H7,wg[2][0],wg[2][1],wg[2][2],wg[2][3],.15,-.15,WO,CAD,.06,20)
for x in wo:frame(H7,x[0]-.1,x[1]+.1,x[2]-.1,x[3]+.1,.04,.12,.08,WO,CAD,24);sash(H7,*x,-.12,CAD,0,0,'side')
for a in(6.0,11.35):ferme(H7,a,a+.85,1559.1,1559.95,CAD,.05)
shutter(H7,11.7,12.2,1556.5,1557.6,CAD,0,.06);balcon(H7,2.5,13.4,1556.2,1.5,.16,CO,h('#aaa396'),h('#7d8488'),'fer',1.0,.6)
for a,b_ in((3.95,5.6),(8.0,9.25),(11.85,12.3)):box(H7,a,b_,gh-.2,1555.95,-.1,.30,RU,h('#a59d90'),28)
for sg,u in((1,cx1),(-1,cx0)):
    f_=H7.side(u,0,1) if sg>0 else H7.side(u,-Dh,-1);wl=[(2.2,3.4,1557.3,1558.4),(6.2,7.4,1557.3,1558.4)];mur(f_,0,Dh,gh,T10.haut(f_,.2),[(gh,RU,h('#9d958a'),20),(1556.05,WO,BO,24)],wl,.12);[ferme(f_,*x,CAD) for x in wl]
f_=fr(xz(H7.p(cx1,0,-Dh)),xz(H7.p(cx0,0,-Dh)));mur(f_,0,cx1-cx0,1556,T10.haut(f_,.2),[(1550,WO,BO,16)]);chemine(xz(H7.p(9.0,0,-5)),1561.5,1564.0,.7,.6,h('#b3a893'),RU)
