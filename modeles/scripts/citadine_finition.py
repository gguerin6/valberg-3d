# Bake on a temporary unified copy. The final meshes keep independent pivots.
bpy.ops.object.select_all(action='DESELECT')
for e in parts.values():
    for ob in e.children:
        if ob.name.startswith('wheel') and 'FL' not in ob.name:continue
        dup=ob.copy();dup.data=ob.data.copy();s.collection.objects.link(dup);dup.select_set(True)
        dup.data.materials.clear();dup.data.materials.append(mat)
        bpy.context.view_layer.objects.active=dup
bpy.ops.object.join()
temp=bpy.context.object
nodes=mat.node_tree.nodes
link=mat.node_tree.links.new
def node(name,x=0,y=0):
    a=nodes.new('ShaderNode'+name);a.location=(x,y);return a
out=nodes.get('Material Output')
tmp=bpy.data.images.new('Cuisson',N,N,float_buffer=True)
tmp.colorspace_settings.name='Non-Color'
target=node('TexImage');target.image=tmp
noise=node('TexNoise');noise.inputs['Scale'].default_value=125;noise.inputs['Detail'].default_value=3
link(node('TexCoord').outputs['Object'],noise.inputs[0])
emit=node('Emission');link(noise.outputs[0],emit.inputs[0]);link(emit.outputs[0],out.inputs[0])
def bake(kind):
    nodes.active=target
    bpy.ops.object.bake(type=kind,margin=7,margin_type='EXTEND')
    arr=np.empty((N,N,4),'f');tmp.pixels.foreach_get(arr.ravel())
    return arr[:,:,0].copy()
s.cycles.samples=2
grain=bake('EMIT')
s.cycles.samples=10
ao=bake('AO')
bpy.data.objects.remove(temp,do_unlink=True)
bpy.data.images.remove(tmp)
nodes.clear()
rgb=np.full((N,N,3),.5,'f')
orm=np.empty_like(rgb);orm[:]=[1,.5,0]
norm=np.empty_like(rgb);norm[:]=[.5,.5,1]
mask=np.zeros((N,N),'f')
clip=lambda a:np.clip(a,0,1)
def start(rect,cx,cy,scale):
    global sl,x,z,h,color,rough,metal,paint,grainy
    sl=rect
    v,u=np.mgrid[sl];x=(u+.5-cx)/scale;z=(v+.5-cy)/scale
    h=x*0;paint=h+1;grainy=grain[sl]-.5
    color=np.full((*x.shape,3),.715);rough=.277+.04*grainy;metal=h+.42
def layer(a,c,r=.44,m=.04,b=0,tint=False):
    a=clip(np.asarray(a,dtype=float)+0*x)
    color[:]=color*(1-a[...,None])+np.asarray(c)*a[...,None]
    rough[:]=rough*(1-a)+r*a;metal[:]=metal*(1-a)+m*a
    paint[:]=paint*(1-a)+int(tint)*a
    h[:]+=a*b
def finish():
    dy,dx=np.gradient(h+.024*grainy)
    n=np.stack([-dx,-dy,np.ones_like(h)],axis=2)
    norm[sl]=.5+.5*n/np.linalg.norm(n,axis=2,keepdims=True)
    rgb[sl]=clip(color+grainy[...,None]*.014)
    orm[sl]=np.stack([np.maximum(.17,ao[sl]),clip(rough),clip(metal)],axis=2)
    mask[sl]=paint
def line(x1,z1,x2,z2,w=.003):
    a=x2-x1;b=z2-z1
    t=clip(((x-x1)*a+(z-z1)*b)/(a*a+b*b))
    return clip(.52+310*(w-np.hypot(x-x1-t*a,z-z1-t*b)))
def seam(points,w=.0026):
    a=np.maximum.reduce([line(*p,*q,w) for p,q in zip(points,points[1:])])
    layer(a,[.175]*3,.51,.1,-.53)
def box(a,b,w,h,r=.005):
    return clip(.5+310*(r-np.hypot(np.maximum(abs(x-a)-w+r,0),np.maximum(abs(z-b)-h+r,0))))
