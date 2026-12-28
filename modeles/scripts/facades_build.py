from pathlib import Path
exec((Path(__file__).parent/'facades_geo.py').read_text(encoding='utf-8-sig'))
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
ids=list(range(int(next((v.split('=')[1] for v in sys.argv if v.startswith('--count=')),20))))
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
    cols=3 if len(groups)==6 else 5
    lines=math.ceil(len(groups)/cols)
    cam=obj('cam',bpy.data.cameras.new('cam'));cam.location.z=40
    cam.data.type='ORTHO';cam.data.ortho_scale=cols;s.camera=cam
    for v,power in [((-3,4,5),3.4),((4,2,1),1.85),((1,-3,-1),.6),((1,-1,6),1.25)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=power;light.data.angle=.36;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    s.world.color=(.42,.48,.54)
    s.cycles.max_bounces=2;s.cycles.samples=3 if mode<3 else 2;s.cycles.use_denoising=mode<3
    for i,group in enumerate(groups):
        v=(6,-2,1.58) if i<9 else (4,-5,2.4) if i!=13 else (5,-3,7)
        if mode==1:v=(-v[0],-v[1],v[2]*1.17)
        if mode==2:v=(5,-2,3.6) if i!=6 else (2,-6,2)
        rot=Vec(v).to_track_quat('Z','Y').inverted().to_matrix().to_4x4()
        pts=np.array([rot@p.co for o in group for p in o.data.vertices])
        lo=pts.min(0);hi=pts.max(0);center=Vec((lo+hi)/2);size=max((hi-lo)[:2])*1.14
        if mode==2:
            pt,size=[((.05,-.09,.185),.36),((.04,-.15,.62),.33),((.06,0,.49),.43),((.055,.23,.44),.68),((.08,.29,1.035),.38),((.08,-.9,1.87),.72),((0,-.17,.54),.45),((0,0,.9),.24),((0,-.15,.92),.29),((.62,0,.59),.38),((0,0,1.15),.9),((0,0,1.11),.76),((0,0,1.07),.45),((.44,-.32,.08),.42),((0,0,.127),.32),((.1,0,.05),.27),((.07,0,.5),.23),((.5,0,.35),.52),((.22,0,.31),.31),((.38,-.24,.8),.75)][i]
            center=rot@Vec(pt)
        x=i%cols-(cols-1)/2;y=(lines-1)/2-i//cols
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
    path=str(folder/('facades_'+tag+'.png'));s.render.filepath=path
    bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(path,check_existing=False)
    arr=np.empty((lines*sz,cols*sz,4),'f');im.pixels.foreach_get(arr.ravel())
    out=bpy.data.images.new('crop',sz,sz,alpha=False)
    for i in ids:
        y=(lines-1-i//cols)*sz;x=i%cols*sz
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
        print(names[i],*stats,flush=True)
if '--simple' in sys.argv:sheet([meshes(i,1) for i in ids],'01_volumes',215)

def family(i):return 'toit_metal' if i in services else 'bois'
def paint(familyname):
    service=familyname=='toit_metal'
    title='facades_'+familyname
    mat=bpy.data.materials.new(title)
    for i in ids:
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

    palette=[(165,105,58,66,0),(139,128,112,78,0),(109,67,39,69,0),(96,66,45,87,0),(191,187,172,78,0),(131,94,58,75,0),
             (156,112,76,79,0),(68,47,32,93,0),(53,61,65,41,71),(144,151,151,35,86),(29,33,35,64,3),(225,220,199,62,0),(59,68,76,57,38),(137,134,124,89,0)]
    palette[:6]=[(202,194,179,67,0),(188,181,167,69,0),(197,188,171,71,0),(96,66,45,87,0),(176,162,143,78,0),(184,176,160,63,0)]
    if service:palette[:6]=[(199,198,187,47,37),(152,140,121,84,0),(207,192,161,83,0),(167,82,52,75,0),(42,58,68,22,47),(215,211,197,58,12)]
    for j,(r,g,b,rough,metal) in enumerate(palette):
        x0,y0,x1,y1=tile(j)
        reg=np.s_[340*j:340*j+340,:1536] if j<6 else np.s_[y0-26:y1+26,x0-13:x1+13]
        y,x=np.indices(grain[reg].shape,dtype='f')
        u=(x-(72 if j<6 else 13))/(x1-x0);v=(y-(17 if j<6 else 26))/(y1-y0)
        a=field(x,y,103,43);w=field(x,y,18,14);d=field(x,y,1.3,1.4)
        wear=clip((.16-v+.031*w+.046*a)*5)
        color=np.zeros_like(rgb[reg])+[r/255,g/255,b/255]
        stain=.017*a+.011*w+.012*d+.012*(grain[reg]-.5)
        h=.013*d+.011*w
        met=np.full_like(x,metal*.01)
        if service and j==1:
            # staggered coursed rubble, laid across the shaft
            row=np.floor(10*u+.017*w+.007*d)
            fu=(10*u+.017*w+.007*d)%1
            fv=(3*v+.47*row+.054*a+.027*w+.008*d)%1
            block=np.sin(row*49+np.floor(3*v+.47*row+.054*a+.027*w+.008*d)*74)
            edge=np.minimum(np.minimum(fu,1-fu),np.minimum(fv,1-fv)*2)
            mask=clip((edge-.037)*19)
            stain+=mask*(.078*block+.043*a+.043*w+.036*d)-.065*(1-mask)
            h+=mask*(1.9+.43*w)+.17*d
        elif not service and j<6:
            # Heartwood, irregular annual rings, pin knots and longitudinal checks
            wave=field(x,y,160,29)*3+field(x,y,43,9)*.6
            knot=np.zeros_like(u)
            for row in range(3):
                for mid in range(3):
                    X=x-rng.uniform(136+432*mid,507+432*mid)
                    Y=y-rng.uniform(40+row*102,97+row*102)
                    radius=rng.uniform(3.2,9.3)
                    rad=np.hypot(X*.54,Y)
                    wave+=Y*2.7*np.exp(-rad/(1.65*radius))
                    knot+=np.exp(-(rad/radius)**2)*(.3+.068*np.cos(rad*2))
            fibre=field(x,y+wave+60,108,1.24);long=field(x,y+wave+60,292,6.1)
            vein=np.maximum(0,np.cos((y+wave)*.82+.77*long))**6
            crack=clip((-1.03-fibre)*2.1)*clip((long-.22)*1.6)
            stain=.036*a+.044*long+.036*fibre-.044*vein-.178*crack-knot+.021*d+.009*w
            h=.096*fibre+.072*long-.105*vein-.45*crack-.28*knot+.03*d
            stain-=.14*clip((.087-u+.019*w+.024*a)*10)
            color+=clip((u-.82+.13*a)*4)[:,:,None]*[.047,.062,.072]
            if j==BARK:
                bark=field(x,y+wave+40,51,5)
                h+=.56*bark;stain+=.084*bark
            if (not service and j in [HONEY,PALE,GREY,BROWN]):
                rr=np.hypot((np.minimum(abs(u-.082),abs(u-.879)))*900,(v*3%1-.5)*95)
                bolt=rr<6.1
                stain-=.065*np.exp(-((rr-6.5)/1.9)**2)
                color[bolt]=[.286,.282,.252];stain[bolt]*=.15;met[bolt]=.82
                h+=1.6*clip((6-rr)*.69)-.39*(rr<2.1)
        elif j==END:
            rad=np.hypot((u-.46)*123,(v-.57)*126)
            ang=np.arctan2(v-.57,u-.46)
            rings=np.maximum(0,np.cos(rad*.96+.59*w+.085*d+1.6*a))**4
            splits=(np.abs(np.sin(5*ang+.016*w+.024*d))<.047)*clip((rad-32+15*w)*.085)
            h+=.097*d-.22*rings-.44*splits;stain+=.03*d-.089*rings-.19*splits
        elif j==7 and not service:
            row=np.floor(8*v)
            xx=11*u+.5*(row%2);yy=8*v
            r0=np.hypot(xx%1-.5,yy%1-.5)
            tone=np.sin(row*92+np.floor(xx)*32)
            stain+=.045*tone-.066*np.cos(49*r0)+.16-(r0>.458+.025*tone)*.29
            h+=1.2*clip((.5-r0)*15)
        elif j==SOIL:
            grit=field(x,y,4,7)
            h+=.51*grit+.29*d;stain+=.07*grit+.064*d+.025*w
        elif j==IVORY:
            stain*=.16;h*=.34
        else:
            grit=field(x,y,3,4)
            stain*=.55;stain-=wear*(.057+.02*grit)
            h+=.032*grit+.02*wear*w
            if j==CEMENT or (service and j==RED):
                h+=.083*d;stain+=.022*d
            if service and j in [0,5,9]:
                streak=field(x,y,3,44)
                stain-=.039*wear+.018*streak
                h+=.05*streak
            if j==STEEL:stain+=.024*field(x,y,42,1.6)
            if service and j==TINT:stain*=.45
        rgb[reg]=clip(color+stain[:,:,None])
        orm[reg]=np.stack([1-.22*(1-ao[reg])*(ao[reg]>0),clip(rough*.01+.024*w+.014*d+.05*wear),met],axis=-1)
        dy,dx=np.gradient(h);n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[reg]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
    for arr,q in [(rgb,4),(orm,16),(norm,8)]:arr[:]=np.round(np.minimum(1,arr)*255/q)*q/255
    # Match the ends of repeating UV strips, including metal pipes
    for j in [0,1,9,12]:
        x0,y0,x1,y1=tile(j)
        for img in (rgb,norm,orm):
            for m in range(10):
                for L,R in [(img[y0-2:y1+2,x0+m],img[y0-2:y1+2,x1-1-m]),(img[y0+m,x0-2:x1+2],img[y1-1-m,x0-2:x1+2])]:
                    mix=(L+R)*.5
                    for a in (L,R):a[:]=mix*(1-m/10)+a*m/10
            img[y0:y1,x0-1]=img[y0:y1,x0];img[y0:y1,x1]=img[y0:y1,x1-1]
            img[y0-1,x0:x1]=img[y0,x0:x1];img[y1,x0:x1]=img[y1-1,x0:x1]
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
    for fam in ('bois','toit_metal'):paint(fam)
def load(fam):
    with bpy.data.libraries.load(str(folder/('facades_'+fam+'.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]
if '--detail' in sys.argv or '--export' in sys.argv:
    mats={fam:load(fam) for fam in ('bois','toit_metal')}
    if '--detail' in sys.argv:sheet([meshes(i,0,mats[family(i)]) for i in ids],'02_detail',270)
if '--export' in sys.argv:
    bpy.context.preferences.filepaths.save_version=0
    for i in ([2,3] if "--sills" in sys.argv else ids):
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
        if "--sills" in sys.argv and j in [0,1,2,4]:continue
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.86
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.use_denoising=False;s.cycles.samples=2
        if "--sills" in sys.argv and j==3:continue
        groups=[]
        for levels in masters:
            group=[]
            for master in levels[max(0,j-3)]:
                me=master.copy()
                if j>=3:me.materials[0]=mat
                group.append(obj('Revue',me))
            groups.append(group)
        sheet(groups,tag,360 if j==0 else 304 if j<3 else 228,j)

