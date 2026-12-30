import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
names=['velo_route','velo_gravel','velo_ville']
N=2048
D,G,M,B,R,W,O,U,Y,T,A,C,L,P,S,K=range(16)
def tile(c):
    if c>=12:return (66,1550+256*(c-12),1982,1778+256*(c-12))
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

def transform(start,p,rot):
    for i in range(start,len(V)):V[i]=tuple(Vec(p)+rot@Vec(V[i]))
def sliceX(rows,cols,sm=False):
    prev=None
    for j,(x,profile) in enumerate(rows):
        row=[add((x,y,z)) for y,z in profile]
        if prev is None:face(row[::-1],cols[0])
        else:
            for i in range(len(row)):
                b=(i+1)%len(row)
                face([prev[i],prev[b],row[b],row[i]],cols[i%len(cols)],[(i/len(row),(j-1)/len(rows)),((i+1)/len(row),(j-1)/len(rows)),((i+1)/len(row),j/len(rows)),(i/len(row),j/len(rows))],sm)
        prev=row
    face(prev,cols[0])
def axle(x,z,y0,y1,r,n,c):
    rod((x,y0,z),(x,y1,z),r,n,c)
def ring(y,r1,r2,w,n,c):
    lathe((0,y,0),(0,1,0),[(-w/2,r1),(-w/2,r2),(w/2,r2),(w/2,r1)],n,c,caps=False,loop=True)

def wheel(k,rear):
    n=24 if k else 52
    a=[.014,.022,.021][i]
    b=[.262,.284,.29][i]
    t=A if i==1 else B
    if k:
        lathe((0,0,0),(0,1,0),[(-a*.59,b),(-a,.317),(-a*.56,r),(a*.56,r),(a,.317),(a*.59,b)],n,[D,B,B,B,D,M],caps=False,loop=True)
    else:
        prof=[(-a*.22,b),(-a*.77,b+.008),(-a*.83,.311),(-a,.319),(-a*.95,r-.011),(-a*.69,r-.004),(-a*.38,r-.001),(0,r)]
        lathe((0,0,0),(0,1,0),prof+[(-x,y) for x,y in prof[-2::-1]],n,[D,D,t,t,B,B,B,B,B,B,t,t,D,D,M],caps=False,loop=True)
        for side in (-1,1):
            ring(side*a*.808,.303,.306,.0015,n,G if i==2 else M)
        if i==1:
            for j in range(52):
                m=len(V);block((0,0,0),(.012,.025,.003),B,0)
                rot=Matrix.Rotation((j+.5)*pi/26,3,'Y')
                transform(m,rot@Vec((0,0,r-.002)),rot@Matrix.Rotation(.36*(-1)**j,3,'Z'))
        rod((0,0,b+.002),(0,0,b-.024),.003,6,M)
    axle(0,0,-.055,.055,.014,8 if k else 16,D)
    for s in [-1,1]:axle(0,0,s*.023,s*.031,.026,6 if k else 12,M)
    count=12 if k else [24,28,32][i]
    for j in range(count):
        u=j*2*pi/count;v=u+(.64 if j%4<2 else -.64)
        rod((.023*cos(v),.027*(-1)**j,.023*sin(v)),((b+.004)*cos(u),0,(b+.004)*sin(u)),.00135 if k else .00104,3 if k else 4,G)
    ring(.04,.065,.08,.002,12 if k else 36,G)
    for j in range(6):
        u=j*pi/3
        rod((.012*cos(u),.04,.012*sin(u)),(.07*cos(u+.37),.04,.07*sin(u+.37)),.0045,3 if k else 5,M)
    if not k:
        for j in range(18):
            u=j*pi/9;axle(.073*cos(u),.073*sin(u),.041,.042,.003,4,D)
    if rear:
        if k:rod((0,-.031,0),(0,-.066,0),.074,12,M,.029)
        else:
            for j in range(9):axle(0,0,-.032-j*.004,-.034-j*.004,.077-j*.0066,20,M if j%2 else G)
def guard(x,lo,hi,k):
    n=13 if k else 32
    for j in range(n+1):
        a=lo+(hi-lo)*j/n
        row=[add((x+(r+u)*cos(a),y,r+(r+u)*sin(a))) for y,u in [(-.03,.01),(-.019,.022),(.019,.022),(.03,.01),(.018,.016),(-.018,.016)]]
        if j:band(old,row,M,True)
        else:face(row[::-1],M)
        old=row
    face(row,M)
    for y in [-.028,.028]:rod((x,y*2,r),(x+(r+.013)*cos(hi),y,r+(r+.013)*sin(hi)),.004,4,G)
