# teinte de chaque pan d'après la photo aérienne, et export compact
from pans2 import *;import base64,colorsys
Image.MAX_IMAGE_PIXELS=None
NB=[0]
def inq(q,X,Z):
    k=np.zeros(X.shape,bool);n=len(q)
    for i in range(n):
        a,b=q[i],q[i-1]
        with np.errstate(all='ignore'):k^=((a[1]>Z)!=(b[1]>Z))&(X<(b[0]-a[0])*(Z-a[1])/(b[1]-a[1])+a[0])
    return k
def rect(m,dd):# rectangle qui couvre au mieux le morceau
    v=np.where(m,1.,np.where(dd,-1.,0.));J,I=v.shape;C=np.vstack([np.zeros(I),v.cumsum(0)]);b=(-1,)
    for a in range(J):
        for z in range(a+1,J+1):
            r=C[z]-C[a];c=np.concatenate([[0],r.cumsum()]);mn=np.minimum.accumulate(c);g=c-mn;e=int(g.argmax())
            if g[e]>b[0]:b=(g[e],a,z,int(c[:e+1].argmin()),e)
    o=np.zeros_like(m);o[b[1]:b[2],b[3]:b[4]]=1;return o
def francs(lab,PL,A,H,dd):
    V=np.einsum('ijk,lk->lij',A,PL);T=[]
    for l in range(len(PL)):
        c=comp((lab==l)&dd)
        for g in range(1,c.max()+1):T.append(((c==g).sum(),l,c==g))
    T.sort(key=lambda t:t[0])
    for n,l,m in T[:-1]:
        m=m&(lab==l);n=m.sum()
        if n<8:continue
        p=np.pad(m,1);b=(p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:])&~m&dd
        if not b.any():continue
        s=np.abs(np.take_along_axis(V,lab[None],0)[0]-V[l])[b]
        if (s>.45).mean()<.5:continue
        R=rect(m,dd);iou=(R&m).sum()/((R&dd)|m).sum()
        if iou<.58:continue
        vs=[x for x in np.unique(lab[b]) if x!=l];out=m&~R
        if len(vs):E=np.abs(V[vs]-H)[:,out];lab[out]=np.array(vs)[E.argmin(0)] if out.any() else lab[out]
        lab[R]=l
    return lab
