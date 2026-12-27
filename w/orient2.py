
import numpy as np,time

def _deplie(uv): # altitudes repliées au passage d'un multiple de 50 m
    uv=np.array(uv,float)
    for k in(0,1):
        if np.ptp(uv[:,k])>25:uv[:,k]=np.where(uv[:,k]<25,uv[:,k]+50,uv[:,k])
    return uv
def oriente(Q,calc=False):
    f='/home/claude/w/osm/flip2.npy'
    if calc:
        from mathutils.bvhtree import BVHTree;from mathutils import Vector
        t=time.time();K=[i for i,q in enumerate(Q) if q[1]<18 and q[1]!=8];V=[tuple(p-[1598,1553,-982]) for i in K for p in Q[i][0]];B=BVHTree.FromPolygons(V,[(4*k,4*k+1,4*k+2,4*k+3) for k in range(len(K))]);rg=np.random.default_rng(1);D=rg.normal(0,1,(14,3));D/=np.linalg.norm(D,axis=1,keepdims=True);F=np.zeros(len(Q),bool)
        for i in K:
            P=Q[i][0]-[1598,1553,-982];n=np.cross(P[1]-P[0],P[2]-P[0]);l=np.linalg.norm(n)
            if l<4e-4 or Q[i][1] in(12,17,0,1,2,15):
                if Q[i][1]==12 and (n[1]<0 or l<1e-9 and np.cross(P[2]-P[0],P[3]-P[0])[1]<0):F[i]=True
                if Q[i][1]==17 and n[1]<0 and abs(n[1])>.6*l:F[i]=True
                continue
            n/=l;o=[0,0];tot=0
            for a,b in((.5,.5),(.15,.2),(.85,.2),(.85,.8),(.15,.8)):
                c=(P[0]*(1-a)+P[1]*a)*(1-b)+(P[3]*(1-a)+P[2]*a)*b
                for s in(0,1):
                    m=n if s==0 else -n;q=Vector(c+m*.004)
                    for d in D[:9]:
                        d=d if d@m>0 else -d
                        if abs(d@m)<.15:continue
                        tot+=s
                        if B.ray_cast(q,Vector(d),1.6)[0] is None:o[s]+=1
            F[i]=o[0]<=.03*tot and o[1]>=.4*tot
        np.save(f,F);print('faces retournées',int(F.sum()),round(time.time()-t),'s',flush=True)
    F=np.load(f);assert len(F)==len(Q)
    return [(P[::-1].copy(),m,t,(uv if m==12 else _deplie(uv))[::-1].copy(),d) if x else (P,m,t,uv if m==12 else _deplie(uv),d) for (P,m,t,uv,d),x in zip(Q,F)]
