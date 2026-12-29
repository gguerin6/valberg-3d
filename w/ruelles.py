# Vieux Beuil : relief fin au laser (0,83 m) et tracé des ruelles pavées. À lancer depuis w/ :
#   python ruelles.py DOSSIER   (DOSSIER contient MNT.npy, laser IGN à 50 cm, origine x 1960, z -1920 ; non fourni)
# Sorties : v8/site/d/village4.png (altitudes) et v8/site/d/ruelles.png (tracé, axe des pavés, distance aux murs)
import json,sys,math,numpy as np
from PIL import Image,ImageDraw
I,J_,CW,CH,N=788,258,27,16,12   # case de départ et taille en cases de 10 m
E=json.load(open('releve/ruelles_beuil.json'))
W,H,NX,NY=9595.894481236453,8015.0048537295725,960,802
a,b=W/NX,H/NY;w,h=CW*N+1,CH*N+1;x0,z0=(I+.5)*a-W/2,(J_+.5)*b-H/2;dx,dz=a/N,b/N
print('terrain',w,h,'x',round(x0),round(x0+(w-1)*dx),'z',round(z0),round(z0+(h-1)*dz),'pas',round(dx,3))
M=np.load(sys.argv[1]+'/MNT.npy').astype(float)
def flou(M,n):
    for _ in range(n):
        for ax in(0,1):M=(np.roll(M,1,ax)+2*M+np.roll(M,-1,ax))/4
    return M
R=flou(M,2)
def lis(R,X,Z):
    u=(X-1960)*2-.5;v=(Z+1920)*2-.5;i=np.floor(u).astype(int);j=np.floor(v).astype(int);s=u-i;t=v-j
    return(R[j,i]*(1-s)+R[j,i+1]*s)*(1-t)+(R[j+1,i]*(1-s)+R[j+1,i+1]*s)*t
X,Z=np.meshgrid(x0+np.arange(w)*dx,z0+np.arange(h)*dz);G=lis(R,X,Z)
# place Joseph Garnier : le lissage du relief déborde au pied des murs de soutènement ; sol ramené à sa vraie altitude jusque sous le mur
def dans(l):
    c=np.zeros(X.shape,bool)
    for(ax,az),(bx,bz) in zip(l,l[1:]+l[:1]):
        if az!=bz:c^=((az>Z)!=(bz>Z))&(X<(bx-ax)*(Z-az)/(bz-az)+ax)
    return c
def replat(G):
    for l,y in(([(3214,-1361.5),(3222.5,-1361.8),(3225.9,-1362),(3233.7,-1356.3),(3233.4,-1349.5),(3228,-1350.5),(3222,-1352),(3214,-1356.5)],1456.32),([(3222.6,-1363),(3224.6,-1367.6),(3229,-1364.6),(3226.4,-1361.9)],1457.0)):
        m=dans(l);G=np.where(m,np.minimum(G,y),G)
    # sous l'agence postale (309) : le sol prolonge la place au lieu de remonter contre le mur
    A,B=(3221.17,-1359.97),(3208.83,-1370.27);L_=math.hypot(B[0]-A[0],B[1]-A[1]);u=((B[0]-A[0])/L_,(B[1]-A[1])/L_);t=(X-A[0])*u[0]+(Z-A[1])*u[1];e=(X-A[0])*-u[1]+(Z-A[1])*u[0]
    if (3216-A[0])*-u[1]+(-1370-A[1])*u[0]<0:e=-e
    m=(e>.3)&(e<4.6)&(t>-.6)&(t<L_+.4)
    s_=1 if (3216-A[0])*-u[1]+(-1370-A[1])*u[0]>0 else -1;qx=X-(-u[1]*s_)*(e+.3);qz=Z-(u[0]*s_)*(e+.3)
    i=np.clip(np.round((qx-x0)/dx).astype(int),0,G.shape[1]-1);j=np.clip(np.round((qz-z0)/dz).astype(int),0,G.shape[0]-1);G=np.where(m,np.minimum(G,G[j,i]+.02),G)
    # le long de l'escalier : le sol suit les marches jusque sous le mur des W.C.
    u=(.8504,.5261);t=(X-3225)*u[0]+(Z+1363.1)*u[1];e=(X-3225)*u[1]-(Z+1363.1)*u[0];m=(t>-3.8)&(t<11)&(e>-.9)&(e<2.7);G=np.where(m,np.minimum(G,1456.98+np.clip(t,0,11.4)*.262),G)
    return G
