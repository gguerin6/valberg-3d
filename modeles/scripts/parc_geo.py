import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='tout_terrain pickup_double coupe_sport'.split()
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

dims=[(3.645,1.88,1.720),(5.370,2.208,1.884),(4.181,1.980,1.252)]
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
    ax,r,w,base=[(1.155,.366,.869,.319),(1.565,.392,.963,.321),(1.238,.324,.902,.131)][i]
    shell();canopy();trim();ends();wheels()
    pts=np.array([p for v,f,u,sm in data.values() for p in v])
    lo=pts.min(0);hi=pts.max(0)
    scale=np.array(dims[i])/(hi-lo)
    off=(hi+lo)/2;off[2]=0
    if not k:ref[i]=(off,scale)
    anchor,factor=ref[i]
    wb=[2.25,3.27,2.42][i]; centerX=[.117,.107,.005][i]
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
        width=[.218,.251,.235][I]
        for s in [1,-1]:
            p=Vec((x,s*(outside-width/2),r))
            part('wheel_'+('F' if a>0 else 'R')+('L' if s>0 else 'R'),p)
            D=Y*s;w=width
            if K==2:
                lathe(p,D,[(-w*.5,r),(w*.5,r)],8,4,caps=False)
                face(list(range(len(V)-8,len(V))),4)
                continue
            R=r
            rim=[.568,.609,.743][I]
            prof=[(-.48,.84),(-.39,.967),(-.27,1),(.29,1),(.448,.965),(.518,.848),(.511,rim),(.529,rim-.036),(.354,rim-.071),(.352,.176),(.516,.134)] if not K else [(-.48,.95),(-.32,1),(.39,1),(.51,rim),(.51,rim-.087)]
            lathe(p,D,[(w*u,R*v) for u,v in prof],lvl(20,12,8),[4]*6+[7,6,11,6,7] if not K else [4,4,4,7,6])
            if K:continue
            cnt=[5,6,5][I]
            for j in range(cnt):
                t=tau*j/cnt;u=Vec((cos(t),0,sin(t)));v=Vec((-sin(t),0,cos(t)))
                q=p+D*w*.454
                for sg in (-1,1):
                    aa=q+.115*r*u+v*r*.037*sg;b=q+(rim-.056)*r*u+v*r*[.055,.084,.173][I]*sg+D*w*.028
                    beam(aa,b,.023,r*(.068 if I==2 else .139 if I==0 else .127),6 if I==0 or (I==1 and sg<0) else 7,0)
                if I==0:
                    disc(q+D*w*.067+u*r*.094,D,.011,.008,5,4)
def arch(x,y,r,z,s,c=5):
    n=lvl(12,6,4)
    for j in range(n+1):
        t=pi*j/n;u=Vec((cos(t),0,sin(t)));p=Vec((x,s*y,z))
        d=[.073,.043,.009][I];h=[.112,.077,.022][I]
        row=[add(p+u*rr*(1+.133*sin(t*2)**2 if I==0 and rr>r else 1)+Y*s*dy) for rr,dy in [(r,-.07),(r,d),(r+h*.65,d-.003),(r+h,-.034)]]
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
        else:box(*q,.154,.118,[.152,.136,.092][I],5 if I!=2 else 0,.036)
        if not K:frontpanel(x-.078,q.y,z,.078,.22 if down else .072,7,-1)

