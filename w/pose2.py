from pose import *
import pose
S_=[s for s in json.load(open('/home/claude/w/osm/sel.json')) if s['t'][:4]=='2026'];S_.sort(key=lambda s:s['t'])
DL=json.load(open('/home/claude/w/osm/delta.json'));PSI=json.load(open('/home/claude/w/osm/psi.json')) if os.path.exists('/home/claude/w/osm/psi.json') else {}
def camp(s):return s['col'] if s['col'] in PSI else s['t'][:7]
def fit(s,psi,prior=None,span=8):
    im=cv2.imread(f"/home/claude/w/pan/{s['id']}.jpg");e=seg(im);w=((e>-.05)&(e<1.35)).astype(float)
    if w.sum()<200:return None
    px=(mx(s['c'][0])-X0)/(X1-X0)*9600;py=(Y1-my(s['c'][1]))/(Y1-Y0)*8018;L=local(px,py);cz=lambda a,b:float(MNT[int(b),int(a)])+2.35;fz=far(px,py,cz(px,py));y0=(s['az']+psi)*rad
    P0=prior or (0,0,0);k0=.0005 if not prior else .0015;G=[]
    h=(s['az']-DL.get(s['col'],0))*rad;ux,uy=math.sin(h),-math.cos(h)
    for al in (np.arange(-8,28.1,1.5) if not prior else np.arange(-5,5.1,1.25)):
        for la in ((-4,-2,0,2,4) if not prior else (-2.5,-1.25,0,1.25,2.5)):
            dx,dy=al*ux-la*uy,al*uy+la*ux;X,Y=P0[0]+dx,P0[1]+dy;mod=sky(L,px+X/M,py+Y/M,cz(px+X/M,py+Y/M),fz)
            for d in np.arange(-9,9.1,3) if not prior else np.arange(-4,4.1,2):G.append((loss(mod,e,(y0+(P0[2]+d)*rad,0,0),w)+k0*.25*abs(la)*4+k0*.1*abs(al-10),X,Y,P0[2]+d))
    G.sort();st=[]
    for g in G:
        if all(math.hypot(g[1]-q[1],g[2]-q[2])>2.9 or abs(g[3]-q[3])>4 for q in st):st.append(g)
        if len(st)==5:break
    def f(v):
        dx,dy,dz,ya,p,r_=v;x,y=px+dx/M,py+dy/M;return loss(sky(L,x,y,cz(x,y)+dz,fz),e,(y0+ya*rad,p*rad,r_*rad),w)+k0*(.5 if prior else .05)*math.hypot(dx-P0[0],dy-P0[1])+.001*abs(dz)+.0003*(abs(p)+abs(r_))
    B=None
    for n,g in enumerate(st):
        x0=np.array([g[1],g[2],0,g[3],0,0.]);sx=np.vstack([x0]+[x0+np.eye(6)[i]*[1.2,1.2,.4,1.5,1.5,1.5][i] for i in range(6)]);o=minimize(f,x0,method='Nelder-Mead',options=dict(initial_simplex=sx,maxiter=110,xatol=.02,fatol=1e-6))
        if B is None or o.fun<B.fun:B=o
    o=minimize(f,B.x,method='Nelder-Mead',options=dict(initial_simplex=np.vstack([B.x]+[B.x+np.eye(6)[i]*[.4,.4,.2,.5,.6,.6][i] for i in range(6)]),maxiter=170,xatol=.005,fatol=1e-7));v=o.x
    x,y=px+v[0]/M,py+v[1]/M;a=loss(sky(L,x,y,cz(x,y)+v[2],fz),e,(y0+v[3]*rad,v[4]*rad,v[5]*rad),w)/rad
    return dict(id=s['id'],t=s['t'],col=s['col'],X=x*M-W2/2,Z=y*M-H2/2,Y=cz(x,y)+v[2],yaw=y0+v[3]*rad,pt=v[4]*rad,rl=v[5]*rad,res=a,d=[round(float(q),2) for q in v],psi=psi)
def job(s):
    try:return fit(s,PSI.get(s['col'],PSI.get(s['t'][:7],0)))
    except Exception as ex:return dict(id=s['id'],err=repr(ex))
OUT='/home/claude/w/osm/pose2.json'
if __name__=='__main__':
    out=[]
    with Pool(2) as p:
        for i,o in enumerate(p.imap_unordered(job,S_,2)):
            if o:out.append(o)
            if i%25==24:json.dump(out,open(OUT,'w'),default=float);print(i+1,np.percentile([q['res'] for q in out if 'res' in q],[25,50,75]).round(2),flush=True)
    json.dump(out,open(OUT,'w'),default=float);print('FINI')
