import bpy,math,numpy as np,bmesh,sys,struct,json
from math import sin,cos,pi
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene
s.unit_settings.system='METRIC'
s.render.engine='CYCLES'
s.view_settings.look='AgX - Medium High Contrast'
s.cycles.samples=4
preview='--preview' in sys.argv
def material(name,color,rough=.35):
    m=bpy.data.materials.new(name);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough
    return m
mat=material('voitures',(.37,.39,.41))
glass=material('vitres',(.016,.027,.039),.155)
glass.node_tree.nodes.get('Principled BSDF').inputs['Metallic'].default_value=.32
dark=material('Essai pneus',(.024,.026,.028))
parts={}
for name in ['body','glass','lights_front','lights_rear','indicator_L','indicator_R','wheel_FL','wheel_FR','wheel_RL','wheel_RR']:
    e=bpy.data.objects.new(name,None);s.collection.objects.link(e);parts[name]=e
    e.empty_display_size=.1
    if name.startswith('wheel'):e.location=(1.7585 if name[-2]=='F' else -1.6915,(.905 if name[-2]=='F' else .895)*(1 if name[-1]=='L' else -1),.354)
N=2048
def side(p):return (649+p[0]*214,371+(p[2]-.16)*96)
def end(p):return (661+p[1]*94,1043+p[2]*93)
def patch(x,y,w,h):return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
def face(points,uv,hint,part='body',smooth=False):
    vs,fs,us,ss,lookup=data[part]
    coords=list(map(uv,points)) if callable(uv) else uv
    idx=[]
    for p in points:
        key=(round(min(2.7065,max(-2.7065,p[0])),6),round(p[1],6),round(min(p[2],2.524),6))
        if key not in lookup:lookup[key]=len(vs);vs.append(key)
        idx.append(lookup[key])
    ids=[i for i,j in enumerate(idx) if j!=idx[i-1]]
    if len(ids)<3:return
    q=[Vector(points[i]) for i in ids]
    if sum((a.cross(b) for a,b in zip(q,q[1:]+q[:1])),Vector()).dot(Vector(hint))<0:ids.reverse()
    fs.append([idx[i] for i in ids]);us.extend([coords[i] for i in ids]);ss.append(smooth)
def build(k):
    total=0
    for name,e in parts.items():
        vs,fs,us,ss,lookup=data[name]
        objname=name+'_LOD'+str(k)
        if name.startswith('wheel') and name!='wheel_FL':
            mesh=bpy.data.objects['wheel_FL_LOD'+str(k)].data
        else:
            mesh=bpy.data.meshes.new(objname);mesh.from_pydata(vs,[],fs);mesh.update()
            assert np.max(us)<2048 and np.min(us)>0
            mesh.uv_layers.new(name='UVMap').data.foreach_set('uv',(np.array(us,dtype='f')/N).ravel())
            for p,sm in zip(mesh.polygons,ss):p.use_smooth=sm
            mesh.materials.append(glass if name=='glass' else dark if preview and name.startswith('wheel') else mat)
        o=bpy.data.objects.new(objname,mesh);s.collection.objects.link(o);o.parent=e
        if name.startswith('wheel') and name.endswith('R'):e.rotation_euler.z=pi
        total+=len(mesh.loop_triangles)
        print(objname,len(mesh.loop_triangles),min(t.area for t in mesh.loop_triangles))
    print('TOTAL',k,total,flush=True)
    bpy.context.view_layer.update()
def interp(x,nodes):return float(np.interp(x,*zip(*nodes)))

