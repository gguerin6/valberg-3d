import numpy as np,cv2,json,math,sys,os
from multiprocessing import Pool
from scipy.ndimage import map_coordinates
from scipy.optimize import minimize
os.environ['OMP_NUM_THREADS']='1';cv2.setNumThreads(1)
R=6378137;rad=math.pi/180;mx=lambda lo:R*lo*rad;my=lambda la:R*math.log(math.tan(math.pi/4+la*rad/2))
X0,X1,Y0,Y1=mx(6.89),mx(7.01),my(44.046),my(44.118);K=math.cos(44.082*rad);M=(X1-X0)*K/9600
MNS=np.load('/home/claude/w/ign/MNS.npy',mmap_mode='r');MNT=np.load('/home/claude/w/ign/MNT.npy',mmap_mode='r');FZ=np.load('/home/claude/w/ign/far_z.npy')
NA=512;AZ=np.arange(NA)/NA*2*np.pi # azimut depuis le nord, sens horaire
r=[2.5]
while r[-1]<1300:r.append(r[-1]+max(.6,r[-1]*.022))
RR=np.array(r);S,Cc=np.sin(AZ)[:,None],np.cos(AZ)[:,None];SX=(S*RR/M).astype(np.float32);SY=(-Cc*RR/M).astype(np.float32)
rf=np.geomspace(1300,16000,60)
W2=(X1-X0)*K;H2=(Y1-Y0)*K
def local(px,py,m=1400):
    a=max(0,int(px-m));b=max(0,int(py-m));return np.array(MNS[b:int(py+m),a:int(px+m)]),a,b
def far(px,py,z):
    x=px*M-W2/2+S*rf;y=py*M-H2/2-Cc*rf;c=44000/2048;h=map_coordinates(FZ,[(y+22000)/c-.5,(x+22000)/c-.5],order=1,mode='nearest');return np.max(np.arctan2(h-z-rf**2/2/7.4e6,rf),1)
def sky(L,px,py,z,fz):
    A,a,b=L;h=cv2.remap(A,SX+np.float32(px-a-.5),SY+np.float32(py-b-.5),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return np.maximum(np.max(np.arctan2(h-z,RR),1),fz)
def seg(im):
    i=cv2.resize(im,(NA*2,512),interpolation=cv2.INTER_AREA).astype(np.int32);b,g,r_=i[...,0],i[...,1],i[...,2];mxx=i.max(2);mn=i.min(2)
    m=((b>r_*1.10+4)&(b>=g-2))|((mn>165)&(mxx-mn<38)&(b>=r_-6))|((mn>225))
    m[:int(512*.12)]=1;m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)));n,l=cv2.connectedComponents(m);m=(l==l[2,5]).astype(np.uint8);ns=1-m
    ok=np.stack([np.roll(ns,-k,0) for k in range(5)]).min(0);row=ok.argmax(0);e=np.pi/2-row/512*np.pi;e=e.reshape(NA,2).max(1);return e
def cost(e,p):# e : élévation photo par colonne ; p : (lacet,tangage,roulis) -> fonction élévation(azimut)
    yaw,pt,rl=p;th=(np.arange(NA)+.5)/NA*2*np.pi-np.pi;x=np.cos(e)*np.sin(th);y=np.cos(e)*np.cos(th);z=np.sin(e)
    c,s=math.cos(pt),math.sin(pt);y,z=c*y-s*z,s*y+c*z;c,s=math.cos(rl),math.sin(rl);x,z=c*x-s*z,s*x+c*z
    return (np.arctan2(x,y)+yaw)%(2*np.pi),np.arcsin(np.clip(z,-1,1))
T=5*rad
def loss(mod,e,p,w):
    a,el=cost(e,p);k=a/(2*np.pi)*NA;i=k.astype(int)%NA;f=k-np.floor(k);m=mod[i]*(1-f)+mod[(i+1)%NA]*f;d=np.minimum(np.abs(m-el),T);return float((d*w).sum()/w.sum())