def shell():
    global profile
    profile=[
    [(-1.68,.721,1.043),(-1.632,.786,1.089),(-1.49,.815,1.112),(-1.16,.821,1.11),(-.74,.81,1.107),(.45,.805,1.102),(.79,.826,1.081),(1.17,.828,1.077),(1.528,.808,1.061),(1.67,.79,1.05),(1.711,.739,1.009)],
    [(-2.575,.854,1.173),(-2.52,.921,1.222),(-2.38,.938,1.246),(-1.66,.943,1.246),(-1.034,.938,1.246),(-.996,.938,1.252),(-.83,.941,1.255),(.19,.932,1.205),(.89,.936,1.184),(1.55,.951,1.15),(2.21,.934,1.135),(2.458,.911,1.119),(2.55,.855,1.064)],
    [(-2.057,.687,.795),(-2.015,.767,.853),(-1.887,.868,.88),(-1.59,.908,.904),(-1.272,.914,.932),(-.99,.895,.898),(-.65,.846,.837),(-.051,.832,.802),(.677,.857,.814),(1.227,.909,.828),(1.489,.894,.791),(1.75,.856,.71),(1.927,.811,.608),(2.024,.746,.511),(2.06,.574,.455)]
    ][I]
    cut=r+.058
    xx=[q[0] for q in profile]
    if K==2:xx=xx[::3]+[xx[-1]]
    else:
        for a in [-ax,ax]:
            xx=[x for x in xx if abs(x-a)>cut+.019]
            n=lvl(10 if I==1 else 12,5 if I==1 else 6,2)
            xx.extend(a+cos(j*pi/n)*cut for j in range(n+1))
            xx.extend([a-cut-.014,a+cut+.014])
    if I==1:xx.extend([-2.47,-2.455,-1.061,-1.052])
    for j,x in enumerate(sorted(set(xx))):
        W,H=wh(x)
        dis=abs(abs(x)-ax)
        z=r+sqrt(max(0,cut**2-dis**2)) if dis<cut+.0001 and K!=2 else base
        path=[(.64,z),(.934,z),(.976,z+.049),(.942 if I==2 else .978,max(z+.06,H*.525)),(1,max(z+.067,H*.78)),(.993,max(z+.071,H*.88)),(.966,H-.048),(.872,H-.012),(.655,H-.019 if I==2 else H)] if not K else [(.93,z),(1,max(z+.025,H*.895)),(.86,H)] if K==1 else [(.933,z),(.963,H)]
        if I==2 and not K and x>.72:
            path.extend([(.47,H-.024),(.343,H-.006),(.305,H-.019)])
        elif I==2 and not K:
            path.extend([(.47,H-.017),(.343,H-.016),(.305,H-.015)])
        if I==1 and K!=2:
            path=path[:-1]+[*([(.853,H),(.804,H-.012)] if not K else []),(.803,.877 if -2.46<x<-1.06 else H-.014)]
        row=[add((x,s*W*u,h)) for s in [-1,1] for u,h in (path[::-1] if s<0 else path)]
        if j:
            for l in range(len(row)):
                m=(l+1)%len(row)
                c=5 if l==len(path)-1 else 0
                if I==1 and K!=2 and -2.4551<=x<=-1.052 and l in (0,len(row)-2,len(row)-1):c=5
                face([old[l],old[m],row[m],row[l]],c,[(0,0),(0,1),(1,1),(1,0)],sm=c==0 and l!=len(path)-1)
        else:face(row[::-1],0)
        old=row
    face(row,0)
    if not K:
        for a in [-ax,ax]:
            for s in [-1,1]:arch(a,wh(a)[0]*.995,cut-.018,r,s,0 if I==2 else 5)
def wh(x):
    return [float(np.interp(x,[p[0] for p in profile],[p[k] for p in profile])) for k in (1,2)]
