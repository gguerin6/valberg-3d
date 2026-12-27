import sys
import os
from side import *
from fac import AP
def hd(o,tx,tz,w=1500,h=900,f=75,el=.06,ty=None):
    im=cv2.imread(f"hd/{o['id']}.jpg");s=im.shape[1]/2048;im=cv2.copyMakeBorder(im,0,0,16,16,cv2.BORDER_WRAP);az=math.atan2(tx-o['X'],-(tz-o['Z']));t=math.tan(math.radians(f)/2);x,y=np.meshgrid((np.arange(w)+.5)/w*2-1,1-(np.arange(h)+.5)/h*2);dx=x*t;dy=y*t*h/w;c,s_=math.cos(el),math.sin(el);fw=c-dy*s_;up=s_+dy*c
    X=o['X']+math.sin(az)*fw*50+math.cos(az)*dx*50;Z=o['Z']-math.cos(az)*fw*50+math.sin(az)*dx*50;Y=o['Y']+up*50;u,v=proj(o,X,Y,Z);r=cv2.remap(im,((u+.5)*s-.5+16).astype(np.float32),((v+.5)*s-.5).astype(np.float32),cv2.INTER_LINEAR);return np.clip(r.astype(np.float32)*1.35,0,255).astype(np.uint8)
if __name__=='__main__':
    lo,la=6.968757,44.091079;x,z=AP(lo,la);R=[]
    for i,tx,tz,f in(('0840d5b6',x+8,z-6,95),('ff3f5545',x+8,z-6,95),('53630705',x+8,z-6,70)):
        o=next(p for p in P.values() if p['id'].startswith(i));print(i,round(o['X']-x,1),round(o['Z']-z,1));R.append(hd(o,tx,tz,f=f))
    cv2.imwrite('ref/adr2.jpg',np.vstack(R))
