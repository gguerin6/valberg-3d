from pathlib import Path
exec((Path(__file__).parent/'remontee.py').read_text(encoding='utf-8-sig'))
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.render.engine='CYCLES'
s.cycles.samples=3
s.cycles.use_denoising=True
s.render.image_settings.file_format='PNG'
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=bpy.data.worlds.new('Studio');s.world.color=(.54,.59,.65)
def obj(name,data):
    o=bpy.data.objects.new(name,data);s.collection.objects.link(o);return o

def construct(name,k,mat=None,parents=None):
    if parents is None:parents={}
    objects=[]
    for part,(pos,v,f,u,sm) in make(name,k).items():
        if part not in parents:
            par=obj(part,None);par.location=pos;par.empty_display_size=.13;parents[part]=par
            if part=='bar':par.parent=parents['chair']
        me=bpy.data.meshes.new(part+str(k));me.from_pydata(v,[],f);me.update()
        assert len(me.loops)==len(u)
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
        for poly,smooth in zip(me.polygons,sm):poly.use_smooth=smooth
        if mat:me.materials.append(mat)
        o=obj(part+'_LOD'+str(k),me);o.parent=parents[part];objects.append(o)
    bpy.context.view_layer.update()
    return objects
def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    for m in list(bpy.data.meshes):bpy.data.meshes.remove(m)
def render(name,tag,size=640,view=0):
    idx=names.index(name)
    cam=obj('cam',bpy.data.cameras.new('cam'));s.camera=cam;cam.data.type='ORTHO'
    for v,pow in [((4,-4,7),3.7),((-4,3,2),1.83)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=pow;light.data.angle=.31;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    direction=Vec([(6,-4,1.44),(6,-4,2.71),(8,-5,2.21),(-8,-5,2.05)][idx])
    if view==2 and idx==3:
        fill=obj('sun',bpy.data.lights.new('sun','SUN'))
        fill.data.energy=2.4;fill.data.angle=.51;fill.rotation_euler=Vec((-2,-3,-5)).to_track_quat('Z','Y').to_euler()
    if view==1:direction=Vec((-direction.x,-direction.y,direction.z*1.23))
    if view==2:direction=Vec([(4,-3,1.9),(1,-4,1.46),(5,-4,2.62),(-3,-4,-1.92)][idx])
    rot=direction.to_track_quat('Z','Y')
    pts=np.array([rot.inverted()@(o.matrix_world@p.co) for o in s.objects if o.type=='MESH' for p in o.data.vertices])
    aspect=1.36
    scale=max(np.ptp(pts,axis=0)*[1,aspect,0])*1.14
    center=rot@Vec((pts.max(0)+pts.min(0))/2)
    if view==2:
        center,scale=[((-.03,0,-2.487),2.68),((0,-2.56,2.94),4.09),((1.53,0,5.067),5.96),((0,0,3.21),6.49)][idx]
        center=Vec(center)
    cam.data.ortho_scale=scale;cam.rotation_euler=rot.to_euler();cam.location=center+direction.normalized()*36
    s.render.resolution_x=size;s.render.resolution_y=int(size/aspect)
    s.render.resolution_percentage=100
    s.cycles.samples=6 if view<3 else 2;s.cycles.use_denoising=view<3
    if view<3 and name!='siege' and direction.z>0:
        bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.004))
        ground=bpy.context.object;m=bpy.data.materials.new('Sol');m.diffuse_color=(.102,.133,.16,1);m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color;m.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value=.93;ground.data.materials.append(m)
    s.render.filepath=str(folder/(name+'_'+tag+'.png'))
    bpy.ops.render.render(write_still=True)
    for o in list(s.objects):
        if o.type in ('CAMERA','LIGHT') or o.name=='Plane':bpy.data.objects.remove(o,do_unlink=True)
if '--simple' in sys.argv:
    for name in names:
        construct(name,1);render(name,'01_volumes',480);reset()
