from pathlib import Path
exec((Path(__file__).parent/'avatar.py').read_text(encoding='utf-8-sig'))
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


def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)
def rig():
    data=bpy.data.armatures.new('Valberg')
    r=obj('Rig',data);bpy.context.view_layer.objects.active=r
    r.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
    for key,(a,b,par) in bones.items():
        bone=data.edit_bones.new(key);bone.head=a;bone.tail=b
        if par:bone.parent=data.edit_bones[par]
    bpy.ops.object.mode_set(mode='OBJECT');r.select_set(False)
    return r
def construct(name,lev,mat=None,r=None):
    objs=[]
    for part,(v,f,u,sm,wt) in make(name,lev).items():
        me=bpy.data.meshes.new(part+str(lev));me.from_pydata(v,[],f);me.update()
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
        for poly,smooth in zip(me.polygons,sm):poly.use_smooth=smooth
        if mat:me.materials.append(mat)
        o=obj(part+'_LOD'+str(lev),me)
        if r:
            par=bpy.data.objects.get(part)
            if not par:par=obj(part,None);par.empty_display_size=.055;par.parent=r
            o.parent=par
            gr={key:o.vertex_groups.new(name=key) for key in bones}
            for i,ws in enumerate(wt):
                for key,val in ws.items():gr[key].add([i],val,'REPLACE')
            mod=o.modifiers.new('Armature','ARMATURE');mod.object=r
        objs.append(o)
    return objs
