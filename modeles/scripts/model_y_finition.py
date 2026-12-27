# Bake on a temporary unified copy. The final meshes keep independent pivots.
bpy.ops.object.select_all(action='DESELECT')
for e in parts.values():
    for ob in e.children:
        if ob.name.startswith('wheel') and 'FL' not in ob.name:continue
        dup=ob.copy();dup.data=ob.data.copy();s.collection.objects.link(dup);dup.select_set(True)
        dup.data.materials.clear();dup.data.materials.append(mat)
        bpy.context.view_layer.objects.active=dup
bpy.ops.object.join()
temp=bpy.context.object
nodes=mat.node_tree.nodes
link=mat.node_tree.links.new
def node(name,x=0,y=0):
    a=nodes.new('ShaderNode'+name);a.location=(x,y);return a
out=nodes.get('Material Output')
tmp=bpy.data.images.new('Cuisson',N,N,float_buffer=True)
tmp.colorspace_settings.name='Non-Color'
target=node('TexImage');target.image=tmp
noise=node('TexNoise');noise.inputs['Scale'].default_value=125;noise.inputs['Detail'].default_value=3
link(node('TexCoord').outputs['Object'],noise.inputs[0])
emit=node('Emission');link(noise.outputs[0],emit.inputs[0]);link(emit.outputs[0],out.inputs[0])
def bake(kind):
    nodes.active=target
    bpy.ops.object.bake(type=kind,margin=7,margin_type='EXTEND')
    arr=np.empty((N,N,4),'f');tmp.pixels.foreach_get(arr.ravel())
    return arr[:,:,0].copy()
s.cycles.samples=2
grain=bake('EMIT')
s.cycles.samples=10
ao=bake('AO')
bpy.data.objects.remove(temp,do_unlink=True)
bpy.data.images.remove(tmp)
nodes.clear()
rgb=np.full((N,N,3),.5,'f')
orm=np.empty_like(rgb);orm[:]=[1,.5,0]
norm=np.empty_like(rgb);norm[:]=[.5,.5,1]
mask=np.zeros((N,N),'f')
clip=lambda a:np.clip(a,0,1)
def start(rect,cx,cy,scale):
    global sl,x,z,h,color,rough,metal,paint,grainy
    sl=rect
    v,u=np.mgrid[sl];x=(u+.5-cx)/scale;z=(v+.5-cy)/scale
    h=x*0;paint=h+1;grainy=grain[sl]-.5
    color=np.full((*x.shape,3),.715);rough=.277+.04*grainy;metal=h+.42
def layer(a,c,r=.44,m=.04,b=0,tint=False):
    a=clip(np.asarray(a,dtype=float)+0*x)
    color[:]=color*(1-a[...,None])+np.asarray(c)*a[...,None]
    rough[:]=rough*(1-a)+r*a;metal[:]=metal*(1-a)+m*a
    paint[:]=paint*(1-a)+int(tint)*a
    h[:]+=a*b
def finish():
    dy,dx=np.gradient(h+.024*grainy)
    n=np.stack([-dx,-dy,np.ones_like(h)],axis=2)
    norm[sl]=.5+.5*n/np.linalg.norm(n,axis=2,keepdims=True)
    rgb[sl]=clip(color+grainy[...,None]*.014)
    orm[sl]=np.stack([np.maximum(.17,ao[sl]),clip(rough),clip(metal)],axis=2)
    mask[sl]=paint
def line(x1,z1,x2,z2,w=.003):
    a=x2-x1;b=z2-z1
    t=clip(((x-x1)*a+(z-z1)*b)/(a*a+b*b))
    return clip(.52+310*(w-np.hypot(x-x1-t*a,z-z1-t*b)))
def seam(points,w=.0026):
    a=np.maximum.reduce([line(*p,*q,w) for p,q in zip(points,points[1:])])
    layer(a,[.112]*3,.45,.12,-.34,True)
def box(a,b,w,h,r=.005):
    return clip(.5+310*(r-np.hypot(np.maximum(abs(x-a)-w+r,0),np.maximum(abs(z-b)-h+r,0))))
black=[.077,.084,.093];rubber=[.105,.111,.12];chrome=[.72,.746,.762];white=[.93,.955,.97]

# Juniper occupies only previously unused regions of the common atlas.
def existing(suffix):
    img=bpy.data.images.load(str(root/'textures'/('voitures_'+suffix+'.png')),check_existing=False)
    img.colorspace_settings.name='Non-Color'
    data=np.empty((N,N,4),'f');img.pixels.foreach_get(data.ravel());bpy.data.images.remove(img)
    return data[:,:,:3].copy()
