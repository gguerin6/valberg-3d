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
    if name.startswith('wheel'):e.location=(1.217 if name[-2]=='F' else -1.323,.761 if name[-1]=='L' else -.761,.311)
N=2048
def side(p):return (660+p[0]*310,16+p[2]*310)
def top(p):return (535+p[0]*246,707+p[1]*246)
def end(p):return ((1580 if p[0]>0 else 1580)+p[1]*310,(0 if p[0]>0 else 295)+p[2]*310)
def patch(x,y,w,h):return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
def face(points,uv,hint,part='body',smooth=False):
    vs,fs,us,ss,lookup=data[part]
    coords=list(map(uv,points)) if callable(uv) else uv
    if part=='glass':
        coords=[(1150+180*p[0],1100+180*p[1]) for p in points] if uv is top else [(336+180*p[0],849+180*p[2]) for p in points]
        if uv is side and current==2:coords=[(336+180*p[0],1001+180*p[2]) for p in points]
    idx=[]
    for p in points:
        key=tuple(round(float(v),6) for v in p)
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
L,R=-1.878,1.821
rear,front=-1.323,1.217
def mix(a,b,t):return tuple((1-t)*u+t*v for u,v in zip(a,b))
def blend(a,b,t):return a+(b-a)*t
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def belt(x):return interp(x,[(L,.984),(-1.704,1.045),(-1.45,1.07),(-1.18,1.069),(-.7,1.044),(0,1.005),(.7,.967),(.91,.935),(1.13,.887),(1.42,.854),(1.62,.832),(R,.778)])
def width(x):return interp(x,[(L,.737),(-1.81,.788),(-1.71,.821),(-1.52,.849),(-1.32,.856),(-1.04,.833),(-.72,.811),(-.22,.805),(.32,.803),(.76,.815),(.98,.837),(1.23,.85),(1.47,.84),(1.65,.814),(1.75,.785),(R,.752)])
def sill(x,s):return (x,width(x)*s,belt(x))
def ink(i,n=4):
    a=1560+50*(i%9);b=850+55*(i//9)
    return [(a+14*cos(j*2*pi/n),b+14*sin(j*2*pi/n)) for j in range(n)]
# 0 liner 1 piano 2 aluminium 3 LED 4 ruby 5 amber 6 silver paint 7 shadow
# 8 satin alloy 9 brake 10 rim 11 brushed graphite 12 projector 13 tread 14 clear
def panel(ps,code,normal,part='body',sm=False):
    face(ps,ink(code,len(ps)) if isinstance(code,int) else code,normal,part,sm)
def ribbon(A,B,code,normal,part='body',sm=True,loop=False):
    for i in range(0 if loop else 1,len(A)):
        panel([A[i-1],A[i],B[i],B[i-1]],code,normal,part,sm)
def skin(x,z,s):
    t=(z-.135)/(belt(x)-.135)
    d=interp(t,[(0,-.038),(.065,-.01),(.12,-.004),(.2,-.01),(.36,-.009),(.56,.012),(.715,.032),(.75,.035),(.785,.034),(.91,.021),(.975,.009),(1,0)])
    return (x,(width(x)+d)*s,z)
def zone(x,z,s):
    a,b,c=skin(x,z,s)
    return (a,s*(.865-.021*max(0,(abs(x)-1.51)/.22)),c)
def ends(f,k):
    # graduated bumper offsets across the width, with distinct lip and chin
    return ([0,.22,.405,.49,.57,.67,.758,.855,.94,1] if k==0 else [0,.49,.79,1] if k==1 else [0,.48,.81,1])
def levels(k):return [[0,.065,.132,.21,.38,.547,.601,.69,.746,.854,.935,1],[0,.14,.56,.7,.92,1],[0,.7,1]][k]
def fascia(f,u,t,s):
    x=R if f>0 else L
    z=.135+(belt(x)-.135)*t
    corner=skin(x,z,s)
    rise=(.012 if f==1 else .018)*(1-u*u)
    ramp=interp(t,[(0,.91),(.065,.961),(.132,.79),(.21,.82),(.38,.91),(.547,.941),(.601,.94),(.69,.904),(.746,.83),(.854,.72),(.935,.711),(1,.601)] if f>0 else [(0,.45),(.132,.82),(.38,1),(.547,.88),(.69,.69),(.746,.664),(.935,.558),(1,.51)])
    if current==2 and t==.7:ramp=1
    if current==1 and ((f>0 and t==.56) or (f<0 and t==.56)):ramp=1
    dx=(2.025-abs(x))*(1-.41*u*u-.59*u**5)*ramp
    return (x+f*dx,corner[1]*u,z+rise*t)
def sidebody(k):
    n=[16,6,3][k]
    for s in [-1,1]:
        chain=[]
        def add(x,z=.135,q=None):
            chain.append((skin(x,z,s),q or skin(x,z,s)))
        add(L)
        for center in (rear,front):
            rad=.35 if k<2 else .368
            for i in range(-1,n+2):
                t=pi*(1-max(0,min(i,n))/n)
                z=.315 if 0<=i<=n else .135
                X=center+cos(t)*(rad+(.012 if z<.2 else 0))
                Z=z+sin(t)*rad
                X2=X+.047*cos(t);Z2=Z+.054*sin(t)
                a=zone(X,Z,s);b=zone(X2,Z2,s)
                chain.append((a,b if k<2 else a))
            if center==rear and k<2:
                for x in ([-.82,-.56,-.22,.21,.56,.74] if k==0 else [-.35,.38]):add(x)
        if k<2:add(1.74)
        add(R)
        def row(p):
            x,y,z=p
            if x in (L,R) and k==0:return [fascia(1 if x==R else -1,1,t,s) for t in levels(k)]
            ts=[[0,.055,.12,.19,.365,.54,.659,.714,.754,.824,.962,1],[0,.25,.77,1],[0,1]][k]
            out=[p]
            for t in ts[1:-1]:
                Z=blend(z,belt(x),t)
                a,b,c=skin(x,Z,s)
                # Raised shoulder and lower scallop terminating at the arches.
                bow=max(0,1-(x/.95)**4)
                d=.007*math.exp(-((Z-(.763-.038*x))/.04)**2)-.024*bow*math.exp(-((Z-(.332-.072*x))/.102)**2)
                out.append((x,b+d*s,Z))
            return out+[sill(x,s)]
        for (a,A),(b,B) in zip(chain,chain[1:]):
            if a!=A and b!=B and abs(a[0]-b[0])<.21:
                panel([a,b,B,A],1,(0,s,0),sm=True)
            ribbon(row(A),row(B),side,(0,s,0))
            c=(a[0],.619*s,a[2]);d=(b[0],.619*s,b[2])
            panel([a,b,d,c],0,(b[2]-a[2],0,a[0]-b[0]))
            if k<2 and max(a[2],b[2])>.14:panel([c,d,(d[0],d[1],.135),(c[0],c[1],.135)],0,(0,s,0))
        if k==0:
            # Thin streak over the lower rocker panel.
            A=[(q,(width(q)-.012)*s,.191+.018*(q+.1)) for q in [-.932,-.71,-.24,.32,.71,.806]]
            B=[(x,y+.009*s,z+.022) for x,y,z in A]
            ribbon(A,B,6,(0,s,0))
    panel([(L,-.619,.135),(R,-.619,.135),(R,.619,.135),(L,.619,.135)],0,(0,0,-1))
# Stations defined at the waist, daylight opening, cant rail and crown.
roofline=[
(L,L,.984,.737,1.002),
(-1.79,-1.797,1.062,.74,1.091),
(-1.667,-1.63,1.162,.697,1.214),
(-1.526,-1.423,1.31,.648,1.361),
(-1.352,-1.31,1.366,.619,1.402),
(-1.225,-1.194,1.389,.604,1.417),
(-1.184,-1.139,1.397,.606,1.426),
(-.934,-.943,1.411,.602,1.442),
(-.31,-.42,1.425,.615,1.46),
(-.214,-.312,1.423,.617,1.459),
(-.052,-.188,1.418,.621,1.454),
(.28,.019,1.394,.637,1.431),
(.525,.209,1.338,.664,1.378),
(.665,.367,1.254,.691,1.29),
(.761,.55,1.136,.729,1.182),
(.848,.813,.991,.77,1.014),
(.966,.975,.947,.796,.952),
(1.158,1.158,.926,.796,.936),
(1.427,1.427,.89,.794,.907),
(1.617,1.617,.858,.777,.861),
(1.746,1.746,.814,.763,.817),
(R,R,.778,.752,.79)]
def cabin(k):
    order=[range(len(roofline)),[0,1,3,5,6,8,9,11,12,15,16,18,20,21],[0,1,4,9,12,16,21]][k]
    across=[[0,.32,.62,.795,.876,.923,.967,1],[0,.9,1],[0,1]][k]
    def rail(i,s):
        x,X,z,w,m=roofline[i]
        p=sill(x,s);q=(X,s*w,z)
        if k==2:return [p,q]
        t=.092 if i==6 else .035
        u=.716 if i==6 else .91
        if i==14:u=.812
        if i==15:u=.561
        a=mix(p,q,t);b=mix(p,q,u)
        def lift(pt,dy):return pt[0],pt[1]+dy*s,pt[2]
        if i<4 or i>15 or k==1:return [p,a,b,q]
        return [p,lift(a,.008),lift(b,.009),q]
    for s in [-1,1]:
        def cross(i,u):
            x,X,z,w,m=roofline[i]
            if i in (0,21):
                f=-1 if i==0 else 1
                knots=ends(f,k)
                l=max(t for t in knots if t<=u);r=min(t for t in knots if t>=u)
                return mix(fascia(f,l,1,s),fascia(f,r,1,s),(u-l)/(r-l) if r>l else 0)
            f=interp(i,[(0,0),(1,-.068),(3,-.057),(6,0),(11,0),(12,.09),(15,.123),(16,.074),(18,.048),(20,.08),(21,0)])
            crease=(.014*math.exp(-((u-.797)/.091)**2)-.012*math.exp(-((u-.595)/.11)**2)) if 17<=i<=20 else 0
            return X+f*(1-u*u),w*s*u,m+(z-m)*(.52*u*u+.48*u**6)+crease
        for i,j in zip(order,order[1:]):
            for a,b in zip(across,across[1:]):
                glasszone=(1<=i<3 or 12<=i<16) and (b<=.925 or k==2)
                code=top if glasszone or i>=16 or i==0 or b>.925 else 6
                points=[cross(i,a)]
                if i==0:points.extend(cross(i,t) for t in ends(-1,k) if a<t<b)
                points.extend([cross(i,b),cross(j,b)])
                if j==21:points.extend(cross(j,t) for t in reversed(ends(1,k)) if a<t<b)
                points.append(cross(j,a))
                panel(points,code,(0,0,1),'glass' if glasszone else 'body',True)
            A=rail(i,s);B=rail(j,s)
            for l in range(len(A)-1):
                gl=(6<=i<15 and i!=8 and l==1) if k<2 else 4<=i<16
                code=side if gl else 1 if (6<=i<15 and l==1) else 6
                panel([A[l],A[l+1],B[l+1],B[l]],code,(0,s,.26),'glass' if gl else 'body',True)
            if k==0 and 6<=i<15:
                a,b=A[1],B[1]
                ribbon([a,b],[(x,y+.003*s,z-.012) for x,y,z in (a,b)],1,(0,s,0))
    if k<2:
        # Cantilevered black spoiler, high-mounted stop lamp underneath.
        for s in [-1,1]:
            for a,b in zip(across,across[1:]):
                def lip(t):
                    y=.613*s*t;z=1.421-.05*t*t
                    return [(-1.19,y,z-.003),(-1.568+.112*t*t,y,z-.006),(-1.559+.112*t*t,y,z-.041),(-1.29,y,z-.061)]
                ribbon(lip(a),lip(b),1,(-.2,0,1),loop=True)
            panel(lip(1),1,(0,s,0))
        if not k:panel([(-1.565,-.195,1.385),(-1.565,.195,1.385),(-1.565,.195,1.398),(-1.565,-.195,1.398)],4,(-1,0,0),'lights_rear')
def frontback(k):
    for f in [1,-1]:
        name='lights_front' if f==1 else 'lights_rear'
        for s in [-1,1]:
            us=ends(f,k);ts=levels(k)
            for u,v in zip(us,us[1:]):
                for a,b in zip(ts,ts[1:]):
                    P=[fascia(f,t,z,s) for t,z in [(u,a),(v,a),(v,b),(u,b)]]
                    lamp=a>=.69 and a<.94 and u>=.405
                    piece=('indicator_L' if s==1 else 'indicator_R') if lamp and u>=.79 else name if lamp else 'body'
                    panel(P,(lambda p:(end(p)[0],end(p)[1]+1290)) if k and f>0 else end,(f,.3*s,0),piece,True)
            if k==2:continue
            # Envelope follows the swept nose, including the front edge of the fender.
            def locate(u,v,depth):
                X,Y,Z=fascia(f,min(1,u),v,s)
                if u>1:
                    X-=f*(u-1)*.72
                    X=max(L,min(R,X))
                    Y=skin(X,blend(.135,belt(X),v),s)[1]
                    Z=blend(.135,belt(X),v)
                depth*=.54
                t=smooth((u-.62)/.51)
                return min(2.025,max(-2.025,X+f*(1-t)*depth)),Y+s*t*depth,Z
            def band(seq,code,depth=0,part='body'):
                A=[locate(u,a,depth) for u,a,b in seq];B=[locate(u,b,depth) for u,a,b in seq]
                ribbon(A,B,code,(f,s*.51,0),part)
            if not k:
                if f>0:
                    lamp=[(.581,.78,.797),(.69,.685,.849),(.87,.698,.908),(.973,.714,.943),(1,.754,.956),(1.095,.843,.965),(1.245,.958,.964)]
                else:
                    lamp=[(0,.757,.904),(.469,.755,.911),(.761,.754,.941),(.91,.762,.956),(1,.769,.958),(1.133,.821,.941),(1.205,.882,.921),(1.232,.902,.904)]
                band(lamp,1,.022,name)
                for edge in [1,2]:
                    A=[locate(t[0],t[edge],.022) for t in lamp]
                    B=[locate(t[0],t[edge]+(.008 if edge==2 else -.008),-.006) for t in lamp]
                    ribbon(A,B,11,(f,s*.3,1 if edge==2 else -1),name)
                if f>0:
                    for m in range(3):
                        u=.673+.104*m;v=.742+.037*m
                        band([(u,v,v+.078),(u+.027,v-.009,v+.084),(u+.088,v-.001,v+.09)],11,.033,name)
                        band([(u+.008,v+.024,v+.068),(u+.074,v+.023,v+.079)],12,.04,name)
                        band([(u+.024,v+.026,v+.07),(u+.062,v+.026,v+.074)],3,.043,name)
                        band([(u+.008,v+.004,v+.013),(u+.082,v+.002,v+.012)],2,.043,name)
                    band([(.695,.723,.731),(.857,.725,.736),(.96,.75,.759)],8,.043,name)
                    # Moulded gloss black surrounds under the headlamp units.
                    rails=[(.13,.711,.803),(.225,.732,.899),(.395,.749,.957),(.51,.762,.986),(.615,.767,.978)]
                    rows=[]
                    for v,a,b in rails:
                        rows.append([locate(blend(a,b,t),v+.017*t,.024) for t in (0,.25,.6,1)])
                    for a,b in zip(rows,rows[1:]):ribbon(a,b,1,(1,s*.6,0))
                    for j in [0,-1]:
                        ribbon([r[j] for r in rows],[locate(u if j==0 else w,v if j==0 else v+.017,-.008) for v,u,w in rails],0,(1,s*.6,0))
                    for m in range(3):
                        u=.828+.053*m
                        pts=[(u,.59+.012*m,.014),(u+.008,.523+.01*m,.016),(u-.012,.398+.018*m,.016),(u-.062,.165+.031*m,.009)]
                        for (a,b,w),(c,d,h) in zip(pts,pts[1:]):
                            ribbon([locate(a-w,b,.045),locate(a+w,b,.045)],[locate(c-h,d,.045),locate(c+h,d,.045)],3,(1,s*.6,0),name)
                else:
                    for l in range(3):
                        seq=[]
                        for u,a,b in lamp[2:]:
                            c=a+(b-a)*(.215+.271*l)
                            seq.append((u,c,c+min(.014,(b-a)*.105)))
                        band(seq,4,.034,name)
            if f>0:
                band([(.897,.743,.749),(.985,.768,.775),(1.05,.805,.81)],12,.042,'indicator_L' if s>0 else 'indicator_R')
                if not k:
                    band([(0,.02,.067),(.365,.022,.069),(.54,.022,.073),(.69,.019,.027)],1,.013)
            else:
                band([(.743,.092,.121),(.842,.101,.122),(.874,.111,.117)],4,.017,name)
                if not k:
                    band([(0,.008,.065),(.354,.014,.078),(.751,.01,.025)],1,.014)
        if k<2:
            z=.438 if f>0 else .353
            X=2.025
            p=[(-.257,-.057),(.257,-.057),(.267,-.047),(.267,.047),(.257,.057),(-.257,.057),(-.267,.047),(-.267,-.047)]
            A=[(f*X,y,z+h) for y,h in p];B=[(f*(X-.049),y,z+h) for y,h in p]
            panel(A,14,(f,0,0))
            for i in range(len(p)):
                y,h=p[i];panel([A[i-1],A[i],B[i],B[i-1]],0,(0,y,h))
    if k<2:
        # Raised shield following the centre of the nose.
        outline=[(-.071,.068),(0,.073),(.071,.068),(.068,-.006),(.057,-.033),(.029,-.059),(0,-.078),(-.029,-.059),(-.057,-.033),(-.068,-.006)]
        A=[(2.025-.102*(z+.078),y*.876,.577+z*.929) for y,z in outline]
        B=[(x-.038,y*.96,z) for x,y,z in A]
        panel(A,lambda q:(1715+1027*q[1],1052+968*(q[2]-.577)),(1,0,0))
        for j in range(len(A)):
            panel([A[j-1],A[j],B[j],B[j-1]],2,(0,outline[j][0],outline[j][1]))
        # Hatch lettering.
        panel([(-1.986,-.236,.832),(-1.986,.236,.832),(-1.981,.236,.874),(-1.981,-.236,.874)],[(2000,1174),(1560,1174),(1560,1222),(2000,1222)],(-1,0,0))
def wheels(k):
    n=[32,16,6][k]
    profile=[[(.278,-.098),(.308,-.073),(.311,.058),(.302,.084),(.269,.104),(.221,.102),(.215,.108),(.193,.058)],[(.305,-.095),(.311,.083),(.215,.105)],[(.311,-.1),(.311,.1)]][k]
    def p(i,j):
        r,y=profile[i];a=2*pi*j/n
        return r*sin(a),y,r*cos(a)
    def disk(q):return 1310+455*q[0],783+455*q[2]
    for i in [0,len(profile)-1]:
        panel([p(i,j) for j in range(n)],disk if i else 0,(0,1 if i else -1,0),'wheel_FL')
    for i in range(len(profile)-1):
        for j in range(n):
            pts=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)]
            t=2*pi*(j+.5)/n;dr=profile[i][0]-profile[i+1][0];dy=profile[i+1][1]-profile[i][1]
            uv=patch(1510+450*j/n,712,450/n,28) if (i==1 and k==0 or i==0 and k) else disk if i<=4 else 8 if i==5 else 11
            panel(pts,uv,(dy*sin(t),dr,dy*cos(t)),'wheel_FL',True)
    if k==0:
        for i in range(4):
            a=2*pi*i/4+.13
            def spoke(r,t,y):return r*cos(a)-t*sin(a),y,r*sin(a)+t*cos(a)
            for sg in (-1,1):
                shape=[(.044,.002,.107),(.105,-.003,.106),(.194,.018,.104),(.153,.119,.105),(.103,.061,.092),(.043,.027,.104)]
                P=[spoke(r,sg*t,y) for r,t,y in shape]
                panel(P,1,(0,1,0),'wheel_FL')
                outer=[spoke(r,sg*t,y) for r,t,y in [(.046,.001,.108),(.098,-.005,.111),(.193,.018,.108),(.185,.047,.108),(.102,.019,.111)]]
                panel(outer,8,(0,1,0),'wheel_FL')
                panel([spoke(r,sg*t,.109) for r,t in [(.188,.039),(.184,.057),(.155,.119),(.142,.114)]],2,(0,1,0),'wheel_FL')
                for j in (1,2,4,5):
                    a1=P[j-1];a2=P[j]
                    panel([a1,a2,(a2[0],.059,a2[2]),(a1[0],.059,a1[2])],11,(-sin(a)*sg,0,cos(a)*sg),'wheel_FL')
        for r,y,code in [(.053,.113,1),(.029,.116,11)]:
            q=[(r*cos(t*pi/6),y,r*sin(t*pi/6)) for t in range(12)]
            panel(q,code,(0,1,0),'wheel_FL')
            for j in range(len(q)):
                A,B=q[j-1],q[j]
                panel([A,B,(B[0],y-.026,B[2]),(A[0],y-.026,A[2])],11,(A[0],0,A[2]),'wheel_FL')
