# python duo.py prep nom k:i[:rang] ... -> im/duo_nom.json + photos ; python duo.py colle nom -> im/duo_nom.jpg (photo à gauche, jeu à droite)
import sys,json,math
A_=sys.argv[1:];sys.argv=['x']
W_,H_=800,533
if A_[0]=='prep':
    from fac3 import *
    O=[]
    for n,a in enumerate(A_[2:]):
        c=a.split(':');k,i=c[0],int(c[1]);V=vues(k,i);r=int(c[2]) if len(c)>2 else 0
        if r>=len(V):print(a,'non vu');continue
        o=V[r][1];b=LB[k];q=np.array(b['r']).reshape(-1,2);p,e=cotes(q)[i][:2];x,z,y,*_=cam(o);g=b['g'][i];t=b['z']
        P=[np.array([m[0]-x,h-y,m[1]-z]) for m in(p,e) for h in(g,t)];az=[math.atan2(v[0],-v[2]) for v in P];am=math.atan2(sum(map(math.sin,az)),sum(map(math.cos,az)));el=[math.atan2(v[1],math.hypot(v[0],v[2])) for v in P];em=(min(el)+max(el))/2
        dh=max(abs((a_-am+math.pi)%(2*math.pi)-math.pi) for a_ in az);dv=(max(el)-min(el))/2;fv=2*max(math.atan(math.tan(min(dh+.08,1.05))*H_/W_),min(dv+.1,.85));fv=max(.35,min(1.75,fv))
        f=np.array([math.sin(am)*math.cos(em),math.sin(em),-math.cos(am)*math.cos(em)]);R=np.array([math.cos(am),0,math.sin(am)]);U=np.cross(R,f)
        s=math.tan(fv/2);X,Y=np.meshgrid((np.arange(W_)+.5)/W_*2-1,1-(np.arange(H_)+.5)/H_*2);D_=f+R*(X*s*W_/H_)[...,None]+U*(Y*s)[...,None];D_=D_*50
        u,v=uv(o,x+D_[...,0],y+D_[...,1],z+D_[...,2]);im=Image.fromarray(lire(o,u,v));ImageDraw.Draw(im).text((4,3),a,fill='white',font=FT,stroke_width=2,stroke_fill='black');im.save(f'../im/duo_{A_[1]}_{n}.jpg',quality=90)
        O.append(dict(n=n,p=[x,y,z],t=[x+f[0]*20,y+f[1]*20,z+f[2]*20],f=math.degrees(fv)))
    json.dump(O,open(f'../im/duo_{A_[1]}.json','w'))
    js='''(async()=>{const v=__v;v.ren.patient=false;window.__stop=1;(0,eval)(await(await fetch('_u.js')).text());HT(11,0,0);if(!v.saison)await v.setSaison(1);const V=%s,w=800,h=533,c=document.createElement('canvas');c.width=w;c.height=h*V.length;const g=c.getContext('2d'),cv=v.ren.domElement,f0=v.cam.fov,a0=v.cam.aspect;let i=0;v.ctl.enabled=false;const mp=v.ctl.maxPolarAngle;v.ctl.maxPolarAngle=Math.PI;for(const o of V){v.cam.position.set(...o.p);v.cam.fov=2*Math.atan(Math.tan(o.f*Math.PI/360)*Math.max(1,(w/h)/(cv.width/cv.height)))*180/Math.PI;v.cam.aspect=cv.width/cv.height;v.cam.updateProjectionMatrix();v.ctl.target.set(...o.t);v.cam.lookAt(...o.t);v.cam.updateMatrixWorld();for(let k=0;k<3;k++){v.frame(performance.now(),.03);await new Promise(r=>setTimeout(r,15))}v.cam.position.set(...o.p);v.ctl.target.set(...o.t);v.cam.lookAt(...o.t);v.cam.updateMatrixWorld();v.frame(performance.now(),.001);const ar=cv.width/cv.height,kk=Math.tan(o.f*Math.PI/360)/Math.tan(v.cam.fov*Math.PI/360),sh=cv.height*kk,sw=sh*w/h;g.drawImage(cv,(cv.width-sw)/2,(cv.height-sh)/2,sw,sh,0,i*h,w,h);i++}v.ctl.maxPolarAngle=mp;v.cam.fov=f0;v.cam.updateProjectionMatrix();return c.toDataURL('image/jpeg',.88)})()'''%json.dumps(O)
    open(f'../im/duo_{A_[1]}.js','w').write(js)
else:
    import base64,io;from PIL import Image
    n=A_[1];s=open('../im/duo_t_%s.txt'%n).read().strip()
    if not s.startswith('data'):sys.exit(s[:500])
    G=Image.open(io.BytesIO(base64.b64decode(s.split(',')[1])));O=json.load(open(f'../im/duo_{n}.json'));N=len(O);S=Image.new('RGB',(3220,(N+1)//2*537))
    for j,o in enumerate(O):
        x=j%2*1610;y=j//2*537;S.paste(Image.open(f'../im/duo_{n}_{o["n"]}.jpg'),(x,y));S.paste(G.crop((0,j*H_,W_,(j+1)*H_)),(x+802,y))
    S.thumbnail((2000,2000));S.save(f'../im/duo_{n}.jpg',quality=88)
