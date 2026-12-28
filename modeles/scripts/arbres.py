import bpy,math,sys,struct,json
import numpy as np
from mathutils import Vector as Vec
from math import sin,cos,pi
from pathlib import Path
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
names='epicea_8 epicea_18 epicea_28 meleze_8 meleze_18 meleze_28 epicea_mort'.split()
heights=[8,18,28,8,18,28,15]
N=2048
def tile(j):
    if j<4:return (768*(j%2)+38,1024+512*(j//2)+26,768*(j%2)+730,1024+512*(j//2)+486)
    if j==4:return (1562,1050,2022,1510)
    if j<=6:return (1549+256*(j-5),1562,1779+256*(j-5),2022)
    return (292*(j-7)+15,50,292*(j-7)+277,974)
def create(i,k):
    V=[];F=[];UV=[];normal=[];kind=[]
    def vert(v,n):
        V.append(tuple(v));normal.append(tuple(Vec(n).normalized()));return len(V)-1
    def face(ids,j,uv):
        x,y,X,Y=tile(j);F.append(ids);kind.append(j)
        UV.extend([(x+u*(X-x),y+v*(Y-y)) for u,v in uv])
    h=heights[i];dead=i==6;larch=3<=i<6
    r=[.103,.193,.321,.111,.227,.348,.256][i]
    rng=np.random.default_rng(625+314*i)
    spread=[1.89,3.09,3.91,2.01,3.69,4.76,2.42][i]
    start=[.11,.156,.224,.151,.236,.297,.205][i]
    count=[97,117,126,79,92,104,57][i]
    bark=6 if dead else 5
    def center(z):
        f=max(0,z/h)
        w=h*f*(.024 if larch or dead else .009)
        return Vec((w*sin(5*f+i),w*cos(4*f+.7*i),z))
    def radius(t):return r*(max(0,1-t)**.74+.034+.44*math.exp(-max(t,0)*41))
    if k<3:
        n=[10,7,5][k]
        levels=[[-.4/h,0,.033,.122,.265,.424,.614,.779,.92,1],[-.4/h,.031,.306,.69,1],[-.4/h,.28,1]][k]
        prev=None
        for t in levels:
            row=[]
            for j in range(n):
                theta=2*pi*j/n
                radial=Vec((cos(theta),sin(theta),0))
                row.append(vert(center(h*t)+radial*radius(t)*(1+.056*sin(theta*3+1.4*t)),radial))
            if prev:
                for j in range(n):
                    q=(j+1)%n;u=j/n;v=(j+1)/n
                    lo=.03 if k==2 else .02;hi=.98
                    face([prev[j],prev[q],row[q],row[j]],bark,[(u,lo),(v,lo),(v,hi),(u,hi)])
            prev=row
        face(row,bark,[(.5+.43*cos(j*2*pi/n),.5+.43*sin(j*2*pi/n)) for j in range(n)])
    def card(pos,rad,side,reach,dz,curve,w,j,segments):
        prev=None
        for t in ([0,.43,1] if segments else [0,1]):
            span=(.19 if t==0 else .22 if t==1 else 1) if segments else 1
            base=pos+rad*reach*t+Vec((0,0,t*dz+4*t*(1-t)*curve))
            row=[]
            for sign in (-1,1):
                p=base+side*sign*w*span
                p.z=min(p.z,h-.0007)
                norm=Vec((p.x,p.y,0))+.26*reach*rad+Vec((0,0,(.42+.42*t)*reach))
                row.append(vert(p,norm))
            if prev:
                ids=[prev[0],row[0],row[1],prev[1]]
                coords=[(t0,.5-.5*w0),(t,.5-.5*span),(t,.5+.5*span),(t0,.5+.5*w0)]
                if (Vec(V[ids[1]])-Vec(V[ids[0]])).cross(Vec(V[ids[3]])-Vec(V[ids[0]])).dot(norm)<0:
                    ids.reverse();coords.reverse()
                face(ids,j,coords)
            prev=row;t0=t;w0=span
    if k<2:
        groups=[5,6,6,5,5,6,4][i]
        for j in range(count):
            tier=j//groups
            f=(tier+rng.uniform(.04,.89))/(1+(count-1)//groups)
            t=start+f*(.999-start)
            theta=tier*2.39+2*pi*(j%groups)/groups+rng.uniform(-.255,.255)
            rad=Vec((cos(theta),sin(theta),0));side=Vec((-sin(theta),cos(theta),0))
            pos=center(t*h)
            if dead:
                reach=spread*rng.uniform(.22,1.12)*(1-.52*f)
                drop=reach*rng.uniform(-.69,.53);curve=-.1*reach
                if j%5==1:reach*=.46
            elif larch:
                reach=spread*(1-f)**.56*(.841+.141*sin(tier*1.78+i))*rng.uniform(.68,1.29)
                drop=reach*(rng.uniform(-.29,.19)+.46*f)
                curve=reach*rng.uniform(-.23,-.074)
            else:
                reach=spread*(1-f)**.79*rng.uniform(.81,1.14)*(.914+.112*sin(3.14*f))
                drop=reach*(-.413+.836*f**2+rng.uniform(-.165,.157))
                curve=reach*rng.uniform(-.163,-.053)
            reach=max(.062,reach)
            tilt=rng.uniform(-.59,.59)
            width=reach*(.399 if larch else .434)
            tex=4 if dead else 2*int(larch)+j%2
            if dead and j%4==0:width*=.36
            if dead and (not k or j%3==0):
                # Tapered broken limbs keep the snag legible against a bright sky.
                rows=[]
                for t0 in ([0,.43,.81] if not k else [0,.63]):
                    axis=rad*reach+Vec((0,0,drop+4*(1-2*t0)*curve))
                    up=axis.normalized().cross(side)
                    row=[]
                    for q in range(3):
                        d=cos(q*2*pi/3)*side+sin(q*2*pi/3)*up
                        pt=pos+rad*reach*t0+Vec((0,0,drop*t0+4*t0*(1-t0)*curve))
                        row.append(vert(pt+d*r*(.212-.22*t0),d))
                    if rows:
                        for q in range(3):
                            m=(q+1)%3;face([rows[-1][q],rows[-1][m],row[m],row[q]],bark,[(q/3,0),((q+1)/3,0),((q+1)/3,1),(q/3,1)])
                    rows.append(row)
            if k==0 or dead:
                card(pos,rad,side*cos(tilt)+Vec((0,0,sin(tilt))),reach,drop,curve,width,tex,True)
                if dead and (j%3!=0 or k):continue
                card(pos,rad,side*sin(tilt)+Vec((0,0,-cos(tilt))),reach,drop,curve,width*((.57+.209*sin(j*4.1)) if not dead else .65),tex,True if not k else False)
            else:
                tilt+=(-1)**j*.846
                card(pos,rad,side*cos(tilt)+Vec((0,0,sin(tilt))),reach,drop,curve,width,tex,j%3==0)
                if j%[2,4,5,1,2,2,9][i]==0:
                    card(pos,rad,side*sin(tilt)+Vec((0,0,-cos(tilt))),reach*.93,drop,curve,width*.62,tex,False)
            if (not dead and k==0 and j%7==0 and count<110):
                a=pos;b=pos+rad*reach*.45+Vec((0,0,drop*.45+curve))
                v=(b-a).normalized();up=v.cross(side)
                rows=[]
                for pt,rr in [(a,r*.172),(b,r*.049)]:
                    row=[]
                    for q in range(4):
                        d=cos(q*pi/2)*side+sin(q*pi/2)*up
                        row.append(vert(pt+d*rr,d))
                    rows.append(row)
                for q in range(4):
                    m=(q+1)%4;face([rows[0][q],rows[0][m],rows[1][m],rows[1][q]],bark,[(q/4,0),((q+1)/4,0),((q+1)/4,1),(q/4,1)])
        if k==0:return V,F,UV,normal,kind
    base=create(i,0)[0];lo=np.min(base,axis=0);hi=np.max(base,axis=0)
    if k==1:
        a=np.min(V,axis=0);b=np.max(V,axis=0)
        V=[tuple((v-a)/(b-a)*(hi-lo)+lo) for v in V]
    else:
        for axis in (0,1):
            ids=[]
            for u,v in [(0,0),(1,0),(1,1),(0,1)]:
                p=[0,0,-.4+(h+.4)*v];p[axis]=lo[axis]+u*(hi[axis]-lo[axis])
                ids.append(vert(p,(0,-1,.38) if axis==0 else (1,0,.38)))
            face(ids,i+7,[(0,0),(1,0),(1,1),(0,1)])
        if k==2:
            for j in range(8):
                t=start+(.88-start)*j/8;theta=j*2.4+i
                rad=Vec((cos(theta),sin(theta),0))
                reach=float(min(hi[0],hi[1],-lo[0],-lo[1]))*.81*(1-t)**.51
                card(center(t*h),rad,Vec((-sin(theta),cos(theta),.3)),reach,-.119*reach,-.092*reach,.39*reach,4 if dead else 2*int(larch)+j%2,True)
    return V,F,UV,normal,kind
if '--test' in sys.argv:
    for i,name in enumerate(names):
        for k in range(4):
            v,f,uv,no,kind=create(i,k)
            print(name,k,sum(len(q)-2 for q in f),np.ptp(v,axis=0).round(2))

