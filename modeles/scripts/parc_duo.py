from pathlib import Path
exec((Path(__file__).parent/'parc_geo.py').read_text(encoding='utf-8-sig'))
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


prev='--avant' in sys.argv
if prev:dest=folder/'parc_avant'
for i,n in enumerate(names):
    clear();obs=loadasset(n);s=studio();s.cycles.samples=6
    m=next(o.data.materials[0] for o in obs if o.name.startswith('body_LOD0'))
    nt=m.node_tree;pin=nt.nodes.get('Principled BSDF').inputs['Base Color']
    src=pin.links[0].from_socket
    mask=nt.nodes.new('ShaderNodeTexImage');mask.image=bpy.data.images.load(str(root/'textures/service_masque.png'));mask.image.colorspace_settings.name='Non-Color'
    mix=nt.nodes.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY'
    mix.inputs[2].default_value=[(.66,.813,.073,1),(.98,.37,.056,1),(.032,.286,.85,1)][i]
    nt.links.new(src,mix.inputs[1]);nt.links.new(mask.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],pin)
    for pos,power,sz in [((2,5,4),650,5),((-3,-4,4),400,4)]:
        l=obj('soft',bpy.data.lights.new('soft','AREA'));l.data.energy=power;l.data.shape='RECTANGLE';l.data.size=sz;l.data.size_y=.7;l.location=pos;l.rotation_euler=(-Vec(pos)).to_track_quat('-Z','Y').to_euler()
    for j,d in enumerate([(5,-6,2.1),(-5,6,2.2),(0,-6,.45),(6,-2,1.3)]):
        t=(0,0,[.84,.9,.615][i]);width=[4.59,6.37,5.02][i]
        if j==3:t=([1.62,2.41,1.844][i],-.235,[.706,.806,.487][i]);width=[1.92,2.29,2.09][i]
        shot(n+('_avant_' if prev else '_apres_')+str(j),t,d,width,788,442)

