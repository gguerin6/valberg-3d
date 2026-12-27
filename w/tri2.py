import pickle,cv2,numpy as np
R=pickle.load(open('osm/f2.pkl','rb'));g=[r for r in R if r['sky']<.12 and r['green']<.2 and r['im'].shape[1]*r['im'].shape[0]>5200]
def norm(im):
    f=(im.astype(np.float32)/255)**2.2;l=f@np.float32([.07,.72,.21]);k=l>np.percentile(l,60);k&=l<=np.percentile(l,97);m=f[k].mean(0);gr=m.mean();wb=np.clip((gr/m)**.8,.75,1.35);f=f*wb;p=np.percentile(f@np.float32([.07,.72,.21]),88);f*=np.clip(.50/p,.8,3.2);f=f/(1+np.maximum(f-.6,0)*.6);return (np.clip(f,0,1)**(1/2.2)*255).astype(np.uint8)
g.sort(key=lambda r:-r['im'].shape[0]*r['im'].shape[1])
for r in g:r['im']=norm(r['im'])
pickle.dump(g,open('osm/f2_g.pkl','wb'));print(len(g))
S=0;x=y=hh=0;W_,H_=1900,1900;C=np.zeros((H_,W_,3),np.uint8);first=0
def flush():
    global S,C;cv2.imwrite(f'ref/t{S}.jpg',C,[1,82]);S+=1;C=np.zeros((H_,W_,3),np.uint8)
for i,r in enumerate(g):
    im=r['im'][:,::-1].copy();h,w=im.shape[:2];s=min(1.3,170/h,470/w);im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);h,w=im.shape[:2]
    if x+w>W_:x=0;y+=hh+4;hh=0
    if y+h>H_:flush();x=y=hh=0
    cv2.rectangle(im,(0,0),(34,15),(0,0,0),-1);cv2.putText(im,str(i),(1,12),0,.45,(0,255,255),1);C[y:y+h,x:x+w]=im;x+=w+4;hh=max(hh,h)
flush();print(S)
