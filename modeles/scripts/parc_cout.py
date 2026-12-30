import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
for base in [root/'rendus/parc_avant',root/'livraison']:
    nt=[0]*3;nv=[0]*3;nb=0;calls=[0]*3
    for name in ['tout_terrain','pickup_double','coupe_sport']:
        data=(base/(name+'.glb')).read_bytes();nb+=len(data)
        doc=json.loads(data[20:20+struct.unpack_from('<I',data,12)[0]])
        assert len(doc['materials'])==2 and len(doc['images'])==3
        for node in doc['nodes']:
            if 'mesh' in node:
                i=int(node['name'][-1])
                for p in doc['meshes'][node['mesh']]['primitives']:
                    nt[i]+=doc['accessors'][p['indices']]['count']//3
                    nv[i]+=doc['accessors'][p['attributes']['POSITION']]['count']
                    calls[i]+=1
    print(base.name,'triangles',nt,'sommets',nv,'primitives',calls,'octets GLB',nb)