def one(s):
    try:
        im=cv2.imread(f"/home/claude/w/pan/{s['id']}.jpg");e=seg(im);w=((e>-.05)&(e<1.35)).astype(float)
        if w.sum()<200:return None
        px=(mx(s['c'][0])-X0)/(X1-X0)*9600;py=(Y1-my(s['c'][1]))/(Y1-Y0)*8018;L=local(px,py);cz=lambda a,b:float(MNT[int(b),int(a)])+2.35
        fz=far(px,py,cz(px,py));best=(9,);y0=s['az']*rad
        # lacet : tous les azimuts d'abord
        mod=sky(L,px,py,cz(px,py),fz);c0=sorted((loss(mod,e,(y0+q*rad,0,0),w),q) for q in range(-180,180,3))[:4]
        for _,q in c0:
            c=min((loss(mod,e,(y0+(q+d)*rad,0,0),w),q+d) for d in np.arange(-3,3.1,1));best=min(best,(c[0],0,0,c[1]))
        yq=best[3];b=best
        for step,n in((2.,3),(1.,1),(.5,1)):
            cx,cy=b[1],b[2]
            for i in range(-n,n+1):
                for j in range(-n,n+1):
                    dx,dy=cx+i*step,cy+j*step;mod=sky(L,px+dx/M,py+dy/M,cz(px+dx/M,py+dy/M),fz)
                    for d in np.arange(-6,6.1,1.5) if step==2 else (-1,0,1) if step==1 else(-.5,0,.5):
                        v=loss(mod,e,(y0+(b[3]+d if step<2 else yq+d)*rad,0,0),w)
                        if v+.0004*math.hypot(dx,dy)<b[0]:b=(v+.0004*math.hypot(dx,dy),dx,dy,(b[3] if step<2 else yq)+d)
        def f(v):
            dx,dy,dz,ya,p,r_=v;x,y=px+dx/M,py+dy/M;return loss(sky(L,x,y,cz(x,y)+dz,fz),e,(y0+ya*rad,p*rad,r_*rad),w)+.0003*math.hypot(dx,dy)+.0006*abs(dz)+.0004*(abs(p)+abs(r_))*.5
        x0=np.array([b[1],b[2],0,b[3],0,0.]);sx=np.vstack([x0]+[x0+np.eye(6)[i]*[.8,.8,.4,1.5,1.5,1.5][i] for i in range(6)]);o=minimize(f,x0,method='Nelder-Mead',options=dict(initial_simplex=sx,maxiter=330,xatol=.01,fatol=1e-6));v=o.x
        x,y=px+v[0]/M,py+v[1]/M;res=loss(sky(L,x,y,cz(x,y)+v[2],fz),e,(y0+v[3]*rad,v[4]*rad,v[5]*rad),w)/rad
        return dict(id=s['id'],t=s['t'],X=x*M-W2/2,Z=y*M-H2/2,Y=cz(x,y)+v[2],yaw=(y0+v[3]*rad),pt=v[4]*rad,rl=v[5]*rad,res=res,d=[round(float(q),2) for q in v])
    except Exception as ex:return dict(id=s['id'],err=str(ex))
if __name__=='__main__':
    S_=json.load(open('/home/claude/w/osm/sel.json'))
    if len(sys.argv)>1:S_=S_[::int(sys.argv[1])]
    out=[]
    with Pool(2) as p:
        for i,o in enumerate(p.imap_unordered(one,S_,4)):
            if o:out.append(o)
            if i%100==99:print(i+1,flush=True);json.dump(out,open('/home/claude/w/osm/pose.json','w'),default=float)
    json.dump(out,open('/home/claude/w/osm/pose.json','w'),default=float);r=np.array([o['res'] for o in out if 'res' in o]);print(len(out),[o['err'] for o in out if 'err' in o][:3],'écart horizon (°)',np.percentile(r,[10,25,50,75,90]).round(2));d=np.array([o['d'] for o in out if 'res' in o]);print('corr médianes',np.median(np.abs(d),0).round(2),'p90',np.percentile(np.abs(d),90,axis=0).round(2))
