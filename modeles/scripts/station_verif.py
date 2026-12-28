from pathlib import Path
import struct,json,math
root=Path(__file__).resolve().parents[1]
names='compacte navette tracteur chasse_neige dameuse table_terrasse chaise_terrasse parasol'.split()
common='body glass lights_front lights_rear'.split()
wheels='wheel_FL wheel_FR wheel_RL wheel_RR'.split()
axles=[(2.4,.31,.31),(4.30,.40,.40),(2.1,.42,.65),(3.90,.50,.50)]
budgets=[(8000,1600,300),(10000,2000,350),(9000,1800,350),(12000,2400,450),(14000,2800,500),(900,220,30),(1500,350,40),(1200,300,50)]
for i,n in enumerate(names):
    path=root/'livraison'/(n+'.glb')
    assert path.with_suffix('.blend').is_file()
    data=path.read_bytes()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
    parts=common.copy() if i<5 else [n]
    if i<4:parts+=wheels
    if i<2:parts+=['indicator_L','indicator_R']
    if 2<=i<=4:parts+=['beacon']
    if 3<=i<=4:parts+=['blade']
    if i==4:parts+=['track_L','track_R','tiller']
    nodes=doc['nodes'];obj={q['name']:q for q in nodes}
    tris=[0]*3
    for part in parts:
        key=obj[part];assert 'mesh' not in key and nodes.index(key) in doc['scenes'][0]['nodes']
        t=key.get('translation',[0]*3)
        for k in range(3):
            o=obj[part+'_LOD'+str(k)]
            assert nodes.index(o) in key['children']
            assert 'rotation' not in o and 'scale' not in o
            primitive=doc['meshes'][o['mesh']]['primitives'][0]
            tris[k]+=doc['accessors'][primitive['indices']]['count']//3
            a=doc['accessors'][primitive['attributes']['POSITION']]
            if part in wheels:
                e,r,R=axles[i];front=part[6]=='F';rad=r if front else R
                assert abs(t[0]-(e/2 if front else -e/2))<.0001 and abs(t[1]-rad)<.0001
                assert (t[2]<0)==part.endswith('L')
                assert abs(a['min'][1]+t[1])<.001 and abs(a['max'][1]-rad)<.012
            if part=='blade':assert abs(a['min'][1]+t[1])<.001
    assert all(t<=b for t,b in zip(tris,budgets[i]))
    for mat in doc['materials']:
        name=mat['name'];family='service' if name=='vitres' else name
        assert family in ['service','terrasse','chenille'],name
        p=mat['pbrMetallicRoughness']
        for k,ref in [('couleur',p['baseColorTexture']),('normales',mat['normalTexture']),('ORM',p['metallicRoughnessTexture'])]:
            im=doc['images'][doc['textures'][ref['index']]['source']]
            v=doc['bufferViews'][im['bufferView']]
            begin=28+size+v.get('byteOffset',0)
            img=data[begin:begin+v['byteLength']]
            assert img==(root/'textures'/(family+'_'+k+'.png')).read_bytes(),(name,k)
    print(n,tris,'axes, hauteurs et appuis',axles[i] if i<4 else 'OK','pièces et textures OK')

