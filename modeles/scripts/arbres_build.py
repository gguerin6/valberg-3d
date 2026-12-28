from pathlib import Path
exec((Path(__file__).parent/'arbres.py').read_text(encoding='utf-8-sig'))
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
    v,f,u,no,kind=create(names.index(name),k)
    me=bpy.data.meshes.new(name+str(k));me.from_pydata(v,[],f);me.update()
    me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
    for p in me.polygons:p.use_smooth=True
    me.normals_split_custom_set_from_vertices(no)
    if m:me.materials.append(m)
    return obj(name+'_LOD'+str(k),me)
def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)

def sheet(items,tag,sz=288,view=0):
    from mathutils import Matrix
    s.cycles.transparent_max_bounces=64
    s.cycles.samples=14 if view<3 else 2
    s.cycles.use_denoising=False
    s.world.use_nodes=True
    bg=s.world.node_tree.nodes.get('Background')
    bg.inputs['Color'].default_value=(.718,.81,.903,1)
    bg.inputs['Strength'].default_value=1.08
    s.cycles.max_bounces=3
    cam=obj('cam',bpy.data.cameras.new('cam'));cam.location=(0,-12,0)
    cam.rotation_euler.x=pi/2
    cam.data.type='ORTHO';cam.data.ortho_scale=7;s.camera=cam
    for v,power in [((-3,-4,6),3.7),((3,4,3),2.1)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=power;light.data.angle=.3;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    for i,o in enumerate(items):
        h=heights[i]
        o.parent=None
        o.rotation_euler=(.034,0,.54 if view!=1 else 3.97)
        o.scale=(1.68/(h+.4),)*3
        o.location=(i-3,0,-.84+.4*o.scale.x)
        if view==2:
            o.scale=(5.4/h,)*3;o.location.z=-2.56
            bpy.context.view_layer.update()
            bm=__import__('bmesh').new();bm.from_mesh(o.data);bm.transform(o.matrix_world)
            for sign in (-1,1):
                __import__('bmesh').ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(i-3+.494*sign,0,0),plane_no=(sign,0,0),clear_outer=True)
            bm.to_mesh(o.data);bm.free();o.matrix_world=Matrix.Identity(4)
    H=int(sz*1.82)
    s.render.resolution_x=7*sz;s.render.resolution_y=H;s.render.resolution_percentage=100
    path=str(folder/('arbres_'+tag+'.png'));s.render.filepath=path
    bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(path,check_existing=False)
    arr=np.empty((H,7*sz,4),'f');im.pixels.foreach_get(arr.ravel())
    out=bpy.data.images.new('crop',sz,H,alpha=False)
    for i,name in enumerate(names):
        out.pixels.foreach_set(arr[:,i*sz:i*sz+sz].ravel())
        out.filepath_raw=str(folder/(name+'_'+tag+'.png'));out.file_format='PNG';out.save()
    bpy.data.images.remove(im);bpy.data.images.remove(out)
    reset()
if '--simple' in sys.argv:
    sheet([mesh(n,0) for n in names],'01_volumes',196)
