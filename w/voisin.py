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
# bac vert et pot rouge au pied de la descente du 1786
gb=A.p(9.75,0,.45);bx2=F(gb[0]-.45,gb[2],.02);box(bx2,0,.95,1550.76,1550.90,-.2,.2,PL,h('#8fae93'),40);tube([[gb[0]-.62,1550.76,gb[2]+.15],[gb[0]-.62,1550.86,gb[2]+.15]],[.06,.07],10,ME,h('#c2453a'),30)
# ============================== patine : coulures, fissures, salissures (calques multipliés sur les murs)
rng=np.random.default_rng(41);DR,FI,SA,TA=18,19,20,21
def calq(f,u0,u1,y0,y1,typ,t,d=.012):quad(f.p(u0,y0,d),f.p(u1,y0,d),f.p(u1,y1,d),f.p(u0,y1,d),typ,t,3,[(.01,.01),(.99,.01),(.99,.99),(.01,.99)])
gr=(.62,.57,.49);nr=(.42,.40,.36);rl_=(.70,.46,.30)
def coul(f,u,y,w,L,t,n=1,d=.012):
    for _ in range(n):a=u+rng.normal(0,.03);l=L*(.6+.7*rng.random());ww=w*(.6+.8*rng.random());calq(f,a-ww/2,a+ww/2,y-l,y,DR,t,d)
for a,b,c,e in win: # appuis et linteaux du 1786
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
