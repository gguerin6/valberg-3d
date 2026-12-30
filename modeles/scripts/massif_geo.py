import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names=['motoneige','tracteur_chargeur','tracteur_alpin']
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

dims=[(3.28,1.14,1.39),(5.84,2.38,3.04),(3.36,1.78,2.22)]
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
def lamps(x,z,y,w,h,d=1,roundlight=False):
    for sign in (-1,1):
        a=y*sign
        if not K:
            part('body')
            oval(x-d*.036,a,z,w*1.25,h*1.32,d,5,.048,16 if roundlight else 8)
        part('lights_front' if d==1 else 'lights_rear')
        c=13 if d==1 else 9
        if K==2:frontpanel(x,a,z,w,h,c,d)
        elif K:oval(x,a,z,w,h,d,c,.021,6)
        elif roundlight:
            oval(x+d*.012,a,z,w,h,d,7,.021,16)
            oval(x+d*.033,a,z,w*.84,h*.84,d,11 if d>0 else 9,.01,16)
            oval(x+d*.044,a,z,w*.54,h*.56,d,c,.01,12)
        else:
            oval(x+d*.012,a,z,w,h,d,c,.016,8)
            frontpanel(x+d*.029,a,z,w*.88,h*.135,5,d)
            if d==1:
                for t in [-.23,.23]:oval(x+d*.029,a+t*w,z+.1*h,w*.29,h*.57,d,8,.01,8)
    part('body')
def blink(x,y,z):
    for sign in [1,-1]:
        part('indicator_'+('L' if sign==1 else 'R'))
        if K:frontpanel(x,sign*y,z,.063,.036,10)
        else:oval(x,sign*y,z,.087,.043,1,10,.019,8)
    part('body')
def beacon(x,y,z,r=.095):
    part('beacon',(x,y,z-.18))
    if K==2:disc((x,y,z-.16),Z,r,.16,10,4)
    else:
        lathe((x,y,z),Z,[(-.20,r),(-.17,r*1.15),(-.135,r*1.12),(-.13,r),(-.024,r*.87),(0,r*.67)],lvl(12,6,4),[5,5,6,10,10])
    part('body')
def mirror(x,y,z,yout,down=False):
    if K==2:return
    for s in (-1,1):
        q=Vec((x,s*(yout-.049),z))
        beam((x-.093,s*y,z+(.26 if down else -.081)),q+Z*(.105 if down else 0),.033,.036,5)
        if down:box(*q,.117,.096,.267,5,.029)
        else:box(*q,.14,.098,.099,5,.025)
        if not K:frontpanel(x-(.059 if down else .071),q.y,z,.078,.22 if down else .072,7,-1)
def cab(rows,c=0,pillars=(),roof=.07):
    # bottom and crown per longitudinal station, separate glass
    part('glass')
    for j,(x,b,t,w,u) in enumerate(rows):
        if j:
            for s in (-1,1):
                patch([(a,s*v,h),(x,s*w,b),(x,s*u,t),(a,s*q,g)],12,s>0)
        else:patch([(x,-w,b),(x,w,b),(x,u,t),(x,-u,t)],12,True)
        a,h,g,v,q=x,b,t,w,u
    patch([(x,-w,b),(x,w,b),(x,u,t),(x,-u,t)],15)
    part('body')
    loft([(x,q+.009,t-.01,t+roof) for x,b,t,w,q in rows],c)
    if K==2:return
    for s in [-1,1]:
        for j in pillars:
            x,b,t,w,u=rows[j]
            beam((x,w*s,b-.018),(x,u*s,t+.015),.042,.058 if j else .091,c if j in (0,len(rows)-1) else 5,.006)
        for A,B in zip(rows,rows[1:]):
            if not K:beam((A[0],A[3]*s,A[1]),(B[0],B[3]*s,B[1]),.033,.031,5)


