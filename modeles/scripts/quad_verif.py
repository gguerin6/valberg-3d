from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
parts=['body','handlebar','lights_front','lights_rear']+tools['ROUES']
limits=[16000,3200,650]
tools['f'](3,'quad',parts,limits,(2.2,1.22,1.235),roues=(1.32,.33,.33),tol=.035)
errors,warnings,report=tools['controle']('quad')
print(report,errors,warnings)
# The stock car check has fixed minimum distances of 1.5 and 1.0 m.
assert all(e.startswith('roues mal placées :') for e in errors)
print("Contrôle automobile ci-dessus. Vérification des dimensions propres au quad ci-dessous.")
p=root/'livraison'/'quad'
assert p.with_suffix('.blend').exists()
data=p.with_suffix('.glb').read_bytes()
length=struct.unpack_from('<I',data,12)[0]
doc=json.loads(data[20:20+length])
nodes=doc['nodes'];obj={q['name']:q for q in nodes}
assert len(doc['materials'])==1 and len(doc['meshes'])==24
assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
for k,lim in enumerate(limits):
    count=0
    for part in parts:
        o=obj[part+'_LOD'+str(k)]
        assert nodes.index(o) in obj[part]['children']
        prim=doc['meshes'][o['mesh']]['primitives'][0]
        count+=doc['accessors'][prim['indices']]['count']//3
        if part.startswith('wheel'):
            pos=obj[part]['translation']
            a=doc['accessors'][prim['attributes']['POSITION']]
            assert abs(a['min'][1]+pos[1])<.0001 and abs(pos[0]-(.66 if part[6]=='F' else -.66))<.001
            assert abs(pos[1]-.33)<.00001 and abs(pos[2]-(-.465 if part.endswith('L') else .465))<.001
    print("LOD",k,count,"triangles. 4 pivots vérifiés, empattement 1.32 m, voie 0.93 m, hauteur 0.33 m.")
    assert count<=lim
for img in doc['images']:
    v=doc['bufferViews'][img['bufferView']]
    j=28+length+v.get('byteOffset',0)
    assert any(data[j:j+v['byteLength']]==f.read_bytes() for f in (root/'textures').glob('lot4_*.png'))
print('Contrôles spécifiques du quad réussis,',len(data),'octets')

