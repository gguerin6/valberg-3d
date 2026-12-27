def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:60]);s=s.replace(a,b)
    open(f,'w').write(s)
ed('cour.py',[("Yg=np.where(X<1499,Yb,Yg)","_w=sx(1499.7,1498.3,X);Yg=Yb*_w+Yg*(1-_w)"),
 ("rouil=np.maximum.reduce([poly([(985,905),(1040,905),(1050,925),(1000,935)]),poly([(1130,900),(1180,905),(1190,925),(1130,940)]),.8*poly([(725,878),(775,878),(770,890),(730,892)]),.7*poly([(430,905),(510,890),(480,960),(390,975)])])","rouil=np.maximum.reduce([poly([(985,905),(1040,905),(1050,925),(1000,935)],mou=9),poly([(1130,900),(1180,905),(1190,925),(1130,940)],mou=11),.8*poly([(725,878),(775,878),(770,890),(730,892)],mou=5),.7*poly([(430,905),(510,890),(480,960),(390,975)],mou=12)])*sx(.35,.62,n(14,12)*.6+n(6,13)*.4)*1.25")])
ed('veg.py',[("(.10*b2[j,i]+.055*b3[j,i])","(.15*b2[j,i]+.12*b3[j,i])"),("quad(e+dv*.003,V_[k],V_[(k+1)%8],V_[(k+2)%8],WW,h('#d9925f'),40)","quad(e+dv*.003,V_[(k+2)%8],V_[(k+1)%8],V_[k],WW,h('#d59a68'),40)"),("bf=h('#3a2a22')","bf=h('#5f4535')"),("br=h('#5b3324')","br=h('#6b4230')")])
s=open('veg.py').read();s+="""# derrière la terrasse : bâche vert sombre et arbuste nu (vue de rue)
rng=np.random.default_rng(23)
bk=T;box(bk,.4,5.0,1553.06,1553.95,-6.9,-6.2,PL,h('#3d4a42'),16);box(bk,.3,5.1,1553.95,1554.0,-7.0,-6.1,PL,h('#46534a'),16)
for _ in range(9):q=T.p(1.6+rng.normal(0,.12),0,-5.6);tige([q[0],1553.05,q[2]],rng.random()*6.28,abs(rng.normal(.35,.15)),2.2*(.7+.4*rng.random()),.014,2,h('#5f5348'))
"""
open('veg.py','w').write(s)
ed('maj1.py',[("#d2b684","#cbb591"),("#a07055","#b07f62"),("#8f6a52","#a87a60"),("#a06f56","#b07c66"),("#a17057","#b17d67")])
s=open('maj1.py').read();s=s.replace("""for a,b in (("SHA=h""","""for a,b in (("stA=h('#bdb09a')","stA=h('#b4a999')"),("SHA=h""");open('maj1.py','w').write(s)
e=open('emballe.py').read()
if 'auréoles' not in e:
    e=e.replace("from cour import masques\n","""from cour import masques,gx,gz
# auréoles noires sous le pied des blocs de neige : comblées avec la lumière voisine
_h,_w=g.shape;ZZ=gz[0]+(np.arange(_h)+.5)/_h*(gz[-1]-gz[0]);tr=(ga.sum(2)<.17)&(ZZ[:,None]>-1010.0)&~((gx[0]+(np.arange(_w)+.5)/_w*(gx[-1]-gx[0])<1498.9)[None]&(ZZ[:,None]<-1006.9));tr=cv2.dilate(tr.astype(np.uint8),np.ones((13,13)))>0;ok=(~tr).astype(np.float32);bl=lambda q,s_:cv2.GaussianBlur(q*(ok if q.ndim==2 else ok[...,None]),(0,0),s_)/((lambda d:d if q.ndim==2 else d[...,None])(cv2.GaussianBlur(ok,(0,0),s_)+1e-4));g=np.where(tr,bl(g.astype(np.float32),22),g);ga=np.where(tr[...,None],bl(ga,22),ga)
""");open('emballe.py','w').write(e)
ed('v8/paire.js',[("mix(.66,1.10,smoothstep(-1.,1.,sin(vT.x*82.13)))","mix(.56,1.12,smoothstep(-1.,1.,sin(vT.x*82.13)))"),("c2=crack(wp/.27+7.);float C=(1.-smoothstep(.02,.10,c2))*fend;","c2=crack(wp/.36+7.);float C=(1.-smoothstep(.01,.13,c2))*fend;"),("vec3(.060,.052,.042),C*fw*.9)","vec3(.075,.062,.05),C*fw*.8)"),
 ("crack(p/.034+3.);vec2 id=hh(floor(p/.034));al=mix(al,mix(vec3(.16,.14,.115),vec3(.36,.34,.31),id.x)*(.55+.6*smoothstep(.0,.35,cel)),grav)","crack(p/.047+3.);float id=n3.r*.6+n2.b*.4;al=mix(al,mix(vec3(.10,.085,.068),vec3(.30,.28,.25),smoothstep(.35,.7,id))*(.72+.36*smoothstep(.0,.5,cel)),grav)"),
 ("te=mix(te,vec3(.115,.135,.045)*t2","te=mix(vec3(dot(te,vec3(.33))),te,.72)*vec3(1.05,.94,.85);te=mix(te,vec3(.10,.115,.052)*mix(vec3(1.),t2,.6)"),
 ("vec3(1.55,1.45,1.34),vec3(1.5)","vec3(1.55,1.45,1.34),vec3(1.15)")])
