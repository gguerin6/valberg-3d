# toits : pans plans ajustés sur le laser, dans le repère des murs (grille de 50 cm alignée sur le bâtiment)
from toit import *
P_=.5
def axe(q):
    e=np.roll(q,-1,0)-q;l=np.hypot(*e.T);t=np.arctan2(e[:,1],e[:,0])*4;return math.atan2((l*np.sin(t)).sum(),(l*np.cos(t)).sum())/4
def grille(q,t):
    c,s=math.cos(t),math.sin(t);u=q[:,0]*c+q[:,1]*s;w=-q[:,0]*s+q[:,1]*c;u0,w0=u.min(),w.min();nu=max(1,round((u.max()-u0)/P_));nw=max(1,round((w.max()-w0)/P_));du=(u.max()-u0)/nu;dw=(w.max()-w0)/nw
    U,W=np.meshgrid(u0+(np.arange(nu)+.5)*du,w0+(np.arange(nw)+.5)*dw);X=U*c-W*s;Z=U*s+W*c;return U-u0,W-w0,X,Z,(u0,w0,du,dw,nu,nw)
def plan(A,H,axes=True):# moindres carrés, pente ramenée dans l'axe des murs
    co=np.linalg.lstsq(A,H,rcond=None)[0]
    if axes:
        g=math.hypot(co[0],co[1])
        if g<.06:return np.array([0,0,H.mean()])
        a=math.atan2(co[1],co[0]);r=round(a/(math.pi/2))*math.pi/2
        if abs(a-r)<.30:
            d=np.array([math.cos(r),math.sin(r)]);x=A[:,:2]@d;p,h=np.polyfit(x,H,1);return np.array([d[0]*p,d[1]*p,h])
    return co
def pans(k,b,maxp=9,seuil=.24,gr=0):
    q=ring(b);t=axe(q);U,W,X,Z,g=grille(q,t);nu,nw=g[4],g[5];d=dans(q,X,Z);H=bil(MS,X,Z);sol=bil(MT,X,Z);ok=(d>.35)&(H-sol>1.3)
    if ok.sum()<14:ok=(d>.1)&(H-sol>1)
    if ok.sum()<10:return None
    rng=np.random.default_rng(int(b['q'])+gr);A=np.stack([U,W,np.ones_like(U)],-1);n=ok.sum();libre=ok.copy();PL=[]
    # rugosité locale : la végétation qui surplombe est exclue des graines
    for _ in range(maxp):
        idx=np.argwhere(libre)
        if len(idx)<max(10,.03*n):break
        best=(0,None)
        for _ in range(320):
            c0=idx[rng.integers(len(idx))];R=rng.choice([2,3,5]);nb=idx[(np.abs(idx-c0)<=R).all(1)]
            if len(nb)<6:continue
            tr=nb[rng.choice(len(nb),3,replace=False)];M=A[tr[:,0],tr[:,1]]
            if abs(np.linalg.det(M))<.4:continue
            co=np.linalg.solve(M,H[tr[:,0],tr[:,1]])
            if math.hypot(co[0],co[1])>1.35:continue
            m=np.abs(A[idx[:,0],idx[:,1]]@co-H[idx[:,0],idx[:,1]])<seuil;s=m.sum()
            if s>best[0]:best=(s,co)
        if best[1] is None or best[0]<max(9,.03*n):break
        co=best[1]
        for _ in range(4):
            m=np.abs(A[idx[:,0],idx[:,1]]@co-H[idx[:,0],idx[:,1]])<seuil*1.1
            if m.sum()<6:break
            co=plan(A[idx[m][:,0],idx[m][:,1]],H[idx[m][:,0],idx[m][:,1]])
        m=np.abs(A@co-H)<seuil*1.2
        # plus grand morceau d'un tenant (et morceaux de bonne taille)
        c=(m&libre);lab=comp(c);cnt=np.bincount(lab[lab>0]) if c.any() else np.array([0])
        gd=[i for i in range(1,len(cnt)) if cnt[i]>=max(8,.02*n)]
        if not gd:
            libre&=~c if c.sum() else libre;continue
        PL.append(co);libre&=~np.isin(lab,gd)
    if not PL:return None
    PL=np.array(PL);E=np.abs(np.einsum('ijk,lk->lij',A,PL)-H);E=np.minimum(E,1.2);E[:,~ok]=.25
    # étiquettes : écart au laser + accord avec les voisins
    lab=E.argmin(0)
    for it in range(14):
        V=np.zeros_like(E)
        for l in range(len(PL)):
            m=np.pad((lab==l).astype(float),1,mode='edge');V[l]=m[:-2,1:-1]+m[2:,1:-1]+m[1:-1,:-2]+m[1:-1,2:]+.5*(m[:-2,:-2]+m[2:,2:]+m[2:,:-2]+m[:-2,2:])
        n2=(E-.16*V).argmin(0)
        if (n2==lab).all():break
        lab=n2
    use=[l for l in range(len(PL)) if (lab==l).sum()>=5];
    if not use:return None
    mp={l:i for i,l in enumerate(use)};lab=np.array([[mp.get(v,-1) for v in r] for r in lab]);PL=PL[use]
    if (lab<0).any():
        E2=np.abs(np.einsum('ijk,lk->lij',A,PL)-H);lab=np.where(lab<0,E2.argmin(0),lab)
    HM=(A*PL[lab]).sum(-1);e=np.abs(HM-H)[ok];return dict(t=t,g=g,PL=PL,lab=lab,H=H,HM=HM,ok=ok,ajus=float((e<.35).mean()),d=d,sol=sol)
def comp(m):
    lab=np.zeros(m.shape,int);n=0
    for a in np.argwhere(m):
        if lab[a[0],a[1]]:continue
        n+=1;st=[tuple(a)];lab[a[0],a[1]]=n
        while st:
            i,j=st.pop()
            for x,y in((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
                if 0<=x<m.shape[0] and 0<=y<m.shape[1] and m[x,y] and not lab[x,y]:lab[x,y]=n;st.append((x,y))
    return lab
if __name__=='__main__':
    import pickle
    from multiprocessing import Pool
    ks=[k for k,b in L.items() if b['A']>14]
    with Pool(8) as p:R=dict(zip(ks,p.starmap(pans,[(k,L[k]) for k in ks])))
    pickle.dump(R,open('pans.pkl','wb'));o=[]
    for k in ks:
        b=L[k];X,Z,d,H=pts(b);m=d>.6
        if not m.sum() or R[k] is None:print('rien',k,b['A']);continue
        o.append((k,b['A'],round(float((np.abs(H[m]-yR(b)(X[m],Z[m]))<.35).mean()),2),round(R[k]['ajus'],2),len(R[k]['PL'])))
    a=np.array([v[2:4] for v in o if v[1]>30]);print('ajustement moyen avant/apres',a.mean(0),'sous 0.7 :',(a<.7).sum(0));print([v for v in o if v[3]<.8 and v[1]>30])
