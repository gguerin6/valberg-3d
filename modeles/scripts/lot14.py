from pathlib import Path
import bpy,sys,math,random,struct,zlib
import numpy as np
from math import sin,cos,pi,tau
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
out=root/'livraison'/'feuillages';out.mkdir(exist_ok=True)
rd=root/'rendus';tmp=rd/'lot14';tmp.mkdir(exist_ok=True)
args=sys.argv[sys.argv.index('--')+1:]
ids=[int(a)-1 for a in args if a.isdigit()] or list(range(32))
def key(i):return ('feuillage14' if i<16 else 'fleurs14')+'_%02d'%(i%16+1)
def png(path,im):
    h,w,c=im.shape
    def chunk(t,b):return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b))
    path.write_bytes(bytes.fromhex('89504e470d0a1a0a')+chunk(b'IHDR',struct.pack('>2I5B',w,h,8,6 if c==4 else 2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in im),5))+chunk(b'IEND',b''))
def init():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.camera=bpy.data.objects.new('Orthographique',bpy.data.cameras.new('60 cm'))
    s.collection.objects.link(s.camera);s.camera.location=(0,.3,1.3);s.camera.data.type='ORTHO';s.camera.data.ortho_scale=.6
    s.render.resolution_x=s.render.resolution_y=512;s.render.resolution_percentage=100
    s.render.film_transparent=True;s.render.engine='CYCLES';s.cycles.samples=1
    s.view_settings.view_transform='Standard'
    return s
def mesh(name,P,F,C):
    m=bpy.data.meshes.new(name)
    m.vertices.add(len(P));m.vertices.foreach_set('co',np.ascontiguousarray(P,dtype='f').ravel())
    m.loops.add(F.size);m.loops.foreach_set('vertex_index',np.ascontiguousarray(F,dtype='i').ravel())
    m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,3,dtype='i'))
    m.update()
    o=bpy.data.objects.new(name,m);bpy.context.scene.collection.objects.link(o)
    a=m.color_attributes.new(name='Base',type='BYTE_COLOR',domain='POINT')
    a.data.foreach_set('color_srgb',np.ascontiguousarray(np.c_[C[:,:3]/255,np.ones(len(C))],dtype='f').ravel())
    for k,j in [('Bois',3),('Transmission',4)]:
        att=m.attributes.new(k,'FLOAT','POINT');att.data.foreach_set('value',np.ascontiguousarray(C[:,j]/255,dtype='f'))
    mat=bpy.data.materials.new(name);mat.use_nodes=True;nt=mat.node_tree
    e=nt.nodes.new('ShaderNodeEmission');v=nt.nodes.new('ShaderNodeVertexColor');v.layer_name='Base'
    nt.links.new(v.outputs[0],e.inputs[0]);nt.links.new(e.outputs[0],nt.nodes['Material Output'].inputs[0]);m.materials.append(mat)
    return o
