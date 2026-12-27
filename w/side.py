# même point de vue : photo réelle (panorama calé) et simulation
import json,sys,math,cv2,numpy as np
from fac import proj,loadposes,img
P={o['id']:o for o in loadposes()}
def persp(o,az,el,w=900,h=560,f=60):
    t=math.tan(math.radians(f)/2);x,y=np.meshgrid((np.arange(w)+.5)/w*2-1,1-(np.arange(h)+.5)/h*2);dx=x*t*w/h;dy=y*t;c,s=math.cos(el),math.sin(el);fw=c-dy*s;up=s+dy*c;a=az
    X=o['X']+math.sin(a)*fw*50+math.cos(a)*dx*50;Z=o['Z']-math.cos(a)*fw*50+math.sin(a)*dx*50;Y=o['Y']+up*50
    u,v=proj(o,X,Y,Z);return cv2.remap(img(o['id']),u+8,v,cv2.INTER_LINEAR)
