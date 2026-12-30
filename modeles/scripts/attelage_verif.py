from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
for i,name in enumerate(['traineau_secours','remorque_quad','benne_agricole']):
    parts=[['body','cover'],['body','lights_rear','tailgate','wheel_L','wheel_R'],['body','lights_rear','bed','tailgate','wheel_axle2_L','wheel_axle2_R','wheel_axle1_L','wheel_axle1_R']][i]
    budgets=[(4500,1600,370),(7500,1800,450),(12000,2100,520)][i]
    dims=[(3.34,.953,.874),(2.685,1.572,1.136),(4.849,2.2,1.947)][i]
    tools['f'](11,name,parts,budgets,dims,mats=1,tol=.05)
    errors,warnings,report=tools['controle'](name)
    print(name,report,errors,warnings)
    assert not errors
    path=root/'livraison'/name
    assert path.with_suffix('.blend').exists()
    data=path.with_suffix('.glb').read_bytes()
    length=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+length])
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    assert len(doc['materials'])==1 and len(doc['meshes'])==3*len(parts)
    assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
    for k,limit in enumerate(budgets):
        tris=0
        for part in parts:
            o=obj[part+'_LOD'+str(k)]
            assert nodes.index(o) in obj[part]['children']
            prim=doc['meshes'][o['mesh']]['primitives'][0]
            tris+=doc['accessors'][prim['indices']]['count']//3
            a=doc['accessors'][prim['attributes']['POSITION']]
            t=obj[part].get('translation',[0,0,0])
            if part.startswith('wheel_'):
                assert abs(a['min'][1]+t[1])<.0001
                assert (t[2]<0)==part.endswith('L')
                assert abs(t[1]-(.288 if i==1 else .452))<.0001
                assert abs(t[0]-(-1.873 if i==1 else -3.654 if 'axle2' in part else -2.636))<.0001
            if part=='tailgate' and i==2:
                assert nodes.index(o) in obj['tailgate']['children']
                assert nodes.index(obj['tailgate']) in obj['bed']['children']
        assert tris<=limit
    for img in doc['images']:
        v=doc['bufferViews'][img['bufferView']]
        j=28+length+v.get('byteOffset',0)
        assert any(data[j:j+v['byteLength']]==f.read_bytes() for title in ('service','chenille') for f in (root/'textures').glob(title+'_*.png'))
    print('ACCEPTÉ',name,len(data),'octets')

