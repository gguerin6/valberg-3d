import bpy, math, mathutils
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
def material(name,color):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*color,1)
    return m
clay=material('Etude de volumes',(.46,.51,.54))
empty=bpy.data.objects.new('banc',None)
s.collection.objects.link(empty)
parts=[]
def profile(name,p,y,width,r):
    n=len(p)
    if sum(a*d-b*c for (a,b),(c,d) in zip(p,p[1:]+p[:1]))<0:p=p[::-1]
    vs=[(x,t,z) for t in (y-width/2,y+width/2) for x,z in p]
    faces=[list(range(n)),list(reversed(range(n,2*n)))]
    for i in range(n):
        j=(i+1)%n
        faces.append((j,i,i+n,j+n))
    m=bpy.data.meshes.new(name)
    m.from_pydata(vs,[],faces)
    m.update()
    o=bpy.data.objects.new(name,m)
    s.collection.objects.link(o)
    o.parent=empty
    o.data.materials.append(clay)
    mod=o.modifiers.new('Arrondi','BEVEL')
    mod.width=r
    mod.segments=2
    o.modifiers.new('Normales','WEIGHTED_NORMAL')
    parts.append(o)
for i in range(5):
    a=-.192+i*.1
    profile('Assise',[(a,.408),(a+.09,.408),(a+.09,.45),(a,.45)],0,1.8,.005)
def back(z):return -.23-.21*(z-.45)
for i in range(3):
    a=.532+i*.124
    b=a+.11
    profile('Dossier',[(back(a),a),(back(a)+.038,a),(back(b)+.038,b),(back(b),b)],0,1.8,.005)
for y in [-.675,.675]:
    profile('Traverse',[(-.21,.356),(.235,.356),(.263,.381),(.263,.408),(-.21,.408)],y,.066,.005)
    profile('Pied avant',[(.20,0),(.251,0),(.18,.356),(.112,.356)],y,.052,.005)
    profile('Pied arriere',[(-.286,0),(-.235,0),(-.107,.356),(-.179,.356)],y,.052,.005)
    profile('Montant', [(-.21,.356),(-.21,.408), (back(.844),.844),(back(.844)-.039,.844),(-.274,.408),(-.257,.356)],y,.052,.004)
bpy.context.view_layer.objects.active=parts[0]
for o in parts:
    o.select_set(True)
    bpy.context.view_layer.objects.active=o
    for mod in list(o.modifiers):bpy.ops.object.modifier_apply(modifier=mod.name)
bpy.ops.object.join()
obj=bpy.context.object
obj.name=obj.data.name='banc_LOD0'
v=[p.co for p in obj.data.vertices]
center=(min(p.x for p in v)+max(p.x for p in v))/2
for p in v:p.x-=center
obj.data.update()
bpy.context.view_layer.update()
print('Dimensions',tuple(obj.dimensions),'seat',max(p.z for p in v if p.x>0))
assert abs(obj.dimensions.y-1.8)<1e-6 and abs(max(p.z for p in v if p.x>0)-.45)<1e-6 and min(p.z for p in v)==0
obj.select_set(False)
s.render.engine='CYCLES'
s.cycles.samples=6
s.cycles.use_denoising=True
s.render.resolution_x=960
s.render.resolution_y=720
s.render.resolution_percentage=100
s.world=bpy.data.worlds.new('Studio')
s.world.color=(.55,.59,.65)
s.render.image_settings.file_format='PNG'
def save():
    bpy.context.preferences.filepaths.save_version=0
    bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'banc_etape1.blend'))
save()
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0002))
bpy.context.object.data.materials.append(material('Sol',(.25,.28,.31)))
for pos,power,size in [((2,-2,4),380,3),((-2,2,3),240,2)]:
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
    s.render.filepath=str(root/'rendus'/('banc_01_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
render('avant',(3,-2,1.35),2.27)
render('arriere',(-3,2,1.15),2.27)
render('profil',(0,-3,0),1.43)
render('detail',(1,-2,.87),.86,(0,-.68,.37))