def canopy():
    R=[
    [(-1.64,.742,1.08),(-1.627,.724,1.575),(-1.594,.718,1.682),(-1.493,.71,1.711),(-.901,.682,1.72),(-.318,.684,1.719),(.288,.706,1.715),(.386,.714,1.677),(.612,.741,1.067)],
    [(-.958,.826,1.21),(-.886,.789,1.606),(-.81,.765,1.75),(-.692,.737,1.787),(-.395,.718,1.808),(.084,.71,1.81),(.422,.719,1.776),(.548,.736,1.713),(1.081,.837,1.149)],
    [(-1.713,.655,.851),(-1.361,.618,.995),(-1.025,.582,1.142),(-.708,.553,1.203),(-.368,.554,1.238),(-.066,.567,1.227),(.153,.593,1.18),(.39,.634,1.099),(.946,.74,.781)]
    ][I]
    if K==2:R=[R[j] for j in [0,3,6,8]]
    def low(x,s):
        W,H=wh(x);return Vec((x,s*W*.92,H-.042))
    def high(p,s):return Vec((p[0],s*p[1],p[2]))
    vertices={}
    def glazing(p,category):
        key=category,tuple(round(q,6) for q in p)
        if key not in vertices:vertices[key]=add(p)
        return vertices[key]
    for j,(A,B) in enumerate(zip(R,R[1:])):
        for s in [-1,1]:
            opaque=(j<([2,2,2][I]) if K!=2 else I==2 and j==0)
            part('body' if opaque else 'glass')
            patch([low(A[0],s),low(B[0],s),high(B,s),high(A,s)],0 if opaque else 12,s>0)
            part('body')
            if K!=2:
                beam(high(A,s),high(B,s),.059,.061,5 if I==0 and 2<=j<6 else 0,.014)
                if not K:beam(low(A[0],s)+Z*.014,low(B[0],s)+Z*.014,.031,.033,5,.004)
        glazed=j in ([0,2] if K==2 else [0,1,6,7])
        part('glass' if glazed else 'body')
        seg=lvl(10 if I==2 else 6,2,1)
        for t in range(seg):
            def pt(P,q):
                u=2*q/seg-1
                return (P[0]+((.085 if j>=6 else -.047 if j<2 else 0)*(1-u*u) if I==2 and K!=2 and P not in [R[2],R[6]] else 0),P[1]*u,P[2]+(.056 if I==2 else .015 if I==0 else .03)*(1-u*u))
            face([glazing(v,glazed) for v in [pt(A,t),pt(B,t),pt(B,t+1),pt(A,t+1)]],12 if glazed else 5 if I==0 else 0,[(j/8,t/seg),((j+1)/8,t/seg),((j+1)/8,(t+1)/seg),(j/8,(t+1)/seg)],True)
    part('body')
    if K==2:
        mirror([.538,.901,.633][I],w*.86,[1.229,1.328,.929][I],dims[I][1]/2)
        return
    for s in [-1,1]:
        a=R[[2,2,3][I]]
        beam(low(a[0],s),high(a,s),.094,.109,0)
        if I<2:
            x=[-.451,.041][I]
            p=low(x,s)
            beam(p,(x-.043,s*R[5][1],R[5][2]),.083,.113,0 if not I else 5,.005)
        if not K:
            for x in [[-.339],[-.768,.142],[-.63]][I]:
                W,H=wh(x)
                box(x,s*W,H-.132,.151,.03,.032,5,.006)
                box(x,s*(W+.013),H-.123,.123,.023,.022,7,.004)
    mirror([.538,.901,.633][I],w*.86,[1.229,1.328,.929][I],dims[I][1]/2)

def trim():
    if I==0:
        lathe((-1.674,0,.922),-X,[(0,.314),(.059,.355),(.194,.355),(.248,.305),(.246,.208),(.221,.17)] if not K else [(0,.351),(.239,.351)],lvl(20,10,6),[4,4,4,4,7,5])
        if not K:
            lathe((-1.904,0,.922),-X,[(0,.231),(.026,.219),(.044,.181),(.05,.052)],20,[5,5,4])
    if K==2:return
    if not K:finishes()
    for s in [-1,1]:
        box(0,s*(w-.075 if I==2 else w-.038),base+.026,(ax-r-.056)*2,.096,.073,0 if I==2 else 5)
        if not K:
            if I<2:
                box(0,s*w,base-.017,(ax-r-.064)*2,.125,.043,6)
                for j in range(2):box(0,s*(w+j*.038),base+.007,(ax-r-.1)*2,.012,.008,5,0)
            for x in [[-.474,.686],[-.99,.022,1.016],[-.699,.782]][I]:
                W,H=wh(x)
                for z1,z2,v1,v2 in [(.15,.55,.984,.997),(.55,.79,.997,1.001),(.79,.88,1.001,.995),(.88,.96,.995,.955)]:
                    a=max(base+.056,z1*H)
                    if a<z2*H:beam((x,s*W*v1,a),(x,s*W*v2,z2*H),.008,.009,5,0)
    if I==1:
        for s in [-1,1]:
            box(-1.752,.817*s,1.233,1.393,.105,.044,5)
            if not K:
                pipe([(-1.674,.678*s,.866),(-1.194,.685*s,1.556),(-1.124,.666*s,1.627),(-1.124,.588*s,1.681),(-1.124,0,1.681)],.038,6,8)
                beam((-1.109,.68*s,.89),(-1.132,.68*s,1.595),.057,.069,6)
        if not K:
            for j in range(-5,6):box(-1.746,j*.122,.885,1.362,.045,.02,6,0)
        box(-2.586,0,1.022,.049,.289,.067,5)
    if I==0:
        for s in [-1,1]:
            box(-.596,s*.697,1.716,1.846,.047,.034,5)
            if not K:box(-.625,s*.762,1.09,1.92,.025,.048,0)
    if I==2 and not K:
        for s in [-1,1]:
            beam((-.706,s*.78,.832),(-.804,s*.568,1.186),.068,.103,5)
            beam((-.737,s*.842,.254),(.732,s*.829,.225),.071,.061,0)

