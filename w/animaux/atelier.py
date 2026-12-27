# Atelier des animaux, à lancer dans Blender : volumes anatomiques -> maillage, niveaux de détail, pelage peint, squelette, animations.
# Repère de travail : x côté, y hauteur, z avant (mètres) ; dans Blender : (x, -z, y).
import bpy,numpy as np,math,os,sys,time
from mathutils import Vector,Matrix,Quaternion
F=np.float32
def st(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def mel(a,b,t):return a+(b-a)*t
# ---------- volumes ----------
class Corps:
    """champ de distance construit par ajouts doux ; x >= 0, l'autre moitié est le miroir"""
    def __init__(s,lo,hi,pas):
        s.lo=np.array(lo,F);s.pas=pas;n=np.ceil((np.array(hi)-lo)/pas).astype(int)+1;s.n=n
        s.ax=[s.lo[i]+np.arange(n[i],dtype=F)*pas for i in range(3)];s.d=np.full(n,.5,F)
    def _b(s,lo,hi):
        i=[max(0,int((lo[k]-s.lo[k])/s.pas)) for k in range(3)];j=[min(s.n[k],int((hi[k]-s.lo[k])/s.pas)+2) for k in range(3)]
        sl=tuple(slice(a,b) for a,b in zip(i,j));return sl,np.meshgrid(*[s.ax[k][sl[k]] for k in range(3)],indexing='ij',sparse=True)
    def _u(s,sl,d,k,mode='+'):
        a=s.d[sl]
        if mode=='-':d=-d;h=np.maximum(k-np.abs(a-d),0)/max(k,1e-6);s.d[sl]=np.maximum(a,d)+h*h*k*.25
        else:h=np.maximum(k-np.abs(a-d),0)/max(k,1e-6);s.d[sl]=np.minimum(a,d)-h*h*k*.25
    def cone(s,a,b,ra,rb,k=.04,ex=1.,mode='+'):
        """cône arrondi de a (rayon ra) à b (rayon rb) ; ex < 1 : aplati en largeur"""
        a=np.array(a,F);b=np.array(b,F);m=max(ra,rb)+k+.02;sl,(X,Y,Z)=s._b(np.minimum(a,b)-m,np.maximum(a,b)+m)
        e=np.array([1/ex,1,1],F);A=a*e;B=(b-a)*e;L=float((B*B).sum())+1e-9;x,y,z=X/ex-A[0],Y-A[1],Z-A[2];t=np.clip((x*B[0]+y*B[1]+z*B[2])/L,0,1)
        s._u(sl,(np.sqrt((x-B[0]*t)**2+(y-B[1]*t)**2+(z-B[2]*t)**2)-(ra+(rb-ra)*t))*(ex if ex<1 else 1),k,mode)
    def ell(s,c,r,k=.04,axes=None,mode='+'):
        """ellipsoïde ; axes : trois vecteurs (long, large, fin) pour l'orienter"""
        c=np.array(c,F);r=np.array(r,F);R=np.eye(3,dtype=F) if axes is None else rep(*axes);m=(np.abs(R.T)@r)+k+.02;sl,(X,Y,Z)=s._b(c-m,c+m)
        x,y,z=X-c[0],Y-c[1],Z-c[2];q=[(R[i,0]*x+R[i,1]*y+R[i,2]*z)/r[i] for i in range(3)];a=np.sqrt(q[0]**2+q[1]**2+q[2]**2);g=np.sqrt((q[0]/r[0])**2+(q[1]/r[1])**2+(q[2]/r[2])**2)+1e-6
        s._u(sl,a*(a-1)/g,k,mode)
    def boite(s,c,r,k=.004,mode='-'):
        c=np.array(c,F);r=np.array(r,F);sl,(X,Y,Z)=s._b(c-r-k-.02,c+r+k+.02);s._u(sl,np.maximum(np.maximum(np.abs(X-c[0])-r[0],np.abs(Y-c[1])-r[1]),np.abs(Z-c[2])-r[2])+0*X*Y*Z,k,mode)
    def bruit(s,f,sl=None):
        """relief : f(x,y,z) ajouté au champ près de la surface"""
        i=np.nonzero(np.abs(s.d)<.06);p=[s.ax[k][i[k]] for k in range(3)];s.d[i]-=f(*p).astype(F)
    def maille(s):
        import openvdb as vdb
        D=np.concatenate([s.d[:0:-1],s.d],0) if abs(s.lo[0])<1e-6 else s.d;g=vdb.FloatGrid(.5);g.copyFromArray(D.astype(F));P,_,Q=g.convertToPolygons(isovalue=0.)
        o=s.lo.copy();o[0]=-(s.n[0]-1)*s.pas if abs(s.lo[0])<1e-6 else s.lo[0];s.D=D;s.o=o;return P*s.pas+o,Q
    def ech(s,P):
        q=(P-s.o)/s.pas;i=np.clip(np.floor(q).astype(int),0,np.array(s.D.shape)-2);f=q-i;r=0
        for a in(0,1):
            for b in(0,1):
                for c in(0,1):r=r+s.D[i[:,0]+a,i[:,1]+b,i[:,2]+c]*(f[:,0] if a else 1-f[:,0])*(f[:,1] if b else 1-f[:,1])*(f[:,2] if c else 1-f[:,2])
        return r
    def normale(s,P,e=None):
        e=e or s.pas*1.2;g=np.stack([s.ech(P+np.eye(3)[k]*e)-s.ech(P-np.eye(3)[k]*e) for k in range(3)],1);return g/(np.linalg.norm(g,axis=1,keepdims=True)+1e-9)
def rep(u,v,w=None):
    u=np.array(u,F);u/=np.linalg.norm(u);v=np.array(v,F);v=v-u*(u@v);v/=np.linalg.norm(v);return np.stack([u,v,np.cross(u,v)])
# ---------- bruit et pelage ----------
def hache(i):
    n=(i[0].astype(np.int64)*73856093^i[1].astype(np.int64)*19349663^i[2].astype(np.int64)*83492791)&0xffffffff;n=(n^(n>>13))*1274126177&0xffffffff;return((n^(n>>16))&0xffff).astype(F)/65535
def vn(P):
    i=np.floor(P).astype(np.int64);f=(P-i).astype(F);f=f*f*(3-2*f);r=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):r=r+hache((i[:,0]+a,i[:,1]+b,i[:,2]+c))*(f[:,0] if a else 1-f[:,0])*(f[:,1] if b else 1-f[:,1])*(f[:,2] if c else 1-f[:,2])
    return r
