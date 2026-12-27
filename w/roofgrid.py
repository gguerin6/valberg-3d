# toits complexes : surface relevée au laser, au lieu d'une forme simple
import pickle,json,base64,numpy as np
from fac import *
from scipy.ndimage import distance_transform_edt,median_filter
D=pickle.load(open('/home/claude/w/ign/bat.pkl','rb'));V=json.load(open('/home/claude/w/ign/vec.json'));B=buildings();n=0;ST=1.2;tot=0
for d,b,(_,q) in zip(D,V['bat'],B):
    b.pop('H',None)
    if d['k']==2 or not(d['res']>.5 and d['A']>70):continue
    a=q.min(0)-1.2;c=q.max(0)+1.2;nx=int(np.ceil((c[0]-a[0])/ST))+1;nz=int(np.ceil((c[1]-a[1])/ST))+1
    i0=int((a[0]+W2/2)/M)-2;j0=int((a[1]+H2/2)/M)-2;i1=int((c[0]+W2/2)/M)+4;j1=int((c[1]+H2/2)/M)+4;z=np.array(MNS[j0:j1,i0:i1]);m=np.zeros(z.shape,np.uint8);p=np.c_[(q[:,0]+W2/2)/M-i0-.5,(q[:,1]+H2/2)/M-j0-.5];cv2.fillPoly(m,[np.round(p*8).astype(np.int32)],1,shift=3);mi=cv2.erode(m,np.ones((3,3),np.uint8));ok=(mi>0)&(z>d['s']+1.8)
    if ok.sum()<25:continue
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7));zi=np.where(ok,z,-1e4).astype(np.float32);cl=cv2.dilate(zi,k);cl=cv2.erode(np.where(m>0,cl,1e4).astype(np.float32),k,borderValue=1e4);ok&=(cl-z)<1.2 # bords qui retombent vers le sol
    if ok.sum()<25:continue
    ok&=z<np.percentile(z[ok],97)+2.5
    idx=distance_transform_edt(~ok,return_distances=False,return_indices=True);z=z[idx[0],idx[1]];z=cv2.GaussianBlur(median_filter(z,3),(0,0),.6)
    X,Z=np.meshgrid(a[0]+np.arange(nx)*ST,a[1]+np.arange(nz)*ST);h=cv2.remap(z,((X+W2/2)/M-i0-.5).astype(np.float32),((Z+H2/2)/M-j0-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    g=np.clip(np.round((h-d['s'])/.15),0,255).astype(np.uint8);b['H']=[round(float(a[0]),2),round(float(a[1]),2),nx,nz,base64.b64encode(g.tobytes()).decode()];n+=1;tot+=g.size
json.dump(V,open('/home/claude/w/ign/vec.json','w'),separators=(',',':'),ensure_ascii=False);print('toits relevés',n,tot//1000,'k points')
