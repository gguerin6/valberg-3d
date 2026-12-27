import math,pickle,cv2,numpy as np,json,re
from fac import buildings,roof,zt,MNT
from sklearn.cluster import KMeans
s=open('tri.py').read();s=s.replace('**.55','**.8')
exec(s[:s.index('g.sort')].replace("R=pickle.load(open('osm/f_all.pkl','rb'));",'R=pickle.load(open("osm/f_all.pkl","rb"));'))
g.sort(key=lambda r:-r['im'].shape[0]*r['im'].shape[1])
no={1,9,15,20,24,28,31,32,34,36,39,40,42,43,52,56,64,65,71,73,74,76,79,84,86,87,90,101,102,103,106,112,115,116,117,122,128,132,133,138,139,141,142,146,149,153,158,160,161,162,164,168,169,175,176,178,179,180,181,183,184,186,188,194,196,197,200,204,205,207,208,210,211,212,214,217,218,220,223,225,226,228,230,234,235,236,237,238,239,240,241}
yes=set(map(int,'245,246,248,251,252,255,257,259,260,261,262,265,267,268,269,270,271,273,275,276,277,278,279,285,286,287,289,290,291,293,295,296,297,298,299,303,304,310,311,312,313,316,317,319,321,322,323,328,329,331,333,336,338,339,341,342,346,348,349,350,352,353,243,254,355,357,358,361,362,368,371,373,375,377,378,381,386,387,392,395,397,398,406,407,408,410,413,423,424,427,432,434,436,437,444,445,446,448,459,460,461,463,465,471,474,475,480,481,499,506,511,515,518,524,527,536,537,540,544,545,550,561,562,564,574,589,597'.split(',')))
K_=[r for i,r in enumerate(g) if (i<243 and i not in no) or i in yes]
for i,r in enumerate(g):r['gi']=i
CL={13,14,16,25,26,30,44,45,49,54,55,58,60,70,75,78,80,81,83,88,91,92,97,98,100,107,109,110,113,119,120,123,125,126,129,137,140,156,165,166,167,171,177,182,187,189,190,191,192,195,199,202,203,206,213,215,221,222,224,227,229,232,233,245,248,257,262,267,268,270,273,277,278,285,293,297,299,303,310,312,313,316,342,348,349,357,358,361,377,395,397,423,424,427,444,445,446,459,480,540,544,561}
for r in K_:r['cl']=r['gi'] in CL
g2=pickle.load(open('osm/f2_g.pkl','rb'));Y2=[0,2,5,14,16,23,32,37,38,46,48,49,64,71,76,81,84,92,105,111,117,130,133,137,141,144,146,148,158,177,182,193,198,206,213,214,215,231,235,248,250,256,260,261,280,291,292,310,319,322,325,326,336,341,344,373,374,377,380]
C2={2,5,38,64,71,81,84,111,117,141,148,177,198,213,215,231,235,250,256,261,336,341,374,377}
for i in Y2:r=g2[i];r['done']=1;r['cl']=i in C2;K_.append(r)
def winter(im): # végétation d'été au pied des murs : ternie, puis neige tout en bas
    f=im.astype(np.float32);b,gg,r=f[...,0],f[...,1],f[...,2];m=np.clip((gg-np.maximum(r*1.0,b*1.08))/14,0,1);m=cv2.GaussianBlur(m,(0,0),1.5)[...,None];l=(f@np.float32([.11,.59,.3]))[...,None];h=f.shape[0];y=(np.arange(h)[:,None,None]/h);t=np.clip((y-.72)/.1,0,1);c=l*np.float32([.78,.9,1.0])*.8*(1-t)+t*np.float32([236,230,226])*(.75+.25*l/140).clip(.7,1.05);return np.clip(f*(1-m)+c*m,0,255).astype(np.uint8)
