from pathlib import Path
exec((Path(__file__).parent/'front_geo.py').read_text(encoding='utf-8-sig'))
import bpy,sys,math
from mathutils import Vector as Vec,Matrix
from pathlib import Path
root=Path(__file__).resolve().parents[1]
folder=root/'rendus';dest=root/'livraison'
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def obj(name,data):
    o=bpy.data.objects.new(name,data);bpy.context.scene.collection.objects.link(o);return o
def studio():
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=4;s.cycles.max_bounces=3;s.cycles.use_denoising=True;s.render.use_persistent_data=True
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.54,.59,.65);s.view_settings.look='AgX - Medium High Contrast'
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.002))
    ground=bpy.context.object;m=bpy.data.materials.new('sol');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.24,.27,.31,1);ground.data.materials.append(m)
    for v,w,d in [((5,-6,9),1700,6),((-4,4,8),2200,5),((-6,-3,4),600,3)]:
        l=obj('soft',bpy.data.lights.new('soft','AREA'));l.data.energy=w;l.data.size=d;l.location=v;l.rotation_euler=(-Vec(v)).to_track_quat('-Z','Y').to_euler()
    cam=s.camera=obj('camera',bpy.data.cameras.new('cam'));cam.data.type='ORTHO'
    return s
def shot(tag,t,d,width,w=720,h=480):
    s=bpy.context.scene;cam=s.camera;cam.data.ortho_scale=width
    cam.location=Vec(t)+Vec(d).normalized()*35;cam.rotation_euler=(-Vec(d)).to_track_quat('-Z','Y').to_euler()
    s.render.resolution_percentage=100;s.render.resolution_x=w;s.render.resolution_y=h
    s.render.filepath=str(folder/(tag+'.png'));bpy.ops.render.render(write_still=True)
def loadasset(n,k=0):
    bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(n+'.glb')))
    bpy.context.view_layer.update()
    obs=list(bpy.context.selected_objects)
    for o in obs:
        if o.type=='MESH':o.hide_render='_LOD' in o.name and ('_LOD'+str(k)) not in o.name
    return obs

ids=[int(x) for x in sys.argv[sys.argv.index('--')+1:] if x.isdigit()] or list(range(7))
def family(i):return 'service'
def meshes(i,k,mats=None):
    data,axes=make(i,k)
    for part,(v,f,u,sm) in data.items():
        me=bpy.data.meshes.new(part);me.from_pydata(v,[],f);me.update()
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/2048).ravel())
        for p,smooth in zip(me.polygons,sm):p.use_smooth=smooth
        if mats:
            key='vitres' if part=='glass' else 'chenille' if part.startswith('track') else family(i)
            me.materials.append(mats[key])
        yield obj(part+'_LOD'+str(k),me),axes[part]
if '--test' in sys.argv:
    for i in ids:
        for k in range(3):
            data,axes=make(i,k)
            a=np.array([p for v,f,u,sm in data.values() for p in v])
            counts=[sum(len(x)-2 for x in f) for v,f,u,sm in data.values()]
            print('SIZE',i,k,sum(counts),np.ptp(a,0).round(3),round(a[:,2].min(),4),counts)
