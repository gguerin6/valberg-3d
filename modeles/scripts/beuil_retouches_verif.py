import json,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
summary={}
for i,name in enumerate('rampe_bois_fer rampe_poteau muret_pierre marche_pierre arc_pierre chaine_angle porte_ancienne balcon_vieux debord_toit lanterne_potence applique_globe croix_passion'.split()):
    file=root/'livraison'/(name+'.glb')
    assert file.with_suffix('.blend').is_file()
    data=file.read_bytes()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    assert not any(doc.get(x) for x in ('animations','cameras','skins'))
    assert len(doc['materials'])==1 and len(doc['images'])==3
    fam='ruelles'
    m=doc['materials'][0];p=m['pbrMetallicRoughness']
    for suffix,ref in [('ORM',p['metallicRoughnessTexture']),('couleur',p['baseColorTexture']),('normales',m['normalTexture']),('ORM',m['occlusionTexture'])]:
        im=doc['images'][doc['textures'][ref['index']]['source']]
        view=doc['bufferViews'][im['bufferView']]
        off=28+size+view.get('byteOffset',0)
        raw=data[off:off+view['byteLength']]
        assert raw==(root/'textures'/(fam+'_'+suffix+'.png')).read_bytes(),(name,suffix,im,len(raw))
    parts=[name]
    tris=[0]*3
    nodes=doc['nodes']
    for part in parts:
        parent=next(n for n in nodes if n['name']==part)
        kids=[nodes[j] for j in parent['children']]
        assert sorted(o['name'] for o in kids)==[part+'_LOD'+str(j) for j in range(3)]
        for o in kids:
            for pr in doc['meshes'][o['mesh']]['primitives']:
                tris[int(o['name'][-1])]+=doc['accessors'][pr['indices']]['count']//3
    budgets=[(700,180,20),(300,80,16),(1500,350,40),(500,120,16),(3000,700,80),(900,220,24),(900,220,24),(1200,280,30),(700,160,20),(1200,300,40),(800,200,30),(2500,600,70)][i]
    assert all(t<=limit for t,limit in zip(tris,budgets)),name
    for o in kids:
        pr=doc['meshes'][o['mesh']]['primitives'][0]
        acc=doc['accessors'][pr['attributes']['POSITION']]
        buf=doc['bufferViews'][acc['bufferView']]
        addr=28+size+buf.get('byteOffset',0)+acc.get('byteOffset',0)
        pts=[struct.unpack_from('<fff',data,addr+n*buf.get('byteStride',12)) for n in range(acc['count'])]
        if i not in (2,4,5,7):
            orig=(root/'rendus'/'lot10_avant'/'livraison'/file.name).read_bytes()
            sz=struct.unpack_from('<I',orig,12)[0];d=json.loads(orig[20:sz+20])
            pa=d['accessors'][d['meshes'][o['mesh']]['primitives'][0]['attributes']['POSITION']]
            bv=d['bufferViews'][pa['bufferView']]
            off=28+sz+bv.get('byteOffset',0)+pa.get('byteOffset',0)
            old=[struct.unpack_from('<fff',orig,off+n*bv.get('byteStride',12)) for n in range(pa['count'])]
            assert set(old)==set(pts),name
        assert abs((max if i==8 else min)(p[1] for p in pts))<1e-6
        if i in (4,6,7,8,9,10):assert abs(min(p[0] for p in pts))<1e-6
        if i==4:
            # Project every triangle onto the facade and check clearance
            ind=doc['accessors'][pr['indices']]
            vv=doc['bufferViews'][ind['bufferView']]
            offset=28+size+vv.get('byteOffset',0)+ind.get('byteOffset',0)
            seq=struct.unpack_from('<'+str(ind['count'])+{5121:'B',5123:'H',5125:'I'}[ind['componentType']],data,offset)
            for k in range(0,len(seq),3):
                tri=[pts[l][1:] for l in seq[k:k+3]]
                for y in (-1.199,0,1.199):
                    for z in ([.42,1.79,2.799] if y==0 else [.42,1.79]):
                        area=[(X-x)*(y-u)-(U-u)*(z-x) for (x,u),(X,U) in zip(tri,tri[1:]+tri[:1])]
                        if max(area)-min(area)>1e-10:
                            assert min(area)<-1e-8 and max(area)>1e-8,(name,o['name'],z,y,area)
        if i in (0,2,7,8):
            axis=1 if i==16 else 2
            lo,hi=(fn(p[axis] for p in pts) for fn in (min,max))
            assert abs(hi-lo-1)<1e-6
            def ends(x):return {tuple(round(v,5) for j,v in enumerate(p) if j!=axis) for p in pts if abs(p[axis]-x)<1e-6}
            assert ends(lo)==ends(hi),(name,o['name'],ends(lo)^ends(hi))
    print(name,tris,m.get('doubleSided',False),len(data))
    summary[name]=[tris,len(data)]
(root/'rendus'/'stats10.json').write_text(json.dumps(summary,indent=2))

