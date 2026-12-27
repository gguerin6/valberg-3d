import cv2,numpy as np,os
PO={15:[(.40,.02),(.55,.1),(.66,.25),(.80,.36),(.97,.72),(.99,.99),(.02,.99),(0,.7),(.05,.4),(.25,.1)],
55:[(.60,.04),(.75,.2),(.82,.4),(.9,.6),(1,.8),(1,1),(.2,1),(.1,.8),(.2,.55),(.28,.3),(.38,.15),(.48,.18)],
322:[(.45,0),(.58,0),(.80,.25),(.97,.5),(1,.9),(.6,.86),(.3,.86),(.02,.93),(0,.7),(.08,.4),(.28,.12)],
399:[(.52,0),(.65,0),(.80,.2),(.95,.45),(1,.7),(.97,.89),(.05,.89),(.05,.6),(.2,.35),(.42,.1)],
35:[(.3,0),(.8,0),(1,.4),(1,.74),(.72,.84),(.7,1),(.2,1),(0,.9),(0,.3)],
61:[(.35,0),(.5,0),(.85,.2),(1,.5),(1,.68),(.70,.76),(.51,.80),(.50,1),(.41,1),(.40,.80),(.2,.77),(0,.70),(0,.3),(.15,.1)],
5:[(.48,.04),(.64,.04),(.77,.2),(.96,.45),(.94,.74),(.72,.66),(.45,.55),(.2,.45),(.08,.42),(.1,.3),(.33,.15)],
7:[(.45,0),(.65,0),(.92,.2),(1,.6),(1,1),(.05,1),(.05,.6),(.2,.2)]}
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));TW,TH=512,768;A=np.zeros((TH*2,TW*4,4),np.float32)
for j,(row) in enumerate([(15,55,322,399),(61,-61,61,-61)]):
    for i,n in enumerate(row):
        fl=n<0;n=abs(n);v=cv2.imread(f'tr/{n}.png').astype(np.float32);h,w=v.shape[:2];b,g,r=v[...,0],v[...,1],v[...,2];L=.11*b+.59*g+.3*r;bl=(b-r)/(b+r+18)
        lo,hi={35:(.02,.16),61:(.06,.2),7:(.05,.2),55:(.10,.26)}.get(n,(.10,.26));Lb=cv2.GaussianBlur(cv2.dilate(cv2.GaussianBlur(L,(0,0),w/300),np.ones((int(w/9)|1,)*2)),(0,0),w/16);rt=L/Lb;a=1-np.maximum(ss(lo,hi,bl),ss(135,185,L))
        if n in(15,322,399):a=np.minimum(a+.35*(rt<.45),1)*(1-ss(.50,.70,rt))
        if n in(322,399):a*=1-ss(58,84,cv2.GaussianBlur(L,(0,0),w/220))*(np.arange(h)[:,None]/h<.80)
        if n in(61,7):a*=1-ss(.60,.86,rt)
        a=ss(.22,.72,a)
        if j==0:
            bs=cv2.morphologyEx((a>.45).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(w/11)|1,)*2));yy=np.arange(h)[:,None]/h;core=cv2.erode(bs,np.ones((int(w/(9 if n in(322,399) else 22))|1,)*2));a=np.maximum(a,cv2.GaussianBlur(core.astype(np.float32),(0,0),2)*np.clip((yy-.25)*3,0,1))
        m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.int32([(x*w,y*h) for x,y in PO[n]])],255);m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),max(1.5,w/140));a*=np.clip(m*1.6-.3,0,1)
        if j==0:a=np.maximum(a,cv2.GaussianBlur(cv2.morphologyEx((a>.5).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5))).astype(np.float32),(0,0),1)*.9*np.clip(m*1.6-.3,0,1)*(L<120))
        # couleur du feuillage prolongée sous les bords
        lin=(v/255)**2.2;s=(a>.85).astype(np.float32);F=lin*s[...,None];B=0;wt=0
        for sg in(2,6,20):q=cv2.GaussianBlur(s,(0,0),sg);B=B+cv2.GaussianBlur(F,(0,0),sg)*(1/sg**2);wt=wt+q*(1/sg**2)
        B=B/np.maximum(wt,1e-6)[...,None];c=lin*a[...,None]**2+B*(1-a[...,None]**2);md=np.median(c[a>.8].sum(1)/3);c[...,0]=np.minimum(c[...,0],c[...,1]*.92);c*=np.clip((.055 if j==0 else .115)/md,.5,3)
        if j==0:c*=np.minimum(1,.16/np.maximum(c.mean(2,keepdims=True),1e-4))**.85;l=c.mean(2,keepdims=True);c=l*np.array([.70,1.10,.98])*.72+(l+(c-l)*.7)*.28;
        else:l=c.mean(2,keepdims=True);c=l*np.array([.80,.97,1.18])*.55+(l+(c-l)*.7)*.45
        ys,xs=np.nonzero(a>.4);y0,y1=ys.min(),ys.max();x0,x1=np.percentile(xs,.3),np.percentile(xs,99.7);k=min((TH-10)/(y1-y0),(TW-12)/(x1-x0));cx=np.median(xs[ys>y0+(y1-y0)*.05]);cx=np.clip(cx,x1-(TW-12)/2/k,x0+(TW-12)/2/k) if (x1-x0)*k>TW*.8 else (x0+x1)/2
        kx=k*(1 if j==0 else (1.55,1.3,1.75,1.45)[i]);sh=0 if j==0 else (0,.03,-.04,.05)[i];T=np.float32([[kx,sh,TW/2-cx*kx-sh*y1],[0,k,TH-2-y1*k]]);f=lambda q:cv2.warpAffine(q,T,(TW,TH),flags=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
        if k<1:q=1/k;blur=lambda z:cv2.GaussianBlur(z,(0,0),q*.35)
        else:blur=lambda z:z
        al=np.clip(f(blur(a.astype(np.float32))),0,1);cc=cv2.warpAffine(blur(c.astype(np.float32)),T,(TW,TH),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        yy=np.arange(TH)[:,None]/TH;xx=np.arange(TW)[None]/TW;nz=np.interp(np.arange(TW),np.arange(0,TW+32,32),np.random.default_rng(i).random(TW//32+1))[None];cut=(yy>.985-.05*nz-.42*np.clip(np.abs(xx-.5)*2-.45,0,1)**1.5) if j==0 else yy>2;al=al*(1-cut)
        tile=np.dstack([np.clip(cc,0,1)**(1/2.2),al]);A[j*TH:(j+1)*TH,i*TW:(i+1)*TW]=tile[:,::-1] if fl else tile;print(n,'échelle',round(k,2),'couvert',al.mean().round(2))
out=(A*255).astype(np.uint8);cv2.imwrite('v8/site/d/arbres_c.webp',out[...,:3],[cv2.IMWRITE_WEBP_QUALITY,68]);cv2.imwrite('v8/site/d/arbres_a.webp',out[...,3],[cv2.IMWRITE_WEBP_QUALITY,72]);print([os.path.getsize('v8/site/d/arbres_%s.webp'%x)//1000 for x in 'ca'])
bg=np.zeros_like(A[...,:3])+[.93,.9,.88];cv2.imwrite('ref/tr2.jpg',cv2.resize(((A[...,:3]*A[...,3:]+bg*(1-A[...,3:]))*255).astype(np.uint8),(1400,1050),interpolation=3))
