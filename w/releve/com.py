import json,math,collections,numpy as np
R=6378137;r_=math.pi/180
my=lambda la:R*math.log(math.tan(math.pi/4+la*r_/2));K=math.cos((44.046+44.118)/2*r_);cx=R*(6.890+7.010)/2*r_;cy=(my(44.046)+my(44.118))/2
P=lambda lo,la:((R*lo*r_-cx)*K,-(my(la)-cy)*K)
class Net:
    def __init__(s,f):
        J=json.load(open(f));s.C=[np.array(c['p']) for c in J['C']];s.W=[c['w'] for c in J['C']];s.B=J['B'];s.S=[np.r_[0,np.cumsum(np.hypot(*np.diff(c[:,:2],axis=0).T))] for c in s.C]
        A=[];M=[]
        for i,c in enumerate(s.C):
            for k in range(len(c)-1):A.append((*c[k,:2],*c[k+1,:2]));M.append((i,s.S[i][k]))
        s.A=np.array(A);s.M=M;s.D=s.A[:,2:]-s.A[:,:2];s.L=np.hypot(*s.D.T);s.L[s.L==0]=1e-6
    def near(s,x,z,hd=None):
        # renvoie ch,s,decalage signe (+ a droite du sens du trace),dist,tangente ; hd : direction de marche
        v=np.array([x,z])-s.A[:,:2];t=np.clip((v*s.D).sum(1)/s.L**2,0,1);e=v-s.D*t[:,None];d=np.hypot(*e.T);co=d.copy()
        if hd is not None:co=d+6*(1-abs((s.D@np.array(hd))/s.L))
        k=int(co.argmin());ux,uz=s.D[k]/s.L[k];i,s0=s.M[k];return i,s0+t[k]*s.L[k],float(e[k][0]*-uz+e[k][1]*ux),float(d[k]),(ux,uz)
    def at(s,i,q):
        c=s.C[i];S=s.S[i];q=min(max(q,0),S[-1]);k=min(max(int(np.searchsorted(S,q))-1,0),len(c)-2);t=(q-S[k])/(S[k+1]-S[k] or 1);p=c[k]+(c[k+1]-c[k])*t
        a=max(0,k-1);b=min(len(c)-1,k+2);d=c[b,:2]-c[a,:2];d=d/(np.hypot(*d) or 1);return p,d
