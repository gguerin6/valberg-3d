import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names='barriere_bois conteneur_grand conteneur_petit colonne_tri jardiniere_bois bac_lavande tronc_creuse corbeille_bois panneau_info mat_directionnel poteau_incendie boite_lettres table_pique_nique abribus_bois'.split()
services={1,2,3,10,11}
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
        if idx in (1,2) and code(i)==GREY:
            for j in range(n):
                q=(j+1)%n;u=(j%3+.025)/3;v=u+.315
                face([rows[i][j],rows[i][q],rows[i+1][q],rows[i+1][j]],GREY,[(0,u),(0,v),(1,v),(1,u)])
            continue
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

def level(a,b,c):return [a,b,c][k]
def wood(c):return c in ((GREY,) if idx in services else range(6))
def board(a,b,width,depth,c,up=None,bevel=.004,bolts=False,flat=False):
    # Cross section perpendicular to the actual grain, including sloping rafters
    a,b=Vec(a),Vec(b);d=(b-a).normalized();length=(b-a).length
    u=Vec(up) if up else Vec((1,0,0) if abs(d.z)>.9 else (0,0,1))
    v=d.cross(u).normalized();u=v.cross(d)
    w=width/2;h=depth/2
    slot=rng.randrange(3)
    def tex(j):
        if not wood(c):return [(0,0),(0,1),(1,1),(1,0)]
        t=(slot+j)%3
        span=max(.19,min(1,length/(width if j%2==0 else depth)/14))
        left=rng.uniform(0,1-span)
        if bolts:left=0;span=1
        lo=(t+.055)/3;hi=(t+.945)/3
        x,y=left,left+span
        if rng.random()<.5:x,y=y,x
        if rng.random()<.5:lo,hi=hi,lo
        return [(x,lo),(x,hi),(y,hi),(y,lo)]
    if flat:
        face([add(q+u*t) for q,t in [(a,-w),(a,w),(b,w),(b,-w)]],c,tex(0));return
    e=min(bevel,w*.41,h*.41) if k==0 else 0
    cross=[(-w+e,-h),(w-e,-h),(w,-h+e),(w,h-e),(w-e,h),(-w+e,h),(-w,h-e),(-w,-h+e)] if e else [(-w,-h),(w,-h),(w,h),(-w,h)]
    rows=[]
    for q,r in ([(a,.51),(a+d*e,0),(b-d*e,0),(b,.51)] if e else [(a,0),(b,0)]):
        row=[add(q+u*x*(1-r*e/w)+v*y*(1-r*e/h)) for x,y in cross]
        if rows:
            for j in range(len(row)):
                l=(j+1)%len(row)
                uv=tex(j//2 if e else j)
                if e and len(rows)!=2:uv=[(.22,.2),(.22,.31),(.23,.31),(.23,.2)]
                face([rows[-1][j],rows[-1][l],row[l],row[j]],c,uv)
        rows.append(row)
    for row,sign in [(rows[0],-1),(rows[-1],1)]:
        face(row[::sign],END if wood(c) else c,[(.5+x*.43/w,.5+y*.43/h) for x,y in cross[::sign]])
def rail(x,z,l,h,t,c,y=0,**kw):board((x,y-l/2,z),(x,y+l/2,z),h,t,c,**kw)
def post(x,y,z0,z1,a,b,c,**kw):board((x,y,z0),(x,y,z1),a,b,c,(0,1,0),**kw)
def slab(p,d,c,e=.008):block(p,d,c,e if k==0 else 0)
def log(a,b,r,c,n):
    d=Vec(b)-Vec(a);u,v,w=basis(d);a=Vec(a)
    for i,(l,R) in enumerate([(0,r*.93),(.012,r),(d.length-.012,r),(d.length,r*.93)] if k==0 else [(0,r),(d.length,r)]):
        row=[add(a+l*w+R*(u*cos(j*2*pi/n)+v*sin(j*2*pi/n))) for j in range(n)]
        if i:
            for j in range(n):
                q=(j+1)%n;t=j/n;hi=(j+1)/n
                face([prev[j],prev[q],row[q],row[j]],c,[(lo,t),(lo,hi),(l/d.length,hi),(l/d.length,t)],True)
        else:face(row[::-1],END)
        prev=row;lo=l/d.length
    face(row,END)
def torus(p,axis,R,r,n=14,m=6,c=STEEL):
    u,v,w=basis(axis);a=Vec(p);rows=[]
    for j in range(n):
        d=u*cos(j*2*pi/n)+v*sin(j*2*pi/n)
        rows.append([add(a+d*(R+r*cos(i*2*pi/m))+w*r*sin(i*2*pi/m)) for i in range(m)])
    for i in range(n):band(rows[(i+1)%n],rows[i],c,True,i/n,(i+1)/n)
def barrier():
    for s in (-1,1):log((-.39,s*1.155,.095),(.39,s*1.155,.095),.095,HONEY,level(16,8,4))
    for y in (-1.267,0,1.267):
        post(0,y,.145,1.015,.113,.11,HONEY,flat=k==2)
        if not k:
            post(0,y,.183,.24,.122,.119,IRON)
            rail(.063,.953,.084,.085,.012,IRON,y)
    rail(-.013 if k==2 else 0,1.016,2.66,.068,.162,HONEY,flat=k==2)
    for z in (.271,.837):rail(-.032,z,2.59,.094,.052,BROWN,flat=k==2)
    for i in range(18):
        y=(i%9-4)*.125+(-.632 if i<9 else .632)
        post(.025,y,.215+rng.uniform(-.003,.003),.936+rng.uniform(-.005,.005),.052 if i%2==0 else .094,.047,HONEY if i%2==0 else PALE,bolts=True,flat=k==2)
def binbody():
    R,h=(1.09,1.45) if idx==1 else (.75,1.35)
    z=h-.42; n=level(36,20,8)
    if k==2:
        vertical(0,0,[(0,R*.96),(z,R),(z+.21,R*.64),(h,.09)],8,[GREY,LID,LID]);return
    vertical(0,0,[(0,R-.061),(.07,R-.04),(z,R-.045)],n,BLACK)
    count=48 if idx==1 else 36
    if not k:
        for i in range(count):
            t=2*pi*i/count;rr=R-.036+rng.uniform(-.0018,.0018)
            a=pi/count;w=rr*math.tan(a)-.003
            rows=[]
            for zz in (.046,z-.02):
                row=[add(((rr+x)*cos(t)-y*sin(t),(rr+x)*sin(t)+y*cos(t),zz)) for x,y in [(-.019,-w),(.012,-w),(.018,-w+.006),(.018,w-.006),(.012,w),(-.019,w)]]
                rows.append(row)
            face(rows[0][::-1],END);face(rows[1],END)
            l=rng.uniform(.01,.41);b=(i%3+.06)/3
            for j in range(6):
                q=(j+1)%6;u=b if j==2 else .01
                face([rows[0][j],rows[0][q],rows[1][q],rows[1][j]],GREY,[(l,u),(l,u+.29),(l+.58,u+.29),(l+.58,u)])
    else:vertical(0,0,[(.045,R-.021),(z,R-.021)],n,GREY)
    for zz,c in [(.016,IRON),(z-.075,STEEL)]:
        vertical(0,0,[(zz,R),(zz+.053,R)],n if not k else 20,c)
    vertical(0,0,[(z-.022,R-.042),(z,R),(z+.061,R),(z+.083,R-.024),(z+.105,R*.91),(z+.187,R*.72),(z+.234,R*.43),(z+.245,.109)] if not k else [(z-.02,R),(z+.071,R),(z+.211,R*.54),(z+.245,.109)],n,LID)
    vertical(0,0,[(z+.242,.111),(z+.268,.111),(z+.283,.052)],level(14,6,4),IRON)
    torus((0,0,h-.078),(0,1,0),.061,.017,level(12,6,5),level(6,4,3))
    if not k:
        for sign in (-1,1):
            rod((.29*R,.19*sign,z+.27),(.29*R,.32*sign,z+.27),.029,10,STEEL)
        for sign in (-1,1):
            rod((.684*R,.102*sign,z+.196),(.69*R,.102*sign,z+.252),.016,6,BLACK)
        rod((.69*R,-.113,z+.252),(.69*R,.113,z+.252),.017,8,BLACK)
def hatch():
    R,h=(1.09,1.45) if idx==1 else (.75,1.35)
    z=h-.42
    start=len(V)
    if k==2:slab((R*.56,0,z+.221),(R*.52,.53,.056),TINT)
    else:
        slab((R*.534,0,z+.208),(R*.53,.61,.056),TINT,.069)
        if not k:slab((R*.535,0,z+.239),(R*.44,.529,.018),TINT,.056)
    for i in range(start,len(V)):
        x,y,a=V[i];V[i]=(x,y,a-.245*(x-R*.54))
def make(i,lev):
    global V,F,UV,SM,rng,idx,k
    idx=i;k=lev;rng=random.Random(840+i);data={}
    for part in ([names[i],'teinte'] if i in (1,2,3) else [names[i]]):
        V=[];F=[];UV=[];SM=[]
        if part=='teinte':hatch() if i!=3 else flap()
        elif i==0:barrier()
        elif i in (1,2):binbody()
        else:others()
        data[part]=(V,F,UV,SM)
    targets=[(.78,2.66,1.05),(2.18,2.18,1.45),(1.5,1.5,1.35),(1.42,1.64,1.85),(.95,1.71,.66),(.70,1.77,.52),(.6,1.9,.72),(.42,.42,1),(.768,2.10,2.4),(None,2.05,2.45),(.468,.516,.95),(.443,.54,1.6),(None,1.90,.76),(2.20,3.40,2.60)]
    pts=np.array([p for vs,*_ in data.values() for p in vs])
    scale=[d/r if d else 1 for d,r in zip(targets[i],np.ptp(pts,axis=0))]
    if i==12:scale[2]=1
    for vs,*_ in data.values():
        vs[:]=[(x*scale[0],y*scale[1],0 if z<.005 and i==12 else z*scale[2]) for x,y,z in vs]
    return data

def hull(prof,n,c,power=.5):
    for j,(z,x,y,a,b) in enumerate(prof):
        row=[]
        for i in range(n):
            t=2*pi*i/n
            row.append(add((x+a*math.copysign(abs(cos(t))**power,cos(t)),y+b*math.copysign(abs(sin(t))**power,sin(t)),z)))
        if j:band(old,row,c if isinstance(c,int) else c[j-1],True,(j-1)/(len(prof)-1),j/(len(prof)-1))
        else:face(row[::-1],c if isinstance(c,int) else c[0])
        old=row
    face(old,c if isinstance(c,int) else c[-1])
def column():
    profile=[(0,.66,.76),(.036,.706,.815),(.12,.71,.82),(.146,.694,.807),(.177,.708,.816),(.35,.707,.813),(.826,.686,.799),(1.11,.657,.77),(1.37,.594,.711),(1.52,.535,.647),(1.613,.463,.561),(1.658,.36,.465),(1.673,.168,.27)]
    inds=level(range(13),[0,2,4,6,8,9,10,12],[0,2,8,12])
    hull([(profile[i][0],0,0,*profile[i][1:]) for i in inds],level(36,16,8),[IRON if i<2 else SHELL for i in inds],.46)
    if k==2:
        vertical(0,0,[(1.67,.09),(1.85,.048)],3,IRON)
        return
    vertical(0,0,[(1.662,.141),(1.687,.143),(1.71,.075)],level(20,8,4),IRON)
    torus((0,0,1.77),(0,1,0),.062,.018,level(16,6,4),level(7,4,3))
    start=len(V)
    lathe((.586,0,1.249),(1,0,0),[(0,.263),(.05,.268),(.078,.254),(.08,.222),(.049,.201)] if not k else [(0,.26),(.075,.258),(.06,.206)],level(36,14,6),[IRON,STEEL,IRON,BLACK])
    if not k:
        lathe((.656,0,1.249),(1,0,0),[(0,.232),(.009,.232),(.009,.215),(0,.215)],32,BLACK,loop=True)
    for j in range(start,len(V)):
        x,y,z=V[j];V[j]=(x-.245*(z-1.249),y,z)
    if not k:
        for sign in (-1,1):
            slab((.01,sign*.801,.42),(.44,.03,.19),IRON,.014)
            for x in [-.127,.127]:slab((x,sign*.817,.418),(.118,.006,.112),BLACK)
def flap():
    start=len(V)
    lathe((.647,0,1.249),(1,0,0),[(0,.195),(.013,.19)],level(28,12,4),TINT)
    for j in range(start,len(V)):
        x,y,z=V[j];V[j]=(x-.245*(z-1.249),y,z)
    if k!=2:
        for z,a,b in [(.21,.709,.821),(1.003,.678,.792)]:
            if k:slab((a,0,z),(.014,.95,.056),TINT)
            else:hull([(z-.029,0,0,a,b),(z+.026,0,0,a,b)],32,TINT,.46)
def planter():
    grey=idx==4;A,B,h=(.475,.855,.66) if grey else (.35,.885,.52)
    if k==2:
        slab((0,0,(h-.04)*.5),(A*2,B*2,h-.04),GREY if grey else AGED)
        face([add((x,y,h-.0399)) for x,y in [(-A+.075,-B+.075),(A-.075,-B+.075),(A-.075,B-.075),(-A+.075,B-.075)]],SOIL)
        for x in [-1,1]:
            for y in [-1,1]:post(x*(A-.056),y*(B-.056),0,h,.11,.11,BROWN)
        return
    foot=.065 if grey else .042
    count=4 if grey else 3
    for s in (-1,1):
        for t in (-1,1):post(s*(A-.055),t*(B-.055),0,h,.11,.11,BROWN if grey else AGED,bevel=.008)
        for j in range(count):
            z=foot+(j+.5)*(h-foot)/count;hh=(h-foot)/count-.005
            if grey or j==1:
                rail(s*(A-.058),z,2*B-.216,hh,.066,GREY if grey else AGED,bolts=True)
            else:log((s*(A-.08),-B+.096,z),(s*(A-.08),B-.096,z),hh/2,BARK,level(14,6,4))
            board((-A+.107,s*(B-.062),z),(A-.107,s*(B-.062),z),hh,.064,GREY if grey else HONEY,bolts=True)
    slab((0,0,(h+.035)/2),(2*A-.18 if grey else 2*A-.29,2*B-.182,h-.115),SOIL)
    if not k:
        for s in (-1,1):
            board((-A+.03,s*(B-.24),.036),(A-.03,s*(B-.24),.036),.072,.125,BROWN)
            for t in (-1,1):
                for z in (.067,h-.082):
                    slab((s*(A-.054),t*(B-.055),z),(.111,.111,.029),IRON,.007)

def trunk():
    # Cross section of hewn trough with two solid end walls
    for s in (-1,1):
        log((-.3,s*.631,.12),(.3,s*.631,.12),.12,BROWN,level(16,8,4))
    if k==2:
        log((0,-.95,.49),(0,.95,.49),.23,BARK,8)
        return
    n=level(32,12,8)
    angles=np.linspace(2.07,2*pi+1.072,n)
    profile=[(.25*cos(t),.49+.25*sin(t)) for t in angles]
    profile+=[(.107,.72),(.096,.713),(.096,.595),(-.096,.595),(-.096,.713),(-.107,.72)]
    rows=[]
    for y in [-.95,-.939,-.873,.873,.939,.95]:
        row=[add((x*(.96 if abs(y)==.95 else 1),y,z)) for x,z in profile]
        if rows:
            for j in range(len(row)):
                q=(j+1)%len(row)
                face([row[j],row[q],rows[-1][q],rows[-1][j]],BARK if j<n-1 else AGED,[((y+.95)/1.9,j/len(row)),((y+.95)/1.9,(j+1)/len(row)),((old+.95)/1.9,(j+1)/len(row)),((old+.95)/1.9,j/len(row))],j<n-1)
        rows.append(row);old=y
    for sign,rr in [(-1,rows[0]),(1,rows[-1])]:
        face(rr[::-sign],END,[(.5+x*1.83,.5+(z-.49)*1.83) for x,z in profile[::(-sign)]])
        slab((0,sign*.91,.653),(.193,.079,.117),END,.007)
        old=None
        for t in angles:
            r1,r2=.244,.257
            rb=[add((r*cos(t),sign*.69+y,.49+r*sin(t))) for y,r in [(-.024,r1),(-.024,r2),(.024,r2),(.024,r1)]]
            if old:band(rb,old,IRON,True)
            else:face(rb,IRON)
            old=rb
        face(old[::-1],IRON)
    slab((0,0,.645),(.194,1.744,.07),SOIL)
def litter():
    if k==2:
        slab((0,0,.37),(.406,.406,.74),HONEY)
        for t in (-1,1):post(0,t*.186,.7,.98,.04,.05,IRON)
        slab((0,0,.98),(.42,.42,.04),IRON);return
    for t in (-1,1):
        post(0,t*.187,.02,.986,.039,.058,IRON)
        for q in range(5):
            f=(q-2)*.072
            post(.181*t,f,.065,.745,.067,.028,HONEY,bolts=True)
            if q!=2:post(f,.181*t,.065,.745,.027,.067,HONEY,bolts=True)
    for z in (.063,.733):
        for t in (-1,1):
            rail(t*.194,z,.4,.037,.014,IRON)
            board((-.186,t*.194,z),(.186,t*.194,z),.037,.014,IRON)
    slab((0,0,.029),(.355,.36,.058),BLACK)
    slab((0,0,.975),(.42,.42,.05),IRON,.036)
    if not k:slab((0,0,.951),(.396,.399,.018),STEEL,.03)
    hull([(0.1,0,0,.15,.15),(.687,0,0,.165,.165),(.743,0,0,.18,.18),(.756,0,0,.168,.168),(.712,0,0,.15,.15),(.45,0,0,.142,.142)],level(20,8,4),BLACK,.33)
def sign():
    for t in (-1,1):
        post(0,.874*t,.012 if k<2 else 0,2.185,.14,.14,BROWN)
        if k<2:post(0,.874*t,0,.21,.15,.152,IRON)
    slab((0,0,1.443),(.072,1.642,1.13),IVORY)
    if k!=2:
        for t in (-1,1):
            post(0,t*.773,.86,2.027,.073,.113,HONEY)
            rail(0,1.443+t*.567,1.572,.083,.119,HONEY,bolts=True)
        if not k:
            for t in (-1,1):
                board((0,.878*t,.568),(0,.556*t,.897),.09,.092,BROWN)
            rail(0,2.06,2.025,.067,.18,BROWN)
    for t in (-1,1):
        board((.359*t,0,2.117),(0,0,2.37),2.10,.049,ROOF,(0,1,0))
        if not k:
            rail(.357*t,2.101,2.093,.072,.054,AGED)
            for s in (-1,1):board((.347*t,s,2.082),(0,s,2.322),.076,.063,HONEY)
    if k<2:rail(0,2.373,2.1,.053,.08,IRON)
def arrows():
    post(0,0,.012 if k<2 else 0,2.43 if k<2 else 2.45,.136,.136,BROWN)
    if k<2:
        post(0,0,0,.262,.15,.15,IRON)
        post(0,0,2.39,2.45,.154,.154,STEEL)
    for i in range(6):
        sign=[1,-1,1,1,-1,-1][i];z=2.25-i*.188
        l=[.96,1.04,.84,1.01,.943,.862][i];h=.079
        outline=[(-.11,-h),(l-.112,-h),(l,0),(l-.112,h),(-.11,h)]
        if k==2:
            face([add((.083,y*sign,z+t)) for y,t in outline[::sign]],HONEY,[(.04+y*.7+.1,.17+t*1.6) for y,t in outline[::sign]]);continue
        color=[HONEY,AGED,BROWN][i%3]
        rows=[[add((x,y*sign,z+t)) for y,t in outline[::sign]] for x in [.066,.107]]
        band(rows[0],rows[1],color)
        for row,d in [(rows[0],-1),(rows[1],1)]:
            face(row[::d],color,[((y+.11)/1.17,(i%3+.5+t*5.5)/3) for y,t in outline[::(sign*d)]])
        if not k:
            for u in (-1,1):
                board((.086,-.108*sign,z+u*.077),(.086,(l-.113)*sign,z+u*.077),.009,.047,BROWN,bevel=.002)
            for q in [-.04,.04]:rod((.104,q,z),(.114,q,z),.011,8,STEEL)
def table():
    for x,z,w,num in [(0,.76,.775,6),(-.755,.46,.305,2),(.755,.46,.305,2)]:
        n=num if k<2 else 1
        for i in range(n):
            rail(x+w*((i+.5)/n-.5),z-.029,1.9,.058,w/n-(.008 if k<2 else 0),GREY,bolts=True)
    for s in [-1,1]:
        y=.655*s
        for t in [-1,1]:
            board((-.477*t,y+.045*t,.039),(.34*t,y+.045*t,.669),.098,.089,AGED,flat=k==2)
        board((-.89,y,.356),(.89,y,.356),.091,.089,BROWN)
        if k<2:board((-.37,y,.654),(.37,y,.654),.099,.19,BROWN)
        if not k:
            board((0,y,.344),(0,.188*s,.693),.079,.077,AGED)
            for x in [-.74,.74]:
                board((x,y,.318),(.47*(1 if x>0 else -1),y,.096),.061,.066,AGED)
    if not k:
        rail(0,.293,1.52,.083,.094,BROWN)
        for x in (-.29,.29):rail(x,.672,1.255,.062,.059,AGED)

def hydrant():
    if k==2:
        vertical(0,0,[(0,.21),(.092,.21),(.093,.12),(.813,.12),(.95,.053)],4,[CEMENT,CEMENT,RED,RED])
        rod((0,-.258,.614),(0,.258,.614),.075,6,RED);rod((.085,0,.61),(.258,0,.61),.077,5,RED);return
    n=level(24,12,6)
    vertical(0,0,[(0,.21),(.075,.21),(.09,.194)],n,CEMENT)
    prof=[(.088,.156),(.11,.166),(.14,.166),(.149,.142),(.177,.133),(.211,.125),(.312,.115),(.48,.115),(.518,.122),(.706,.124),(.747,.116),(.759,.141),(.784,.141),(.793,.122),(.811,.119),(.846,.101),(.868,.071),(.877,.043)]
    vertical(0,0,prof if not k else [prof[i] for i in [0,2,5,10,12,15,17]],n,RED)
    post(0,0,.874,.95,.056,.056,STEEL,bevel=.004)
    for d,sc in [((0,1,0),1),((0,-1,0),1),((1,0,0),1.16)]:
        prof=[(.075,.072*sc),(.135,.076*sc),(.15,.089*sc),(.17,.089*sc),(.176,.071*sc),(.192,.071*sc),(.196,.081*sc),(.217,.081*sc),(.226,.065*sc),(.232,.055*sc)]
        lathe((0,0,.61),d,prof if not k else [prof[i] for i in (0,2,4,7,9)],level(14,8,4),[RED,RED,RED,IRON,STEEL,RED,RED,RED,RED] if not k else [RED,IRON,RED,RED])
        lathe((0,0,.61),d,[(.227,.037),(.258,.037)],6,RED,False)
        if not k:
            for j in range(6):
                a=j*pi/3;u,v,_=basis(d)
                q=Vec((0,0,.61))+Vec(d)*.194+(.079*sc)*(cos(a)*u+sin(a)*v)
                rod(q,q+Vec(d)*.027,.007,4,RED)
def mailbox():
    if k==2:
        vertical(0,0,[(0,.128),(.09,.128),(.099,.054),(1.074,.054)],6,IRON)
        slab((0,0,1.323),(.399,.536,.554),YELLOW)
        slab((.222,0,1.442),(.046,.372,.04),BLACK);return
    vertical(0,0,[(0,.159),(.04,.159),(.062,.135)],level(18,8,4),CEMENT)
    vertical(0,0,[(.057,.115),(.078,.115),(.091,.078),(.145,.065),(.98,.061),(1.035,.112),(1.065,.112)],level(16,8,4),IRON)
    hull([(1.043,0,0,.157,.229),(1.062,0,0,.188,.258),(1.118,0,0,.193,.265),(1.426,0,0,.193,.265),(1.487,0,0,.201,.27),(1.513,0,0,.197,.266),(1.565,0,0,.139,.256),(1.594,0,0,.07,.23),(1.6,0,0,.023,.215)],level(32,12,6),YELLOW,.29)
    slab((.194,0,1.253),(.018,.445,.299),IRON,.014)
    slab((.204,0,1.254),(.015,.437,.29),YELLOW,.011)
    slab((.198,0,1.447),(.024,.394,.045),BLACK,.005)
    slab((.212,0,1.481),(.06,.434,.022),YELLOW)
    if not k:
        for t in [-1,1]:
            rod((.207,-.21,1.25+t*.106),(.207,-.21,1.29+t*.106),.013,10,STEEL)
            slab((.194,t*.245,1.28),(.018,.018,.33),YELLOW)
        lathe((.209,.162,1.255),(1,0,0),[(0,.022),(.01,.022),(.015,.017)],16,STEEL)
        slab((.225,.162,1.255),(.002,.003,.018),BLACK,.0004)
        rail(.215,1.386,.351,.015,.022,YELLOW)
        slab((0,0,1.043),(.342,.49,.038),IRON,.023)
def shelter():
    for s in (-1,1):
        for t in (-1,1):
            post(s*.73,t*1.33,.012 if k<2 else 0,2.09,.14,.14,BROWN)
            if k<2:post(s*.73,t*1.33,0,.205,.152,.152,IRON)
    n=level(13,10,1)
    for i in range(n):
        h=2.037/n;z=.066+h*(i+.5);color=AGED if i%4 else HONEY
        rail(-.747,z,2.535,h-.005,.053,color,bolts=True)
        for t in (-1,1):
            board((-.67,t*1.347,z),(.67,t*1.347,z),h-.005,.05,color,bolts=True)
    for t in (-1,1):
        board((0,t*1.687,2.02),(0,0,2.554),.079,2.2,ROOF)
        if k!=2:
            board((-1.1,t*1.676,1.974),(1.1,t*1.676,1.974),.106,.045,AGED)
            for x in [-.99,0,.99]:
                board((x,t*1.649,1.978),(x,0,2.492),.11,.104,HONEY)
            rail(t*.737,2.099,2.52,.138,.14,BROWN)
            board((t*.73,1.33,1.674),(t*.73,.933,2.103),.103,.104,BROWN)
            board((t*.73,-1.33,1.674),(t*.73,-.933,2.103),.103,.104,BROWN)
    if k<2:
        board((-1.1,0,2.557),(1.1,0,2.557),.084,.15,IRON)
        for t in (-1,1):
            post(-.673,t*.647,.075,2.075,.079,.079,BROWN)
            board((-.675,1.314*t,1.811),(.643,1.314*t,.295),.089,.065,BROWN)
    for t in (-1,1):
        post(-.409,.9*t,0,.417,.108,.107,BROWN)
        if k<2:board((-.665,.9*t,.37),(-.172,.9*t,.37),.089,.118,AGED)
    for i in range(3 if k!=2 else 1):
        rail(-.555+.149*i if k!=2 else -.406,.438,2.343,.052,.143 if k!=2 else .441,GREY,bolts=True)
    if k<2:
        for z in (.724,.882):rail(-.628,z,2.343,.147,.05,GREY,bolts=True)
    if not k:
        for j in range(6):
            w=(1.065-j*.177)*2
            rail(-.74,2.183+j*.056,w,.053,.05,AGED)
        for t in (-1,1):
            for j in range(6):
                x=-1.047+.415*j
                board((x,1.674*t,2.067),(x,0,2.595),.017,.028,ROOF,bevel=.003)
def others():
    [None,None,None,column,planter,planter,trunk,litter,sign,arrows,hydrant,mailbox,table,shelter][idx]()