def aerial(k):
    if k:return
    q=[(-1.26,1.426),(-1.249,1.457),(-1.234,1.46),(-1.103,1.431)]
    for s in [-1,1]:
        A=[(x,s*.021,z) for x,z in q]
        panel(A,1,(0,s,0))
    ribbon([(x,-.021,z) for x,z in q],[(x,.021,z) for x,z in q],1,(0,0,1),loop=True)
def mirrors(k):
    for s in [-1,1]:
        n=[10,4,3][k]
        prof=[(.751,.735,.994,.036,.019),(.875,.719,1.007,.044,.022),(.896,.688,1.057,.081,.05),(.976,.667,1.07,.101,.054),(.998,.659,1.068,.077,.041),(1.001,.66,1.068,.056,.03)]
        rings=[]
        for i in ([0,1,2,3,4,5] if not k else [0,2,4] if k==1 else [0,4]):
            y,x,z,w,h=prof[i]
            rings.append([(x+w*cos(2*pi*j/n),s*y,z+h*sin(2*pi*j/n)) for j in range(n)])
        for a,b in zip(rings,rings[1:]):
            for j in range(n):
                t=2*pi*(j-.5)/n
                panel([a[j-1],a[j],b[j],b[j-1]],12 if cos(t)<-.8 and abs(a[0][1])>.9 else 1,(cos(t),0,sin(t)),sm=True)
        panel(rings[-1],1,(0,s,0))
