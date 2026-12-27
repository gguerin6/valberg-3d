# matières de neige : 6 couches (normale xz + hauteur), et planche de particules éclairées
import numpy as np,cv2,os
from scipy.ndimage import gaussian_filter as G,map_coordinates
from scipy.fft import fft2,ifft2
D='/home/claude/w/tex/snow/';S='/home/claude/w/v8/site/d/';N=1024;rng=np.random.default_rng(5)
rs=lambda a:cv2.resize(a.astype(np.float32),(N,N),interpolation=cv2.INTER_AREA)
nrm=lambda h:(h-np.percentile(h,1))/(np.percentile(h,99)-np.percentile(h,1)+1e-9)
def bruit(e,lo=0,hi=1e9): # bruit périodique en 1/f^e
    fx=np.fft.fftfreq(N)*N;f=np.hypot(*np.meshgrid(fx,fx));f[0,0]=1;a=f**-e*((f>=lo)&(f<=hi));a[0,0]=0;h=np.real(ifft2(a*np.exp(2j*np.pi*rng.random((N,N)))));return h/h.std()
def scan(n,h,m=1.):
    a=rs(cv2.imread(D+n))/127.5-1;H=nrm(rs(cv2.imread(D+h,-1) if cv2.imread(D+h,-1).ndim==2 else cv2.imread(D+h,-1)[...,0]));return np.dstack([a[...,2]*m,-a[...,1]*m,H])
def der(h,px): # hauteur en m, taille du pixel en m
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/(2*px);gz=(np.roll(h,-1,0)-np.roll(h,1,0))/(2*px);l=np.sqrt(1+gx*gx+gz*gz);return -gx/l,-gz/l
L=[scan('snow_02_n.jpg','snow_02_h.png'),scan('snow_field_aerial_n.jpg','snow_field_aerial_h.png',1.5),scan('snow_03_n.jpg','snow_03_h.png'),scan('Snow013_2K-JPG_NormalGL.jpg','Snow013_2K-JPG_Displacement.jpg',1.4)]
# velours de dameuse : 1,28 m, 20 sillons, crêtes émiettées
T=1.28;px=T/N;y,x=np.mgrid[0:N,0:N]/N;w=bruit(2.2,1,9)*.0010+bruit(1.6,4,40)*.0005;ph=(x+w/T)*20;s=np.abs(np.sin(np.pi*ph));rid=1-(1-s)**1.7
br=np.clip(.86+.14*bruit(1.5,2,60),.35,1.15);mie=nrm(rs(cv2.imread(D+'snow_03_h.png',-1)[...,0]));grain=nrm(rs(cv2.imread(D+'snow_02_h.png',-1)[...,0]));grain-=G(grain,12,mode='wrap')
eb=(G((bruit(.6,6,90)>1.55).astype(float),2.2,mode='wrap')>.18).astype(float);eb=G(eb,2.5,mode='wrap');h=.021*rid*br*(1-.65*eb)+.006*(mie-.5)*(.25+1.6*eb)+.010*grain+.0012*bruit(1.1,40,400)
h=G(h,.8,mode='wrap');a,b=der(h,px);L.append(np.dstack([a,b,nrm(h)]))
# poudreuse déjà skiée : 10,24 m, virages en S de plusieurs skieurs
T=10.24;px=T/N;cre=np.zeros((N,N));bou=np.zeros((N,N));X=x*T;Y=y*T
for k in range(9):
    x0=rng.random()*T;A=.25+rng.random()*.75;n=rng.integers(1,4);p=rng.random()*6.28;d=.10+.10*rng.random();e=.15+.13*rng.random();q=1/(1+.0*Y);sl=rng.integers(-1,2)
    for sd in(-1,1):
        c=x0+A*np.sin(2*np.pi*n*y+p)+.12*np.sin(2*np.pi*(n+2)*y+2*p)+sl*y*T+sd*e*.5;pe=2*np.pi*n*A/T*np.cos(2*np.pi*n*y+p)+sl;u=((X-c+T/2)%T-T/2)/np.sqrt(1+pe*pe);w_=.055+.03*np.abs(np.sin(2*np.pi*n*y+p))
        t=np.clip(1-(np.abs(u)/w_)**2.2,0,1)**.6;cre=np.maximum(cre,t*d);sg=np.sign(np.sin(2*np.pi*n*y+p));o=u*sg;bou=np.maximum(bou,np.exp(-((o-w_*1.7)/.055)**2)*d*.42+np.exp(-((o+w_*1.7)/.045)**2)*d*.16)
