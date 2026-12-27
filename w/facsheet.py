import pickle,cv2,numpy as np,sys
R=pickle.load(open(sys.argv[1],'rb'));g=[r for r in R if r['sky']<.12 and r['green']<.3];print(len(R),'retenus',len(g),'loc',np.percentile([r['loc'] for r in R],[10,50,90]).round(2))
if len(sys.argv)>3:g=[r for i,r in enumerate(g) if i%int(sys.argv[3])==0]
g=sorted([r for r in g if r['im'].shape[1]>70],key=lambda r:-r['score'])[:46]
x=y=hh=0;C=np.zeros((1900,1800,3),np.uint8)
for r in g:
    im=r['im'][:,::-1].copy();h,w=im.shape[:2];s=min(1.6,230/h,900/w);im=cv2.resize(im,None,fx=s,fy=s);h,w=im.shape[:2]
    if x+w>1800:x=0;y+=hh+6;hh=0
    if y+h>1900:break
    cv2.putText(im,f"{r['n']} {r['sky']:.2f} {r['green']:.2f} {r['loc']:.2f}",(3,14),0,.42,(0,255,255),1);C[y:y+h,x:x+w]=im;x+=w+6;hh=max(hh,h)
cv2.imwrite('/home/claude/w/ref/f.jpg',C)
