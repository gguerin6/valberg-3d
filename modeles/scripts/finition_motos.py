from pathlib import Path
exec((Path(__file__).parent/'motos_geo.py').read_text(encoding='utf-8-sig'))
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
from mathutils import Matrix
ids=[1] if '--trial' in sys.argv else [0] if '--cross' in sys.argv else [0,1]
def meshes(i,k,m=None):
    out=[]
    for part,(v,f,u,sm) in make(i,k).items():
        me=bpy.data.meshes.new(part);me.from_pydata(v,[],f);me.update()
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
        for p,smooth in zip(me.polygons,sm):p.use_smooth=smooth
        if m:me.materials.append(m)
        out.append(obj(part+'_LOD'+str(k),me))
    return out
def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)

if '--test' in sys.argv:
 for i in ids:
    for k in range(3):
        data=make(i,k);t=[sum(len(f)-2 for f in faces) for v,faces,uv,sm in data.values()]
        a=np.array([list(x) for v,_,_,_ in data.values() for x in v]);print(i,k,sum(t),t,a.min(0),a.max(0))

def render(i,tag=''):
    s.render.engine='CYCLES';s.render.use_persistent_data=True;s.view_settings.exposure=-.86;s.cycles.samples=3;s.cycles.use_denoising=True
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.46,.51,.6);s.view_settings.look='AgX - Medium High Contrast'
    bpy.ops.mesh.primitive_plane_add(size=900,location=(0,0,-.001))
    floor=bpy.context.object;floor.data.materials.append(bpy.data.materials.new('sol'));floor.data.materials[0].diffuse_color=(.215,.24,.275,1)
    for v,w,d in [((2,-3,4),460,3),((-2,2,3),560,2),((-3,-2,1.3),110,1.4)]:
        l=obj('soft',bpy.data.lights.new('soft','AREA'));l.data.energy=w;l.data.size=d;l.location=v;l.rotation_euler=(-Vec(v)).to_track_quat('-Z','Y').to_euler()
    cam=s.camera=obj('camera',bpy.data.cameras.new('cam'))
    s.render.resolution_percentage=100;s.render.resolution_x=816;s.render.resolution_y=544
    center=Vec((0,0,.57 if i else .62))
    shots=[('profil',center,(0,-5,.17),2.48 if i else 2.64),('avant',center,(3,-3,1),2.48),('arriere',center,(-3,2,.81),2.46),('dos',center-Z*.116,(-3,0,.826),0),('moteur',(.04,0,.442 if i else .51),(.84,-3,.72),.87),('roue',rear+X*.09,(1,4,1),1.18),('guidon',(grip.x,0,grip.z-.036),(-1,.11,.74),1.09)]
    if '--focus' in sys.argv:
        s.render.resolution_x=960;s.render.resolution_y=480;s.cycles.samples=6
        shots=[('flanc',(-.045,0,.672 if i else .838),(.83,-4,.79),1.04 if i else 1.24)]
    elif not tag:shots += [('LOD'+str(k),center,(1,-4,.8),2.59) for k in range(3)]
    for j,(label,t,d,width) in enumerate(shots[:1] if tag else shots):
        if '--dos' in sys.argv and label!='dos':continue
        if j==7:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.76
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.use_denoising=True;s.cycles.samples=3
        for o in s.objects:
            if '_LOD' in o.name and not tag:
                o.hide_render=not o.name.endswith(str(max(0,j-7)))
                if j>=7:o.data.materials[0]=mat
        cam.data.type='ORTHO' if width else 'PERSP';cam.data.ortho_scale=width or 1;cam.data.lens=38
        cam.location=Vec(t)+Vec(d);cam.rotation_euler=(-Vec(d)).to_track_quat('-Z','Y').to_euler()
        s.render.filepath=str((folder/'avant_finition' if '--before' in sys.argv else folder)/(names[i]+'_'+(tag or label)+'.png'))
        bpy.ops.render.render(write_still=True)
    reset()
if '--simple' in sys.argv:
    for i in ids:
        meshes(i,1);render(i,'01')
