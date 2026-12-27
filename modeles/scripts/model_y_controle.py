"""Verify the reimport, the 2025 Premium dimensions and common texture atlas."""
import bpy,numpy as np
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'livraison/suv.glb'))
obs=bpy.data.objects
for k in range(3):
    group=[o for o in obs if o.name.endswith('_LOD'+str(k))]
    assert len(group)==10
    pts=np.array([list(o.matrix_world @ v.co) for o in group for v in o.data.vertices])
    extent=np.ptp(pts,axis=0)
    print(k,'dimensions',extent,'triangles',sum(len(o.data.loop_triangles) for o in group),'ground',pts[:,2].min())
    assert np.allclose(extent,[4.79,2.129,1.624],atol=.002)
    assert abs(pts[:,2].min())<.001
    for o in group:
        assert o.parent.name==o.name.split('_LOD')[0] and o.data.uv_layers.active
        assert min(t.area for t in o.data.loop_triangles)>1e-10
for n,x,y in [('FL',1.506,.818),('FR',1.506,-.818),('RL',-1.384,.818),('RR',-1.384,-.818)]:
    assert np.allclose(obs['wheel_'+n].matrix_world.translation,[x,y,.361])
def read(path):
    img=bpy.data.images.load(str(path),check_existing=False)
    img.colorspace_settings.name='Non-Color'
    arr=np.empty((2048,2048,4),'f');img.pixels.foreach_get(arr.ravel())
    return arr[:,:,:3]
for n in ['couleur','masque','normales','ORM']:
    path='voitures_'+n+'.png'
    old=read(root/'rendus/atlas_avant_model_y'/path)
    new=read(root/'textures'/path)
    assert np.array_equal(old[:1296],new[:1296])
    assert np.array_equal(old[1296:1550,1310:1850],new[1296:1550,1310:1850])
print("Atlas 208 unchanged, dimensions and wheel pivots OK")

