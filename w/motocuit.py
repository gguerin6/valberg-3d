# normales, occlusion et écriture compacte ; aperçu Cycles
import bpy,sys,json,numpy as np,cv2,math;sys.path.insert(0,'/home/claude/w');import moto
from mathutils import Vector
S='/home/claude/w/v8/site/d/';sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=24
MR={0:(.22,.05),1:(.55,.0),2:(.32,.95),3:(.42,.35),4:(.85,0),5:(.10,1.),6:(.80,0),7:(.04,.6),8:(.12,.1),9:(.24,.9),10:(.10,.1),11:(.1,0),12:(.26,.95)}
out={};B=[]
def glb(p):
    # moto fournie par Guillaume : x avant, z droite -> x gauche, z avant ; pièces rangées par articulation
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    bpy.ops.import_scene.gltf(filepath=p,disable_bone_shape=True) if 0 else bpy.ops.import_scene.gltf(filepath=p)
    sc.frame_set(0);bpy.context.view_layer.update();P={};mats=[];sp=lambda v:np.array([v[1],v[2],v[0]]) # Blender : x avant, y gauche, z haut
    anc=lambda o:[o.name]+(anc(o.parent) if o.parent else [])
    piv={k:sp(bpy.data.objects[k].matrix_world.translation) for k in('Wheel_Front','Wheel_Rear','Swingarm','Steering','Fork_Slider','Shock')}
    for o in [o for o in bpy.data.objects if o.type=='MESH']:
        a=anc(o);part='av' if 'Wheel_Front' in a else 'ar' if 'Wheel_Rear' in a else 'br' if 'Swingarm' in a else 'sl' if 'Fork_Slider' in a else 'fo' if 'Steering' in a else 'ch';me=o.data;W=o.matrix_world;W3=W.to_3x3().inverted().transposed();ma=me.materials[0]
        if ma.name not in [m[0] for m in mats]:
            b=ma.node_tree.nodes['Principled BSDF'];n=ma.name;r=float(b.inputs['Roughness'].default_value);m=float(b.inputs['Metallic'].default_value);i=2 if n in('Icon Blue','Speed Cyan','Indigo') else 3 if n=='Tyres' else 4 if n=='Seat' else 5 if n in('DRL','Headlight','Stop') else 0;mats.append((n,[i+min(.98,max(.03,r)),0 if i==2 else m],[float(q) for q in b.inputs['Base Color'].default_value[:3]]))
        k=[m[0] for m in mats].index(ma.name);P.setdefault(part,[]).append(([sp(W@v.co) for v in me.vertices],[tuple(p.vertices) for p in me.polygons],k,mats[k][2],[sp((W3@c.vector).normalized()) for c in me.corner_normals]))
    for k,w in(('av','Wheel_Front'),('ar','Wheel_Rear')):P[k]=[([v-piv[w] for v in q[0]],*q[1:]) for q in P[k]]
    return P,piv,[m[1] for m in mats],[m[0] for m in mats]
