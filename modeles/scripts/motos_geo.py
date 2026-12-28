import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
import random
names=['moto_cross','moto_trial']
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
parts='Chassis Steering Fork_Slider Wheel_Front Swingarm Wheel_Rear Shock'.split()
parent=[-1,0,1,2,0,4,0]
def settings(i):
    global T,front,rear,pivot,grip,peg,gear,rg,rr,axis,head,shock,pivots,seat,cl
    T=i==1
    front,rear,pivot,grip,peg,gear=[Vec(p) for p in ([(.665,0,.345),(-.650,0,.340),(-.165,0,.400),(.318,.385,1.108),(-.128,.176,.358),(-.103,.052,.406)] if T else [(.760,0,.350),(-.720,0,.340),(-.160,0,.422),(.295,.372,1.185),(-.115,.205,.400),(-.098,.062,.428)])]
    rg,rr,seat=(.026,.088,.66) if T else (.034,.122,.96)
    cl=gear.y
    axis=Vec((-.42 if T else -.489,0,1)).normalized()
    head=front-.033*X+axis*((.868 if T else .931)-front.z)/axis.z
    shock=Vec((-.222,0,.625) if T else (-.18,0,.816))
    pivots=[Vec((0,0,0)),head,front+axis*.31,front,pivot,rear,shock]
def lvl(*q):return q[K]
def cyl(a,b,r,c,n=None,r2=None,cap=True):
    d=Vec(b)-Vec(a)
    lathe(a,d,[(0,r),(d.length,r2 or r)],n or lvl(10,6,4),c,caps=cap)
def bolt(p,d,r=.007,c=7):
    p=Vec(p);d=Vec(d)
    if K==0:lathe(p,d,[(0,r*1.27),(.002,r*1.27),(.002,r),(.007,r),(.008,.83*r)],6,c,False)
def hose(path,r,c,n=None,steps=1):
    P=list(map(Vec,path))
    if K:steps=1
    if steps>1:
        L=[]
        for i in range(len(P)-1):
            a,b=P[i:i+2];u=(b-P[max(0,i-1)])*.5;v=(P[min(i+2,len(P)-1)]-a)*.5
            for j in range(steps):
                f=j/steps
                L.append(a*(2*f**3-3*f*f+1)+b*(3*f*f-2*f**3)+u*(f**3-2*f*f+f)+v*(f**3-f*f))
        P=L+[P[-1]]
    n=n or lvl(9,5,4)
    for i,p in enumerate(P):
        d=(P[min(len(P)-1,i+1)]-P[max(0,i-1)]).normalized()
        if not i:x=basis(d)[0]
        y=d.cross(x).normalized();x=y.cross(d)
        R=r if isinstance(r,(int,float)) else r[i]
        row=[add(p+R*(x*cos(t*tau/n)+y*sin(t*tau/n))) for t in range(n)]
        if i:band(old,row,c,True,(i-1)/(len(P)-1),i/(len(P)-1))
        else:face(row[::-1],c)
        old=row
    face(row,c)
def beam(a,b,w,h,c,e=.003,up=Y):
    p,q=Vec(a),Vec(b);d=(q-p).normalized()
    v=d.cross(up).normalized()
    if v.length<.05:v=d.cross(Z).normalized()
    u=v.cross(d);x=w*.5;y=h*.5
    e=min(e,x*.61,y*.61) if K==0 else 0
    shape=[(-x+e,-y),(x-e,-y),(x,-y+e),(x,y-e),(x-e,y),(-x+e,y),(-x,y-e),(-x,-y+e)] if e else [(-x,-y),(x,-y),(x,y),(-x,y)]
    A,B=[[add(pt+u*s+v*t) for s,t in shape] for pt in (p,q)]
    band(A,B,c);face(A[::-1],c);face(B,c)
def plate(path,c,y,t):
    # Polygon in x,z seen from bike's right side
    if sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(path,path[1:]+path[:1]))<0:path=path[::-1]
    uv=[(.5+(x-path[0][0])*.68,.5+(z-path[0][1])*.68) for x,z,*_ in path]
    rows=[[add((x,y+(q[0] if q else 0)+m*t/2,z)) for x,z,*q in path] for m in (-1,1)]
    band(rows[1],rows[0],c)
    face(rows[0],c,uv);face(rows[1][::-1],c,uv[::-1])
