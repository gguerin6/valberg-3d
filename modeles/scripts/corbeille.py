import bpy,bmesh,numpy as np,math,json,struct
from math import sin,cos,pi
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES'
s.cycles.samples=6
s.view_settings.look='AgX - Medium High Contrast'
parent=bpy.data.objects.new('corbeille',None)
s.collection.objects.link(parent);parent.empty_display_size=.1
N=2048
V,F,U,S=[],[],[],[]
lods=[]
def face(ids,coords,smooth=False):
    F.append(ids);U.extend(coords);S.append(smooth)
def quad(a,b,c,d):return [(a,b),(c,b),(c,d),(a,d)]
def planar(ids,x,y,scale):
    return [(x+V[i][0]*scale,y+V[i][1]*scale) for i in ids]
path=[(.189,0),(.189,.048),(.23,.048),(.235,.054),(.235,.093),(.206,.093),(.206,.714),(.235,.714),(.235,.754),(.23,.76),(.175,.76),(.168,.75),(.168,.086)]
D=np.r_[0,np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]*128+585
def turn(p,n,lid=False):
    a=len(V)
    for r,z in p:
        V.extend([(r*cos(2*pi*(j-(.5 if n==16 else 0))/n),r*sin(2*pi*(j-(.5 if n==16 else 0))/n),z) for j in range(n)])
    for t in range(2):
        ids=list(range(a+t*n*(len(p)-1),a+t*n*(len(p)-1)+n))
        if not t:ids.reverse()
        if lid:uv=planar(ids,1310 if t else 1465,661,256)
        elif t and n==8:uv=planar(ids,530,880,300)
        else:uv=planar(ids,1680 if t else 1570,648,200)
        face(ids,uv)
    for i,((r,z),(R,Z)) in enumerate(zip(p,p[1:])):
        for j in range(n):
            h=a+i*n+j;k=a+i*n+(j+1)%n
            ids=[h,k,k+n,h+n]
            if lid:
                if i==0 and len(p)>2:uv=quad(1240+j*400/n,753,1240+(j+1)*400/n,758)
                else:uv=planar(ids,1310,661,256)
            elif (r,z) in path and (R,Z) in path and (r,z)!=(.235,.093) and (R,Z)!=(.235,.714) or len(p)==13:
                lo=D[path.index((r,z))];hi=D[path.index((R,Z))]
                w=2*pi*r*128
                uv=quad(1015+j*w/n,lo,1015+(j+1)*w/n,hi)
            else:
                uv=quad(20+384*j/n,790+z*250,20+384*(j+1)/n,790+Z*250)
            face(ids,uv,abs(R-r)<.01)
def post(j,angle,x,w,t,z0,z1,b,wood=False,segments=8):
    u=w/2;v=t/2
    pts=[(-u,v-b),(-u,-v+b),(-u+b,-v),(u-b,-v),(u,-v+b),(u,v-b),(u-b,v),(-u+b,v)]
    if segments==4:pts=[(-u,v),(-u,-v),(u,-v),(u,v)]
    if segments==3:pts=[(-u,v),(-u,-v),(u,0)]
    a=len(V);n=len(pts)
    for z in [z0,z1]:
        V.extend([((x+i)*cos(angle)-q*sin(angle),(x+i)*sin(angle)+q*cos(angle),z) for i,q in pts])
    x0=12+62*j if wood else 1790+90*j
    scale=256
    y0=590
    d=0
    for i in range(n):
        k=(i+1)%n
        end=d+math.dist(pts[i],pts[k])*scale
        face([a+i,a+k,a+k+n,a+i+n],quad(x0+d,y0,x0+end,y0+(z1-z0)*scale))
        d=end
    for side in range(2):
        js=list(range(n)) if side else list(reversed(range(n)))
        face([a+side*n+i for i in js],[(x0+9+side*25+pts[i][0]*scale,y0+(z1-z0)*scale+17+pts[i][1]*scale) for i in js])
