# Quadrupèdes : squelette, cycles d'animation (appuis au sol par cinématique inverse), texture, niveaux de détail, exports
from atelier import *
PI=math.pi
def Rx(a):c,s=math.cos(a),math.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def Ry(a):c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def Rz(a):c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]])
class Os:
    """J : articulations {bassin, ech, tho, cou1, cou2, tete, nez, ore, oreb, que1, que2, queb, AV:[...6], AR:[...5]}"""
    def __init__(s,J):
        s.J={k:np.array(v,float) for k,v in J.items()};s.N=[];s.P=[];s.H=[];s.T=[]
        a=lambda n,p,h,t:(s.N.append(n),s.P.append(s.N.index(p) if p else -1),s.H.append(np.array(h,float)),s.T.append(np.array(t,float)));j=s.J
        a('bassin',None,j['bassin'],j['ech']);a('ech','bassin',j['ech'],j['tho']);a('tho','ech',j['tho'],j['cou1']);a('cou1','tho',j['cou1'],j['cou2']);a('cou2','cou1',j['cou2'],j['tete']);a('tete','cou2',j['tete'],j['nez'])
        for e,x in(('G',1),('D',-1)):
            m=np.array([x,1,1]);a('ore'+e,'tete',j['ore']*m,j['oreb']*m)
        a('que1','bassin',j['que1'],j['que2']);a('que2','que1',j['que2'],j['queb'])
        for e,x in(('G',1),('D',-1)):
            m=np.array([x,1,1]);A=j['AV']*m;R=j['AR']*m;p='tho'
            for i,n in enumerate(('sca','hum','rad','can','pie')):a(n+e,p,A[i],A[i+1]);p=n+e
            p='bassin'
            for i,n in enumerate(('fem','tib','met','pih')):a(n+e,p,R[i],R[i+1]);p=n+e
        s.H=np.array(s.H);s.T=np.array(s.T);s.i={n:k for k,n in enumerate(s.N)}
    def pose(s,o):
        """o : dy, dz, tang (bassin), ech, tho, cou1, cou2, tete (tangage), lac_* (lacet), rou_*, que, quel, oreG, oreD, AV/AR : par côté (point d'appui dy,dz ; canon ; pied)"""
        g=o.get;n=len(s.N);R=[None]*n;p=[None]*n;I=s.i
        def met(k,L):q=s.P[k];R[k]=R[q]@L;p[k]=p[q]+R[q]@(s.H[k]-s.H[q])
        R[0]=Rx(g('tang',0));p[0]=s.H[0]+np.array([0,g('dy',0),g('dz',0)])
        for b in('ech','tho','cou1','cou2','tete'):met(I[b],Ry(g('lac_'+b,0))@Rx(g(b,0))@Rz(g('rou_'+b,0)))
        for e,x in(('G',1),('D',-1)):met(I['ore'+e],Ry(x*g('ore'+e,0))@Rx(g('orx'+e,0)))
        met(I['que1'],Ry(g('quel',0))@Rx(g('que',0)));met(I['que2'],Ry(g('quel',0)*1.3)@Rx(g('que',0)*.6));s.err=0
        for e in'GD':
            for t,(noms,av) in{'AV':(('sca','hum','rad','can','pie'),1),'AR':(('fem','tib','met','pih'),0)}.items():
                k=[I[m+e] for m in noms];q=s.P[k[0]];h=s.H
                if g(t+e) and g(t+e)[0]=='libre':
                    w=0
                    for b,da in zip(k,g(t+e)[1:]):w+=da;R[b]=R[q]@Rx(w);Q_=s.P[b];p[b]=p[Q_]+R[Q_]@(h[b]-h[Q_])
                    continue
                dy,dz,ca,pi,*sc=g(t+e,(0,0,0,0));tq=math.atan2(R[q][2,1],R[q][1,1]);a0=p[q]+R[q]@(h[k[0]]-h[q])
                if av:w=tq+(sc[0] if sc else 0);R[k[0]]=Rx(w);p[k[0]]=a0;S=a0+Rx(w)@(h[k[1]]-h[k[0]]);u,l,c,f=k[1:]
                else:S=a0;u,l,c,f=k
                bout=s.T[f]+np.array([0,dy,dz]);fe=bout-Rx(pi)@(s.T[f]-h[f]);K=fe-Rx(ca)@(h[f]-h[c]);v1=h[l]-h[u];v2=h[c]-h[l];L1=math.hypot(v1[1],v1[2]);L2=math.hypot(v2[1],v2[2]);d=K-S;D=math.hypot(d[1],d[2]);M=(L1+L2)*.997
                if D>M:s.err=max(s.err,D-M);K=S+d*(M/D);K[0]=fe[0];D=M
                m0=max(abs(L1-L2)*1.05+1e-3,(L1+L2)*.42)
                if D<m0:K=S+d*(m0/max(D,1e-6));K[0]=fe[0];d=K-S;D=m0
                D=max(D,abs(L1-L2)*1.05+1e-3);ang=lambda v:math.atan2(v[2],v[1]);cr=np.sign(v1[1]*v2[2]-v1[2]*v2[1]);A=math.acos(np.clip((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1));w1=ang(d)-cr*A;E=np.array([S[0],S[1]+L1*math.cos(w1),S[2]+L1*math.sin(w1)]);w2=ang(K-E)
                for b,w,o_ in((u,w1-ang(v1),S),(l,w2-ang(v2),E),(c,ca,K),(f,pi,K+Rx(ca)@(h[f]-h[c]))):R[b]=Rx(w);p[b]=np.array([a0[0]+(h[b]-h[k[0]])[0],o_[1],o_[2]])
        return np.array(R),np.array(p)
def bosse(u,a=.85,b=1.25):return math.sin(PI*min(1,max(0,u))**a)**b if 0<u<1 else 0.
def allure(os,ph,G,n):
    """n images d'un cycle. ph : phases (ARG, AVG, ARD, AVD) ; G : T, v, b (part d'appui), h (levée), fl (pliure du canon AV, AR), corps(φ)->pose, dec (avance des appuis)"""
    L=[];mx=0;T,v=G['T'],G['v'];Hs=os.J['AV'][1][1]
    for i in range(n):
        t=i/n;o=dict(G['corps'](t))
        for c,q in zip(('ARG','AVG','ARD','AVD'),ph):
            av=c[:2]=='AV';b=G['b'];b=b[0 if av else 1] if isinstance(b,tuple) else b;u=(t+q)%1;a=v*T*b/2;z0=G.get('dec',(0,0))[0 if av else 1];h=G['h'][0 if av else 1];fl=G['fl'][0 if av else 1]
            if u<b:
                os.app=1;s=u/b;z=a*(1-2*s);y=0;k=math.atan2(-z,Hs);ca=k*(.95 if av else .75);pi=math.radians(G.get('leve',38))*st(.72,1,s)+min(0,-.0)
            else:
                s=(u-b)/(1-b);m=-v*T*(1-b)*.45;h00=2*s**3-3*s*s+1;h10=s**3-2*s*s+s;h01=1-h00;h11=s**3-s*s;z=h00*-a+h10*m+h01*a+h11*m;y=h*bosse(s,.75,1.15);k=math.atan2(-z,Hs);ca=k*(.95 if av else .75)+math.radians(fl)*bosse(s,.72,1.1);pi=ca*st(0,.3,s)*st(1,.75,s)+math.radians(G.get('leve',38))*(1-s)**1.5+math.radians(fl*.55)*bosse(s,.7,1.2)-.10*bosse(max(0,s-.6)/.4)
            sc=math.radians(G.get('sca',9))*(-z/max(a,.01))*-1*(-1)*.9 if av else 0
            o[c]=(y,z+z0,ca,pi,sc) if av else (y,z+z0,ca,pi)
        L.append(os.pose(o));mx=max(mx,min(os.err,9))
    print('  allure v=%.1f'%v,'écart pied max %.3f'%mx);return L
def armature(os,nom):
    a=bpy.data.armatures.new(nom);o=bpy.data.objects.new('squelette_'+nom,a);bpy.context.collection.objects.link(o);actif(o);bpy.ops.object.mode_set(mode='EDIT');b=lambda p:Vector((p[0],-p[2],p[1]))
    for i,n in enumerate(os.N):
        e=a.edit_bones.new(n);e.head=b(os.H[i]);e.tail=b(os.T[i])
        if os.P[i]>=0:e.parent=a.edit_bones[os.N[os.P[i]]]
    bpy.ops.object.mode_set(mode='OBJECT');return o
POSES={}
def pose_directe(arm,os,Rp):
    K=np.array([[1,0,0],[0,0,-1],[0,1,0]],float);R,p=Rp;M=[]
    for i,x in enumerate(os.N):
        r=K@R[i]@K.T;M.append(Matrix(np.r_[np.c_[r,K@p[i]-r@(K@os.H[i])],[[0,0,0,1]]].tolist())@arm.data.bones[x].matrix_local);q=os.P[i];Re=arm.data.bones[x].matrix_local
        arm.pose.bones[x].matrix_basis=Re.inverted()@M[i] if q<0 else (arm.data.bones[os.N[q]].matrix_local.inverted()@Re).inverted()@(M[q].inverted()@M[i])
    bpy.context.view_layer.update()
def anime(arm,os,nom,L,fps=30,duree=None):
    """cycle -> action Blender (boucle fermée)"""
    ac=bpy.data.actions.new(nom);arm.animation_data_create();arm.animation_data.action=ac;K=np.array([[1,0,0],[0,0,-1],[0,1,0]],float);n=len(L);pas=(duree or n/fps)*fps/n;Re=[arm.data.bones[x].matrix_local.copy() for x in os.N]
    for f in range(n+1):
        R,p=L[f%n];M=[]
        for i in range(len(os.N)):
            r=K@R[i]@K.T;q=K@p[i];h=K@os.H[i];M.append(Matrix(np.r_[np.c_[r,q-r@h],[[0,0,0,1]]].tolist())@Re[i])
        for i,x in enumerate(os.N):
            b=arm.pose.bones[x];b.rotation_mode='QUATERNION';q=os.P[i];b.matrix_basis=(Re[i].inverted()@M[i]) if q<0 else (Re[q].inverted()@Re[i]).inverted()@(M[q].inverted()@M[i]);b.keyframe_insert('rotation_quaternion',frame=1+f*pas)
            if q<0:b.keyframe_insert('location',frame=1+f*pas)
    ac.use_fake_user=True;t=arm.animation_data.nla_tracks.new();t.name=nom;s=t.strips.new(nom,1,ac);t.mute=True;arm.animation_data.action=None;return ac
def poids(o,os,arm):
    """poids automatiques, puis 4 influences au plus ; repli sur l'os le plus proche"""
    actif(o,arm);bpy.context.view_layer.objects.active=arm;bpy.ops.object.parent_set(type='ARMATURE_AUTO');V=coords(o);n=len(os.N);W=np.zeros((len(V),n),F);g={x.index:os.i[x.name] for x in o.vertex_groups if x.name in os.i}
    for v in o.data.vertices:
        for q in v.groups:
            if q.group in g:W[v.index,g[q.group]]=q.weight
    # un membre n'entraîne jamais l'autre côté
    for i,x in enumerate(os.N):
        if x[-1] in'GD' and x[:3]!='ore':W[:,i]*=(V[:,0]>-.004) if x[-1]=='G' else (V[:,0]<.004)
    vide=W.sum(1)<.05
    if vide.any():
        print('  repli',int(vide.sum()));P=V[vide];d=[]
        for i in range(n):
            a,b=os.H[i],os.T[i];t=np.clip(((P-a)@(b-a))/((b-a)@(b-a)),0,1)[:,None];d.append(np.linalg.norm(P-a-(b-a)*t,axis=1))
        W[np.nonzero(vide)[0],np.argmin(d,0)]=1
    return W
def quatre(W):
    k=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,k,1);w/=w.sum(1,keepdims=True);q=np.round(w*255).astype(int);q[:,0]+=255-q.sum(1);return k,q
