import bpy,bmesh,math,numpy as np
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES'
s.cycles.samples=6
s.cycles.use_denoising=True
N=2048
V,F,U,charts=[],[],[],[]
def face(ids,coords):
    F.append(ids)
    U.extend(coords)
def unit(v):return v/np.linalg.norm(v)
def inset(p,r):
    a=unit(p[1]-p[0])
    out=[]
    for i,b in enumerate(p):
        a=unit(b-p[i-1]); c=unit(p[(i+1)%len(p)]-b)
        x,z=(a+c)*r/(1+a@c)
        out.append(b+[-z,x])
    return np.array(out)
def build(p,y,width,r,k):
    p=np.asarray(p,float)
    n=len(p)
    q=inset(p,r)
    metal=k>=8
    scale=165 if metal else 330
    start=len(V)
    for t,ring in [(0,q),(r,p),(width-r,p),(width,q)]:
        V.extend([(x,y+width/2-t,z) for x,z in ring])
    # Develop the perimeter along V and the length of the board along U.
    lengths=np.linalg.norm(np.roll(p,-1,axis=0)-p,axis=1)
    d=np.r_[0,np.cumsum(lengths)]*scale
    w=width*scale
    if metal:
        x0=20+(k-8)*1000; y0=414
    else:
        x0=35+675*(k%3); y0=9+116*(k//3)
    print('strip',k,x0,y0,w,d[-1])
    charts.append((k,x0,y0,w,d[-1],scale,d,False))
    def uv(t,j):
        a=[0,r,width-r,width][t]*scale
        return (x0+d[j],y0+w-a) if metal else (x0+a,y0+d[j])
    for t in range(3):
        for j in range(n):
            i=(j+1)%n
            a=start+n*t
            face([a+j,a+i,a+i+n,a+j+n],[uv(t,j),uv(t,j+1),uv(t+1,j+1),uv(t+1,j)])
    for side in range(2):
        pts=(q-q.min(axis=0))*scale
        dx,dz=pts.max(axis=0)
        if metal:
            x=1380+((k-8)*2+side)*144; z=244
        else:
            x=12+(2*k+side)*54; z=364
        charts.append((k,x,z,dx,dz,scale,d,True))
        ids=list(range(n)) if side else list(reversed(range(n)))
        face([start+side*3*n+i for i in ids],[(x+pts[i,0],z+pts[i,1]) for i in ids])
def board(x,z,b,h,k,slope=0):
    a=b/2;c=h/2;r=.006
    # Two segments per rounded long edge.
    p=[]
    for i,(u,v) in enumerate([(a-r,c-r),(-a+r,c-r),(-a+r,-c+r),(a-r,-c+r)]):
        for j in range(3):
            ang=(i+j/2)*math.pi/2
            X=u+r*math.cos(ang); Z=v+r*math.sin(ang)
            p.append((x+X-slope*Z,z+Z))
    build(p,0,1.8,.0025,k)
for i in range(5):board(-.147+.1*i,.429,.09,.042,i)
for i in range(3):
    z=.587+.124*i
    board(-.211-.21*(z-.45),z,.038,.11,5+i,.21)
frame=[(-.292,0),(-.229,0),(-.229,.012),(-.20,.105),(-.116,.337),(-.097,.356),(.096,.356),(.116,.337),(.195,.016),(.195,0),(.257,0),(.257,.014),(.249,.024),(.187,.339),(.20,.356),(.235,.356),(.263,.381),(.263,.408),(-.205,.408),(-.224,.422),(-.31274,.844),(-.352,.836),(-.268,.416),(-.257,.368),(-.230,.356),(-.192,.356),(-.185,.335),(-.282,.025),(-.292,.014)]
for i,y in enumerate([-.675,.675]):build(frame,y,.052,.0038,8+i)
mesh=bpy.data.meshes.new('banc_LOD0')
mesh.from_pydata(V,[],F)
mesh.update()
uv=mesh.uv_layers.new(name='UVMap')
uv.data.foreach_set('uv',(np.array(U,dtype='f')/N).ravel())
empty=bpy.data.objects.new('banc',None)
obj=bpy.data.objects.new(mesh.name,mesh)
for o in [empty,obj]:s.collection.objects.link(o)
obj.parent=empty
bpy.context.view_layer.objects.active=obj
obj.select_set(True)
center=(min(x for x,y,z in V)+max(x for x,y,z in V))/2
for v in mesh.vertices:v.co.x-=center
mesh.update()
bpy.context.view_layer.update()
bm=bmesh.new();bm.from_mesh(mesh)
print('triangles',len(mesh.loop_triangles),'dimensions',tuple(obj.dimensions),'volume',bm.calc_volume(signed=True))
assert len(mesh.loop_triangles)<=1500 and all(e.is_manifold and e.is_contiguous for e in bm.edges)
assert len(bmesh.ops.find_doubles(bm,verts=list(bm.verts),dist=.00001)['targetmap'])==0
assert all(f.calc_area()>1e-8 for f in bm.faces)
assert abs(obj.dimensions.y-1.8)<1e-6 and abs(max(z for x,y,z in V if x>0)-.45)<1e-6
bm.free()
for p in mesh.polygons:p.use_smooth=True
mod=obj.modifiers.new('Normales','WEIGHTED_NORMAL')
mod.weight=45
bpy.ops.object.modifier_apply(modifier=mod.name)
mat=bpy.data.materials.new('Bord_de_route')
mat.use_nodes=True
mesh.materials.append(mat)
nodes=mat.node_tree.nodes
link=mat.node_tree.links.new
def node(name,x=0,y=0):
    a=nodes.new('ShaderNode'+name);a.location=(x,y);return a
out=nodes.get('Material Output')
tmp=bpy.data.images.new('Cuisson',N,N,float_buffer=True)
tmp.colorspace_settings.name='Non-Color'
target=node('TexImage');target.image=tmp
coord=node('TexCoord')
mapping=node('VectorMath');mapping.operation='MULTIPLY'
mapping.inputs[1].default_value=(5,87,87)
link(coord.outputs['Object'],mapping.inputs[0])
noise=node('TexNoise');noise.inputs['Scale'].default_value=1
noise.inputs['Detail'].default_value=4
link(mapping.outputs[0],noise.inputs[0])
emit=node('Emission')
link(noise.outputs[0],emit.inputs[0]);link(emit.outputs[0],out.inputs[0])
def bake(kind):
    nodes.active=target
    bpy.ops.object.bake(type=kind,margin=5,margin_type='EXTEND')
    arr=np.empty((N,N,4),'f');tmp.pixels.foreach_get(arr.ravel())
    return arr[:,:,0].copy()
grain=bake('EMIT')
s.cycles.samples=24
ao=bake('AO')
print('baked',grain.max(),ao.max())
np.savez(root/'rendus'/'banc_passes.npz',grain=grain,ao=ao)
# Procedural surface finishing in atlas space, using the Cycles noise and AO bakes.
nodes.clear()
bpy.data.images.remove(tmp)
rgb=np.full((N,N,3),.35,'f')
orm=np.empty_like(rgb);orm[:]=[1,.65,0]
norm=np.empty_like(rgb);norm[:]=[.5,.5,1]
rng=np.random.default_rng(216)
clip=lambda a:np.clip(a,0,1)
def field(x,y,dx,dy):
    x=x/dx+20;y=y/dy+20
    i=np.floor(x).astype(int);j=np.floor(y).astype(int)
    a=x-i;b=y-j
    a=a*a*(3-2*a);b=b*b*(3-2*b)
    f=rng.normal(size=(j.max()+2,i.max()+2))
    return (f[j,i]*(1-a)+f[j,i+1]*a)*(1-b)+(f[j+1,i]*(1-a)+f[j+1,i+1]*a)*b
for k,x,y,w,h,scale,d,end in charts:
    metal=k>=8
    if metal and not end:w,h=h,w
    sy,sx=np.s_[int(y)-6:int(y+h)+7,int(x)-6:int(x+w)+7]
    v,u=np.mgrid[sy,sx]
    u=u+.5-x;v=v+.5-y
    fine=rng.normal(size=u.shape)
    f=field(u,v,6,6)
    g=grain[sy,sx]-.5
    occ=ao[sy,sx]
    if metal:
        wear=clip((1.6-np.minimum(v,h-v))*.7) if not end else clip((.86-occ)*2)
        wear=wear*clip(.32+.32*f+.17*fine)
        col=np.array([.204,.23,.242])+(f*.012+fine*.013+g*.055+wear*.22)[...,None]
        rough=.55+.05*f+.04*fine-wear*.23
        metallic=.34+.56*wear
        height=.018*fine+.025*f
    else:
        drift=field(u,v,63,18)
        t=v+drift*1.65+field(u,v,26,8)*.48
        knots=0
        if end:
            t=np.hypot(u-4,v+5)*1.3+.38*f
        else:
            for ci in range(6):
                a=rng.uniform(35,w-35);b=rng.uniform(0,h)
                dx=(u-a)/2.45;dy=v-b
                rad=np.hypot(dx,dy)
                t+=dy*1.8*np.exp(-rad**2/46)
                knots+=np.exp(-rad**2/6)*.52+np.exp(-rad**2/37)*.13*np.cos(rad*3)
        fibers=field(u,t,18,1.05)
        rings=(.5+.5*np.sin(t*1.53+field(u,v,52,9)*1.9))**4
        streak=field(u,t,94,4)
        wear=clip(.23+.19*drift+.08*f)
        if not end:
            edge=np.min(abs(v[...,None]-d[::3]),axis=2)
            wear+=.32*clip(1.7-edge)*clip(.62+f*.23)
        tint=[.01,-.023,.018,-.012,.025,.012,-.018,.003][k]
        lum=tint+.026*fibers+.024*streak+.018*fine+.14*g-.065*rings-.35*knots
        col=np.array([.635,.415,.245])+lum[...,None]+wear[...,None]*[.073,.142,.197]
        if end:col*=.9
        rough=.61+.055*fibers+.055*wear+.035*fine
        height=.035*fibers-.045*rings+.014*fine-.11*knots
        metallic=np.zeros_like(u)
        if not end:
            mid=(d[2]+d[3])/2 if k<5 else (d[-2]+d[-1])/2
            for pos in (.225*scale,1.575*scale):
                a=u-pos;b=v-mid
                r=np.hypot(a,b)
                socket=clip(1.48-r)
                head=clip(3.43-r)
                rim=clip(4.21-r)
                height+=.66*head-.31*socket-.27*(rim-head)
                col=col*(1-rim[...,None])+(.17*rim+.38*head-.35*socket)[...,None]*[.99,1,1.02]
                metallic+=head*.96
                rough=rough*(1-head)+.36*head
    gy,gx=np.gradient(height)
    n=np.stack([-gx,-gy,np.ones_like(gx)],axis=-1)
    norm[sy,sx]=.5+.5*n/np.linalg.norm(n,axis=2,keepdims=True)
    rgb[sy,sx]=clip(col)
    orm[sy,sx]=np.stack([np.maximum(.17,occ),clip(rough),metallic],axis=2)
def texture(name,arr,y):
    im=bpy.data.images.new(name,N,N,alpha=False)
    im.colorspace_settings.name='Non-Color'
    data=np.ones((N,N,4),'f');data[:,:,:3]=arr
    im.pixels.foreach_set(data.ravel())
    im.filepath_raw=str(root/'textures'/(name+'.png'))
    im.file_format='PNG';im.save()
    if name.endswith('couleur'):im.colorspace_settings.name='sRGB'
    im.reload();im.pack()
    tex=node('TexImage',-800,y);tex.image=im
    return tex.outputs[0]
color=texture('lot1_couleur',rgb,480)
packed=texture('lot1_ORM',orm,160)
normal=texture('lot1_normales',norm,-200)
sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
shader=node('BsdfPrincipled',0,400)
for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
ao_node=node('Group',-180,0);ao_node.node_tree=group
link(sep.outputs[0],ao_node.inputs[0])
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'

s.render.engine='CYCLES'
s.cycles.samples=10
s.cycles.use_denoising=True
s.render.resolution_x=1200
s.render.resolution_y=900
s.render.resolution_percentage=100
s.world=bpy.data.worlds.new('Studio')
s.world.color=(.35,.39,.45)
s.render.image_settings.file_format='PNG'
def save():
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'banc_etape2.blend'))
save()
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0002))
bpy.context.object.data.materials.append(bpy.data.materials.new('Sol'))
for pos,power,size in [((2,-2,4),245,3),((-2,2,3),145,2)]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    l=bpy.context.object
    l.data.energy=power
    l.data.shape='DISK'
    l.data.size=size
    l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add()
cam=s.camera=bpy.context.object
cam.data.type='ORTHO'
def render(name,d,w,target=(0,0,.445)):
    cam.location=Vector(target)+Vector(d)
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=w
    s.render.filepath=str(root/'rendus'/('banc_02_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
render('avant',(3,-2,1.35),2.27)
render('arriere',(-3,2,1.15),2.27)

render('detail',(1,-1.2,1.4),.76,(0,-.66,.47))

