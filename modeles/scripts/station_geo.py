import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='compacte navette tracteur chasse_neige dameuse table_terrasse chaise_terrasse parasol'.split()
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

dims=[(3.7,1.75,1.5),(7.5,2.16,2.85),(3.9,1.96,2.75),(7.1,3.10,3.1),(9,4.30,2.95),(.7,.7,.74),(.55,.46,.84),(3,3,2.6)]
def part(n,p=(0,0,0)):
    global V,F,UV,SM
    if n not in data:data[n]=([],[],[],[]);axes[n]=Vec(p)
    V,F,UV,SM=data[n]
def make(i,k):
    global data,axes,K,I,paint
    data={};axes={};I=i;K=k;paint=[0,0,2,1,3,0,0,0][i]
    part('body' if i<5 else names[i])
    [small,bus,farm,plough,snow,table,chair,shade][i]()
    if i<4:wheels()
    for v,f,u,sm in data.values():
        for j,(x,y,z) in enumerate(v):
            if z<0:v[j]=(x,y,0.)
    return data,axes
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
def wheels():
    for a in [1,-1]:
        x=a*[1.2,2.15,1.05,1.95][I]
        r=[.31,.40,.42 if a==1 else .65,.50][I]
        w=[.194,.24,.31 if a==1 else .44,.32][I]
        for s in [1,-1]:
            p=Vec((x,s*([.792,.98,.955,1.15][I]-w/2),r))
            part('wheel_'+('F' if a>0 else 'R')+('L' if s>0 else 'R'),p)
            D=Y*s
            if K==2:
                lathe(p,D,[(-w*.5,r),(w*.5,r)],8,4)
                continue
            A=I==2
            R=r*(.912 if A and not K else 1)
            n=lvl(16 if I==2 else 20 if not I else 24,12,8)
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
                for j in range(14):
                    for h in [-1,1]:
                        t=tau*(j+.26*h)/14;u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
                        q=p+u*(r*.929)
                        beam(q-v*.06*r,q+D*h*.46*w+v*.14*r,.123*r,.109*r,4,0,up=u)
def arch(x,y,r,z,s,c=5):
    n=lvl(15,8,4)
    for j in range(n+1):
        t=pi*j/n;u=Vec((cos(t),0,sin(t)));p=Vec((x,s*y,z))
        row=[add(p+u*rr+Y*s*dy) for rr,dy in [(r,-.086),(r,.008),(r+.03,.013),(r+.046,-.024)]]
        if j:band(old,row,c,True) if s<0 else band(row,old,c,True)
        old=row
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

def hull(profile,ax,r,base,c):
    # recessed wheelhouses and continuous sill
    cut=r+.038
    xx=[p[0] for p in profile]
    n=lvl(12,6,2)
    if K!=2:
        for a in (-ax,ax):xx.extend(a+cos(j*pi/n)*cut for j in range(n+1))
    xx+=[a+s*(cut+.017) for a in [-ax,ax] for s in [-1,1]] if K!=2 else []
    xx=sorted(set(xx));xx=[x for j,x in enumerate(xx) if not j or x-xx[j-1]>.005]
    top=profile[-1][0];bot=profile[0][0]
    for j,x in enumerate(xx):
        w,h=[np.interp(x,[p[0] for p in profile],[p[k] for p in profile]) for k in (1,2)]
        t=abs(abs(x)-ax);low=r+sqrt(max(0,cut**2-t*t)) if t<=cut+.0001 and K!=2 else base
        if K==2:path=[(.95,0),(.95,1)]
        elif K:path=[(.94,0),(1,.75),(.9,1)]
        else:path=[(.67,0),(.942,0),(.98,.11),(.992,.46),(1,.76),(.994,.84),(.959,.93),(.868,.988),(.46,1)]
        row=[add((x,s*w*u,low+(h-low)*v)) for s in (-1,1) for u,v in (path[::-1] if s<0 else path)]
        # plus side runs bottom to top
        if j:
            for l in range(len(row)):
                m=(l+1)%len(row)
                door=I==0 and -.85<=x<=.852 and l in (1,2,3,4,5,6,10,11,12,13,14,15)
                panel=14 if door else c
                if door:
                    uv=[((V[i][0]+.86)/1.72,(V[i][2]-.16)/.81) for i in [old[l],old[m],row[m],row[l]]]
                else:uv=[((a-bot)/(top-bot),v) for a,v in [(prev,l/len(row)),(prev,(l+1)/len(row)),(x,(l+1)/len(row)),(x,l/len(row))]]
                face([old[l],old[m],row[m],row[l]],panel if l!=len(path)-1 else 5,uv,True)
        else:face(row[::-1],c)
        old=row;prev=x
    face(row,c)
    if not K:
        for s in [-1,1]:
            for a in [-ax,ax]:arch(a,np.interp(a,[p[0] for p in profile],[p[1] for p in profile])*.974,cut-.008,r,s)
