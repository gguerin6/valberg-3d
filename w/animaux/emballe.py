# w/animaux/cuisson/*.npz + *.png -> w/v8/site/d/an_*.png (maillages, os, mouvements), at_*.webp (couleurs), animaux.json. À lancer depuis la racine du projet.
import numpy as np,json,glob,os,re
from PIL import Image
C='w/animaux/cuisson/';S='w/v8/site/d/';J={};tot=0
def oct_(n):
    n=n/(np.abs(n).sum(1,keepdims=True)+1e-9);x,y,z=n.T;b=y<0;u=np.where(b,(1-np.abs(z))*np.where(x>=0,1,-1),x);v=np.where(b,(1-np.abs(x))*np.where(z>=0,1,-1),z);return np.round((np.stack([u,v],1)*.5+.5)*255).astype(np.uint8)
def quat(R):
    K=np.empty((len(R),4,4));a=R;K[:,0,0]=a[:,0,0]-a[:,1,1]-a[:,2,2];K[:,1,1]=a[:,1,1]-a[:,0,0]-a[:,2,2];K[:,2,2]=a[:,2,2]-a[:,0,0]-a[:,1,1];K[:,3,3]=a[:,0,0]+a[:,1,1]+a[:,2,2];s=lambda i,j,v:(K.__setitem__((slice(None),i,j),v),K.__setitem__((slice(None),j,i),v))
    s(0,1,a[:,0,1]+a[:,1,0]);s(0,2,a[:,0,2]+a[:,2,0]);s(1,2,a[:,1,2]+a[:,2,1]);s(0,3,a[:,2,1]-a[:,1,2]);s(1,3,a[:,0,2]-a[:,2,0]);s(2,3,a[:,1,0]-a[:,0,1]);return np.linalg.eigh(K/3)[1][:,:,-1]
def oct2(a):a=a.astype(np.uint16);return np.concatenate([(a&255).ravel('F'),(a>>8).ravel('F')]).astype(np.uint8)
def accorde(im,n):
    # Blender adoucit les teintes à l'affichage (AgX), pas le jeu : même effet appliqué aux couleurs
    k=.92 if n in('lievre','papillon') else .86 if '_' in n else .66;a=(np.asarray(im)/255.)**2.2;l=(a@np.array([.3,.59,.11]))[...,None];g=.80 if n in('lievre','brebis') else 1.0 if n=='papillon' else 1.12 if '_' in n else 1.32
    return Image.fromarray(np.round(np.clip((l+(a-l)*k)*g,0,1)**(1/2.2)*255).astype(np.uint8))
for f in sorted(glob.glob(C+'*.npz')):
    n=os.path.basename(f)[:-4];z=np.load(f);sol=float(z['sol']) if 'sol' in z else 0.;mi=np.min([z[f'P{k}'].min(0) for k in range(3)],0);ma=np.max([z[f'P{k}'].max(0) for k in range(3)],0);e=float((ma-mi).max());O=[];L=[]
    for k in range(3):
        P=np.round((z[f'P{k}']-mi)/e*65535).astype(int);T=np.c_[P,np.round(np.clip(z[f'U{k}'],0,1)*65535).astype(int),oct_(z[f'N{k}']),z[f'K{k}'],z[f'W{k}'],z[f'M{k}']==1].astype(np.int64);U,ix=np.unique(T,axis=0,return_inverse=True);ix=ix.ravel()
        # ordre des sommets : première apparition, pour des indices réguliers
        o=np.full(len(U),-1);pr=np.unique(ix,return_index=True)[1];r=np.argsort(np.argsort(pr));inv=np.empty(len(U),int);inv[r]=np.arange(len(U));U=U[inv];ix=r[ix];t=ix.reshape(-1,3);t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];ix=t.ravel();assert len(U)<65536
        L.append([len(U),len(ix)]);O+=[oct2(U[:,:5])]+[U[:,5+j].astype(np.uint8) for j in range(11)]+[oct2(ix)]
    R=z['R'];p=z['Pp'];H=z['H'];F,B=R.shape[:2];t=p-np.einsum('fbij,bj->fbi',R,H);t[...,1]+=sol;q=quat(R.reshape(-1,3,3));q*=np.where(q[:,3:]<0,-1,1);m=float(np.abs(t).max())+1e-6;A=np.c_[np.round(q*32767),np.round(t.reshape(-1,3)/m*32767)].astype(np.int32)+32768;O.append(oct2(A));CL=[];o=0;N=[str(x) for x in z['os']]
    for c,nb,d in zip(z['clips'],z['nb'],z['duree']):
        v=0.
        if 'pieG' in N and c in('marche','trot','galop'):
            for g in('pieG','pieD'):i=N.index(g);y=p[o:o+nb,i];h=y[:,1];dz=(y[:,2]-np.roll(y[:,2],-1))*nb/d;v+=float(np.median(dz[h<h.min()+.10*(h.max()-h.min())]))/2
        if v and c=='galop':v=CL[-2][3]/1.05*dict(faon=8.5,chamois=9.5,brebis=6.5,renard=11,lievre=12,ecureuil=12,marmotte=7,chevreuil=10).get(n,10.5) # vitesse voulue dans betes.py et cervides.py
        CL.append([str(c),int(nb),round(float(d),4),round(v,3)]);o+=nb
    b=np.concatenate([x.ravel() for x in O]);W=1024;pad=np.pad(b,(0,-len(b)%W)).reshape(-1,W);Image.fromarray(pad,'L').save(S+f'an_{n}.png',optimize=True)
    im=Image.open(C+n+'.png').convert('RGB');T=im.width;im=accorde(im,n);im.save(S+f'at_{n}.webp',quality=86,method=6);J[n]=dict(l=L,o=[round(float(x),5) for x in mi],e=round(e,5),b=B,f=F,m=round(m,6),c=CL,h=round(float(ma[1]-mi[1]),3))
    if os.path.exists(C+n+'_n.png'):J[n]['n']=1;q_=np.asarray(Image.open(C+n+'_n.png').convert('RGB')).copy();q_[...,2]=255;Image.fromarray(q_).resize((512,512),Image.LANCZOS).save(S+f'at_{n}_n.webp',quality=82,method=6)
    s=sum(os.path.getsize(x) for x in [S+f'an_{n}.png',S+f'at_{n}.webp']+([S+f'at_{n}_n.webp'] if 'n' in J[n] else []));tot+=s;print(n,[a[1]//3 for a in L],[(c[0],c[3]) for c in CL if c[3]],s//1024,'Ko')
json.dump(J,open(S+'animaux.json','w'),separators=(',',':'));print('total',tot//1024,'Ko')
