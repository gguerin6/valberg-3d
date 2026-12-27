import bpy
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'rendus'/'banc_etape2.blend'))
s=bpy.context.scene
o=bpy.data.objects['banc_LOD0']
m=o.data
assert o.parent.name=='banc' and len(m.materials)==1
mat=m.materials[0]
nodes=mat.node_tree.nodes
ims=[n.image for n in nodes if n.type=='TEX_IMAGE']
print([(im.name,tuple(im.size),len(im.packed_files)) for im in ims])
assert len(ims)==3 and all(im.packed_file and tuple(im.size)==(2048,2048) for im in ims)
assert all(0<u.uv.x<1 and 0<u.uv.y<1 for u in m.uv_layers.active.data)
print('triangles',len(m.loop_triangles),'min area',min(t.area for t in m.loop_triangles))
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
bpy.ops.object.camera_add()
cam=s.camera=bpy.context.object
cam.data.type='ORTHO'
cam.data.ortho_scale=2.28
d=Vector((3,-2,1.35))
cam.location=d+Vector((0,0,.445))
cam.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
s.render.filepath=str(root/'rendus'/'banc_02_maillage.png')
bpy.ops.render.render(write_still=True)
