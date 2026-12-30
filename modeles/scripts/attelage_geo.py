import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names=['traineau_secours','remorque_quad','benne_agricole']
N=2048
def tile(c):
    x=512*(c%4);y=512*(c//4)
    return x+26,y+26,x+486,y+486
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

from math import tau
Y=Vec((0,1,0));X=Vec((1,0,0));Z=Vec((0,0,1))
def lvl(*q):return q[K]
def cyl(a,b,r,c,n=None,r2=None,cap=True):
    d=Vec(b)-Vec(a)
    lathe(a,d,[(0,r),(d.length,r2 or r)],n or lvl(10,6,4),c,caps=cap)
def beam(a,b,w,h,c,e=.003,up=Y):
    p,q=Vec(a),Vec(b);d=(q-p).normalized()
    v=d.cross(up).normalized()
    if v.length<.05:v=d.cross(Z).normalized()
    u=v.cross(d);x=w*.5;y=h*.5
    e=min(e,x*.61,y*.61) if K==0 else 0
    shape=[(-x+e,-y),(x-e,-y),(x,-y+e),(x,y-e),(x-e,y),(-x+e,y),(-x,y-e),(-x,-y+e)] if e else [(-x,-y),(x,-y),(x,y),(-x,y)]
    A,B=[[add(pt+u*s+v*t) for s,t in shape] for pt in (p,q)]
    band(A,B,c);face(A[::-1],c);face(B,c)

dims=[(3.35,.93,.86),(2.65,1.48,1.12),(4.79,2.1,1.91)]
def part(n,p=(0,0,0)):
    global V,F,UV,SM
    if n not in data:data[n]=([],[],[],[]);axes[n]=Vec(p)
    V,F,UV,SM=data[n]
def box(x,y,z,l,w,h,c,e=.012):
    beam((x-l/2,y,z),(x+l/2,y,z),w,h,c,e)
def rod(a,b,r,c,n=None):cyl(a,b,r,c,n or lvl(8,5,4))
def pipe(pts,r,c,n=6):
    for a,b in zip(pts,pts[1:]):rod(a,b,r,c,n)
def disc(p,d,r,th,c,n=12):cyl(p,Vec(p)+Vec(d)*th,r,c,n)
def loft(rows,c,bevel=.12,sm=True):
    # transverse sections, positive winding about X
    for j,(x,w,b,t,*a) in enumerate(rows):
        offset=a[0] if a else 0
        path=[(-1+bevel,0),(1-bevel,0),(1,bevel*.55),(1,1-bevel),(.99-bevel*.26,1-bevel*.2),(1-bevel,1),(-1+bevel,1),(-.99+bevel*.26,1-bevel*.2),(-1,1-bevel),(-1,bevel*.55)] if K==0 else [(-1,0),(1,0),(1,.89),(.88,1),(-.88,1),(-1,.89)] if K==1 else [(-1,0),(1,0),(1,1),(-1,1)]
        row=[add((x,offset+w*u,b+(t-b)*v)) for u,v in path]
        if j:band(old,row,c,sm,(j-1)/(len(rows)-1),j/(len(rows)-1))
        else:face(row[::-1],c)
        old=row
    face(row,c)
def patch(pts,c,flip=False,uv=None):
    if uv is None and len(pts)==4:uv=[(0,0),(1,0),(1,1),(0,1)]
    if flip:pts=pts[::-1];uv=uv[::-1] if uv else None
    face([add(p) for p in pts],c,uv)
def frontpanel(x,y,z,w,h,c,d=1):
    patch([(x,y-w/2,z-h/2),(x,y+w/2,z-h/2),(x,y+w/2,z+h/2),(x,y-w/2,z+h/2)],c,d<0)
def sidepanel(y,x,z,l,h,c):
    patch([(x-l/2,y,z-h/2),(x+l/2,y,z-h/2),(x+l/2,y,z+h/2),(x-l/2,y,z+h/2)],c,y>0)
def oval(x,y,z,w,h,d,c,depth=.03,n=14):
    for t,sc in [(0,.93),(.43,1),(1,.87)] if not K else [(0,1),(1,.93)]:
        row=[add((x+d*t*depth,y+sc*w*.5*cos(j*tau/n),z+sc*h*.5*sin(j*tau/n))) for j in range(n)]
        if t:band(old,row,c,True) if d>0 else band(row,old,c,True)
        else:face(row[::-d],c)
        old=row
    face(row[::d],c)

D,G,M,B,R,W,O,U,AM,T,A,C=5,7,6,4,3,8,1,2,10,11,9,13
def rail(pts,r,c,n=7):
    for j,p in enumerate(map(Vec,pts)):
        v=(p-Vec(pts[j-1])).normalized() if j else Vec()
        if j<len(pts)-1:v+=(Vec(pts[j+1])-p).normalized()
        v.normalize()
        if not j:a,b,_=basis(v)
        b=v.cross(a).normalized();a=b.cross(v)
        row=[add(p+r*(a*cos(t*tau/n)+b*sin(t*tau/n))) for t in range(n)]
        if j:band(old,row,c,True)
        else:face(row[::-1],c)
        old=row
    face(row,c)

def sled():
    # Open-rim rescue pulk and independent padded cover.
    for s in (-1,1):
        y=s*.321
        loft([(x,w,b,t,y) for x,w,b,t in [(-3.284,.055,.089,.123),(-3.152,.073,0,.043),(-1.403,.077,0,.049),(-1.169,.078,.042,.083),(-.98,.074,.169,.207),(-.91,.039,.266,.296)]],D,.28)
        if K!=2:
            for x in (-2.956,-2.116,-1.388):
                beam((x-.133,y,.038),(x,y,.241),.043,.044,M)
                beam((x+.139,y,.038),(x,y,.241),.043,.044,M)
                box(x,y,.053,.359,.078,.023,G)
                if not K:disc((x,y+.024*s,.21),s*Y,.021,.014,G)
            rail([(-1.214,y,.08),(-1.071,y,.273),(-.917,y,.285)],.015,O)
        else:box(-2.187,y,.129,1.654,.041,.19,M)
        rail([(-1.33,.391*s,.351),(-.894,.388*s,.409),(-.184,.057*s,.597),(-.064,.04*s,.605)],.024,M,lvl(10,6,4))
        if not K:
            beam((-.861,.373*s,.422),(-.654,.271*s,.478),.053,.052,O)
            disc((-1.257,.36*s,.361),Y*s,.041,.067,D)
            disc((-1.257,.428*s,.361),Y*s,.02,.014,G)
    box(-.079,0,.609,.17,.126,.041,D)
    rod((0,-.076,.58),(0,.076,.58),.032,G)
    if K!=2:rod((-.762,-.327,.446),(-.762,.327,.446),.017,G)
    loft([(-3.307,.313,.255,.461),(-3.236,.388,.201,.513),(-3.026,.417,.193,.528),(-1.395,.422,.196,.53),(-1.168,.405,.236,.589),(-1.024,.362,.333,.63),(-.98,.277,.442,.623)],O,.31)
    for s in (-1,1):
        if K!=2:
            rail([(-3.298,.313*s,.463),(-3.206,.402*s,.487),(-2.993,.418*s,.51),(-1.398,.421*s,.511),(-1.168,.401*s,.575),(-1.013,.331*s,.614)],.018,D)
            beam((-3.144,.415*s,.348),(-1.385,.425*s,.348),.01,.058,W,0)
            for x in [-2.919,-1.705]:
                rail([(x-.159,.409*s,.445),(x-.127,.464*s,.47),(x+.127,.464*s,.47),(x+.159,.409*s,.445)],.014,D)
        if not K:
            for x in [-2.675,-2.122,-1.541]:
                box(x,.429*s,.436,.079,.019,.113,D)
                box(x,.442*s,.433,.064,.012,.056,G,.004)
                for dx in [-.022,.022]:disc((x+dx,.45*s,.433),s*Y,.006,.004,M,6)
            for x in [-3.046,-1.261]:box(x,s*.413,.349,.115,.021,.041,AM)
    if K==2:
        for s in [-1,1]:box(-2.247,s*.442,.465,1.46,.046,.039,D)
    part('cover',(-3.192,0,.501))
    loft([(-3.198,.25,.486,.592),(-3.135,.324,.498,.69),(-2.959,.343,.509,.723),(-2.425,.353,.506,.742),(-1.912,.358,.503,.803),(-1.56,.354,.506,.84),(-1.33,.327,.517,.777),(-1.196,.258,.567,.683)],B,.39)
    if K!=2:
        for x,h in [(-2.675,.749),(-2.122,.803),(-1.541,.85)]:
            p=[(x,-.424,.484),(x,-.376,h-.081),(x,-.319,h-.009),(x,-.211,h),(x,.211,h),(x,.319,h-.009),(x,.376,h-.081),(x,.424,.484)]
            for a,b in zip(p,p[1:]):beam(a,b,.063,.014,O,0,up=X)
            if not K:
                box(x,.039,h+.009,.092,.084,.023,M,.005)
                box(x,.039,h+.021,.052,.054,.009,D,0)
        if not K:
            for s in (-1,1):
                rail([(-3.153,.294*s,.617),(-2.948,.327*s,.656),(-2.431,.337*s,.676),(-1.905,.341*s,.731),(-1.557,.343*s,.751),(-1.273,.281*s,.662)],.005,M,5)
def wheel(x,y,r,w,label):
    p=Vec((x,y,r));d=Y*(1 if y>0 else -1)
    part('wheel_'+label+('L' if y>0 else 'R'),p)
    if K==2:
        lathe(p,d,[(-w*.5,r),(w*.5,r)],8,B)
        return
    prof=[(-.49,.62),(-.506,.814),(-.452,.935),(-.33,.976),(.33,.976),(.452,.935),(.506,.814),(.491,.62),(.498,.59),(.425,.54),(.392,.434),(.421,.283),(.532,.182)] if not K else [(-.47,.84),(-.37,1),(.37,1),(.49,.646),(.47,.47)]
    lathe(p,d,[(a*w,b*r) for a,b in prof],lvl(24,12,8),[B]*7+[G,M,G,G,G,M] if not K else [B,B,B,G,M])
    if K:return
    for j in range(24):
        t=tau*j/24;u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
        for s in (-1,1):
            q=p+u*r*.972
            beam(q-v*.049*r,q+d*s*w*.417+v*r*.079,.056*r,.108*r,B,0,up=u)
    for j in range(6):
        t=tau*j/6;u=Vec((cos(t),0,sin(t)))
        disc(p+d*w*.406+u*r*.403,d,.067*r,.012,D,8)
        disc(p+d*w*.486+u*r*.213,d,.035*r,.017,M,6)
    disc(p+d*w*.529,d,.138*r,.035,M,12)
    factor=r/(r-min(z for _,_,z in V))
    V[:]=[(x+(a-x)*factor,b,r+(z-r)*factor) for a,b,z in V]
def chassis(big):
    end,w,h,hitch=((-4.674,1.012,1.007,.257) if big else (-2.55,.507,.505,.408))
    front=-1.227 if big else -.855
    wheelx=[-3.654,-2.636] if big else [-1.873]
    y,r,width=(.822,.452,.342) if big else (.641,.288,.208)
    for j,x in enumerate(wheelx):
        rod((x,-y,r),(x,y,r),.076 if big else .04,M)
        for s in [-1,1]:
            wheel(x,s*y,r,width,('axle2_' if j==0 else 'axle1_') if big else '')
            part('body')
            if K!=2:
                p=.617 if big else .391
                beam((x-.359,p*s,h-.097),(x,p*s,r),.07,.062,D)
                beam((x+.359,p*s,h-.097),(x,p*s,r),.07,.062,D)
                if not K:
                    for m in range(3):rail([(x-.391+m*.041,p*s,h-.147-m*.017),(x,p*s,r+.014-m*.017),(x+.391-m*.041,p*s,h-.147-m*.017)],.013,M,5)
                    disc((x,p*s,r),Y*s,.105 if big else .059,.056,B)
    for s in (-1,1):
        a=.574 if big else .37
        beam((end,s*a,h-.079),(front,s*a,h-.079),.114 if big else .06,.138 if big else .074,M)
        beam((front-.308,s*a,h-.079),(-.22,s*.041,hitch+.013),.104 if big else .059,.125 if big else .063,M)
        if not K:
            beam((front-.249,s*a,h-.109),(front+.22,s*a*.56,h-.313 if big else .427),.043,.041,G)
            for t in (end+.078,front-.093):
                disc((t,s*(a+.028),h-.079),Y*s,.025,.038,G,8)
    box(-.152,0,hitch,.347,.117,.086,D)
    if big:
        rod((0,-.418,hitch),(0,.418,hitch),.037,G)
        for s in [-1,1]:disc((0,.318*s,hitch),Y*s,.061,.044,M)
    else:
        lathe((0,0,hitch),Z,[(-.021,.038),(.008,.047),(.038,.03),(.048,.014)],lvl(12,6,4),[G,G,M])
        if not K:beam((-.156,0,.457),(-.025,0,.501),.048,.025,M)
    if K!=2:
        for x in [end+.121,front-.106,(end+front)*.5]:
            rod((x,-w*.88,h-.062),(x,w*.88,h-.062),.045 if big else .024,M)
        if not K:
            rail([(front,.285,h-.018),(-.449,.163,hitch+.145),(-.217,.112,hitch+.09),(-.139,.053,hitch-.036),(-.266,.094,hitch-.075),(-.47,.122,hitch+.059)],.011,B,6)
            if big:
                box(-.822,-.312,.514,.149,.143,.397,M)
                rod((-.824,-.311,.313),(-.824,-.311,.205),.042,G)
                box(-.824,-.311,.209,.154,.181,.027,D)
                rail([(-.82,-.312,.715),(-.82,-.312,.782),(-.697,-.312,.782),(-.697,-.312,.85)],.016,G)
    box(end,0,h-.091,.109,1.89*w,.156 if big else .108,D)
    if K!=2:
        frontpanel(end-.057,0,h-.092,.402 if big else .237,.104 if big else .07,W,-1)
    part('lights_rear')
    for s in (-1,1):
        box(end-.063,s*w*.724,h-.089,.039,.281 if big else .156,.099 if big else .073,A)
        if not K:box(end-.066,s*w*.812,h-.089,.043,.083 if big else .051,.101 if big else .074,AM)
    part('body')

def cart():
    chassis(False)
    box(-1.702,0,.501,1.732,1.054,.058,M)
    for s in (-1,1):
        y=s*.636
        loft([(x,.127,z,z+.034,y) for x,z in [(-2.286,.391),(-2.108,.612),(-1.659,.612),(-1.472,.391)]],U,.16)
        if K!=2:
            box(-2.274,y,.292,.034,.22,.233,B)
            for x in [-2.112,-1.658]:rod((x,s*.471,.481),(x,y,.61),.018,M)
            for j in range(3):box(-1.89,y+s*(j-1)*.059,.65,.344,.023,.011,M,0)
        box(-1.699,.518*s,.667,1.71,.045,.281,U)
        box(-1.699,.526*s,1.116,1.744,.037,.039,G)
        for x in [-2.556,-1.69,-.85]:
            box(x,.528*s,.802,.043,.045,.636,M)
            if not K:
                for h in (.552,.771,1.074):disc((x,.548*s,h),Y*s,.011,.008,G,6)
        if K!=2:
            for z in (.564,.729,.814):box(-1.707,.542*s,z,1.694,.019,.027,M,.005)
            for x in (-2.395,-1.022):box(x,.557*s,.682,.107,.019,.035,AM)
    if K!=2:
        for j in range(9):box(-1.694,(j-4)*.109,.535,1.645,.015,.008,G,0)
    for front in (True,False):
        x=-.851 if front else -2.556
        if not front:part('tailgate',(x,0,.534))
        box(x,0,.666,.048,1.015,.269,U)
        box(x,0,1.116,.037,1.052,.039,G)
        if K!=2:
            for z in (.561,.727,.813):box(x,0,z,.066,1.019,.028,M,.003)
            if not front:
                for s in (-1,1):
                    rod((x-.028,s*.208,.532),(x-.028,s*.399,.532),.029,G)
                    box(x-.036,s*.421,.763,.044,.059,.137,D)
                    if not K:
                        box(x-.062,s*.422,.77,.014,.034,.098,G)
                        disc((x-.031,s*.31,.642),-X,.052,.015,A,12)
        part('body')
    if K==2:return
    for axis in range(4):
        if axis==3:part('tailgate')
        a,b=[((-2.546,s*.521,.817),(-.859,s*.521,.817)) for s in (-1,1)][axis] if axis<2 else [((x,-.509,.817),(x,.509,.817)) for x in (-.853,-2.553)][axis-2]
        n=(21 if axis<2 else 13) if not K else (9 if axis<2 else 5)
        for j in range(1,n):
            p=Vec(a).lerp(Vec(b),j/n)
            rod(p,p+Z*.291,.005 if not K else .008,M,4)
        for j in range(1,4 if not K else 2):
            v=Z*(.073*j if not K else .148)
            rod(Vec(a)+v,Vec(b)+v,.005,M,4)
        part('body')
def tipper():
    chassis(True)
    for s in [-1,1]:
        if K!=2:
            box(-4.295,.812*s,.594,.051,.385,.669,B)
            box(-4.321,.812*s,.336,.014,.349,.057,W)
            beam((-1.579,.838*s,.948),(-1.579,.838*s,.424),.076,.084,M,up=X)
            beam((-2.074,.838*s,.944),(-2.074,.838*s,.424),.076,.084,M,up=X)
            for j in range(2):box(-1.812,.868*s,.483+.22*j,.809,.061,.118,G)
            if not K:
                for j in range(5):box(-1.814,.903*s,.48+j*.05,.767,.008,.006,M,0)
        disc((-4.506,.561*s,.984),s*Y,.079,.153,G,8)
    part('bed',(-4.506,0,.984))
    box(-2.94,0,1.029,3.521,2.035,.119,R)
    for s in (-1,1):
        beam((-4.641,.981*s,1.486),(-1.248,.981*s,1.486),.063,.827,R,.023)
        box(-2.94,1.002*s,1.898,3.528,.123,.082,D)
        if K==2:continue
        for j in range(6):
            x=-4.592+j*.659
            box(x,1.031*s,1.487,.089,.092,.843,R)
            if not K:
                box(x,1.083*s,1.483,.049,.016,.687,R)
                for z in (1.139,1.823):disc((x,1.078*s,z),Y*s,.016,.01,G,8)
        for z in (1.242,1.509,1.764):
            box(-2.936,1.013*s,z,3.384,.054,.084,R,.024)
            if not K:box(-2.936,.947*s,z,3.329,.031,.047,R,.009)
        for j in range(5):
            box(-4.257+.658*j,1.029*s,1.044,.513,.014,.042,W,0)
        if not K:
            for x in (-4.545,-3.272,-1.364):
                box(x,1.047*s,1.031,.137,.037,.069,D)
                box(x,1.068*s,1.03,.099,.009,.046,AM)
            for x in (-3.908,-2.592,-1.947):
                rail([(x-.086,1.035*s,1.131),(x-.061,1.09*s,1.086),(x+.061,1.09*s,1.086),(x+.086,1.035*s,1.131)],.012,M)
    box(-1.223,0,1.485,.078,2.018,.855,R)
    box(-1.216,0,1.9,.104,2.077,.079,D)
    if K!=2:
        for y in (-.886,-.36,.36,.886):box(-1.159,y,1.471,.071,.091,.836,R)
        for j in range(4):box(-1.17,0,1.211+.181*j,.056,1.961,.059,R)
        for s in (-1,1):
            for z in [1.207,1.804]:rod((-1.218,.646*s,z),(-1.092,.646*s,z),.022,G)
            box(-1.11,.646*s,1.49,.045,.035,.828,G)
        for j in range(4):rod((-1.085,.652,1.177+j*.208),(-1.085,-.652,1.177+j*.208),.019,G)
    part('tailgate',(-4.657,0,1.881))
    box(-4.656,0,1.49,.083,2.017,.842,R)
    if K!=2:
        for z in (1.114,1.877):box(-4.687,0,z,.094,2.105,.083,D)
        for y in [-.878,-.332,.332,.878]:box(-4.719,y,1.498,.061,.083,.696,R)
        for z in [1.315,1.566,1.759]:box(-4.694,0,z,.062,1.986,.067,R)
        for s in (-1,1):
            rod((-4.664,s*.723,1.891),(-4.664,s*.967,1.891),.056,G)
            box(-4.75,s*.82,1.192,.048,.083,.206,M)
            if not K:
                box(-4.767,s*.805,1.177,.043,.19,.037,G)
                for j in range(3):box(-4.739,s*(.168+.342*j),1.879,.016,.301,.043,W,0)
                patch([(-4.737,.621*s,1.238),(-4.737,.788*s,1.51),(-4.737,.456*s,1.51)],AM,s>0)
def make(i,k):
    global data,axes,K,I
    data={};axes={};K=k;I=i
    part('body')
    [sled,cart,tipper][i]()
    return data,axes