def small():
    profile=[(-1.85,.635,.86),(-1.796,.742,.954),(-1.6,.797,.97),(-1.22,.817,.982),(-.85,.813,.974),(-.18,.805,.931),(.52,.81,.92),(.89,.816,.911),(1.2,.815,.864),(1.55,.785,.80),(1.735,.723,.738),(1.824,.648,.672),(1.85,.55,.548)]
    hull(profile if not K else [profile[j] for j in ([0,2,4,6,8,10,12] if K==1 else [0,2,6,9,12])],1.2,.31,.158,0)
    # swept glasshouse with a domed roof
    R=[(-1.705,.675,.96),(-1.49,.645,1.24),(-1.31,.605,1.381),(-1.12,.595,1.43),(-.74,.602,1.46),(-.22,.614,1.455),(.046,.624,1.422),(.247,.64,1.33),(.704,.707,.91)]
    if K:R=[R[j] for j in ([0,1,2,4,6,7,8] if K==1 else [0,2,6,8])]
    part('glass')
    for s in [-1,1]:
        for j,(x,w,h) in enumerate(R):
            b=.876-.028*x
            if j:patch([(u,s*.758,.876-.028*u),(x,s*.758,b),(x,s*w,h),(u,s*v,t)],12,s>0)
            u,v,t=x,w,h
    for j,(x,w,h) in enumerate(R):
        if j:
            patch([(u,-v,t),(x,-w,h),(x,w,h),(u,v,t)],15 if x>.28 else 12,False)
        u,v,t=x,w,h
    part('body')
    loft([(x,w+.03,h-.03,h+.04) for x,w,h in R if -1.32<x<.25],0,.16)
    for s in [-1,1]:
        if K!=2:
            for j in range(1,len(R)):
                a,b=R[j-1:j+1]
                beam((a[0],s*a[1],a[2]),(b[0],s*b[1],b[2]),.072,.061,0,.017)
            beam((-.21,.763*s,.855),(-.27,.618*s,1.445),.037,.089,5)
            beam((-1.391,.758*s,.91),(-1.19,.613*s,1.403),.072,.187,0)
            beam((-.837,s*.791,.181),(.84,s*.791,.181),.057,.069,5)
            if not K:
                for x in [-.73,-.081]:box(x,s*.809,.765,.133,.021,.029,0)
                beam((-1.51,s*.761,.938),(.693,s*.761,.872),.022,.025,5)
                beam((-1.51,s*.771,.939),(.693,s*.771,.873),.008,.009,7)
                patch([(-1.709,.76*s,.919),(-1.368,.776*s,.915),(-1.155,.627*s,1.422),(-1.314,.639*s,1.393),(-1.502,.68*s,1.255)],0,s>0)
                beam((-1.687,.71*s,.917),(-1.49,.653*s,1.241),.086,.075,0)
    if K==2:
        for s in (-1,1):sidepanel(s*.862,.539,.975,.128,.081,5)
    else:
        mirror(.516,.75,1.014,.875)
        loft([(-1.541,.599,1.336,1.381),(-1.305,.635,1.351,1.401)],0)
        box(1.789,0,.328,.145,1.183,.246,5,.066)
        frontpanel(1.863,0,.322,1.062,.224,11)
        box(-1.819,0,.207,.112,1.28,.13,5)
        frontpanel(1.865,0,.339,.426,.11,8)
        frontpanel(-1.853,0,.493,.438,.118,8,-1)
        if not K:
            for s in [-1,1]:
                beam((1.85,s*.553,.19),(1.785,s*.694,.381),.046,.077,6)
                frontpanel(-1.879,s*.524,.224,.141,.032,9,-1)
                oval(-1.865,s*.45,.168,.117,.072,-1,6)
                oval(-1.897,s*.45,.168,.086,.051,-1,5,.004)
            for s in [-1,1]:
                oval(1.719,.533*s,.601,.352,.273,1,0,.106,12)
            frontpanel(-1.543,0,1.362,.582,.023,9,-1)
            frontpanel(1.855,0,.512,.854,.043,5)
            frontpanel(-1.854,0,.739,1.25,.04,5,-1)
    lamps(1.821,.604,.533,.235,.185,1,True)
    lamps(-1.848,.764,.567,.211,.216,-1,True)
    blink(1.85,.601,.451)