def coil(a,b,r):
    a=Vec(a);v=Vec(b)-a
    u,w,_=basis(v)
    rod(a,b,r*.44,G)
    if K:return
    for t in (.064,.886):rod(a+v*t,a+v*(t+.052),r*1.14,D,10)
    rail([a+v*(.116+.77*t)+r*(u*cos(14*pi*t)+w*sin(14*pi*t)) for t in np.linspace(0,1,61)],r*.158,O,6)
def ski(s):
    y=.48*s
    part('ski_'+('L' if s>0 else 'R'),(.842,y,.117))
    stations=[(.323,.054,.064,.095),(.384,.083,.012,.057),(.55,.088,0,.052),(.83,.086,0,.046),(1.136,.09,0,.051),(1.318,.089,.028,.081),(1.485,.078,.099,.149),(1.595,.052,.203,.241),(1.632,.023,.264,.296)]
    if K==2:stations=stations[::2]
    loft([(x,w,b,t,y) for x,w,b,t in stations],D,.28)
    if K!=2:
        rail([(1.242,y,.058),(1.342,y,.217),(1.411,y,.277),(1.561,y,.304),(1.626,y,.278)],.019,O,8 if not K else 4)
        beam((.643,y,.056),(1.184,y,.062),.033,.036,M,.007)
        box(.839,y,.094,.174,.083,.096,D)
        if not K:
            for a in [-1,1]:
                rail([(.404,y+.061*a,.051),(.822,y+.066*a,.048),(1.209,y+.066*a,.059),(1.401,y+.058*a,.108),(1.536,y+.036*a,.206)],.008,M)
                disc((.843,y+a*.043,.118),Y*a,.024,.016,G)
    part('body')
    beam((.842,y,.101),(.769,y,.415),.058,.064,M,.014)
    for z in ([.21,.381] if K!=2 else [.25]):
        for u in ([-.224,.213] if K!=2 else [0]):
            rod((.803+u,s*.165,z+.067),(.857-z*.19,y,z),.018 if not K else .023,D)
    if K!=2:
        coil((.821,.465*s,.216),(.694,.354*s,.646),.044)
        rod((.593,.142*s,.308),(.742,.473*s,.298),.013,G)
        if not K:
            for z in (.19,.382):disc((.857-z*.19,y+.027*s,z),Y*s,.021,.015,G,8)
def caterpillar():
    part('track',(-.598,0,.228))
    n=lvl(10,6,3)
    path=[(.131+.184*cos(t),.289+.184*sin(t)) for t in np.linspace(-1.06,pi/2,n+1)]
    path+=[(-1.297+.179*cos(t),.179+.179*sin(t)) for t in np.linspace(pi/2,1.5*pi,n+1)]+[(-.154,0)]
    path=[Vec((x,0,z)) for x,z in path]
    dist=[0]
    for j,p in enumerate(path):dist.append(dist[-1]+(path[(j+1)%len(path)]-p).length)
    for j,p in enumerate(path):
        a,b=p-path[j-1],path[(j+1)%len(path)]-p
        inward=(a.normalized()+b.normalized()).normalized().cross(Y)
        row=[add(p+Y*y+inward*r) for y,r in [(-.219,0),(.219,0),(.219,.037),(-.219,.037)]]
        if j:band(old,row,0,False,dist[j-1]/dist[-1],dist[j]/dist[-1])
        else:first=row
        old=row
    band(old,first,0,False,dist[-2]/dist[-1],1)
    for j in range(len(path)):
        for t in range(4):
            UV[16*j+4*t:16*j+4*t+4]=[(u*2048,v*2048) for u,v in [(dist[j]/dist[-1],0),(dist[j]/dist[-1],1),(dist[j+1]/dist[-1],1),(dist[j+1]/dist[-1],0)]]
    part('body')
    if K==2:
        box(-.588,0,.21,1.55,.39,.322,B);return
    for x,z,r in [(-1.297,.179,.141),(-.968,.125,.088),(-.684,.125,.088),(-.37,.125,.088),(-.137,.126,.089),(.131,.289,.144)]:
        rod((x,-.18,z),(x,.18,z),.024,M)
        for s in (-1,1):
            p=Vec((x,.137*s,z));d=Y*s
            if K:disc(p,d,r,.049,B,8)
            else:
                lathe(p,d,[(0,r*.86),(.006,r),(.049,r),(.054,r*.84),(.049,r*.61),(.057,r*.34),(.063,r*.32)],16,[B,B,B,M,D,G,M])
                disc(p+d*.064,d,r*.154,.006,D,8)
                for j in range(6):disc(p+d*.051+Vec((.68*r*cos(tau*j/6),0,.68*r*sin(tau*j/6))),d,r*.096,.005,B,6)
    for s in [-1,1]:
        beam((-1.29,.109*s,.143),(-.106,.109*s,.119),.042,.058,G)
        beam((-1.003,.089*s,.126),(-.659,.09*s,.424),.034,.051,M)
        beam((-.313,.098*s,.146),(-.095,.099*s,.461),.041,.051,D)
        if not K:
            coil((-.943,.103*s,.151),(-.344,.099*s,.349),.034)
            for x in [-1.017,-.554]:
                disc((x,s*.133,.309),Y*s,.066,.059,D,14)
    if not K:
        for j in range(27):
            x=-1.291+j*.043
            for s in (-1,1):box(x,.218*s,.016,.018,.02,.031,B,0)
