# façades redressées : python fac3.py sortie.jpg bat[:cote[:rang]] ...   repère en mètres (u depuis la gauche vue de face, h depuis le sol)
import sys,json,math,os,subprocess,numpy as np
S=os.environ['VB_TMP']+'/';W=os.path.abspath(__file__).replace('\\','/').split('/releve/')[0]+'/'
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
os.chdir(W);src=open('batiments.py',encoding='utf8').read();exec(src[:src.index('# styles réels')]);charge('valberg');LB={k:v for k,v in json.load(open('v8/site/d/launes.json')).items() if k in T};os.chdir(S+'va')
A=json.load(open('A.json'));CAL=json.load(open('cal.json')) if os.path.exists('cal.json') else {};AI={o['id']:o for o in A}
def cam(o):
    c=CAL.get(o['id'],{});x=o['x']+c.get('dx',0);z=o['z']+c.get('dz',0);return x,z,sol(x,z)+c.get('h',2.35),math.atan2(o['hd'][0],-o['hd'][1])+math.pi/2+c.get('dy',0),c.get('p',0),c.get('r',0)
def uv(o,X,Y,Z):
    x,z,y,h,p,r=cam(o);dx,dz,dy=X-x,Z-z,Y-y;az=np.arctan2(dx,-dz);e=np.arctan2(dy,np.hypot(dx,dz));u=((az-h)/(2*np.pi)+.5)%1;e=e+p*np.cos((u-.5)*2*np.pi)+r*np.sin((u-.5)*2*np.pi);return u,.5-e/np.pi
f=lambda i,a,b:(S+f'rel/ti/{i}_{a}_{b}.jpg') if os.path.exists(S+f'rel/ti/{i}_{a}_{b}.jpg') else S+f'va/ti/{i}_{a}_{b}.jpg'
def go(n):
    i,a,b=n
    if os.path.exists(f(*n)):return
    subprocess.run(['curl','-4','-sS','-f','-m','30','-A','reader/1.0','-o',(tm:=S+f'va/ti/{i}_{a}_{b}.{os.getpid()}'),f"https://panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net/derivates/{i[:2]}/{i[2:4]}/{i[4:6]}/{i[6:8]}/{i[9:]}/tiles/{a}_{b}.jpg"],capture_output=True)
    if os.path.exists(tm):os.replace(tm,S+f'va/ti/{i}_{a}_{b}.jpg')