black=[.077,.084,.093];rubber=[.105,.111,.12];chrome=[.72,.746,.762];white=[.93,.955,.97]
start(np.s_[8:483,21:1299],660,16,310)
B=np.interp(x,[-2.025,-1.68,-.35,.97,1.54,1.89,2.025],[.923,.972,.916,.853,.812,.777,.729])
layer(z<.214+.014*abs(x),black,.54,.04,-.3)
layer((z<.243)&(z>.23)&(abs(x)<.88),[.26]*3,.35,.64,.27)
rad=np.hypot(abs(x)-1.265,np.maximum(0,z-.322))
layer(rad<.378,black,.55,.04,-.32)
h[:]+=.38*np.tanh((rad-.4)*100)
layer((z>B-.006)&(z<B+.045)&(x> -1.365)&(x<.838),black,.28,.32,-.22)
layer((x>-.547)&(x<-.433)&(z>B)&(z<1.385),black,.235,.25)
seam([(-1.39,.988),(-1.42,.779),(-1.08,.702),(-.894,.52),(-.804,.267),(.74,.267),(.804,.322),(.846,.861)])
seam([(-.48,1.398),(-.47,.928),(-.42,.281)])
seam([(-1.988,.555),(-1.769,.545),(-1.597,.535)])
seam([(1.575,.536),(1.803,.535),(1.937,.469)])
for a,b in [(-1.153,.829),(-.266,.787)]:
    layer(clip(1.3-((x-a)/.1)**2-((z-b)/.035)**2),[.42]*3,.45,.32,-.7,True)
    layer(box(a,b+.004,.086,.013,.012),[.76]*3,.26,.45,.98,True)
    layer(line(a-.055,b+.011,a-.055,b-.005,.0015),black)
# Wrap-around lamps and sculpted lower bumper ends.
for front in [True,False]:
    a=x if front else -x
    t=clip((a-1.6)/.31)
    low=(.706-.135*t if front else .829-.165*t)
    high=(.729-.04*t if front else .857-.021*t)
    area=(a>1.61)&(z>low)&(z<high)
    layer(area,black if front else [.38,.023,.04],.19,.47,-.25)
    layer(area&(z>high-.028)&(z<high-.009),white if front else [.95,.035,.045],.18,.38,.29)
    layer(area&(a>1.81)&(a<1.854)&(z<high-.03),[.97,.45,.063],.24,.35)
    layer((a>1.81)&(z>.267)&(z<.295),black if front else [.64,.028,.03])
finish()
start(np.s_[490:928,23:1048],535,707,246)
layer((x>.88)&(x<.941)&(abs(z)<.715),black,.46,.05,-.28)
for sg in [-1,1]:
    seam([(1.04,.672*sg),(1.63,.619*sg),(1.952,.453*sg)])
    seam([(-1.42,.574*sg),(.148,.576*sg)],.004)
    h[:]+=.53*np.tanh((abs(z)-.44-.15*(1.9-x))*120)*(x>1.03)
seam([(1.96,-.46),(1.96,.46)])
seam([(-1.586,-.644),(-1.586,.644)])
finish()
# Split LED clusters, honeycomb intake, unmarked plates.
for front in [True,False]:
    off=0 if front else 295
    start(np.s_[off+35:off+(247 if front else 310),1317:1843],1580,off,310)
    u=abs(x);w=.76 if front else .798
    v=(z-.164)/((.565 if front else .759)+(.026 if front else .03)*(1-(u/w)**4))
    t=v-(u/w-.5)*(.08 if front else -.059)
    layer(v<.096,rubber,.57,.07)
    if front:
        grille=(v>.115)&(v<.522)&(u<.504-.106*v)&(u<.53-.15*abs(v-.27))
        layer(grille,black,.4,.32,-.7)
        cells=np.cos(215*x)*np.cos(365*z)
        layer(grille&(cells>.09),[.275,.29,.298],.39,.39,.45)
        slot=(u>.523+.052*v)&(u<.697-.048*v)&(v>.142)&(v<.52)
        layer(slot,[.062,.07,.081],.4,.15,-.5)
        layer(slot&(abs(v-.29)<.019),chrome,.28,.76,.35)
        layer((t>.68)&(t<.84),black,.26,.38,-.2)
        layer((t>.804)&(t<.823),chrome,.26,.6,.21)
        layer((u>.493)&(u<.526)&(v<.505)&(v>.15),black,.29,.2,-.25)
    else:
        layer((v<.19)&(u<.664),black,.52,.06,-.4)
        layer((u>.51)&(u<.725)&(v>.205)&(v<.245),[.77,.028,.033],.26,.4)
        layer((t>.694)&(t<.824),[.111,.069,.081],.22,.44,-.1)
        seam([(-.599,.913),(-.55,.604),(-.498,.435),(-.443,.41),(.443,.41),(.498,.435),(.55,.604),(.599,.913)])
    light=(u>.45*w)&(t>.684)&(t<.907)
    layer(light,[.088,.105,.129] if front else [.39,.016,.032],.175,.49,-.38)
    for c in [.565,.726]:
        lens=np.hypot(u-c*w,(t-.778)*.57)
        layer(light&(lens<.041),[.48,.555,.585] if front else [.74,.029,.045],.145,.72,.24)
        layer(light&(lens<.031),[.147,.193,.239] if front else [.52,.012,.02],.13,.53,.27)
        layer(light&(lens<.019),[.73,.807,.871] if front else [.98,.07,.04],.12,.75)
    layer(light&(u>.846*w)&(t<.836)&(t>.724),[.95,.408,.051],.23,.32,.32)
    strip=light&((t>.849)&(t<.887)|(abs(u/w-.49-.127*(t-.7))<.021))
    layer(strip,white if front else [.98,.045,.055],.15,.42,.29)
    if front:
        layer((u>.586)&(u<.631)&(v>.385)&(t<.707),black,.3,.2,-.27)
        layer((u>.598)&(u<.614)&(v>.401)&(t<.712),white,.18,.4,.25)
    p=.386 if front else .552
    layer(box(0,p,.272,.066,.013),black,.4,.12,.52)
    h[box(0,p,.258,.054,.007)>.5]=0
    layer(box(0,p,.258,.054,.007),[.911]*3,.34,.12,.37)
    finish()
