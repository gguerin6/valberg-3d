v=open('veg.py').read()
def R(a,b,n=1):
    global v;assert a in v,a[:60];v=v.replace(a,b,n)
R("tuple(c*(1+rng.normal(0,.07)) for c in t),1.4 if","tuple(c*kk for c in t),1.4 if")
R("dr=rng.normal(0,.05,3)\n","dr=rng.normal(0,.05,3);kk=1+rng.normal(0,.12)\n")
R("d=d+rng.normal(0,.085,3)+dr*.5+[0,.035,0]","d=d+rng.normal(0,cb,3)+dr*.5+[0,.05,0]")
R("def tige(p,az,inc,L,r0,lv,t,feu=0,m=BK):","def tige(p,az,inc,L,r0,lv,t,feu=0,m=BK,cb=.13):")
R("n=max(3,int(L/.28))","n=max(3,int(L/.21))")
R("*(1-.35*i/n),max(.0022,r[i]*.55),lv-1,t,feu,m)","*(1-.35*i/n),max(.0022,r[i]*.55),lv-1,t,feu,m,cb*1.15)")
R("feuille(P[rng.integers(1,n+1)]+rng.normal(0,.035,3),.026+.022*rng.random(),[h('#8d5f34'),h('#a37238'),h('#74492a'),h('#93803d')][rng.integers(4)])","feuille(P[rng.integers(max(1,n//2),n+1)]+rng.normal(0,.03,3),.017+.013*rng.random(),[h('#86623f'),h('#96703f'),h('#6e4c33'),h('#7d6a42')][rng.integers(4)])")
R("""quad(c-a*s,c-b*s*.62+[0,.004,0],c+a*s,c+b*s*.62,LF,tuple(q*(.8+.4*rng.random()) for q in col),1)""","""k=.75+.45*rng.random();cl=tuple(q*k for q in col);w=np.cross(a,b)*s*.35;quad(c-a*s,c-b*s*.55+a*s*.25+w,c+a*s*1.1,c,LF,cl,1);quad(c-a*s,c,c+a*s*1.1,c+b*s*.55+a*s*.2+w,LF,cl,1)""")
R("gris=h('#8d8272');clair=h('#a08b70')","gris=h('#8a7f70');clair=h('#968571')")
R("cepee(3.24,4.30,8,3.5,(1,.7),gris,.030,2.2,.5,3,8);cepee(5.22,4.10,5,3.1,(1,.6),gris,.024,1.6,1.1,3,6)","cepee(3.24,4.30,10,3.3,(1.2,.7),gris,.027,1.6,.5,3,9);cepee(5.22,4.10,6,2.9,(1.1,.6),gris,.022,1.2,1.1,3,6)")
R("cepee(6.62,3.60,9,3.6,(2.2,2.4),clair,.024,.8,.3,2,0,.16,.22);cepee(6.75,2.75,8,3.0,(1.6,2.6),clair,.017,.6,2,2,0,.18,.26);cepee(6.55,1.95,5,2.1,(1.4,2),clair,.011,.5,1,2,0,.15,.4)","cepee(6.62,3.60,11,3.5,(2.2,2.4),clair,.020,.4,.3,2,0,.16,.22);cepee(6.75,2.75,11,2.8,(1.6,2.6),clair,.013,.35,2,2,0,.18,.28);cepee(6.60,1.95,9,1.9,(1.4,2.4),clair,.007,.4,1,1,0,.15,.42)")
R("[.082,.088,.078],9,BK,[h('#c0ab8c'),h('#ab9576'),h('#b8a488')]","[.076,.082,.070],10,BK,[h('#a59a86'),h('#938672'),h('#9d8f78')]")
v=v.replace("-.03+(-.05 if k<.05 else 0)","-.03+(-.02 if k<.05 else 0)")
open('veg.py','w').write(v)
s=open('maj1.py').read()
s=s.replace("h(t),o=i*3.7)","h(t),o=i*.0765*37)").replace("h('#cfc8b2'),o=43)","h('#cfc8b2'),o=.0765*500)")
import re
s=s.replace("h('#ddd6c0'),flat=True,o=31)","h('#d6cdb4'),flat=True,o=31)").replace("FB,t,dens,q)","PL if flat else FB,t,dens,q)")
s=re.sub(r",o=(50|60|64|70|80|90|95|100|110|120)\)",lambda m:",o=.0765*%d)"%(int(m[1])*13),s)
s=s.replace("open('paire.py','w').write(s)","""for a,b in (("SHA=h('#875943')","SHA=h('#a57e5c')"),("SB=h('#855642')","SB=h('#988068')"),("-.10,h('#9c5a3f'),.05)","-.10,h('#a47f68'),.05)"),("-.10,h('#a35c42'),.05)","-.10,h('#a57f68'),.05)"),("-.13,h('#9a5b40'),.13)","-.13,h('#916d56'),.10)"),("h('#a86a4a'),.09","h('#aa7d64'),.07"),("h('#b27a5c'),.10","h('#a8775c'),.08"),("-.13,h('#a4532f'),.42","-.13,h('#a85f3a'),.42"),("lam=h('#93603f')","lam=h('#7d5a42')"),("h('#8c4a2c')","h('#96582f')"),("h('#74412a'))","h('#6e4b2f'))"),("och=h('#cdb68c')","och=h('#d2b684')")):R(a,b)
s=s.replace("h('#b87a50')","h('#b87d55')")
R("c=th+(.006 if i%2 else 0)","c=th")
R("    for u in(ul,urr):q=[p(u","    for a,b in((ul,ur),(ur,urr)):quad(p(a,Y(a)-th+.02,d1-.03),p(b,Y(b)-th+.02,d1-.03),p(b,Y(b)-th+.02,d0),p(a,Y(a)-th+.02,d0),IN,(.08,.05,.035),3)\\n    for u in(ul,urr):q=[p(u")
R("GL,(.55,.6,.6),30);","IN,gv or (.60,.65,.63),40);");R("leaf=3,tr=.34,wm=None)","leaf=3,tr=.34,wm=None,gv=None)")
s=s.replace("h('#a47f68'),.05)","h('#a47f68'),.05,gv=(.26,.31,.34))").replace("h('#a57f68'),.05)","h('#a57f68'),.05,gv=(.24,.29,.32))").replace(".07,wm=WP)",".07,wm=WP,gv=(.46,.54,.58))").replace(".08,wm=WP)",".08,wm=WP,gv=(.42,.50,.55))")
R("p(b,y1,D[i+1]),p(a,y1,D[i]),IN,t,10)","p(b,y1,D[i+1]),p(a,y1,D[i]),IN,tuple(c*(.80+.16*math.sin(i*1.3+.6)+.07*math.sin(i*.45)) for c in t),10)")
open('paire.py','w').write(s)""")
open('maj1.py','w').write(s)
e=open('emballe.py').read()
if 'neige lissée' not in e:
    e=e.replace("enc=lambda a:(np.sqrt","""# neige lissée : lumière moyennée aux sommets communs
from collections import defaultdict
acc=defaultdict(list);NS=[i for i,q in enumerate(Q) if q[1]==12];kk=lambda p:tuple(np.round(p*500).astype(int));val={}
for i in NS:x,y,w,h=R[i];val[i]=(vis[y:y+h,x:x+w].mean(),A[y:y+h,x:x+w].mean((0,1)))
for i in NS:
    for p in Q[i][0]:acc[kk(p)].append(i)
med=np.median([val[i][1].sum() for i in NS])
V_={k:max((val[i] for i in l),key=lambda t:t[1].sum()) if min(val[i][1].sum() for i in l)<.45*med else (np.mean([val[i][0] for i in l]),np.mean([val[i][1] for i in l],0)) for k,l in acc.items()}
SNV={i:[V_[kk(p)] for p in Q[i][0]] for i in NS}
for i in NS:
    x,y,w,h=R[i]
    if w<2 or h<2:continue
    fx=((np.arange(w))/(w-1))[None,:];fy=((np.arange(h))/(h-1))[:,None];W=[(1-fx)*(1-fy),fx*(1-fy),fx*fy,(1-fx)*fy];vis[y:y+h,x:x+w]=sum(a*v[0] for a,v in zip(W,SNV[i]));A[y:y+h,x:x+w]=sum(a[...,None]*v[1] for a,v in zip(W,SNV[i]))
enc=lambda a:(np.sqrt""")
    e=e.replace("sl]=vis" ,"sl]=vis")
    open('emballe.py','w').write(e)
