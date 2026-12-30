import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='r5_electrique duster_iii model_3'.split()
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

dims=[(3.922,2.020,1.498),(4.343,2.069,1.659),(4.720,2.089,1.44)]
def part(n,p=(0,0,0)):
    global V,F,UV,SM
    if n not in data:data[n]=([],[],[],[]);axes[n]=Vec(p)
    V,F,UV,SM=data[n]
ref={}
def make(i,k):
    global data,axes,K,I,paint
    if k and i not in ref:make(i,0)
    data={};axes={};I=i;K=k;paint=[0,0,2,1,3,0,0,0][i]
    part('body' if i<5 else names[i])
    global ax,r,w,base,profile
    ax,r,w,base=[(1.27,.333,.865,.156),(1.3285,.358,.891,.224),(1.4375,.336,.906,.14)][i]
    shell();canopy();trim();ends();wheels()
    for v,_,_,_ in data.values():
        for j,(x,y,z) in enumerate(v):
            edge=profile[-1][0] if x>0 else -profile[0][0]
            t=min(1,max(0,(abs(x)-edge+.397)/.397))
            v[j]=(x-math.copysign(t*((.081 if I<2 else .137)*(y/.78)**3*(1 if y>=0 else -1)+.32*(z-(.59 if x>0 else .663))**2),x),y,z)
    pts=np.array([p for v,f,u,sm in data.values() for p in v])
    lo=pts.min(0);hi=pts.max(0)
    scale=np.array(dims[i])/(hi-lo)
    off=(hi+lo)/2;off[2]=0
    if not k:ref[i]=(off,scale)
    anchor,factor=ref[i]
    wb=[2.54,2.657,2.875][i]; centerX=[-.0585,-.0145,.0545][i]
    def longitudinal(x):
        return np.interp(x,[-dims[i][0]/2,(-ax-anchor[0])*factor[0],(ax-anchor[0])*factor[0],dims[i][0]/2],[-dims[i][0]/2,centerX-wb/2,centerX+wb/2,dims[i][0]/2])
    for key,(v,_,_,_) in data.items():
        if key.startswith('wheel'):
            origin=np.array(axes[key]);center=(origin-anchor)*factor
            center[0]=longitudinal(center[0]);v[:]=[tuple(p) for p in (np.array(v)-origin)*factor[2]+center]
            axes[key]=Vec(center)
        else:
            p=(np.array(v)-anchor)*factor
            for axis in (0,1,2):
                edge=dims[i][axis]/2 if axis!=2 else dims[i][axis]
                for sign,val in [(1,(hi[axis]-anchor[axis])*factor[axis]),(-1,(anchor[axis]-lo[axis])*factor[axis])]:
                    if not k or (axis==2 and sign<0):continue
                    p[:,axis]+=sign*(edge-val)*np.clip((sign*p[:,axis]/val-.81)/.19,0,1)
            p[:,0]=longitudinal(p[:,0]);v[:]=[tuple(t) for t in p]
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
def wheels():
    outside=globals()["w"]
    for a in [1,-1]:
        x=a*ax
        width=[.195,.215,.235][I]
        for s in [1,-1]:
            p=Vec((x,s*(outside-width/2),r))
            part('wheel_'+('F' if a>0 else 'R')+('L' if s>0 else 'R'),p)
            D=Y*s;w=width
            if K==2:
                lathe(p,D,[(-w*.5,r),(w*.5,r)],8,4,caps=False)
                face(list(range(len(V)-8,len(V))),4)
                continue
            R=r
            rim=[.686,.64,.687][I]
            prof=[(-.48,.84),(-.39,.967),(-.27,1),(.29,1),(.448,.965),(.518,.848),(.511,rim),(.529,rim-.036),(.354,rim-.071),(.352,.176),(.516,.134)] if not K else [(-.48,.95),(-.32,1),(.39,1),(.51,rim),(.51,rim-.087)]
            lathe(p,D,[(w*u,R*v) for u,v in prof],lvl(20,12,8),[4]*6+[7,6,11,6,7] if not K else [4,4,4,7,6])
            if K:continue
            disc(p+D*w*.52,D,.046,.014,6,8)
            cnt=[5,5,9][I]
            for j in range(cnt):
                t=tau*j/cnt;u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
                q=p+D*w*.454
                for sg in (-1,1):
                    aa=q+.115*r*u+v*r*.037*sg;b=q+(rim-.056)*r*u+v*r*[.105,.15,.057][I]*sg+D*w*.028
                    beam(aa,b,.023,r*(.068 if I==2 else .18 if I==0 else .127),6 if sg<0 else 7,0)
                