def fbm(P,n=3):return sum(vn(P*2**i+i*17.3)*.5**i for i in range(n))/sum(.5**i for i in range(n))
def poils(P,D,fin,lon,n=13):
    """mèches : bruit fin moyenné le long du sens du poil"""
    return sum(vn((P+D*(t*lon))*(1/fin)) for t in np.linspace(-.5,.5,n))/n
def hexa(c):return (np.array([int(c[i:i+2],16) for i in(1,3,5)],F)/255)**2.2
# ---------- maillages Blender ----------
B=lambda P:np.stack([P[:,0],-P[:,2],P[:,1]],1)
def objet(nom,P,Q):
    m=bpy.data.meshes.new(nom);m.from_pydata(B(P).tolist(),[],[tuple(int(v) for v in q) for q in Q]);m.validate();o=bpy.data.objects.new(nom,m);bpy.context.collection.objects.link(o);return o
def coords(o):
    a=np.empty(len(o.data.vertices)*3,F);o.data.vertices.foreach_get('co',a);a=a.reshape(-1,3);return np.stack([a[:,0],a[:,2],-a[:,1]],1)
def actif(*l):
    bpy.ops.object.select_all(action='DESELECT')
    for o in l:o.select_set(True)
    bpy.context.view_layer.objects.active=l[0]
def applique(o,ty,**k):
    m=o.modifiers.new('m',ty)
    for a,v in k.items():setattr(m,a,v)
    actif(o);bpy.ops.object.modifier_apply(modifier='m')
def reduit(o,n,nom,det=None):
    """réduction par quadriques ; det : points à garder plus fins (la zone est grossie le temps du calcul)"""
    c=o.copy();c.data=o.data.copy();c.name=nom;bpy.context.collection.objects.link(c);t=sum(len(p.vertices)-2 for p in c.data.polygons);applique(c,'DECIMATE',ratio=min(1,n/t),use_collapse_triangulate=True);return c
def tube(pts,ray,n=8,bruit=0):
    """tige effilée qui suit des points ; rend sommets et faces"""
    pts=np.array(pts,float);m=len(pts);P=[];Q=[];up=np.array([.13,.2,.97])
    for i in range(m):
        d=pts[min(m-1,i+1)]-pts[max(0,i-1)];d/=np.linalg.norm(d);u=np.cross(d,up);u/=np.linalg.norm(u);w=np.cross(d,u)
        for j in range(n):
            a=j/n*2*math.pi;r=ray[i]*(1+bruit*math.sin(j*2.4+i*1.7));P.append(pts[i]+u*math.cos(a)*r+w*math.sin(a)*r)
    for i in range(m-1):
        for j in range(n):a=i*n+j;b=i*n+(j+1)%n;Q.append((a,a+n,b+n,b))
    P.append(pts[-1]+(pts[-1]-pts[-2])*.25);e=len(P)-1
    for j in range(n):Q.append(((m-1)*n+j,e,(m-1)*n+(j+1)%n))
    return np.array(P),Q
def courbe(pts,n):
    p=np.array(pts,float);p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);o=[]
    for t in np.linspace(0,len(pts)-1-1e-6,n):
        i=int(t);f=t-i;a,b,c,d=p[i:i+4];o.append(.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f**3))
    return np.array(o)
def deplie(o,marge=.006,angle=66):
    actif(o);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(angle),island_margin=marge,area_weight=.3,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