rgb=existing('couleur');orm=existing('ORM');norm=existing('normales');mask=existing('masque')[:,:,0].copy()
start(np.s_[1297:1690,6:1290],647,1306,259)
rough[:]=.212+grainy*.035;metal[:]=.49
layer(z<.268-.012*x,black,.39,.2,-.37)
layer(abs(z-.269+.012*x)<.003,[.28]*3,.34,.44,.28)
for a in [-1.384,1.506]:
    r=np.hypot(x-a,np.maximum(0,z-.361))
    layer(clip(.5+(.441-r)*192),rubber,.43,.09,-.07)
    h[:]+=.07*np.tanh((r-.456)*113)
seam([(-1.164,1.196),(-1.238,1.102),(-1.195,.91),(-1.141,.732)],.0021)
seam([(-.237,1.122),(-.176,.929),(-.149,.624),(-.154,.426),(-.177,.266)],.0022)
seam([(.967,1.066),(1.009,.993),(1.033,.896),(1.036,.63),(.994,.252)],.0021)
seam([(-2.187,.837),(-2.127,.762),(-1.977,.749),(-1.63,.756)],.0019)
seam([(1.743,.742),(1.817,.833),(2.128,.801)],.0018)
for a,b in [(-1.012,1.019),(-.008,.946)]:
    dx=x-a;dz=z-b+.083*dx
    t=clip((dx+.105)/.21);d=abs(dz-.004*clip((.27-t)*8))
    layer(clip(.5+(np.minimum(.103-abs(dx),.011+.005*(t<.24)-d))*259),black,.25,.54,-.54)
    layer((abs(dx)<.082)&(abs(dz-.006)<.002),[.25]*3,.22,.71,.24)
# side repeater camera
layer((x>1.047)&(x<1.225)&(z<.837)&(z>.777+abs(x-1.17)*.5),black,.15,.45,.51)
layer(line(1.134,.818,1.196,.816,.003),chrome,.22,.67)
layer((x< -1.997)&(z<1.095)&(z>.911+3.1*(x+2.185)**2),black,.25,.39)
layer((x< -1.82)&(z<.262),black,.34,.19)
layer(line(-2.174,1.012,-2.066,1.047,.012),[.55,.018,.036],.26,.39)
finish()
start(np.s_[1761:2045,758:1020],640,1900,143)
rough[:]=.206+.024*grainy;metal[:]=.52
layer(x<1.15-.175*z*z,black,.34,.24,-.31)
# inset T on the sloping bonnet
layer((x>2.112)&(x<2.211)&(abs(z)<.015*(2.211-x)/.099+.002),[.22]*3,.21,.76,.44)
for sg in [-1,1]:
    layer(line(2.111,0,2.127,.057*sg,.0055),[.21]*3,.23,.84,.42)
    layer(line(2.128,0,2.139,.043*sg,.005),[.24]*3,.22,.84,.42)
finish()
for f in [1,-1]:
    off=1546 if f>0 else 1778
    start(np.s_[off+23:off+(168 if f>0 else 244),1310:1692],1500,off,187)
    rough[:]=.214+grainy*.022;metal[:]=.5
    u=abs(x)/.839
    if f>0:
        v=(z-.167)/(.599+.046*u**3)
        layer(v<.121,black,.39,.14)
        intake=(v<.324)&(u<.707-.49*np.maximum(v-.132,0))
        layer(intake,black,.43,.22,-.58)
        layer(intake&(v>.135)&(v%.04<.009),[.153]*3,.31,.41,.42)
        layer((v>.562)&(v<.639+.108*(u-.685))&(u>.665+.83*np.maximum(.632-v,0)),black,.23,.39,-.55)
        
        layer((v>.876+.022*u**4)&(v<.932+.025*u**3),black,.21,.33,-.16)
        layer((v>.889+.018*u**4)&(v<.922+.039*u**3),white,.18,.27,.39)
        layer(clip(.83-174*abs(np.hypot(x-.51,z-.458)-.034)),[.498]*3,.31,.36,-.22,True)
        layer(box(0,.463,.263,.057,.009),white,.34,.12,.43)
    else:
        v=(z-.167)/(.996-.026*u*u)
        for sg in [-1,1]:
            seam([(sg*.676,.992),(sg*.657,.63),(sg*.64,.405)])
        layer((v<.334)&(u<.908-.56*v)|(v<.107),black,.33,.2,-.41)
        layer(abs(v-.316+.209*clip((u-.657)*5))<.013,[.23]*3,.29,.51,.51)
        layer((u>.516)&(u<.689)&(v>.217)&(v<.235),[.59,.012,.02],.22,.3)
        layer((v>.755)&(v<.917+.02*u),black,.213,.41,-.49)
        layer((v>.808+.041*u*u)&(v<.883)&(u<.781),[.933,.012,.031],.162,.19,.3)
        layer((u>.936)&(v>.824)&(v<.881),[.663,.024,.051],.207,.31,.19)
        layer(box(0,.355,.264,.058,.005),white,.37,.11,.44)
    finish()
