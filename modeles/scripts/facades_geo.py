import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='volet_barres volet_lames fenetre porte_fenetre porte_entree porte_garage balcon_bois balcon_poteau balcon_fer console_bois cheminee_pierre cheminee_enduite conduit_inox fenetre_toit arret_neige gouttiere descente parabole lanterne tas_bois'.split()
services={8,*range(10,19)}
N=2048
HONEY,GREY,BROWN,BARK,PALE,AGED,END,SOIL,IRON,STEEL,BLACK,IVORY,ROOF,CEMENT=range(14)
RED,YELLOW,SHELL,LID,TINT=0,2,3,4,5
def tile(c):
    if c<6:return (72,340*c+17,1464,340*c+323)
    i=c-6;x=1536+(i%2)*256;y=(i//2)*512
    return (x+13,y+26,x+243,y+486)
def add(p):
    V.append(tuple(p));return len(V)-1
def face(ids,c,uv=None,sm=False):
    if uv is None:
        uv=[(.5+.47*cos(2*pi*i/len(ids)),.5+.47*sin(2*pi*i/len(ids))) for i in range(len(ids))]
    x,y,a,b=tile(c)
    F.append(list(ids));UV.extend([(x+u*(a-x),y+v*(b-y)) for u,v in uv]);SM.append(sm)
def band(a,b,c,sm=False,lo=0,hi=1,closed=True):
    n=len(a)
    for i in range(n if closed else n-1):
        j=(i+1)%n;u=i/n;v=(i+1)/n
        face([a[i],a[j],b[j],b[i]],c,[(u,lo),(v,lo),(v,hi),(u,hi)],sm)
def basis(axis):
    z=Vec(axis).normalized();x=Vec((0,1,0)) if abs(z.x)>.8 else Vec((1,0,0))
    y=z.cross(x).normalized();return y.cross(z),y,z
def lathe(p,d,prof,n,col,sm=True,caps=True,loop=False,phase=0):
    x,y,z=basis(d);p=Vec(p)
    rows=[[add(p+z*h+r*(x*cos(2*pi*j/n+phase)+y*sin(2*pi*j/n+phase))) for j in range(n)] for h,r in prof]
    dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(prof,axis=0),axis=1))]
    dist/=dist[-1]+1e-12
    def code(i):return col[i%len(col)] if type(col)==list else col
    for i in range(len(rows)-1):
        a,b=prof[i];h,r=prof[i+1]
        band(rows[i],rows[i+1],code(i),sm and abs(h-a)>abs(r-b)*.47,dist[i],dist[i+1])
    if loop:band(rows[-1],rows[0],code(-1))
    elif caps:
        face(rows[0][::-1],code(0));face(rows[-1],code(-1))
def rod(a,b,r,n,c,r2=None):
    v=Vec(b)-Vec(a)
    lathe(a,v,[(0,r),(v.length,r if r2 is None else r2)],n,c)
def vertical(x,y,prof,n,c,**kw):lathe((x,y,0),(0,0,1),prof,n,c,**kw)

# profiles with local longitudinal UVs. Module ends share identical UV boundaries.
dims=[(.081,.5,1.2),(.064,.5,1.2),(.172,1,1.2),(.134,1.4,2.1),(.159,1,2.1),(.118,2.4,2.1),(.115,1,1),(.12,.12,1),(.068,1,1),(.8,.14,.7),(.64,.7,1.4),(.56,.6,1.3),(.326,.326,1.2),(1.2,.8,.123),(.24,1,.268),(.174,1,.108),(.127,.12,1),(.69,.75,.813),(.33,.216,.51),(.46,2,1.3)]
def make(i,lev):
    global V,F,UV,SM,rng,idx,k,W,H,D,b
    idx=i;k=lev;rng=random.Random(920+i);V=[];F=[];UV=[];SM=[]
    D,W,H=dims[i];b=W/2
    globals()["shutter louvres window window door garage balcony pillar balcony bracket chimney chimney pipe skylight guard gutter down dish lamp logs".split()[i]]()
    pts=np.array(V);lo=pts.min(0);r=np.ptp(pts,axis=0)
    pts=(pts-lo)/np.maximum(r,1e-8)*dims[i]
    pts[:,1]-=b
    if 6<=i<=8 or 10<=i<=14:pts[:,0]-=D/2
    return {names[i]:(pts.tolist(),F,UV,SM)}