# The side datum runs between the outer edges of the two bumper skins.
L,R=-2.587,2.426
rear,front=-1.6915,1.7585
def mix(a,b,t):return tuple((1-t)*u+t*v for u,v in zip(a,b))
def blend(a,b,t):return a+(b-a)*t
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def belt(x):return interp(x,[(L,1.239),(.66,1.239),(1.44,1.197),(1.815,1.162),(2.09,1.132),(R,1.074)])
def width(x):return interp(x,[(L,.949),(-2.482,1.009),(-1.6,1.01),(.69,1.006),(1.9,.988),(2.151,.977),(R,.832)])
def sill(x,s):return (x,width(x)*s,belt(x))
def ink(i,n=4):
    a=1720+39*(i%8);b=1940+41*(i//8)
    return [(a+14*cos(j*2*pi/n),b+14*sin(j*2*pi/n)) for j in range(n)]
# 0 liner 1 piano 2 aluminium 3 LED 4 ruby 5 amber 6 silver paint 7 shadow
# 8 satin alloy 9 brake 10 rim 11 brushed graphite 12 projector 13 tread 14 clear
def panel(ps,code,normal,part='body',sm=False):
    face(ps,ink(code,len(ps)) if isinstance(code,int) else code,normal,part,sm)
def ribbon(A,B,code,normal,part='body',sm=True,loop=False):
    for i in range(0 if loop else 1,len(A)):
        panel([A[i-1],A[i],B[i],B[i-1]],code,normal,part,sm)
def skin(x,z,s):
    t=(z-.192)/(belt(x)-.192)
    d=interp(t,[(0,-.071),(.064,-.018),(.12,-.009),(.25,-.006),(.38,.006),(.66,.011),(.87,.014),(1,.006)])
    return x,(width(x)+d)*s,z
def sill(x,s):return skin(x,belt(x),s)
def zone(x,z,s):return x,1.025*s,z
def ends(f,k):return [[0,.166,.326,.465,.585,.689,.79,.875,.944,1],[0,.49,.79,1],[0,.55,.81,1]][k]
def levels(k):return [[0,.066,.148,.24,.31,.405,.566,.635,.707,.79,.858,.91,1],[0,.14,.405,.7,.852,1],[0,.405,.7,1]][k]
def fascia(f,u,t,s):
    x=R if f>0 else L
    z=blend(.192,belt(x),t)
    y=skin(x,z,s)[1]
    if f>0:q=interp(t,[(0,.63),(.066,.89),(.31,.948),(.405,1),(.566,.967),(.707,.844),(.79,.77),(.91,.594),(1,.422)])
    else:q=interp(t,[(0,.69),(.148,.974),(.24,1),(.31,.581),(.405,.473),(1,.421)])
    if f<0 and kglobal() and t==.14:q=1
    if f<0 and current==2 and t==.405:q=1
    return x+f*(2.7065-abs(x))*(1-(.33*u*u+.67*u**6))*q,y*u,z
def kglobal():return current==1
def sidebody(k):
    n=[15,7,4][k]
    for s in [-1,1]:
        chain=[]
        def add(x,z=.192,q=None):
            chain.append((skin(x,z,s),q or skin(x,z,s)))
        add(L)
        if k<2:add(-2.34)
        for center in (rear,front):
            rad=.407 if k<2 else .419
            for i in range(-1,n+2):
                t=pi*(1-max(0,min(i,n))/n)
                z=.354 if 0<=i<=n else .192
                X=center+cos(t)*(rad+(.012 if z<.2 else 0))
                Z=z+sin(t)*rad
                X2=X+.034*cos(t);Z2=Z+.034*sin(t)
                a=zone(X,Z,s);b=zone(X2,Z2,s)
                chain.append((a,b if k<2 else a))
            if center==rear and k<2:
                for x in ([-1.147,-.914,-.586,-.057,.365,.631,.817,1.15] if k==0 else [-.35,.38]):add(x)
        if k<2:add(2.289)
        add(R)
        def row(p):
            x,y,z=p
            if x in (L,R) and k==0:return [fascia(1 if x==R else -1,1,t,s) for t in levels(k)]
            ts=[[0,.069,.112,.187,.245,.351,.509,.641,.728,.812,.874,.951,1],[0,.25,.77,1],[0,1]][k]
            out=[p]
            for t in ts[1:-1]:
                Z=blend(z,belt(x),t)
                a,b,c=skin(x,Z,s)
                # Raised shoulder and lower scallop terminating at the arches.
                bow=max(0,1-(x/.95)**4)
                d=.002*math.exp(-((Z-(.833-.031*x))/.066)**2)-.003*bow*math.exp(-((Z-(.516-.019*x))/.098)**2)
                out.append((x,b+d*s,Z))
            return out+[sill(x,s)]
        for (a,A),(b,B) in zip(chain,chain[1:]):
            if a!=A and b!=B and abs(a[0]-b[0])<.21:
                panel([a,b,B,A],0,(0,s,0),sm=True)
            ribbon(row(A),row(B),side,(0,s,0))
            c=(a[0],.619*s,a[2]);d=(b[0],.619*s,b[2])
            panel([a,b,d,c],0,(b[2]-a[2],0,a[0]-b[0]))
            if k<2 and max(a[2],b[2])>.17:panel([c,d,(d[0],d[1],.192),(c[0],c[1],.192)],0,(0,s,0))
    panel([(L,-.619,.192),(R,-.619,.192),(R,.619,.192),(L,.619,.192)],0,(0,0,-1))
roofline=[(L,L,2.346,.875,2.392),(-2.52,-2.523,2.417,.891,2.46),(-2.361,-2.361,2.462,.901,2.501),(-1.814,-1.814,2.474,.903,2.52),(-1.023,-1.023,2.475,.903,2.524),(-.926,-.926,2.475,.903,2.524),(-.17,-.17,2.475,.903,2.524),(.396,.396,2.475,.903,2.521),(.528,.528,2.465,.896,2.519),(.627,.627,2.446,.883,2.512),(.741,.771,2.399,.871,2.49),(1.008,.943,2.302,.856,2.421),(1.288,1.095,2.115,.842,2.263),(1.521,1.283,1.887,.867,1.985),(1.58,1.394,1.747,.883,1.842),(1.803,1.666,1.36,.901,1.465),(1.957,1.957,1.239,.932,1.271),(2.181,2.181,1.177,.921,1.199),(R,R,1.074,.838,1.074)]
def cabin(k):
    order=[range(19),[0,1,2,4,5,7,8,9,10,12,14,15,16,18],[0,2,7,9,12,15,16,18]][k]
    across=[[0,.22,.46,.66,.828,.909,.963,1],[0,.91,1],[0,1]][k]
    for s in [-1,1]:
        def cross(i,u):
            x,X,z,w,m=roofline[i]
            if i==18:return fascia(1,u,1,s)
            arc=interp(i,[(0,-.05),(1,0),(9,0),(12,.159),(15,.174),(17,.086)])
            return X+arc*(1-u*u),w*s*u,m+(z-m)*u**4
        def rail(i):
            x,X,z,w,m=roofline[i];p=sill(x,s);q=cross(i,1)
            if k==2:return [p,q]
            def pt(t):
                a,b,c=mix(p,q,t)
                return a,b+s*.025*sin(t*pi),c
            upper=min(.926,(2.043-p[2])/max(.01,z-p[2]))
            if i>=13:upper=.863
            if i==15:upper=.445
            return [p,pt(.024),pt(upper),pt(.956),q]
        for i,j in zip(order,order[1:]):
            for a,b in zip(across,across[1:]):
                gl=12<=i<15 and (b<=.92 or k==2)
                panel([cross(i,a),cross(i,b),cross(j,b),cross(j,a)],15 if gl else 6,(0,0,1),'glass' if gl else 'body',True)
            A=rail(i);B=rail(j)
            for l in range(len(A)-1):
                gl=9<=i<15 and (l==1 if k<2 else True)
                code=15 if gl else 1 if k<2 and 9<=i<15 and l==0 else 6
                panel([A[l],A[l+1],B[l+1],B[l]],code,(0,s,.26),'glass' if gl else 'body',True)
            if not k and i<8:
                for t in [.862,.904]:
                    def fold(r):
                        x,y,z=mix(r[1],r[2],t)
                        return x,y+.005*s,z
                    ribbon([fold(A),fold(B)],[(x,y+.006*s,z+.014) for x,y,z in [fold(A),fold(B)]],6,(0,s,.1))
            if k<2 and i<15:
                for t in ([1,2] if i>=9 else [2,3]):
                    a,b=A[t],B[t]
                    ribbon([a,b],[(x,y+.003*s,z-.021) for x,y,z in (a,b)],1 if i>=9 else 11 if t==2 else 6,(0,s,0))
            if k==0 and i in (0,4,7,9,13):
                ribbon(A[:4],[(x+.011,y+.004*s,z) for x,y,z in A[:4]],1 if i!=4 or s<0 else 10,(0,s,0))
            if k<2 and i<8:
                for t in ([.076,.183] if s<0 and i<5 else [.076]):
                    def pt(i,t):
                        a,b,c=mix(rail(i)[1],rail(i)[2],t)
                        return a,b+s*.008,c
                    ribbon([pt(i,t),pt(j,t)],[pt(i,t+.039),pt(j,t+.039)],1 if t>.1 else 10,(0,s,0))
        for a,b in zip(across,across[1:]):
            panel([fascia(-1,a,1,s),fascia(-1,b,1,s),cross(0,b),cross(0,a)],6,(-1,0,0),sm=True)
        if k<2:
            for i in ([.21,.43,.65,.82] if not k else [.65]):
                A=[cross(j,i) for j in [2,3,7,9]]
                ribbon(A,[(x,y+s*.016,z+.014) for x,y,z in A],6,(0,0,1))
                ribbon([(x,y+s*.016,z+.014) for x,y,z in A],[(x,y+s*.039,z+.013) for x,y,z in A],6,(0,0,1))
                ribbon([(x,y+s*.039,z+.013) for x,y,z in A],[(x,y+s*.056,z) for x,y,z in A],6,(0,0,1))
def frontback(k):
    for f in [1,-1]:
        for s in [-1,1]:
            for u,v in zip(ends(f,k),ends(f,k)[1:]):
                for a,b in zip(levels(k),levels(k)[1:]):
                    P=[fascia(f,t,z,s) for t,z in [(u,a),(v,a),(v,b),(u,b)]]
                    part=('indicator_L' if s>0 else 'indicator_R') if a>=.7 and u>=.79 else ('lights_front' if f==1 else 'lights_rear') if a>=.7 else 'body'
                    panel(P,end if f>0 else 0 if a<.31 else 6,(f,.3*s,0),part,True)
            if k==2:continue
            def slab(rows,col,part='body',d=.012):
                def locate(u,z):
                    a,b,c=fascia(f,u,(z-.192)/(belt(R if f>0 else L)-.192),s)
                    return a+f*d,b,c
                ribbon([locate(u,a) for u,a,b in rows],[locate(u,b) for u,a,b in rows],col,(f,.3*s,0),part)
            if f>0:
                rows=[(.515,.798,.912),(.687,.805,.948),(.792,.823,.968),(.903,.858,.991),(1,.898,1.016)]
                slab(rows,1,'lights_front')
                slab([(u,b-.042,b-.019) for u,a,b in rows],14,'lights_front',.02)
                slab([(.903,.888,.916),(1,.93,.966)],5,'indicator_L' if s>0 else 'indicator_R',.021)
                def wing(x,z):
                    a,b,c=skin(x,z,s)
                    return (a,b+.011*s,c)
                A=[wing(x,z) for x,z in [(2.426,.898),(2.28,.953),(2.15,1.022)]]
                B=[wing(x,z) for x,z in [(2.426,1.016),(2.28,1.03),(2.15,1.026)]]
                ribbon(A,B,1,(0,s,0),'lights_front')
                ribbon([(x,y+.004*s,z-.016) for x,y,z in B],[(x,y+.004*s,z-.039 if x>2.2 else z-.016) for x,y,z in B],14,(0,s,0),'lights_front')
                if not k:
                    for u,z in [(.587,.838),(.71,.858),(.825,.883)]:
                        slab([(u-.039,z-.022,z+.027),(u+.038,z-.016,z+.034)],2,'lights_front',.019)
                        slab([(u-.024,z-.012,z+.013),(u+.018,z-.008,z+.019)],12,'lights_front',.023)
                    for z in [.54,.607,.673,.742,.805,.878]:
                        slab([(u,z,z+.016) for u in [0,.166,.326,.46]],11)
                    for z in [.759,.806]:
                        slab([(0,z+.042,z+.066),(.122,z-.018,z+.007)],8,d=.036)
            else:
                slab([(.827,.539,1.259),(.96,.54,1.26),(1,.571,1.245)],4,'lights_rear')
                for z in [.754,1.034]:
                    slab([(.838,z,z+.081),(.955,z,z+.082),(1,z+.005,z+.074)],14,'lights_rear',.022)
                for z in [.648,1.12,2.127]:
                    x=-2.65 if z<1.239 else -2.626
                    panel([(x,s*y,z+h) for y,h in [(.759,0),(.885,0),(.885,.055),(.759,.055)]],7,(-1,0,0))
                # Rear doors, recessed upper pressings
                def rearpoint(y,z):
                    t=(z-1.239)/1.16
                    return (-2.655+.021*t+.053*(y/.94)**5,s*y,z)
                for dy in [0,.789]:
                    ribbon([rearpoint(dy,z) for z in [1.239,1.86,2.31]],[rearpoint(dy+.011,z) for z in [1.239,1.86,2.31]],1,(-1,0,0))
                slab([(0,.518,1.239),(.012,.518,1.239)],1)
                slab([(.82,.521,1.239),(.831,.521,1.239)],1)
                for z in [1.269,2.157,2.308]:
                    ribbon([rearpoint(u,z) for u in [.026,.368,.694,.776]],[rearpoint(u,z+.01) for u in [.026,.368,.694,.776]],7 if z<2.2 else 1,(-1,0,0))
                if not k:
                    for u in [.046,.722]:
                        ribbon([rearpoint(u,z) for z in [1.269,2.157]],[rearpoint(u+.006,z) for z in [1.269,2.157]],7,(-1,0,0))
                    panel([rearpoint(u,z) for u,z in [(0,2.323),(.169,2.323),(.169,2.362),(0,2.362)]],4,(-1,0,0),'lights_rear')
                slab([(.028,1.014,1.095),(.21,1.014,1.095)],1)
        if k<2:
            x,z,y=(2.7065,.489,0) if f>0 else (-2.667,.784,.379)
            A=[(x,y+a,z+b) for a,b in [(-.26,-.055),(.26,-.055),(.26,.055),(-.26,.055)]]
            panel(A,14,(f,0,0))
            ribbon(A,[(x-f*.042,b,c) for a,b,c in A],0,(f,0,0),loop=True)

def wheels(k):
    n=[28,16,8][k]
    profile=[[(.303,-.106),(.345,-.083),(.354,.068),(.349,.094),(.29,.108),(.222,.105),(.213,.11),(.202,.096),(.19,.019)],[(.348,-.102),(.354,.086),(.217,.103)],[(.354,-.102),(.354,.106)]][k]
    def p(i,j):
        r,y=profile[i];a=2*pi*j/n
        return r*sin(a),y,r*cos(a)
    def disk(q):return 1156+339*q[0],1906+339*q[2]
    for i in [0,len(profile)-1]:
        panel([p(i,j) for j in range(n)],disk if i else 0,(0,1 if i else -1,0),'wheel_FL')
    for i in range(len(profile)-1):
        for j in range(n):
            pts=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)]
            t=2*pi*(j+.5)/n;dr=profile[i][0]-profile[i+1][0];dy=profile[i+1][1]-profile[i][1]
            uv=patch(850+420*j/n,1711,420/n,25) if (i==1 and k==0 or i==0 and k) else disk if i<=4 else 8 if i==5 else 11
            panel(pts,uv,(dy*sin(t),dr,dy*cos(t)),'wheel_FL',True)
    if k==0:
        def circle(r,y):return [(r*cos(j*pi/16),y,r*sin(j*pi/16)) for j in range(32)]
        for a,b,c in [((.206,.096),(.151,.073),2),((.151,.073),(.115,.101),8),((.115,.101),(.094,.112),10)]:
            ribbon(circle(*a),circle(*b),c,(0,1,0),'wheel_FL',loop=True)
        panel(circle(.094,.112),7,(0,1,0),'wheel_FL')
        for j in range(15):
            a=2*pi*j/15
            def spot(r,w,h,y,code):
                panel([((r+h*cos(i*pi/4))*cos(a)-w*sin(i*pi/4)*sin(a),y,(r+h*cos(i*pi/4))*sin(a)+w*sin(i*pi/4)*cos(a)) for i in range(8)],code,(0,1,0),'wheel_FL')
            spot(.156,.021,.014,.089,1)
            if j%3==0:spot(.073,.012,.012,.115,2)
