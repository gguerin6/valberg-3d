from pathlib import Path
exec((Path(__file__).parent/'front_build.py').read_text(encoding='utf-8-sig'))
def place(i,x,y,angle=0,col=None,opened=False):
    before=set(bpy.context.scene.objects)
    loadasset(names[i] if isinstance(i,int) else i)
    obs=set(bpy.context.scene.objects)-before
    ref=obj('support',None)
    for o in obs:
        if not o.parent:o.parent=ref
        if opened and o.name.startswith('arm_') and o.type=='EMPTY':
            o.rotation_mode='XYZ';o.rotation_euler.z=1.48 if 'arm_L' in o.name else -1.48
        if col and o.type=='MESH' and not o.hide_render:
            nt=o.data.materials[0].node_tree
            bs=nt.nodes.get('Principled BSDF')
            pin=bs.inputs['Base Color']
            nt.links.remove(pin.links[0])
            pin.default_value=col
    ref.location=(x,y,0);ref.rotation_euler.z=angle
    return ref
def setup():
    clear();s=studio();s.cycles.samples=6
    m=bpy.data.objects['Plane'].data.materials[0]
    m.node_tree.nodes.get('Principled BSDF').inputs[0].default_value=(.51,.59,.69,1)
setup()
for y in (-.768,.768):place(0,1.48,y,opened=y<0)
for y in (-1.537,0,1.537):
    place(1,-.12,y)
    place(1,-2.14,y)
place(3,.98,2.52,-.22)
place(2,.035,-2.433,pi*.5)
for u in [-.636,-.212,.212,.636]:
    a=place('skis',-u,-2.728,pi*.5)
    a.rotation_euler.y=-1.355
    a.location.z=.834
shot('front_remontee',(-.34,0,.732),(-8,-4.4,4.23),8.56,1312,766)
setup()
place(6,0,3.8)
for j in range(2):
    for s in (-1,1):
        place(4,s*2.4,-j*3.48,s<0 and pi or 0,[(.012,.077,.63,1),(.792,.014,.025,1)][j])
place(5,0,-5.892,pi*.5)
shot('front_stade',(0,-.483,2.1),(2,-9,3.15),15.4,1312,766)

