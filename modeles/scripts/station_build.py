from pathlib import Path
exec((Path(__file__).parent/'station_geo.py').read_text(encoding='utf-8-sig'))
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

ids=[int(x) for x in sys.argv[sys.argv.index('--')+1:] if x.isdigit()] or list(range(8))
def family(i):return 'service' if i<5 else 'terrasse'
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
if '--simple' in sys.argv:
    for i in ids:
        clear();s=studio();s.cycles.samples=2
        for o,p in meshes(i,1):
            m=bpy.data.materials.new('gris');m.diffuse_color=(.07,.08,.09,1) if o.name.startswith(('glass','wheel','track')) else (.52,.5,.49,1);o.data.materials.append(m)
        l,w,h=dims[i];shot(names[i]+'_01',(0,0,h*.5),(4,-6,2.4),max(l*1.25,h*1.98,w*1.6),420,280)
def bake_family(title):
    clear();s=bpy.context.scene;s.render.engine='CYCLES'
    N=2048 if title=='service' else 1024
    mat=bpy.data.materials.new(title)
    for i in (range(5) if title=='service' else range(5,8) if title=='terrasse' else [4]):
        for ob,pivot in list(meshes(i,0)):
            if ob.name.startswith('track')!=(title=='chenille'):
                bpy.data.objects.remove(ob,do_unlink=True);continue
            ob.location.x=i*12;ob.data.materials.append(mat);ob.select_set(True);chosen=ob
    bpy.context.view_layer.objects.active=chosen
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

    palette=[(203,204,205,.276,.24),(227,82,15,.34,.18),(42,119,51,.34,.23),(192,25,24,.29,.2),(32,34,36,.85,0),(37,40,44,.48,.21),(80,85,90,.43,.78),(183,188,190,.29,.9),(237,238,231,.42,.19),(181,11,17,.21,.23),(247,131,12,.23,.26),(26,30,34,.5,.5),(23,37,47,.125,.32),(202,218,224,.18,.65),(203,204,205,.276,.24),(23,37,47,.125,.32)]
    if title=='terrasse':palette=[(141,112,86,.39,0),(231,216,185,.81,0),(148,92,55,.48,0),(134,83,48,.5,0),(36,34,30,.82,0),(44,48,48,.55,.69),(146,139,128,.87,.02),(183,188,186,.29,.9)]
    track=title=='chenille'
    if track:palette=[(44,45,46,.71,.18)]
    mask=np.zeros_like(rgb)
    step=N if track else N//4
    y,x=np.mgrid[:step,:step];u=(x/step-.05)/.9;v=(y/step-.05)/.9
    for j,(*base,r,m) in enumerate(palette):
        ix=np.s_[j//4*step:(j//4+1)*step,j%4*step:(j%4+1)*step]
        fine=field(x,y,1,1);cloud=field(x,y,17,31);stripe=field(x,y,1,57)
        noise=grain[ix]-.5
        scratch=clip((field(x+y*.26,y,1,21)-2)*3)
        tone=.008*fine+.012*cloud+.024*noise+.012*m*stripe
        bump=.016*fine+.023*noise-.085*scratch
        rough=r+.023*cloud+.016*fine
        if title=='service':
            if j in [0,14]:mask[ix]=1
            if j in [12,15]:
                tone=.14*v+.035*cloud
                bump*=.07;rough=r+.006*noise
                if j==15:
                    for du in [.03,.495]:
                        wiper=clip((.009-abs(v-.07-(u-du)*.155))*190)*((u>du)&(u<du+.448))
                        bump+=wiper*1.35;tone-=wiper*.71
            if j==14:
                for t in [.026,.391,.967]:
                    line=clip(1.48-abs(u-t-.022*(v-.5)**2)*244)
                    bump-=line*1.18;tone-=line*.46
                for t in [.081,.46]:
                    q=((u-t)/.043)**2+((v-.754)/.023)**2
                    bump+=clip(2-q)*1.45;tone-=.16*np.exp(-q*.33)
            if j in [0,1,2,3,14,5,4,6]:
                salt=clip((.205-v)*4+cloud*.066+fine*.036)
                tone+=salt*(.17 if j in [4,5,6] else -.064)
                rough+=salt*.181
            if j==11:
                mesh=clip((np.cos(u*47*pi+np.sin(v*18*pi)*.5)+np.cos(v*37*pi)-.46)*3)
                bump-=mesh*.65;tone-=mesh*.54
            if j in [13,9,10]:
                bump+=.11*np.sin(u*237);tone+=.08*np.sin(u*237)+.063*np.sin(v*119)
            if j==4:
                bump+=.13*clip(14*np.sin(32*pi*u+abs(v-.5)*8))
        elif track:
            block=clip(7*np.cos(18*pi*x/step))
            groove=clip(11*np.sin(10*pi*y/step))
            tone+=.15*block+.125*groove;bump+=block*.34+groove*.23
        elif j in [0,2,3]:
            wood=field(x+np.sin(y*.037)*2+cloud*1.21,y,2,62)
            tone+=wood*.098+stripe*.046;bump+=wood*.085
        elif j==1:
            weave=np.cos(2.9*x)*np.sin(2.78*y);tone+=weave*.035;bump+=weave*.067
        elif j==6:
            tone+=fine*.086+cloud*.064;bump+=fine*.145
        rgb[ix]=np.round(clip(np.array(base)/255*(1+tone[:,:,None])+scratch[:,:,None]*.039)*100)/100
        orm[ix]=np.round(np.stack([1-.22*(1-ao[ix])*(ao[ix]>0),clip(rough),0*x+m],-1)*32)/32
        dy,dx=np.gradient(bump)
        norm[ix]=np.round(clip(np.stack([.5-.5*dx,.5-.5*dy,1-.25*(dx**2+dy**2)],-1))*64)/64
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
    if title=='service':nodes.remove(texture('service_masque',mask,-560).node)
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
    
    

    bpy.data.libraries.write(str(folder/('station_'+title+'.blend')),{mat},fake_user=True,compress=True)
    mat.name=title+'_source'

if '--paint' in sys.argv:
    for m in ['service','terrasse','chenille']:bake_family(m)
def load(fam):
    with bpy.data.libraries.load(str(folder/('station_'+fam+'.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]

def materials(i):
    fam=family(i);m={fam:load(fam)}
    if i<5:
        g=m[fam].copy();g.name='vitres';m['vitres']=g
    if i==4:m['chenille']=load('chenille')
    return m
def review(i,detail=False):
    s=studio();s.cycles.samples=3
    l,w,h=dims[i];center=(0,0,h*.485)
    v=(4,-6,2.7) if i!=7 else (3,-5,2.6)
    d=[(1.34,-.53,.52),(1.6,-1,1.34),(-1.04,-.85,.927),(2.413,-.69,.795),(-1.431,-1.62,.686),(.117,-.101,.602),(.012,-.064,.508),(.146,.192,2.206)][i]
    width=[4.74,9.12,5.75,9.27,11.87,1.64,1.65,5.67][i]
    dw=[1.618,3.54,2.64,4.33,4.61,.829,.773,2.81][i]
    shots=[('03_avant',center,v,width),('03_arriere',center,(-4,6,2.42),width),('03_gros_plan',d,(3,-6,2.7) if i<7 else (3,-5,-2.5),dw)]
    if detail:shots=[('02_detail',center,v,width)]
    else:shots+=[('LOD'+str(k),center,v,width) for k in range(3)]
    for j,(label,t,vec,scale) in enumerate(shots):
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.79
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.samples=2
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
        shot(names[i]+'_'+label,t,vec,scale,600 if j<3 else 432,400 if j<3 else 288)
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

