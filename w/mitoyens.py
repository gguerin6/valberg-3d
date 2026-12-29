# Maisons collées : le plan de l'IGN dit quelles maisons partagent un mur ; là, le retrait des murs sous le toit laissait un trou.
# Le mur est prolongé jusqu'à celui de la voisine, et les ouvertures cachées par elle sont retirées.
import json,numpy as np
def dans(P,x,z):
    k=False
    for i in range(len(P)):
        a,e=P[i-1],P[i]
        if (a[1]>z)!=(e[1]>z) and x<(e[0]-a[0])*(z-a[1])/(e[1]-a[1])+a[0]:k=not k
    return k
def colle(out,Toit):
    bat=json.load(open('v8/site/d/plan.json'))['bat'];pl=lambda k:np.array(bat[int(k)]['w']).reshape(-1,2)/100 if int(k)<len(bat) else None
    def touche(a,b):
        A,B=pl(a),pl(b);t=0
        if A is None or B is None:return 0
        for i in range(len(A)-1):
            for f in np.linspace(.05,.95,10):
                p=A[i]*(1-f)+A[i+1]*f;U=B[1:]-B[:-1];s=np.clip(((p-B[:-1])*U).sum(1)/np.maximum(1e-9,(U*U).sum(1)),0,1)
                if np.hypot(*(p-B[:-1]-U*s[:,None]).T).min()<.12:t+=np.hypot(*(A[i+1]-A[i]))/10
        return t
    try:FO={(a,i,b,j) for a,i,b,j in json.load(open('releve/colles_beuil.json'))}
    except OSError:FO=set()
    L=[]
    for k,b in out.items():
        if k[0]=='_' or 'T' not in b or 'i' not in b or 'te' in b or 'ru' in b:continue
        q=np.array(b['r']).reshape(-1,2);c=[]
        for i in range(len(q)):
            e=q[(i+1)%len(q)]-q[i];l=float(np.hypot(*e))
            if l>1.2:u=e/l;c.append((i,q[i],u,l,np.array([u[1],-u[0]])))
        L.append((k,q.mean(0),np.hypot(*(q-q.mean(0)).T).max(),c,b))
    F=[]
    for x,(k,m,r,c,b) in enumerate(L):
        for k2,m2,r2,c2,b2 in L[x+1:]:
            if np.hypot(*(m-m2))>r+r2+1.5:continue
            v=None
            for i,a,u,l,o in c:
                for j,a2,u2,l2,o2 in c2:
                    fo=(k,i,k2,j) in FO or (k2,j,k,i) in FO
                    if o@o2>(-.92 if fo else -.97):continue
                    g=(float((a2-a)@o)+float((a2+u2*l2-a)@o))/2;s=sorted([float((a2-a)@u),float((a2+u2*l2-a)@u)]);ov=min(l,s[1])-max(0,s[0]);trou=g+b['i'][i]+b2['i'][j]
                    if ov<1 or not -.7<g<(2 if fo else 1) or trou<.06:continue
                    if v is None:v=touche(k,k2)
                    if v>=1 or fo:F.append((k,i,k2,j,g,ov/l,ov/l2,trou,abs(float((a2-a)@o)-float((a2+u2*l2-a)@o)) if fo else 0))
    n=nj=0;vus=set()
    F.sort(key=lambda f:-max(f[5],f[6]))
    for k,i,k2,j,g,p,p2,_,bi in F:
        b,b2=out[k],out[k2];trou=g+b['i'][i]+b2['i'][j] # déjà rapproché par un autre voisin ?
        if trou<.06:continue
        vus.add((k,i,k2,j));vus.add((k2,j,k,i))
        # le mur presque tout couvert par la voisine avance, sans dépasser de son toit de plus de 35 cm ; sinon un raccord bouche la seule partie commune
        A=None
        if bi>.6:pass # mur en biais : coins ajustés plus bas
        elif min(p,p2)>.8 and trou/2+.01<=min(b['i'][i],b2['i'][j])+.35:A=[(b,i,trou/2+.01),(b2,j,trou/2+.01)]
        elif p>.8 and trou+.02<=b['i'][i]+.35:A=[(b,i,trou+.02)]
        elif p2>.8 and trou+.02<=b2['i'][j]+.35:A=[(b2,j,trou+.02)]
        if A:
            for q,s,t in A:q['i'][s]=round(q['i'][s]-t,2)
            n+=1;continue
        q=np.array(b['r']).reshape(-1,2);m=len(q);e=q[(i+1)%m]-q[i];l=float(np.hypot(*e));u=e/l;o=np.array([u[1],-u[0]]);q2=np.array(b2['r']).reshape(-1,2);m2=len(q2)
        a0,a1=b['i'][i-1],l-b['i'][(i+1)%m];c0=float((q2[(j+1)%m2]-q[i])@u)+b2['i'][(j+1)%m2];c1=float((q2[j]-q[i])@u)-b2['i'][j-1];s0,s1=max(a0,c0)+.03,min(a1,c1)-.03
        if s1-s0<.5:continue
        T1,T2=Toit(b['T']),Toit(b2['T']);J=b.setdefault('jo',[]);nb=max(1,round((s1-s0)/1.5));w=(s1-s0)/nb
        for t in range(nb):
            S=[s0+w*(t+f) for f in(.05,.5,.95)];y=min(min(T1.y(*(q[i]+u*x-o*.1)),T2.y(*(q[i]+u*x+o*(g+.1)))) for x in S)
            v2=(q2[(j+1)%m2]-q2[j]);v2=v2/np.hypot(*v2);o3=np.array([v2[1],-v2[0]]);lo=lambda x:float((q2[j]-q[i]-u*x)@o3/(o@o3))+b['i'][i]+b2['i'][j] # écart à cet endroit du mur
            if bi and max(lo(S[0]),lo(S[2]))>2.4:continue
            J.append([i,round(s0+w*t-a0,2),round(w,2),round((max(.05,lo(S[1])) if bi>.3 else trou)+.05,2),round(float(y)-.12,2)])
        nj+=1
    ot=0
    for k,i,k2,j in vus:
        b,b2=out[k],out[k2];q=np.array(b['r']).reshape(-1,2);e=q[(i+1)%len(q)]-q[i];l=np.hypot(*e);u=e/l;o=np.array([u[1],-u[0]]);q2=np.array(b2['r']).reshape(-1,2);s=sorted([float((q2[j]-q[i])@u),float((q2[(j+1)%len(q2)]-q[i])@u)]);T2=Toit(b2['T']);W=[]
        for w in b['w'][i]:
            c=w[1]+w[3]/2
            if any(dans(q2,*(q[i]+u*c+o*f)) for f in(.4,1.6)) and w[2]<T2.y(*(q[i]+u*c+o*.9))+.15:ot+=1;continue
            W.append(w)
        b['w'][i]=W
    print('murs mitoyens recollés',n,'; raccords',nj,'; ouvertures cachées retirées',ot)
    # le raccord du 801 dépassait dans le passage voûté voisin
    for k,b in out.items():
        if str(k)=='801':
            for J in b.get('jo',[]):
                if J[0]==0:J[3]=round(J[3]-.5,2)