def plank(a,b,w,t,c=0,e=.003,flat=False,openend=False,up=None):
    a=Vec(a);b=Vec(b);d=(b-a).normalized()
    u=Vec(up or ((0,1,0) if abs(d.z)>.85 or abs(d.x)>.8 else (0,0,1)))
    v=d.cross(u).normalized();u=v.cross(d)
    if abs(d.x)<.001 and abs(d.y)>.001 and abs(d.z)>.001:
        v=Vec((1,0,0));u=v.cross(d)
    w/=2;t/=2
    e=min(e,w*.4,t*.4) if not k else 0
    wood=idx not in services and c<6
    row=rng.randrange(3)
    l,h=(row+.055)/3,(row+.945)/3
    if not wood:l,h=.01,.99
    elif rng.random()<.5:l,h=h,l
    start,stop=(.0,1.) if openend or abs(d.z)>.9 else (rng.uniform(.01,.13),rng.uniform(.86,.99))
    if flat:
        order=-1 if u.cross(d).x<0 else 1
        face([add(p+u*r) for p,r in [(a,-w),(a,w),(b,w),(b,-w)]][::order],c,[(start,l),(start,h),(stop,h),(stop,l)][::order]);return
    cross=[(-w+e,-t),(w-e,-t),(w,-t+e),(w,t-e),(w-e,t),(-w+e,t),(-w,t-e),(-w,-t+e)] if e else [(-w,-t),(w,-t),(w,t),(-w,t)]
    A,B=[[add(p+x*u+y*v) for x,y in cross] for p in (a,b)]
    M=[add((a+b)*.5+x*u+y*v) for x,y in cross] if openend and idx==6 and k<2 else None
    for j in range(len(A)):
        q=(j+1)%len(A);m=h if not e or j%2==0 else l+.025
        if idx==10 and c==1 and (b-a).length<.28:
            start=rng.randrange(1,9)*.1+.012;stop=start+.075;l,m=.05,.26
        if M:
            face([A[j],A[q],M[q],M[j]],c,[(.24,l),(.24,m),(.80,m),(.80,l)])
            face([M[j],M[q],B[q],B[j]],c,[(.80,l),(.80,m),(.24,m),(.24,l)])
        else:face([A[j],A[q],B[q],B[j]],c,[(start,l),(start,m),(stop,m),(stop,l)])
    if not openend:
        for R in [A[::-1],B]:face(R,c if not wood or idx!=19 else END)
def zbar(x,y,z,Z,w,t,c=0,**kw):plank((x,y,z),(x,y,Z),w,t,c,**kw)
def rail(x,z,y,Y,w,t,c=1,**kw):plank((x,y,z),(x,Y,z),w,t,c,**kw)
def box(x,y,z,t,w,h,c,e=.003):zbar(x,y,z-h/2,z+h/2,w,t,c,e=e)
def hinge(y,z,length,x=.059):
    s=-1 if y>0 else 1
    rail(x,z,y,y+s*length,.038,.009,IRON,e=0)
    if k or idx==5:return
    vertical(x,y,[(z-.045,.012),(z+.045,.012)],6,IRON)
    for r in (() if idx==4 else (.19,.88)):rod((x+.004,y+s*r*length,z),(x+.009,y+s*r*length,z),.006,5,STEEL)
def shutter():
    n=6
    if k==2:
        box(.02,0,.60,.04,.5,1.2,0,0)
        for z in (.17,1.03):rail(.055,z,-b,b,.106,.007,1,flat=True)
        return
    for j in range(n):zbar(.018,(j-2.5)*.5/n,0,H,.081,.036,j%3)
    for z in (.17,.6,1.03):rail(.049,z,-.237,.237,.092,.026,1)
    for i in range(2):
        plank((.048,-.188+i*.198,.216+i*.43),(.048,.010+i*.198,.554+i*.43),.069,.023,2,flat=k==1)
    for z in (.17,1.03):hinge(-.234,z,.336,.067)
def frame(w,h,t=.06):
    for y in (-1,1):zbar(.031,y*(w-t)/2,0,h,t,.062,1)
    for z in (t/2,h-t/2):rail(.031,z,-w/2+t,w/2-t,t,.062,0)
def louvres():
    if k==2:
        for y in (-.22,.22):zbar(.03,y,0,H,.06,.05,1,flat=True)
        for j in range(6):rail(.024,.1+.2*j,-.224,.224,.200,.01,5,flat=True)
        return
    frame(W,H)
    for j in range(16):
        z=.092+j*.0676
        rail(.032,z,-.19,.19,.078,.014,j%3,e=.002 if not k else 0,flat=k==1,up=(-.566,0,.824))
    rail(.032,.6,-.19,.19,.052,.066,1)
