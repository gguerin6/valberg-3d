import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
common=None
for sport in ('ski','moto','cross','rando'):
    n='personnage_'+sport
    data=(root/'livraison'/(n+'.glb')).read_bytes()
    end=20+struct.unpack_from('<I',data,12)[0]
    meta=json.loads(data[20:end])
    assert len(meta['materials'])==1 and len(meta['images'])==3
    assert len(meta['skins'])==1 and not meta.get('animations')
    nodes=meta['nodes'];skin=meta['skins'][0]
    assert len(skin['joints'])==21
    joints=[nodes[j] for j in skin['joints']]
    a=meta['accessors'][skin['inverseBindMatrices']]
    v=meta['bufferViews'][a['bufferView']]
    offset=end+8+v.get('byteOffset',0)+a.get('byteOffset',0)
    current=[(j['name'],data[offset+i*64:offset+(i+1)*64]) for i,j in enumerate(joints)]
    if not common:common=current
    assert common==current
    for node in nodes:
        if 'mesh' in node:
            assert node['skin']==0
            for p in meta['meshes'][node['mesh']]['primitives']:
                assert all(k in p['attributes'] for k in ('TANGENT','JOINTS_0','WEIGHTS_0','NORMAL','TEXCOORD_0'))
                assert 'WEIGHTS_1' not in p['attributes']
    for im in meta['images']:
        v=meta['bufferViews'][im['bufferView']]
        off=end+8+v.get('byteOffset',0);png=data[off:off+v['byteLength']]
        assert struct.unpack_from('>II',png,16)==(2048,2048)
        assert png==(root/'textures'/(im['name']+'.png')).read_bytes()
    assert struct.unpack_from('>II',(root/'textures'/(n+'_masque.png')).read_bytes(),16)==(2048,2048)
    print(n, 'OK')

