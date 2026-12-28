# nouveau contour rectiligne, dans l'axe du bâtiment, d'après le masque laser
from contour import *;import pickle
def trace(m):# contour extérieur rectiligne d'un masque (sommets sur la grille), sens direct
    m=np.pad(m,1);E={}
    for j,i in np.argwhere(m):
        if not m[j-1,i]:E.setdefault((i,j),[]).append((i+1,j))
        if not m[j,i+1]:E.setdefault((i+1,j),[]).append((i+1,j+1))
        if not m[j+1,i]:E.setdefault((i+1,j+1),[]).append((i,j+1))
        if not m[j,i-1]:E.setdefault((i,j+1),[]).append((i,j))
    B=[]
    while E:
        s=min(E);p=s;o=[];d=None
        while 1:
            l=E[p];q=l[0]
            if len(l)>1 and d:# virage à droite d'abord, pour séparer les coins qui se touchent
                q=min(l,key=lambda c:-((c[0]-p[0])*-d[1]+(c[1]-p[1])*d[0]))
            l.remove(q)
            if not l:del E[p]
            nd=(q[0]-p[0],q[1]-p[1])
            if nd!=d:o.append(p)
            d=nd;p=q
            if p==s:break
        B.append(np.array(o,float)-1)
    A=lambda q:abs((q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum())/2
    return max(B,key=A)
def simplifie(q,mini):# supprime les décrochements plus courts que mini (en cases)
    q=q.copy()
    if abs(q[0][0]-q[-1][0])>1e-9 and abs(q[0][1]-q[-1][1])>1e-9:pass
    while len(q)>4:
        n=len(q);l=np.hypot(*(np.roll(q,-1,0)-q).T);i=int(l.argmin())
        if l[i]>=mini:break
        a,b=(i-1)%n,(i+1)%n;p,r=q[i].copy(),q[b].copy();ax=0 if abs(p[0]-r[0])>abs(p[1]-r[1]) else 1 # axe du petit côté
        # les deux côtés voisins (perpendiculaires au petit) fusionnent à une position pondérée par leur longueur
        la,lb=l[a],l[b];v=(p[ax]*la+r[ax]*lb)/(la+lb);q[a][ax]=v;q[(b+1)%n][ax]=v;q=np.delete(q,[i,b],0)
        # points confondus ou alignés
        ch=1
        while ch and len(q)>4:
            ch=0;n=len(q)
            for k in range(n):
                p0,p1,p2=q[k-1],q[k],q[(k+1)%n]
                if abs((p1[0]-p0[0])*(p2[1]-p1[1])-(p1[1]-p0[1])*(p2[0]-p1[0]))<1e-9:q=np.delete(q,k,0);ch=1;break
    return q
def tourne(M,X0,Z0,c,s,U,W):# lit le masque continu en repère tourné
    X=U*c-W*s;Z=U*s+W*c;return X,Z
def boite(m,X,Z):# axe du plus petit rectangle englobant (bords à 3 %)
    x,z=X[m],Z[m];B=[]
    for t in np.radians(np.arange(0,90,1.)):
        c,s=math.cos(t),math.sin(t);u,w=x*c+z*s,-x*s+z*c;B.append((np.ptp(np.percentile(u,[2,98]))*np.ptp(np.percentile(w,[2,98])),t))
    return min(B)[1]
def nouveau(k,n,own,pas=.25):
    b=L[k];q=ring(b);s=fen(q,14);m=own[s]==n
    if m.sum()<16:return None
    T=[(axe(q)+d*math.pi/180,.02*(abs(d)>0)) for d in(0,-3,3,-6,6)]+[(boite(m,Xg[s],Zg[s]),.02)];B=[]
    for t,p in T:
        v=essai(k,n,own,t,pas)
        if v:B.append((v[2]-.012*len(v[0])-p,v))
    return max(B,key=lambda b:b[0])[1] if B else None
def local(m,s,X,Z):# lecture d'un masque de fenetre
    o=np.zeros((m.shape[0]+2,m.shape[1]+2),'f4');o[1:-1,1:-1]=m;j=np.clip((Z-ZO)/.5-.5-s[0].start+1,0,o.shape[0]-1.01);i=np.clip((X-XO)/.5-.5-s[1].start+1,0,o.shape[1]-1.01);a=j.astype(int);b=i.astype(int);u=j-a;v=i-b
    return o[a,b]*(1-u)*(1-v)+o[a+1,b]*u*(1-v)+o[a,b+1]*(1-u)*v+o[a+1,b+1]*u*v
def essai(k,n,own,t,pas):
    b=L[k];q=ring(b);s=fen(q,14);X,Z=Xg[s],Zg[s];m=(own[s]==n)
    if m.sum()<16:return None
    lab=comp(m);c=np.bincount(lab[lab>0]);m=lab==c.argmax()
    co,si=math.cos(t),math.sin(t);u=X[m]*co+Z[m]*si;w=-X[m]*si+Z[m]*co;u0,w0=u.min()-1,w.min()-1;nu=int((u.max()-u0+1)/pas)+1;nw=int((w.max()-w0+1)/pas)+1
    U,W=np.meshgrid(u0+(np.arange(nu)+.5)*pas,w0+(np.arange(nw)+.5)*pas);Xr=U*co-W*si;Zr=U*si+W*co;r=local(m,s,Xr,Zr)
    # bouche les trous (arbres, cheminées) puis lisse
    for _ in range(4):
        p=np.pad(r,2,mode='edge');r=(p[2:-2,2:-2]*2+p[:-4,2:-2]+p[4:,2:-2]+p[2:-2,:-4]+p[2:-2,4:])/6
    g=r>.5
    if not g.any():return None
    h=comp(~np.pad(g,1));g=(h!=h[0,0])[1:-1,1:-1];lab=comp(g);c=np.bincount(lab[lab>0]);g=lab==c.argmax()
    o=simplifie(trace(g),1.3/pas);o=o*pas+[u0,w0];R=np.c_[o[:,0]*co-o[:,1]*si,o[:,0]*si+o[:,1]*co]
    A=(R[:,0]*np.roll(R[:,1],-1)-np.roll(R[:,0],-1)*R[:,1]).sum()/2
    if A<0:R=R[::-1]
    a0=(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum()/2
    if a0*A<0 and A>0:R=R[::-1] # même sens que les contours du jeu
    if a0*A>0 and A<0:R=R[::-1]
    # raccord fin : agrandit ou réduit pour retrouver la surface laser
    return R,float(iou(q,m,X,Z)),float(iou(R,m,X,Z)),abs(A),t
def ini():
    global OW
    OW=np.load('own.npy',mmap_mode='r')
def n1(a):return nouveau(a[1],a[0],OW)
if __name__=='__main__':
    from multiprocessing import Pool
    own=np.load('own.npy');ks=list(L)
    with Pool(5,ini) as p:V=p.map(n1,list(enumerate(ks)),8)
    N={k:v for k,v in zip(ks,V) if v};pickle.dump(N,open('anneaux.pkl','wb'));o=[(k,L[k]['A'],round(v[3]),round(v[1],2),round(v[2],2),len(v[0])) for k,v in N.items() if L[k]['A']>30];a=np.array([[x[3],x[4],x[2]/x[1]] for x in o]);print(len(N),'IoU median avant/apres',np.median(a,0).round(2),'apres<.85',[x for x in o if x[4]<.85][:40],'sommets max',max(x[5] for x in o))