def sled():
    if K!=2:
        box(.804,0,.298,.524,.355,.119,D,.027)
        box(.782,0,.236,.53,.238,.025,M)
        for t in (.58,1.016):
            rod((t,-.202,.27),(t,.202,.27),.034,D)
            if not K:
                for s in (-1,1):disc((t,s*.201,.27),Y*s,.021,.01,G)

    loft([(-1.583,.225,.481,.535),(-1.214,.253,.441,.538),(-.57,.246,.396,.557),(.027,.255,.305,.598),(.514,.269,.253,.619),(.952,.214,.306,.578),(1.212,.102,.456,.562)],M,.21)
    loft([(-1.087,.147,.529,.672),(-.981,.181,.516,.788),(-.816,.194,.497,.805),(-.48,.173,.485,.744),(-.179,.122,.489,.706),(.059,.136,.558,.751),(.181,.153,.579,.801)],B,.28)
    loft([(-.222,.135,.523,.691),(.045,.198,.543,.804),(.268,.282,.433,.951),(.5,.32,.412,.942),(.77,.312,.466,.845),(1.119,.191,.51,.674),(1.207,.128,.502,.59)],D,.22)
    loft([(.147,.154,.724,.803),(.29,.215,.78,.967),(.418,.261,.796,1.014),(.604,.248,.779,.974),(.855,.184,.731,.864),(1.131,.109,.603,.681)],O,.23)
    for s in (-1,1):
        loft([(-.038,.033,.516,.658,.171*s),(.205,.098,.387,.789,.218*s),(.422,.115,.326,.823,.251*s),(.699,.089,.415,.818,.255*s),(.961,.064,.519,.724,.199*s),(1.123,.041,.556,.653,.139*s)],O,.22,False)
        beam((-1.257,.295*s,.484),(.271,.295*s,.345),.142,.036,M)
        if K!=2:
            rail([(-1.353,s*.235,.527),(-1.149,s*.376,.473),(.203,s*.376,.355),(.312,s*.308,.539)],.017,D)
            if not K:
                for j in range(20):box(-1.119+j*.067,.297*s,.493-j*.006,.026,.148,.014,G,.003)
                for j in range(5):
                    a=.445+j*.048
                    def vent(u):return .371-(u-.422)*.039
                    beam((a,vent(a)*s,.535+j*.016),(a+.059,vent(a+.059)*s,.674+j*.016),.013,.028,D,0)
                rail([(.237,.327*s,.464),(.422,.368*s,.412),(.686,.349*s,.493),(.925,.282*s,.58)],.011,B,6)
                rail([(.433,.372*s,.49),(.657,.356*s,.581),(.852,.304*s,.642)],.009,W,5)
                rail([(-1.026,s*.167,.703),(-.949,s*.185,.753),(-.8,s*.192,.751),(-.466,s*.171,.697),(-.185,s*.121,.675),(.021,s*.129,.702)],.006,O)
                rail([(.317,.296*s,.441),(.701,.308*s,.425),(1.119,.227*s,.529),(1.231,.131*s,.566),(1.231,0,.566)],.02,D)
                beam((.605,.164*s,.959),(.852,.129*s,.869),.047,.015,D)
        ski(s)
    part('body')
    if K!=2:
        rail([(-1.063,.21,.537),(-1.533,.23,.559),(-1.606,.201,.58),(-1.606,-.201,.58),(-1.533,-.23,.559),(-1.063,-.21,.537)],.021,D)
        for j in range(5):rod((-1.149-.086*j,-.205,.556),(-1.149-.086*j,.205,.556),.014,D)
        beam((-1.546,0,.499),(-1.625,0,.204),.433,.034,B)
        for s in (-1,1):
            beam((.796,s*.236,.787),(1.059,s*.167,.664),.116,.115,D,.021)
            if not K:
                if s==1:
                    for j in range(4):box(1.121+j*.014,0,.647-.026*j,.024,.247,.014,T,0)
    part('lights_front')
    for s in (-1,1):
        beam((.811,s*.263,.815),(1.079,s*.188,.687),.079,.047,C,.009)
        if not K:
            rail([(.807,s*.299,.844),(.928,s*.27,.788),(1.101,s*.193,.704)],.012,W)
            for j in range(2):disc((.986+j*.054,s*(.239-j*.017),.75-j*.025),Vec((.71,s*.5,.49)),.026,.018,W,10)
    part('lights_rear')
    box(-1.591,0,.513,.043,.346,.05,A)
    part('glass')
    for j in range(lvl(10,5,3)+1):
        a=2*j/lvl(10,5,3)-1
        row=[add((.539-.166*a*a-.27*t,.277*a*(1-.18*t),.944-.082*a*a+t*(.438-.153*a*a))) for t in (0,1)]
        if j:face([old[0],row[0],row[1],old[1]],12,sm=True)
        old=row
    part('body')
    if not K:
        rail([(.269-.166*a*a,.227*a,1.382-.235*a*a) for a in np.linspace(-1,1,17)],.009,D)
    part('handlebar',(.106,0,.894))
    rod((.187,0,.709),(.043,0,1.053),.035,D)
    if K==2:box(.026,0,1.114,.061,.799,.064,D)
    else:
        rail([(-.044,-.404,1.128),(.038,-.189,1.129),(.052,-.103,1.049),(.052,.103,1.049),(.038,.189,1.129),(-.044,.404,1.128)],.016,M)
        box(.071,0,1.059,.121,.219,.098,D)
        for s in (-1,1):
            rod((-.046,.406*s,1.129),(.011,.269*s,1.129),.024,B)
            beam((.024,.417*s,1.123),(.086,.241*s,1.146),.061,.085,O,.016,up=X)
            if not K:
                rail([(-.046,.406*s,1.129),(.023,.428*s,1.127),(.066,.367*s,1.138)],.012,D)
                rail([(.025,.245*s,1.115),(.112,.165*s,.967),(.149,.132*s,.812)],.005,B)
                beam((.004,.253*s,1.134),(.031,.379*s,1.097),.014,.018,G)
    caterpillar()