def render(tag,groups,size=320,view='front',samples=4):
    cam=obj('cam',bpy.data.cameras.new('cam'));s.camera=cam
    cam.data.type='ORTHO';cam.location=(7,0,.91);cam.rotation_euler=Vec((1,0,0)).to_track_quat('Z','Y').to_euler()
    s.world.use_nodes=True;s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.23,.27,.325,1)
    for v,power in [((4,-4,6),3.64),((-4,3,3),3.8),((4,4,1),1.2)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=power;light.data.angle=.45;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    unit=1.27;aspect=1.55;angle=.491
    if view=='back':angle=3.73
    if view=='face':angle=.254;unit=.32;aspect=1.12;cam.location.z=1.667
    if view=='hands':angle=.47;unit=.28;aspect=1.35;cam.location.z=.911
    if view in ('face0','profil','nuque','troisquarts'):
        angle={'face0':0,'profil':1.57,'nuque':2.68,'troisquarts':-.79}[view]
        unit=.283;aspect=1.1;cam.location.z=1.665
    if view in ('dosmain','paume'):
        angle=1.43 if view=='dosmain' else -1.19
        unit=.24;aspect=1.1;cam.location.z=.885
    if view=='paume':cam.data.clip_start=7.23
    if view=='plis':angle=.78;unit=.83;aspect=1.1;cam.location.z=1.21
    if view=='pose':angle=1.26;unit=1.72;aspect=1.12;cam.location.z=.745
    for i,group in enumerate(groups):
        offset=(i-(len(groups)-1)*.5)*unit
        for o in group:
            o.rotation_euler.z=angle;o.location.y=offset
            if view=='hands':o.location.y+=.426
            if view in ('dosmain','paume'):o.location.y+=.53*cos(angle)-.067*sin(angle)
    cam.data.ortho_scale=unit*len(groups) if len(groups)>1 else unit*aspect
    h=int(size*aspect);s.render.resolution_x=size*len(groups);s.render.resolution_y=h
    s.render.resolution_percentage=100;s.cycles.max_bounces=2;s.cycles.samples=min(samples,4);s.cycles.use_denoising=samples>2
    path=str(folder/('avatar_'+tag+'.png'));s.render.filepath=path
    bpy.ops.render.render(write_still=True)
    if len(groups)==4:
        im=bpy.data.images.load(path,check_existing=False)
        arr=np.empty((h,4*size,4),'f');im.pixels.foreach_get(arr.ravel())
        out=bpy.data.images.new('crop',size,h,alpha=False)
        for i,name in enumerate(names):
            out.pixels.foreach_set(arr[:,i*size:(i+1)*size].ravel())
            out.filepath_raw=str(folder/(name+'_'+tag+'.png'));out.file_format='PNG';out.save()
        bpy.data.images.remove(im);bpy.data.images.remove(out)
    for o in list(s.objects):
        if o.type in ('CAMERA','LIGHT'):bpy.data.objects.remove(o,do_unlink=True)
if '--simple' in sys.argv:
    render('01_volumes',[construct(n,1) for n in names],310);reset()

def paint(name):
    global s
    mat=bpy.data.materials.new(name)
    for o in construct(name,0,mat):o.select_set(True)
    bpy.context.view_layer.objects.active=o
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


    mask=np.zeros_like(rgb)
    palette=[(50,58,66,61,6),(23,28,33,65,4),(160,169,174,33,73),(194,194,194,68,0),(192,136,104,57,0),(51,33,25,73,0),(242,95,21,48,13),(39,68,93,78,0),(223,225,222,39,12),(30,84,108,16,62),None,None,(188,117,101,57,0),(73,84,69,46,0)]
    if outfit==1:palette[T]=(50,58,66,61,6);palette[L]=(33,43,54,18,55)
    if outfit==3:palette[L]=(102,64,40,59,1);palette[U]=(22,108,109,66,1)
    if outfit==2:palette[U]=(23,117,136,56,6)
    for i,base in enumerate(palette):
        if not base:continue
        x0,y0,x1,y1=tile(i)
        reg=np.s_[y0-26:y1+26,x0-26:x1+26]
        y,x=np.indices((512,512),dtype='f')
        u=(x-26)/460;v=(y-26)/460
        a=field(x,y,55,61);w=field(x,y,9,13);d=field(x,y,2,2)
        etch=grain[reg]-.5
        stain=.009*a+.005*w+.005*d+.009*etch
        h=.009*w+.008*d
        col=np.array(base[:3])/255
        if i in (D,B,T,U):
            weave=np.cos(1.72*x+1.91*y)*np.cos(1.97*x-1.42*y)
            seam=abs(np.sin(4*pi*u))<.034
            stitches=(abs(np.sin(4*pi*u))<.092)&(~seam)&(np.sin(v*331)>0)
            crease=np.sin(43*v+4*np.sin(9*u+3*v)+2*a*.18)
            cr=np.exp(-((crease+.75)/.27)**2)*np.maximum(0,np.cos(15*u+8*v))**2
            stain-=.045*cr
            h-=.42*cr
            # Bias-cut tension folds from the sides of each garment
            for centre,slope,mid,width in [(.14,.66,.29,.12),(.85,-.95,.38,.095),(.57,.72,.26,.14),(.32,-.87,.69,.1),(.72,.93,.64,.14),(.09,-.42,.175,.094),(.9,.52,.245,.1)]:
                q=(v-mid-slope*(u-centre)-1.4*(u-centre)**2)/.013
                f=np.exp(-((u-centre)/width)**2)*(np.exp(-q*q)-.75*np.exp(-((q+1.25)/.77)**2))
                h+=1.28*f*clip(np.minimum(u,1-u)*30);stain+=.048*f*clip(np.minimum(u,1-u)*30)
            h+=.049*weave+.084*stitches-.11*seam
            stain+=.019*weave+.032*stitches-.024*seam
            if i==U and outfit==1:stain+=.023*np.cos(1.3*x+.97*y)+.019*d
        if i==H:
            hair=field(x+10+9*np.sin(v*4+u*7),y,1.1,42)+.45*np.cos(2.8*x+29*np.sin(v*4+u*7))
            h+=hair*.15;stain+=.065*hair+.02*a
        if i==L and outfit!=3:
            h*=.09
            stain+=.213*v+.15*np.tanh(18*(v-.6+.072*np.cos(9*u)))+.052*np.cos(u*6)
            stain+=.127*np.exp(-((u-.25)/.061)**2)
        if i==iris:
            X=(u-.5)*29.56;Y=(v-.5)*14
            R=np.hypot(X,Y);theta=np.arctan2(Y,X)
            c=np.zeros_like(rgb[reg]);c[:]=[.664,.623,.581]
            c-=((abs(X)/16)**2)[:,:,None]*[.14,.24,.22]
            streak=.055*np.sin(87*theta+R)+.037*np.cos(145*theta-R)+.036*d
            pigment=clip((5.95-R)*1.5)*(.87+streak*2-.033*Y)
            c[R<6.02]=([.055,.046,.039]+pigment[:,:,None]*[.265,.332,.302])[R<6.02]
            c+=np.exp(-((R-2.8)/.71)**2)[:,:,None]*[.15,.082,.009]
            c[R<2.6]=[.036,.022,.021]
            c*=clip(.96-.63*np.exp(-((Y-3.85)/2.1)**2))[:,:,None]
            c+=np.exp(-((X+1.54)/.89)**2-((Y-1.21)/.65)**2)[:,:,None]*.88
            col=c;stain*=.1;h*=.05
        if i==lip:
            # One chart each for the palm and dorsum. Nails and ear cartilage above.
            X=((x-18)%240)/1.85;Z=(y-14)/2.7+850+.42*w+.16*d
            area=y<341;inner=(x<250)*area
            def crease(z,width,centre,span):
                return np.exp(-((Z-z)/width)**2-((X-centre)/span)**4)
            creases=inner*(crease(881+.32*(X-33)+.003*(X-55)**2,.75,54,24)+
                    crease(907-.19*(X-58)-.005*(X-60)**2,.82,69,27)+
                    crease(921-.81*(X-64)+.014*(X-64)**2,.92,73,25)+
                    .57*crease(942+.09*(X-65),.9,54,24))
            knuckle=np.exp(-((Z-883)/8)**2)*(.6-.4*np.cos((X-23)*.31))*area
            vein=np.exp(-((X-47-5*np.sin(Z*.09)-.18*(Z-913))/1.1)**2-((Z-916)/28)**2)*(x>250)*area
            col=np.zeros_like(rgb[reg])+[.78,.53,.44]
            col[area]=[.754,.536,.413]
            col+=(inner*clip((Z-858)/18)*clip((942-Z)/20))[:,:,None]*[.028,.002,.013]+knuckle[:,:,None]*[.036,-.033,-.014]
            col-=creases[:,:,None]*[.066,.062,.054]+vein[:,:,None]*[.065,.017,.007]
            h+=.17*vein-.16*creases+.017*d
        if i==T:mask[reg]=1
        rgb[reg]=clip(col+stain[:,:,None])
        orm[reg]=np.stack([1-.125*(1-ao[reg])*(ao[reg]>0),clip(base[3]*.01+.017*w+.008*d),np.full_like(x,base[4]*.01)],axis=-1)
        dy,dx=np.gradient(h);n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[reg]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
    # Skin pigmentation and stubble registered to the sculpt's rings
    reg=np.s_[1024:,1024:]
    yy,xx=np.indices((1024,1024),dtype='f')
    t=((xx-50)/924*2-1)*pi;t-=.573*np.sin(t)
    z=1550+(yy-50)*230/924
    y=np.abs(np.interp(z,skull[:,0],skull[:,3])*np.sin(t))
    def spot(c,b,r,h):return np.exp(-((y-c)/r)**2-((z-b)/h)**2)*(np.cos(t)>0)
    pores=field(xx,yy,1.29,1.47)
    skin=rgb[reg];skin[:]=[.765,.553,.431]
    skin+=(.008*field(xx,yy,16,23)+.014*pores)[:,:,None]
    skin+=.017*field(xx,yy,4,7)[:,:,None]*[1,.51,.33]
    skin-=np.maximum(0,pores-1.6)[:,:,None]*spot(30,1643,30,17)[:,:,None]*[.095,.079,.053]
    skin+=spot(44,1640,22,17)[:,:,None]*[.043,-.004,-.009]
    skin+=spot(6,1630,12,10)[:,:,None]*[.057,-.033,-.006]
    skin-=spot(31,1670,18,9)[:,:,None]*[.115,.143,.126]
    skin-=spot(31,1659,15,4)[:,:,None]*[.055,.052,.045]
    skin-=spot(29,1685,22,4)[:,:,None]*[.206,.193,.15]
    skin-=spot(9,1622,6,3)[:,:,None]*[.243,.26,.187]
    brow=1683+4.4*np.sin((y-12)*.074)-.32*np.maximum(0,y-43)+.55*np.sin(t)
    browmask=clip((y-9)/6)*clip((55-y)/9)*spot(30,brow,40,3.7-.022*y)
    strands=field(xx+6+4*np.sin(yy*.18+xx*.032),yy,1,7)
    skin-=clip(browmask*(1.04+.37*strands+.29*pores))[:,:,None]*[.47,.344,.263]
    skin-=spot(31,1675.7-.022*(y-31)**2,15,.9)[:,:,None]*[.11,.087,.07]
    skin-=spot(30,1672.8-.018*(y-31)**2,15,1.25)[:,:,None]*[.14,.11,.092]
    skin-=spot(31,1664+.018*(y-31)**2,16,1.2)[:,:,None]*[.115,.106,.08]
    skin-=spot(31,1659+.013*(y-29)**2,15,.88)[:,:,None]*[.063,.055,.048]
    skin-=spot(20+.48*(1624-z),1616,2.1,12)[:,:,None]*[.071,.068,.058]
    for h in [1698,1705,1710]:
        skin-=spot(0,h+1.4*np.cos(y*.11+1.2*h),39,.63)[:,:,None]*.036
    beard=clip((1594+1.09*y-.005*y*y-z+2*field(xx,yy,7,9))/17)+.91*spot(11,1613,13,5)
    beard=clip(beard)*clip((np.cos(t)+.15)*3.1)*(1-spot(0,1603,26,8))
    skin-=beard[:,:,None]*[.167,.106,.07]*(1+.39*pores[:,:,None])
    line=1604+.75*(y/25)**2-.58*np.cos(y*.36)
    dz=z-line
    thick=clip(1-(y/26)**2)
    lips=clip((thick*(6.7+1.1*np.cos((y-7)*.29)*(dz>0))-abs(dz)+1.4)/2.7)*(np.cos(t)>0)
    lips*=clip((26-y)/4)
    skin+=lips[:,:,None]*[-.086,-.175,-.123]
    skin-=spot(0,line,24,1.12)[:,:,None]*[.36,.281,.22]
    skin-=spot(24,1604,3.8,2)[:,:,None]*[.22,.19,.16]
    skin-=spot(8,1624,4,1.7)[:,:,None]*[.27,.23,.17]
    # Short crop with receding corners, tapered temples and a nape fade
    ct=np.cos(t);st=np.sin(t)
    hairline=1666+61*ct+10*st**2-15*np.exp(-((ct-.51)/.2)**2)-20*np.exp(-((ct-.24)/.092)**2)+2.2*np.sin(t*7)+1.4*np.sin(t*13)
    hairline=np.maximum(hairline,1604+7*np.sin(t*2))
    direction=xx+27+17*np.sin(yy*.014+1.6*st)+6*np.sin(yy*.029+st*4)
    fibres=field(direction,yy,1.05,9)+.53*field(direction,yy,2.1,17)
    blend=clip((z-hairline+4+1.45*fibres+.58*pores)/(9+12*(1-ct)))
    blend=blend*blend*(3-2*blend)
    density=clip((z-1657)/95+.21*ct)
    hair=np.zeros_like(skin)+[.157,.112,.089]
    hair+=((.029+.017*density)*fibres+.022*pores+.019*field(xx,yy,11,15))[:,:,None]
    hair+=(1-density)[:,:,None]*[.16,.119,.09]
    skin+=((hair-skin)*blend[:,:,None])
    skin*=1-.146*(1-ao[reg])[:,:,None]
    orm[reg]=[1,.569,0]
    orm[reg][:,:,1]+=.024*pores-.109*spot(0,1647,13,31)-.092*lips
    orm[reg][:,:,1]+=.17*blend
    dy,dx=np.gradient(.146*fibres*blend+pores*(.033+.042*beard)+strands*browmask*.14+.06*lips*field(xx,yy,1,6))
    norm[reg]=np.stack([.5-.5*dx,.5-.5*dy,np.ones_like(dx)],axis=-1)
    for arr,q in [(rgb,3),(norm,4),(orm,8)]:arr[:]=np.round(clip(arr)*255/q)*q/255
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
    tmpmask=texture(name+'_masque',mask,0);nodes.remove(tmpmask.node)
    color=texture(name+'_couleur',rgb,480)
    packed=texture(name+'_ORM',orm,160)
    normal=texture(name+'_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    


    bpy.data.libraries.write(str(folder/(name+'_materiau.blend')),{mat},fake_user=True,compress=True)
if '--paint' in sys.argv:
    for name in (names[-1:] if "--solo" in sys.argv else names[:3] if "--others" in sys.argv else names[::-1] if '--reverse' in sys.argv else names[1:2] if '--moto' in sys.argv else names):
        bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
        s.render.engine='CYCLES';paint(name)

def loadmat(name):
    with bpy.data.libraries.load(str(folder/(name+'_materiau.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]
if '--detail' in sys.argv:
    mats=[loadmat(n) for n in names]
    groups=[construct(n,0,m) for n,m in zip(names,mats)]
    render('02_finition',groups,432)
    for group in groups[:3]:
        for o in group:o.hide_render=True
    render('02_visage',[groups[3]],600,'face',10)
    render('02_main',[groups[3]],480,'hands',7)
if '--export' in sys.argv:
    for name in names:
        bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
        mat=loadmat(name)
        bpy.context.preferences.filepaths.save_version=0
        r=rig()
        groups=[construct(name,lev,mat,r) for lev in range(3)]
        for group in groups[1:]:
            for o in group:o.hide_set(True);o.hide_render=True
        dest=root/'livraison'/name
        bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')),compress=True)
        for group in groups:
            for o in group:
                o.hide_set(False);o.hide_render=False
                bpy.context.view_layer.objects.active=o
                md=o.modifiers.new('Triangulation','TRIANGULATE')
                md.keep_custom_normals=True
                bpy.ops.object.modifier_move_to_index(modifier=md.name,index=0)
                bpy.ops.object.modifier_apply(modifier=md.name)
        bpy.ops.export_scene.gltf(filepath=str(dest.with_suffix('.glb')),export_format='GLB',export_yup=True,export_animations=False,export_lights=False,export_cameras=False,export_tangents=True,export_image_format='AUTO',export_skins=True,export_all_influences=False,export_influence_nb=4)
if '--portrait' in sys.argv:
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.world=bpy.data.worlds.new('Studio');s.render.engine='CYCLES';s.view_settings.look='AgX - Medium High Contrast'
    g=construct(names[3],0,loadmat(names[3]))
    for tag in ('face','hands','paume','dosmain','profil','plis'):
        render('essai3_'+tag,[g],480,tag,5)

