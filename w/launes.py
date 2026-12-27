import json,math,sys,numpy as np,pickle,base64
from fac import *
from releve import R,NEW,BARD,FIX,EX
_g=np.load('/home/claude/w/osm/ground.npz');_z=_g['z']
def zg(x,z):
    u=((x+W2/2)/M-_g['i'])*3-.5;v=((z+H2/2)/M-_g['j'])*3-.5
    if u.min()<2 or v.min()<2 or u.max()>_z.shape[1]-3 or v.max()>_z.shape[0]-3:return zt(MNT,x,z)
    return cv2.remap(_z.astype(np.float32),u.astype(np.float32),v.astype(np.float32),cv2.INTER_LINEAR)
OUT=pickle.load(open('/home/claude/w/osm/refoot.pkl','rb'))
OUT[2507]['q'][2:5]=[[1484.1,-1008.06],[1484.2,-1008.0],[1484.2,-1005.05]] # l'avancée est est la terrasse, modélisée à part
from scipy.ndimage import median_filter,distance_transform_edt
rng=np.random.default_rng(11);V=json.load(open('ign/vec.json'))['bat'];B=buildings();D=pickle.load(open('ign/bat.pkl','rb'))
x0,z1=AP(6.9572,44.0845);x1,z0=AP(6.9742,44.0940)
COL=dict(Pw='#d8d4cb',Pc='#cbbfab',Pg='#a5a097',Wd='#3d2c24',Wm='#6a432c',Wl='#a2703e',Wr='#7b3f26',S='#8f877c')
def style(s):
    o=[]
    for t in s.split():
        m,h=t.split('@');o.append([m[0],m[1:] if '#' in m else COL[m],float(h)])
    return o
GEN=['S@0 Pw@1.2 Wd@4.6','Pw@0 Wd@4.8','Pc@0 Wd@5','S@0 Pc@2.2 Wm@5','S@0','Pc@0','Pw@0','S@0 Wr@1.4','S@0 Wm@2.2','Pw@0 Wm@4.6','P#c2a98c@0']
GW=np.array([3,3,2,2,2,1.4,1.4,1.3,1.2,1.4,.6]);GW/=GW.sum()
def planes(i,q,s): # toit : plans ajustés sur le laser, sans bosses
    ST=.8;a=q.min(0)-1;c=q.max(0)+1;nx=int(np.ceil((c[0]-a[0])/ST))+1;nz=int(np.ceil((c[1]-a[1])/ST))+1
    i0=int((a[0]+W2/2)/M)-2;j0=int((a[1]+H2/2)/M)-2;i1=int((c[0]+W2/2)/M)+4;j1=int((c[1]+H2/2)/M)+4;z=np.array(MNS[j0:j1,i0:i1]);m=np.zeros(z.shape,np.uint8);p=np.c_[(q[:,0]+W2/2)/M-i0-.5,(q[:,1]+H2/2)/M-j0-.5];cv2.fillPoly(m,[np.round(p*8).astype(np.int32)],1,shift=3);ok=(cv2.erode(m,np.ones((3,3),np.uint8))>0)&(z>s+1.5)
    if ok.sum()<25:return None
    ok&=z<np.percentile(z[ok],97)+2;y,x=np.nonzero(ok);X=(x+i0+.5)*M-W2/2;Z=(y+j0+.5)*M-H2/2;H=z[ok];left=np.ones(len(H),bool);PL=[];A=np.c_[X-a[0],Z-a[1],np.ones(len(X))];n=len(H)
    for _ in range(7):
        idx=np.nonzero(left)[0]
        if len(idx)<max(14,.05*n):break
        best=(0,None)
        for _ in range(260):
            c0=idx[rng.integers(len(idx))];nb=idx[np.hypot(X[idx]-X[c0],Z[idx]-Z[c0])<4]
            if len(nb)<8:continue
            t=nb[rng.choice(len(nb),3,replace=False)]
            try:co=np.linalg.solve(A[t],H[t])
            except Exception:continue
            if math.hypot(co[0],co[1])>1.3:continue
            k=(np.abs(A[idx]@co-H[idx])<.22).sum()
            if k>best[0]:best=(k,co)
        if best[1] is None or best[0]<max(12,.045*n):break
        co=best[1]
        for _ in range(3):
            k=idx[np.abs(A[idx]@co-H[idx])<.25];co=np.linalg.lstsq(A[k],H[k],rcond=None)[0]
        PL.append(co);left[k]=False
    if not PL:return None
    PL=np.array(PL);E=np.abs(A@PL.T-H[:,None]);lab=E.argmin(1);L=np.full(z.shape,-1);L[ok]=lab
    ix=distance_transform_edt(L<0,return_distances=False,return_indices=True);L=L[ix[0],ix[1]]
    v=np.stack([cv2.blur((L==k).astype(np.float32),(7,7)) for k in range(len(PL))]);L=v.argmax(0)
    S2=.4;nx=int(np.ceil((c[0]-a[0])/S2))+1;nz=int(np.ceil((c[1]-a[1])/S2))+1;GX,GZ=np.meshgrid(a[0]+np.arange(nx)*S2,a[1]+np.arange(nz)*S2);ii=np.clip(((GX+W2/2)/M-i0).astype(int),0,L.shape[1]-1);jj=np.clip(((GZ+H2/2)/M-j0).astype(int),0,L.shape[0]-1);g=L[jj,ii].astype(np.uint8)
    return [round(float(a[0]),2),round(float(a[1]),2),nx,nz,base64.b64encode(g.tobytes()).decode(),[[round(float(v),4) for v in p_] for p_ in PL]],float(np.sqrt(np.mean(np.minimum(E.min(1),1)**2)))
