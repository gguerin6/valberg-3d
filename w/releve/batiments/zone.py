from pans import *;import pickle;from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
def zone(f,x0,z0,w,h,e=9,N=None,fond='ortho.jpg'):
    OR=Image.open(fond);N=N if N is not None else pickle.load(open('anneaux.pkl','rb'));im=OR.crop((int((x0-480)/.2),int((z0+1440)/.2),int((x0+w-480)/.2),int((z0+h+1440)/.2))).resize((int(w*e),int(h*e)),Image.LANCZOS);d=ImageDraw.Draw(im)
    T=lambda q:[tuple(((p-[x0,z0])*e).tolist()) for p in np.vstack([q,q[:1]])]
    for k,b in L.items():
        q=ring(b);c=q.mean(0)
        if not(x0-20<c[0]<x0+w+20 and z0-20<c[1]<z0+h+20):continue
        d.line(T(q),fill=(255,230,0),width=1)
        if k in N and N[k]:d.line(T(N[k][0]),fill=(0,255,255),width=2)
        d.text(((c[0]-x0)*e-8,(c[1]-z0)*e-5),k+('*' if b['a'] else ''),fill='white',stroke_width=2,stroke_fill='black')
    im.save(f,quality=88)
if __name__=='__main__':zone(sys.argv[1],*map(float,sys.argv[2:]))
