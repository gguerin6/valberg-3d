import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
def measure(file):
    buf=file.read_bytes()
    g=json.loads(buf[20:20+struct.unpack_from('<I',buf,12)[0]])
    levels=[]
    for i in range(3):
        pp=[p for node in g['nodes'] if node.get('name','').endswith('LOD'+str(i)) and 'mesh' in node for p in g['meshes'][node['mesh']]['primitives']]
        assert pp
        def count(a):return g['accessors'][a]['count']
        levels.append([sum(count(p['indices'])//3 for p in pp),sum(count(p['attributes']['POSITION']) for p in pp),len(pp)])
    return dict(octets=len(buf),images=sum(g['bufferViews'][im['bufferView']]['byteLength'] for im in g['images']),lod=levels)
data={}
for n in ('ski','moto','cross','rando'):
    name='personnage_'+n+'.glb'
    data[n]=[measure(d/'livraison'/name) for d in [root/'rendus'/'lot7_reference_v2',root]]
    print(n,*data[n])
for i in range(2):
    vals=[r[i] for r in data.values()]
    print('total',sum(r['octets'] for r in vals),[list(map(sum,zip(*(r['lod'][k] for r in vals)))) for k in range(3)])
(root/'rendus'/'lot7_cout.json').write_text(json.dumps(data,indent=2))

import numpy as np
def verify_skin(file):
    buf=file.read_bytes()
    end=20+struct.unpack_from('<I',buf,12)[0]
    g=json.loads(buf[20:end])
    def read(a):
        ac=g['accessors'][a]
        view=g['bufferViews'][ac['bufferView']]
        n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[ac['type']]
        t=np.dtype({5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[ac['componentType']])
        offset=end+8+ac.get('byteOffset',0)+view.get('byteOffset',0)
        return np.ndarray((ac['count'],n),t,buf,offset,(view.get('byteStride',n*t.itemsize),t.itemsize))
    skin=g['skins'][0]
    for me in g['meshes']:
        for p in me['primitives']:
            a={k:read(v) for k,v in p['attributes'].items()}
            assert all(np.isfinite(v).all() for v in a.values())
            assert np.max(a['JOINTS_0'])<21
            assert np.allclose(a['WEIGHTS_0'].sum(axis=1),1,atol=.00001)
            assert np.min(a['WEIGHTS_0'])>=0
            assert np.max(read(p['indices']))<len(a['POSITION'])
    return [g['nodes'][ix]['name'] for ix in skin['joints']],read(skin['inverseBindMatrices']).tobytes()
for n in data:
    name='personnage_'+n+'.glb'
    assert verify_skin(root/'livraison'/name)==verify_skin(root/'rendus'/'lot7_reference_v2'/'livraison'/name)
    print(n,'poids normalisés et squelette inchangé')