def texels(o,T):
    """position et triangle de chaque point de la texture"""
    m=o.data;m.calc_loop_triangles();U=np.empty(len(m.loops)*2,F);m.uv_layers[0].data.foreach_get('uv',U);U=U.reshape(-1,2)*T;C=coords(o);pos=np.full((T,T,3),np.nan,F)
    for t in m.loop_triangles:
        a,b,c=U[list(t.loops)];A,B_,C_=C[list(t.vertices)];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)-1).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)+1).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,T-1),min(y1,T-1)
        X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);D=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(D)<1e-9:continue
        u=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/D;v=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/D;w=1-u-v;k=(u>-.02)&(v>-.02)&(w>-.02);s=pos[y0:y1+1,x0:x1+1];s[k]=(u[...,None]*A+v[...,None]*B_+w[...,None]*C_)[k]
    return pos
def etale(I,vide,n=6):
    """déborde les couleurs autour des îlots"""
    I=I.copy();v=vide.copy()
    for _ in range(n):
        S=np.zeros_like(I);N=np.zeros(v.shape,F)
        for d in((0,1),(0,-1),(1,0),(-1,0)):
            q=np.roll(~v,d,(0,1));S+=np.roll(I*(~v)[...,None],d,(0,1));N+=q
        k=v&(N>0);I[k]=S[k]/N[k][:,None];v&=~k
    I[v]=I[~vide].mean(0);return I
def image(nom,A,chemin,srgb=True):
    T=A.shape[0];im=bpy.data.images.new(nom,T,T,alpha=False);im.colorspace_settings.name='sRGB' if srgb else 'Non-Color';b=np.ones((T,T,4),F);b[...,:3]=np.clip(A,0,1)**(1/2.2) if srgb else A;im.pixels.foreach_set(b.ravel());im.filepath_raw=chemin;im.file_format='PNG';im.save();return im
def matiere(nom,cou,nor=None,rug=.85):
    m=bpy.data.materials.new(nom);m.use_nodes=True;n=m.node_tree;p=next(x for x in n.nodes if x.type=='BSDF_PRINCIPLED');p.inputs['Roughness'].default_value=rug
    t=n.nodes.new('ShaderNodeTexImage');t.image=cou;n.links.new(t.outputs[0],p.inputs['Base Color'])
    if nor:
        t=n.nodes.new('ShaderNodeTexImage');t.image=nor;q=n.nodes.new('ShaderNodeNormalMap');n.links.new(t.outputs[0],q.inputs['Color']);n.links.new(q.outputs[0],p.inputs['Normal'])
    return m
# ---------- photo de contrôle ----------
def studio(chemin,vues,cible,W=640,H=520,sol=True):
    sc=bpy.context.scene;sc.render.engine='BLENDER_EEVEE';sc.eevee.taa_render_samples=12;sc.render.resolution_x=W;sc.render.resolution_y=H;sc.view_settings.view_transform='AgX';sc.render.film_transparent=False
    if not sc.world:sc.world=bpy.data.worlds.new('w')
    sc.world.use_nodes=True;b=sc.world.node_tree.nodes.get('Background') or sc.world.node_tree.nodes.new('ShaderNodeBackground');b.inputs[0].default_value=(.55,.68,.85,1);b.inputs[1].default_value=.75
    if 'soleil' not in bpy.data.objects:
        l=bpy.data.lights.new('soleil','SUN');l.energy=3.6;l.angle=.02;l.color=(1,.95,.86);o=bpy.data.objects.new('soleil',l);sc.collection.objects.link(o);o.rotation_euler=(.75,.35,.6);c=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));sc.collection.objects.link(c);sc.camera=c
        if sol:
            bpy.ops.mesh.primitive_plane_add(size=60);g=bpy.context.object;g.name='sol';m=bpy.data.materials.new('sol');m.use_nodes=True;next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED').inputs['Base Color'].default_value=(.13,.15,.07,1);g.data.materials.append(m)
    c=bpy.data.objects['cam'];I=[]
    for k,(az,d,h,f,*ci) in enumerate(vues):
        t=np.array(ci[0] if ci else cible,float);e=t+np.array([math.sin(az)*d,h,math.cos(az)*d]);c.location=(e[0],-e[2],e[1]);v=Vector((t[0]-e[0],-(t[2]-e[2]),t[1]-e[1]));c.rotation_euler=v.to_track_quat('-Z','Y').to_euler();c.data.lens=f;c.data.clip_start=.01
        sc.render.filepath=chemin+f'_{k}.png';bpy.ops.render.render(write_still=True);i=bpy.data.images.load(sc.render.filepath);a=np.empty(W*H*4,F);i.pixels.foreach_get(a);I.append(a.reshape(H,W,4));bpy.data.images.remove(i);os.remove(sc.render.filepath)
    col=min(3,len(I));L=[]
    while len(I)%col:I.append(np.ones_like(I[0]))
    for r in range(0,len(I),col):L.append(np.concatenate(I[r:r+col],1))
    A=np.concatenate(L[::-1],0);im=bpy.data.images.new('pl',A.shape[1],A.shape[0]);im.pixels.foreach_set(A.ravel());im.filepath_raw=chemin+'.png';im.file_format='PNG';im.save();print('image',chemin+'.png')
def table_rase():
    bpy.ops.wm.read_factory_settings(use_empty=True)
