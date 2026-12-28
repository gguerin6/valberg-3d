from anneau import *
def rentre(q,d):# décale le contour vers l'intérieur
    n=len(q);e=np.roll(q,-1,0)-q;l=np.hypot(*e.T)[:,None];o=np.c_[e[:,1],-e[:,0]]/l;s=(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum();o=o*(1 if s>0 else -1);R=[]
    for i in range(n):
        a,b=o[i-1],o[i];D=a[0]*b[1]-a[1]*b[0]
        if abs(D)<.05:R.append(q[i]-b*d);continue
        A=a@q[i]-d;B=b@q[i]-d;R.append([(A*b[1]-B*a[1])/D,(a[0]*B-b[0]*A)/D])
    return np.array(R)
def cellules(q,t):return grille(q,t)
def fusion(lab,PL,A,ok,H):# pans presque confondus : un seul
    ch=1
    while ch:
        ch=0;n=len(PL)
        for i in range(n):
            for j in range(i+1,n):
                m=(lab==i)|(lab==j)
                if not m.any() or not(voisins(lab,i,j)):continue
                d=np.abs((A[m]@(PL[i]-PL[j])))
                if np.percentile(d,90)<.22:
                    k=m&ok;k=k if k.sum()>8 else m;c=plan(A[k],H[k]);
                    if np.percentile(np.abs(A[k]@c-H[k]),80)<.3:lab[lab==j]=i;PL[i]=c;PL=np.delete(PL,j,0);lab[lab>j]-=1;ch=1;break
            if ch:break
    return lab,PL
def voisins(lab,i,j):
    a=lab==i;b=lab==j;return (a[1:]&b[:-1]).any()or(a[:-1]&b[1:]).any()or(a[:,1:]&b[:,:-1]).any()or(a[:,:-1]&b[:,1:]).any()
def petits(lab,PL,A,mini,H,ok):# morceaux trop petits : rendus au voisin qui les explique le mieux
    for _ in range(3):
        ch=0
        for l in range(len(PL)):
            c=comp(lab==l)
            for g in range(1,c.max()+1):
                m=c==g
                if m.sum()>=mini:continue
                p=np.pad(m,1);b=(p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:])&~m;v=np.unique(lab[b]);v=v[v!=l]
                if len(v)==0:continue
                e=[np.abs(A[m]@PL[x]-H[m]).mean() for x in v];lab[m]=v[int(np.argmin(e))];ch=1
        if not ch:break
    u=np.unique(lab);M={x:i for i,x in enumerate(u)};return np.vectorize(M.get)(lab),PL[u]
def redresse(lab,PL,A):# un ressaut entre deux pans suit une ligne droite des murs
    H=np.einsum('ijk,lk->lij',A,PL)
    for _ in range(3):
        o=lab.copy();J,I=lab.shape
        for j in range(J):
            for i in range(I):
                l=lab[j,i];s=lab[max(0,j-1):j+2,max(0,i-3):i+4],lab[max(0,j-3):j+4,max(0,i-1):i+2];c={}
                for q in s:
                    for v,n in zip(*np.unique(q,return_counts=True)):c[v]=c.get(v,0)+n
                b=max(c,key=c.get)
                if b!=l and c[b]>c.get(l,0)*1.25 and abs(H[b,j,i]-H[l,j,i])>.45:o[j,i]=b
        if (o==lab).all():break
        lab=o
    return lab
