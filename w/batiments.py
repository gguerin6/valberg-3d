# Bâtiments des Launes : contours et toits au laser (releve/toits_launes.json), façades relevées sur photo
# (releve/facades_launes.txt ; relevé précédent : releve/launes_v1.json), autres façades selon des règles communes. Depuis w/ : python batiments.py
import json,math,base64,re,os,sys,ajouts,numpy as np
V1=json.load(open('releve/launes_v1.json'));PLAN=json.load(open('v8/site/d/plan.json'))['bat']
SECT=dict(launes=(480,-1440,1400),valberg=(-2060,-2220,1400),beuil=(1960,-1920,1300),h1=(-3650,-4000,0),h2=(2520,-1720,0),h3=(-2160,-2260,0),h4=(1890,-750,0),h5=(-4780,-850,0),h6=(400,-1250,0),h7=(2760,-3020,0)) # h : hameaux, sans relevé de façade ; coin nord-ouest du relevé, altitude de base du sol
SECT.update({k:(*v,0) for k,v in json.load(open('releve/zones.json')).items()}) # bâtiments isolés
def terrain(z,base):
    if os.path.exists(f'releve/sol_{z}.npy'):return np.load(f'releve/sol_{z}.npy').astype('f4')/100+base
    a=np.load(f'releve/sol_{z}.npz');return a['s'].astype('f4')/100+float(a['b'])
def charge(z):
    global T,SOL,FA,OX,OZ,SEC
    SEC=z;OX,OZ,base=SECT[z];T=json.load(open(f'releve/toits_{z}.json')) if os.path.exists(f'releve/toits_{z}.json') else {};SOL=terrain(z,base);AJ=getattr(ajouts,z,dict)();[t['f'].remove(k) for t in T.values() for k in AJ if k in t['f']];T.update(AJ);F0={k:list(t['f']) for k,t in T.items()};getattr(ajouts,'corrige',lambda z,T:0)(z,T);[t.update(f=[f for f in F0.get(k,[]) if f not in T]) for k,t in T.items() if not t['f']];f=f'releve/facades_{z}.txt';FA=[l.rstrip('\n') for l in open(f,encoding='utf8')] if os.path.exists(f) else [];FA+=ajouts.sect_releve() if z=='valberg' else []
R_=lambda v,n=2:round(float(v),n)
def sol(x,z):
    i=min(SOL.shape[1]-1.001,max(0,x-OX));j=min(SOL.shape[0]-1.001,max(0,z-OZ));a=int(i);b=int(j);u=i-a;v=j-b;return float(SOL[b,a]*(1-u)*(1-v)+SOL[b,a+1]*u*(1-v)+SOL[b+1,a]*(1-u)*v+SOL[b+1,a+1]*u*v)
class Toit:# même calcul que toitT dans chalet.js
    def __init__(s,T):
        s.t,s.u0,s.w0,s.du,s.dw,s.nu,s.nw,l,s.p=T;s.l=np.frombuffer(base64.b64decode(l),'u1').reshape(s.nw,s.nu);s.c,s.s=math.cos(s.t),math.sin(s.t);n=len(s.p);s.g=np.zeros((n,n))
        for j in range(s.nw):
            for i in range(s.nu):
                l=s.l[j,i]
                for m in set(s.l[max(0,j-2):j+3,max(0,i-2):i+3].ravel()):
                    if m!=l:
                        u,w=(i+.5)*s.du,(j+.5)*s.dw;d=max(-.6,min(.6,s.e(m,u,w)-s.e(l,u,w)));s.g[l,m]+=d;s.g[m,l]+=d
    def e(s,l,u,w):return s.p[l][0]*u+s.p[l][1]*w+s.p[l][2]
    def y(s,x,z):
        u=x*s.c+z*s.s-s.u0;w=-x*s.s+z*s.c-s.w0;i=max(0,min(s.nu-1,int(u/s.du)));j=max(0,min(s.nw-1,int(w/s.dw)));l=s.l[j,i];v=r=s.e(l,u,w)
        for m in set(s.l[max(0,j-2):j+3,max(0,i-2):i+3].ravel()):
            o=s.e(m,u,w)
            if m!=l and abs(o-v)<.62:r=min(r,o) if s.g[l,m]>0 else max(r,o)
        return r
def cotes(q):
    n=len(q);o=[]
    for i in range(n):
        p,r=q[i],q[(i+1)%n];l=float(np.hypot(*(r-p)));d=(r-p)/max(l,.01);o.append((p,r,l,d,np.array([d[1],-d[0]])))
    return o
