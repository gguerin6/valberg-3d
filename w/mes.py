import sys;sys.argv=['x']
from svfit import *
from fac import AP
import paire as P
VV.update(s1=(307,2,30),s2=(36,4,32),s3=(345,4,50));G.update(s1='f0',s2='s2',s3='s3',o1='s2')
A_=P.A.p
Pt.clear()
Pt['s2']=[((720,86),A_(1.75,1555.36,-.05)),((831,112),A_(2.83,1555.36,-.05)),((953,146),A_(4.72,1555.36,-.05)),((1026,162),A_(5.72,1555.36,-.05)),((700,203),A_(.40,1554.24,1.2)),((1143,185),A_(7.42,1555.36,-.05))]
Pt['s3']=[((705,118),A_(1.75,1555.36,-.05)),((825,108),A_(2.83,1555.36,-.05)),((972,104),A_(4.72,1555.36,-.05)),((1096,92),A_(5.72,1555.36,-.05)),((1289,75),A_(7.42,1555.36,-.05)),((585,300),A_(0,1553.2,0))]
if 's1':
  pass
import json
for k,ll in (('s2',(44.0910096,6.9685839)),('s3',(44.091018,6.9687112))):
    x,z=AP(ll[1],ll[0]);S=[float(x),1551.9,float(z),0]
    q=np.array([a for a,_ in Pt[k]],float);p=np.array([b for _,b in Pt[k]]);s0=np.array(S)
    r=least_squares(lambda c:np.r_[((pr(c,k,p)-q)).ravel(),(c-s0)[[0,2]]*8,(c-s0)[1]*8,c[3]*600],S,loss='soft_l1',f_scale=10);CM[k]=r.x
    print(k,s0.round(2),r.x.round(3),(pr(r.x,k,p)-q).round(0).tolist())
c=CM['f0'];q=[A_(4.72,1555.36,-.05),A_(6.92,1552.8,0),A_(8.92,1552.8,0),A_(6.92,1550.8,0),A_(9.68,1554.22,1.2),A_(.4,1554.22,1.2)]
print('s1 contrôle',pr(c,'s1',np.array(q)).round(0).tolist())
def tri(*o):
    M=np.zeros((3,3));b=np.zeros(3);R=[]
    for k,px in o:
        a,d=ry(k,px);d=d/np.linalg.norm(d);Pm=np.eye(3)-np.outer(d,d);M+=Pm;b+=Pm@a;R.append((a,Pm))
    x=np.linalg.solve(M,b);uv=(x-P.A.o);return x.round(2),'u=%.2f d=%.2f y=%.2f'%(uv@P.A.u,uv@P.A.n,x[1]),[round(float(np.linalg.norm(p@(x-a))),2) for a,p in R]
print('av dr haut',tri(('s1',(500,318)),('s3',(1255,322))))
print('av dr bas',tri(('s1',(500,612)),('s3',(1275,700))))
print('av g haut',tri(('s2',(975,398)),('s3',(377,358))))
print('av g bas',tri(('s2',(975,697)),('s3',(343,628))))
for n,k,a in(('mur est haut','s1',(932,262)),('mur est bas','s1',(932,615)),('ouest mur haut','s2',(614,338)),('ouest mur bas','s2',(614,565))):
    w=pz(k,a,-1010.9,.021,1495.4);uv=w-P.A.o;print(n,'u=%.2f y=%.2f'%(uv@P.A.u,w[1]))