# Draw the botanical sprays directly into the UV atlas. Coordinates in pixels.
def spray(j):
    from random import Random
    rand=Random(513+j*101)
    un=rand.uniform
    larch=j in (2,3);dead=j==4
    x,y,X,Y=tile(j);w=X-x;h=Y-y
    wood=[];leaves=[]
    def line(lst,p,q,r,c):
        lst.append([*p,*q,r,*c])
    def point(p,d,a):return (p[0]+d*cos(a),p[1]+d*sin(a))
    def bark(t):
        m=un(.76,1.14)+t*.19
        return [v*m for v in ([122,113,102] if dead else [98,68,46] if larch else [76,61,44])]
    def twig(p,a,length,thickness,level,light):
        steps=max(3,int(length/(10 if larch else 7)))
        for b in range(steps):
            t=b/steps
            a+=un(-.139,.139)
            q=point(p,length/steps,a)
            line(wood,p,q,max(.8,thickness*(1-.82*t)),bark(t))
            if level and b>0:
                for s in [-1,1]:
                    if rand.random() < (.57 if dead else .31 if larch else .189):continue
                    twig(q,a+s*un(.39,1.28),length*un(.18,.48)*(1-.55*t),thickness*.49,0,light*un(.77,1.22))
            if not dead:
                for m in range(14 if larch else 13):
                    angle=a+(un(-2.51,2.51) if larch else (-1)**m*un(.34,1.37))
                    orig=q if larch else point(p,un(0,length/steps),a)
                    tip=point(orig,un(5,14 if larch else 12),angle)
                    lum=un(.61,1.31)*light*(.88+.25*t)
                    color=[lum*c for c in ([98+28*t,134+31*t,58+14*t] if larch else [58+25*t,99+25*t,64+7*t])]
                    line(leaves,orig,tip,un(.63,1.31 if larch else 1.19),color)
            p=q
    p=(0,h*.5)
    for k in range(49):
        t=(k+1)/49
        q=(t*(w-8),h*.5+sin(7*t+j)*9*sin(pi*t)+un(-2,2))
        line(wood,p,q,(12 if dead else 9)*(1-.88*t),bark(t))
        for sign in (-1,1):
            if k% (5 if dead else 3 if larch else 2) or rand.random()<(.285 if larch or dead else .141):continue
            envelope=min(.15+2.01*t,.16+1.46*(1-t))
            length=h*.435*envelope*un(.52,1.08)
            angle=sign*un(.67,1.35)
            length=min(length,(w-p[0]-11)/max(.4,cos(angle)+.224),(.58*h*(1-t)+.025*h)/(abs(sin(angle))+.7*abs(cos(angle))))
            if length>10:twig(p,angle,length,un(2,4.2) if not dead else 4.7,1,un(.68,1.15)+.12*t)
        p=q
    def stamp(strokes,offset,fol):
        # Ordered batches for variable-radius strokes.
        for start in range(0,len(strokes),12000):
            a=np.asarray(strokes[start:start+12000],dtype='f')
            if not len(a):continue
            dx=a[:,2]-a[:,0];dy=a[:,3]-a[:,1]
            n=np.ceil(np.hypot(dx,dy)*1.28).astype(int)+1
            ix=np.repeat(np.arange(len(n)),n)
            t=(np.arange(len(ix))-np.repeat(np.cumsum(n)-n,n))/(n[ix]-1)
            px=np.rint(a[ix,0]+t*dx[ix]).astype(int)
            py=np.rint(a[ix,1]+t*dy[ix]).astype(int)
            rr=a[ix,4]*(1-.47*t if fol else 1)
            limit=int(np.ceil(rr.max()))
            for u in range(-limit,limit+1):
                for v in range(-limit,limit+1):
                    q=rr>=math.hypot(u,v)
                    if not q.any():continue
                    xx=px[q]+u;yy=py[q]+v
                    mask=(xx>=0)&(xx<w)&(yy>=0)&(yy<h)
                    ii=ix[q][mask];xx=xx[mask];yy=yy[mask]
                    mask=abs(yy/h-.5)<.5*np.minimum(.176+1.88*xx/w,.209+1.37*(1-xx/w))
                    I=yy[mask]+y;J=xx[mask]+x
                    color=a[ii[mask],5:8]/255
                    if fol and larch:
                        seasons[0,I,J,:3]=color
                        seasons[1,I,J,:3]=color[:,1:2]*np.array([1.54,.974,.222])
                        seasons[:2,I,J,3]=1
                    else:
                        seasons[:,I,J,:3]=color
                        seasons[:,I,J,3]=1
    stamp(wood,0,False)
    if not dead:stamp(leaves,0,True)