def raster(o,C):
    # Orthographic z-buffer. One visibility solution shared by the three unlit passes.
    m=o.data;P=np.empty((len(m.vertices),3),'f');N=P.copy()
    m.vertices.foreach_get('co',P.ravel());m.vertices.foreach_get('normal',N.ravel())
    P*=512/.6;P[:,0]+=256;P[:,1]=512-P[:,1]
    F=np.empty(len(m.loops),'i');m.loops.foreach_get('vertex_index',F);F=F.reshape(-1,3)
    q=P[F,:2];lo=np.floor(q.min(1)).astype(int);hi=np.ceil(q.max(1)).astype(int)
    wh=np.maximum(hi-lo,1);groups=np.ceil(np.log2(wh)).astype(int)@[16,1]
    Z=np.full(512**2,-1e6,'f');idx=np.full(len(Z),-1,'i');uv=np.zeros((len(Z),2),'f')
    for g in np.unique(groups):
        rows=np.where(groups==g)[0]
        w,h=2**(g//16),2**(g%16)
        y,x=np.indices((h,w),dtype='i');x=x.ravel();y=y.ravel()
        for f in np.array_split(rows,1+len(rows)*w*h//240000):
            if not len(f):continue
            a,b,c=q[f].transpose(1,0,2);b=b-a;c=c-a
            det=b[:,0]*c[:,1]-b[:,1]*c[:,0];D=np.where(abs(det)<1e-8,1e-10,det)[:,None]
            xx=lo[f,0,None]+x;yy=lo[f,1,None]+y
            dx=xx+.5-a[:,0,None];dy=yy+.5-a[:,1,None]
            u=(dx*c[:,1,None]-dy*c[:,0,None])/D;v=(dy*b[:,0,None]-dx*b[:,1,None])/D
            i,j=np.where((u>=0)&(v>=0)&(u+v<=1)&(xx>=0)&(yy>=0)&(xx<512)&(yy<512)&(abs(D)>1e-9))
            k=yy[i,j]*512+xx[i,j];u=u[i,j];v=v[i,j]
            z0,z1,z2=P[F[f[i]],2].T
            z=(z0*(1-u-v)+z1*u+z2*v).astype('f')
            np.maximum.at(Z,k,z);good=z==Z[k];k=k[good]
            idx[k]=f[i[good]];uv[k,0]=u[good];uv[k,1]=v[good]
    mask=idx>=0
    tri=F[idx[mask]];u,v=uv[mask].T;weights=np.stack([1-u-v,u,v],1)
    def interp(data):return np.einsum('ij,ijk->ik',weights,data[tri])
    col=interp(C);n=interp(N);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),.00001);n[n[:,2]<0]*=-1
    z=Z[mask];z=(z-z.min())/max(np.ptp(z),.0001)
    noise=np.random.default_rng(746+I).normal(size=(len(z),1))
    rgb=col[:,:3]+noise*3.1
    buf=np.zeros((512**2,9),'B');buf[mask]=np.clip(np.c_[rgb,127.5+n*127.5,z*255,col[:,3],col[:,4]+noise[:,0]*2],0,255)
    buf=buf.reshape(512,512,9);mask=mask.reshape(512,512)
    # Pad the silhouette outwards without changing alpha
    fill=mask.copy()
    for step in (1,1,1,1,2,4,8,16,32,64,128,256):
        for axis in (0,1):
            for d in (-step,step):
                sl=[slice(None)]*2;other=sl.copy()
                sl[axis]=slice(d,None) if d>0 else slice(None,d)
                other[axis]=slice(None,-d) if d>0 else slice(-d,None)
                a,b=tuple(sl),tuple(other);ok=~fill[a]&fill[b];buf[a][ok]=buf[b][ok];fill[a][ok]=1
    assert fill.all()
    return np.dstack((buf[:,:,:3],mask.astype('B')*255,buf[:,:,3:]))
def add(P,F,C):
    global size
    vs.append(P);fs.append(F+size);cs.append(C);size+=len(P)
def grid(h,w):
    if (h,w) not in cache:
        a=np.arange(h*w).reshape(h,w)[:-1,:-1].ravel()
        cache[h,w]=np.vstack([np.stack([a,a+w,a+w+1],1),np.stack([a,a+w+1,a+1],1)])
    return cache[h,w]
cache={}
def pt(x,y,z=0):return np.array([x,y,z],float)
def vec(t):return pt(sin(t),cos(t))
def twig(a,b,r,s=None,color=(101,82,57),wood=True):
    if s==None:s=r*.66
    d=b-a;l=math.hypot(*d[:2]) or 1
    v=pt(-d[1],d[0])/l
    P=np.array([p+v*w*t+pt(0,0,w*z) for p,w in [(a,r),(b,s)] for t,z in [(-1,0),(0,.83),(1,0)]])
    C=np.tile([*color,255 if wood else 0,17 if wood else 93],(6,1)).astype(float);C[[1,4],:3]+=6
    add(P,grid(2,3),C)
