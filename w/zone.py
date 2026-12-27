import sys,cv2,numpy as np,subprocess,json,math
sys.path.insert(0,'/home/claude/w')
from fac import AP,K,X0,X1,Y0,Y1,buildings,MNS,MNT,M,W2,H2
# fenêtre monde (m) -> image IGN
def ortho(x0,x1,z0,z1,pp,layer='ORTHOIMAGERY.ORTHOPHOTOS',out='ref/o.jpg'):
    mxx=lambda x:x/K+(X0+X1)/2;myy=lambda z:-z/K+(Y0+Y1)/2
    w=int((x1-x0)*pp);h=int((z1-z0)*pp)
    u=f"https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS={layer}&STYLES=&CRS=EPSG:3857&BBOX={mxx(x0)},{myy(z1)},{mxx(x1)},{myy(z0)}&WIDTH={w}&HEIGHT={h}&FORMAT=image/jpeg"
    subprocess.run(['curl','-sS','-m','90','-o',out,u]);return cv2.imread(out)
def grille(im,x0,z0,pp,st=10):
    h,w=im.shape[:2]
    for x in range(int(math.ceil(x0/st)*st),int(x0+w/pp)+1,st):cv2.line(im,(int((x-x0)*pp),0),(int((x-x0)*pp),h),(255,255,0),1);cv2.putText(im,str(x),(int((x-x0)*pp)+2,12),0,.42,(0,255,255),1)
    for z in range(int(math.ceil(z0/st)*st),int(z0+h/pp)+1,st):cv2.line(im,(0,int((z-z0)*pp)),(w,int((z-z0)*pp)),(255,255,0),1);cv2.putText(im,str(z),(2,int((z-z0)*pp)-2),0,.42,(0,255,255),1)
    return im
if __name__=='__main__':
    x0,x1,z0,z1=1515,1675,-1060,-930;pp=9
    im=ortho(x0,x1,z0,z1,pp);cv2.imwrite('ref/z_brut.jpg',im);g=grille(im.copy(),x0,z0,pp)
    for i,(b,q) in enumerate(buildings()):
        c=q.mean(0)
        if x0<c[0]<x1 and z0<c[1]<z1:cv2.polylines(g,[np.round((q-[x0,z0])*pp).astype(int)],True,(0,0,255),2);cv2.putText(g,str(i),tuple(np.round((c-[x0,z0])*pp).astype(int)),0,.55,(0,0,255),2);print(i,c.round(1),{k:b[k] for k in('s','z','k','e') if k in b})
    cv2.imwrite('ref/z_id.jpg',g)