# Tyre, machined split spokes, vents, brake rotor and fasteners.
start(np.s_[628:940,1155:1467],1310,783,455)
r=np.hypot(x,z);theta=np.arctan2(z,x)
layer(1,[.114,.119,.125],.75,.015)
for a in [.233,.241,.285,.295]:
    layer(abs(r-a)<.0017,[.16]*3,.65,.03,.35)
layer(r<.218,chrome,.235,.84,.42)
layer(r<.205,black,.41,.62,-.51)
layer(r<.167,[.322,.337,.343],.43,.78,.08)
h[:]+=.08*np.sin(r*1800)*(r<.167)
layer((x<-.096)&(r<.175)&(abs(z)<.06),[.16,.172,.181],.43,.55,.65)
a=abs((theta+pi/5)%(2*pi/5)-pi/5)
d=abs(a*r-.326*np.maximum(r-.074,0))
layer(((d<.023)&(r<.208))|(r<.069),[.24,.259,.274],.29,.74,.5)
layer(((d<.012)&(r<.21))|(r<.058),chrome,.235,.81,.74)
layer(r<.036,black,.28,.5,-.35)
layer(r<.029,[.53]*3,.29,.75,.49)
layer(np.hypot(a*r,r-.047)<.009,black,.39,.68,-.48)
layer(np.hypot(a*r,r-.047)<.006,[.49]*3,.34,.81,.29)
finish()
start(np.s_[679:783,1490:1980],1510,712,220)
layer(1,rubber,.77,.025)
h[:]-=.105*((np.cos(x*178+abs(z-.067)*108)>.62)|(np.cos(z*137)>.68))
finish()
for cy,c,ispaint in [(64,rubber,False),(131,[.715]*3,True)]:
    rgb[cy-29:cy+30,1855:1950]=c
    mask[cy-29:cy+30,1855:1950]=int(ispaint)
    orm[cy-29:cy+30,1855:1950]=[.82,.31 if ispaint else .58,.39 if ispaint else .03]
# Opaque glazing charts are outside the paint mask.
start(np.s_[941:1259,780:1510],1150,1100,180)
layer(1,[.144,.185,.218],.157,.32)
for a,b,c,d in [(.826,-.63,.807,-.02),(.819,-.025,.798,.565),(-1.879,-.18,-1.867,.528)]:
    layer(line(a,b,c,d,.007),black,.55,.16,.41)
    layer(line(a+.014,b+.024,c+.014,d-.178,.006),black,.57,.13,.26)
finish()
rgb[978:1158,40:545]=[.144,.185,.218];orm[978:1158,40:545]=[1,.157,.32]
start(np.s_[1158:1281,32:548],336,1001,180)
layer(1,[.144,.185,.218],.157,.32)
layer((abs(x+.49)<.05)|(z<.927-.04*x),black,.26,.27)
post=(x< -1.345)|(z>1.396)|((x>.185)&(z>1.448-.668*x))
layer(post,[.715]*3,.277,.42,0,True)
finish()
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
color=texture('voitures_couleur',rgb,480)
packed=texture('voitures_ORM',orm,160)
normal=texture('voitures_normales',norm,-200)
sep=node('SeparateColor',-450,120);link(packed,sep.inputs[0])
nm=node('NormalMap',-450,-180);link(normal,nm.inputs['Color'])
shader=node('BsdfPrincipled',0,400)
for key,val in [('Base Color',color),('Roughness',sep.outputs[1]),('Metallic',sep.outputs[2]),('Normal',nm.outputs[0])]:link(val,shader.inputs[key])
link(shader.outputs[0],node('OutputMaterial',350,400).inputs[0])
group=bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
group.interface.new_socket(name='Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
ao_node=node('Group',-180,0);ao_node.node_tree=group
link(sep.outputs[0],ao_node.inputs[0])

mask_node=texture('voitures_masque',mask[:,:,None],-720)
nodes.remove(mask_node.node)
# Reuse the same image maps in the glass material.
for q in bpy.data.objects:
    if q.name.startswith('glass_LOD'):q.data.materials[0]=mat.copy();glass=q.data.materials[0]
bpy.data.materials.remove(bpy.data.materials['vitres'])
glass.name='vitres'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'rendus'/'citadine_etape2.blend'))
if '--look' in sys.argv:
    studio()
    render('02_avant',(3.6,-4,1.58),5.03)
    render('02_arriere',(-3,4,1.37),5.03)

