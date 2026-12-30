import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='portillon_forfait barriere_file ratelier_ski borne_forfait piquet_slalom depart_chrono arche_arrivee'.split()
N=2048
def tile(c):
    x=512*(c%4);y=512*(c//4)
    return x+31,y+31,x+481,y+481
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

dims=[(.95,1.31,1.46),(2,.47,1.06),(.96,2.4,1.31),(.74,.792,1.96),(.661,.093,1.8),(.35,1.62,1.24),(1.2,7.4,4.7)]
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


# +X skier path, Y across the queue; screen normals −X.
def pole(x,y,z0,z1,r,c):
    rod((x,y,z0),(x,y,z1),r,c,lvl(12,7,5))
def bolts(x,y,z,a,b,c=G):
    if not K:
        for i in (-1,1):
            for j in (-1,1):disc((x,y+a*i,z+b*j),X*(1 if x>0 else -1),.008,.005,c,6)
def slab(x,y,z,l,w,h,c,cut=.015):
    beam((x,y,z-h*.5),(x,y,z+h*.5),l,w,c,cut,up=X)
def gate():
    for s in (-1,1):
        y=s*.536
        slab(0,y,.034,.902,.241,.068,M)
        slab(0,y,.095,.739,.205,.068,B)
        slab(0,y,.56,.681,.18,.917,G,.046)
        slab(0,y,.984,.714,.206,.125,D,.049)
        slab(-.135,y,1.215,.39,.189,.443,14,.054)
        slab(-.135,y,1.436,.398,.201,.047,D)
        frontpanel(-.333,y,1.245,.133,.279,B,-1)
        if K!=2:
            box(-.344,y,1.274,.025,.113,.132,12)
            disc((-.349,y,1.161),-X,.031,.011,U,10)
            sidepanel(y-s*.092,-.088,.758,.363,.262,14)
            box(0,y+s*.093,.624,.369,.014,.39,M)
            sidepanel(y+s*.104,0,.623,.314,.332,14)
            box(.264,y,1.051,.131,.17,.029,U)
            for z in (.372,.855):box(0,y,z,.692,.188,.021,M,0)
            for x in [-.285,.285]:box(x,y,.579,.012,.19,.766,M,0)
            if not K:
                for x in (-.392,.392):
                    for dy in (-.072,.072):pole(x,y+dy,.065,.081,.013,G)
                for j in range(5):box(-.086+j*.04,y+s*.105,.278,.019,.015,.057,D,0)
                for z in [1.32,1.281,1.242]:
                    frontpanel(-.357,y,z,.077,.009,13,-1)
                bolts(-.341,y,.586,.064,.31)
            disc((.135,y-.086*s,.785),-Y*s,.104,.057,M)
        part('arm_'+('L' if s>0 else 'R'),(.135,s*.393,.785))
        a=Vec((.135,s*.393,.785))
        if K==2:rod(a,a+Y*s*.094,.051,D,5)
        rod(a,a-Y*s*.364,.038,O)
        if K!=2:
            rod(a,a-Y*s*.068,.055,D)
            for t in [.116,.299]:rod(a-Y*s*t,a-Y*s*(t+.039),.039,W)
        part(names[I])
def queue():
    for s in (-1,1):
        x=.953*s
        box(x,0,.023,.087,.468,.046,M)
        pole(x,0,.035,.984,.029,G)
        if K!=2:
            pole(x,0,.031,.16,.043,D)
            pole(x,0,.904,1.053,.043,O)
            for a in [-1,1]:
                rod((x,.181*a,.052),(x,0,.303),.014,M,6)
                box(x,.183*a,.03,.094,.084,.06,B)
    rail([(-.953,0,.934),(-.95,0,1.002),(-.899,0,1.032),(.899,0,1.032),(.95,0,1.002),(.953,0,.934)],.03,G,lvl(8,5,4))
    box(0,0,.832,1.857,.022,.182,14)
    if K!=2:
        for j in range(6):
            x=-.842+j*.3368
            box(x,0,.949,.041,.045,.138,B,0)
            if not K:
                for s in (-1,1):disc((x,s*.023,.912),s*Y,.008,.004,G,6)
        box(0,0,.757,1.852,.026,.025,O,0)
        rod((-.953,0,.431),(.953,0,.431),.019,G)
def rack():
    for s in (-1,1):
        y=s*1.013
        box(0,y,.067,.962,.136,.105,15)
        for t in (-1,1):
            slab(t*.399,y,.038,.147,.152,.076,M)
            beam((t*.399,y,.093),(t*.015,y,1.237),.091,.102,15,.008)
            if K!=2:
                disc((t*.337,y+s*.05,.271),s*Y,.024,.021,G,8)
                disc((t*.082,y+s*.05,1.043),s*Y,.022,.021,G,8)
        if K!=2:
            box(0,y,.297,.729,.112,.083,15,.008)
            beam((0,y,.291),(0,y,1.178),.072,.075,15,.005,up=X)
            beam((0,y,.544),(0,y*.556,1.09),.068,.08,15,.005,up=X)
    beam((0,-1.198,1.177),(0,1.198,1.177),.181,.19,15,.01,up=X)
    beam((0,-1.196,1.274),(0,1.196,1.274),.213,.048,15,.006,up=X)
    for t in (-1,1):
        beam((t*.264,-1.164,.484),(t*.264,1.164,.484),.077,.104,15,.01,up=X)
        if K==2:
            beam((t*.185,-1.092,1.195),(t*.185,1.092,1.195),.188,.034,D,0,up=X)
            continue
        for j in range(11):
            y=(j-5)*.212
            rod((t*.073,y,1.17),(t*.293,y,1.21),.02,D,lvl(8,5,4))
            if not K:
                rod((t*.087,y,1.172),(t*.121,y,1.179),.032,G,8)
                rod((t*.257,y,1.203),(t*.303,y,1.212),.024,O,8)
        if not K:
            for y in [-1.011,1.011]:
                for z,x in [(.483,.304),(1.238,.09)]:disc((t*x,y,z),t*X,.017,.008,G,6)
def kiosk():
    slab(0,0,.041,.562,.696,.082,M)
    slab(0,0,.491,.492,.632,.843,14,.04)
    slab(0,0,1.351,.536,.717,1.021,14,.056)
    slab(-.047,0,1.867,.684,.792,.098,D,.045)
    slab(-.061,0,1.921,.707,.799,.049,O,.045)
    box(-.273,0,1.413,.046,.604,.739,B,.013)
    frontpanel(-.298,0,1.49,.491,.414,12,-1)
    box(-.316,0,.91,.162,.584,.068,M)
    if K==2:return
    box(-.259,0,.452,.036,.527,.657,5)
    box(-.283,0,.688,.073,.415,.179,M)
    frontpanel(-.321,0,.688,.349,.112,B,-1)
    box(-.334,0,.632,.083,.404,.027,G,.006)
    box(-.316,-.159,1.149,.058,.191,.174,G,.013)
    box(-.317,.147,1.147,.062,.197,.173,14,.012)
    frontpanel(-.35,.146,1.148,.168,.029,T,-1)
    frontpanel(-.352,.146,1.174,.143,.009,U,-1)
    for s in (-1,1):
        box(-.326,s*.292,1.612,.123,.039,.411,D)
        box(.04,s*.359,1.404,.227,.018,.605,D)
        if not K:
            for j in range(6):box(.04,s*.372,1.243+j*.031,.192,.019,.012,M,0)
    if not K:
        bolts(-.297,0,1.412,.275,.337)
        for j in range(4):
            for t in range(3):box(-.349,-.158+(t-1)*.048,1.098+j*.034,.016,.034,.022,D if j else (3,7,2)[t],.006)
        for y in [-.213,.209]:disc((-.279,y,.206),-X,.016,.012,G,8)
        box(-.252,0,.13,.024,.54,.041,G)
        frontpanel(-.3,0,1.739,.19,.016,13,-1)
        for y in [-.264,.264]:box(-.299,y,1.49,.012,.013,.444,M)
def poleflag():
    # Keep one neutral instanced mesh, origin at the snow line.
    pole(0,0,0,1.80,.017,W)
    if K!=2:
        pole(0,0,.006,.173,.027,G)
        pole(0,0,.176,.208,.022,W)
        pole(0,0,1.771,1.806,.022,W)
        if not K:
            for j in range(3):pole(0,0,.028+j*.047,.049+j*.047,.03,M)
    n=lvl(10,6,4)
    for j in range(n+1):
        t=j/n;x=.01+.62*t
        y=.041*sin(2*pi*t)*t+.023*sin(3*pi*t)
        b=1.21-.026*sin(pi*t)+.014*t
        row=[add((x,y+a,b+z)) for a,z in [(-.002,0),(.002,0),(.002,.42),(-.002,.42)]]
        if j:band(old,row,W,True,(j-1)/n,t)
        else:face(row[::-1],W)
        old=row
    face(row,W)
    if not K:
        for z in (1.222,1.571):pole(0,0,z,z+.044,.022,W)
def timer():
    for s in (-1,1):
        y=.734*s
        box(0,y,.033,.308,.162,.066,D)
        pole(0,y,.035,1.199,.045,G)
        slab(0,y,.386,.134,.139,.683,14,.032)
        box(0,y,1.036,.233,.164,.252,O)
        if K!=2:
            box(0,y,1.187,.243,.177,.054,D)
            for h in (.172,.601):slab(0,y,h,.139,.144,.038,W)
            disc((0,y-.081*s,1.05),-Y*s,.055,.022,B)
            disc((0,y-.106*s,1.05),-Y*s,.033,.008,12)
            if not K:
                bolts(-.116,y,1.044,.051,.092)
                for z,c in [(1.072,A),(.994,U)]:disc((-.118,y,z),-X,.026,.008,c)
                rail([(.089,y,1.031),(.153,y,.891),(.094,y,.768),(.033,y,.679)],.009,D,5)
    part('wand',(0,.665,.84))
    rod((0,.754,.84),(0,-.453,.84),.018,O)
    if K!=2:
        disc((0,.665,.786),Z,.062,.108,D)
        for y in (.344,-.21):rod((0,y,.84),(0,y-.142,.84),.019,W)
def arch():
    # Segmented inflatable, welded bands and removable sponsor-free bib
    n=lvl(20,10,6)
    points=[(-3.22,0),(-3.22,.31),(-3.22,1.31),(-3.22,1.46),(-3.22,2.78),(-3.22,3.21),(-3.156,3.61),(-2.968,3.934),(-2.646,4.14),(-2.21,4.205),(-1.861,4.205),(-1.72,4.205)]
    path=points+[(-a,b) for a,b in points[::-1]]
    cols=[14,14,W,14,O,O,O,O,O,14,W,14,W,14,O,O,O,O,O,14,W,14,14]
    for j,(x,z) in enumerate(path):
        a,b=path[max(j-1,0)],path[min(j+1,len(path)-1)]
        d=Vec((b[0]-a[0],0,b[1]-a[1])).normalized()
        u=Y.cross(d)
        row=[add(Vec((x,0,z))+.449*(u*cos(tau*h/n)+Y*sin(tau*h/n))) for h in range(n)]
        if j:band(old,row,cols[j-1],True)
        else:face(row[::-1],D)
        old=row
    face(row,D)
    for s in [-1,1]:
        x=s*3.22
        slab(x,0,.132,1.094,1.2,.264,D,.156)
        if K!=2:
            for t in [-1,1]:
                box(x,.473*t,.176,.867,.126,.211,B,.052)
                if not K:
                    for side in (-1,1):rail([(x+.274*side,t*.423,.202),(x+.215*side,t*.39,.506),(x+.186*side,t*.409,.592)],.024,M)
            if not K:
                for z in (.343,1.287,1.479,2.749):
                    lathe((x,0,z),Z,[(0,.451),(.024,.451)],20,D,caps=False)
                for j in range(3):
                    a=.629+j*.497
                    for t in [-1,1]:
                        beam((x-.174,t*.412,a),(x,t*.452,a+.132),.026,.091,W,0)
                        beam((x+.174,t*.412,a),(x,t*.461,a+.132),.026,.091,W,0)
    if not K:
        for x in [-1.692,1.692]:disc((x,0,4.205),X,.451,.023,M,20)
    box(0,0,3.674,3.243,.114,.43,14,.033)
    for s in [-1,1]:
        sidepanel(.06*s,0,3.65,3.123,.322,8)
        if not K:
            for j in range(14):
                for h in (0,1):
                    for t in [-1,1]:
                        x=t*(.564+j*.071)
                        sidepanel(.063*s,x,3.704-h*.129,.072,.129,5 if (j+h)%2 else 8)
def make(i,k):
    global data,axes,K,I
    data={};axes={};K=k;I=i
    part(names[i])
    [gate,queue,rack,kiosk,poleflag,timer,arch][i]()
    return data,axes

