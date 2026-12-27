# faon, chevreuil, chamois, brebis (dérivés de l'ongulé de cervides.py), renard, lièvre, écureuil, marmotte
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from quad import *;import cervides as ce
class Mue:
    """rejoue l'anatomie de la biche avec d'autres proportions : tronc, membres, encolure et tête réglés séparément"""
    def __init__(s,C,q):s.C=C;s.q=q
    def zone(s,p):
        y,z=p[1],p[2];return 'tete' if y>1.27 and z>.66 else 'cou' if z>.41 and y>.79 else 'tronc' if y>.72 or (y>.6 and abs(p[0])<.05) else 'pied'
    def pt(s,p,z=None):
        q=s.q;p=np.array(p,float);z=z or s.zone(p);tr=lambda p:np.array([p[0]*q['tx'],.97*q['jl']+(p[1]-.97)*q['ty'],p[2]*q['tz']]);T=np.array(q['T'],float)
        if z=='tete':
            d=(p-np.array([0,1.385,.70]))*np.array(q['h']);a=q.get('ha',0);return T+Rx(a)@d
        if z=='cou':
            a=np.array([0,.95,.40]);b=np.array([0,1.385,.70]);t=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),-.4,1.05);o=p-(a+(b-a)*t);A=tr(a);return A+(T-A)*t+o*np.array([q['nr'],q['nr'],q['nr']])
        if z=='tronc':return tr(p)
        return np.array([p[0]*q['tx']*.96,p[1]*q['jl'],p[2]*q['tz']+(p[2]-(.27 if p[2]>0 else -.45))*(q['jl']*1.-q['tz'])])
    def ray(s,z):q=s.q;return dict(tete=np.array(q['h']),cou=np.ones(3)*q['nr'],tronc=np.array([q['tx'],q['ty'],q['tz']]),pied=np.ones(3)*q['jr'])[z]
    def cone(s,a,b,ra,rb,k=.04,ex=1.,mode='+'):z,w=s.zone(a),s.zone(b);s.C.cone(s.pt(a),s.pt(b),ra*s.ray(z)[:2].mean(),rb*s.ray(w)[:2].mean(),k*s.q['e'],ex,mode)
    def ell(s,c,r,k=.04,axes=None,mode='+'):
        z=s.zone(c);R=s.ray(z);r=np.array(r)*(R if axes is None else (R[1],R[2],R[0]) if z=='tronc' else np.ones(3)*R.mean())
        if z=='tete' and axes is None and s.q.get('ha'):axes=[Rx(s.q['ha'])[:,0],Rx(s.q['ha'])[:,1]]
        s.C.ell(s.pt(c),r,k*s.q['e'],axes,mode)
    def boite(s,c,r,k=.004,mode='-'):z=s.zone(c);s.C.boite(s.pt(c) if abs(c[0])<.099 else c,np.array(r)*(s.ray(z) if abs(c[0])<.099 else 1),k*s.q['e'],mode)
def J_(m):
    z=dict(nez='tete',ore='tete',oreb='tete',tete='tete',cou1='cou',cou2='cou');J={}
    for k,v in ce.J.items():J[k]=[m.pt(x,'pied' if i>0 and x[1]<.72 else 'tronc') for i,x in enumerate(v)] if k in('AV','AR') else m.pt(v,z.get(k,'tronc'))
    return J
# ---------- pelages : outils ----------
class Peint:
    def __init__(s,P,N,fond):s.x,s.y,s.z=np.abs(P[:,0]),P[:,1],P[:,2];s.P,s.N=P,N;s.C=np.tile(hexa(fond),(len(P),1))
    def f(s,k,c):s.C[:]=mel(s.C,hexa(c) if isinstance(c,str) else c,np.clip(k,0,1)[:,None]*1.)
    def boule(s,c,r,q=.35):d=np.sqrt(((s.x-c[0]))**2+(s.y-c[1])**2+(s.z-c[2])**2);return st(r,r*(1-q),d)
    def fini(s,D,fin,lon,corne,forc=1.,base=.34):
        D=D-s.N*(D*s.N).sum(1,keepdims=True);D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-6;lon=np.asarray(lon)*np.ones(len(s.P));lon=lon[:,None];h=poils(s.P,D,fin,lon);h2=poils(s.P,D,fin*2.6,lon*1.6,9);g=fbm(s.P*(.05/fin/1.7));k=np.where(corne,.12,1.)*forc
        s.C*=(1+k*((h-.5)*2.1+(h2-.5))+(g-.5)*base)[:,None];return np.clip(s.C,0,1),(h*.7+h2*.6)*k
def sens(P,n,bas=(0,-.35,-1.)):return np.tile(np.array(bas,F),(n,1))
# ---------- ongulés ----------
ONG={
 'faon':dict(tx=.60,ty=.56,tz=.52,jl=.66,jr=.68,nr=.52,T=(0,.915,.425),h=(.74,.74,.60),e=.6,pas=.0045),
 'chevreuil':dict(tx=.66,ty=.66,tz=.63,jl=.665,jr=.66,nr=.62,T=(0,.985,.475),h=(.70,.72,.62),e=.65,pas=.0045),
 'chamois':dict(tx=.71,ty=.72,tz=.66,jl=.67,jr=.82,nr=.66,T=(0,.935,.52),h=(.78,.76,.66),e=.7,ha=.10,pas=.0046),
 'brebis':dict(tx=1.02,ty=.86,tz=.66,jl=.60,jr=.70,nr=.92,T=(0,.795,.565),h=(.82,.82,.72),e=.75,ha=.28,pas=.0050)}