def bend(a,b,dev,r,end,col,wood=True,n=5):
    q=[]
    for j in range(n+1):
        t=j/n;p=a+(b-a)*t+dev*(4*t*(1-t));q.append(p)
        if j:twig(q[j-1],p,r+(end-r)*(j-1)/n,r+(end-r)*t/n,col,wood)
    return q
leafcolors={'alis':(74,101,49),'cyt':(88,113,60),'bir':(86,112,48),'will':(114,136,97),'bush':(72,101,51),'epi':(85,109,49),'map':(72,101,42),'pur':(79,40,47),'hed':(101,123,48),'ger':(66,102,51),'ced':(55,87,46)}
def leaf(p,ang,L,W,k,col=None,tilt=None):
    form=R.randrange(4);back=R.random()<(.19 if k in ['alis','will'] else .065)
    color=np.array(col if col is not None else leafcolors[k],float)
    if back and col is None:color=color*.53+np.array((159,170,147) if k in ['alis','will'] else (135,146,89))*.47
    color*=R.uniform(.79,1.18)
    small=L<25;long=k in ['grass','will','epi','pod','ced']
    h=6 if small else 14 if long else 23
    w=5 if small or long else 9
    t,q=np.meshgrid(np.linspace(0,1,h),np.linspace(-1,1,w),indexing='ij')
    a=abs(q);wave=np.sin(pi*t)
    width=np.maximum(wave,.003)**(.54 if k in ['cyt','hed','pet','bir','ger'] else .76)
    if k=='grass':width=(1-t)**.7+.015
    if k=='pod':width=wave**.27*(.9+.11*np.sin(29*t))
    if k=='pet':width*=.32+1.15*t
    if k=='bir':width*=1.33-.73*t
    if k in ['alis','bir','pur','map','ger']:width*=1+(.05 if k!='bir' else .09)*np.cos(t*(h-1)*pi)*a
    if k=='alis':width*=1+.058*np.sin(t*29)
    if k=='map':width*=.63+1.16*np.exp(-((t-.36)/.109)**2)+.79*np.exp(-((t-.65)/.105)**2)
    if k=='ger':width*=1+.09*np.sin(t*27)
    width*=1+q*.067*np.sin(6*t+form)
    if form==1 and not small:width*=1-.16*((t>.34)&(t<.42)&(q>.55))
    half=.5*W*width
    twist=R.uniform(-.51,.51)
    tilt=R.uniform(-.94,.94) if tilt is None else tilt
    if R.random()<.1 and k!='pet':tilt=1.23
    x=t*L;y=q*half
    if k=='map':x+=a*a*L*(.126*np.exp(-((t-.65)/.147)**2)-.08*np.exp(-((t-.36)/.1)**2))
    if k=='ger':x+=a*L*.064*np.sin(t*14)
    lateral=y*np.cos(tilt+twist*t)+R.uniform(-.095,.095)*L*t*t
    z=y*np.sin(tilt+twist*t)+half*(a*.19-.102*(a<.2)+.067*np.sin(t*14+form)*a*a)
    z+=L*(R.uniform(-.15,.16)*wave+R.uniform(-.25,.25)*t)
    P=p+x[...,None]*vec(ang)+lateral[...,None]*vec(ang-pi/2);P[:,:,2]+=z
    vein=(a<.12)*.77+np.maximum(0,np.cos((t-a*.163)*tau*6))**6*.36
    bright=1+.052*np.sin(17*t+q*7+form)+.045*np.sin(13*q+9*t)+.28*vein+.068*t
    if k=='ger':bright-=.25*np.exp(-((np.hypot((t-.47)*2,q*width)-.674)/.095)**2)
    rgb=bright[...,None]*color
    if form==2 and k not in ('pet','pod','grass'):
        rgb[(t>.66)&(q>.72)]=color*.43+[71,43,17]
    if form==3 and k!='pet':rgb[(t-.41)**2+(q+.5)**2<.004]*=.42
    C=np.c_[rgb.reshape(-1,3),np.zeros(t.size),(207-vein*142-31*a).ravel()]
    add(P.reshape(-1,3),grid(h,w),C)