def shell(sections,c,smooth=True):
    # transverse stations: x, half-width, underside, crown, optional lateral centre
    if sections[0][0]>sections[-1][0]:sections=sections[::-1]
    for j,(x,w,bot,top,*q) in enumerate(sections):
        y=q[0] if q else 0;h=top-bot
        path=[(-.78,.01),(.78,.01),(.99,.16),(1,.57),(.89,.84),(.62,.96),(0,1),(-.62,.96),(-.89,.84),(-1,.57),(-.99,.16)] if not K else [(-.89,0),(.89,0),(1,.65),(.69,1),(-.69,1),(-1,.65)] if K==1 else [(-1,0),(1,0),(.80,1),(-.80,1)]
        row=[add((x,y+w*a,bot+h*b)) for a,b in path]
        if j:band(old,row,c,smooth,(j-1)/(len(sections)-1),j/(len(sections)-1))
        else:face(row[::-1],c)
        old=row
    face(row,c)
def ring(p,y,r,w,d,c,n):
    lathe(p,Y,[(y-d/2,r-w),(y-d/2,r),(y+d/2,r),(y+d/2,r-w)],n,c,loop=True)
def ray(t):return Vec((sin(t),0,-cos(t)))
def sprocket(p,r,n):
    if K:
        ring(p,0,r,.017 if r>.06 else .022,.006,10,lvl(16,12,8));return
    for j,y in enumerate([-.003,.003]):
        A=[];B=[]
        for i in range(n*4):
            d=ray(i*tau/(4*n))
            A.append(add(p+y*Y+d*(r if i%4 in (1,2) else r-.004)))
            B.append(add(p+y*Y+d*(r-.014)))
        # radial loop around +Y is clockwise
        if j:band(A,old,10);band(oldB,B,10)
        if j:band(B,A,10)
        else:band(A,B,10)
        old=A;oldB=B
def wheel(frontwheel):
    p=front if frontwheel else rear;R=p.z
    radius=.2667 if frontwheel else .2286 if T else .2413
    w=.043 if frontwheel else (.0425 if T else .049)
    h=.010 if T else .016;B=R-h
    n=lvl(56,32,20)
    if K==0:
        outline=[(-.64,radius-.006),(-.92,radius+.014),(-1,B-.027),(-.94,B-.014),(-.71,B-.006),(-.37,B-.001),(0,B)]
        prof=[(u*w,t) for u,t in outline]+[(-u*w,t) for u,t in outline[-2::-1]]
    elif K==1:prof=[(-w*.74,radius),(-w,R-.023),(-w*.7,R-.005),(0,R),(w*.7,R-.005),(w,R-.023),(w*.74,radius)]
    else:prof=[(-w*.85,radius-.013),(-w,R-.01),(0,R),(w,R-.01),(w*.85,radius-.013)]
    lathe(p,Y,prof,n,0,loop=True)
    if not K:
        for sign in (-1,1):
            ring(p,sign*w*.986,B-.026,.002,.0017,0,56)
        count=48 if T else 36
        for i in range(count):
            for j in range(-2,3):
                t=(i+(.41 if abs(j)==1 else .13 if j else 0))*tau/count
                d=ray(t);u=Vec((cos(t),0,sin(t)));v=Y
                tilt=.25*j
                normal=d*cos(tilt)+Y*sin(tilt);lateral=Y*cos(tilt)-d*sin(tilt)
                a=p+d*(B-.005-.003*j*j)+Y*(j*w*(.365 if T else .387))
                b=a+normal*(h+.005)
                if j==0:b=p+d*R
                length=(.030 if T else .034)*(.83 if abs(j)==2 else 1);width=w*(.385 if T else .36)
                # alternating shoulders with draft and a narrow wear bevel
                rings=[]
                for pt,sc in [(a,1.1),(b-normal*.0018,.99),(b,.83)]:
                    rings.append([add(pt+u*(s*length+.12*j*v1*width)*sc*.5+lateral*v1*width*sc*.5) for s,v1 in [(-1,1),(1,1),(1,-1),(-1,-1)]])
                band(rings[0],rings[1],0);band(rings[1],rings[2],0);face(rings[-1],0)
        # remove submillimetre corner protrusion at the contact patch
        for j,q in enumerate(V):
            if q[2]<0:V[j]=(q[0],q[1],0)
    if K==2:
        cyl(p-.03*Y,p+.03*Y,.041,6,8)
        for j in range(8):cyl(p,p+ray(j*tau/8)*radius,.004,5,3,cap=False)
        return
    ring(p,0,radius+.006,.021,.043 if frontwheel else .055,6,n)
    if not K:
        for s in (-1,1):ring(p,s*(.022 if frontwheel else .028),radius+.006,.004,.003,7,48)
    lathe(p,Y,[(-.061,.021),(-.033,.026),(-.029,.044),(-.024,.044),(-.019,.026),(.019,.026),(.024,.044),(.029,.044),(.033,.026),(.061,.021)] if not K else [(-.06,.02),(0,.045),(.06,.02)],lvl(20,10,6),5)
    for j in range(lvl(36,20,8)):
        t=j*tau/lvl(36,20,8);sgn=1 if j%2 else -1
        a=p+Y*.027*sgn+ray(t+(.28 if j%4<2 else -.28))*.039;b=p+ray(t)*(radius-.013)+Y*.007*sgn
        cyl(a,b,.00172 if not K else .0026,7,lvl(5,3,3),cap=False)
        if not K:cyl(b.lerp(a,.064),b,.0036,5,5,cap=False)
    y=-.052 if frontwheel else -.062
    r=.129 if frontwheel else .106
    ring(p,y,r,.021,.004,12,lvl(44,20,8))
    for j in range(6):
        d=ray(j*tau/6);a=p+d*.023+y*Y;b=p+ray(j*tau/6+.19)*(r-.017)+y*Y
        beam(a,b,.005,.021,5,0)
        if not K:bolt(p+d*.034+(y-.003)*Y,-Y,.004)
    if not K:
        for j in range(28):
            q=p+ray(j*tau/28)*(r-.01)+Y*(y-.0022)
            cyl(q,q-.0005*Y,.0036,4,6)
    if not frontwheel:
        sprocket(p+cl*Y,rr,44 if T else 48)
        for j in range(6):
            d=ray(j*tau/6)
            beam(p+d*.016+Y*cl,p+ray(j*tau/6+.16)*(rr-.009)+Y*cl,.005,.018,10,0)
            bolt(p+d*.031+(cl+.003)*Y,Y,.004)