def ongule(n):
    q=ONG[n];H=1.25 if n=='chamois' else 1.12;C=Corps((0,-.02,-.72),(.36,H,.98),q['pas']);m=Mue(C,q);ce.dessine(m,0.,n!='brebis');J=J_(m);ex=[];T=m.pt
    if n=='brebis':
        c=C.cone;p=np.array(T((.052,1.462,.690)));u=np.array((.93,-.30,-.12));v=np.array((0,-.25,.97));C.cone(p,p+u*.03,.013,.011,.012);C.ell(p+u*.070,(.066,.026,.0085),.010,(u,v));C.ell(p+u*.078+np.array((0,.35,.9))*.009,(.055,.020,.007),.006,(u,v),'-');J['ore']=p;J['oreb']=p+u*.14
        def laine(x,y,z):
            P=np.stack([x,y,z],1).astype(F);w=st(.36,.46,y)*st(.60,.50,z-(y-.6)*.45);w=np.maximum(w,st(.30,.40,y)*st(.44,.30,z));w=w*(1-st(.485,.545,z+(y-.80)*.35)*st(.66,.72,y));g=vn(P*34)*.6+vn(P*17+9)*.7+vn(P*70)*.25;return w*(.030+.026*(g-.75))
        C.bruit(laine);C.ell(T((0,.95,-.70)),(.030,.075,.026),.03)
    if n in('chamois','chevreuil'):
        L=[] ; a=np.array(T((.030,1.492,.745)))
        l=courbe([a-(0,.012,0),a+(.004,.07,.010),a+(.012,.145,.004),a+(.019,.182,-.022),a+(.024,.176,-.050),a+(.026,.152,-.058)],15) if n=='chamois' else courbe([a-(0,.012,0),a+(.012,.07,.004),a+(.022,.14,.012),a+(.026,.215,-.012)],10);r=np.interp(np.linspace(0,1,len(l)),[0,.6,1],[.0125,.0085,.0022] if n=='chamois' else [.0135,.0085,.002]);B_=[(l,r)]
        if n=='chevreuil':B_+=[(courbe([l[5],l[5]+(.004,.040,.040),l[5]+(.006,.075,.052)],5),np.array([.008,.0065,.005,.0035,.0015])),(courbe([l[7],l[7]+(.004,.030,-.035),l[7]+(.006,.055,-.045)],5),np.array([.007,.006,.0045,.003,.0015]))]
        for s in(1,-1):
            for l,r in B_:P,Q=tube(l*np.array([s,1,1]),r,8,.05);ex.append((P,Q if s>0 else [f[::-1] for f in Q],2,'tete'))
    y=(T(ce.YEUX[0],'tete'),ce.YEUX[1]*{'faon':.80,'chevreuil':.78,'chamois':.74,'brebis':.76}[n]);return C,J,ex,y,m
