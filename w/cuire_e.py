# tri des facettes dans un atlas de lumière, calcul Cycles (soleil direct + ciel et rebonds)
import sys,time,json,math,pickle,numpy as np;sys.path.insert(0,'/home/claude/w')
import bpy
from paire import Q,A,B,F
SP=int(sys.argv[1]) if len(sys.argv)>1 else 32;MODE=sys.argv[2] if len(sys.argv)>2 else 'all';O3=np.array([1500.,1550.,-1010.]);AW=2048
# sol devant les maisons
import cv2
g=np.load('/home/claude/w/osm/ground.npz');gz=g['z'].astype(np.float32);M=9595.0/9600
from fac import W2,H2,M,MNS
def zg(x,z):return cv2.remap(gz,((np.asarray(x)+W2/2)/M-g['i']).astype(np.float32).reshape(1,-1)*3-.5,((np.asarray(z)+H2/2)/M-g['j']).astype(np.float32).reshape(1,-1)*3-.5,cv2.INTER_LINEAR)[0]
from orient import oriente
Q=oriente(Q,True)
wh=[]
for P,m,t,uv,de in Q:
    L=max(np.linalg.norm(P[1]-P[0]),np.linalg.norm(P[2]-P[3]));H=max(np.linalg.norm(P[3]-P[0]),np.linalg.norm(P[2]-P[1]));wh.append((max(1,int(round(L*de))) if L*de>1.6 else 1,max(1,int(round(H*de))) if H*de>1.6 else 1))
wh=np.array([(max(2,a),max(2,b)) if q[1]==12 else (a,b) for (a,b),q in zip(wh,Q)]);o=np.lexsort((-wh[:,0],-wh[:,1]));R=np.zeros((len(Q),4),int);x=y=hh=0
for i in o:
    w,h=wh[i]
    if x+w>AW:x=0;y+=hh;hh=0
    R[i]=(x,y,w,h);x+=w;hh=max(hh,h)
