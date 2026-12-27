import bpy,bmesh,numpy as np,math,json,struct
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(root/'rendus'/'banc_etape2.blend'))
s=bpy.context.scene
o=bpy.data.objects['banc_LOD0']
m=o.data
mat=m.materials[0]
lods=[o]
N=2048
V,F,U=[],[],[]
def face(ids,coords):
    F.append(ids);U.extend(coords)
def finish(k):
    name='banc_LOD'+str(k)
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(V,[],F);mesh.update()
    mesh.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(U,dtype='f')/N).ravel())
    mesh.materials.append(mat)
    obj=bpy.data.objects.new(name,mesh)
    s.collection.objects.link(obj)
    obj.parent=o.parent
    lods.append(obj)
    V.clear();F.clear();U.clear()
    bpy.context.view_layer.update()
# Match each retained edge with its location on the baked perimeter.
src=m.uv_layers.active.data
def uv(poly,j):return tuple(src[m.polygons[poly].loop_start+j].uv*N)
a=b=0
for k in range(10):
    n=12 if k<8 else 29
    ids=[0,2,3,5,6,8,9,11] if k<8 else [0,1,4,5,6,7,9,10,12,13,14,15,16,17,18,19,20,21,22,23,25,26,27]
    size=len(ids)
    base=len(V)
    for t in range(2):
        for j in ids:
            x,y,z=m.vertices[a+n*(1+t)+j].co
            V.append((x, (.9 if k<8 else .026)*(1-2*t)+(0 if k<8 else [-.675,.675][k-8]),z))
    for l,j in enumerate(ids):
        r=(l+1)%size
        last=(ids[r]-1)%n
        face([base+l,base+r,base+r+size,base+l+size],[uv(b+j,0),uv(b+last,1),uv(b+2*n+last,2),uv(b+2*n+j,3)])
    for t in range(2):
        order=list(range(size)) if t else list(reversed(range(size)))
        face([base+t*size+i for i in order],[uv(b+3*n+t,ids[i] if t else n-1-ids[i]) for i in order])
    a+=4*n;b+=3*n+2
finish(1)
# Compact distant views of the slats, with the original baked grain and fasteners.
for node in mat.node_tree.nodes:
    if node.type!='TEX_IMAGE':continue
    im=node.image
    data=np.empty((N,N,4),'f');im.pixels.foreach_get(data.ravel())
    for back in [0,1]:
        count=3 if back else 5
        for side in [0,1]:
            rows=[]
            for j in range(count):
                k=5+j if back else 4-j
                x=35+k%3*675;y=9+k//3*116
                lo,hi=([(59,95),(12,47)] if back else [(2,31),(44,73)])[side]
                strip=data[y+lo:y+hi,x:x+594].copy()
                if side:strip=strip[::-1]
                if j:
                    gap=(rows[-1][-1:]+strip[:1])/2
                    if im.name.endswith('couleur'):gap[:,:,:3]*=.42
                    if im.name.endswith('ORM'):gap[:,:,0]=.58
                    rows.append(np.repeat(gap,4,axis=0))
                rows.append(strip)
            block=np.concatenate(rows)
            H=36 if back else 49
            edges=np.linspace(0,len(block),H+1).round().astype(int)
            patch=np.stack([block[l:r].mean(0) for l,r in zip(edges,edges[1:])])[:,np.linspace(0,593,180).round().astype(int)]
            x=910+side*210+back*420;y=464
            data[y-7:y+H+7,x-7:x+187]=np.pad(patch,((7,7),(7,7),(0,0)),mode='edge')
    data[460:500,220:290]=np.tile(data[366:376,14:28],(4,5,1))
    data[452:552,20:140]=np.tile(data[415:420,30:150],(20,1,1))
    im.unpack(method='REMOVE')
    im.filepath_raw=str(root/'textures'/(im.name+'.png'))
    im.pixels.foreach_set(data.ravel());im.update();im.save();im.pack()