def bus():
    P=[(-3.75,.908,1.29),(-3.65,.995,1.31),(-3.32,1.009,1.315),(2.93,1.009,1.31),(3.48,.981,1.207),(3.703,.89,1.12),(3.75,.81,1.06)]
    hull(P if K!=2 else P[::2],2.15,.4,.211,0)
    R=[(-3.723,1.27,2.52,.936,.905),(-3.48,1.28,2.62,.991,.948),(-2.31,1.28,2.62,.991,.948),(-1.15,1.28,2.62,.991,.948),(0,1.28,2.62,.991,.948),(1.23,1.28,2.62,.991,.948),(2.43,1.28,2.62,.991,.948),(3.26,1.11,2.6,.966,.918),(3.606,1.04,2.52,.862,.829)]
    cab(R if K!=2 else [R[j] for j in [0,1,7,8]],0,range(len(R)),.124)
    loft([(-2.22,.64,2.711,2.8),(-1.99,.735,2.713,2.85),(.36,.734,2.72,2.85),(.62,.67,2.719,2.777)],0)
    part('glass')
    sidepanel(-1.013,1.195,.786,1.274,.967,12)
    part('body')
    if K!=2:
        for x in [.537,1.19,1.849]:
            beam((x,-1.022,.259),(x,-.966,2.636),.047,.048,5)
        for s in [-1,1]:
            box(-1.5,s*1.001,1.232,3.994,.035,.093,5)
            box(0,s*.994,.317,3.319,.044,.089,6)
        box(3.593,0,2.398,.062,1.526,.22,5)
        box(3.737,0,.44,.066,1.642,.279,5)
        frontpanel(3.774,0,.44,1.43,.231,11)
        box(-3.724,0,.343,.094,1.846,.186,6)
        frontpanel(-3.754,0,.742,.49,.129,8,-1)
        frontpanel(3.775,0,.403,.47,.12,8)
        mirror(3.305,.925,1.954,1.094,True)
        if not K:
            for s in [-1,1]:
                box(3.742,s*.641,.797,.066,.451,.226,5,.029)
                box(3.728,s*.656,.632,.039,.41,.026,7)
                box(3.109,s*.983,.317,.928,.043,.089,6)
                box(-3.132,s*.986,.317,.923,.043,.089,6)
            frontpanel(3.753,0,.888,.753,.2,11)
            for x in [.874,1.518]:
                for z in [.413,1.183,2.428]:box(x,-1.038,z,.566,.033,.078,5)
                box(x,-1.034,1.08,.044,.035,.228,7)
            for x in [-3.23,-1.255,-.38,2.96]:
                for s in [-1,1]:box(x,s*1.011,.54,.123,.032,.048,10)
            for j in range(8):
                box(-3.24,.998,.685+j*.049,.59,.041,.027,6)
                box(-1.843+j*.223,0,2.85,.09,1,.022,6)
            for s in [-1,1]:
                box(-3.69,s*.924,1.898,.087,.11,1.33,0)
                box(3.559,s*.85,1.828,.108,.103,1.459,5)
                box(-3.746,s*.793,.82,.055,.235,.705,5)
                frontpanel(-3.781,s*.793,.72,.155,.091,10,-1)
    else:
        for s in [-1,1]:sidepanel(s*1.057,3.24,2.12,.124,.24,5)
    lamps(3.759,.797,.647,.362,.154)
    lamps(-3.755,.904,.793,.15,.428,-1)
    blink(3.77,.747,.668)

