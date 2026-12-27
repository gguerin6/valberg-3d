import re
# textures
s=open('texp.py').read()
if 'pierre' not in s:
    s=s.replace("enrobe=('asphalt_04',0))","enrobe=('asphalt_04',0),pierre=('sandstone_blocks_05',0),ecorce=('bark_brown_02',0),feuilles=('forest_leaves_02',0),neige=('snow_02',0),fissure=('cracked_concrete',0))")
    s=s.replace("'crepi':.55}","'crepi':.55,'pierre':.9,'ecorce':.5,'feuilles':1.,'fissure':.5}")
    s=s.replace("    A.append((np.clip(d","""    if k=='crepi': # crépi projeté à gros grain, dessiné d'après la photo libre de l'IGN (grains de 8 à 18 mm, carreau de 1,2 m)
        rg=np.random.default_rng(3);N=1024;H=np.zeros((N,N),np.float32);yy,xx=np.mgrid[-14:15,-14:15].astype(np.float32)
        for _ in range(13000):
            cx,cy=rg.integers(0,N,2);a=rg.random()*3.1416;l=5.5+7*rg.random()**1.5;w=l*(.45+.4*rg.random());u=xx*np.cos(a)+yy*np.sin(a);v=-xx*np.sin(a)+yy*np.cos(a);b=np.sqrt(np.clip(1-(u/l)**2-(v/w)**2,0,1))*(.55+.45*rg.random())*w;ix=(cx+np.arange(-14,15))%N;iy=(cy+np.arange(-14,15))%N;t_=H[np.ix_(iy,ix)];H[np.ix_(iy,ix)]=np.maximum(t_,b+.25*t_)
        wr=lambda q,s_:cv2.GaussianBlur(np.tile(q,(3,3)),(0,0),s_)[N:2*N,N:2*N]
        fn_=wr(rg.normal(0,1,(N,N)).astype(np.float32),1.1);H=wr(H,.8)+fn_*.8;ca=np.clip((H-wr(H,9))/7,-1,1);Gx=(np.roll(H,-1,1)-np.roll(H,1,1))*.5;Gy=(np.roll(H,1,0)-np.roll(H,-1,0))*.5;nz_=1/np.sqrt(1+(Gx**2+Gy**2)*.55);gx=np.clip(128-Gx*nz_*.74*127,0,255).astype(np.uint8);gy=np.clip(128-Gy*nz_*.74*127,0,255).astype(np.uint8);d=np.repeat((.40*(1+.42*ca)*(1+.05*fn_))[...,None],3,2);r=np.full((N,N),235,np.uint8)
    A.append((np.clip(d""")
    open('texp.py','w').write(s)
# cuisson
c=open('cuire.py').read()
c=c.replace("s=np.array([-.66,.43,.62])","s=np.array([-.30,.42,.94])").replace("10:1,11:.8}","10:1,11:.8,12:.95,13:.8,14:1,15:.85,16:.95,17:1}").replace("    d=L[k];q=","    if k not in L:continue\n    d=L[k];q=")
i=c.index("gx=np.arange(1488.4");j=c.index("vs=[(X.flat[i],Yg.flat[i]",i)
c=c[:i]+"from cour import gx,gz as gzv,X,Z,Yg\nnx=len(gx);GW,GH=2048,int(2048*(gzv[-1]-gzv[0])/(gx[-1]-gx[0]));"+c[j:]
c=c.replace("vs=[(X.flat[i],Yg.flat[i]+.05,","vs=[(X.flat[i],Yg.flat[i]+.02,")
open('cuire.py','w').write(c)
e=open('emballe.py').read()
e=e.replace("s=np.array([-.66,.43,.62])","s=np.array([-.30,.42,.94])")
e=e.replace("tu-=np.floor(tu.min(1,keepdims=True))","mt=np.array([q[1] for q in Q]);tu-=np.where((mt==12)[:,None,None],0,np.floor(tu.min(1,keepdims=True)))")
e=e.replace("cv2.imwrite(S+'pg.webp',np.dstack([enc(ga)[...,2],enc(ga)[...,0],(np.clip(g,0,1)*255).astype(np.uint8)]),[64,86])","""from cour import masques
ma,mb,_=masques();W_=g.shape[1];rz=lambda m:cv2.resize((np.clip(m,0,1)*255).astype(np.uint8),(W_,g.shape[0]),interpolation=cv2.INTER_AREA)[...,::-1]
cv2.imwrite(S+'pg.webp',np.vstack([np.dstack([enc(ga)[...,2],enc(ga)[...,0],(np.clip(g,0,1)*255).astype(np.uint8)]),rz(ma),rz(mb)]),[64,88])""")
open('emballe.py','w').write(e)
g=open('v8/gfx.js').read();open('v8/gfx.js','w').write(g.replace("-.66,.43,.62","-.30,.42,.94"))
