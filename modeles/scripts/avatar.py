import bpy,math,sys,json,struct
from math import sin,cos,pi,exp,sqrt
from mathutils import Vector as Vec,Matrix
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
names=['personnage_'+x for x in ('ski','moto','cross','rando')]
N=2048
D,B,G,T,S,H,O,U,W,L,FACE,E=range(12)
lip=12;iris=13
def tile(j):
    if j==FACE:return 1074,1074,1998,1998
    if j==E:j=9
    if j>=12:j-=0
    return (512*(j%4)+26,512*(j//4)+26,512*(j%4)+486,512*(j//4)+486)
def skeleton():
    bones={}
    def bone(name,p,q,parent=None):bones[name]=(Vec(p),Vec(q),parent)
    bone('hips',(0,0,.94),(0,0,1.08))
    bone('spine',(0,0,1.08),(0,0,1.27),'hips')
    bone('chest',(0,0,1.27),(0,0,1.495),'spine')
    bone('neck',(0,0,1.495),(.007,0,1.604),'chest')
    bone('head',(.007,0,1.604),(.007,0,1.78),'neck')
    for s,c in [(1,'.L'),(-1,'.R')]:
        def chain(keys,path,parent):
            for key,a,b in zip(keys.split(),path,path[1:]):
                bone(key+c,(a[0],s*a[1],a[2]),(b[0],s*b[1],b[2]),parent);parent=key+c
        chain('upper_arm forearm hand fingers fingertips',[(0,.192,1.448),(-.012,.362,1.181),(.048,.489,.965),(.064,.535,.875),(.069,.548,.831),(.072,.545,.793)],'chest')
        chain('thigh shin foot',[(0,.098,.94),(.021,.116,.525),(0,.135,.102),(.172,.135,.043)],'hips')
    return bones
bones=skeleton()
def mix(a,b,t):
    t=min(1.,max(0.,t));t=t*t*(3-2*t)
    return {a:1-t,b:t}
def put(p,b):
    V.append(tuple(map(float,p)));weights.append({b:1.} if type(b)==str else {c:w for c,w in b.items() if w>.000001});return len(V)-1
def face(ids,m,uv=None,sm=True):
    if uv is None:uv=[(.5+.47*cos(2*pi*i/len(ids)),.5+.47*sin(2*pi*i/len(ids))) for i in range(len(ids))]
    x,y,a,b=tile(m(0) if callable(m) else m)
    if m==lip:uv=[(u,.75+.24*v) for u,v in uv]
    UV.extend([(x+u*(a-x),y+v*(b-y)) for u,v in uv])
    F.append(list(ids));smooth.append(sm)
def join(a,b,m,lo=0,hi=1,closed=True,sm=True):
    n=len(a)
    for j in range(n if closed else n-1):
        q=(j+1)%n;u=j/n;v=(j+1)/n
        face([a[j],a[q],b[q],b[j]],m(j) if callable(m) else m,[(u,lo),(v,lo),(v,hi),(u,hi)],sm)
def signed(x,f):return math.copysign(abs(x)**f,x)
def loft(profile,n,m,b,power=1,warp=None,cap=True):
    # z, x, y, sagittal and lateral radii
    rows=[]
    for j,(z,x,y,r,w) in enumerate(profile):
        row=[]
        for i in range(n):
            t=2*pi*i/n
            p=Vec((x+r*signed(cos(t),power),y+w*signed(sin(t),power),z))
            if warp:p=warp(p,t,j)
            row.append(put(p,b(p) if callable(b) else b))
        if j:join(rows[-1],row,m(j-1) if callable(m) else m,(j-1)/(len(profile)-1),j/(len(profile)-1))
        rows.append(row)
    if cap:
        face(rows[0][::-1],m(0) if callable(m) else m,sm=False)
        face(rows[-1],m(len(rows)-2) if callable(m) else m,sm=False)
    return rows
def tube(path,r,n,m,b,cap=True):
    path=list(map(Vec,path));a=None
    for i,p in enumerate(path):
        d=(path[min(i+1,len(path)-1)]-path[max(0,i-1)]).normalized()
        if not i:x=Vec((1,0,0)) if abs(d.x)<.85 else Vec((0,1,0))
        y=d.cross(x).normalized();x=y.cross(d)
        rad=r[i] if isinstance(r,list) else r
        row=[put(p+rad*(cos(j*2*pi/n)*x+sin(j*2*pi/n)*y),b(p) if callable(b) else b) for j in range(n)]
        if i:join(a,row,m,(i-1)/len(path),i/len(path))
        elif cap:face(row[::-1],m,sm=False)
        a=row
    if cap:face(a,m,sm=False)
def oval(p,d,m,b,n=12,h=7,power=1):
    x,y,z=p;rx,ry,rz=d
    loft([(z+rz*sin(t),x,y,rx*cos(t),ry*cos(t)) for t in np.linspace(-1.48,1.48,h)],n,m,b,power)
def choice(*nums):return nums[k]
def sample(arr,mid,far):
    return arr if k==0 else [arr[i] for i in (mid if k==1 else far)]
def torso_w(p):
    z=p.z
    if z<1.17:return mix('hips','spine',(z-.983)/.184)
    return mix('spine','chest',(z-1.17)/.189)
def fold(p,t,seed,zones):
    if k==2:return p
    z=p.z
    side=1 if seed>0 else -1
    u=t*side
    def pleat(a,zc,tilt,length,width,depth):
        q=math.atan2(sin(u-a),cos(u-a))
        d=(z-zc-tilt*q+.015*q*q)/width
        return depth*gauss(q/length)*(gauss(d)-.76*gauss((d+.99)/.62))
    if seed==1:
        w=0
        for sign in (-1,1):
            w+=pleat(sign*1.6,1.103+.018*sign,-.092*sign,.88,.023,.013)
            w+=pleat(sign*1.3,1.058+.009*sign,-.047*sign,.75,.015,.009)
            w+=pleat(sign*1.14,1.325+.016*sign,.129*sign,.54,.021,.009)
            w+=pleat(sign*2.33,1.172+.031*sign,-.13*sign,.6,.022,.011)
        w+=pleat(.46,1.138,-.115,.58,.021,.007)+pleat(-.59,1.074,.042,.7,.018,.008)
        w+=pleat(-.68,1.215,.134,.64,.018,.011)+pleat(.89,1.259,-.17,.54,.021,.009)
        w+=pleat(-1.04,1.372,-.08,.64,.017,.011)+pleat(.81,1.39,.071,.54,.018,.009)
        w+=pleat(-2.2,1.11,.07,.82,.016,.009)+pleat(2.42,1.13,-.09,.73,.02,.012)
        w*=1.29 if hike or outfit==2 else 1.19
        w+=.0051*sin(13*t+4*sin(5*z))*gauss((z-1.24)/.222)
        p.z+=.009*cos(t*2+.6)*gauss((z-1.0)/.078)
    else:
        w=0
        for i,(a,l,v) in enumerate(zones):
            for j in range(5):
                phi=j*2.38+seed*.61+i*1.75
                w+=pleat(phi,a+l*(j-2)*.39,.049*sin(phi*4+side),.97,.016,v*1.39)
        if abs(seed)>1.5:
            w+=pleat(.2,1.157,.041,.86,.011,.009)+pleat(-.52,1.206,-.042,.7,.014,.011)
        else:
            w+=pleat(.65,.766,-.08,.72,.023,.008)+pleat(-.52,.829,.064,.83,.018,.009)
            w+=pleat(2.4,.51,-.059,.72,.013,.008)+pleat(3.13,.554,.061,.9,.016,.009)
        w+=.0027*sin(7*u+12*z+side)*sin(3*u-17*z)
    p.x+=w*cos(t);p.y+=w*sin(t)
    return p
def torso():
    # Close fitting base and garment hem
    vol=[.019,.008,.003,0][outfit]
    edge=[.958,1.006,1.008,.992][outfit]
    dark=outfit==1
    main=T
    profile=[(.0,.142,.209),(.008,.144,.209),(.024,.142,.208),(.047,.138,.198),(.074,.132,.188),(.105,.13,.184),(.14,.126,.179),(.184,.121,.176),(.238,.123,.179),(.296,.129,.19),(.334,.13,.193),(.38,.123,.202),(.417,.106,.219),(.442,.093,.216),(.461,.081,.187),(.48,.068,.126),(.495,.059,.079)]
    def morph(p,t,j):
        return fold(p,t,1,[(1.078,.084,.013),(1.205,.133,.006),(1.393,.05,.004)])
    if not k:
        profile=[tuple((a+b)*.5 for a,b in zip(q,w)) for q,w in zip(profile,profile[1:])]+profile;profile.sort()
    prof=sample([(edge+z*(1.512-edge)/.495,-.004+.009*sin(z*7),0,a+vol,b+vol) for z,a,b in profile],[0,2,4,6,8,10,12,13,14,15,16],[0,6,10,13,16])
    if k<2:prof=[(edge+.019,0,0,.115+vol,.169+vol)]+prof+[(1.497,0,0,.053,.064)]
    def colour(j):
        if j<2 and k<2:return B if not hike else T
        if prof[j][0]>1.392 and not hike:return D if not dark else B
        if hike:return T
        return lambda i: (B if dark else D) if abs(cos(2*pi*(i+.5)/n))<.38 else (U if outfit==2 and 1.197<prof[j][0]<1.249 else main)
    n=choice(54 if hike else 58,20,8)
    loft(prof,n,colour,torso_w,.91,morph)
    if k<2:
        h=[1.579,1.548,1.529,1.519][outfit]
        loft([(1.49,0,0,.073,.092),(1.505,0,0,.083,.086),(h-.006,.003,0,.078,.079),(h,.003,0,.075,.075),(h-.002,.003,0,.067,.067),(1.503,0,0,.064,.066)],choice(26,14),lambda j:main if j==1 else D,'chest')
    if not k:
        if not hike and outfit!=2:
            pts=[morph(Vec((x+r+.002,0,z)),0,0) for z,x,y,r,w in prof[1:-2] if z<1.477]
            tube(pts,.0045,6,B,torso_w)
            tube([pts[-1],(.086,0,1.511),(.082,0,h-.006)],.004,6,G,'chest')
            oval((.088,0,h-.03),(.004,.008,.017),O,'chest',8,5,.54)
            for s in (-1,1):
                for z1,z2,v in [(1.076,1.193,.114),(1.316,1.385,.081)]:
                    path=[]
                    for z,x,y,r,w in prof:
                        if z1-.006<=z<=z2+.012:
                            yy=v+(z-z1)*.201
                            path.append(morph(Vec((x+r*(1-(yy/w)**(2/.91))**(.91/2)+.004,s*yy,z)),s*math.asin((yy/w)**(1/.91)),0))
                    if len(path)>1:
                        tube(path,.004,6,B,torso_w)
                        oval(path[-1],(.008,.006,.012),O,torso_w,8,4)
        if outfit==0:
            loft([(1.393,-.115,0,.036,.105),(1.438,-.119,0,.066,.148),(1.505,-.104,0,.079,.153),(1.549,-.112,0,.053,.099),(1.52,-.105,0,.041,.087)],28,D,'chest')
    if outfit==0 and k:
        oval((-.124,0,1.467),(.064,.142,.077),D,'chest',choice(14,12,6),choice(7,6,4))
    loft([(1.474,0,0,.072,.064),(1.522,-.006,0,.064,.061),(1.562,-.012,0,.06,.055),(1.593,-.018,0,.056,.054),(1.646,-.013,0,.061,.055)],choice(20,12,6),S,lambda p:mix('neck','head',(p.z-1.551)/.072))
def legs(s,c):
    def w(p):
        z=p.z
        if z>.76:return mix('thigh'+c,'hips',(z-.862)/.127)
        if z<.22:return mix('foot'+c,'shin'+c,(z-.073)/.083)
        span=.119+.337*min(1,max(0,(.042-p.x)/.094))
        return mix('shin'+c,'thigh'+c,.5+(z-.525)/span)
    main=[D,U,B,B][outfit];extra=[.021,.009,.012,.014][outfit]
    arr=[(.103,0,.044),(.143,0,.042),(.179,-.004,.04),(.221,-.006,.039),(.254,-.009,.044),(.288,-.012,.05),(.335,-.013,.061),(.387,-.01,.066),(.423,-.002,.063),(.467,.008,.056),(.494,.016,.058),(.52,.021,.063),(.544,.016,.061),(.572,.01,.063),(.612,.003,.067),(.666,.001,.079),(.723,0,.088),(.791,-.003,.097),(.852,-.008,.103),(.895,-.009,.105),(.94,-.009,.105),(.989,-.009,.091),(1.021,-.009,.08)]
    if not k:
        arr=sorted(arr+[tuple((a+b)/2 for a,b in zip(q,t)) for q,t in zip(arr,arr[1:])])
    elif k==1:arr=[arr[i] for i in [0,2,4,6,7,9,10,11,12,13,15,17,18,19,20,22]]
    else:arr=[arr[i] for i in [0,1,2,4,6,7,10,11,13,17,20,22]]
    def y(z):return s*(.135-.043*(z-.102))
    def warp(p,t,j):
        interior=max(0,-cos(t))
        p.x+=.014*interior**1.45*gauss((p.z-.525)/.073)
        if hike and p.z<.588:return p
        q=p.copy()
        fold(p,t,1.3*s,[(.529,.087,.005),(.275,.094,.009),(.85,.094,.008)])
        return p.lerp(q,(.98*max(0,cos(t))**3+.87*interior)*gauss((p.z-.53)/.085))
    prof=[]
    for z,x,r in arr:
        if z<[.277,.16,.374,.121][outfit]:continue
        if hike and .58<z<.615:continue
        if hike and z<.609:ex=0
        else:ex=extra
        if z<[.336,.204,.419,.01][outfit]:ex=-.003
        a=r+ex
        b=min(.101,r*.87+ex)
        if z>.81:b+=.003
        if z>.96:b-=.014
        prof.append((z,x,y(z),a,b))
    if outfit==0 and k:prof.insert(0,(.298,-.011,y(.298),.059,.054))
    if hike:
        prof+=[(.584,.007,y(.584),.067,.059),(.586,.007,y(.586),.084,.078),(.601,.007,y(.601),.085,.08)]
        prof.sort()
    if not hike and k<2:
        z,x,u,a,b=prof[0];prof.insert(0,(z+.009,x,u,a-.009,b-.009))
    n=choice(22 if hike else 26,12,6)
    def col(j):
        z=prof[j][0]
        if hike:return S if z<.585 else D
        if .461<z<.599:return lambda i:B if cos((i+.5)*2*pi/n)>.34 else main
        if outfit==2 and .636<z<.851:return lambda i:O if sin((i+.5)*2*pi/n)*s>.52 else D
        return main
    loft(prof,n,col,w,.955,warp)
    if not k:
        if not hike:
            start=len(V)
            oval((.076+extra,s*.117,.53),(.017,.06,.073),D,w,16,10,.65)
            for ix in range(start,len(V)):
                x,y0,z=V[ix]
                V[ix]=(x-.022*((y0-s*.117)/.06)**2-.013*((z-.53)/.073)**2,y0,z)
        if outfit!=2:
            z=.715 if hike else .757
            oval((-.009,s*(.184+extra),z),(.065,.012,.066),main,w,12,8,.34)
            tube([(-.063,s*(.194+extra),z+.036),(.044,s*(.194+extra),z+.036)],.004,6,B,w)
    boot(s,c,w)
def boot(s,c,wt):
    y=s*.135;f='foot'+c
    h=[.327,.196,.409,.149][outfit]
    tech=outfit in [0,2]
    base=[W,D,W,L][outfit]
    arr=[(0,.063,.149,.061),(.013,.063,.15,.062),(.032,.063,.151,.062),(.039,.062,.148,.061),(.057,.062,.146,.06),(.075,.054,.14,.059),(.084,.038,.12,.057),(.099,.017,.09,.056),(.119,.003,.076,.056),(.136,0,.074,.058),(h-.023,-.002,.078 if tech else .065,.066 if tech else .056),(h,-.003,.077 if tech else .066,.066 if tech else .057)]
    arr=sample(arr,[0,2,3,5,7,9,10,11],[0,4,7,11])
    def warp(p,t,j):
        if j<len(arr)-2:p.z+=.017*max(0,cos(t))**4
        return p
    loft([(z,x,y,a,b) for z,x,a,b in arr],choice(20,12,6),lambda j:B if arr[j][0]<.032 else G if arr[j][0]<.039 else base,wt,.72,warp)
    if k<2:
        loft([(h-.024,-.003,y,.089 if tech else .071,.077 if tech else .062),(h+.004,-.003,y,.089 if tech else .071,.077 if tech else .062),(h+.004,-.003,y,.069 if tech else .058,.06 if tech else .052),(h-.012,-.003,y,.069 if tech else .058,.06 if tech else .052)],choice(16,10),B,wt)
        if hike:loft([(.14,0,y,.048,.045),(.208,-.006,y,.045,.04),(.215,-.006,y,.047,.042)],choice(18,9),D,wt)
    if not k:
        for i in range(8):
            x=-.051+i*.031
            oval((x,y,.011+.014*max(0,(x-.067)/.134)**4),(.011,.049,.011),B,f,8,4,.46)
        if tech:
            for z,x in [(.085,.136),(.117,.079),(.184,.077),(h-.063,.081)]:
                tube([(x-.043,y-.056,z-.006),(x+.003,y-.032,z),(x+.009,y+.023,z),(x-.039,y+.059,z-.008)],.011,8,D,wt)
                oval((x-.006,y+s*.031,z+.006),(.014,.019,.012),O,wt,8,5,.53)
            oval((0,y+s*.059,.115),(.026,.01,.026),G,wt)
        else:
            for j in range(5):
                x=.144-.018*j;z=.085+.011*j
                for d in (-1,1):tube([(x,y+d*.037,z-.014),(x-.009,y,z),(x-.017,y-d*.038,z-.004)],.0037,5,O if hike else G,f)
        if outfit==2:oval((.064,y,.283),(.025,.056,.107),D,wt,14,9,.73)
def arm(s,c):
    def w(p):
        if p.z<.895:return mix('hand'+c,'fingers'+c,(.895-p.z)/.031)
        if p.z>1.376:return mix('upper_arm'+c,'chest',(.232-s*p.y)/.108)
        if p.z<1.0:return mix('hand'+c,'forearm'+c,(p.z-.936)/.07)
        span=.136+.242*min(1,max(0,(p.x+.022)/.064))
        return mix('forearm'+c,'upper_arm'+c,.5+(p.z-1.181)/span)
    pts=[(.942,.054,.501,.032),(.951,.053,.498,.035),(.968,.048,.49,.034),(.99,.039,.477,.036),(1.034,.03,.45,.042),(1.079,.018,.424,.049),(1.121,.004,.398,.056),(1.151,-.005,.38,.054),(1.181,-.012,.362,.048),(1.209,-.009,.343,.05),(1.239,-.002,.325,.054),(1.278,.003,.302,.061),(1.322,.003,.276,.066),(1.362,.002,.25,.064),(1.404,.001,.222,.073),(1.443,0,.203,.074),(1.474,-.002,.19,.064),(1.49,-.003,.179,.048),(1.499,-.004,.166,.026)]
    if not k:pts=sorted(pts+[tuple((a+b)*.5 for a,b in zip(u,v)) for u,v in zip(pts,pts[1:])])
    elif k==1:pts=[pts[i] for i in [0,2,4,6,7,8,9,10,12,13,14,15,16,18]]
    else:pts=[pts[i] for i in [0,5,8,10,12,15,17]]
    n=choice(28 if hike else 26,12,5)
    arr=[]
    for z,x,y,r in pts:
        if hike and ((z<.986 and k!=2) or 1.24<z<1.269):continue
        ex=([.021,.014,.006,.009][outfit] if not hike or z>1.26 else 0)
        arr.append((z,x,s*y,r+ex,(r+ex)*(1.14-.245*gauss((z-.98)/.047) if hike else 1.14)))
    if hike:
        if k<2:arr.extend([(.866,.063,s*.534,.037,.007),(.873,.063,s*.534,.041,.013),(.883,.063,s*.532,.044,.018),(.894,.062,s*.526,.044,.019),(.908,.061,s*.517,.043,.021),(.923,.058,s*.509,.039,.022),(.941,.052,s*.501,.033,.023),(.959,.049,s*.493,.031,.024),(.976,.045,s*.485,.033,.029)])
        arr.extend([(1.246,0,s*.318,.057,.063),(1.248,0,s*.318,.069,.076),(1.26,0,s*.311,.07,.078)])
        arr.sort()
    elif k<2:
        z,x,y,a,b=arr[0];arr.insert(0,(z+.004,x,y,a-.01,b-.01))
    def warp(p,t,j):
        if hike and p.z<1.248:
            if k<2 and p.z<.978:
                u=(p.x-.063)/.043
                p.z+=gauss((p.z-.863)/.029)*(.011*max(0,-u)**2-.002*cos((p.x-.073)*300))
                p.y+=s*(.0017*cos(302*(p.x-.074))*gauss((p.z-.895)/.042)*max(0,s*sin(t))-.008*gauss((p.x-.083)/.017)*gauss((p.z-.918)/.026)*max(0,-s*sin(t))-.006*u*u*gauss((p.z-.885)/.043))
            return p
        p.x-=.008*max(0,cos(t))*gauss((p.z-1.18)/.067)
        return fold(p,t,2*s,[(1.18,.081,.006),(1.01,.058,.008),(1.358,.053,.005)])
    def col(j):
        z=arr[j][0]
        if hike:return S if z<1.247 else T
        if z<.99 or z>1.404:return B if outfit==1 else D
        if outfit==1:return B if 1.116<z<1.24 else T
        if 1.275<z<1.308:return O
        if outfit==2 and z<1.23:return U if z>1.075 else D
        return T
    if hike and not k:
        rootrow=loft(arr[2:],n,lambda j:col(j+2),w,1,warp,False)
        face(rootrow[-1],T)
        palm(s,c,rootrow)
        return
    loft(arr,n,col,w,1,warp)
    if not k and not hike:
        if outfit==1:oval((-.004,.284*s,1.395),(.073,.03,.075),D,w,16,10)
        if outfit==1:oval((-.056,.394*s,1.184),(.035,.035,.075),B,w)
        oval((.063,s*(.528 if outfit!=0 else .54),.974),(.019,.011,.012),B,w,8,4,.63)
    hand(s,c)
def hand(s,c):
    gl=not hike;mat=B if gl else S
    b='hand'+c
    def w(p):
        if p.z>.851:return mix(b,'fingers'+c,(.895-p.z)/.031)
        return mix('fingers'+c,'fingertips'+c,(.844-p.z)/.023)
    scale=1.09 if gl else 1
    prof=[(.87,.062,.534,.041,.016),(.883,.062,.532,.046,.021),(.902,.064,.523,.044,.023),(.927,.059,.509,.038,.023),(.95,.051,.496,.031,.02),(.976,.046,.484,.038,.029)]
    if k==2:
        loft([(.795,.067,.546*s,.026,.014),(.869,.06,.534*s,.048,.023),(.951,.054,.49*s,.034,.028)],5,mat,w)
        return
    if gl:loft([(z,x,y*s,a*scale,d*scale) for z,x,y,a,d in prof],choice(16,9),mat,w,.79)
    for i,(l,r) in enumerate([(.078,.0101),(.088,.0105),(.081,.0098),(.063,.0086)]):
        x=.094-i*.0206;z=.886+.005*(i==3)
        profile=[]
        def axis(t):
            return x+(1.3-i)*.0034*t+.004*t*t,.532-.002*(i-1)**2+.035*t-(.031+.005*i)*t**2.5
        for t,rr in ([(1,.28),(.985,.57),(.951,.79),(.91,.87),(.795,.92),(.736,.96),(.69,1),(.628,.92),(.52,.98),(.47,1.04),(.429,1.07),(.37,1),(.25,1.01),(.16,1.1),(.09,1.13),(0,.93)] if not k else [(1,.56),(.83,.93),(.48,1),(0,1.09)]):
            xx,y=axis(t)
            profile.append((z-l*t,xx,s*y,r*rr*scale,r*rr*scale*1.04))
        loft(profile,choice(12 if hike else 10,6),mat,w,.92)
        if not k and hike:
            prev=None
            for t,wd,rad in [(.787,.27,.937),(.808,.56,.931),(.88,.63,.903),(.932,.59,.854),(.956,.36,.778)]:
                xx,y=axis(t);row=[]
                for j in range(-3,4):
                    u=wd*j/3
                    row.append(put((xx+r*u,s*(y+r*(rad-.54*u*u)+.00052),z-l*t),w(Vec((0,0,z-l*t)))))
                if prev:
                    for m in range(6):face([prev[m],prev[m+1],row[m+1],row[m]][::s],lip)
                prev=row
        elif not k:oval((x,s*.552,z-.021),(.008,.003,.011),D,'fingers'+c,8,4)
    tube([(.065,.512*s,.932),(.074,.512*s,.921),(.086,.507*s,.91),(.103,.499*s,.901),(.11,.499*s,.89),(.115,.501*s,.879),(.117,.504*s,.87),(.118,.507*s,.862),(.118,.508*s,.858),(.118,.509*s,.856)],[.008,.015,.017,.015,.013,.012,.011,.0095,.007,.003],choice(14,6),mat,b)
    if gl and not k:
        oval((.063,.548*s,.902),(.038,.011,.023),D,b,14,7,.8)
        for i in range(4):oval((.095-i*.021,.555*s,.89),(.009,.005,.009),G,b,8,4)
        tube([(.013,.512*s,.958),(.055,.528*s,.958),(.084,.508*s,.958)],.009,8,O,b)
# millimetre cross-sections, front, rear and half breadth
skull=np.array([(1553,66,34,13),(1558,87,12,29),(1568,98,-12,44),(1579,99,-36,53),(1590,97,-53,60),(1600,101,-68,64),(1613,99,-78,67),(1626,97,-85,69),(1638,96,-91,72),(1651,96,-96,75),(1663,93,-99,75),(1674,92,-101,74),(1687,97,-102,74),(1701,95,-101,75),(1719,91,-97,75),(1736,81,-89,70),(1750,67,-78,61),(1764,48,-61,47),(1772,26,-43,32),(1776,5,-21,14)],float)
def section(z):
    i=max(0,min(len(skull)-2,int(np.searchsorted(skull[:,0],z)-1)))
    a,b=skull[i:i+2];t=(z-a[0])/(b[0]-a[0])
    c,d=skull[max(i-1,0)],skull[min(i+2,len(skull)-1)]
    m=(b-c)/(b[0]-c[0]);n=(d-a)/(d[0]-a[0])
    return (a+(b-a)*t*t*(3-2*t)+t*(1-t)*(b[0]-a[0])*((1-t)*m-t*n))[1:]
def gauss(x):return exp(-x*x)
def sculpt(y,z,base):
    a=abs(y)
    def g(b,c,d,e):return gauss((a-b)/d)*gauss((z-c)/e)
    line=1604+.75*(a/25)**2-.58*cos(y*.36)
    return (base+10*g(0,1650,10,26)+12*g(0,1632,12,10)+5*g(0,1641,10,14)+10*g(12,1628,6.6,6.1)-5*g(8,1624,4,3)
        +6*g(0,1625,4,6)+1.4*g(4,1616,2.4,6)-.9*g(0,1614,2,5)
        +4*g(28,1685,22,8)-7*g(32,1671,20,11)+6.2*g(44,1649,22,17)+2.7*g(52,1670,14,18)
        +3.5*g(35,1669,16,8)+1.9*g(33,1659,15,4)-1.4*g(31,1677,15,2)
        -3*g(50,1618,14,24)+5*g(0,1607,29,17)+4*g(0,1576,24,12)+3*g(42,1587,18,17)-1.1*g(0,1591,18,5)
        +3*g(7,line+3,17,3.8)+3.4*g(0,line-3,19,4.2)-1.2*g(0,line,21,1.3)-2*g(25,1604,6,5)
        -1.5*g(19+(1627-z)*.44,1617,3.6,15)+.85*sin(y*.048)*gauss((z-1640)/54))
def front(y,z):
    a,b,w=section(z)
    return sculpt(y,z,(a+b)*.5+(a-b)*.5*max(0,1-(y/w)**2)**.375)
def head():
    n=choice(84 if hike else 50,36,10)
    levels=sorted(set(list(skull[:,0])+list(range(1594,1698,2))+[1573,1584,1710,1727,1744])) if not k else list(skull[:,0]) if k==1 else [1555,1590,1640,1688,1726,1776]
    if hike and not k:levels=sorted(set(levels+list(range(1597,1613))))
    prev=None
    for z in levels:
        a,b,w=section(z);row=[]
        for j in range(n):
            t=(2*j/n-1)*pi
            t=t-.573*sin(t)
            y=w*sin(t);x=(a+b)*.5+(a-b)*.5*signed(cos(t),.75)
            if cos(t)>0:x=sculpt(y,z,x)
            f=max(0,min(1,(z-1690)/86));sweep=sin(pi*f)
            d=sweep*(3.3+max(0,cos(t))*(3.5+3*sin(3*t))+.63*sin(19*t+4*f))
            row.append(put(((x+d*cos(t))*.001,(y+d*sin(t))*.001,(z+4*f*f)*.001),'head'))
        if prev:join(prev,row,FACE,(z0-1550)/230,(z-1550)/230)
        else:face(row[::-1],S)
        prev=row;z0=z
    face(prev,H)
    if k==2:return
    def skinpt(y,z,delta):return ((front(y,z)+delta)*.001,y*.001,z*.001)
    for s in (-1,1):
        # pinna, scapha, antihelix and concha
        prev=None
        for j,(r,d) in enumerate([(1,70),(.96,78),(.84,84),(.73,84),(.64,80),(.51,81),(.35,80),(.19,76),(.06,75)]):
            row=[]
            for i in range(choice(20,6)):
                t=i*2*pi/choice(20,6)
                x=15*r*cos(t)*(1+.22*sin(t))-5*r*sin(t)
                row.append(put((x*.001,s*(d-.22*x+1.6*sin(t))*.001,1.649+.031*r*sin(t)),'head'))
            if prev:
                if s==1:join(row,prev,lip if j in (4,7,8) else S)
                else:join(prev,row,lip if j in (4,7,8) else S)
            prev=row
        face(row[::-1] if s==1 else row,lip)
        if not k:oval((.009,.081*s,1.645),(.004,.003,.006),S,'head',8,5)
        # One continuous optical surface with the iris registered in millimetres
        n=choice(24,7);prev=None
        for i in range(n+1):
            u=i*2/n-1;y=s*(31.7+14.1*u);z=1668.5+1.15*u+.31*s
            h=max(0,1-u*u)**.7;row=[];uv=[]
            for j,v in enumerate([-1,-.5,0,.5,1]):
                dz=v*(.23+h*((4.31-1.23*u) if v>0 else 3.39))
                x=.32+h*(3.26-1.57*v*v)
                row.append(put(skinpt(y,z+dz,x+.75*(front(y,z)-front(y,z+dz))),'head'))
                uv.append((.5+s*u*.477,.5+(z+dz-1669.35)/14))
            for upper in [False,True]:
                sign=1 if upper else -1
                zz=z+sign*(.23+h*((4.31-1.23*u) if upper else 3.39))
                for dist,depth in [(.66,.4+h*2.22),(1.74,.23+1.69*h),(3.9,.1+.49*h),(6.3,-.56)]:
                    p=put(skinpt(y,zz+sign*dist*(.35+.65*h),depth),'head')
                    if upper:row.append(p)
                    else:row.insert(0,p)
            if prev:
                for j in range(len(row)-1):
                    ids=[prev[j],row[j],row[j+1],prev[j+1]]
                    tex=None;mat=S
                    if 4<=j<8:
                        m=j-4;tex=[old[m],uv[m],uv[m+1],old[m+1]];mat=iris
                    elif j==8:mat=H
                    elif j==3 and abs(u)>.77:mat=lip
                    else:
                        mat=FACE;tex=[]
                        for ix in ids:
                            _,yy,zz=V[ix];zz*=1000
                            angle=math.asin(1000*yy/section(zz)[2])
                            beta=angle
                            for it in range(6):beta-=(beta-.573*sin(beta)-angle)/(1-.573*cos(beta))
                            tex.append((.5+beta/(2*pi),(zz-1550)/230))
                    face(ids[::s],mat,tex[::s] if tex else None)
            prev=row;old=uv
        if not k:
            oval(skinpt(s*8,1624,.6),(.0012,.0027,.00115),H,'head',9,5)
def visor(mask):
    n=choice(32,16,6)
    prev=None
    for j in range(choice(7,5,3)):
        v=j/(choice(7,5,3)-1)
        row=[]
        for i in range(n+1):
            t=(2*i/n-1)*(1.26 if mask else 1.36)
            z=(1.624 if mask else 1.596)+v*(.091 if mask else .128)
            z+=.018*gauss(t/.214)*(1-v)+.014*t*t*(1-v)-.007*t*t*v
            r=(.147 if mask else .161)+.011*sin(pi*v)
            row.append(put((-.003+r*cos(t),(.107+.005*sin(pi*v))*sin(t),z),'head'))
        if prev:
            for i in range(n):
                e=j==1 or j==choice(6,4,2) or i in [0,n-1]
                face([prev[i],prev[i+1],row[i+1],row[i]],D if e and k<2 else L,[(i/n,(j-1)/6),((i+1)/n,(j-1)/6),((i+1)/n,j/6),(i/n,j/6)])
        if not k and (j==0 or j==6):tube([V[p] for p in row],.005,7,B,'head')
        prev=row
    if mask:
        for s in (-1,1):
            path=[(.044,.103*s,1.668),(-.035,.112*s,1.67),(-.105,.075*s,1.67),(-.132,0,1.67)]
            if k!=2:
                rows=[[put((x,y,z+d),'head') for x,y,z in path] for d in (-.021,.021)]
                join(*rows,B,closed=False)
                if not k:tube(path,.004,6,O,'head')
def helmet():
    ski=outfit==0
    base=D if ski else W
    n=choice(40,20,10)
    rows=[]
    for j in range(choice(13,6,3)):
        f=j/(choice(13,6,3)-1);row=[]
        for i in range(n):
            t=i*2*pi/n
            a=1.661+.048*cos(t) if ski else 1.644+.073*cos(t)
            q=f*pi*.48
            x=-.009+.129*cos(t)*cos(q)
            y=.108*sin(t)*cos(q)
            z=a+(1.822-a)*sin(q)
            row.append(put((x,y,z),'head'))
        if rows:join(rows[-1],row,B if j==1 else base)
        rows.append(row)
    face(row,base)
    if k!=2:
        for s in (-1,1):
            oval((-.022,.088*s,1.639),(.064,.023,.069),B if ski else base,'head',choice(18,9),choice(10,6))
            if not k:
                tube([(.019,.094*s,1.649),(.026,.076*s,1.594),(.047,.048*s,1.559),(.054,0,1.552)],.008,8,D,'head')
                tube([(.074,.042*s,1.785),(.038,.049*s,1.8),(-.026,.051*s,1.802),(-.081,.047*s,1.784)],.008,8,B,'head')
                oval((.019,.107*s,1.659),(.019,.006,.019),G,'head')
    if not ski:
        rows=[]
        for z,rx,ry in [(1.533,.134,.093),(1.543,.154,.105),(1.583,.166,.11),(1.613,.151,.108)]:
            row=[]
            for i in range(n):
                t=i*2*pi/n
                row.append(put((.018+rx*cos(t),ry*sin(t),z+.043*max(0,-cos(t))+.026*sin(t)**2),'head'))
            if rows:join(rows[-1],row,B if len(rows)==1 else base)
            rows.append(row)
        if k<2:
            oval((.176,0,1.58),(.011,.046,.017),B,'head',16,6,.68)
            if not k:
                for z in [1.571,1.581,1.591]:tube([(.183,-.033,z),(.189,0,z),(.183,.033,z)],.0024,5,G,'head')
        if k<2:
            for side in (-1,1):
                tube([(-.111,.048*side,1.593),(-.084,.078*side,1.609),(-.038,.09*side,1.628)],.024,8,W,'head')
        if outfit==1:visor(False)
        else:
            loft([(1.713,.117,0,.104,.096),(1.721,.117,0,.103,.096),(1.728,.097,0,.086,.093)],choice(26,14,7),O,'head',.69,lambda p,t,j:Vec((p.x,p.y,p.z+.22*(p.x-.075)-.93*p.y*p.y)))
def pack():
    bag=[(1.021,-.177,0,.073,.102),(1.058,-.192,0,.102,.133),(1.164,-.201,0,.102,.136),(1.311,-.197,0,.095,.134),(1.438,-.178,0,.092,.13),(1.496,-.152,0,.081,.097),(1.509,-.149,0,.046,.063)]
    loft(sample(bag,list(range(7)),[0,2,4,6]),choice(24,16,8),lambda j:D if j==0 else U,'chest',.67)
    if k==2:
        oval((-.271,0,1.19),(.053,.108,.122),D,"chest",6,4);return
    oval((-.277,0,1.194),(.043,.115,.126),D,'chest',choice(20,10),choice(11,6),.61)
    for s in (-1,1):
        path=[(-.166,.072*s,1.452),(-.082,.103*s,1.501),(.012,.123*s,1.505),(.085,.123*s,1.442),(.125,.101*s,1.336),(.12,.124*s,1.235),(.097,.154*s,1.18),(.061,.19*s,1.149),(.005,.205*s,1.126),(-.061,.188*s,1.114),(-.115,.15*s,1.11),(-.16,.116*s,1.11)]
        tube(path,[.02,.024,.024,.024,.025,.023,.02,.017,.013,.012,.013,.014],choice(10,6),B,'chest')
        if not k:
            oval((.14,s*.113,1.282),(.009,.021,.022),D,'chest',10,6,.45)
            tube([(.148,s*.099,1.282),(.148,s*.127,1.282)],.0035,6,G,'chest')
        if not k:
            for z in (1.13,1.36):
                tube([(-.144,s*.136,z),(-.223,s*.147,z),(-.282,s*.121,z)],.009,6,B,'chest')
                oval((-.225,s*.15,z),(.018,.008,.015),O,'chest',10,5,.44)
            tube([(-.303,s*.063,1.104),(-.322,s*.075,1.192),(-.308,s*.07,1.269)],.005,6,O,'chest')
    if not k:tube([(.122,-.099,1.333),(.145,0,1.319),(.122,.099,1.333)],.009,8,D,'chest')
def body():
    torso()
    loft([(.847,0,0,.081,.101),(.873,-.009,0,.112,.159),(.921,-.012,0,.13,.188),(.986,-.005,0,.119,.172),(1.025,-.007,0,.111,.154)],choice(24,14,8),U if outfit==1 else D,'hips')
    for s,c in [(1,'.L'),(-1,'.R')]:legs(s,c);arm(s,c)
    head()
def make(name,level):
    global k,outfit,hike,V,F,UV,smooth,weights
    k=level;outfit=names.index(name);hike=outfit==3
    data={}
    for part,fn in [('corps',body),('sac',pack)] if hike else [('corps',body),('casque',helmet)]+([('masque',lambda:visor(True))] if outfit!=1 else []):
        V=[];F=[];UV=[];smooth=[];weights=[]
        fn()
        used=sorted(set(q for f in F for q in f))
        if len(used)!=len(V):
            remap={v:i for i,v in enumerate(used)}
            V=[V[i] for i in used];weights=[weights[i] for i in used]
            F=[[remap[v] for v in f] for f in F]
        data[part]=(V,F,UV,smooth,weights)
    return data
exec((root/'scripts'/'avatar_anatomie.py').read_text(encoding="utf-8-sig"))
if '--test' in sys.argv:
    for name in names:
        for lev in range(3):
            data=make(name,lev)
            stats={p:sum(len(f)-2 for f in obj[1]) for p,obj in data.items()}
            vs=np.concatenate([np.asarray(obj[0]) for obj in data.values()])
            print(name,lev,sum(stats.values()),stats,np.ptp(vs,axis=0).round(3),vs.min(0).round(3))
