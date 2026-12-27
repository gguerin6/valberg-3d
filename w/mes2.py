import sys;sys.argv=['x']
import numpy as np,math
from scipy.optimize import least_squares
from fac import AP
import paire as P
A_=P.A.p
V=dict(s1=(307,2,30,44.0910211,6.9688417),s2=(36,4,32,44.0910096,6.9685839),s3=(345,4,50,44.091018,6.9687112))
Pt=dict(
s1=[((1036,318),A_(6.92,1552.8,0)),((1294,290),A_(8.92,1552.8,0)),((1038,624),A_(6.92,1550.8,0)),((1297,634),A_(8.92,1550.8,0)),((1255,18),A_(9.68,1554.22,1.2)),((1252,182),A_(9.68,1553.2,1.2)),((848,12),A_(4.72,1555.36,-.05)),((938,0),A_(5.72,1555.36,-.05)),((640,80),A_(1.75,1555.36,-.05)),((735,45),A_(2.83,1555.36,-.05)),((511,300),A_(.4,1553.2,1.2))],
s2=[((720,86),A_(1.75,1555.36,-.05)),((831,112),A_(2.83,1555.36,-.05)),((953,146),A_(4.72,1555.36,-.05)),((1026,162),A_(5.72,1555.36,-.05)),((700,203),A_(.40,1554.22,1.2)),((1143,185),A_(7.42,1555.36,-.05)),((690,328),A_(.40,1553.2,1.2)),((628,222),A_(.40,1554.22,0)),((1190,200),A_(8.42,1555.36,-.05))],
s3=[((705,118),A_(1.75,1555.36,-.05)),((825,108),A_(2.83,1555.36,-.05)),((972,104),A_(4.72,1555.36,-.05)),((1096,92),A_(5.72,1555.36,-.05)),((1289,75),A_(7.42,1555.36,-.05)),((590,205),A_(.4,1554.22,1.2)),((1190,300),A_(6.4,1553.2,1.2)),((1262,370),A_(6.92,1552.8,0))])
def ax(c,k):
    a,e,f=V[k][:3];a=math.radians(a)+c[3];e=math.radians(e)+c[4];r=c[5];F=423/math.tan(math.radians(f)/2)
    R=np.array([math.cos(a),0,math.sin(a)]);D=np.array([math.sin(a)*math.cos(e),math.sin(e),-math.cos(a)*math.cos(e)]);U=np.cross(R,D);return F,R*math.cos(r)+U*math.sin(r),U*math.cos(r)-R*math.sin(r),D
def pr(c,k,p):F,R,U,D=ax(c,k);d=np.asarray(p,float)-c[:3];w=d@D;return np.stack([712.5+F*(d@R)/w,423-F*(d@U)/w],-1)
def ry(k,px):c=CM[k];F,R,U,D=ax(c,k);d=D+R*(px[0]-712.5)/F+U*(423-px[1])/F;return c[:3],d/np.linalg.norm(d)
CM={}
for k in V:
    x,z=AP(V[k][4],V[k][3]);s0=np.array([float(x),1551.7,float(z),0,0,0]);q=np.array([a for a,_ in Pt[k]],float);p=np.array([b for _,b in Pt[k]])
    r=least_squares(lambda c:np.r_[((pr(c,k,p)-q)).ravel(),(c-s0)[:3]*3,c[3]*400,c[4:]*600],s0,loss='soft_l1',f_scale=6);CM[k]=r.x
    if __name__=='__main__':print(k,s0[:3].round(2),r.x.round(3),(pr(r.x,k,p)-q).round(0).astype(int).tolist())
def tri(*o):
    M=np.zeros((3,3));b=np.zeros(3);R=[]
    for k,px in o:a,d=ry(k,px);Pm=np.eye(3)-np.outer(d,d);M+=Pm;b+=Pm@a;R.append((a,Pm))
    x=np.linalg.solve(M,b);uv=(x-P.A.o);return 'u=%.2f d=%.2f y=%.2f'%(uv@P.A.u,uv@P.A.n,x[1]),[round(float(np.linalg.norm(p@(x-a))),2) for a,p in R]
def onw(k,px,u=None,d=0):
    o,r=ry(k,px);q=o-P.A.o
    t=(d-q@P.A.n)/(r@P.A.n) if u is None else (u-q@P.A.u)/(r@P.A.u);w=q+r*t;return 'u=%.2f d=%.2f y=%.2f'%(w@P.A.u,w@P.A.n,w[1])
if __name__=='__main__':
    print('av dr haut',tri(('s1',(500,318)),('s3',(1255,322))))
    print('av dr bas',tri(('s1',(500,612)),('s3',(1275,700))))
    print('av g haut',tri(('s2',(975,398)),('s3',(377,358))))
    print('av g bas',tri(('s2',(975,697)),('s3',(343,628))))
    for n,k,a in(('mur est haut','s1',(932,262)),('mur est bas','s1',(932,615)),('ouest mur haut','s2',(614,338)),('ouest mur bas','s2',(614,565))):print(n,onw(k,a))
    for n,a in(('coin h',(500,318)),('coin b',(500,612)),('porte g h',(750,348)),('porte g b',(750,612)),('porte d h',(843,352)),('porte d b',(843,608)),('mur h',(932,285)),('mur b',(932,615)),('toit rive av',(490,300)),('toit rive ar',(845,262))):print(n,onw('s1',a,5.95))