def tree(k,density):
    L,W,pet={'alis':(82,51,13),'cyt':(48,22,22),'bir':(42,34,25),'will':(92,15,7),'bush':(46,27,6),'map':(98,81,23),'pur':(56,34,12),'hed':(37,23,6),'ger':(62,62,29)}[k]
    bark=(96,78,56) if k!='pur' else (79,52,48)
    stem=(90,99,48) if k!='pur' else (105,56,55)
    drift=R.uniform(-55,55)
    base=pt(256,-6,-64)
    trunk=bend(base,pt(256+drift,157 if k=='ger' else 395,-20),pt(R.uniform(-36,36),0,17),5.5,1.3,bark,n=17)
    for j in range(16):
        s=(-1)**j;u=j/16
        a=trunk[j+1];b=pt(256+drift*u+s*R.uniform(124,198)*(1-.59*u**4),u*333+R.uniform(79,142),R.uniform(-61,55))
        if k=='ger':a=trunk[j+1]
        q=bend(a,b,pt(s*R.uniform(-17,41),R.uniform(-63,14) if k!='bush' else 64,R.uniform(-41,40)),2.42,.78,bark,n=10)
        num=max(2,round(density*R.uniform(.73,1.29)))
        for l in range(num):
            v=(l+.52)/num
            root=q[min(10,int(v*10)+1)]
            side=(-1)**l
            ang=s*R.uniform(.52,1.31)+side*R.uniform(.66,1.35)
            if k in ['will','cyt'] and R.random()<.42:ang=s*R.uniform(1.5,3.37)
            if k=='bush':ang=s*(.65+v*1.35)+side*1.05
            if k=='hed':ang=R.uniform(-2.2,2.2)
            scale=R.uniform(.68,1.21)
            tip=root+vec(ang)*(pet*scale)+pt(0,0,R.uniform(-13,15))
            twig(root,tip,1.14,.66,stem)
            if k=='cyt':
                for m in (-1,0,1):leaf(tip,ang+m*R.uniform(.74,1.07),L*scale*(1-abs(m)*.19),W*scale,k)
            elif k in ('map','ger'):palmate(tip,ang,L*scale,W*scale,k)
            else:leaf(tip,ang,L*scale,W*scale,k)
        if k=='cyt' and j%3==0:
            for t in range(R.randint(2,4)):
                a=q[R.randrange(5,10)];b=a+pt(R.uniform(-9,9),-14,4)
                twig(a,b,.8,.68,stem);leaf(b,pi+R.uniform(-.45,.45),R.uniform(57,95),R.uniform(5,9),'pod',(118,110,52),.14)

def bare(n):
    def grow(p,ang,L,r,level):
        b=p+vec(ang)*L+pt(0,0,R.uniform(-19,19))
        q=bend(p,b,vec(ang+pi/2)*L*R.uniform(-.135,.135),r,max(.5,r*.41),(90+R.randint(-10,16),72,56),n=5)
        if level:
            for j in range(2,6):
                d=ang*.84+R.uniform(.28,1.14)*(-1)**j if j<5 else ang+R.uniform(-.35,.35)
                grow(q[j],d,L*R.uniform(.39,.66),max(.69,r*.53),level-1)
        elif R.random()<.54:twig(b,b+vec(ang+.24)*4,1.63,.43,(87,53,32))
    grow(pt(256,-6),R.uniform(-.24,.24),238,n,4)