def gr(im):f=im.astype(int);return float(((f[...,1]>f[...,2]*1.03)&(f[...,1]>f[...,0]*1.1)).mean())
B=buildings();P=2;W_=4096
def desat(im):
    f=im.astype(np.float32)*np.float32([.94,1,1.045]);l=f@np.float32([.11,.59,.3]);return np.clip(l[...,None]+(f-l[...,None])*.88,0,255).astype(np.uint8)
for r in K_:
    r['gr']=gr(r['im']);r['sh']=float(cv2.Laplacian(cv2.cvtColor(r['im'],cv2.COLOR_BGR2GRAY),cv2.CV_32F).std())
    r['im']=desat(r['im'] if r.get('done') else norm(r['im']));r['im']=winter(r['im'])
K_.sort(key=lambda r:-r['im'].shape[0]);x=y=hh=0;pos=[]
for r in K_:
    h,w=r['im'].shape[:2]
    if x+w+2*P>W_:x=0;y+=hh;hh=0
    pos.append((x+P,y+P));x+=w+2*P;hh=max(hh,h+2*P)
H_=(y+hh+3)//4*4;A=np.zeros((H_,W_,3),np.uint8);out={}
wal=[]
for r,(x,y) in zip(K_,pos):
    h,w=r['im'].shape[:2];A[y-P:y+h+P,x-P:x+w+P]=cv2.copyMakeBorder(r['im'],P,P,P,P,cv2.BORDER_REPLICATE)
    b,q=B[r['b']];p0,p1=q[r['e']],q[(r['e']+1)%len(q)]
    L=np.hypot(*(p1-p0));n_=np.array([(p1-p0)[1],-(p1-p0)[0]])/L;pt=p0+(p1-p0)*np.linspace(0,1,9)[:,None];gg=zt(MNT,pt[:,0]+n_[0]*.8,pt[:,1]+n_[1]*.8);r['F']=[r['e'],x,y,w,h,round(float(gg.min())-.1,2),round(float(roof(b,q)(pt).max())+.1,2)];r['L']=L;r['h']=r['F'][6]-r['F'][5];yy=roof(b,q)(pt);r['gb']=bool(yy[2:-2].max()>max(yy[0],yy[-1])+.05*L);r['old']=bool(p0[0]>2500 or (p0[0]<-2500 and p0[1]<-2000));r['lab']=cv2.cvtColor(np.uint8([[np.median(r['im'].reshape(-1,3),0)]]),cv2.COLOR_BGR2LAB)[0,0].astype(float);out.setdefault(r['b'],[]).append(r['F'])
    im=cv2.resize(r['im'],(24,24),interpolation=cv2.INTER_AREA).reshape(-1,3).astype(np.float32);km=KMeans(3,n_init=2,random_state=0).fit(im);c=km.cluster_centers_[np.argsort(-km.cluster_centers_.sum(1))];n=np.bincount(km.labels_,minlength=3)[np.argsort(-km.cluster_centers_.sum(1))]
    up=np.median(r['im'][:max(3,int(h*.35))].reshape(-1,3),0);wal.append((r['b'],np.median(r['im'][int(h*.2):].reshape(-1,3),0) if 1 else c[0],up,c[1]))