def finish(level):
    mesh=bpy.data.meshes.new('corbeille_LOD'+str(level))
    mesh.from_pydata(V,[],F);mesh.update()
    mesh.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(U,dtype='f')/N).ravel())
    for poly,sm in zip(mesh.polygons,S):poly.use_smooth=sm
    obj=bpy.data.objects.new(mesh.name,mesh);s.collection.objects.link(obj)
    obj.parent=parent
    mesh.materials.append(mat)
    bpy.context.view_layer.update()
    bm=bmesh.new();bm.from_mesh(mesh)
    print(obj.name,len(mesh.loop_triangles),list(obj.dimensions),bm.calc_volume(signed=True))
    assert all(e.is_contiguous and e.is_manifold for e in bm.edges) and bm.calc_volume(signed=True)>0
    assert min(t.area for t in mesh.loop_triangles)>1e-9 and not bmesh.ops.find_doubles(bm,verts=list(bm.verts),dist=1e-6)['targetmap']
    bm.free()
    assert len(mesh.loop_triangles)<=[1500,400,60][level] and obj.dimensions.z==1
    assert min(v[2] for v in V)==0 and np.min(U)>0 and np.max(U)<N
    lods.append(obj)
    for seq in [V,F,U,S]:seq.clear()
    return obj
mat=bpy.data.materials.new('Bord_de_route')
turn(path,28)
for j in range(16):post(j,j*pi/8,.219,.026,.072,.093,.714,.003,True)
def supports(n):
    for i,angle in enumerate([pi/2,-pi/2]):post(i,angle,.201,.031,.067,.76,.949,.005,segments=n)
supports(8)
turn([(.251,.949),(.251,.968),(.245,.974),(.098,1)],28,True)
obj=finish(0)
obj.select_set(True);bpy.context.view_layer.objects.active=obj
mat.use_nodes=True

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
mapping.inputs[1].default_value=(83,83,5)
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

# Preserve every pixel outside this asset's reserved charts.
names=['lot1_couleur','lot1_ORM','lot1_normales']
def read(name):
    im=bpy.data.images.load(str(root/'textures'/(name+'.png')))
    im.colorspace_settings.name='Non-Color'
    arr=np.empty((N,N,4),'f');im.pixels.foreach_get(arr.ravel())
    bpy.data.images.remove(im)
    return arr[:,:,:3].copy()
rgb,orm,norm=map(read,names)
def paint(sl,col,rough,metal,height):
    dy,dx=np.gradient(height)
    n=np.stack([-dx,-dy,np.ones_like(dx)],axis=2)
    norm[sl]=.5+.5*n/np.linalg.norm(n,axis=2,keepdims=True)
    rgb[sl]=clip(col)
    orm[sl]=np.stack([np.maximum(.11,ao[sl]),clip(rough),metal],axis=2)
# Steel, mottled coating and polished rims.
for sl in [np.s_[574:826,1006:1216],np.s_[583:733,1236:1538],np.s_[596:701,1543:1724],np.s_[745:766,1231:1648],np.s_[580:679,1780:1944]]:
    y,x=np.mgrid[sl];f=rng.normal(size=x.shape)
    cloud=field(x,y,11,11)
    edge=np.zeros_like(f)
    if x.min()==1006:
        edge=clip(1.7-np.min(abs(y[...,None]+.5-D[[1,3,4,7,9,10,11]]),axis=2))
    if x.min()==1236:edge=clip(2.4-abs(np.hypot(x-1310,y-661)-63))
    wear=edge*clip(.32+.23*cloud+.23*f)
    lum=.012*cloud+.014*f+.06*(grain[sl]-.5)+.19*wear
    col=np.array([.207,.235,.25])+lum[...,None]
    paint(sl,col,.52+.032*f+.028*cloud-.17*wear,.38+.55*wear,.018*f+.023*cloud)
for j in range(16):
    x=12+j*62
    sl=np.s_[584:781,x-6:x+55]
    v,u=np.mgrid[sl];u=u+.5-x;v=v+.5-590
    fine=rng.normal(size=u.shape)
    t=u+field(u,v,17,60)*1.26+field(u,v,9,28)*.47
    knot=0
    for _ in range(2):
        a=u-rng.uniform(15,48);b=(v-rng.uniform(16,144))/2.1
        r=np.hypot(a,b)
        t+=a*1.65*np.exp(-r*r/34)
        knot+=.43*np.exp(-r*r/6)+.09*np.cos(3*r)*np.exp(-r*r/32)
    fibers=field(t,v,1.1,17)
    rings=(.5+.5*np.sin(t*1.64+field(u,v,10,48)*1.6))**4
    wear=clip(.2+.17*field(u,v,18,37)+.19*clip(2-np.minimum(abs(u-26.75),abs(u-43.65))))
    lum=rng.uniform(-.031,.031)+.023*fibers+.019*field(t,v,4,80)+.016*fine+.14*(grain[sl]-.5)-.063*rings-.35*knot
    col=np.array([.635,.415,.245])+lum[...,None]+wear[...,None]*[.073,.142,.197]
    rough=.62+.045*fibers+.039*fine
    height=.03*fibers-.045*rings+.011*fine-.11*knot
    metal=np.zeros_like(u)
    for pos in [10,149]:
        r=np.hypot(u-35.2,v-pos)
        head=clip(2.49-r);rim=clip(3.2-r);socket=clip(1.13-r)
        col=col*(1-rim[...,None])+(.15*rim+.35*head-.31*socket)[...,None]
        height+=.47*head-.32*socket-.18*(rim-head)
        metal+=.92*head;rough=rough*(1-head)+.4*head
    paint(sl,col,rough,metal,height)
