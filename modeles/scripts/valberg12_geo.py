import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.split()
N=2048
dims=[(.125,2.4,2.4),(.157,2.4,2.4),(.206,1.5,2.2),(1.5,1,.677),(1.5,.08,.54),(.068,.5,1.2),(.155,1,1),(.146,1,1),(.22,.22,1),(1.2,.16,1.4),(.15,2.6,2.7),
(.24,2.2,2.2),(.68,2.4,2.8),(.265,.95,1.55),(.244,1.55,2.75),(.39,3.4,3),(.55,.95,2.1),(.212,1.6,3.1),(.74,1.10,3.35),(1.05,1.85,.75),(.99,4.2,1.6),(1.9,1.8,.77),(.47,1.8,.45),(.61,1.8,.85),(.44,.45,1.1),(1.03,1.12,2.05),(1.25,1.95,1.8),(3.7,6.7,3.4),(.82,2.9,3.55),(.088,1.3,1.9)]
limits=[(800,200,24),(1200,280,30),(900,220,24),(300,80,12),(250,60,12),(500,130,16),(400,100,16),(600,150,16),(200,50,12),(400,100,16),(2500,600,70),(1200,280,30),(1200,280,30),(500,120,16),(1200,280,30),(800,200,24),(1000,240,30),(900,220,24),(900,220,24),(1800,420,40),(2500,600,60),(1000,240,30),(700,170,20),(900,220,24),(900,220,30),(1200,280,30),(1500,350,40),(4000,900,100),(1000,240,30),(500,120,16)]
def tile(c):
    if c<4:return (77,256*c+13,1459,256*c+243)
    if c<8:return (1536+26,256*(c-4)+13,2022,256*(c-4)+243)
    x=512*((c-8)%4);y=1024+512*((c-8)//4)
    return x+26,y+26,x+486,y+486
def add(p):
    V.append(tuple(p));return len(V)-1
def face(ids,c,uv=None,sm=False):
    if uv is None:
        uv=[(.5+.47*cos(2*pi*i/len(ids)),.5+.47*sin(2*pi*i/len(ids))) for i in range(len(ids))]
    if c in (8,9,10,11,14,15) and len(ids)>2:
        pts=np.array([V[l] for l in ids]);n=np.cross(pts[1]-pts[0],pts[-1]-pts[0])
        coords=np.delete(pts,np.argmax(abs(n)),axis=1)
        if c in (8,9,10) and idx in (10,18,19) and not k and len(ids)<=8:
            # World-space rock grain continuous across facets of a block
            phase=len(V)*.784
            coords=coords*1.39
            coords+=np.array([.14*sin(phase),.13*cos(phase)])-coords.mean(0) if len(ids)>3 or idx!=19 else np.array([-.15*sin(phase),-.12*cos(phase)])-np.array(V[ids[-1]][1:])*1.39
        else:coords-=coords.mean(0)
        uv=.5+coords*(.47/max(.55 if idx==19 and len(ids)==3 else .25,abs(coords).max()))
    x,y,a,b=tile(c)
    if idx==22 and c in (2,3) and len(ids)>=9:
        x,y,a,b=1290,1290,1508,1508
        pts=np.array([V[l] for l in ids])[:,1:]
        uv=.5+(pts-pts.mean(0))/.365
    if c==10 and idx>=11:
        # upper right quadrant reserved for end grain
        if idx==20 and np.ptp(np.array(uv)[:,1])<.4:
            uv=np.array(uv);uv[:,1]+=.238-uv[:,1].mean()
        else:a=x+211;b=y+211
    if c==6 and idx>=11:
        if idx==27 and min(V[l][0] for l in ids)>1.55 and max(V[l][2] for l in ids)<2.06 and max(V[l][2] for l in ids)-min(V[l][2] for l in ids)>1.94 and max(V[l][1] for l in ids)-min(V[l][1] for l in ids)>.86:
            y+=123
        else:b-=123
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

def make(i,lev):
    global V,F,UV,SM,rng,idx,k,W,H,D,b
    idx=i;k=lev;rng=random.Random(840+i);V=[];F=[];UV=[];SM=[]
    D,W,H=dims[i];b=W/2
    if i<11:facade(i)
    else:furniture(i)
    pts=np.array(V);lo=pts.min(0);r=np.ptp(pts,axis=0)
    pts=(pts-lo)/np.maximum(r,1e-8)*dims[i]
    pts[:,1]-=b
    if i>=11:pts[:,0]-=D/2
    if i in (3,4):pts[:,2]-=H
    if i>=11 and not lev:
        for tag,(start,sign,c) in panels.get(i,{}).items():
            P=pts[start:start+4];C=P.mean(0);w=np.linalg.norm(P[1]-P[0]);h=np.linalg.norm(P[2]-P[1])
            angle=math.degrees(math.asin(abs(P[2,0]-P[1,0])/h))
            slots.setdefault(i,{})[tag]=[C.tolist(),w,h,angle,sign,c]
    return {names[i]:(pts.tolist(),F,UV,SM)}
def plank(a,b,w,t,c=0,e=.003,flat=False,openend=False,up=None):
    a=Vec(a);b=Vec(b);d=(b-a).normalized()
    u=Vec(up or ((0,1,0) if abs(d.z)>.85 or abs(d.x)>.8 else (0,0,1)))
    v=d.cross(u).normalized();u=v.cross(d)
    if abs(d.x)<.001 and abs(d.y)>.001 and abs(d.z)>.001:
        v=Vec((1,0,0));u=v.cross(d)
    w=float(w)/2;t=float(t)/2
    e=min(e,w*.4,t*.4) if not k else 0
    wood=c<4
    row=rng.randrange(3)
    l,h=(row+.055)/3,(row+.945)/3
    if not wood:l,h=.01,.99
    elif rng.random()<.5:l,h=h,l
    start,stop=(.0,1.) if openend or abs(d.z)>.9 else (rng.uniform(.01,.13),rng.uniform(.86,.99))
    if idx==20 and wood and abs(d.z)>.9:
        gap=.23*(.5+.5*sin(a.y*95))
        start,stop=gap,.79+gap*.85
        if sin(a.y*37)<0:start,stop=stop,start
    if flat:
        order=-1 if u.cross(d).x<0 else 1
        face([add(p+u*r) for p,r in [(a,-w),(a,w),(b,w),(b,-w)]][::order],c,[(start,l),(start,h),(stop,h),(stop,l)][::order]);return
    cross=[(-w+e,-t),(w-e,-t),(w,-t+e),(w,t-e),(w-e,t),(-w+e,t),(-w,t-e),(-w,-t+e)] if e else [(-w,-t),(w,-t),(w,t),(-w,t)]
    A,B=[[add(p+x*u+y*v) for x,y in cross] for p in (a,b)]
    M=[add((a+b)*.5+x*u+y*v) for x,y in cross] if openend and idx in (6,7,8) and k==0 else None
    for j in range(len(A)):
        q=(j+1)%len(A);m=h if not e or j%2==0 else l+.025
        if M:
            face([A[j],A[q],M[q],M[j]],c,[(.24,l),(.24,m),(.80,m),(.80,l)])
            face([M[j],M[q],B[q],B[j]],c,[(.80,l),(.80,m),(.24,m),(.24,l)])
        else:face([A[j],A[q],B[q],B[j]],c,[(start,l),(start,m),(stop,m),(stop,l)])
    if not openend or (idx in (3,6,7) and k<2):
        for R in [A[::-1],B]:face(R,c)
def zbar(x,y,z,Z,w,t,c=0,**kw):plank((x,y,z),(x,y,Z),w,t,c,**kw)
def rail(x,z,y,Y,w,t,c=1,**kw):plank((x,y,z),(x,Y,z),w,t,c,**kw)
def box(x,y,z,t,w,h,c,e=.003):zbar(x,y,z-h/2,z+h/2,w,t,c,e=e)

def choice(a,b,c):return [a,b,c][k]

def plane(pts,c):
    face([add(q) for q in pts],c,[(0,0),(1,0),(1,1),(0,1)] if len(pts)==4 else None)
def rect(x,y,z,w,h,c):
    plane([(x,y-w/2,z-h/2),(x,y+w/2,z-h/2),(x,y+w/2,z+h/2),(x,y-w/2,z+h/2)],c)
def screw(x,y,z,r=.008,c=6):
    if k==0:rod((x-.001,y,z),(x+.003,y,z),r,6,c)
def sill(x,y,z,d,w,h,c,e=.004):
    rail(x,z,y-w/2,y+w/2,h,d,c,e=e)
def post(x,y,z,h,d,w,c,e=.004):box(x,y,z+h/2,d,w,h,c,e)
def detailBar(x,y,z,d,w,h,c):
    if h>w:box(x,y,z,d,w,h,c,.002)
    else:sill(x,y,z,d,w,h,c,.002)
def loopframe(x,y,z,d,w,h,t,c):
    for sign in (-1,1):
        box(x,y+sign*(w-t)/2,z,d,t,h,c)
        sill(x,y,z+sign*(h-t)/2,d,w-2*t,t,c)
def extrusion(pts,x,X,c):
    rows=[[add((xx,y,z)) for y,z in pts] for xx in (x,X)]
    band(*rows,c)
    face(rows[0][::-1],c);face(rows[1],c)
def stone(outline,x,X,c,e=.012):
    arr=np.array(outline);mid=arr.mean(0);rg=np.maximum(np.ptp(arr,axis=0),.005)
    grain=random.Random(len(V)*323+idx)
    if not k and idx==19:
        for p in arr:
            yy,z=p
            p[1]=max(.002,min(.629,z+(.027*sin(8*yy+z*13)+.014*sin(19*yy+z*7))*sin(z*4.98)+grain.uniform(-.009,.009)))
            p[0]+=grain.uniform(-.008,.008)
        mid=arr.mean(0)
    n=len(arr);e=min(e,(X-x)*.31,rg.min()*.21)
    a=rng.uniform(.01,.25);b=rng.uniform(.01,.31)
    for j,(xx,scale) in enumerate([(x,e),(x+e,0),(X-e,0),(X,e)] if k==0 and e else [(x,0),(X,0)]):
        row=[add((xx,*(mid+(pt-mid)*(1-2*scale/rg)))) for pt in arr]
        if not k and xx==X:
            for l,r0 in enumerate(row):
                xx0,y0,z0=V[r0]
                if idx==19:
                    V[r0]=(xx0-grain.uniform(0,.015),y0,z0)
                else:
                    V[r0]=(xx0-grain.uniform(0,.006),y0+(mid[0]-y0)*grain.uniform(-.01,.066),z0+(mid[1]-z0)*grain.uniform(-.01,.06))
        if j:
            for l in range(n):
                q=(l+1)%n;length=np.linalg.norm(arr[q]-arr[l])
                U=.05+(l*.182)%.29;U1=U+min(.62,length*1.65)
                v0=.1+(V[old[l]][0]-x)*.79/(X-x);v1=.1+(xx-x)*.79/(X-x)
                face([old[l],old[q],row[q],row[l]],c,[(U,v0),(U1,v0),(U1,v1),(U,v1)])
        elif idx!=19 or k:face(row[::-1],c,[(a+.69*u,b+.58*v) for u,v in ((arr-arr.min(0))/rg)[::-1]])
        old=row
    if idx==19 and not k:
        # Convex crown of each cobble. Rear is buried inside the mortar core.
        center=add((min(X+.004,.524),*mid))
        for l in range(n):face([row[l-1],row[l],center],c)
    else:face(row,c,[(a+.69*u,b+.58*v) for u,v in (arr-arr.min(0))/rg])
def cut(y,z,w,h,rag=.12):
    l=y-w/2;r=y+w/2;d=z-h/2;t=z+h/2
    if k:return [(l,d),(r,d),(r,t),(l,t)]
    def f():return min(w,h)*rag*rng.uniform(.46,1.48)
    return [(l+f(),d),(r-f(),d+f()*.23),(r,d+f()),(r,t-f()),(r-f(),t),(l+f(),t-f()*.28),(l,t-f()),(l,d+f())]

def facade(i):
    if i<3:
        n=[2,3,2][i];c=4 if not i else 0
        t=[.05,.092,.084][i];base=[.088,.624,.574][i];top=[2.033,1.932,2.127][i]
        if k==2:
            for j in range(n+1):
                y=-b+t/2+(W-t)*j/n
                rect(D,y,H/2,t,H,c)
                if j in [0,n]:plane([(0,y,0),(D,y,0),(D,y,H),(0,y,H)],c)
            rect(D-.001,0,base/2,W,base,c)
            rect(D-.001,0,H-t/2,W,t,c)
            if i!=2:rect(D-.001,0,top,W,t,c)
            return
        for j in range(n+1):
            y=-b+t/2+(W-t)*j/n
            post(.052,y,0,H,.104,t,c)
            if not k:
                for s in (-1,1):
                    if (s<0 and j==0) or (s>0 and j==n):continue
                    box(.081,y+s*(t/2+.006),(base+top)/2,.023,.013,top-base,5,0)
                    box(.11,y+s*(t/2-.012),(base+top)/2,.014,.017,top-base,c,0)
        sill(.064,0,.026,.128,W,.052,6)
        for z,h in [(H-t/2,t),(base-.031,.062)]+([(top,t)] if i!=2 else []):
            sill(.061,0,z,.109,W,h,c)
            if not k:sill(.119,0,z-.01,.012,W,.012,5)
        for j in range(n):
            w=(W-t)/n-t;y=(j-(n-1)/2)*(w+t)
            if i:
                sill(.04,y,(base+.02)/2,.047,w,base-.044,0)
                if not k:
                    loopframe(.084,y,base/2,.055,w,.462,.056,0)
                    sill(.071,y,base/2,.021,w-.148,.306,1)
            if i==2:
                p=.079*(-1 if j else 1)
                rod((.185,p,.884),(.185,p,1.289),.016,choice(8,4,0),6)
                for z in [.918,1.25]:rod((.086,p,z),(.186,p,z),.014,choice(6,4,0),6)
            if i==0 and not k:
                for z in [.069,top+.033,H-.053]:sill(.096,y,z,.035,w,.014,5)
                for s in [-1,1]:box(.071,y+s*(w/2-.012),2.212,.036,.021,.291,5)
        if i==1:
            sill(.08,0,2.27,.15,W,.195,0)
            if not k:
                for z in [2.171,2.36,.62]:sill(.131,0,z,.048,W,.029,1)
        if i==2 and not k:
            for y in [-.715,.715]:
                for z in [.221,1.839]:vertical(.11,y,[(z,.012),(z+.086,.012)],5,6)
    if i==3:
        count=choice(9,3,1)
        for j in range(count+1):
            u=j/count;x=.063+1.399*u;z=-.042-.396*u-.048*sin(pi*u)
            row=[add((x,y,z+v)) for y,v in [(-.5,-.016),(.5,-.016),(.5,0),(-.5,0)]]
            if j:
                for q in ([0,2] if k!=2 else [2]):face([old[q],old[q+1],row[q+1],row[q]],7,[(0,(j-1)/count),(1,(j-1)/count),(1,u),(0,u)])
            old=row
        rail(1.471,-.558,-.5,.5,.238,.024,7,openend=True)
        if k==2:
            plane([(0,-.5,0),(0,.5,0),(.063,.5,-.042),(.063,-.5,-.042)],4);return
        rod((.071,-.5,-.073),(.071,.5,-.073),.071,choice(14,6,3),4)
        rail(1.45,-.462,-.5,.5,.054,.083,4,openend=True)
        if not k:
            for z in [-.488,-.665]:rail(1.482,z,-.5,.5,.009,.009,7,openend=True)
            rail(.041,-.137,-.5,.5,.037,.072,6,openend=True)
    if i==4:
        if k==2:
            plank((0,0,-.025),(1.5,0,-.515),.052,.08,4,up=(0,1,0));return
        for a,bp in [((0,0,-.1),(.72,0,-.352)),((.71,0,-.352),(1.5,0,-.50))]:
            plank(a,bp,.047,.05,4,up=(0,1,0))
        box(.041,0,-.107,.082,.08,.214,4)
        rod((.713,-.04,-.35),(.713,.04,-.35),.048,choice(12,6,3),6)
        if not k:
            rod((.012,-.038,-.135),(.012,.038,-.135),.028,10,5)
            box(1.457,0,-.487,.076,.066,.094,6)
            rod((.141,0,-.192),(.63,0,-.359),.013,8,6)
    if i==5:
        if k==2:
            box(.031,0,.6,.062,.5,1.2,0);return
        for j in range(5 if k else 6):box(.021,(j-2)/10 if k else (j-2.5)/12,.60,.042,.099 if k else .082,1.2,j%2,.003)
        for z in [.047,.60,1.153]:sill(.055,0,z,.026,.488,.073,3)
        for z in [.08,.636]:plank((.055,.178,z),(.055,-.178,z+.482),.063,.026,3)
        if not k:
            for y in [-.171,.171]:
                for z in [.047,.60,1.153]:screw(.068,y,z,.006)
    if i in (6,7):
        if i==6:
            for j in range(5):
                rail(.121,.079+j*.189,-.5,.5,.158,.05,j%2,flat=k==2,openend=True)
            rail(.078,.961,-.5,.5,.078,.155,0,flat=k==2,openend=True)
            if k==2:plane([(0,-.5,1),(.155,-.5,1),(.155,.5,1),(0,.5,1)],0);return
            box(.044,0,.46,.088,.096,.92,1)
            if not k:
                for j in range(5):
                    for z in [0]:screw(.147,0,.079+j*.189+z,.006)
        else:
            for j in range(10 if k!=2 else 6):
                n=10 if k!=2 else 6;y=(j+.5)/n-.5
                zbar(.112,y,0,1,.072 if k!=2 else .118,.057,j%2,flat=k==2)
                if not k:
                    for z in [.847]:screw(.141,y,z,.005)
            for z in [.145,.847]:rail(.042,z,-.5,.5,.084,.085,0,openend=True,flat=k==2)
    if i==8:
        box(.11,0,.5,.22,.22,1,1,.009)
        if not k:
            for y,z in [(-.044,.14),(.067,.51),(-.081,.72)]:
                plane([(.2201,y,z),(.2201,y+.003,z+.102),(.2201,y-.004,z+.181),(.2201,y-.001,z+.08)],5)
    if i==9:
        plank((.095,0,.106),(1.15,0,1.348),.158,.164,0,up=(0,1,0),flat=False,e=.008)
        if k==2:
            plane([(0,-.08,0),(.14,-.08,0),(.14,-.08,.72),(0,-.08,.72)],1);return
        box(.079,0,.406,.158,.16,.812,1,.009)
        if not k:
            for z in [.166,.681]:
                rod((.149,0,z),(.172,0,z),.024,9,5)
                screw(.174,0,z,.016)
            for u in [.25,.89]:
                rod((.095+u*1.055,-.079,.106+u*1.242),(.095+u*1.055,.079,.106+u*1.242),.025,10,2)
    if i==10:arc()
def arc():
    n=choice(24,14,6);m=choice(10,8,1)
    for s in [-1,1]:
        cuts=np.r_[0,np.cumsum([rng.uniform(.12,.22) for j in range(m)])];cuts*=1.53/cuts[-1]
        for j in range(m):
            h=cuts[j+1]-cuts[j]
            if k==2:post(.075,1.15*s,0,1.53,.15,.3,8)
            else:stone(cut(s*1.15,cuts[j]+h/2,.30,h,.115),0,.15 if k else rng.uniform(.136,.15),rng.choice([8,8,9,10]),.012)
    def curve(t,o):return ((1.30 if o else 1)*sin(t),1.53+(1.17 if o else .87)*cos(t))
    ts=list(np.linspace(-pi/2,pi/2,n+1))
    if k==2:
        for j,t in enumerate(ts):
            row=[add((x,*curve(t,o))) for x,o in [(0,0),(.15,0),(.15,1),(0,1)]]
            if j:
                for q in [0,1,2]:face([row[q],row[q+1],old[q+1],old[q]],8)
            old=row
        return
    if not k:
        for j in range(1,n):
            if j!=n//2:ts[j]+=rng.uniform(-.043,.043)
    for j in range(n):
        l,r=ts[j],ts[j+1];t=(l+r)/2
        stone([curve(l,0),curve(t,0),curve(r,0),curve(r,1),curve(t,1),curve(l,1)],0,rng.uniform(.128,.15),rng.choice([8,8,8,9,10]),.013)

slots={};panels={}
def display(tag,x,y,z,w,h,ang=0,c=4,side=1):
    a=math.radians(ang)
    pts=[(x-side*sin(a)*dz,y+dy,z+cos(a)*dz) for dy,dz in [(-w/2,-h/2),(w/2,-h/2),(w/2,h/2),(-w/2,h/2)]]
    if not k:panels.setdefault(idx,{})[tag]=(len(V),side,c)
    plane(pts[::side],c)
def billboard(y,z,w,h,t=.06,c=4,two=False,tag='Face',x=0):
    if k==2:rect(x+t/2,y,z,w,h,c);return
    box(x,y,z,t,w,h,c,.002 if idx!=14 else 0)
    display(tag,x+t/2+.001,y,z,w-.006,h-.006,c=c)
    if two:display('Dos',x-t/2-.001,y,z,w-.006,h-.006,c=c,side=-1)
def feet(y,w,x=0,r=.088):
    box(x,y,.019,w,w,.038,6,.006)
    if not k:
        for dy in [-1,1]:
            for dx in [-1,1]:
                a=x+dx*w*.376;v=y+dy*w*.376
                vertical(a,v,[(.038,.014),(.055,.014)],6,6)
        for t in [-1,1]:box(x+r*t,y,.127,.013,r*1.72,.224,6)
        for z in [.075,.178]:screw(x+r+.007,y,z,.014)
def gable(z,h,d,w,c):
    for sign in (-1,1):
        a=(0,0,z);p=(0,sign*w/2,z-h)
        plank(a,p,.047,d,c,.008,flat=False)
        if not k:
            plank((d*.48,0,z-.028),(d*.48,sign*w/2,z-h-.028),.07,.038,0)
            for x in [-.3,-.1,.1,.3]:plank((x*d,0,z+.024),(x*d,sign*w/2,z-h+.024),.014,.016,c,.002)

def furniture(i):
    if i<19:signs(i)
    else:outdoor(i)
def signs(i):
    if k==2:
        if i in (11,12,15,17):
            for y in [-b+.065,b-.065]:
                ht=H*(.883 if i==12 else .96)
                rect(.08,y,ht/2,.13,ht,0)
                plane([(-D/2,y,0),(D/2,y,0),(D/2,y,ht),(-D/2,y,ht)],0)
            rect(.033,0,H*.571,W-.14,H*.654,5 if i==17 else 4)
            if i==12:
                for s in [-1,1]:plane([(-D/2,0,H),(D/2,0,H),(D/2,b*s,H-.31),(-D/2,b*s,H-.31)],4)
            else:rect(.08,0,H-.063,W,.126,0)
        elif i in [13,16]:
            vertical(-.06,0,[(0,.076),(H,.076)],4,0)
            rect(.123,0,H*.72,W,H*.404,4)
            if i==16:
                for s in [-1,1]:plane([(-D/2,0,H),(D/2,0,H),(D/2,b*s,H-.21),(-D/2,b*s,H-.21)],1)
        elif i==14:
            for y in [-.717,.717]:
                rect(.055,y,1.375,.116,H,1);plane([(-.11,y,0),(.11,y,0),(.11,y,H),(-.11,y,H)],1)
            for j in range(6):rect(0,0,1.374+j*.172,1.34,.148,4)
            rect(0,0,2.526,1.34,.294,5)
        else:
            box(0,0,.261,D,W,.522,10);box(0,0,1.93,.117,.62,2.84,7)
        return
    if i==11:
        for s in [-1,1]:
            y=.992*s
            post(0,y,0,2.078,.237,.216,0,.01)
            for j in range(len(V)-16 if not k else len(V)-8,len(V)):
                x,u,z=V[j]
                if z>2:V[j]=(x,u,z-(u-y)*s*.54)
            if not k:
                for z in [.779,1.198,1.852]:
                    screw(.12,y,z,.014)
                for dy in [-.093,.093]:post(.121,y+dy,.047,1.96,.008,.015,1)
        billboard(0,1.274,1.78,1.173)
        sill(0,0,1.937,.134,1.815,.141,0);sill(0,0,.669,.124,1.79,.07,0)
        peaks=[(-.9,2.004),(.9,2.004),(.9,2.072),(.72,2.102),(.604,2.089),(.441,2.155),(.233,2.2),(.103,2.184),(-.015,2.139),(-.113,2.144),(-.235,2.093),(-.377,2.125),(-.538,2.069),(-.77,2.057),(-.9,2.086)]
        extrusion(peaks,-.031,.031,4)
        if not k:
            loopframe(.05,0,1.278,.036,1.819,1.23,.035,0)
            for y in [-.847,.847]:post(.034,y,.733,1.091,.011,.015,1)
    if i==12:
        for y in [-1.041,1.041]:
            post(0,y,0,2.368,.164,.135,2,.008)
            if not k:feet(y,.192,x=0,r=.077)
        billboard(0,1.617,1.966,1.397,.076,4,True)
        for z in [.885,2.335]:sill(0,0,z,.136,2.086,.075,2)
        extrusion([(-1.087,2.369),(1.087,2.369),(0,2.749)],-.052,.052,4)
        gable(2.758,.4,.68,2.39,4)
        if not k:
            for y in [-1.04,1.04]:
                for z in [.883,2.339]:screw(.083,y,z,.015)
    if i==13:
        vertical(-.049,0,[(0,.078),(.189,.078),(1.536,.074),(1.55,.069)],choice(18,9,4),0)
        a=math.radians(12)
        plank((.083+.284*sin(a),0,1.147-.284*cos(a)),(.083-.284*sin(a),0,1.147+.284*cos(a)),.95,.032,5,.004,up=(0,1,0))
        display('Face',.083+.017*cos(a),0,1.147+.017*sin(a),.932,.55,12)
        if not k:
            for z in [.987,1.307]:
                box(.039-(z-1.147)*.21,0,z,.08,.23,.053,6)
                lathe((-.049,0,z),[0,0,1],[(0,.079),(.024,.079)],16,6,caps=False)
    if i==14:
        for s in [-1,1]:
            y=.665*s
            vertical(0,y,[(.025,.062),(.214,.062),(.226,.053),(2.704,.053),(2.745,.057),(2.75,.041)] if not k else [(0,.059),(2.75,.059)],choice(12,6,4),[6,6,1,1,1])
            feet(y,.219,r=.055)
            if not k:
                for j in range(7):
                    z=1.362+.175*j
                    box(0,y,z,.039,.159,.059,6,0)
                    if j in [0,6]:screw(.061,y,z,.012)
        for j in range(6):billboard(0,1.362+.175*j,1.227,.153,.045,4,tag='Lame '+str(j+1))
        billboard(0,2.525,1.237,.316,.063,5,tag='Titre')
    if i==15:
        for s in [-1,1]:
            y=1.618*s;post(0,y,.191,2.809,.141,.129,0,.007)
            box(0,1.523*s,.101,.39,.354,.202,10,.014)
            if not k:feet(y,.157,r=.066)
        billboard(0,1.946,3.126,1.886,.059)
        for z in [.96,2.941]:sill(0,0,z,.129,3.166,.103,0)
        if not k:
            for s in [-1,1]:
                for z in [1.01,2.86]:screw(.072,1.617*s,z,.014)
    if i==16:
        post(-.044,0,0,2.021,.151,.151,1)
        billboard(0,1.462,.707,.683,.123)
        loopframe(.03,0,1.462,.184,.814,.796,.06,0)
        gable(2.073,.226,.547,.95,2)
        if not k:
            for s in [-1,1]:
                for z in [1.126,1.81]:screw(.123,s*.369,z,.011)
                plank((0,s*.355,1.826),(0,s*.065,2.002),.051,.109,0)
            sill(.016,0,1.065,.228,.864,.046,1)
    if i==17:
        for s in [-1,1]:
            post(0,s*.722,0,H,.212,.156,0,.008)
            if not k:
                for sign in [-1,1]:
                    post(.106*sign,s*.719,.027,3.051,.008,.02,1)
                for z in [1.173,2.081,2.935]:screw(.111,s*.765,z,.012)
        billboard(0,2.099,1.309,1.877,.13,5,True)
        for z in [1.139,3.051]:sill(0,0,z,.153,1.337,.039,5)
    if i==18:
        box(0,0,.259,.739,1.1,.518,10,.022)
        billboard(0,1.944,.62,2.812,.104,7,True)
        sill(0,0,.52,.717,1.08,.044,8)
        for s in [-1,1]:post(0,.307*s,.526,2.822,.122,.014,6)
        if not k:
            for j in range(3):
                for l in range(4):
                    stone(cut((l-1.5)*.27,.082+j*.161,.265,.154,.207),.343,.382,rng.choice([10,8,10]))

def outdoor(i):
    if i==19:
        box(0,0,.33,.978,1.77,.66,10,.012)
        if k==2:box(0,0,.68,D,W,.14,8);return
        for sign in [-1,1]:
            for j in range(3 if not k else 1):
                for axis in (0,1):
                    length=1.824 if not axis else 1.004
                    count=(6 if not axis else 3) if not k else (5 if not axis else 3)
                    cuts=np.cumsum([0]+[rng.uniform(.49,1.56) for q in range(count)])
                    cuts=length*(cuts/cuts[-1]-.5)
                    for a,bp in zip(cuts,cuts[1:]):
                        mid=(a+bp)/2
                        c=rng.choice([8,10,8,10,9])
                        if k:
                            if axis:box(mid,sign*.893,.328,bp-a-.008,.034,.609,c)
                            else:box(sign*.501,mid,.328,.04,bp-a-.008,.607,c)
                            continue
                        start=len(V)
                        poly=cut(mid,.107+j*.212,bp-a-.009,.207,.181)
                        stone(poly,.478,rng.uniform(.511,.523),c,0)
                        for m in range(start,len(V)):
                            x,y,z=V[m]
                            V[m]=(x*sign,y*sign,z) if not axis else (-sign*y,sign*(x+.402),z)
            n=3 if not k else 2
            for j in range(n):sill(.446*sign,(j+.5-n/2)*1.85/n,.687,.158,1.85/n-.003,.126,8,.014)
            box(0,.852*sign,.687,.735,.146,.126,8,.014)
        box(0,0,.643,.751,1.58,.073,11)
    if i==20:
        if k==2:
            box(-.41,0,.8,.168,4.2,1.6,3)
            box(.154,0,.278,.682,4.14,.556,10)
            box(-.214,-1.876,.753,.256,.269,1.51,2)
            rect(.497,0,.538,4.12,.04,2);return
        n=22 if not k else 16
        for j in range(n):
            width=W/n
            h=1.6 if j==n-2 else rng.uniform(1.389,1.599)
            x=rng.uniform(-.467,-.442)
            post(x,(j+.5)*width-b,.038,h-.038,.071,width-.009,2+j%2,.009)
            if not k:
                for z in [.54,1.242]:screw(x+.037,(j+.5)*width-b,z,.012)
        for z in [.407,1.278]:sill(-.486,0,z,.063,4.146,.126,3)
        for sign in [-1,1]:
            y=sign*1.973
            post(-.284,y,.0,1.496,.242,.235,2,.014)
            box(.141,sign*2.013,.301,.71,.123,.588,10,.021)
            if not k:
                plank((-.336,y,1.213),(.383,y,.136),.081,.077,3,up=(0,1,0))
                for z in [.651,.811,.974]:
                    plank((-.211,y,z),(.216,y,z),.055,.046,2)
        for x in [-.186,.456]:
            sill(x,0,.328,.095,3.994,.483,10,.018)
            sill(x,0,.584,.112,4.08,.061,2,.018)
        sill(.129,0,.068,.705,4.168,.136,10)
        plane([(-.146,-1.962,.481),(.413,-1.962,.481),(.413,1.962,.481),(-.146,1.962,.481)],15)
        if not k:
            for y in [-1.868,0,1.868]:
                box(.499,y,.331,.033,.059,.521,6)
                screw(.519,y,.491,.014)
            for x in [-.197,.456]:sill(x,0,.543,.121,4.01,.026,6)
    if i==21:
        for x,z,d,n in [(0,.77,.801,3),(-.775,.441,.35,2),(.775,.441,.35,2)]:
            if k==2:
                plane([(x-d/2,-.9,z),(x+d/2,-.9,z),(x+d/2,.9,z),(x-d/2,.9,z)],2)
                for y in [-.617,.617]:plane([(x-d*.416,y,0),(x+d*.416,y,0),(x+d*.416,y,z),(x-d*.416,y,z)],3)
                rect(x+d/2,0,z-.045,1.8,.09,2)
                continue
            for j in range(n):sill(x+d*((j+.5)/n-.5),0,z-.048,d/n-.009,1.8,.096,2,.01)
            for y in [-.622,.622]:
                box(x,y,(z-.095)/2,d*.81,.187,z-.095,3,.011)
                if not k:
                    box(x,y,z-.131,d*.96,.217,.078,2,.007)
                    for j in range(n):vertical(x+d*((j+.5)/n-.5),y,[(z,.012),(z+.002,.011)],6,6)
    if i==22:
        if k==2:
            box(0,0,.381,.47,1.8,.138,2)
            for y in [-.55,.55]:
                for sign in [-1,1]:rect(.21*sign,y,.172,.34,.344,3)
            return
        sill(0,0,.382,.469,1.8,.136,2,.026)
        for y in [-.557,.557]:
            lathe((-.229,y,.156),(1,0,0),[(0,.145),(.018,.158),(.039,.167),(.407,.167),(.437,.159),(.455,.145)] if not k else [(0,.163),(.455,.163)],choice(18,9,4),[2,3,3,3,2])
            if not k:
                for x in [-.168,.168]:vertical(x,y,[(.45,.013),(.452,.012)],6,6)
                rod((.225,y,.156),(.228,y,.156),.118,16,2)
    if i==23:
        if k==2:
            box(.058,0,.413,.493,1.8,.084,2)
            for y in [-.628,.628]:
                plane([(-.165,y,0),(.239,y,0),(.239,y,.414),(-.165,y,.414)],3)
                rect(-.305,y,.592,.097,.516,3)
            rect(-.30,0,.76,1.8,.18,2);return
        for j in range(2):sill(.042+j*.232-.116,0,.417,.224,1.8,.084,2,.011)
        sill(-.263,0,.76,.087,1.799,.18,2,.016)
        for y in [-.624,.624]:
            box(.04,y,.187,.404,.17,.374,3,.013)
            plank((-.179,y,.168),(-.268,y,.836),.115,.083,3,up=(0,1,0))
            if not k:
                screw(-.217,y,.751,.014)
                for x in [-.082,.153]:vertical(x,y,[(.459,.012),(.461,.01)],7,6)
                box(.034,y,.34,.462,.184,.073,2,.008)
    if i==24:
        if k==2:
            vertical(.018,0,[(.204,.167),(.85,.225),(1.10,.137)],5,[12,5])
            rect(-.219,0,.372,.059,.744,5);return
        vertical(-.182,0,[(0,.039),(.854,.039)],choice(10,6,4),5)
        start=len(V)
        P=[(.176,.099),(.193,.157),(.235,.184),(.328,.198),(.714,.219),(.796,.223),(.801,.225),(.834,.225),(.849,.207),(.89,.209),(.967,.195),(1.044,.156),(1.083,.095),(1.10,.048)] if not k else [(.176,.157),(.25,.189),(.796,.225),(.871,.225),(1.048,.136),(1.10,.059)]
        f0,u0=len(F),len(UV)
        lathe((.038,0,0),(0,0,1),P,choice(20,10,4),[12]*(6 if not k else 2)+[5]*10)
        for j in range(start,len(V)):
            x,y,z=V[j];V[j]=(.038+(x-.038)*.84,y,z)
        if not k:
            for z in [.324,.727]:box(-.144,0,z,.117,.102,.056,5)
        n,a,b2,r=(20,9,11,3) if not k else (10,3,4,1)
        for t in sorted([l*n+j%n for l in range(a,b2) for j in range(-r,r)],reverse=True):
            del F[f0+t],SM[f0+t],UV[u0+4*t:u0+4*t+4]
        ring=[start+l*n+j%n for l,j in ([(a,j) for j in range(-r,r)]+[(l,r) for l in range(a,b2)]+[(b2,j) for j in range(r,-r,-1)]+[(l,-r) for l in range(b2,a,-1)])]
        back=[add((.04,V[v][1],V[v][2])) for v in ring]
        band(ring,back,5)
        face(back,11)
        display('Plaquette',.221,0,.581,.121,.189)
    if i==25:
        if k==2:
            box(0,0,.902,1.03,W,1.804,13)
            box(0,0,1.916,.594,W,.268,13)
            rect(.516,0,1.593,1,.348,5);return
        for x in [-.409,.406]:
            for y in [-.474,.474]:box(x,y,.06,.113,.095,.12,6)
        P=[(-.515,.102),(.515,.102),(.515,1.817),(.244,2.05),(-.255,2.05),(-.515,1.821)]
        start=len(V)
        extrusion(P,-.56,.56,13)
        for j in range(start,len(V)):
            x,y,z=V[j];V[j]=(y,-x,z)
        box(.525,0,.771,.032,1.013,1.254,13,.012)
        for y in [-.251,.251]:
            box(.531,y,1.605,.039,.488,.357,5)
            if not k:
                plank((.574,y,1.433),(.541,y,1.61),.451,.027,13,up=(0,1,0))
                sill(.564,y,1.612,.042,.417,.023,6)
            display('Étiquette '+('G' if y>0 else 'D'),.543,y,1.19,.385,.328)
        display('Consignes',.544,0,.688,.622,.589)
        if not k:
            loopframe(.54,0,.759,.044,1.062,1.306,.027,13)
            loopframe(.566,0,1.603,.044,1.065,.431,.047,13)
            box(.571,0,1.597,.042,.034,.368,13)
            screw(.56,-.429,.791,.028)
            box(.558,-.429,.797,.027,.077,.137,6)
            for z in [.314,1.23]:vertical(.563,.495,[(z,.021),(z+.096,.021)],8,6)
    if i>25:large(i)

def large(i):
    if i==26:
        if k==2:
            box(0,0,.92,D,W,1.76,3);box(0,0,.053,1.09,1.667,.106,6)
            rect(.628,0,1.54,1.85,.32,5);rect(.633,0,.95,.313,1.692,4);return
        box(0,0,.911,1.111,1.805,1.601,5)
        for s in [-1,1]:
            for y in [-.928,.928]:box(s*.589,y,.935,.069,.081,1.73,6)
            for z in [.106,1.763]:sill(.584*s,0,z,.075,1.951,.074,6)
            if not k:
                for z in [.106,1.763]:box(0,.928*s,z,1.15,.082,.071,6)
                for j in range(10):box(0,.933*s,.221+j*.154,1.121,.056,.148,2 if j not in (2,7) else 3,0)
                for j in range(8):sill(.581,0,.216+j*.151,.044,1.837,.144,2 if j not in (2,7) else 3)
                for y in [-.526,.526]:box(.573,y,1.531,.037,.684,.314,5)
            else:box(.579,0,.751,.05,1.83,1.19,2)
            box(0,.691*s,.043,1.12,.141,.086,6)
        box(.614,0,.939,.035,.337,1.647,4)
        display('Bandeau',.633,0,.938,.308,1.604)
        if not k:
            for y in [-.197,.197]:box(.612,y,.925,.055,.048,1.66,6)
            for y in [-.135,.135]:
                for z in [.177,1.671]:screw(.634,y,z,.012)
    if i==27:
        box(0,0,1.229,2.952,5.931,2.458,1,.021)
        A=[(-1.85,-3.35,2.579),(1.85,-3.35,2.579),(1.85,3.35,2.579),(-1.85,3.35,2.579)]
        P=[(0,-1.55,3.393),(0,1.55,3.393)]
        for j in range(4):
            q=(j+1)%4
            plane([A[j],A[q]]+([P[j//2]] if j%2==0 else P[::1 if j==3 else -1]),6)
            plane([A[j],(*A[j][:2],2.467),(*A[q][:2],2.467),A[q]],6)
        plane([(x,y,2.467) for x,y,z in A[::-1]],1)
        if k!=2:
            box(0,0,2.347,3.43,6.51,.254,0)
            for s in [-1,1]:
                for y in [-2.929,2.929]:box(s*1.468,y,1.132,.134,.139,2.264,1)
                sill(s*1.807,0,2.409,.08,6.628,.186,1)
                if not k:
                    for j in range(15):
                        box(0,s*2.965,.083+j*.144,2.961,.074,.098,1)
                        sill(s*1.487,0,.083+j*.144,.072,5.918,.102,1)
                    for j in range(19):
                        y=(j-9)*.349
                        f=min(1.,(3.35-abs(y))/1.8)
                        plank((s*1.849,y,2.59),(s*1.85*(1-f),y,2.59+.81*f),.026,.036,6,e=0,up=(0,1,0))
                    for j in range(7):
                        x=(j-3)*.455;f=1-abs(x)/1.85
                        plank((x,s*3.35,2.59),(x,s*(3.35-1.8*f),2.59+.81*f),.029,.025,6,e=0,up=(1,0,0))
        for y in [-2.181,-1.051,.105,2.15]:
            if k==2:rect(1.511,y,1.044,.98,2.088,6);continue
            box(1.541,y,1.042,.057,1.041,2.084,5)
            box(1.584,y,1.007,.043,.909,2.013,6)
            if not k:
                loopframe(1.591,y,1.041,.071,1.074,2.085,.062,1)
                box(1.618,y-.327,1.025,.036,.078,.164,5)
                sill(1.652,y-.282,1.041,.05,.146,.035,6)
        if k!=2:box(1.571,1.062,1.154,.071,.621,1.824,6)
        display('Panneau',1.609,1.062,1.162,.568,1.659)
    if i==28:
        for s in [-1,1]:
            zbar(0,1.286*s,0,H,.328,.193,4,flat=k==2)
            if k!=2:
                box(.003,s*1.117,2.191,.191,.021,1.858,14)
                if not k:
                    for y in [1.166,1.384]:
                        for z in [.135,3.412]:screw(.098,y*s,z,.016)
        if k==2:
            rect(.074,0,.62,2.252,1.24,4)
            rect(.074,0,3.324,2.252,.452,4)
            plane([(-.095,-b,0),(.099,-b,0),(.099,-b,H),(-.095,-b,H)],4)
        else:
            sill(0,0,.624,.19,2.251,1.248,4)
            sill(0,0,3.326,.19,2.251,.448,4)
            sill(0,0,3.103,.195,2.229,.029,14)
        display('Bandeau',.098,0,3.331,2.838,.384)
        angle=47
        if k!=2:
            plank((.1,0,1.289),(.383,0,1.025),2.289,.063,6,up=(0,1,0))
            if not k:
                for y in [-1.054,0,1.054]:plank((.076,y,.847),(.327,y,1.04),.054,.058,6,up=(0,1,0))
        display('Pupitre',.267,0,1.186,2.261,.38,angle)
        a=math.radians(8.7)
        for j,(x,y,z) in enumerate(V):V[j]=(x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a))
    if i==29:
        if k==2:
            box(0,0,1.019,D,W,1.762,7)
            for y in [-.59,.59]:rect(0,y,.07,.061,.14,6)
            return
        box(0,0,1.046,.029,1.23,1.642,7)
        for y in [-.618,.618]:
            box(0,y,.945,.064,.064,1.89,6)
            if not k:
                for z in [.292,.955,1.736]:screw(.033,y,z,.011)
                box(0,y,.017,.089,.064,.034,6)
        for z in [.208,1.869]:sill(0,0,z,.061,1.244,.062,6)
