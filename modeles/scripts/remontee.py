import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
names=['siege','pylone','gare_basse','gare_haute']
N=2048
D,G,M,B,R,W,O,U,Y,T,A,C,L,P,S,K=range(16)
def tile(c):
    x,y=512*(c%4),512*(c//4)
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
def rod(a,b,r,n,c,r2=None):
    v=Vec(b)-Vec(a)
    lathe(a,v,[(0,r),(v.length,r if r2 is None else r2)],n,c)
def vertical(x,y,prof,n,c,**kw):lathe((x,y,0),(0,0,1),prof,n,c,**kw)
def block(p,dims,c,cut=.01):
    x,y,z=p;a,b,h=[v/2 for v in dims];e=min(cut,a*.68,b*.68)
    xy=[(-a,-b+e),(-a+e,-b),(a-e,-b),(a,-b+e),(a,b-e),(a-e,b),(-a+e,b),(-a,b-e)] if e else [(-a,-b),(a,-b),(a,b),(-a,b)]
    a,b=[[add((x+u,y+v,z+w)) for u,v in xy] for w in [-h,h]]
    band(a,b,c);face(a[::-1],c);face(b,c)

def tube(path,r,n,c,ref=(1,0,0),cap=True):
    path=list(map(Vec,path));a=None;d=0
    for i,p in enumerate(path):
        axis=((p-path[i-1]).normalized() if i else Vec())+((path[i+1]-p).normalized() if i<len(path)-1 else Vec())
        u,v,w=basis(axis)
        v=w.cross(Vec(ref)).normalized();u=v.cross(w)
        b=[add(p+r*(u*cos(2*pi*j/n)+v*sin(2*pi*j/n))) for j in range(n)]
        if a:
            h=d+(p-path[i-1]).length
            band(a,b,c,n>4,d/total,h/total);d=h
        else:
            total=sum((q-p).length for p,q in zip(path,path[1:]))
            if cap:face(b[::-1],c)
        a=b
    if cap:face(b,c)
def beam(p,q,w,h,c,cut=0):
    p,q=Vec(p),Vec(q);d=q-p
    x=Vec((0,0,1)).cross(d).normalized();y=d.normalized().cross(x)
    start=len(V);block((0,0,0),(w,h,d.length),c,cut)
    for i in range(start,len(V)):
        a,b,t=V[i];V[i]=tuple((p+q)*.5+x*a+y*b+d.normalized()*t)
def tray(p,sx,sy,r,profile,n,colors,tilt=0):
    rot=Matrix.Rotation(tilt,3,'Y')
    prev=None
    for j,(z,t) in enumerate(profile):
        xy=[]
        for i in range(4):
            x=(sx*.5-r)*(1 if i in (0,3) else -1)
            y=(sy*.5-r)*(1 if i<2 else -1)
            for a in np.linspace(i*pi/2,(i+1)*pi/2,n+1):
                xy.append((x+(r-t)*cos(a),y+(r-t)*sin(a)))
        row=[add(Vec(p)+rot@Vec((x,y,z))) for x,y in xy]
        uv=[(.5+x/sx,.5+y/sy) for x,y in xy]
        if prev is None:face(row[::-1],colors[0],uv[::-1])
        else:
            dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy+[xy[0]],axis=0),axis=1))]
            dist/=dist[-1]
            for i in range(len(row)):
                l=(i+1)%len(row);v=dist[i];w=dist[i+1]
                face([prev[i],prev[l],row[l],row[i]],colors[j-1],[(v,0),(w,0),(w,1),(v,1)],n>1 and i%(n+1)!=n)
        prev=row
    face(row,colors[-1],uv)