start(np.s_[1575:1900,1708:2040],1874,1737,427)
r=np.hypot(x,z);theta=np.arctan2(z,x)
layer(1,[.108,.112,.119],.69,.019)
for a in [.285,.299,.315,.334,.342]:layer(abs(r-a)<.0017,[.138]*3,.62,.03,.225)
layer(r<.273,chrome,.235,.85,.39)
layer(r<.249,black,.34,.56,-.44)
layer(r<.197,[.308,.312,.335],.4,.74,.18)
h[:]+=.048*np.sin(r*1802)*(r<.197)
layer((x<-.106)&(r<.208)&(abs(z)<.069),[.21,.218,.221],.38,.49,.59)
a=((theta-.67*(.27-r)+pi/10)%(pi/5)-pi/10)
layer((abs(a)<.138)&(r<.272),[.39]*3,.265,.75,.41)
layer((a>-.14)&(a<.065)&(r<.27),[.757]*3,.206,.84,.57)
layer(r<.069,black,.245,.47,.3)
layer(r<.038,[.19]*3,.238,.58,.32)
finish()
start(np.s_[1700:1758,821:1292],850,1711,225)
layer(1,rubber,.77,.025)
h[:]-=.092*((np.cos(x*178+abs(z-.069)*108)>.62)|(np.cos(z*137)>.68))
finish()
swatches=[(.086,.093,.104,.51,.09),(.062,.075,.092,.183,.33),(.71,.74,.765,.19,.81),(.978,.995,1,.19,.27),(.968,.018,.042,.212,.283),(.98,.38,.034,.22,.38),(.72,.72,.72,.223,.48),(.125,.14,.167,.29,.38),(.845,.863,.868,.195,.862),(.258,.268,.286,.39,.62),(.41,.44,.49,.25,.71),(.187,.201,.226,.255,.68),(.34,.453,.54,.092,.81),(.105,.108,.116,.75,.03),(.913,.928,.933,.34,.16)]
swatches.extend([(.124,.164,.191,.116,.281),(.088,.108,.13,.115,.298),(1,.12,.14,.12,.27)])
for i,(r,g,b,q,m) in enumerate(swatches):
    a=1720+39*(i%8);c=1940+41*(i//8)
    sl=np.s_[c-18:c+19,a-18:a+19]
    rgb[sl]=[r,g,b];orm[sl]=[.98,q,m];mask[sl]=int(i==6);norm[sl]=[.5,.5,1]
start(np.s_[1712:1817,34:739],387,1781,1120)
layer(1,[.968,.018,.042],.212,.283)
for i,letter in enumerate('TESLA'):
    a=(i-2)*.084
    for path in {'T':[[(0,1),(1,1)],[(.5,1),(.5,0)]],'E':[[(0,j),(1,j)] for j in [0,.5,1]],'S':[[(1,1),(0,1),(0,.5),(1,.5),(1,0),(0,0)]],'L':[[(0,1),(0,0),(1,0)]],'A':[[(0,0),(0,.5),(1,.5),(1,0)],[(0,1),(1,1)]]}[letter]:
        for (u,v),(l,t) in zip(path,path[1:]):layer(line(a+(u-.5)*.032,(v-.5)*.018,a+(l-.5)*.032,(t-.5)*.018,.0018),black,.283,.46,.15)
finish()
def texture(name,arr,y):
    im=bpy.data.images.new(name,N,N,alpha=False)
    im.colorspace_settings.name='Non-Color'
    data=np.ones((N,N,4),'f');data[:,:,:3]=arr
    im.pixels.foreach_set(data.ravel())
    im.filepath_raw=str(root/'textures'/(name+'.png'))
    im.file_format='PNG';im.save()
    if name.endswith('couleur'):im.colorspace_settings.name='sRGB'
    im.reload();im.pack()
    tex=node('TexImage',-800,y);tex.image=im
    return tex.outputs[0]
color=texture('voitures_couleur',rgb,480)
packed=texture('voitures_ORM',orm,160)
normal=texture('voitures_normales',norm,-200)
sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
shader=node('BsdfPrincipled',0,400)
for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
ao_node=node('Group',-180,0);ao_node.node_tree=group
link(sep.outputs[0],ao_node.inputs[0])

mask_node=texture('voitures_masque',mask[:,:,None],-720)
nodes.remove(mask_node.node)
# Reuse the same image maps in the glass material.
for q in bpy.data.objects:
    if q.name.startswith('glass_LOD'):q.data.materials[0]=mat.copy();glass=q.data.materials[0]
bpy.data.materials.remove(bpy.data.materials['vitres'])
glass.name='vitres'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'model_y_etape2.blend'))
if '--look' in sys.argv:
    studio()
    render('02_avant',(3.55,-4.55,1.14),5.92)
    render('02_arriere',(-3,4,1.37),5.99)

