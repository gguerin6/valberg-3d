# télécharge une couche WMS-raster IGN sur l'emprise, en EPSG:3857, par dalles
import sys,math,os,time,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlencode
R=6378137;mx=lambda lo:R*math.radians(lo);my=lambda la:R*math.log(math.tan(math.pi/4+math.radians(la)/2))
BB=(6.890,44.046,7.010,44.118)
def grid(nx,bb=BB):
    x0,x1,y0,y1=mx(bb[0]),mx(bb[2]),my(bb[1]),my(bb[3]);return x0,x1,y0,y1,round(nx*(y1-y0)/(x1-x0))
def fetch(layer,nx,out,kind,bb=BB,T=1600,style='normal'):
    import cv2
    x0,x1,y0,y1,ny=grid(nx,bb);A=np.zeros((ny,nx,3),np.uint8) if kind=='rgb' else np.full((ny,nx),np.nan,np.float32)
    jobs=[(i,j,min(T,nx-i),min(T,ny-j)) for j in range(0,ny,T) for i in range(0,nx,T)]
    def go(t):
        i,j,w,h=t;b=(x0+(x1-x0)*i/nx,y1-(y1-y0)*(j+h)/ny,x0+(x1-x0)*(i+w)/nx,y1-(y1-y0)*j/ny)
        u='https://data.geopf.fr/wms-r/wms?'+urlencode(dict(SERVICE='WMS',VERSION='1.3.0',REQUEST='GetMap',LAYERS=layer,STYLES=style,CRS='EPSG:3857',BBOX=','.join('%.4f'%v for v in b),WIDTH=w,HEIGHT=h,FORMAT='image/jpeg' if kind=='rgb' else 'image/x-bil;bits=32'))
        for k in range(6):
            f=f'/tmp/t_{os.getpid()}_{i}_{j}';r=subprocess.run(['curl','-sS','-m','180','-o',f,'-w','%{http_code}',u],capture_output=True,text=True)
            d=open(f,'rb').read() if os.path.exists(f) else b''
            if r.stdout=='200':
                if kind=='rgb':
                    im=cv2.imdecode(np.frombuffer(d,np.uint8),1)
                    if im is not None and im.shape[:2]==(h,w):A[j:j+h,i:i+w]=im;os.remove(f);return 1
                elif len(d)==w*h*4:A[j:j+h,i:i+w]=np.frombuffer(d,'<f4').reshape(h,w);os.remove(f);return 1
            err=(r.stdout,r.stderr[-200:],d[:200]);time.sleep(2+3*k)
        print('ECHEC',t,err);return 0
    with ThreadPoolExecutor(4) as p:ok=sum(p.map(go,jobs))
    np.save(out,A);print(layer,nx,ny,ok,'/',len(jobs),'dalles')
    if kind!='rgb':
        g=A[(A>-90)&(A<9000)];print(' valides',round(g.size/A.size,4),g.min() if g.size else None,g.max() if g.size else None)
    return A
if __name__=='__main__':
    a=sys.argv;fetch(a[1],int(a[2]),a[3],a[4],tuple(map(float,a[5].split(','))) if len(a)>5 else BB,style=a[6] if len(a)>6 else 'normal')
