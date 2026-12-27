import os
os.chdir('/home/claude/w')
def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
m=open('maj1.py').read()
add=r'''
# --- passe « vues anciennes » : verre armé, portes affleurantes, muret, jardinière
R("quad(p(a,c,d-rev),p(a,c,d),p(a,e,d),p(a,e,d-rev),M,T,40);quad(p(b,c,d),p(b,c,d-rev),p(b,e,d-rev),p(b,e,d),M,T,40);quad(p(a,e,d),p(b,e,d),p(b,e,d-rev),p(a,e,d-rev),M,T,30);quad(p(a,c,d-rev),p(b,c,d-rev),p(b,c,d),p(a,c,d),M,T,40)","quad(p(a,c,d),p(a,c,d-rev),p(a,e,d-rev),p(a,e,d),M,T,40);quad(p(b,c,d-rev),p(b,c,d),p(b,e,d),p(b,e,d-rev),M,T,40);quad(p(a,e,d-rev),p(b,e,d-rev),p(b,e,d),p(a,e,d),M,T,30);quad(p(a,c,d),p(b,c,d),p(b,c,d-rev),p(a,c,d-rev),M,T,40)")
R("IN,gv or (.60,.65,.63),40);","GR,gv or (.74,.79,.77),40);")
R("quad(p(a+.04,y1-.06-tr,d-.10),p(b-.04,y1-.06-tr,d-.10),p(b-.04,y1-.06,d-.10),p(a+.04,y1-.06,d-.10),IN,(.30,.32,.32),6)","pass")
R("boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.088,","[box(f,(a if (i+k)%2 else b)-.012,(a if (i+k)%2 else b)+.012,y0+q*(y1-y0)-.05,y0+q*(y1-y0)+.05,d,d+.03,ME,h('#2e3234'),20) for k in(0,1) for q in(.14,.55,.90) if i in(0,leaf-1)];boards(f,a+.045,b-.045,y0+.06,y1-.06-tr-.045,.082,")
R("garage(A,*gA[:2],G,gA[3],-.13,","garage(A,*gA[:2],G,gA[3],-.045,")
R("garage(T,*gg[0],-.10,","garage(T,*gg[0],-.035,");R("garage(T,*gg[1],-.10,","garage(T,*gg[1],-.035,")
R("garage(B,*g1[:2],GB+.02,g1[3],-.10,","garage(B,*g1[:2],GB+.02,g1[3],-.03,");R("garage(B,*g2[:2],GB+.02,g2[3],-.10,","garage(B,*g2[:2],GB+.02,g2[3],-.03,")
R("t,dens*.0","t,dens*.0") if "t,dens*.0" in s else None
R("1552.92,1553.06,-7.2,.10,CO,h('#c4b8a2'),55,'b')","1552.92,1553.06,-7.2,.10,CO,h('#a3947a'),55,'b')")
R("box(f,u-.006,u+.006,y+.06,y+H,d-.006,d+.006,ME,t,1,'')","box(f,u-.0048,u+.0048,y+.06,y+H,d-.0048,d+.0048,ME,t,1,'')")
R("box(f,u-.016,u+.016,y,y+H,d-.016,d+.016,ME,t,8)","box(f,u-.010,u+.010,y,y+H,d-.010,d+.010,ME,t,8)")
R("bars(T,.1,5.14,1553.06,1.0,.02,ir)","[scroll(T.p(u+s_*.13,1553.06+.86,.02),T.u,np.array([0,1,0]),.075,1.3,s_,ir) for u in(.9,2.6,4.3) for s_ in(-1,1)];bars(T,.1,5.14,1553.06,1.0,.02,ir)")
R("box(A,9.93,10.07,y,y+.03,0,.12,ME,h('#8b8e8c'),10)","box(A,9.945,10.055,y,y+.022,.0,.118,ME,h('#c4c8c0'),10)")
R("tuple(c*(.80+.16*math.sin(i*1.3+.6)+.07*math.sin(i*.45)) for c in t)","tuple(c*(.93+.05*math.sin(i*1.3+.6)+.02*math.sin(i*.45)) for c in t)")
R("ME,h('#2f3436'),40,'b')","ME,h('#6b706e'),40,'b')")
i_=s.index("box(B,2.02,2.55,1552.22,1552.40");j_=s.index("\n",i_)
s=s[:i_]+"""[box(B,2.0+k*.06,2.06+k*.06,1552.21+.018*math.sin(k*.75+.4),1552.40+.022*math.sin(k*.75+1.2),.05,.072,WO,h('#a5673f'),60,'b') for k in range(9)];box(B,3.93,4.07,1552.24,1552.38,.05,.20,ME,h('#a08d72'),40,'b') # enseigne ondulée, applique"""+s[j_:]
for a,b in (("#a47662","#a57d6c"),("#a4735d","#a67b69"),("#8e6553","#937060"),("#a87262","#9a7464"),("#a97363","#9b7565"),("#9f6f5a","#8d6955"),("#a6745c","#9c7159"),("stA=h('#a39a8d')","stA=h('#b5a88f')"),("RU,h('#c4b8a3')","RU,h('#cfc8bb')")):assert a in s,a;s=s.replace(a,b)
'''
assert 'vues anciennes' not in m
m=m.replace("open('paire.py','w').write(s)",add+"open('paire.py','w').write(s)");open('maj1.py','w').write(m)
v=open('veg.py').read()
i=v.index("# derrière la terrasse");v=v[:i]+r'''# derrière la terrasse : muret, bâche, foyer de briques et arbuste nu (vues de 2011, 2014 et 2024)
rng=np.random.default_rng(23)
bk=T;box(bk,-.1,6.45,1552.9,1554.55,-7.6,-7.25,CO,h('#857b6a'),20,'b');box(bk,-.15,6.5,1554.55,1554.63,-7.7,-7.2,CO,h('#77705f'),16)
nap(np.array([[bk.p(u,1554.60+.07*math.sin(u*2.1+d)*0+.09*max(0,1-abs(d)/.28)**.6,-7.45+d) for u in np.linspace(-.1,6.4,30)] for d in np.linspace(.26,-.26,7)]),SN,(.93,.95,.98),12)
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
        for _ in range(rng.poisson(9 if i<9 else 6)):fe(P[i]+rng.normal(0,.11,3)*[1,1,.6],.024+.022*rng.random())
for _ in range(260):q=jd.p(.1+.7*rng.random(),1550.56+.5*rng.random()**1.6,.1+.75*rng.random());brin(q[0],q[2],1550.52,.22+.42*rng.random(),.004+.004*rng.random(),hc[rng.choice(6,p=[.3,.3,.1,.15,.05,.1])],.5+.6*rng.random())
rf_=h('#857e72')
for q0,q1 in((jd.p(-.06,1551.62,.05),jd.p(-.06,1551.25,.90)),(jd.p(-.06,1551.25,.90),jd.p(.98,1551.05,1.0))):beam(q0,q1,.05,.045,(0,1,0),ME,rf_,24)
for q in(jd.p(-.06,1551.25,.90),jd.p(.96,1551.05,1.0)):beam(q-[0,1.15,0],q,.045,.045,(1,0,0),ME,h('#4f4b45'),16)
bs=jd.p(.10,1550.18,1.18);tube([bs,bs+[0,.28,0]],[.125,.16],16,ME,h('#e9e9e4'),30);tube([bs+[0,.275,0],bs+[0,.29,0]],[.168,.168],16,ME,h('#dedfd9'),30)
dp=jd.p(-.02,1551.0,.10);tube([dp,dp-[0,.42,0],jd.p(.04,1550.52,.75),jd.p(.10,1550.48,1.05)],.048,8,ME,h('#c9ccc6'),16)
# mottes de neige roulées par la lame, le long du bourrelet
def motte(x,z,y,r):
    n=6;b=rng.normal(0,.16,(n,n));th=rng.random()*3;P=np.zeros((n,n,3))
    for j in range(n):
        for i in range(n):
            a,c=(i/(n-1)-.5)*2,(j/(n-1)-.5)*2;q=max(0,1-max(abs(a),abs(c))**3);e=q**.5;aa=a*(1+b[j,i]*.6);cc=c*(1+b[i,j]*.6);P[j,i]=[x+r*(aa*math.cos(th)-cc*math.sin(th))*(.82+.18*(1-q)),y+r*(1.05*e*(1+b[j,i])-.15),z+r*(aa*math.sin(th)+cc*math.cos(th))*.9]
    nap(P,SN,(.94,.955,.975),14)
for _ in range(330):
    x=1488.8+39.5*rng.random();zc=(-1007.45+.10*math.sin(x*.9)-.035*(x-1504)) if x>1498.8 else Lz(x)+.62;z=zc+rng.normal(0,.36);r=.03+.10*rng.random()**2.2;motte(x,z,sol_(min(x,1529),z)+(.10*max(0,1-abs(z-zc)/.5)),r)
''';open('veg.py','w').write(v)
v=open('voisin.py').read()
for a,b in(("for u in(.3,2.1,2.4,4.8,5.0,5.15):coul(T,u,1552.92,.16,.9,nr,3)","for u in(.04,2.30,2.42,4.84,5.0,5.10):coul(T,u,1552.92,.08,1.0,(.60,.54,.45),3)"),("calq(T,0,5.14,1552.55,1552.92,DR,(.68,.65,.59));",""),):assert a in v,a;v=v.replace(a,b)
import re
v=re.sub(r"calq\((\w+),([^\n;]*?),FI,\([^)]*\)[^)]*\)","pass",v)
v=v.replace("fr=","fr=")
v+=r'''
# dalle et sol du garage de gauche
quad(VS.p(.45,1549.74,.05),VS.p(3.5,1549.74,.05),VS.p(3.5,1549.74,-3.5),VS.p(.45,1549.74,-3.5),CO,h('#8f887a'),12);quad(VS.p(.45,1551.92,-3.5),VS.p(3.5,1551.92,-3.5),VS.p(3.5,1551.92,-.2),VS.p(.45,1551.92,-.2),PL,h('#a09884'),8)
# plaque émaillée du numéro, sur le pilier entre les garages
box(T,2.30,2.44,1552.34,1552.44,.0,.012,ME,h('#e8e2d2'),60,'b')
''';open('voisin.py','w').write(v)
ed('core.py',[("r=cv2.resize(c3,(r.shape[1]","gar=(XX>1484.3)&(XX<1488.7)&(ZZ>-1014.0)&(ZZ<-1006.7);c3=np.where(gar,np.minimum(c3,1549.55),c3)\nr=cv2.resize(c3,(r.shape[1]")])
# orientation des faces : une face éclairée par l'intérieur est retournée
c=open('cuire.py').read()
a="wh=[]\n";assert a in c
c=c.replace(a,"""from orient import oriente
Q=oriente(Q,True)
wh=[]
""",1);open('cuire.py','w').write(c)
ed('emballe.py',[("from paire import Q,GL\n","from paire import Q,GL\nfrom orient import oriente\nQ=oriente(Q)\n")])
open('orient.py','w').write(r'''
import numpy as np,time
def oriente(Q,calc=False):
    f='/home/claude/w/osm/flip.npy'
    if calc:
        from mathutils.bvhtree import BVHTree;from mathutils import Vector
        t=time.time();K=[i for i,q in enumerate(Q) if q[1]<18 and q[1]!=8];V=[tuple(p-[1500,1550,-1010]) for i in K for p in Q[i][0]];B=BVHTree.FromPolygons(V,[(4*k,4*k+1,4*k+2,4*k+3) for k in range(len(K))]);rg=np.random.default_rng(1);D=rg.normal(0,1,(14,3));D/=np.linalg.norm(D,axis=1,keepdims=True);F=np.zeros(len(Q),bool)
        for i in K:
            P=Q[i][0]-[1500,1550,-1010];n=np.cross(P[1]-P[0],P[2]-P[0]);l=np.linalg.norm(n)
            if l<4e-4 or Q[i][1] in(12,17):
                if Q[i][1]==17 and n[1]<0 and abs(n[1])>.6*l:F[i]=True
                continue
            n/=l;c=P.mean(0);o=[0,0]
            for s in(0,1):
                m=n if s==0 else -n;q=Vector(c+m*.004)
                for d in D:
                    d=d if d@m>0 else -d
                    if abs(d@m)<.15:continue
                    if B.ray_cast(q,Vector(d),1.6)[0] is None:o[s]+=1
            F[i]=o[0]<=1 and o[1]>=4
        np.save(f,F);print('faces retournées',int(F.sum()),round(time.time()-t),'s',flush=True)
    F=np.load(f);assert len(F)==len(Q)
    return [(P[::-1].copy(),m,t,uv[::-1].copy(),d) if x else (P,m,t,uv,d) for (P,m,t,uv,d),x in zip(Q,F)]
''')
j=open('v8/paire.js').read()
def J(a,b):
    global j;assert a in j,a[:70];j=j.replace(a,b)
