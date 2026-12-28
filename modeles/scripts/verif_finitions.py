import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
def inspect(path):
    data=path.read_bytes()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    counts=[0]*3
    for node in doc['nodes']:
        if 'mesh' not in node:continue
        mesh=doc['meshes'][node['mesh']]
        counts[int(node['name'][-1])]+=len(mesh['primitives'])
        if 'muret' in node['name']:
            p=mesh['primitives'][0];a=doc['accessors'][p['attributes']['POSITION']]
            v=doc['bufferViews'][a['bufferView']]
            pts=[struct.unpack_from('<fff',data,28+size+v.get('byteOffset',0)+a.get('byteOffset',0)+i*v.get('byteStride',12)) for i in range(a['count'])]
            ends=[{(round(x,5),round(y,5)) for x,y,z in pts if abs(z-side)<.00001} for side in (-.5,.5)]
            assert ends[0]==ends[1] and ends[0]=={(-x,y) for x,y in ends[0]}
    return counts,len(doc['materials']),len(doc['images']),len(data)
for name in ['moto_cross','moto_trial','muret_pierre']:
    before,after=[inspect(folder/(name+'.glb')) for folder in (root/'rendus'/'avant_finition',root/'livraison')]
    assert before[:3]==after[:3]
    print(name,before,after)