def billboard(i):
    # Orthographic cutout of the actual near mesh in each season
    v,f,uv,no,kind=create(i,0)
    x,y,X,Y=tile(7+i);w=X-x;h=Y-y
    scale=2
    pts=np.asarray(v);uv=np.asarray(uv)
    xy=pts[:,[0,2]]
    xy=(xy-xy.min(0))/np.ptp(xy,axis=0)*[w*scale-1,h*scale-1]
    result=np.zeros((3,h*scale,w*scale,4),'f')
    zbuf=np.full((3,h*scale,w*scale),100,'f')
    off=0
    for face,j in zip(f,kind):
        for l in range(1,len(face)-1):
            indices=[face[0],face[l],face[l+1]]
            a,b,c=xy[indices]
            B=b-a;C=c-a;det=B[0]*C[1]-B[1]*C[0]
            if abs(det)<.001:continue
            xmin,ymin=np.min(xy[indices],0).astype(int);xmax,ymax=np.max(xy[indices],0).astype(int)
            yy,xx=np.mgrid[ymin:ymax+1,xmin:xmax+1]
            u=((xx-a[0])*C[1]-(yy-a[1])*C[0])/det
            t=((yy-a[1])*B[0]-(xx-a[0])*B[1])/det
            mask=(u>=0)&(t>=0)&(u+t<=1)
            if not mask.any():continue
            I=yy[mask];J=xx[mask]
            weights=np.column_stack(((1-u-t)[mask],u[mask],t[mask]))
            depth=weights@pts[indices,1]
            a1,b1=(weights@uv[[off,off+l,off+l+1]]).astype(int).T
            for season in range(3 if 3<=i<=5 else 1):
                sample=seasons[season,b1,a1]
                use=(sample[:,3]>.49)&(depth<zbuf[season,I,J])
                zbuf[season,I[use],J[use]]=depth[use]
                result[season,I[use],J[use]]=sample[use]
        off+=len(face)
    if not 3<=i<=5:result[1:]=result[0]
    arr=result.reshape(3,h,scale,w,scale,4).sum(axis=(2,4))
    arr[:,:,:,:3]/=np.maximum(1,arr[:,:,:,3:])
    arr[:,:,:,3]=arr[:,:,:,3]>=1
    # Self-shading on the distant crowns
    if i!=6:
        v,u=np.indices((h,w),dtype='f')
        shade=.72+.225*np.minimum(1,abs((u/w-.5)*2.8))+.071*np.sin(47*v/h+u/w*3+i)+.084*v/h
        arr[:,:,:,:3]*=shade[None,:,:,None]
    seasons[:,y:Y,x:X]=arr

if '--paint' in sys.argv:
    mat=bpy.data.materials.new('Coniferes')
    for j,name in enumerate(names):
        ob=mesh(name,0,mat);ob.location.x=j*40;ob.select_set(True)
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
    mapping.inputs[1].default_value=(16,16,2)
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
    s.cycles.samples=4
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


    seasons=np.zeros((3,N,N,4),'f')
    orm[:]=[1,.828,0]
    for j in range(5):spray(j)
    for j in [5,6]:
        sl=np.s_[1536:2048,1536+(j-5)*256:1792+(j-5)*256]
        y,x=np.indices((512,256),dtype='f')
        a=field(x,y,13,51);b=field(x+2*a,y,4,26);d=field(x,y,1.4,3.8)
        phase=np.abs(np.sin(.214*x+.82*a+.32*b+.13*d))
        cracks=clip(1-4*phase)
        color=[.399,.287,.208] if j==5 else [.484,.446,.411]
        h=.46*b+.134*d-.7*cracks
        lum=.055*a+.043*b+.034*d-.137*cracks+.041*(grain[sl]-.5)
        seasons[:,sl[0],sl[1],:3]=clip(color+lum[:,:,None])
        seasons[:,sl[0],sl[1],3]=1
        dy,dx=np.gradient(h)
        n=np.stack([-dx,-dy,np.ones_like(x)],axis=-1)
        norm[sl]=.5+.5*n/np.linalg.norm(n,axis=-1)[:,:,None]
        orm[sl][:,:,1]=clip(.86-.045*b)
    orm[1024:,:,0]=1-.27*(1-ao[1024:])*(ao[1024:]>0)
    for j in range(5):
        x,y,X,Y=tile(j);sl=np.s_[y:Y,x:X]
        h=seasons[0,y:Y,x:X,1]*.476
        dy,dx=np.gradient(h)
        norm[sl]=np.stack([.5-.5*dx,.5-.5*dy,np.ones_like(h)],axis=-1)
    for i in range(7):
        billboard(i)
        print('Projection',names[i],flush=True)
    for i in range(3):
        data=seasons[i]
        # Extend RGB into the transparent border for mipmaps.
        valid=data[:,:,3]>.49
        for rep in range(4):
            for axis,step in [(0,1),(1,1),(0,-1),(1,-1)]:
                take=~valid & np.roll(valid,step,axis)
                data[take,:3]=np.roll(data[:,:,:3],step,axis)[take]
                valid|=take
        data[~valid,:3]=[.19,.25,.153]
    for arr in [orm,norm]:arr[:]=np.round(arr*127)/127
    def texture(name,arr,y):
        im=bpy.data.images.new(name,N,N,alpha=arr.shape[-1]==4)
        im.colorspace_settings.name='Non-Color'
        data=np.ones((N,N,4),'f');data[:,:,:arr.shape[-1]]=arr

        im.pixels.foreach_set(data.ravel())
        im.filepath_raw=str(root/'textures'/(name+'.png'))
        im.file_format='PNG';im.save()
        if arr.shape[-1]==4:im.colorspace_settings.name='sRGB'
        im.reload();im.pack()
        tex=node('TexImage',-800,y);tex.image=im
        return tex.outputs[0]
    for j,season in enumerate(['automne','hiver']):
        alt=texture('arbres_'+season,seasons[j+1],480)
        nodes.remove(alt.node)
    color=texture('arbres_ete',seasons[0],480)
    packed=texture('arbres_ORM',orm,160)
    normal=texture('arbres_normales',norm,-200)
    sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
    nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
    shader=node('BsdfPrincipled',0,400)
    for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
    link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
    group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
    group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
    ao_node=node('Group',-180,0);ao_node.node_tree=group
    link(sep.outputs[0],ao_node.inputs[0])
    
    


    gt=node('Math',-352,680);gt.operation='GREATER_THAN';gt.inputs[1].default_value=.405
    link(color.node.outputs['Alpha'],gt.inputs[0]);link(gt.outputs[0],shader.inputs['Alpha'])
    mat.use_backface_culling=False
    bpy.data.libraries.write(str(folder/'arbres_mat.blend'),{mat},fake_user=True,compress=True)
    sheet([mesh(n,0,mat) for n in names],'02_finition',248)
