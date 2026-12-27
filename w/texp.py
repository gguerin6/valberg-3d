import cv2,numpy as np,os,json,subprocess
N=dict(crepi=('stone_wall_03',0),enduit=('painted_plaster_wall',0),moellon=('plaster_stone_wall_02',0),bois=('oak_veneer_01',1),vieux=('rough_wood',1),beton=('grey_plaster_02',0),enrobe=('asphalt_04',0),pierre=('sandstone_blocks_05',0),ecorce=('bark_brown_02',0),feuilles=('forest_leaves_02',0),neige=('snow_02',0),fissure=('cracked_concrete',0));A=[];B=[]
for k,(n,rot) in N.items():
    j=json.loads(subprocess.run(['curl','-sS','-m','40','-A','Mozilla/5.0',f'https://api.polyhaven.com/files/{n}'],capture_output=True,text=True).stdout)
    for m,a in(('Diffuse','d'),('nor_gl','n'),('AO','a'),('Rough','r')):
        f=f'tex/p_{k}_{a}.jpg'
        if m in j and not os.path.exists(f):subprocess.run(['curl','-sS','-m','90','-A','Mozilla/5.0','-o',f,j[m]['1k']['jpg']['url']])
    d=cv2.resize(cv2.imread(f'tex/p_{k}_d.jpg'),(1024,1024)).astype(np.float32)/255;nn=cv2.resize(cv2.imread(f'tex/p_{k}_n.jpg'),(1024,1024));ao=cv2.imread(f'tex/p_{k}_a.jpg',0);d=d**2.2
    if ao is not None:d*=(cv2.resize(ao,(1024,1024)).astype(np.float32)/255)[...,None]**.8
    lo=cv2.GaussianBlur(np.tile(d,(3,3,1)),(0,0),130)[1024:2048,1024:2048];d=d/lo*.40;l=d.mean(2,keepdims=True);d=l+(d-l)*{'moellon':.9,'bois':.35,'vieux':.35,'crepi':.55,'pierre':.9,'ecorce':.5,'feuilles':1.,'fissure':.5}.get(k,.4)
    r=cv2.imread(f'tex/p_{k}_r.jpg',0);r=np.full((1024,1024),200,np.uint8) if r is None else cv2.resize(r,(1024,1024));gx,gy=nn[...,2],nn[...,1]
    if rot:d=np.rot90(d);r=np.rot90(r);gx,gy=255-np.rot90(gy),np.rot90(gx)
    if k=='crepi': # crépi projeté à gros grain, dessiné d'après la photo libre de l'IGN (grains de 8 à 18 mm, carreau de 1,2 m)
        rg=np.random.default_rng(3);N=1024;H=np.zeros((N,N),np.float32);yy,xx=np.mgrid[-14:15,-14:15].astype(np.float32)
        for _ in range(13000):
            cx,cy=rg.integers(0,N,2);a=rg.random()*3.1416;l=5.5+7*rg.random()**1.5;w=l*(.45+.4*rg.random());u=xx*np.cos(a)+yy*np.sin(a);v=-xx*np.sin(a)+yy*np.cos(a);b=np.sqrt(np.clip(1-(u/l)**2-(v/w)**2,0,1))*(.55+.45*rg.random())*w;ix=(cx+np.arange(-14,15))%N;iy=(cy+np.arange(-14,15))%N;t_=H[np.ix_(iy,ix)];H[np.ix_(iy,ix)]=np.maximum(t_,b+.25*t_)
        wr=lambda q,s_:cv2.GaussianBlur(np.tile(q,(3,3)),(0,0),s_)[N:2*N,N:2*N]
        fn_=wr(rg.normal(0,1,(N,N)).astype(np.float32),1.1);H=wr(H,.8)+fn_*.8;ca=np.clip((H-wr(H,9))/7,-1,1);Gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5;Gy=(np.roll(H,1,0)-np.roll(H,-1,0))*.5;nz_=1/np.sqrt(1+(Gx**2+Gy**2)*.55);gx=np.clip(128-Gx*nz_*.74*127,0,255).astype(np.uint8);gy=np.clip(128-Gy*nz_*.74*127,0,255).astype(np.uint8);d=np.repeat((.40*(1+.42*ca)*(1+.05*fn_))[...,None],3,2);r=np.full((N,N),235,np.uint8)
    if k=='moellon':
        rg=np.random.default_rng(12);N=1024;gx_n,gy_n=9,12;wr=lambda q,s_:cv2.GaussianBlur(np.tile(q,(3,3)),(0,0),s_)[N:2*N,N:2*N];ns=lambda s_:(lambda q:q/(q.std()+1e-6))(wr(rg.normal(0,1,(N,N)).astype(np.float32),s_))
        yy,xx=np.mgrid[0:N,0:N].astype(np.float32);xw=xx+ns(18)*7+ns(6)*2;yw=yy+ns(18)*6+ns(6)*2;d1_=np.full((N,N),1e9,np.float32);d2_=d1_.copy();idm=np.zeros((N,N),int);c=0
        for a in range(gx_n):
            for b in range(gy_n):
                cx=(a+.5+.5*(b%2)+rg.uniform(-.36,.36))*N/gx_n;cy=(b+.5+rg.uniform(-.34,.34))*N/gy_n;wt=rg.uniform(.75,1.25);dx=np.abs((xw-cx+N/2)%N-N/2);dy=np.abs((yw-cy+N/2)%N-N/2);dd=((dx/1.18)**2.6+(dy*1.02)**2.6)**(1/2.6)/wt;c+=1;m_=dd<d1_;d2_=np.where(m_,d1_,np.minimum(d2_,dd));d1_=np.where(m_,dd,d1_);idm[m_]=c
        ed_=d2_-d1_;st=np.clip((ed_-6)/9,0,1);st=st*st*(3-2*st);pal=np.array([[.62,.58,.51],[.55,.52,.47],[.66,.61,.52],[.50,.49,.46],[.58,.52,.42],[.68,.64,.56]]);tc=pal[rg.integers(0,6,c+1)]*(1+rg.normal(0,.07,(c+1,1)));n1,n2,n3=ns(1.1),ns(4),ns(13)
        col=tc[idm]*(1+.06*n3+.06*n2+.05*n1)[...,None];jt=np.array([.40,.365,.31])*(1+.08*n2+.08*n1)[...,None];d=(jt*(1-st[...,None])+col*st[...,None]).astype(np.float32)[...,::-1];d=np.ascontiguousarray(d*(.40/d.mean()))
        H=(st*(13+3.4*n3+1.8*n2+.4*n1)+(1-st)*(3+.7*n2+.4*n1)).astype(np.float32);Gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5;Gy=(np.roll(H,1,0)-np.roll(H,-1,0))*.5;nz_=1/np.sqrt(1+(Gx**2+Gy**2)*.5);gx=np.clip(128-Gx*nz_*.7*127,0,255).astype(np.uint8);gy=np.clip(128-Gy*nz_*.7*127,0,255).astype(np.uint8);r=np.full((N,N),220,np.uint8)
    if k=='pierre': # moellons équarris irréguliers, joints beurrés, dessinés d'après les vues du 1786 (carreau de 3 m)
        rg=np.random.default_rng(8);N=1024;px=N/3.;wr=lambda q,s_:cv2.GaussianBlur(np.tile(q,(3,3)),(0,0),s_)[N:2*N,N:2*N];ns=lambda s_:(lambda q:q/(q.std()+1e-6))(wr(rg.normal(0,1,(N,N)).astype(np.float32),s_))
        wx=ns(16)*3.6+ns(5)*1.5;wy=ns(16)*3.2+ns(5)*1.4;yy,xx=np.mgrid[0:N,0:N].astype(np.float32);sx_=(xx+wx)%N;sy_=(yy+wy)%N
        hs=rg.uniform(.17,.31,12);hs=hs[:int(np.searchsorted(np.cumsum(hs),2.86))+1];hs=np.r_[0,np.cumsum(hs/hs.sum()*N)]
        dist=np.zeros((N,N),np.float32);idm=np.zeros((N,N),int);c=0
        for a,b in zip(hs,hs[1:]):
            ws=[];t=0
            while t<3:w_=rg.uniform(.20,.62)*(.8+.5*(b-a)/px/.3);ws.append(w_);t+=w_
            ws=np.r_[0,np.cumsum(np.array(ws)/sum(ws)*N)];o_=rg.uniform(0,N);X_=(sx_+o_)%N
            for u,v in zip(ws,ws[1:]):
                sp=(rg.random()<.16 and v-u>.42*px and b-a>.2*px);cu=[(a,b)] if not sp else [(a,a+(b-a)*.48),(a+(b-a)*.48,b)]
                for p_,q_ in cu:m_=(X_>=u)&(X_<v)&(sy_>=p_)&(sy_<q_);dd=np.minimum(np.minimum(X_-u,v-X_),np.minimum(sy_-p_,q_-sy_));r_=9.;ex=np.maximum(r_-np.minimum(X_-u,v-X_),0);ey=np.maximum(r_-np.minimum(sy_-p_,q_-sy_),0);dd=np.where((ex>0)&(ey>0),r_-np.hypot(ex,ey),dd);dist[m_]=dd[m_];c+=1;idm[m_]=c
        pal=np.array([[.50,.44,.35],[.42,.38,.32],[.55,.49,.40],[.40,.365,.31],[.46,.40,.31],[.37,.335,.28],[.58,.51,.41],[.44,.36,.27]]);tc=pal[rg.integers(0,8,c+1)]*(1+rg.normal(0,.09,(c+1,1)));tl=rg.normal(0,1,(c+1,2))*.10
        st=np.clip((dist-3.4)/3.5,0,1);st=st*st*(3-2*st);n1,n2,n3=ns(1.0),ns(3.5),ns(11);H=st*(9+3.0*n3+2.0*n2+.5*n1)+(1-st)*(5.5+.9*ns(2)+.5*n1)
        col=tc[idm]*(1+.10*n3+.09*n2+.10*n1)[...,None];jt=np.array([.56,.50,.41])*(1+.06*n2+.06*n1)[...,None];d=(jt*(1-st[...,None])+col*st[...,None]).astype(np.float32)[...,::-1];bo=np.exp(-((dist-3.2)/2.2)**2)*(.5+.5*np.clip(ns(9),-1,1));d*=(1-.68*bo)[...,None];d*=.40/d.mean()
        H=H.astype(np.float32);Gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5+tl[idm][...,0]*st;Gy=(np.roll(H,1,0)-np.roll(H,-1,0))*.5+tl[idm][...,1]*st;nz_=1/np.sqrt(1+(Gx**2+Gy**2)*.5);gx=np.clip(128-Gx*nz_*.7*127,0,255).astype(np.uint8);gy=np.clip(128-Gy*nz_*.7*127,0,255).astype(np.uint8);r=np.full((N,N),225,np.uint8);d=np.ascontiguousarray(d)
    A.append((np.clip(d,0,1)**(1/2.2)*255).astype(np.uint8));c_=lambda q:np.clip(q.astype(np.float32)-q.mean()+128,0,255).astype(np.uint8);B.append(np.dstack([c_(gy),c_(gx),r]));print(k,d.mean().round(2),np.percentile(d,[1,99]).round(2))
S='v8/site/d/'
cv2.imwrite(S+'pm_c.webp',np.vstack(A),[64,66]);cv2.imwrite(S+'pm_n.webp',np.vstack(B),[64,62]);print(os.path.getsize(S+'pm_c.webp')//1000,os.path.getsize(S+'pm_n.webp')//1000)