def window():
    french=idx==3;lo=.455 if french else .05
    if k==2:
        for y in (-b+.036,0,b-.036):zbar(.03,y,lo,H,.072,.05,1,flat=True)
        for z in (H-.04,lo+(H-lo)*.333,lo+(H-lo)*.666):rail(.032,z,-b,b,.038 if z<H-.1 else .08,.04,0,flat=True)
        rail(.03,lo/2,-b,b,lo,.055,2,flat=True)
        plank((.172,0,.042),(.03,0,.042),W,.01,CEMENT,up=(0,1,0),flat=True)
        return
    for y in (-b+.036,0,b-.036):zbar(.037,y,.05,H,.072,.074,1)
    rail(.086,.025,-b,b,.05,.172,CEMENT)
    for s in (-1,1):
        a,c=sorted([.036*s,(b-.072)*s])
        for z,w in [(H-.037,.074),(lo+.019,.038),(lo+(H-lo)*.333,.027),(lo+(H-lo)*.666,.027)]:
            rail(.037,z,a,c,w,.069 if w>.03 else .045,0,flat=k==1 and w<.03)
        if french:
            box(.027,(a+c)/2,.252,.047,c-a,.404,2,0)
            if not k:box(.055,(a+c)/2,.252,.022,c-a-.072,.324,1)
        if not k:
            for y in (a+.009,c-.009):zbar(.066,y,lo+.04,H-.074,.018,.023,2)
    if not k:
        rail(.081,.077,-b+.01,b-.01,.023,.042,2)
        box(.084,.003,lo+.43,.017,.024,.119,IRON)
def grip(x,y,z):
    box(x,y,z,.012,.055,.232,IRON,0)
    if k:return
    rod((x,y,z+.055),(x+.057,y,z+.055),.012,8,IRON)
    rail(x+.055,z+.055,y-.126,y+.011,.024,.026,IRON)
    rod((x+.006,y,z-.041),(x+.01,y,z-.041),.014,8,STEEL)
def door():
    if k==2:
        for j in range(6):zbar(.02,(j-2.5)/6,0,H,1/6,.01,j%3,flat=True)
        zbar(.05,.363,.90,1.16,.06,.01,IRON,flat=True);rail(.10,.024,-b,b,.048,.01,CEMENT,flat=True);return
    frame(W,H,.083)
    for j in range(6):zbar(.038,(j-2.5)*.139,.083,H-.083,.136,.061,j%3)
    rail(.079,.033,-b,b,.066,.158,CEMENT)
    grip(.075,.346,1.008)
    if not k:
        for y in (-.451,.451):zbar(.074,y,.066,H,.065,.028,2)
        for z in (.133,1.96):rail(.077,z,-.414,.414,.09,.019,1,e=0)
        for z in (.325,1.76):hinge(-.409,z,.225,.082)
def garage():
    for s in (-1,1):
        n=[6,4,3][k]
        for j in range(n):zbar(.032,s*((j+.5)*1.2/n),0,H,1.2/n-.004,.064,j%3,flat=k==2,e=0 if j%3==1 else .003)
        if k==2:rail(.067,1.82,min(0,s*b),max(0,s*b),.083,.01,IRON,flat=True);continue
        for z in (.227,1.867):hinge(1.175*s,z,.525,.078)
        if not k:
            zbar(.073,.036*s,0,H,.061,.018,2,e=0)
            for z in (.137,1.955):rail(.073,z,min(s*.073,s*b),max(s*.073,s*b),.111,.018,1,e=0)
    if not k:grip(.072,.139,1.001)

