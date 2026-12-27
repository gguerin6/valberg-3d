import bpy,math,numpy as np,bmesh,sys,struct,json
from math import sin,cos,pi
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES'
s.view_settings.look='AgX - Medium High Contrast'
s.cycles.samples=4
preview='--preview' in sys.argv
def material(name,color,rough=.35):
    m=bpy.data.materials.new(name);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    return m
mat=material('voitures',(.37,.39,.41))
glass=material('vitres',(.016,.027,.039),.155)
glass.node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value=.32
dark=material('Essai pneus',(.024,.026,.028))
parts={}
for name in ['body','glass','lights_front','lights_rear','indicator_L','indicator_R','wheel_FL','wheel_FR','wheel_RL','wheel_RR']:
    e=bpy.data.objects.new(name,None);s.collection.objects.link(e);parts[name]=e
    e.empty_display_size=.1
    if name.startswith('wheel'):e.location=(1.265 if name[-2]=='F' else -1.265,.764 if name[-1]=='L' else -.764,.311)
N=2048
def side(p):return (660+p[0]*310,16+p[2]*310)
def top(p):return (535+p[0]*246,707+p[1]*246)
def end(p):return ((1580 if p[0]>0 else 1580)+p[1]*310,(0 if p[0]>0 else 295)+p[2]*310)
def patch(x,y,w,h):return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
def face(points,uv,hint,part='body',smooth=False):
    vs,fs,us,ss,lookup=data[part]
    coords=list(map(uv,points)) if callable(uv) else uv
    if part=='glass':
        coords=[(1150+180*p[0],1100+180*p[1]) for p in points] if uv is top else [(336+180*p[0],849+180*p[2]) for p in points]
        if uv is side and current==2:coords=[(336+180*p[0],1001+180*p[2]) for p in points]
    idx=[]
    for p in points:
        key=tuple(round(float(v),6) for v in p)
        if key not in lookup:lookup[key]=len(vs);vs.append(key)
        idx.append(lookup[key])
    ids=[i for i,j in enumerate(idx) if j!=idx[i-1]]
    if len(ids)<3:return
    q=[Vector(points[i]) for i in ids]
    if sum((a.cross(b) for a,b in zip(q,q[1:]+q[:1])),Vector()).dot(Vector(hint))<0:ids.reverse()
    fs.append([idx[i] for i in ids]);us.extend([coords[i] for i in ids]);ss.append(smooth)
def build(k):
    total=0
    for name,e in parts.items():
        vs,fs,us,ss,lookup=data[name]
        objname=name+'_LOD'+str(k)
        if name.startswith('wheel') and name!='wheel_FL':
            mesh=bpy.data.objects['wheel_FL_LOD'+str(k)].data
        else:
            mesh=bpy.data.meshes.new(objname);mesh.from_pydata(vs,[],fs);mesh.update()
            mesh.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(us,dtype='f')/N).ravel())
            for p,sm in zip(mesh.polygons,ss):p.use_smooth=sm
            mesh.materials.append(glass if name=='glass' else dark if preview and name.startswith('wheel') else mat)
        o=bpy.data.objects.new(objname,mesh);s.collection.objects.link(o);o.parent=e
        if name.startswith('wheel') and name.endswith('R'):e.rotation_euler.z=pi
        total+=len(mesh.loop_triangles)
        print(objname,len(mesh.loop_triangles),min(t.area for t in mesh.loop_triangles))
    print('TOTAL',k,total,flush=True)
    bpy.context.view_layer.update()
def interp(x,nodes):return float(np.interp(x,*zip(*nodes)))
def belt(x):return interp(x,[(-2.025,.923),(-1.68,.972),(-.35,.916),(.97,.853),(1.54,.812),(1.89,.777),(2.025,.729)])
def width(x):return interp(x,[(-2.025,.784),(-1.82,.852),(-1.43,.88),(-.6,.862),(.52,.858),(1.3,.879),(1.79,.851),(2.025,.745)])
def curve(x,y):
    return x-math.copysign(max(0,(abs(x)-1.51)/.515)**2*(.127 if x>0 else .085)*abs(y/.82)**3,x)
def sill(x,sg):
    y=sg*width(x)
    return (curve(x,y),y,belt(x))
# Roof crown, glazing and hood meet along a continuous shoulder.
stations=[(-2.025,.923,.784),(-1.953,.967,.797),(-1.9,1.016,.78),(-1.665,1.342,.704),(-1.57,1.388,.677),(-1.36,1.414,.657),(-1.25,1.418,.654),(-.54,1.429,.646),(-.445,1.43,.646),(-.32,1.427,.647),(.132,1.398,.658),(.235,1.365,.674),(.29,1.33,.68),(.84,.966,.765),(.96,.895,.786),(1.055,.865,.806),(1.52,.823,.835),(1.83,.782,.804),(1.959,.75,.77),(2.025,.729,.745)]
def ridge(x,sg):
    z=interp(x,[(a,b) for a,b,c in stations]);y=sg*interp(x,[(a,c) for a,b,c in stations])
    return (curve(x,y),y,z)
