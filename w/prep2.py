# fabrique les fichiers du site : relief, photo, masques, arbres, bâtiments, eau
import numpy as np,cv2,json,math,pickle,os
exec(open('/home/claude/w/prep1.py').read().split("MNT=np.load")[0])
S='/home/claude/w/v8/site/d/';os.makedirs(S,exist_ok=True)
MNT=np.load(I+'MNT.npy');MNH=np.load(I+'MNH.npy');np.clip(MNH,0,55,out=MNH);bm=np.load(I+'bm.npy');O1=np.load(I+'o1.npy');irc=np.load(I+'irc.npy');_a=irc[...,2].astype(np.float32);_b=irc[...,1].astype(np.float32);ndvi=(_a-_b)/(_a+_b+1);del irc,_a,_b;K=math.cos(math.radians((44.046+44.118)/2));mpp=(X1-X0)*K/NX;W=(X1-X0)*K;H=(Y1-Y0)*K
def size(n):print(n,round(os.path.getsize(S+n)/1e3),'Ko')
def codec(q,name):
    q=q.astype(np.int64);a=np.zeros((q.shape[0]+1,q.shape[1]+1),np.int64);a[1:,1:]=q;r=a[1:,1:]-a[:-1,1:]-a[1:,:-1]+a[:-1,:-1];z=np.where(r>=0,2*r,-2*r-1);assert z.max()<65536,z.max()
    cv2.imwrite(S+name,np.vstack([(z&255).astype(np.uint8),(z>>8).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,9,cv2.IMWRITE_PNG_STRATEGY,cv2.IMWRITE_PNG_STRATEGY_FILTERED if 0 else 0]);size(name)
def web(img,name,q):cv2.imwrite(S+name,img,[cv2.IMWRITE_WEBP_QUALITY,q]);size(name)
# relief tous les 5 m, et 3,3 m dans les villages
Z5=cv2.resize(MNT,(1920,1604),interpolation=cv2.INTER_AREA);codec(np.round(Z5*10),'relief.png')
np.save(I+'z10.npy',cv2.resize(MNT,(960,802),interpolation=cv2.INTER_AREA))
M3=cv2.GaussianBlur(MNT,(0,0),1.1);PA=[]
G=960;GY=802
for k,(a,b,c,d) in enumerate([(6.9235,6.9452,44.0868,44.0984),(6.9826,6.9938,44.0920,44.0986),(6.9572,6.9742,44.0852,44.0934)]):
    I0,I1=[int((mx(v)-X0)/(X1-X0)*G-.5) for v in(a,b)];J0,J1=[int((Y1-my(v))/(Y1-Y0)*GY-.5) for v in(d,c)];w=(I1-I0)*3+1;h=(J1-J0)*3+1
    gi=(I0+np.arange(w)/3+.5)*NX/G-.5;gj=(J0+np.arange(h)/3+.5)*NY/GY-.5;A,B_=np.meshgrid(gi.astype(np.float32),gj.astype(np.float32))
    codec(np.round(cv2.remap(M3,A,B_,cv2.INTER_LINEAR)*20),f'village{k}.png');PA.append(dict(i=I0,j=J0,w=w,h=h))
# pentes fines, neige, ombres des arbres et maisons : 4096 px (2,3 m)
TW=4096;TH=round(4096*NY/NX);rs=lambda a:cv2.resize(a.astype(np.float32),(TW,TH),interpolation=cv2.INTER_AREA)
zb=cv2.GaussianBlur(MNT,(0,0),1.3);zx=cv2.Sobel(zb,cv2.CV_32F,1,0,scale=1/8)/mpp;zy=cv2.Sobel(zb,cv2.CV_32F,0,1,scale=1/8)/mpp;sl=np.hypot(zx,zy);L=np.sqrt(1+sl*sl)
enc=lambda n:np.clip(128+127*np.sign(n)*np.sqrt(np.abs(n)),0,255).astype(np.uint8)
web(enc(rs(-zx/L)),'nx.webp',50);web(enc(rs(-zy/L)),'nz.webp',50)
del zb,L
rng=np.random.default_rng(1);noi=(sum(cv2.resize(rng.random((TH//s+2,TW//s+2)).astype(np.float32),(TW,TH),interpolation=cv2.INTER_CUBIC)*w for s,w in((8,.35),(20,.65)))-.5).astype(np.float32)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
zxr,zyr,slr,nd4,mn4=rs(zx),rs(zy),rs(sl),rs(ndvi),rs(MNT);del zx,zy
deg=np.degrees(np.arctan(slr));cover=1-ss(39,54,deg+noi*14+np.clip(.1-nd4,0,.1)*60)
north=np.where(slr>.05,zyr/(slr+.2),0) # z' vers le sud : positif = montée vers le sud = versant nord
cover*=ss(-90,90,mn4-1090+north*110+noi*160)*.93+.07
cover*=1-.45*rs((MNH>.35)&(MNH<2.4)&(bm==0));cover*=1-.22*cv2.GaussianBlur(rs(MNH>3),(0,0),1)
# sols revêtus ou empierrés, dégagés dans les villages : parkings, cours, terrasses, places
dens=cv2.GaussianBlur((bm>0).astype(np.float32),(0,0),28);paved=((ndvi<.035)&(MNH<.7)&(bm==0)&(sl<.31)&(O1[...,1]>50)).astype(np.uint8)
paved=cv2.morphologyEx(cv2.medianBlur(paved*255,5),cv2.MORPH_OPEN,np.ones((3,3),np.uint8));pv=cv2.GaussianBlur((paved>0).astype(np.float32),(0,0),.7)*ss(.035,.09,dens);print('sol revêtu dégagé (ha)',round(pv.sum()*mpp**2/1e4,1))
cover=np.minimum(cover,1-.74*rs(pv))
O=json.load(open('/home/claude/w/v8/data.json'))['osm'];rn=np.zeros((TH,TW),np.uint8)
for e in O:
    if e['tags'].get('piste:type')=='downhill':cv2.polylines(rn,[np.round((px([[g['lon'],g['lat']] for g in e['geometry']])*TW/NX-.5)*8).astype(np.int32)],False,255,11,cv2.LINE_AA,shift=3)
cover=np.where(rs(pv)>.05,cover,cv2.GaussianBlur(cover.astype(np.float32),(0,0),1.0));cover=np.maximum(cover,cv2.GaussianBlur(rn,(0,0),1.3)/255.*(1-rs(pv)));web(np.clip(cover*255,0,255).astype(np.uint8),'neige.webp',42);del pv,ndvi,sl
# ombres portées des arbres et des bâtiments (soleil de la scène)
s=np.array([-.30,.42,.94]);s/=np.linalg.norm(s);hz=math.hypot(s[0],s[2]);ux,uz=s[0]/hz,s[2]/hz;tan=s[1]/hz
top=np.where((MNH>1.6),MNT+MNH*.93,-1e4).astype(np.float32);sh=np.zeros((NY,NX),np.float32)
for k in range(1,60):
    d=k*1.6/mpp;t=cv2.warpAffine(top,np.float32([[1,0,-ux*d],[0,1,-uz*d]]),(NX,NY),flags=cv2.INTER_NEAREST,borderValue=-1e4);sh=np.maximum(sh,np.clip((t-k*1.6*tan-MNT)/1.2+.3,0,1))
sh=np.maximum(sh,.62*(MNH>2).astype(np.float32));del top;web(np.clip((1-cv2.GaussianBlur(rs(sh),(0,0),.7))*255,0,255).astype(np.uint8),'ombre.webp',38)
ph=cv2.resize(O1,(TW,TH),interpolation=cv2.INTER_AREA).astype(np.float32)/255
ph=np.clip(ph*1.28,0,1)**.92 # la mosaïque IGN est sombre
web((ph*255).astype(np.uint8),'photo.webp',52)
# photo détaillée des villages, chargée seulement à la demande
o=np.load(I+'ortho.npy',mmap_mode='r')
for k,p in enumerate(PA):
    a,b,c,d=[int(round(v)) for v in((p['i']+.5)*20,(p['i']+.5+(p['w']-1)/3)*20,(p['j']+.5)*2*NY/GY,(p['j']+.5+(p['h']-1)/3)*2*NY/GY)];web((np.clip(np.asarray(o[c:d,a:b])/255.*1.28,0,1)**.92*255).astype(np.uint8),f'photo{k}.webp',60)
# ---- arbres : un point par case de 4 m
t=np.load(I+'tops.npz');x,y,h=t['x'],t['y'],t['h'];cls=np.full((NY//4+1,NX//4+1),.25,np.float32)
FRQ={'Mélèze':.93,'Feuillus':.92,'Chênes décidus':.9,'Mixte':.5,'Pin sylvestre':.04,'Pins mélangés':.04,'Sapin, épicéa':.04,'Conifères':.3,'NC':.35}
for f in load('foret2'):
    p=f['properties'];v=FRQ[p['essence']]
    if 'conifères prépondérants' in p['tfv']:v=.3
    if 'feuillus prépondérants' in p['tfv']:v=.65
    for q in polys(f):cv2.fillPoly(cls,[np.round(px([c[:2] for c in r])/4).astype(np.int32) for r in q],v)
p=cls[y//4,x//4];sc_=t['nir']/60+t['nv']*8;loc=np.zeros(len(x))
for v in np.unique(p):m=p==v;loc[m]=np.argsort(np.argsort(sc_[m]))/m.sum()
larch=(loc>1-p);cx,cy=x//4,y//4;od=np.argsort(h);A=np.zeros((NY//4+1,NX//4),np.uint8);Bp=np.zeros_like(A)
for i in(od,):A[cy[i],cx[i]]=np.clip(np.round(h[i]),2,45).astype(np.uint8)+larch[i]*64;Bp[cy[i],cx[i]]=(x[i]%4)*4+y[i]%4
print('arbres',len(x),'gardés',(A>0).sum(),'sans feuilles',round(larch.mean(),2))
cv2.imwrite(S+'arbres.png',np.vstack([A,Bp]),[cv2.IMWRITE_PNG_COMPRESSION,9]);size('arbres.png')
# ---- lointain : relief et teinte
fz=np.load(I+'far_z.npy');fo=np.load(I+'far_o.npy');fi=np.load(I+'far_irc.npy').astype(np.float32);codec(np.round(cv2.resize(fz,(512,512),interpolation=cv2.INTER_AREA)*2),'loin.png')
void=fo.min(2)>250;void=cv2.dilate(void.astype(np.uint8),np.ones((9,9)))>0;c=44000/2048;zx2=cv2.Sobel(fz,cv2.CV_32F,1,0,scale=1/8)/c;zy2=cv2.Sobel(fz,cv2.CV_32F,0,1,scale=1/8)/c;s2=np.hypot(zx2,zy2);n2=(fi[...,2]-fi[...,1])/(fi.sum(2)-fi[...,0]+1)
lum=fo.sum(2)/765.;f_=ss(.36,.24,0*lum+lum) if 0 else np.clip((.40-lum)/.14,0,1)*np.clip(n2/.06,0,1);g=cv2.resize(rng.random((130,130)).astype(np.float32),(2048,2048),interpolation=cv2.INTER_CUBIC)
f_=np.where(void,np.clip((2050-fz+(g-.5)*500)/250,0,1)*.8,f_)*np.clip((2450-fz)/200,0,1);nn=np.where(s2>.05,zy2/(s2+.2),0)
snow=ss(-150,150,fz-1120+nn*120+(g-.5)*260);rock=ss(.85,1.25,s2+(g-.5)*.3);pc=np.clip(fo/255.*1.35,0,1);pc[void]=[.36,.40,.42]
base=np.array([.97,.955,.94])*np.ones_like(pc);k=(snow*(1-rock*.75))[...,None];col=pc*(1-k)+base*k;dk=np.array([.20,.205,.175]);f3=(f_*.80)[...,None];col=col*(1-f3)+(pc*.30+dk*.75)*f3
web((np.clip(col,0,1)*255).astype(np.uint8),'loin.webp',62)
# ---- bâtiments
bat=[]
for d in pickle.load(open(I+'bat.pkl','rb')):
    r=d['r'];q=dict(r=[[round(float(a),6),round(float(b),6)] for a,b in r],s=round(d['s'],1),c='%02x%02x%02x'%tuple(min(255,int((v/255*1.28)**.92*255)) for v in d['col']),k=d['k'])
    if d['mat'] and d['mat']!='00':q['m']=d['mat']
    if d['e']:q['e']=int(d['e'])
    if d['k']==2:q['g']=round(d['g'],1);q['f']=round(d['f'],1)
    else:q['t']=round(d['t'],3);q['z']=round(d['top'],2);q['p']=round(d['sl'],3);q['o']=d['off']
    if d['n']!='Indifférenciée':q['n']=d['n'][:2]
    bat.append(q)
# ---- eau
ll=lambda c:[[round(v[0],5),round(v[1],5)] for v in c];eau=[]
for f in load('troncon_hydrographique'):
    p=f['properties'];
    if p['position_par_rapport_au_sol'] not in('0',None) or p['fictif']:continue
    eau.append([int(p['persistance']=='Permanent'),int(p.get('numero_d_ordre') or 1),ll(f['geometry']['coordinates'])])
sf=[]
for f in load('surface_hydrographique')+load('plan_d_eau')[:0]:
    for q in polys(f):sf.append([f['properties']['nature'][:3],ll(q[0])])
for f in []:
    if f['properties']['nature']=='Lac':
        for q in polys(f):sf.append(['Lac',ll(q[0])])
pk=[ll(q[0]) for f in load('equipement_de_transport') if f['properties']['nature'].startswith(('Park','Aire')) for q in polys(f)]
import collections;print('eau',collections.Counter((a,b) for a,b,_ in eau),[s[0] for s in sf],'parkings',len(pk))
json.dump(dict(bat=bat,eau=eau,surf=sf,park=pk,pa=PA),open(I+'vec.json','w'),separators=(',',':'),ensure_ascii=False);print(os.path.getsize(I+'vec.json')//1000,'Ko vecteurs')
