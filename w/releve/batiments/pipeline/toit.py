from base import *
MS=np.load('MNS.npy',mmap_mode='r');MT=np.load('MNT.npy',mmap_mode='r')
def ij(x,z):return (z-ZO)/.5-.5,(x-XO)/.5-.5
def bil(A,x,z):
    j,i=ij(np.asarray(x,float),np.asarray(z,float));a=np.floor(j).astype(int);b=np.floor(i).astype(int);u=j-a;v=i-b;return A[a,b]*(1-u)*(1-v)+A[a+1,b]*u*(1-v)+A[a,b+1]*(1-u)*v+A[a+1,b+1]*u*v
def dans(q,X,Z,m=0):# distance signee (dedans > 0)
    k=np.zeros(X.shape,bool);D=np.full(X.shape,1e9);n=len(q)
    for i in range(n):
        p,c=q[i],q[i-1];e=c-p
        if e@e<1e-6:continue
        with np.errstate(all='ignore'):k^=((p[1]>Z)!=(c[1]>Z))&(X<e[0]*(Z-p[1])/e[1]+p[0])
        t=np.clip(((X-p[0])*e[0]+(Z-p[1])*e[1])/(e@e),0,1);D=np.minimum(D,np.hypot(X-p[0]-e[0]*t,Z-p[1]-e[1]*t))
    return np.where(k,D,-D)
def yR(b):
    if 'G' in b or b['k'] not in(1,3):return lambda x,z:0*x+b['z']
    q=ring(b);c,s=math.cos(b['t']),math.sin(b['t']);w=lambda x,z:-s*x+c*z;v=w(q[:,0],q[:,1]);a,d=v.min(),v.max()
    if b['k']==1:m=(a+d)/2+b['o']*(d-a)/2;return lambda x,z:b['z']-b['p']*np.abs(w(x,z)-m)
    return lambda x,z:b['z']+b['p']*(w(x,z)-(a+d)/2)
def pts(b,marge=.6):
    q=ring(b);x=np.arange(q[:,0].min()//.5*.5+.25,q[:,0].max(),.5);z=np.arange(q[:,1].min()//.5*.5+.25,q[:,1].max(),.5);X,Z=np.meshgrid(x,z);d=dans(q,X,Z);return X,Z,d,bil(MS,X,Z)
if __name__=='__main__':
    R=[]
    for k,b in L.items():
        X,Z,d,H=pts(b);o=d>.6
        if o.sum()<8:continue
        e=H[o]-yR(b)(X[o],Z[o]);R.append((float(np.mean(np.abs(e)<.35)),float(np.median(e)),k,b['k'],b['A'],b['a'],round(float(np.percentile(np.abs(e),80)),2)))
    R.sort();print(len(R));
    for f in(.3,.5,.7,.85):print(f,sum(r[0]<f and r[4]>30 for r in R))
    print([(r[2],r[3],r[4],r[5],round(r[0],2),round(r[1],2),r[6]) for r in R if r[4]>30][:90])
