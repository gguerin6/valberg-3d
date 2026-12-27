from pose import *
import pose
from scipy.spatial import cKDTree
TR=json.load(open('/home/claude/w/osm/tr.json'));J=json.load(open('/home/claude/w/v8/site/d/plan.json'))
Qx=[]
for r_ in J['rd']:
    a=np.array(r_[2:]).reshape(-1,4)/[10,10,100,100]
    for u,v in zip(a,a[1:]):
        L_=math.hypot(v[0]-u[0],v[1]-u[1])
        if L_<.05:continue
        n=max(1,int(L_/1.4));h=math.atan2(v[0]-u[0],-(v[1]-u[1]));Qx+=[(u[0]+(v[0]-u[0])*k/n,u[1]+(v[1]-u[1])*k/n,h,u[3]) for k in range(n)]
Qx=np.array(Qx);QT=cKDTree(Qx[:,:2]);wrap=lambda a:(a+math.pi)%(2*math.pi)-math.pi
MNTPSI={'2021-01':-9,'2026-04':0,'2026-07':88}
CZ=-.65;H0=2.35
def fit(s,fast=False):
    im=cv2.imread(f"/home/claude/w/pan/{s['id']}.jpg");e=seg(im);w=((e>-.05)&(e<1.35)).astype(float)
    if w.sum()<200:return None
    gx=(mx(s['c'][0])-X0)*K;gy=(Y1-my(s['c'][1]))*K;L=local(gx/M,gy/M);cz=lambda X,Y:float(MNT[min(8017,max(0,int(Y/M))),min(9599,max(0,int(X/M)))])+H0+CZ
    psi=MNTPSI[s['t'][:7]]*rad;tr,_,dn,dp=TR[s['id']];tr*=rad;fz=far(gx/M,gy/M,cz(gx,gy));ahead=.33*min(dn,60)+4 if s['t'][:7]!='2021-01' else 9
    I=[i for i in QT.query_ball_point([gx-W2/2,gy-H2/2],38)];C=[]
    for i in I:
        x,y,h,hw=Qx[i];x+=W2/2;y+=H2/2
        for hh in(h,h+math.pi):
            if abs(wrap(hh-tr))<(1.1 if dn+dp>8 else 9):
                for la in(.4,2.):C.append((x+math.cos(hh)*la,y+math.sin(hh)*la,hh,i))
    # aussi : hors route connue (parkings), autour de la position GPS
    for al in(0,6,12,18):
        for la in(-3,0,3):C.append((gx+al*math.sin(tr)+la*math.cos(tr),gy-al*math.cos(tr)+la*math.sin(tr),tr,-1))
    G=[]
    for X,Y,h,i in C:
        mod=sky(L,X/M,Y/M,cz(X,Y),fz);al=(X-gx)*math.sin(tr)-(Y-gy)*math.cos(tr)
        for d in(-10,-5,0,5,10):
            ya=h+psi+d*rad;G.append((loss(mod,e,(ya,0,0),w)+.0002*abs(al-ahead)+.0003*abs(d)*.6,X,Y,ya))
    G.sort();st=[]
    for g in G:
        if all(math.hypot(g[1]-q[1],g[2]-q[2])>2.4 or abs(wrap(g[3]-q[3]))>.1 for q in st):st.append(g)
        if len(st)==7:break
    def f(v):
        X,Y,dz,ya,p,r_=v;return loss(sky(L,X/M,Y/M,cz(X,Y)+dz,fz),e,(ya*rad,p*rad,r_*rad),w)+.0012*abs(dz)+.0002*(abs(p)+abs(r_))
    R_=[]
    for g in st:
        x0=np.array([g[1],g[2],0,g[3]/rad,0,0.]);sx=np.vstack([x0]+[x0+np.eye(6)[i]*[1,1,.3,2,2,2][i] for i in range(6)]);R_.append(minimize(f,x0,method='Nelder-Mead',options=dict(initial_simplex=sx,maxiter=90,xatol=.02,fatol=1e-6)))
    R_.sort(key=lambda o:o.fun);best=None
    pose.T=2.2*rad
    for o in R_[:3]:
        o=minimize(f,o.x,method='Nelder-Mead',options=dict(initial_simplex=np.vstack([o.x]+[o.x+np.eye(6)[i]*[-.6,.6,.2,-1,1,-1][i] for i in range(6)]),maxiter=220,xatol=.005,fatol=1e-7))
        if best is None or o.fun<best.fun:best=o
    pose.T=5*rad
    v=best.x;a_,el_=cost(e,(v[3]*rad,v[4]*rad,v[5]*rad));k_=a_/(2*np.pi)*NA;m_=sky(L,v[0]/M,v[1]/M,cz(v[0],v[1])+v[2],fz)[k_.astype(int)%NA];inl=float(((np.abs(m_-el_)<.9*rad)&(w>0)).sum()/w.sum())
    res=loss(sky(L,v[0]/M,v[1]/M,cz(v[0],v[1])+v[2],fz),e,(v[3]*rad,v[4]*rad,v[5]*rad),w)/rad;al=(v[0]-gx)*math.sin(tr)-(v[1]-gy)*math.cos(tr);la=(v[0]-gx)*math.cos(tr)+(v[1]-gy)*math.sin(tr)
    return dict(id=s['id'],t=s['t'],col=s['col'],X=v[0]-W2/2,Z=v[1]-H2/2,Y=cz(v[0],v[1])+v[2],yaw=v[3]*rad,pt=v[4]*rad,rl=v[5]*rad,res=res,inl=inl,d=[round(float(q),2) for q in(al,la,v[2],math.degrees(wrap(v[3]*rad-tr)),v[4],v[5])])
def job(s):
    try:return fit(s)
    except Exception as ex:return dict(id=s['id'],err=repr(ex))
if __name__=='__main__':
    y=sys.argv[1];S_=sorted([s for s in json.load(open('/home/claude/w/osm/sel.json')) if s['t'].startswith(y)],key=lambda s:s['t'])
    if len(sys.argv)>2:S_=S_[::int(sys.argv[2])]
    out=[];fn=f'/home/claude/w/osm/p3_{y}.json'
    with Pool(2) as p:
        for i,o in enumerate(p.imap_unordered(job,S_,2)):
            if o:out.append(o)
            if i%25==24:json.dump(out,open(fn,'w'),default=float);print(i+1,np.percentile([q['res'] for q in out if 'res' in q],[25,50,75]).round(2),flush=True)
    json.dump(out,open(fn,'w'),default=float);print('FINI',len(out),[o['err'] for o in out if 'err' in o][:2],np.percentile([q['res'] for q in out if 'res' in q],[10,25,50,75,90]).round(2))
