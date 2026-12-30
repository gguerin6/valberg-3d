from pathlib import Path
src13=Path(__file__).parent/'lot13.py'
exec(src13.read_text(encoding='utf-8-sig'))
def start():
    global templates
    clear();s=studio();s.cycles.samples=5;templates={}
    s.world.color=(1,1,1)
    sun=obj('jour',bpy.data.lights.new('jour','SUN'));sun.data.energy=2.3;sun.data.angle=.3;sun.rotation_euler=(.68,.56,.035)
def put(i,p,rz=0,which=None,stretch=0,scale=(1,1,1)):
    if i not in templates:
        obs=loadasset(names[i]);templates[i]=[o for o in obs if o.type=='MESH' and '_LOD0' in o.name]
        for o in obs:o.hide_render=True
    for o in templates[i]:
        if which and not o.name.startswith(which):continue
        q=obj('instance',o.data)
        q.matrix_world=Matrix.Translation(p)@Matrix.Rotation(rz,4,'Z')@Matrix.Diagonal((*scale,1))@Matrix.Translation((0,0,-stretch if o.name.startswith('tige') else 0))@o.matrix_world
if '--lift' in args:
    start();put(1,(0,0,0));put(2,(24,0,0),pi)
    for x in (8,16):
        put(0,(x,0,0),which='pied')
        for k in range(6):put(0,(x,0,k),which='module')
        put(0,(x,0,5),which='head')
    for s in (-1,1):
        for x in [2.28,5.48,10.48,14.12,20.72]:
            h=4.6+min(8,x,24-x)*2.5/8
            put(3,(x,1.1*s,h),stretch=1.8 if x==2.28 and s==-1 else 0)
    m=bpy.data.materials.new('Repère');m.diffuse_color=(.09,.096,.105,1)
    def line(a,b,r):
        a,b=Vec(a),Vec(b);bpy.ops.mesh.primitive_cylinder_add(vertices=10,radius=r,depth=(b-a).length,location=(a+b)*.5)
        o=bpy.context.object;o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
    p=Vec((2.61,-1.47,0))
    line(p+Z*.83,p+Z*1.45,.161)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.133,location=p+Z*1.617);bpy.context.object.data.materials.append(m)
    for s in (-1,1):
        line(p+Y*.104*s+Z*.91,p+Y*.156*s+Z*.022,.075)
        line(p+Y*.18*s+Z*1.385,p+Y*.259*s+Z*.784,.057)
    for x in (11,23):
        lamp=obj('jour',bpy.data.lights.new('jour','AREA'));lamp.data.energy=2850;lamp.data.size=9;lamp.location=(x,-4,12)
    shot('lot13_teleski',(12,0,3.54),(2,-13,3.13),29.7,1512,590)
    shot('lot13_depart',(1.18,-.21,3.64),(4,-10,1.8),11.9,1008,732)
if '--lines' in args:
    start()
    for i in range(10,17):
        step=4 if i==10 else 2.5 if i==16 else 2
        for j in range(math.ceil(12/step)):
            x=j*step
            put(i,(x,(13-i)*2.24,0),scale=(min(1,(12-x)/step),1,1))
    shot('lot13_clotures',(6,0,.54),(-2.2,12,10.8),17.93,1320,952)
if '--walls' in args:
    start()
    for j in range(4):
        for k in range(3):put(17,(0,1.26+k*2,j))
    for j in range(3):
        y=-5.91
        for k in range(4):
            i=(k+j*3)%4;w=[1,1.3,1.6,1.8][i];r=pi if (j+k)%2 else 0
            put(18+i,(.886 if r else .021,y+w*.5,j*.656-.02),r)
            y+=w-.061
    shot('lot13_murs',(.25,0,1.82),(11,-3,3.36),13.58,1450,628)