if '--export' in sys.argv:
    with bpy.data.libraries.load(str(folder/'arbres_mat.blend')) as (src,dst):dst.materials=src.materials
    mat=bpy.data.materials['Coniferes']
    bpy.context.preferences.filepaths.save_version=0
    for name in names:
        par=obj(name,None);par.empty_display_size=.19
        all_lods=[[mesh(name,k,mat)] for k in range(4)]
        for row in all_lods:row[0].parent=par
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
        file=dest.with_suffix('.glb')
        buf=file.read_bytes();end=20+struct.unpack_from('<I',buf,12)[0]
        meta=json.loads(buf[20:end]);m=meta['materials'][0];m.update(alphaMode='MASK',alphaCutoff=.405,doubleSided=True)
        data=json.dumps(meta,separators=(',',':')).encode();data+=b' '*(-len(data)%4)
        file.write_bytes(buf[:8]+struct.pack('<II',len(buf)+20+len(data)-end,len(data))+buf[16:20]+data+buf[end:])
        reset()
        for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)

if '--review' in sys.argv:
    masters=[]
    for i,name in enumerate(names):
        reset()
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(name+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        levels=[]
        for k,budget in enumerate([1200,450,60,8]):
            ob=bpy.data.objects[name+'_LOD'+str(k)]
            assert ob.parent.name==name
            me=ob.data;me.transform(ob.matrix_world)
            z=[p.co.z for p in me.vertices]
            assert abs(min(z)+.4)<.0001 and abs(max(z)-heights[i])<.0001
            assert len(me.loop_triangles)<=budget
            levels.append(me)
        masters.append(levels)
    reset()
    wire=bpy.data.materials.new('Filaire');wire.use_nodes=True
    nt=wire.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.79
    mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.235,.41,.47,1);mix.inputs[2].default_value=(.004,.012,.02,1)
    nt.links.new(w.outputs[0],mix.inputs[0]);em=nt.nodes.new('ShaderNodeEmission')
    nt.links.new(mix.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
    def render(tag,k,size,view=0,season=None):
        items=[]
        for name,levels in zip(names,masters):
            me=levels[k].copy()
            if view==3:me.materials[0]=wire
            if season:
                mat=me.materials[0].copy()
                tex=next(node for node in mat.node_tree.nodes if node.type=='TEX_IMAGE' and 'arbres_ete' in node.image.name)
                tex.image=bpy.data.images.load(str(root/'textures'/('arbres_'+season+'.png')),check_existing=True)
                me.materials[0]=mat
            items.append(obj(name,me))
        sheet(items,tag,size,view)
    render('03_avant',0,332)
    render('03_arriere',0,224,1)
    render('03_detail',0,282,2)
    for k in range(4):render('LOD'+str(k),k,178,3)
    for k in range(1,4):render('distance'+str(k),k,144)
    for season in ['automne','hiver']:render(season,0,234,0,season)