def shrubs(n):
    base=pt(256,-3,0)
    if I==11:
        main=bend(base,pt(240,463,8),pt(25,0),4,1,(81,76,37),n=14)
        for j in range(1,14):
            for s in (-1,1):
                a=main[j];ang=s*R.uniform(.62,1.54)
                q=bend(a,a+vec(ang)*R.uniform(148,221)+pt(0,0,R.uniform(-45,45)),pt(s*23,-21),2.6,.93,(68,89,37),n=n)
                for k,p in enumerate(q):
                    d=ang+(-1)**k*R.uniform(.3,.96)
                    for h in range(5):
                        u=p+vec(d)*h*8
                        leaf(u,d+.53*(-1)**h,18,8,'ced',tilt=.1)
                        leaf(u,d,17,8,'ced',tilt=.16)
    else:
        for j in range(n):
            x=256 if j==0 else R.uniform(23,489)
            a=pt(x,-5,R.uniform(-54,54));b=pt(x+R.uniform(-39,39),R.uniform(287,486),a[2]+R.uniform(-23,23))
            q=bend(a,b,pt(R.uniform(-38,38),0,11),2.2,.92,(114,84,55),n=19)
            for k,p in enumerate(q[1:]):
                s=(-1)**k
                leaf(p,s*R.uniform(.56,1.46),R.uniform(53,100)*(1-.68*(k/19)**5),R.uniform(8,15),'epi')
def flower(p,r,n,col,aspect=1,center=(218,159,38),phase=None):
    a=R.random()*tau if phase is None else phase
    for j in range(n):
        t=a+j*tau/n+R.uniform(-.036,.036)
        leaf(p,t,r*R.uniform(.96,1.03),r*aspect,'pet',col,tilt=R.uniform(-.29,.29))
    disk(p+pt(0,0,.29*r),.232*r,center,16)
def disk(p,r,col,n=8):
    a=np.linspace(0,tau,n,endpoint=False);P=np.vstack([p+[0,0,r*.5],p+np.c_[np.sin(a),np.cos(a),np.zeros(n)]*r])
    f=np.array([[0,1+(j+1)%n,1+j] for j in range(n)])
    c=np.tile([*col,0,124],(n+1,1));c[0,:3]=np.minimum(c[0,:3]*1.15,255)
    add(P,f,c)
def seven():
    for j,(x,y) in enumerate([(163,424),(349,424),(87,255),(256,255),(425,255),(163,87),(349,87)]):
        flower(pt(x,y),82,5,(214,214,214),.926,(166,166,166),j*.13)
def grass(n,dry=False,short=False):
    for j in range(n):
        x=256 if not j else R.uniform(17,495)
        p=pt(x,-4,R.uniform(-99,29));h=R.uniform(133,408 if not short else 215)
        if not j:twig(p,p+pt(0,27),3,2,(112,115,41),False)
        col=R.choice([(157,133,81),(193,163,98),(176,150,87),(138,126,69)]) if dry else R.choice([(101,126,46),(82,107,39),(131,140,68),(105,123,59)])
        leaf(p,R.uniform(-.52,.52),h,R.uniform(7.7,14.4),'grass',col,tilt=R.uniform(-.6,.6))
        if not short and j%5==0:
            b=pt(x+R.uniform(-77,77),R.uniform(298,435),p[2]+39)
            bend(p,b,pt(R.uniform(-42,42),0),1.32,.68,col,n=6)
            a=R.uniform(-.54,.54);tip=b+vec(a)*R.uniform(39,81)
            q=bend(b,tip,pt(6,1),.87,.46,col,n=9)
            for l,u in enumerate(q):
                v=u+vec(a+(-1)**l*.63)*R.uniform(5,18)
                twig(u,v,.45,.28,col)
                leaf(v,a+(-1)**l*.39,R.uniform(8,19),3.7,'grass',(207,181,114) if dry else (160,156,78))

