# relief de détail pour les montagnes lointaines : crêtes et ravines, répétable sans couture
import numpy as np,cv2,base64
N=1024;rng=np.random.default_rng(4)
def per(f,seed):
    r=np.random.default_rng(seed);a=r.random((f,f))*2*np.pi;g=np.stack([np.cos(a),np.sin(a)],-1)
    def s(x,y):
        x=x*f;y=y*f;i=np.floor(x).astype(int);j=np.floor(y).astype(int);u=x-i;v=y-j;q=lambda t:t*t*t*(t*(t*6-15)+10)
        d=lambda a,b:(g[(j+b)%f,(i+a)%f]*np.stack([u-a,v-b],-1)).sum(-1);U,V=q(u),q(v)
        return (d(0,0)*(1-U)+d(1,0)*U)*(1-V)+(d(0,1)*(1-U)+d(1,1)*U)*V
    return s
y,x=np.mgrid[0:N,0:N]/N;w1,w2=per(4,1),per(4,2);wx=x+.055*w1(x,y);wy=y+.055*w2(x,y);h=0;amp=1.;prev=1.
for o,f in enumerate((4,8,16,32,64,128)):
    n=1-np.abs(per(f,10+o)(wx,wy))*1.9;n=np.clip(n,0,1)**1.6;h=h+n*amp*(prev if o else 1);prev=np.clip(n*1.25,0,1);amp*=.5
h=(h-h.min())/(h.max()-h.min());k=9
gx=(np.roll(h,-1,1)-np.roll(h,1,1))*N/2/k;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*N/2/k
im=np.stack([h,.5+gy*.5,.5+gx*.5],-1);cv2.imwrite('ridge.webp',np.clip(im*255,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
import os;print(os.path.getsize('ridge.webp'),np.percentile(abs(gx),[50,95]))
open('ridge.js','w').write("export const RIDGE='data:image/webp;base64,"+base64.b64encode(open('ridge.webp','rb').read()).decode()+"';\n")
