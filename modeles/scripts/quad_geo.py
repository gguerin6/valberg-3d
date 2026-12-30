import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names=['quad']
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

dims=[(2.16,1.22,1.24)]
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

D,G,M,B,R,W,O,U,AM,T,A,C=range(12)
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
def wheel(f,s):
    p=Vec((f*.66,s*.465,.33));d=Y*s
    part('wheel_'+('F' if f==1 else 'R')+('L' if s==1 else 'R'),p)
    w=.126 if f==1 else .141
    if K==2:
        lathe(p,d,[(-w,.33),(w,.33)],8,B)
        disc(p+d*(w+.001),d,.161,.004,M,6)
        return
    if K:prof=[(-1,.27),(-.74,.33),(.74,.33),(1,.269),(1,.16),(.72,.128)]
    else:prof=[(-.83,.148),(-1,.22),(-.98,.275),(-.73,.304),(-.45,.314),(.45,.314),(.73,.304),(.98,.275),(1,.218),(.9,.173),(.915,.163),(.81,.147),(.41,.14),(.405,.055),(.94,.047)]
    lathe(p,d,[(u*w,r) for u,r in prof],lvl(24,12,8),[B,B,B,B,M,D] if K else [B]*9+[D,G,M,B,M,D])
    if K:return
    for j in range(20):
        for side in (-1,1):
            t=tau*(j+.34*side)/20
            u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
            start=len(V)
            beam((0,0,0),(.054,side*w*.89,-.013),.025,.047,B,0,up=Z)
            for l in range(start,len(V)):
                a,b,h=V[l];V[l]=tuple(p+u*(.317+h)+v*(a-.021)+d*b)
    for j in range(6):
        t=tau*j/6
        u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
        for sg in (-1,1):
            beam(p+d*w*.84+u*.036,p+d*w*.842+u*.146+v*sg*.037,.02,.018,M if sg<0 else G,0,up=d)
        disc(p+d*w*.95+u*.034,d,.007,.009,G,6)
    disc(p+d*w*.944,d,.026,.014,D,12)
def mudguard(f,s):
    # Outer lip follows the wheel with a broad flat load deck.
    stations=[(-.46,.36,.34),(-.399,.582,.356),(-.295,.739,.367),(-.19,.785,.372),(.152,.795,.375),(.329,.741,.359),(.385,.699,.337)]
    if K==1:stations=stations[::2]+[] 
    if K==2:stations=[stations[j] for j in (0,2,4,6)]
    for j,(u,z,y) in enumerate(stations):
        a=.66+u-(.105 if f==1 and j==len(stations)-1 else 0)
        prof=[(.163,z-.029),(.535,z-.058),(.596,z-.092),(.61,z-.047),(.593,z-.015),(.527,z+.019),(.27,z+.055),(.163,z+.031)] if not K else [(.17,z-.036),(.61,z-.068),(.579,z),(.17,z+.04)]
        row=[add((a*f,s*(b+(y-.375)*.65),h)) for b,h in prof]
        if f*s<0:row.reverse()
        if j:
            for l in range(len(row)):
                m=(l+1)%len(row)
                q=l if f*s>0 else (len(row)-2-l)%len(row)
                face([old[l],old[m],row[m],row[l]],D if q<(4 if not K else 2) else R,sm=q>4)
        else:face(row[::-1],D)
        old=row
    face(row,D)
def racks(f):
    if K==2:return
    a,b=(.502,.924) if f>0 else (-1.022,-.475)
    z=.912 if f<0 else .904
    if K:
        box((a+b)/2,0,z,b-a,.876,.041,D)
        for side in (-1,1):box((a+b)/2,.308*side,z-.058,b-a-.106,.03,.095,D)
        return
    rail([(a+.052,-.445,z),(b-.048,-.445,z),(b,-.39,z),(b,.39,z),(b-.048,.445,z),(a+.052,.445,z),(a,.39,z),(a,-.39,z),(a+.052,-.445,z)],.016,D,8)
    for j in range(1,6):
        y=(j-3)*.14
        beam((a,y,z),(b,y,z),.07,.028,D,.006)
        box((a+b)/2,y,z+.016,b-a-.048,.023,.005,T,0)
    for q in (a+.057,b-.057):
        rod((q,-.44,z-.02),(q,.44,z-.02),.013,M)
        for s in (-1,1):rod((q,s*.307,z-.02),(q-.067*f,s*.315,.784),.019,D)