def palmate(p,ang,L,W,k):
    n=72;nr=9
    f=R.randrange(4);t,a=np.meshgrid(np.linspace(.007,1,nr),np.linspace(-pi,pi,n+1),indexing='ij')
    if k=='map':
        phase=a*5.63+.12*np.sin(a*4+f)
        edge=.67+.345*np.maximum(0,(pi-abs((phase+pi)%tau-pi))/pi)**1.9
        edge*=1-.56*(abs(a)/pi)**3+.078*np.sin(21*a+f)+.037*np.cos(39*a)
    else:
        phase=a*9.3
        edge=.938+.064*np.cos(phase)+.025*np.sin(38*a+f)-.284*np.exp(-((abs(a)-pi)/.33)**2)
    d=vec(ang);v=vec(ang+pi/2)
    tilt=R.uniform(-.97,.97);r=t*edge
    x=L*((.42 if k=='map' else .39)+.58*r*np.cos(a));y=W*r*np.sin(a)*.59
    vein=np.clip((np.cos(phase)-.87)*7.5,0,1)
    z=L*(.108*r*r+.033*np.sin(4*a+f)*t-.023*vein*t+.012*np.sin(a*15)*t**3)+y*sin(tilt)
    P=p+x[...,None]*d+y[...,None]*v*cos(tilt);P[:,:,2]+=z
    fac=1+.192*vein+.068*np.cos(4*a+t*8)+.035*np.sin(a*12+t*21)
    if k=='ger':fac-=.25*np.exp(-((t-.68)/.108)**2)
    color=np.array(leafcolors[k])*R.uniform(.74,1.22)
    C=np.c_[(fac[...,None]*color).reshape(-1,3),np.zeros(t.size),(207-vein*98).ravel()]
    add(P.reshape(-1,3),grid(nr,n+1),C)
    twig(p,p+.42*L*d,1.06,.53,(101,122,53),False)
def heads(count):
    base=pt(256,-6,-64)
    stem=bend(base,pt(245,283,-23),pt(R.uniform(-36,37),0),4,2,(74,101,47),n=10)
    for j in range(count):
        y=82+j*347/(count-1)
        x=256+(-1)**j*R.uniform(41,174) if j+1<count else 256+R.uniform(-25,25)
        p=pt(x,y,R.uniform(-28,53));q=bend(stem[int(j*7/count)],p,pt((-1)**j*46,-10,0),2.3,1.33,(84,99,47))
        for l in range(21):
            t=l*2.399963;d=math.sqrt(l)*13.2
            c=p+vec(t)*d+pt(0,0,(60-d)*.48)
            twig(p,c,1,.58,(95,103,50))
            flower(c,R.uniform(13,22),5,(191,191,191),.99,(163,163,163))
def prairie(i,n):
    grass(169 if i!=29 else 144,False,True)
    stem=(96,121,55)
    for j in range(n):
        x=R.uniform(19,493);p=pt(x,-6,R.uniform(-28,45))
        q=pt(x+R.uniform(-65,65),R.uniform(182,440),p[2]+R.uniform(0,42))
        curve=bend(p,q,pt(R.uniform(-52,52),0),2.1,1.12,stem,n=8)
        for k in range(1,7):
            leaf(curve[k],(-1)**k*R.uniform(.48,1.3),R.uniform(36,74),R.uniform(7,15),'epi',stem)
        if i==26:flower(q,R.uniform(15,26),R.randint(14,21),(222,219,201),.26,(221,161,39))
        if i==27:
            for t in range(12):
                a=t*2.399963
                b=q+pt(sin(a)*46,23+cos(a)*13-8*abs(sin(a)),cos(a)*12)
                twig(q,b,.94,.46,stem)
                for k in range(9):
                    v=b+pt(R.uniform(-10,10),R.uniform(1,12),R.uniform(0,7))
                    twig(b,v,.44,.28,(141,146,81))
                    disk(v,R.uniform(1.7,3.8),(R.randint(193,235),217,194),6)
        if i==28:
            for k in range(3):
                b=q+pt(R.uniform(-29,29),R.uniform(-18,25),k*3)
                twig(curve[-2],b,.98,.59,stem)
                flower(b,R.uniform(8,15),6,(222,175,38),.62,(165,109,23))
        if i==29:
            d=vec(R.uniform(-.46,.46))
            twig(q,q+d*76,1.48,.68,(77,92,55))
            for k in range(12):
                b=q+d*(k*6.6)+pt((-1)**k*2,0,k*.24)
                for side in (-1,1):
                    leaf(b,side*R.uniform(.31,1.2),R.uniform(8,16)*(1-k*.035),7,'pet',R.choice([(105,81,151),(129,111,164),(80,65,123)]),tilt=.12)

