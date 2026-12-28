import bpy,sys,struct,zlib,math
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
folder=root/'rendus';out=root/'livraison'/'surfaces';out.mkdir(exist_ok=True,parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version=0
names=['pave_beuil','pierre_beuil','bardeaux_beuil','tole_rouillee']
N=2048
def save(p,a):
    a=np.clip(a+.5,0,255).astype('uint8')[::-1]
    h,w=a.shape[:2]
    def chunk(t,x):return struct.pack('>I',len(x))+t+x+struct.pack('>I',zlib.crc32(t+x))
    buf=np.zeros((h,1+a.size//h),'uint8');buf[:,1:]=a.reshape(h,-1)
    p.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2 if a.ndim==3 else 0,0,0,0))+chunk(b'IDAT',zlib.compress(buf.tobytes(),3))+chunk(b'IEND',b''))
def clip(x):return np.clip(x,0,1)
def mix(a,b,x):return a+(b-a)*x
def noise(n,m=None,seed=0):
    m=m or n
    a=np.random.default_rng(seed+81*n+m).standard_normal((m,n),dtype='f')
    def axis(q):
        t=np.linspace(0,q,N,dtype='f');i=t.astype('i');f=t-i.astype('f')
        return i%q,(i+1)%q,f*f*(3-2*f)
    i,j,u=axis(n);k,l,v=axis(m)
    a=mix(a[:,i],a[:,j],u)
    return mix(a[k],a[l],v[:,None])
Y,X=np.mgrid[0:N,0:N].astype('f')/(N-1)
def hash2(i,j):
    return np.sin(i*42.486+j*37.13+2.7)*.5+np.cos(i*33.987-j*17.98)*.5
def model_bake(title,h):
    # Regular relief mesh. Orthographic height bake by interpolation on actual Blender triangles.
    q=512
    idx=np.round(np.linspace(0,N-1,q+1)).astype(int)
    z=h[idx[:,None],idx]
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=q,y_subdivisions=q,size=3)
    obj=bpy.context.object;obj.name=title
    me=obj.data
    xyz=np.empty((len(me.vertices),3),'f');me.vertices.foreach_get('co',xyz.ravel())
    ix=np.rint((xyz[:,:2]+1.5)*(q/3)).astype(int)
    xyz[:,2]=z[ix[:,1],ix[:,0]]*.001
    me.vertices.foreach_set('co',xyz.ravel());me.update()
    me.vertices.foreach_get('co',xyz.ravel());z[ix[:,1],ix[:,0]]=xyz[:,2]*1000
    me.calc_loop_triangles()
    a=list(me.loop_triangles[0].vertices)
    diagonal=abs(ix[a[0],0]-ix[a[-1],0])
    t=np.interp(np.arange(N),idx,np.arange(q+1)).astype('f')
    x=np.minimum(t.astype(int),q-1);u=t-x.astype('f');v=u[:,None];y=x[:,None]
    A=z[y,x];B=z[y,x+1];C=z[y+1,x];D=z[y+1,x+1]
    if any((ix[i]==[0,0]).all() for i in a) and any((ix[i]==[1,1]).all() for i in a):
        res=A+u*(B-A)+v*(C-A)+np.minimum(u,v)*(A+D-B-C)
    else:res=A+u*(B-A)+v*(C-A)+np.maximum(0,u+v-1)*(A+D-B-C)
    bpy.ops.wm.save_as_mainfile(filepath=str(folder/(title+'_relief.blend')),compress=True)
    bpy.data.objects.remove(obj,do_unlink=True);bpy.data.meshes.remove(me)
    return res
def stone():
    # Anisotropic, weighted, jittered cells, including small packing pieces
    u=10*X+.09*noise(6)+.047*noise(21)+.024*noise(69)+.011*noise(184)
    v=16*Y+.114*noise(7)+.072*noise(24)+.034*noise(63)+.017*noise(143)
    ix=np.floor(u);iy=np.floor(v)
    best=np.full_like(u,99);second=best.copy();id0=best.copy()
    for i in [-1,0,1]:
        for j in [-1,0,1]:
            a=(ix+i)%10;b=(iy+j)%16
            key=hash2(a,b)
            dx=abs(u-ix-i-.5-.40*hash2(a+2,b+6))
            dy=abs(v-iy-j-.5-.37*hash2(a+5,b+9))
            d=(dx**3+dy**3)**.333333-.224*key
            id0=np.where(d<best,a+b*10,id0)
            second=np.minimum(second,np.maximum(best,d));best=np.minimum(best,d)
    return (second-best)*.5,id0
