import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='rampe_bois_fer rampe_poteau muret_pierre marche_pierre arc_pierre chaine_angle porte_ancienne balcon_vieux debord_toit lanterne_potence applique_globe croix_passion'.split()
services=set()
N=2048
HONEY,GREY,BROWN,BARK,PALE,AGED,END,SOIL,IRON,STEEL,BLACK,IVORY,ROOF,CEMENT=range(14)
RED,YELLOW,SHELL,LID,TINT=0,2,3,4,5
def tile(c):
    if c<6:return (72,340*c+17,1464,340*c+323)
    i=c-6;x=1536+(i%2)*256;y=(i//2)*512
    return (x+13,y+26,x+243,y+486)
def add(p):
    V.append(tuple(p));return len(V)-1
def face(ids,c,uv=None,sm=False):
    if uv is None:
        uv=[(.5+.47*cos(2*pi*i/len(ids)),.5+.47*sin(2*pi*i/len(ids))) for i in range(len(ids))]
    if idx==7 and c in range(6):c=2
    if idx in (2,4,5) and c in (6,7,12,13):
        pts=np.array([V[l] for l in ids])
        n=np.cross(pts[1]-pts[0],pts[-1]-pts[0])
        axes=[j for j in range(3) if j!=np.argmax(abs(n))]
        coords=pts[:,axes]
        if idx==2 and min(abs(pts[:,1]))>.36 and 1 in axes and np.ptp(pts[:,1])<.25:
            coords-=coords.mean(0)
            coords[:,axes.index(1)]=pts[:,1]-np.sign(pts[0,1])*.5
            if 0 in axes:coords[:,axes.index(0)]=pts[:,0]
            if 2 in axes:coords[:,axes.index(2)]=pts[:,2]-.536 if min(pts[:,2])>.44 else pts[:,2]-pts[:,2].mean()
        else:coords-=coords.mean(0)
        if idx==2 and max(abs(pts[:,1]))>.49 and np.ptp(pts[:,1])<.001:coords=pts[:,[0,2]]-pts[:,[0,2]].mean(0)
        if np.ptp(coords[:,0])>np.ptp(coords[:,1]) and idx!=2:coords=coords[:,::-1]
        scale=min(3.1, .95/max(.01,np.ptp(coords[:,0])),1.86/max(.01,np.ptp(coords[:,1])))
        if idx==2 and 1 in axes and np.ptp(pts[:,1])>.8:scale=.94
        uv=np.clip(.5+coords*[scale,scale*.5],.002,.998)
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

# profiles with local longitudinal UVs. Module ends share identical UV boundaries.

dims=[(.12,1,1),(.12,.14,1.10),(.35,1,.6),(.40,1.2,.16),(.25,3,3.2),(.48,.48,1),(.15,.95,1.9),(.9,1,1.1),(.8,1,.176),(.70,.258,.679),(.53,.35,.406),(.48,1.39,3.6)]
def make(i,lev):
    global V,F,UV,SM,rng,idx,k,W,H,D,b
    idx=i;k=lev;rng=random.Random(1010+i);V=[];F=[];UV=[];SM=[]
    D,W,H=dims[i];b=W/2
    [fence,pole,wall,step,arch,corner,door,balcony,eaves,lamp,globe,cross][i]()
    pts=np.array(V);lo=pts.min(0);r=np.ptp(pts,axis=0)
    pts=(pts-lo)/np.maximum(r,1e-8)*dims[i]
    pts[:,1]-=b
    if i in (0,1,2,3,11):pts[:,0]-=D/2
    if i==5:pts[:,0]-=.45;pts[:,1]-=.21
    if i==8:pts[:,2]-=H
    return {names[i]:(pts.tolist(),F,UV,SM)}
def plank(a,b,w,t,c=0,e=.003,flat=False,openend=False,up=None):
    a=Vec(a);b=Vec(b);d=(b-a).normalized()
    u=Vec(up or ((0,1,0) if abs(d.z)>.85 or abs(d.x)>.8 else (0,0,1)))
    v=d.cross(u).normalized();u=v.cross(d)
    if abs(d.x)<.001 and abs(d.y)>.001 and abs(d.z)>.001:
        v=Vec((1,0,0));u=v.cross(d)
    w/=2;t/=2
    e=min(e,w*.4,t*.4) if not k else 0
    wood=idx not in services and c<6
    row=rng.randrange(3)
    l,h=(row+.055)/3,(row+.945)/3
    if not wood:l,h=.01,.99
    elif rng.random()<.5:l,h=h,l
    start,stop=(.0,1.) if openend or abs(d.z)>.9 else (rng.uniform(.01,.13),rng.uniform(.86,.99))
    if flat:
        order=-1 if u.cross(d).x<0 else 1
        face([add(p+u*r) for p,r in [(a,-w),(a,w),(b,w),(b,-w)]][::order],c,[(start,l),(start,h),(stop,h),(stop,l)][::order]);return
    cross=[(-w+e,-t),(w-e,-t),(w,-t+e),(w,t-e),(w-e,t),(-w+e,t),(-w,t-e),(-w,-t+e)] if e else [(-w,-t),(w,-t),(w,t),(-w,t)]
    A,B=[[add(p+x*u+y*v) for x,y in cross] for p in (a,b)]
    M=[add((a+b)*.5+x*u+y*v) for x,y in cross] if openend and idx in (0,7,8) and k==0 else None
    for j in range(len(A)):
        q=(j+1)%len(A);m=h if not e or j%2==0 else l+.025
        if M:
            face([A[j],A[q],M[q],M[j]],c,[(.24,l),(.24,m),(.80,m),(.80,l)])
            face([M[j],M[q],B[q],B[j]],c,[(.80,l),(.80,m),(.24,m),(.24,l)])
        else:face([A[j],A[q],B[q],B[j]],c,[(start,l),(start,m),(stop,m),(stop,l)])
    if not openend or k<2:
        for R in [A[::-1],B]:face(R,c if not wood or idx!=19 else END)
def zbar(x,y,z,Z,w,t,c=0,**kw):plank((x,y,z),(x,y,Z),w,t,c,**kw)
def rail(x,z,y,Y,w,t,c=1,**kw):plank((x,y,z),(x,Y,z),w,t,c,**kw)
def box(x,y,z,t,w,h,c,e=.003):zbar(x,y,z-h/2,z+h/2,w,t,c,e=e)

def choice(a,b,c):return [a,b,c][k]
def fence():
    rail(.060 if k==2 else 0,.94,-.5,.5,.12,.12,0,e=.008,openend=True,flat=k==2)
    if k==2:plank((.06,0,1),(-.06,0,1),1,.01,0,flat=True)
    for z in (.018,.819):rail(0,z,-.5,.5,.027,.02,8,openend=True,flat=k==2)
    n=6 if k==2 else 10
    for j in range(n):
        y=(j+.5)/n-.5
        zbar(.051 if k==2 else .012,y,0,.907,.014,.014,8,e=.002,flat=k==2)
        if not k:
            for z in (.025,.82):rod((.019,y,z),(.023,y,z),.005,4,8)
def pole():
    zbar(0,0,0,1.005,.047,.046,8,e=.004)
    rail(0,1.04,-.07,.07,.12,.12,0,flat=k==2)
    if k==2:return
    box(0,0,.976,.11,.128,.018,8,e=0)
    box(0,0,.028,.08,.08,.056,8)
    for z in (.118,.919):rail(0,z,-.07,.07,.027,.02,8,e=0)
    if not k:
        for x in (-.057,.057):
            box(x,0,1,.006,.121,.052,8,.001)
            for y in (-.038,.038):rod((x,y,1.012),(x*1.1,y,1.012),.008,6,8)
# A dressed stone, polygon viewed along +X. Longitudinal UVs follow the original block.
def stone(outline,x,X,c,e=.012):
    arr=np.array(outline);mid=arr.mean(0);rg=np.maximum(np.ptp(arr,axis=0),.005)
    n=len(arr);e=min(e,(X-x)*.31,rg.min()*.21)
    a=rng.uniform(.01,.25);b=rng.uniform(.01,.31)
    for j,(xx,scale) in enumerate([(x,e),(x+e,0),(X-e,0),(X,e)] if k==0 and e else [(x,0),(X,0)]):
        row=[add((xx,*(mid+(pt-mid)*(1-2*scale/rg)))) for pt in arr]
        if j:
            for l in range(n):
                q=(l+1)%n;length=np.linalg.norm(arr[q]-arr[l])
                U=.05+(l*.182)%.29;U1=U+min(.62,length*1.65)
                v0=.1+(V[old[l]][0]-x)*.79/(X-x);v1=.1+(xx-x)*.79/(X-x)
                face([old[l],old[q],row[q],row[l]],c,[(U,v0),(U1,v0),(U1,v1),(U,v1)])
        else:face(row[::-1],c,[(a+.69*u,b+.58*v) for u,v in ((arr-arr.min(0))/rg)[::-1]])
        old=row
    face(row,c,[(a+.69*u,b+.58*v) for u,v in (arr-arr.min(0))/rg])
def cut(y,z,w,h,rag=.12):
    l=y-w/2;r=y+w/2;d=z-h/2;t=z+h/2
    if k:return [(l,d),(r,d),(r,t),(l,t)]
    def f():return min(w,h)*rag*rng.uniform(.46,1.48)
    return [(l+f(),d),(r-f(),d+f()*.23),(r,d+f()),(r,t-f()),(r-f(),t),(l+f(),t-f()*.28),(l,t-f()),(l,d+f())]
def wall():
    if k==2:
        rail(0,.21,-.5,.5,.42,.308,7)
        rail(0,.51,-.5,.5,.18,.35,13);return
    rail(0,.248,-.5,.5,.496,.293,7,openend=True)
    for sign in (-1,1):
        if not k:
            for border in [-1,1]:
                path=[(0,.248),(.049,.252),(.078,.282),(.067,.337),(.033,.36),(0,.357)]
                if sign*border>0:path.reverse()
                for step in (0,1):
                    row=[add((sign*(.143+.021*step),border*(.5-u*(1-.18*step)),.304+(v-.304)*(1-.24*step))) for u,v in path]
                    if step:band(prev,row,13,True,closed=False)
                    prev=row
                face(row,13)
        loc=[];gen=random.Random(301+sign)
        for trial in range(5000):
            r=gen.uniform(.075,.112) if trial<100 else gen.uniform(.033,.073)
            y=gen.uniform(-.5+r,.5-r);z=gen.uniform(.76*r,.482-.71*r)
            if math.hypot(.5-abs(y),1.25*(z-.304))<r+.079:continue
            if any(math.hypot(y-u,(z-v)*1.32)<(w+r)*.953 for u,v,w in loc):continue
            loc.append((y,z,r))
            if len(loc)==28:break
        for j,(y,z,r) in enumerate(loc):
            c=gen.choice([6,13,6,13,13,6,12] if r<.069 else [6,13,13,6])
            m=7 if r>.069 else 6
            skew=gen.uniform(-.22,.22);shape=gen.uniform(.63,.93)
            peak=gen.uniform(.156,.170)
            base=[]
            for l in range(m):
                t=sign*(l+.41)*2*pi/m;R=r*gen.uniform(.91,1.05)
                f=lambda a:math.copysign(abs(a)**shape,a)
                base.append((R*f(cos(t)),R*(.75*f(sin(t))+skew*cos(t)),gen.uniform(-.002,.002)))
            if k and j>=10:break
            if k:base=base[:2]+base[3:5]+base[5:6]
            for p,(x,scale) in enumerate([(.143,1.06),(peak,.78)]):
                row=[add((sign*(x+dx),max(-.499,min(.499,y+u*scale)),max(.002,z+v*scale))) for u,v,dx in base]
                if p:band(old,row,c,True)
                old=row
            face(row,c)
    for j in [3]:
        z=.536;h=.128;u=.138
        cuts=[-.362,-.164,.106,.362]
        for t in range(3):
            y=(cuts[t]+cuts[t+1])*.5;w=cuts[t+1]-cuts[t]-.001
            stone(cut(y,z+[-.007,0,-.003][t],w,h,.27),-.175,.175,[13,6,13][t],.021)
        # a single coping block straddles the boundary, with matching profiles and UVs
        d=.177 if j==3 else .164
        for sign in (-1,1):
            p=.5*sign;q=(.5-u+.002)*sign
            rows=[];m=8 if not k else 4
            for y,sc in [(p,1),(q+.021*sign,1),(q,.88)] if not k else [(p,1),(q,1)]:
                row=[add((sc*d*math.copysign(abs(cos(a))**.34,cos(a)),y,z-sc*h*.5*math.copysign(abs(sin(a))**.56,sin(a)))) for a in [(i+.5)*2*pi/m for i in range(m)]]
                if rows:
                    A,B=(rows[-1],row) if sign<0 else (row,rows[-1])
                    band(A,B,13,False,.5+(V[A[0]][1]-p)*1.8,.5+(V[B[0]][1]-p)*1.8)
                rows.append(row)
            face(row[::-sign],13)
            face(rows[0][::sign],13)
def step():
    if k==2:box(0,0,.08,.4,1.2,.16,13,0);return
    n=choice(21,6,1)
    for j in range(n+1):
        y=1.2*(j/n-.5);wear=math.exp(-y*y*10)
        h=.16-.015*wear-rng.uniform(0,.004)
        f=.2-.015*wear-rng.uniform(0,.007)
        shape=[(-.2,.01),(-.196,.157),(.04,.16),(f-.049,h),(f-.02,h-.004),(f-.004,h-.016),(f,h-.035),(f-.002,.014),(f-.024,0),(-.184,0)] if not k else [(-.2,0),(-.2,.16),(f-.027,h),(f,h-.033),(f,0)]
        row=[add((x,y,z)) for x,z in shape]
        if j:
            for m in range(len(row)):
                q=(m+1)%len(row)
                face([old[m],old[q],row[q],row[m]],13,[(.46+x*1.72+z*.67,.05+(y+.6)*.75) for x,y,z in (V[v] for v in [old[m],old[q],row[q],row[m]])],1<m<6)
        else:face(row[::-1],13)
        old=row
    face(row,13)
def arch():
    n=choice(29,15,6);m=choice(11,7,1)
    for s in (-1,1):
        cuts=np.r_[0,np.cumsum([rng.uniform(.10,.29) for j in range(m)])];cuts*=2.04/cuts[-1]
        for j in range(m):
            h=cuts[j+1]-cuts[j]
            stone(cut(s*1.35,cuts[j]+h/2,.3,h,.115),0,.25 if k else rng.uniform(.232,.25),rng.choice([6,6,12,13]))
    def curve(t,outer):
        return ((1.5 if outer else 1.2)*sin(t),2.04+(1.16 if outer else .76)*cos(t))
    ts=list(np.linspace(-pi/2,pi/2,n+1))
    if not k:
        for j in range(1,n):ts[j]+=rng.uniform(-.034,.034)
        ts[n//2]=-pi/(2*n);ts[n//2+1]=pi/(2*n)
    if k==2:
        for j,t in enumerate(ts):
            row=[add((x,*curve(t,o))) for x,o in [(0,0),(.25,0),(.25,1),(0,1)]]
            if j:band(row,old,6)
            old=row
        return
    for j in range(n):
        l,r=ts[j],ts[j+1]
        if k==2:
            stone([curve(l,0),curve(l,1),curve(r,1),curve(r,0)][::-1],0,.25,6,0)
        else:
            t=(l+r)/2
            stone([curve(l,0),curve(t,0),curve(r,0),curve(r,1),curve(t,1),curve(l,1)],0,rng.uniform(.225,.247),rng.choice([6,6,6,12,13]),.011)
def corner():
    if k==2:
        rows=[[add((x,y,z)) for x,y in [(-.45,-.01),(-.01,-.01),(-.01,-.45),(.03,-.45),(.03,.03),(-.45,.03)]] for z in [0,1]]
        band(*rows,6);face(rows[0][::-1],6);face(rows[1],6);return
    # continuous L-shaped stones with individually chipped outer corners
    cuts=[0,.18,.424,.556,.806,1.]
    for j,(lo,hi) in enumerate(zip(cuts,cuts[1:])):
        u,v=[(.45,.192),(.213,.368),(.317,.155),(.18,.45),(.393,.246)][j]
        c=[6,12,13,6,6][j];r=rng.uniform(.021,.030)
        if k:
            P=[(-u,-.008),(-.008,-.008),(-.008,-v),(r,-v),(r,r),(-u,r)]
        else:
            P=[(-u,-.008),(-.008,-.008),(-.008,-v),(r-.009,-v),(r,-v+.02),(r,r-.017),(r-.006,r-.006),(r-.017,r),(-u+.018,r),(-u,r-.009)]
        for t,(z,bv) in enumerate([(lo+.004,.008),(lo+.019,0),((lo+hi)*.5,0),(hi-.017,0),(hi-.003,.009)] if not k else [(lo,0),(hi,0)]):
            row=[]
            for x,y in P:
                dx=-bv if x>.001 else (bv*2 if x<-.05 else 0)
                dy=-bv if y>.001 else (bv*2 if y<-.05 else 0)
                row.append(add((x+dx+rng.uniform(-.004,.003),y+dy+rng.uniform(-.004,.003),z+rng.uniform(-.003,.003))))
            if t:band(old,row,c)
            else:face(row[::-1],c)
            old=row
        face(row,c)
        if not k:
            box(-u*.466,.001,(lo+hi)/2,u*.95,.018,hi-lo+.002,7,0)
            box(.001,-v*.47,(lo+hi)/2,.019,v*.955,hi-lo+.002,7,0)
def door():
    if k==2:
        for j in range(7):zbar(.022,(j-3)*.131,0,1.9,.13,.06,3 if j%2 else 4,flat=True)
        for z in (.063,1.822):rail(.086,z,-b,b,.129,.072,13 if z<1 else 0,flat=True)
        for z in (.39,1.539):rail(.098,z,-.436,-.079,.036,.01,8,flat=True)
        return
    for j in range(7):zbar(.038,(j-3)*.12,.114,1.753,.117,rng.uniform(.058,.067),[3,5,0,3,5,3,0][j],e=.005)
    for y in (-.446,.446):zbar(.055,y,.113,1.757,.058,.11,3)
    rail(.075,.058,-b,b,.116,.15,13,e=.012)
    rail(.068,1.826,-b,b,.148,.136,0,e=.008)
    for z in (.39,1.539):
        rail(.079,z,-.427,-.079,.036,.011,8)
        if not k:
            vertical(.087,-.416,[(z-.052,.012),(z+.052,.012)],8,8)
            for y in (-.36,-.246,-.117):rod((.084,y,z),(.091,y,z),.008,6,8)
    box(.079,.332,.914,.013,.058,.199,10)
    if not k:
        rail(.108,.933,.232,.416,.024,.021,8)
        for y in [.254,.374]:rod((.066,y,.934),(.113,y,.934),.014,8,8)
        for y in [-.443,.443]:
            for z in [.176,1.696]:rod((.109,y,z),(.117,y,z),.012,8,8)
        for z in (.362,1.562):rail(.006,z,-.409,.406,.139,.012,0)
def balcony():
    if k==2:
        plank((0,0,.117),(.9,0,.117),1,.023,2,flat=True)
        plank((0,0,.056),(.9,0,.056),.112,.116,0,up=(0,0,1),flat=True)
        for z in (.187,1.067):rail(.863,z,-.5,.5,.066,.073,2,flat=True)
        for j in range(9):zbar(.865,(j-4)/9,.185,1.058,.061,.031,2,flat=True)
        return
    plank((0,0,.061),(.90,0,.061),.133,.122,0,e=.006)
    for j in range(8):
        rail(.05625+j*.1125,.142,-.5,.5,.04,.109,[2,0,2,1][j%4],openend=True)
    for z in (.21,1.064):rail(.855,z,-.5,.5,.072,.089,2,openend=True,e=.005)
    for j in range(9):
        y=(j-4)/9
        zbar(.853,y,.241,1.031,.057,.032,[2,2,1,2,0][j%5])
        if not k:
            for z in (.279,.986):rod((.868,y,z),(.873,y,z),.005,5,8)
    if not k:
        rail(.83,.984,-.5,.5,.049,.025,0,openend=True)
        rail(.83,.275,-.5,.5,.051,.026,2,openend=True)
        zbar(.803,0,.161,1.041,.079,.063,0)
def eaves():
    for y in [-.25,.25]:
        plank((0,y,.07),(.8,y,.07),.134,.14,4,flat=k==2,up=(0,0,1))
    n=1 if k==2 else 7
    for j in range(n):
        rail((j+.5)*.8/n,.158,-.5,.5,.036,.8/n-.002,4 if j%3 else 1,openend=True)
    if not k:
        for y in [-.25,.25]:
            for j in range(n):vertical(.057+j*.114,y,[(.174,.006),(.178,.005)],5,8)
def arm(a,b,r,c=10,n=8):
    rod(a,b,r,n if not k else 4,c)
def lamp():
    if k==2:
        box(.011,0,.409,.022,.068,.36,10,0)
        plank((0,0,.625),(.576,0,.625),.044,.02,10,up=(0,0,1),flat=True)
        vertical(.571,0,[(0,.079),(.321,.129),(.49,.024),(.612,.014)],4,[11,10,10],caps=False,sm=False);return
    box(.016,0,.446,.032,.066,.37,10)
    arm((.032,0,.603),(.581,0,.603),.015)
    arm((.027,0,.279),(.419,0,.60),.013)
    arm((.566,0,.60),(.566,0,.464),.014)
    if not k:
        # swept return of the bracket
        p=(.215,0,.431)
        for j in range(1,12):
            a=1.5*pi-1.6*pi*j/11
            q=(.208+.078*cos(a),0,.511+.078*sin(a))
            arm(p,q,.009,n=6);p=q
        for z in (.31,.581):arm((.032,0,z),(.043,0,z),.012)
    def shade(prof,c):
        lathe((.566,0,0),(0,0,1),[(z,r*1.41421) for z,r in prof],4,c,False,phase=pi/4)
    shade([(.028,.073),(.311,.116)],11)
    shade([(0,.018),(.016,.083),(.043,.081)],10)
    shade([(.305,.127),(.33,.129),(.423,.048),(.441,.049),(.46,.018)],10)
    for a in [-1,1]:
        for b in [-1,1]:
            arm((.566+a*.074,b*.074,.029),(.566+a*.116,b*.116,.314),.009)
    if not k:
        vertical(.566,0,[(.449,.018),(.461,.036),(.492,.037),(.512,.015)],12,10)
        vertical(.566,0,[(.596,.018),(.613,.026),(.642,.017),(.665,.007)],10,10)
        shade([(.297,.121),(.307,.123)],10)
def globe():
    if k==2:
        lathe((.355,0,.201),(1,0,-.7),[(-.162,.055),(-.018,.175),(.111,.132)],6,11,caps=False)
        zbar(0,0,0,.265,.09,.02,9,flat=True)
        plank((0,0,.167),(.276,0,.21),.045,.022,9,up=(0,0,1),flat=True);return
    box(.016,0,.127,.032,.092,.218,9)
    arm((.022,0,.115),(.186,0,.115),.021,9)
    arm((.174,0,.115),(.279,0,.290),.023,9)
    p=(.345,0,.217);a=(.613,0,-.79)
    prof=[(-.175,.016),(-.164,.061),(-.139,.106),(-.091,.15),(-.047,.169),(0,.175),(.063,.163),(.089,.15),(.099,.143),(.096,.126),(.056,.118),(.021,.071)] if not k else [(-.17,.04),(-.081,.157),(.004,.175),(.09,.145),(.067,.117)]
    lathe(p,a,prof,20 if not k else 10,[11]*8+[9,9,9,9] if not k else [11,11,11,9])
    if not k:
        lathe(p,a,[(.017,.02),(.059,.046),(.091,.054),(.127,.04),(.142,.017)],10,11)
        lathe(p,a,[(.09,.146),(.101,.144),(.104,.126),(.094,.125)],15,9,loop=True)
def cross():
    if k==2:
        box(0,0,.212,.48,.48,.424,6,0)
        zbar(0,0,.42,3.271,.192,.191,3)
        rail(.064,2.411,-.695,.695,.202,.171,3)
        rooster();return
    stone(cut(0,.177,.449,.354),-.215,.215,13,.022)
    stone(cut(0,.394,.48,.092),-.24,.24,6,.019)
    zbar(0,0,.431,3.274,.189,.185,3,e=.009)
    rail(.059,2.393,-.695,.695,.20,.152,3,e=.012)
    for t in [-1,1]:
        rail(.057,2.39,t*.601,t*.69,.218,.173,0)
        rail(.057,2.39,t*.584,t*.608,.213,.17,3)
    for z in (2.985,1.548):box(0,0,z,.207,.216,.054,0)
    box(0,0,3.188,.207,.208,.163,0)
    if not k:
        for z in (1.493,1.602,3.025,3.106):box(0,0,z,.202,.207,.018,3)
        for s in (-1,1):
            box(.151,.635*s,2.411,.033,.036,.23,10)
    rooster()
def rooster():
    # Narrow carved outline, defined by the visible profile
    profile=[(-.064,3.269),(.045,3.269),(.091,3.401),(.084,3.529),(.122,3.548),(.084,3.567),(.068,3.60),(.043,3.566),(.012,3.492),(-.061,3.441),(-.112,3.394)]
    if not k:
        for j,(z,y,r,t) in enumerate([(3.267,0,.048,.036),(3.3,-.011,.086,.063),(3.36,-.014,.106,.08),(3.416,-.002,.097,.083),(3.462,.022,.069,.056),(3.506,.045,.04,.034),(3.548,.067,.046,.039),(3.574,.069,.033,.026),(3.60,.07,.009,.009)]):
            row=[add((t*cos(i*pi/8),y+r*sin(i*pi/8),z)) for i in range(16)]
            if j:band(old,row,3,True,(j-1)/8,j/8)
            else:face(row[::-1],3)
            old=row
        face(row,3)
        lathe((0,.091,3.55),(0,1,0),[(0,.014),(.047,.002)],8,3)
        for s in [-1,1]:
            for j in range(4):
                arm((s*.073,-.073,3.376+j*.015),(s*.083,.028,3.351+j*.014),.008,0,6)
    else:
        if k==2:profile=profile[:3]+profile[4:5]+profile[6::2]
        stone(profile,-.047,.047,3,0)



