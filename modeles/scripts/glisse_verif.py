import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
for n in ('skis','snowboard','baton','luge','vtt'):
    path=root/'livraison'/(n+'.glb')
    data=path.read_bytes()
    end=20+struct.unpack_from('<I',data,12)[0]
    meta=json.loads(data[20:end])
    assert len(meta['materials'])==1 and len(meta['images'])==3
    assert not any(meta.get(k) for k in ('animations','cameras','lights'))
    for im in meta['images']:
        v=meta['bufferViews'][im['bufferView']]
        off=end+8+v.get('byteOffset',0)
        png=data[off:off+v['byteLength']]
        assert struct.unpack_from('>II',png,16)==(2048,2048)
        assert png==(root/'textures'/(im['name']+'.png')).read_bytes()
    print(n, 'OK')

