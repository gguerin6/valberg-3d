# sol de la place des Launes : niveaux laser, plan relevé sur la photo aérienne IGN (mètres du site)
import numpy as np,cv2,math
from cour import zg
ST=.5;X0_,X1_,Z0_,Z1_=1541.,1661.,-1023.,-941.;gx=np.arange(X0_,X1_+.01,ST);gz=np.arange(Z0_,Z1_+.01,ST);X,Z=np.meshgrid(gx,gz)
PP=20;GW=int((X1_-X0_)*PP);GH=int((Z1_-Z0_)*PP)
RTE=[(1541,-1003.4),(1548,-1000.2),(1556,-996.9),(1562,-995.2),(1568,-992.7),(1572,-989),(1576,-985.6),(1580,-981.8),(1584,-979.5),(1590,-977.8),(1596,-977.6),(1602,-978.8),(1607.7,-980.2),(1610.5,-985),(1614,-985.6),(1620,-987),(1628,-988),(1636,-989.6),(1646,-992.4),(1654,-995.6),(1661,-999),(1661,-990.6),(1654,-988),(1648,-985.4),(1642,-984),(1636,-981),(1630,-978.3),(1622,-976.4),(1615.5,-974.9),(1606,-972.1),(1600,-970.6),(1594,-970.1),(1588,-970.8),(1584,-972.1),(1580,-974.1),(1576,-976.8),(1572,-979.8),(1566,-984),(1560,-987.6),(1552,-990.6),(1541,-994.6)]
ILN=[(1580.7,-990.8),(1584,-992.1),(1588,-992.6),(1592,-992),(1596,-989.8),(1600,-986),(1604,-982.6),(1606.6,-980.6),(1602,-979.4),(1596,-978.2),(1590,-978.4),(1584.4,-980.1),(1581,-982.2),(1579,-984),(1580.8,-986)]
ILO=[(1573.4,-988.2),(1575.5,-989.6),(1578.6,-990.2),(1576.6,-987.6),(1575.6,-986.8)]
ILS=[(1573.2,-976.2),(1571.4,-973.4),(1572.6,-970.6),(1574.3,-969),(1576.5,-969.1),(1580,-965.6),(1584,-963.8),(1588,-963.1),(1592,-963.9),(1594,-964.4),(1596,-963.7),(1598.4,-965),(1601,-967.1),(1602.8,-969.9),(1598,-969.7),(1590,-970),(1584,-971.4),(1580,-973.4),(1576,-976)]
PKN=[(1568.6,-993),(1569.6,-996.6),(1573.8,-1000.1),(1578,-1001.8),(1584,-1002.4),(1590,-1001.8),(1594,-1000.2),(1598,-997),(1602,-993.6),(1606.2,-990.2),(1609.6,-987.6),(1610.5,-985),(1607.5,-980.2),(1596,-978),(1582,-980.4),(1576,-985.6)]
PKS=[(1566,-984),(1568.8,-980.2),(1573,-979),(1577,-976),(1588,-970.6),(1600,-970.4),(1604.4,-971.6),(1605.8,-966),(1606.2,-962),(1604,-957.6),(1599.5,-954.8),(1590,-952.6),(1580,-953),(1574,-954.2),(1568,-957.4),(1565.2,-962),(1564.4,-969),(1565.9,-975),(1565,-981)]
RUE=[(1541,-1019.6),(1560,-1020.1),(1570,-1018.8),(1584,-1017.6),(1590,-1016),(1594,-1013.6),(1598.4,-1011.6),(1601.4,-1012.6),(1604,-1021),(1608,-1021),(1605.2,-1010),(1604.6,-1005.4),(1607.4,-1000),(1611.4,-997),(1616,-996.4),(1627,-996.6),(1633,-997),(1637,-999),(1640,-1004),(1641,-1012),(1639,-1020),(1642,-1020.6),(1644,-1012),(1643,-1003),(1638,-995.6),(1632,-992.4),(1620,-992),(1613.4,-990.6),(1613.6,-986),(1611.4,-985),(1612.4,-989.4),(1609.4,-989),(1606.4,-991.8),(1600.6,-997.4),(1594.4,-1003.4),(1586,-1009),(1575,-1012.6),(1566.4,-1014.6),(1566.2,-1003.4),(1565.4,-997.2),(1569,-994),(1566,-992),(1556,-996),(1559.6,-998),(1561.2,-1006),(1561.4,-1014.8),(1553,-1016.2),(1541,-1016)]
TRR=[(1604.6,-970.8),(1607,-965.4),(1612.4,-969.4),(1616.4,-966),(1622,-970.6),(1624,-973),(1621.4,-976.2),(1615.5,-974.7)]
SAG=[(1636,-981.2),(1634.8,-974.4),(1635.4,-969.4),(1633.8,-964.8),(1628.6,-961.8),(1620.4,-957.2),(1612,-951.8),(1600,-945.2),(1592,-941),(1601,-941),(1610,-945.6),(1622,-952.6),(1631,-957.6),(1638,-960.8),(1646,-962),(1653,-961),(1661,-961.4),(1661,-965.6),(1656,-968),(1653.8,-974),(1656,-982),(1661,-988),(1661,-991),(1648,-985.6),(1642,-984.2)]
CHA=[(1637,-980.6),(1639.6,-974.8),(1642,-971),(1644.8,-969.6),(1648.4,-970.4),(1650.2,-973.4),(1648.2,-977.8),(1645.4,-983.2),(1641.6,-983.6)]
TOI=[(1586.4,-953.4),(1590.2,-954),(1590.8,-950),(1587,-948)]
sx=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def pm(P,w=GW,h=GH,pp=PP):
    m=np.zeros((h,w),np.uint8);q=(np.array(P,float)-[X0_,Z0_])*pp-.5;cv2.fillPoly(m,[np.round(q*16).astype(np.int32)],255,cv2.LINE_AA,4);return m.astype(np.float32)/255
