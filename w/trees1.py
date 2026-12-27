import json,os,cv2,numpy as np,pickle
from pose import seg,cost
A=json.load(open('osm/sel.json'));C=[]
import scipy.signal as sg
for s in A:
    f=f"pan/{s['id']}.jpg"
    if not os.path.exists(f):continue
    if s['t'][:4]=='2026' and not os.path.exists(f"hd/{s['id']}.jpg"):continue
    e=np.degrees(seg(cv2.imread(f)));ee=np.r_[e,e[:80]];pk,pr=sg.find_peaks(ee,prominence=9,width=(2,60),rel_height=.8)
    for k,p in enumerate(pk):
        l,r=pr['left_ips'][k],pr['right_ips'][k];lo=max(ee[max(0,int(l)-3)],ee[min(len(ee)-1,int(r)+3)]);w=(r-l)*360/512;h=ee[p]-lo
        if h>10 and .22<w/h<1.0 and lo<7 and ee[p]<62:C.append((h/max(3,lo+3),s['id'],s['t'][:4],p%512,l,r,lo,ee[p]))
C.sort(reverse=True);print(len(C),sum(c[2]=='2021' for c in C));pickle.dump(C,open('osm/tc.pkl','wb'))
def sheet(L,fn):
    x=y=0;S=np.zeros((1800,1900,3),np.uint8)
    for n,c in L:
        im=cv2.imread(f'pan/{c[1]}.jpg');im=np.hstack([im,im[:,:700]]);x0=int(max(0,(c[4]-6)*4));x1=int((c[5]+6)*4);y0=int((.5-(c[7]+4)/180)*1024);y1=int((.5+6/180)*1024);v=im[max(0,y0):y1,x0:x1]
        if v.size==0 or v.shape[1]<20:continue
        k=min(250/v.shape[0],300/v.shape[1]);v=cv2.resize(v,None,fx=k,fy=k);cv2.putText(v,str(n),(3,14),0,.5,(0,0,255),1)
        if x+v.shape[1]>1900:x=0;y+=254
        if y+254>1800:break
        S[y:y+v.shape[0],x:x+v.shape[1]]=v;x+=v.shape[1]+4
    cv2.imwrite(fn,S);return n
a=[(n,c) for n,c in enumerate(C) if c[2]=='2021'];b=[(n,c) for n,c in enumerate(C) if c[2]=='2026'];print(sheet(a,'ref/t21.jpg'),sheet(b,'ref/t26.jpg'))