J("  else if(M==17){","""  else if(M==14){ // verre armé quadrillé des portes de garage
   vec2 g=vT/vec2(.021,.029);vec2 f=fract(g)-.5;float px=max(fwidth(g.x),fwidth(g.y)),k=1.-smoothstep(.3,1.1,px);vec3 tx=normalize(vec3(fn.z,0.,-fn.x));float st=texture2D(no,vec2(vT.x/.13,vT.y/2.3)).r,s2=texture2D(no,vec2(vT.x/.037,vT.y/1.1)).g,sa=texture2D(no,vT/.35).b;
   n=normalize(fn+(tx*f.x*.9+vec3(0.,f.y*1.1,0.))*k+tx*(st-.5)*.12);float jo=max(smoothstep(.36,.48,abs(f.x)),smoothstep(.36,.48,abs(f.y)))*k;
   al=vC*(.42+.62*st)*(.80+.40*s2);al*=1.-.42*jo;al+=vC*.35*smoothstep(.28,.40,f.y)*(1.-smoothstep(.40,.48,f.y))*k;al*=.85+.3*sa;gl=.42;ro=.18;}
  else if(M==17){""")
J("float k=texture2D(no,vec2(vT.y*1.9,vT.x*.16)).r*.6+texture2D(no,vec2(vT.y*5.3,vT.x*.5)).g*.4;al=mix(al,vec3(.50,.45,.39)*(.8+.5*d3),smoothstep(.55,.70,k)*.62);",
 "float bas=1.-smoothstep(.0,1.35,vP.y-1550.85);float k=texture2D(no,vec2(w.x*7.3,vP.y*.42)).r*.40+texture2D(no,vec2(w.x*23.,vP.y*1.1)).g*.35+texture2D(no,vec2(w.x*1.1,vP.y*.33+.4)).b*.25;float us=smoothstep(.60-.16*bas,.80-.14*bas,k);al=mix(al,vec3(.50,.415,.315)*(.75+.5*d3),us*.72);al*=1.-.30*smoothstep(.60,.75,texture2D(no,vec2(w.x*17.,vP.y*.6+.3)).b);")
