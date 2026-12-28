import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
summary={}
for i,name in enumerate('barriere_bois conteneur_grand conteneur_petit colonne_tri jardiniere_bois bac_lavande tronc_creuse corbeille_bois panneau_info mat_directionnel poteau_incendie boite_lettres table_pique_nique abribus_bois'.split()):
    file=root/'livraison'/(name+'.glb')
    assert file.with_suffix('.blend').is_file()
    data=file.read_bytes()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    assert not any(doc.get(x) for x in ('animations','cameras','skins'))
    assert len(doc['materials'])==1 and len(doc['images'])==3
    fam='services' if i in (1,2,3,10,11) else 'bois'
    m=doc['materials'][0];p=m['pbrMetallicRoughness']
    for suffix,ref in [('ORM',p['metallicRoughnessTexture']),('couleur',p['baseColorTexture']),('normales',m['normalTexture']),('ORM',m['occlusionTexture'])]:
        im=doc['images'][doc['textures'][ref['index']]['source']]
        view=doc['bufferViews'][im['bufferView']]
        off=28+size+view.get('byteOffset',0)
        raw=data[off:off+view['byteLength']]
        assert raw==(root/'textures'/('mobilier_'+fam+'_'+suffix+'.png')).read_bytes(),(name,suffix,im,len(raw))
    parts=[name]+(['teinte'] if i in (1,2,3) else [])
    tris=[0]*3
    nodes=doc['nodes']
    for part in parts:
        parent=next(n for n in nodes if n['name']==part)
        kids=[nodes[j] for j in parent['children']]
        assert sorted(o['name'] for o in kids)==[part+'_LOD'+str(j) for j in range(3)]
        for o in kids:
            for pr in doc['meshes'][o['mesh']]['primitives']:
                tris[int(o['name'][-1])]+=doc['accessors'][pr['indices']]['count']//3
    print(name,tris,m.get('doubleSided',False),len(data))
    summary[name]=[tris,len(data)]
(root/'rendus'/'stats8.json').write_text(json.dumps(summary,indent=2))

