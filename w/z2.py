from redr import *
from zone import ortho,grille
def E_(i,e):q=foot(i);n=len(q);return q[(e+1)%n],q[e]
def S(i,e,k,off,ext,y0,y1,pp,t=''):
    p,r=E_(i,e);return regle(mur(k,p,r,y0,y1,pp,ext,off),y1,pp,ext,f'{i} e{e} {k} off{off}')
pile([S(1743,2,'c10e1dea',-1.04,1,1552.8,1564,70),S(1743,2,'db74f8d9',-1.04,3.5,1552.8,1564.5,60)],'ref/n1.jpg')
pile([S(1772,1,'997bc64f',-1.,2.5,1550.4,1561,65),S(45,0,'38c9723d',-1.6,1,1550.5,1560,60),S(45,1,'a11a8965',-.9,7.5,1549.3,1557.5,62)],'ref/n2.jpg')
pile([S(75,2,'cce041a3',-1.9,1,1547,1555,75),S(2518,1,'6177d21d',-.6,1.5,1549.2,1557.5,70),S(2518,0,'d22303f7',-1.6,2,1549.2,1558,75)],'ref/n3.jpg')
x0,x1,z0,z1=1603,1652,-993,-955
a=grille(ortho(x0,x1,z0,z1,22),x0,z0,22,2)
i0,i1=int((x0+W2/2)/M),int((x1+W2/2)/M);j0,j1=int((z0+H2/2)/M),int((z1+H2/2)/M);h=np.array(MNS[j0:j1,i0:i1]-MNT[j0:j1,i0:i1]);h=cv2.resize(np.clip(h/8*255,0,255).astype(np.uint8),(a.shape[1],a.shape[0]),interpolation=0);h=grille(cv2.applyColorMap(h,cv2.COLORMAP_TURBO),x0,z0,22,2)
cv2.imwrite('ref/n4.jpg',np.vstack([a,h]))
x0,x1,z0,z1=1562,1616,-1016,-955;cv2.imwrite('ref/n5.jpg',grille(ortho(x0,x1,z0,z1,24),x0,z0,24,2))
