# Motos de cross et de trial d'Astra (lot 6) -> d/motos_a.png, d/motos_a.json. À lancer depuis w/.
# Leur planche est une palette de 16 matières (4 x 4) : la couleur va dans les sommets, la pastille (0 à 15) dit la matière ; aucune image à charger.
# Repère du jeu : x à gauche, y en haut, z vers l'avant, origine au sol ; roues centrées sur leur axe.
import json,struct,io,numpy as np
from PIL import Image
L='../modeles/livraison/';S='v8/site/d/';O=[];J={}
FU={'ch':['Chassis','Shock'],'fo':['Steering'],'sl':['Fork_Slider'],'br':['Swingarm'],'av':['Wheel_Front'],'ar':['Wheel_Rear']}
for n,k in(('moto_cross','cross'),('moto_trial','trial')):
    b=open(L+n+'.glb','rb').read();l=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+l]);B=b[28+l:];nd=j['nodes'];pa={c:i for i,x in enumerate(nd) for c in x.get('children',[])}
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];t={5126:'<f4',5123:'<u2',5125:'<u4',5121:'u1'}[a['componentType']];m={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
        assert 'byteStride' not in v;return np.frombuffer(B,t,a['count']*m,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,m)
    m0=j['materials'][0]['pbrMetallicRoughness']
    def img(t):
        v=j['bufferViews'][j['images'][j['textures'][t['index']]['source']]['bufferView']];return np.array(Image.open(io.BytesIO(B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']])).convert('RGB'))
    C=img(m0['baseColorTexture']);R=img(m0['metallicRoughnessTexture']);H=C.shape[0];q=H//4
    J[k]={'mr':[[round(float(R[a*q+q//4:(a+1)*q-q//4,c*q+q//4:(c+1)*q-q//4,i].mean()/255),3) for i in(1,2)] for a in range(4) for c in range(4)],'p':{}}
    ab=lambda i:np.array(nd[i].get('translation',[0,0,0]))+(ab(pa[i]) if i in pa else 0)
    ix={x['name']:i for i,x in enumerate(nd)};J[k]['ax']={f:[0,*ab(ix[v[0]])[[1,0]].round(4).tolist()] for f,v in FU.items()}
    for lo in(0,1):
        for f,noms in FU.items():
            P=[];N=[];K=[];M=[];I=[];d=0
            for nm in noms:
                i=ix[f'{nm}_LOD{lo}'];t=ab(i)-(ab(ix[nm]) if f in('av','ar') else 0)
                for pr in j['meshes'][nd[i]['mesh']]['primitives']:
                    p=acc(pr['attributes']['POSITION'])+t;o=acc(pr['attributes']['NORMAL']);u=acc(pr['attributes']['TEXCOORD_0'])%1;x=(u[:,0]*H).astype(int).clip(0,H-1);y=(u[:,1]*H).astype(int).clip(0,H-1)
                    P.append(np.c_[-p[:,2],p[:,1],p[:,0]]);N.append(np.c_[-o[:,2],o[:,1],o[:,0]]);K.append(C[y,x]);M.append(y//q*4+x//q);I.append(acc(pr['indices']).ravel()+d);d+=len(p)
            P,N,K,M,I=map(np.concatenate,(P,N,K,M,I));r=float(abs(P).max())*1.0001;Q=((P/r+1)*32767.5).round().astype('<u2');assert d<65536
            lo8=lambda a:[(a.T.ravel()&255).astype('u1'),(a.T.ravel()>>8).astype('u1')]
            O+=[*lo8(Q),((N/np.linalg.norm(N,axis=1,keepdims=1).clip(1e-6)*127).round()+128).astype('u1').T.ravel(),K.T.ravel(),M.astype('u1'),*lo8(I.astype('<u2'))];J[k]['p'][f+str(lo)]=[d,len(I),round(r,5)];print(k,f,lo,d,len(I)//3,P.min(0).round(2),P.max(0).round(2),np.bincount(M,minlength=16).tolist())
W=2048;b=np.concatenate(O);b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);Image.fromarray(b).save(S+'motos_a.png',optimize=True);json.dump(J,open(S+'motos_a.json','w'),separators=(',',':'));print(J['cross']['mr'],J['cross']['ax'],J['trial']['ax'])