print(len(K_),'façades',len(out),'bâtiments, atlas',W_,H_)
cv2.imwrite('/home/claude/w/v8/site/d/facades.webp',A,[cv2.IMWRITE_WEBP_QUALITY,72]);import os;print(os.path.getsize('/home/claude/w/v8/site/d/facades.webp')//1000,'Ko');json.dump(dict(h=H_),open('osm/atlas.json','w'))
cv2.imwrite('ref/atlas.jpg',cv2.resize(A,None,fx=.45,fy=.45,interpolation=3))
hx=lambda c:'%02x%02x%02x'%tuple(int(v) for v in c[::-1])
wood=np.array([u for _,_,u,_ in wal if u[2]>u[0]*1.35 and u.sum()<330]);pl=np.array([c for _,c,_,_ in wal if c.sum()>380])
for n,a,k in(('bois',wood,6),('enduit',pl,7)):print(n,len(a),[hx(c) for c in KMeans(k,n_init=3,random_state=0).fit(a).cluster_centers_])
V=json.load(open('ign/vec.json'));wc={}
for b,c,u,m in wal:wc.setdefault(b,(hx(c),hx(u) if (u[2]>u[0]*1.25 and u.sum()<360) else ''))
for i,(b,q) in enumerate(B):
    d=V['bat'][i];d['w']=[int(round(v*100)) for v in np.vstack([q,q[:1]]).ravel()];d.pop('r',None)
    if i in out:d['F']=out[i];d['wc'],d['wd']=wc[i]
# murs jamais photographiés : façade réelle d'un bâtiment voisin de même gabarit
GT=[r for r in K_ if r['cl'] and r['gr']<.05 and r['sh']>7];print('modèles',len(GT));rng=np.random.default_rng(5);na=nw=0
for i,(b,q) in enumerate(B):
    seen={f[0] for f in out.get(i,[])};A=abs(np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]))/2
    if A<22:continue
    yR=roof(b,q);old=q[0,0]>2500 or (q[0,0]<-2500 and q[0,1]<-2000);W=[]
    for e in range(len(q)):
        p0,p1=q[e],q[(e+1)%len(q)];L=math.hypot(*(p1-p0))
        if e in seen or L<3:continue
        pt=p0+(p1-p0)*np.linspace(0,1,9)[:,None];n_=np.array([(p1-p0)[1],-(p1-p0)[0]])/L;gg=zt(MNT,pt[:,0]+n_[0]*.8,pt[:,1]+n_[1]*.8);yb=float(gg.min())-.1;yy=yR(pt);yt=float(yy.max())+.1
        if yt-yb<2.6 or yt-yb>26:continue
        W.append((L,e,yb,yt,bool(yy[2:-2].max()>max(yy[0],yy[-1])+.05*L)))
    if not W:continue
    W.sort(reverse=True);main=next((r['lab'] for r in K_ if r['b']==i),None);jit=rng.random(len(GT))*.22
    for L,e,yb,yt,gb in W:
        nw+=1;best=(9,)
        for j,r in enumerate(GT):
            n=1 if gb or r['gb'] else max(1,round(L/r['L']));c=1.5*abs(math.log(L/n/r['L']))+1.3*abs(math.log((yt-yb)/r['h']))+.55*(gb!=r['gb'])+.45*(old!=r['old'])+jit[j]+(n-1)*.05
            if main is not None:c+=.012*float(np.hypot(*(main-r['lab'])[1:]))+.004*abs(main[0]-r['lab'][0])
            if c<best[0]:best=(c,r,n)
        if best[0]<.95:
            r=best[1];main=r['lab'] if main is None else main;out.setdefault(i,[]).append([e]+r['F'][1:5]+[round(yb,2),round(yt,2),best[2]]);na+=1
            if i not in wc:wc[i]=next(w for w in [ (hx(c),hx(u) if (u[2]>u[0]*1.25 and u.sum()<360) else '') for bb,c,u,m in wal if bb==r['b']])
print('murs sans photo',nw,'habillés',na)
for i in out:V['bat'][i]['F']=out[i];V['bat'][i]['wc'],V['bat'][i]['wd']=wc[i]
O=json.load(open('ign/osm2.json'));V.update(ah=H_,**O)
json.dump(V,open('ign/vec2.json','w'),separators=(',',':'),ensure_ascii=False)
J=json.load(open('v8/site/d/plan.json'));J.update({k:V[k] for k in('bat','ah','pyl','can','occ')});json.dump(J,open('v8/site/d/plan.json','w'),separators=(',',':'),ensure_ascii=False);print(os.path.getsize('v8/site/d/plan.json')//1000,'Ko plan')