def bake(i):
    name=names[i];print(name,flush=True)
    broad=noise(5);med=noise(22);n=noise(76);fine=noise(238);dust=noise(1821);sand=noise(883)
    metal=np.zeros_like(X)
    if i==0:
        # pavers with complementary shoulders and necks
        u=10*X;v=18*Y
        w=.105*np.tanh(3.2*np.cos(2*np.pi*u))
        V=v+w;row=np.floor(V)
        U=u+.5*(row%2)+.052*np.sin(2*np.pi*v)
        d=np.minimum(np.minimum(U%1,1-U%1)*202,np.minimum(V%1,1-V%1)*112)
        d+=.52*fine+.42*sand+.35*dust
        block=hash2(np.floor(U)%10,row%18)
        t=clip((d-1.6)/4.3)
        h=5*t+.21*n+.24*sand+.19*dust+t*(block*1.1+.2*fine)
        col=171+6*block+5*med+4*broad+4*n+5*fine+8*sand+10*dust-23*clip((med+.73*n+.52*fine-1.31)*2)
        rgb=np.stack([col+10+3*block,col+2,col],2)
        rgb-= (1-t)[:,:,None]*[52,47,45]
        ao=.69+.31*t;rough=.82
    elif i==1:
        d,key=stone();t=clip((d-.036+.006*fine)/.062)
        tone=hash2(key,2);ochre=clip(.36+.67*hash2(key,5));tilt=hash2(key,11)
        h=model_bake(name,t*(10+4*tone+2*n+1.6*med-4*clip((.16-d)*6)))+.69*fine+.39*sand+.22*dust
        pits=clip((-1.2*sand-.7*dust-.6*fine-1.75)*2)
        h-=1.1*pits
        col=148+tone*21+6*broad+8*med+6*n+7*fine+9*sand+7*dust-26*pits
        rgb=np.stack([col+27*ochre,col+4*ochre,col-26*ochre],2)
        mortar=157+7*n+6*med+10*sand+8*dust
        rgb=mix(np.stack([mortar+6,mortar+2,mortar-6],2),rgb,t[:,:,None])
        ao=.79+.21*t-.12*pits;rough=.83
    elif i==2:
        rows=10;hh=np.full_like(X,-10);tone=np.zeros_like(X);wood=tone.copy();edge=tone.copy();lap=tone.copy()
        fibre=noise(681,9);slit=noise(1123,21)
        warp=noise(38,9)*.018+noise(86,19)*.006
        for j in range(rows):
            count=16+(j*7)%6
            u=count*X+warp+noise(11,1,j)*.137+.37*j
            col=np.floor(u)%count;r=hash2(col,j)
            v=(rows*Y-j-.114*r-.026*hash2(col,j+8)*(u%1-.5)-.011*fibre-.044*noise(43,3,j)-.012*n-.012*fine+.24)%rows-.24
            e=np.minimum(u%1,1-u%1)
            ok=(v>=0)&(v<1.38)&(e>.014)&(18-14*v+1.6*r>hh)
            hh=np.where(ok,18-14*v+1.6*r,hh)
            tone=np.where(ok,r,tone)
            lap=np.where(ok,clip((v-.83)*5),lap)
            wood=np.where(ok,(u%1),wood)
            edge=np.where(ok,clip(v*26)*clip((e-.013)*32),edge)
        split=clip((-fibre-.36*slit-1.04)*4)*clip((noise(110,6)+.1)*2)
        grooves=noise(335,31)+.4*noise(712,47)
        h=model_bake(name,hh-1.4*(1-edge))*.73+.27*hh+.56*fibre+.28*slit+.25*sand+.16*dust-2.7*split+.19*grooves
        col=129+23*tone+6*med+6*n+11*fibre+10*slit+9*grooves+6*dust+5*sand-42*split
        rgb=np.stack([col+12,col+1,col-12],2)
        ao=.49+.51*edge-.24*split-.37*lap;rough=.81
    else:
        phase=2*np.pi*26*X
        overlap=clip((X%0.5-.486)*250)
        h=9+9*np.cos(phase)+1.55*overlap+.08*sand+.07*dust
        ox=clip(.89+.19*noise(21,4)+.18*med+.13*n+.17*fine+.11*sand+.15*dust+.15*np.sin(phase))
        rust=99+9*med+5*broad+9*n+7*fine+6*sand+7*dust
        zinc=161+6*n+7*fine+5*dust
        rgb=mix(np.stack([zinc,zinc+1,zinc+2],2),np.stack([rust+39,rust-15,rust-31],2),ox[:,:,None])
        rr=np.hypot(((X*13+.5)%1-.5)*154,((Y*3+.25)%1-.5)*666)
        stud=clip((6-rr)*1.5);h+=3*stud+.18*ox*fine
        rgb=mix(rgb,np.stack([zinc,zinc,zinc],2),stud[:,:,None])
        metal=.79-.69*ox+.09*stud;rough=.41+.37*ox;ao=.99-.18*clip((9-rr)*.4)*(1-stud)
    # mesh and analytic layers use positive Y upwards
    for a in [rgb,h,ao,metal]:a[-1]=a[0];a[:,-1]=a[:,0]
    def grad(a,ax):return (np.roll(a,-1,ax)-np.roll(a,1,ax))*.5
    scale=(N-1)/(3000 if i in (1,2) else 2000)
    z=h[:-1,:-1];dx=grad(z,1)*scale;dy=grad(z,0)*scale
    length=np.sqrt(dx*dx+dy*dy+1)
    normal=np.pad(np.stack([-dx/length,-dy/length,1/length],2),((0,1),(0,1),(0,0)),mode='wrap')
    orm=np.stack([clip(ao-.024*abs(dust)),clip(rough+.035*n+.029*sand),metal],2)
    for suffix,data in [('couleur',rgb),('normales',127.5+127.5*normal),('ORM',255*orm),('hauteur',255*(h-h.min())/np.ptp(h))]:
        data[-1]=data[0];data[:,-1]=data[:,0];save(out/(name+'_'+suffix+'.png'),data)
    L=np.maximum(0,normal@np.array([.78,-.32,.53],'f'))
    lit=rgb*np.sqrt((.36+1.27*L)*orm[:,:,0])[:,:,None]
    save(folder/(name+'_detail.png'),lit[532:1172,610:1250])
    tile=lit.reshape(256,8,256,8,3).mean(axis=(1,3))
    save(folder/(name+'_4x4.png'),np.tile(tile,(4,4,1)))
for i in range(4):
    if len(sys.argv[sys.argv.index('--')+1:])==0 or str(i) in sys.argv[sys.argv.index('--')+1:]:bake(i)

