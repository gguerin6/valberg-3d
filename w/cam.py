import numpy as np,math
from scipy.optimize import least_squares
Wp,Hp=1905,987
# pixel -> point 3D connu par le laser (faîtages et rives des toits)
C=[((540,210),(1495.45,1561.95,-1009.85)),((232,305),(1489.27,1559.2,-1009.97)),((790,293),(1501.59,1559.2,-1009.71)),((1290,226),(1511.3,1559.95,-1009.15)),((1020,330),(1506.94,1558.2,-1009.54)),((1645,297),(1515.76,1558.2,-1008.74)),((858,468),(1501.72,1559.2,-1018.65)),((1007,510),(1507.65,1558.2,-1018.65))]
def proj(v,p):
    x,y,z,yaw,pt,f=v[:6];d=np.asarray(p,float)-[x,y,z];c,s=math.cos(yaw),math.sin(yaw);a=d[...,0]*c+d[...,2]*s;b=d[...,0]*s-d[...,2]*c;u=d[...,1];cp,sp=math.cos(pt),math.sin(pt);fw=b*cp+u*sp;up=u*cp-b*sp;return np.stack([Wp/2+f*a/fw,Hp/2-f*up/fw],-1)
def ray(v,px):
    x,y,z,yaw,pt,f=v[:6];a=(px[0]-Wp/2)/f;up=(Hp/2-px[1])/f;cp,sp=math.cos(pt),math.sin(pt);b=cp-up*sp;u=sp+up*cp;c,s=math.cos(yaw),math.sin(yaw);return np.array([x,y,z]),np.array([a*c+b*s,u,a*s-b*c])
def onz(v,px,z0,k=0):o,d=ray(v,px);n=np.array([-k,0,1.]);t=(z0-(o[2]-k*o[0]))/(d[2]-k*d[0]);return o+d*t # plan z = z0 + k x
def ony(v,px,y):o,d=ray(v,px);return o+d*(y-o[1])/d[1]
if __name__=='__main__':
    P=np.array([c[1] for c in C]);Q=np.array([c[0] for c in C],float);best=None
    for z in(-1002,-998,-994):
        for x in(1500,1504,1508):
            for f in(700,950,1200):
                r=least_squares(lambda v:np.r_[(proj(v,P)-Q).ravel(),(v[1]-1552.0)*25],[x,1552.1,z,0,.2,f],loss='soft_l1',f_scale=12)
                if best is None or r.cost<best.cost:best=r
    v=best.x;print('caméra',v.round(3),'écarts px',(proj(v,P)-Q).round(0).tolist(),'champ',round(math.degrees(2*math.atan(Wp/2/v[5]))));np.save('osm/cam.npy',v)
    for n,px in dict(g9a=(477,775),g9b=(608,775),g1a=(670,768),g1b=(808,770),g2b=(982,772),coin9=(658,768),coin1734=(1080,770),g3a=(1180,820),g3b=(1366,824),bas1=(1012,772)).items():print(n,ony(v,px,1549.65).round(2))
