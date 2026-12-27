s=open('paire_v2.py').read()
def R(a,b,n=1):
    global s;assert s.count(a)>=1,a[:60];s=s.replace(a,b,n)
def cut(a,b,new):
    global s;i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("TN,WP=range(12)","TN,WP,SN,BK,GR,BL,FB,LF=range(18)")
R("""    if m in(WO,WW,WP):
        g=.3*t[0]+.59*t[1]+.11*t[2];t=tuple(min(1,(g+(c_-g)*.72)*1.13) for c_ in t)
""","")
R("""        for k in range(n):quad(R[i][k+1],R[i][k],R[i+1][k],R[i+1][k+1],m,t,dens)
""","""        L0=np.linalg.norm(pts[1:i+1]-pts[:i],axis=1).sum() if i else 0.;L1=L0+np.linalg.norm(pts[i+1]-pts[i])
        for k in range(n):c0,c1=2*np.pi*r[i]*k/n,2*np.pi*r[i]*(k+1)/n;quad(R[i][k+1],R[i][k],R[i+1][k],R[i+1][k+1],m,t,dens,[(c1,L0),(c0,L0),(c0,L1),(c1,L1)])
""")
# variation du bois : clarté seulement, presque pas de couleur
R("min(1,max(0,c*k*(1+rng.normal(0,var*.25))))","min(1,max(0,c*k*(1+rng.normal(0,var*.06))))")
# moellons équarris de la maison de gauche
R("G-.6,1553.02,[gA],RU,stA","G-.6,1553.02,[gA],BL,stA");R("wall(R,0,AD,G-.6,1553.02,[],RU,stA,8)","wall(R,0,AD,G-.6,1553.02,[],BL,stA,8)")
# rideaux au filet, presque plats
R("def curtain(f,u0,u1,y0,y1,d,t=(.80,.80,.78)):\n    n=max(6,int((u1-u0)/.035));p=f.p;D=[d-.03+.018*math.sin(i*1.9)+.008*math.sin(i*.7) for i in range(n+1)]","def curtain(f,u0,u1,y0,y1,d,t=(.93,.93,.90)):\n    n=max(6,int((u1-u0)/.035));p=f.p;D=[d+.012+.007*math.sin(i*1.3)+.004*math.sin(i*.5) for i in range(n+1)]")
cut("# balcon de bois","garage(A,*gA[:2]",r'''# balcon de bois : cotes relevées sur les vues rapprochées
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
''')
R("box(A,gA[0]-.2,gA[1]+.35,gA[3]+.02,gA[3]+.12,-.05,.05,CO,h('#e0d6c4'),60,'b')","box(A,6.62,9.19,1552.80,1552.915,-.05,.05,CO,h('#efe7d6'),70,'b')")
cut("# cabane en tôle ondulée","# murs latéraux, arrière",r'''# cabane en tôles ondulées translucides adossée sous le balcon : 5,6 m de long, 3,7 à 4,1 m de profondeur, porte sur le flanc est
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
''')
# sud : panneau d'angle, planches et caisse contre la maison
R("# murs latéraux, arrière",r'''for k,(u,w_) in enumerate(((6.30,.10),(6.42,.06),(6.50,.05))):beam(A.p(u,G+.0,.42+.05*k),A.p(u-.12+.05*k,G+1.15-.2*k,.05),w_,.025,A.n,WW,h('#a08a6c'),30)
box(A,6.16,6.42,G-.02,G+.24,.45,.72,CO,h('#9b968a'),30);kc=[A.p(6.62,G+.02,.42),A.p(6.66,G+.60,.16)]
for k in range(6):q=kc[0]*(1-k/5)+kc[1]*k/5;beam(q-A.u*0,q+A.u*.30,.05,.012,kc[1]-kc[0],WW,h('#b98f58'),40)
for s_ in(0,.29):beam(kc[0]+A.u*s_,kc[1]+A.u*s_,.03,.05,A.u,WW,h('#b98f58'),40)
# murs latéraux, arrière''')
i=s.index("# ============================== végétation d'hiver");j=s.index("if __name__=='__main__'",i)
s=s[:i]+open('veg.py').read()+open('voisin.py').read()+s[j:]
s=s.replace("for m in range(12)","for m in range(22)")
for a,b in (("stA=h('#bdb09a')","stA=h('#a39a8d')"),("SHA=h('#875943')","SHA=h('#a6745c')"),("SB=h('#855642')","SB=h('#9f6f5a')"),("-.10,h('#9c5a3f'),.05)","-.10,h('#a87262'),.05)"),("-.10,h('#a35c42'),.05)","-.10,h('#a97363'),.05)"),("-.13,h('#9a5b40'),.13)","-.13,h('#8e6553'),.10)"),("h('#a86a4a'),.09","h('#a47662'),.07"),("h('#b27a5c'),.10","h('#a4735d'),.08"),("-.13,h('#a4532f'),.42","-.13,h('#a85f3a'),.42"),("lam=h('#93603f')","lam=h('#7d5a42')"),("h('#8c4a2c')","h('#96582f')"),("h('#74412a'))","h('#6e4b2f'))"),("och=h('#cdb68c')","och=h('#cbb591')")):R(a,b)
R("dish(B.p(8.45,1553.85,.85),[.05,.28,1],.50,h('#dccfc4'),B.p(8.0,1553.75,.05))","dish(B.p(7.22,1553.58,1.44),[-.12,.22,1],.38,h('#d9c6b8'),B.p(7.22,1553.45,1.10)) # parabole fixée au garde-corps")
s=s.replace("h('#7f4a2d')","h('#7d5a44')").replace("h('#944a2b')","h('#86593f')").replace("h('#8a5231')","h('#80583f')")
s=s.replace("h('#b87a50')","h('#ad7352')")
R("c=th+(.006 if i%2 else 0)","c=th")
R("    for u in(ul,urr):q=[p(u","    for a,b in((ul,ur),(ur,urr)):quad(p(a,Y(a)-th+.02,d1-.03),p(b,Y(b)-th+.02,d1-.03),p(b,Y(b)-th+.02,d0),p(a,Y(a)-th+.02,d0),IN,(.08,.05,.035),3)\n    for u in(ul,urr):q=[p(u")
R("GL,(.55,.6,.6),30);","IN,gv or (.60,.65,.63),40);");R("leaf=3,tr=.34,wm=None)","leaf=3,tr=.34,wm=None,gv=None)")
s=s.replace("h('#a87262'),.05)","h('#a87262'),.05,gv=(.26,.31,.34))").replace("h('#a97363'),.05)","h('#a97363'),.05,gv=(.24,.29,.32))").replace(".07,wm=WP)",".07,wm=WP,gv=(.46,.54,.58))").replace(".08,wm=WP)",".08,wm=WP,gv=(.42,.50,.55))")
R("p(b,y1,D[i+1]),p(a,y1,D[i]),IN,t,10)","p(b,y1,D[i+1]),p(a,y1,D[i]),IN,tuple(c*(.80+.16*math.sin(i*1.3+.6)+.07*math.sin(i*.45)) for c in t),10)")