def panel(x,y,z,W,H,c,d=1,depth=.03,taper=0):
    if K:
        frontpanel(x,y,z,W,H,c,d);return
    outline=[(-.83,-1),(.83,-1),(1,-.62),(1,.58),(.84,1),(-.84,1),(-1,.58),(-1,-.62)]
    for j,(xx,scale) in enumerate([(x-d*depth,1),(x,.954)]):
        row=[add((xx,y+u*(1+taper*v)*W*.5*scale,z+v*H*.5*scale)) for u,v in outline]
        if j:band(old,row,c,True) if d>0 else band(row,old,c,True)
        old=row
    face(row[::d],c)
def line(a,b,h,c):
    beam(a,b,h,h,c,0)
def ends():
    if K==2:
        for d in [1,-1]:
            x=[1.78,2.64,2.069][I] if d==1 else [-1.76,-2.62,-2.108][I]
            frontpanel(x,0,[.48,.526,.234][I],w*1.83,.21,5,d)
            if d==1:frontpanel(x+.005,0,[.828,.88,.308][I],1.389,.268 if I<2 else .122,11)
            lamps(x+.012*d,([.854,.91,.513] if d==1 else [.45,.922,.68])[I],w*.68,.223,.122,d)
        blink([1.805,2.66,2.076][I],.573,.66 if I!=2 else .389)
        return
    [jimny,ranger,alpine][I]()
def jimny():
    panel(1.748,0,.853,1.52,.328,5,1,.074)
    panel(1.831,0,.478,1.633,.347,5,1,.227,.044)
    panel(1.854,0,.491,.977,.169,11)
    panel(-1.782,0,.444,1.624,.236,5,-1,.183)
    lamps(1.753,.849,.498,.236,.236,1,True)
    lamps(-1.789,.456,.563,.361,.119,-1)
    blink(1.752,.668,.928)
    if not K:
        for j in range(-2,3):
            panel(1.76,j*.143,.86,.112,.235,6,1,.02)
            frontpanel(1.762,j*.143,.86,.073,.189,11)
            for k in range(3):frontpanel(1.766,j*.143,.805+k*.055,.076,.01,5)
        for s in [-1,1]:
            oval(1.825,s*.645,.485,.127,.126,1,11,.024,10)
            disc((1.85,s*.645,.485),X,.038,.004,13,8)
            frontpanel(-1.823,.485*s,.455,.065,.09,8,-1)
            line((.708,.768*s,1.037),(1.614,.758*s,1.011),.009,5)
            for j in [0,1]:
                box(.687,.813*s,.453+.492*j,.074,.022,.041,0,0)
        box(-1.643,0,1.604,.057,.322,.046,9,0)
        panel(1.863,0,.357,.761,.131,6,1,.078)
        box(-1.688,.54,1.048,.043,.194,.042,5,.01)
    frontpanel(1.868,0,.436,.44,.111,8)
    frontpanel(-1.787,0,.423,.433,.11,8,-1)
