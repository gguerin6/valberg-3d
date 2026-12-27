# tracé au sol relevé : pixels de la vue de référence -> mètres
import numpy as np,math,cv2
v=np.load('/home/claude/w/osm/cam.npy');c_=dict(np.load('/home/claude/w/osm/cour0.npz'))
def gy(x,z):
    i=np.interp(x,c_['x'],np.arange(len(c_['x'])));j=np.interp(z,c_['z'],np.arange(len(c_['z'])));return float(cv2.remap(c_['y'].astype(np.float32),np.float32([[i]]),np.float32([[j]]),cv2.INTER_LINEAR)[0,0])
def ground(px,py):
    a,e,F=v[3],v[4],v[5];u=(px-952.5)/F;w=(493.5-py)/F;ce,se=math.cos(e),math.sin(e);b=ce-w*se;q=se+w*ce;d=np.array([u*math.cos(a)+b*math.sin(a),q,u*math.sin(a)-b*math.cos(a)]);y=1550.3
    for _ in range(12):t=(y-v[1])/d[1];p=v[:3]+d*t;y=.5*y+.5*gy(p[0],p[2])
    return p[0],p[2]
if __name__=='__main__':
    for p in((420,775),(640,775),(1010,780),(1090,860),(1010,905),(640,800),(530,880),(915,910),(300,925),(520,885),(950,955),(1450,940),(1850,980),(1140,795),(1170,825),(1360,830),(100,850),(240,800),(470,770),(30,880)):print(p,'X %.2f Z %.2f'%ground(*p))
    print(c_['x'][[0,-1]],c_['z'][[0,-1]]);print(np.round(c_['y'][::3,::6],2))
