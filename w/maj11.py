import os,re
os.chdir('/home/claude/w')
def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
fix="""
def _deplie(uv): # altitudes repliées au passage d'un multiple de 50 m
    uv=np.array(uv,float)
    for k in(0,1):
        if np.ptp(uv[:,k])>25:uv[:,k]=np.where(uv[:,k]<25,uv[:,k]+50,uv[:,k])
    return uv
"""
for f in('orient.py','orient2.py'):
    ed(f,[("def oriente(",fix+"def oriente("),("return [(P[::-1].copy(),m,t,uv[::-1].copy(),d) if x else (P,m,t,uv,d)","return [(P[::-1].copy(),m,t,(uv if m==12 else _deplie(uv))[::-1].copy(),d) if x else (P,m,t,uv if m==12 else _deplie(uv),d)")])
ed('orient2.py',[("if Q[i][1]==17 and n[1]<0","if Q[i][1]==12 and (n[1]<0 or l<1e-9 and np.cross(P[2]-P[0],P[3]-P[0])[1]<0):F[i]=True\n                if Q[i][1]==17 and n[1]<0")])
ed('place.py',[
 ("exec(open('/home/claude/w/place_b.py').read())","""def creux(f,a,b,c,e,d,t=(.10,.09,.08)): # intérieur sombre fermé
    p=f.p;quad(p(a,c,d),p(b,c,d),p(b,e,d),p(a,e,d),IN,t,3);quad(p(a,c,0),p(a,c,d),p(a,e,d),p(a,e,0),IN,t,3);quad(p(b,c,d),p(b,c,0),p(b,e,0),p(b,e,d),IN,t,3);quad(p(a,c,0),p(b,c,0),p(b,c,d),p(a,c,d),CO,(.42,.39,.35),4);quad(p(a,e,d),p(b,e,d),p(b,e,0),p(a,e,0),IN,t,3)
exec(open('/home/claude/w/place_b.py').read())"""),
 ("beam([c[0],ys_(*c)+.0,c[1]],[e[0],ys_(*e)+.0,e[1]],.24,.15,(0,1,0),CO,tuple(q*(.92+.16*rng.random()) for q in h('#aaa291')),12)","kb=.90+.16*rng.random();beam([c[0],ys_(*c)-.02,c[1]],[e[0],ys_(*e)-.02,e[1]],.22,.15,(0,1,0),CO,tuple(q*kb for q in h('#a5a097')),12)"),
 ("if __name__=='__main__':","""def _teinte(m,t): # bois moins rouges, pierres plus grises, comme sur les photos
    g=.3*t[0]+.59*t[1]+.11*t[2]
    if m in(WO,WW):return tuple(g+(c-g)*.66 for c in t)
    if m in(BL,RU):return tuple((g+(c-g)*.62)*.90 for c in t)
    return t
Q[:]=[(P,m,_teinte(m,t),uv,d) for P,m,t,uv,d in Q]
if __name__=='__main__':""")])
ed('place_b.py',[
 ("fond(A,6.05,7.95,1553.2,1555.2,-2.6)","creux(A,6.05,7.95,1553.2,1555.18,-3.5)"),
 ("fond(G,*x,-1.4,(.10,.08,.07))","creux(G,*x,-1.6)"),
 ("h('#75452f')","h('#5f3f2c')"),("h('#6b402c')","h('#5a3d2b')"),
 ("fond(S1,.2,2.2,1552.2,1552.9,-1.4)","fond(S1,.2,2.2,1552.2,1552.9,-.95,(.22,.22,.21))")])
open('place_b.py','a').write(r'''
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
''')
ed('place_m.py',[("quad(np.array(a[k+1])+[0,0,.004],np.array(b_[k+1])+[0,0,.004],np.array(b_[k])+[0,0,.004],np.array(a[k])+[0,0,.004],ME,h('#8b9193'),4)","pass"),
 ("h('#7c4a42')","h('#6b4d46')"),("panneau(1602.6,-997.4,2.6,40,'sens')","panneau(1602.6,-997.4,2.6,40,'dos')"),
 ("def arbre(x,z,H,r0,n=8,lv=2,t=gr1,feu=0): # feuillu nu\n    y=ys_(x,z)","def arbre(x,z,H,r0,n=8,lv=2,t=gr1,feu=0,y=None): # feuillu nu\n    y=y or ys_(x,z)"),
 ("arbre(1599.0,-1012.6,3.6,.09,5)","_q=V.p(4.1,0,-.9);arbre(_q[0],_q[2],2.9,.085,7,y=1554.8)"),
 ("TR=[","TR=[tuple(.93*(.35*c[0]*.3+.35*c[1]*.59+.35*c[2]*.11)+.60*q for q in c) for c in [") ,("h('#a58f78')]","h('#a58f78')]]")])
