from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
for n,e in zip(('velo_route','velo_gravel','velo_ville'),(.996,1.060,1.110)):
    tools['f'](4,n,tools['VTT'],(16000,4000),entraxe=e)
    errors,warnings,report=tools['controle'](n)
    print(n,report,errors,warnings)
    assert not errors
    p=root/'livraison'/n
    assert p.with_suffix('.blend').exists()
    data=p.with_suffix('.glb').read_bytes()
    length=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+length])
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    for child,parent in [('Wheel_Front','Fork'),('Pedal_L','Crank'),('Pedal_R','Crank')]:
        assert nodes.index(obj[child]) in obj[parent]['children']
    assert len(doc['materials'])==1 and len(doc['meshes'])==14
    assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
    for img in doc['images']:
        v=doc['bufferViews'][img['bufferView']]
        j=28+length+v.get('byteOffset',0)
        assert any(data[j:j+v['byteLength']]==f.read_bytes() for f in (root/'textures').glob('lot4_*.png'))
    print('ACCEPTÉ',n,len(data),'octets')