AH=int(math.ceil((y+hh)/64)*64);print('atlas',AW,AH,flush=True)
pickle.dump((R,AW,AH),open('/tmp/atlas_e_p.pkl','wb'))
sc=bpy.context.scene
for ob in list(bpy.data.objects):bpy.data.objects.remove(ob)
T3=lambda p:(p[0]-O3[0],-(p[2]-O3[2]),p[1]-O3[1]) # y up -> z up
from paire import CR,PL,RU,WO,WW,CO,AS,ME,GL,IN
MUL={CR:.80,PL:.92,RU:.80,WO:.85,WW:.80,CO:.80,AS:1,ME:.9,GL:0,IN:1,10:1,11:.8,12:.95,13:.8,14:1,15:.85,16:.95,17:1}
def mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;return m
me=bpy.data.meshes.new('p');V=[];Fa=[]
QB=[i for i,q in enumerate(Q) if q[1]!=GL and q[1]<18 and q[1]!=12]
for q in(Q[i] for i in QB):n=len(V);V+= [T3(p) for p in q[0]];Fa.append((n,n+1,n+2,n+3)) if 1 else 0
me.from_pydata(V,[],Fa);uvl=me.uv_layers.new(name='lm');uu=np.zeros((len(QB)*4,2))
if len(me.loops)!=len(uu):print('ATTENTION',len(me.loops),len(uu))
for i,(rx,ry,w,h) in enumerate(R[QB]):uu[i*4:i*4+4]=[(rx,ry),(rx+w,ry),(rx+w,ry+h),(rx,ry+h)]
uu/=[AW,AH];uvl.data.foreach_set('uv',uu.astype(np.float32).ravel())
ca=me.color_attributes.new('c','FLOAT_COLOR','CORNER');cc=np.zeros((len(QB)*4,4),np.float32);cc[:,3]=1
for i,q in enumerate(Q[k] for k in QB):cc[i*4:i*4+4,:3]=np.array(q[2])**2.2*MUL[q[1]] if q[1]!=GL else .03
ca.data.foreach_set('color',cc.ravel());ob=bpy.data.objects.new('p',me);sc.collection.objects.link(ob)
m=mat('mur');nt=m.node_tree;bs=nt.nodes['Principled BSDF'];at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='c';nt.links.new(at.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=1;bs.inputs['Specular IOR Level'].default_value=0
im=bpy.data.images.new('lm',AW,AH,float_buffer=True,alpha=False);im.colorspace_settings.name='Non-Color';ti=nt.nodes.new('ShaderNodeTexImage');ti.image=im;nt.nodes.active=ti;me.materials.append(m)
def solid(vs,fs,col,name):
    e=bpy.data.meshes.new(name);e.from_pydata([T3(v) for v in vs],[],fs);o_=bpy.data.objects.new(name,e);sc.collection.objects.link(o_);k=mat(name);b=k.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=1;b.inputs['Specular IOR Level'].default_value=0;e.materials.append(k);return o_
# terrain et voisins : portent les ombres et renvoient la lumière
xs=np.arange(1455,1551,1.);zs=np.arange(-1045,-962,1.);X,Z=np.meshgrid(xs,zs);Yt=zg(X.ravel(),Z.ravel()).reshape(X.shape);nx=len(xs)
Yt=np.where((X>1489)&(X<1527.6)&(Z<-1010)&(Z>-1019),Yt-3.5,Yt);Yt=np.where((X>1489)&(X<1501.8)&(Z<=-1019)&(Z>-1022.2),np.minimum(Yt,1554.1),Yt);Yt=np.where((X>1487.4)&(X<1530)&(Z<=-1003.2)&(Z>-1012.5),Yt-.6,Yt);road=(Z>-1006.5+.06*(X-1500))&(Z<-995)
vs=[(X.flat[i],Yt.flat[i],Z.flat[i]) for i in range(X.size)];fs=[(j*nx+i,(j+1)*nx+i,(j+1)*nx+i+1,j*nx+i+1) for j in range(len(zs)-1) for i in range(nx-1)];rd=[f for f in fs if road.flat[f[0]]];sn=[f for f in fs if not road.flat[f[0]]]
solid(vs,sn,(.13,.15,.05),'neige');solid(vs,rd,(.16,.155,.15),'route')
L=json.load(open('/home/claude/w/v8/site/d/launes.json'))
for k in('2507','1735','2506','8','1747','196','2504','51','1758','2607'):
    if k not in L:continue
    d=L[k];q=np.array(d['r']).reshape(-1,2);n=len(q);z1=d['z']-(.25*d.get('p',0)*np.ptp(q,0).min() if d['k']==1 else 0);v=[(a,1548,b) for a,b in q]+[(a,z1,b) for a,b in q];solid(v,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]+[tuple(range(n,2*n))],(.45,.40,.33),'v'+k)
# sol de la cour
from cour import gx,gz as gzv,X,Z,Yg
nx=len(gx);GW,GH=2560,int(2560*(gzv[-1]-gzv[0])/(gx[-1]-gx[0]));vs=[(X.flat[i],Yg.flat[i]+.02,Z.flat[i]) for i in range(X.size)];fs=[(j*nx+i,(j+1)*nx+i,(j+1)*nx+i+1,j*nx+i+1) for j in range(len(gzv)-1) for i in range(nx-1)]
co=solid(vs,fs,(.20,.195,.185),'cour');e=co.data;u2=e.uv_layers.new(name='lm');w=[]
for f in fs:
    for k in f:w+=[(X.flat[k]-gx[0])/(gx[-1]-gx[0]),(Z.flat[k]-gzv[0])/(gzv[-1]-gzv[0])]
