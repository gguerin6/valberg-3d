from pathlib import Path
exec((Path(__file__).parent/'glisse.py').read_text(encoding='utf-8-sig'))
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
    parts=make(name,k)
    for part,(pos,v,f,u,sm) in parts.items():
        if part not in parents:
            par=obj(part,None);par.location=pos;par.empty_display_size=.13;parents[part]=par
            if part in parents_map:
                par.parent=parents[parents_map[part]]
                par.location=Vec(pos)-Vec(parts[parents_map[part]][0])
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
    direction=Vec([(4,-5,5),(4,-5,4.6),(3,-7,1.3),(5,-6,4),(2.7,-8,2.1)][idx])
    if view==2 and idx==4:
        fill=obj('sun',bpy.data.lights.new('sun','SUN'))
        fill.data.energy=2.4;fill.data.angle=.51;fill.rotation_euler=Vec((-2,-3,-5)).to_track_quat('Z','Y').to_euler()
    if view==1:direction=Vec((-direction.x,-direction.y,direction.z*1.23))
    if view==2:direction=Vec([(2,-5,3),(3,-5,4),(3,-7,2),(4,-5,4),(-2,-6,1.6)][idx])
    rot=direction.to_track_quat('Z','Y')
    pts=np.array([rot.inverted()@(o.matrix_world@p.co) for o in s.objects if o.type=='MESH' for p in o.data.vertices])
    aspect=1.36
    scale=max(np.ptp(pts,axis=0)*[1,aspect,0])*1.14
    center=rot@Vec((pts.max(0)+pts.min(0))/2)
    if view==2:
        center,scale=[((0,-.076,.042),.58),((.27,0,.101),.446),((-.026,0,-.031),.327),((-.061,0,.243),.593),((-.276,0,.47),.829)][idx]
        center=Vec(center)
    cam.data.ortho_scale=scale;cam.rotation_euler=rot.to_euler();cam.location=center+direction.normalized()*36
    s.render.resolution_x=size;s.render.resolution_y=int(size/aspect)
    s.render.resolution_percentage=100
    s.cycles.samples=6 if view<3 else 2;s.cycles.use_denoising=view<3
    if view<3 and name!='baton' and direction.z>0:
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
    mat=bpy.data.materials.new('Glisse')
    for j,name in enumerate(names):
        for ob in construct(name,0,mat):
            worldmat=ob.matrix_world.copy()
            ob.parent=None;ob.matrix_world=worldmat;ob.location.x+=j*21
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

    palette=[(42,49,56,41,46),(188,195,201,31,86),(96,110,120,41,77),(28,31,34,81,1),(213,43,23,41,13),(233,227,211,37,28),(249,106,23,32,28),(13,101,197,31,15),(236,162,20,45,21),(51,57,62,69,1),(209,150,56,24,76),(211,65,21,32,43)]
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
        if i==B:
            h+=.013*d
        if i==T:
            edge=np.minimum.reduce([u,v,1-u,1-v])
            seam=np.exp(-((edge-.058)/.005)**2)
            stitch=(np.cos(2*pi*34*(u+v))>.0)*np.exp(-((edge-.074)/.0038)**2)
            stain+=.073*stitch-.082*seam+.013*np.cos(92*pi*u)
            h+=.16*stitch-.26*seam+.015*np.cos(92*pi*u)
        if i in (U,D,W,O,C):
            stain*=.51
            scratch=clip((field(x,y,1.3,25)-1.86)*1.12)
            stain+=.079*scratch;h-=.028*scratch
        rgb[reg]=clip(col+stain[:,:,None])
        orm[reg]=np.stack([1-.18*(1-ao[reg])*(ao[reg]>0),clip(rough*.01+.022*w+.009*d),np.full_like(x,metal*.01)],axis=-1)
        dy,dx=np.gradient(h);n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[reg]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
    # Longitudinal artwork, in the same UV positions on both levels.
    for i in range(2):
        reg=np.s_[1536+i*256:1792+i*256,:]
        y,x=np.indices((256,2048),dtype='f')
        u=(x-66)/1916;v=(y-14)/228
        col=np.zeros((256,2048,3),'f')
        col[:]=[.047,.118,.185] if not i else [.067,.125,.158]
        tint=np.array([.96,.28,.064] if not i else [.19,.787,.707])
        line=np.array([.986,.852,.624] if not i else [.958,.73,.302])
        if i:
            col+=np.clip(1.48*u-.186,0,1)[:,:,None]*[.15,.36,.33]
            disc=((x-1547)**2+(y-143)**2)**.5
            col[disc<81]=[.99,.53,.174]
            col[(disc>88)&(disc<90)]=line
            for j in range(4):
                ridge=.61-j*.151+.11*np.sin(19*u+j)+.097*np.sin(37*u-j)+.046*field(x,np.zeros_like(x),29,1)+.016*field(x,np.zeros_like(x),6,1)
                col[v<ridge]=[[.45,.78,.719],[.109,.52,.52],[.044,.264,.321],[.026,.111,.145]][j]
            col[(u<.2)&(abs(np.sin(62*v+7*np.sin(u*19)+3*np.sin(6*v+u*24)))<.128)]=tint
        else:
            d=u+.087*(v-.5)
            col[d<.14]=tint
            col[(d>.15)&(d<.157)]=line
            col[(d>.16)&(d<.178)]=[.179,.58,.62]
            col[(d>.23)&(d<.78)&(abs(np.sin(52*v+6*np.sin(37*u)+2*np.sin(6*v+u*45)))<.121)]=[.138,.32,.383]
            col[(d>.746)&(d<.78)]=tint
            col[(d>.792)&(d<.8)]=line
            ridge=.817+.106*abs(v-.59)+.013*np.sin(15*v)+.002*field(y,np.zeros_like(y),6,1)
            col[u>ridge]=[.16,.551,.57]
            col[u>ridge+.015]=[.9,.87,.79]
            col[u>ridge+.083]=tint
            col[abs(v-.5)<.013]=line
        scratches=clip((field(x,y,47,1.3)-1.65)*.7)
        rgb[reg]=clip(col+(.011*field(x,y,11,8)+.068*scratches)[:,:,None])
        orm[reg]=np.stack([1-.096*(1-ao[reg]),.32+.061*scratches+.02*field(x,y,12,17),np.full_like(x,.18)],axis=-1)
        dy,dx=np.gradient(col.mean(axis=2)*.13-scratches*.093)
        norm[reg]=np.stack([.5-.5*dx,.5-.5*dy,np.ones_like(x)],axis=-1)
    for arr,q in [(rgb,2),(norm,4),(orm,4)]:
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
    color=texture('lot4_couleur',rgb,480)
    packed=texture('lot4_ORM',orm,160)
    normal=texture('lot4_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    

    bpy.data.libraries.write(str(folder/'lot4_mat.blend'),{mat},fake_user=True,compress=True)
    for name in names:
        construct(name,0,mat);render(name,'02_finition',720);reset()

if '--export' in sys.argv:
    with bpy.data.libraries.load(str(folder/'lot4_mat.blend')) as (src,dst):dst.materials=src.materials
    mat=bpy.data.materials['Glisse']
    bpy.context.preferences.filepaths.save_version=0
    for name in names:
        parents={}
        all_lods=[construct(name,k,mat,parents) for k in range(2)]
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
        for k in range(2):
            for part,(pos,verts,*_) in make(name,k).items():
                o=bpy.data.objects[part+'_LOD'+str(k)]
                assert o.parent.name==part
                assert (o.parent.matrix_world.translation-Vec(pos)).length<.0001
                pts=np.array([o.matrix_world@p.co for p in o.data.vertices])
                assert np.max(abs(np.ptp(pts,axis=0)-np.ptp(verts,axis=0)))<.0001
                if part in parents_map:assert o.parent.parent.name==parents_map[part]
                if part.startswith('Wheel_'):assert abs(pts[:,2].min())<.0001
                if part.startswith('ski_') or part=='snowboard':assert abs(pts[:,2].min())<.00001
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
        for k in range(2):
            for o in meshes:
                o.hide_render=not o.name.endswith('LOD'+str(k))
                o.data.materials[0]=mat
            if '--update' in sys.argv and (k!=2 or name.startswith('gare')):continue
            render(name,'LOD'+str(k),640,3)

