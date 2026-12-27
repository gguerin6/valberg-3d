# Oiseaux : deux modèles par espèce (en vol, posé), plumes une à une, squelette, animations
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from quad import *
CORPS,OEIL,COUV,PRIM,SECO,QUEU,PATT,PLIE=range(8)
# k longueur du corps, b demi-envergure, c corde de l'aile (part de b), q queue, nf doigts libres, bec (long, haut, crochu), tr trapu, lg pattes
ESP={
 'aigle':dict(k=.47,b=1.06,c=.40,q=.33,nf=6,bec=(.17,.075,1),tr=.86,lg=.20,np=10,ns=13,nq=12,tete=.80,T=512,pr=(.40,.52),fr=.55),
 'vautour':dict(k=.60,b=1.32,c=.42,q=.27,nf=7,bec=(.17,.070,1),tr=.88,lg=.22,np=10,ns=16,nq=12,tete=.66,T=512,pr=(.40,.50),cou=1,fr=.62),
 'chocard':dict(k=.175,b=.385,c=.36,q=.165,nf=4,bec=(.15,.050,.2),tr=.95,lg=.28,np=9,ns=9,nq=10,tete=.88,T=512,pr=(.40,.52),fr=.24),
 'corneille':dict(k=.235,b=.47,c=.38,q=.19,nf=4,bec=(.22,.070,.35),tr=.96,lg=.28,np=9,ns=9,nq=10,tete=.92,T=512,pr=(.40,.52),fr=.26),
 'cassenoix':dict(k=.155,b=.265,c=.42,q=.115,nf=2,bec=(.26,.058,0),tr=1.,lg=.28,np=9,ns=8,nq=10,tete=.98,T=512,pr=(.40,.50),fr=.13),
 'merle':dict(k=.125,b=.19,c=.40,q=.11,nf=0,bec=(.17,.042,0),tr=1.04,lg=.30,np=9,ns=8,nq=10,tete=1.,T=512,pr=(.40,.50),fr=.085),
 'mesange':dict(k=.074,b=.115,c=.42,q=.062,nf=0,bec=(.115,.040,0),tr=1.18,lg=.30,np=9,ns=7,nq=10,tete=1.16,T=512,pr=(.40,.46),fr=.06),
 'pinson':dict(k=.080,b=.135,c=.38,q=.066,nf=0,bec=(.13,.078,0),tr=1.10,lg=.27,np=9,ns=7,nq=10,tete=1.08,T=512,pr=(.40,.48),fr=.06),
 'moineau':dict(k=.082,b=.118,c=.42,q=.057,nf=0,bec=(.13,.086,0),tr=1.16,lg=.26,np=9,ns=7,nq=10,tete=1.14,T=512,pr=(.40,.46),fr=.06),
 'becroise':dict(k=.090,b=.145,c=.38,q=.058,nf=0,bec=(.17,.074,2),tr=1.14,lg=.24,np=9,ns=7,nq=10,tete=1.18,T=512,pr=(.40,.48),fr=.06),
 'martinet':dict(k=.092,b=.205,c=.24,q=.060,nf=0,bec=(.045,.028,.3),tr=.98,lg=0,np=9,ns=7,nq=10,tete=1.04,T=512,pr=(.26,.80),faux=1,fr=.12)}
def tete_c(e):
    t=e['tete'];return np.array([0,.135 if not e.get('cou') else .06,.50 if not e.get('cou') else .66])*1.,.150*t
def corps_o(e,pose):
    k=e['k'];t=e['tr'];C=Corps((0,-.62*k,-.80*k),(.42*k,.62*k,1.12*k),k*.0135);s=lambda *v:tuple(np.array(v)*k);E=lambda c,r,q=.08,ax=None,m='+':C.ell(s(*c),s(*r),q*k,ax,m);c=lambda a,b,ra,rb,q=.08,ex=1.:C.cone(s(*a),s(*b),ra*k,rb*k,q*k,ex)
    E((0,.0,.12),(.175*t,.190*t,.30));E((0,-.015,-.10),(.160*t,.172*t,.33),.10);c((0,.0,-.25),(0,.015,-.50),.115*t,.045,.10)
    T,r=tete_c(e)
    if e.get('cou'):c((0,.03,.34),(0,.05,.56),.105,.062,.08);E((0,.03,.36),(.125,.115,.075),.05)
    else:c((0,.055*t,.25),T-(0,0,.03),.150*t,r*.92,.12)
    E(T,(r*.94,r*.95,r*1.10),.05);L,h,cr=e['bec'];a=T+(0,-r*.10,r*.80);p=a+(0,-h*.25,L+r*.22)
    if cr==1:
        c(a,a+(0,.004,L*.55),h*.62,h*.52,.03,.75);c(a+(0,.004,L*.55),a+(0,-h*.35,L*.95),h*.50,h*.24,.015,.75);c(a+(0,-h*.35,L*.95),a+(0,-h*1.35,L*.98),h*.24,h*.03,.01,.75);c(a+(0,-h*.45,0),a+(0,-h*.60,L*.70),h*.36,h*.14,.01,.8)
    else:
        c(a+(0,h*.12,0),p+(0,-h*.18*min(1,cr*2),0),h*.50,h*.055,.025,.85);c(a-(0,h*.30,0),p-(0,h*.12,L*.06),h*.36,h*.05,.02,.85)
        if cr==2:c(p-(0,0,L*.25),p+(.02,-h*.45,.0),h*.18,h*.03,.01)
    y=T+(r*.80,r*.22,r*.42);ry=r*(.172 if e['k']<.3 else .195)
    E(y+(.02*r,0,0),(ry*.9,ry*1.05,ry*1.1),.012,None,'-')
    if e['bec'][2]==1:E(T+(r*.66,r*.46,r*.45),(r*.22,r*.10,r*.36),.03)
    if pose:E((.085*t,-.150*t,-.05),(.070,.105,.10),.05)
    elif e['lg']:E((.07,-.150*t,-.30),(.030,.028,.09),.04)
    return C,y*k,ry*k*1.02