def frame(k):
    n=6 if k else 14
    rod(H,J,.027,n,c,.023)
    rod(BB,S,.022 if not i else .018,n,c,.016)
    if i==2:
        tube([BB,(-.025,0,.33),(.062,0,.376),(.27,0,.638),H],.037,n,c,(0,1,0))
        tube([(-.163,0,.473),(-.05,0,.459),(.039,0,.477),(.304,0,.704)],.014,n,c,(0,1,0))
    else:
        rod(BB,H,.031 if i==0 else .024,n,c,.026)
        rod(S,J,.015,n,c,.019)
    rod(S,Q+Vec((0,0,.022)),.014,n,D)
    axle(BB.x,BB.z,-.047,.047,.032,n,c)
    for s in (-1,1):
        tube([(-x,s*.072,r),(-x+.19,s*.059,r-.034),(BB.x,s*.028,BB.z)],.012,n,c,(0,1,0))
        tube([(-x,s*.071,r),(-x+.145,s*.056,r+.136),(S.x+.019,s*.009,S.z-(.084 if not i else .047))],.009,n,c,(0,1,0))
        axle(-x,r,.044*s,.078*s,.016,n,M)
    rows=[]
    for dx,w,z in [(-.139,.043,.017),(-.115,.072,.016),(-.072,.075,.009),(-.024,.052,0),(.032,.025,0),(.119,.017,.004),(.132,.009,.005)]:
        w*=1.24 if i==2 else 1
        z+=Q.z+.029
        rows.append((Q.x+dx,[(-w*.8,z-.014),(w*.8,z-.014),(w,z+.004),(w*.75,z+.018),(0,z+.023),(-w*.75,z+.018),(-w,z+.004)]))
    sliceX(rows,[M,D,B,T,T,B,D],True)
    block((Q.x,0,Q.z+.004),(.049,.05,.016),M,.004)
    if not k:
        for s in [-1,1]:
            tube([Q+Vec((u,.019*s,z)) for u,z in [(-.11,.03),(-.06,-.005),(.045,-.005),(.09,.022)]],.004,6,M,(0,1,0))
        rod(S,S+(Q-S)*.09,.019,12,M)
        for j in range(3):
            p=H-BB
            if i<2:rod(BB+p*(.68+j*.034),BB+p*(.703+j*.034),.029 if i==0 else .026,16,[W,D,W][j])
        block((-x+.058,.044,r+.054),(.052,.027,.049),D,.009)
        tube([H+Vec((0,.026,.008)),BB+Vec((0,.032,.029)),(-x+.172,.058,r-.013),(-x+.058,.047,r+.055)],.003,5,B,(0,1,0))
    # Transmission
    for dx,dz in [(.029,-.066),(.091,-.13)]:
        axle(-x+dx,r+dz,-.072,-.054,.021,n,D)
        if not k:axle(-x+dx,r+dz,-.079,-.072,.008,n,G)
    beam((-x,-.074,r),(-x+.091,-.074,r-.13),.011,.023,M)
    for p,q in [((-x,-.055,r+.043),(BB.x,-.055,BB.z+.089)),((BB.x,-.055,BB.z-.089),(-x+.091,-.062,r-.15)),((-x+.074,-.062,r-.143),(-x-.041,-.055,r-.014))]:beam(p,q,.007,.006,G)
    if not k:
        for a,b,lo,hi,rad in [(-x,r,-.31,1.57,.043),(BB.x,BB.z,-1.57,1.57,.09)]:
            tube([(a+rad*cos(t),-.055,b+rad*sin(t)) for t in np.linspace(lo if a> -x else 1.57,hi if a> -x else 3.46,13)],.004,5,G,(0,1,0))
        if i<2:
            d=(H-BB).normalized();p=BB+.102*d+Vec((-d.z,0,d.x))*.067
            rod(BB+d*.116+Vec((-.013,0,.013)),BB+d*.22+Vec((-.025,0,.025)),.012,8,D)
            lathe(p,d,[(0,.029),(.009,.036),(.114,.036),(.127,.03),(.147,.033),(.167,.033),(.172,.015),(.183,.011)],14,[M,W,M,W,D,D,B])
            for s in [-1,1]:tube([p+d*t+Vec((-.013,s*y,.013)) for t,y in [(.014,.02),(.027,.035),(.113,.035),(.127,.018)]],.004,5,D,(0,1,0))
    if i==1:
        bag([(-.22,.72),(.128,.791),(.19,.788),(.076,.666),(-.162,.609)],.044,k)
        for a in [-.166,.042]:block((a,0,.784+a*.18),(.024,.096,.104),B,.009 if not k else 0)
    if not k:
        tube([(-x+.021,-.08,r-.069),(-x-.041,-.09,r-.049),(-x-.081,-.093,r+.014),(-x-.043,-.092,r+.062),(-x+.068,-.079,r+.05),(-x+.226,-.059,r+.009)],.003,5,B,(0,1,0))
        block((-x+.01,-.081,r-.037),(.048,.026,.057),D,.008)
        for s in [-1,1]:
            axle(-x,r,.077*s,.083*s,.009,8,G)
    if i==2:
        guard(-x,.56,3.47,k)
        for s in [-1,1]:
            tube([(-x,.071*s,r),(-x-.138,.072*s,.769),(-x+.21,.072*s,.769),(-x,.071*s,r)],.008,n,D,(0,1,0))
            rod((-.36,s*.07,.765),(-.222,s*.018,.702),.006,n,M)
        for j in range(4):rod((-.697+.11*j,-.072,.769),(-.697+.11*j,.072,.769),.007,n,D)
        if not k:
            rod((-.244,.07,.309),(-.49,.083,.301),.009,8,M)
            block((-.482,.082,.301),(.041,.032,.024),B)
            for s in [-1,1]:
                tube([(-.691,.069*s,.761),(-.248,.064*s,.749),(-.223,.022*s,.715)],.005,6,M,(0,1,0))
        block((-.693,0,.745),(.026,.092,.041),R,.009)