G_=glb('../modeles/MT07.glb');print({k:v.round(4).tolist() for k,v in G_[1].items()},G_[3])
for nom,f in(('roadster',moto.roadster),('cross',moto.cross)):
    moto.PT.clear();info={}
    if nom=='roadster':axa,axr=G_[1]['Wheel_Front'],G_[1]['Wheel_Rear']
    else:axa,axr=f()
    SRC=G_[0] if nom=='roadster' else moto.PT
    for o in list(bpy.data.objects):bpy.data.objects.remove(o)
    obs=[]
    for part,L in SRC.items():
        V=[];F=[];K=[];M=[];NC=[];off=np.array(axa) if part=='av' else np.array(axr) if part=='ar' else np.zeros(3)
        for v,fa,m,c,*nn in L:n=len(V);NC+=nn[0] if nn else [];V+=(v+off).tolist();F+=[tuple(i+n for i in q) for q in fa];K+=[c]*len(fa);M+=[m]*len(fa)
        me=bpy.data.meshes.new(part);me.from_pydata(V,[],F);me.validate();ok=len(me.polygons)==len(F)
        if not ok:print('faces perdues',part,len(F)-len(me.polygons))
        import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5) if 0 else None;bm.free()
        me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.normals_split_custom_set([tuple(map(float,q)) for q in NC]) if NC else me.set_sharp_from_angle(angle=math.radians(40))
        ca=me.color_attributes.new('c','FLOAT_COLOR','CORNER');ao=me.color_attributes.new('ao','FLOAT_COLOR','CORNER');cc=[]
        for p,c in zip(me.polygons,K):cc+=[(*c,1)]*p.loop_total
        ca.data.foreach_set('color',np.array(cc,np.float32).ravel());o=bpy.data.objects.new(part,me);sc.collection.objects.link(o);obs.append((o,off,M));ms={}
        for i,(p,m) in enumerate(zip(me.polygons,M)):
            if m not in ms:
                ma=bpy.data.materials.new(f'{part}{m}');ma.use_nodes=True;b=ma.node_tree.nodes['Principled BSDF'];a=ma.node_tree.nodes.new('ShaderNodeVertexColor');a.layer_name='c';ma.node_tree.links.new(a.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=(G_[2][m][0]%1 if nom=='roadster' else MR[m][0]);b.inputs['Metallic'].default_value=(G_[2][m][1] if nom=='roadster' else MR[m][1]);me.materials.append(ma);ms[m]=len(ms)
            p.material_index=ms[m]
        me.color_attributes.active_color=ao
    g=bpy.data.meshes.new('g');g.from_pydata([(-9,0,-9),(9,0,-9),(9,0,9),(-9,0,9)],[],[(0,3,2,1)]);go=bpy.data.objects.new('g',g);sc.collection.objects.link(go);gm=bpy.data.materials.new('g');gm.use_nodes=True;gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.2,.19,.18,1);g.materials.append(gm)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.light_settings.distance=.6
    for o,off,M in obs:
        for q in bpy.data.objects:q.select_set(False)
        o.select_set(True);bpy.context.view_layer.objects.active=o;sc.render.bake.target='VERTEX_COLORS';bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        me=o.data;n=len(me.loops);A0=np.zeros(n*4,np.float32);me.color_attributes['ao'].data.foreach_get('color',A0);A1=[]
        # seconde passe, normales retournées : on garde la face éclairée de chaque panneau
        me2=me.copy();me2.flip_normals();o.data=me2;bpy.ops.object.bake(type='AO',target='VERTEX_COLORS');B0=np.zeros(n*4,np.float32);me2.color_attributes['ao'].data.foreach_get('color',B0);v2=np.zeros(n,int);me2.loops.foreach_get('vertex_index',v2);pi=np.repeat(np.arange(len(me2.polygons)),[p.loop_total for p in me2.polygons]);k2=pi*1000000+v2;v1=np.zeros(n,int);me.loops.foreach_get('vertex_index',v1);k1=pi*1000000+v1;o2=np.argsort(k2);idx=o2[np.searchsorted(k2[o2],k1)];o.data=me;A0=np.maximum(A0.reshape(-1,4),B0.reshape(-1,4)[idx]);me.color_attributes['ao'].data.foreach_set('color',A0.ravel())
    pn={};nt=0
    for o,off,M in obs:
        me=o.data;me.calc_loop_triangles();nl=len(me.loops);co=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3);li=np.zeros(nl,int);me.loops.foreach_get('vertex_index',li);N=np.zeros(nl*3,np.float32);me.corner_normals.foreach_get('vector',N);N=N.reshape(-1,3);A=np.zeros(nl*4,np.float32);me.color_attributes['ao'].data.foreach_get('color',A);C=np.zeros(nl*4,np.float32);me.color_attributes['c'].data.foreach_get('color',C);mt=np.zeros(nl,int)
        for p,m in zip(me.polygons,M):mt[p.loop_start:p.loop_start+p.loop_total]=m
        P=np.round((co[li]-off+1.3)*24000).astype(np.int64);assert P.min()>=0 and P.max()<65536,(o.name,co.min(0),co.max(0))
        n8=np.round(N*127+128).clip(0,255).astype(int);c8=(np.sqrt(C.reshape(-1,4)[:,:3].clip(0,1))*255).round().astype(int);a8=(A.reshape(-1,4)[:,0].clip(0,1)*255).round().astype(int);K=np.c_[P,n8,c8,a8[:, None],mt[:,None]];
        key=np.c_[P,n8,c8,(a8//24)[:,None],mt[:,None]];_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);U=K[ix];T=np.zeros(len(me.loop_triangles)*3,int);me.loop_triangles.foreach_get('loops',T);T=inv.ravel()[T];pn[o.name]=dict(v=len(U),t=len(T)//3);nt+=len(T)//3
        for c in range(3):B+=[(U[:,c]&255).astype(np.uint8),(U[:,c]>>8).astype(np.uint8)]
        for c in range(3,11):B.append(U[:,c].astype(np.uint8))
        for s in(0,8,16):B.append(((T>>s)&255).astype(np.uint8))
    out[nom]=dict(p=pn,av=axa.tolist(),ar=axr.tolist(),**(dict(mat=G_[2],st=G_[1]['Steering'].tolist(),bp=G_[1]['Swingarm'].tolist()) if nom=='roadster' else dict(st=[0,1.015,.395],bp=[0,.422,-.160])));print(nom,pn,'triangles',nt,flush=True)
    # aperçu
    bg=w.node_tree.nodes['Background'];tc=w.node_tree.nodes.new('ShaderNodeTexCoord');sp=w.node_tree.nodes.new('ShaderNodeSeparateXYZ');rp=w.node_tree.nodes.new('ShaderNodeValToRGB');l=w.node_tree.links;l.new(tc.outputs['Generated'],sp.inputs[0]);l.new(sp.outputs[1],rp.inputs[0]);l.new(rp.outputs[0],bg.inputs[0]);rp.color_ramp.elements[0].color=(.75,.82,.95,1);rp.color_ramp.elements[1].color=(.12,.25,.6,1);bg.inputs[1].default_value=.8
    ld=bpy.data.lights.new('s','SUN');ld.energy=4;so=bpy.data.objects.new('s',ld);sc.collection.objects.link(so);so.rotation_euler=Vector((.6,1,.5)).to_track_quat('Z','Y').to_euler()
    cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);sc.collection.objects.link(cam);sc.camera=cam;cd.lens=58;sc.render.resolution_x=1000;sc.render.resolution_y=680;sc.render.resolution_percentage=100;sc.cycles.use_denoising=True
    for k,e in enumerate(((2.9,1.15,1.6),(-2.9,.9,-1.5))):
        e=Vector(e);t=Vector((0,.60,0));z=(e-t).normalized();x=Vector((0,1,0)).cross(z).normalized();y=z.cross(x);from mathutils import Matrix
        cam.matrix_world=Matrix(((x[0],y[0],z[0],e[0]),(x[1],y[1],z[1],e[1]),(x[2],y[2],z[2],e[2]),(0,0,0,1)));sc.render.filepath=f'/home/claude/w/ref/m_{nom}{k}.png';bpy.ops.render.render(write_still=True)
b=np.concatenate(B);W=2048;b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);cv2.imwrite(S+'motos.png',b,[cv2.IMWRITE_PNG_COMPRESSION,9]);json.dump(out,open(S+'motos.json','w'));import os;print(os.path.getsize(S+'motos.png')//1000,'Ko')
I=[cv2.imread(f'/home/claude/w/ref/m_{n}{k}.png') for n in('roadster','cross') for k in(0,1)];cv2.imwrite('/home/claude/w/ref/motos.jpg',np.vstack([np.hstack(I[:2]),np.hstack(I[2:])]))