class Piece:
    """assemblage : sommets, faces, attributs (u, v, rang, dessus), nature, poids"""
    def __init__(s,n):s.P=[];s.Q=[];s.A=[];s.K=[];s.W=[];s.n=0;s.no=n
    def aj(s,P,Q,A,k,W):P=np.asarray(P,float);m=len(P);s.P.append(P);s.Q+= [tuple(i+s.n for i in q) for q in Q];s.A.append(np.broadcast_to(np.asarray(A,float),(m,4)));s.K.append(np.full(m,k));s.W.append(np.broadcast_to(np.asarray(W,float),(m,s.no)));s.n+=m
    def fin(s):return np.vstack(s.P),s.Q,np.vstack(s.A),np.concatenate(s.K),np.vstack(s.W)
def plume(G,b,d,h,L,w,k,i,W,courbure=0.,em=0,U=(0,.22,.45,.62,.80,.92,1.),ep=.0012):
    d=np.array(d,float);d/=np.linalg.norm(d);h=np.array(h,float);l=np.cross(h,d);l/=np.linalg.norm(l);h=np.cross(d,l)
    for f in(1,-1):
        P=[];A=[];Q=[]
        for u in U:
            r=min(1,.42+u*2.2)*(1-.18*u)*(math.sqrt(max(0,1-((u-.78)/.225)**2)) if u>.78 else 1)
            if em:r*=1-.46*float(st(.38,.56,u))
            c=np.array(b)+d*L*u+h*(courbure*L*u*u+f*ep*L*(1-u*.7))
            for v in(-1,0,1):P.append(c+l*w*.5*r*v+h*(0 if v else .035*w));A.append((u,v,i,f))
        for a in range(len(U)-1):
            for j in(0,1):q=(a*3+j,a*3+j+1,a*3+j+4,a*3+j+3);Q.append(q if f<0 else q[::-1])
        G.aj(P,Q,A,k,W)
def table(e,n):
    J=['corps','cou','tete','queue']+[a+c for c in'GD' for a in('hum','rad','can')];I={x:i for i,x in enumerate(J)}
    def w(**k):
        v=np.zeros(n);
        for a,b in k.items():v[I[a]]=b
        return v
    return J,I,w
def poids_corps(e,V,n):
    k=e['k'];T,_=tete_c(e);z=V[:,2]/k;W=np.zeros((len(V),n));t=st(T[2]-.16,T[2]-.02,z);c=st(.16,.34,z)*(1-t);q=st(-.38,-.52,z);W[:,2]=t;W[:,1]=c;W[:,3]=q;W[:,0]=1-t-c-q;return W
def aile(e,G,c,w):
    """aile déployée d'un côté : bras profilé, rémiges secondaires puis primaires"""
    k,b=e['k'],e['b'];x=1 if c=='G' else -1;ch=e['c']*b;fa=e.get('faux',0);y0=.075*k;zs=.17*k
    if fa:S=[(.10*k,zs),(.17*b,zs-.02*b),(.30*b,zs+.06*b),(.50*b,zs-.02*b)]
    else:S=[(.11*k,zs),(.27*b,zs-.10*ch),(.50*b,zs+.22*ch),(.70*b,zs+.10*ch)]
    S=[np.array([a[0],y0+.02*a[0],a[1]]) for a in S];o=np.array([x,1,1]);hum,rad,can=('hum'+c,'rad'+c,'can'+c);n=16;U=np.array([0,.03,.12,.3,.55,.85,1.]);P=[];A=[];W=[];Q=[]
    t=np.linspace(0,3,n);pts=np.stack([np.interp(t,range(4),[s[i] for s in S]) for i in range(3)],1);av=np.interp(t,[0,.9,1.5,2,2.6,3],[.16,.20,.17,.12,.08,.03])*ch;co=np.interp(t,[0,1,2,2.7,3],[.62,.52,.40,.24,.10])*ch*(1.25 if fa else 1)
    for f in(1,-1):
        for i in range(n):
            for u in U:
                ep=(.17*math.sqrt(u)*(1-u)**1.1*(1. if f>0 else .42)+(.0 if f>0 else 0))*co[i]*1.25;ca=.05*co[i]*math.sin(math.pi*u);p=pts[i]+np.array([0,f*ep+ca,av[i]-u*(co[i]+av[i])]);P.append(p*o);A.append((u,t[i]/3,0,f));a=t[i]
                W.append(w(**({'corps':1-st(0,.35,a),hum:st(0,.35,a)} if a<.6 else {hum:1-st(.75,1.25,a),rad:st(.75,1.25,a)} if a<1.5 else {rad:1-st(1.8,2.2,a),can:st(1.8,2.2,a)})))
    m=len(U)
    for f in(0,1):
        for i in range(n-1):
            for j in range(m-1):a=f*n*m+i*m+j;q=(a,a+1,a+m+1,a+m);Q.append(q if (f==0)==(x>0) else q[::-1])
    G.aj(P,Q,A,COUV,np.array(W));ns,np_=e['ns'],e['np'];h=(0,1,0);sy=k*.004
    for j in range(ns):
        a=(j+.5)/ns;tt=.45+1.5*a;p=np.array([np.interp(tt,range(4),[s[i] for s in S]) for i in range(3)])-(0,.012*ch,.10*ch);L=ch*(.80+.10*math.sin(a*3.1)+(.10*(1-a) if fa else 0))*(1.-(.12*(1-a) if not fa else 0))+(0 if fa else .75*(p[2]-zs+.14*ch));d=np.array([.10+.22*a*a,-.03,-1.]);G_=plume(G,(p-(0,sy*(1-a),0))*o,d*o,h,L,(S[2][0]-S[0][0])/ns*2.3,SECO,j,w(**({hum:1} if tt<.95 else {rad:1})),-.05)
    for j in range(np_):
        a=j/(np_-1);p=S[2]+(S[3]-S[2])*(a**.9)-(0,.010*ch,.05*ch);th=(.24+1.18*a**1.15) if not fa else (.30+.98*a**.8);p0,p1=e['pr'];tip=(b-S[3][0]);Lm=tip/math.sin(th)*1. if a>.97 else None
        L=(ch*.92*(1-a)+(b*p1)*a**.75*(1 if a<.99 else .97)) if not fa else b*(.24+.52*a**.8);L*=(1-.10*max(0,a-.85)/.15) if not fa else 1;L+=0 if fa else ch*.22*(1-a)**1.5;em=j>=np_-e['nf'];plume(G,(p-(0,sy*a*2.2,0))*o,np.array([math.sin(th),.02,-math.cos(th)])*o,h,L,(b*.052 if not fa else b*.045)*(1.35 if em else 1.55)*(1.15 if e['nf']==0 else 1),PRIM,j,w(**{can:1}),.10 if e['nf']>5 else .02,em)
    return dict(zip((hum,rad,can),[(S[i]*o,S[i+1]*o) for i in range(3)]))
