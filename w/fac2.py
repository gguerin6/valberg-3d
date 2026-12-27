# façades réelles : redresse les panoramas sur les murs du modèle
import json,math,sys,os,cv2,numpy as np,pickle
from multiprocessing import Pool
from pose import MNS,MNT,M,W2,H2,X0,X1,Y0,Y1,K,mx,my,rad,seg,cost,RR,far,rf
from scipy.optimize import minimize
from scipy.spatial import cKDTree
cv2.setNumThreads(1);PPM=15;CM,VM,LM=.13,.3,.4
def loadposes():
    P=[]
    for y in('2026-07','2026-04','2021-01'):
        f=f'/home/claude/w/osm/p3_{y}.json'
        if os.path.exists(f):P+=[o for o in json.load(open(f)) if o.get('inl',0)>dict([('2026-07',.36),('2026-04',.22),('2021-01',.42)])[y]]
    return P
AP=lambda lo,la:((mx(lo)-(X0+X1)/2)*K,-(my(la)-(Y0+Y1)/2)*K)
def buildings():
    V=json.load(open('/home/claude/w/ign/vec.json'))['bat'];out=[]
    for b in V:
        r=np.array([AP(*c) for c in b['r'][:-1]]);q=cv2.approxPolyDP(r.astype(np.float32)[:,None],.35,True)[:,0].astype(float)
        if len(q)<3:q=r
        A=float(np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1])/2)
        if A<0:q=q[::-1]
        out.append((b,q)) # extérieur : (dz,-dx)
    return out
def roof(b,q):
    if b['k']==2:return lambda p:b['g']+0*p[...,0]
    u=b['t'];w=lambda p:-p[...,0]*math.sin(u)+p[...,1]*math.cos(u);v=w(q);c=(v.min()+v.max())/2;h=(v.max()-v.min())/2
    if b['k']==1:return lambda p:b['z']-b['p']*np.abs(w(p)-(c+b['o']*h))
    if b['k']==3:return lambda p:b['z']+b['p']*(w(p)-c)
    return lambda p:b['z']+0*p[...,0]
def zt(A,x,z):return cv2.remap(np.asarray(A[int((z.min()+H2/2)/M)-3:int((z.max()+H2/2)/M)+4,int((x.min()+W2/2)/M)-3:int((x.max()+W2/2)/M)+4]),((x+W2/2)/M-.5-(int((x.min()+W2/2)/M)-3)).astype(np.float32),((z+H2/2)/M-.5-(int((z.min()+H2/2)/M)-3)).astype(np.float32),cv2.INTER_LINEAR)
def proj(o,X,Y,Z):# monde -> pixel du panorama 2048x1024
    dx,dy,dz=X-o['X'],-(Z-o['Z']),Y-o['Y'];s,c=math.sin(o['yaw']),math.cos(o['yaw']);x=dx*c-dy*s;y=dx*s+dy*c;z=dz
    c,s=math.cos(-o['rl']),math.sin(-o['rl']);x,z=c*x-s*z,s*x+c*z;c,s=math.cos(-o['pt']),math.sin(-o['pt']);y,z=c*y-s*z,s*y+c*z
    return ((np.arctan2(x,y)/(2*np.pi)+.5)*2048-.5).astype(np.float32),((.5-np.arctan2(z,np.hypot(x,y))/np.pi)*1024-.5).astype(np.float32)
_c={}
def img(i):
    if i not in _c:
        if len(_c)>14:_c.pop(next(iter(_c)))
        _c[i]=cv2.copyMakeBorder(cv2.imread(f'/home/claude/w/pan/{i}.jpg'),0,0,8,8,cv2.BORDER_WRAP)
    return _c[i]
def rect(o,X,Y,Z):
    u,v=proj(o,X,Y,Z);return cv2.remap(img(o['id']),u+8,v,cv2.INTER_LINEAR if 1 else 0)
def vis(o,p,q,yb,yt):
    n=7;t=np.linspace(.07,.93,n);h=np.array([.15,.4,.65,.9]);T,Hh=np.meshgrid(t,h);X=p[0]+(q[0]-p[0])*T;Z=p[1]+(q[1]-p[1])*T;Y=yb+(yt-yb)*Hh
    D=np.hypot(X-o['X'],Z-o['Z']);k=np.linspace(0,1,48)[:,None,None];f=k*np.maximum(.1,(D-1.8)/D);x=o['X']+(X-o['X'])*f;z=o['Z']+(Z-o['Z'])*f;y=o['Y']+(Y-o['Y'])*f
    m=zt(MNS,x.reshape(48,-1),z.reshape(48,-1)).reshape(x.shape);return (m<y+.25)[6:].all(0)
_e={};_l={}
def elev(i):
    if i not in _e:
        if len(_e)>300:_e.pop(next(iter(_e)))
        _e[i]=seg(cv2.imread(f'/home/claude/w/pan/{i}.jpg'))
    return _e[i]
