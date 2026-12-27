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
    return clip(.52+154*(w-np.hypot(x-x1-t*a,z-z1-t*b)))
def seam(points,w=.0026):
    a=np.maximum.reduce([line(*p,*q,w) for p,q in zip(points,points[1:])])
    layer(a,[.112]*3,.45,.12,-.34,True)
def box(a,b,w,h,r=.005):
    return clip(.5+154*(r-np.hypot(np.maximum(abs(x-a)-w+r,0),np.maximum(abs(z-b)-h+r,0))))
black=[.077,.084,.093];rubber=[.105,.111,.12];chrome=[.72,.746,.762];white=[.93,.955,.97]

# Grandis occupies only previously unused regions of the common atlas.
def existing(suffix):
    img=bpy.data.images.load(str(root/'textures'/('voitures_'+suffix+'.png')),check_existing=False)
    img.colorspace_settings.name='Non-Color'
    data=np.empty((N,N,4),'f');img.pixels.foreach_get(data.ravel());bpy.data.images.remove(img)
    return data[:,:,:3].copy()
rgb=existing('couleur');orm=existing('ORM');norm=existing('normales');mask=existing('masque')[:,:,0].copy()
start(np.s_[1823:2044,6:746],373,1825,152)
rough[:]=.229+.018*grainy;metal[:]=.46
# Window-base creases, rockers and door cuts
layer(z<.185,black,.47,.03)
seam([(1.012,1.043),(1.05,.863),(1.041,.629),(.977,.31),(.951,.296),(-.831,.307),(-.88,.324),(-.941,.398),(-1.039,.591),(-1.162,.789),(-1.217,.937),(-1.192,1.054),(-1.159,1.139)],.0025)
seam([(-.096,1.093),(-.087,.687),(-.113,.299)],.0027)
seam([(-2.187,.718),(-1.845,.698),(-1.669,.648)],.0025)
seam([(1.791,.637),(1.87,.74),(2.052,.699)],.0026)
layer(line(-.824,.296,1.031,.289,.004),[.47]*3,.27,.54,.27,True)
for a,b in [(.088,.922),(-.987,.975)]:
    layer(clip(1.47-((x-a)/.073)**2-((z-b)/.035)**2),[.274]*3,.322,.52,-1,True)
    layer(box(a,b,.12,.015,.014),black,.33,.41,.42)
    layer(box(a,b+.004,.115,.011,.01),chrome,.195,.84,.83)
    layer(line(a-.074,b-.003,a-.074,b+.011,.002),black)
layer((x>1.921)&(z>.696+1.32*(2.045-x))&(z<.836+.22*(2.045-x)),[.481,.547,.603],.174,.61,.2)
layer((x< -2.104)&(z>.795)&(z<1.09),[.543,.574,.617],.235,.58,.22)
layer((x< -2.104)&(z>.79)&(z<.851),[.717,.024,.021],.25,.27)
finish()
for f in [1,-1]:
    start(np.s_[4:302,1856:2046] if f>0 else np.s_[313:615,1856:2046],1845,152 if f>0 else 461,163)
    x,z=z,x;u=abs(x)
    rough[:]=.225+grainy*.017;metal[:]=.48
    if f>0:
        q=np.hypot((u-.674)*.865,z-.401)
        layer(clip(.5+(.105-q)*74),[.47]*3,.29,.48,-.93,True)
        layer(clip(.5+(.069-q)*155),[.22]*3,.23,.48,.23)
        layer(q<.062,chrome,.15,.81,.39)
        layer(abs(q-.044)<.006,[.42,.489,.542],.22,.55)
        layer(q<.028,white,.193,.47)
        inlet=box(0,.381,.531-.48*(z-.299),.091,.058)
        layer(inlet,[.044,.051,.056],.38,.22,-.76)
        layer(inlet*(np.cos(x*360+z*316)>.22)*.6,[.178]*3,.36,.53,.26)
        layer(box(0,.162,.543,.098,.041),black,.37,.31)
        seam([(-.79,.673),(-.38,.596),(0,.591),(.38,.596),(.79,.673)],.0027)
        hi=np.interp(u,[.432,.568,.646,.806],[.623,.753,.789,.837])
        lamp=(u>.428)&(z>.62+.17*(u-.421))&(z<hi)
        layer(lamp,black,.192,.6,-.13)
        layer(lamp&(z<hi-.008),[.52,.59,.63],.192,.74,.36)
        layer(lamp&(u<.534),[.832,.302,.058],.26,.41,.13)
        grille=(u>.037+.56*(.754-z))&(u<.407-1.42*(.754-z)**2*7)&(z>.661)&(z<.76)
        layer(grille,black,.254,.32,-.5)
        layer(grille&(np.cos((u+.4*z)*216)>.31),[.442]*3,.291,.63,.36)
        layer(box(0,.495,.262,.056,.006),white,.38,.16,.29)
    else:
        seam([(-.659,1.097),(-.622,.752),(-.583,.638),(-.551,.617),(-.482,.609),(.482,.609),(.551,.617),(.583,.638),(.622,.752),(.659,1.097)],.0032)
        layer(box(0,.756,.325+.26*(z-.73),.107,.046),[.47]*3,.32,.49,-.65,True)
        layer(box(0,.761,.262,.056,.006),white,.37,.17,.29)
        layer((u>.645)&(z>.777),[.59,.633,.679],.236,.61,.23)
        layer((u>.644)&(z>.774)&(z<.835),[.74,.01,.014],.21,.35,.36)
        layer(abs(z-.367)<.004,[.66]*3,.29,.45,.27,True)
        layer(z<.206,black,.39,.33)
    finish()
