from pathlib import Path
import struct,json,zipfile
root=Path(__file__).resolve().parents[1]
names='teleski_pylone teleski_motrice teleski_retour teleski_perche lampadaire_crosse lampadaire_droit lampadaire_plat lampadaire_ancien lampadaire_bras lampadaire_lyre glissiere_rondins cloture_lisses cloture_rondins cloture_barreaux cloture_palines palissade_planches grillage_vert mur_alveoles bloc_1 bloc_2 bloc_3 bloc_4'.split()
size=0
with zipfile.ZipFile(root/'lot13_glb.zip','w',zipfile.ZIP_DEFLATED) as z:
 for i,n in enumerate(names):
    p=root/'livraison'/(n+'.glb')
    assert p.with_suffix('.blend').exists()
    data=p.read_bytes()
    size+=len(data)
    l=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+l])
    assert len(doc['materials'])==1 and len(doc['images'])==3
    if i==16:assert doc['materials'][0].get('doubleSided') and doc['materials'][0]['alphaMode']=='MASK'
    tag='metal13' if i<10 or i==16 else 'bois13' if i<16 else 'pierre13'
    for im in doc['images']:
        v=doc['bufferViews'][im['bufferView']];a=28+l+v.get('byteOffset',0)
        if not any(t.read_bytes()==data[a:a+v['byteLength']] for t in (root/'textures').glob(tag+'_*.png')):print(n,im['name'])
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    if i==3:
        for a,b in [('pince','tube'),('tube','tige')]:assert nodes.index(obj[b]) in obj[a]['children']
    if i in (1,2):assert abs(obj['bullwheel']['translation'][1]-4.6)<1e-5
    for tag in ('01_volumes','02_detail','03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2'):assert (root/'rendus'/(n+'_'+tag+'.png')).exists()
    z.write(p,p.name)
print('Total',size)