J("M==4||M==11?mix(vec3(1.),t,.62)","M==4||M==11?mix(vec3(1.),t,.42)")
J("  float nd=max(dot(n,sunD),0.);vec3 c=al*","  if(M==9&&vC.r>.45){vec2 q=vT/vec2(.055,.085);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float r=length(f*vec2(1.,1.2)),k=1.-smoothstep(.3,1.,fwidth(q.x));al*=mix(1.,.74+.30*smoothstep(.36,.30,abs(r-.20)+.16),k);}\n  float nd=max(dot(n,sunD),0.);vec3 c=al*")
open('v8/paire.js','w').write(j)
# moellons tout-venant du 1798 : grosses pierres claires, joints gris
ed('texp.py',[("    if k=='pierre':","""    if k=='moellon':
        rg=np.random.default_rng(12);N=1024;gx_n,gy_n=9,12;wr=lambda q,s_:cv2.GaussianBlur(np.tile(q,(3,3)),(0,0),s_)[N:2*N,N:2*N];ns=lambda s_:(lambda q:q/(q.std()+1e-6))(wr(rg.normal(0,1,(N,N)).astype(np.float32),s_))
        yy,xx=np.mgrid[0:N,0:N].astype(np.float32);xw=xx+ns(18)*7+ns(6)*2;yw=yy+ns(18)*6+ns(6)*2;d1_=np.full((N,N),1e9,np.float32);d2_=d1_.copy();idm=np.zeros((N,N),int);c=0
        for a in range(gx_n):
            for b in range(gy_n):
                cx=(a+.5+.5*(b%2)+rg.uniform(-.36,.36))*N/gx_n;cy=(b+.5+rg.uniform(-.34,.34))*N/gy_n;wt=rg.uniform(.75,1.25);dx=np.abs((xw-cx+N/2)%N-N/2);dy=np.abs((yw-cy+N/2)%N-N/2);dd=((dx/1.18)**2.6+(dy*1.02)**2.6)**(1/2.6)/wt;c+=1;m_=dd<d1_;d2_=np.where(m_,d1_,np.minimum(d2_,dd));d1_=np.where(m_,dd,d1_);idm[m_]=c
        ed_=d2_-d1_;st=np.clip((ed_-6)/9,0,1);st=st*st*(3-2*st);pal=np.array([[.62,.58,.51],[.55,.52,.47],[.66,.61,.52],[.50,.49,.46],[.58,.52,.42],[.68,.64,.56]]);tc=pal[rg.integers(0,6,c+1)]*(1+rg.normal(0,.07,(c+1,1)));n1,n2,n3=ns(1.1),ns(4),ns(13)
        col=tc[idm]*(1+.06*n3+.06*n2+.05*n1)[...,None];jt=np.array([.40,.365,.31])*(1+.08*n2+.08*n1)[...,None];d=(jt*(1-st[...,None])+col*st[...,None]).astype(np.float32)[...,::-1];d=np.ascontiguousarray(d*(.40/d.mean()))
        H=(st*(13+3.4*n3+1.8*n2+.4*n1)+(1-st)*(3+.7*n2+.4*n1)).astype(np.float32);Gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5;Gy=(np.roll(H,1,0)-np.roll(H,-1,0))*.5;nz_=1/np.sqrt(1+(Gx**2+Gy**2)*.5);gx=np.clip(128-Gx*nz_*.7*127,0,255).astype(np.uint8);gy=np.clip(128-Gy*nz_*.7*127,0,255).astype(np.uint8);r=np.full((N,N),220,np.uint8)
    if k=='pierre':""")])