R("tt=h('#cdbfa4')","tt=h('#d8d0c1')");R("tube([sx,sx+[0,.26,0]],[.12,.15],14,ME,h('#e9e9e4'),30)","pass")
# --- passe « vues anciennes » : verre armé, portes affleurantes, muret, jardinière
R("quad(p(a,c,d-rev),p(a,c,d),p(a,e,d),p(a,e,d-rev),M,T,40);quad(p(b,c,d),p(b,c,d-rev),p(b,e,d-rev),p(b,e,d),M,T,40);quad(p(a,e,d),p(b,e,d),p(b,e,d-rev),p(a,e,d-rev),M,T,30);quad(p(a,c,d-rev),p(b,c,d-rev),p(b,c,d),p(a,c,d),M,T,40)","quad(p(a,c,d),p(a,c,d-rev),p(a,e,d-rev),p(a,e,d),M,T,40);quad(p(b,c,d-rev),p(b,c,d),p(b,e,d),p(b,e,d-rev),M,T,40);quad(p(a,e,d-rev),p(b,e,d-rev),p(b,e,d),p(a,e,d),M,T,30);quad(p(a,c,d),p(b,c,d),p(b,c,d-rev),p(a,c,d-rev),M,T,40)")
R("IN,gv or (.60,.65,.63),40);","GR,gv or (.74,.79,.77),40);")
R("quad(p(a+.04,y1-.06-tr,d-.10),p(b-.04,y1-.06-tr,d-.10),p(b-.04,y1-.06,d-.10),p(a+.04,y1-.06,d-.10),IN,(.30,.32,.32),6)","pass")
R("boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.088,","[box(f,(a if (i+k)%2 else b)-.012,(a if (i+k)%2 else b)+.012,y0+q*(y1-y0)-.05,y0+q*(y1-y0)+.05,d,d+.03,ME,h('#2e3234'),20) for k in(0,1) for q in(.14,.55,.90) if i in(0,leaf-1)];boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.082,")
R("garage(A,*gA[:2],G,gA[3],-.13,","garage(A,*gA[:2],G,gA[3],-.045,")
R("garage(T,*gg[0],-.10,","garage(T,*gg[0],-.035,");R("garage(T,*gg[1],-.10,","garage(T,*gg[1],-.035,")
R("garage(B,*g1[:2],GB+.02,g1[3],-.10,","garage(B,*g1[:2],GB+.02,g1[3],-.03,");R("garage(B,*g2[:2],GB+.02,g2[3],-.10,","garage(B,*g2[:2],GB+.02,g2[3],-.03,")
R("t,dens*.0","t,dens*.0") if "t,dens*.0" in s else None
R("1552.92,1553.06,-7.2,.10,CO,h('#c4b8a2'),55,'b')","1552.92,1553.06,-7.2,.10,CO,h('#968b79'),55,'b')")
R("box(f,u-.006,u+.006,y+.06,y+H,d-.006,d+.006,ME,t,1,'')","box(f,u-.0048,u+.0048,y+.06,y+H,d-.0048,d+.0048,ME,t,1,'')")
R("box(f,u-.016,u+.016,y,y+H,d-.016,d+.016,ME,t,8)","box(f,u-.010,u+.010,y,y+H,d-.010,d+.010,ME,t,8)")
R("bars(T,.1,5.14,1553.06,1.0,.02,ir)","[scroll(T.p(u+s_*.13,1553.06+.86,.02),T.u,np.array([0,1,0]),.075,1.3,s_,ir) for u in(.9,2.6,4.3) for s_ in(-1,1)];bars(T,.1,5.14,1553.06,1.0,.02,ir)")
R("box(A,9.93,10.07,y,y+.03,0,.12,ME,h('#8b8e8c'),10)","box(A,9.945,10.055,y,y+.022,.0,.118,ME,h('#c4c8c0'),10)")
R("tuple(c*(.80+.16*math.sin(i*1.3+.6)+.07*math.sin(i*.45)) for c in t)","tuple(c*(.93+.05*math.sin(i*1.3+.6)+.02*math.sin(i*.45)) for c in t)")
R("ME,h('#2f3436'),40,'b')","ME,h('#6b706e'),40,'b')")
i_=s.index("box(B,2.02,2.55,1552.22,1552.40");j_=s.index("\n",i_)
s=s[:i_]+"""[box(B,2.0+k*.06,2.06+k*.06,1552.21+.018*math.sin(k*.75+.4),1552.40+.022*math.sin(k*.75+1.2),.05,.072,WO,h('#a5673f'),60,'b') for k in range(9)];box(B,3.93,4.07,1552.24,1552.38,.05,.20,ME,h('#a08d72'),40,'b') # enseigne ondulée, applique"""+s[j_:]
for a,b in (("#a47662","#a07261"),("#a4735d","#9f715f"),("#8e6553","#8f6853"),("#a87262","#9a7464"),("#a97363","#9b7565"),("#9f6f5a","#8d6955"),("#a6745c","#9c7159"),("stA=h('#a39a8d')","stA=h('#afa596')"),("RU,h('#c4b8a3')","RU,h('#cfc8bb')")):assert a in s,a;s=s.replace(a,b)
open('paire.py','w').write(s)