c=open('cuire.py').read()
c=c.replace("wh=np.array(wh);","wh=np.array([(max(2,a),max(2,b)) if q[1]==12 else (a,b) for (a,b),q in zip(wh,Q)]);") if "q[1]==12 else (a,b)" not in c else c
open('cuire.py','w').write(c)
j=open('v8/paire.js').read()
def J(a,b):
    global j;assert a in j,a[:60];j=j.replace(a,b)
J("M==15?4.:M==13?.8","M==15?1.75:M==13?.8")
J("vec3 a=texture2D(la,vL).rgb;a=a*a*1.6;","vec3 a=texture2D(la,vL).rgb;a=a*a*1.6*vec3(1.16,1.,.80);")
J("al*=.90+.20*w1;","al*=mix(.66,1.10,smoothstep(-1.,1.,sin(vT.x*82.13)))*vec3(1.,.985,.94);al*=.90+.20*w1;")
J("vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(fn.y<0.)fn=-fn;","a*=vec3(1.16,1.,.80);al*=mix(vec3(2.15,2.0,1.85),vec3(1.5),max(herbe,neige*.0));al=mix(al,sna*1.25,neige*ne2);vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(fn.y<0.)fn=-fn;")
J("al=vec3(.86,.875,.90)*(.93+.12*b1)","al=vec3(1.05,1.05,1.05)*(.93+.12*b1)")
open('v8/paire.js','w').write(j)
p=open('patch6.py').read()
if 'ciel de novembre' not in p:
    p+='''
_g=open('/home/claude/w/v8/gfx.js').read() # ciel de novembre, plus franc
_g=_g.replace("mix(vec3(.30,.47,.72),vec3(.034,.088,.255),1.-exp(-t*2.9))","mix(vec3(.215,.42,.80),vec3(.036,.125,.36),1.-exp(-t*2.4))").replace("vec3(.52,.64,.79),exp(-t*11.)*.75","vec3(.48,.64,.84),exp(-t*13.)*.7")
open('/home/claude/w/v8/gfx.js','w').write(_g)
'''
    open('patch6.py','w').write(p)