def queue(e,G,wq,ouv,y=.010):
    k=e['k'];n=e['nq'];L=e['q']
    for i in range(n):
        a=(i-(n-1)/2)/((n-1)/2);f=1-.10*abs(a)**2 if not e.get('faux') else .74+.30*abs(a);pt=(a*.035*k,(y-.018*abs(a))*k,-.40*k);plume(G,pt,(a*ouv,0,-1),(a*.25,1,0),(L+.10*k)*f,k*.115*(1 if ouv>.15 else .85),QUEU,abs(a)*(n-1)/2,wq,-.03)
# ---------- couleurs ----------
def ecailles(s,t,r,dec=.5):
    """rangs de petites plumes qui se recouvrent : 1 au bord, 0 au centre"""
    a=s/r;b=t/r;i=np.floor(a);f=a-i;g=(b+dec*(i%2))%1-.5;d=f-(1-1.9*g*g*1.6);return np.clip(1-np.abs(d+.0)*3.2,0,1),np.where(d>0,f-1,f)
def peint_o(nom,e):
    k=e['k'];T,r=tete_c(e);T=T*k;r=r*k;R={'aigle':('#4a3423','#54402c','#7d6248','#33271d','#d9a93a'),'vautour':('#8f7356','#97795a','#a08060','#241d18','#8b8478'),'chocard':('#15161b','#15161a','#17181c','#121317','#e8b52c'),'corneille':('#14161c','#15161a','#17181c','#111216','#1b1c1f'),'cassenoix':('#50392a','#54402f','#1c1a1b','#16161a','#1f1e20'),'merle':('#17171a','#18181b','#161619','#151517','#e39a26'),'mesange':('#74804a','#c9b23a','#5d7387','#46525e','#23262b'),'pinson':('#77503a','#b0755c','#2a2624','#2b2725','#6f7a88'),'moineau':('#7b5636','#a79c8b','#6e4527','#4a3a2d','#2a2624'),'becroise':('#7d3b2a','#984a35','#3f302a','#382c28','#4a4240'),'martinet':('#2f2923','#322b25','#29241f','#241f1b','#191613')}[nom];dos,ven,cou,rem,bec=map(hexa,R)
    def f(P,N,A,Kk):
        n=len(P);C=np.zeros((n,3),F);x,y,z=np.abs(P[:,0])/k,P[:,1]/k,P[:,2]/k;u,v,i,ds=A.T;h=lambda m,c,q=1.:C.__setitem__(slice(None),mel(C,hexa(c) if isinstance(c,str) else c,np.clip(m,0,1)[:,None]*q));ny=N[:,1];B_=Kk==CORPS;tz=T[2]/k;ty=T[1]/k;rr=r/k;tet=B_*st(tz-1.05*rr,tz-.65*rr,z);L,hb,cr=e['bec'];tm=st(-.12,.14,y-(0.03 if nom!='martinet' else -.3)+.35*np.clip(ny,-1,1)*.3)
        C[:]=mel(ven,dos,tm[:,None]);cap=tet*st(ty+rr*.15,ty+rr*.35,y+.0);joue=np.hypot(y-ty+rr*.15,z-tz-rr*.05)
        by=T[1]/k-rr*.10;zb=tz+rr*.80+.02;bc=B_*st(zb+.012,zb+.028,z)*(np.abs(y-by)<hb*1.6)
        if nom=='aigle':h(tet*st(ty-rr*.4,ty+rr*.4,y)+B_*st(tz-2.2*rr,tz-1.2*rr,z)*st(.0,.10,y),'#94714a',.75);h(B_*(fbm(P/k*9)-.4),'#6b4f35',.6)
        if nom=='vautour':h(tet,'#d8cdb9');h(B_*st(.36,.50,z)*(1-tet),'#cdbfa8');h(B_*np.exp(-((z-.35)/.055)**2)*st(-.30,.05,y),'#eee5d3')
        if nom=='mesange':h(B_*st(.05,-.02,y)*(1-tet),'#cdb53a');h(B_*st(-.30,-.42,z)*st(0,-.06,y),'#cfcdb8');h(tet,'#17191e');h(tet*st(rr*.60,rr*.48,np.hypot((y-ty+rr*.30)*1.25,z-tz+rr*.02))*st(.3,.5,x/rr),'#eeece4');h(B_*st(.045,.025,x)*st(-.02,-.06,y)*st(tz,tz-.05,z)*st(-.34,-.28,z),'#17191e');h(B_*st(tz-1.8*rr,tz-1.2*rr,z)*st(.05,-.05,y)*st(.10,.03,x),'#17191e');h(B_*st(-.2,-.34,z)*st(0,.05,y),'#6d7f90')
        if nom=='pinson':h(tet*st(ty+rr*.0,ty+rr*.35,y)+B_*st(tz-2.0*rr,tz-1.2*rr,z)*st(.10,.16,y),'#66737f');h(B_*st(-.05,-.3,z)*st(-.03,-.08,y),'#d9cfc2');h(B_*st(-.2,-.33,z)*st(0,.05,y),'#6f7a4a');h(tet*st(rr*.55,rr*.3,joue),'#b27a60',.7)
        if nom=='moineau':h(tet*st(ty+rr*.45,ty+rr*.62,y),'#6f6a64');h(tet*st(rr*.75,rr*.5,joue),'#b9b1a4');h(tet*np.exp(-((y-ty-rr*.35)/(.22*rr))**2)*st(rr*.3,rr*.7,x)*st(tz+rr*.6,tz+rr*.1,z),'#6b3d22');h(B_*st(ty-rr*.25,ty-rr*.5,y)*st(tz-2.0*rr,tz-1.5*rr,z)*st(.10,.04,x),'#1c1815');h(B_*st(.02,.1,y)*(1-tet)*(vn(P/k*np.array([26,26,5]))>.6),'#33241a',.8)
        if nom=='becroise':h(B_*st(-.25,-.4,z)*st(0,-.05,y),'#c9b7a8');h(B_*(fbm(P/k*11)-.42)*2,'#6e3a2a',.5)
        if nom=='cassenoix':
            w=P/k*13;j=np.floor(w);b=np.zeros(n)
            for a in np.ndindex(3,3,3):q=j+np.array(a)-1;o=np.stack([hache((q[:,0]+g*31,q[:,1],q[:,2])) for g in range(3)],1);b=np.maximum(b,st(.42,.30,np.linalg.norm((q+.2+.6*o-w)*np.array([1,1,.55]),axis=1)))
            h(B_*b*(1-cap)*st(-.36,-.28,z),'#e6dfd2',.92);h(cap,'#2a1f19');h(B_*st(-.32,-.42,z)*st(.02,-.03,y),'#ece7dc')
        if nom=='merle':h(tet*np.exp(-((np.linalg.norm(P*np.array([0,1,1])-(T+(0,r*.22,r*.42)),axis=1)-r*.20)/(r*.035))**2)*(x>rr*.4),'#d9942a')
        if nom=='martinet':h(B_*st(ty-rr*.35,ty-rr*.6,y)*st(tz-.7*rr,tz-.3*rr,z),'#a39a8c')
        # petites plumes du corps
        an=np.arctan2(P[:,0],P[:,1]+.0001);ec,fo=ecailles(-z*1.,an*.17,.050 if k>.3 else .062);fi=poils(P,np.tile(np.array([0,-.12,-1.],F),(n,1)),k*.010,np.full((n,1),k*.07));C[B_]*=(1+(fi-.5)[:,None]*(.75 if k<.3 else .6)+((ec-.4)*(.10 if k<.15 else .16)*(1-tet))[:,None])[B_]
        h(bc,bec);h(bc*st(zb+L*.55,zb+L*.9,z),{'aigle':'#23211f','vautour':'#5b574e'}.get(nom,bec),.9)
        if nom=='aigle':h(bc*st(zb+L*.30,zb+L*.45,z),'#4b4a48')
        # rémiges, queue, couvertures
        H_=(Kk==PRIM)|(Kk==SECO)|(Kk==QUEU);rem_=np.tile(rem,(n,1));des=ds>0
        if H_.any() or (Kk==COUV).any() or (Kk==PLIE).any():
            g=np.zeros((n,3),F)+rem;m=lambda q,c,o=1.:g.__setitem__(slice(None),mel(g,hexa(c) if isinstance(c,str) else c,np.clip(q,0,1)[:,None]*o));bord=st(.62,.98,np.abs(v))
            if nom=='aigle':m((~des)*st(.75,.45,u),'#7e7263',.75);m((np.sin(u*42+v*1.2)>.25)*st(.82,.7,u),'#2a2019',.35);m((Kk==QUEU)*st(.72,.55,u),'#6e6152',.8);m((Kk==QUEU)*(np.sin(u*38)>.2)*st(.8,.7,u),'#2e251d',.5)
            if nom=='vautour':m((~des)*(Kk==SECO)*st(.8,.4,u),'#5a4a3c',.5);m((Kk==SECO)*des*bord,'#6b5642',.6)
            if nom=='mesange':m(bord*(v<0),'#8fa3b3',.9);m((Kk==QUEU)*(i>4)*bord,'#e8e8e4');m((Kk==SECO)*bord,'#8f9c62',.5)
            if nom=='pinson':m((Kk==PRIM)*(u<.42),'#e9e4d6',.9);m(bord,'#a08e5e',.6);m((Kk==QUEU)*(i>3),'#efece4',.95)
            if nom=='moineau':m(bord,'#a07a50',.9)
            if nom=='becroise':m(bord,'#8a4a35',.6)
            if nom=='cassenoix':m((Kk==QUEU)*st(.82,.86,u),'#efeae0')
            if nom in('corneille','chocard','merle'):m((~des)*1.,'#2b2c30',.5)
            if nom=='martinet':m((~des)*1.,'#453d35',.5)
            ba=vn(np.stack([u*9+i*7,v*2.2+np.abs(v)*0,(u*1.-np.abs(v)*.16)*90],1).astype(F));g*=(1+(ba-.5)*.38-.20*bord*(nom in('aigle','vautour'))-.35*st(.09,.03,np.abs(v)))[:,None];C[H_]=g[H_]
            c=np.zeros((n,3),F)+cou;m=lambda q,o,p=1.:c.__setitem__(slice(None),mel(c,hexa(o) if isinstance(o,str) else o,np.clip(q,0,1)[:,None]*p));Z_=(Kk==COUV)|(Kk==PLIE);s_=np.where(Kk==COUV,u*3.6*(1-.25*v),u*7.);t_=np.where(Kk==COUV,v*(e['b']/(e['c']*e['b']))*2.6,v*2.4);ec,fo=ecailles(s_,t_,.42)
            if nom=='aigle':m(st(.2,.6,fo)*des,'#9a7b58',.5);m((~des)*1.,'#4b3727',.8)
            if nom=='vautour':m(des*st(.55,.9,u),'#4a3a2c',.8);m((~des)*st(.5,.2,u),'#7a6048',.6);m((~des)*np.exp(-((u-.42)/.07)**2)*st(.85,.7,v),'#d8cbb2',.8)
            if nom=='mesange':m(des*np.exp(-((u-.72)/.07)**2)*(Kk==COUV)+np.exp(-((u-.40)/.035)**2)*(Kk==PLIE),'#e9eae6',.95);m((~des)*(Kk==COUV),'#c4c3b2',.8)
            if nom=='pinson':m(des*np.exp(-((u-.40)/.11)**2)*(Kk==COUV)+np.exp(-((u-.22)/.06)**2)*(Kk==PLIE)+np.exp(-((u-.44)/.03)**2)*(Kk==PLIE),'#f0ede4',.95);m(des*st(.25,.1,u)*(Kk==COUV),'#6d7887');m((~des)*(Kk==COUV),'#cfc8bc',.8)
            if nom=='moineau':m(np.exp(-((u-.34)/.03)**2)*(Kk==PLIE)+des*np.exp(-((u-.6)/.06)**2)*(Kk==COUV),'#e4dccb',.9);m((ec>.55)*1.,'#33241a',.4);m((~des)*(Kk==COUV),'#a59a8a',.7)
            if nom=='becroise':m(ec,'#7a4030',.35)
            m((Kk==PLIE)*st(.50,.72,u),rem,.9);c*=(1+(ec-.35)*.24-.18*(fo<.1)+(fi-.5)*.6)[:,None];C[Z_]=c[Z_]
        pa={'aigle':'#d2a63a','vautour':'#8e8a83','chocard':'#c8371f','merle':'#6b4a2c','corneille':'#191a1d','cassenoix':'#232326','mesange':'#5a6775','becroise':'#5b463c'}.get(nom,'#9a7462');C[Kk==PATT]=hexa(pa)*(.8+.4*vn(P[Kk==PATT]/k*np.array([40,90,40])))[:,None];C[Kk==OEIL]=hexa({'aigle':'#6b4512','vautour':'#7a5a2c'}.get(nom,'#0c0807'));q=T+(r*.80,r*.22,r*.42)
        d=np.linalg.norm(np.stack([np.abs(P[:,0]),P[:,1],P[:,2]],1)-q*1.,axis=1);h(tet*st(r*.235,r*.18,d),'#14100d');C[(Kk==OEIL)&(np.abs(P[:,1]-q[1])+np.abs(P[:,2]-q[2])<r*.14)]=hexa('#050404')
        return np.clip(C,0,1)
    return f