def generate(k):
    global data,current
    current=k
    data={name:([],[],[],[],{}) for name in parts}
    sidebody(k);cabin(k);frontback(k);wheels(k);mirrors(k);aerial(k)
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
    s.render.resolution_x=960;s.render.resolution_y=600;s.render.resolution_percentage=100
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,-.0005))
    bpy.context.object.data.materials.append(material('Sol',(.153,.166,.183)))
    for pos,power,size in [((3,-3,5),425,4),((-3,2,4),540,3),((2,0,6),430,5)]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        l=bpy.context.object;l.data.energy=power;l.data.size=size;l.data.shape='RECTANGLE';l.data.size_y=.86
        l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add();s.camera=bpy.context.object;s.camera.data.type='PERSP'
def render(name,d,w,target=(0,0,.7)):
    cam=s.camera;cam.location=Vector(target)+Vector(d)*1.65;cam.data.lens=36*Vector(d).length*1.65/w
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(root/'rendus'/('208_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
generate(0)
if '--test' in sys.argv:
    generate(1);generate(2)
if preview:
    studio()
    render('01_avant',(3.6,-4,1.75),5.18)
    render('01_profil',(0,-4,.3),4.8)
    render('01_arriere',(-3,4,1.4),5.18)


if not preview and '--test' not in sys.argv:
    exec(compile((root/'scripts'/'208_finition.py').read_text(encoding='utf-8-sig'),'208_finition.py','exec'))













