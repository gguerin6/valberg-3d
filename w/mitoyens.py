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
    try:FV={(a,i,b,j) for a,i,b,j in json.load(open('releve/colles_valberg.json'))['murs']} # Valberg : murs communs trop écartés ou trop de biais pour la règle ordinaire : un raccord, sans toucher aux murs
    except OSError:FV=set()
    FV|={(b,j,a,i) for a,i,b,j in FV};FO|=FV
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
        if bi>.6 or (k,i,k2,j) in FV:pass # mur en biais : coins ajustés plus bas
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
            if bi and max(lo(S[0]),lo(S[2]))>(3.2 if (k,i,k2,j) in FV else 2.4):continue
            J.append([i,round(s0+w*t-a0,2),round(w,2),round((max(.05,lo(S[1]),*((lo(S[0]),lo(S[2])) if (k,i,k2,j) in FV else ())) if bi>.3 else trou)+.05,2),round(float(y)-.12,2)])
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
    soude(out,Toit)
# Valberg : le laser a rogné les toits de 30 à 40 cm de chaque côté d'un mur mitoyen ; entre deux maisons collées, il restait une fente à ciel ouvert
# de 60 à 90 cm. Le toit de l'une est prolongé jusqu'à celui de l'autre ; les murs et les ouvertures ne bougent pas. Paires : releve/colles_valberg.json
# (même mur au plan de l'IGN, et laser continu à la hauteur du toit bas). [a,côté,b,côté,fixe] ; fixe : maison dont le contour ne doit pas bouger, ou 0
def soude(out,Toit):
    import base64
    try:P=json.load(open('releve/colles_valberg.json'))['toits']
    except OSError:return
    def cad(b,i):
        q=np.array(b['r'],float).reshape(-1,2);e=q[(i+1)%len(q)]-q[i];l=float(np.hypot(*e));u=e/l;return q,q[i],u,l,np.array([u[1],-u[0]])
    def coin(q,ins,i):# coin du mur, contour rentré
        o=[];n=len(q)
        for j in(i-1,i):e=q[(j+1)%n]-q[j%n];e/=np.hypot(*e);o.append(np.array([e[1],-e[0]]))
        D=np.array(o);return q[i]-o[1]*min(ins[i-1],ins[i]) if abs(np.linalg.det(D))<.2 else np.linalg.solve(D,[o[0]@q[i]-ins[i-1],o[1]@q[i]-ins[i]])
    def grille(b):# la grille du toit s'étend aux nouveaux coins, mêmes pans
        t,u0,w0,du,dw,nu,nw,l,p=b['T'];L=np.frombuffer(base64.b64decode(l),'u1').reshape(nw,nu);q=np.array(b['r'],float).reshape(-1,2);c,s=np.cos(t),np.sin(t);U=q[:,0]*c+q[:,1]*s-u0;W=-q[:,0]*s+q[:,1]*c-w0
        a,e,f,g=[max(0,int(np.ceil(v-.02))) for v in(-U.min()/du,U.max()/du-nu,-W.min()/dw,W.max()/dw-nw)]
        if a+e+f+g:b['T']=[t,round(u0-a*du,4),round(w0-f*dw,4),du,dw,nu+a+e,nw+f+g,base64.b64encode(np.pad(L,((f,g),(a,e)),'edge').tobytes()).decode(),[[x,y,round(z-x*a*du-y*f*dw,3)] for x,y,z in p]]
    def bon(q,ins,d=0):# même contrôle que « ok » de chalet.js : aucun mur retourné, surface suffisante
        n=len(q);w=[coin(q,ins,c) for c in range(n)];A=lambda l:sum(l[c][0]*l[(c+1)%n][1]-l[(c+1)%n][0]*l[c][1] for c in range(n))/2
        return A(w)>A(q)*(.42-d) and all((w[(c+1)%n]-w[c])@((q[(c+1)%n]-q[c])/max(.01,np.hypot(*(q[(c+1)%n]-q[c]))))>-.01 for c in range(n))
    fait=0;touche=set()
    for k,i,k2,j,*_ in P:
        b,b2=out.get(k),out.get(k2)
        if not b or not b2 or 'T' not in b or 'T' not in b2 or max(i+1,0)>len(b['i']) or j>=len(b2['i']):continue
        q,p,u,l,o=cad(b,i);q2,p2,u2,l2,o2=cad(b2,j);n=len(q)
        if o@o2>-.9:continue
        ins=list(b['i']) # recul que le jeu applique vraiment à cette maison
        if not bon(q,ins,.17 if b.get('so') else 0):
            if max(ins)>.9:continue
            ins=[min(v,.5) for v in ins]
            if not bon(q,ins):ins=[.12]*n
        T1,T2=Toit(b['T']),Toit(b2['T']);s=sorted([float((p2-p)@u),float((p2+u2*l2-p)@u)]);m=p+u*(max(0,s[0])+min(l,s[1]))/2;den=o@o2
        g=float((p2-m)@o2/den) # écart des toits au milieu de la partie commune
        if min(l,s[1])-max(0,s[0])<.8 or not .03<g<3:continue
        bas=T1.y(*(m-o*.1))<T2.y(*(m+o*(g+.1)))-.35;av=.02+(max(0,b2['i'][j]) if bas else 0) # le toit le plus bas va jusqu'au mur de l'autre
        d=[min(3.2,max(-.1,float((p2-c)@o2/den)+av)) for c in(p,p+u*l)] # avance à chaque bout
        if abs(d[0]-d[1])>l*.35:d=[min(d)+l*.17]*2
        if b.get('mb') and abs(d[0]-d[1])>.05:d=[min(max(d),min(d)+1.2)]*2 # façade dessinée : le mur ne doit pas pivoter
        N=[p+o*d[0],p+u*l+o*d[1]];w=(N[1]-N[0])/np.hypot(*(N[1]-N[0]));Q=q.copy()
        def croise(a,v,c,x):# droite a+v avec droite c+x
            D=np.array([v,-x]).T;return a+v*np.linalg.solve(D,c-a)[0] if abs(np.linalg.det(D))>.25 else None
        for c,a in((i,q[i-1]),((i+1)%n,q[(i+2)%n])):
            v=(q[c]-a)/np.hypot(*(q[c]-a));x=croise(a,v,N[0],w);Q[c]=x if x is not None and np.hypot(*(x-q[c]))<3.6 else q[c]+o*d[0 if c==i else 1]
        C0=[coin(q,ins,c) for c in range(n)];e=(Q[(i+1)%n]-Q[i]);e/=np.hypot(*e);oo=np.array([e[1],-e[0]]);ins[i]=round(float((Q[i]-(C0[i]+C0[(i+1)%n])/2)@oo),2)
        if not bon(Q,ins,.17):print('non soudé',k,i,k2);continue
        for f in range(n):# relevés comptés depuis le coin du contour
            v=q[(f+1)%n]-q[f];v/=np.hypot(*v);z=float((q[f]-Q[f])@v)
            if abs(z)<.005:continue
            for x in b['w'][f]:x[1]=round(x[1]+z,2)
            for x in (b['zo'][f] or []) if b.get('zo') else []:x[2]=round(max(0,x[2]+z),2);x[3]=round(x[3]+z,2)
        b['r']=[round(float(v),2) for v in Q.ravel()];b['i']=ins;b['so']=1;grille(b);b['z']=round(max(Toit(b['T']).y(*c) for c in Q),2);touche|={k,k2};fait+=1
    # dessus des raccords : sous le plus bas des deux toits, prolongés
    R=[(k,np.array(b['r'],float).reshape(-1,2),Toit(b['T'])) for k,b in out.items() if k in touche]
    for k in touche:
        b=out[k];q=np.array(b['r'],float).reshape(-1,2);n=len(q)
        for J in b.get('jo',[]):
            a=coin(q,b['i'],J[0]);e=coin(q,b['i'],(J[0]+1)%n)-a;u=e/np.hypot(*e);o=np.array([u[1],-u[0]]);y=[]
            for f in(.1,.5,.9):
                for h in(.05,.35,.65,.95):
                    c=a+u*(J[1]+J[2]*f)+o*J[3]*h;v=[T.y(*c) for _,r,T in R if np.hypot(*(r.mean(0)-c))<60 and dans(r,*c)]
                    if v:y.append(max(v))
            if y:J[4]=round(float(min(y))-.12,2)
    print('toits mitoyens recollés à Valberg',fait)