# ---------- modèles ----------
def modele(nom,pose,nb):
    e=ESP[nom];k=e['k'];C,yo,ry=corps_o(e,pose);P,Q=C.maille();o=objet('h',P,Q);b=reduit(o,nb,'b');bpy.data.objects.remove(o);V=coords(b);b.data.calc_loop_triangles();Qb=[tuple(t.vertices) for t in b.data.loop_triangles];bpy.data.objects.remove(b);n=11 if pose else 10;J,I,w=table(e,n);J=J if not pose else ['corps','cou','tete','queue','pattes'];G=Piece(n if not pose else 5);I={a:i for i,a in enumerate(J)}
    if pose:w=lambda **q:np.array([q.get(a,0.) for a in J])
    G.aj(V,Qb,(0,0,0,1),CORPS,poids_corps(e,V,len(J)));T,r=tete_c(e);T=T*k
    for s in(1,-1):
        m=[(math.sin(a)*math.cos(b_),math.sin(b_),math.cos(a)*math.cos(b_)) for b_ in np.linspace(-1.5,1.5,6) for a in np.arange(8)/8*2*PI];G.aj(np.array(m)*ry+yo*np.array([s,1,1]),[(i*8+j,i*8+(j+1)%8,(i+1)*8+(j+1)%8,(i+1)*8+j) for i in range(5) for j in range(8)],(0,0,0,1),OEIL,w(tete=1))
    H={'corps':((0,0,-.05*k),(0,.03*k,.22*k)),'cou':((0,.03*k,.22*k),T),'tete':(T-(0,0,.05*k),T+(0,0,.2*k)),'queue':((0,.01*k,-.42*k),(0,.01*k,-.42*k-e['q']))}
    if not pose:
        for c in'GD':H.update(aile(e,G,c,w))
        queue(e,G,w(queue=1),.34 if nom not in('martinet','vautour') else .20 if nom=='martinet' else .52)
    else:
        queue(dict(e,q=e['q']*.86),G,w(queue=1),.075);D=Corps((0,-.4*k,-1.3*k),(.42*k,.4*k,.45*k),k*.0135);t=e['tr'];lon=min(1.,e['b']/k*.42);gr_=e['nf']>5;ax=((0,.05,1.),(0,1,-.05));D.ell((.160*t*k,.030*k,-.10*k),(.385*k,.150*t*k,.034*k),.03*k,ax);D.cone((.170*t*k,.035*k,.10*k),(.120*t*k,.045*k,-(.46+.10*lon)*k),.095*t*k,.032*k,.05*k,.30)
        i=np.nonzero(D.d<9);P=None;D.lo=D.lo.copy();P,Q=D.maille();o=objet('h',P,Q);b=reduit(o,int(nb*.30),'b');bpy.data.objects.remove(o);V=coords(b);b.data.calc_loop_triangles();Qb=[tuple(t_.vertices) for t_ in b.data.loop_triangles];bpy.data.objects.remove(b);A=np.stack([st(.30,-1.0,V[:,2]/k)*0+np.clip((.30-V[:,2]/k)/1.3,0,1),V[:,1]/k*2.2,0*V[:,0],1+0*V[:,0]],1);G.aj(V,Qb,A,PLIE,w(corps=1))
        for s in(1,-1):
            for j in range(6):a=j/5;plume(G,(s*(.170*t-.006*j)*k,(.065-.035*a)*k,(-.20-.05*j)*k),(-s*.13,-.03+.03*a,-1),(s*.9,.55,0),(.36+.30*max(0,lon-.45)*(1-abs(a-.75))+(.14 if gr_ else 0))*k*1.15,.085*k,PRIM,j,w(corps=1),0)
        lg=e['lg']*k;ha=np.array([.085*t,-.21*t,-.05])*k;R=.022*k if k<.3 else .030*k
        for s in(1,-1):
            o_=np.array([s,1,1]);ge=ha+(0,-lg*.18,-lg*.30);pi=ha+(0,-lg,.02*k);sol=pi[1]-R*.5
            for l,ra in [([ha+(0,.05*k,0),ge],[R*2.0,R*1.1]),([ge,pi],[R*1.05,R*.9])]+[([pi,pi+(math.sin(a)*.09*k,-R*.3,math.cos(a)*.09*k),pi+(math.sin(a)*.16*k,-R*.6,math.cos(a)*.16*k)],[R*.85,R*.7,R*.3]) for a in(-.45,0.,.45,PI)]:Pt,Qt=tube(np.array(l)*o_,ra,6);G.aj(Pt,Qt,(0,0,0,1),PATT,w(pattes=1))
        H['pattes']=((0,sol,0),(0,ha[1],0))
    return e,C,J,H,G.fin(),(-sol if pose else 0.),ha if pose else None