start(np.s_[1771:2045,1029:1287],1156,1906,365)
r=np.hypot(x,z);theta=np.arctan2(z,x)
layer(1,[.112,.116,.122],.716,.028)
for i in [.239,.247,.302,.31]:
    layer(abs(r-i)<.002,[.156]*3,.66,.01,.28)
layer(r<.225,chrome,.223,.79,.43)
layer(r<.21,black,.34,.48,-.53)
layer(r<.157,[.328,.344,.359],.35,.76,.22)
h[:]+=.04*np.cos(r*1700)*(r<.155)
a=(theta-pi/2+pi/5)%(2*pi/5)-pi/5
layer((abs(a*r)<.027+.48*np.maximum(r-.173,0))&(r<.22),[.816]*3,.238,.78,.62)
layer(r<.059,chrome,.235,.73,.47)
layer(np.hypot(a*r,r-.043)<.009,black,.34,.42,-.45)
layer(r<.024,[.59]*3,.21,.76,.17)
finish()
# Brushed chrome GRANDIS lettering
start(np.s_[964:1046,555:764],659,1005,1050)
rough[:]=.22;metal[:]=.48
font=[
[[(1,.88),(.85,1),(.2,1),(0,.81),(0,.17),(.17,0),(.87,0),(1,.13),(1,.44),(.56,.44)]],
[[(0,0),(0,1),(.82,1),(1,.83),(1,.65),(.84,.5),(0,.5)],[(.58,.5),(1,0)]],
[[(0,0),(.46,1),(.54,1),(1,0)],[(.23,.38),(.77,.38)]],
[[(0,0),(0,1),(1,0),(1,1)]],
[[(0,0),(0,1),(.66,1),(1,.75),(1,.25),(.66,0),(0,0)]],
[[ (.5,0),(.5,1)]],
[[(1,.89),(.82,1),(.13,1),(0,.85),(0,.63),(.15,.51),(.83,.51),(1,.39),(1,.13),(.83,0),(.13,0),(0,.11)]]]
for i,paths in enumerate(font):
    for path in paths:
        for (u,v),(a,b) in zip(path,path[1:]):
            X=(i-3)*.024-.008
            d=line(X+.016*u,(v-.5)*.021,X+.016*a,(b-.5)*.021,.0015)
            layer(clip(6*(d-.45)),chrome,.181,.86,.54)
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
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'grandis_etape2.blend'))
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
    dest=root/'livraison'/'break'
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
    render('03_detail',(3.6,-4,1.75),2.21,(1.966,-.565,.556))
    for k in (1,2):
        show(k);render('03_LOD'+str(k),(3.55,-4.55,1.14),5.92)
    show(0)
    paintmat=lods[0][0].data.materials[0]
    nd=paintmat.node_tree.nodes;lk=paintmat.node_tree.links.new
    img=nd.new('ShaderNodeTexImage');img.image=bpy.data.images.load(str(root/'textures'/'voitures_masque.png'));img.image.colorspace_settings.name='Non-Color'
    base=next(q for q in nd if q.type=='BSDF_PRINCIPLED').inputs['Base Color']
    mix=nd.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[2].default_value=(.286,.328,.491,1)
    lk(base.links[0].from_socket,mix.inputs[1]);lk(img.outputs[0],mix.inputs[0]);lk(mix.outputs[0],base)
    s.render.resolution_x=1440;s.render.resolution_y=900
    s.cycles.samples=7
    render('03_test_teinte',(4.18,-4.12,1.18),5.62)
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
    