def gfun(G):
    g=np.frombuffer(base64.b64decode(G[4]),np.uint8).reshape(G[3],G[2]);PL=np.array(G[5])
    def f(p):
        p=np.atleast_2d(p);i=np.clip(np.round((p[:,0]-G[0])/.4).astype(int),0,G[2]-1);j=np.clip(np.round((p[:,1]-G[1])/.4).astype(int),0,G[3]-1);k=PL[g[j,i]];return k[:,0]*(p[:,0]-G[0])+k[:,1]*(p[:,1]-G[1])+k[:,2]
    return f
out={};nw=0;grid=0
for i,(b,q) in enumerate(B):
    c=q.mean(0)
    if not(x0<c[0]<x1 and z0<c[1]<z1):continue
    fo=OUT.get(i);dl=[0]*len(q)
    if fo:
        q=np.array(fo['q']);dl=fo['d'];b=dict(b)
        if 'k' in fo and b['k']!=2:b.update({k:fo[k] for k in('k','t','z','p','o')})
    if i in FIX:b.update(FIX[i])
    if i not in R and b['k']!=2:
        A_=abs(np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]))/2
        if A_<34 and b['z']-b['s']>5.2:b.update(k=0,z=b['s']+2.9)
    n=len(q);A=abs(np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]))/2;ann=R.get(i);d=dict(s=b['s'],r=[round(float(v),2) for v in q.ravel()])
    yR=roof(b,q);res=(fo or {}).get('res',D[i].get('res',0))
    if b['k']==2:d['z']=b['g'];d['k']=0
    else:
        d.update(k=b['k'],t=b['t'],z=b['z'],p=b['p'],o=b['o'])
        if i==199:
            g=planes(i,q,b['s'])
            if g and g[1]<res*.8:
                d['G']=g[0];grid+=1;G=g[0];yR=gfun(G)
    base=.55 if A>60 else .3 if A>30 else .12;ins=[base]*n;small=A<30
    st=style(ann[0] if ann else ('Wm@0' if small and rng.random()<.6 else GEN[rng.choice(len(GEN),p=GW)]))
    if not ann:
        for t in st:
            if t[0]=='P':c_=np.array([int(t[1][k:k+2],16) for k in(1,3,5)])*rng.uniform(.9,1.04)*np.array([1,rng.uniform(.97,1.01),rng.uniform(.93,1.02)]);t[1]='#%02x%02x%02x'%tuple(np.clip(c_,0,255).astype(int))
    ed=[(q[k],q[(k+1)%n]) for k in range(n)];Ls=[float(np.hypot(*(y-x))) for x,y in ed]
    if ann:
        for e,(ul,ur,_) in ann[1].items():
            if i not in NEW:ul+=dl[(e+1)%n];ur+=dl[(e+1)%n]
            for nb,v in(((e+1)%n,ul),((e-1)%n,Ls[e]-ur)):
                if Ls[nb]>2.5:ins[nb]=float(np.clip(v,.15,min(3.8,.33*Ls[e])))
    W=[];gy=[];floors=max(1,int(b.get('e') or 0))
    for e,(p,r) in enumerate(ed):
        L=Ls[e];t=np.linspace(0,1,9)[:,None];pt=p+(r-p)*t;nn=np.array([(r-p)[1],-(r-p)[0]])/max(L,.1);g=zg(pt[:,0]+nn[0]*.5,pt[:,1]+nn[1]*.5);yb=float(g.min())-.1;yt=float(np.max(yR(pt)));lo=float(np.min(yR(pt)));o=[]
        if ann and e in ann[1]:
            for w in ann[1][e][2].split():
                v=[float(x) for x in w[1:].split(',')]
                if i not in NEW:
                    v[0]+=dl[(e+1)%n]
                    if w[0]=='b':v[1]+=dl[(e+1)%n]
                if w[0] in 'bi':o.append([w[0],L-v[1],round(yb+v[2],2),v[1]-v[0],0])
                else:o.append([w[0],L-v[0]-v[2],round(yb+v[1],2),v[2],v[3]])
        elif L>2.6 and yt-yb>2.4 and not small:
            gm=float(g.max());gab=yt-lo>.8;H=lo-gm;nf=max(1,int(H/2.6)) ;nor=nn[1]<-.3;wood=st[-1][0]=='W'
            typ='c' if rng.random()<.45 else 's';nwin=max(1,int((L-1)/2.9));did=False
            for f in range(nf+(1 if gab and yt-lo>2.2 else 0)):
                y=gm+.95+f*2.65;top=f>=nf;m=1 if top else nwin
                bal=f>0 and not nor and L>5 and (gab or rng.random()<.3) and rng.random()<.6
                if bal and not top:o.append(['b',.7,round(y-.95,2),L-1.4,0])
                for k in range(m):
                    if rng.random()<(.5 if nor else .16):continue
                    u=L*(k+.5)/m if not top else L/2
                    if f==0 and not did and rng.random()<.35:o.append([('g' if rng.random()<.4 and L>4 else 'd'),u-(1.2 if o and 0 else .5),round(float(gm)+.05,2),1.0,2.05]);did=True;continue
                    fr=bal and rng.random()<.7;ww,hh=(1.1,2.0) if fr else (rng.choice([.9,1.0,1.2]),rng.choice([1.05,1.2]))
                    o.append(['f' if fr else typ if rng.random()<.8 else 'w',u-ww/2,round(y-(.88 if fr else 0),2),float(ww),float(hh)])
        W.append([[v if isinstance(v,str) else round(float(v),2) for v in w] for w in o]);gy.append(round(yb,2));nw+=len(o)
    d.update(m=st,i=[round(v,2) for v in ins],w=W,g=gy,A=round(A),a=int(bool(ann)),c=b['c'],rf=int(i in BARD),sh='#4f3a2c' if i in NEW else ['#4a3022','#5a3a28','#3f2a20','#6b4a33','#4d3b30','#5b2b22'][rng.integers(6)],q=int(rng.integers(1e6)))
    for t in st:
        if t[0]=='W':
            v=np.array([int(t[1][k:k+2],16) for k in(1,3,5)],float);v=(v.mean()+(v-v.mean())*.60)*.92;t[1]='#%02x%02x%02x'%tuple(v.astype(int))
    out[i]=d