def mix(a,b,t):return tuple((1-t)*u+t*v for u,v in zip(a,b))
def upper(k):
    sec=stations if k==0 else [stations[i] for i in ([0,2,3,5,7,8,11,12,13,14,16,19] if k==1 else [0,2,4,7,11,14,19])]
    global sections
    sections=[a for a,b,c in sec]
    across=[[0,.32,.61,.8,.925,.961,1],[0,.91,1],[0,1]][k]
    for sg in [-1,1]:
        for (x,_,_),(X,_,_) in zip(sec,sec[1:]):
            mid=(x+X)/2
            def roof(x,t):
                a,b,c=ridge(x,sg)
                return (curve(x,b*t),b*t,c+(.03 if -.5>=x or x<.5 else .026)*(1-t**4))
            for u,v in zip(across,across[1:]):
                gl=(-1.91<mid< -1.63 or .275<mid<.94) and (v<.95 or k==2)
                face([roof(x,u),roof(X,u),roof(X,v),roof(x,v)],top,(0,0,1),'glass' if gl else 'body',True)
            ts=[0,.09,.89,1] if k<2 else [0,1]
            for a,b in zip(ts,ts[1:]):
                gl=(-1.36<=mid<.84 and not(-.54<mid<-.445) and a==.09)
                if k==2:gl=-1.52<mid<.75
                face([mix(sill(x,sg),ridge(x,sg),a),mix(sill(X,sg),ridge(X,sg),a),mix(sill(X,sg),ridge(X,sg),b),mix(sill(x,sg),ridge(x,sg),b)],side,(0,sg,.3),'glass' if gl else 'body',True)
def lower(k):
    arc=[14,6,3][k]
    samples=[(-2.025,.164)]
    for center in [-1.265,1.265]:
        samples.append((center-.392,.164))
        for i in range(arc+1):
            t=pi*(1-i/arc)
            samples.append((center+.37*cos(t),.322+.37*sin(t)))
        samples.append((center+.392,.164))
    samples.append((2.025,.164))
    if k==0:samples+= [(x,.164) for x in [-1.97,-1.89,-1.78,-.76,-.45,.0,.55,.72,1.76,1.88,1.97]]
    if k<2:
        for x in sections:
            if min(abs(x-a) for a,b in samples)<.002:continue
            if abs(abs(x)-1.265)>.392:samples.append((x,.164))
    samples.sort()
    for sg in [-1,1]:
        def row(x,z):
            L=max(t for t in sections if t<=x+.000001);R=min(t for t in sections if t>=x-.000001)
            edge=mix(sill(L,sg),sill(R,sg),(x-L)/(R-L) if R>L else 0)
            w=width(x);B=edge[2]
            if abs(x)==2.025:return [nose(x,sg,1,v) for v in (levels(k) if k<2 else [0,1])]
            P=[]
            for f in (levels(k)[:-1] if k<2 else [0]):
                Z=z+(B-z)*f
                v=(Z-.164)/(B-.164)
                delta=interp(v,[(0,-.021),(.08,.001),(.22,.009),(.49,.014),(.63,.026),(.695,.028),(.883,.02),(.95,.012),(1,0)])
                y=sg*(w+delta)
                P.append((curve(x,y)*(1-v)+edge[0]*v,y*(1-v**4)+edge[1]*v**4,Z))
            return P+[edge]
        for (x,z),(X,Z) in zip(samples,samples[1:]):
            a=row(x,z);b=row(X,Z)
            for i in range(len(a)-1):
                face([a[i],b[i],b[i+1],a[i+1]],side,(0,sg,0),smooth=True)
            if True:
                p,q=a[0],b[0]
                r=(q[0],.628*sg,q[2]);t=(p[0],.628*sg,p[2])
                face([p,q,r,t],patch(1880,50,24,28),(Z-z,0,x-X))
                if k<2 and (z>.17 or Z>.17):
                    face([t,r,(r[0],r[1],.164),(t[0],t[1],.164)],patch(1881,50,26,29),(0,sg,0))
    if True:face([(-1.966,-.628,.164),(1.953,-.628,.164),(1.953,.628,.164),(-1.966,.628,.164)],patch(1880,50,32,28),(0,0,-1))
def levels(k):return [[0,.08,.23,.49,.63,.695,.883,.95,1],[0,.68,.91,1],[0,.68,1]][k]
def nose(x,sg,u,v):
    delta=interp(v,[(0,-.021),(.08,.001),(.22,.009),(.49,.014),(.63,.026),(.695,.028),(.883,.02),(.95,.012),(1,0)])
    y=sg*u*(width(x)+delta)
    z=.164+(belt(x)+(.026 if x>0 else .03)*(1-u**4)-.164)*v
    if .68<=v<1:z+=.046*(u-.5)*(1 if x>0 else -1)
    recess=interp(v,[(0,.046),(.08,.017),(.23,.008),(.49,0),(.63,.003),(.695,.028),(.883,.034),(.95,.021),(1,0)])
    return curve(x,y)-math.copysign(recess*(1-u*u),x),y,z