def bag(points,w,k):
    for j,(y,scale) in enumerate([(-w,.948),(-w*.85,1),(w*.85,1),(w,.948)]):
        row=[add((u*scale,y,.704+(z-.704)*scale)) for u,z in points]
        if j:band(old,row,D,True)
        else:face(row[::-1],T)
        old=row
    face(row,T)
    if not k:
        for s in [-1,1]:
            beam((-.19,s*(w+.002),.69),(.134,s*(w+.002),.759),.004,.008,B)
            block((.114,s*(w+.006),.751),(.026,.008,.009),A,.002)

def fork(k):
    n=6 if k else 12
    rod(H,J+(J-H)*.23,.017,n,M)
    for s in (-1,1):
        tube([(x,.056*s,r),(x-.058,.053*s,r+.135),(H.x+.013,.044*s,H.z-.047),H],.015 if i!=2 else .013,n,c,(0,1,0))
        axle(x,r,.043*s,.066*s,.016,n,M)
    if i==2:guard(x,1.08,2.95,k)
    st=J+(J-H)*.17
    g=st+Vec((.086 if i<2 else .045,0,.017 if i<2 else .107))
    rod(st,g,.018,n,D if i<2 else M)
    axle(g.x,g.z,-.124,.124,.015,n,D if i<2 else G)
    for s in (-1,1):
        if i<2:
            path=[(.084,.0,.0),(.163,.002,0),(.196,.032,0),(.203,.089,-.007),(.205,.116,-.032),(.21,.117,-.066),(.217,.095,-.103),(.223,.042,-.126),(.227,-.044,-.123)]
            p=[g+Vec((dx,s*y,z)) for y,dx,z in path]
            tube(p,.016,n,B,(0,0,1) if k else (.32,.7*s,1))
            end=g+Vec((.134,.203*s,.039))
            rod(p[3],end,.023,n,D,.016)
            tube([end,end+Vec((.015,0,-.041)),end+Vec((.012,0,-.089)),end+Vec((-.013,0,-.133))],.008,n,M,(0,1,0))
            if not k:
                for a,b in zip(p[3:],p[4:]):
                    for t in [.14,.59]:rod(a.lerp(b,t),a.lerp(b,t+.06),.0165,8,T)
                rod(p[-1],p[-1]-Vec((.006,0,0)),.016,n,c)
        else:
            p=[g+Vec((dx,s*y,z)) for y,dx,z in [(.09,0,0),(.139,0,.021),(.184,-.038,.052),(.216,-.088,.055),(.294,-.186,.055)]]
            tube(p,.012,n,G,(0,0,1))
            rod(p[3],p[-1],.019,n,T)
            end=p[3]+Vec((.036,0,-.018))
            rod(end,p[-1]+Vec((.046,0,-.024)),.007,n,G)
        if not k:
            tube([end,end+Vec((.052,-s*.076,-.084)),g+Vec((.085,-s*.041,-.137)),H+Vec((0,-s*.031,.067))],.0032,5,B,(0,1,0))
    if not k:
        for side in (-1,1):
            axle(x,r,.066*side,.071*side,.009,8,G)
        tube([g+Vec((.012,.077,0)),J+Vec((.04,.05,-.042)),H+Vec((0,.051,-.015)),(x-.106,.069,r+.239),(x-.063,.046,r+.059)],.003,5,D,(0,1,0))
        block((x-.063,.041,r+.052),(.046,.029,.045),D,.008)
        rod(g-Vec((0,.018,0)),g+Vec((0,.018,0)),.022,12,M)
    if i==2:
        for j in range(3):
            z=.784+j*.077
            tube([(.356,-.146,z),(.569,-.146,z),(.569,.146,z),(.356,.146,z),(.356,-.146,z)],.006,6,D,(0,0,1))
        for s in [-1,1]:
            rod((x,s*.059,r),(.515,s*.13,.784),.005,n,G)
            rod((.29,s*.022,.845),(.356,s*.079,.862),.008,n,M)
        for j in range(5 if k else 11):
            y=(j/(4 if k else 10)-.5)*.291
            tube([(.356,y,.942),(.356,y,.784),(.569,y,.784),(.569,y,.942)],.003 if not k else .005,4,D,(0,1,0))
        if not k:
            for j in range(7):
                for s in (-1,1):rod((.375+j*.029,s*.146,.784),(.375+j*.029,s*.146,.94),.003,4,D)
        rod((.555,0,.792),(.599,0,.792),.034,n,M)
        rod((.599,0,.792),(.604,0,.792),.028,n,W)
