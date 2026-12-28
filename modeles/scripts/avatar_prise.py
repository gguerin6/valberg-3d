from pathlib import Path
exec((Path(__file__).parent/'avatar_revue.py').read_text(encoding="utf-8-sig"))
for foldername,tag in [('rendus/lot7_reference_v2','avant'),('.','apres')]:
    bpy.ops.import_scene.gltf(filepath=str(root/foldername/'livraison'/'personnage_rando.glb'))
    r=next(o for o in s.objects if o.type=='ARMATURE')
    pt=move(r,'moto')
    hand=pt('fingers.R')
    grip=grip_center(r,pt,'.R')
    body=[o for o in s.objects if o.type=='MESH' and o.name=='corps_LOD0']
    mat=bpy.data.materials.new('Gabarit');mat.use_nodes=True
    mat.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.044,.056,.067,1)
    body.append(prop(grip+Vec((0,-.093,0)),grip+Vec((0,.093,0)),.016,mat))
    meshes=freeze(body)
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    for me in meshes:
        me.transform(Matrix.Translation((0,0,1.667))@Matrix.Rotation(.75,4,'Z')@Matrix.Translation(-grip))
    group=[obj('EssaiMain',me) for me in meshes]
    render('prise_'+tag,[group],400,'face',5)
    reset()