def mirrors(k):
    for s in [-1,1]:
        for z in ([1.264,1.464] if k==0 else [1.32]):
            A=[(1.472+.054*cos(i*pi/(4 if not k else 2)),s*.956,z+.024*sin(i*pi/(4 if not k else 2))) for i in range(8 if not k else 4)]
            ribbon(A,[(x-.082,s*1.162,b) for x,y,b in A],0,(0,s,0),loop=True)
        n=[14,7,4][k]
        def ring(z,r):return [(1.394+.081*r*cos(t*2*pi/n),s*(1.15+.104*r*sin(t*2*pi/n)/max(sin(j*2*pi/n) for j in range(n))),z) for t in range(n)]
        rows=[ring(z,r) for z,r in ([(1.139,.64),(1.161,1),(1.279,1),(1.307,1),(1.528,1),(1.561,.743)] if not k else [(1.14,1),(1.55,1)])]
        for i,(a,b) in enumerate(zip(rows,rows[1:])):
            for j in range(n):
                t=(j-.5)*2*pi/n
                panel([a[j-1],a[j],b[j],b[j-1]],12 if cos(t)<-.61 else 5 if i==2 else 1,(cos(t),s*sin(t),0),sm=True)
        for A,d in [(rows[0],-1),(rows[-1],1)]:panel(A,0,(0,0,d))