def arch(x,y,r,z,s,c=5):
    n=lvl(12,6,4)
    for j in range(n+1):
        t=pi*j/n;u=Vec((cos(t),0,sin(t)));p=Vec((x,s*y,z))
        d=[.014,.031,.009][I];h=[.046,.076,.022][I]
        row=[add(p+u*rr*(1+.086*sin(t*2)**2 if I==1 and rr>r else 1)+Y*s*dy) for rr,dy in [(r,-.07),(r,d),(r+h*.65,d-.003),(r+h,-.034)]]
        if j:band(old,row,c,True,closed=False) if s<0 else band(row,old,c,True,closed=False)
        old=row
def mirror(x,y,z,yout,down=False):
    if K==2:
        for s in (-1,1):sidepanel(s*yout,x,z,.15,.105,5)
        return
    for s in (-1,1):
        q=Vec((x,s*(yout-.059),z))
        beam((x-.093,s*(y-.025),z-.168),q+Z*(.105 if down else 0),.047,.042,5,0)
        if down:box(*q,.117,.096,.267,5,.029)
        else:box(*q,.154,.118,[.106,.136,.092][I],5 if I!=2 else 0,.036)
        if not K:frontpanel(x-.078,q.y,z,.078,.22 if down else .072,7,-1)

def shell():
    global profile
    profile=[
    [(-1.83,.77,1.007),(-1.74,.84,1.045),(-1.48,.88,1.068),(-1.27,.887,1.072),(-.84,.858,1.05),(-.24,.854,1.028),(.77,.862,1.016),(1.24,.881,1.008),(1.68,.862,.974),(1.91,.833,.927),(2.026,.766,.879)],
    [(-2.11,.789,1.141),(-2.01,.851,1.176),(-1.75,.898,1.197),(-1.33,.911,1.185),(-.77,.873,1.135),(.6,.866,1.114),(1.22,.91,1.11),(1.65,.908,1.098),(1.97,.884,1.053),(2.14,.818,1.009)],
    [(-2.375,.754,.959),(-2.283,.839,.99),(-2.11,.894,.997),(-1.74,.921,.988),(-1.438,.925,.978),(-.88,.89,.941),(-.18,.88,.907),(.79,.884,.888),(1.32,.919,.863),(1.54,.918,.84),(1.81,.889,.781),(2.069,.86,.682),(2.19,.807,.61),(2.282,.735,.562)]
    ][I]
    cut=r+[.044,.072,.036][I]
    xx=[q[0] for q in profile]
    if K==2:xx=xx[::2]+[xx[-1]]
    else:
        for a in [-ax,ax]:
            xx=[x for x in xx if abs(x-a)>cut+.019]
            n=lvl(10 if I==1 else 12,5 if I==1 else 6,2)
            xx.extend(a+cos(j*pi/n)*cut for j in range(n+1))
            xx.extend([a-cut-.014,a+cut+.014])
    for j,x in enumerate(sorted(set(xx))):
        W,H=wh(x)
        dis=abs(abs(x)-ax)
        z=r+sqrt(max(0,cut**2-dis**2)) if dis<cut+.0001 and K!=2 else base
        path=[(.64,z),(.934,z),(.976,z+.049),(.963 if I==2 else .978,max(z+.06,H*.525)),(1,max(z+.067,H*.78)),(.993,max(z+.071,H*.88)),(.966,H-.048),(.872,H-.012),(.655,H-.007)] if not K else [(.93,z),(1,max(z+.025,H*.895)),(.86,H)] if K==1 else [(.933,z),(.963,H)]
        if not K:
            c=max(0,min(1,(x-.86)*2))
            path.extend([(.564,H+.005*c),(.493,H-.014*c),(.322,H-.019*c)])
        row=[add((x,s*W*u,h)) for s in [-1,1] for u,h in (path[::-1] if s<0 else path)]
        if j:
            for l in range(len(row)):
                m=(l+1)%len(row)
                c=5 if l==len(path)-1 else 0
                face([old[l],old[m],row[m],row[l]],c,[(0,0),(0,1),(1,1),(1,0)],sm=c==0 and l!=len(path)-1)
        else:cap(row[::-1])
        old=row
    cap(row)
    if not K:
        for a in [-ax,ax]:
            for s in [-1,1]:arch(a,wh(a)[0]*.995,cut-.018,r,s,5 if I==1 else 0)
