from pans import *;import pickle;from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None;OR=Image.open('ortho.jpg');CO=[(230,60,60),(60,200,80),(70,110,255),(240,200,40),(200,80,220),(40,210,220),(255,140,40),(160,160,160),(120,80,40)]
def carte(k,R,T=300):
    global L
    b=L[k];r=R.get(k);q=r['q'] if r and 'q' in r else ring(b);m=3;x0,z0=q.min(0)-m;x1,z1=q.max(0)+m;s=max(x1-x0,z1-z0);cx_,cz_=(x0+x1)/2,(z0+z1)/2;x0,z0=cx_-s/2,cz_-s/2;im=Image.new('RGB',(3*T,T))
    im.paste(OR.crop((int((x0-480)/.2),int((z0+1440)/.2),int((x0+s-480)/.2),int((z0+s+1440)/.2))).resize((T,T),Image.LANCZOS),(0,0))
    g=(np.arange(T)+.5)/T*s;X,Z=np.meshgrid(x0+g,z0+g);H=bil(MS,X,Z);S_=bil(MT,X,Z);gy,gx=np.gradient(H,s/T);sh=np.clip((1-gx*.7-gy*.7)/np.sqrt(1+gx**2+gy**2)*.5+.1,0,1);h=np.clip((H-S_)/12,0,1);im.paste(Image.fromarray((np.stack([sh*(.4+.6*h),sh*.9,sh*(1-.6*h)],-1)*255).astype('u1')),(T,0))
    if r:
        c,sn=math.cos(r['t']),math.sin(r['t']);u0,w0,du,dw,nu,nw=r['g'];U=((X*c+Z*sn-u0)/du);W=((-X*sn+Z*c-w0)/dw);i=U.astype(int);j=W.astype(int);o=(U>=0)&(W>=0)&(i<nu)&(j<nw)&(dans(q,X,Z)>0);lab=r['lab'][np.clip(j,0,nw-1),np.clip(i,0,nu-1)];col=np.array(CO)[lab%9].astype(float);er=np.abs(r['HM']-r['H'])[np.clip(j,0,nw-1),np.clip(i,0,nu-1)]>.35;col[er]=col[er]*.45;col[~o]=30;im.paste(Image.fromarray(col.astype('u1')),(2*T,0))
    d=ImageDraw.Draw(im)
    for e in range(2):d.line([tuple(((p-[x0,z0])/s*T+[e*T,0]).tolist()) for p in np.vstack([q,q[:1]])],fill=(255,255,0),width=1)
    X_,Z_,dd,H_=pts(b);mm=dd>.6;av=float((np.abs(H_[mm]-yR(b)(X_[mm],Z_[mm]))<.35).mean()) if mm.any() else 0
    d.text((3,2),f"{k} A{b['A']} avant {av:.2f} apres {r['ajus'] if r else 0:.2f}",fill='white',stroke_width=2,stroke_fill='black')
    if r:
        for c_ in r.get('ch',[]):
            for e in range(3):x=(c_[0]-x0)/s*T+e*T;y=(c_[1]-z0)/s*T;d.ellipse([x-5,y-5,x+5,y+5],outline='white')
        for l in range(len(r['PL'])):
            a=np.argwhere(r['lab']==l).mean(0);u=u0+(a[1]+.5)*du;w=w0+(a[0]+.5)*dw;x=u*c-w*sn;z=u*sn+w*c;d.text(((x-x0)/s*T+2*T-8,(z-z0)/s*T-6),f"{math.hypot(*r['PL'][l][:2]):.2f}",fill='white',stroke_width=1,stroke_fill='black')
    return im
def feuille(ks,f,R,T=300,C=2):
    im=Image.new('RGB',(C*(3*T+6),-(-len(ks)//C)*(T+4)))
    for n,k in enumerate(ks):im.paste(carte(k,R,T),((n%C)*(3*T+6),(n//C)*(T+4)))
    im.save(f,quality=86)
if __name__=='__main__':
    R=pickle.load(open('toits3.pkl','rb'));feuille(sys.argv[2:],sys.argv[1],R)
