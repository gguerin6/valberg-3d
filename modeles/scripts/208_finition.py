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
    layer(a,[.175]*3,.51,.1,-.53)
def box(a,b,w,h,r=.005):
    return clip(.5+310*(r-np.hypot(np.maximum(abs(x-a)-w+r,0),np.maximum(abs(z-b)-h+r,0))))
black=[.077,.084,.093];rubber=[.105,.111,.12];chrome=[.72,.746,.762];white=[.93,.955,.97]

start(np.s_[8:483,21:1299],660,16,310)
B=np.interp(x,[-1.878,-1.704,-1.45,-1.18,-.7,0,.7,.91,1.13,1.42,1.62,1.821],[.984,1.045,1.07,1.069,1.044,1.005,.967,.935,.887,.854,.832,.778])
rough[:]=.218+grainy*.015;metal[:]=.52
for center in [-1.323,1.217]:
    r=np.hypot(x-center,np.maximum(0,z-.315))
    layer(clip(.5+(.382-r)*310),black,.26,.29,-.29)
    h[:]+=.27*np.tanh((r-.396)*190)
seam([(-1.18,1.075),(-1.218,.96),(-1.204,.825),(-1.145,.735),(-1.012,.648),(-.926,.51),(-.867,.31),(-.842,.258),(-.75,.235),(.789,.217),(.82,.243),(.86,.526),(.953,.795),(.912,.94)],.0019)
seam([(-.24,1.025),(-.205,.661),(-.19,.224)],.0019)
seam([(-1.878,.671),(-1.62,.636)],.002)
seam([(1.57,.551),(1.74,.56),(1.827,.571)],.002)
for a,b in [(-.9,.831),(.017,.806)]:
    layer(clip(1.48-((x-a)/.084)**2-((z-b)/.031)**2),[.347]*3,.34,.34,-.92,True)
    layer(box(a,b+.006,.113,.015,.013),[.756]*3,.22,.46,1.23,True)
    layer(line(a-.074,b+.019,a-.074,b-.007,.0015),black)
    layer(line(a+.076,b+.01,a+.087,b+.01,.002),black)
for f in [1,-1]:
    u=(x-1.821)/-.72 if f>0 else (x+1.878)/.72
    v=(z-.135)/(B-.135)
    a=np.interp(u,[0,.095,.245],[.754,.843,.958]) if f>0 else np.interp(u,[0,.133,.205,.232],[.769,.821,.882,.902])
    b=np.interp(u,[0,.245],[.956,.964]) if f>0 else np.interp(u,[0,.133,.205,.232],[.958,.941,.921,.904])
    lamp=(u>-.012)&(u<(.245 if f>0 else .232))&(v>a)&(v<b)
    layer(lamp,black,.18,.49,-.13)
    if f<0:
        for i in range(3):layer(lamp&(abs((v-a)/(b-a+.00001)-.25-.271*i)<.039),[.93,.015,.034],.185,.31)
finish()
start(np.s_[490:928,23:1048],535,707,246)
rough[:]=.214+grainy*.024;metal[:]=.49
layer((x>.94)&(x<1.064)&(abs(z)<.716),black,.37,.11,-.29)
for sg in [-1,1]:
    seam([(.969,.757*sg),(1.39,.72*sg),(1.628,.68*sg),(1.855,.467*sg)],.0022)
    h[:]+=.55*np.tanh((abs(z)-.465-.19*(1.9-x))*75)*(x>1.09)