def cap(row):
    if K==2:
        face(row,0);return
    x=V[row[0]][0]
    z=(wh(x)[1]+base)*.5
    prev=row
    for u in ([.756,.485] if not K else [.57]):
        ring=[add((x,V[i][1]*u,z+(V[i][2]-z)*u)) for i in row]
        band(prev,ring,0,True)
        prev=ring
    j=add((x,0,z))
    for a,b in zip(prev,prev[1:]+prev[:1]):face([a,b,j],0,sm=True)
def wh(x):
    return [float(np.interp(x,[p[0] for p in profile],[p[k] for p in profile])) for k in (1,2)]
def canopy():
    R=[
    [(-1.805,.732,1.014),(-1.587,.68,1.256),(-1.382,.647,1.414),(-1.205,.641,1.455),(-.81,.639,1.469),(-.197,.648,1.463),(.157,.661,1.429),(.449,.706,1.301),(.976,.785,.976)],
    [(-2.045,.76,1.132),(-1.863,.72,1.437),(-1.748,.688,1.537),(-1.458,.68,1.56),(-.728,.672,1.575),(-.153,.68,1.568),(.34,.693,1.531),(.545,.716,1.443),(1.102,.798,1.076)],
    [(-2.039,.693,.945),(-1.664,.658,1.076),(-1.274,.621,1.212),(-.808,.602,1.331),(-.351,.609,1.384),(.049,.622,1.371),(.391,.65,1.293),(.695,.704,1.144),(1.189,.787,.81)]
    ][I]
    if K==2:R=[R[j] for j in [0,3,5,8]]
    def low(x,s):
        W,H=wh(x);return Vec((x,s*W*.92,H-.061))
    def high(p,s):return Vec((p[0],s*p[1],p[2]))
    vertices={}
    def glazing(p,category):
        key=category,tuple(round(q,6) for q in p)
        if key not in vertices:vertices[key]=add(p)
        return vertices[key]
    for j,(A,B) in enumerate(zip(R,R[1:])):
        for s in [-1,1]:
            opaque=j<([3,3,2][I] if K!=2 else 1)
            part('body' if opaque else 'glass')
            patch([low(A[0],s),low(B[0],s),high(B,s),high(A,s)],0 if opaque else 12,s>0)
            part('body')
            if K!=2:
                beam(high(A,s),high(B,s),.059,.061,5 if I==0 else 0,.014)
                if not K:beam(low(A[0],s)+Z*.014,low(B[0],s)+Z*.014,.031,.033,5,.004)
        glazed=I==2 or j in ([0,2] if K==2 else [0,1,6,7])
        part('glass' if glazed else 'body')
        seg=lvl(10 if I==2 else 6,2,1)
        for t in range(seg):
            def pt(P,q):
                u=2*q/seg-1
                return (P[0]+((.072 if j>=6 else -.047 if j<2 else 0)*(1-u*u) if I==2 and K!=2 and P not in [R[2],R[6]] else 0),P[1]*u,P[2]+(.056 if I==2 else .015 if I==0 else .03)*(1-u*u))
            face([glazing(v,glazed) for v in [pt(A,t),pt(B,t),pt(B,t+1),pt(A,t+1)]],12 if glazed else 5 if I==0 else 0,[(j/8,t/seg),((j+1)/8,t/seg),((j+1)/8,(t+1)/seg),(j/8,(t+1)/seg)],True)
    part('body')
    mirror([.704,.816,.823][I],w*.86,[1.077,1.19,.979][I],dims[I][1]/2)
    if K==2:return
    for s in (-1,1):
        a=R[[3,3,2][I]]
        beam(low(a[0],s),high(a,s),.089,.111,0,.01)
        x=[-.205,-.158,-.166][I]
        beam(low(x,s),(x-.08,s*R[5][1],R[5][2]),.072,.098,5,0)
        if K:continue
        for h in ([-.069] if I==0 else [.016] if I==1 else [-1.019,-.027]):
            W,H=wh(h)
            box(h,s*(W-.001),H-.141,.157,.025,.031,5,0)
            if I!=2:box(h,s*(W+.009),H-.14,.139,.032,.029,0,.009)
        for a,b in zip(R[2:],R[3:]):
            line(high(a,s)+Y*s*.031,high(b,s)+Y*s*.031,.014,9 if I==0 else 5)
        if I==1:
            beam((-1.706,s*.604,1.623),(.401,s*.604,1.606),.084,.055,6,.019)
            for x in (-1.53,.237):box(x,s*.604,1.576,.187,.091,.088,5)
        if I<2:
            a=R[2]
            beam((a[0]-.147,.65*s,a[2]+.025),(a[0]+.12,.65*s,a[2]+.026),.089,.044,5)
    if not K and I<2:
        x,y,z=R[2]
        box(x-.046,0,z+.032,.264,1.35,.052,5,.018)
        box(x-.182,0,z+.037,.016,.41,.023,9,0)