def seat(k):
    if k==2:
        profile=[(-.429,-2.1),(-.32,-2.1),(-.268,-2.7),(.29,-2.7),(.29,-2.83),(-.375,-2.83)]
        sides=[[add((x,y,z)) for x,z in profile] for y in (-1.05,1.05)]
        band(*sides,B);face(sides[0][::-1],B);face(sides[1],B)
        rod((-.27,0,-2.16),(0,0,.057),.065,3,G)
        for s in (-1,1):rod((-.27,s,-2.14),(-.21,0,-1.47),.043,3,G)
        return
    if not k:
        for i in range(4):
            y=(i-1.5)*.49
            for back in (False,True):
                tray((-.279 if back else .012,y,-2.369 if back else -2.7),.584,.477,.059,[(-.102,.023),(-.08,0),(-.025,0),(-.008,.009),(0,.03)],2,[B,D,B,T,T],pi/2+.116 if back else 0)
    else:
        for i in range(4):
            y=(i-1.5)*.49
            block((0,y,-2.75),(.57,.478,.1),T,.04)
            block((-.309,y,-2.38),(.106,.478,.597),T,.04)
    n=5 if k else 8
    for s in (-1,1):
        y=s*1.011
        tube([(.25,y,-2.853),(-.264,y,-2.853),(-.345,y,-2.79),(-.401,y,-2.109),(-.345,y,-2.005),(-.234,y,-1.914),(-.206,y*.32,-1.674),(-.206,0,-1.649)][::1] if not k else [(.25,y,-2.853),(-.345,y,-2.853),(-.39,y,-2.07),(-.206,0,-1.649)],.039,n,G,(0,1,.25))
        if not k:
            rod((-.356,y,-2.29),(.216,y,-2.403),.029,7,G)
            rod((.216,y,-2.403),(.24,y,-2.84),.025,7,G)
    for x,z in [(.195,-2.841),(-.21,-2.841),(-.353,-2.41)]:
        rod((x,-1.014,z),(x,1.014,z),.046,n,M)
    tube([(-.206,0,-1.65),(-.194,0,-1.4),(-.046,.316,-.81),(0,.39,-.684),(0,.39,-.092),(0,.33,.041),(0,.076,.056)] if not k else [(-.206,0,-1.65),(0,.39,-.74),(0,.39,.052),(0,0,.052)],.059,n,G)
    if k:rod((-.21,0,.052),(.21,0,.052),.053,n,M)
    else:
        profile=[(-.062,.003),(-.062,.066),(-.041,.092),(.043,.092),(.064,.061),(.064,.003),(.026,.003),(.017,.019),(0,.026),(-.017,.019),(-.026,.003)]
        sections=[[add((x,y,z)) for y,z in reversed(profile)] for x in (-.217,.217)]
        band(*sections,M);face(sections[0][::-1],M);face(sections[1],M)
    if not k:
        block((0,.176,.066),(.194,.26,.112),G,.032)
        for x in (-.166,.166):
            block((x,0,.069),(.046,.137,.073),G,.012)
        rod((-.124,.198,.067),(.124,.198,.067),.066,10,D)
        rod((-.21,0,-1.55),(-.21,0,-1.72),.102,10,M)
        for x in (-.079,.079):
            vertical(x,.178,[(.107,.023),(.146,.023)],6,G)
        for y in (-.967,.967):
            rod((-.371,y-.061,-2.14),(-.371,y+.061,-2.14),.078,10,D)
def bar(k):
    if k==2:
        rod((.817,-1,-.289),(.817,1,-.289),.052,3,D)
        for s in (-1,1):rod((0,s*.967,0),(.841,s*.967,-.297),.035,3,G)
        tube([(.82,0,-.29),(.777,0,-.973)],.03,3,M,cap=False)
        tube([(.777,-.809,-.973),(.777,.809,-.973)],.05,3,B,cap=False)
        return
    path=[(0,-.963,0),(.702,-.963,-.252),(.811,-.926,-.289),(.833,-.847,-.298),(.833,.847,-.298),(.811,.926,-.289),(.702,.963,-.252),(0,.963,0)]
    tube(path if not k else [path[i] for i in [0,2,5,7]],.032,5 if k else 8,G,(0,0,1))
    rod((.833,-.856,-.298),(.833,.856,-.298),.047,6 if k else 12,B)
    for s in (-1,1):
        y=s*.49
        tube([(.833,y,-.299),(.766,y,-.881),(.785,y,-.967)],.025,5 if k else 8,G,(0,1,0))
        block((.79,y,-.974),(.11,.759,.044),D,.021 if not k else 0)
        if not k:
            for a in (-1,1):block((.79,y+a*.188,-.949),(.102,.282,.012),P,.005)
            rod((.833,y-.053,-.298),(.833,y+.053,-.298),.05,9,Y)
def foot(k):
    if k==2:block((0,0,.1),(1.29,1.29,.8),C,0);return
    tray((0,0,0),1.31,1.31,.092,[(-.3,0),(.37,0),(.41,.045)],1,[C,C,C])
    vertical(0,0,[(.41,.551),(.476,.551),(.5,.375)],12 if k else 24,M)
    if not k:
        for j in range(12):
            t=j*pi/6
            vertical(.462*cos(t),.462*sin(t),[(.476,.043),(.5,.043)],6,G)
