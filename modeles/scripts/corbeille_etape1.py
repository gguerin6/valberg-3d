import bpy,bmesh
from math import pi,cos,sin
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
parent=bpy.data.objects.new('corbeille',None)
s.collection.objects.link(parent)
parent.empty_display_size=.12
verts=[];faces=[]
def loft(rings):
    a=len(verts);n=len(rings[0])
    faces.append([a+j for j in reversed(range(n))])
    for i,ring in enumerate(rings):
        verts.extend(ring)
        if i:
            k=a+(i-1)*n
            for j in range(n):
                b=k+j;c=k+(j+1)%n
                faces.append((b,c,c+n,b+n))
    faces.append(list(range(len(verts)-n,len(verts))))
def turn(path):
    loft([[(r*cos(j*pi/14),r*sin(j*pi/14),z) for j in range(28)] for r,z in path])
# Pied en retrait, virole, rebord et cuve ouverte.
turn([(.189,0),(.189,.048),(.23,.048),(.235,.054),(.235,.093),(.206,.093),(.206,.714),(.235,.714),(.235,.754),(.23,.76),(.175,.76),(.168,.75),(.168,.086)])
def post(angle,x,w,t,z0,z1,b):
    u=w/2;v=t/2
    pts=[(u-b,v),(-u+b,v),(-u,v-b),(-u,-v+b),(-u+b,-v),(u-b,-v),(u,-v+b),(u,v-b)]
    loft([[((x+i)*cos(angle)-j*sin(angle),(x+i)*sin(angle)+j*cos(angle),z) for i,j in pts] for z in [z0,z1]])
for j in range(16):post(j*pi/8,.219,.026,.072,.093,.714,.003)
for angle in [pi/2,-pi/2]:post(angle,.201,.031,.067,.76,.949,.005)
turn([(.251,.949),(.251,.968),(.245,.974),(.098,1)])
mesh=bpy.data.meshes.new('corbeille_LOD0')
mesh.from_pydata(verts,[],faces);mesh.update()
obj=bpy.data.objects.new(mesh.name,mesh);s.collection.objects.link(obj)
obj.parent=parent
bpy.context.view_layer.update()
bm=bmesh.new();bm.from_mesh(mesh)
assert all(e.is_contiguous and e.is_manifold for e in bm.edges)
assert bm.calc_volume(signed=True)>0
bm.free()
assert min(z for x,y,z in verts)==0 and abs(obj.dimensions.z-1)<1e-6
print('Dimensions',tuple(obj.dimensions),'Triangles',len(mesh.loop_triangles))
def matte(name,color):
    mat=bpy.data.materials.new(name)
    mat.diffuse_color=(*color,1)
    return mat
mesh.materials.append(matte('Etude de volumes',(.36,.39,.42)))
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'corbeille_etape1.blend'))
s.render.engine='CYCLES'
s.cycles.samples=6
s.cycles.use_denoising=True
s.render.resolution_x=720
s.render.resolution_y=820
s.render.resolution_percentage=100
s.world=bpy.data.worlds.new('Studio')
s.world.color=(.28,.31,.36)
s.view_settings.look='AgX - Medium High Contrast'
bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0002))
bpy.context.object.data.materials.append(matte('Sol',(.47,.48,.5)))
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
    s.render.filepath=str(root/'rendus'/('corbeille_01_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
render('avant',(3,-1.7,1.14),1.26)
render('arriere',(-3,2.4,.56),1.23)
render('detail',(3,-1,1.68),.69,(.045,0,.813))

