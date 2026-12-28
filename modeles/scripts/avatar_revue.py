from pathlib import Path
exec((Path(__file__).parent/'avatar_build.py').read_text(encoding='utf-8-sig'))
def freeze(obs):
    bpy.context.view_layer.update()
    deps=bpy.context.evaluated_depsgraph_get()
    meshes=[]
    for o in obs:
        ev=o.evaluated_get(deps)
        me=bpy.data.meshes.new_from_object(ev,depsgraph=deps,preserve_all_data_layers=True)
        me.transform(o.matrix_world)
        meshes.append(me)
    return meshes
def move(r,mode):
    from math import radians
    def rotate(key,rot):
        pb=r.pose.bones[key]
        mw=r.matrix_world
        base=mw@pb.bone.matrix_local
        pos=mw@pb.head
        M=rot.to_4x4()@base
        M.translation=pos
        pb.matrix=mw.inverted()@M
        bpy.context.view_layer.update()
    def ry(deg):return Matrix.Rotation(radians(deg),3,'Y')
    def target(key,xyz):
        a,b,_=bones[key]
        return (b-a).rotation_difference(Vec(xyz)).to_matrix()
    ski=mode=='ski';extreme=mode=='flex'
    rotate('spine',ry(27 if ski else 18))
    rotate('chest',ry(42 if ski else 26))
    rotate('neck',ry(23 if ski else 12))
    rotate('head',ry(5))
    for sign,side in [(1,'.L'),(-1,'.R')]:
        rotate('thigh'+side,ry(-72 if ski else -120 if extreme else -84))
        rotate('shin'+side,ry(34 if ski else 0 if extreme else 18))
        rotate('foot'+side,ry(0 if ski else 9))
        up='upper_arm'+side;fore='forearm'+side
        rotate(up,target(up,(.13 if ski else .21,.138*sign,-.237)))
        rotate(fore,target(fore,(.26,-.029*sign,.051 if ski else .035)))
        if extreme:rotate(fore,ry(-120)@target(up,(.21,.138*sign,-.237)))
        hand=target('hand'+side,(.081,.002*sign,-.04))
        if not ski:hand=ry(24)@Matrix(((0,0,-1),(-sign,0,0),(0,sign,0)))
        if extreme:hand=ry(-120)@target(up,(.21,.138*sign,-.237))
        rotate('hand'+side,hand)
        for key,angle in [('fingers',58),('fingertips',123)]:
            rotate(key+side,hand@Matrix.Rotation(radians(-sign*angle),3,'X'))
    return lambda bone:r.matrix_world@r.pose.bones[bone].head
def grip_center(r,pt,side):
    pb=r.pose.bones['fingers'+side]
    rot=(r.matrix_world@pb.matrix@pb.bone.matrix_local.inverted()).to_3x3()
    return (pt('fingers'+side)+pt('fingertips'+side))*.5 + rot@Vec((0,-.027 if side=='.L' else .027,-.008))
def prop(a,b,rad,mat):
    v=Vec(b)-Vec(a)
    bpy.ops.mesh.primitive_cylinder_add(vertices=18,radius=rad,depth=v.length,location=(Vec(a)+Vec(b))*.5)
    o=bpy.context.object;o.rotation_euler=v.to_track_quat('Z','Y').to_euler();o.data.materials.append(mat)
    return o