seam([(1.854,-.467),(1.903,-.24),(1.913,0),(1.903,.24),(1.854,.467)],.002)
finish()
for f in [1,-1]:
    off=0 if f>0 else 295
    start(np.s_[off+23:off+(259 if f>0 else 322),1310:1849],1580,off,310)
    rough[:]=.221+grainy*.02;metal[:]=.48
    v=(z-.135)/(.655 if f>0 else .867)
    u=abs(x)/(.77 if f>0 else .75)
    if f>0:
        layer((v<.069)&(u<.72),black,.29,.31)
        hi=np.interp(v,[.075,.089,.129,.25,.5,.61,.695,.794],[.37,.47,.53,.582,.665,.672,.619,.693])
        grille=clip(.5+220*(hi-u))*clip(.5+200*(v-.075))*clip(.5+200*(.794-v))
        layer(grille,[.032,.04,.05],.32,.29,-.42)
        col=np.floor(abs(x)/.089)
        dx=abs(abs(x)%.089-.0445)
        dz=abs((z-.22*abs(x)+.011*(col%2))%.027-.0135)
        mesh=clip(.5+310*(.00395-dz))*clip(.5+310*(.039-dx))
        layer(grille*mesh,[.245,.264,.277],.27,.68,.39)
        layer(grille*mesh*clip(.12+1.5*u),[.762]*3,.21,.56,.11,True)
        vent=clip(.5+202*(u-.696-.093*v))*clip(.5+202*(.859+.21*v-u))*clip(.5+202*(v-.132-.53*abs(u-.762)))*clip(.5+202*(.626+.091*(u-.8)-v))
        layer(vent,black,.235,.38,-.14)
        lamp=(u>.586)&(v>np.interp(u,[.58,.69,.955,1],[.78,.682,.711,.754]))&(v<.79+.41*(u-.58))
        layer(lamp,[.062,.087,.108],.14,.577,-.34)
        for i in range(3):
            layer(lamp&(abs(u-.717-.104*i)<.032)&(abs(v-.789-.037*i)<.027),chrome,.185,.74,.38)
        layer(box(0,.438,.273,.062,.007),black,.37,.17,.27)
    else:
        layer((v<.363)&(u<.929-.56*v),black,.33,.23,-.33)
        layer((u>.743)&(u<.875)&(abs(v-.105-.061*(u-.74))<.013),[.74,.01,.024],.25,.38)
        seam([(-.536,.935),(-.541,.698),(-.515,.592),(-.472,.56),(.472,.56),(.515,.592),(.541,.698),(.536,.935)])
        layer((v>.754)&(v<.904+.054*u*u),black,.203,.39)
        for i in range(3):
            layer((u>.761)&(abs(v-.794-.051*i-.031*(u-.75))<.007),[.92,.025,.035],.195,.35)
        layer(box(0,.353,.265,.056,.008),white,.4,.13)
        layer(box(0,.222,.098,.009,.006),[.56,.012,.02],.22,.33)
    # Model designation in brushed metal
    cx,cz=(0,.717) if f>0 else (.387,.699)
    for i,ids in enumerate(['01346','012456','0123456']):
        for j,(a,b,c,d) in enumerate([(0,2,1,2),(1,2,1,1),(1,1,1,0),(0,1,1,1),(0,1,0,0),(0,2,0,1),(0,0,1,0)]):
            if str(j) in ids:
                ox=cx+f*((i-1)*.038-.014)
                layer(line(ox+f*.028*a,cz+.016*b,ox+f*.028*c,cz+.016*d,.0026),[.27]*3 if f>0 else chrome,.21,.83,.44)
    finish()
# Tyre, machined split spokes, vents, brake rotor and fasteners.
start(np.s_[628:940,1155:1467],1310,783,455)
r=np.hypot(x,z);theta=np.arctan2(z,x)
layer(1,[.114,.119,.125],.75,.015)
for a in [.233,.241,.285,.295]:
    layer(abs(r-a)<.0017,[.16]*3,.65,.03,.35)
layer(r<.218,chrome,.235,.84,.42)
layer(r<.205,black,.41,.62,-.51)
layer(r<.167,[.322,.337,.343],.43,.78,.08)
h[:]+=.08*np.sin(r*1800)*(r<.167)
layer((x<-.096)&(r<.175)&(abs(z)<.06),[.16,.172,.181],.43,.55,.65)
a=abs((theta+pi/4)%(2*pi/4)-pi/4)
d=abs(a*r-.326*np.maximum(r-.074,0))
layer(((d<.023)&(r<.208))|(r<.069),[.24,.259,.274],.29,.74,.5)
layer(((d<.012)&(r<.21))|(r<.058),chrome,.235,.81,.74)
layer(r<.036,black,.28,.5,-.35)
layer(r<.029,[.53]*3,.29,.75,.49)
layer(np.hypot(a*r,r-.047)<.009,black,.39,.68,-.48)
layer(np.hypot(a*r,r-.047)<.006,[.49]*3,.34,.81,.29)
finish()
start(np.s_[679:783,1490:1980],1510,712,220)
layer(1,rubber,.77,.025)
h[:]-=.074*((np.cos(x*178+abs(z-.067)*108)>.62)|(np.cos(z*137)>.68))
finish()