def nz_(s,k,w=GW,h=GH):return cv2.resize(np.random.default_rng(k).random((max(2,h//s+2),max(2,w//s+2))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
# ---- niveaux
Y0=np.array([zg(a,b) for a,b in zip(X,Z)]).astype(np.float64);Yg=cv2.GaussianBlur(Y0,(0,0),1.6);n_=(len(gx),len(gz))
def pg_(P):return pm(P,n_[0],n_[1],1/ST)
def plan(P,deg=2):
    m=pg_(P)>.6;m=cv2.erode(m.astype(np.uint8),np.ones((3,3)))>0;x=(X-1595)/30;z=(Z+980)/30;A=np.stack([np.ones_like(x),x,z,x*x,x*z,z*z,x**3,x*x*z,x*z*z,z**3][:{1:3,2:6,3:10}[deg]],-1);y=Yg[m];a=A[m];w=np.ones(len(y))
    for _ in range(8):c=np.linalg.lstsq(a*w[:,None],y*w,rcond=None)[0];r=y-a@c;w=1/np.maximum(.03,np.abs(r))**.5
    return A@c,m
for P,d,ma in((RTE,3,.5),(PKN,1,.5),(PKS,2,.5),(SAG,3,.5),(TRR,1,.4),(CHA,1,.3)):
    y,m=plan(P,d);k=cv2.GaussianBlur(np.maximum(pg_(P),0),(0,0),.9);k=sx(.3,.75,k);Yg=Yg*(1-k)+np.clip(y,Yg-ma,Yg+ma)*k
def poly_d(P,x,z): # distance signée à une ligne brisée, positive à gauche du sens de parcours
    b=np.full(np.shape(x),1e9);s=np.zeros(np.shape(x))
    for (ax,az),(bx,bz) in zip(P,P[1:]):
        dx,dz=bx-ax,bz-az;L=dx*dx+dz*dz;t=np.clip(((x-ax)*dx+(z-az)*dz)/L,0,1);d=np.hypot(x-ax-t*dx,z-az-t*dz);c=np.sign(dx*(z-az)-dz*(x-ax));k=d<b;b=np.where(k,d,b);s=np.where(k,c,s)
    return b*s
ROB=[(1569.8,-997.4),(1574,-1000.7),(1578,-1002.4),(1584,-1003),(1590,-1002.4),(1592,-1001.6)] # rang bas de rochers
ROH=[(1571.5,-1005.4),(1576,-1007.4),(1580,-1008.1),(1584,-1008.2),(1587.4,-1006.6)]
MUR=[(1592,-1001.6),(1595,-999.9),(1598.6,-996.9),(1602.6,-993.4),(1606.9,-989.6)]
# talus : terrasse basse des tables (≈1551,1), puis pente jusqu'à la rue
db=-poly_d(ROB,X,Z);dh=-poly_d(ROH,X,Z);tb=(X>1569)&(X<1592.5)&(Z<-997)&(Z>-1014)
ter=(db>.25)&tb;Yg=np.where(ter,np.where(dh>.25,np.maximum(1551.95,np.minimum(Yg,1553.2)),np.clip(Yg,1551.0,1551.25)),Yg);Yg=np.where(tb&(db<=.25)&(db>-1.5)&(X>1571),np.minimum(Yg,1550.35),Yg)
dm=-poly_d(MUR,X,Z);tm=(X>1591.5)&(X<1607.5)&(Z>-1006)&(Z<-988);ym=np.interp(X,[1590,1598,1604,1608],[1551.75,1551.75,1551.45,1551.1]);Yg=np.where(tm&(dm>.2)&(dm<3),np.maximum(np.minimum(Yg,ym+.15+.18*np.maximum(dm-.2,0)),ym-.02),Yg);Yg=np.where(tm&(dm<=.2)&(dm>-2.5),np.minimum(Yg,1550.65),Yg)
# muret devant le chalet blanc
MCH=[(1616.6,-990.9),(1617.8,-988.9),(1621,-987.9),(1627,-988.9),(1633.4,-990.4)]
dc=-poly_d(MCH,X,Z);zc=(X>1616.4)&(X<1634.5)&(Z<-984)&(Z>-997);bas=np.interp(X,[1616,1634],[1550.62,1550.72]);Yg=np.where(zc&(dc<=.2)&(dc>-3.5),np.minimum(Yg,bas),Yg);Yg=np.where(zc&(dc>.2),np.maximum(Yg,bas+1.12-.10*np.maximum(dc-1.5,0)),Yg)
Yg=cv2.GaussianBlur(Yg,(0,0),.45)
edge=np.minimum.reduce([X-X0_,X1_-X,Z-Z0_,Z1_-Z])
def masques():
    n1,n2,n3,n4=nz_(90,1),nz_(26,2),nz_(8,3),nz_(3,4);xx,zz=np.meshgrid(X0_+(np.arange(GW)+.5)/PP,Z0_+(np.arange(GH)+.5)/PP);nn=n1*.35+n2*.35+n3*.20+n4*.10
    jig=(n2-.5)*.5+(n3-.5)*.25
    def mp(P,b=9):return sx(.40,.60,cv2.GaussianBlur(pm(P),(0,0),b))
    rte,rue,pn,ps,sag,trr,cha=[mp(P) for P in(RTE,RUE,PKN,PKS,SAG,TRR,CHA)];il=np.maximum.reduce([mp(ILN),mp(ILS),mp(ILO)])
    noir=np.maximum.reduce([rte,rue,pn,ps,sag,trr])*(1-il)*(1-cha);noir=np.where(rte>.5,np.maximum(noir,rte*(1-il)),noir)
    dist=lambda P:cv2.distanceTransform((pm(P)>.5).astype(np.uint8),cv2.DIST_L2,5)/PP
    orn=lambda d,c,w,k:sum(np.exp(-((d+jig*.7-q)/w)**2)*(.75+.5*(n1-.5)) for q in c)
    dn=cv2.distanceTransform((np.maximum(pm(ILN),pm(ILO))<.5).astype(np.uint8),cv2.DIST_L2,5)/PP;ds=cv2.distanceTransform((pm(ILS)<.5).astype(np.uint8),cv2.DIST_L2,5)/PP
    tn=orn(dn,(2.2,3.9),.24,1)*(.25+1.1*sx(.38,.6,nz_(110,61)))+orn(dn+.22*(xx-1590)*.12,(1.4,4.8,6.1),.16,1)*sx(.42,.62,nz_(70,62));ts=orn(ds,(2.4,4.1),.24,2)*(.25+1.1*sx(.38,.6,nz_(110,63)))+orn(ds+.25*(xx-1588)*.12,(1.3,5.4,7.3),.16,2)*sx(.42,.62,nz_(70,64));du=dist(RUE);tu=orn(du,(1.0,2.6),.55,3);dg=dist(SAG);tg=orn(dg,(1.1,2.7),.5,4)
    dr=dist(RTE)
    c=np.full(xx.shape,1.,np.float32) # couverture de neige
    c=np.where(pn>.5,.72-.60*np.clip(tn,0,1),c);c=np.where(ps>.5,.76-.60*np.clip(ts,0,1),c);c=np.where(rue>.5,.50-.40*np.clip(tu,0,1),c);c=np.where(sag>.5,.62-.52*np.clip(tg,0,1),c);c=np.where(trr>.5,.88,c);c=np.where((cha>.5),.60,c)
    c=np.where(il>.5,.93,c)
    r_=np.where(rte>.5,.0+.8*sx(.42,.0,dr),0);c=np.where((rte>.5)&(il<.5),r_,c);c=cv2.GaussianBlur(c,(0,0),1.8)
    sud=sx(.0,.6,cv2.GaussianBlur(c,(0,0),1));neige=sx(-.13,.13,c-.30-nn*.62+.10);herbe=(1-np.clip(noir+cha,0,1));neige=np.where((noir<.5)&(cha<.5),np.maximum(neige,.0),neige)
    pel=sx(.63,.80,n1*.45+n2*.35+n3*.2)*herbe;neige*=1-.85*pel
    # peinture
    pt=np.zeros((GH,GW),np.uint8);S=16;Q=lambda P:np.round(((np.array(P,float)-[X0_,Z0_])*PP-.5)*S).astype(np.int32)
    def li(P,w):cv2.polylines(pt,[Q(P)],False,255,max(1,int(round(w*PP))),cv2.LINE_AA,4)
    li([(1567.8,-992.6),(1572,-988.8),(1576,-985.4),(1580,-981.6),(1584,-979.3),(1590,-977.6),(1596,-977.4),(1602,-978.6),(1607.6,-980)],.28);li([(1571.8,-980.2),(1576,-977),(1580,-974.3),(1584,-972.3),(1588,-971),(1594,-970.3),(1600,-970.8),(1606,-972.3),(1610,-973.5)],.28)
    def tir(P,on,off,w,o=0):
        P=np.array(P,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=o
        f=lambda s:(np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1]))
        while t+on<L[-1]:li([f(t),f(t+on/2),f(t+on)],w);t+=on+off
    tir([(1541,-999),(1552,-995),(1560,-991.6),(1568,-986.6),(1574,-981.4)],3,3.5,.13);tir([(1578,-978.6),(1584,-975.6),(1590,-974),(1597,-973.8),(1604,-975),(1611,-977)],2.4,2.8,.13);tir([(1617,-978.8),(1626,-981),(1636,-984.2),(1648,-988.8),(1660,-994)],3,3.4,.13);tir([(1614,-985.4),(1628,-987.4),(1640,-989.9),(1652,-994)],3,3.5,.18,3);tir([(1611.6,-974.2),(1622,-976.7),(1634,-980)],3,3.5,.18,1);tir([(1541,-1002.7),(1552,-998),(1562,-994.6)],3,3.5,.16)
    for k in range(6):a=np.array([1572.6,-979.5])+np.array([3.9,-5.2])*(k+.5)/6;d=np.array([.80,.60])*1.25;li([a-d,a+d],.5)
    for k in range(9):a=np.array([1614.9,-974.9])+np.array([-2.0,-8.0])*(k+.5)/9;d=np.array([.985,.17])*1.3;li([a-d,a+d],.5)
    peint=cv2.GaussianBlur(pt.astype(np.float32)/255,(0,0),.7)*(.35+.65*sx(.80,.55,n3*.35+n4*.45+n2*.2))
    mou=np.clip(rte*(.35+.9*sx(.45,.7,n1))+np.clip(tn+ts+tu+tg,0,1)*.9*(noir>.5),0,1)
    return np.stack([noir,peint,neige],-1),np.stack([mou,pel,np.clip(cha,0,1)],-1)
Yn=Yg.copy()
_h=pg_
hors=1-np.clip(np.maximum.reduce([pg_(P) for P in(RTE,RUE,PKN,PKS,SAG,TRR)])-np.maximum.reduce([pg_(P) for P in(ILN,ILS,ILO)]),0,1);nb=cv2.resize(np.random.default_rng(9).random((60,90)).astype(np.float64),n_,interpolation=cv2.INTER_CUBIC)-.5
Yn=Yg+cv2.GaussianBlur(hors,(0,0),.6)*(.13+.10*nb)
def SOL(x,z):return cv2.remap(Yn.astype(np.float32),((np.asarray(x)-X0_)/ST).astype(np.float32).reshape(1,-1),((np.asarray(z)-Z0_)/ST).astype(np.float32).reshape(1,-1),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)[0]
if __name__=='__main__':
    a,b=masques();cv2.imwrite('/home/claude/w/ref/mz.jpg',np.vstack([a,b])[...,::-1]*255);q=np.clip((Yn-1543)/13*255,0,255).astype(np.uint8);cv2.imwrite('/home/claude/w/ref/mh.png',cv2.resize(cv2.applyColorMap(q,cv2.COLORMAP_TURBO),None,fx=5,fy=5));print(a.shape,Yn.min(),Yn.max())