def deforme(V,k,w,os,Rp):
    R,p=Rp;o=np.zeros_like(V,dtype=float)
    for j in range(4):i=k[:,j];o+=(np.einsum('nij,nj->ni',R[i],V-os.H[i])+p[i])*(w[:,j:j+1]/255)
    return o
def fabrique(nom,C,extras,peint,J,clips,tris,T,dossier,yeux=None,detail=None,rot=None):
    """extras : [(P, Q, partie, os)] ; peint(P,N,partie) -> couleur, relief ; clips(os) -> [(nom, poses, durée)]"""
    t0=time.time();P,Q=C.maille();h=objet('haut',P,Q);V=coords(h);d=None if detail is None else detail(V);b=reduit(h,tris[0],nom+'_LOD0',d);bpy.data.objects.remove(h);os_=Os(J);arm=armature(os_,nom)
    W=poids(b,os_,arm);b.parent=None;b.modifiers.clear();b.vertex_groups.clear();nb=len(b.data.vertices);pa=np.zeros(nb,int);L=[b]
    if yeux:
        c,r=yeux
        for s in(1,-1):bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=r,location=(c[0]*s,-c[2],c[1]));e=bpy.context.object;bpy.ops.object.transform_apply();L.append(e);n=len(e.data.vertices);w=np.zeros((n,len(os_.N)),F);w[:,os_.i['tete']]=1;W=np.vstack([W,w]);pa=np.r_[pa,np.full(n,1)]
    for P,Q,k,x in extras:e=objet('x',P,Q);L.append(e);w=np.zeros((len(P),len(os_.N)),F);w[:,os_.i[x]]=1;W=np.vstack([W,w]);pa=np.r_[pa,np.full(len(P),k)]
    actif(*L);bpy.ops.object.join();o=bpy.context.object;assert len(o.data.vertices)==len(pa),(len(o.data.vertices),len(pa));A=o.data.attributes.new('partie','INT','POINT');A.data.foreach_set('value',pa.astype(np.int32));deplie(o)
    for i,x in enumerate(os_.N):
        g=o.vertex_groups.new(name=x)
        for v in np.nonzero(W[:,i]>.004)[0]:g.add([int(v)],float(W[v,i]),'REPLACE')
    O=[o]+[reduit(o,n,f'{nom}_LOD{i+1}') for i,n in enumerate(tris[1:])]
    pos=texels(o,T);vi=np.isnan(pos[...,0]);q=pos[~vi];pt=texpart(o,T)[~vi];N=C.normale(q);co,re=peint(q,N,pt);I=np.zeros((T,T,3),F);I[~vi]=co;I=etale(I,vi);H=np.full((T,T),.5,F);H[~vi]=re;im=image(nom,I,f'{dossier}/{nom}.png')
    gx=np.roll(H,-1,1)-np.roll(H,1,1);gy=np.roll(H,-1,0)-np.roll(H,1,0);nm=np.stack([-gx*2.2,-gy*2.2,np.ones_like(H)],-1);nm/=np.linalg.norm(nm,axis=-1,keepdims=True);nm[vi]=(0,0,1);ni=image(nom+'_n',nm*.5+.5,f'{dossier}/{nom}_n.png',False);mt=matiere(nom,im,ni,.78);Z={'os':np.array(os_.N),'parent':np.array(os_.P),'H':os_.H}
    for k,x in enumerate(O):
        x.data.materials.clear();x.data.materials.append(mt);x.data.polygons.foreach_set('use_smooth',[True]*len(x.data.polygons));V=coords(x);p=np.empty(len(V),np.int32);x.data.attributes['partie'].data.foreach_get('value',p);nn=np.empty(len(V)*3,F);x.data.vertex_normals.foreach_get('vector',nn);nn=nn.reshape(-1,3);nn=np.stack([nn[:,0],nn[:,2],-nn[:,1]],1);nv=np.where((p==0)[:,None],C.normale(V),nn);x.data.normals_split_custom_set_from_vertices(B(nv).tolist())
        w=np.zeros((len(V),len(os_.N)),F);g={y.index:os_.i[y.name] for y in x.vertex_groups if y.name in os_.i}
        for v in x.data.vertices:
            for q in v.groups:
                if q.group in g:w[v.index,g[q.group]]=q.weight
        ki,qi=quatre(w);x.data.calc_loop_triangles();li=np.empty(len(x.data.loop_triangles)*3,np.int32);x.data.loop_triangles.foreach_get('loops',li);vl=np.empty(len(x.data.loops),np.int32);x.data.loops.foreach_get('vertex_index',vl);uv=np.empty(len(vl)*2,F);x.data.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);iv=vl[li]
        Z.update({f'P{k}':V[iv],f'N{k}':nv[iv],f'U{k}':uv[li],f'K{k}':ki[iv],f'W{k}':qi[iv],f'M{k}':p[iv]});print('  LOD',k,len(li)//3,'triangles');x.parent=arm;m=x.modifiers.new('squelette','ARMATURE');m.object=arm;x['V']=0
    CL=clips(os_);Z['clips']=np.array([c[0] for c in CL]);Z['nb']=np.array([len(c[1]) for c in CL]);Z['duree']=np.array([c[2] for c in CL]);Z['R']=np.concatenate([[r for r,_ in c[1]] for c in CL]);Z['Pp']=np.concatenate([[p for _,p in c[1]] for c in CL])
    if 'v' in sys.argv:arm['v']=1;POSES[arm.name]=(os_,{c[0]:c for c in CL})
    else:
        for c in CL:anime(arm,os_,c[0],c[1],30,c[2])
    for x in O[1:]:x.hide_render=True;x.hide_viewport=False
    np.savez_compressed(f'{dossier}/{nom}.npz',**Z);print(nom,round(time.time()-t0,1),'s');return O,arm,os_,CL
def texpart(o,T):
    m=o.data;p=np.empty(len(m.vertices),np.int32);m.attributes['partie'].data.foreach_get('value',p);U=np.empty(len(m.loops)*2,F);m.uv_layers[0].data.foreach_get('uv',U);U=U.reshape(-1,2)*T;I=np.zeros((T,T),int)
    for t in m.loop_triangles:
        k=p[t.vertices[0]]
        if not k:continue
        q=U[list(t.loops)];x0,y0=np.maximum(np.floor(q.min(0)-1.5).astype(int),0);x1,y1=np.ceil(q.max(0)+1.5).astype(int);I[y0:y1+1,x0:x1+1]=k
    return I
def sauve(noms,dossier,nom,O,arm):
    os.makedirs(dossier,exist_ok=True);bpy.ops.file.pack_all();actif(*O,arm);bpy.ops.export_scene.gltf(filepath=f'{dossier}/{nom}.glb',export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_yup=True,export_image_format='JPEG',export_jpeg_quality=88);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f'{dossier}/{nom}.blend'),compress=True)