u2.data.foreach_set('uv',w);ig=bpy.data.images.new('lg',GW,GH,float_buffer=True,alpha=False);ig.colorspace_settings.name='Non-Color';k=e.materials[0].node_tree;tg=k.nodes.new('ShaderNodeTexImage');tg.image=ig;k.nodes.active=tg
s=np.array([-.42,.95,.72]);s/=np.linalg.norm(s);ld=bpy.data.lights.new('s','SUN');ld.energy=4.5;ld.color=(1,.87,.72);ld.angle=.0093;so=bpy.data.objects.new('s',ld);sc.collection.objects.link(so)
from mathutils import Vector
so.rotation_euler=Vector(T3(s+O3)).to_track_quat('Z','Y').to_euler()
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;n=wd.node_tree;bg=n.nodes['Background'];tc=n.nodes.new('ShaderNodeTexCoord');sp=n.nodes.new('ShaderNodeSeparateXYZ');rp=n.nodes.new('ShaderNodeValToRGB');n.links.new(tc.outputs['Generated'],sp.inputs[0]);n.links.new(sp.outputs[2],rp.inputs[0]);n.links.new(rp.outputs[0],bg.inputs[0]);rp.color_ramp.elements[0].color=(.62,.72,.90,1);rp.color_ramp.elements[1].color=(.10,.20,.46,1);el=rp.color_ramp.elements.new(.35);el.color=(.24,.40,.72,1);bg.inputs[1].default_value=.62
sc.render.engine='CYCLES';sc.cycles.samples=SP;sc.cycles.use_denoising=False;sc.cycles.max_bounces=5;sc.cycles.diffuse_bounces=4;sc.render.bake.margin=0;sc.render.bake.use_clear=True;sc.render.threads_mode='AUTO'
if MODE in('all','ref'):
    v=np.load('/home/claude/w/osm/cam.npy');cd=bpy.data.cameras.new('c');c=bpy.data.objects.new('c',cd);sc.collection.objects.link(c);sc.camera=c;cd.sensor_fit='HORIZONTAL';cd.sensor_width=36;cd.lens=36*v[5]/1905;cd.clip_start=.05
    c.location=T3(v[:3]);yw,pt=v[3],v[4];dr=np.array([math.sin(yw)*math.cos(pt),math.sin(pt),-math.cos(yw)*math.cos(pt)]);c.rotation_euler=Vector((dr[0],-dr[2],dr[1])).to_track_quat('-Z','Y').to_euler();sc.render.resolution_x=1905;sc.render.resolution_y=987;sc.render.resolution_percentage=70;sc.cycles.use_denoising=True;sc.cycles.samples=40;sc.render.filepath='/home/claude/w/ref/cyc.png';sc.view_settings.view_transform='AgX';sc.view_settings.exposure=.6;t=time.time();bpy.ops.render.render(write_still=True);print('rendu',round(time.time()-t),'s',flush=True);sc.cycles.use_denoising=False;sc.cycles.samples=SP
def bake(o_,img,types,filt,name):
    for q in bpy.data.objects:q.select_set(False)
    o_.select_set(True);bpy.context.view_layer.objects.active=o_;t=time.time();bpy.ops.object.bake(type='DIFFUSE',pass_filter=filt,margin=0);a=np.zeros(img.size[0]*img.size[1]*4,np.float32);img.pixels.foreach_get(a);a=a.reshape(img.size[1],img.size[0],4)[...,:3].copy();np.save(f'/home/claude/w/osm/e_{name}.npy',a);print(name,round(time.time()-t),'s',a.mean((0,1)).round(3),a.max(),flush=True)
if MODE=='sol':
    bg.inputs[1].default_value=0;sc.cycles.samples=24;bake(co,ig,None,{'DIRECT'},'lg_sun');bg.inputs[1].default_value=.62;sc.cycles.samples=160;bake(co,ig,None,{'INDIRECT'},'lg_ind');ld.energy=0;bake(co,ig,None,{'DIRECT'},'lg_sky')
if MODE in('all','bake'):
    bg.inputs[1].default_value=0;sc.cycles.samples=max(12,SP//4)
    bake(ob,im,None,{'DIRECT'},'lm_sun');bake(co,ig,None,{'DIRECT'},'lg_sun');bg.inputs[1].default_value=.62;sc.cycles.samples=SP
    bake(ob,im,None,{'INDIRECT'},'lm_ind');bake(co,ig,None,{'INDIRECT'},'lg_ind');ld.energy=0;bake(ob,im,None,{'DIRECT'},'lm_sky');bake(co,ig,None,{'DIRECT'},'lg_sky')