def crank(k):
    n=6 if k else 12
    axle(0,0,-.073,.073,.023,n,G)
    ring(-.055,.068,.089,.008,16 if k else 32,D)
    if not k:
        for j in range(40):
            rot=Matrix.Rotation(j*pi/20,3,'Y')
            start=len(V);block((0,0,0),(.006,.004,.006),M,0)
            transform(start,rot@Vec((0,-.055,.09)),rot)
        for j in range(4):
            axle(.073*cos(j*pi/2),.073*sin(j*pi/2),-.061,-.058,.005,7,G)
        axle(0,0,-.087,.087,.013,12,M)
    for i in range(4):
        a=i*pi/2
        rod((0,-.055,0),(.076*cos(a),-.055,.076*sin(a)),.01,n,M)
    for s in (-1,1):
        beam((0,.072*s,0),(-s*.16,.081*s,s*.04),.023,.033,D,.008 if not k else 0)
        axle(-s*.16,s*.04,s*.064,s*.095,.021,n,M)
def pedal(k):
    for x in [-.045,.045]:block((x,0,0),(.017,.104,.018),D,.005 if not k else 0)
    for y in [-.045,0,.045]:block((0,y,0),(.081,.014,.017),D,.004 if not k else 0)
    axle(0,0,-.054,.054,.011,6 if k else 10,D)
    if not k:
        for x in [-.045,.045]:
            for y in [-.04,-.013,.013,.04]:
                vertical(x,y,[(-.013,.003),(.013,.003)],5,G)

parents_map={'Wheel_Front':'Fork','Pedal_L':'Crank','Pedal_R':'Crank'}
def make(name,k):
    global i,x,r,c,BB,H,J,S,Q,V,F,UV,SM
    i=names.index(name)
    x=[.498,.53,.555][i];r=[.34,.354,.351][i];c=[U,C,W][i]
    BB=Vec(([-.096,-.102,-.112][i],0,[.271,.28,.284][i]))
    H=Vec((x-.147,0,[.75,.775,.776][i]));J=H+Vec((-.047,0,[.14,.149,.158][i]))
    S=Vec(([-.25,-.234,-.223][i],0,[.799,.759,.725][i]))
    Q=S+(S-BB).normalized()*[.152,.174,.149][i]
    specs=[('Frame',frame,(0,0,0)),('Fork',fork,H),('Wheel_Front',lambda k:wheel(k,False),(x,0,r)),('Wheel_Rear',lambda k:wheel(k,True),(-x,0,r)),('Crank',crank,BB),('Pedal_L',pedal,BB+Vec((-.16,.145,.04))),('Pedal_R',pedal,BB+Vec((.16,-.145,-.04)))]
    parts={}
    for part,fn,pos in specs:
        V=[];F=[];UV=[];SM=[];fn(k)
        if part=='Fork':V=[tuple(Vec(p)-Vec(pos)) for p in V]
        parts[part]=(pos,V,F,UV,SM)
    return parts
if '--test' in sys.argv:
    for name in names:
        for k in range(2):
            parts=make(name,k)
            counts={key:sum(len(f)-2 for f in val[2]) for key,val in parts.items()}
            coords=np.concatenate([np.array(v)+p for p,v,*_ in parts.values()])
            print(name,k,sum(counts.values()),counts,np.ptp(coords,axis=0).round(3))