def raster(o,T,A):
    m=o.data;m.calc_loop_triangles();U=np.empty(len(m.loops)*2,F);m.uv_layers[0].data.foreach_get('uv',U);U=U.reshape(-1,2)*T;R=np.full((T,T,A.shape[1]),np.nan,F)
    for t in m.loop_triangles:
        a,b,c=U[list(t.loops)];q=A[list(t.vertices)];x0,y0=np.maximum(np.floor(np.minimum(np.minimum(a,b),c)-1).astype(int),0);x1,y1=np.minimum(np.ceil(np.maximum(np.maximum(a,b),c)+1).astype(int),T-1);X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(D)<1e-9:continue
        u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/D;v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/D;w=1-u-v;e=.6/max(1,math.sqrt(abs(D)));k=(u>-e)&(v>-e)&(w>-e);s=R[y0:y1+1,x0:x1+1];s[k]=(u[...,None]*q[0]+v[...,None]*q[1]+w[...,None]*q[2])[k]
    return R
class OsO:
    def __init__(s,J,H):s.N=J;s.i={n:k for k,n in enumerate(J)};s.H=np.array([H[n][0] for n in J],float);s.T=np.array([H[n][1] for n in J],float);p={'cou':'corps','tete':'cou','queue':'corps'};p.update({a+c:q+(c if q!='corps' else '') for c in'GD' for a,q in(('hum','corps'),('rad','hum'),('can','rad'))});s.P=[s.i[p[n]] if n in p else -1 for n in J]
    def pose(s,o,pivot=None,dep=(0,0,0)):
        R=[None]*len(s.N);p=[None]*len(s.N)
        for i,n in enumerate(s.N):
            L=o.get(n,np.eye(3))
            if s.P[i]<0:
                R[i]=L;p[i]=s.H[i]+np.array(dep)*(n=='corps')
                if n=='corps' and pivot is not None:p[i]=np.array(pivot)+L@(s.H[i]-np.array(pivot))+np.array(dep)
            else:q=s.P[i];R[i]=R[q]@L;p[i]=p[q]+R[q]@(s.H[i]-s.H[q])
        return np.array(R),np.array(p)