def farm():
    loft([(-1.628,.412,.398,.892),(-1.185,.489,.38,1.116),(.4,.371,.36,.78),(1.78,.317,.434,.721)],6)
    loft([(-.149,.473,.66,1.59),(.29,.485,.712,1.602),(1.12,.453,.746,1.488),(1.57,.412,.774,1.324),(1.72,.354,.836,1.204)],2)
    cab([(-1.521,1.07,2.411,.577,.621),(-1.361,1.08,2.488,.672,.638),(-.49,1.136,2.493,.668,.63),(.048,1.263,2.417,.579,.506)],2,[0,1,2,3],.125)
    box(-.746,0,1.046,1.482,1.203,.239,2)
    for s in [-1,1]:
        if K==2:
            box(-1.052,.765*s,1.334,1.117,.43,.12,2)
        else:
            loft([(-1.76,.18,.946,1.005,.741*s),(-1.53,.22,1.259,1.331,.741*s),(-1.21,.23,1.345,1.432,.741*s),(-.778,.232,1.348,1.41,.741*s),(-.491,.222,1.159,1.238,.741*s),(-.311,.204,.867,.943,.741*s)],2)
            beam((-1.4,s*.51,1.17),(-1.089,s*.861,1.365),.059,.064,6)
            for x in [-1.05,1.05]:rod((x,0,.65 if x<0 else .42),(x,.771*s,.65 if x<0 else .42),.096,6)
            beam((-1.439,s*.353,.578),(-1.921,s*.49,.308),.058,.09,6)
            beam((-1.53,s*.442,.957),(-1.812,s*.47,.384),.047,.044,7)
            if not K:
                arch(1.05,.891,.48,.42,s)
                for j in range(3):
                    box(-.138,(.716-.045*j)*s,.458+j*.215,.424,.237,.046,6)
                    for t in range(4):box(-.292+.093*t,(.716-.045*j)*s,.482+j*.215,.026,.162,.009,7)
                for j in range(9):beam((.64+.087*j,s*.451,1.021),(.723+.087*j,s*.447,1.299),.031,.045,5)
                for j in range(4):box(.571,s*.405,.68+j*.051,.77,.048,.025,6)
                pipe([(-.351,s*.751,.459),(-.351,s*.732,1.152),(-.176,s*.709,1.334),(-.123,s*.66,1.321)],.017,6)
                rod((-1.765,s*.465,.315),(-1.775,s*.451,.779),.041,5)
                disc((-1.88,s*.49,.31),Y*s,.064,.04,7,8)
                for x in [-1.286,-.355]:
                    box(x,s*.655,2.493,.174,.051,.068,5)
                    sidepanel(s*.682,x,2.494,.154,.045,8)
    box(1.766,0,.524,.366,.866,.294,6)
    beam((-1.42,0,.917),(-1.904,0,.739),.094,.076,7)
    if K!=2:
        mirror(-.037,.542,2.114,.903,True)
        lathe((.357,-.401,1.323),Z,[(0,.054),(.24,.054),(.29,.082),(.768,.082),(.817,.05),(1.113,.05)],lvl(12,6,4),[6,6,5,6,6])
        rod((.357,-.401,2.428),(.275,-.401,2.514),.049,6)
        frontpanel(1.724,0,1.013,.61,.298,11)
        frontpanel(-1.637,0,.765,.437,.116,8,-1)
        if not K:
            for j in range(8):box(1.889,j*.093-.324,.554,.136,.061,.266,6)
            for j in range(5):box(1.733,0,.889+.061*j,.018,.591,.015,6)
            box(-1.621,0,1.203,.179,.641,.132,5)
            rod((-1.751,0,.526),(-1.476,0,.526),.106,7)
            pipe([(.142,.358,1.428),(.142,.358,1.824),(.232,.358,1.884)],.059,5)
    beacon(-1.068,.417,2.75)
    lamps(1.739,1.124,.202,.191,.095)
    lamps(-1.729,1.061,.766,.158,.087,-1)