else:
    generate(1);generate(2)
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    def show(k):
        for j,group in enumerate(lods):
            for ob in group:ob.hide_render=j!=k;ob.hide_set(j!=k)
    show(0)
    dest=root/'livraison'/'suv'
    bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')))
    for group in lods:
        for ob in group:
            ob.hide_render=False;ob.hide_set(False)
            if all(len(p.vertices)<=3 for p in ob.data.polygons):continue
            bm=bmesh.new();bm.from_mesh(ob.data);bmesh.ops.triangulate(bm,faces=list(bm.faces));bm.to_mesh(ob.data);bm.free()
    glb=dest.with_suffix('.glb')
    bpy.ops.export_scene.gltf(filepath=str(glb),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_tangents=True,export_image_format='AUTO')
    raw=glb.read_bytes()
    doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
    print('Materials',doc['materials'])
    assert len(doc['images'])==3 and all(i['mimeType']=='image/png' for i in doc['images'])
    assert all('TANGENT' in p['attributes'] for mesh in doc['meshes'] for p in mesh['primitives'])
    assert len(doc['materials'])==2 and all(m.get('alphaMode','OPAQUE')=='OPAQUE' for m in doc['materials'])
    for name in parts:
        assert all(any(obj['name']==name+'_LOD'+str(k) for obj in doc['nodes']) for k in range(3))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(glb))
    s=bpy.context.scene
    s.render.engine='CYCLES';s.cycles.samples=6;s.view_settings.look='AgX - Medium High Contrast'
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    studio();show(0)
    if "--distance" in sys.argv:
        show(2)
        render("03_LOD2",(3.55,-4.55,1.14),5.92)
        bpy.ops.wm.quit_blender()
        raise SystemExit(0)
    render('03_avant',(3.55,-4.55,1.14),5.92)
    render('03_arriere',(-3,4,1.37),5.99)
    render('03_detail',(3.6,-4,1.75),2.07,(1.782,-.77,.556))
    for k in (1,2):
        show(k);render('03_LOD'+str(k),(3.55,-4.55,1.14),5.92)
    show(0)
    paintmat=lods[0][0].data.materials[0]
    nd=paintmat.node_tree.nodes;lk=paintmat.node_tree.links.new
    img=nd.new('ShaderNodeTexImage');img.image=bpy.data.images.load(str(root/'textures'/'voitures_masque.png'));img.image.colorspace_settings.name='Non-Color'
    base=next(q for q in nd if q.type=='BSDF_PRINCIPLED').inputs['Base Color']
    mix=nd.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[2].default_value=(.49,.024,.039,1)
    lk(base.links[0].from_socket,mix.inputs[1]);lk(img.outputs[0],mix.inputs[0]);lk(mix.outputs[0],base)
    s.render.resolution_x=1440;s.render.resolution_y=900
    s.cycles.samples=7
    render('03_test_teinte',(4.18,-4.12,.86),5.62)
    render('03_test_arriere',(-3.87,4.36,.91),5.72)
    s.render.resolution_x=960;s.render.resolution_y=600
    s.cycles.samples=4
    s.camera.data.type='ORTHO'
    for title,d,scale in [('profil',(0,-5,0),5.32),('face',(5,0,0),3.14),('dos',(-5,0,0),3.14)]:
        s.camera.data.ortho_scale=scale
        render('03_'+title,d,scale)
    s.camera.data.type='PERSP'
    s.camera.data.type='ORTHO';s.camera.data.ortho_scale=5.45
    render('03_toit',(0,-.0001,5),5.45)
    s.camera.data.type='PERSP'
    bpy.data.objects['Plane'].hide_render=True
    mat=lods[0][0].data.materials[0]
    for group in lods:
        for o in group:o.data.materials[0]=mat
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
        render('03_maillage_LOD'+str(i),(3.55,-4.55,1.14),5.92)
    