def mur(q,ins,i):# extrémités du mur, une fois le contour rentré
    C=cotes(q);n=len(q)
    def coin(i):
        a,b=C[i-1],C[i];D=a[4][0]*b[4][1]-a[4][1]*b[4][0]
        if abs(D)<.2:return q[i]-b[4]*ins[i]
        A=a[4]@q[i]-ins[i-1];B=b[4]@q[i]-ins[i];return np.array([(A*b[4][1]-B*a[4][1])/D,(a[4][0]*B-b[4][0]*A)/D])
    return coin(i),coin((i+1)%n)
# styles réels : matières des façades relevées, prises chez le voisin relevé le plus proche et de taille voisine
REL=[(np.array(b['r']).reshape(-1,2).mean(0),b) for b in V1.values() if b['a'] and b['A']>30 and not b.get('G')]
def h01(k,n):return (int(k)*7919+n*104729)%9973/9973 if str(k).isdigit() else .37
def style(k,c,A):
    l=sorted(REL,key=lambda r:float(np.hypot(*(r[0]-c)))+18*abs(math.log(max(30,r[1]['A'])/max(30,A))));return l[int(h01(k,3)*3)][1]
def regle(k,b,q,ins,TT,A,vol=None):
    if 'te' in T.get(k,{}):return [[] for _ in q]
    GR=SEC!='launes' and A>230# façades vues sur aucune photo : ouvertures alignées, étages communs, un seul modèle de fenêtre
    C=cotes(q);n=len(q);G=[[sol(*(p+d*l*f+o*.5)) for f in np.linspace(0,1,9)] for p,r,l,d,o in C];bas=min(min(g) for g in G);W=[[] for _ in q]
    if A<26:
        i=max(range(n),key=lambda i:C[i][2]*(1.3 if min(G[i])<bas+.6 else 1));l=C[i][2]
        if l>1.6:W[i]=[['d',R_(l/2-.45),R_(sol(*(C[i][0]+C[i][3]*l/2+C[i][4]*.5))+.05),.9,1.95]]
        return W
    vol=vol or('c' if h01(k,5)<.4 else 's');ww=[.9,1.0,1.1][int(h01(k,6)*3)];hh=[1.05,1.2][int(h01(k,7)*2)];F0=bas+.15
    # façade principale : la plus basse et la mieux exposée (sud ou aval)
    sc=[(l>3.2)*(l*.12+1.6*max(0,o[1])+.5*(max(g)<bas+1.2)+.9*(TT.y(*((p+r)/2-o*.3))-min(TT.y(*(p-o*.3+d*.3)),TT.y(*(r-o*.3-d*.3)))>.5)) for (p,r,l,d,o),g in zip(C,G)];P=int(np.argmax(sc));porte=0
    for i in sorted(range(n),key=lambda i:-sc[i]):
        p,r,l,d,o=C[i];a,b_=mur(q,ins,i);lm=float(np.hypot(*(b_-a)))
        if lm<2.3:continue
        u0=float((a-p)@d);nord=o[1]<-.45 and i!=P;m=max(1,int((lm-.7)/(3.4 if nord else 2.75)));pas=lm/m;et=0
        for f in range(14 if GR else 7):
            y=F0+.95+2.65*f;fen=[]
            for j in range(m):
                u=u0+pas*(j+.5);x=p+d*u-o*.75;g=sol(*(p+d*u+o*.4));top=min(TT.y(*(x+d*e)) for e in(-ww*.6,0,ww*.6))-.45
                if y<g+.45 or y+hh>top:continue
                fen.append((u,g,top))
            if not fen:continue
            rdc=y-.95<min(g for _,g,_ in fen)+1.1
            balc=i==P and not rdc and lm>4 and len(fen)>=1 and(f<=3 or GR)
            if balc:
                a0=max(u0+.3,min(u for u,_,_ in fen)-1.4);a1=min(u0+lm-.3,max(u for u,_,_ in fen)+1.4);W[i].append(['b',R_(a0),R_(y-.95),R_(a1-a0),0])
            for j,(u,g,top) in enumerate(fen):
                if nord and (j+f)%2:W[i].append(['w',R_(u-.35),R_(y+.25),.7,.75]);continue
                if rdc and not porte and abs(y-.95-g)<.7 and (i==P or i==sorted(range(n),key=lambda i:-sc[i])[1]) and j==len(fen)//2:porte=1;W[i].append(['d',R_(u-.5),R_(g+.05),1.0,2.05]);continue
                if balc:W[i].append(['f',R_(u-.6),R_(y-.88),1.2,min(2.0,R_(top-y+.88))]);continue
                if vol=='f' and top-y+.88>1.9:W[i].append(['f',R_(u-.9),R_(max(g+.1,y-.88)),1.8,2.0]);continue
                W[i].append(['w' if vol=='f' else vol,R_(u-ww/2),R_(y),ww,hh])
    return W
