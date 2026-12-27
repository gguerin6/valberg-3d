# fabrique les fichiers du site : relief, photo, masques, arbres, bâtiments, eau
import numpy as np,cv2,json,math,pickle,os
exec(open('/home/claude/w/prep1.py').read().split("MNT=np.load")[0])
S='/home/claude/w/v8/site/d/';os.makedirs(S,exist_ok=True)
MNT=np.load(I+'MNT.npy');MNH=np.load(I+'MNH.npy');np.clip(MNH,0,55,out=MNH);K=math.cos(math.radians((44.046+44.118)/2));mpp=(X1-X0)*K/NX
def size(n):print(n,round(os.path.getsize(S+n)/1e3),'Ko')
def codec(q,name):
    q=q.astype(np.int64);a=np.zeros((q.shape[0]+1,q.shape[1]+1),np.int64);a[1:,1:]=q;r=a[1:,1:]-a[:-1,1:]-a[1:,:-1]+a[:-1,:-1];z=np.where(r>=0,2*r,-2*r-1);assert z.max()<65536,z.max()
    cv2.imwrite(S+name,np.vstack([(z&255).astype(np.uint8),(z>>8).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,9,cv2.IMWRITE_PNG_STRATEGY,cv2.IMWRITE_PNG_STRATEGY_FILTERED if 0 else 0]);size(name)
def web(img,name,q):cv2.imwrite(S+name,img,[cv2.IMWRITE_WEBP_QUALITY,q]);size(name)

TW=4096;TH=round(4096*NY/NX);rs=lambda a:cv2.resize(a.astype(np.float32),(TW,TH),interpolation=cv2.INTER_AREA)
s=np.array([-.42,.95,.72]);s/=np.linalg.norm(s);hz=math.hypot(s[0],s[2]);ux,uz=s[0]/hz,s[2]/hz;tan=s[1]/hz
top=np.where((MNH>1.6),MNT+MNH*.93,-1e4).astype(np.float32);sh=np.zeros((NY,NX),np.float32)
for k in range(1,60):
    d=k*1.6/mpp;t=cv2.warpAffine(top,np.float32([[1,0,-ux*d],[0,1,-uz*d]]),(NX,NY),flags=cv2.INTER_NEAREST,borderValue=-1e4);sh=np.maximum(sh,np.clip((t-k*1.6*tan-MNT)/1.2+.3,0,1))
sh=np.maximum(sh,.62*(MNH>2).astype(np.float32));del top;web(np.clip((1-cv2.GaussianBlur(rs(sh),(0,0),.7))*255,0,255).astype(np.uint8),'e_ombre.webp',38)
