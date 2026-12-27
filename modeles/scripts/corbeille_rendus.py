import bpy
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/'corbeille.glb'))
lods=[bpy.data.objects['corbeille_LOD'+str(k)] for k in range(3)]
s=bpy.context.scene
s.view_settings.look='AgX - Medium High Contrast'
s.render.engine='CYCLES'
s.cycles.samples=6
s.render.resolution_x=720
s.render.resolution_y=820
s.render.resolution_percentage=100
s.world=bpy.data.worlds.new('Studio')
s.world.color=(.35,.39,.45)
def show(i):
    for j,obj in enumerate(lods):obj.hide_render=i!=j
show(0)
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0002))
bpy.context.object.data.materials.append(bpy.data.materials.new('Sol'))
for pos,power,size in [((2,-2,3),170,2),((-1,2,2),110,1.5)]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    l=bpy.context.object
    l.data.energy=power
    l.data.size=size
    l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add()
cam=s.camera=bpy.context.object
cam.data.type='ORTHO'
def render(name,d,w,target=(0,0,.49)):
    cam.location=Vector(target)+Vector(d)
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=w
    s.render.filepath=str(root/'rendus'/('corbeille_03_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
if '--recheck' not in __import__('sys').argv:render('avant',(3,-1.7,1.14),1.26)
if '--recheck' not in __import__('sys').argv:render('arriere',(-3,2.4,.56),1.23)
if '--recheck' not in __import__('sys').argv:render('detail',(3,-1,1.68),.69,(.045,0,.813))

for i in [1,2]:
    show(i)
    render('LOD'+str(i),(3,-1.7,1.14),1.26)
bpy.data.objects['Plane'].hide_render=True
mat=lods[0].data.materials[0]
nodes=mat.node_tree.nodes
nodes.clear()
wire=nodes.new('ShaderNodeWireframe')
wire.use_pixel_size=True
wire.inputs[0].default_value=1.1
mix=nodes.new('ShaderNodeMixRGB')
mix.inputs[1].default_value=(.51,.72,.76,1)
mix.inputs[2].default_value=(.002,.007,.012,1)
emit=nodes.new('ShaderNodeEmission')
link=mat.node_tree.links.new
link(wire.outputs[0],mix.inputs[0]);link(mix.outputs[0],emit.inputs[0])
link(emit.outputs[0],nodes.new('ShaderNodeOutputMaterial').inputs[0])
s.world.color=(.065,.08,.105)
s.cycles.samples=4
s.cycles.use_denoising=False

for i in range(3):
    show(i)
    render('maillage_LOD'+str(i),(3,-1.7,1.14),1.26)


