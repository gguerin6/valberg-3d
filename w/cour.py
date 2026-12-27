# sol devant les maisons : niveaux, talus et tracé des matières (relevés à la main sur les vues de rue)
import numpy as np,cv2
from fac import W2,H2,M
_g=np.load('/home/claude/w/osm/ground.npz');_z=_g['z'].astype(np.float32)
def zg(x,z):return cv2.remap(_z,((np.asarray(x)+W2/2)/M-_g['i']).astype(np.float32).reshape(1,-1)*3-.5,((np.asarray(z)+H2/2)/M-_g['j']).astype(np.float32).reshape(1,-1)*3-.5,cv2.INTER_LINEAR)[0]
ST=.3;gx=np.round(np.arange(1488.4,1529.21,ST),3);gz=np.round(np.arange(-1011.4,-1004.19,ST),3);X,Z=np.meshgrid(gx,gz);Yg=zg(X.ravel(),Z.ravel()).reshape(X.shape)
lim=np.interp(X,[1488,1500.5,1505.2,1508.6,1511,1517,1520,1524.5,1529],[1550.86,1550.78,1550.74,1550.18,1550.12,1550.02,1549.94,1549.92,1549.86]);fr=np.clip((Z+1010.3)/2.6,0,1);fr=fr*fr*(3-2*fr);Yg=np.where(Z<-1007.6,lim*(1-fr)+np.minimum(Yg,lim)*fr,Yg);Yg=cv2.GaussianBlur(Yg.astype(np.float32),(0,0),1.6);Yg[:5]=lim[:5]
Lz=-1006.1+(1497.2-X)*.21;k=np.clip((Z+1007.05+.02*(1497-X))/(Lz+1007.1),0,1);tal=1550.60-.012*(1497-X)-.27*k
sx=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
est=sx(1498.75,1498.05,X)*sx(-1010.2,-1008.4,Z);inb=(Z<Lz-.02);Yb=np.where(inb,tal*est+Yg*(1-est),np.minimum(Yg,1550.02+.10*np.clip((X-1494)/4,0,1)))
_w=sx(1499.7,1498.3,X);Yg=Yb*_w+Yg*(1-_w);ou=sx(1491.7,1491.0,X)*(Z<-1006.3);Yg=np.where(ou>0,Yg*(1-ou)+ou*(1550.52+.78*np.clip((-1007.2-Z)/3.6,0,1)),Yg);Yg=np.where((X>1491.7)&(X<1496.8)&(Z<-1007.35),1550.45,Yg)
Yg=Yg.astype(np.float32);_b=cv2.GaussianBlur(Yg,(0,0),1.5);_w=sx(1497.3,1498.2,X)*sx(1501.0,1499.8,X)*sx(-1008.2,-1007.2,Z);Yg=(Yg*(1-_w)+_b*_w).astype(np.float32)
def SOL(x,z):return cv2.remap(Yg,((np.asarray(x)-gx[0])/ST).astype(np.float32).reshape(1,-1),((np.asarray(z)-gz[0])/ST).astype(np.float32).reshape(1,-1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
np.savez('/home/claude/w/osm/cour.npz',x=gx,z=gz,y=Yg)
PP=70;GW=int(round((gx[-1]-gx[0])*PP));GH=int(round((gz[-1]-gz[0])*PP))
def masques():
    from sol2 import ground
    rg=np.random.default_rng(5)
    def pt(P):return [(((x-gx[0])*PP),((z-gz[0])*PP)) for x,z in P]
    def poly(P,ref=True,mou=1.2,rug=9):
        m=np.zeros((GH,GW),np.uint8);q=np.array(pt([ground(*p) for p in P] if ref else P));Q=[]
        for a,b in zip(q,np.roll(q,-1,0)): # contour déchiqueté
            n=max(2,int(np.linalg.norm(b-a)/6));t=np.arange(n)/n;w=np.cumsum(rg.normal(0,1,n));w-=t*w[-1];nr=np.array([-(b-a)[1],(b-a)[0]])/(np.linalg.norm(b-a)+1e-6);Q+=[a+(b-a)*s+nr*np.clip(v*rug*.13,-rug,rug) for s,v in zip(t,w)]
        cv2.fillPoly(m,[np.round(np.array(Q)*8).astype(np.int32)],255,cv2.LINE_AA,3);return cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),mou)
    n=lambda s,k:cv2.resize(np.random.default_rng(k).random((GH//s+2,GW//s+2)).astype(np.float32),(GW,GH),interpolation=cv2.INTER_CUBIC)
    xx=gx[0]+(np.arange(GW)+.5)/PP;zz=gz[0]+(np.arange(GH)+.5)/PP;XX,ZZ=np.meshgrid(xx,zz)
    # dalle claire devant les garages, dalle de gauche, seuil du garage de droite
    clair=np.maximum.reduce([poly([(640,772),(1008,776),(1030,800),(1055,820),(1100,858),(1068,868),(1050,892),(985,900),(960,935),(880,925),(850,935),(700,942),(645,925),(640,900),(655,860),(672,825),(650,800)]),poly([(500,790),(600,770),(632,812),(625,828),(560,855),(520,880),(480,888),(330,905),(250,915),(180,870),(330,830)]),poly([(1210,824),(1368,826),(1385,842),(1330,853),(1255,855)]),poly([(1360,872),(1395,880),(1392,890),(1365,884)])])
    fend=np.maximum.reduce([poly([(1050,935),(1120,880),(1200,885),(1262,908),(1280,950),(1230,972),(1110,965),(1035,955)]),poly([(1345,920),(1400,945),(1400,970),(1345,950)]),poly([(1470,905),(1700,935),(1890,985),(1500,985),(1440,945)]),.7*poly([(500,880),(650,800),(668,830),(650,890),(600,935),(480,945),(470,910)])])
    grav=np.maximum(poly([(560,852),(632,826),(655,800),(675,822),(655,862),(640,900),(600,930),(490,945),(505,900)]),poly([(612,790),(660,795),(672,815),(640,812)]))
    rouil=np.maximum.reduce([poly([(985,905),(1040,905),(1050,925),(1000,935)],mou=9),poly([(1130,900),(1180,905),(1190,925),(1130,940)],mou=11),.8*poly([(725,878),(775,878),(770,890),(730,892)],mou=5),.7*poly([(430,905),(510,890),(480,960),(390,975)],mou=12)])*sx(.35,.62,n(14,12)*.6+n(6,13)*.4)*1.25
    lz=-1006.1+(1497.2-XX)*.21;herbe=((ZZ<lz-.02)&(XX<1498.35-.5*np.clip((-1008.4-ZZ)/1.0,0,1)+.25*(n(24,3)-.5))&(ZZ>-1009.7)).astype(np.float32);herbe=cv2.GaussianBlur(herbe,(0,0),4);herbe=np.maximum(herbe,.9*sx(.55,.75,n(30,8))*sx(1500.0,1500.4,XX)*sx(1501.0,1500.8,XX)*sx(-1009.6,-1010.4,ZZ))
    nn=n(40,1)*.5+n(16,2)*.32+n(7,4)*.18
    neige=sx(.53,.60,nn+.10*sx(1494.5,1491.0,XX)-.10*sx(-1006.7,-1007.2,ZZ)*(XX>1491.5)+.03)*herbe;neige=np.maximum(neige,sx(1492.0,1491.0,XX)*sx(.25,.42,nn))
    # reste de neige éparse sur la cour, près du bourrelet
    zb=-1007.45-.035*(XX-1504);neige=np.maximum(neige,sx(.52,.60,nn+.55*sx(.95,.35,np.abs(ZZ-zb))-.30)*(XX>1498.3));neige=np.maximum(neige,sx(.50,.58,nn+.55*sx(1.0,.35,np.abs(ZZ-lz-.62))-.30)*(XX<=1498.6)*(ZZ>lz+.1))
    neige=np.maximum(neige,sx(1516.8,1518.6,XX+1.2*(n(40,21)-.5))*sx(.50,.58,nn+.22*sx(-1009.6,-1008.0,ZZ)*sx(-1005.6,-1007.0,ZZ)+.10*sx(1521,1526,XX)-.03))
    for p in((590,797),(640,808),(652,848),(1015,908),(610,912)):x,z=ground(*p);r=np.hypot(XX-x,(ZZ-z)*1.5);neige=np.maximum(neige,sx(.17,.10,r+.22*(n(9,7)-.5)))
    route=sx(-1006.95,-1006.75,ZZ+.035*(XX-1504))*(XX>1498.6)+sx(.95,1.15,ZZ-lz)*(XX<=1498.6);dl=np.where(XX>1498.6,ZZ+.035*(XX-1504)+1006.55,ZZ-lz-1.45);ligne=sx(.075,.06,np.abs(dl))*sx(.30,.45,nn)
    mouille=np.clip(.6*sx(1514,1517,XX)*sx(.45,.6,n(50,31))+poly([(1100,860),(1060,815),(1170,828),(1400,900),(1905,960),(1905,987),(1290,987),(1200,890)],mou=14)*.9+.45*(1-clair)*sx(.42,.62,n(60,9)),0,1)
    return (np.stack([clair,fend,neige],-1),np.stack([herbe,np.maximum(mouille*.5,rouil),np.maximum(np.clip(grav,0,1)*.45,ligne)],-1),route)
if __name__=='__main__':
    a,b,r=masques();cv2.imwrite('/home/claude/w/ref/mask.jpg',np.vstack([a,b])[...,::-1]*255);print(a.shape,Yg.min(),Yg.max())