def make(i,k):
    global data,axes,K,I
    data={};axes={};K=k;I=i
    part('body')
    if i==0:sled()
    else:tractor(i)
    return data,axes
def wheels():
    for a in [1,-1]:
        x=a*(1.24 if I==1 else .882)
        r=(.564 if a==1 else .805) if I==1 else .51
        w=(.44 if a==1 else .56) if I==1 else .392
        for s in [1,-1]:
            p=Vec((x,s*((1.108 if I==1 else .873)-w/2),r))
            part('wheel_'+('F' if a>0 else 'R')+('L' if s>0 else 'R'),p)
            D=Y*s
            if K==2:
                lathe(p,D,[(-w*.5,r),(w*.5,r)],8,4)
                continue
            A=True
            R=r*(.912 if A and not K else 1)
            n=lvl(24,12,8)
            prof=[(-.5,.71),(-.5,.87),(-.35,.982),(-.23,1),(.26,1),(.41,.977),(.50,.874),(.51,.68),(.49,.60),(.50,.55),(.41,.49),(.41,.19),(.53,.165)] if not K else [(-.48,.95),(-.32,1),(.39,1),(.51,.61),(.51,.49)]
            lathe(p,D,[(w*u,R*v) for u,v in prof],n,([4]*8+[7,6,5,6,7]) if not K else [4,4,4,7,6])
            if K:continue
            if I!=0:
                lathe(p,D,[(.408*w,.516*r),(.461*w,.435*r),(.475*w,.234*r)],lvl(14,8,4),[7,7,6],caps=False)
            for j in range(6 if I!=3 else 8):
                t=tau*j/(6 if I!=3 else 8);u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
                q=p+D*w*.47
                if I==0:beam(q+.135*r*u,q+.54*r*u+v*r*.083,w*.062,r*.14,7,0)
                else:disc(p+D*w*.469+u*r*.36,D,.052*r,.008,5,5)
                disc(q+D*w*.035+u*r*.126,D,.022*r,.012,5,5)
            if A:
                for j in range(16):
                    for h in [-1,1]:
                        t=tau*(j+.26*h)/16;u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
                        q=p+u*(r*.929)
                        beam(q-v*.06*r,q+D*h*.46*w+v*.14*r,.131*r,.134*r,4,0,up=u)

            vertices=data['wheel_'+('F' if a>0 else 'R')+('L' if s>0 else 'R')][0]
            m=r/(r-min(z for _,_,z in vertices))
            vertices[:]=[(x+(u-x)*m,v,r+(h-r)*m) for u,v,h in vertices]