def rect(x,y,w,h):return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
# U runs from +Y to -Y. V goes towards the back of the seat or up the backrest.
for rear in [0,1]:
    def plank(z):return -.211-.21*(z-.45)
    p=[(.298,.45),(-.192,.45),(-.192,.408),(.298,.408)] if not rear else [(plank(.532)+.019,.532),(plank(.89)+.019,.89),(plank(.89)-.019,.89),(plank(.532)-.019,.532)]
    a=len(V)
    for y in [.9,-.9]:V.extend([(x+.027,y,z) for x,z in p])
    for j in range(4):
        r=(j+1)%4
        if j%2==0:
            coords=rect(910+420*rear+210*(j//2),464,180,36 if rear else 49)
            if j==2:coords=coords[::-1]
        else:
            coords=rect(35,42 if j==1 else 84,594,9)
        face([a+r,a+r+4,a+j+4,a+j],coords[::-1])
    for t in [0,1]:
        ids=[0,1,2,3] if t else [3,2,1,0]
        face([a+4*t+i for i in ids],rect(227,468,49 if not rear else 36,4))
# Tapered closed supports. The front ridge of each rear upright meets the seat.
def leg(y,rear):
    a=len(V)
    if rear:
        pts=[(-.292,y-.032,0),(-.215,y,0),(-.292,y+.032,0),(-.352,y-.031,.838),(-.31274,y,.844),(-.352,y+.031,.838),(-.192,y,.408)]
    else:
        pts=[(.195,y-.032,0),(.257,y,0),(.195,y+.032,0),(.114,y-.035,.408),(.185,y,.408),(.114,y+.035,.408)]
    V.extend([(x+.027,t,z) for x,t,z in pts])
    def metal(ids):
        points=[Vector(V[a+i]) for i in ids]
        axis=(points[1]-points[0]).normalized()
        cross=axis.cross(points[-1]-points[0]).normalized().cross(axis)
        coords=np.array([[(v-points[0]).dot(axis),(v-points[0]).dot(cross)] for v in points])
        coords-=coords.min(0)
        coords=coords*96+[30,459]
        face([a+i for i in ids],coords)
    metal([2,1,0]);metal([3,4,5]);metal([2,0,3,5])
    if rear:
        for tri in [[0,1,6],[0,6,3],[3,6,4],[1,2,6],[2,5,6],[5,4,6]]:metal(tri)
    else:metal([0,1,4,3]);metal([1,2,5,4])
for y in [-.675,.675]:
    leg(y,True);leg(y,False)
finish(2)
for i,obj in enumerate(lods):
    mesh=obj.data
    bm=bmesh.new();bm.from_mesh(mesh)
    print(obj.name,len(mesh.loop_triangles),list(obj.dimensions),bm.calc_volume(signed=True))
    assert len(mesh.loop_triangles)<=[1500,400,60][i]
    assert all(e.is_contiguous and e.is_manifold for e in bm.edges) and bm.calc_volume(signed=True)>0
    assert min(t.area for t in mesh.loop_triangles)>1e-9
    assert not bmesh.ops.find_doubles(bm,verts=list(bm.verts),dist=1e-6)['targetmap']
    assert abs(obj.dimensions.y-1.8)<1e-6 and abs(max(v.co.z for v in mesh.vertices if v.co.x>0)-.45)<1e-6
    bm.free()
bpy.context.preferences.filepaths.save_version=0
dest=root/'livraison'/'banc'
for obj in lods[1:]:obj.hide_set(True);obj.hide_render=True
bpy.ops.wm.save_as_mainfile(filepath=str(dest.with_suffix('.blend')))
for obj in lods:obj.hide_set(False);obj.hide_render=False
for obj in lods:
    bpy.context.view_layer.objects.active=obj
    mod=obj.modifiers.new('Triangulation','TRIANGULATE')
    mod.keep_custom_normals=True
    bpy.ops.object.modifier_apply(modifier=mod.name)
glb=dest.with_suffix('.glb')
bpy.ops.export_scene.gltf(filepath=str(glb),export_format='GLB',export_yup=True,export_animations=False,export_cameras=False,export_lights=False,export_tangents=True,export_image_format='AUTO')
raw=glb.read_bytes()
doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
print(doc['materials'],[i['name'] for i in doc['images']])
assert len(doc['images'])==3 and all(i['mimeType']=='image/png' for i in doc['images'])
assert len(doc['materials'])==1 and doc['materials'][0]['occlusionTexture']['index']==doc['materials'][0]['pbrMetallicRoughness']['metallicRoughnessTexture']['index']


assert all('TANGENT' in p['attributes'] for mesh in doc['meshes'] for p in mesh['primitives'])

