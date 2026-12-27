import cv2,numpy as np,os
L=['plaster','stone','hplank','vplank','metal','snow','shutter','snow1'];A=[];N=[]
for k in L:
    d=cv2.imread(f'tex/{k}_d.jpg').astype(np.float32)/255;a=cv2.imread(f'tex/{k}_a.jpg',0).astype(np.float32)/255;n=cv2.imread(f'tex/{k}_n.jpg');r=cv2.imread(f'tex/{k}_r.jpg',0)
    d=cv2.resize(d,(1024,1024))**2.2*cv2.resize(a,(1024,1024))[...,None];lo=cv2.GaussianBlur(np.tile(d,(3,3,1)),(0,0),110)[1024:2048,1024:2048];d=d/lo*lo.mean((0,1))**0;g=d.mean((0,1));d=d/g*.42;l=d.mean(2,keepdims=True)
    d=l+(d-l)*(.8 if k=='stone' else .3)
    A.append((np.clip(d,0,1)**(1/2.2)*255).astype(np.uint8));n=cv2.resize(n,(1024,1024));N.append(np.dstack([cv2.resize(r,(1024,1024)),n[...,1],n[...,2]]))
S='v8/site/d/';cv2.imwrite(S+'mat_c.webp',np.vstack(A),[64,62]) if 0 else cv2.imwrite(S+'mat_c.webp',np.vstack(A),[cv2.IMWRITE_WEBP_QUALITY,60]);cv2.imwrite(S+'mat_n.webp',np.vstack(N),[cv2.IMWRITE_WEBP_QUALITY,60]);print(os.path.getsize(S+'mat_c.webp')//1000,os.path.getsize(S+'mat_n.webp')//1000)