def atlas():
    import zlib
    def png(file,pixels):
        def chunk(key,b):return struct.pack('>I',len(b))+key+b+struct.pack('>I',zlib.crc32(key+b))
        file.write_bytes(bytes.fromhex('89504e470d0a1a0a')+chunk(b'IHDR',struct.pack('>2I5B',512,512,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+a.tobytes() for a in pixels),9))+chunk(b'IEND',b''))
    palette=[(187,188,186,92,44),(255,95,9,97,5),(21,208,122,55,17),(193,28,37,97,14),(25,28,32,209,0),(44,52,61,136,68),(91,105,117,110,197),(190,201,211,78,221),(246,247,241,140,0),(229,35,38,67,40),(255,166,19,64,10),(10,15,21,146,7),(14,39,53,32,87),(155,218,237,50,93),(18,70,111,118,22),(155,97,54,170,0)]
    rgb=np.zeros((512,512,3),'f');orm=rgb.copy();norm=rgb.copy()
    y,x=np.indices((128,128))
    rng=np.random.default_rng(1284)
    for i,(r,g,b,h,m) in enumerate(palette):
        sl=np.s_[384-(i//4)*128:512-(i//4)*128,i%4*128:i%4*128+128]
        u=x+.4*np.sin(y/20)
        grain=rng.normal(size=x.shape)
        a=np.sin(x*.183+y*.06)*np.sin(y*.19)+.6*np.sin(x*.044+y*.083)
        stripes=np.sin(u*1.41+np.sin(.041*y)*2+np.sin(.4*x))
        if i==15:noise=grain*3+a*8+stripes*11+np.sin(x*.39+y*.013)*10
        elif i in (6,7):noise=np.round((stripes*3+a*4+grain)*.5)*2
        else:noise=np.round(.54*grain+.43*a)
        rgb[sl]=np.clip(np.array((r,g,b))+noise[:,:,None],0,255)
        orm[sl]=np.stack([np.full_like(x,250),h+noise*1.18,np.full_like(x,m)],axis=-1)
        v,u=np.gradient(noise)
        norm[sl]=np.stack([128-u*.68,128+v*.68,np.full_like(x,255)],axis=-1)
    for tag,a in [('couleur',rgb),('ORM',orm),('normales',norm)]:png(root/'textures'/('front_neige_'+tag+'.png'),np.clip(a,0,255).astype('uint8'))
if '--atlas' in sys.argv:atlas()
def materials(i):
    m=bpy.data.materials.new('front_neige');m.use_nodes=True
    nt=m.node_tree;link=nt.links.new;bs=nt.nodes.get('Principled BSDF')
    def tex(tag,h):
        n=nt.nodes.new('ShaderNodeTexImage');n.location=(-800,h)
        n.image=bpy.data.images.load(str(root/'textures'/('front_neige_'+tag+'.png')))
        if tag!='couleur':n.image.colorspace_settings.name='Non-Color'
        n.image.pack()
        return n.outputs[0]
    link(tex('couleur',480),bs.inputs[0])
    sep=nt.nodes.new('ShaderNodeSeparateColor');sep.location=(-410,40);link(tex('ORM',80),sep.inputs[0])
    link(sep.outputs[1],bs.inputs['Roughness']);link(sep.outputs[2],bs.inputs['Metallic'])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao=nt.nodes.new('ShaderNodeGroup');ao.node_tree=group;ao.location=(-130,320);link(sep.outputs[0],ao.inputs[0])
    n=nt.nodes.new('ShaderNodeNormalMap');n.location=(-395,-245)
    link(tex('normales',-260),n.inputs['Color']);link(n.outputs[0],bs.inputs['Normal'])
    return {'service':m}
def lens(i):
    center=(.298 if i==4 else 0,0,dims[i][2]*.49)
    view=[(-6,-4,2.4),(4,-7,2.2),(7,-4,3),(-7,3,2.24),(2,-7,1),(-5,-4,2.1),(2,-9,2.6)][i]
    width=[2.92,2.49,3.15,3.35,2.97,2.53,8.91][i]
    return center,view,width
if '--simple' in sys.argv:
    for i in ids:
        clear();studio()
        list(meshes(i,1))
        shot(names[i]+'_01',*lens(i),420,280)
def review(i,detail=False):
    s=studio();s.cycles.samples=4
    center,v,width=lens(i)
    d=[(-.28,-.45,1.083),(.685,0,.812),(.08,-.702,1.084),(-.28,0,1.17),(.282,0,1.456),(0,.677,.857),(-2.31,0,3.828)][i]
    dw=[1.11,.92,1.13,.91,.92,.79,3.12][i]
    shots=[('03_avant',center,v,width),('03_arriere',center,(-v[0],-v[1],v[2]),width),('03_gros_plan',d,v,dw)]
    if detail:shots=[('02_detail',center,v,width)]
    else:shots+=[('LOD'+str(k),center,v,width) for k in range(3)]
    for j,(label,t,vec,scale) in enumerate(shots):
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.79
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.samples=1
        if j>=3:
            for o in s.objects:
                if o.type=='MESH' and '_LOD' in o.name:
                    o.data.materials[0]=mat;o.hide_render=not o.name.endswith(str(j-3))
        if i==7:
            if j==2:
                fill=obj('Reflet',bpy.data.lights.new('Reflet','AREA'))
                fill.location=(.55,-.77,.5);fill.rotation_euler=(Vec(t)-fill.location).to_track_quat('-Z','Y').to_euler()
                fill.data.energy=92;fill.data.size=2
            if j==3:fill.hide_render=True
            for o in s.objects:
                if o.type=='MESH' and '_LOD' not in o.name:o.hide_render=j==2
        shot(names[i]+'_'+label,t,vec,scale,660 if j<3 else 420,440 if j<3 else 280)
if '--detail' in sys.argv:
    for i in ids:
        clear()
        list(meshes(i,0,materials(i)))
        review(i,True)
if '--export' in sys.argv:
    bpy.context.preferences.filepaths.save_version=0
    for i in ids:
        clear();mats=materials(i)
        name=names[i];lods=[];parents={}
        for k0 in range(3):
            for o,p in meshes(i,k0,mats):
                piece=o.name.split('_LOD')[0]
                if piece not in parents:
                    parents[piece]=obj(piece,None);parents[piece].empty_display_size=.07
                    parents[piece].location=p
                o.data.transform(Matrix.Translation(-p))
                o.parent=parents[piece];lods.append(o)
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
        clear()
        for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)

if '--review' in sys.argv:
    for i in ids:
        clear();loadasset(names[i]);review(i)