def hitch(x,z):
    for s in (-1,1):
        beam((x+.59,.256*s,z+.105),(x,.422*s,z),.069,.068,M)
        if K!=2:
            beam((x+.477,.301*s,z+.501),(x+.188,.382*s,z+.027),.051,.045,G)
            disc((x,.391*s,z),Y*s,.061,.068,D,8)
            if not K:
                disc((x,.462*s,z),Y*s,.028,.011,G,8)
                rod((x+.39,.312*s,z+.432),(x+.291,.357*s,z+.224),.042,D)
    if K!=2:
        beam((x+.607,0,z+.46),(x+.11,0,z+.374),.067,.064,G)
        disc((x+.587,0,z+.178),-X,.109,.189,M)
        disc((x+.398,0,z+.178),-X,.046,.069,AM)
        if not K:
            disc((x+.305,0,z+.178),-X,.067,.068,AM)
            disc((x+.237,0,z+.178),-X,.036,.023,M)
def loader():
    loft([(-1.967,.423,.433,.992),(-1.221,.554,.408,1.269),(.126,.478,.389,1.034),(1.953,.399,.415,.94)],M)
    loft([(-.139,.472,.844,1.864),(.248,.533,.871,1.915),(.985,.525,.878,1.883),(1.687,.495,.881,1.753),(1.957,.438,.861,1.566),(2.015,.366,.971,1.459)],R,.26)
    cab([(-1.793,1.315,2.682,.642,.665),(-1.585,1.278,2.747,.737,.727),(-.676,1.258,2.772,.716,.701),(-.119,1.297,2.724,.669,.652),(.061,1.509,2.643,.57,.556)],R,[0,1,2,3,4],.118)
    box(-.84,0,1.188,1.765,1.42,.258,D)
    box(-.839,0,2.849,1.938,1.526,.101,W,.046)
    for s in (-1,1):
        y=s*.856
        if K==2:box(-1.21,y,1.676,1.352,.533,.133,R)
        else:
            loft([(-2.057,.267,1.151,1.242,y),(-1.793,.302,1.535,1.634,y),(-1.512,.309,1.647,1.747,y),(-.981,.309,1.661,1.761,y),(-.637,.295,1.468,1.582,y),(-.434,.284,1.014,1.11,y)],R)
            beam((-.48,.619*s,.458),(-.492,.637*s,1.231),.062,.07,M)
            for j in range(3):box(-.248,s*(.791-j*.038),.463+j*.226,.448,.278,.047,M)
            if not K:
                for j in range(3):
                    for h in range(5):box(-.407+h*.079,s*(.791-j*.038),.489+j*.226,.029,.21,.012,G,0)
                rail([(-.496,.791*s,.456),(-.47,.791*s,1.302),(-.393,.777*s,1.611),(-.199,.698*s,1.721)],.023,D)
                for j in range(7):beam((.642+j*.124,s*.531,1.302),(.713+j*.124,s*.52,1.694-j*.011),.033,.056,D,0)
                rail([(1.24+.635*cos(t),s*.941,.564+.635*sin(t)) for t in np.linspace(.648,2.554,14)],.038,D)
                for j in range(8):
                    t=.648+j*.238
                    beam((1.24+.635*cos(t),.747*s,.564+.635*sin(t)),(1.24+.635*cos(t+.247),.747*s,.564+.635*sin(t+.247)),.345,.036,D,0)
                for j in (-1.47,-.299):
                    box(j,.74*s,2.751,.303,.095,.113,D)
                    sidepanel(.791*s,j,2.751,.277,.079,W)
                rod((-1.688,.714*s,1.423),(-1.688,.723*s,2.59),.022,D)
                box(-.627,.742*s,1.966,.069,.055,.254,D)
        beam((.236,.586*s,.619),(.314,.597*s,1.838),.127,.211,D)
    if K!=2:
        mirror(.008,.578,2.32,1.15,True)
        lathe((.193,-.492,1.753),Z,[(0,.073),(.144,.079),(.197,.099),(.668,.098),(.728,.063),(.961,.062)],lvl(14,7,4),[6,6,5,6,6])
        rod((.193,-.492,2.674),(.112,-.492,2.813),.063,M)
        box(2.014,0,1.216,.04,.751,.477,T)
        box(-1.792,0,1.335,.156,.603,.198,D)
        if not K:
            for j in range(8):box(2.041,0,1.021+j*.05,.019,.693,.012,M,0)
            for s in (-1,1):
                box(-1.933,.913*s,1.433,.148,.34,.141,D)
                beam((.076,s*.477,2.666),(.073,s*.477,2.745),.224,.156,D)
                frontpanel(.157,.477*s,2.71,.191,.076,W)
                beam((.074,.12*s,1.807),(.077,.43*s,2.513),.018,.017,D,0)
            frontpanel(-1.874,0,1.333,.419,.107,W,-1)
    hitch(-2.193,.438)
    beacon(-1.441,.527,3.062)
    lamps(2.039,1.407,.227,.211,.098)
    lamps(-2.025,1.441,.89,.218,.088,-1)
    part('loader_arm',(.318,0,1.756))
    for s in (-1,1):
        y=.619*s
        beam((.318,y,1.756),(1.449,y,1.544),.156,.221,R,.029)
        beam((1.397,y,1.599),(2.705,y,.349),.167,.216,R,.032)
        if K!=2:
            rod((.268,y,.905),(.901,y,1.332),.065,D)
            rod((.897,y,1.331),(1.269,y,1.581),.036,G)
            rod((1.36,y,1.703),(2.148,y,1.127),.056,M)
            rod((2.14,y,1.13),(2.649,y,.764),.029,G)
            beam((2.639,y,.764),(2.705,y,.349),.073,.089,D)
            if not K:
                for x,z in [(.311,1.755),(1.414,1.546),(2.694,.358),(2.633,.747)]:
                    disc((x,y,z),Y*s,.11,.103,D)
                    disc((x,y+s*.103,z),Y*s,.056,.021,G)
                rail([(.218,y,.991),(.219,y,1.738),(.344,y,1.914),(1.441,y,1.702),(2.298,y,.988)],.019,B)
    if not K:
        for s in [-1,1]:
            box(.325,s*.676,1.64,.188,.064,.369,D,.022)
            disc((.318,s*.688,1.756),Y*s,.064,.072,G)
    rod((2.444,-.631,.663),(2.444,.631,.663),.078,M)
    part('bucket',(2.705,0,.354))
    profile=[(2.822,.892),(2.748,.411),(2.817,.167),(3.021,.052),(3.63,0),(3.646,.045),(3.033,.118),(2.876,.217),(2.823,.41),(2.884,.889)]
    if K==2:profile=[(2.78,.892),(2.788,.082),(3.63,0),(3.644,.064),(2.88,.153),(2.86,.896)]
    for s in (-1,1):
        row=[add((x,s*1.153,z)) for x,z in profile]
        if s>0:band(row,old,M)
        else:old=row
        face(row[:: -s],M)
        panel=[(2.778,.871),(2.779,.242),(3.006,.082),(3.588,.032),(3.237,.411)]
        patch([(x,s*1.155,z) for x,z in panel],M,s>0)
        if not K:
            beam((2.787,s*1.161,.865),(3.235,s*1.161,.411),.028,.051,D)
            beam((2.811,s*1.161,.233),(3.483,s*1.161,.056),.033,.055,D)
            box(2.723,s*.619,.535,.113,.122,.548,M)
    if K!=2:
        box(2.84,0,.881,.103,2.354,.078,D)
        box(3.616,0,.038,.108,2.34,.056,G)
        if not K:
            for j in range(10):disc((3.631,-1.05+j*.233,.065),Z,.021,.012,D,6)