if __name__=='__main__':
    OR=np.array(Image.open('ortho.jpg'));N=pickle.load(open('anneaux2.pkl','rb'));R=pickle.load(open('toits2p.pkl','rb'));FU=json.load(open('fusions.json'));PLUS=json.load(open('plus.json'));out={}
    for a,b in list(FU.items()):
        while b in FU:b=FU[b]
        FU[a]=b
    NP=int(sys.argv[1]);R={k:r for i,(k,r) in enumerate(sorted(R.items(),key=lambda t:-(t[1]['lab'].size if t[1] else 0))) if i%4==NP}
    for k,r in R.items():
        if not r:continue
        q=r['q'];c,s=math.cos(r['t']),math.sin(r['t']);u0,w0,du,dw,nu,nw=r['g'];U,W=np.meshgrid(u0+(np.arange(nu)+.5)*du,w0+(np.arange(nw)+.5)*dw);X=U*c-W*s;Z=U*s+W*c;PX=OR[((Z-ZO)/.2).astype(int),((X-XO)/.2).astype(int)].astype(float);col=[];pt=[];sol=bil(MT,X,Z)
        # cases hors du toit ou mal expliquées : pan de la case sûre la plus proche
        UU,WW=np.meshgrid((np.arange(nu)+.5)*du,(np.arange(nw)+.5)*dw);PV=np.stack([p[0]*UU+p[1]*WW+p[2] for p in r['PL']]);lab=r['lab'].copy();V=np.take_along_axis(PV,lab[None].astype(int),0)[0];dd=inq(q,X,Z);sur=(dd)&r['ok'];mx=[r['HM'][(lab==l)&sur].max()+.35 if ((lab==l)&sur).any() else -1 for l in range(len(r['PL']))];mn=[r['HM'][(lab==l)&sur].min()-.6 if ((lab==l)&sur).any() else 1e9 for l in range(len(r['PL']))]
        EC=np.abs(PV-r['H']);mal=sur&(np.abs(V-r['H'])>.7);b_=EC.argmin(0);fx=mal&(EC.min(0)<.4);lab[fx]=b_[fx];sur&=~(mal&~fx)
        bad=~sur
        SL=[math.hypot(p[0],p[1]) for p in r['PL']];NC=[int((lab==l).sum()) for l in range(len(SL))]
        for l in range(len(SL)):
            if SL[l]>1.12 and NC[l]<.3*sum(NC):bad|=lab==l
        for l in range(len(r['PL'])):
            c=comp((lab==l)&~bad)
            for z in np.unique(c[c>0]):
                if (c==z).sum()<8:bad|=c==z
        if bad.any() and (~bad).any():
            J,I=np.nonzero(~bad);a,b=np.nonzero(bad);n=((a[:,None]-J)**2+(b[:,None]-I)**2).argmin(1);lab[a,b]=lab[J[n],I[n]]
        A3=np.stack([UU,WW,np.ones_like(UU)],-1);P3=np.array(r['PL']);lab=lab.astype(int)
        lab=redresse(lab,P3,A3);lab,P3=petits(lab,P3,A3,8,r['H'],r['ok']);lab=redresse(lab,P3,A3);lab,P3=petits(lab,P3,A3,8,r['H'],r['ok']);lab=francs(lab,P3,A3,r['H'],dd);r['PL']=P3
        bad=~dd
        J,I=np.nonzero(~bad);a,b=np.nonzero(bad);n=((a[:,None]-J)**2+(b[:,None]-I)**2).argmin(1);lab[a,b]=lab[J[n],I[n]]
        NB[0]+=int(dd.sum());r['lab']=lab
        for l,p in enumerate(r['PL']):
            m=(r['lab']==l)&r['ok']
            if m.sum()<4:m=r['lab']==l
            v=PX[m] if m.any() else PX.reshape(-1,3);col.append(np.median(v,0));pt.append(int(math.hypot(p[0],p[1])<.13 and np.median((r['HM']-sol)[r['lab']==l] if (r['lab']==l).any() else [99])<9))
        col=np.array(col);lum=col.mean(1);pen=[l for l in range(len(col)) if not pt[l]]
        if pen:# même couverture sur les pans en pente : l'ombre de la photo n'est pas la teinte du toit
            a=np.array([(r['lab']==l).sum() for l in pen]);g=[l for l,n in zip(pen,a) if n>=.12*a.sum()];ref=max(g,key=lambda l:lum[l]);so=min(g,key=lambda l:lum[l]);moy=(col[ref]+col[ref]/max(1,lum[ref])*lum[so])/2
            for l in pen:
                d=np.abs(col[l]/max(1,lum[l])-col[ref]/max(1,lum[ref])).max()
                if d<.16 or lum[l]<70:col[l]=moy
        out[k]=dict(r=[round(float(v),2) for v in q.ravel()],T=[round(r['t'],5),round(u0,3),round(w0,3),round(du,4),round(dw,4),nu,nw,base64.b64encode(r['lab'].astype('u1').tobytes()).decode(),[[round(float(v),4) for v in p] for p in r['PL']]],ch=[c[:4] for c in r['ch'] if c[4]>.45],pc=['#%02x%02x%02x'%tuple(int(v) for v in c) for c in col],pt=pt,f=[a for a,b in FU.items() if b==k],**({'x':PLUS[k] or ''} if k in PLUS else {}))
    pickle.dump((R,out),open(f'part{NP}.pkl','wb'));print(NP,len(out))
