from pathlib import Path
exec((Path(__file__).parent/'station_geo.py').read_text(encoding='utf-8-sig'))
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
def mesh(name,k,m=None):
    v,f,u,sm=make(name,k)
    me=bpy.data.meshes.new(name+str(k));me.from_pydata(v,[],f);me.update()
    me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
    for p,smooth in zip(me.polygons,sm):p.use_smooth=smooth
    if m:me.materials.append(m)
    return obj(name+'_LOD'+str(k),me)
def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
def sheet(items,tag,sz=360,mode=0):
    from mathutils import Matrix
    cam=obj('cam',bpy.data.cameras.new('cam'));cam.location.z=40
    cam.data.type='ORTHO';cam.data.ortho_scale=5;s.camera=cam
    for v,power in [((-3,4,5),3.1),((4,2,1),2.1)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=power;light.data.angle=.36;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    for i,o in enumerate(items):
        v=[(4,-6,1.3),(2,6,2.1),(4,6,2.2),(4,-6,1),(6,-3,1.3),(2,7,1.4),(4,-5,2.6),(2,-6,1),(6,-5,2.9)][i] if i<9 else (4,-6,3)
        if mode==1:v=(-v[0],-v[1],v[2]*1.3)
        if mode==2:v=(5,-3,1.5) if i in (0,3,4,6,7,8) else (1,5,2)
        rot=Vec(v).to_track_quat('Z','Y').inverted().to_matrix().to_4x4()
        if i>=9 and mode<3:
            me=o.data;bm=bmesh.new();bm.from_mesh(me);bm.transform(o.matrix_world)
            bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,0),plane_no=(0,0,1),clear_inner=True)
            bm.to_mesh(me);bm.free();o.matrix_world=Matrix.Identity(4)
        mat=rot@o.matrix_world
        pts=np.array([mat@p.co for p in o.data.vertices])
        lo=pts.min(0);hi=pts.max(0)

        center=Vec((lo+hi)/2);size=max((hi-lo)[:2])*1.13
        if mode==2:
            if i<9:
                pt,size=[((0,0,6.02),1.39),((2,0,.49),.79),((.11,-.16,.54),.65),((0,0,1.835),.41),((.03,0,1.66),.56),((.153,0,1.79),.63),((.55,0,1.65),.44),((2.186,0,6.79),.61),((.72,0,1.61),1.41)][i]
                center=rot@Vec(pt)
            else:size*=.57
            # limit all details to their own frame
        o.matrix_world=Matrix.Translation((i%5-2,1-i//5,0))@Matrix.Scale(1/size,4)@Matrix.Translation(-center)@mat
        if mode==2 or i>=9 and mode<3:
            me=o.data;bm=bmesh.new();bm.from_mesh(me);bm.transform(o.matrix_world)
            for axis,limit in [(0,i%5-2),(1,1-i//5)]:
                for sign in (-1,1):
                    norm=Vec((0,0,0));norm[axis]=sign
                    bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=norm*(.49+sign*limit),plane_no=norm,clear_outer=True)
            bm.to_mesh(me);bm.free();o.matrix_world=Matrix.Identity(4)
    s.render.resolution_x=5*sz;s.render.resolution_y=3*sz;s.render.resolution_percentage=100
    path=str(folder/('station_'+tag+'.png'));s.render.filepath=path
    bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(path,check_existing=False)
    arr=np.empty((3*sz,5*sz,4),'f');im.pixels.foreach_get(arr.ravel())
    out=bpy.data.images.new('crop',sz,sz,alpha=False)
    for i,name in enumerate(names):
        y=(2-i//5)*sz;x=i%5*sz
        out.pixels.foreach_set(arr[y:y+sz,x:x+sz].ravel())
        out.filepath_raw=str(folder/(name+'_'+tag+'.png'));out.file_format='PNG';out.save()
    bpy.data.images.remove(im);bpy.data.images.remove(out)
    reset()
if '--simple' in sys.argv:
    sheet([mesh(n,1) for n in names],'01_volumes',240)
if '--paint' in sys.argv:
    mat=bpy.data.materials.new('Station')
    for j,n in enumerate(names):
        ob=mesh(n,0,mat);ob.location.x=j*10;ob.select_set(True)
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
    maps=['lot1_couleur','lot1_ORM','lot1_normales']
    def read(n):
        im=bpy.data.images.load(str(folder/'atlas_avant_station'/(n+'.png')))
        im.colorspace_settings.name='Non-Color'
        arr=np.empty((N,N,4),'f');im.pixels.foreach_get(arr.ravel())
        bpy.data.images.remove(im);return arr[:,:,:3].copy()
    rgb,orm,norm=map(read,maps)
    alpha=np.ones((N,N),'f')
    palette=[(42,53,60,55,50),(178,185,188,47,83),(98,109,116,48,74),(30,33,37,77,0),(197,28,32,41,4),(218,220,217,48,9),(247,84,12,52,0),(21,94,134,41,34),(244,178,28,39,26),(65,86,109,43,50),(194,146,78,34,81),(53,76,45,68,0),(255,233,187,23,0),(239,85,23,56,0),(165,173,170,48,62),(87,82,63,55,0),(248,88,9,65,0),(170,166,156,84,0)]
    for i,(r,g,b,rough,metal) in enumerate(palette):
        x0,y0,x1,y1=tile(i)
        reg=np.s_[y0//256*256:((y1+255)//256)*256,x0//256*256:((x1+255)//256)*256]
        y,x=np.indices(alpha[reg].shape,dtype='f')
        u=(x-x0%256)/(x1-x0);v=(y-y0%256)/(y1-y0)
        a=field(x,y,30,39);w=field(x,y,7,9);d=field(x,y,2,2)
        micro=rng.normal(size=x.shape);etch=grain[reg]-.5
        stain=.014*a+.009*w+.006*d+.004*micro+.011*etch
        h=.028*w+.019*d+.007*micro
        if i in (G,M):
            stain+=.024*np.round(w+d*.5)+.01*field(x,y,3,44);h+=.031*d
        if i==P:
            seam=np.exp(-((np.sin(12*pi*u))/.16)**2)
            fold=field(x,y,4,43)
            h+=.36*fold-.24*seam;stain+=.017*fold-.06*seam
        if i==NET:
            holes=(abs(np.sin(36*pi*u))>.254)&(abs(np.sin(15*pi*v))>.215)&(v>.012)&(v<.988)&(u>.003)&(u<.997)
            alpha[reg]=1-holes.astype('f')
            h+=.2*np.sin(72*pi*u)*np.cos(30*pi*v)
        if i==ROCK:
            vein=np.maximum(0,np.cos(v*93+1.93*a+.53*w+.18*d))**10
            cracks=clip((abs(field(x,y,40,52)+.14*w+.056*d)-.0)*14)
            stain=.039*a+.032*w+.025*d+.018*micro+.075*vein-.105*(1-cracks)
            h+=1.3*a+.48*w+.141*d+.23*vein+.53*cracks
        rgb[reg]=clip(np.array([r,g,b])/255+stain[:,:,None])
        orm[reg]=np.stack([1-.16*(1-ao[reg])*(ao[reg]>0),clip(rough*.01+.024*w+.021*d),np.full_like(x,metal*.01)],axis=-1)
        dy,dx=np.gradient(h);n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[reg]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
    def texture(name,arr,y):
        im=bpy.data.images.new(name,N,N,alpha=name.endswith('couleur'))
        im.colorspace_settings.name='Non-Color'
        data=np.ones((N,N,4),'f');data[:,:,:3]=arr
        if name.endswith("couleur"):data[:,:,3]=alpha
        im.pixels.foreach_set(data.ravel())
        im.filepath_raw=str(root/'textures'/(name+'.png'))
        im.file_format='PNG';im.save()
        if name.endswith('couleur'):im.colorspace_settings.name='sRGB'
        im.reload();im.pack()
        tex=node('TexImage',-800,y);tex.image=im
        return tex.outputs[0]
    color=texture('lot1_couleur',rgb,480)
    packed=texture('lot1_ORM',orm,160)
    normal=texture('lot1_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    
    mask=mat.copy();mask.name='Station filet'
    nt=mask.node_tree
    gt=nt.nodes.new('ShaderNodeMath');gt.operation='GREATER_THAN';gt.inputs[1].default_value=.45
    nt.links.new(nt.nodes[color.node.name].outputs[1],gt.inputs[0]);nt.links.new(gt.outputs[0],nt.nodes[shader.name].inputs['Alpha'])
    bpy.data.libraries.write(str(folder/'station_materiaux.blend'),{mask,mat},fake_user=True,compress=True)
    sheet([mesh(n,0,mask if n=='filet' else mat) for n in names],'02_detail',320)

if '--export' in sys.argv:
    with bpy.data.libraries.load(str(folder/'station_materiaux.blend')) as (src,dst):dst.materials=src.materials
    bpy.context.preferences.filepaths.save_version=0
    for name in names:
        m=bpy.data.materials['Station filet' if name=='filet' else 'Station']
        parent=obj(name,None);parent.empty_display_size=.11
        lods=[mesh(name,k,m) for k in range(3)]
        for k,o in enumerate(lods):
            o.parent=parent
            o.hide_set(k!=0);o.hide_render=k!=0
        dest=root/'livraison'/name
        bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')),compress=True)
        for o in lods:
            o.hide_set(False);o.hide_render=False
            bpy.context.view_layer.objects.active=o
            mod=o.modifiers.new('Triangulation','TRIANGULATE');mod.keep_custom_normals=True
            bpy.ops.object.modifier_apply(modifier=mod.name)
        file=dest.with_suffix('.glb')
        bpy.ops.export_scene.gltf(filepath=str(file),export_format='GLB',export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_tangents=True,export_image_format='AUTO')
        if name=='filet':
            buf=file.read_bytes();end=20+struct.unpack_from('<I',buf,12)[0]
            meta=json.loads(buf[20:end]);m=meta['materials'][0];m.update(alphaMode='MASK',alphaCutoff=.45,doubleSided=True)
            data=json.dumps(meta,separators=(',',':')).encode();data+=b' '*(-len(data)%4)
            file.write_bytes(buf[:8]+struct.pack('<II',len(buf)+20+len(data)-end,len(data))+buf[16:20]+data+buf[end:])
        reset()
        for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)

if '--review' in sys.argv:
    from mathutils import Matrix
    masters=[]
    for n in names:
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(n+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        meshes=[]
        for k in range(3):
            o=bpy.data.objects[n+'_LOD'+str(k)]
            me=o.data;me.transform(o.matrix_world);meshes.append(me)
        masters.append(meshes);reset()
    # all files share the atlas
    for i,group in enumerate(masters):
        if i!=5:
            for me in group:me.materials[0]=masters[0][0].materials[0]
    for j,tag in enumerate(['03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2']):
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.86
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.use_denoising=False;s.cycles.samples=2
        items=[]
        for n,mm in zip(names,masters):
            me=mm[max(0,j-3)].copy()
            if j>=3:me.materials[0]=mat
            items.append(obj(n,me))
        sheet(items,tag,360 if j<3 else 280,j)