else:
    generate(1);generate(2)
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    def show(k):
        for j,group in enumerate(lods):
            for ob in group:ob.hide_render=j!=k;ob.hide_set(j!=k)
    show(0)
    dest=root/'livraison'/'citadine'
    bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')))
    for group in lods:
        for ob in group:
            ob.hide_render=False;ob.hide_set(False)
            if all(len(p.vertices)<=3 for p in ob.data.polygons):continue
            bm=bmesh.new();bm.from_mesh(ob.data);bmesh.ops.triangulate(bm,faces=list(bm.faces));bm.to_mesh(ob.data);bm.free()
    glb=dest.with_suffix('.glb')
    bpy.ops.export_scene.gltf(filepath=str(glb),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_tangents=True,export_image_format='AUTO')
    raw=glb.read_bytes()
    doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
    print('Materials',doc['materials'])
    assert len(doc['images'])==3 and all(i['mimeType']=='image/png' for i in doc['images'])
    assert all('TANGENT' in p['attributes'] for mesh in doc['meshes'] for p in mesh['primitives'])
    assert len(doc['materials'])==2 and all(m.get('alphaMode','OPAQUE')=='OPAQUE' for m in doc['materials'])
    for name in parts:
        assert all(any(obj['name']==name+'_LOD'+str(k) for obj in doc['nodes']) for k in range(3))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(glb))
    s=bpy.context.scene
    s.render.engine='CYCLES';s.cycles.samples=4;s.view_settings.look='AgX - Medium High Contrast'
    lods=[[bpy.data.objects[name+'_LOD'+str(k)] for name in parts] for k in range(3)]
    studio();show(0)
    render('03_avant',(3.6,-4,1.58),5.03)
    render('03_arriere',(-3,4,1.37),5.03)
    render('03_detail',(3.6,-4,1.75),1.81,(1.382,-.724,.536))
    for k in (1,2):
        show(k);render('03_LOD'+str(k),(3.6,-4,1.58),5.03)
    show(0)
    paintmat=lods[0][0].data.materials[0]
    nd=paintmat.node_tree.nodes;lk=paintmat.node_tree.links.new
    img=nd.new('ShaderNodeTexImage');img.image=bpy.data.images.load(str(root/'textures'/'voitures_masque.png'));img.image.colorspace_settings.name='Non-Color'
    base=next(q for q in nd if q.type=='BSDF_PRINCIPLED').inputs['Base Color']
    mix=nd.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[2].default_value=(.062,.296,.51,1)
    lk(base.links[0].from_socket,mix.inputs[1]);lk(img.outputs[0],mix.inputs[0]);lk(mix.outputs[0],base)
    render('03_test_teinte',(3.6,-4,1.58),5.03)
    bpy.data.objects['Plane'].hide_render=True
    mat=lods[0][0].data.materials[0]
    for group in lods:
        for o in group:o.data.materials[0]=mat
    nodes=mat.node_tree.nodes
    nodes.clear()
    wire=nodes.new('ShaderNodeWireframe')
    wire.use_pixel_size=True
    wire.inputs[0].default_value=1.1
    mix=nodes.new('ShaderNodeMixRGB')
    mix.inputs[1].default_value=(.51,.72,.76,1)
    mix.inputs[2].default_value=(.002,.007,.012,1)
    emit=nodes.new('ShaderNodeEmission')
    link=mat.node_tree.links.new
    link(wire.outputs[0],mix.inputs[0]);link(mix.outputs[0],emit.inputs[0])
    link(emit.outputs[0],nodes.new('ShaderNodeOutputMaterial').inputs[0])
    s.world.color=(.065,.08,.105)
    s.cycles.samples=4
    s.cycles.use_denoising=False
    
    for i in range(3):
        show(i)
        render('03_maillage_LOD'+str(i),(3.6,-4,1.58),5.03)
    