def skyat(A,X,Z,Y,az,fz):
    x=(X+W2/2+np.sin(az)[:,None]*RR)/M;y=(Z+H2/2-np.cos(az)[:,None]*RR)/M;h=cv2.remap(A[0],np.float32(x-A[1]-.5),np.float32(y-A[2]-.5),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return np.maximum(np.max(np.arctan2(h-Y,RR),1),fz)
def localpose(o,bi,q):
    k=(o['id'],bi)
    if k in _l:return _l[k]
    e=elev(o['id']);az,el=cost(e,(o['yaw'],o['pt'],o['rl']));b=np.arctan2(q[:,0]-o['X'],-(q[:,1]-o['Z']));c=math.atan2(*(np.array([1,-1])*(q.mean(0)-[o['X'],o['Z']])));w=lambda a:(a+np.pi)%(2*np.pi)-np.pi
    r=w(b-c);lo,hi=r.min()-.12,r.max()+.12;J=np.nonzero((w(az-c)>lo)&(w(az-c)<hi)&(e>-.05)&(e<1.35))[0]
    if len(J)<10:return o
    if len(J)>110:J=J[::len(J)//80]
    m=1300;px,py=(o['X']+W2/2)/M,(o['Z']+H2/2)/M;a=max(0,int(px-m));d=max(0,int(py-m));A=(MNS[d:int(py+m),a:int(px+m)],a,d);A=(np.asarray(A[0]),a,d);fz=-.2
    ee=np.zeros(512);
    def f(v,full=False):
        X,Z=o['X']+v[0],o['Z']+v[1];ya,p=o['yaw']+v[2]*rad,o['pt']+v[3]*rad;rl=o['rl']+v[4]*rad;th=(J+.5)/512*2*np.pi-np.pi;x=np.cos(e[J])*np.sin(th);y=np.cos(e[J])*np.cos(th);z=np.sin(e[J]);c,s=math.cos(p),math.sin(p);y,z=c*y-s*z,s*y+c*z;c,s=math.cos(rl),math.sin(rl);x,z=c*x-s*z,s*x+c*z
        D=np.abs(skyat(A,X,Z,o['Y'],np.arctan2(x,y)+ya,fz)-np.arcsin(np.clip(z,-1,1)))/rad
        if full:return D
        return float(np.minimum(D,2.5).mean())+.03*math.hypot(v[0],v[1])+.02*abs(v[2])+.03*abs(v[3])+.03*abs(v[4])
    B=None
    for sx in((1,1,1.5,1,.6),(-1,-1,-1.5,-1,-.6),(1,-1,-2,.8,-.6)):
        r_=minimize(f,np.zeros(5),method='Nelder-Mead',options=dict(initial_simplex=np.vstack([np.zeros(5)]+[np.eye(5)[i]*sx[i] for i in range(5)]),maxiter=130,xatol=.01,fatol=1e-4))
        if B is None or r_.fun<B.fun:B=r_
    v=B.x;D=f(v,True);n=dict(o);n.update(X=o['X']+v[0],Z=o['Z']+v[1],yaw=o['yaw']+v[2]*rad,pt=o['pt']+v[3]*rad,rl=o['rl']+v[4]*rad,loc=float((D<.8).mean()))
    if len(_l)>4000:_l.clear()
    _l[k]=n;return n
def wall(a):
    bi,ei,p,q,yb,yt,n,L,cand,ring,yR=a;best=[]
    for o in cand:
        mxp,mz=(p[0]+q[0])/2,(p[1]+q[1])/2;dx,dz=o['X']-mxp,o['Z']-mz;d=math.hypot(dx,dz);c=(dx*n[0]+dz*n[1])/d
        if c<CM or d<4.5 or o['Y']-2-yb>3.4:continue
        dd=[max(2.5,abs(math.hypot(o['X']-e[0],o['Z']-e[1]))) for e in(p,q)];V_=vis(o,p,q,yb,yt);v=V_.mean()
        if v<VM:continue
        res=min(PPM,326/d*c**.5);best.append((v**1.5*res*(.4+o['inl'])*(1 if o['t'][:4]=='2026' else .55)*min(1,d/10),o,V_))
    best.sort(key=lambda t:-t[0]);best=[(lambda o:(s*(.25+o.get('loc',.3)),o,V))(localpose(o,bi,ring)) for s,o,V in best[:7]];best.sort(key=lambda t:-t[0]);best=[t for t in best if t[1].get('loc',0)>LM][:6]
    if not best:return None
    w=max(6,int(round(L*PPM)));h=max(6,int(round((yt-yb)*PPM)));T,Hh=np.meshgrid((np.arange(w)+.5)/w,1-(np.arange(h)+.5)/h)
    X=p[0]+(q[0]-p[0])*T;Z=p[1]+(q[1]-p[1])*T;Y=yb+(yt-yb)*Hh;I=[];Wt=[]
    for s,o,V_ in best:
        im=rect(o,X,Y,Z);m=cv2.resize(V_.astype(np.float32)[::-1],(w,h),interpolation=cv2.INTER_LINEAR);I.append(im);Wt.append(m)
    ref=cv2.cvtColor(I[0],cv2.COLOR_BGR2GRAY);out=[I[0].astype(np.float32)];ws=[Wt[0]];used=1
    for im,m,(s,o,_) in zip(I[1:],Wt[1:],best[1:]):
        if s<best[0][0]*.35:continue
        try:
            g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);A=np.eye(2,3,dtype=np.float32);cc,A=cv2.findTransformECC(cv2.GaussianBlur(ref,(0,0),1.5),cv2.GaussianBlur(g,(0,0),1.5),A,cv2.MOTION_AFFINE,(3,40,1e-4),None,5)
            if cc<.55 or abs(A[0,2])>PPM*1.6 or abs(A[1,2])>PPM*1.6 or abs(A[0,0]-1)>.15 or abs(A[1,1]-1)>.15:continue
            j=cv2.warpAffine(im,A,(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE).astype(np.float32);k=np.clip((out[0].mean((0,1))+5)/(j.mean((0,1))+5),.5,2);out.append(np.clip(j*k,0,255));ws.append(cv2.warpAffine(m,A,(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP));used+=1
        except cv2.error:pass
    if used>=3:
        S_=np.stack(out);B=np.median(S_,0);d0=np.abs(S_[0]-B).max(-1);bad=(cv2.GaussianBlur(d0,(0,0),2)>34)|(ws[0]<.4);a_=cv2.GaussianBlur(bad.astype(np.float32),(0,0),1.5)[...,None];F=S_[0]*(1-a_)+B*a_
    else:F=out[0]
    F=np.clip(F,0,255).astype(np.uint8);b_,g_,r_=[F[...,k].astype(int) for k in range(3)];rf_=np.interp((np.arange(w)+.5)/w,np.linspace(0,1,33),yR);poly=(yb+(yt-yb)*Hh)<rf_[None,:]
    sm=(b_>r_*1.25)&(b_>g_*1.08)&(b_>95)|(b_>205)&(r_>200)&(np.abs(b_-r_)<14)&0;sky=float((sm&poly).sum()/max(1,poly.sum()));green=float(((g_>r_*1.06)&(g_>b_*1.12)&poly).sum()/max(1,poly.sum()))
    if 0<sky<.3:F=cv2.inpaint(F,cv2.dilate((sm).astype(np.uint8),np.ones((5,5),np.uint8)),4,cv2.INPAINT_TELEA)
    return dict(b=bi,e=ei,im=F,score=float(best[0][0]),n=used,sky=float(sky),green=float(green),id=best[0][1]['id'],loc=best[0][1].get('loc',0),vis=float(best[0][2].mean()),d=math.hypot(best[0][1]['X']-X.mean(),best[0][1]['Z']-Z.mean()))
def jobs(P,box=None):
    T=cKDTree([(o['X'],o['Z']) for o in P]);J=[]
    for bi,(b,q) in enumerate(buildings()):
        if box and not(box[0]<q[:,0].mean()<box[1] and box[2]<q[:,1].mean()<box[3]):continue
        c=q.mean(0);R_=np.hypot(*(q-c).T).max()
        if not T.query_ball_point(c,R_+55):continue
        yR=roof(b,q)
        for ei in range(len(q)):
            p,r=q[ei],q[(ei+1)%len(q)];L=math.hypot(*(r-p))
            if L<2.2:continue
            t=np.linspace(0,1,9)[:,None];pt=p+(r-p)*t;n=np.array([(r-p)[1],-(r-p)[0]])/L;g=zt(MNT,pt[:,0]+n[0]*.8,pt[:,1]+n[1]*.8);yb=float(g.min())-.1;yt=float(yR(pt).max())+.1
            if yt-yb<3.3 or L*(yt-yb)<11:continue
            cand=[P[i] for i in T.query_ball_point((p+r)/2,55)]
            if cand:J.append((bi,ei,p,r,yb,yt,n,L,cand,q,yR(p+(r-p)*np.linspace(0,1,33)[:,None])))
    return J
if __name__=='__main__':
    P=loadposes();print(len(P),'photos calées');box=tuple(map(float,sys.argv[2].split(','))) if len(sys.argv)>2 else None;J=jobs(P,box);print(len(J),'murs à examiner')
    ex=pickle.load(open('/home/claude/w/osm/kept.pkl','rb'));J=[j for j in J if (j[0],j[1]) not in ex];print(len(J),'restants')
    J.sort(key=lambda j:(round(j[2][0]/40),j[2][1]))
    with Pool(2) as p:R=[r for r in p.imap(wall,J,16) if r]
    pickle.dump(R,open(sys.argv[1],'wb'));print(len(R),'murs vus',len({r['b'] for r in R}),'bâtiments')