def cycles(nom,e,os_,pose,ha):
    k=e['k'];gr=nom in('aigle','vautour');L=[]
    if not pose:
        am=.62 if gr else .85 if k<.15 else .72
        if nom=='martinet':am=.55
        def ai(h,fl,tw,di):
            o={}
            for c,x in(('G',1),('D',-1)):o['hum'+c]=Rz(x*(h*.62+di))@Ry(x*fl*.30)@Rx(tw*.6);o['rad'+c]=Rz(x*h*.22)@Ry(-x*fl*.75);o['can'+c]=Rz(x*(h*.30))@Ry(x*fl*1.15)@Rx(tw)
            return o
        n=20;ba=[]
        for i in range(n):
            t=i/n;d=.56;ph=t/d*PI if t<d else PI+(t-d)/(1-d)*PI;h=am*math.cos(ph)+.10;mo=max(0,-math.sin(ph))**1.1;de=max(0,math.sin(ph));q=ai(h,(.50 if gr else .85 if nom!='martinet' else .35)*mo,.22*de-.26*mo,0.);
            for c,x in(('G',1),('D',-1)):q['can'+c]=q['can'+c]@Rz(x*(.26*math.cos(ph+.95)-(.0)))
            q['corps']=Rx(-.05+.03*math.sin(ph));q['cou']=Rx(.03-.02*math.sin(ph));q['queue']=Rx(-.05-.06*math.sin(ph));ba.append(os_.pose(q,None,(0,(-.10 if gr else -.07)*k*math.sin(ph-.4),0)))
        pl=[];n=30
        for i in range(n):
            t=i/n;s=lambda m,p=0:math.sin(2*PI*(m*t+p));q=ai(.0,.0,.03*s(2),.20 if nom=='aigle' else .13 if nom=='vautour' else -.06 if nom=='martinet' else .07)
            for c,x in(('G',1),('D',-1)):q['can'+c]=q['can'+c]@Rz(x*(.035*s(3,.2*x)+(.05 if gr else 0)));q['hum'+c]=q['hum'+c]@Rz(x*.02*s(1,.25*x))
            q['queue']=Rz(.10*s(1))@Rx(.03*s(2));q['cou']=Ry(.10*s(1,.2));q['tete']=Ry(.14*s(1,.2))@Rx(.10 if gr else 0);pl.append(os_.pose(q))
        return[('bat',ba,e['fr']*1.),('plane',pl,4.)]
    t0=-.62 if not gr else -.95
    if nom in('corneille','chocard','cassenoix'):t0=-.50
    pas=lambda t,L:(lambda i,f:L[i][1]+(L[(i+1)%len(L)][1]-L[i][1])*float(st(0,1,f)))(*next((i,min(1,(t-L[i][0])/.018)) for i in range(len(L)-1,-1,-1) if t>=L[i][0]))
    def P_(ta,te,la,q,dy=0,ro=0):return os_.pose({'corps':Rx(ta),'cou':Ry(la*.5)@Rx(-ta*.45+te*.5),'tete':Ry(la*.6)@Rx(-ta*.45+te*.5)@Rz(ro),'queue':Rx(q)},ha,(0,dy,0))
    n=72;re=[];LA=[(0,0.),(.10,.7),(.24,.35),(.33,-.6),(.52,-1.0),(.61,-.2),(.74,.5),(.90,0.)];RO=[(0,0.),(.24,.22),(.40,0.),(.61,-.25),(.80,0.)]
    if gr:LA=[(a,b*.8) for a,b in LA]
    for i in range(n):
        t=i/n;re.append(P_(t0+.02*math.sin(4*PI*t),.03*math.sin(6*PI*t),pas(t,LA),.10-.35*bosse((t-.44)/.05)-.35*bosse((t-.50)/.05)*(not gr),0,pas(t,RO)))
    pi=[];n=48
    for i in range(n):
        t=i/n;b=st(.06,.16,t)*st(.72,.60,t);c=sum(bosse((t-a)/.07) for a in(.20,.31,.42,.52));pi.append(P_(t0+(1.05*b+.22*c)*(1 if not gr else 1.3),(.30*b+.25*c),.5*bosse((t-.76)/.18,1,.4),.05-.25*b))
    ch=[];n=32
    for i in range(n):t=i/n;v=st(.05,.2,t)*st(.95,.8,t);ch.append(P_(t0-.18*v,-.30*v+.035*math.sin(2*PI*9*t)*v,.25*math.sin(2*PI*t),.18*v+.05*math.sin(2*PI*9*t)*v))
    return[('pose',re,7.),('picore',pi,3.),('chante',ch,2.2)]
