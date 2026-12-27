# Modèles d'Astra (modeles/livraison/*.glb) -> d/modeles.png + d/modeles.json + planches d/voit_*.webp, d/mob_*.webp. À lancer depuis w/ ; les .glb ne sont jamais modifiés.
import json,struct,numpy as np
from PIL import Image
L='../modeles/livraison/';T='../modeles/textures/';S='v8/site/d/'
VOIT=['citadine','suv','break'];MOB=['banc','corbeille'];PC={'lights_front':1,'lights_rear':2,'indicator_L':3,'indicator_R':4}
def lire(n):
    b=open(L+n+'.glb','rb').read();l=struct.unpack('<I',b[12:16])[0];return json.loads(b[20:20+l]),b[28+l:]
def acc(j,B,i):
    a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];ty={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    assert not v.get('byteStride') or v['byteStride']==np.dtype(ty).itemsize*n
    return np.frombuffer(B,ty,a['count']*n,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n)
def tourne(p):return np.c_[-p[:,2],p[:,1],p[:,0]] # avant +X -> +z du jeu, gauche -> +x
O=[];J={}
def neige(P,N,K,voit,rou):
    # épaisseur de neige : fonction de la position seule, pour que les pièces voisines montent ensemble
    st=lambda a,b,x:(lambda t:t*t*(3-2*t))(((x-a)/(b-a)).clip(0,1));w=np.where(K==5,st(.92,.975,N[:,1]),st(.74,.93,N[:,1]))
    if voit:w=w*(P[:,1]>.62)*(K<5.5)*(np.abs(P[:,0])<.86);w=w if not rou else w*0
    r=.10 if voit else .012;Q,inv=np.unique(np.round(P,3),axis=0,return_inverse=True);inv=inv.ravel();m=np.ones(len(Q));np.minimum.at(m,inv,w)
    if not voit:m=np.zeros(len(Q));np.maximum.at(m,inv,w)
    o=np.empty(len(Q))
    for a in range(0,len(Q),500):
        g=np.exp(-((Q[a:a+500,None]-Q[None])**2).sum(2)/(2*(r/2)**2));o[a:a+500]=(g*m).sum(1)/g.sum(1)
    return np.round((o if voit else w)[inv if voit else slice(None)]*255).astype(int)
def range_(nom,PA):
    P,N,U,K,I=[],[],[],[],[];o=0
    for p,n,u,k,i in PA:P.append(p);N.append(n);U.append(u);K.append(np.full(len(p),k));I.append(i+o);o+=len(p)
    P,N,U,K,I=map(np.concatenate,(P,N,U,K,I));q=np.round((P+4)*8000).astype(int);assert q.min()>=0 and q.max()<65536
    U=np.round(U.clip(0,1)*65535).astype(int);C=np.c_[q,np.round(N*127+128).astype(int),U,K,neige(P,N,K,nom.startswith(tuple(VOIT)),'_r' in nom)]
    C,inv=np.unique(C,axis=0,return_inverse=True);I=inv.ravel()[I].reshape(-1,3)
    I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])].ravel();assert len(C)<65536
    for c in(0,1,2,6,7):O.extend([(C[:,c]&255).astype('u1'),(C[:,c]>>8).astype('u1')])
    for c in(3,4,5,8,9):O.append(C[:,c].astype('u1'))
    O.extend([(I&255).astype('u1'),(I>>8).astype('u1')]);J[nom]=[len(C),len(I)];print(nom,len(C),'sommets',len(I)//3,'triangles',P.min(0).round(3),P.max(0).round(3))
for n in VOIT+MOB:
    j,B=lire(n);nd=j['nodes'];by={x['name']:x for x in nd};z0=0
    if n in VOIT:
        e=[by['wheel_'+k]['translation'] for k in('FL','RL','FR')];z0=(e[0][0]+e[1][0])/2 # origine ramenée au milieu des essieux
        J[n]=dict(e=round((e[0][0]-e[1][0])/2,4),v=round(-e[0][2],4),r=round(e[0][1],4))
    for lod in range(3):
        dv=(lambda u:u) if n in VOIT else (lambda u:np.c_[u[:,0],u[:,1]*2-1])
        cor,rou,tout=[],[],[]
        for x in nd:
            if 'children' not in x:continue
            t=np.array(x.get('translation',[0,0,0]));qx,qy,qz,qw=x.get('rotation',[0,0,0,1]);RO=np.array([[1-2*(qy*qy+qz*qz),2*(qx*qy-qz*qw),2*(qx*qz+qy*qw)],[2*(qx*qy+qz*qw),1-2*(qx*qx+qz*qz),2*(qy*qz-qx*qw)],[2*(qx*qz-qy*qw),2*(qy*qz+qx*qw),1-2*(qx*qx+qy*qy)]]);assert not x.get('scale')
            for c in x['children']:
                m=nd[c]
                if not m['name'].endswith(f'LOD{lod}'):continue
                assert not any(m.get(k) for k in('rotation','scale','translation'))
                for p in j['meshes'][m['mesh']]['primitives']:
                    a=p['attributes'];v=acc(j,B,a['POSITION']).astype(float);r=x['name'].startswith('wheel');k=PC.get(x['name'],5 if j['materials'][p['material']]['name']=='vitres' else 6 if r else 0)
                    g=(v,tourne(acc(j,B,a['NORMAL'])),dv(acc(j,B,a['TEXCOORD_0']).astype(float)),k,acc(j,B,p['indices']).astype(int).reshape(-1,3))
                    w=(tourne(v@RO.T+t-[z0,0,0]),tourne(acc(j,B,a['NORMAL'])@RO.T),*g[2:]);tout.append(w)
                    if r:
                        if x['name']=='wheel_FL':rou.append((tourne(v),*g[1:]))
                    else:cor.append(w)
        range_(f'{n}{lod}',tout)
        if rou:range_(f'{n}_c{lod}',cor);range_(f'{n}_r{lod}',rou)
b=np.concatenate(O);W=2048;b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);Image.fromarray(b,'L').save(S+'modeles.png',optimize=True);json.dump(J,open(S+'modeles.json','w'),separators=(',',':'))
# planche du dernier modèle livré : elle contient les précédents ; masque : copie de modeles/textures/voitures_masque.png faite au même moment
# planches prises dans les .glb livrés (celles de textures/ changent quand Astra ajoute un modèle) ; couleur, normales, et (occlusion, rugosité, teinte 1 / métal .5)
import io
def pl(glb,dst,masque=None,y0=0,y1=2048):
    j,B=lire(glb);I={}
    for i in j['images']:
        v=j['bufferViews'][i['bufferView']];o=v.get('byteOffset',0);I[i['name'].split('_')[-1]]=Image.open(io.BytesIO(B[o:o+v['byteLength']])).convert('RGB').crop((0,y0,2048,y1))
    I['couleur'].save(S+dst+'_c.webp',quality=90,method=6);I['normales'].save(S+dst+'_n.webp',quality=92,method=6)
    o=np.array(I['ORM']);b=o[...,2]//2
    if masque:
        from PIL import ImageFilter as F
        m=np.array(Image.open(masque).convert('L').filter(F.MaxFilter(11)).filter(F.MinFilter(11)));b=np.where(m>127,255,0) # joints de portières teintés avec la tôle
        o[...,0]=np.where((o[...,2]>90)&(m<128),255,0) # occlusion des voitures bruitée : le rouge porte le métal
    Image.fromarray(np.dstack([o[...,0],o[...,1],b]).astype('u1')).resize((1024,(y1-y0)//2),Image.BOX).save(S+dst+'_m.webp',quality=90,method=6)
pl(VOIT[-1],'voit','voit_masque.png');pl('corbeille','mob',None,1024,2048)
import os
for f in sorted(os.listdir(S)):
    if f.startswith(('modeles','voit_','mob_')):print(f,os.path.getsize(S+f)//1000,'Ko')