def toit(k,R,n,own,maxp=9,seuil=.24):
    b=L[k];q=np.array(R);t=axe(q);U,W,X,Z,g=grille(q,t);H=bil(MS,X,Z);sol=bil(MT,X,Z);d=dans(q,X,Z);F=np.zeros(own.shape,'f4');s=fen(q,4);F[s]=BA[s];B=bil(F,X,Z)>.5;ok=(d>.45)&B&(H-sol>1)
    if ok.sum()<10:ok=(d>.2)&(H-sol>.8)
    if ok.sum()<8:return None
    A=np.stack([U,W,np.ones_like(U)],-1);best=None
    for gr in range(3):
        r=extrait(A,U,W,H,ok,int(b['q'])+gr*977,maxp,seuil)
        if r is None:continue
        lab,PL=r;lab,PL=fusion(lab.copy(),PL.copy(),A,ok,H);lab,PL=petits(lab,PL,A,max(6,min(14,.03*lab.size)),H,ok);lab=redresse(lab,PL,A);lab,PL=petits(lab,PL,A,6,H,ok);HM=(A*PL[lab]).sum(-1);a=float((np.abs(HM-H)[ok]<.35).mean());sc=a-.012*len(PL)
        if best is None or sc>best[0]:best=(sc,lab,PL,HM,a)
    if best is None:return None
    _,lab,PL,HM,a=best;p=np.pad(HM,2,mode='edge');e=H-np.max([p[2+j:p.shape[0]-2+j,2+i:p.shape[1]-2+i] for j in(-2,-1,0,1,2) for i in(-2,-1,0,1,2) if abs(i)+abs(j)<4]+[HM-9],0)+np.hypot(PL[lab][...,0],PL[lab][...,1])*.75;ch=[];c=comp((e>.38)&(d>.6)&B)
    for i in range(1,c.max()+1):
        m=c==i;v=m.sum()
        if v>16:continue
        w=e[m];x=(X[m]*w).sum()/w.sum();z=(Z[m]*w).sum()/w.sum();top=float(H[m].max());h=float(w.max())
        if h>3.2:continue
        ch.append([round(float(x),2),round(float(z),2),round(min(1.5,max(.55,.5*math.sqrt(v)+.05)),2),round(top+.15,2),round(h,2)])
    ch.sort(key=lambda c:-c[4]);return dict(t=t,g=g,PL=PL,lab=lab,H=H,HM=HM,ok=ok,ajus=a,ch=ch[:8],q=q)
def extrait(A,U,W,H,ok,gr,maxp,seuil):
    rng=np.random.default_rng(gr);n=ok.sum();libre=ok.copy();PL=[]
    for _ in range(maxp+3):
        idx=np.argwhere(libre)
        if len(idx)<max(8,.025*n) or len(PL)>=maxp:break
        best=(0,None)
        for _ in range(260):
            c0=idx[rng.integers(len(idx))];Rr=rng.choice([2,3,5]);nb=idx[(np.abs(idx-c0)<=Rr).all(1)]
            if len(nb)<6:continue
            tr=nb[rng.choice(len(nb),3,replace=False)];M=A[tr[:,0],tr[:,1]]
            if abs(np.linalg.det(M))<.4:continue
            co=np.linalg.solve(M,H[tr[:,0],tr[:,1]])
            if math.hypot(co[0],co[1])>1.35:continue
            s=(np.abs(A[idx[:,0],idx[:,1]]@co-H[idx[:,0],idx[:,1]])<seuil).sum()
            if s>best[0]:best=(s,co)
        if best[1] is None or best[0]<max(7,.025*n):break
        co=best[1]
        for _ in range(4):
            m=np.abs(A[idx[:,0],idx[:,1]]@co-H[idx[:,0],idx[:,1]])<seuil*1.1
            if m.sum()<6:break
            co=plan(A[idx[m][:,0],idx[m][:,1]],H[idx[m][:,0],idx[m][:,1]])
        c=(np.abs(A@co-H)<seuil*1.2)&libre;lb=comp(c);cn=np.bincount(lb[lb>0]) if c.any() else np.array([0]);gd=[i for i in range(1,len(cn)) if cn[i]>=max(7,.02*n)]
        if not gd:
            if not c.any():break
            libre&=~c;continue
        PL.append(co);libre&=~np.isin(lb,gd)
    if not PL:return None
    PL=np.array(PL);E=np.minimum(np.abs(np.einsum('ijk,lk->lij',A,PL)-H),1.2);E[:,~ok]=.25
    lab=E.argmin(0)
    for it in range(16):
        V=np.zeros_like(E)
        for l in range(len(PL)):
            m=np.pad((lab==l).astype(float),1,mode='edge');V[l]=m[:-2,1:-1]+m[2:,1:-1]+m[1:-1,:-2]+m[1:-1,2:]+.5*(m[:-2,:-2]+m[2:,2:]+m[2:,:-2]+m[:-2,2:])
        n2=(E-.17*V).argmin(0)
        if (n2==lab).all():break
        lab=n2
    u=np.unique(lab);M={x:i for i,x in enumerate(u)};return np.vectorize(M.get)(lab),PL[u]
