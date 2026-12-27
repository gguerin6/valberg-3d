import sys;sys.path.insert(0,'/home/claude/w')

exec(open('/home/claude/w/prep2.py').read().split("# relief tous")[0].split("MNT=np.load(I")[0]);import os
exec("def codec"+open('/home/claude/w/prep2.py').read().split("def codec")[1].split("def web")[0].replace("size(name)","print(name,os.path.getsize(S+name)//1000)"))
MNT=np.load(I+'MNT.npy',mmap_mode='r');G=960;GY=802;a,b,c,d=6.9640,6.9735,44.0880,44.0927
I0,I1=[int((mx(v)-X0)/(X1-X0)*G-.5) for v in(a,b)];J0,J1=[int((Y1-my(v))/(Y1-Y0)*GY-.5) for v in(d,c)];n=6;w=(I1-I0)*n+1;h=(J1-J0)*n+1
r=np.array(MNT[J0*10-40:J1*10+60,I0*10-40:I1*10+60]).astype(np.float32);r=cv2.GaussianBlur(r,(0,0),.6);
# le modèle de terrain monte sous et devant les murs : ramené au niveau relevé à 2,8 m de la façade quand il est plus bas
import pickle;U=3;K_=math.cos(math.radians((44.046+44.118)/2));Wm=(X1-X0)*K_;Hm=(Y1-Y0)*K_;mp=Wm/NX;r3=cv2.resize(r,None,fx=U,fy=U,interpolation=cv2.INTER_LINEAR);hh,ww=r3.shape;yy,xx=np.mgrid[0:hh,0:ww].astype(np.float32);D=np.full((hh,ww),99.,np.float32);IN=np.zeros((hh,ww),bool);NXm=np.zeros((hh,ww),np.float32);NYm=np.zeros((hh,ww),np.float32)
from releve import EX
P_=[np.array(o['q']) for o in pickle.load(open('/home/claude/w/osm/refoot.pkl','rb')).values()]+[np.array(e[0]) for e in EX]
for q in P_:
    p=np.c_[((q[:,0]+Wm/2)/mp-(I0*10-40))*U-.5,((q[:,1]+Hm/2)/mp-(J0*10-40))*U-.5];a0=np.maximum(0,p.min(0).astype(int)-12);c0=np.minimum([ww,hh],p.max(0).astype(int)+13)
    if (c0-a0).min()<8:continue
    m=np.zeros((c0[1]-a0[1],c0[0]-a0[0]),np.uint8);cv2.fillPoly(m,[np.round((p-a0)*8).astype(np.int32)],1,shift=3);sy=slice(a0[1],c0[1]);sx=slice(a0[0],c0[0]);X_,Y_=xx[sy,sx],yy[sy,sx];best=np.full(m.shape,1e9,np.float32);nx_=np.zeros(m.shape,np.float32);ny_=np.zeros(m.shape,np.float32)
    for e in range(len(p)):
        A_,B_=p[e],p[(e+1)%len(p)];d=B_-A_;L=np.hypot(*d)
        if L<1:continue
        t=np.clip(((X_-A_[0])*d[0]+(Y_-A_[1])*d[1])/L**2,0,1);dd=np.hypot(X_-A_[0]-t*d[0],Y_-A_[1]-t*d[1]);k=dd<best;best[k]=dd[k];nx_[k]=d[1]/L;ny_[k]=-d[0]/L
    s_=np.where(m>0,-best,best);k=(s_<D[sy,sx])&(s_<2.8*U);D[sy,sx][k]=s_[k];NXm[sy,sx][k]=nx_[k];NYm[sy,sx][k]=ny_[k];IN[sy,sx]|=m>0
k=D<2.8*U;st=np.where(k,2.8*U-np.maximum(D,-3*U),0).astype(np.float32);zo=cv2.remap(r3,xx+NXm*st,yy+NYm*st,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);hit=cv2.remap(IN.astype(np.float32),xx+NXm*st,yy+NYm*st,cv2.INTER_LINEAR)>.3
c3=np.where(k&~hit&(zo<r3),np.maximum(zo,r3-4.5),r3);c3=cv2.GaussianBlur(c3,(0,0),1.1);XX=(xx/U+(I0*10-40)+.5)*mp-Wm/2;ZZ=(yy/U+(J0*10-40)+.5)*mp-Hm/2
lim=np.interp(XX,[1488,1500.5,1505.2,1508.6,1511,1517],[1550.80,1550.72,1550.68,1550.12,1550.06,1549.96]);front=(XX>1489.0)&(XX<1516.6)&(ZZ>-1011.6)&(ZZ<-1007.4);w_=np.clip((-1007.6-ZZ)/2.4,0,1);w_=w_*w_*(3-2*w_);c3=np.where(front,c3*(1-w_)+lim*w_,c3)
bk=(XX>1490.0)&(XX<1501.4)&(ZZ<-1017.6)&(ZZ>-1021.2);c3=np.where(bk,np.minimum(c3,1554.1),c3)
under=(XX>1489.9)&(XX<1515.3)&(ZZ<=-1011.0)&(ZZ>-1018.3);c3=np.where(under,np.minimum(c3,np.where((XX>1500.2)&(XX<1507.3),np.where((XX>1505.9)&(ZZ>-1014.6),1549.9,1552.5),1549.6)),c3)
gar=(XX>1484.3)&(XX<1488.7)&(ZZ>-1014.0)&(ZZ<-1006.7);c3=np.where(gar,np.minimum(c3,1549.55),c3)
ter=(XX>1499.6)&(XX<1507.9)&(ZZ>-1021.0)&(ZZ<-1015.5);c3=np.where(ter,np.minimum(c3,1552.35),c3)
r=cv2.resize(c3,(r.shape[1],r.shape[0]),interpolation=cv2.INTER_AREA);np.savez('/home/claude/w/osm/ground.npz',z=c3,i=I0*10-40,j=J0*10-40,u=U);print('sol abaissé',round(float((r3-c3>.3).sum()/U**2)),'m²')
gi=(I0+np.arange(w)/n+.5)*NX/G-.5-(I0*10-40);gj=(J0+np.arange(h)/n+.5)*NY/GY-.5-(J0*10-40);A,B=np.meshgrid(gi.astype(np.float32),gj.astype(np.float32))
import sys
codec(np.round(cv2.remap(r,A,B,cv2.INTER_LINEAR)*20),'village3.png');j=json.load(open(S+'plan.json'));j['core']=dict(i=I0,j=J0,w=w,h=h);json.dump(j,open(S+'plan.json','w'),separators=(',',':'),ensure_ascii=False);print(j['core'],j['pa'][2])