def suspension():
    for s in (-1,1):
        a=pivot+Y*s*.087;b=rear+Y*s*.089
        beam(a,b,.032,.057,5,.008)
        if K!=2:
            plate([(a.x+.023,a.z+.043),(b.x-.046,b.z+.022),(b.x-.046,b.z-.021),(a.x-.04,a.z-.041),(a.x+.015,a.z-.036)],6,s*.104,.004)
            cyl(b-Y*.021,b+Y*.021,.028,5)
            bolt(b+s*Y*.022,Y*s,.014)
            for j in range(3):bolt(a.lerp(b,.57+.07*j)+Y*s*.019,s*Y,.004)
            if s==-1:
                beam(b+X*.05+Z*.048,b+X*.09+Z*.084,.045,.05,6)
                hose([a-.016*Y,a-.025*Y+.046*Z,b+.127*X+.061*Z,b+.065*X+.063*Z],.004,4,6,3)
    cyl(rear-.113*Y,rear+.113*Y,.013,6)
    if K!=2:
        # chain keeper plates outside both sides of the clear running line
        for sign in (-1,1):
            p=rear+X*(rr+.051)+Y*(cl+sign*.012)
            beam(p-Z*(rr+.004),p+X*.043-Z*(rr-.020),.005,.047,4)
        beam(p+Y*.006+X*.017-Z*(rr-.026),rear+X*(rr+.067)+.092*Y,.009,.026,6,up=X)
        bolt(p+.017*X+.015*Y-Z*(rr-.009),Y,.006)
        cyl(pivot-.106*Y,pivot+.106*Y,.018 if T else .026,6)
        for s in [-1,1]:bolt(pivot+Y*s*.106,Y*s,.016)
    beam(pivot-.075*X-.007*Z,pivot-.103*X-.053*Z,.054,.04,5)
def spring():
    end=pivot-X*.104-Z*.038;d=end-shock
    if K==2:cyl(shock,end,.041,11,6);return
    lathe(shock,d,[(0,.023),(.03,.033),(.052,.031),(d.length*.58,.026),(d.length*.60,.012),(d.length,.012)],lvl(14,7,5),6)
    cyl(end,end-d*.17,.034,5)
    x,y,z=basis(d);n=lvl(104,26,6)
    hose([shock+d*(.144+.67*j/n)+.037*(x*cos(13*pi*j/n)+y*sin(13*pi*j/n)) for j in range(n+1)],.0065,11,lvl(7,4,3))
    if not K:
        cyl(shock-.044*Y,shock+.044*Y,.016,5)
        cyl(shock+X*.047,shock+X*.049-Z*.107,.023,8)