G=replat(G)
def ecrit(G,n,u):
    q=np.round(G*u).astype(np.int64);d=np.zeros_like(q);k=np.pad(q,((1,0),(1,0)));d=q-k[1:,:-1]-k[:-1,1:]+k[:-1,:-1]
    e=np.where(d<0,-2*d-1,2*d);assert e.max()<65536
    Image.fromarray(np.vstack([e&255,e>>8]).astype(np.uint8)).save(n,optimize=True)
# tracé : 0,25 m par point
P=.25;mw,mh=int((w-1)*dx/P),int((h-1)*dz/P);K=2
L=json.load(open('v8/site/d/launes.json'))
def poly(l,v=1,im=None):
    im=im or Image.new('L',(mw*K,mh*K));ImageDraw.Draw(im).polygon([((x-x0)/P*K,(z-z0)/P*K) for x,z in l],fill=v);return im
def red(im):return np.asarray(im.resize((mw,mh),Image.BOX)).astype(float)
im=Image.new('L',(mw*K,mh*K))
for k_,c in L.items():
    if k_[0]=='_':continue
    r=c['r'];r=[(r[i],r[i+1]) for i in range(0,len(r),2)] if not isinstance(r[0],list) else r
    I_=c.get('i') or []
    if len(I_)==len(r) and max(I_)>1.2: # mur très en retrait sous son toit (309) : le pavage va jusqu'au mur
        n=len(r);sg_=1 if sum(r[i][0]*r[(i+1)%n][1]-r[(i+1)%n][0]*r[i][1] for i in range(n))>0 else -1;D_=[]
        for i in range(n):
            (ax,az),(bx,bz)=r[i],r[(i+1)%n];q=math.hypot(bx-ax,bz-az);u=((bx-ax)/q,(bz-az)/q);D_.append((ax-u[1]*I_[i]*sg_,az+u[0]*I_[i]*sg_,*u))
        q=[]
        for i in range(n):
            (ax,az,ux,uz),(bx,bz,vx_,vz)=D_[i-1],D_[i];k=ux*vz-uz*vx_
            q.append(r[i] if abs(k)<.05 else (ax+ux*((bx-ax)*vz-(bz-az)*vx_)/k,az+uz*((bx-ax)*vz-(bz-az)*vx_)/k))
        r=q
    if x0-30<r[0][0]<x0+w*dx+30 and z0-30<r[0][1]<z0+h*dz+30:poly(r,255,im)
B=red(im)>127
def dist(M):# distance (m) au plus proche point vrai, exacte par balayage
    F=np.where(M,0.,1e9)
    for ax in(1,0):
        F=np.moveaxis(F,ax,-1);n=F.shape[-1];O=np.full_like(F,1e9);m=60
        for k in range(-m,m+1):
            S=np.full_like(F,1e9)
            if k>=0:S[...,k:]=F[...,:n-k]
            else:S[...,:k]=F[...,-k:]
            O=np.minimum(O,S+k*k)
        F=np.moveaxis(O,-1,ax)
    return np.sqrt(np.minimum(F,3600))*P