def un(k,n,own,N):
    if k not in N:return None
    R=rentre(N[k][0],.38 if N[k][3]>40 else .25);return toit(k,R,n,own)
def init(f):
    global OW;OW=np.load(f)
KS=list(L);IX={k:n for n,k in enumerate(KS)}
def u1(k):return nouveau(k,IX[k],OW)
def u2(a):return un(a[0],IX[a[0]],OW,{a[0]:a[1]})
if __name__=='__main__':
    from multiprocessing import Pool
    own=np.load('own.npy');N=pickle.load(open('anneaux.pkl','rb'));R=pickle.load(open('toits.pkl','rb'));KS=list(L);idx={k:n for n,k in enumerate(KS)};FU={}
    TA=np.bincount(own[own>=0],minlength=len(KS));S=[]
    for n,k in enumerate(KS):# part de k que les pans d'un voisin expliquent
        sl=fen(ring(L[k]),14);o_=own[sl];m=o_==n;a=int(m.sum())
        if a<8:continue
        g=np.zeros_like(m);g|=np.roll(m,1,0)|np.roll(m,-1,0)|np.roll(m,1,1)|np.roll(m,-1,1);v=np.unique(o_[g&~m])
        for w in v[v>=0]:
            q=KS[w];r=R.get(q);b=TA[w]
            if not r or b<a or b<40:continue
            X,Z=Xg[sl][m],Zg[sl][m];c,sn=math.cos(r['t']),math.sin(r['t']);U=X*c+Z*sn-r['g'][0];W_=-X*sn+Z*c-r['g'][1];Hh=MS[sl][m];E=np.min([np.abs(P[0]*U+P[1]*W_+P[2]-Hh) for P,i in zip(r['PL'],range(99)) if (r['lab']==i).sum()>.06*r['lab'].size],0) if len(r['PL']) else None
            f=float((E<.3).mean())
            if f>.5 or (a<60 and f>.35):S.append((f,k,q,a//4,b//4))
    S.sort(key=lambda t:-t[0]);pris=set()
    for f,k,q,a,b in S:
        if k in FU:continue
        while q in FU:q=FU[q]
        if q==k:continue
        FU[k]=q
    print(flush=True);print('fusions',len(FU),[(k,q) for k,q in FU.items()])
    for k,q in FU.items():own[own==idx[k]]=idx[q]
    np.save('own2.npy',own.astype('i2'));json.dump(FU,open('fusions.json','w'));ch=[k for k in KS if k not in FU]
    with Pool(8,init,('own2.npy',)) as p:
        V=p.map(u1,ch,4);N2={k:v for k,v in zip(ch,V) if v};R2=dict(zip(N2,p.map(u2,list(N2.items()),2)))
    pickle.dump(N2,open('anneaux2.pkl','wb'));pickle.dump(R2,open('toits2.pkl','wb'));v=[(k,R2[k]['ajus'],len(R2[k]['PL']),len(R2[k]['ch'])) for k in ch if R2[k] and N2[k][3]>30];a=np.array([x[1] for x in v]);print(len(ch),'batiments, ajustement',a.mean().round(3),'sous .8:',[(x[0],round(x[1],2),x[2]) for x in v if x[1]<.8]);print('pans',np.bincount([x[2] for x in v]),'cheminees',sum(x[3] for x in v),'sans toit',[k for k in ch if not R2.get(k)])