h=np.where(cre>.012,-cre,bou)+.030*bruit(2.4,1,12)*.6+.05*(mie-.5)*np.clip(bou*9,0,1)*.6+.012*(cv2.resize(np.tile(grain,(2,2)).astype(np.float32),(N,N),interpolation=cv2.INTER_AREA));h=G(h,1.0,mode='wrap');a,b=der(h,px);L.append(np.dstack([a,b,nrm(h)]))
out=np.vstack([np.dstack([l[...,0]*.5+.5,l[...,1]*.5+.5,l[...,2]]) for l in L]).clip(0,1)
cv2.imwrite(S+'neige_n.webp',(out[...,::-1]*255).round().astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88]);print(out.shape,os.path.getsize(S+'neige_n.webp')//1000,'Ko')
sun=np.array([-.55,-.35,.55]);sun/=np.linalg.norm(sun);v=[]
for l in L:n=np.dstack([l[...,0],l[...,1],np.sqrt(np.clip(1-l[...,0]**2-l[...,1]**2,0,1))]);v.append(cv2.resize((np.clip(n@sun,0,1)*300).clip(0,255).astype(np.uint8),(640,640),interpolation=cv2.INTER_AREA))
cv2.imwrite('ref/nn.jpg',np.vstack([np.hstack(v[:3]),np.hstack(v[3:])]))
# --- particules : volumes 3D rendus avec leur propre ombre
def vol(seed,ec,al=(1,1),R=.40):
    r=np.random.default_rng(seed);n=128;fx=np.fft.fftfreq(n)*n;f=np.sqrt(fx[:,None,None]**2+fx[None,:,None]**2+fx[None,None,:]**2);f[0,0,0]=1
    def no(e,lo,hi):a=f**-e*((f>=lo)&(f<=hi));h=np.real(np.fft.ifftn(a*np.exp(2j*np.pi*r.random((n,n,n)))));return h/h.std()
    b=no(2.0,2,6);d=np.abs(no(2.1,4,50));q=(np.mgrid[0:n,0:n,0:n]+.5)/n-.5;rr=np.sqrt((q[0]/al[1])**2+(q[1]/al[0])**2+q[2]**2)
    return np.clip((R-rr)/R*1.9+b*.30-d*.38-ec,0,1)**1.2
def rend(d,k):
    n=d.shape[0];t=np.exp(-np.cumsum(d[:,:,::-1],2)*k)[:,:,::-1];haut=np.exp(-np.cumsum(d,0)*k*.55);cote=np.exp(-np.cumsum(d,1)*k*.55);w=d*k*t;A=1-np.exp(-d.sum(2)*k);m=lambda L:(w*L).sum(2)/(w.sum(2)+1e-6)
    return np.dstack([A,m(haut),m(cote)])
C=[]
for s in(3,8):
    for e in(.02,.16,.32,.50):C.append(rend(vol(s,e),.10))
for s in(21,22,23,24):C.append(rend(vol(s,.42,(1.15,.55),.44),.22)) # gerbes effilées
for s in range(4): # mottes et cristaux
    r=np.random.default_rng(60+s);n=128;im=np.zeros((n,n,3));yy,xx=np.mgrid[0:n,0:n]
    for _ in range([1,5,14,34][s]):
        c=r.normal(64,[2,16,20,24][s],2);R=[40,13,7,3.2][s]*(.6+.7*r.random());an=np.arctan2(yy-c[1],xx-c[0]);k=R*(1+.16*np.sin(3*an+r.random()*6)+.10*np.sin(7*an+r.random()*6)+.05*np.sin(13*an+r.random()*6));dd=np.hypot(xx-c[0],yy-c[1])/k;m=np.clip((1-dd)*R*.5,0,1);z=np.sqrt(np.clip(1-dd**2,0,1));im=im*(1-m[...,None])+m[...,None]*np.dstack([np.ones((n,n)),np.clip(.5-.5*(yy-c[1])/R+.1*z,0,1),np.clip(.5-.5*(xx-c[0])/R,0,1)])
    C.append(im)
f=lambda c:cv2.resize(c.astype(np.float32),(256,256),interpolation=cv2.INTER_CUBIC)
e=np.clip(np.minimum(np.minimum(np.arange(256),255-np.arange(256))[:,None],np.minimum(np.arange(256),255-np.arange(256))[None])/14,0,1)
P=np.vstack([np.hstack([f(C[i*4+j])*np.dstack([e,np.ones((256,256)),np.ones((256,256))]) for j in range(4)]) for i in range(4)]).clip(0,1)
cv2.imwrite(S+'neige_p.webp',(P[...,::-1]*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,86]);print(os.path.getsize(S+'neige_p.webp')//1000,'Ko');bg=np.array([.30,.45,.70]);cv2.imwrite('ref/np.jpg',((bg*(1-P[...,:1])+P[...,:1]*(.45+.55*P[...,1:2]))[...,::-1]*255).astype(np.uint8))
