# relevé laser IGN (MNS et MNT) et photo aérienne sur le cadre des Launes, au pas de 0,5 m du jeu
import subprocess,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0,'..');import com
K,cx,cy=com.K,com.cx,com.cy
BX=(1960,3460,-1920,-1120);ST=.5;T=500 # tuiles de 250 m
W=int((BX[1]-BX[0])/ST);H=int((BX[3]-BX[2])/ST)
def go(a):
    k,i,j=a;x0=BX[0]+i*T*ST;z0=BX[2]+j*T*ST;w=min(T,W-i*T);h=min(T,H-j*T)
    b=(x0/K+cx,-(z0+h*ST)/K+cy,(x0+w*ST)/K+cx,-z0/K+cy);f=f't_{k}_{i}_{j}.bin'
    lay={'S':'IGNF_LIDAR-HD_MNS_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93','T':'IGNF_LIDAR-HD_MNT_ELEVATION.ELEVATIONGRIDCOVERAGE.LAMB93'}[k]
    u=f"https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS={lay}&STYLES=normal&CRS=EPSG:3857&BBOX={','.join('%.3f'%v for v in b)}&WIDTH={w}&HEIGHT={h}&FORMAT=image/x-bil;bits=32"
    for _ in range(3):
        subprocess.run(['curl','-4','-sS','-m','40','-A','reader/1.0','-o',f,u]);d=open(f,'rb').read()
        if len(d)==w*h*4:return k,i,j,np.frombuffer(d,'<f4').reshape(h,w)
    print(a,len(d),d[:300]);return k,i,j,np.full((h,w),np.nan,'f4')
if __name__=='__main__':
    N=[(k,i,j) for k in'ST' for i in range(-(-W//T)) for j in range(-(-H//T))]
    with ThreadPoolExecutor(4) as p:R=list(p.map(go,N))
    for k in'ST':
        A=np.zeros((H,W),'f4')
        for q,i,j,a in R:
            if q==k:A[j*T:j*T+a.shape[0],i*T:i*T+a.shape[1]]=a
        np.save(f'MN{k}.npy',A);print(k,A.shape,np.nanmin(A),np.nanmax(A),np.isnan(A).sum())
