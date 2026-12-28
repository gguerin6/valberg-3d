from pathlib import Path
exec((Path(__file__).parent/'beuil_geo.py').read_text(encoding='utf-8-sig'))
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.samples=4;s.cycles.max_bounces=3;s.cycles.use_denoising=True
s.world=bpy.data.worlds.new('Ciel');s.world.color=(.57,.66,.85)
s.view_settings.look='AgX - Medium High Contrast'
s.render.resolution_x=1120;s.render.resolution_y=650;s.render.resolution_percentage=100
def obj(name,data):
    o=bpy.data.objects.new(name,data);s.collection.objects.link(o);return o
def clear():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
parts={}
for i in [0,1,2,4,5,6,7,8]:
    bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(names[i]+'.glb')))
    bpy.context.view_layer.update()
    o=bpy.data.objects[names[i]+'_LOD0'];m=o.data;m.transform(o.matrix_world);parts[i]=m
    clear()
def place(i,p,rotation=0,mirror=False):
    o=obj(names[i],parts[i]);o.location=p;o.rotation_euler.y=rotation
    if mirror:o.scale.y=-1
def finish(tag,position,target,width):
    cam=obj('Camera',bpy.data.cameras.new('Camera'));cam.location=position
    cam.rotation_euler=(Vec(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=width;s.camera=cam
    light=obj('Soleil',bpy.data.lights.new('Soleil','SUN'))
    light.data.energy=3.45;light.data.angle=.13;light.rotation_euler=Vec((5,2,5)).to_track_quat('Z','Y').to_euler()
    s.render.filepath=str(folder/('lot10_'+tag+'.png'));bpy.ops.render.render(write_still=True);clear()

def surface(n):
    m=bpy.data.materials.new(n);m.use_nodes=True
    nt=m.node_tree;link=nt.links.new;shader=nt.nodes['Principled BSDF']
    def tex(k):
        a=nt.nodes.new('ShaderNodeTexImage');a.image=bpy.data.images.load(str(root/'livraison'/'surfaces'/(n+'_'+k+'.png')))
        if k!='couleur':a.image.colorspace_settings.name='Non-Color'
        return a.outputs[0]
    link(tex('couleur'),shader.inputs[0]);nm=nt.nodes.new('ShaderNodeNormalMap')
    link(tex('normales'),nm.inputs[1]);link(nm.outputs[0],shader.inputs['Normal'])
    sep=nt.nodes.new('ShaderNodeSeparateColor');link(tex('ORM'),sep.inputs[0]);link(sep.outputs[1],shader.inputs['Roughness'])
    return m
stone=surface('pierre_beuil');ground=surface('pave_beuil')
def block(x,y,z,l,w,h,m):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=bpy.context.object;o.dimensions=(l,w,h)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.data.materials.append(m);me=o.data
    for p in me.polygons:
        k=max(range(3),key=lambda j:abs(p.normal[j]))
        for li in p.loop_indices:
            u,v,t=o.matrix_world@me.vertices[me.loops[li].vertex_index].co
            a,b=[(v,t),(-u,t),(u,v)][k];q=2 if m==ground else 3
            me.uv_layers.active.data[li].uv=(a/q,b/q)
def floor():block(0,0,-.045,9,10,.09,ground)
for j in range(6):place(0,(0,j-2.5,0))
for y in (-3.07,3.07):place(1,(0,y,-.10))
finish('rampe',(7,-2.8,1.76),(0,0,.49),6.79)
for j in range(5):
    place(2,(0,j-2,0))
    if j in [1,2,4]:list(s.objects)[-1].rotation_euler.z=pi
finish('muret',(5,-2.8,2.1),(0,0,.28),5.13)
floor()
block(-1.23,-1.85,2,2.46,3.7,4,stone)
for j in range(4):place(5,(0,0,j))
place(6,(0,-1.78,0))
for j in range(3):
    place(7,(0,-.69-j,2.046))
    place(8,(0,-.69-j,4))
finish('angle',(6,2.33,3.36),(-.56,-1.76,1.98),8.63)
floor();place(4,(0,0,0))
for t in [-1,1]:
    block(-1.3,1.506*t,1.612,2.60,.55,3.224,stone)
    block(-.10,2.26*t,1.8,.22,1.54,3.60,stone)
# continuous intrados and masonry above the entrance for the assembly only
verts=[];faces=[]
for j in range(31):
    t=-pi/2+j*pi/30
    y=1.232*sin(t);z=2.04+.80*cos(t)
    verts.extend([(.012,y,z),(.012,y,3.6),(-2.6,y,z)])
    if j:
        q=j*3;faces.extend([(q-3,q,q+1,q-2),(q-3,q-1,q+2,q)])
me=bpy.data.meshes.new("Passage");me.from_pydata(verts,[],faces);me.update();me.uv_layers.new()
for p in me.polygons:
    for li in p.loop_indices:
        x,y,z=verts[me.loops[li].vertex_index]
        me.uv_layers.active.data[li].uv=(y/3,(z-x)/3)
me.materials.append(stone);obj('Voûte',me)
for t in [-1,1]:block(-.105,1.368*t,2.82,.223,.275,1.56,stone)
finish('passage',(6,-2.03,2.35),(0,0,1.51),6.65)