def forks():
    for s in [-1,1]:
        a=front+Y*s*.077
        cyl(a,a+axis*.429,.021,7)
        cyl(a-.017*axis,a+.069*axis,.027,6)
        if K!=2:
            cyl(a-.019*Y,a+.019*Y,.022,5)
            bolt(a+s*.02*Y,s*Y,.012)
            if not T:
                beam(a+.036*axis+.026*X,a+.297*axis+.026*X,.057,.024,2,.009)
            if s<0:
                q=a-.093*X+.061*Z
                beam(q-.042*Z,q+.038*Z,.047,.049,6)
                for t in [-.017,.017]:bolt(q-.025*Y+t*Z,-Y,.007)
    cyl(front-Y*.104,front+Y*.104,.012,5)
    if T:
        fender(front,.388,.058,-1.23,.9,2)
        for s in [-1,1]:beam(front+axis*.284+s*.077*Y,front+axis*.388+s*.042*Y,.015,.029,6)
def fender(p,r,w,start,end,c):
    n=lvl(16,9,6)
    for i in range(n+1):
        t=i/n;a=start+(end-start)*t;d=Vec((sin(a),0,cos(a)));W=w*(.78+.22*sin(t*pi))
        row=[add(p+d*(r+h)+Y*W*side) for side,h in ([(-1,-.027),(-1,-.013),(-.81,-.004),(0,.007),(.81,-.004),(1,-.013),(1,-.027),(.78,-.012),(0,-.002),(-.78,-.012)] if not K else [(-1,-.018),(0,.004),(1,-.018),(0,-.008)])]
        if i:band(row,old,c,True,t,(i-1)/n)
        else:face(row,c)
        old=row
    face(row[::-1],c)
def steering():
    top=Vec((grip.x+.067,0,grip.z-.092))
    for s in [-1,1]:
        p=front+Y*(.077*s)
        a=p+axis*.332;b=head+axis*.121+Y*s*.077
        cyl(a,b,.027,8 if not T else 6)
        if K!=2:
            for t in (0,.021,.063):
                cyl(a+t*axis,a+(t+.014)*axis,.030,4 if not t else 6)
            cyl(b,b+.013*axis,.022,7)
            bolt(b+axis*.013,axis,.009,8)
        g=Vec((grip.x,s*grip.y,grip.z))
        if not K:
            q=g-Y*s*.107
            beam(q+.026*X+.025*Z-Y*s*.013,q+.026*X+.025*Z-Y*s*.055,.037,.035,6,.007,up=X)
            beam(q+.026*X+.044*Z-Y*s*.011,q+.026*X+.044*Z-Y*s*.057,.039,.006,4,.002,up=X)
            for w in [.017,.05]:bolt(q+.026*X+.047*Z-Y*s*w,Z,.004)
        path=[top,top+Y*s*.104,top+Y*s*.183+X*.023+Z*.086,g-s*Y*.117+X*.014,g+s*.063*Y]
        hose(path,.013,6,lvl(10,6,4),3)
        cyl(g-s*.064*Y,g+s*.064*Y,.0175,3,lvl(16,8,4))
        if T and K:
            hose([g-Y*s*.11,top+X*.09+Z*.153,head],.004,4,4)
        if K==2 and not T:
            beam(g+.079*X-Y*s*.062,g+.073*X+Y*s*.094,.021,.059,1,up=X)
            beam(g-.089*Y*s,g+.08*X-.05*Y*s,.018,.016,6)
        if K!=2:
            cyl(g-Y*s*.073,g-Y*s*.063,.027,4)
            cyl(g+Y*s*.063,g+Y*s*.067,.015,5)
            q=g-Y*s*.107
            beam(q-.02*X,q+.039*X,.046,.039,6)
            hose([q+.033*X,q+.064*X+.024*s*Y,g+.058*X-.018*Z,g+.047*X+.056*s*Y-.021*Z],.006,7,lvl(8,4,3),3)
            bolt(q+.02*Z,Z,.006)
            if not K:
                cyl(g+.047*X+.056*s*Y-.02*Z,g+.047*X+.064*s*Y-.02*Z,.009,7)
                cyl(q-Y*s*.041,q-Y*s*.024,.02,4)
                cyl(q-s*.034*Y-X*.018,q-s*.034*Y-X*.023,.009,11)
                for m in (-1,1):bolt(q+.023*Z+.014*m*Y,Z,.004)
                for j in range(9):cyl(g+Y*s*(j*.013-.053),g+Y*s*(j*.013-.051),.01794,3,12,cap=False)
                hose([q+.026*X,q+.052*X-.089*s*Y+.045*Z,top+X*(.116+.018*s)+Z*(.136+.014*s),head+.025*X+s*.036*Y,head-X*.041-Z*.09],.004,4,6,4)
            if not T:
                a=g+X*.10
                shell([(a.x-.055,.027,g.z-.038,g.z+.015,s*.439),(a.x-.015,.079,g.z-.047,g.z+.037,s*.37),(a.x+.018,.084,g.z-.024,g.z+.022,s*.358),(a.x+.024,.035,g.z-.019,g.z+.015,s*.32)],1)
                beam(q,a-.061*s*Y,.013,.018,6)
    for t in (-.08,.091):
        q=head+t*axis
        beam(q-.103*Y,q+.103*Y,.067,.038,6,up=X)
        if not K:
            for s in (-1,1):
                cyl(q+.077*s*Y-.022*axis+.028*X,q+.077*s*Y+.022*axis+.028*X,.036,6)
                bolt(q+.107*s*Y,s*Y,.007)
    for s in (-1,1):beam(head+.09*axis+.038*s*Y,top+Y*.038*s+Z*.018,.027,.039,5)
    if not K:
        cyl(top-.084*Y,top+.084*Y,.032,4,14)
        hose([front-.083*Y-.088*X+.083*Z,front-.117*Y-.131*X+Z*.251,head-.127*Y,head-.091*Y+Z*.152,top-.041*X-.233*Y+.117*Z],.0046,4,7,5)
    h=head.z
    if K!=2:
        for sign in (-1,1):
            a=head+Y*sign*.051
            for z in (.094,-.046):
                b=a+Z*z+X*(.093 if z>0 else .14)
                beam(a+axis*z,b,.017,.019,4)
                if not K:bolt(b+X*.012,X,.005)
    shell([(head.x+.052,.078,h+.152,h+.173),(head.x+.086,.125,h+.072,h+.161),(head.x+.131,.111,h-.05,h+.089),(head.x+.154,.084,h-.091,h-.041)],2 if not T else 1)
    if not T:
        shell([(.372,.053,.795,.824),(.501,.086,.809,.848),(.639,.077,.82,.862),(.816,.089,.821,.865),(.974,.08,.795,.831),(1.082,.057,.759,.785),(1.103,.035,.761,.771)],1)