def sauve2(dossier,nom,L):sauve(None,dossier,nom,L[1:],L[0])
def pose_blender(arm,nom,f):
    if arm.name in POSES:o,c=POSES[arm.name];_,L,d=c[nom];return pose_directe(arm,o,L[int((f-1)/30/d*len(L))%len(L)])
    for t in arm.animation_data.nla_tracks:t.mute=True
    arm.animation_data.action=bpy.data.actions[nom]
    try:arm.animation_data.action_slot=bpy.data.actions[nom].slots[0]
    except Exception:pass
    bpy.context.scene.frame_set(int(f),subframe=f%1)
def planche_poses(S,qui,arm,L,cible,dist,az=1.35,W=420,H=340):
    B_=[]
    for a,fs in L:
        for f in fs:
            pose_blender(arm,a,f);c=f'{S}/tmp_{qui}';studio(c,[(az,dist,.08*dist,50)],cible,W,H);i=bpy.data.images.load(c+'.png');q=np.empty(i.size[0]*i.size[1]*4,F);i.pixels.foreach_get(q);B_.append(q.reshape(i.size[1],i.size[0],4)[:,:W]);bpy.data.images.remove(i);os.remove(c+'.png')
    while len(B_)%5:B_.append(np.ones_like(B_[0]))
    M=np.concatenate([np.concatenate(B_[k:k+5],1) for k in range(0,len(B_),5)][::-1],0);im=bpy.data.images.new('m',M.shape[1],M.shape[0]);im.pixels.foreach_set(M.ravel());im.filepath_raw=S+f'/{qui}_poses.png';im.file_format='PNG';im.save()
