import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
for n in 'epicea_8 epicea_18 epicea_28 meleze_8 meleze_18 meleze_28 epicea_mort'.split():
    data=(root/'livraison'/(n+'.glb')).read_bytes()
    end=20+struct.unpack_from('<I',data,12)[0]
    meta=json.loads(data[20:end])
    assert len(meta['materials'])==1 and len(meta['images'])==3
    mat=meta['materials'][0]
    assert mat['alphaMode']=='MASK' and mat['doubleSided']
    assert not any(meta.get(k) for k in ('animations','cameras','lights'))
    assert {im['name'] for im in meta['images']}=={'arbres_ete','arbres_normales','arbres_ORM'}
    for im in meta['images']:
        v=meta['bufferViews'][im['bufferView']]
        off=end+8+v.get('byteOffset',0)
        png=data[off:off+v['byteLength']]
        assert struct.unpack_from('>II',png,16)==(2048,2048)
        assert png==(root/'textures'/(im['name']+'.png')).read_bytes()
    assert len(meta['meshes'])==4
    for m in meta['meshes']:
        for p in m['primitives']:
            assert 'NORMAL' in p['attributes'] and 'TEXCOORD_0' in p['attributes']
    print(n, 'OK')
for season in ['ete','automne','hiver']:
    png=(root/'textures'/('arbres_'+season+'.png')).read_bytes()
    assert struct.unpack_from('>II',png,16)==(2048,2048) and png[25]==6
    print(season,'2048 RGBA')