def mirrors(k):
    for sg in [-1,1]:
        n=[10,4,3][k]
        rings=[]
        for y,x,z,w,h in [[(.788,.703,.906,.046,.023),(.909,.685,.947,.054,.03),(.93,.664,.975,.102,.056),(1.048,.66,.985,.096,.053),(1.075,.655,.985,.072,.036)],[(.78,.705,.91,.041,.022),(.946,.661,.98,.097,.06),(1.06,.655,.98,.086,.049)],[(.775,.7,.92,.032,.029),(1.054,.66,.977,.108,.073)]][k]:
            rings.append([(x+w*cos(2*pi*j/n),sg*y,z+h*sin(2*pi*j/n)) for j in range(n)])
        for a,b in zip(rings,rings[1:]):
            for j in range(n):
                t=2*pi*(j+.5)/n
                face([a[j-1],a[j],b[j],b[j-1]],patch(1880,50,21,19) if abs(a[0][1])<.91 or cos(t)<-.5 else patch(1880,120,21,19),(cos(t-2*pi/n),0,sin(t-2*pi/n)),smooth=True)
        for i in [0,-1]:
            face(rings[i],[(1894+11*cos(2*pi*j/n),66+11*sin(2*pi*j/n)) for j in range(n)],(0,sg if i else -sg,0))
def fascia(k):
    for sign in [-1,1]:
        x=sign*2.025
        for sg in [-1,1]:
            def point(u,v):return nose(x,sg,u,v)
            us=[[0,.24,.46,.54,.67,.84,.945,1],[0,.49,.87,1],[0,.52,.86,1]][k]
            levels=[[0,.08,.23,.49,.63,.695,.883,.95,1],[0,.68,.91,1],[0,.68,1]][k]
            if k<2:
                border=[point(u,0) for u in us]
                tail=1.953 if sign>0 else -1.966
                border.extend([(border[-1][0],sg*.628,.164),(tail,sg*.628,.164),(tail,0,.164)])
                face(border,lambda q:(1890+q[1]*20,66+100*(abs(q[0])-1.97)),(0,0,-1))
            for a,b in zip(us,us[1:]):
                for c,d in zip(levels,levels[1:]):
                    part='body'
                    if c>=.68 and c<.88 and a>=.46:
                        part=('indicator_L' if sg>0 else 'indicator_R') if a>=.84 else ('lights_front' if sign>0 else 'lights_rear')
                    face([point(a,c),point(b,c),point(b,d),point(a,d)],end,(sign,0,0),part,True)
def wheels(k):
    n=[36,16,6][k]
    profile=[[(.219,-.1),(.28,-.098),(.308,-.078),(.311,-.059),(.311,.059),(.305,.08),(.289,.095),(.263,.102),(.221,.103),(.216,.11),(.202,.109),(.195,.096),(.186,.093)],[(.301,-.095),(.311,.078),(.277,.101),(.205,.106)],[(.311,-.1),(.311,.1)]][k]
    def p(i,j):
        r,y=profile[i];a=2*pi*j/n
        return r*sin(a),y,r*cos(a)
    for i in [0,len(profile)-1]:
        face([p(i,j) for j in range(n)],lambda q:(1310+q[0]*455,783+q[2]*455),(0,1 if i else -1,0),'wheel_FL')
    for i in range(len(profile)-1):
        for j in range(n):
            pts=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)]
            t=2*pi*(j+.5)/n
            dr=profile[i][0]-profile[i+1][0];dy=profile[i+1][1]-profile[i][1]
            uv=patch(1510+450*j/n,712+140*(profile[i][1]+.1),1510+450*(j+1)/n,712+140*(profile[i+1][1]+.1)) if (i<5 and not k or k==1 and i<1 or k==2) else lambda q:(1310+q[0]*455,783+q[2]*455)
            face(pts,uv,(dy*sin(t),dr,dy*cos(t)),'wheel_FL',True)
def generate(k):
    global data,current
    current=k
    data={name:([],[],[],[],{}) for name in parts}
    upper(k);lower(k);fascia(k);wheels(k);mirrors(k)
    build(k)
def studio():
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.43,.48,.56)
    s.render.resolution_x=960;s.render.resolution_y=620;s.render.resolution_percentage=100
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0005))
    bpy.context.object.data.materials.append(material('Sol',(.33,.35,.37)))
    for pos,power,size in [((3,-3,5),550,4),((-3,2,4),580,3)]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        l=bpy.context.object;l.data.energy=power;l.data.size=size
        l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add();s.camera=bpy.context.object;s.camera.data.type='ORTHO'
def render(name,d,w,target=(0,0,.7)):
    cam=s.camera;cam.location=Vector(target)+Vector(d);cam.data.ortho_scale=w
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(root/'rendus'/('citadine_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
generate(0)
if '--test' in sys.argv:
    generate(1);generate(2)
if preview:
    studio()
    render('01_avant',(3.6,-4,1.75),5.18)
    render('01_profil',(0,-4,.3),4.8)
    render('01_arriere',(-3,4,1.4),5.18)


if not preview and '--test' not in sys.argv:
    exec(compile((root/'scripts'/'citadine_finition.py').read_text(encoding='utf-8-sig'),'citadine_finition.py','exec'))