def p_ongule(n,m):
    T=m.pt;oe=T(ce.YEUX[0],'tete');nz=T((0,1.33,1.0),'tete');na=T((0,1.46,.74),'tete');q=ONG[n];j=q['jl']
    def f(P,N,pt):
        fond={'faon':'#8a5a37','chevreuil':'#8c6547','chamois':'#7d6245','brebis':'#cfc4ab'}[n];K=Peint(P,N,fond);f,x,y,z=K.f,K.x,K.y,K.z;t=st(oe[1]-.13,oe[1]-.04,y)*st(T((0,1.3,.62),'cou')[2]-.03,T((0,1.3,.70),'cou')[2]+.02,z);nez=st(nz[2]-.022,nz[2]-.006,z)*st(nz[1]-.032,nz[1]-.014,y);yo=.97*j
        if n in('faon','chevreuil'):
            f(st(yo*.80,yo*.66,y)*st(.5*j,.62*j,y)*st(.10,.03,x)*.85,'#c9b294');r=np.sqrt((x/(.115*q['tx']))**2+((y-.965*j)/(.13*q['ty']))**2);f(st(1.15,.8,r)*st(-.52*q['tz'],-.60*q['tz'],z),'#ded0b6');f(st(yo*1.0,yo*1.12,y)*st(.3,.1,z)*.5,'#6b4a33')
            if n=='faon':
                g=P*np.array([1,1,1])*24;i=np.floor(g);b=np.zeros(len(P))
                for a in(-1,0,1):
                    for c in(-1,0,1):
                        for d in(-1,0,1):w=i+(a,c,d);o=np.stack([hache((w[:,0]+e*31,w[:,1],w[:,2])) for e in range(3)],1);b=np.maximum(b,st(.30,.20,np.linalg.norm(w+.25+.5*o-g,axis=1))*(hache((w[:,0]+77,w[:,1],w[:,2]))>.12))
                f(b*st(yo*.80,yo*.90,y)*st(.30,.24,z)*st(-.36,-.30,z)*.9,'#e6d8bd')
            f(nez,'#17120f');f(t*st(nz[1]-.005,nz[1]-.025,y)*.8,'#d9cab0');f(t*K.boule(oe,.026)*.22,'#d9c4a2')
        if n=='chamois':
            f(st(yo*.72,yo*.55,y)*.9,'#3a2c22');f(st(.018,.006,x)*st(yo*1.05,yo*1.10,y)*st(.45,.3,z)*.8,'#33261d');f(st(yo*.70,yo*.60,y)*st(yo*.52,yo*.6,y)*st(.10,.03,x)*.7,'#b79f7d');f(st(-.58*q['tz'],-.64*q['tz'],z)*st(.07,.04,x),'#d6c5a5')
            f(t,'#c9b38f');a=np.array([oe[1]+.035,oe[2]-.055]);b=np.array([nz[1]+.012,nz[2]-.03]);u=np.clip(((y-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/((b-a)@(b-a)),0,1);d=np.hypot(y-a[0]-(b[0]-a[0])*u,z-a[1]-(b[1]-a[1])*u);f(t*st(.026,.015,d)*st(.012,.020,x)*.92,'#2a1e17');f(t*st(oe[1]+.045,oe[1]+.062,y)*.7,'#5a4430');f(nez,'#17120f')
        if n=='brebis':f(t*.8,'#c4b496');f(st(.36,.28,y)*.8,'#bfae90');f(st(.46,.40,y)*st(.3,.38,y)*.35,'#8f8064');f(nez*.55,'#7d6250')
        yy=K.boule(oe,ce.YEUX[1]*1.32*.78,.3);f(yy*t,'#1c130e');o=t*st(oe[0]+.022,oe[0]+.040,x)*st(oe[1]-.02,oe[1]+.01,y)*(n!='brebis');f(o*st(.1,.55,N[:,2])*.8,'#cbb89e');f(st(.068*j,.060*j,y),'#1b1613');f(pt==1,'#0b0705');f(pt==2,'#241c17' if n=='chamois' else '#54402c')
        if n=='brebis':f((pt==1)*1.,'#1a120a')
        D=sens(P,len(P));D=np.where((y<yo*.68)[:,None],np.array([0,-1,-.1],F),D);D=np.where((t>.5)[:,None],np.array([0,.25,-1.],F),D);corne=(pt>0)|(y<.06*j)
        if n!='brebis':return K.fini(D,.0034,np.where((t>.5)|(y<yo*.6),.017,.045 if n=='chamois' else .036),corne)
        w=st(.34,.44,y)*(1-t);S=P+.012*np.stack([vn(P*40),vn(P*40+7),vn(P*40+19)],1);lb=vn(S*95);l2=vn(S*48+3);K.C*=(1+w*((lb-.5)*.55+(l2-.5)*.75)+(1-w)*(poils(P,D,.003,.014*np.ones((len(P),1)))-.5)*1.1*(~corne)+(fbm(P*6)-.5)*.30)[:,None];return np.clip(K.C,0,1),(lb*.6+l2*.9)*w+.3*(1-w)
    return f
def allures(os_,s,L):
    """s : échelle (hauteur au garrot / 1,03 m)"""
    n=60;sn=lambda t,k=1,q=0:math.sin(2*PI*(k*t+q));br=[];gu=[];b=L['broute'];a=lambda *v:(v[0]*s,v[1]*s,*v[2:])
    for i in range(n):
        t=i/n;m=st(.55,.62,t)*st(.95,.88,t);br.append(os_.pose(dict(tang=b.get('tang',.1),dy=b.get('dy',-.03)*s,ech=.03,tho=.05,cou1=b['c1']+.03*sn(t),cou2=b['c2']+.05*sn(t,2),tete=b['t']+.05*sn(t,5)*(1-m),lac_cou1=.13*sn(t),lac_tete=.10*sn(t,2,.2),oreG=-.4*bosse((t-.3)/.07),oreD=-.4*bosse((t-.7)/.06),quel=.35*sn(t,8)*bosse((t-.45)/.2),AVG=a(0,.10,-.02,0,.05),AVD=a(0,-.06,.06,0,-.02),ARG=a(0,.05,-.02,0),ARD=a(0,-.06,.05,0))))
        r=bosse((t-.10)/.36,1,.35)-.8*bosse((t-.58)/.30,1,.35);gu.append(os_.pose(dict(dy=.004*s*sn(t,2),cou1=-.08,cou2=-.03+.012*sn(t,2),tete=.08,lac_cou1=.20*r,lac_cou2=.28*r,lac_tete=.30*r,oreG=.28*r-.4*bosse((t-.2)/.08),oreD=-.28*r-.4*bosse((t-.8)/.08),quel=.4*sn(t,9)*bosse((t-.62)/.16),AVG=a(0,.02,0,0),AVD=a(0,-.05,.05,0),ARG=a(0,-.07,.05,0),ARD=a(0,.03,-.02,0))))
    q=s**.5;c=L.get('cou',1.)
    M=dict(T=1.10*q,v=1.05*q,b=.63,h=(.08*s,.07*s),fl=L.get('fl',(46,30)),corps=lambda t:dict(dy=(-.018+.010*math.cos(4*PI*t))*s,tang=.008*math.sin(4*PI*t),cou1=(.14+.04*math.sin(4*PI*t+.6))*c,cou2=.08*c,tete=-.12*c-.04*math.sin(4*PI*t+.8),lac_tho=.02*math.sin(2*PI*t),que=L.get('que',0),quel=.10*math.sin(2*PI*t)))
    T_=dict(T=.64*q,v=3.3*q,b=.38,h=(.14*s,.12*s),fl=L.get('fl',(68,44)),leve=46,sca=12,corps=lambda t:dict(dy=(-.02+.026*math.cos(4*PI*(t-.70)))*s,cou1=L.get('ct',0.)+.03*math.sin(4*PI*t),tete=-L.get('ct',0.)*.8,que=L.get('que',0)*1.1))
    G=dict(T=.48*q,v=L.get('vg',10.)*q,b=(.185,.185),h=(.22*s,.20*s),fl=L.get('fl',(90,58)),leve=L.get('leve',56),sca=16,corps=lambda t:dict(dy=(.012+.055*math.cos(2*PI*(t-.86)))*s,tang=.11*math.sin(2*PI*(t-.02)),ech=(-.10*math.cos(2*PI*(t-.86))-.02)*L.get('dos',1.),tho=-.07*math.cos(2*PI*(t-.86))*L.get('dos',1.),cou1=.20*c-.10*math.sin(2*PI*(t+.02)),cou2=.10*c-.05*math.sin(2*PI*t),tete=-.24*c-.05*math.sin(2*PI*(t-.1)),oreG=.6*L.get('ore',1),oreD=.6*L.get('ore',1),que=L.get('queg',-.4)+.12*math.sin(2*PI*t)))
    pg=L.get('pg',(0,.52,.10,.40));ma=allure(os_,(0,.75,.5,.25),M,30);tr=allure(os_,(0,.5,.5,0),T_,22);ga=allure(os_,pg,G,20)
    return[('broute',L.get('brf',lambda o:br)(os_) if 'brf' in L else br,5.),('guet',L['guf'](os_) if 'guf' in L else gu,5.),('marche',ma,M['T']),('trot',tr,T_['T']),('galop',ga,G['T'])]
AL={'faon':dict(broute=dict(c1=1.05,c2=.55,t=.0,dy=-.06),vg=8.5),'chevreuil':dict(broute=dict(c1=1.10,c2=.60,t=.0,dy=-.05)),'chamois':dict(broute=dict(c1=1.12,c2=.60,t=-.05,dy=-.05),vg=9.5),'brebis':dict(broute=dict(c1=.95,c2=.50,t=-.05,dy=-.02),vg=6.5,cou=.6)}
# ---------- renard ----------
def renard():
    C=Corps((0,-.01,-.72),(.14,.62,.56),.0025);e=C.ell;c=C.cone;up=(0,1,-.22);z=(0,0,1);k=.03
    e((0,.310,.13),(.064,.090,.150),k);e((0,.325,-.05),(.057,.070,.160),k);e((0,.335,-.20),(.058,.075,.095),k);e((0,.380,.10),(.030,.036,.090),.04);c((0,.345,.20),(0,.445,.335),.066,.050,.04,.9);e((0,.290,.225),(.050,.072,.055),.03)
    e((0,.472,.372),(.044,.038,.052),.02);c((0,.457,.412),(0,.4395,.508),.0265,.0125,.02);c((.008,.437,.40),(.003,.4285,.495),.016,.0075,.01);e((.031,.447,.375),(.023,.030,.034),.02);e((0,.4445,.520),(.0095,.0080,.0085),.005);C.boite((0,.4325,.52),(.012,.0008,.045),.002);e((.0225,.4765,.424),(.008,.0075,.009),.004,mode='-')
    u=np.array((.30,.95,-.08));v=np.array((.92,-.28,.30));p=np.array((.030,.492,.362));w=np.cross(u,v);w=w/np.linalg.norm(w)*np.sign(w[2]);q=u/np.linalg.norm(u)
    c(p,p+q*.055,.021,.0085,.012,1.);c(p+q*.055,p+q*.082,.0085,.002,.004);e(p+q*.034+w*.017,(.042,.0155,.013),.005,(u,v),'-')
    e((.046,.318,.150),(.078,.046,.024),.03,(up,z));c((.050,.268,.122),(.045,.165,.135),.0235,.0140,.02);c((.045,.165,.135),(.044,.045,.134),.0135,.0112,.01);e((.044,.0165,.153),(.0165,.0165,.028),.012)
    e((.044,.290,-.200),(.086,.056,.028),.03,((0,1,.35),z));c((.056,.228,-.165),(.048,.137,-.273),.030,.0125,.02,.8);c((.048,.140,-.277),(.046,.035,-.235),.0120,.0108,.01);e((.046,.0155,-.214),(.0160,.0155,.028),.012)
    c((0,.345,-.265),(0,.272,-.42),.024,.048,.03);c((0,.272,-.42),(0,.170,-.59),.058,.050,.03);c((0,.170,-.59),(0,.135,-.690),.050,.008,.02)
    C.bruit(lambda x,y,z:st(-.33,-.42,z)*.012*(vn(np.stack([x*70,y*70+z*25,z*16],1).astype(F))-.5)+st(.10,.2,z)*st(.36,.28,y)*st(.2,.24,y)*.006*(vn(np.stack([x*90,y*25,z*90],1).astype(F))-.5))
    J=dict(bassin=(0,.345,-.20),ech=(0,.350,-.07),tho=(0,.345,.07),cou1=(0,.345,.19),cou2=(0,.395,.265),tete=(0,.455,.345),nez=(0,.437,.52),ore=(.030,.497,.367),oreb=(.045,.575,.355),que1=(0,.35,-.27),que2=(0,.27,-.42),queb=(0,.135,-.67),AV=[(.035,.390,.10),(.048,.305,.175),(.050,.255,.115),(.045,.160,.135),(.044,.045,.132),(.044,.004,.178)],AR=[(.042,.325,-.195),(.056,.225,-.150),(.048,.135,-.275),(.046,.035,-.235),(.046,.004,-.193)])
    def f(P,N,pt):
        K=Peint(P,N,'#875a3b');f,x,y,z=K.f,K.x,K.y,K.z;q_=st(-.30,-.36,z);t=st(.41,.45,y)*st(.30,.34,z);f(st(.36,.40,y)*(1-q_)*.35,'#6f4027');f(st(.285,.255,y)*st(.06,.03,x)*(1-q_)*st(.17,.24,y),'#c9beb0');f(st(.20,.27,z)*st(.36,.29,y)*st(.05,.03,x)*st(.2,.25,y),'#ddd3c5')
        f(st(.17,.11,y)*(1-q_)*st(-.33,-.30,z),'#201814');f(q_*st(.02,-.03,(y-.272)-(z+.42)*.6)*.25,'#57341f');f(st(-.595,-.64,z),'#e8e1d5');f(q_*(fbm(P*18)>.56)*.25,'#3a261b')
        f(t*st(.4465,.434,y),'#e2d9cc');f(t*st(.020,.034,x)*st(.462,.447,y),'#e2d9cc');f(t*st(.024,.012,np.hypot((y-.452),(z-.462)*.6))*st(.006,.012,x)*.55,'#3c241a');f(K.boule((.0225,.4765,.424),.0105)*t,'#1b120d');f(st(.513,.517,z)*st(.435,.439,y),'#14100e')
        o=st(.500,.515,y)*t;f(o*st(.0,.5,-N[:,2])*.95,'#1e1613');f(o*st(.1,.5,N[:,2])*.75,'#b8a48e');f(pt==1,'#0d0805');D=sens(P,len(P),(0,-.25,-1));D=np.where((y<.22)[:,None]&(z>-.33)[:,None],np.array([0,-1,-.1],F),D);D=np.where((t>.5)[:,None],np.array([.1,.15,-1],F),D);return K.fini(D,.0021,np.where((t>.5)|((y<.2)&(z>-.33)),.010,.030),(pt>0)|(z>.514))
    return C,J,[],((.0225,.4765,.4235),.0088),f,dict(s=.36,broute=dict(c1=.75,c2=.45,t=.25,dy=-.10),vg=11.,queg=.55,que=.12,ct=.25,cou=1.3)
# ---------- lièvre variable et écureuil ----------
def lievre(ec=False):
    s=.60 if ec else 1.;C=Corps((0,-.008,-.34 if ec else -.26),(.10,.47,.31),.0022 if not ec else .0019);z=(0,0,1);k=.022
    S=lambda p:tuple(np.array(p)*s);e=lambda c,r,k=.02,ax=None,mode='+':C.ell(S(c),S(r),k*s,ax,mode);c=lambda a,b,ra,rb,k=.02,ex=1.:C.cone(S(a),S(b),ra*s,rb*s,k*s,ex)
    e((0,.200,-.110),(.058,.076,.092),.03);e((0,.203,-.010),(.050,.064,.110),.03);e((0,.185,.090),(.044,.060,.072),.03);c((0,.200,.120),(0,.262,.172),.043,.034,.03);e((0,.286,.202),(.0295,.0345,.043),.015);e((0,.270,.240),(.0200,.0225,.027),.015);e((.018,.268,.222),(.014,.018,.022),.012);e((0,.2765,.2665),(.0055,.0045,.005),.004)
    yo=(.0262,.291,.2135);e(yo,(.0085,.0085,.0100),.005,None,'-')
    if ec:u=np.array((.28,1,-.10));v=np.array((.9,-.2,.35));p=np.array((.020,.312,.186));q=u/np.linalg.norm(u);lo=.052
    else:u=np.array((.26,1,-.52));v=np.array((.93,-.1,.30));p=np.array((.015,.312,.178));q=u/np.linalg.norm(u);lo=.118
    w=np.cross(u,v);w=w/np.linalg.norm(w)*np.sign(w[2]);la=.015 if ec else .0190;c(p,p+q*.02,.0115,.0110,.012);e(p+q*(lo*.55),(lo*.55,la,.0068),.008,(u,v));e(p+q*(lo*.60)+w*.0072,(lo*.44,la*.68,.0055),.004,(u,v),'-')
    if ec:c(p+q*lo*1.0,p+q*lo*1.65,.0070,.0012,.006)
    e((.036,.180,.082),(.050,.034,.018),.02,((0,1,-.2),z));c((.036,.148,.078),(.030,.085,.095),.0195,.0110,.018);c((.030,.085,.095),(.029,.025,.098),.0105,.0092,.01);e((.029,.0105,.112),(.0112,.0105,.021),.01)
    e((.044,.152,-.085),(.070,.062,.026),.025,((0,1,.4),z));c((.053,.105,-.048),(.046,.062,-.152),.027,.0125,.02,.8);c((.046,.061,-.155),(.044,.015,-.078),.0115,.0120,.01);e((.044,.0110,-.055),(.0122,.0110,.030),.01)
    J=dict(bassin=(0,.205,-.110),ech=(0,.210,-.045),tho=(0,.200,.035),cou1=(0,.200,.110),cou2=(0,.230,.142),tete=(0,.268,.172),nez=(0,.272,.262),ore=p,oreb=p+q*lo*1.1,que1=(0,.215,-.18),que2=(0,.222,-.205),queb=(0,.225,-.225),AV=[(.026,.235,.062),(.036,.155,.112),(.034,.140,.068),(.030,.085,.096),(.029,.025,.097),(.029,.002,.130)],AR=[(.042,.190,-.100),(.055,.100,-.045),(.046,.062,-.157),(.044,.016,-.080),(.044,.003,-.028)])
    if ec:
        l=courbe([(0,.19,-.185),(0,.20,-.27),(0,.27,-.335),(0,.37,-.335),(0,.450,-.375),(0,.480,-.450)],11)*s;r=np.interp(np.linspace(0,1,11),[0,.15,.5,.8,1],[.016,.034,.046,.030,.004])*s
        for i in range(10):C.cone(l[i],l[i+1],r[i],r[i+1],.02*s,.62)
        C.bruit(lambda x,y,z:st(-.115,-.14,z)*.010*(vn(np.stack([x*160,y*60,z*60],1).astype(F))-.5));J['que1']=(0,.195,-.19);J['que2']=(0,.27,-.335);J['queb']=(0,.45,-.38)
    else:e((0,.222,-.205),(.022,.027,.026),.012)
    J={a:[S(x) for x in b] if a in('AV','AR') else S(b) for a,b in J.items()}
    def f(P,N,pt):
        K=Peint(P,N,'#6e3f26' if ec else '#e4e2dc');f=K.f;x,y,z=K.x/s,K.y/s,K.z/s;t=st(.235,.26,y)*st(.15,.175,z);qe=st(-.185,-.21,z) if ec else 0*x
        if ec:f(st(.155,.13,y)*st(.050,.03,x)*(1-qe)*st(.085,.11,y),'#e0d6c6');f(t*st(.268,.256,y),'#ddd2c1');f(st(.10,.17,z)*st(.22,.18,y)*st(.032,.018,x),'#e0d6c6');f(qe*.45,'#4e2a1a');f(st(.325,.35,y)*st(.1,.14,z)*.7,'#3a2017');f(st(.05,.02,y)*.3,'#8a5230')
        else:f(st(.18,.24,y)*(fbm(P*30)-.35)*.55,'#b9b4aa');f(t*st(.245,.26,z)*.25,'#a79c8e')
        lo_=.312+q[1]*lo;f(st(lo_*(.93),lo_*.97,y)*(not ec),'#171311');f(t*st(.0,.4,N[:,2])*st(.315,.33,y)*.45,'#c9ab9a' if not ec else '#7a5540');f(K.boule(np.array(yo)*s,.0135*s)*1.,'#1b120d' if ec else '#4a3a2e');f(st(.264,.268,z)*t,'#5a4238');f(pt==1,'#0c0705')
        D=sens(P,len(P),(0,-.3,-1));D=np.where((y<.11)[:,None],np.array([0,-1,-.2],F),D)
        if ec:D=np.where((qe>.5)[:,None],np.stack([P[:,0]*25,0*x+.35,-.6+0*x],1).astype(F),D)
        return K.fini(D,.0016 if not ec else .0013,(.020 if not ec else .014)*np.where(t>.5,.5,1),pt>0,.62 if not ec else 1.)
    oeil=(np.array(yo)*s,.0096*s);L=dict(s=.24*s,broute=dict(c1=.75,c2=.35,t=.25,dy=-.06),pg=(0,.50,.06,.60),vg=12.,dos=2.6,queg=.1 if ec else 0,ore=1.6 if not ec else .3,cou=.7,fl=(40,10),leve=30)
    if ec:
        def assis(os_,mange):
            R=[]
            for i in range(60):
                t=i/60;m=math.sin(2*PI*8*t);r=0 if mange else bosse((t-.1)/.35,1,.35)-bosse((t-.6)/.3,1,.35);R.append(os_.pose(dict(tang=-.62,dy=-.030,dz=.004,ech=-.10,tho=.06,cou1=.38,cou2=.20,tete=.32+.05*m*mange,lac_cou1=.3*r,lac_tete=.35*r,que=.55,AVG=('libre',-.2,-.75,-1.05+.10*m*mange,-.2,.4),AVD=('libre',-.2,-.75,-1.05+.10*m*mange,-.2,.4))))
            return R
        L['brf']=lambda o:assis(o,1);L['guf']=lambda o:assis(o,0)
    return C,J,[],oeil,f,L
# ---------- marmotte ----------
def marmotte():
    C=Corps((0,-.008,-.46),(.17,.33,.36),.0024);e=C.ell;c=C.cone;z=(0,0,1);k=.04
    e((0,.135,-.115),(.098,.092,.125),k);e((0,.140,.010),(.092,.088,.140),k);e((0,.145,.110),(.072,.074,.085),k);c((0,.155,.140),(0,.190,.205),.064,.054,.04);e((0,.203,.225),(.046,.042,.055),.02);e((0,.192,.268),(.031,.028,.034),.02);e((.028,.186,.232),(.026,.027,.034),.02);e((0,.2025,.2995),(.0095,.0070,.006),.005);e((.0415,.2150,.2450),(.0085,.0080,.0095),.004,mode='-')
    u=np.array((.6,.8,-.15));v=np.array((0,.2,1.));p=np.array((.038,.232,.200));c(p,p+u*.008,.010,.010,.010);e(p+u*.010,(.013,.012,.0055),.006,(u,v))
    e((.062,.120,.100),(.055,.040,.030),.03,((0,1,-.2),z));c((.066,.100,.100),(.060,.045,.112),.027,.0165,.02);c((.060,.045,.112),(.058,.018,.118),.0160,.0145,.01);e((.058,.012,.135),(.017,.012,.026),.01)
    e((.074,.110,-.120),(.060,.062,.036),.03,((0,1,.3),z));c((.078,.075,-.095),(.068,.040,-.165),.032,.0165,.02);c((.068,.038,-.165),(.066,.014,-.120),.0150,.0145,.01);e((.066,.012,-.100),(.017,.012,.032),.01)
    c((0,.120,-.215),(0,.100,-.31),.028,.030,.03);c((0,.100,-.31),(0,.085,-.405),.030,.012,.02)
    J=dict(bassin=(0,.150,-.115),ech=(0,.155,-.040),tho=(0,.150,.040),cou1=(0,.155,.125),cou2=(0,.172,.160),tete=(0,.190,.195),nez=(0,.198,.295),ore=p,oreb=p+u*.022,que1=(0,.125,-.21),que2=(0,.100,-.31),queb=(0,.085,-.40),AV=[(.045,.180,.080),(.066,.120,.130),(.066,.098,.085),(.060,.045,.112),(.058,.018,.117),(.058,.002,.158)],AR=[(.060,.150,-.110),(.080,.078,-.075),(.068,.040,-.168),(.066,.016,-.122),(.066,.002,-.072)])
    def f(P,N,pt):
        K=Peint(P,N,'#7a6650');f,x,y,z=K.f,K.x,K.y,K.z;t=st(.16,.185,y)*st(.185,.215,z);f(st(.17,.21,y)*(1-t)*.6,'#5a4c3e');f(st(.10,.06,y)*.55,'#96724a');f(t*st(.205,.225,y)*.8,'#3b322b');f(t*st(.262,.275,z)*.75,'#b9ab97');f(st(-.35,-.39,z),'#231b16');f(K.boule((.0400,.2150,.2450),.0125),'#15100c');f(st(.296,.299,z)*t,'#1a1411');f(st(.022,.012,y)*.6,'#3a2c20');f(pt==1,'#0a0605');D=sens(P,len(P),(0,-.3,-1));D=np.where((y<.07)[:,None],np.array([0,-1,-.2],F),D);return K.fini(D,.0021,np.where(t>.5,.010,.028),(pt>0)|(z>.297))
    def debout(os_):
        R=[]
        for i in range(60):t=i/60;r=bosse((t-.08)/.34,1,.3)-bosse((t-.56)/.34,1,.3);R.append(os_.pose(dict(tang=-1.18,dy=-.030,dz=-.012,ech=-.05,tho=.02+.01*math.sin(4*PI*t),cou1=.28,cou2=.32,tete=.50,rou_cou1=.0,lac_cou2=.45*r,lac_tete=.45*r,que=.95,AVG=('libre',.0,.62,-.25,.35,.5),AVD=('libre',.0,.62,-.25,.35,.5))))
        return R
    return C,J,[],((.0372,.2150,.2450),.0088),f,dict(s=.17,broute=dict(c1=.45,c2=.35,t=.15,dy=-.03),vg=7.,dos=1.4,queg=.0,cou=.5,guf=debout,fl=(40,8),leve=28)
# ---------- papillon : ailes claires, teintées dans le jeu ----------
def papillon(S):
    import oiseaux as o;G=o.Piece(3);J=['corps','humG','humD'];P,Q=tube(np.array([(0,0,-.013),(0,.0005,-.004),(0,.0008,.005),(0,.0005,.010)]),[.0008,.0013,.0018,.0010],6);G.aj(P,Q,(0,0,0,1),0,(1,0,0))
    for s in(1,-1):
        P,Q=tube(np.array([(.0004*s,.001,.010),(.003*s,.004,.017),(.005*s,.0055,.021)]),[.0002,.00016,.0003],4);G.aj(P,Q,(0,0,0,1),0,(1,0,0))
        for C,b,k in(([(.0,.004),(.007,.012),(.016,.0175),(.0225,.0185),(.0235,.014),(.021,.005),(.018,-.002),(.009,-.003)],(.001,.002),1),([(.0,.001),(.010,-.001),(.0175,-.004),(.0185,-.010),(.015,-.0165),(.009,-.0185),(.004,-.013),(.001,-.006)],(.001,-.002),2)):
            c=courbe(C+[C[0]],28)[:-1];m=np.mean(c,0);R=[];A=[];Q=[]
            for r in(0,.35,.7,1.):
                for j,p in enumerate(c):x=b[0]+(p[0]-b[0])*r;z=b[1]+(p[1]-b[1])*r;R.append((x*s,.0012+.0004*(2-k)+.0012*math.sin(x*160),z));A.append((r,j/27,k,1))
            n=len(c)
            for a in range(3):
                for j in range(n-1):q=(a*n+j,a*n+j+1,(a+1)*n+j+1,(a+1)*n+j);Q.append(q if s<0 else q[::-1])
            G.aj(R,Q,A,k,(0,1,0) if s>0 else (0,0,1))
    P,Q,A,K,W=G.fin();ob=objet('papillon',P,Q);deplie(ob,.01);N=np.tile(np.array([0,1,0],F),(len(P),1));N[K==0]=P[K==0]-(0,.0005,0);N[K==0]/=np.linalg.norm(N[K==0],axis=1,keepdims=True);R=o.raster(ob,256,np.c_[P,A,K].astype(F));vi=np.isnan(R[...,0]);q=R[~vi];r,v,k=q[:,3],q[:,4],np.round(q[:,7]);C=np.tile(np.array([.92,.92,.90],F),(len(q),1));f=lambda m,c:C.__setitem__(slice(None),mel(C,hexa(c),np.clip(m,0,1)[:,None]));ne=np.minimum.reduce([np.abs((v*9)%1-.5)]);f((k>0)*st(.06,.02,ne)*st(.1,.25,r)*st(.95,.6,r)*.55,'#3a3128');f((k==1)*st(.80,.92,r+.12*st(.25,.5,v)*st(.62,.45,v)),'#1f1915');f((k==2)*st(.88,.97,r),'#2a231c');f((k==1)*st(.05,.035,np.hypot(np.abs(q[:,0])-.0145,q[:,2]-.008)*10),'#1f1915');f((k>0)*st(.25,.05,r)*.7,'#5a5042');f(k==0,'#2a221b');I=np.zeros((256,256,3),F);I[~vi]=C;im=image('papillon',etale(I,vi,4),S+'/papillon.png');mt=matiere('papillon',im,None,.9)
    os_=o.OsO.__new__(o.OsO);os_.N=J;os_.i={n:i for i,n in enumerate(J)};os_.P=[-1,0,0];os_.H=np.array([(0,0,0),(.0008,.0012,0),(-.0008,.0012,0)]);os_.T=np.array([(0,0,.01),(.02,.0012,0),(-.02,.0012,0)]);cy=[]
    for i in range(16):a=.35+1.02*math.cos(2*PI*i/16);cy.append(os_.pose({'corps':Rx(-.12),'humG':Rz(a),'humD':Rz(-a)},None,(0,-.004*math.cos(2*PI*i/16),0)))
    re=[os_.pose({'humG':Rz(1.25-.5*math.sin(2*PI*i/20)**8),'humD':Rz(-1.25+.5*math.sin(2*PI*i/20)**8)}) for i in range(20)];CL=[('bat',cy,.11),('plane',re,3.)];arm=armature(os_,'papillon')
    for i,x in enumerate(J):
        g=ob.vertex_groups.new(name=x)
        for v in np.nonzero(W[:,i]>0)[0]:g.add([int(v)],1.,'REPLACE')
    ob.data.materials.append(mt);ob.data.calc_loop_triangles();li=np.array([l for t in ob.data.loop_triangles for l in t.loops]);iv=np.array([ob.data.loops[l].vertex_index for l in li]);U=np.array([tuple(ob.data.uv_layers[0].data[l].uv) for l in li]);ki=np.zeros((len(P),4),int);ki[:,0]=np.argmax(W,1);qi=np.zeros((len(P),4),int);qi[:,0]=255;Z={'os':np.array(J),'parent':np.array(os_.P),'H':os_.H}
    for k in range(3):Z.update({f'P{k}':P[iv],f'N{k}':N[iv],f'U{k}':U,f'K{k}':ki[iv],f'W{k}':qi[iv],f'M{k}':0*iv})
    Z['clips']=np.array([c[0] for c in CL]);Z['nb']=np.array([len(c[1]) for c in CL]);Z['duree']=np.array([c[2] for c in CL]);Z['R']=np.concatenate([[r for r,_ in c[1]] for c in CL]);Z['Pp']=np.concatenate([[p for _,p in c[1]] for c in CL]);np.savez_compressed(S+'/papillon.npz',**Z)
    for c in CL:anime(arm,os_,c[0],c[1],30,c[2])
    ob.parent=arm;m=ob.modifiers.new('squelette','ARMATURE');m.object=arm;return [ob],arm
if __name__=='__main__':
    A=sys.argv[sys.argv.index('--')+1:];S=A[0]
    for n in [a for a in A[1:] if a!='v']:
        table_rase()
        if n=='papillon':O,arm=papillon(S);sauve(None,S,n,O,arm);print('papillon 1 s');continue
        if n in ONG:
            C,J,ex,y,m=ongule(n);f=p_ongule(n,m);L=dict(AL[n],s=1.03*ONG[n]['jl']/1.03);tr=(8000,2200,560)
        else:C,J,ex,y,f,L=dict(renard=renard,lievre=lievre,ecureuil=lambda:lievre(True),marmotte=marmotte)[n]();tr=(6000,1500,420)
        O,arm,os_,CL=fabrique(n,C,ex,f,J,lambda o:allures(o,L['s'],L),tr,1024 if n in ONG else 512,S,y)
        if 'v' not in A:sauve(None,S,n,O,arm);continue
        for k in range(1):
            h=float(os_.H[os_.i['bassin']][1]);t=os_.H[os_.i['tete']];pose_blender(arm,'guet',30);lg=float(os_.J['nez'][2]-os_.J['que2'][2]);d=max(h*4.3,lg*2.6);h=max(h,lg*.5) if n=='marmotte' else h;pose_blender(arm,'marche' if n=='marmotte' else 'guet',1);studio(S+f'/{n}_repos',[(1.57,d,.2*h,50),(.8,lg*1.25,.05*lg,50,tuple(t)),(2.5,d,.6*h,50)],(0,h*.8,.0),480,380);planche_poses(S,n,arm,[('broute',(20,)),('guet',(45,)),('marche',(6,)),('trot',(5,)),('galop',(1 if n not in('lievre','ecureuil') else 2,))],(0,h*.85,.03),d*1.05,1.3,380,300)