# Lower levels use a continuous strip with baked gaps between the boards.
for arr in [rgb,orm,norm]:
    for j in range(16):
        x=12+j*62
        a=20+24*j
        tile=arr[590:749,x+26:x+45].copy()
        if arr is norm:tile[:,:,0]=.5+(tile[:,:,0]-.5)*.8
        tile=tile[np.linspace(0,158,156).round().astype(int)][:,np.linspace(0,18,21).round().astype(int)]
        arr[813:969,a+2:a+23]=tile
        for offset in [0,1,23]:
            arr[813:969,a+offset]=arr[599:755,1018]
            if arr is rgb:arr[813:969,a+offset]*=.65
    for lo,hi in [(790,813),(969,980)]:
        arr[lo:hi,20:404]=np.tile(arr[754:757,1241:1625],(9,1,1))[:hi-lo]
    arr[782:988,12:412]=np.pad(arr[790:980,20:404],((8,8),(8,8),(0,0)),mode='edge')
# Distant opening with a recessed dark centre and a metal rim.
y,x=np.mgrid[800:960,450:610]
rad=np.hypot(y-879.5,x-529.5)
rim=clip((rad-49)/2)
sl=np.s_[800:960,450:610]
rgb[sl]=np.array([.204,.232,.25])*(.15+.14*(rad/51)**2+.71*rim)[...,None]
orm[sl]=np.stack([.12+.78*rim,.91-.39*rim,.04+.38*rim],axis=2)
norm[sl]=[.5,.5,1]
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

for name,arr in zip(names,[rgb,orm,norm]):
    assert np.max(abs(read(name)[:560]-arr[:560]))<.001
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'corbeille_etape2.blend'))
turn([path[i] for i in [0,1,3,4,7,9,10,11,12]],16)
supports(4)
turn([(.251,.949),(.251,.968),(.098,1)],16,True)
finish(1)
turn([(.235,0),(.235,.76)],8)
supports(3)
a=len(V)
V.extend([(.251*cos(j*pi/4),.251*sin(j*pi/4),.949) for j in range(8)])
V.append((0,0,1))
ids=list(reversed(range(a,a+8)))
face(ids,planar(ids,1465,661,256))
for j in range(8):
    ids=[a+j,a+(j+1)%8,a+8]
    face(ids,planar(ids,1310,661,256),True)
finish(2)
dest=root/'livraison'/'corbeille'
for obj in lods[1:]:obj.hide_set(True);obj.hide_render=True
bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')))
for obj in lods:obj.hide_set(False);obj.hide_render=False
for obj in lods:
    bpy.context.view_layer.objects.active=obj
    mod=obj.modifiers.new('Triangulation','TRIANGULATE')
    mod.keep_custom_normals=True
    bpy.ops.object.modifier_apply(modifier=mod.name)
glb=dest.with_suffix('.glb')
bpy.ops.export_scene.gltf(filepath=str(glb),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_tangents=True,export_image_format='AUTO')
raw=glb.read_bytes()
doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
print(doc['materials'],[i['name'] for i in doc['images']])
assert len(doc['images'])==3 and all(i['mimeType']=='image/png' for i in doc['images'])
assert len(doc['materials'])==1 and doc['materials'][0]['occlusionTexture']['index']==doc['materials'][0]['pbrMetallicRoughness']['metallicRoughnessTexture']['index']


assert all('TANGENT' in p['attributes'] for mesh in doc['meshes'] for p in mesh['primitives'])