def suspension(f,s):
    if K==2:return
    p=Vec((f*.66,s*.332,.332))
    rod((f*.66,0,.373),p,.029,M)
    for h in ([-.04,.061] if not K else [-.04]):
        rail([(f*.53,s*.099,.337+h),p+Z*h,(f*.793,s*.097,.351+h)],.018,D,6 if not K else 4)
    if K:return
    a=p+Z*.038-Y*.032*s;b=Vec((f*.582,.164*s,.673))
    v=b-a
    rod(a,b,.021,M)
    u,w,_=basis(v)
    rail([a+v*(.1+.817*t)+.039*(u*cos(12*pi*t)+w*sin(12*pi*t)) for t in np.linspace(0,1,44)],.008,O,5)
    for t in (.072,.92):rod(a+v*t,a+v*(t+.044),.048,D,10)
    for t in (.18,.72):rod(p.lerp(Vec((f*.66,0,.373)),t),p.lerp(Vec((f*.66,0,.373)),t+.12),.043,B)
def body():
    loft([(-1.019,.233,.573,.787),(-.73,.278,.387,.838),(-.31,.193,.279,.778),(.245,.199,.277,.807),(.771,.254,.399,.821),(1.028,.208,.518,.748)],D)
    loft([(-.73,.201,.715,.843),(-.42,.235,.59,.854),(-.183,.184,.539,.789),(.075,.185,.55,.796),(.283,.291,.628,.91),(.448,.312,.747,.912),(.82,.273,.78,.847)],R)
    loft([(-.481,.164,.829,.872),(-.428,.207,.815,.937),(-.314,.215,.806,.945),(-.095,.148,.774,.872),(.068,.135,.786,.858),(.215,.118,.817,.902),(.278,.106,.874,.919)],B,.31)
    for s in (-1,1):
        for f in (-1,1):
            mudguard(f,s);suspension(f,s)
        box(0,.353*s,.35,.542,.376,.064,D)
        if K!=2:
            loft([(-.389,.074,.676,.793,s*.216),(-.167,.052,.548,.725,s*.179),(.045,.054,.525,.703,s*.178),(.293,.054,.658,.862,s*.25)],T,.24)
            rod((-.294,s*.519,.364),(.306,s*.519,.364),.021,M)
        if not K:
            for j in range(8):box(-.201+j*.057,s*.374,.389,.022,.261,.017,B,.004)
            disc((-.055,.18*s,.498),Y*s,.116,.061,M,16)
            disc((-.055,.243*s,.498),Y*s,.084,.013,D,16)
            for j in range(6):
                a=tau*j/6
                disc((-.055+.098*cos(a),.242*s,.498+.098*sin(a)),Y*s,.007,.009,G,6)
            for j in range(6):box(.151,.207*s,.455+j*.023,.146,.069,.012,M,.003)
            rail([(-.487,.195*s,.594),(-.263,.255*s,.425),(-.174,.268*s,.393),(.156,.268*s,.393),(.347,.274*s,.576)],.018,D)
            rail([(-.47,s*.163,.863),(-.428,s*.206,.906),(-.314,s*.215,.91),(-.104,.149*s,.84),(.063,.136*s,.835),(.217,.116*s,.885)],.004,T,5)
    for f in (-1,1):racks(f)
    if K!=2:
        for f in (-1,1):
            box(f*.66,0,.358,.208,.229,.173,D)
            beam((f*.647,0,.379),(f*.315,0,.421),.12,.083,M,0)
    if not K:
        cyl((-.576,-.242,.592),(-1.011,-.242,.598),.071,M,14)
        disc((-.999,-.242,.598),-X,.052,.038,G)
        disc((-1.037,-.242,.598),-X,.038,.002,B)
        box(-.884,0,.362,.295,.078,.058,M)
        disc((-1.012,0,.37),Z,.024,.044,G)
        disc((.348,0,.91),Z,.059,.028,D)
        disc((.348,0,.938),Z,.042,.006,M)