def family(i):return names[i]
def paint(familyname):
    service=familyname=='toit_metal'
    title=familyname
    mat=bpy.data.materials.new(title)
    for i in [names.index(title)]:
        if family(i)==familyname:
            for ob in meshes(i,0,mat):ob.location.x=i*12;ob.select_set(True)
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
    s.cycles.samples=3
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


    palette=[(34,34,35,.83,0),(204,20,19,.32,0) if T else (255,190,4,.32,0),(235,237,233,.34,0),(31,31,34,.68,0),(32,34,39,.45,.16),(184,186,188,.36,.91),(81,84,89,.38,.84),(221,225,230,.16,1),(213,159,70,.24,.89),(176,150,117,.29,.93),(141,119,92,.42,.8),(204,26,12,.29,.22),(172,175,180,.28,.97),(117,119,117,.5,.5),(93,91,92,.65,.1),(26,26,27,.56,.05)]
    y,x=np.mgrid[:512,:512];u=(x-26)/460;v=(y-26)/460
    for c,(*base,r,m) in enumerate(palette[:13]):
        a,b,_,_=tile(c);ix=np.s_[b-26:b+486,a-26:a+486]
        grit=field(x,y,1,1);cloud=field(x,y,26,33)
        line=field(x,y,1,72)
        scratches=clip((field(x+y*.41,y,1,26)-1.77)*2)*clip(cloud+.3)
        tone=.015*cloud+.017*grit+.035*(grain[ix]-.5)+.02*line*m
        bump=grit*(.065 if c==0 else .019)+line*m*.023
        if c==3:
            griptex=np.sin(155*(u+v))*np.sin(155*(u-v));bump+=griptex*.27;tone+=.08*griptex
        if c==12:
            tone+=.055*np.sin(580*v);bump+=.033*np.sin(580*v)
        paintcol=np.array(base)/255*(1+tone[:,:,None])+scratches[:,:,None]*.086
        if c==9:
            t=v+.017*cloud
            paintcol+=np.exp(-((t-.18)/.125)**2)[:,:,None]*[-.34,-.25,.04]+np.exp(-((t-.36)/.12)**2)[:,:,None]*[.04,-.15,.06]
        rgb[ix]=np.round(clip(paintcol)*85)/85
        orm[ix]=np.stack([1-.18*(1-ao[ix])*(ao[ix]>0),clip(r+.032*cloud+.025*grit+scratches*.1),0*x+m],-1)
        orm[ix]=np.round(orm[ix]*32)/32
        dy,dx=np.gradient(bump-scratches*.094)
        norm[ix]=clip(np.stack([.5-.5*dx,.5-.5*dy,1-.25*(dx**2+dy**2)],-1))
        norm[ix]=np.round(norm[ix]*64)/64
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
    color=texture(title+'_couleur',rgb,480)
    packed=texture(title+'_ORM',orm,160)
    normal=texture(title+'_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    

    bpy.data.libraries.write(str(folder/(title+'.blend')),{mat},fake_user=True,compress=True)
    mat.name=title+'_source'
if '--paint' in sys.argv:
    for i in ids:paint(family(i))
def load(fam):
    with bpy.data.libraries.load(str(folder/(fam+'.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]

if '--detail' in sys.argv:
    for i in ids:
        meshes(i,0,load(names[i]));render(i,'02')
if '--export' in sys.argv:
    bpy.context.preferences.filepaths.save_version=0
    for i in ids:
        name=names[i];material=load(name);lods=[];parents={}
        for k0 in range(3):
            for o in meshes(i,k0,material):
                part=o.name.split('_LOD')[0]
                if part not in parents:
                    parents[part]=obj(part,None);parents[part].empty_display_size=.07
                    j=parts.index(part)
                    if j:
                        parents[part].parent=parents[parts[parent[j]]]
                        parents[part].location=pivots[j]-pivots[parent[j]]
                o.data.transform(Matrix.Translation(-pivots[parts.index(part)]))
                o.parent=parents[part];lods.append(o)
                o.hide_set(k0!=0);o.hide_render=k0!=0
        dest=root/'livraison'/name
        bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')),compress=True)
        for o in lods:
            o.hide_set(False);o.hide_render=False
            bpy.context.view_layer.objects.active=o
            mod=o.modifiers.new('Triangulation','TRIANGULATE');mod.keep_custom_normals=True
            bpy.ops.object.modifier_apply(modifier=mod.name)
        file=dest.with_suffix('.glb')
        bpy.ops.export_scene.gltf(filepath=str(file),export_format='GLB',export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_tangents=True,export_image_format='AUTO')
        reset()
        for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)

if '--review' in sys.argv:
    for i in ids:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        s=bpy.context.scene
        settings(i)
        bpy.ops.import_scene.gltf(filepath=str((folder/'avant_finition' if '--before' in sys.argv else root/'livraison')/(names[i]+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        render(i)