if '--paint' in sys.argv:
    mat=bpy.data.materials.new('Remontee')
    for j,name in enumerate(names):
        for ob in construct(name,0,mat):
            transform=ob.matrix_world.copy()
            ob.parent=None;ob.matrix_world=transform;ob.location.x+=j*21
            ob.select_set(True)
    bpy.context.view_layer.objects.active=ob
    bpy.ops.object.join()
    s.cycles.samples=1
    mat.use_nodes=True
    
    nodes=mat.node_tree.nodes
    link=mat.node_tree.links.new
    def node(name,x=0,y=0):
        a=nodes.new('ShaderNode'+name);a.location=(x,y);return a
    out=nodes.get('Material Output')
    tmp=bpy.data.images.new('Cuisson',N,N,float_buffer=True)
    tmp.colorspace_settings.name='Non-Color'
    target=node('TexImage');target.image=tmp
    coord=node('TexCoord')
    mapping=node('VectorMath');mapping.operation='MULTIPLY'
    mapping.inputs[1].default_value=(83,83,5)
    link(coord.outputs['Object'],mapping.inputs[0])
    noise=node('TexNoise');noise.inputs['Scale'].default_value=1
    noise.inputs['Detail'].default_value=4
    link(mapping.outputs[0],noise.inputs[0])
    emit=node('Emission')
    link(noise.outputs[0],emit.inputs[0]);link(emit.outputs[0],out.inputs[0])
    def bake(kind):
        nodes.active=target
        bpy.ops.object.bake(type=kind,margin=5,margin_type='EXTEND')
        arr=np.empty((N,N,4),'f');tmp.pixels.foreach_get(arr.ravel())
        return arr[:,:,0].copy()
    grain=bake('EMIT')
    s.cycles.samples=5
    ao=bake('AO')
    print('baked',grain.max(),ao.max())
    
    
    nodes.clear()
    bpy.data.images.remove(tmp)
    rgb=np.full((N,N,3),.35,'f')
    orm=np.empty_like(rgb);orm[:]=[1,.65,0]
    norm=np.empty_like(rgb);norm[:]=[.5,.5,1]
    rng=np.random.default_rng(216)
    clip=lambda a:np.clip(a,0,1)
    def field(x,y,dx,dy):
        x=x/dx+20;y=y/dy+20
        i=np.floor(x).astype(int);j=np.floor(y).astype(int)
        a=x-i;b=y-j
        a=a*a*(3-2*a);b=b*b*(3-2*b)
        f=rng.normal(size=(j.max()+2,i.max()+2))
        return (f[j,i]*(1-a)+f[j,i+1]*a)*(1-b)+(f[j+1,i]*(1-a)+f[j+1,i+1]*a)*b
    reset()

    palette=[(42,54,62,47,45),(169,180,185,46,79),(88,105,117,43,73),(23,29,34,81,1),(182,36,23,48,13),(229,227,211,37,28),(244,110,28,37,32),(13,95,111,34,38),(236,162,20,45,21),(56,67,81,64,1),(162,108,66,68,0),(154,151,143,89,0),(62,95,111,19,43),(81,94,101,63,69),(194,201,196,54,50),(202,207,204,44,37)]
    for i,(r,g,b,rough,metal) in enumerate(palette):
        x0,y0,x1,y1=tile(i)
        reg=np.s_[y0-26:y1+26,x0-26:x1+26]
        y,x=np.indices((512,512),dtype='f')
        u=(x-26)/460;v=(y-26)/460
        a=field(x,y,55,61);w=field(x,y,9,13);d=field(x,y,2,2)
        etch=grain[reg]-.5
        stain=.011*a+.006*w+.004*d+.014*etch
        h=.009*w+.008*d
        col=np.array([r,g,b])/255
        if i in (M,G):
            stain+=.024*np.round(w*.63+d*.33)+.008*field(x,y,6,51)
            h+=.023*d
        if i==C:
            pits=clip((-d-1.42)*.78)
            h+=.037*d+.037*w-.25*pits
            stain+=.02*d+.019*w-.119*pits
        if i==A:
            grainwood=field(x+3*a+1.4*w,y,3,121)
            stain+=.057*grainwood+.034*field(x,y,22,148)+.021*np.sin(.39*x+a*2+.81*w)
            h+=.087*grainwood
        if i==T:
            edge=np.minimum.reduce([u,v,1-u,1-v])
            seam=np.exp(-((edge-.058)/.005)**2)
            stitch=(np.cos(2*pi*34*(u+v))>.0)*np.exp(-((edge-.074)/.0038)**2)
            stain+=.073*stitch-.082*seam+.013*np.cos(92*pi*u)
            h+=.16*stitch-.26*seam+.015*np.cos(92*pi*u)
        if i==P:
            grid=(np.cos(44*pi*u)>.43)|(np.cos(28*pi*v)>.57)
            stain+=grid*.121-.041;h+=grid*.22
        if i==L:
            stain=.143*(v-.4)+.036*a+.019*field(x,y,38,190)+.028*np.tanh((v-.43)*21+.57*a)
            h*=.06
        if i==S:
            h+=.09*np.cos(36*pi*v)
        if i in (U,D,W,O):
            stain*=.51
            scratch=clip((field(x,y,1.3,25)-1.86)*1.12)
            stain+=.079*scratch;h-=.028*scratch
        rgb[reg]=clip(col+stain[:,:,None])
        orm[reg]=np.stack([1-.18*(1-ao[reg])*(ao[reg]>0),clip(rough*.01+.022*w+.009*d),np.full_like(x,metal*.01)],axis=-1)
        dy,dx=np.gradient(h);n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[reg]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
    for arr,q in [(rgb,2),(norm,3),(orm,4)]:
        arr[:]=np.minimum(255,np.round(arr*255/q)*q)/255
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
    color=texture('lot2_couleur',rgb,480)
    packed=texture('lot2_ORM',orm,160)
    normal=texture('lot2_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    

    bpy.data.libraries.write(str(folder/'lot2_mat.blend'),{mat},fake_user=True,compress=True)
    for name in names:
        construct(name,0,mat);render(name,'02_finition',720);reset()

if '--export' in sys.argv:
    with bpy.data.libraries.load(str(folder/'lot2_mat.blend')) as (src,dst):dst.materials=src.materials
    mat=bpy.data.materials['Remontee']
    bpy.context.preferences.filepaths.save_version=0
    for name in names:
        parents={}
        all_lods=[construct(name,k,mat,parents) for k in range(3)]
        dest=root/'livraison'/name
        for group in all_lods[1:]:
            for o in group:o.hide_set(True);o.hide_render=True
        bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')),compress=True)
        for group in all_lods:
            for o in group:
                o.hide_set(False);o.hide_render=False
                bpy.context.view_layer.objects.active=o
                mod=o.modifiers.new('Triangulation','TRIANGULATE');mod.keep_custom_normals=True
                bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.ops.export_scene.gltf(filepath=str(dest.with_suffix('.glb')),export_format='GLB',export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_tangents=True,export_image_format='AUTO')
        reset()
if '--review' in sys.argv:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES';s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.54,.59,.65)
    for name in names:
        reset()
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(name+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        meshes=[o for o in s.objects if o.type=='MESH']
        for k in range(3):
            for part,(pos,verts,*_) in make(name,k).items():
                o=bpy.data.objects[part+'_LOD'+str(k)]
                assert o.parent.name==part
                assert (o.parent.matrix_world.translation-Vec(pos)).length<.0001
                pts=np.array([o.matrix_world@p.co for p in o.data.vertices])
                assert np.max(abs(np.ptp(pts,axis=0)-np.ptp(verts,axis=0)))<.0001
                if part=='bar':assert o.parent.parent.name=='chair'
                if part=='module':assert abs(np.ptp(pts,axis=0)[2]-2)<.0001
                if part=='bullwheel':assert abs(np.ptp(pts,axis=0)[0]-5.2)<.0001
                if part=='station':assert not any(abs(y)>1.1 and z<3.299 for x,y,z in pts)
        print('Pivots et cotes OK',name,flush=True)
        for o in meshes:o.hide_render=not o.name.endswith('LOD0')
        for j,tag in enumerate(['03_avant','03_arriere','03_detail']):
            if '--update' in sys.argv and not (name=='gare_haute' and j==2):continue
            render(name,tag,864 if not j else 720,j)
        mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
        nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.79
        mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
        nt.links.new(w.outputs[0],mix.inputs[0]);em=nt.nodes.new('ShaderNodeEmission')
        nt.links.new(mix.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
        for k in range(3):
            for o in meshes:
                o.hide_render=not o.name.endswith('LOD'+str(k))
                o.data.materials[0]=mat
            if '--update' in sys.argv and (k!=2 or name.startswith('gare')):continue
            render(name,'LOD'+str(k),640,3)