def balcony():
    iron=idx==8;c=0 if iron else 1
    for z,w,t in ([(.978,.044,.068),(.016,.032,.036)] if iron else [(.956,.088,.115),(.053,.106,.066)]):
        rail(0,z,-.5,.5,w,t,c,openend=True,flat=k==2)
    if k==2:
        for i in range(6):zbar(.01,(i-2.5)/6,0,1,.022 if iron else .104,.02,c,flat=True)
    elif iron:
        for j in range(10):
            y=(j-4.5)/10
            zbar(0,y,.032,.956,.017,.017,0)
            if not k:
                for z in (.087,.902):box(0,y,z,.026,.026,.042,0,0)
    else:
        for j in range(6):
            y=(j-2.5)/6
            if k:
                zbar(0,y,.106,.912,.102,.034,1)
                continue
            prof=[(.106,.06),(.18,.044),(.29,.034),(.38,.063),(.553,.049),(.607,.026),(.685,.026),(.759,.059),(.779,.044),(.872,.055),(.912,.064)]
            edge=[(y+w,z) for z,w in prof]+[(y-w,z) for z,w in prof[::-1]]
            rows=[[add((x,Y,z)) for Y,z in edge] for x in (-.019,.019)]
            band(*rows,2)
            for row,t in zip(rows,(-1,1)):
                face(row[::t],j%3,[((z-.106)/.806,((Y-y)*6+.5+(j%3))/3) for Y,z in edge[::t]])
def pillar():
    if k==2:
        box(0,0,.49,.108,.108,.98,0,0);rail(0,.965,-.06,.06,.07,.02,1,flat=True);return
    zbar(0,0,0,.926,.106,.106,0,e=.005)
    if not k:
        for z in (.115,.847,.895):box(0,0,z,.113,.113,.013,1)
    for z,w,h in [(.048,.116,.096),(.866,.114,.03),(.914,.12,.046)]:
        box(0,0,z,w,w,h,2)
    crown([(.937,.06),(.969,.06),(1,.033)],1)