def testpose(name,mode):
    bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(name+'.glb')))
    r=next(o for o in s.objects if o.type=='ARMATURE')
    assert set(bones)==set(r.pose.bones.keys())
    pt=move(r,mode)
    body=[o for o in s.objects if o.type=='MESH' and o.name.endswith('LOD0')]
    if mode=='flex':
        for side in ['.L','.R']:
            def diff(q):
                pb=r.pose.bones[q if q=="hips" else q+side]
                return (pb.matrix@pb.bone.matrix_local.inverted()).to_quaternion()
            print('Flexion',name,side,[round(math.degrees(diff(a).rotation_difference(diff(b)).angle),2) for a,b in [('hips','thigh'),('thigh','shin'),('upper_arm','forearm')]])
    if mode in ('ski','moto'):
        mat=bpy.data.materials.new('Gabarit');mat.diffuse_color=(.044,.056,.067,1);mat.use_nodes=True;mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=mat.diffuse_color
        if mode=='moto':
            bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,location=(0,0,.796))
            seat=bpy.context.object;seat.scale=(.317,.118,.053);seat.data.materials.append(mat);body.append(seat)
            body.append(prop((-.046,0,.38),(-.046,0,.795),.037,mat))
        for sign,side in [(1,'.L'),(-1,'.R')]:
            grip=(pt('fingers'+side)+pt('fingertips'+side))*.5
            if mode=='moto':
                grip=grip_center(r,pt,side)
                body.append(prop(grip+Vec((0,sign*.096,0)),(grip.x,0,grip.z),.016,mat))
                foot=pt('foot'+side)
                body.append(prop((foot.x+.063,0,foot.z-.114),(foot.x+.063,sign*.215,foot.z-.114),.017,mat))
            else:
                grip.y-=sign*.012
                body.append(prop(grip+Vec((.012,0,.101)),grip+Vec((-.36,0,-.754)),.009,mat))
        if mode=='ski':
            existing=set(s.objects)
            bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/'skis.glb'))
            for o in set(s.objects)-existing:
                if o.type=='MESH' and o.name.endswith('LOD0'):
                    sign=1 if '_L_' in o.name else -1
                    foot=pt('foot.L' if sign==1 else 'foot.R')
                    o.parent=None;o.location=foot+Vec((.061,0,-.134));body.append(o)
    meshes=freeze(body)
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    lo=min(p.co.z for me in meshes for p in me.vertices)
    hi=max(p.co.z for me in meshes for p in me.vertices)
    for me in meshes:me.transform(Matrix.Translation((-.28,0,.745-(lo+hi)*.5)))
    return meshes
if '--poses' in sys.argv:
    for mode in ['moto','ski','flex']:
        samples=[testpose(n,mode) for n in (names if mode=='flex' else [names[0 if mode=='ski' else 1]])]
        groups=[[obj('Essai',me) for me in row] for row in samples]
        render('essai_'+mode,groups,336 if mode=='flex' else 650,'pose',5)
        reset()

if '--review' in sys.argv:
    masters=[]
    for name in names:
        bpy.ops.import_scene.gltf(filepath=str(root/'livraison'/(name+'.glb')))
        masters.append([freeze([o for o in s.objects if o.type=='MESH' and o.name.endswith('LOD'+str(k))]) for k in range(3)])
        for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    for k in range(3):
        groups=[[obj('Vue',me) for me in row[k]] for row in masters]
        if k==0:
            render('03_avant',groups,465,'front',7)
            render('03_arriere',groups,350,'back',5)
            for i,g in enumerate(groups):
                for o in g:o.hide_render=True
            for i,g in enumerate(groups):
                for o in g:o.hide_render=False
                render('03_detail_'+names[i], [g],530,'face',7)
                (folder/(names[i]+'_03_detail.png')).write_bytes((folder/('avatar_03_detail_'+names[i]+'.png')).read_bytes())
                render('plis_'+names[i],[g],400,'plis',5)
                if i==3:
                    render('03_main',[g],510,'hands',7)
                    for tag in ('face0','profil','nuque','troisquarts','dosmain','paume'):
                        render(tag,[g],384,tag,6)
                for o in g:o.hide_render=True
            for g in groups:
                for o in g:o.hide_render=False
        else:render('distance'+str(k),groups,256)
        mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
        nt=mat.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.65
        mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
        nt.links.new(w.outputs[0],mix.inputs[0]);em=nt.nodes.new('ShaderNodeEmission')
        nt.links.new(mix.outputs[0],em.inputs[0]);nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
        for group in groups:
            for o in group:o.data.materials[0]=mat
        render('LOD'+str(k),groups,378,'front',2)
        for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)

