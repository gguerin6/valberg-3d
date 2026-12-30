from pathlib import Path
exec((Path(__file__).parent/'cycles_geo.py').read_text(encoding='utf-8-sig'))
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

def construct(name,k,mat=None,parents=None):
    if parents is None:parents={}
    objects=[]
    parts=make(name,k)
    for part,(pos,v,f,u,sm) in parts.items():
        if part not in parents:
            par=obj(part,None);par.location=pos;par.empty_display_size=.13;parents[part]=par
            if part in parents_map:
                par.parent=parents[parents_map[part]]
                par.location=Vec(pos)-Vec(parts[parents_map[part]][0])
        me=bpy.data.meshes.new(part+str(k));me.from_pydata(v,[],f);me.update()
        assert len(me.loops)==len(u)
        me.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(u,dtype='f')/N).ravel())
        for poly,smooth in zip(me.polygons,sm):poly.use_smooth=smooth
        if mat:me.materials.append(mat)
        o=obj(part+'_LOD'+str(k),me);o.parent=parents[part];objects.append(o)
    bpy.context.view_layer.update()
    return objects
def reset():
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    for m in list(bpy.data.meshes):bpy.data.meshes.remove(m)
def render(name,tag,size=640,view=0):
    idx=4
    cam=obj('cam',bpy.data.cameras.new('cam'));s.camera=cam;cam.data.type='ORTHO'
    for v,pow in [((4,-4,7),3.7),((-4,3,2),1.83)]:
        light=obj('sun',bpy.data.lights.new('sun','SUN'))
        light.data.energy=pow;light.data.angle=.31;light.rotation_euler=Vec(v).to_track_quat('Z','Y').to_euler()
    direction=Vec([(4,-5,5),(4,-5,4.6),(3,-7,1.3),(5,-6,4),(3.1,-8,1.72)][idx])
    if view==2 and idx==4:
        fill=obj('sun',bpy.data.lights.new('sun','SUN'))
        fill.data.energy=2.4;fill.data.angle=.51;fill.rotation_euler=Vec((-2,-3,-5)).to_track_quat('Z','Y').to_euler()
    if view==1:direction=Vec((-direction.x,-direction.y,direction.z*1.23))
    if view==2:direction=Vec([(2,-5,3),(3,-5,4),(3,-7,2),(4,-5,4),(-2,-6,1.6)][idx])
    rot=direction.to_track_quat('Z','Y')
    pts=np.array([rot.inverted()@(o.matrix_world@p.co) for o in s.objects if o.type=='MESH' for p in o.data.vertices])
    aspect=1.36
    scale=max(np.ptp(pts,axis=0)*[1,aspect,0])*1.14
    center=rot@Vec((pts.max(0)+pts.min(0))/2)
    if view==2:
        center,scale=[((0,-.076,.042),.58),((.27,0,.101),.446),((-.026,0,-.031),.327),((-.061,0,.243),.593),((-.19,0,.34),.776)][idx]
        center=Vec(center)
    cam.data.ortho_scale=scale;cam.rotation_euler=rot.to_euler();cam.location=center+direction.normalized()*36
    s.render.resolution_x=size;s.render.resolution_y=int(size/aspect)
    s.render.resolution_percentage=100
    s.cycles.samples=4 if view<3 else 2;s.cycles.use_denoising=view<3
    if view<3 and name!='baton' and direction.z>0:
        bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.004))
        ground=bpy.context.object;m=bpy.data.materials.new('Sol');m.diffuse_color=(.102,.133,.16,1);m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color;m.node_tree.nodes.get("Principled BSDF").inputs["Roughness"].default_value=.93;ground.data.materials.append(m)
    s.render.filepath=str(folder/(name+'_'+tag+'.png'))
    bpy.ops.render.render(write_still=True)
    for o in list(s.objects):
        if o.type in ('CAMERA','LIGHT') or o.name=='Plane':bpy.data.objects.remove(o,do_unlink=True)
if '--simple' in sys.argv:
    for name in names:
        construct(name,1);render(name,'01_volumes',480);reset()
if '--export' in sys.argv or '--detail' in sys.argv:
    with bpy.data.libraries.load(str(folder/'lot4_mat.blend')) as (src,dst):dst.materials=src.materials
    mat=bpy.data.materials['Glisse']
    bpy.context.preferences.filepaths.save_version=0
    for name in names:
        if '--detail' in sys.argv:
            construct(name,0,mat);render(name,'02_finition',640);reset()
        if '--export' not in sys.argv:continue
        parents={}
        all_lods=[construct(name,k,mat,parents) for k in range(2)]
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
        reset()
if '--review' in sys.argv:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES';s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.world=bpy.data.worlds.new('Studio');s.world.color=(.54,.59,.65)
    for name in names:
        reset()
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(name+'.glb')),merge_vertices=False)
        bpy.context.view_layer.update()
        meshes=[o for o in s.objects if o.type=='MESH']
        for k in range(2):
            for part,(pos,verts,*_) in make(name,k).items():
                o=bpy.data.objects[part+'_LOD'+str(k)]
                assert o.parent.name==part
                assert (o.parent.matrix_world.translation-Vec(pos)).length<.0001
                pts=np.array([o.matrix_world@p.co for p in o.data.vertices])
                assert np.max(abs(np.ptp(pts,axis=0)-np.ptp(verts,axis=0)))<.0001
                if part in parents_map:assert o.parent.parent.name==parents_map[part]
                if part.startswith('Wheel_'):assert abs(pts[:,2].min())<.0001
                if part.startswith('ski_') or part=='snowboard':assert abs(pts[:,2].min())<.00001
        print('Pivots et cotes OK',name,flush=True)
        for o in meshes:o.hide_render=not o.name.endswith('LOD0')
        for j,tag in enumerate(['03_avant','03_arriere','03_detail']):
            if '--update' in sys.argv and not (name=='gare_haute' and j==2):continue
            render(name,tag,864 if not j else 720,j)
        mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
        nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.79
        mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
        nt.links.new(w.outputs[0],mix.inputs[0]);em=nt.nodes.new('ShaderNodeEmission')
        nt.links.new(mix.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
        for k in range(2):
            for o in meshes:
                o.hide_render=not o.name.endswith('LOD'+str(k))
                o.data.materials[0]=mat
            if '--update' in sys.argv and (k!=2 or name.startswith('gare')):continue
            render(name,'LOD'+str(k),640,3)