def shaft(k):
    vertical(0,0,[(0,.35),(2,.35)],[32,16,6][k],G,caps=False)
    if k==2:return
    for y in (-.205,.205):
        block((-.465,y,1),(.048,.033,2),M,0)
        for z in (.17,1.17):block((-.362,y,z),(.211,.036,.047),M,0)
    for j in range(8):rod((-.465,-.205,.125+.25*j),(-.465,.205,.125+.25*j),.018,6 if not k else 4,G)
def head(k):
    if k==2:
        block((0,0,-.428),(.49,5.04,.294),M,0)
        for s in (-1,1):block((0,s*2.52,-.213),(3.36,.32,.429),G,0)
        for s in (-1,1):
            rows=[[add((x,s*y,z)) for y,z in [(1.631,-.316),(1.631,-.226),(2.391,-.226),(2.391,-.316)]] for x in (-1.669,1.669)]
            for j in range(3):
                ids=[rows[0][j],rows[1][j],rows[1][j+1],rows[0][j+1]]
                face(ids if s>0 else ids[::-1],P)
            tube([(-1.36,s*1.69,-.32),(-1.36,s*1.69,.67),(1.36,s*1.69,.67),(1.36,s*1.69,-.32)],.037,4,G,(0,1,0),False)
        return
    block((0,0,-.46),(.52,4.982,.282),G,.044)
    vertical(0,0,[(-.602,.401),(-.538,.401),(-.306,.343)],12 if k else 20,M)
    for s in (-1,1):
        y=2.6*s
        block((0,1.957*s,-.262),(3.342,.641,.086),P,.027 if not k else 0)
        block((0,2.421*s,-.291),(2.14,.119,.192),M,.042 if not k else 0)
        for j in (-1,1):
            block((j*.963,2.48*s,-.218),(1.232,.105,.157),G,.048 if not k else 0)
            for dx in (-.486,.486):
                x=j*.963+dx
                if k:rod((x,y-.089,-.224),(x,y+.089,-.224),.224,8,B)
                else:
                    lathe((x,y,-.224),(0,s,0),[(-.104,.153),(-.079,.229),(-.051,.229),(-.047,.224),(.047,.224),(.051,.229),(.079,.229),(.088,.171)],12,[G,M,B,B,B,M,G,G])
                    rod((x,y+s*.085,-.224),(x,y+s*.119,-.224),.072,8,M)
        if not k:
            for x in (-.963,.963):
                rod((x,s*2.347,-.235),(x,s*2.569,-.235),.093,10,M)
                rod((x,s*2.555,-.235),(x,s*2.603,-.235),.054,6,G)
            for x in (-1.36,1.36):
                beam((x,s*1.72,-.323),(0,s*.392,-.53),.086,.092,G)
                rod((x,s*1.69,-.24),(x,s*1.69,.67),.024,6,G)
            rod((0,s*1.69,-.24),(0,s*1.69,.67),.024,6,G)
            for z in (.22,.67):rod((-1.385,s*1.69,z),(1.385,s*1.69,z),.024,6,G)
        else:
            tube([(-1.36,s*1.69,-.24),(-1.36,s*1.69,.67),(1.36,s*1.69,.67),(1.36,s*1.69,-.24)],.029,4,G,(0,1,0))

def wheel(k):
    n=[64,32,12][k]
    profile=[(-.153,2.426),(-.153,2.573),(-.122,2.6),(-.076,2.6),(-.053,2.572),(.053,2.572),(.076,2.6),(.122,2.6),(.153,2.573),(.153,2.426)]
    if not k:vertical(0,0,profile,n,[U,U,G,M,B,M,G,U,U,M],caps=False,loop=True)
    else:vertical(0,0,[(-.149,2.421),(-.149,2.6),(.149,2.6),(.149,2.421)],n,U,caps=False,loop=True)
    vertical(0,0,[(-.24,.354),(-.18,.45),(.196,.45),(.239,.358)] if k<2 else [(-.22,.42),(.22,.42)],n,M)
    count=10 if k<2 else 5
    for i in range(count):
        a=2*pi*i/count;x=cos(a);y=sin(a)
        beam((.398*x,.398*y,0),(2.45*x,2.45*y,0),.147,.197,U,.025 if not k else 0)
        if not k:
            beam((.426*x,.426*y,-.11),(2.444*x,2.444*y,-.11),.192,.032,G)
            beam((1.68*x,1.68*y,0),(2.43*cos(a+.215),2.43*sin(a+.215),0),.088,.11,M)
            vertical(.29*x,.29*y,[(-.269,.032),(-.239,.032)],6,G)
    if not k:vertical(0,0,[(-.284,.214),(-.24,.246)],20,G)
