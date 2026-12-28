from pathlib import Path
import struct,json,math
root=Path(__file__).resolve().parents[1]
names='devanture_alu devanture_bois porte_commerce store_banne store_bras volet_z balcon_lisses balcon_planches poteau_bois jambe_force arcade_pierre panneau_rando panneau_toit panneau_poteau panneau_directions panneau_cadre borne_toit totem_bois totem_brun bac_pierre fontaine_auge table_planches banc_rondins banc_rustique corbeille_verte conteneur_textile abri_tri sanitaires cadre_photo ecran_acier'.split()
limits=[(800,200,24),(1200,280,30),(900,220,24),(300,80,12),(250,60,12),(500,130,16),(400,100,16),(600,150,16),(200,50,12),(400,100,16),(2500,600,70),(1200,280,30),(1200,280,30),(500,120,16),(1200,280,30),(800,200,24),(1000,240,30),(900,220,24),(900,220,24),(1800,420,40),(2500,600,60),(1000,240,30),(700,170,20),(900,220,24),(900,220,30),(1200,280,30),(1500,350,40),(4000,900,100),(1000,240,30),(500,120,16)]
for i,n in enumerate(names):
    path=root/'livraison'/(n+'.glb')
    if not path.is_file():continue
    data=path.read_bytes();assert path.with_suffix('.blend').is_file()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    assert len(doc['materials'])==1 and len(doc['images'])==3
    fam='facade12' if i<11 else 'mobilier12'
    mat=doc['materials'][0];p=mat['pbrMetallicRoughness']
    for k,ref in [('couleur',p['baseColorTexture']),('normales',mat['normalTexture']),('ORM',p['metallicRoughnessTexture'])]:
        im=doc['images'][doc['textures'][ref['index']]['source']]
        v=doc['bufferViews'][im['bufferView']];begin=28+size+v.get('byteOffset',0)
        img=data[begin:begin+v['byteLength']]
        assert img==(root/'textures'/(fam+'_'+k+'.png')).read_bytes(),(n,k)
    def values(ix,fmt):
        a=doc['accessors'][ix];v=doc['bufferViews'][a['bufferView']]
        off=28+size+v.get('byteOffset',0)+a.get('byteOffset',0)
        return [struct.unpack_from(fmt,data,off+j*v.get('byteStride',struct.calcsize(fmt))) for j in range(a['count'])]
    tris=[]
    for k in range(3):
        q=obj[n+'_LOD'+str(k)];assert nodes.index(q) in obj[n]['children']
        pr=doc['meshes'][q['mesh']]['primitives'][0]
        pts=[(x,-y,z) for x,z,y in values(pr['attributes']['POSITION'],'<fff')]
        ids=[t[0] for t in values(pr['indices'],{5123:'<H',5125:'<I',5121:'<B'}[doc['accessors'][pr['indices']]['componentType']])]
        tris.append(len(ids)//3)
        if i<11:assert abs(min(v[0] for v in pts))<1e-5
        if i in (3,4):assert abs(max(v[2] for v in pts))<1e-5
        if i in (3,6,7,8):
            axis=2 if i==8 else 1
            ends=[{tuple(round(v[a],4) for a in range(3) if a!=axis) for v in pts if abs(v[axis]-u)<1e-5} for u in ((0,1) if i==8 else (-.5,.5))]
            if ends[0]!=ends[1]:print('Raccord à inspecter',n,k)
        if i in (0,1,2,10,28):
            for y,z in [[(-.55,1.52),(.55,1.52)],[(-.74,1.45),(0,1.45),(.74,1.45)],[(-.35,1.4),(.35,1.4)]] [i] if i<3 else ([(0,1.3),(0,2.393),(.988,.585)] if i==10 else [(0,2.3)]):
                for j in range(0,len(ids),3):
                    a,b,c=[pts[l] for l in ids[j:j+3]]
                    d=[(u[1]-y)*(v[2]-z)-(u[2]-z)*(v[1]-y) for u,v in [(a,b),(b,c),(c,a)]]
                    assert not ((min(d)>-1e-8 or max(d)<1e-8) and abs(sum(d))>1e-8),(n,k,y,z)
    print(n,*tris,'OK' if all(t<=u for t,u in zip(tris,limits[i])) else 'OVER')