def fait(nom,pose,S,T=None):
    t0=time.time();gr=nom in('aigle','vautour');e,C,J,H,(P,Q,A,Kk,W),sol,ha=modele(nom,pose,(2600 if gr else 1700) if pose else (2000 if gr else 1100));T=T or e['T'];n_=nom+('_pose' if pose else '_vol');o=objet(n_,P,Q);assert len(o.data.vertices)==len(P);deplie(o,.004,75 if not pose else 66);N=np.empty(len(P)*3,F);o.data.vertex_normals.foreach_get('vector',N);N=N.reshape(-1,3);N=np.stack([N[:,0],N[:,2],-N[:,1]],1);b=(Kk==CORPS);N[b]=C.normale(P[b].astype(F))
    os_=OsO(J,H);a=o.data.attributes.new('at','FLOAT_COLOR','POINT');R=raster(o,T,np.c_[P,N,A,Kk].astype(F));vi=np.isnan(R[...,0]);q=R[~vi];q[:,8]=np.round(q[:,8]);q[:,9]=np.sign(q[:,9]);co=peint_o(nom,e)(q[:,:3],q[:,3:6],q[:,6:10],np.round(q[:,10]).astype(int));I=np.zeros((T,T,3),F);I[~vi]=co;im=image(n_,etale(I,vi,4),f'{S}/{n_}.png');mt=matiere(n_,im,None,.55 if nom in('corneille','chocard','merle') else .8)
    for i,x in enumerate(J):
        g=o.vertex_groups.new(name=x)
        for v in np.nonzero(W[:,i]>.004)[0]:g.add([int(v)],float(W[v,i]),'REPLACE')
    no=o.data.attributes.new('nn','FLOAT_VECTOR','POINT');no.data.foreach_set('vector',N.astype(F).ravel());ka=o.data.attributes.new('partie','INT','POINT');ka.data.foreach_set('value',(Kk==OEIL).astype(np.int32));t=sum(len(p.vertices)-2 for p in o.data.polygons);O=[o]+[reduit(o,m,f'{n_}_LOD{i+1}') for i,m in enumerate((int(t*.30),int(t*.085)))];arm=armature(os_,n_);Z={'os':np.array(J),'parent':np.array(os_.P),'H':os_.H,'sol':np.array(sol)}
    for k,x in enumerate(O):
        x.data.materials.clear();x.data.materials.append(mt);x.data.polygons.foreach_set('use_smooth',[True]*len(x.data.polygons));V=coords(x);nv=np.empty(len(V)*3,F);x.data.attributes['nn'].data.foreach_get('vector',nv);nv=nv.reshape(-1,3);nv=nv/(np.linalg.norm(nv,axis=1,keepdims=True)+1e-9);x.data.normals_split_custom_set_from_vertices(B(nv).tolist());p=np.empty(len(V),np.int32);x.data.attributes['partie'].data.foreach_get('value',p);w=np.zeros((len(V),max(4,len(J))),F);g={y.index:os_.i[y.name] for y in x.vertex_groups}
        for v in x.data.vertices:
            for h in v.groups:w[v.index,g[h.group]]=h.weight
        ki,qi=quatre(w);ki=np.minimum(ki,len(J)-1);x.data.calc_loop_triangles();li=np.empty(len(x.data.loop_triangles)*3,np.int32);x.data.loop_triangles.foreach_get('loops',li);vl=np.empty(len(x.data.loops),np.int32);x.data.loops.foreach_get('vertex_index',vl);uv=np.empty(len(vl)*2,F);x.data.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);iv=vl[li];Z.update({f'P{k}':V[iv],f'N{k}':nv[iv],f'U{k}':uv[li],f'K{k}':ki[iv],f'W{k}':qi[iv],f'M{k}':p[iv]});x.parent=arm;m=x.modifiers.new('squelette','ARMATURE');m.object=arm;x.hide_render=k>0
    CL=cycles(nom,e,os_,pose,ha);Z['clips']=np.array([c[0] for c in CL]);Z['nb']=np.array([len(c[1]) for c in CL]);Z['duree']=np.array([c[2] for c in CL]);Z['R']=np.concatenate([[r for r,_ in c[1]] for c in CL]);Z['Pp']=np.concatenate([[p for _,p in c[1]] for c in CL]);np.savez_compressed(f'{S}/{n_}.npz',**Z)
    if 'v' in sys.argv:POSES[arm.name]=(os_,{c[0]:c for c in CL})
    else:
        for c in CL:anime(arm,os_,c[0],c[1],30,c[2])
    print(n_,[len(Z[f'P{i}'])//3 for i in range(3)],round(time.time()-t0,1),'s');return O,arm,e,sol
if __name__=='__main__':
    A=sys.argv[sys.argv.index('--')+1:];S=A[0]
    for nom in [a for a in A[1:] if a!='v']:
        table_rase();V_=fait(nom,0,S);po=ESP[nom]['lg']>0;D=fait(nom,1,S) if po else None
        if 'v' not in A:
            arm=[V_[1]]+([D[1]] if po else []);sauve(None,S,nom,V_[0]+(D[0] if po else []),arm[0]) if not po else sauve2(S,nom,V_[0]+D[0]+arm);continue
        b,k=V_[2]['b'],V_[2]['k'];I=[];d=b*3.4
        def ph(arm,cl,f,vu,ci,sh):
            for a in(V_,D):
                if a:
                    for i,o in enumerate(a[0]):o.hide_render=not(i==0 and a[1] is arm)
            pose_blender(arm,cl,f);c=f'{S}/tmp_{nom}';studio(c,[vu],ci,420,330,False);i=bpy.data.images.load(c+'.png');q=np.empty(420*330*4,F);i.pixels.foreach_get(q);I.append(q.reshape(330,420,4));bpy.data.images.remove(i);os.remove(c+'.png')
        z0=(0,0,-.1*k);fr=V_[2]['fr']*30
        ph(V_[1],'plane',1,(.6,d*.8,-d*.62,50),z0,0);ph(V_[1],'plane',1,(2.6,d*.8,d*.62,50),z0,0)
        for g in(.02,.30,.55,.80):ph(V_[1],'bat',1+g*fr,(1.0,d,.10*d,50),z0,0)
        if D:
            T=k*3.1
            for cl,g,az,dd in(('pose',.05,1.45,1.),('pose',.20,.75,1.),('pose',.05,2.6,1.),('picore',.23*3,1.35,1.)):ph(D[1],cl,1+g*30*(7 if cl=='pose' else 1),(az,T*dd*1.15,.18*T,50),(0,-.02*k,-.05*k),0)
        while len(I)%5:I.append(np.ones_like(I[0]))
        M=np.concatenate([np.concatenate(I[j:j+5],1) for j in range(0,len(I),5)][::-1],0);im=bpy.data.images.new('m',M.shape[1],M.shape[0]);im.pixels.foreach_set(M.ravel());im.filepath_raw=S+f'/{nom}_o.png';im.file_format='PNG';im.save()