def motor():
    h=.398 if T else .47
    # crankcase narrows at the output shaft on the left
    shell([(-.139,.037,h-.027,h+.048),(-.088,.062,h-.095,h+.09,-.028),(.002,.106,h-.112,h+.107,-.01),(.102,.10,h-.103,h+.11),(.184,.072,h-.055,h+.067)],6)
    for s in (-1,1):
        p=Vec((.059,s*.091,h-.018))
        lathe(p,Y*s,[(0,.089),(.015,.097),(.023,.096),(.029,.086),(.032,.077),(.036,.073),(.041,.071)] if not K else [(0,.089),(.039,.08)],lvl(28,12,8),10 if s==-1 else 6)
        if not K:
            for j in range(8):
                d=ray(tau*j/8)
                bolt(p+Y*s*.023+d*.088,s*Y,.006)
            if s==-1:
                cyl(p+Y*s*.04,p+Y*s*.046,.031,6,16)
                bolt(p+Y*s*.046,-Y,.011)
            if not K:
                ring(p,s*.041,.067,.002,.001,5,28)
                for j in range(6):
                    d=ray(tau*j/6)
                    beam(p+d*.034+Y*s*.042,p+d*.066+Y*s*.042,.003,.004,6,0)
    foot=Vec((.084,0,h+.053));d=Vec((.33,0,1)).normalized();L=.135 if T else .212
    cyl(foot,foot+d*L,.076,6,lvl(16,8,5))
    beam(foot+d*(L-.075),foot+d*L,.164,.149,5,e=.025)
    beam(foot+d*L,foot+d*(L+.031),.151,.141,6,e=.015)
    if not K:
        for sign in (-1,1):
            side=sign*Y
            hub=Vec((-.030,sign*.083,h+.017))
            cyl(hub-.035*side,hub+.015*side,.043,6,20)
            cyl(hub+.015*side,hub+.022*side,.036,5,18)
            bolt(hub+.022*side,side,.015)
            q=Vec((.115,.098*sign,h-.047))
            cyl(q,q+.031*side,.033,6,18)
            bolt(q+.031*side,side,.011)
    if K==0:
        for i in range(8):
            q=foot+d*(.013+i*.011)
            beam(q,q+.005*d,.15,.152,5,.021)
        for s in (-1,1):
            for j in (-1,1):
                q=foot+d*(L+.033)+Y*s*.052+X*j*.048
                bolt(q,d,.007)
        hose([foot+d*(L+.032),foot+d*(L+.079),head-X*.12,head-.054*Z],.008,4,8,3)
        hose([foot+d*(L-.043)-X*.041,foot+d*(L-.015)-X*.151,Vec((-.143,0,h+.18))],.036,4,10,3)
    if K!=2:
        for s in [-1,1]:
            q=Vec((.305 if not T else .268,(.076 if T else .091)*s,.718 if not T else .625))
            v=Vec((-.034,0,.097 if not T else .072))
            beam(q-v,q+v,.083,.045,4,.008)
            if not K:
                for j in range(15):
                    c=q+v*(j/7-1)+X*.024
                    beam(c-Y*.04,c+Y*.04,.008,.003,5,0,up=X)
                for j in [-1,1]:
                    beam(q-v+.041*j*Y,q+v+.041*j*Y,.009,.056,5)
                hose([q-v,q-v-Z*.045,Vec((.181,.095*s,h+.044)),Vec((.155,.076*s,h))],.009,4,8,4)
        sprocket(gear,rg,13 if T else 14)
        cyl(gear-Y*.03,gear+Y*.006,rg-.012,6,12)
        bolt(gear+.006*Y,Y,.009)