def ranger():
    panel(2.592,0,.877,1.788,.416,0,1,.105)
    panel(2.632,0,.881,1.248,.402,5,1,.092,.125)
    panel(2.643,0,.89,1.121,.335,11,1,.021,.147)
    panel(2.606,0,.523,1.782,.316,0,1,.156)
    panel(2.651,0,.486,1.372,.294,5,1,.143,-.094)
    panel(2.678,0,.386,1.078,.139,7,1,.101)
    panel(-2.688,0,.412,1.809,.199,5,-1,.184)
    for s in [-1,1]:
        panel(2.639,s*.696,.876,.341,.367,11,1,.11)
        part('lights_front')
        path=[(.52,1.046),(.787,1.046),(.842,1.004),(.842,.777),(.8,.734),(.604,.734)]
        for a,b in zip(path,path[1:]):line((2.65,s*a[0],a[1]),(2.65,s*b[0],b[1]),.023,13)
        if not K:
            for z in [.824,.942]:panel(2.658,.761*s,z,.099,.094,7)
        part('body')
        panel(-2.617,s*.825,.91,.202,.493,5,-1,.135)
        part('lights_rear')
        frontpanel(-2.623,.827*s,.931,.148,.372,9,-1)
        if not K:
            frontpanel(-2.627,.816*s,.925,.122,.127,11,-1)
            frontpanel(-2.63,.812*s,.917,.094,.049,8,-1)
            sidepanel(.942*s,-2.50,.93,.153,.376,5)
            sidepanel(.943*s,-2.503,.93,.119,.342,9)
            sidepanel(.944*s,-2.50,.93,.125,.054,8)
        part('body')
        if not K:
            panel(2.619,s*.744,.557,.232,.129,11)
            frontpanel(2.622,s*.744,.566,.124,.047,13)
            box(-.104,s*.64,1.818,1.238,.046,.048,6,0)
            for xx in [-.573,.329]:box(xx,s*.641,1.785,.112,.053,.059,5,0)
            sidepanel(s*.945,1.121,1.018,.16,.151,5)
            for z in [.989,1.021,1.053]:sidepanel(s*.947,1.122,z,.114,.009,6)
            line((-2.584,s*.65,.637),(-2.584,0,.637),.012,5)
    box(2.662,0,.913,.051,1.376,.093,5,.014)
    if not K:
        for z in [.77,.82,.987,1.026]:frontpanel(2.648,0,z,1.032,.013,6)
        for s in [-1,1]:frontpanel(2.69,.537*s,.91,.231,.021,7)
        frontpanel(2.656,0,.543,1.056,.104,11)
    blink(2.692,.573,.913)
    frontpanel(2.663,0,.671,.484,.118,8)
    frontpanel(-2.691,0,.422,.483,.106,8,-1)

