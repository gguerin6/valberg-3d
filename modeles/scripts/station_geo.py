import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
names='lampadaire glissiere glissiere_embout jalon balise_piste filet matelas_pylone perche_neige ventilateur_neige rocher_1 rocher_2 rocher_3 rocher_4 rocher_5'.split()
N=2048
# 16 finishes, net alpha panel, limestone
D,G,M,B,R,W,O,U,Y,T,A,C,L,P,S,K,NET,ROCK=range(18)
def tile(c):
    if c==NET:return (1039,1039,2033,1519)
    if c==ROCK:return (1041,1554,2031,2031)
    return 256*(c%4)+13,1024+256*(c//4)+13,256*(c%4)+243,1024+256*(c//4)+243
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
def lampadaire(k):
    if k==2:
        vertical(0,0,[(0,.148),(.6,.089),(5.6,.05)],4,D)
        vertical(0,0,[(5.6,.146),(6.29,.374),(6.6,.029)],6,[L,D]);return
    n=[16,8][k]
    prof=[(0,.153),(.044,.153),(.057,.135),(.085,.123),(.503,.107),(.55,.099),(.611,.082),(.636,.084),(.665,.071),(4.988,.048),(5.126,.052),(5.165,.072),(5.213,.072),(5.235,.055),(5.461,.055),(5.498,.112),(5.536,.142),(5.576,.142)]
    if k:prof=[prof[i] for i in [0,1,4,8,9,12,14,16,17]]
    vertical(0,0,prof,n,D)
    vertical(0,0,[(5.575,.163),(5.601,.189),(5.642,.186),(6.197,.31),(6.219,.332),(6.27,.334),(6.283,.385),(6.314,.379),(6.493,.071),(6.518,.054)],6,[D,D,L,D,D,D,D,D,D],sm=False)
    vertical(0,0,[(6.518,.037),(6.546,.052),(6.582,.04),(6.6,.014)],n,D)
    for j in range(6):
        a=j*pi/3;u=cos(a);v=sin(a)
        rod((u*.18,v*.18,5.625),(u*.312,v*.312,6.218),.018,3 if k else 6,D)
        if not k:
            rod((u*.374,v*.374,6.31),(u*.064,v*.064,6.496),.009,4,G)
            rod((u*.053,v*.053,5.276),(u*.15,v*.15,5.554),.014,6,D)
    if not k:
        for i in range(4):
            a=pi*.5*i+.42
            vertical(.136*cos(a),.136*sin(a),[(.044,.012),(.053,.012),(.058,.009)],6,G)
        for h,r in [(.126,.123),(.48,.111),(5.082,.054),(5.416,.059)]:
            vertical(0,0,[(h,r),(h+.019,r)],12,A)
def guard(k,terminal=False):
    # Shared W section. Local normal at the joint is +Y.
    profile=[(-.013,.435),(.004,.445),(.015,.459),(.074,.488),(.084,.5),(.084,.516),(.076,.528),(.016,.572),(.007,.585),(.007,.6),(.016,.613),(.076,.657),(.084,.669),(.084,.685),(.074,.697),(.015,.726),(.004,.74),(-.013,.75)]
    if k==1:profile=[profile[i] for i in [0,2,4,5,8,9,12,13,15,17]]
    if k==2:profile=[profile[i] for i in [0,4,8,13,17]]
    profile=profile+[(y-.005,z) for y,z in reversed(profile)]
    if terminal:
        path=[(0,0,0),(.085,0,0)]+[(.085+.165*sin(a),.165*(cos(a)-1),a) for a in np.linspace(0,pi,[16,7,2][k]+1)[1:]]
        if k==2:path=[path[0],path[2],path[3]]
    else:path=[(x,0,0) for x in ([0,.27,.54,1,1.55,2,2.45,3,3.46,3.73,4] if not k else [0,2,4] if k==1 else [0,4])]
    rows=[]
    for x,y,a in path:rows.append([add((x+d*sin(a),y+d*cos(a),z)) for d,z in profile])
    for i in range(len(rows)-1):
        band(rows[i],rows[i+1],G,k==0,i/(len(rows)-1),(i+1)/(len(rows)-1))
    if terminal:
        face(rows[-1],G)
        block((.108,-.163,.29),(.085,.096,.58),G,0)
        if k<2:block((.108,-.163,.594),(.065,.337,.13),M,.009)
        return
    block((2,-.116 if k==2 else -.105,.352),(.128,.18,.704),G,.012 if k<2 else 0)
    if k<2:
        block((2,-.01,.59),(.091,.036,.207),M,.005)
        for z in [.501,.678]:rod((2,.08,z),(2,.103,z),.02,6,M)
        if not k:
            for x in [.043,3.94]:
                for z in [.494,.687]:rod((x,.081,z),(x,.096,z),.014,8,M)
            block((2,-.172,.38),(.086,.015,.611),M)
            block((2,.056,.597),(.05,.101,.038),M)
            block((2,.103,.597),(.116,.018,.091),D)
            block((2,.115,.597),(.099,.009,.069),W)
def pole(k,disk=False):
    n=[20,8,5][k]
    if disk:
        rod((0,0,0),(0,0,1.72),.034,n,U)
        r=.216
        prof=[(-.024,r-.012),(-.016,r),(.016,r),(.025,r-.008)] if k<2 else [(-.024,r),(.025,r)]
        lathe((.038,0,1.684),(1,0,0),prof,[44,20,10][k],W,phase=pi/2)
        if not k:
            for h in [1.552,1.805]:
                rod((-.048,0,h),(.016,0,h),.024,10,M)
                vertical(0,0,[(h-.021,.041),(h+.021,.041)],16,D)
            vertical(0,0,[(0,.046),(.095,.046),(.106,.035)],18,D)
        return
    if k==2:
        vertical(0,0,[(i*.4,.031) for i in range(6)],5,[R,W,R,W,R]);return
    prof=[(0,.029),(.032,.035),(.154,.035),(.165,.029),(.4,.029),(.8,.029),(1.2,.029),(1.6,.029),(1.918,.029),(1.924,.033),(1.977,.033),(1.985,.03),(1.998,.022),(2,.014)]
    vertical(0,0,prof,n,[D,D,D,R,W,R,W,R,R,W,R,R,R])
    if not k:
        for z in [.4,.8,1.2,1.6]:vertical(0,0,[(z-.003,.0294),(z+.003,.0294)],16,S)
def filet(k):
    for x in [.026,3.974]:
        if k:rod((x,0,0),(x,0,2),.026,4 if k==2 else 9,O)
        else:
            vertical(x,0,[(0,.023),(.13,.023),(.149,.026),(1.9,.026),(1.93,.026),(1.957,.026),(1.972,.026),(2,.017)],14,[D,D,O,W,O,W,O])
            for z in [.105,1.782]:vertical(x,0,[(z,.03),(z+.044,.03)],10,D)
    count=[18,9,3][k]
    A=[]
    for j in range(count+1):
        t=j/count;v=sin(pi*t)
        A.append([add((.026+3.948*t,.016+.044*v*sin(t*9+l),.139+1.66*l-.066*v)) for l in [0,1]])
    for i in range(count):
        a,b=A[i];c,d=A[i+1]
        face([a,b,d,c],NET,[(i/count,0),(i/count,1),((i+1)/count,1),((i+1)/count,0)])
    if not k:
        for j in [0,1]:
            for a,b in zip(A,A[1:]):rod(V[a[j]],V[b[j]],.009,4,O)
def pad(k):
    n=[32,14,7][k]
    if k==2:prof=[(0,.35),(0,.548),(2,.548),(2,.35)]
    else:
        prof=[(0,.35),(0,.51),(.026,.537),(.075,.548),(1.922,.548),(1.97,.538),(2,.51),(2,.35)]
    vertical(0,0,prof,n,P,caps=False,loop=True)
    if k<2:
        for z in [.345,1.609]:
            vertical(0,0,[(z,.556),(z+.069,.556)],n,D,caps=False)
            block((.561,0,z+.034),(.023,.132,.076),M,.005 if not k else 0)
            if not k:block((.579,0,z+.034),(.016,.087,.045),D)
        if not k:
            for i in range(12):
                a=i*pi/6
                rod((.546*cos(a),.546*sin(a),.07),(.546*cos(a),.546*sin(a),1.925),.004,4,O)
def lance(k):
    if k==2:
        block((0,0,.409),(.484,.51,.818),D,0)
        rod((0,0,.766),(2.108,0,6.72),.077,5,G,.061)
        rod((2.08,0,6.61),(2.246,0,6.967),.136,6,U)
        return
    vertical(0,0,[(0,.245),(.074,.245),(.088,.171),(.674,.171),(.717,.199)],12 if k==0 else 7,D)
    block((0,0,.755),(.362,.489,.331),U,.046 if not k else 0)
    rod((0,-.254,.807),(0,.254,.807),.082,14 if not k else 6,G)
    A=Vec((0,0,.799));d=Vec((.341,0,.940)).normalized()
    def q(t):return A+t*d
    rod(A,q(6.23),.072,12 if not k else 6,G,.053)
    rod(q(.048),q(.75),.101,10 if not k else 6,U)
    lathe(q(6.15),d,[(0,.083),(.102,.121),(.355,.121),(.39,.073)],12 if not k else 7,[M,U,D])
    if not k:
        for i in [1.01,2.95,4.91,6.08]:
            rod(q(i),q(i+.052),.082,10,D)
        rod(q(.78)+Vec((-.068,0,.024)),q(6.21)+Vec((-.068,0,.024)),.018,6,B)
        rod((-.117,-.131,.144),(.31,-.131,1.392),.036,8,M)
        for t in [6.339,6.447]:
            for a in [-1.04,-.53,0,.53,1.04]:
                v=Vec((.94*cos(a),sin(a),-.341*cos(a)))
                lathe(q(t),v,[(.106,.027),(.187,.019),(.192,.015),(.192,.009),(.185,.008)],6,[10,10,10,B])
        for j in range(10):
            a=pi*j/5
            vertical(.206*cos(a),.206*sin(a),[(.074,.016),(.094,.016)],6,G)
        for sign in [-1,1]:
            pts=[(-.153,.108*sign,.38),(-.32,.131*sign,.409),(-.38,.152*sign,.6),(-.331,.16*sign,.923),(.07,.1*sign,1.212)]
            for a,b in zip(pts,pts[1:]):rod(a,b,.021,6,B)
def fan(k):
    base=Vec((0,0,1.422))
    d=Vec((.966,0,.258)).normalized()
    def q(t):return base+t*d
    if k==2:
        block((0,0,.105),(1.54,1.38,.21),D,0)
        rod((0,0,.2),(0,0,1.34),.266,4,U)
        lathe(base,d,[(-.749,.576),(.743,.611)],8,Y)
        return
    for s in [-1,1]:
        block((0,.546*s,.101),(1.531,.167,.202),M,.026 if not k else 0)
        block((.009,.61*s,.918),(.221,.13,1.086),U,.03 if not k else 0)
    block((0,0,.293),(.953,1.303,.193),D,.033 if not k else 0)
    rod((0,0,.38),(0,0,.52),.405,12 if not k else 7,G)
    rod((0,-.70,1.422),(0,.70,1.422),.132,10 if not k else 5,M)
    prof=[(-.749,.54),(-.716,.586),(-.53,.614),(.37,.614),(.59,.555),(.686,.604),(.746,.6),(.746,.49),(.624,.473),(-.72,.491)]
    if not k:lathe(base,d,prof,20,[D,U,Y,Y,G,U,G,M,B,D],caps=False,loop=True)
    else:lathe(base,d,[prof[i] for i in [0,2,3,6,7,9]],12,[U,Y,Y,G,B,D],caps=False,loop=True)
    rod(q(-.728),q(.584),.478,12 if not k else 8,B)
    rod(q(.583),q(.72),.147,10 if not k else 5,M,.09)
    y=Vec((0,1,0));z=d.cross(y)
    for j in range(8 if not k else 4):
        a=j*pi/(4 if not k else 2)
        u=cos(a)*y+sin(a)*z;v=d.cross(u)
        face([add(q(.614)+u*r+v*t) for r,t in [(.092,-.041),(.434,-.167),(.46,.005),(.11,.069)]],M)
    if not k:
        for j in range(16):
            u=y*cos(j*pi/8)+z*sin(j*pi/8)
            rod(q(.74)+.548*u,q(.807)+.537*u,.024,5,10,.014)
        for j in range(6):
            u=y*cos(j*pi/6)+z*sin(j*pi/6)
            rod(q(.722)-.491*u,q(.722)+.491*u,.008,3,G)
            rod(q(-.733)-.49*u,q(-.733)+.49*u,.011,3,M)
        block((-.5,-.498,.616),(.317,.286,.433),U,.026)
        block((-.664,-.498,.663),(.024,.219,.164),D)
        for i in range(3):rod((-.67,-.558+i*.061,.593),(-.694,-.558+i*.061,.593),.018,5,[R,Y,G][i])
        for s in (-1,1):
            rod((.009,.677*s,1.422),(.009,.712*s,1.422),.078,8,G)
            for x in (-.641,.641):vertical(x,.546*s,[(.201,.049),(.225,.049)],6,G)
            block((0,.406*s,.458),(.349,.332,.133),U,.026)
        for r in [.296,.431]:
            A=[add(q(.736)+r*(y*cos(t*pi/10)+z*sin(t*pi/10))) for t in range(20)]
            B1=[add(q(.736)+(r+.012)*(y*cos(t*pi/10)+z*sin(t*pi/10))) for t in range(20)]
            band(B1,A,G)
def rock(k,j):
    rng=np.random.default_rng(128+j)
    length=[.4,.8,1.2,1.8,2.5][j]
    width=length*[.79,.65,.9,.72,.624][j];h=length*[.53,.55,.44,.376,.459][j]
    n=[36,18,8][k]
    rows=[]
    phase=j*2.013
    levels=[(0,1),(.12,1.008),(.24,.927),(.288,.983),(.384,.951),(.467,.906),(.514,.929),(.616,.897),(.721,.786),(.742,.799),(.84,.715),(.897,.582),(.954,.471),(.991,.308),(1,.151)]
    if k==1:levels=[levels[i] for i in [0,1,3,5,7,8,10,12,14]]
    if k==2:levels=[levels[i] for i in [0,7,12,14]]
    for t,r in levels:
        row=[]
        for i in range(n):
            a=2*pi*i/n
            f=a+.074*sin(a*3+phase)+.013*sin(t*16+phase)
            radius=r*(1+.094*sin(3*f+phase)+.049*sin(7*f+2*phase)+.03*cos(11*f+phase)+rng.uniform(-.019,.019))
            def sq(v):return math.copysign(abs(v)**(.72+.13*cos(phase)),v)
            x=radius*sq(cos(f))+.195*t*sin(phase)
            y=radius*sq(sin(f))+.183*t*cos(phase)
            z=-.3 if t==0 else h*((t-.15)/.85+.124*x*cos(phase)+.062*y+.027*sin(a*4+phase)+rng.uniform(-.014,.014))
            if t:
                z+=h*t*[.19*x,-.29*y,.12*x-.17*y,-.22*abs(x+.25),.11*sin(4*x)-.12*y][j]
                x+=[0,.29*t,-.26*t**2,.12*y,.16*t][j]
                y+=[.1*x,.06*x,.24*t,.19*x,.39*x][j]
            row.append(add((x,y,z)))
        rows.append(row)
    peak=add(tuple(np.mean([V[i] for i in rows[-1]],axis=0)+[0,0,.017*h]))
    for k1,target in enumerate([length,width]):
        vals=[q[k1] for q in V]
        for i,v in enumerate(V):
            p=list(v);p[k1]=target*((p[k1]-min(vals))/(max(vals)-min(vals))-.5);V[i]=tuple(p)
    for i,(a,b) in enumerate(zip(rows,rows[1:])):
        if levels[i+1][0]>.843:
            for m in range(n):
                ids=[a[m],a[(m+1)%n],b[(m+1)%n],b[m]]
                face(ids,ROCK,[(.5+.54*V[j][0]/length,.5+.94*V[j][1]/width) for j in ids])
        else:band(a,b,ROCK,False,levels[i][0]*.89,levels[i+1][0]*.89)
    for i in range(n):
        ids=[rows[-1][i],rows[-1][(i+1)%n],peak]
        face(ids,ROCK,[(.5+.54*V[j][0]/length,.5+.94*V[j][1]/width) for j in ids])
def make(name,k):
    global V,F,UV,SM
    V=[];F=[];UV=[];SM=[]
    i=names.index(name)
    if i>=9:rock(k,i-9)
    else:[lampadaire,guard,lambda t:guard(t,True),pole,lambda t:pole(t,True),filet,pad,lance,fan][i](k)

    if i==5:
        mi=min(a[0] for a in V);ma=max(a[0] for a in V)
        V=[((x-mi)*4/(ma-mi),y,z) for x,y,z in V]
    if i==7:
        if k:rod((-.18,0,.316),(-.39,0,.68),.043,4,B)
        h=max(a[2] for a in V)
        V=[(x,y,z*7/h) for x,y,z in V]
    if i==6 and k==2:V=[(x*1.065,y,z) for x,y,z in V]
    return V,F,UV,SM
def report():
    for name in names:
        stats=[]
        for k in range(3):
            V,F,UV,SM=make(name,k)
            stats.append((sum(len(a)-2 for a in F),np.ptp(V,axis=0).round(3).tolist()))
        print(name,stats)
if '--test' in sys.argv:report()