s=open('place_m.py').read()
s=s.replace("TR=[tuple(.93*(.35*c[0]*.3+.35*c[1]*.59+.35*c[2]*.11)+.60*q for q in c)","TR=[tuple(.36*(c[0]*.3+c[1]*.59+c[2]*.11)+.58*q for q in c)")
s+='''
# texte du panneau de parking
G2=dict(E=((.6,0,0,0),(0,0,0,1),(0,1,.6,1),(0,.5,.5,.5)),N=GLY['N'],T=GLY['T'],R=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5),(.25,.5,.65,0)),P=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5)),A=GLY['A'],K=((0,0,0,1),(.6,1,0,.45),(.15,.6,.65,0)),I=GLY['I'],G=((.65,1,0,1),(0,1,0,0),(0,0,.65,0),(.65,0,.65,.5),(.65,.5,.35,.5)));GLY.update(G2)
'''
s=s.replace("box(f,-.28,.46,c-.60,c-.54,.045,.047,ME,h('#3a3f45'),30,'b')","0")
open('place_m.py','w').write(s)
p=open('place.py').read();p=p.replace("box(f,-.28,.46,c-.60,c-.54,.045,.047,ME,h('#3a3f45'),30,'b')","ecrit(f,'P',-.52,c-.65,.15,.05,h('#ecebe6'),e=.03);ecrit(f,'ENTREEPARKING',-.30,c-.61,.075,.047,h('#2c3036'),e=.011)")
p=p.replace("exec(open('/home/claude/w/place_b.py').read())","GLY_=dict(E=((.6,0,0,0),(0,0,0,1),(0,1,.6,1),(0,.5,.5,.5)),R=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5),(.25,.5,.65,0)),P=((0,0,0,1),(0,1,.6,1),(.6,1,.6,.5),(.6,.5,0,.5)),K=((0,0,0,1),(.6,1,0,.45),(.15,.6,.65,0)),G=((.65,1,0,1),(0,1,0,0),(0,0,.65,0),(.65,0,.65,.5),(.65,.5,.35,.5)))\nexec(open('/home/claude/w/place_b.py').read());GLY.update(GLY_)",1);open('place.py','w').write(p)
s=open('place_m.py').read();s=s[:s.index("\n# texte du panneau de parking")];open('place_m.py','w').write(s)
ed('solp.py',[("pel=sx(.60,.72,","pel=sx(.63,.80,"),("orn(dn,(1.5,3.1,4.7,6.2),.36,1)","orn(dn,(1.1,1.7,2.9,3.5,4.6,5.3,6.3,7.),.17,1)"),("orn(ds,(1.6,3.2,5.0,6.6),.38,2)","orn(ds,(1.2,1.8,3.1,3.7,5.0,5.6,7.,8.2),.17,2)"),
 ("*sx(.72,.50,n3*.45+n4*.35+n2*.2)","*(.35+.65*sx(.80,.55,n3*.35+n4*.45+n2*.2))"),(".05+.75*sx(.55,.05,dr)",".0+.8*sx(.42,.0,dr)")])
ed('launes.py',[("124,2518,75,1816,","124,2518,75,1816,2607,"),("for k_ in(2507,):","for k_ in(206,):out[k_]['m']=[['W','#75685a',0.0]] # vieille cabane de bois grisé\nfor k_ in(2507,):")])
ed('patch7.py',[("2518,75,1816].includes","2518,75,1816,2607].includes")])
ed('v8/zoneq.js',[("[1591,-1022.6,6.5]","[1591,-1022.6,6.5],[1546.5,-1031,7.5]")])
ed('v8/paire.js',[("vec3 sna=mix(vec3(.90,.90,.905)","{float l=dot(a,vec3(.35,.45,.2));a=mix(a,mix(vec3(l),a,.42)*1.05,ne);}vec3 sna=mix(vec3(.90,.90,.905)"),
 ("vec2 gs=(sg.gb*2.-1.)*1.3+(s2.gb*2.-1.)*1.2+(n2.rg-.5)*1.3+(n1.gb-.5)*.8+(n3.rg-.5)*.4*fw","vec2 gs=((sg.gb*2.-1.)*.75+(s2.gb*2.-1.)*.9+(n2.rg-.5)*.7+(n1.gb-.5)*.8+(n3.rg-.5)*.2*fw)*(.35+.65*fm)"),
 ("mix(vec3(.150,.105,.062),vec3(.215,.180,.088),smoothstep(.38,.62,n2.g*.6+n1.r*.4))*mix(vec3(1.),t2,.8)","mix(vec3(.125,.095,.066),vec3(.170,.142,.092),smoothstep(.38,.62,n2.g*.6+n1.r*.4))*mix(vec3(1.),t2,.8)"),
 ("al=vec3(1.05,1.05,1.05)*(.93+.12*b1)","{float l=dot(a,vec3(.35,.45,.2));a=mix(vec3(l),a,.5)*1.04;}al=vec3(1.05,1.05,1.05)*(.93+.12*b1)")])
