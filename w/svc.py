# mêmes caméras que les vues de rue : position, cap, inclinaison, champ vertical
import math,sys,json
from fac import AP
from launes import zg,np
V=dict(n1=(44.0912126,6.9688078,190,8,90),n2=(44.0912126,6.9688078,235,6,80),n3=(44.0912126,6.9688078,145,2,80),n4=(44.0912327,6.9686818,150,8,90),o1=(44.0910096,6.9685839,20,12,75),e1=(44.0910181,6.9689696,310,12,65),f1=(44.0910211,6.9688417,325,14,50),f2=(44.0910211,6.9688417,355,0,45),f3=(44.0910211,6.9688417,30,17,50))
def cam(k):la,lo,h,p,f=V[k];x,z=AP(lo,la);y=float(zg(np.array([x]),np.array([z])).ravel()[0])+2.5;return x,y,z,math.radians(h),math.radians(p),f
def ray(k,px):
    x,y,z,a,e,f=cam(k);F=423/math.tan(math.radians(f)/2);u=(px[0]-712.5)/F;v=(423-px[1])/F;c,s=math.cos(e),math.sin(e);b=c-v*s;q=s+v*c;return np.array([x,y,z]),np.array([u*math.cos(a)+b*math.sin(a),q,u*math.sin(a)-b*math.cos(a)])
if __name__=='__main__':
    for k in V:print(k,[round(t,2) for t in cam(k)])