def blade(x,pivot,w,h,skew,code):
    part('blade',pivot)
    def point(t,z,u=0):
        return Vec((x+skew*t+.23*(z/h-.45)**2*4+u,t*w/2,z))
    for j in range(lvl(9,5,3)):
        t=-1+2*j/(lvl(9,5,3)-1)
        prof=[(0,0),(.125,0),(.32,0),(.57,0),(.84,0),(1,0),(1,-.101),(.84,-.09),(.57,-.09),(.32,-.09),(.125,-.09),(0,-.093)] if not K else [(0,0),(.45,0),(1,0),(1,-.092),(.45,-.09),(0,-.082)]
        row=[add(point(t,z*h,u)) for z,u in prof]
        if j:
            for l in range(len(row)):
                m=(l+1)%len(row)
                face([old[l],row[l],row[m],old[m]],(7 if l==0 and not K else code if l<len(row)//2 else 6))
        else:face(row,6)
        old=row
    face(row[::-1],6)
    for s in [-1,1]:
        beam(Vec(pivot)+s*.41*Y,point(s*.48,.396,-.048),.137,.158,6)
        if K!=2:
            a=Vec(pivot)+s*.39*Y+.281*Z;b=point(s*.718,.63,-.067)
            rod(a,a.lerp(b,.55),.072,5);rod(a.lerp(b,.542),b,.045,7)
            rod(point(s*.96,h,-.052),point(s*.96,h,-.052)+.45*Z,.017,1)
            if I==3:box(*tuple(point(s*.96,h,-.052)+.398*Z),.043,.125,.184,9)
            if not K:
                for t in [.15,.51,.865]:
                    a=point(t*s,.126,-.094);b=point(t*s,h-.09,-.093)
                    q=point(t*s,h*.48,-.152)
                    beam(a,q,.055,.115,6);beam(q,b,.055,.115,6)
                    disc(a,Y*s,.075,.067,5,8)
                disc(Vec(pivot)+s*.47*Y,Y*s,.148,.066,7)
        if not K:
            for j in range(10):
                a=point((j+.5)*s/10,.065)
                disc(a-.028*X,X,.016,.045,6,6)
    part('body')
def plough():
    box(-.446,0,.764,6.08,1.635,.405,6)
    loft([(1.018,1.028,.914,1.71),(1.27,1.144,.922,1.74),(2.31,1.129,.996,1.721),(2.637,1.026,1.032,1.748)],1)
    cab([(1.123,1.693,2.795,1.104,1.043),(1.46,1.651,2.854,1.134,1.054),(2.23,1.688,2.835,1.141,1.044),(2.624,1.733,2.743,1.064,.979)],1,[0,1,3],.106)
    box(2.512,0,.661,.431,2.293,.41,6)
    # hopper tapered to auger
    for j,(z,x,l,w) in enumerate([(1.02,-1.06,3.126,.434),(1.525,-1.158,3.668,.831),(2.332,-1.196,4.031,1.116),(2.465,-1.196,4.088,1.125)]):
        row=[add((x+dx*l/2,dy*w,z)) for dx,dy in [(-1,-1),(1,-1),(1,1),(-1,1)]]
        if j:band(old,row,1 if j<3 else 6)
        else:face(row[::-1],6)
        old=row
    face(row,11)
    for s in [-1,1]:
        box(-1.128,s*.85,1.172,4.288,.356,.16,1)
        if K!=2:
            box(1.934,s*1.126,1.066,1.307,.141,.133,5)
            for x in [-1.95,1.95]:
                rod((x,0,.5),(x,s*.987,.5),.107,6)
            if not K:
                for x in [-2.841,-1.941,-1.071,-.201,.608]:
                    beam((x,s*.882,1.331),(x,s*1.137,2.434),.083,.062,6)
                arch(-1.95,1.096,.53,.5,s)
                arch(1.95,1.106,.53,.5,s,1)
                for x in [-2.54,-1.34]:box(x,s*.985,.711,.069,.378,.791,5)
                for j in range(3):box(1.147,s*1.026,.482+j*.173,.374,.304,.044,7)
                box(1.783,s*1.142,1.513,.223,.031,.047,5)
                pipe([(-2.926,s*1.116,2.43),(-2.926,s*1.116,2.726),(.525,s*1.116,2.726),(.525,s*1.116,2.43)],.024,6)
                for j in range(5):box(-2.676+j*.733,s*1.09,1.232,.105,.041,.046,10)
    box(-3.367,0,.781,.234,2.139,.246,6)
    box(-3.208,0,1.198,.431,.474,1.427,6)
    disc((-3.213,0,.329),Z,.333,.077,7,lvl(16,8,5))
    if K!=2:
        mirror(2.372,1.108,2.089,1.21,True)
        frontpanel(2.648,0,1.348,1.514,.562,11)
        frontpanel(2.733,0,.671,.484,.133,8)
        frontpanel(-3.49,.534,.752,.481,.127,8,-1)
        if not K:
            disc((-3.213,0,.371),Z,.105,.411,6,12)
            for j in range(19):box(-3.091+.21*j,0,2.474,.028,2.18,.027,6)
            for j in range(8):box(-1.195,-.954+.274*j,2.488,4.049,.021,.022,7)
            for j in range(5):box(2.661,0,1.137+.108*j,.067,1.543,.033,6)
            for j in range(5):
                d=Vec((cos(tau*j/5),sin(tau*j/5),0));beam(-3.213*X+Z*.428+d*.074,-3.213*X+Z*.428+d*.31,.023,.052,6,up=Z)
            for j in range(6):box(-3.313,.763,1.285+j*.215,.052,.427,.051,7)
            for y in [.566,.959]:rod((-3.31,y,1.129),(-3.31,y,2.651),.032,6)
    lamps(2.723,.739,.871,.434,.198)
    lamps(-3.484,.813,.878,.312,.149,-1)
    beacon(1.963,0,3.10,.118)
    blade(2.991,(2.217,0,.433),3.10,.955,.278,1)

def snow():
    loft([(-2.797,.905,.496,1.06),(-2.436,1.141,.387,1.354),(1.942,1.124,.388,1.259),(2.619,1.03,.582,1.186)],6)
    loft([(-2.694,.943,.954,1.355),(-2.396,1.126,1.036,1.568),(-.302,1.174,1.026,1.783),(.117,1.105,1.08,1.58)],3)
    loft([(-.33,1.059,1.116,1.677),(1.88,1.206,1.088,1.723),(2.177,1.097,1.165,1.811),(2.328,.874,1.33,1.693)],3)
    cab([(-.224,1.607,2.612,1.093,1.019),(.092,1.557,2.694,1.169,1.104),(1.125,1.594,2.675,1.219,1.159),(1.896,1.678,2.572,1.212,1.093),(2.221,1.681,2.49,.927,.902)],3,[0,1,2,3,4],.116)
    beam((1.437,-1.093,2.792),(1.437,1.093,2.792),.145,.135,5,up=X)
    if K!=2:
        mirror(1.626,1.178,2.133,1.499,True)
        for s in [-1,1]:
            box(-1.525,s*1.135,1.312,1.821,.057,.313,5)
            if not K:
                for j in range(13):beam((-2.374+.133*j,s*1.165,1.189),(-2.31+.133*j,s*1.166,1.459),.026,.028,6)
                pipe([(-2.569,s*1.106,1.083),(-2.572,s*1.206,1.921),(-.461,s*1.206,1.92),(-.461,s*1.206,1.174)],.033,7,8)
                for j in range(3):rod((-2.41+.8*j,s*1.203,1.117),(-2.41+.8*j,s*1.203,1.922),.022,6)
                box(.924,s*1.252,1.192,2.293,.205,.077,6)
                for j in range(17):box(-.118+j*.128,s*1.315,1.234,.053,.198,.018,7)
                pipe([(.171,s*1.266,1.237),(.171,s*1.242,1.871),(.348,s*1.235,2.127),(.565,s*1.199,2.116)],.026,7)
        lathe((-.722,.782,1.559),Z,[(0,.079),(.361,.079),(.392,.129),(.779,.129),(.824,.081),(.981,.081)],lvl(12,6,4),[6,6,5,7,6])
        frontpanel(2.333,0,1.536,1.498,.231,11)
        frontpanel(-2.698,0,1.196,.499,.124,8,-1)
    lamps(2.311,1.519,.796,.372,.128)
    lamps(-2.695,1.23,.751,.248,.102,-1)
    if K!=2:
        for j in range(8):
            y=(j-3.5)*.255
            if not K:oval(1.408,y,2.825,.234,.195,1,5,.155,10)
            part('lights_front')
            frontpanel(1.567,y,2.824,.189,.111,13)
            part('body')
    beacon(.149,-.781,2.95,.126)
    for s in [-1,1]:
        y=s*1.469
        part('track_'+('L' if s>0 else 'R'),(0,y,.509))
        # perimeter unwound on U
        n=lvl(10,6,3)
        contour=[(a*2.087+.478*cos(t),.518+.478*sin(t)) for a in (1,-1) for t in [(j/n-.5)*pi+(0 if a>0 else pi) for j in range(n+1)]]
        for j,(x,z) in enumerate(contour):
            row=[add((x,y+u,z)) for u in (-.626,.626)]
            if j:
                face([old[0],old[1],row[1],row[0]],0,[(u*2048,v*2048) for u,v in [(prev,0),(prev,1),(j/len(contour),1),(j/len(contour),0)]])
                UV[-4:]=[(u*2048,v*2048) for u,v in [(prev,0),(prev,1),(j/len(contour),1),(j/len(contour),0)]]
            else:first=row
            old=row;prev=j/len(contour)
        face([old[0],old[1],first[1],first[0]],0)
        UV[-4:]=[(prev*2048,0),(prev*2048,2048),(2048,2048),(2048,0)]
        part('body')
        if K==2:
            box(0,y,.51,4.918,1.19,.899,4)
        else:
            for j in range(7):
                x=(j-3)*.684;p=Vec((x,y,.489 if j in [0,6] else .394))
                r=.421 if j in [0,6] else .305
                if not K:
                    lathe(p,Y*s,[(-.529,r*.81),(-.511,r),(.486,r),(.515,r*.93),(.519,r*.693),(.546,r*.537),(.563,r*.31),(.592,r*.226)],14,[4,4,4,4,7,6,7])
                    for l in range(6):
                        t=tau*l/6;disc(p+Y*s*.548+Vec((cos(t),0,sin(t)))*r*.45,Y*s,.025,.025,5,5)
                else:disc(p-Y*s*.502,Y*s,r,1.084,4,8)
        count=lvl(54,24,7)
        for j in range(count):
            u=(j+.5)/count*(8.348+.956*pi)
            if u<4.174:x,z,t=u-2.087,.04,0
            elif u<4.174+pi*.478:
                t=(u-4.174)/.478;x,z=2.087+.478*sin(t),.518-.478*cos(t)
            elif u<8.348+pi*.478:x,z,t=2.087-(u-4.174-pi*.478),.996,pi
            else:
                t=pi+(u-8.348-pi*.478)/.478;x,z=-2.087+.478*sin(t),.518-.478*cos(t)
            if K==2:continue
            beam((x,y-.664,z),(x,y+.664,z),.082,.08,7,0,up=Vec((sin(t),0,-cos(t))))
    blade(4.204,(2.142,0,.716),4.3,1.12,0,3)
    part('tiller',(-2.342,0,.628))
    loft([(-4.501,2.084,.019,.106),(-4.008,2.098,.097,.379),(-3.88,2.051,.15,.584),(-3.43,2.054,.211,.788),(-3.152,2.019,.219,.497)],3)
    for s in [-1,1]:
        beam((-2.36,s*.716,.65),(-3.589,s*1.171,.642),.141,.16,6)
        if K!=2:
            rod((-2.374,s*.341,1.087),(-3.523,s*.574,.677),.07,7)
            disc((-3.611,s*2.026,.342),Y*s,.301,.109,6,lvl(16,6,4))
    if K!=2:
        disc((-3.574,-2.047,.333),Y,.318,4.092,5,lvl(16,6,4))
        for j in range(lvl(32,10,0)):beam((-4.472,-1.97+3.94*j/(lvl(32,10,0)-1),.093),(-4.037,-1.97+3.94*j/(lvl(32,10,0)-1),.361),.032,.053,5,0)
        if not K:
            for j in range(12):beam((-3.116,-1.93+.351*j,.213),(-3.851,-1.93+.351*j,.546),.052,.137,6)

def table():
    if K==2:
        box(0,0,.717,.7,.7,.046,0)
        cyl((0,0,.038),(0,0,.701),.059,5,4,cap=False)
        for t in range(4):
            a=pi*.25+t*pi*.5;v=Vec((cos(a),sin(a),0));w=Z.cross(v)*.043
            patch([w+Z*.11,-w+Z*.11,v*.34-w,v*.34+w],5)
        return
    n=lvl(4,2,1)
    for j,(z,r,c) in enumerate([(.689,.331,5),(.697,.35,7),(.709,.35,6),(.731,.35,7),(.74,.342,0)] if not K else [(.696,.35,7),(.74,.35,0)]):
        row=[]
        for h in range(4):
            for l in range(n):
                t=h*pi/2+l*pi/(2*(n-1))
                row.append(add(((r-.039)*(1 if h in (0,3) else -1)+.039*cos(t),(r-.039)*(1 if h<2 else -1)+.039*sin(t),z)))
        if j:band(old,row,7,True)
        else:face(row[::-1],5)
        old=row
    face(row,0,[(.5+V[j][0]*1.37,.5+V[j][1]*1.37) for j in row])
    lathe((0,0,0),Z,[(.044,.067),(.072,.086),(.114,.071),(.168,.046),(.19,.039),(.582,.039),(.603,.047),(.644,.059),(.667,.13),(.689,.137)] if not K else [(.046,.079),(.146,.041),(.629,.041),(.695,.109)],lvl(14,8,4),5)
    for j in range(4):
        t=pi*.25+j*pi/2;v=Vec((cos(t),sin(t),0))
        beam(v*.042+Z*.098,v*.329+Z*.035,.051,.041,5,.013,up=Z)
        disc(v*.314,Z,.029,.03,4,lvl(10,5,3))
        if not K:
            beam(v*.04+Z*.149,v*.18+Z*.061,.018,.024,5,up=Z)
            disc(v*.311+Z*.058,Z,.008,.003,7,6)
def chair():
    for s in (-1,1):
        a=Vec((.243,s*.211,.0));b=Vec((.16,s*.193,.419))
        d=Vec((-.226,s*.21,0));e=Vec((-.133,s*.197,.411));p=Vec((-.244,s*.204,.826))
        if K==2:
            for t,u in [(a,b),(d,p)]:
                cyl(t,u,.019,7,3,cap=False)
        else:
            for t,u in [(a,b),(d,e),(e,p),(b,e)]:
                cyl(t,u,.016,7,lvl(10,5,3),cap=False)
            if not K:
                pipe([e,p-.042*Z,p-.017*Z+X*.004,p+Z*.0-Y*s*.026],.014,7,8)
                for q in [a,d]:disc(q,Z,.019,.027,4,9)
                for q in [e,b]:disc(q+Y*.013*s,Y*s,.009,.005,6,6)
    if K==2:
        box(.03,0,.429,.435,.46,.032,2)
        patch([(-.163,-.23,.543),(-.163,.23,.543),(-.241,.23,.84),(-.241,-.23,.84)],2)
        patch([(-.241,-.23,.84),(-.241,.23,.84),(-.163,.23,.543),(-.163,-.23,.543)],2)
        return
    for j in range(6):
        x=-.143+j*.069;z=.443+.012*((j-2.5)/2.5)**2
        beam((x,-.229,z),(x,.229,z),.061,.024,2 if j%3 else 3,.006,up=X)
        if not K:
            for s in [-1,1]:disc((x,.193*s,z+.012),Z,.005,.002,6,6)
    for j in range(3):
        q=Vec((-.161-j*.027,0,.611+j*.094))
        if not K:
            for s in [-1,1]:
                beam(q-.019*X,q+s*.229*Y+.019*X,.022,.082,2,.006,up=X)
                disc(q+s*.195*Y+.027*X,X,.005,.003,6,6)
        else:beam(q-.23*Y,q+.23*Y,.024,.082,2,up=X)
    if not K:
        for x in [-.135,.169]:rod((x,-.205,.39),(x,.205,.39),.014,7,9)
        rod((-.244,-.187,.826),(-.244,.187,.826),.014,7)
def shade():
    if K==2:
        box(0,0,.066,.619,.619,.132,6)
        cyl((0,0,.11),(0,0,2.567),.042,2,4,cap=False)
    else:
        lathe((0,0,0),Z,[(0,.346),(.022,.365),(.098,.365),(.136,.316),(.141,.083),(.26,.061)] if not K else [(0,.36),(.123,.36),(.149,.079)],lvl(16,8,4),[6,6,6,6,5])
        cyl((0,0,.155),(0,0,2.558),.031,2,lvl(12,6,4))
        for z in ([.266,1.77,1.828,2.427] if not K else [1.777]):disc((0,0,z),Z,.049,.054,7,lvl(10,6,4))
    n=lvl(6,4,1)
    for i in range(4):
        a=Vec((cos(i*pi/2),sin(i*pi/2),0));d=Z.cross(a)
        for j,r in enumerate([.31,.68,1] if not K else [.54,1] if K==1 else [1]):
            row=[]
            for l in range(n+1):
                u=2*l/n-1
                z=2.6-.484*r-.092*sin(pi*r)-.092*r*abs(sin(pi*u))
                row.append(add((a+d*u)*1.5*r+Z*z))
            if j:band(row,old,1,True,(j+1)/(3-K),j/(3-K),False)
            else:
                center=add((0,0,2.6))
                for l in range(n):face([center,row[l],row[l+1]],1,sm=True)
            old=row
        hem=[add(Vec(V[v])-Z*.089) for v in row]
        band(hem,row,1,False,0,.17,False)

        if K!=2:
            for u in [-1,0]:
                v=(a+d*u)*1.5
                q=v*.57+Z*2.195
                if not K:
                    pipe([Z*2.559,q,v*.987+Z*2.094],.013,2,6)
                    rod(Z*1.829,q,.012,7,5)
                else:beam(Z*2.447,v*.987+Z*2.075,.026,.027,2)
    if not K:disc((0,0,2.57),Z,.057,.03,5,10)
