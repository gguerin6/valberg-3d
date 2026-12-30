# aref.py : recadrages de panoramas Panoramax autour d'un point du monde ; python aref.py sortie.jpg '[[nom,id8,x,z,h,champ],…]'  (h : hauteur visée au-dessus du sol du véhicule, m)
import sys,json,math,os,glob,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
S='C:/valberg/travail/'
A={}
for f in glob.glob(S+'*/A.json'):
    for o in json.load(open(f)):
        if isinstance(o,dict) and 'hd' in o and 'W' in o:A.setdefault(o['id'],dict(o,f=os.path.basename(os.path.dirname(f))))
def tuile(n):
    i,a,b=n
    for d in('rel','va','be','fl','h11','h18'):
        p=f'{S}{d}/ti/{i}_{a}_{b}.jpg'
        if os.path.exists(p):return p
    p=f'{S}va/ti/{i}_{a}_{b}.jpg';t=p+f'.{os.getpid()}'
    subprocess.run(['curl','-4','-sS','-f','-m','25','-A','reader/1.0','-o',t,f"https://panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net/derivates/{i[:2]}/{i[2:4]}/{i[4:6]}/{i[6:8]}/{i[9:]}/tiles/{a}_{b}.jpg"],capture_output=True)
    if os.path.exists(t):os.replace(t,p);return p
def vue(o,az,el,fov,w=900,h=900):
    W=o['W'];nx=16 if W>9000 else 8;T=W//nx;f=w/2/math.tan(math.radians(fov)/2)
    cap=math.atan2(o['hd'][0],-o['hd'][1])+math.pi/2;u=(math.radians(az)-cap)/2/math.pi+.5
    X,Y=np.meshgrid(np.arange(w)-w/2,h/2-np.arange(h));e=math.radians(el);yy=Y*math.cos(e)+f*math.sin(e);zz=f*math.cos(e)-Y*math.sin(e)
    U=(u+np.arctan2(X,zz)/2/math.pi)%1;V=.5-np.arctan2(yy,np.hypot(X,zz))/math.pi;x=U*W;y=V*W/2;a=(x//T).astype(int)%nx;b=np.clip((y//T).astype(int),0,nx//2-1);k=a*100+b;R=np.zeros((h,w,3),'u1');N=np.unique(k)
    with ThreadPoolExecutor(8) as p:F=list(p.map(tuile,[(o['id'],int(q//100),int(q%100)) for q in N]))
    for q,g in zip(N,F):
        if g:
            im=np.asarray(Image.open(g).convert('RGB'));m=k==q;R[m]=im[np.clip((y[m]%T).astype(int),0,im.shape[0]-1),np.clip((x[m]%T).astype(int),0,im.shape[1]-1)]
    return Image.fromarray(R)
def par8(i):
    return next(o for k,o in A.items() if k.startswith(i))
if __name__=='__main__':
    L=json.loads(open(sys.argv[2]).read() if os.path.exists(sys.argv[2]) else sys.argv[2]);I=[];N=int(sys.argv[3]) if len(sys.argv)>3 else 5
    for t in L:
        nom,i,x,z,h,fov=t[:6];o=par8(i);dx,dz=x-o['x'],z-o['z'];d=math.hypot(dx,dz);az=math.degrees(math.atan2(dx,-dz))+(t[6] if len(t)>6 else 0);el=math.degrees(math.atan2(h-2.35,d))+(t[7] if len(t)>7 else 0)
        try:im=vue(o,az,el,fov)
        except Exception as e:print(nom,i,'raté',e);continue
        im.save(f'{S}tal/ref/{nom}.jpg',quality=92);c=im.resize((400,400));ImageDraw.Draw(c).text((6,6),f'{nom} {i} {d:.0f} m',fill='#ff0',stroke_width=2,stroke_fill='#000');I.append(c)
    P=Image.new('RGB',(400*N,400*((len(I)+N-1)//N)))
    for k,c in enumerate(I):P.paste(c,(k%N*400,k//N*400))
    P.save(sys.argv[1],quality=85);print(P.size)