def hut(k):
    if k==2:
        block((0,0,.545),(2.82,2.82,1.09),A,0)
        block((0,0,1.836),(2.8,2.8,1.492),L,0)
        block((0,0,2.656),(3,3,.158),D,0)
        return
    tray((0,0,0),2.852,2.852,.054,[(0,0),(.171,0),(.201,.025)],1,[C,C,C])
    block((0,0,.631),(2.775,2.775,.862),A,.028)
    block((0,0,1.75),(2.712,2.712,1.397),L,.023)
    for z,b,t,c in [(1.051,2.886,.086,M),(2.437,2.866,.137,U),(2.566,2.805,.13,A),(2.689,3,.139,D)]:
        block((0,0,z),(b,b,t),c,.035)
    for i in range(4):
        rot=Matrix.Rotation(i*pi/2,3,'Z')
        def box(x,y,z,a,b,h,c,e=.008):
            block(rot@Vec((x,y,z)),(a,b,h) if i%2==0 else (b,a,h),c,e if not k else 0)
        box(1.356,1.356,1.307,.135,.135,2.258,M)
        for t in [-.45,.45]:box(1.377,t,1.746,.098,.064,1.358,D)
        if not k:
            for j in range(16):
                y=-1.219+j*.1625
                if i==0 and abs(y)<.45:continue
                box(1.393,y,.607,.043,.157,.821,A)
            for y in [-.903,0,.903]:
                for z in [1.124,2.341]:box(1.368,y,z,.041,.849,.041,G)
            box(1.374,0,2.116,.053,2.725,.044,D)
            for y in (-1.354,1.354):
                for z in [.317,.902,2.468]:
                    u=rot@Vec((1.433,y,z))
                    rod(u-rot@Vec((.012,0,0)),u+rot@Vec((.009,0,0)),.019,6,G)
        if i==0:
            box(1.432,0,.622,.055,.871,.898,U)
            for y in (-.448,.448):box(1.44,y,1.245,.054,.068,2.228,D)
            box(1.409,0,1.696,.039,.834,1.253,L)
            if not k:
                box(1.479,-.322,1.174,.038,.037,.315,G)
                box(1.457,0,.276,.01,.764,.145,M)
    if not k:
        for i in range(15):block((i*.202-1.414,0,2.771),(.023,2.982,.032),M,.006)
        for y in [-1.352,1.352]:block((1.439,y,2.485),(.093,.18,.085),W,.013)
