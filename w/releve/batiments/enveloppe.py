# deux pans séparés en dents de scie : si leur arête naturelle colle aussi bien au laser, on la prend
import json,base64,pickle,sys,numpy as np
sys.path.insert(0,'.');d,n=sys.argv[1:];W='C:/valberg/projet/w/releve/'
D='C:/valberg/travail/';p=W+f'toits_{n}.json';J=json.load(open(p));R=pickle.load(open(D+d+'/toits3.pkl','rb'));nb=0;L_=[]
for k,b in J.items():
    r=R.get(k)
    if not r:continue
    t,u0,w0,du,dw,nu,nw,s,pl=b['T'];L=np.frombuffer(base64.b64decode(s),'u1').reshape(nw,nu).copy();pl=np.array(pl);H,ok=r['H'],r['ok']
    if H.shape!=L.shape or len(pl)<2:continue
    U,V=np.meshgrid((np.arange(nu)+.5)*du,(np.arange(nw)+.5)*dw);A=np.stack([q[0]*U+q[1]*V+q[2] for q in pl]);ch=False
    for _ in range(3):
        P={}
        for a,c in((L[:,:-1],L[:,1:]),(L[:-1],L[1:])):
            sl=(slice(None),slice(None,-1)) if a.shape[1]<nu else (slice(None,-1),slice(None))
            for x,y in zip(*np.nonzero(a!=c)):
                i,j=sorted((int(a[x,y]),int(c[x,y])));o=P.setdefault((i,j),[0,0]);o[0]+=1;o[1]+=abs(A[i,x,y]-A[j,x,y])>.45
        fait=False
        for (i,j),(tt,st) in sorted(P.items(),key=lambda q:-q[1][1]):
            if st<3:continue
            m=(L==i)|(L==j);cur=np.minimum(np.abs(np.where(L==i,A[i],A[j])-H),1)[m&ok].mean() if (m&ok).any() else 1
            C=[(np.minimum(np.abs(f(A[i],A[j])-H),1)[m&ok].mean() if (m&ok).any() else 1,f) for f in(np.minimum,np.maximum)];c,f=min(C,key=lambda q:q[0])
            if c<=cur+.03:
                E=f(A[i],A[j]);L[m]=np.where(E==A[i],i,j)[m];fait=ch=True
        if not fait:break
    if ch:
        u=np.unique(L);M={x:q for q,x in enumerate(u)};L2=np.vectorize(M.get)(L).astype('u1');b['T'][7]=base64.b64encode(L2.tobytes()).decode();b['T'][8]=[b['T'][8][x] for x in u];b['pc']=[b['pc'][x] for x in u];b['pt']=[b['pt'][x] for x in u];nb+=1;L_.append(k)
json.dump(J,open(p,'w'),separators=(',',':'));print(n,nb,'toits repris',L_[:60])
