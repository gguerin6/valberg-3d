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
if '--facade' in sys.argv:
    for sign in [-1,1]:put(1,2.125*sign,sy=2.75/2.4)
    put(2,0);slab(-.066,0,2.312,.122,1.5,.224,(.31,.32,.33))
    for y in range(-3,4):put(3,y,2.461)
    for y in [-3.35,-1.47,1.47,3.35]:put(4,y,2.398)
    shot('lot12_devanture',(.58,0,1.27),(7,-2.36,1.6),8.32,1380,656);tidy()
    for level in (1.79,4.99):
        slab(.72,0,level-.079,1.44,5,.158,(.32,.292,.24))
        for j in range(5):put(6 if level>2 else 7,j-2,level,1.277)
        for y in [-2.32,0,2.32]:put(9,y,level-1.55,.217)
    for y in [-2.32,0,2.32]:
        for j in range(5):put(8,y,j,0)
    shot('lot12_balcons',(.68,0,2.97),(5,-3,1.43),8.36,1100,910);tidy()
    put('fenetre',0,.61)
    for sign in [-1,1]:put(5,sign*.76,.61,sy=sign)
    shot('lot12_fenetre',(.06,0,1.22),(5,-1.87,.85),2.398,936,667);tidy()
def human(y):
    path=[(.0,1.75),(.075,1.73),(.093,1.65),(.068,1.548),(.061,1.515),(.181,1.47),(.231,1.408),(.277,.887),(.23,.872),(.162,1.241),(.131,1.067),(.16,.907),(.162,.741),(.135,.119),(.184,0),(.059,0),(.024,.428),(0,.797)]
    me=bpy.data.meshes.new('repere')
    vs=[(.12,y+u,v) for u,v in path+ [(-u,v) for u,v in path[-2:0:-1]]]
    me.from_pydata(vs,[],[list(range(len(vs)))[::-1]]);o=obj('place',me)
    m=bpy.data.materials.new('Gris');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.028,.04,.05,1);me.materials.append(m)
if '--mob' in sys.argv:
    end=1.;human(0)
    for i in range(11,30):
        w=dims[i][1];put(i,end+w*.5);end+=w+.59
    for o in s.objects:
        if o.type=='LIGHT':o.location*=5;o.location.y+=end/2;o.data.size*=5;o.data.energy*=25
    bpy.ops.outliner.orphans_purge(do_recursive=True)
    shot('lot12_mobilier',(0,end*.5-.3,1.72),(6,-.87,1.08),end+1.6,4600,492)