def reprise(src,q,ins):# ouvertures déjà relevées sur photo, portées sur le nouveau contour
    C=cotes(q);W=[[] for _ in q];I=list(ins);nb=0;ME={}
    for b in src:
        Q=np.array(b['r']).reshape(-1,2)
        for n_,((p,r,l,d,o),w,ie) in enumerate(zip(cotes(Q),b['w'],b['i'])):
            if not w and not(b.get('me') and b['me'][n_]):continue
            B=[]
            for j,(P,R,L,D,O) in enumerate(C):
                if O@o<.93 or L<1.2:continue
                m=(p+r)/2;e=abs((m-P)@O);t=(m-P)@D;h=max(0,-t,t-L);B.append((e+2*h+.35*abs(L-l),j))
            if not B:continue
            e,j=min(B);P,R,L,D,O=C[j]
            if e>9:continue
            I[j]=max(I[j],min(3.4,ie+.15) if ie>.8 else 0);ra=L/l;co=lambda c:c*ra if .7<ra<1.4 else float((p+d*c-P)@D)
            if b.get('me') and b['me'][n_]:ME[j]=(b['me'][n_],[[*t[:2],R_(max(0,co(t[2]))),R_(min(L,co(t[3]))),*t[4:]] for t in(b['zo'][n_] or [])],b['gb'][n_])
            for x in w:
                x=list(x);c=(x[1]+x[3]/2)*ra if .7<ra<1.4 else float((p+d*(x[1]+x[3]/2)-P)@D);larg=x[3]*(ra if x[0] in'bia' and .7<ra<1.4 else 1);x[1]=R_(c-larg/2);x[3]=R_(larg);W[j].append(x);nb+=1
    return W,I,nb,ME
# relevé à l'œil : « bâtiment|matières|côté: ouvertures… » (voir en-tête de facades_launes.txt)
def hexa(m):return m
# « f1,3,1.2,2.1*6,3.1*4,2.7 » : 6 colonnes tous les 3,1 m, 4 étages tous les 2,7 m
def grille(t):
    if '*' not in t:return[t]
    m=re.search('#[0-9a-f]{6}',t);c=m[0][1:] if m else '';t=re.sub('#[0-9a-f]{6}','',t);t,h,*v=t.split('*');n,px=h.split(',');m,py=v[0].split(',') if v else(1,0);u,y,*r=t[1:].split(',')
    return[t[0]+','.join([f'{float(u)+i*float(px):.2f}',f'{float(y)+j*float(py):.2f}',*r])+('#'+c if c else '') for j in range(int(m)) for i in range(int(n))]
# « Eb3,4,2.7,3.3 » : balcons filants (b bois, i fer) sur 4 étages dès 3 m, tous les 2,7 m, portes-fenêtres tous les 3,3 m
# « Fs1,4,2.7,3,1,1.2 » : rangées d'ouvertures (ici s) de 1 x 1,2 m, 4 étages dès 1 m, une travée tous les 3 m
def etages(l,L):
    r=[]
    for t in l:
        if t[0]=='M':continue
        if t[0] not in'EF':r+=grille(t);continue
        t,_,c=t.partition('#');v=[float(x) for x in t[2:].split(',')];y,n,py,px=v[:4];c='#'+c if c else ''
        lo,ho=(1.6,2.1) if t[0]=='E' else (v[4:]+[1.,1.2])[:2];N=max(1,int((L-.8+(px-lo)*.6)/px));x0=(L-(N-1)*px-lo)/2
        for j in range(int(n)):
            h=y+j*py
            if t[0]=='E' and L>1.8:r.append(f'{t[1]}{.15:.2f},{h:.2f},{L-.3:.2f}')
            r+=[f"{'f' if t[0]=='E' else t[1]}{x0+i*px:.2f},{h+(.1 if t[0]=='E' else 0):.2f},{lo},{ho}{c}" for i in range(N)]
    return r