def trim():
    if K==2:
        box(1.034,0,.634,.067,.406,.266,D)
        box(-1.04,0,.71,.065,.713,.097,D)
    else:
        loft([(.746,.361,.637,.834),(.963,.374,.563,.807),(1.046,.241,.518,.766)],R,.19)
        box(1.049,0,.64,.041,.403,.256,B)
        box(-1.011,0,.709,.084,.783,.112,D)
        rail([(1.005,-.405,.695),(1.052,-.212,.655),(1.067,-.152,.469),(1.067,.152,.469),(1.052,.212,.655),(1.005,.405,.695)],.025,D,8 if not K else 4)
    if not K:
        for s in (-1,1):
            beam((.964,s*.235,.708),(.901,s*.448,.745),.126,.106,D,.023,up=X)

            for u in range(3):beam((.113-u*.053,s*(.235-.012*u),.607),(.194-u*.053,s*(.273-.013*u),.721),.012,.029,M,0)
        for j in range(6):box(1.071,0,.543+j*.036,.018,.381,.014,M,.004)
        for s in (-1,1):
            rail([(.729,s*.103,.425),(1.064,s*.128,.459),(1.064,s*.154,.679),(1.019,s*.222,.754)],.019,M)
            rail([(1.047,s*.168,.488),(.981,s*.394,.556),(.955,s*.467,.691)],.018,D)
            box(-1.008,s*.141,.574,.061,.041,.246,M)
        box(1.061,0,.448,.062,.243,.101,D)
        box(1.096,0,.45,.013,.162,.055,G)
        box(1.105,0,.45,.016,.129,.026,B)
        box(-1.037,0,.611,.032,.218,.14,W)
        box(-1.051,0,.755,.028,.478,.036,R)
    for s in [-1,1]:
        part('body')
        if K!=2:
            beam((1.025,s*.214,.703),(.965,s*.478,.747),.097,.118,B,.018,up=X)
        part('lights_front')
        beam((1.062,s*.245,.713),(1.015,s*.453,.751),.014,.066,G,0,up=X)
        if not K:
            for t in (0,1,2):
                p=Vec((1.067-.014*t,s*(.287+.061*t),.718+.013*t))
                disc(p,X,.028,.012,D,10)
                disc(p+X*.012,X,.019,.004,W,10)
            rail([(1.082,s*.241,.752),(1.031,s*.436,.794),(1.021,s*.458,.776)],.009,W,5)
        part('lights_rear')
        box(-1.058,s*.327,.713,.042,.168,.079,R,.016)
        if not K:
            for j in range(3):box(-1.081,s*(.283+.043*j),.714,.01,.024,.049,O,.003)
    part('handlebar',(.243,0,1.049))
    rod((.317,0,.858),(.211,0,1.092),.038,D)
    box(.22,0,1.068,.158,.218,.123,D,.032)
    if K==2:
        rod((.138,-.458,1.179),(.138,.458,1.179),.041,D,5)
        rod((.228,0,1.102),(.139,0,1.179),.037,D,4)
        return
    rail([(.093,-.457,1.169),(.172,-.216,1.17),(.211,-.109,1.078),(.211,.109,1.078),(.172,.216,1.17),(.093,.457,1.169)],.017,M)
    for s in [-1,1]:
        rod((.14,.309*s,1.17),(.088,.46*s,1.169),.025,B)
        if K:beam((.246,.244*s,1.166),(.202,.467*s,1.18),.053,.109,R,.018,up=X)
        else:
            loft([(.147,.028,1.152,1.184,s*.462),(.21,.081,1.135,1.212,s*.396),(.246,.102,1.124,1.22,s*.344),(.26,.061,1.156,1.217,s*.318)],R,.32)
            rail([(.179,.461*s,1.157),(.234,.401*s,1.143),(.253,.267*s,1.138)],.009,D,5)
            rod((.253,.263*s,1.146),(.151,.29*s,1.164),.01,M)
        if not K:
            box(.151,s*.291,1.17,.085,.061,.072,D)
            box(.127,s*.298,1.193,.046,.023,.03,O)
            rail([(.15,.295*s,1.172),(.207,.314*s,1.168),(.164,.436*s,1.15)],.009,G)
            rail([(.155,.275*s,1.153),(.295,.233*s,1.087),(.343,.153*s,1.002),(.273,.056*s,.923)],.006,B)
            rail([(.092,.461*s,1.17),(.177,.488*s,1.172),(.216,.451*s,1.18)],.012,D)
            for j in range(6):
                a=Vec((.137-.008*j,s*(.32+.024*j),1.169))
                rod(a,a+Y*s*.005,.026,T,8)
    if not K:
        beam((.146,0,1.089),(.216,0,1.148),.168,.041,D,.011)
        beam((.128,0,1.103),(.192,0,1.158),.128,.01,M,.004)
        beam((.127,0,1.113),(.183,0,1.161),.108,.008,T)
def make(i,k):
    global data,axes,K
    data={};axes={};K=k
    part('body');body();trim()
    for f in (-1,1):
        for s in (-1,1):wheel(f,s)
    for name,(v,*_) in data.items():
        if name.startswith('wheel'):
            low=min(p[2] for p in v)
            scale=.33/(.33-low)
            center=axes[name].x
            v[:]=[(center+(x-center)*scale,y,.33+(z-.33)*scale) for x,y,z in v]
    return data,axes

