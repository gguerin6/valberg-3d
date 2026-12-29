from pathlib import Path
exec((Path(__file__).parent/'valberg12_geo.py').read_text(encoding='utf-8-sig'))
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
ids=[int(a) for a in sys.argv[sys.argv.index('--')+1:] if a.isdigit()] or (list(range(11)) if '--facade' in sys.argv else list(range(11,30)) if '--mob' in sys.argv else list(range(30)))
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
def sheet(groups,tag,sz,mode=0):
    cols=min(5,len(ids))
    lines=math.ceil(len(groups)/cols)
    cam=obj('cam',bpy.data.cameras.new('cam'));cam.location.z=40
    cam.data.type='ORTHO';cam.data.ortho_scale=cols;s.camera=cam
    for v,power in [((-3,4,5),3.4),((4,2,1),1.85),((1,-3,-1),.6),((1,-1,6),1.25)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=power;light.data.angle=.36;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    s.world.color=(.42,.48,.54)
    s.cycles.max_bounces=2;s.cycles.samples=3 if mode<3 else 2;s.cycles.use_denoising=True
    for number,group in enumerate(groups):
        i=ids[number]
        v=(6,-2.55,1.35) if i not in (3,4,8,9,19,20,21,22,23,24,25,26,27) else (5,-5,3.8) if i!=4 else (2,-6,2)
        if mode==1:v=(-v[0],-v[1],v[2]*1.17)
        if mode==2:v=(5,-2,2.1)
        rot=Vec(v).to_track_quat('Z','Y').inverted().to_matrix().to_4x4()
        pts=np.array([rot@p.co for o in group for p in o.data.vertices])
        lo=pts.min(0);hi=pts.max(0);center=Vec((lo+hi)/2);size=max((hi-lo)[:2])*1.14
        if mode==2:
            pt,size=focus[i]
            center=rot@Vec(pt)
        x=number%cols-(cols-1)/2;y=(lines-1)/2-number//cols
        for o in group:
            o.matrix_world=Matrix.Translation((x,y,0))@Matrix.Scale(1/size,4)@Matrix.Translation(-center)@rot
            if mode==2:
                me=o.data;bm=bmesh.new();bm.from_mesh(me);bm.transform(o.matrix_world)
                for axis,limit in [(0,x),(1,y)]:
                    for sign in (-1,1):
                        norm=Vec((0,0,0));norm[axis]=sign
                        bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=norm*(.498+sign*limit),plane_no=norm,clear_outer=True)
                bm.to_mesh(me);bm.free();o.matrix_world=Matrix.Identity(4)
    s.render.resolution_x=cols*sz;s.render.resolution_y=lines*sz;s.render.resolution_percentage=100
    path=str(folder/('lot12_'+str(ids[0])+'_'+tag+'.png'));s.render.filepath=path
    bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(path,check_existing=False)
    arr=np.empty((lines*sz,cols*sz,4),'f');im.pixels.foreach_get(arr.ravel())
    out=bpy.data.images.new('crop',sz,sz,alpha=False)
    for j,i in enumerate(ids):
        y=(lines-1-j//cols)*sz;x=j%cols*sz
        out.pixels.foreach_set(arr[y:y+sz,x:x+sz].ravel())
        out.filepath_raw=str(folder/(names[i]+'_'+tag+'.png'));out.file_format='PNG';out.save()
    bpy.data.images.remove(im);bpy.data.images.remove(out)
    reset()
if '--test' in sys.argv:
    for i in ids:
        stats=[]
        for lev in range(3):
            data=make(i,lev)
            v=np.concatenate([np.array(t[0]) for t in data.values()])
            stats.append((sum(len(f)-2 for t in data.values() for f in t[1]),np.ptp(v,axis=0).round(3).tolist(),round(float(v[:,2].min()),3)))
        print('BUDGET',i,names[i],[q[0] for q in stats],limits[i],'OVER' if any(q[0]>u for q,u in zip(stats,limits[i])) else '',flush=True)
if '--simple' in sys.argv:sheet([meshes(i,1) for i in ids],'01_volumes',215)

def family(i):return 'facade12' if i<11 else 'mobilier12'
def bake_family(title):
    reset()
    mat=bpy.data.materials.new(title)
    for i in [i for i in ids if family(i)==title]:
        for ob in meshes(i,0,mat):ob.location.x=i*9;ob.select_set(True);chosen=ob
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
        x=x/dx+60;y=y/dy+60
        i=np.floor(x).astype(int);j=np.floor(y).astype(int)
        a=x-i;b=y-j
        a=a*a*(3-2*a);b=b*b*(3-2*b)
        f=rng.normal(size=(j.max()+2,i.max()+2))
        return (f[j,i]*(1-a)+f[j,i+1]*a)*(1-b)+(f[j+1,i]*(1-a)+f[j+1,i+1]*a)*b


    reset()
    facade=title=='facade12'
    palette=[(201,200,198,.6,0),(185,184,182,.66,0),(172,171,168,.67,0),(225,220,204,.57,0),(198,199,200,.32,.7),(36,37,38,.68,.18),(123,124,122,.43,.83),(221,219,214,.82,0),(152,147,138,.84,0),(174,151,119,.86,0),(130,125,118,.89,0),(121,115,107,.9,0)] if facade else [(156,96,46,.57,0),(94,60,44,.64,0),(121,112,99,.8,0),(91,84,76,.78,0),(231,228,215,.54,.04),(37,35,34,.49,.21),(142,144,145,.39,.82),(69,47,44,.55,.47),(158,144,122,.9,0),(170,130,82,.89,0),(124,121,112,.93,0),(57,45,33,.98,0),(69,163,57,.49,.05),(55,138,185,.38,.21),(108,39,41,.51,.36),(72,95,96,.19,.3)]
    mask=np.zeros_like(rgb)
    for j,(*base,r,m) in enumerate(palette):
        x0,y0,x1,y1=tile(j);padx,pady=(77,13) if j<4 else (26,13) if j<8 else (26,26)
        ix=np.s_[y0-pady:y1+pady,x0-padx:x1+padx]
        y,x=np.mgrid[:rgb[ix].shape[0],:rgb[ix].shape[1]]
        u=(x-padx)/(x1-x0);v=(y-pady)/(y1-y0)
        cloud=field(x,y,35,29);fine=field(x,y,1,1);noise=grain[ix]-.5
        scratch=clip((field(x,y+x*.21,36,1)-2.4)*2)
        tone=.013*fine+.021*cloud+.045*noise
        rough=r+.023*cloud+.018*fine
        bump=.016*fine+.024*noise-.08*scratch
        if j<4:
            warp=y+3.1*field(x,y,136,54)+.76*np.sin(x*.042)+.55*cloud
            for xx,yy in [(357,61),(769,132),(1139,195)]:
                dist=((x-xx)/53)**2+((y-yy)/13)**2
                warp+=12*np.tanh((y-yy)/8)*np.exp(-dist*.45)
                tone-=np.exp(-dist*5)*.24
            line=field(x,warp,138,1.32);fiber=field(x,warp,22,.86)
            crack=clip((-line-.39*fiber-1.65)*1.6)
            strength=.66 if facade else 1.14 if j<2 else 1.72
            tone+=strength*(line*.067+fiber*.043+.025*fine-.14*crack)
            bump+=strength*(line*.081+fiber*.076-crack*.33)
            rough+=.061*crack
        elif j>=8 and j<12:
            rock=field(x,y,9,8);chip=field(x,y,3,3);pit=clip(-chip-fine*.46-1.49)
            tone+=rock*.051+chip*.047+.063*fine-.25*pit+.044*cloud
            bump+=.28*rock+.17*chip+.16*fine-.33*pit
        elif j==7 and facade:
            bump+=.072*np.sin(2.42*x)*np.sin(2.67*y)
            tone+=.014*np.cos(2.62*y)
        elif j==4 and not facade:
            tone*=.19;bump*=.2
        else:
            tone+=.019*m*field(x,y,92,1)
            if j==7:tone+=.075*cloud+.05*field(x,y,5,4)
        tint=np.zeros((1,1,3))
        state=rng.bit_generator.state
        if j<4:
            # Local checking, latewood ridges and sun-bleached patches
            patina=field(x,warp,186,14)+.49*field(x,warp,52,5)
            faded=clip(.28+.33*patina+.08*fine+.09*fiber)
            band=(v*3)%1
            edge=clip((abs(band-.5)-.38)*12+fiber*.17)
            ends=np.exp(-np.minimum(abs(u),abs(1-u))*13)
            fissure=np.zeros_like(u)
            for q in range(22):
                cy=16+((q*71+j*45)%225)
                cx=82+((317*q+j*123)%1360)
                reach=(58+q*7)
                dist=abs(warp-cy-1.6*np.sin(x*.024+q)-.18*fiber)
                fissure=np.maximum(fissure,clip(1.55-dist*(1.12+.26*(q%3))-(abs(x-cx)/reach)**1.37))
            wear=.64 if facade else .96 if j<2 else 1.15
            tone+=wear*(.071*patina+.043*line-.058-.09*ends+.10*edge-.47*fissure-.11*crack)
            bump+=wear*(.043*line-.34*fissure-.06*edge)
            rough+=wear*(.053*faded+.09*fissure-.094*edge)
            if not facade:
                tint=faded[:,:,None]*([.014,.055,.094] if j<2 else [.016,.032,.053])
        elif j in (8,9,10):
            # Mineral mottling, narrow veins and chipped recesses
            layers=field(x,y+.21*x,42,13)
            vein=clip(1-abs(field(x+rock*2,y+cloud*4,68,61)+.14*rock)*12)
            chips=clip(-rock-.41*chip-1.07)
            tone+=.044*layers+.024*rock-.071*chips+.094*vein-.037
            bump+=.16*layers+.136*vein-.245*chips
            rough+=.052*chips-.061*vein
            tint=(.013*layers[:,:,None])*np.array([.56,.12,-.66])
            if not facade and j==9:base=[153,125,94]
        elif not facade and j==6:
            # Dedicated brushed inox strip, U vertical, V across door
            steel=y>128
            brush=field(x,y,1,44);wipe=field(x,y,27,17)
            edge=clip((abs((y-189)/53)-.91)*12)
            m=np.where(steel,.94,m)
            rough=np.where(steel,.303+.014*brush+.009*fine+.019*wipe+.09*edge+.086*clip((.14-u)*9),rough)
            tone=np.where(steel,.209+.012*brush+.009*fine+.010*wipe-.10*edge,tone)
            bump=np.where(steel,.008*brush+.004*fine+.045*edge+.11*field(x,y,35,16),bump)
            tint=steel[:,:,None]*np.array([-.018,.004,.021])
        if j==10 and not facade:
            disc=(x>251)&(y>251)
            X=x-364;Y=y-386
            theta=np.arctan2(Y,X)
            rad=np.hypot(X,Y)*(1+.033*np.sin(theta*4)+.04*np.cos(theta*3))+.92*rock
            rings=clip((np.sin(rad*1.17+.59*np.cos(rad*.34))-.21)*1.6)
            split=clip(1.3-abs(theta+.67+.036*rock)*25)*clip((rad-32)/16)
            tone=np.where(disc,.08-.17*rings-.59*split+.061*fine+.06*cloud,tone)
            tint[disc]=[.016,-.021,-.046]
            bump=np.where(disc,.111*fine-.11*rings-.42*split,bump)
        rng.bit_generator.state=state
        if facade and j in [0,1,2,4,7]:mask[ix]=1
        rgb[ix]=np.round(clip(np.array(base)/255*(1+tone[:,:,None])+scratch[:,:,None]*.036+tint)*120)/120
        orm[ix]=np.round(np.stack([1-.23*(1-ao[ix])*(ao[ix]>0),clip(rough),0*x+m],-1)*32)/32
        dy,dx=np.gradient(bump)
        norm[ix]=np.round(clip(np.stack([.5-.5*dx,.5-.5*dy,1-.25*(dx**2+dy**2)],-1))*64)/64
        if facade:
            for img in (rgb,orm,norm):
                for a,z in [(img[ix],padx),(img[ix].transpose(1,0,2),pady)]:
                    for L in range(7):
                        b=a[:,z+L];d=a[:,-z-1-L];mid=(b+d)*.5
                        b[:]=mid*(1-L/7)+b*L/7;d[:]=mid*(1-L/7)+d*L/7
                    a[:,z-1]=a[:,z];a[:,-z]=a[:,-z-1]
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
    if facade:nodes.remove(texture('facade12_masque',mask,-560).node)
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
    
    

    bpy.data.libraries.write(str(folder/('atelier_'+title+'.blend')),{mat},fake_user=True,compress=True)
    mat.name=title+'_source'

if '--paint' in sys.argv:
    for m in set(family(i) for i in ids):bake_family(m)
def load(fam):
    with bpy.data.libraries.load(str(folder/('atelier_'+fam+'.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]
focus=[((.09,0,2.025),.57),((.101,-.39,.557),.98),((.158,0,1.067),.72),((1.42,.12,-.462),.63),((.72,0,-.347),.31),((.053,.066,.595),.406),((.115,.032,.8),.49),((.097,.079,.839),.39),((.171,.028,.569),.285),((.189,0,.261),.55),((.121,.827,2.316),1.01),
((.071,-.895,1.83),.926),((.085,.84,2.429),1.08),((.091,.089,1.39),.568),((.034,-.66,2.102),.79),((.049,-1.571,.222),.637),((.082,-.259,1.822),.626),((.065,.684,2.495),.713),((.162,.184,.593),.818),((.452,-.529,.412),.887),((.037,-1.36,.643),1.327),((.321,.365,.617),.923),((.135,.51,.289),.656),((.013,-.536,.551),.66),((.141,0,.862),.432),((.434,-.22,1.526),.916),((.565,.364,1.458),1.232),((1.498,-1.34,2.325),2.182),((.091,-.831,1.272),1.298),((.014,.546,.221),.419)]
if '--detail' in sys.argv or '--export' in sys.argv:
    mats={fam:load(fam) for fam in set(family(i) for i in ids)}
    if '--detail' in sys.argv:sheet([meshes(i,0,mats[family(i)]) for i in ids],'02_detail',270)
if '--export' in sys.argv:
    bpy.context.preferences.filepaths.save_version=0
    for i in ids:
        name=names[i];lods=[];parents={}
        for k0 in range(3):
            for o in meshes(i,k0,mats[family(i)]):
                part=o.name.split('_LOD')[0]
                if part not in parents:
                    parents[part]=obj(part,None);parents[part].empty_display_size=.07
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
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.world=bpy.data.worlds.new('Studio');s.view_settings.look='AgX - Medium High Contrast'
    masters=[];cache={}
    for i in ids:
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(names[i]+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        levels=[[],[],[]]
        for o in s.objects:
            if o.type!='MESH':continue
            me=o.data;me.transform(o.matrix_world)
            me.materials[0]=cache.setdefault(family(i),me.materials[0])
            levels[int(o.name[-1])].append(me)
        masters.append(levels);reset()
    for j,tag in enumerate(['03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2']):
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.86
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.use_denoising=True;s.cycles.samples=2
        groups=[]
        for levels in masters:
            group=[]
            for master in levels[max(0,j-3)]:
                me=master.copy()
                if j>=3:me.materials[0]=mat
                group.append(obj('Revue',me))
            groups.append(group)
        sheet(groups,tag,384 if j<3 else 256,j)



if '--slots' in sys.argv:
    for i in ids:make(i,0)
    with (folder/'affichages12.md').open('w',encoding='utf8') as file:
        for i,info in slots.items():
            for tag,(p,w,h,a,sign,c) in info.items():
                print('|',names[i], '|',tag,'|',', '.join('%.4f'%q for q in p),'| %.4f × %.4f | %.2f° |'%(w,h,a),'+X' if sign==1 else '−X','|',file=file)