swatches=[(.086,.093,.104,.51,.09),(.062,.075,.092,.183,.33),(.71,.74,.765,.19,.81),(.978,.995,1,.19,.27),(.968,.018,.042,.212,.283),(.98,.38,.034,.22,.38),(.72,.72,.72,.223,.48),(.125,.14,.167,.29,.38),(.845,.863,.868,.195,.862),(.258,.268,.286,.39,.62),(.41,.44,.49,.25,.71),(.187,.201,.226,.255,.68),(.34,.453,.54,.092,.81),(.105,.108,.116,.75,.03),(.913,.928,.933,.34,.16)]
for i,(r,g,b,q,m) in enumerate(swatches):
    a=1560+50*(i%9);c=850+55*(i//9)
    sl=np.s_[c-22:c+23,a-22:a+23]
    rgb[sl]=[r,g,b];orm[sl]=[.96,q,m];mask[sl]=int(i==6)
start(np.s_[941:1259,780:1510],1150,1100,180)
layer(1,[.075,.114,.139],.105,.255)
for a,b,c,d in [(.934,-.63,.914,-.02),(1.016,-.025,.993,.565),(-1.755,-.18,-1.745,.458)]:
    layer(line(a,b,c,d,.007),black,.51,.12,.42)
    layer(line(a+.013,b+.024,c+.014,d-.178,.006),black,.55,.13,.24)
finish()
rgb[978:1158,40:545]=[.08,.114,.14];orm[978:1158,40:545]=[1,.092,.375]
start(np.s_[1158:1281,32:548],336,1001,180)
layer(1,[.109,.147,.185],.091,.35)
layer((abs(x+.264+.28*(z-1.024))<.054)|(z<1.005-.055*x)|(z>1.356)|(x<-1.18),black,.171,.26)
post=(x< -1.19)|((x>.185)&(z>1.458-.655*x))
layer(post,[.715]*3,.22,.51,0,True)
finish()
for arr in (rgb,norm,orm,mask):arr[1313:1549,1310:1849]=arr[23:259,1310:1849]
yy,xx=np.mgrid[23:259,1310:1849]
u=abs(xx-1580)/238;v=(yy/310-.135)/.655
for i in range(3):
    region=(abs(u-.828-.053*i+.239*(.53-v))<.013)&(v>.165+.031*i)&(v<.59+.012*i)
    rgb[1313:1549,1310:1849][region]=white;mask[1313:1549,1310:1849][region]=0
rgb[1409:1443,1500:1660]=[.913,.928,.933]
orm[1409:1443,1500:1660]=[.95,.36,.15]
norm[1409:1443,1500:1660]=[.5,.5,1]
mask[1409:1443,1500:1660]=0
# Vector strokes for the revised manufacturer identification.
def stroke(points,w=.003):
    for a,b in zip(points,points[1:]):layer(line(*a,*b,w),chrome,.22,.72,.23)
glyphs={'P':[[(0,0),(0,1),(.89,1),(1,.84),(1,.54),(.87,.41),(0,.41)]],
'E':[[(1,0),(0,0),(0,1),(1,1)],[(0,.52),(.85,.52)]],
'U':[[(0,1),(0,.13),(.15,0),(.86,0),(1,.13),(1,1)]],
'G':[[(1,.98),(.16,.98),(0,.84),(0,.13),(.15,0),(1,0),(1,.49),(.55,.49)]],
'O':[[(.12,0),(0,.16),(0,.83),(.13,1),(.87,1),(1,.83),(1,.14),(.87,0),(.12,0)]],
'T':[[(0,1),(1,1)],[(.5,1),(.5,0)]]}
def word(y,spacing,size,h,w):
    for i,c in enumerate('PEUGEOT'):
        for path in glyphs[c]:stroke([((i-3)*spacing+(u-.5)*size,y+v*h) for u,v in path],w)
start(np.s_[1159:1236,1542:2024],1780,1198,920)
layer(1,black,.196,.38)
word(-.013,.064,.039,.026,.0023)
finish()
start(np.s_[973:1132,1639:1792],1715,1052,900)
layer(1,[.046,.058,.068],.191,.5)
word(.046,.016,.011,.01,.0012)
for sg in [-1,1]:
    stroke([(sg*a,b) for a,b in [(0,.068),(.066,.063),(.063,-.004),(.054,-.028),(.03,-.051),(0,-.071)]],.0018)
for path in [[(-.049,.011),(-.032,.021),(-.026,.03),(-.003,.036),(.026,.034),(.047,.021),(.051,.006)], [(-.051,.009),(-.045,-.002),(-.036,.003),(-.018,.003),(-.013,-.006),(-.036,-.018),(-.023,-.026),(-.015,-.024)], [(-.031,.014),(-.015,.019),(-.025,.013)], [(-.004,.025),(.011,.026),(.03,.017),(.046,-.005)], [(.002,.016),(.022,.007),(.034,-.012),(.034,-.027)], [(.005,.007),(.013,-.008),(.008,-.025),(.016,-.04)], [(-.009,-.015),(-.015,-.039),(-.002,-.031),(.001,-.051)]]:stroke(path,.0017)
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
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'208_etape2.blend'))
if '--look' in sys.argv:
    studio()
    render('02_avant',(3.55,-4.55,1.14),5.12)
    render('02_arriere',(-3,4,1.37),5.03)

