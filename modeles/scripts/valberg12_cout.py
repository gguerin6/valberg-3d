from pathlib import Path
import json,struct,hashlib
root=Path(__file__).resolve().parents[1]
names='devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.split()
for folder in [root/'rendus'/'avant12b',root/'livraison']:
    print(folder.name)
    counts=[0]*3
    vertices=[0]*3
    images=set()
    size=0
    for i,name in enumerate(names):
        data=(folder/(name+'.glb')).read_bytes()
        size+=len(data)
        n=struct.unpack_from('<I',data,12)[0]
        doc=json.loads(data[20:20+n])
        assert len(doc['materials'])==1 and len(doc['images'])==3
        for image in doc['images']:
            v=doc['bufferViews'][image['bufferView']]
            start=28+n+v.get('byteOffset',0)
            img=data[start:start+v['byteLength']]
            assert struct.unpack_from('>II',img,16)==(2048,2048)
            images.add(hashlib.sha256(img).digest())
        for node in doc['nodes']:
            if 'mesh' in node:
                k=int(node['name'][-1])
                for p in doc['meshes'][node['mesh']]['primitives']:
                    counts[k]+=doc['accessors'][p['indices']]['count']//3
                    vertices[k]+=doc['accessors'][p['attributes']['POSITION']]['count']
    print('triangles',counts,'sommets GLB',vertices,'octets GLB',size,'images distinctes',len(images))
    assert len(images)==6
    refs=folder if folder.name=='avant12b' else root/'textures'
    assert images=={hashlib.sha256(a.read_bytes()).digest() for a in refs.glob('*12_*.png') if a.name.startswith(('facade12','mobilier12')) and 'masque' not in a.name}