def station(k):
    length=8.36 if low else 6.46
    mid=length*.5-2.95
    top=5.32 if low else 4.589
    end=mid+length*.5
    n=[10,5,2][k]
    # Concrete plinth, inclined portal, bearing saddle
    if k==2:
        block((.704,0,.211),(1.975,1.866,.422),C,0)
        beam((.812,0,.41),(.065,0,3.073),1.032,1.109,G)
        block((.06,0,2.951),(1.649,1.382,.224),D,0)
    else:
        tray((.704,0,0),1.975,1.866,.12,[(0,0),(.354,0),(.423,.069)],1,[C,C,C])
        block((.794,0,.476),(1.56,1.505,.136),M,.088)
        for s in (-1,1):
            beam((.805,.477*s,.529),(.038,.477*s,2.92),.362,.812,G,.078)
            beam((1.208,.477*s,.788),(.444,.477*s,2.935),.207,.084,U,.019)
            if not k:
                for x in [.158,1.42]:
                    for y in (.22,.647):vertical(x,s*y,[(.543,.051),(.605,.051)],6,G)
                for t in (.19,.819):
                    x=.805-.767*t;z=.529+2.391*t
                    rod((x,s*.637,z),(x,s*.703,z),.128,12,M)
                    rod((x,s*.692,z),(x,s*.718,z),.061,6,G)
        block((.088,0,2.906),(1.603,1.437,.217),M,.087)
        vertical(0,0,[(3.006,.477),(3.052,.477),(3.1,.328)],n*3,G)
    vertical(0,0,[(3.513,.286),(3.793,.286)],n*4,M)
    if k==2:
        tray((mid,0,0),length,5.87,2.41,[(3.68,.17),(3.901,0),(top,.157)],n,[D,U,W])
        if low:block((1.61,0,top+.248),(3.903,2.43,.553),M,.351)
        return
    prof=[(3.683,.381),(3.745,.244),(3.828,.088),(3.936,.014),(4.016,0),(4.086,0),(top-.261,.08),(top-.16,.129),(top-.11,.166),(top-.045,.238),(top,.43)]
    cols=[D,M,U,U,O,U,U,W,W,W,S]
    if k:prof=[prof[i] for i in (0,3,5,7,10)];cols=[M,O,U,W,S]
    tray((mid,0,0),length,5.87,2.41,prof,n,cols)
    if low:
        tray((1.61,0,top-.034),3.903,2.43,.492,[(0,0),(.155,0),(.44,.217),(.487,.304)],n,[D,M,W,S])
        for s in (-1,1):
            block((1.61,s*1.154,top+.206),(2.792,.114,.244),D,.035)
            if not k:
                for j in range(4):block((1.61,s*(1.231-.036*j),top+.125+j*.054),(2.75,.066,.023),G,.008)
        for x in [.831,2.42]:
            vertical(x,0,[(top+.45,.574),(top+.53,.574)],n*3,D)
            if not k:
                for j in range(-5,6):
                    a=sqrt(.568**2-(.099*j)**2)
                    rod((x-a,.099*j,top+.537),(x+a,.099*j,top+.537),.012,5,G)
    if k:
        for s in (-1,1):
            if low:
                for j in range(3):block((mid-1.16+j*1.154,s*2.91,4.62),(.96,.105,.544),L,.04)
            tube([(1.849,s*.26,.02),(1.849,s*.26,2.497),(.78,s*.26,2.835)],.037,4,G,(0,1,0))
        for j in range(10):rod((1.849,-.26,.144+j*.25),(1.849,.26,.144+j*.25),.023,4,M)
        block((1.632,0,.198),(.65,.778,.382),C,.046)
    if not k:
        for s in (-1,1):
            length2=length-4.82
            for j in range(1,5):
                x=mid+length2*(j/5-.5)
                beam((x,s*2.941,4.085),(x,s*2.856,top-.235),.018,.021,M)
            if low:
                for j in range(3):
                    x=mid-1.16+j*1.154
                    block((x,s*2.905,4.623),(.952,.082,.553),D,.04)
                    block((x,s*2.951,4.623),(.862,.03,.454),L,.014)
                    for dx in [-.434,.434]:
                        for z in [4.39,4.85]:rod((x+dx,s*2.94,z),(x+dx,s*2.968,z),.017,6,G)
            for x in [-.932,.827,1.79]:
                block((x,s*1.847,3.71),(.65,.147,.089),M,.019)
                block((x,s*1.847,3.653),(.572,.115,.032),W,.011)
        for i in range(-5,6):
            y=.398*i
            block((mid,y,top+.006),(length-1.023-.28*y*y,.031,.023),G,.011)
        for s in (-1,1):
            # Service ladder up the centre, clear of the two chair paths
            tube([(1.849,s*.26,.02),(1.849,s*.26,2.497),(1.64,s*.26,2.679),(.78,s*.26,2.835)],.037,8,G,(0,1,0))
        for j in range(10):rod((1.849,-.26,.144+j*.25),(1.849,.26,.144+j*.25),.023,7,M)
        block((1.632,0,.198),(.65,.778,.382),C,.046)
        if low:
            vertical(0,0,[(3.539,.398),(3.574,.515),(3.668,.515),(3.714,.603)],16,U)
        else:
            for sign in (-1,1):
                for i in range(7):
                    x=-.438+.146*i
                    beam((x,sign*2.937,4.118),(x+.073,sign*2.886,4.295),.047,.031,D)
            vertical(0,0,[(top,.531),(top+.062,.531),(top+.109,.397)],24,M)
            for i in range(8):
                vertical(.46*cos(i*pi/4),.46*sin(i*pi/4),[(top+.071,.032),(top+.102,.032)],6,G)
def make(name,k):
    global V,F,UV,SM,low
    low=name=='gare_basse'
    parts={}
    specs=[('chair',seat,(0,0,0)),('bar',bar,(-.371,0,-2.14))] if name=='siege' else [('pied',foot,(0,0,0)),('module',shaft,(0,0,.5)),('head',head,(0,0,3.102))] if name=='pylone' else [('station',station,(0,0,0)),('bullwheel',wheel,(0,0,3.3)),('hut',hut,(0,8,0))]
    for label,fn,pos in specs:
        V=[];F=[];UV=[];SM=[];fn(k)
        if name=='gare_haute' and label=='station':V=[(-x,-y,z) for x,y,z in V]
        parts[label]=(pos,V,F,UV,SM)
    return parts
if '--test' in sys.argv:
    for name in names:
        for k in range(3):
            parts=make(name,k)
            counts={key:sum(len(f)-2 for f in val[2]) for key,val in parts.items()}
            coords=np.concatenate([np.array(v)+p for p,v,*_ in parts.values()])
            print(name,k,sum(counts.values()),counts,np.ptp(coords,axis=0).round(3))