def alpine():
    panel(2.077,0,.276,1.245,.203,11,1,.141,-.223)
    panel(2.096,0,.156,1.604,.065,0,1,.25)
    panel(-2.127,0,.265,1.593,.242,5,-1,.19,-.137)
    panel(-2.081,0,.484,.644,.207,5,-1,.057)
    frontpanel(-2.083,0,.484,.491,.103,8,-1)
    frontpanel(2.082,0,.30,.474,.106,8)
    oval(-2.131,0,.246,.343,.142,-1,7,.051,12 if not K else 6)
    frontpanel(-2.185,0,.248,.251,.081,11,-1)
    for s in [-1,1]:
        patch([(2.044,s*.679,.251),(2.088,s*.564,.428),(2.026,s*.756,.49),(2.029,s*.746,.414)],11,s>0)
        if not K:
            for z in [.21,.249,.29]:frontpanel(2.082,.384*s,z,.243,.012,6)
            for y in [.334,.579]:box(-2.122,s*y,.189,.099,.018,.137,6,0)
            line((-1.893,0,.861),(-1.921,s*.68,.85),.028,0)
            panel(-2.084,s*.556,.698,.527,.114,11,-1,.094)
        part('lights_rear')
        path=[(.324,.716),(.628,.726),(.777,.681),(.562,.672),(.492,.697)]
        for a,b in zip(path,path[1:]):line((-2.103,s*a[0],a[1]),(-2.103,s*b[0],b[1]),.019,9)
        part('body')
        def lens(u,t,h):
            a=1.961-.301*t+.029*u
            b=.522+.172*t+(.108-.032*t)*sqrt(max(.025,1-(2*t-1)**2))*u
            W,H=wh(a)
            return (a,s*b,H-.042-.099*max(0,b/W-.63)+h+.003*sin(t*pi))
        # sunk black bezel, projector and running light
        part('lights_front')
        for j in range(lvl(8,3,2)):
            n=lvl(8,3,2)
            for lo,hi,c,offset in ([(-1,-.84,5,.052),(-.84,.49,11,.053),(.49,.81,13,.054),(.81,1,5,.052)] if not K else [(-1,1,13,.055)]):
                patch([lens(lo,j/n,offset),lens(hi,j/n,offset),lens(hi,(j+1)/n,offset),lens(lo,(j+1)/n,offset)],c,s<0)
            if not K:
                for side in (-1,1):
                    patch([lens(side,j/n,.005),lens(side,(j+1)/n,.005),lens(side,(j+1)/n,.052),lens(side,j/n,.052)],5,side*s<0)
        if not K:
            for t in [0,1]:
                patch([lens(-1,t,.005),lens(1,t,.005),lens(1,t,.052),lens(-1,t,.052)],5,(t==1)==(s==1))
            for t in [.29,.65]:
                p=Vec(lens(-.175,t,.054))
                disc(p,(.44,0,1),.043,.005,7,9)
                disc(p+Vec((.003,0,.006)),(.44,0,1),.033,.004,12,9)
                disc(p+Vec((.005,0,.01)),(.44,0,1),.017,.002,13,8)
        part('body')

        part('lights_front')
        oval(2.022,.354*s,.488,.195,.184,1,11,.057,12 if not K else 6)
        if not K:
            oval(2.078,.354*s,.487,.161,.156,1,13,.012,12)
            oval(2.089,.354*s,.488,.128,.123,1,12,.006,12)
            oval(2.094,.354*s,.488,.072,.062,1,6,.007,8)
        part('body')
    blink(2.061,.638,.414)

def finishes():
    for s in (-1,1):
        if I==0:
            line((-1.516,.759*s,1.099),(-1.518,.728*s,1.656),.028,5)
            line((-1.511,.758*s,1.098),(-.531,.755*s,1.098),.025,5)
            line((-.526,.759*s,1.095),(-.562,.711*s,1.661),.029,5)
            line((-.382,.753*s,1.093),(-.421,.712*s,1.667),.021,5)
            line((-.42,.718*s,1.66),(.341,.727*s,1.638),.028,5)
            line((.33,.725*s,1.634),(.552,.753*s,1.115),.027,5)
            line((-.53,.715*s,1.669),(-1.506,.734*s,1.658),.036,5)
            line((-.547,.756*s,1.092),(-1.516,.763*s,1.091),.024,0)
        elif I==1:
            line((-.807,.813*s,1.223),(-.756,.778*s,1.72),.028,5)
            line((-.744,.779*s,1.726),(.425,.735*s,1.735),.032,5)
            line((.443,.744*s,1.733),(.988,.864*s,1.168),.024,5)
            line((-.94,.938*s,.51),(.994,.938*s,.484),.021,0)
            for x in [-1.993,-1.318]:
                box(x,.859*s,1.266,.104,.082,.032,5,0)
            line((2.644,.486*s,.838),(2.677,.614*s,.457),.083,5)
            line((2.637,.376*s,.641),(2.676,.554*s,.441),.026,6)
            line((2.683,.258*s,.368),(2.682,.271*s,.418),.024,6)
            line((-2.69,.526*s,.448),(-2.688,.76*s,.453),.022,9)
        else:
            line((-.714,.789*s,.842),(-.106,.788*s,.777),.029,5)
            line((-.64,.829*s,.794),(.651,.829*s,.752),.017,0)
            line((.222,.596*s,1.127),(.811,.756*s,.791),.022,5)
            line((-.688,.781*s,.842),(-.68,.584*s,1.175),.021,5)
            line((-2.095,.284*s,.342),(-2.101,.71*s,.336),.022,9)
    x,z=[(.619,1.123),(1.055,1.206),(.965,.839)][I]
    for y in [-.314,.306]:
        line((x,y-.255,z-.006),(x+.008,y+.254,z+.012),.013,5)
        line((x+.005,y-.21,z-.035),(x+.009,y+.025,z),.015,5)

