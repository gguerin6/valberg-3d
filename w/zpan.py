import sys;sys.path.insert(0,'/home/claude/w')
from fac import *
R_=6378137
def LL(x,z):return math.degrees(((x/K+(X0+X1)/2))/R_),math.degrees(2*math.atan(math.exp((-z/K+(Y0+Y1)/2)/R_))-math.pi/2)
if __name__=='__main__':
    hd=set(f[:-4] for f in os.listdir('hd'))
    for o in sorted(loadposes(),key=lambda o:(o['t'],)):
        if 1510<o['X']<1680 and -1065<o['Z']<-925:print(o['id'][:8],o['t'][:16],round(o['X'],1),round(o['Y'],1),round(o['Z'],1),'cap %.0f'%(math.degrees(o['yaw'])%360),'inl %.2f'%o.get('inl',0),'HD' if o['id'] in hd else '')
    print({n:'%.6f,%.6f'%LL(*p)[::-1] for n,p in dict(a=(1552,-996),b=(1574,-984),c=(1590,-979),d=(1610,-980),e=(1630,-986),f=(1590,-1003),g=(1600,-965),h=(1590,-1018),i=(1628,-968),j=(1602,-946),k=(1560,-960),l=(1605,-1012)).items()})
