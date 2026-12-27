import pickle,cv2,numpy as np,sys
D=pickle.load(open('osm/l_hd.pkl','rb'))
def view(k,H=300,grid=True,maxw=900):
    d=D[k];im=d['im'];pp=d['pp'];s=min(H/im.shape[0],maxw/im.shape[1]);im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)[:,::-1].copy();pp*=s;h,w=im.shape[:2];f=im.astype(np.float32);f*=min(2.2,120/max(20,np.median(f)));im=np.clip(f,0,255).astype(np.uint8)
    if grid:
        # u affiché de gauche à droite : 0 = bord gauche du mur vu de l'extérieur
        for u in range(0,int(d['L'])+2):
            x=int((d['mg']+u)*pp);cv2.line(im,(x,h-(12 if u%5 else 22)),(x,h),(0,255,255),1)
            if u%2==0:cv2.putText(im,str(u),(x+2,h-3),0,.36,(0,255,255),1)
        for v in range(0,int(d['yt']-d['yb'])+2):
            y=int(h-(.6+v)*pp);cv2.line(im,(0,y),(8 if v%5 else 16,y),(255,255,0),1)
            if v%2==0:cv2.putText(im,str(v),(10,y+4),0,.36,(255,255,0),1)
        x0,x1=int(d['mg']*pp),int((d['mg']+d['L'])*pp);cv2.rectangle(im,(x0,int(h-.6*pp-(d['yt']-d['yb'])*pp)),(x1,int(h-.6*pp)),(0,0,255),1)
    cv2.rectangle(im,(0,0),(86,14),(0,0,0),-1);cv2.putText(im,f"{k[0]}/{k[1]} s{d['s']:.0f}",(2,11),0,.4,(255,255,255),1);return im
def sheet(keys,fn,W=1900,Hm=1950,**kw):
    x=y=hh=0;C=np.zeros((Hm,W,3),np.uint8);n=0;left=[]
    for k in keys:
        im=view(k,**kw);h,w=im.shape[:2]
        if x+w>W:x=0;y+=hh+4;hh=0
        if y+h>Hm:left.append(k);continue
        C[y:y+h,x:x+w]=im;x+=w+4;hh=max(hh,h);n+=1
    cv2.imwrite(fn,C[:y+hh],[1,85]);return left
if __name__=='__main__':
    ks=sorted(D,key=lambda k:(-max(D[q]['s'] for q in D if q[0]==k[0]),k[0],-D[k]['s']));i=0
    while ks and i<4:ks=sheet(ks,f'ref/l{i}.jpg',H=215,maxw=470);i+=1
    print(i,len(ks))