def trim():
    if K==2:return
    for s in (-1,1):
        box(0,s*(w-.016),base+.072,2*(ax-r-.05),.079,.13 if I!=2 else .072,5 if I!=2 else 0,0 if K else .021)
        if K:continue
        for x in [[-.228,.803,-1.09],[-.172,.832,-1.16],[-.185,.938,-1.16]][I]:
            W,H=wh(x)
            points=[(x,s*W*.961,H-.032),(x,s*W*.999,H*.88),(x,s*(W+.003),H*.78)]
            if x<-.8:points.append((x+.24,s*w,.58))
            else:points.extend([(x-.014,s*W*.982,H*.526),(x-.044,s*W*.978,base+.113)])
            for a,b in zip(points,points[1:]):line(a,b,.006,6)
        if I<2:
            y=s*(w+.006)
            patch([(.759,y,.357),(.92,y,.434),(.944,y,.92),(.731 if I else .836,y,.875)],5 if I else 11,s>0)
            if I:sidepanel(y+s*.002,.835,.809,.137,.073,6)
            line((-.843,s*(w+.022),base+.133),(.839,s*(w+.022),base+.133),.016,6)
        else:
            patch([(.893,s*.903,.753),(1.05,s*.91,.815),(.88,s*.899,.813)],5,s>0)
    if not K:
        for s in [-1,1]:
            if I==1:
                box(0,s*.866,.337,1.875,.068,.142,5)
                line((-.837,s*.897,.382),(.843,s*.897,.382),.012,6)
            if I<2:
                for a in [-ax,ax]:
                    for d in (-1,1):
                        box(a+d*(r+(.093 if I else .055)),s*(wh(a)[0]-.009),.307,.073 if I else .043,.052,.128,5 if I else 0,0)
    if I==2 and not K:
        for s in (-1,1):
            line((-2.036,s*.697,.948),(-1.275,s*.622,1.208),.045,0)
    if not K and not I:
        box(1.217,.387,1.002,.268,.226,.025,5)
        for j in range(4):box(1.15+j*.042,.387,1.017,.022,.149,.006,6,0)
def panel(x,y,z,W,H,c,d=1,depth=.03,taper=0):
    if K:
        frontpanel(x,y,z,W,H,c,d);return
    outline=[(-.83,-1),(.83,-1),(1,-.62),(1,.58),(.84,1),(-.84,1),(-1,.58),(-1,-.62)]
    for j,(xx,scale) in enumerate([(x-d*depth,1),(x,.954)]):
        row=[add((xx,y+u*(1+taper*v)*W*.5*scale,z+v*H*.5*scale)) for u,v in outline]
        if j:band(old,row,c,True) if d>0 else band(row,old,c,True)
        old=row
    j=add((x,y,z))
    for a,b in zip(row,row[1:]+row[:1]):face([a,b,j][::d],c,sm=True)
def line(a,b,h,c):
    beam(a,b,h,h,c,0)