im=Image.new('L',(mw*K,mh*K));d=ImageDraw.Draw(im);pl=Image.new('L',(mw*K,mh*K));AN=np.zeros((mh,mw));DA=np.full((mh,mw),1e9);XX,ZZ=np.meshgrid(x0+(np.arange(mw)+.5)*P,z0+(np.arange(mh)+.5)*P)
for t,n,l in E:
    if 'Gouarge' in n:continue # sentier à marches dans le pré
    if t=='pedestrian' and l[0]==l[-1]:poly(l,255,pl);continue
    for(ax,az),(bx,bz) in zip(l,l[1:]):
        q=math.hypot(bx-ax,bz-az)
        if q<.05:continue
        ux,uz=(bx-ax)/q,(bz-az)/q;s=np.clip((XX-ax)*ux+(ZZ-az)*uz,0,q);D=np.hypot(XX-ax-s*ux,ZZ-az-s*uz);g=D<DA;DA[g]=D[g];AN[g]=math.atan2(uz,ux)%math.pi
PL=red(pl)>127;pa=Image.new('L',(mw*K,mh*K));dp=ImageDraw.Draw(pa)
for ax,az,bx,bz,w_,_ in json.load(open('releve/passages_beuil.json')).values():
    q=math.hypot(bx-ax,bz-az);ux,uz=(bx-ax)/q,(bz-az)/q;e=.8
    dp.polygon([((x-x0)/P*K,(z-z0)/P*K) for x,z in [(ax-ux*e-uz*w_/2,az-uz*e+ux*w_/2),(bx+ux*e-uz*w_/2,bz+uz*e+ux*w_/2),(bx+ux*e+uz*w_/2,bz+uz*e-ux*w_/2),(ax-ux*e+uz*w_/2,az-uz*e-ux*w_/2)]],fill=255)
PA_=red(pa)>127
dB=dist(B)
# entre deux murs proches : fermeture des bâtiments à 2,2 m
F=dB<2.2;ferme=(dist(~F)>2.2)&~B
libre=~B
F=dB<3.1;ferme2=(dist(~F)>3.1)&~B
S=libre&((DA<1.5)|PL|(ferme&(DA<5.5))|(ferme2&(DA<3.6)))
# la ruelle va jusqu'au mur quand il est tout près
S|=libre&(dB<1.1)&(DA<3.2)
S=flou(S.astype(float),3)>.5
# morceaux isolés écartés
from collections import deque
vu=np.zeros_like(S);g0=(DA<.4)
for y,x in zip(*np.nonzero(g0&S)):
    if vu[y,x]:continue
    Q=deque([(y,x)]);vu[y,x]=1
    while Q:
        a_,b_=Q.popleft()
        for c,e in((a_+1,b_),(a_-1,b_),(a_,b_+1),(a_,b_-1)):
            if 0<=c<mh and 0<=e<mw and S[c,e] and not vu[c,e]:vu[c,e]=1;Q.append((c,e))
S=vu.astype(bool)
S|=libre&(dist(S)<1.3)&(dB<1.5)&(DA<6) # jusqu'au pied des murs
F=dist(S)<.9;S|=libre&(dist(~F)>.9) # petits trous bouchés
print('pavé :',round(S.sum()*P*P),'m²')
# prolongé de 40 cm sous les murs pour ne laisser aucun liseré
S2=S|PA_|(B&(dist(S)<.5))
# sol lissé sous le pavage : le laser garde des bosses que de vraies places n'ont pas
def grille(A):# trace (0,25 m) vers grille du terrain
    u=np.clip(((X-x0)/P-.5).round().astype(int),0,mw-1);v=np.clip(((Z-z0)/P-.5).round().astype(int),0,mh-1);return A[v,u]
