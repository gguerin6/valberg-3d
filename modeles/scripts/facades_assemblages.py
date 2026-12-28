from pathlib import Path
exec((Path(__file__).parent/'facades_geo.py').read_text(encoding='utf-8-sig'))
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.max_bounces=3;s.cycles.use_denoising=True
s.world=bpy.data.worlds.new('Ciel');s.world.color=(.57,.66,.85)
s.view_settings.look='AgX - Medium High Contrast'
s.render.resolution_x=1120;s.render.resolution_y=650;s.render.resolution_percentage=100
def obj(name,data):
    o=bpy.data.objects.new(name,data);s.collection.objects.link(o);return o
def clear():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
parts={}
for i in [0,2,6,7,9,10,14,15,16]:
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
    light.data.energy=3.45;light.data.angle=.13;light.rotation_euler=Vec((4,-3,6)).to_track_quat('Z','Y').to_euler()
    s.render.filepath=str(folder/('lot9_'+tag+'.png'));bpy.ops.render.render(write_still=True);clear()
def finishmat(title,color,scale):
    m=bpy.data.materials.new(title);m.use_nodes=True
    nt=m.node_tree;f=nt.nodes.new('ShaderNodeTexNoise');f.inputs['Scale'].default_value=scale;f.inputs['Detail'].default_value=6
    coord=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(coord.outputs['Object'],f.inputs[0])
    bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Distance'].default_value=.009
    nt.links.new(f.outputs[0],bump.inputs['Height'])
    shader=nt.nodes['Principled BSDF'];nt.links.new(bump.outputs[0],shader.inputs['Normal'])
    shader.inputs[0].default_value=(*color,1)
    return m
stone=finishmat('Crépi',(.56,.417,.289),45)
dark=finishmat('Intérieur',(.023,.018,.017),9)
slate=finishmat('Lauze',(.093,.117,.146),16)
timber=finishmat('Mélèze',(.268,.136,.072),10)
def block(x,y,z,l,w,h,m,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    o=bpy.context.object;o.dimensions=(l,w,h)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler.y=rot;o.data.materials.append(m)
    mod=o.modifiers.new('Chanfrein','BEVEL');mod.width=.0001 if m==stone else .003;mod.segments=2
for i in range(-2,3):
    place(6,(1.08,i,.16))
    if i in (-2,0,2):place(9,(0,i,-.7))
for y in (-2.56,2.56):place(7,(1.08,y,.16))
block(-.125,0,1,.25,12,7,stone)
block(.567,0,.08,1.14,5.27,.16,timber)
finish('balcon',(8,-3.3,2.4),(.7,0,.25),6.2)
for t in (-1,1):
    block(-.135,t*1.48,.6,.27,2,1.2,stone)
    block(-.135,0,.6+t*1.36,.27,5,1.52,stone)
block(-.68,0,.60,.05,2.5,2.3,dark)
place(2,(0,0,0));place(0,(0,-.51-.25,0),mirror=True);place(0,(0,.51+.25,0))
finish('facade',(6,-1.7,1.57),(0,0,.607),2.77)
angle=.44
block(-.16,0,.08,1.97,4,.09,slate,angle)
block(-.23,0,-.94,1.74,3.8,1.63,stone)
for v in bpy.context.object.data.vertices:
    if v.co.z>0:v.co.z=.94+.058-math.tan(angle)*(v.co.x-.07)
for j in range(10):
    block(-.14,-1.8+j*.4,.126,1.97,.018,.021,slate,angle)
place(10,(-.58,.673,.15))
for y in [-1.5,-.5,.5,1.5]:
    place(14,(.493,y,-.181),angle)
    place(15,(.72,y,-.466))
for z in (-1.453,-2.453):place(16,(.72,-1.52,z))
finish('toit',(5,-4,3.18),(0,0,.46),5.86)