def build(i):
    if i<10:tree(['alis','cyt','bir','will','bush'][i//2],[8,8,11,11,21,21,37,39,21,21][i])
    elif i<12:shrubs(27 if i==10 else 14)
    elif i<14:bare([11.7,11.3][i-12])
    elif i==14:grass(404)
    elif i==15:seven()
    elif i<24:tree(['map','pur','hed','ger'][(i-16)//2],[7,7,15,15,34,34,10,10][i-16])
    elif i<26:heads(11)
    elif i<30:prairie(i,[47,30,44,49][i-26])
    else:grass(449,True)

def generate(i):
    global vs,fs,cs,size,I,R
    I=i;R=random.Random(23666+i*59);vs=[];fs=[];cs=[];size=0
    build(i)
    p=np.vstack(vs);f=np.vstack(fs);c=np.clip(np.vstack(cs),0,255)
    x,y,z=p.T
    if i==31:
        x+=91*(y/490)**2+15*np.sin(y/133)*np.cos((x-210)*.019)
        y*=1-.144*(x-256)/410
    if i==19:
        x+=55*np.sin(y/104)
    x-=256
    x[:]=np.where(x<0,x*(-245/min(x)),x*(245/max(x)))
    x+=256
    y*=501/max(y)
    if i!=15:
        if i in (0,1,2,3,4,5,6,7,8,9,11,12,13,16,17,18,19,20,21,22,23,24,25):
            bottom=min(y[6:])
            if bottom<6:
                delta=7-bottom
                y[6:]=delta+y[6:]*(1-delta/501)
                y[3:6]=y[6:9]
    else:y[:]=11+(y-min(y))*490/np.ptp(y)
    s=init();o=mesh(key(i),(p-[256,0,0])*(.6/512),f,c)
    img=raster(o,c)
    mask=img[:,:,3]>0
    print(key(i),len(f),round(mask.mean()*100,2),mask[-1,256],flush=True)
    np.save(tmp/(key(i)+'.npy'),img)
    png(tmp/(key(i)+'.png'),img[:,:,:4])
    bpy.context.preferences.filepaths.save_version=0
    if '--draft' not in args:bpy.ops.wm.save_as_mainfile(filepath=str(out/(key(i)+'.blend')),compress=True)
if '--make' in args:
    for i in ids:generate(i)

def sphere(i):
    s=init();s.render.film_transparent=False;s.render.resolution_x=s.render.resolution_y=368
    s.world=bpy.data.worlds.new('Juillet');s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs[0].default_value=(.78,.87,1,1);s.world.node_tree.nodes['Background'].inputs[1].default_value=1.1
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.cycles.samples=4;s.cycles.max_bounces=2;s.cycles.transparent_max_bounces=28;s.cycles.use_denoising=True
    sun=bpy.data.lights.new('Soleil','SUN');sun.energy=5;sun.angle=.11
    ob=bpy.data.objects.new('Juillet',sun);s.collection.objects.link(ob);ob.rotation_euler=(.39,-.54,-.58)
    cam=s.camera;cam.location=(0,-4,1.64);cam.rotation_euler=(Vector((0,0,1))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=2.36
    rng=random.Random(9217+i)
    V=[];F=[];uv=[]
    for j in range(60):
        z=2*(j+.5)/60-1;ang=j*2.399963;rad=math.sqrt(1-z*z)
        d=Vector((cos(ang)*rad,sin(ang)*rad,z));side=d.cross(Vector((0,0,1))).normalized()
        a=rng.uniform(-1.43,1.43);v=(side*cos(a)+d.cross(side)*sin(a))*.3
        start=Vector((0,0,1))+d*(.015 if j%8==0 else .40)
        t=rng.uniform(-1.04,1.04);d=d*cos(t)+d.cross(v.normalized())*sin(t)
        V.extend([start-v,start+v,start+d*.6+v,start+d*.6-v]);F.append(tuple(4*j+k for k in range(4)))
        uv.extend([(0,0),(1,0),(1,1),(0,1)])
    me=bpy.data.meshes.new('60 cartes');me.from_pydata(V,[],F);me.update()
    me.uv_layers.new().data.foreach_set('uv',np.array(uv,'f').ravel())
    o=bpy.data.objects.new('2 m',me);s.collection.objects.link(o)
    m=bpy.data.materials.new('Rameau');m.use_nodes=True;me.materials.append(m)
    nt=m.node_tree;link=nt.links.new;bs=nt.nodes['Principled BSDF']
    bs.inputs['Roughness'].default_value=.73
    tx=nt.nodes.new('ShaderNodeTexImage');tx.image=bpy.data.images.load(str(tmp/(key(i)+'.png')))
    link(tx.outputs[0],bs.inputs[0]);link(tx.outputs[0],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=.21;cmp=nt.nodes.new('ShaderNodeMath');cmp.operation='GREATER_THAN';cmp.inputs[1].default_value=.46
    link(tx.outputs[1],cmp.inputs[0]);link(cmp.outputs[0],bs.inputs['Alpha'])
    normal=nt.nodes.new('ShaderNodeNormalMap');normal.inputs[0].default_value=.79
    tx2=nt.nodes.new('ShaderNodeTexImage');tx2.image=bpy.data.images.load(str(tmp/(key(i)+'_n.png')));tx2.image.colorspace_settings.name='Non-Color'
    link(tx2.outputs[0],normal.inputs[1]);link(normal.outputs[0],bs.inputs['Normal'])
    s.render.filepath=str(tmp/('boule_'+key(i)+'.png'));bpy.ops.render.render(write_still=True)
if '--balls' in args:
    for i in ids:
        png(tmp/(key(i)+'_n.png'),np.load(tmp/(key(i)+'.npy'))[:,:,4:7]);sphere(i)

def finish():
    summary=[]
    for group in range(2):
        name=['feuillage14','fleurs14'][group]
        cases=[np.load(tmp/(key(i)+'.npy')) for i in range(group*16,group*16+16)]
        for j,c in enumerate(cases):
            alpha=c[:,:,3]!=0
            x=alpha.mean()*100
            y0,x0=np.where(alpha)
            covered=(12<=x<=20 if group==0 and j in [12,13] else 45<=x<=65)
            valid=y0.min()>=8 and x0.min()>=8 and x0.max()<504 and (alpha[-1,256] or (j==15 and group==0))
            assert not (c[:,:,:3].max(2)==0).any()
            summary.append(f'{name} {j+1:02} {x:.2f} % '+('OK' if covered and valid else 'REVOIR'))
        img=np.vstack([np.hstack(cases[r:r+4]) for r in range(0,16,4)])
        for k,sl in [('couleur',slice(0,4)),('normales',slice(4,7)),('relief',slice(7,10))]:png(out/(name+'_'+k+'.png'),img[:,:,sl])
        def reduce(a):
            return a.reshape(256,8,256,8,-1).mean((1,3))
        alpha=img[:,:,3:4]/255
        mini=reduce(img[:,:,:3]*alpha+[201,209,218]*(1-alpha))
        png(rd/(name+'_256.png'),mini.astype('B'))
    (rd/'lot14_controle.txt').write_text('\n'.join(summary),encoding='utf8')
    print('\n'.join(summary))
if '--atlas' in args:finish()