def generate(k):
    global data,current
    current=k
    data={name:([],[],[],[],{}) for name in parts}
    sidebody(k);cabin(k);frontback(k);wheels(k);mirrors(k)
    build(k)
def studio():
    s.world=bpy.data.worlds.new('Studio');s.world.use_nodes=True
    # Panoramic soft boxes reflected on clearcoat and glazing.
    y,x=np.mgrid[0:384,0:768]
    e=(y/384-.5)*pi;a=x/768*2*pi
    base=.058+.18*np.clip(e*2,0,1)+.14*np.clip(-e*5,0,1)
    for pos,z,w,h,power in [(1.4,.33,.79,.095,3.8),(4.36,.41,1.05,.14,3.6),(5.6,.02,.28,.14,1.2),(3.1,.07,.29,.26,1.3),(2.2,1.05,1.68,.22,2.1),(5.7,1.16,.52,.21,2.6)]:
        base+=power*np.exp(-((a-pos)/w)**12-((e-z)/h)**8)
    rgba=np.ones((384,768,4),'f');rgba[:,:,:3]=base[:,:,None]*[.9,.97,1.11]
    env=bpy.data.images.new('Softboxes',768,384,float_buffer=True);env.pixels.foreach_set(rgba.ravel())
    nt=s.world.node_tree
    tex=nt.nodes.new('ShaderNodeTexEnvironment');tex.image=env
    nt.links.new(tex.outputs[0],nt.nodes.get('Background').inputs[0])
    s.render.resolution_x=720;s.render.resolution_y=450;s.render.resolution_percentage=100
    bpy.ops.mesh.primitive_plane_add(size=1800,location=(0,0,-.0005))
    bpy.context.object.data.materials.append(material('Sol',(.104,.116,.135)))
    for pos,power,size in [((3,-3,5),425,4),((-3,2,4),540,3),((2,0,6),430,5)]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        l=bpy.context.object;l.data.energy=power;l.data.size=size;l.data.shape='RECTANGLE';l.data.size_y=.86
        l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add();s.camera=bpy.context.object;s.camera.data.type='PERSP'
def render(name,d,w,target=(0,0,1.26)):
    cam=s.camera;cam.location=Vector(target)+Vector(d)*1.65;cam.data.lens=36*Vector(d).length*1.65/w
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(root/'rendus'/('fourgon_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
generate(0)
if '--test' in sys.argv:
    generate(1);generate(2)
if preview:
    studio()
    render('01_avant',(3.6,-4,1.75),7.17)
    render('01_profil',(0,-4,.3),6.31)
    render('01_arriere',(-3,4,1.4),7.17)


if not preview and '--test' not in sys.argv:
    exec(compile((root/'scripts'/'fourgon_finition.py').read_text(encoding='utf-8-sig'),'fourgon_finition.py','exec'))
