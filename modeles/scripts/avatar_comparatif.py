from pathlib import Path
exec((Path(__file__).parent/'avatar_revue.py').read_text(encoding='utf-8-sig'))
for i,name in enumerate(names):
    bpy.ops.import_scene.gltf(filepath=str(folder/'lot7_avant_reprise'/'livraison'/(name+'.glb')))
    meshes=freeze([o for o in s.objects if o.type=='MESH' and o.name.endswith('LOD0')])
    for o in list(s.objects):bpy.data.objects.remove(o,do_unlink=True)
    g=[obj('Archive',me) for me in meshes]
    render('avant_plis_'+name,[g],400,'plis',5)
    if i==3:
        for tag in ('face0','profil','troisquarts','dosmain','paume'):
            render('avant_'+tag,[g],384,tag,6)
    reset()