def crown(prof,c,dy=1):
    for j,(z,r) in enumerate(prof):
        row=[add((r*x,r*y*dy,z)) for x,y in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        if j:band(old,row,c)
        else:face(row[::-1],c)
        old=row
    face(row,c)
def bracket():
    flat=k==2
    zbar(.05,0,0,.586,.14,.1,1,flat=False)
    plank((0,0,.641),(.8,0,.641),.118,.14,0,up=(0,0,1),flat=flat)
    plank((.057,0,.087),(.672,0,.603),.112,.105,2,up=(0,0,1),flat=flat)
    if not k:
        for s in (-1,1):
            for x,z in [(.08,.106),(.663,.634)]:rod((x,s*.068,z),(x,s*.079,z),.015,8,IRON)
        plank((.665,0,.596),(.782,0,.681),.031,.126,2,up=(0,0,1))
def chimney():
    stone=idx==10;c=1 if stone else 2
    if k==2:
        box(0,0,.565 if stone else .52,.545,.59,1.13 if stone else 1.04,c,0)
        if stone:
            for y in (-.212,.212):zbar(0,y,1.13,1.32,.104,.01,1,flat=True)
            box(0,0,1.36,.64,.7,.08,12,0)
        else:
            for y in (-.14,.14):zbar(0,y,1,1.3,.203,.1,3,flat=True)
            box(0,0,1.012,.56,.6,.078,13,0)
        return
    z=.998 if stone else .91
    box(0,0,z/2,.496 if stone else .443,.535 if stone else .475,z,c,.013)
    box(0,0,.079,.55,.584,.158,12)
    box(0,0,z+.022,.559,.59,.049,13)
    box(0,0,z+.077,.609,.652,.064,12 if stone else 13)
    if stone:
        for x in (-.209,.209):
            for y in (-.235,.235):
                box(x,y,1.214,.111,.111,.216,1)
        box(0,0,1.353,.64,.7,.094,12,.014)
        if not k:
            for j in range(8):
                for s in [-1,1]:
                    for k1 in range(2):
                        y=(-.13+k1*.265)+rng.uniform(-.007,.007)
                        box(s*.248,y,.211+.101*j,.016,rng.uniform(.223,.247),.094,1,.005)
    else:
        for y in (-.142,.142):
            vertical(0,y,[(1.019,.108),(1.205,.108),(1.218,.122),(1.279,.122),(1.3,.113),(1.3,.084),(1.097,.084)],16 if not k else 6,[3,3,3,3,3,10,10],loop=True)
            if not k:vertical(0,y,[(1.096,.082),(1.1,.083)],12,10)
def pipe():
    if k==2:
        vertical(0,0,[(0,.10),(1.102,.1)],4,9,caps=False)
        vertical(0,0,[(1.106,.163),(1.2,.03)],4,9,caps=False);return
    n=16 if not k else 8
    vertical(0,0,[(0,.15),(.135,.10),(.992,.10)],n,9)
    vertical(0,0,[(1.079,.163),(1.106,.163),(1.2,.035)],n,9)
    for s in (-1,1):box(0,s*.081,1.035,.026,.016,.099,9,0)
    if not k:
        for z in (.146,.678,.974):vertical(0,0,[(z,.108),(z+.026,.108)],12,9)
        vertical(0,0,[(1.001,.092),(1.005,.091)],16,10)
def skylight():
    if k==2:
        box(0,0,.0615,1.2,.8,.123,4,0);return
    box(0,0,.009,1.2,.8,.018,12)
    box(0,0,.066,.969,.597,.073,4)
    for s in (-1,1):
        rail(s*.524,.07,-.366,.366,.106,.08,12)
        plank((-.485,s*.33,.07),(.485,s*.33,.07),.106,.072,12,up=(0,0,1))
        if not k:
            rail(s*.483,.106,-.298,.298,.012,.018,10)
            plank((-.48,s*.30,.106),(.48,s*.30,.106),.012,.014,10,up=(0,0,1))
            for y in [-.32,.32]:vertical(.531*s,y,[(.123,.008),(.127,.008)],6,9)

def tube(a,b,r,n,c=9):
    d=Vec(b)-Vec(a);lathe(a,d,[(0,r),(d.length,r)],n,c,caps=False)
def guard():
    for z in (.101,.246):tube((.059,-.5,z),(.059,.5,z),.022,[12,6,3][k])
    if k==2:
        plank((-.157,0,0),(.059,0,.259),.036,.02,12,up=(0,0,1),flat=True)
        plank((-.157,0,.009),(.079,0,.009),.021,.02,12,up=(0,0,1),flat=True);return
    box(-.037,0,.01,.24,.055,.02,12)
    plank((-.128,0,.016),(.049,0,.241),.031,.03,12,up=(0,0,1))
    box(.059,0,.138,.034,.04,.239,12)
    if not k:
        for z in (.101,.246):rod((.059,-.032,z),(.059,.032,z),.03,12,12)
        for x in (-.143,.004):vertical(x,0,[(.02,.01),(.03,.01)],6,9)
def gutter():
    n=[20,7,5][k]
    def arc(r,w,c):
        rows=[]
        for j in range(n+1):
            t=pi*j/n if r==.078 and k!=2 else pi*(1-j/n)
            rows.append([add((.085+r*cos(t),y,.093-r*sin(t))) for y in (-w,w)])
            if j:
                a,b=rows[-2:];face([a[0],a[1],b[1],b[0]],c,[(0,(j-1)/n),(1,(j-1)/n),(1,j/n),(0,j/n)],True)
    arc(.078,.5,9)
    if k==2:
        tube((.163,-.5,.093),(.163,.5,.093),.009,3);return
    arc(.081,.5,9);arc(.087,.017,12)
    for x in (.006,.164):tube((x,-.5,.093),(x,.5,.093),.008,10 if not k else 5)
    box(.003,0,.074,.006,.035,.071,12,0)
    if not k:
        box(.17,0,.077,.009,.035,.033,12)
        rod((.166,-.021,.095),(.166,.021,.095),.012,8,12)
def down():
    tube((.072,0,0),(.072,0,1),.05,[16,8,5][k])
    if k==2:
        rail(.106,.5,-.06,.06,.044,.02,12,flat=True)
        zbar(0,0,.45,.55,.04,.012,12,flat=True);return
    vertical(.072,0,[(.479,.055),(.521,.055)],16 if not k else 8,12)
    box(.018,0,.5,.036,.051,.056,12)
    for t in (-1,1):
        box(.072,.054*t,.5,.033,.012,.024,12,0)
        if not k:rod((.054,.054*t,.5),(.094,.054*t,.5),.008,6,9)
    if not k:
        for z in (.473,.521):vertical(.072,0,[(z,.056),(z+.006,.056)],12,9)
def dish():
    if k==2:
        lathe((.225,0,.408),(1,0,.29),[(.115,.375),(0,.06)],8,5,caps=False)
        face(list(range(8,16)),5)
        plank((0,0,.09),(.67,0,.24),.038,.028,9,up=(0,0,1),flat=True)
        zbar(.122,0,0,.46,.046,.09,9,flat=True)
        box2=[add(p) for p in [(.6,-.04,.21),(.68,-.04,.31),(.68,.04,.31),(.6,.04,.21)]]
        face(box2,10);return
    n=28 if not k else 12
    a=(1,0,.29)
    prof=[(0,.04),(.008,.127),(.032,.21),(.064,.289),(.114,.375),(.126,.375),(.125,.366),(.076,.29),(.043,.21),(.02,.127),(.012,.038)] if not k else [(0,.04),(.114,.375),(.126,.375),(.012,.038)]
    lathe((.225,0,.408),a,prof,n,5)
    box(.012,0,.103,.024,.153,.206,12,e=0)
    rod((.024,0,.09),(.17,0,.09),.026,8,9)
    rod((.161,0,-.074),(.161,0,.45),.026,8,9)
    box(.182,0,.393,.065,.108,.112,12,0)
    plank((.161,0,-.06),(.493,0,.015),.034,.029,9,up=(0,0,1))
    plank((.484,0,.009),(.656,0,.217),.034,.029,9,up=(0,0,1))
    rod((.643,0,.202),(.636,0,.277),.029,6,10)
    lathe((.676,0,.241),(-1,0,.34),[(0,.044),(.082,.043),(.088,.054)],10 if not k else 6,[10,5])
    if not k:
        for s in (-1,1):
            for z in (.033,.175):rod((.023,.053*s,z),(.035,.053*s,z),.012,6,9)
        lathe((.658,0,.247),(-1,0,.34),[(0,.046),(.047,.046)],12,9)
def lamp():
    if k==2:
        vertical(.214,0,[(0,.046),(.32,.107),(.461,.019)],5,[11,10],caps=False)
        zbar(0,0,.12,.43,.115,.01,10,flat=True)
        plank((0,0,.43),(.232,0,.49),.028,.04,10,up=(0,0,1),flat=True);return
    n=6
    vertical(.214,0,[(0,.012),(.029,.025),(.06,.069),(.088,.07),(.322,.102),(.348,.119),(.378,.119),(.461,.031),(.479,.028),(.504,.013)],n,[10,10,10,11,10,10,10,10,10])
    box(.015,0,.239,.03,.096,.264,10)
    plank((.021,0,.247),(.214,0,.046),.028,.037,10,up=(0,0,1))
    for j in range(n):
        v=Vec((cos(j*pi/3),sin(j*pi/3),0))
        plank(Vec((.214,0,.084))+.07*v,Vec((.214,0,.328))+.103*v,.012,.013,10,e=0)
    if not k:
        for z,r in [(.08,.074),(.316,.108),(.372,.122),(.406,.089)]:
            vertical(.214,0,[(z,r),(z+.009,r)],6,8)
        for z in [.157,.336]:rod((.03,0,z),(.045,0,z),.009,8,9)
        vertical(.214,0,[(.47,.012),(.486,.026),(.503,.017),(.51,.008)],12,10)
        plank((.026,0,.136),(.127,0,.137),.026,.028,10,up=(0,0,1))
def logs():
    if k:
        box(.213,0,.65,.426,2,1.30,3,0)
        face([add((.427,y,z)) for y,z in [(-1,0),(1,0),(1,1.30),(-1,1.30)]],7,[(0,0),(1,0),(1,1),(0,1)])
        if k==1:
            for j in range(10):
                logy=(j-4.5)*.182
                rod((0,logy,1.282),(.45,logy,1.282),.085,4,3)
        return
    for j in range(7):
        n=9-j%2
        for i in range(n):
            y=(i-(n-1)/2)*.221+rng.uniform(-.005,.005)
            z=.106+.18*j+rng.uniform(-.006,.006)
            r=rng.uniform(.111,.126);length=rng.uniform(.39,.46)
            m=6 if k==0 else 4
            phi=rng.uniform(-.37,.37) if k==0 else pi/4
            ring=[(r*cos(t*2*pi/m+phi),r*sin(t*2*pi/m+phi)) for t in range(m)]
            B=[add((length if not k else .45,y+u,z+v)) for u,v in ring]
            scale=rng.uniform(.27,.47)
            face(B,END,[(.5+scale*u/r,.5+scale*v/r) for u,v in ring])
            if not k:
                A=[add((0,y+u,z+v)) for u,v in ring]
                face(A[::-1],END,[(.5+.45*u/r,.5+.45*v/r) for u,v in ring[::-1]])
                for t in range(m):
                    q=(t+1)%m
                    face([A[t],A[q],B[q],B[t]],3,[(.1,t/m),(.1,(t+1)/m),(.86,(t+1)/m),(.86,t/m)])
    if k:box(.221,0,.641,.442,1.968,1.256,3,0)