for k,(q,z,m,w) in enumerate(EX):
    q=np.array(q)[::-1];q=q if np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1])>0 else q[::-1];n=len(q);W=[];gy=[]
    for e in range(n):
        p,r=q[e],q[(e+1)%n];L=float(np.hypot(*(r-p)));nn=np.array([(r-p)[1],-(r-p)[0]])/L;pt=p+(r-p)*np.linspace(0,1,5)[:,None];g=float(zg(pt[:,0]+nn[0]*.5,pt[:,1]+nn[1]*.5).min())-.1;gy.append(round(g,2));v=[float(x) for x in w[1:].split(',')];W.append([['g',round(L-v[0]-v[2],2),round(g+v[1],2),v[2],v[3]]] if nn[1]>.7 else [])
    out['x%d'%k]=dict(s=min(gy),r=[round(float(v),2) for v in q.ravel()],k=0,z=z,m=style(m),i=[.05]*n,w=W,g=gy,A=20,a=1,c='9a9488',rf=0,sh='#4f3a2c',q=3)
for k in(9,1734,1735,2506,1743,1744,1772,2522,2523,45,1761,124,2518,75,1816,2607,'x0','x1'):out.pop(k,None)
for k_ in(206,):out[k_].update(m=[['W','#75685a',0.0]],z=1558.2,p=.62,w=[[] for _ in out[k_]['w']]) # vieille cabane de bois grisé
for k_ in(2507,):out[k_]['m'][0][1]='#b39c7c' # teinte chaude
json.dump(out,open('v8/site/d/launes.json','w'),separators=(',',':'));import os
for k in(9,1734,1735,2506,1743,1744,1772,2522,2523,45,1761,124,2518,75,1816,2607,'x0','x1'):out.pop(k,None)
print(len(out),'bâtiments',sum(d['a'] for d in out.values()),'relevés à la main',nw,'ouvertures',grid,'toits en plans',os.path.getsize('v8/site/d/launes.json')//1000,'Ko')
