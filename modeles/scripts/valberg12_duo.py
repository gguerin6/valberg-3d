import bpy,sys,math
from mathutils import Vector as Vec,Matrix
from pathlib import Path
root=Path(__file__).resolve().parents[1]
folder=root/'rendus';dest=root/'livraison'
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def obj(name,data):
    o=bpy.data.objects.new(name,data);bpy.context.scene.collection.objects.link(o);return o
def studio():
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=3;s.cycles.max_bounces=3;s.cycles.use_denoising=True;s.render.use_persistent_data=True
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.54,.59,.65);s.view_settings.look='AgX - Medium High Contrast'
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.002))
    ground=bpy.context.object;m=bpy.data.materials.new('sol');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.24,.27,.31,1);ground.data.materials.append(m)
    for v,w,d in [((5,-6,9),1700,6),((-4,4,8),2200,5),((-6,-3,4),600,3)]:
        l=obj('soft',bpy.data.lights.new('soft','AREA'));l.data.energy=w;l.data.size=d;l.location=v;l.rotation_euler=(-Vec(v)).to_track_quat('-Z','Y').to_euler()
    cam=s.camera=obj('camera',bpy.data.cameras.new('cam'));cam.data.type='ORTHO'
    return s
def shot(tag,t,d,width,w=720,h=480):
    s=bpy.context.scene;cam=s.camera;cam.data.ortho_scale=width
    cam.location=Vec(t)+Vec(d).normalized()*35;cam.rotation_euler=(-Vec(d)).to_track_quat('-Z','Y').to_euler()
    s.render.resolution_percentage=100;s.render.resolution_x=w;s.render.resolution_y=h
    s.render.filepath=str(folder/(tag+'.png'));bpy.ops.render.render(write_still=True)
def loadasset(n,k=0):
    bpy.ops.import_scene.gltf(filepath=str(dest/(n+'.glb')))
    bpy.context.view_layer.update()
    obs=list(bpy.context.selected_objects)
    for o in obs:
        if o.type=='MESH':o.hide_render='_LOD' in o.name and ('_LOD'+str(k)) not in o.name
    return obs

exec((Path(__file__).parent/'valberg12_geo.py').read_text(encoding='utf-8-sig'))
clear()
s=studio();s.cycles.samples=4
cache={};materials={}
def mesh(key):
    if key not in cache:
        obs=loadasset(key if isinstance(key,str) else names[key])
        cache[key]=[]
        for o in obs:
            if o.type=='MESH' and not o.hide_render:
                me=o.data.copy();me.transform(o.matrix_world)
                if isinstance(key,int):me.materials[0]=materials.setdefault(key<11,me.materials[0])
                cache[key].append(me)
        for o in obs:bpy.data.objects.remove(o,do_unlink=True)
    return cache[key]
def put(key,y,z=0,x=0,sy=1,rot=0):
    for me in mesh(key):
        o=obj('place',me);o.location=(x,y,z);o.scale.y=sy;o.rotation_euler.x=rot
def slab(x,y,z,d,w,h,color):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=bpy.context.object;o.name='place';o.dimensions=(d,w,h)
    m=bpy.data.materials.new('Support');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(*color,1);o.data.materials.append(m)
def tidy():
    for o in list(s.objects):
        if o.name.startswith('place'):bpy.data.objects.remove(o,do_unlink=True)

pre='avant' if '--avant' in sys.argv else 'apres'
if pre=='avant':dest=folder/'avant12b'
s.cycles.samples=6
l=obj('reflet',bpy.data.lights.new('reflet','AREA'));l.data.energy=265;l.data.shape='RECTANGLE';l.data.size=1.35;l.data.size_y=4.2;l.location=(5,.55,1.96);l.rotation_euler=Vec((-1,-.38,-.1)).to_track_quat('-Z','Y').to_euler()
for i,t,d,w in [(19,(.08,0,.37),(5,-3,2),2.34),(10,(.11,.69,2.24),(5,-2,1.45),1.37),(22,(.06,-.4,.31),(4,-3,3),1.34),(11,(.08,-.83,1.85),(5,-2,1.6),1.21),(20,(.04,-.96,.79),(6,-3,2.6),2.23),(27,(1.59,-1.47,1.17),(6,-1.64,.76),3.29)]:
    put(i,0)
    shot('v12b_'+pre+'_'+str(i),t,d,w,740,446);tidy()

