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
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=4;s.cycles.max_bounces=3;s.cycles.use_denoising=True;s.render.use_persistent_data=True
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

def instance(n):
    obs=loadasset(n)
    out=[]
    for o in obs:
        if o.type=='MESH' and not o.hide_render:
            me=o.data.copy();me.transform(o.matrix_world);out.append(me)
    for o in obs:bpy.data.objects.remove(o,do_unlink=True)
    return out
def put(meshes,x,y,angle):
    for m in meshes:
        o=obj('instance',m);o.location=(x,y,0);o.rotation_euler.z=angle
clear()
s=studio();s.cycles.samples=5
for o in s.objects:
    if o.type=='LIGHT':o.location*=4;o.data.energy*=16;o.data.size*=4
catalog=['compacte','citadine','fourgon','navette','tracteur','chasse_neige','dameuse']
end=0;centers=[]
for n in catalog:
    ms=instance(n);a=-.594;rotation=Matrix.Rotation(a,4,'Z')
    pts=[(rotation@v.co).x for m in ms for v in m.vertices]
    x=end-min(pts);put(ms,x,0,a)
    end=x+max(pts)+.41
    centers.append(x)
camx=(end-.41)/2
print('FRISE',centers,camx,end)
for o in s.objects:
    if o.type=='LIGHT':o.location.x+=camx
shot('lot11_vehicules',(camx,0,1.31),(0,-5,1.76),end+.65,3376,536)
clear()
s=studio();s.cycles.samples=6
ms=[instance(n) for n in ('table_terrasse','chaise_terrasse','parasol')]
for x in [-1.604,1.604]:
    put(ms[0],x,0,0)
    for j in range(4):
        t=j*math.pi/2
        put(ms[1],x+.671*math.cos(t),.671*math.sin(t),t+math.pi+.045*(-1)**j)
    put(ms[2],x,1.309,0)
shot('lot11_terrasse',(0,.641,1.287),(2,-6,2.447),7.796,1460,834)