def fairing(s,rows,base,accent,frontpanel):
    # Stations in mm. Each colour break follows the same moulded surface.
    if K<2:
        rows=[rows[0]]+[tuple(.14*l+.72*m+.14*r for l,m,r in zip(a,b,c)) for a,b,c in zip(rows,rows[1:],rows[2:])]+[rows[-1]]
    if K==2: rows=rows[:1]+rows[2:-1:2]+rows[-1:]
    for j,(x,b,t,y,g,w) in enumerate(rows):
        h=t-b; e=min(4,h*.1); depth=min(h*.15,14 if frontpanel else 10)
        if not K:
            section=[(0,-6),(.6*e,-2),(e,0),(.23*h,depth*.62),((.245 if not T and frontpanel and j in [1,len(rows)-4] else .38)*h,depth*.84),(.45*h,depth*.55),(g*h,depth),((g+w)*h,depth*.84),((g+w+.035)*h,depth*.79),(h-e,-2),(h-.5*e,-4),(h,-7),(h-.65*e,-11),(h*.52,-9),(e,-11)]
            colors=[base]*15
            colors[6]=accent
            if frontpanel:colors[7]=6
            if frontpanel and not T and 2<=j<=len(rows)-4:colors[3]=4
        elif K==1:
            section=[(0,-4),(.36*h,depth*.64),(g*h,depth),((g+w)*h,depth*.8),(h,-5),(h*.53,-9)]
            colors=[base,base,accent,base,base,base]
        else:
            section=[(0,-4),(.57*h,depth),(h,-5),(h*.5,-9)]
            colors=[base]*4
        row=[add((x*.001,s*(y+d)*.001,(b+z)*.001)) for z,d in section]
        n=len(row)
        if j:
            for l in range(n):
                m=(l+1)%n
                ids=[old[l],row[l],row[m],old[m]]
                uv=[((a-rows[0][0])/(rows[-1][0]-rows[0][0]),q/n) for a,q in [(rows[j-1][0],l),(x,l),(x,l+1),(rows[j-1][0],l+1)]]
                if s>0:ids.reverse();uv.reverse()
                face(ids,colors[l],uv,not K and l not in (4,12,13))
        else:face(row[::-s],base)
        old=row
        if not K and j in ([2,len(rows)-3] if frontpanel else [len(rows)//2]):
            a=Vec((x*.001,s*(y+depth*.61)*.001,(b+.23*h)*.001))
            cyl(a-.003*s*Y,a+.001*s*Y,.009,6,12)
            bolt(a+.001*s*Y,Y*s,.005)
    face(row[::s],base)
def chassis():
    motor()
    base=.276 if T else .33
    for s in [-1,1]:
        a=Y*s*(.106 if s==1 else .096)
        hose([head+Y*s*.026,head-X*.087-Z*.054+Y*s*.047,pivot+X*.114+Z*(.183 if T else .297)+a,pivot+a],.024 if T else .032,1 if T else 5,steps=2)
        hose([head-Z*.057+Y*s*.033,Vec((.285,s*.046,.535 if T else .623)),Vec((.203,s*.061,base+.048)),Vec((.155,s*.064,base)),Vec((-.065,s*.073,base)),pivot+a],.016 if T else .019,6 if T else 5,steps=2)
        if not K:
            mount=pivot+a
            cyl(mount-Y*s*.007,mount+Y*s*.013,.042,6,18)
            cyl(mount+Y*s*.013,mount+Y*s*.015,.029,5,16)
            bolt(mount+Y*s*.015,Y*s,.014)
            for j in range(3):
                cyl(mount+Z*(.064+j*.015)-X*.009,mount+Z*(.069+j*.015)-X*.009,.027 if T else .034,6,12)
        q=Vec((peg.x,peg.y*s,peg.z))
        beam(pivot+a,q-.042*s*Y-Z*.017,.028,.034,6,up=X)
        if K!=2:
            for dx in [-.025,.025]:
                beam(q-.049*s*Y+dx*X-.01*Z,q+.045*s*Y+dx*X-.01*Z,.009,.014,5,up=X)
                if not K:
                    for m in range(7):
                        b=q+dx*X+Y*s*(.014*m-.042)
                        cyl(b-Z*.005,b,.0045,7,5,.0025)
            for dy in [-.044,0,.043]:
                beam(q-.028*X+dy*Y-.008*Z,q+.028*X+dy*Y-.008*Z,.008,.016,7,0)
            q2=q+X*.154+Z*.018
            hose([pivot+a,q+.029*Z-.035*s*Y,q2-.038*s*Y],.008,5)
            cyl(q2-.042*s*Y,q2+.012*s*Y,.012,4)
        else:beam(q-.06*s*Y-.009*Z,q+.043*s*Y-.009*Z,.057,.018,5,up=X)
        if not T:
            hose([pivot+a,Vec((-.452,.095*s,.796)),Vec((-.696,.065*s,.901))],.012,6)
            cyl(Vec((-.056,.094*s,.707)),Vec((-.668,.067*s,.906)),.014,5)
    beam((-.121,0,base-.009),(.194,0,base-.009),.181,.025,5 if T else 4)
    if K!=2:
        for sign in (-1,1):
            beam((.16,.087*sign,base),(.214,.073*sign,base+.058),.016,.031,6)
            beam((-.115,.085*sign,base),(-.157,.092*sign,base+.054),.013,.028,6)
            for xx in (-.075,.145):bolt((xx,sign*.091,base-.009),Y*sign,.005)
    cyl(head-axis*.114,head+axis*.119,.038,6)
    if T:
        shell([(-.324,.058,.576,.619),(-.169,.087,.57,.66),(.042,.083,.586,.693),(.211,.075,.659,.789),(.329,.054,.775,.855)],2)
        shell([(-.337,.068,.616,.627),(-.198,.083,.631,.659),(-.113,.079,.646,.66),(.027,.059,.656,.686)],4)
        shell([(-.972,.039,.614,.621),(-.846,.066,.676,.696),(-.675,.075,.712,.738),(-.542,.077,.696,.723),(-.405,.084,.631,.675),(-.285,.084,.594,.646),(-.178,.07,.589,.637)],2)
        if K!=2:
            shell([(-.933,.012,.629,.643),(-.846,.032,.682,.698),(-.675,.044,.728,.740),(-.542,.033,.714,.725),(-.406,.01,.666,.677)],1)
            for s in [-1,1]:
                bolt((-.47,s*.057,.688),Z,.005)
                beam((.16,s*.071,.68),(.18,s*.114,.683),.024,.033,6)
        for s in [-1,1]:
            fairing(s,[(-523,669,678,72,.72,.07),(-438,625,661,81,.62,.14),(-336,590,641,89,.54,.22),(-231,567,640,94,.53,.27),(-133,560,655,98,.59,.22),(-78,574,662,97,.65,.16),(-18,627,674,90,.74,.08),(13,668,682,81,.78,.04)],1,2,False)
            fairing(s,[(2,665,681,99,.48,.06),(55,624,703,112,.49,.13),(118,591,735,123,.51,.22),(172,583,757,129,.54,.23),(208,594,770,131,.59,.21),(243,633,779,132,.64,.18),(277,701,787,125,.67,.15),(299,756,790,111,.71,.1),(301,777,787,105,.75,.05)],2,1,True)
    else:
        shell([(-.346,.094,.681,.856),(-.127,.10,.723,.899),(.082,.122,.759,.95),(.221,.108,.842,1.016),(.328,.082,.908,1.012)],4)
        shell([(-1.095,.043,.955,.968),(-1.034,.077,.953,.978),(-.806,.09,.928,.982),(-.643,.117,.894,.97),(-.402,.121,.821,.913),(-.24,.103,.794,.859)],1)
        shell([(-.789,.069,.936,.976),(-.67,.092,.912,.994),(-.509,.112,.873,.983),(-.27,.101,.845,.96),(-.125,.081,.883,.96),(.032,.078,.90,.974),(.19,.084,.959,1.019),(.236,.052,.99,1.022)],3)
        for s in [-1,1]:
            fairing(s,[(-789,926,937,78,.56,.05),(-679,872,931,96,.55,.13),(-562,799,910,115,.54,.19),(-489,742,894,122,.54,.2),(-404,718,878,126,.57,.17),(-293,719,857,128,.66,.14),(-205,733,829,122,.7,.1),(-121,753,772,114,.73,.05)],2,1,False)
            fairing(s,[(-276,835,851,130,.59,.05),(-216,774,861,137,.6,.1),(-146,704,872,143,.55,.15),(-85,661,884,146,.54,.18),(-33,646,896,144,.55,.19),(49,652,916,143,.58,.2),(137,664,945,146,.62,.19),(197,685,966,150,.66,.16),(246,735,977,151,.71,.13),(287,806,981,144,.76,.09),(329,889,965,132,.8,.06),(344,933,948,124,.8,.04)],1,2,True)
    cap=Vec((.219,0,.77) if T else (.27,0,1.011))
    cyl(cap,cap+Z*.022,.036,4,lvl(16,8,5))
    if not K:
        hose([cap+.02*Z,cap+.077*Z,head+.062*Z],.004,4,6,3)
        if not T:
            for j in range(7):
                x=-.536+j*.046;z=.985-(x+.536)*.103
                beam((x,-.078,z),(x,.078,z),.01,.006,4,.002,up=X)
    exhaust()
def exhaust():
    if T:
        path=[(.188,0,.547),(.246,0,.516),(.23,-.095,.467),(.155,-.131,.504),(.016,-.126,.559),(-.197,-.112,.536),(-.38,-.112,.575),(-.486,-.11,.615)]
    else:
        path=[(.203,0,.65),(.253,-.021,.618),(.267,-.079,.535),(.202,-.144,.494),(.074,-.162,.527),(-.09,-.151,.601),(-.318,-.131,.705),(-.465,-.127,.794)]
    if not K:
        for j in [3,4,5]:
            a,b=Vec(path[j]),Vec(path[j+1])
            d=(b-a).normalized()
            for u in [-.003,0,.003]:
                z=a.lerp(b,.55)+u*d
                cyl(z,z+.0028*d,.027 if not T else .030,10 if u else 5,16,cap=False)
        for t in [.36,.69]:
            a,b=Vec(path[5]),Vec(path[6]);q=a.lerp(b,t)-Y*.028
            beam(q-.043*(b-a).normalized(),q+.043*(b-a).normalized(),.012,.051,6,.005)
            bolt(q-Y*.006,-Y,.005)
    hose(path,.023 if not T else .026,9,lvl(14,7,4),3)
    a=Vec(path[-1]);b=Vec((-.725,-.104,.677) if T else (-.898,-.116,.903))
    d=b-a;r=.046 if T else .063
    lathe(a,d,[(0,.021),(.04,r),(.07,r),(d.length-.056,r),(d.length-.032,r*.88),(d.length,.031), (d.length,.021),(d.length-.048,.021)] if not K else [(0,.024),(.046,r),(d.length-.05,r),(d.length,.028)],lvl(20,9,5),[9,6,5,6,4,7,4,4])
    if not K:
        cyl(b-d.normalized()*.018,b-d.normalized()*.012,.021,4,14)
        for t in (.26,.72):cyl(a+d*t,a+d*t+d.normalized()*.014,r+.002,6,18)
        for t in (.153,.818):bolt(a+d*t-Y*r,-Y,.006)
def make(i,k):
    global V,F,UV,SM,K
    settings(i);K=k;data={}
    for part,fn in zip(parts,[chassis,steering,forks,lambda:wheel(True),suspension,lambda:wheel(False),spring]):
        V=[];F=[];UV=[];SM=[];fn()
        data[part]=(V,F,UV,SM)
    return data



