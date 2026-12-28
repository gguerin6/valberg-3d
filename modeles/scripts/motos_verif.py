from pathlib import Path
exec((Path(__file__).parent/'motos_geo.py').read_text(encoding='utf-8-sig'))
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
for i,name in enumerate(names):
    path=root/'livraison'/(name+'.glb')
    if not path.exists():continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(path),merge_vertices=True)
    bpy.context.view_layer.update();settings(i)
    for j,key in enumerate(parts):
        part=bpy.data.objects[key]
        assert not j or part.parent.name==parts[parent[j]]
        assert (part.matrix_world.translation-pivots[j]).length<.0001
    for k in range(3):
        for part in parts:
            ob=bpy.data.objects[part+'_LOD'+str(k)]
            assert ob.parent.name==part
            vertices=[ob.matrix_world@v.co for v in ob.data.vertices]
            if part.startswith('Wheel'):assert abs(min(x.z for x in vertices))<.0002
            if k==0:
                targets=[]
                if part=='Steering':
                    targets=[Vec((grip.x+.0175,s*grip.y+t*.064,grip.z)) for s in (-1,1) for t in (-1,1)]
                if part=='Chassis':
                    targets=[Vec((peg.x+.025+.0025,s*peg.y,peg.z)) for s in (-1,1)]+[gear+.003*Y+rg*ray(tau/(4*(13 if T else 14)))]
                if part=='Wheel_Rear':targets=[rear+(cl+.003)*Y+rr*ray(tau/(4*(44 if T else 48)))]
                for a in targets:
                    err=min((x-a).length for x in vertices)
                    print(name,part,tuple(round(q,4) for q in a),round(1000*err,3),'mm')
                    assert err<.01
            tree=BVHTree.FromPolygons(vertices,[p.vertices[:] for p in ob.data.polygons])
            d=(gear-rear-Y*cl).normalized()
            for sign in (-1,1):
                u=(rr-rg)/(gear-rear-Y*cl).length
                n=d*u+Vec((-d.z,0,d.x))*sign*sqrt(1-u*u)
                a=rear+Y*cl+n*rr;b=gear+n*rg;direction=(b-a).normalized()
                for dy in [0,-.004,.004]:
                    for dz in [0,.003,-.003]:
                        if part=='Wheel_Rear' and dz<0:continue
                        hit=tree.ray_cast(a+direction*.014+dy*Y+n*dz,direction,(b-a).length-.028)[0]
                        if hit:print('CONTACT',name,k,part,sign,dy,dz,hit)
    print('VERIFIED',name)

