import bpy
from pathlib import Path
for name in ['moto_cross','moto_trial']:
    file=str(Path(__file__).resolve().parents[1]/'livraison'/(name+'.blend'))
    bpy.ops.wm.open_mainfile(filepath=file)
    bpy.context.preferences.filepaths.save_version=0
    used={o.active_material for o in bpy.context.scene.objects if o.type=='MESH'}
    assert len(used)==1
    for m in list(bpy.data.materials):
        if m not in used and m.name.startswith(name):bpy.data.materials.remove(m)
    bpy.data.orphans_purge(do_recursive=True)
    mat=next(iter(used))
    images=[n.image for n in mat.node_tree.nodes if n.type=='TEX_IMAGE']
    assert len(images)==3 and all(i.packed_file for i in images)
    mat.name=name
    for im in images:im.name=Path(im.filepath).stem
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            space=area.spaces.active
            space.region_3d.view_distance=3.0
            space.region_3d.view_location=(0,0,.57)
            space.overlay.show_extras=False
            space.shading.color_type='TEXTURE'
    bpy.ops.wm.save_as_mainfile(filepath=file,compress=True)