def releve():
    REV={}
    for l in FA:
        if not l.strip() or l[0]=='#':continue
        if l[0]=='+':# complète un relevé existant
            a=l[1:].split('|');REV[a[0]][1].update({int(q):w.split() for c in a[1:] for j,_,w in [c.partition(':')] for q in j.split(',')});continue
        comp=l[0]=='~';a=l.lstrip('~').split('|');k=a[0].split()[0];o=dict(x.split('=') for x in a[0].split()[1:]);e={}
        for c in filter(str.strip,a[2:]):
            j,_,w=c.partition(':');e.update({int(q):w.split() for q in j.split(',')})
        if comp:
            o['~']=1
            if k in REV and '~' in REV[k][2]:e={**REV[k][1],**e} # relevés partiels successifs : ils s'ajoutent
        REV[k]=(a[1].split(),e,o)
    return REV
def retraits(o,ins):# « r=4:1.7,6:1.5 » : murs en retrait sous le toit, derrière leurs balcons
    for x in filter(None,o.get('r','').split(',')):j,v=x.split(':');ins[int(j)]=float(v)
    return ins
def poser(z,d,W,q,C,G,ins,TT,e,o):# façades relevées, côté par côté
    n=len(q)
    for j,l in e.items():
        p,r,L,D,O=C[j];a,b_=mur(q,ins,j);fin=float((b_-p)@D);gl=min(sol(*(a+(b_-a)*f+O*.5)) for f in np.linspace(0,1,7));W[j]=[]
        al=dict((x.split(':') if ':' in x else (str(j),x)) for x in o['alt'].split(',')).get(str(j)) if 'alt' in o else None # alt= : hauteurs comptées depuis cette altitude, pour tout le bâtiment ou un côté
        if al:gl=float(al)
        for x in l: # « MS#857b6c,P#dcdad4@3 » : matières propres à ce côté
            if x[0]=='M':d.setdefault('me',[None]*n)[j]=matieres(x[1:].split(','))
        if al and d.get('me') and d['me'][j]:
            for t_ in d['me'][j]:t_[2]=R_(t_[2]+gl-G[j]) if t_[2] else 0
        for x in etages(l,L):
            c=None
            if '#' in x:x,c=x.split('#');c='#'+c
            if x[0]=='z':# pan d'une autre matière : zW u,h,largeur,hauteur#teinte
                f=[float(t_) for t_ in x[2:].split(',')];zo=d.setdefault('zo',[None]*n);zo[j]=zo[j] or [];zo[j].append([x[1],c,R_(max(0,fin-f[0]-f[2])),R_(fin-f[0]),R_(gl+f[1]-G[j]) if f[1]>.05 else 0,R_(gl+f[1]+f[3]-G[j])]);continue
            f=[float(t_) for t_ in x[1:].split(',')]
            if x[0]=='k':W[j].append(['k',R_(fin-f[0]-f[2]),R_(gl+f[1]),f[2],f[3],c or o.get('b') or o.get('v','#4a3022'),f[4],f[5] if len(f)>5 else f[2]]);continue # poteau, voile
            if x[0]=='j':W[j].append(['j',R_(fin-f[0]-.12),R_(gl+f[1]),f[4] if len(f)>4 else .13,f[3],c or o.get('b') or o.get('v','#4a3022'),f[2],0]);continue # jambe de force : u,h,avancée,montée
            if x[0]=='q':W[j].append(['q',R_(fin-f[0]-f[2]),R_(gl+f[1]),f[2],0,c or '#2b3038',f[3] if len(f)>3 else 1.2,0]);continue # garde-corps vitré : u,h,longueur,avancée
            if x[0]=='x':W[j].append(['x',R_(fin-f[0]-f[2]),R_(gl+f[1]),f[2],f[4],c or '',f[3],0]);continue # vitrage en biais : u,h,largeur,hauteur à gauche, à droite
            if x[0]=='p':W[j].append(['p',R_(fin-f[0]-f[2]),R_(gl+f[1]),f[2],f[3],c or o.get('b') or o.get('v','#4a3022'),f[4],f[5]]);continue # pan incliné : u,h,largeur,hauteur, avancée en bas, en haut
            if 'te' in d and x[0]=='y':W[j].append(['y',R_(fin-f[0]-f[2]),R_(gl+f[1]),R_(f[2]),0,c or o.get('b') or o.get('v','#4a3022'),f[3],0]);continue
            if 'te' in d and x[0]in'bi':W[j].append([x[0],R_(fin-f[0]-f[2]),R_(gl+f[1]),R_(f[2]),f[3],c or o.get('b') or o.get('v','#4a3022')]);continue # garde-corps d'une terrasse
            if z!='launes' and x[0]in'bi' or x[0]=='y':
                # balcon coupé là où le toit descend ; teinte des boiseries
                N_=max(2,int(f[2]/.3));ok=[gl+f[1]+1.05<TT.y(*(p+D*(fin-f[0]-f[2]*(m+.5)/N_)-O*.12))-.1 for m in range(N_)]
                if not any(ok):continue
                a0=ok.index(True);a1=N_-ok[::-1].index(True)
                if a0 or a1<N_:f=[f[0]+f[2]*a0/N_,f[1],f[2]*(a1-a0)/N_]
                if x[0]=='y':W[j].append(['y',R_(fin-f[0]-f[2]),R_(gl+f[1]),R_(f[2]),0,c or o.get('b') or o.get('v','#4a3022'),f[3] if len(f)>3 else 1.3,0]);continue
                cb=o.get('b') or o.get('v','#4a3022');W[j].append([x[0],R_(fin-f[0]-f[2]),R_(gl+f[1]),R_(f[2]),f[3] if len(f)>3 else 0]+([c or cb] if x[0]=='b' or c else []));continue
            P_=p+D*(fin-f[0]-f[2]/2)-O*(.12+(ins[j] if al else 0))
            if z!='launes' and gl+f[1]+(1.05 if x[0] in'bi' else f[3] if len(f)>3 else 0)>TT.y(*P_)-.1:continue
            W[j].append([x[0],R_(fin-f[0]-f[2]),R_(gl+f[1]),f[2],f[3] if len(f)>3 else 0]+([c or '',f[4] if len(f)>4 else 1.3] if x[0]=='l' else [c] if c else [])) # l : balcon en creux, 5e nombre : profondeur
