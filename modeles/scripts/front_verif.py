from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
for i,name in enumerate(["portillon_forfait","barriere_file","ratelier_ski","borne_forfait","piquet_slalom","depart_chrono","arche_arrivee"]):
    parts=[name]+{0:['arm_L','arm_R'],5:['wand']}.get(i,[])
    budgets=[(1800,680,220),(1100,500,130),(2900,900,210),(1250,250,100),(500,170,60),(1200,480,130),(2600,600,350)][i]
    dims=[(.902,1.313,1.459),(2,.468,1.061),(.962,2.396,1.298),(.71,.799,1.946),(.66,None,1.806),(.316,1.645,1.214),(7.534,1.2,4.656)][i]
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
            if part==name:assert t==[0,0,0]
            if part.startswith('arm_'):assert abs(t[1]-.785)<.0001 and abs(t[2]-(-.393 if part=='arm_L' else .393))<.0001
            if part=='wand':assert abs(t[1]-.84)<.0001 and abs(t[2]+.665)<.0001
        assert tris<=limit
    for img in doc['images']:
        v=doc['bufferViews'][img['bufferView']]
        j=28+length+v.get('byteOffset',0)
        assert any(data[j:j+v['byteLength']]==f.read_bytes() for title in ('front_neige',) for f in (root/'textures').glob(title+'_*.png'))
    print('ACCEPTÉ',name,len(data),'octets')

