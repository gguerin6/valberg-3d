# Fabrique la version légère de l'intérieur pour la page : generated/ puis w/v8/site/d/maison.*
# python3 -I buildings/house-1798-beuil/integration/alleger.py      (numpy et Pillow)
# Lit imported-model/ sans jamais le modifier.
import json,struct,io,os,shutil,math,collections
import numpy as np
from PIL import Image
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));I=D+'/imported-model/';G=D+'/generated/';S=D+'/../../w/v8/site/d/'
os.makedirs(G,exist_ok=True)
J=lambda f:json.load(open(I+f,encoding='utf8'))
ov=json.load(open(D+'/overrides.json',encoding='utf8'));pl=json.load(open(D+'/placement.json',encoding='utf8'))
b=open(I+J('contract.json')['modeles']['maison'],'rb').read();n=struct.unpack_from('<I',b,12)[0];g=json.loads(b[20:20+n]);bv=g['bufferViews'];o=28+n;N=g['nodes'];M=g['materials']
CT={5126:('f4',4),5123:('u2',2),5125:('u4',4),5121:('u1',1)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(i):
    a=g['accessors'][i];v=bv[a['bufferView']];t,s=CT[a['componentType']];c=NC[a['type']];p=o+v.get('byteOffset',0)+a.get('byteOffset',0)
    return np.ndarray((a['count'],c),'<'+t,b,p,(v.get('byteStride') or s*c,s)).copy()
def mat(nd):
    m=np.eye(4)
    if 'rotation' in nd:
        x,y,z,w=nd['rotation'];m[:3,:3]=[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]
    m[:3,3]=nd.get('translation',[0,0,0]);return m
masq=set(ov['masquer_noeuds'])|{n for c in ov.get('masquer_couches',[]) for n in J('data/couches.json')['couches'][c]['noeuds']};niv=set(ov['masquer_niveaux'])
inter=[i for i in J('data/interactions.json')['interactions'] if i['niveau'] not in niv];porte={i['noeud']:k+1 for k,i in enumerate(inter)}
LM={'LA':1,'LB':2,'LC':3,'LX':4};P=[];mats=[];mi={}
NV={'n1':0,'n2':1,'combles':1}
def marche(i,m,d,v=0):
    nd=N[i];nm=nd.get('name');v=NV.get(nm,v)
    if nm in masq or nm in niv:return
    m=m@mat(nd);d=porte.get(nm,d)
    for p in (g['meshes'][nd['mesh']]['primitives'] if 'mesh' in nd else []):
        A=p['attributes'];q=acc(A['POSITION'])@m[:3,:3].T+m[:3,3];nr=acc(A['NORMAL'])@m[:3,:3].T;uv=acc(A['TEXCOORD_0']);k=p['material']
        if k not in mi:mi[k]=len(mats);mats.append(k)
        l=(p.get('extras')or{}).get('lightmap');l=LM[l] if l and 'TEXCOORD_1' in A else 0
        P.append(dict(q=q,n=nr,uv=uv-np.floor(uv.min(0)),l=l,u2=acc(A['TEXCOORD_1']) if l else np.zeros((len(q),2)),lu=acc(A['_LUMIERE'])[:,:3] if '_LUMIERE' in A else np.full((len(q),3),0,'u1'),m=mi[k],d=d,i=acc(p['indices'])[:,0],nom=nm,v=v))
    for c in nd.get('children',[]):marche(c,m,d,v)
marche(g['scenes'][0]['nodes'][0],np.eye(4),0)
# matières : textures regroupées en deux tailles, reliefs à part
T=lambda t:g['textures'][t['index']]['source'] if t else None
def img(i):v=bv[g['images'][i]['bufferView']];q=o+v.get('byteOffset',0);return Image.open(io.BytesIO(b[q:q+v['byteLength']])).convert('RGB')
grand,petit,rel=[],[],[]
def rang(l,x):
    if x not in l:l.append(x)
    return l.index(x)
MT=[]
for k in mats:
    m=M[k];p=m.get('pbrMetallicRoughness',{});c=T(p.get('baseColorTexture'));r=T(m.get('normalTexture'));e=m.get('emissiveFactor',[0,0,0]);s=((m.get('extensions')or{}).get('KHR_materials_emissive_strength')or{}).get('emissiveStrength',1)
    lay=-1 if c is None else (rang(grand,c) if max(img(c).size)>512 else 100+rang(petit,c))
    MT.append(dict(n=m['name'].split(':')[-1],c=[round(v,4) for v in p.get('baseColorFactor',[1,1,1,1])[:3]],t=lay,r=-1 if r is None else rang(rel,r),rs=(m.get('normalTexture')or{}).get('scale',1),ru=round(p.get('roughnessFactor',1),3),me=round(p.get('metallicFactor',1),3),e=[round(v*s,3) for v in e],verre=int(m.get('alphaMode')=='BLEND')))
def pile(l,t,f,q):
    im=Image.new('RGB',(2*t,t*((len(l)+1)//2)))
    for j,i in enumerate(l):im.paste(img(i).resize((t,t),Image.LANCZOS),(j%2*t,j//2*t))
    assert im.height<=16383,im.height;im.save(G+f,quality=q,method=6)
pile(grand,1024,'maison_g.webp',80);pile(petit,512,'maison_p.webp',80);pile(rel,512,'maison_r.webp',84)
lm=Image.new('RGB',(2048,2048*4));B=J('contract.json')['lumiere']['cartes']
for k,j in LM.items():lm.paste(Image.open(I+B[k]).convert('RGB').resize((2048,2048),Image.LANCZOS),(0,(j-1)*2048))
lm.save(G+'maison_l.webp',quality=90,method=6)
# géométrie : opaque d'abord, vitrages ensuite ; octets rangés par plan et par différences
P.sort(key=lambda p:(MT[p['m']]['verre'],p['v'])) # opaque puis vitrage, et dans chacun : 1er, puis 2e et combles
Q=np.concatenate([p['q'] for p in P]);lo=Q.min(0);e=(Q.max(0)-lo).max()/65535;W=65535
cat=lambda f:np.concatenate([f(p) for p in P])
base=np.cumsum([0]+[len(p['q']) for p in P])
ix=np.concatenate([p['i'].astype('i8')+base[k] for k,p in enumerate(P)])
lots=[[sum(len(p['i']) for p in P if (MT[p['m']]['verre'],p['v'])<(a,c)),sum(len(p['i']) for p in P if (MT[p['m']]['verre'],p['v'])==(a,c)),a,c] for a in(0,1) for c in(0,1)]
no=sum(len(p['i']) for p in P if not MT[p['m']]['verre'])
us=[max(1e-6,float(p['uv'].max())) for p in P]
pos=np.round((Q-lo)/e).astype('i8');uv=np.concatenate([np.round(p['uv']/us[k]*W) for k,p in enumerate(P)]).astype('i8');u2=np.round(np.clip(cat(lambda p:p['u2']),0,1)*W).astype('i8')
nr=cat(lambda p:p['n']);nr/=np.linalg.norm(nr,axis=1,keepdims=True)+1e-9;nr=np.round(nr*127).astype('i8');lu=cat(lambda p:p['lu']).astype('i8')
out=[]
def d16(a):
    v=np.diff(a,prepend=0)&W;out.append((v&255).astype('u1'));out.append((v>>8).astype('u1'))
def d8(a):out.append((np.diff(a,prepend=0)&255).astype('u1'))
for a in(pos,uv,u2):
    for c in range(a.shape[1]):d16(a[:,c])
for a in(nr,lu):
    for c in range(3):d8(a[:,c])
v=np.diff(ix,prepend=0);z=np.where(v<0,-2*v-1,2*v)
for s in(0,8,16):out.append((z>>s&255).astype('u1'))
raw=np.concatenate(out).tobytes();w=2048;h=math.ceil(len(raw)/w);Image.frombytes('L',(w,h),raw+bytes(w*h-len(raw))).save(G+'maison.png',optimize=True)
prims=[[len(p['q']),p['m'],p['d'],p['l'],round(us[k],5)] for k,p in enumerate(P)]
# collisions : boîtes, sols, portes, dans le repère de la maison (x est, y nord, z haut)
nav=J('data/navigation.json');obs=[x for x in nav['obstacles'] if x['niveau'] not in niv and x['niveau']!='ext'];deja={x['objet'] for x in obs}
noms={i['objet'] for i in inter};cc=[{'objet':x['objet'],'boite':x['boite']} for x in J('data/integration.json')['collisions_complementaires'] if not x.get('porte') and x['objet'] not in deja]
R=lambda l:[round(v,3) for v in l]
sols=[R(s['rect'])+[s['z'],s.get('z_arrivee',s['z'])] for s in nav['surfaces'] if s['niveau'] not in niv and s['niveau']!='ext']+[R(s['rect']) for s in J('data/integration.json')['surfaces_complementaires']]
sols=[s if len(s)==6 else s+[s[4]] for s in sols]
pieces=[dict(id=p['id'],nom=p.get('nom'),**{k:p[k] for k in('rectangles','niveau') if k in p}) for p in J('data/pieces.json')['pieces'] if p.get('niveau') not in niv]
js=dict(v=J('manifest.json')['version_modele'],pl=pl,lo=R(lo),e=float(e),nv=len(Q),ni=len(ix),no=int(no),lots=lots,np=[len(grand),len(petit),len(rel)],mats=MT,prims=prims,obs=[R(x['boite']) for x in obs]+[R(x['boite']) for x in cc],sols=sols,
  portes=[dict(id=i['id'],nom=i['objet'],a=R(i['axe_position']),r=i['angle_ouvert_deg'],**({'t':i['translation_ouverte_m'][:2]} if i.get('translation_ouverte_m') else {}),o=int(i['etat_par_defaut']=='ouvert'),b=R(i['boite_fermee']),l=next((k for k,x in enumerate(inter) if x['id']==i.get('liee_a')),-1),c=R(i['declencheur']['centre']),s=i['franchissable_a_partir_de'] if 'franchissable_a_partir_de' in i else .35) for i in inter],pieces=pieces)
json.dump(js,open(G+'maison.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
for f in('maison.json','maison.png','maison_g.webp','maison_p.webp','maison_r.webp','maison_l.webp'):shutil.copy(G+f,S+f);print(f,os.path.getsize(G+f)//1024,'Ko')
print('sommets',len(Q),'triangles',len(ix)//3,'textures',js['np'],'portes',len(inter),'obstacles',len(js['obs']),collections.Counter(p['l'] for p in P),'lo',lo,'sols',sols)