def matieres(l):
    o=[]
    for t in l:
        a=re.fullmatch(r'([PSHVW])(#?[0-9a-f]{6})(?:@([\d.]+))?',t);assert a,t;o.append([a[1],'#'+a[2].lstrip('#'),float(a[3] or 0)])
    return o
# hors des Launes : façades relevées sur photo (d/facades.json) et teintes des photos de façade (d/teintes.webp)
def anciens():
    from PIL import Image
    im=np.asarray(Image.open('v8/site/d/teintes.webp').convert('RGB')).astype(float);F={};V={};N={}
    for f in json.load(open('v8/site/d/facades.json')):F.setdefault(f[0],{})[f[1]]=f
    for x in PLAN:
        for f in x.get('F',[]):N.setdefault((f[1],f[2]),set()).add(id(x))
    PAL='e8dcb9 e4dccb dcd6c8 dcd5c6 e6e2da d8d4ca ddd6c4 e6dfcd dcd0bc e6e0d2 e4dccf e0dad4 e2d8c6 e4e0d8 e2ddd2 d0c6b2 e8e2d6 e0d8c6 cfc4b4 d6c7ae e4d8b8 d8cdbd d6c8b4 e4d8c4 e4dcc2'.split();BOIS='4d3930 543128 52281e 54352a 5e3833 56312c 725a40 533422 6d483b 755d41 55392a 553c2d 5e3d2e 785d40 57352d'.split();PIE='9c9080 8d877e 7d786f 8b857a 948b80'.split();VOL='5a3a2a 6a4630 4a3026 5e3420 3a2d26 6b4a33 7a4a2c'.split()
    for i,x in enumerate(PLAN[:2629]):
        q=np.array(x['w'],float).reshape(-1,2)[:-1]/100;n=len(q);h=lambda k:h01(i,k);H=lambda c:[int(c[a:a+2],16)/255 for a in(0,2,4)];w=PAL[int(h(11)*len(PAL))]
        v=dict(s=x['s'],a=int(i in F),q=i*7919%9973,rf=0,sh='#'+VOL[int(h(12)*len(VOL))],w=[[] for _ in q],i=[0]*n,r=q.ravel().tolist(),me=[None]*n,zo=[None]*n,gb=[0]*n)
        def zone(f,a,b):
            c=im[int((f[2]+f[4]*a)/4):max(int((f[2]+f[4]*a)/4)+1,int((f[2]+f[4]*b)/4)),int((f[1]+f[3]*.2)/4):max(int((f[1]+f[3]*.2)/4)+1,int((f[1]+f[3]*.8)/4))].reshape(-1,3)
            if not len(c):return None
            m=c[np.argsort(c.sum(1))[int(len(c)*.62)]];mx,mn=m.max(),m.min();return m,bool((mx-mn)/max(20,mx)>.30 and m[0]>m[2]*1.25 and mx<205)
        Z=[(f[3]*f[4],zone(f,.28,.5),zone(f,.6,.82)) for f in x.get('F',[]) if len(N[(f[1],f[2])])==1];Z=[z for z in Z if z[1] and z[2]];tot=sum(z[0] for z in Z) or 1
        haut=sum(z[0] for z in Z if z[1][1])/tot>.5;bas=sum(z[0] for z in Z if z[2][1])/tot>.6
        if x.get('wc'):
            c=H(x['wc']);l=.3*c[0]+.59*c[1]+.11*c[2];L_=.72+.22*l;p=H(w);pl=.3*p[0]+.59*p[1]+.11*p[2];e=[1 if c[2]>c[0] else 1+(t/l-1)*.55 for t in c];w=''.join('%02x'%round(255*min(1,max(0,L_*(a*.4+b/pl*.6)))) for a,b in zip(e,p))
        bo='#'+BOIS[int(h(13)*len(BOIS))];M=x.get('m','');ht=x['z']-x['s'] if x.get('z') else 7
        v['m']=[['W',bo,0.0]] if haut and bas else [['P','#'+w,0.0]]
        if ('1' in M or M[:1]=='2') and h(14)<.34 and not(haut and bas):v['m']=[['S','#'+PIE[int(h(15)*5)],0.0],['P','#'+w,2.6 if ht>5 else 1.0]]
        if haut and not bas and ht>4.5:v['m'].append(['W',bo,R_(max(2.7,ht-2.9) if ht<9 else ht-3.4)])
        for e,f in F.get(i,{}).items():
            v['w'][e]=[[t,u,f[2]+y,a,hh,*k] for t,u,y,a,hh,*k in f[4]];v['me'][e]=f[3];v['gb'][e]=f[2];v['zo'][e]=f[5] if len(f)>5 else []
        V[str(i)]=v
    return V