def lire(o,U,V):
    W_=o['W'];nx=16 if W_>9000 else 8;T=W_//nx;x=U*W_;y=V*W_/2;a=(x//T).astype(int)%nx;b=np.clip((y//T).astype(int),0,nx//2-1);k=a*100+b;R=np.zeros(U.shape+(3,),'f4');N=np.unique(k)
    with ThreadPoolExecutor(6) as p:list(p.map(go,[(o['id'],int(n//100),int(n%100)) for n in N]))
    for n in N:
        m=k==n;g=f(o['id'],n//100,n%100)
        if not os.path.exists(g):continue
        im=np.asarray(Image.open(g).convert('RGB'));xx=np.clip(x[m]%T-.5,0,im.shape[1]-1.01);yy=np.clip(y[m]%T-.5,0,im.shape[0]-1.01);i=xx.astype(int);j=yy.astype(int);s=(xx-i)[:,None];t=(yy-j)[:,None];R[m]=im[j,i]*(1-s)*(1-t)+im[j,i+1]*s*(1-t)+im[j+1,i]*(1-s)*t+im[j+1,i+1]*s*t
    return R.astype('u1')
SG=[];SK=[]
for k,b in LB.items():
    q=np.array(b['r']).reshape(-1,2)
    for i in range(len(q)):SG.append((*q[i],*q[(i+1)%len(q)]));SK.append(k)
SG=np.array(SG)
def libre(x,z,p):
    a=np.array([x,z]);d=p-a;D=np.hypot(*d);e=SG[:,2:]-SG[:,:2];w=SG[:,:2]-a;c=d[0]*e[:,1]-d[1]*e[:,0]
    with np.errstate(all='ignore'):t=(w[:,0]*e[:,1]-w[:,1]*e[:,0])/c;u=(w[:,0]*d[1]-w[:,1]*d[0])/c
    return not((t>.01)&(t<1-.5/D)&(u>=0)&(u<=1)).any()
def vues(k,i,m=4):
    b=LB[k];q=np.array(b['r']).reshape(-1,2);p,r,l,d,o=cotes(q)[i];R=[]
    for a in A:
        x,z=cam(a)[:2];v=np.array([x,z])-(p+r)/2;D=np.hypot(*v);c=v@o/D
        if D>85 or D<3 or c<.2:continue
        ca=CAL.get(a['id']);R.append((2210/D*c**.6*(min(1,max(.35,ca['s']/.7)) if ca else .45),a,D,c))
    R.sort(key=lambda t:-t[0]);T=[]
    for s,a,D,c in R[:16]:
        x,z=cam(a)[:2];fr=np.mean([libre(x,z,p+(r-p)*t+o*.2) for t in(.05,.27,.5,.73,.95)])
        if fr>=.4:T.append((s*fr*fr,a,D,c,fr))
    T.sort(key=lambda t:-t[0]);return T[:m]
FT=ImageFont.truetype('arial.ttf',13)
def redresse(k,i,a,pp=34,mg=2.):
    b=LB[k];q=np.array(b['r']).reshape(-1,2);TT=Toit(b['T']) if 'T' in b else None;P,R_=mur(q,b['i'],i);l=float(np.hypot(*(R_-P)));d=(R_-P)/l;o=np.array([d[1],-d[0]]);o=o if o@cotes(q)[i][4]>0 else -o
    g=min(sol(*(P+d*l*t+o*.5)) for t in np.linspace(0,1,7));top=max(TT.y(*(P+d*l*t-o*.1)) for t in np.linspace(0,1,9)) if TT else b['z'];y0,y1=g-1,top+1.2;pp=min(pp,1100/(l+2*mg),620/(y1-y0));w=int((l+2*mg)*pp);h=int((y1-y0)*pp)
    # vu de face, la gauche est l'extrémité R (contours tournés vers l'extérieur)
    s=(np.arange(w)+.5)/pp-mg;t=y1-(np.arange(h)+.5)/pp;U,Y=np.meshgrid(s,t);X=R_[0]-d[0]*U;Z=R_[1]-d[1]*U;u,v=uv(a,X,Y,Z);im=Image.fromarray(lire(a,u,v));D=ImageDraw.Draw(im)
    for m in range(int(l)+1):
        x=(m+mg)*pp;D.line([x,h-pp*(.35 if m%5 else .8),x,h],fill=(255,255,0));D.text((x+2,h-14),str(m),fill=(255,255,0),font=FT,stroke_width=1,stroke_fill='black')
    for m in range(0,int(y1-g)+1):
        y=(y1-g-m)*pp;D.line([0,y,6 if m%5 else 16,y],fill=(0,255,255));D.text((8,y-7),str(m),fill=(0,255,255),font=FT,stroke_width=1,stroke_fill='black')
    if TT:
        T=np.linspace(0,l,25);D.line([((mg+l-x)*pp,(y1-TT.y(*(P+d*x-o*.1)))*pp) for x in T],fill=(255,60,60),width=1)
    G_=[((mg+l-x)*pp,(y1-sol(*(P+d*x+o*.3)))*pp) for x in np.linspace(0,l,9)];D.line(G_,fill=(80,255,80),width=1)
    for x in(0,l):D.line([(mg+x)*pp,(y1-top)*pp,(mg+x)*pp,(y1-g)*pp],fill=(255,60,60))
    x,z=cam(a)[:2];D.text((3,2),f"{k}:{i} L{l:.1f} d{np.hypot(*(np.array([x,z])-(P+R_)/2)):.0f} {a['id'][:6]}",fill='white',font=FT,stroke_width=2,stroke_fill='black');return im
def planche(L,f,larg=1800):
    x=y=hm=0;Pz=[]
    for im in L:
        if x+im.width>larg and x:x=0;y+=hm+4;hm=0
        Pz.append((x,y,im));x+=im.width+4;hm=max(hm,im.height)
    o=Image.new('RGB',(larg,y+hm),(40,40,40))
    for x,y,im in Pz:o.paste(im,(x,y))
    o.save(f,quality=88)
if __name__=='__main__':
    L=[]
    for a in sys.argv[2:]:
        c=a.split(':');k=c[0];cs=[int(c[1])] if len(c)>1 else range(len(LB[k]['i']))
        for i in cs:
            if cotes(np.array(LB[k]['r']).reshape(-1,2))[i][2]<2:continue
            V=vues(k,i)
            if not V or V[0][0]<14:print(k,i,'non vu');continue
            for r in([int(c[2])] if len(c)>2 else [0]):
                if r<len(V):L.append(redresse(k,i,V[r][1]))
    planche(L,sys.argv[1])