sg=grille(S2).astype(float);pg=grille((PL|(dist(PL)<1.5))&S2).astype(float)
def liss(G,m,n):return flou(G*(m+1e-6),n)/flou(m+1e-6,n)
g1=liss(G,sg,4);g2=liss(G,pg,60)
a1=flou(sg,1)*(sg>0);G=G*(1-a1)+g1*a1;a2=flou(pg,3)*(pg>0);G=G*(1-a2)+g2*a2
# sous les passages voûtés : sol à plat en travers, pente régulière d'un bout à l'autre
for ax,az,bx,bz,w_,_ in json.load(open('releve/passages_beuil.json')).values():
    L=math.hypot(bx-ax,bz-az);u,v=(bx-ax)/L,(bz-az)/L;t=(X-ax)*u+(Z-az)*v;o=np.abs(-(X-ax)*v+(Z-az)*u);h=[]
    for e in(-1.2,L+1.2):m=(np.hypot(X-ax-u*e,Z-az-v*e)<.9);h.append(float(G[m].mean()))
    k=np.clip((w_/2+1.7-o)/.9,0,1)*np.clip((np.minimum(t,L-t)+2.4)/1.4,0,1);G=G*(1-k)+(h[0]+(h[1]-h[0])*np.clip((t+1.2)/(L+2.4),0,1))*k
G=replat(G)
ecrit(G-1400,'v8/site/d/village4.png',100) # mètres au-dessus de 1400, au centimètre
sd=np.where(S2,dist(~S2),-dist(S2))
o=np.vstack([np.clip(128+sd*80,0,255),np.clip(dB*100,0,255),AN/math.pi*255]).astype(np.uint8)
Image.fromarray(o).save('v8/site/d/ruelles.png',optimize=True)
json.dump({'x':round(x0,3),'z':round(z0,3),'w':mw,'h':mh,'p':P},sys.stdout);print()
np.save(sys.argv[1]+'/S.npy',S2)
v=np.zeros((mh,mw,3),np.uint8)+90;v[S2]=(225,205,170);v[B]=(60,60,75);v[(DA<.2)]=(255,60,40);Image.fromarray(v).save(sys.argv[1]+'/trace.png')

# garde-corps : bord de ruelle sans maison où le sol tombe de plus de 90 cm à 1,4 m
gz=lambda x,z:lis(R,np.float64(x),np.float64(z))
gy,gx=np.gradient(flou(S.astype(float),6));c=S&~(np.roll(S,1,0)&np.roll(S,-1,0)&np.roll(S,1,1)&np.roll(S,-1,1))&(dB>.7)
pts=[]
for j,i in zip(*np.nonzero(c)):
    n=math.hypot(gx[j,i],gy[j,i])
    if n<1e-4 or not(4<i<mw-5 and 4<j<mh-5):continue
    ox,oz=-gx[j,i]/n,-gy[j,i]/n;x,z=XX[j,i],ZZ[j,i];a=gz(x-ox*.4,z-oz*.4)
    if a-min(gz(x+ox*1.4,z+oz*1.4),gz(x+ox*1.9,z+oz*1.9))>.9:pts.append((x-ox*.12,z-oz*.12))
pts=set(pts);RB=[]
while pts:
    l=[pts.pop()]
    for s_ in(0,1):
        while pts:
            q=min(pts,key=lambda p:(p[0]-l[-1][0])**2+(p[1]-l[-1][1])**2)
            if math.dist(q,l[-1])>.8:break
            pts.discard(q);l.append(q)
        l.reverse()
    # un point tous les 1,5 m, lissé
    if len(l)<9:continue
    for _ in range(6):l=[l[0]]+[tuple((l[k-1][m]+2*l[k][m]+l[k+1][m])/4 for m in(0,1)) for k in range(1,len(l)-1)]+[l[-1]]
    o=[l[0]]
    for p_ in l:
        if math.dist(p_,o[-1])>=1.5:o.append(p_)
    if len(o)>2:RB.append([[round(v,2) for v in p_] for p_ in o])
print('garde-corps',len(RB),round(sum(len(l)*1.5 for l in RB)),'m')
open('v8/ruelles_data.js','w',encoding='utf8').write('// fabriqué par w/ruelles.py : cadre du tracé et garde-corps (supposés d\'après la pente)\nexport const RU='+json.dumps({'x':round(x0,3),'z':round(z0,3),'w':mw,'h':mh,'p':P,'i':I,'j':J_,'cw':CW,'ch':CH,'n':N,'gc':RB},separators=(',',':'))+';\n')
