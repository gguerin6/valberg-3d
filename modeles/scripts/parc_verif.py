from pathlib import Path
import struct,json,math
root=Path(__file__).resolve().parents[1]
names='tout_terrain pickup_double coupe_sport'.split()
common='body glass lights_front lights_rear'.split()
wheels='wheel_FL wheel_FR wheel_RL wheel_RR'.split()
import runpy
tools=runpy.run_path(str(root/'prompts'/'controle.py'))
budgets=[(8000,1600,300)]*3
dims=[(3.645,1.88,1.720),(5.370,2.208,1.884),(4.181,1.980,1.252)]
for i,n in enumerate(names):
    path=root/'livraison'/(n+'.glb')
    assert path.with_suffix('.blend').is_file()
    data=path.read_bytes()
    size=struct.unpack_from('<I',data,12)[0]
    doc=json.loads(data[20:20+size])
    assert not any(doc.get(x) for x in ('animations','cameras','skins','lights'))
    parts=common.copy() if i<5 else [n]
    if i<4:parts+=wheels
    if i<3:parts+=['indicator_L','indicator_R']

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
                rad=t[1]
                assert (t[0]>0)==(part[6]=='F') and .30<rad<.41
                assert (t[2]<0)==part.endswith('L')
                assert abs(a['min'][1]+t[1])<.001 and abs(a['max'][1]-rad)<.012
            if part=='blade':assert abs(a['min'][1]+t[1])<.001
    print(n,tris)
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
    tools['f'](3,n,tools['VOIT'],budgets[i],dims[i],mats=2,tol=.01)
    errors,warnings,report=tools['controle'](n)
    print(report,errors,warnings,'empattement',round(obj['wheel_FL']['translation'][0]-obj['wheel_RL']['translation'][0],3))
    assert not errors,errors
    assert abs(obj['wheel_FL']['translation'][0]-obj['wheel_RL']['translation'][0]-[2.25,3.27,2.42][i])<.001