else:
    generate(1);generate(2)
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    def show(k):
        for j,group in enumerate(lods):
            for ob in group:ob.hide_render=j!=k;ob.hide_set(j!=k)
    show(0)
    dest=root/'livraison'/'citadine'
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
    s.render.engine='CYCLES';s.cycles.samples=4;s.view_settings.look='AgX - Medium High Contrast'
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    studio();show(0)
    if "--distance" in sys.argv:
        show(2)
        render("03_LOD2",(3.55,-4.55,1.14),5.12)
        bpy.ops.wm.quit_blender()
        raise SystemExit(0)
    render('03_avant',(3.55,-4.55,1.14),5.12)
    render('03_arriere',(-3,4,1.37),5.03)
    render('03_detail',(3.6,-4,1.75),1.81,(1.382,-.724,.536))
    for k in (1,2):
        show(k);render('03_LOD'+str(k),(3.55,-4.55,1.14),5.12)
    show(0)
    paintmat=lods[0][0].data.materials[0]
    nd=paintmat.node_tree.nodes;lk=paintmat.node_tree.links.new
    img=nd.new('ShaderNodeTexImage');img.image=bpy.data.images.load(str(root/'textures'/'voitures_masque.png'));img.image.colorspace_settings.name='Non-Color'
    base=next(q for q in nd if q.type=='BSDF_PRINCIPLED').inputs['Base Color']
    mix=nd.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[2].default_value=( .87,.84,.009,1)
    lk(base.links[0].from_socket,mix.inputs[1]);lk(img.outputs[0],mix.inputs[0]);lk(mix.outputs[0],base)
    s.render.resolution_x=1440;s.render.resolution_y=900
    s.cycles.samples=8
    render('03_test_teinte',(4.18,-4.12,1.08),5.02)
    render('03_test_arriere',(-3.87,4.36,1.26),5.13)
    s.render.resolution_x=960;s.render.resolution_y=600
    s.cycles.samples=4
    s.camera.data.type='ORTHO'
    for title,d,scale in [('profil',(0,-5,0),4.6),('face',(5,0,0),2.77),('dos',(-5,0,0),2.77)]:
        s.camera.data.ortho_scale=scale
        render('03_'+title,d,scale)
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
        render('03_maillage_LOD'+str(i),(3.55,-4.55,1.14),5.12)
    








