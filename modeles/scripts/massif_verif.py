from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
for i,name in enumerate(['motoneige','tracteur_chargeur','tracteur_alpin']):
    parts=['body','lights_front','lights_rear']
    options={}
    if not i:parts+=['ski_L','ski_R','track','glass','handlebar']
    else:
        parts+=tools['ROUES']+['beacon']
        options['roues']=(2.48,.564,.805) if i==1 else (1.764,.51,.51)
        if i==1:parts+=['loader_arm','bucket','glass']
    budgets=[(16000,2800,600),(12000,2400,500),(11000,2200,550)][i]
    dims=[(3.274,1.14,1.391),(5.924,2.355,3.062),(3.438,1.791,2.229)][i]
    tools['f'](11,name,parts,budgets,dims,mats=3-i,tol=.04,**options)
    errors,warnings,report=tools['controle'](name)
    print(name,report,errors,warnings)
    assert not errors
    path=root/'livraison'/name
    assert path.with_suffix('.blend').exists()
    data=path.with_suffix('.glb').read_bytes()
    length=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+length])
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    assert len(doc['materials'])==3-i and len(doc['meshes'])==3*len(parts)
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
            if part.startswith(('ski_','wheel_')) or part=='track':
                assert abs(a['min'][1]+t[1])<.0001,(part,a['min'],t)
            if part.startswith('wheel_'):
                wb,r1,r2=options['roues']
                assert abs(t[0]-(wb/2 if part[6]=='F' else -wb/2))<.0001
                assert (t[2]<0)==part.endswith('L')
                assert abs(t[1]-(r1 if part[6]=='F' else r2))<.0001
            if part.startswith('ski_'):assert abs(abs(t[2])-.48)<.00001
            if part=='bucket':
                assert nodes.index(obj['bucket']) in obj['loader_arm']['children']
                assert abs(a['min'][1]+t[1]+obj['loader_arm']['translation'][1])<.001
        assert tris<=limit
    for img in doc['images']:
        v=doc['bufferViews'][img['bufferView']]
        j=28+length+v.get('byteOffset',0)
        assert any(data[j:j+v['byteLength']]==f.read_bytes() for title in ('service','chenille') for f in (root/'textures').glob(title+'_*.png'))
    print('ACCEPTÉ',name,len(data),'octets')

