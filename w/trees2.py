import json,pickle,subprocess,os,cv2,numpy as np
C=pickle.load(open('osm/tc.pkl','rb'));P={x['id']:x for x in json.load(open('osm/pano.json'))}
SEL=[15,55,322,399,400,310,22,35,61,7,5,45];os.makedirs('tr',exist_ok=True);R=[]
for n in SEL:
    c=C[n];f=f"hd/{c[1]}.jpg"
    if not os.path.exists(f):subprocess.run(['curl','-sSL','-m','170','-o',f,P[c[1]]['assets']['hd']['href']])
    im=cv2.imread(f);s=im.shape[1]/2048;im=np.hstack([im,im[:,:im.shape[1]//3]]);x0=int(max(0,(c[4]-4)*4)*s);x1=int((c[5]+4)*4*s);y0=int(max(0,(.5-(c[7]+3)/180)*1024)*s);y1=int((.5+8/180)*1024*s);v=im[y0:y1,x0:x1];cv2.imwrite(f'tr/{n}.png',v);print(n,c[2],v.shape,im.shape)
    k=440/v.shape[0];u=cv2.resize(v,None,fx=k,fy=k,interpolation=3)
    for g in range(0,10):cv2.line(u,(0,int(g*44)),(8,int(g*44)),(0,0,255),1)
    for g in range(0,10):cv2.line(u,(int(g*u.shape[1]/10),0),(int(g*u.shape[1]/10),8),(0,0,255),1)
    cv2.putText(u,str(n),(12,24),0,.7,(0,0,255),2);R.append(u[:, :420])
def row(L):w=sum(x.shape[1]+4 for x in L);r=np.zeros((440,w,3),np.uint8);x=0
rows=[];cur=[];w=0
for u in R:
    if w+u.shape[1]>1800:rows.append(cur);cur=[];w=0
    cur.append(u);w+=u.shape[1]+4
rows.append(cur);S=np.zeros((444*len(rows),1900,3),np.uint8)
for j,L in enumerate(rows):
    x=0
    for u in L:S[j*444:j*444+440,x:x+u.shape[1]]=u;x+=u.shape[1]+4
cv2.imwrite('ref/tr.jpg',S)
