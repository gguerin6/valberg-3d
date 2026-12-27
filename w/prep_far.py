# fabrique les fichiers du site : relief, photo, masques, arbres, bâtiments, eau
import numpy as np,cv2,json,math,pickle,os
exec(open('/home/claude/w/prep1.py').read().split("MNT=np.load")[0])
S='/home/claude/w/v8/site/d/';os.makedirs(S,exist_ok=True)

def size(n):print(n,round(os.path.getsize(S+n)/1e3),'Ko')
def codec(q,name):
    q=q.astype(np.int64);a=np.zeros((q.shape[0]+1,q.shape[1]+1),np.int64);a[1:,1:]=q;r=a[1:,1:]-a[:-1,1:]-a[1:,:-1]+a[:-1,:-1];z=np.where(r>=0,2*r,-2*r-1);assert z.max()<65536,z.max()
    cv2.imwrite(S+name,np.vstack([(z&255).astype(np.uint8),(z>>8).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,9,cv2.IMWRITE_PNG_STRATEGY,cv2.IMWRITE_PNG_STRATEGY_FILTERED if 0 else 0]);size(name)
def web(img,name,q):cv2.imwrite(S+name,img,[cv2.IMWRITE_WEBP_QUALITY,q]);size(name)
rng=np.random.default_rng(1);ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
# ---- lointain : relief et teinte
fz=np.load(I+'far_z.npy');fo=np.load(I+'far_o.npy');fi=np.load(I+'far_irc.npy').astype(np.float32);codec(np.round(cv2.resize(fz,(512,512),interpolation=cv2.INTER_AREA)*2),'loin.png')
void=fo.min(2)>250;void=cv2.dilate(void.astype(np.uint8),np.ones((9,9)))>0;c=44000/2048;zx2=cv2.Sobel(fz,cv2.CV_32F,1,0,scale=1/8)/c;zy2=cv2.Sobel(fz,cv2.CV_32F,0,1,scale=1/8)/c;s2=np.hypot(zx2,zy2);n2=(fi[...,2]-fi[...,1])/(fi.sum(2)-fi[...,0]+1)
lum=fo.sum(2)/765.;f_=ss(.36,.24,0*lum+lum) if 0 else np.clip((.40-lum)/.14,0,1)*np.clip(n2/.06,0,1);g=cv2.resize(rng.random((130,130)).astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
f_=np.where(void,np.clip((2050-fz+(g-.5)*500)/250,0,1)*.8,f_)*np.clip((2450-fz)/200,0,1);nn=np.where(s2>.05,zy2/(s2+.2),0)
snow=ss(-150,150,fz-1120+nn*120+(g-.5)*260);rock=ss(.85,1.25,s2+(g-.5)*.3);pc=np.clip(fo/255.*1.35,0,1);pc[void]=[.36,.40,.42]
base=np.array([.97,.955,.94])*np.ones_like(pc);k=(snow*(1-rock*.75))[...,None];col=pc*(1-k)+base*k;dk=np.array([.20,.205,.175]);f3=(f_*.80)[...,None];col=col*(1-f3)+(pc*.30+dk*.75)*f3
web((np.clip(col,0,1)*255).astype(np.uint8),'loin.webp',62)
