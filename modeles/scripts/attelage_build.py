from pathlib import Path
exec((Path(__file__).parent/'attelage_geo.py').read_text(encoding='utf-8-sig'))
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

ids=[int(x) for x in sys.argv[sys.argv.index('--')+1:] if x.isdigit()] or [0,1,2]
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
        l,w,h=dims[i];shot(names[i]+'_01',(-dims[i][0]/2,0,h*.5),(4,-6,2.4),[3.85,3.49,5.94][i],420,280)
def load(fam):
    with bpy.data.libraries.load(str(folder/('station_'+fam+'.blend'))) as (src,dst):dst.materials=src.materials
    return dst.materials[0]

def materials(i):
    mat=load('service')
    m={'service':mat}
    return m
def review(i,detail=False):
    s=studio();s.cycles.samples=5
    l,w,h=dims[i];center=(-dims[i][0]/2,0,h*.485)
    v=(4,-7,3.56) if i!=7 else (3,-5,2.6)
    d=[(-1.784,-.164,.617),(-1.829,-.52,.62),(-3.623,-.928,.971)][i]
    width=[3.81,3.46,5.93][i]
    dw=[1.45,1.58,2.39][i]
    shots=[('03_avant',center,v,width),('03_arriere',center,(-5,6,3.33),width),('03_gros_plan',d,(6,-4,2.1) if i<7 else (3,-5,-2.5),dw)]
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
        shot(names[i]+'_'+label,t,vec,scale,840 if j<3 else 480,560 if j<3 else 320)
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
        if 'bed' in parents:
            gate=parents['tailgate'];gate.parent=parents['bed'];gate.location-=parents['bed'].location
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
        clear();loadasset(names[i]);studio()
        shot(names[i]+'_profil',(-dims[i][0]/2,0,dims[i][2]*.49),(0,-6,.62),[3.87,3.34,5.76][i],840,560)




if '--couple' in sys.argv:
    for i in ids:
        clear()
        lead=['motoneige','quad','tracteur_alpin'][i]
        loadasset(lead)
        earlier=set(bpy.context.scene.objects)
        loadasset(names[i])
        offset=[-1.606,-1.012,-1.681][i]
        for o in set(bpy.context.scene.objects)-earlier:
            if o.parent==None:o.location.x+=offset
        studio()
        mid=[-1.64,-1.25,-2.36][i]
        shot(names[i]+'_attelage',(mid,0,[.61,.585,1.016][i]),(3.2,-8,2.52),[7.24,5.63,9.37][i],1110,514)
        shot(names[i]+'_liaison',(offset,0,[.57,.412,.303][i]),(-2,-6,2.4),[.97,.83,1.46][i],510,340)

