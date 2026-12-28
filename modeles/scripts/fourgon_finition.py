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

# Jumper occupies only previously unused regions of the common atlas.
def existing(suffix):
    img=bpy.data.images.load(str(root/'textures'/('voitures_'+suffix+'.png')),check_existing=False)
    img.colorspace_settings.name='Non-Color'
    data=np.empty((N,N,4),'f');img.pixels.foreach_get(data.ravel());bpy.data.images.remove(img)
    return data[:,:,:3].copy()
rgb=existing('couleur');orm=existing('ORM');norm=existing('normales');mask=existing('masque')[:,:,0].copy()
start(np.s_[373:484,12:1292],649,371,214)
z[:]=z*214/96+.16
rough[:]=.268+.03*grainy;metal[:]=.37
layer((z<.284)|((z<.776)&(z>.528))|((x>2.116)&(z<.91+.06*clip((2.42-x)/.26)))|((x< -2.108)&(z<.527)),[.136,.151,.165],.472,.13,-.41)
for u in [-.996,.409,.628]:
    seam([(u,.287),(u,1.261)],.0036)
seam([(1.299,.272),(1.314,.717),(1.53,.929),(1.62,1.234)],.004)
for a,b in [(.752,1.106),(.262,1.096)]:
    layer(box(a,b,.115,.045,.02),black,.34,.22,-.67)
    layer(box(a,b,.098,.017,.011),[.206]*3,.255,.37,.69)
for a in [-2.32,-.4,1.15]:
    layer(box(a,.622,.058,.022,.009),[.991,.433,.051],.183,.28,.32)

layer((x< -2.521)&(z>.55),[.76,.015,.025],.23,.25)
finish()
start(np.s_[1045:1288,556:766],661,1043,94)
u=abs(x)
layer(1,[.143,.153,.168],.447,.127)
layer(box(0,.728,.424,.233,.061),black,.348,.33,-.61)
layer(box(0,.352,.468,.069,.028),black,.371,.21,-.57)
layer((u<.421)&(z>.54)&(z<.924)&(z%.067<.014),[.266]*3,.311,.51,.31)
layer((u>.441)&(z>.79+.21*(u-.437))&(z<.924+.22*(u-.437)),black,.195,.45,.22)
layer((u>.441)&(abs(z-.894-.22*(u-.437))<.016),white,.218,.36,.15)
layer(z>1.035,[.715]*3,.246,.41,.13,True)
layer(box(0,.489,.261,.057,.003),white,.36,.13,.31)
q=np.hypot(u-.643,z-.425)
layer(q<.095,black,.258,.28,-.48)
layer(q<.061,chrome,.172,.84,.42)
layer(q<.044,[.419,.48,.541],.15,.59,.22)
layer(q<.025,white,.16,.41,.24)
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
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'fourgon_etape2.blend'))
if '--look' in sys.argv:
    studio()
    render('02_avant',(3.55,-4.55,1.14),7.18)
    render('02_arriere',(-3,4,1.37),7.1)

else:
    generate(1);generate(2)
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    def show(k):
        for j,group in enumerate(lods):
            for ob in group:ob.hide_render=j!=k;ob.hide_set(j!=k)
    show(0)
    dest=root/'livraison'/'fourgon'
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
        render("03_LOD2",(3.55,-4.55,1.14),7.18)
        bpy.ops.wm.quit_blender()
        raise SystemExit(0)
    render('03_avant',(3.55,-4.55,1.14),7.18)
    render('03_arriere',(-3,4,1.37),7.1)
    render('03_detail',(3.6,-4,1.75),2.33,(2.177,-.638,.732))
    for k in (1,2):
        show(k);render('03_LOD'+str(k),(3.55,-4.55,1.14),7.18)
    show(0)
    paintmat=lods[0][0].data.materials[0]
    nd=paintmat.node_tree.nodes;lk=paintmat.node_tree.links.new
    img=nd.new('ShaderNodeTexImage');img.image=bpy.data.images.load(str(root/'textures'/'voitures_masque.png'));img.image.colorspace_settings.name='Non-Color'
    base=next(q for q in nd if q.type=='BSDF_PRINCIPLED').inputs['Base Color']
    mix=nd.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[2].default_value=(.064,.243,.37,1)
    lk(base.links[0].from_socket,mix.inputs[1]);lk(img.outputs[0],mix.inputs[0]);lk(mix.outputs[0],base)
    s.render.resolution_x=960;s.render.resolution_y=600
    s.cycles.samples=4
    render('03_test_teinte',(4.18,-4.12,1.18),7.01)
    render('03_test_arriere',(-3.87,4.36,.91),6.93)
    s.render.resolution_x=960;s.render.resolution_y=600
    s.cycles.samples=4
    s.camera.data.type='ORTHO'
    for title,d,scale in [('profil',(0,-5,0),6.45),('face',(5,0,0),4.52),('dos',(-5,0,0),4.52)]:
        s.camera.data.ortho_scale=scale
        render('03_'+title,d,scale)
    s.camera.data.type='PERSP'
    s.camera.data.type='ORTHO';s.camera.data.ortho_scale=6.48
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
        render('03_maillage_LOD'+str(i),(3.55,-4.55,1.14),7.18)