def ends():
    f=profile[-1][0];b=profile[0][0]
    h=[.772,.921,.554][I];z=[.879,.991,.847][I]
    if K==2:
        frontpanel(f+.02,0,.366,1.35,.126,11)
        lamps(f+.03,h,.588,.296,.091)
        lamps(b-.03,z,.612,.21,.122,-1)
        blink(f+.044,.716,h-.053)
        return
    for d,x,zc in [(1,f,[.491,.613,.294][I]),(-1,b,[.505,.805,.649][I])]:
        panel(x+.045*d,0,zc,.55,.137,5,d,.054)
        frontpanel(x+.063*d,0,zc,.515,.106,8,d)
        if not K:
            frontpanel(x+.065*d,-.239,zc,.029,.103,6,d)
            frontpanel(x+.065*d,.239,zc,.029,.103,6,d)
    if I==0:
        panel(f+.016,0,.786,1.32,.031,5)
        panel(f+.026,0,.353,1.103,.115,11,1,.056,-.08)
        panel(b-.032,0,.951,1.445,.121,5,-1)
        panel(b-.05,0,.287,1.554,.183,5,-1,.104)
        box(f+.023,0,.211,.125,1.537,.066,5)
    elif I==1:
        panel(f+.029,0,.889,1.56,.198,5)
        panel(f+.031,0,.497,1.587,.358,6,1,.095,-.057)
        panel(f+.05,0,.469,1.17,.239,11,1,.063,-.107)
        panel(b-.052,0,.431,1.619,.305,5,-1,.124)
        panel(b-.063,0,.368,1.144,.156,6,-1,.092)
        if not K:
            for j in range(4):frontpanel(f+.079,0,.385+j*.045,1.054-.041*j,.009,6)
            for j in range(-5,6):frontpanel(f+.076,.09*j,.468,.011,.158,6)
    else:
        panel(f+.028,0,.217,1.334,.078,11,1,.071,-.145)
        panel(b-.042,0,.262,1.55,.208,5,-1,.092)
        box(b+.021,0,.954,.126,1.46,.048,0)
    for s in [-1,1]:
        def stripe(x,pts,c,w):
            for (y1,z1),(y2,z2) in zip(pts,pts[1:]):line((x,y1*s,z1),(x,y2*s,z2),w,c)
        if I==0:
            panel(f+.035,s*.671,.443,.208,.214,5)
            if not K:
                for t in [-1,1]:
                    stripe(f+.044,[(.67+t*.009,.517),(.67+t*.08,.517),(.67+t*.08,.477)],13,.014)
                    stripe(f+.044,[(.67+t*.009,.372),(.67+t*.08,.372),(.67+t*.08,.407)],13,.014)
            panel(f+.029,s*.593,.771,.358,.162,5,1,.076,.148)
            panel(b-.037,s*.694,.871,.135,.414,5,-1,.074)
        elif I==1:
            if not K:
                for j in range(3):
                    frontpanel(f+.059,s*(.094+j*.109),.921,.083,.02,8)
                    frontpanel(f+.054,s*(.129+j*.109),.873,.022,.084,6)
                oval(f+.034,s*.698,.463,.096,.096,1,5,.022,10)
                oval(f+.056,s*.698,.463,.057,.057,1,7,.01,10)
                box(f-.017,s*.756,.684,.085,.044,.235,5)
            panel(b-.038,s*.646,.994,.334,.222,5,-1,.082)
        else:
            panel(b-.026,s*.563,.856,.431,.156,5,-1,.081)
        part('lights_front')
        if K:frontpanel(f+.051,s*.597,h,.292,.061,13)
        elif I==0:
            for t in [.529,.654]:
                panel(f+.04,s*t,.766,.114,.074,7)
                frontpanel(f+.042,s*t,.769,.084,.034,13)
            stripe(f+.046,[(.41,.701),(.521,.821),(.739,.827)],8,.016)
        elif I==1:
            stripe(f+.045,[(.363,.915),(.59,.915),(.706,.969)],13,.022)
            stripe(f+.045,[(.59,.915),(.697,.852)],13,.022)
            for t in [.455,.544]:panel(f+.043,s*t,.865,.073,.043,7)
        else:
            def lens(u,t,offset):
                x=f+.012-.265*u-.167*t*(.24+sin(pi*u)*.92)
                y=.387+.404*u+.019*t
                W,H=wh(x)
                return (x+offset,s*y,H+.021-.006*(y<.49)-max(0,y/W-.872)*.32+offset)
            for a,c,low,hi,offset in [(0,5,0,1,0),(1,8,.044,.348,.009),(2,11,.39,.87,.006)]:
                for j in range(7):
                    l=j/7;v=(j+1)/7
                    patch([lens(l,low,offset),lens(v,low,offset),lens(v,hi,offset),lens(l,hi,offset)],c,s<0)
        part('lights_rear')
        if K:frontpanel(b-.055,s*.629,z,.231,.113,9,-1)
        elif I==0:
            for j in range(4):panel(b-.049,s*.695,.742+j*.081,.094,.073,9,-1)
            stripe(b-.053,[(.748,.718),(.748,1.063)],9,.017)
            stripe(b-.057,[(.541,.284),(.716,.284)],9,.027)
        elif I==1:
            stripe(b-.062,[(.493,.921),(.642,.997),(.754,1.071)],9,.043)
            stripe(b-.062,[(.642,.997),(.764,.931)],9,.046)
            stripe(b-.069,[(.576,.521),(.73,.521)],9,.022)
        else:
            stripe(b-.048,[(.369,.898),(.706,.912),(.757,.871),(.71,.804),(.567,.789)],9,.026)
            stripe(b-.053,[(.548,.354),(.749,.376)],9,.022)
        part('body')
    blink(f+.041 if I<2 else f-.213,.72 if I<2 else .694,h-.042 if I<2 else .692)