EXCLU='9 1734 1735 2506 1743 1744 1772 2522 2523 1331 45 1761 124 2518 75 1816 2607 329 1419 1420 1422 330 1423 1698 1052 1164 2122'.split() # déjà modélisés à la main : place des Launes, 1798, Ars
out={};stat=[0,0,0];NEUF=[];FOND=[]
def secteur(z):
    charge(z);REV=releve();V=V1 if z=='launes' else ANC
    if z=='launes':
      for k,b in V1.items():
        if k in T or any(k in t['f'] for t in T.values()):continue
        out[k]=b
    NEUF.extend(k for k in T if 'x' in T[k]);FOND.extend(f for t in T.values() for f in t['f'])
    for k in EXCLU:T.pop(k,None)
    for k,t in T.items():
        v=V.get(k) or V.get(t.get('x') or '') or dict(s=0,a=0,q=int(k)*7919%9973,rf=0,m=[['S','#8f877c',0.0],['W','#5a4636',1.2]],sh='#4a3022',w=[],i=[],r=[]);q=np.array(t['r']).reshape(-1,2);n=len(q);TT=Toit(t['T']);A=abs(float((q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum()/2));C=cotes(q);base=.12 if 'te' in t else .62 if A>70 else .45 if A>34 else .15;ins=[base]*n
        src=[x for x in [v]+[V[f] for f in t['f']] if x['a']];G=[min(sol(*(p+d*l*f+o*.5)) for f in np.linspace(0,1,9))-.1 for p,r,l,d,o in C]
        d=dict(s=v['s'],r=t['r'],k=4,t=t['T'][0],z=R_(max(TT.y(*p) for p in q)),p=0,o=0,T=t['T'],pc=t['pc'],pt=t['pt'],ch=t['ch'],**({'te':1} if 'te' in t else {}))
        if k in REV and '~' not in REV[k][2]:
            m,e,o=REV[k];d['m']=matieres(m);[t_.__setitem__(2,R_(max(0,t_[2]+float(o['alt'])-min(G)))) for t_ in d['m'] if o.get('alt','').isdigit() and t_[2] and min(G)+t_[2]>float(d['z'])];ins=retraits(o,[float(o.get('i',base))]*n);W=regle(k,v,q,ins,TT,A,o.get('t'));poser(z,d,W,q,C,G,ins,TT,e,o)
            d['sh']=o.get('v','#4a3022');stat[0]+=1;d['a']=2 if z in('beuil','valberg') else 1
        elif src and any(map(len,src[0]['w'])):
            W,ins,nb,ME=reprise(src,q,ins);d['m']=src[0]['m'];d['sh']=src[0]['sh'];stat[1]+=1;d['a']=1
            if z!='launes':
                RG=regle(k,v,q,ins,TT,A)
                for j in range(n):
                    if j not in ME and not W[j]:W[j]=RG[j]
                cale=lambda me,g0,j:[[m,c,R_(h+g0-G[j]) if h else 0.0] for m,c,h in me]
                if ME:
                    d['me']=[cale(ME[j][0],ME[j][2],j) if j in ME else None for j in range(n)];d['zo']=[[[*t[:4],R_(t[4]+ME[j][2]-G[j]) if t[4] else 0,R_(t[5]+ME[j][2]-G[j])] for t in ME[j][1]] if j in ME else None for j in range(n)]
                    jm=max(ME,key=lambda j:C[j][2]);cl=lambda m:sum(int(m[1][a:a+2],16) for a in(1,3,5))/3
                    noir=lambda m:m and m[0][0]=='P' and cl(m[0])<70 and len(m)==1 # devanture dans l'ombre : la teinte lue ne vaut rien
                    if not(d['me'][jm][0][0]=='P' and cl(d['me'][jm][0])<95):d['m']=d['me'][jm]
                    d['me']=[None if noir(m) else m for m in d['me']]
        else:
            s=v if v['a'] or z!='launes' else style(k,q.mean(0),A) if A>26 else v;d['m']=s['m'];d['sh']=s['sh'];W=regle(k,v,q,ins,TT,A);stat[2]+=1;d['a']=0
        if k in REV and '~' in REV[k][2]:
            m,e,o=REV[k];M_=matieres(m);ins=retraits(o,list(ins));T_={('W' if t in'HVW' else t):c for t,c,_ in M_};vt=lambda l:l and [[t,T_.get('W' if t in'HVW' else t,c),h] for t,c,h in l]
            d['m']=[m for i,m in enumerate(M_) if not i or m[2]];d['me']=[vt(x) for x in d.get('me') or [None]*n];d['zo']=[x or None for x in d.get('zo') or [None]*n]
            for j in e:d['me'][j]=None;d['zo'][j]=None
            poser(z,d,W,q,C,G,ins,TT,e,o);d['sh']=o.get('v',d['sh']);d['a']=1
        if k in REV and 'toit' in REV[k][2]:v=dict(v,rf=int(REV[k][2]['toit']))
        if k in REV:d.update({n_:REV[k][2][c_] for n_,c_ in(('rv','rive'),('rs','ress'),('mb','mb')) if c_ in REV[k][2]})
        if k in REV and 'tc' in REV[k][2] and v['rf']:d['tb']=REV[k][2]['tc'] # bardeaux teintés
        if k in REV and 'tc' in REV[k][2]:d['pc']=[c if p else REV[k][2]['tc'] for c,p in zip(t['pc'],t.get('pt') or [0]*len(t['pc']))] # tc= teinte de la tôle du toit
        d.update(i=[R_(x) for x in ins],w=W,g=[R_(g) for g in G],A=round(A),c=t['pc'][0][1:],rf=v['rf'],q=v['q']);out[k]=d
def vif(c):v=[int(c[i:i+2],16) for i in(1,3,5)];return max(v)-min(v)>52 # couleur propre à une maison
def voisines(z):# hameau : une maison vue sur aucune photo prend les matières d'une voisine relevée
    if z[0]!='h' and z not in('beuil','valberg','launes'):return
    V=[(np.array(b['r']).reshape(-1,2).mean(0),b) for k,b in out.items() if k in T and b['a']==(2 if z in('beuil','valberg') else 1) and b['A']>26 and not any(vif(m[1]) for m in b['m'] if m[0]=='P')]
    if len(V)<6:return
    for k,b in out.items():
        if k in T and not b['a']:
            c=np.array(b['r']).reshape(-1,2).mean(0);l=sorted(V,key=lambda r:float(np.hypot(*(r[0]-c)))+18*abs(math.log(r[1]['A']/max(26,b['A']))))[:4]
            if np.hypot(*(l[0][0]-c))<220:v=l[int(h01(k,3)*len(l))][1];b['m']=v['m'][:2 if z=='beuil' or z[0]=='h' else 3];b['sh']=v['sh']
ANC=anciens()
if __name__=='__main__':
    for z in SECT:
        if os.path.exists(f'releve/toits_{z}.json'):n0=len(out);secteur(z);print(z,len(out)-n0,'bâtiments ; relevés',stat[0],', repris',stat[1],', selon règles',stat[2]);stat[:]=[0,0,0];voisines(z);[b.update(a=1) for b in out.values() if b['a']==2]
    for k,b in out.items():# vieux Beuil : enduits tachés (E), moellons apparents pour les maisons que rien ne montre
        if k[0]=='_' or not b.get('m') or 'q' not in b:continue
        x,z=b['r'][0],b['r'][1]
        if not(3090<x<3345 and -1372<z<-1284) or k in'784 2401 2353 1378 1371 2341 2403 811 305 2394 1414 309 2344 2380 2379 2358 2352'.split():continue
        h=(b['q']*7919+int(k)*31)%100;vu=b.get('a')==1
        def vx(m):
            o=[]
            for t,c,a in m:
                if t=='P':
                    if not vu and h<48 and a==0:o.append(['S','#'+['a59a84','b0a48c','9d9280','ab9f88'][h%4],a]);continue
                    r,g,l=[int(c[i:i+2],16) for i in(1,3,5)];w=.55 if not vu else .25;t_=[(176,166,148),(190,172,138),(168,164,156)][h%3]
                    o.append(['E','#%02x%02x%02x'%tuple(round((v*(1-w)+u*w)*.96) for v,u in zip((r,g,l),t_)),a]);continue
                o.append([t,c,a])
            return o
        b['m']=vx(b['m'])
        if b.get('me'):b['me']={i:vx(m) for i,m in b['me'].items()} if isinstance(b['me'],dict) else [vx(m) if m else m for m in b['me']]
    out['2344']['clo']=[3234.1,-1341.8,.554,4.2,1474.2,5.9];out['2344']['T'][8][3]=[0,0,1468.] # clocher de Beuil : flèche mesurée au laser et sur photo
    import mitoyens;mitoyens.colle(out,Toit)
    # arcades : la rue passe dessous, pas de fente à ciel ouvert entre la maison et sa voisine
    for k,i,dx,dz in(('2362',4,-.17,.36),('2362',5,-.46,1.0),('1374',2,-.16,.47),('1374',3,-.33,.95)):
        r=out[k]['r'];r[2*i]=round(r[2*i]+dx,2);r[2*i+1]=round(r[2*i+1]+dz,2)
    [out[k].update(pas=v) for k,v in json.load(open('releve/passages_beuil.json')).items()] # passages voûtés sous les maisons
    NV=sorted(NEUF,key=int);out['_n']=[]
    for k in NV:
        b=out[k];b['s']=min(b['g']);out['_n'].append(dict(s=round(b['s'],2),c=b['c'],k=1,t=round(b['t'],3),z=b['z'],p=.4,o=0,w=[round(v*100) for v in b['r']+b['r'][:2]],F=[],wc='b6aea1',wd=''))
    assert NV==[str(2629+i) for i in range(len(NV))]
    I=json.load(open('releve/isoles.json')) # sans toit au laser : ruines (ru : hauteur des murs), serres (se), morceaux d'un voisin
    for t,n in(('ruines',{}),('serres',dict(se=1))):
        for k,b in I[t].items():
            if k not in out and k not in EXCLU:out[k]=dict(**b,**n,a=0,s=b['g'],z=b['g']+2)
    FOND.extend(k for k in I['retire'] if str(k) not in out);print(len(I['ruines']),'ruines',len(I['serres']),'serres',len(I['retire']),'retirés')
    FOND.append(1052) # ancien édicule de la place du Dôme
    FOND.extend([2122,1164,2186,540,735,1331,980,1202,1205,1319,1956,2232,1071,1314,1320,2235]) # Valberg : formes génériques en double, disparues ou refaites (va_z, va_wa, va_wb)
    out['_f']=[int(f) for f in FOND] # bâtiments fondus dans un voisin : même toit
    json.dump(out,open('v8/site/d/launes.json','w'),separators=(',',':'));print(len(out),'bâtiments ;',os.path.getsize('v8/site/d/launes.json')//1000,'Ko')