def alpine():
    loft([(-1.41,.349,.341,.724),(-.863,.433,.28,.782),(-.015,.332,.31,.603),(.773,.379,.337,.801),(1.428,.328,.353,.676)],M)
    loft([(.014,.24,.498,1.008),(.219,.343,.538,1.211),(.617,.387,.628,1.266),(1.214,.372,.651,1.154),(1.409,.328,.737,1.027)],U,.25)
    loft([(-1.308,.355,.649,.916),(-.937,.397,.601,.98),(-.477,.353,.544,.822)],U)
    box(-.304,0,.528,1.025,1.16,.077,D)
    # suspension seat and back, raised roll hoop
    box(-.631,0,.884,.367,.409,.241,M)
    loft([(-.949,.206,.981,1.09),(-.829,.246,.984,1.145),(-.54,.249,.957,1.091),(-.388,.221,.979,1.093)],B,.28)
    beam((-.861,0,1.061),(-.988,0,1.493),.463,.104,D,.039)
    rail([(-1.078,-.455,.761),(-1.078,-.455,1.961),(-1.078,-.388,2.053),(-1.078,.388,2.053),(-1.078,.455,1.961),(-1.078,.455,.761)],.048,D,8 if not K else 4)
    for s in (-1,1):
        for f in (-1,1):
            y=s*.659
            if K==2:
                box(f*.882,y,1.074,.796,.461,.068,U)
                continue
            loft([(.882*f+u,.225,z,z+.047,y) for u,z in [(-.536,.736),(-.369,.959),(-.197,1.044),(.191,1.044),(.383,.942),(.536,.715)]],U,.14)
            beam((.882*f,.367*s,.763),(.882*f,.612*s,1.061),.056,.061,M)
            if not K:
                rail([(.882*f+u,s*.883,z) for u,z in [(-.532,.731),(-.36,.951),(-.187,1.043),(.19,1.043),(.384,.937),(.531,.714)]],.013,D,5)
        if K!=2:
            box(-.042,s*.675,.361,.407,.249,.047,M)
            beam((-.046,.606*s,.364),(-.098,.494*s,.549),.054,.043,D)
            beam((-1.082,.442*s,1.006),(-1.081,.442*s,1.421),.113,.113,U)
            beam((-.91,.247*s,1.288),(-.469,.259*s,1.221),.077,.059,B)
            rod((-.641,s*.286,1.024),(-.643,s*.262,1.249),.024,M)
            if not K:
                for j in range(6):
                    box(-.203+j*.06,.676*s,.388,.028,.202,.012,G,0)
                for j in range(7):
                    beam((.43+.094*j,s*.389,.873),(.49+.094*j,s*.387,1.095),.02,.04,D,0)
                beam((.262,.375*s,.824),(.436,.364*s,1.086),.037,.044,M)
                rail([(-.218,.42*s,.575),(-.212,.412*s,.728),(-.106,.379*s,1.073),(.151,.342*s,1.137)],.017,D)
                rod((-.286,.304*s,.621),(-.363,.312*s,1.006),.015,G)
                disc((-.366,.311*s,1.002),Z,.03,.048,O if s==1 else B)
                beam((-.88,.205*s,1.134),(-.944,.204*s,1.478),.052,.063,B)
                disc((-1.081,s*.463,1.314),Y*s,.041,.046,G)
                box(-1.117,s*.368,2.012,.151,.22,.141,D)
                frontpanel(-1.196,s*.368,2.017,.19,.107,W,-1)
    if not K:
        for s in (-1,1):
            box(-1.362,.642*s,.802,.153,.241,.15,D)
            beam((-.983,.157*s,1.157),(-1.042,.174*s,1.489),.053,.066,M)
            rail([(-.491,.335*s,.649),(-.49,.332*s,.864),(-.449,.337*s,.91)],.024,M)
            for x in [-.521,-.425,-.323]:
                box(x,s*.366,.571,.043,.183,.017,B,.003)
        box(-.983,0,1.481,.097,.206,.051,B)
    rod((.139,0,.895),(-.168,0,1.262),.047,D)
    p=Vec((-.168,0,1.262));u=Vec((.776,0,.631))
    rail([p+.194*(u*cos(t)+Y*sin(t)) for t in np.linspace(0,tau,lvl(24,12,6)+1)],.016,B,6 if not K else 4)
    if K!=2:
        for t in (0,-2.09,2.09):rod(p,p+.194*(u*cos(t)+Y*sin(t)),.012,M)
        disc(p,Vec((-.631,0,.776)),.043,.051,D)
        box(.103,0,1.036,.183,.327,.134,D)
        box(1.411,0,.871,.029,.609,.302,T)
        box(-1.381,0,.784,.168,.521,.183,D)
        frontpanel(-1.468,0,.791,.451,.114,W,-1)
        if not K:
            for j in range(6):box(1.428,0,.743+j*.044,.018,.549,.012,M,.003)
            for s in (-1,1):
                disc((.012,.087*s,1.055),-X,.052,.019,G)
                disc((-.008,.087*s,1.055),-X,.04,.008,D)
                box(-.244,.151*s,.619,.13,.087,.039,D)
                rod((-.249,.146*s,.62),(-.094,.14*s,.531),.013,G)
        lathe((.304,.331,1.085),Z,[(0,.044),(.233,.046),(.287,.074),(.561,.074),(.599,.045),(.686,.044)],lvl(12,6,4),[6,6,5,6,6])
        rod((.304,.331,1.744),(.222,.331,1.856),.043,D)
    box(1.519,0,.541,.287,.828,.188,M)
    if not K:
        for j in range(7):box(1.591,-.321+.107*j,.536,.211,.078,.216,D)
    hitch(-1.681,.257)
    beacon(-1.078,.287,2.229)
    lamps(1.436,.938,.203,.145,.145,1,True)
    lamps(-1.438,.811,.642,.186,.098,-1)
def tractor(i):
    if i==1:loader()
    else:alpine()
    for f in (-1,1):
        x=f*(1.24 if i==1 else .882)
        r=(.564 if f==1 else .805) if i==1 else .51
        rod((x,-.864 if i==1 else -.677,r),(x,.864 if i==1 else .677,r),.109,M)
    wheels()

