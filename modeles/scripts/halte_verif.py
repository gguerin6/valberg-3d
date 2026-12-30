from pathlib import Path
import runpy,struct,json
root=Path(__file__).resolve().parents[1]
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
for i,name in enumerate('arceau_velo pompe_velo atelier_velo fontaine_gourde bain_soleil jumelles_panorama'.split()):
    parts=[name]+{1:['piston'],5:['azimut','optique']}.get(i,[])
    budgets=[(800,350,170),(1400,750,250),(1500,850,140),(1200,650,310),(1800,750,430),(2300,1250,520)][i]
    dims=[(.98,.175,.85),(.50,.32,1.01),(.46,.66,1.35),(.37,.65,1.35),(1.84,.75,1.15),(.51,.455,1.6)][i]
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
            if part in ('piston','azimut','optique'):assert abs(t[1]-dict(piston=.74,azimut=1.253,optique=.249)[part])<.0001
        assert tris<=limit
    for img in doc['images']:
        v=doc['bufferViews'][img['bufferView']]
        j=28+length+v.get('byteOffset',0)
        assert any(data[j:j+v['byteLength']]==f.read_bytes() for title in ('front_neige',) for f in (root/'textures').glob(title+'_*.png'))
    print('ACCEPTÉ',name,len(data),'octets')



