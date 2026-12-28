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
    if name.startswith('wheel'):e.location=(1.4825 if name[-2]=='F' else -1.3475,(.775 if name[-2]=='F' else .7775)*(1 if name[-1]=='L' else -1),.334)
N=2048
def side(p):return (373+p[0]*152,1825+p[2]*152)
def end(p):return (1845+p[2]*163,(152 if p[0]>0 else 461)+p[1]*163)
def patch(x,y,w,h):return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]
def face(points,uv,hint,part='body',smooth=False):
    vs,fs,us,ss,lookup=data[part]
    coords=list(map(uv,points)) if callable(uv) else uv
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
L,R=-2.172,2.045
rear,front=-1.3475,1.4825
def mix(a,b,t):return tuple((1-t)*u+t*v for u,v in zip(a,b))
def blend(a,b,t):return a+(b-a)*t
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def belt(x):return interp(x,[(L,1.064),(-2,1.102),(-1.73,1.119),(-1.21,1.122),(-.74,1.108),(-.1,1.083),(.56,1.045),(1.21,1.007),(1.46,.969),(1.78,.902),(R,.832)])
def width(x):return interp(x,[(L,.788),(-2,.843),(-1.73,.862),(-1.35,.869),(-.77,.858),(-.17,.854),(.71,.852),(1.12,.858),(1.49,.869),(1.74,.854),(1.947,.811),(R,.773)])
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
    t=(z-.155)/(belt(x)-.155)
    d=interp(t,[(0,-.041),(.071,-.008),(.132,-.003),(.196,-.009),(.376,.007),(.59,.019),(.74,.018),(.92,.009),(1,0)])
    return x,(width(x)+d)*s,z
def zone(x,z,s):
    return x,s*(.8975-.016*max(0,(abs(x)-1.51)/.36)),z
def ends(f,k):return [[0,.088,.22,.35,.467,.552,.638,.726,.822,.91,.966,1],[0,.49,.79,1],[0,.48,.81,1]][k]
def levels(k):return [[0,.058,.103,.188,.31,.405,.536,.645,.702,.809,.902,.956,1],[0,.14,.405,.7,.852,1],[0,.405,.7,1]][k]
def fascia(f,u,t,s):
    x=R if f>0 else L
    z=blend(.155,belt(x),t)
    y=skin(x,z,s)[1]
    if f>0:
        q=interp(t,[(0,.63),(.058,.88),(.103,.936),(.31,.949),(.405,.97),(.536,.956),(.645,.909),(.702,.841),(.809,.736),(.902,.684),(.956,.625),(1,.598)])
        arc=.52*u**2+.48*u**5
        rise=-.079*(1-u*u)
    else:
        q=interp(t,[(0,.54),(.058,.84),(.103,.894),(.188,.988),(.31,1),(.405,.948),(.536,.723),(.645,.711),(.702,.69),(.809,.677),(.956,.58),(1,.53)])
        arc=.29*u**2+.71*u**6
        rise=.009*(1-u*u)
    if t==.405 and (current==2 or (current==1 and f<0)):q=1
    return x+f*(2.3825-abs(x))*(1-arc)*q,y*u,z+rise*t
def sidebody(k):
    n=[19,8,4][k]
    for s in [-1,1]:
        chain=[]
        def add(x,z=.155,q=None):
            chain.append((skin(x,z,s),q or skin(x,z,s)))
        add(L)
        if k<2:add(-1.954)
        for center in (rear,front):
            rad=.378 if k<2 else .386
            for i in range(-1,n+2):
                t=pi*(1-max(0,min(i,n))/n)
                z=.334 if 0<=i<=n else .155
                X=center+cos(t)*(rad+(.012 if z<.2 else 0))
                Z=z+sin(t)*rad
                X2=X+.034*cos(t);Z2=Z+.034*sin(t)
                a=zone(X,Z,s);b=zone(X2,Z2,s)
                chain.append((a,b if k<2 else a))
            if center==rear and k<2:
                for x in ([-.863,-.708,-.515,-.201,.107,.416,.724,.958] if k==0 else [-.35,.38]):add(x)
        if k<2:add(1.988)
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
                d=.004*math.exp(-((Z-(.833-.031*x))/.066)**2)-.012*bow*math.exp(-((Z-(.516-.019*x))/.098)**2)
                out.append((x,b+d*s,Z))
            return out+[sill(x,s)]
        for (a,A),(b,B) in zip(chain,chain[1:]):
            if a!=A and b!=B and abs(a[0]-b[0])<.21:
                panel([a,b,B,A],6,(0,s,0),sm=True)
            ribbon(row(A),row(B),side,(0,s,0))
            c=(a[0],.619*s,a[2]);d=(b[0],.619*s,b[2])
            panel([a,b,d,c],0,(b[2]-a[2],0,a[0]-b[0]))
            if k<2 and max(a[2],b[2])>.17:panel([c,d,(d[0],d[1],.155),(c[0],c[1],.155)],0,(0,s,0))
        if k==0:
            # Drop shadow along the lower doors
            A=[skin(q,.307-.009*q,s) for q in [-.857,-.71,-.24,.32,.71,1.043]]
            ribbon(A,[(x,y+.006*s,z+.013) for x,y,z in A],6,(0,s,0))
    panel([(L,-.619,.155),(R,-.619,.155),(R,.619,.155),(L,.619,.155)],0,(0,0,-1))
# Profile from the European Grandis launch views
roofline=[
(L,L,1.064,.788,1.073),
(-2.127,-2.131,1.224,.778,1.242),
(-2.078,-2.016,1.425,.749,1.449),
(-2.022,-1.906,1.527,.727,1.559),
(-1.944,-1.854,1.552,.724,1.588),
(-1.622,-1.611,1.575,.717,1.616),
(-1.197,-1.094,1.597,.716,1.637),
(-1.11,-1.008,1.6,.716,1.64),
(-.609,-.554,1.61,.723,1.651),
(-.145,-.169,1.614,.726,1.655),
(-.033,-.048,1.607,.728,1.649),
(.244,.203,1.569,.743,1.611),
(.407,.387,1.506,.757,1.549),
(.672,.624,1.393,.777,1.437),
(.852,.806,1.292,.8,1.335),
(.901,.858,1.262,.805,1.305),
(1.231,1.162,1.092,.833,1.138),
(1.442,1.442,.997,.843,1.032),
(1.655,1.655,.955,.837,.971),
(1.813,1.813,.912,.814,.915),
(1.943,1.943,.873,.798,.847),
(R,R,.832,.773,.753)]
def cabin(k):
    order=[range(22),[0,1,3,4,5,6,7,9,10,12,14,15,16,18,20,21],[0,1,3,4,9,12,14,16,18,21]][k]
    across=[[0,.25,.49,.657,.77,.864,.921,.96,1],[0,.91,1],[0,1]][k]
    for s in [-1,1]:
        def cross(i,u):
            x,X,z,w,m=roofline[i]
            if i in (0,21):
                f=-1 if i==0 else 1
                knots=ends(f,k)
                l=max(t for t in knots if t<=u);r=min(t for t in knots if t>=u)
                return mix(fascia(f,l,1,s),fascia(f,r,1,s),(u-l)/(r-l) if r>l else 0)
            arc=interp(i,[(0,0),(1,-.089),(4,-.046),(8,0),(11,0),(14,.088),(16,.135),(17,.1),(19,.092),(20,.116)])
            crease=.014*math.exp(-(u/.119)**2) if 17<=i<=20 else 0
            return X+arc*(1-u*u),w*s*u,m+(z-m)*(.64*u*u+.36*u**6)+crease
        def rail(i):
            x,X,z,w,m=roofline[i];p=sill(x,s);q=cross(i,1)
            if k==2:return [p,q]
            def pt(t):
                a,b,c=mix(p,q,t)
                return a,b+s*.012*sin(t*pi),c
            return [p,pt(.13 if i==3 else .018),pt(.82 if i==3 else .91),q]
        for i,j in zip(order,order[1:]):
            for a,b in zip(across,across[1:]):
                gl=(i<3 or 12<=i<16) and (b<=.923 or k==2)
                points=[cross(i,a)]
                if i==0:points.extend(cross(i,t) for t in ends(-1,k) if a<t<b)
                points.extend([cross(i,b),cross(j,b)])
                if j==21:points.extend(cross(j,t) for t in reversed(ends(1,k)) if a<t<b)
                points.append(cross(j,a))
                panel(points,16 if gl and i<3 else 15 if gl else 6,(0,0,1),'glass' if gl else 'body',True)
            A=rail(i);B=rail(j)
            for l in range(len(A)-1):
                gl=(3<=i<16 and i not in (6,9,14) and l==1) if k<2 else 3<=i<16
                code=16 if gl and i<9 else 15 if gl else 1 if 3<=i<16 and l!=2  else 6
                panel([A[l],A[l+1],B[l+1],B[l]],code,(0,s,.26),'glass' if gl else 'body',True)
            if not k and 3<=i<16:
                a,b=A[1],B[1]
                ribbon([a,b],[(x,y+.004*s,z-.012) for x,y,z in (a,b)],1,(0,s,0))
                a,b=A[2],B[2]
                ribbon([a,b],[(x,y+.004*s,z+.016) for x,y,z in (a,b)],1,(0,s,0))
        if k==0:
            for i in [3,12,16]:
                A=[cross(i,u) for u in across[:7]]
                ribbon(A,[(x+.009,y,z+.003) for x,y,z in A],1,(0,0,1))
            A=[cross(i,.77) for i in range(16,22)]
            ribbon(A,[(x,y+.005*s,z+.0015) for x,y,z in A],7,(0,0,1))
        # Lamp columns follow the curved rear pillars, from waist to spoiler.
        if k<2:
            ledges=[]
            for i in range(4):
                a=cross(i,.844+.026*i);b=cross(i,1);c=mix(b,rail(3)[i],.71 if i==0 else .55 if i==1 else .38)
                ledges.append([(a[0]-.009,a[1],a[2]),(b[0]-.009,b[1]+.008*s,b[2]),(c[0]-.003,c[1]+.008*s,c[2])])
            for i in range(3):
                A,B=ledges[i:i+2]
                ribbon(A,B,2,(-1,s,.15),'lights_rear')
                if not k:
                    for j in range(9):
                        edge=[]
                        for t in ((j+.1)/9,(j+.3)/9):
                            edge.append([(a-.004,b+s*.003,c) for a,b,c in [mix(m,n,t) for m,n in zip(A,B)]])
                        ribbon(*edge,10,(-1,s,0),'lights_rear')
            # moulded tailgate spoiler with high level stop light
            A=[cross(3,u) for u in across]
            B=[(x-.107,y,z+.016) for x,y,z in A];C=[(x+.013,y,z-.033) for x,y,z in B]
            ribbon(A,B,6,(0,0,1));ribbon(B,C,6,(-1,0,0));ribbon(C,A,1,(0,0,-1))
            panel([A[-1],B[-1],C[-1]],6,(0,s,0))
            if not k:
                ribbon([(x-.009,y,z-.012) for x,y,z in B[:3]],[(x-.009,y,z-.024) for x,y,z in B[:3]],4,(-1,0,0),'lights_rear')
                A=[mix(cross(16,u),cross(15,u),.075+.117*u if s>0 else .19-.107*u) for u in [.055,.23,.47,.641,.815]]
                ribbon([(x+.005,y,z+.004) for x,y,z in A],[(x-.009,y,z+.013) for x,y,z in A],1,(1,0,1))
                if s==1:
                    A=[(-2.279+.043*t*t,.52*t,1.103+.028*t) for t in [0,.28,.62,1]]
                    ribbon(A,[(x,y,z+.014) for x,y,z in A],0,(-1,0,0))
def frontback(k):
    for f in [1,-1]:
        name='lights_front' if f==1 else 'lights_rear'
        for s in [-1,1]:
            us=ends(f,k);ts=levels(k)
            for u,v in zip(us,us[1:]):
                for a,b in zip(ts,ts[1:]):
                    P=[fascia(f,t,z,s) for t,z in [(u,a),(v,a),(v,b),(u,b)]]
                    lamp=a>=.7 and a<.96
                    piece=('indicator_L' if s==1 else 'indicator_R') if lamp and u>=.79 else name if lamp else 'body'
                    panel(P,end,(f,.3*s,0),piece,True)
            if k==2:continue
            def pos(u,z,d=.009):
                if u>1:
                    x=(R if f>0 else L)-f*(u-1)*.68
                    _,y,_=skin(x,z,s)
                    return x,y+d*s,z
                t=(z-.155)/((belt(R if f>0 else L)-.155)+(-.079 if f>0 else .009)*(1-u*u))
                x,y,_=fascia(f,u,t,s)
                a=smooth((u-.69)/.43)
                return x+f*d*(1-a),y+s*d*a,z
            def strip(seq,code,depth,part=name):
                ribbon([pos(u,a,depth) for u,a,b in seq],[pos(u,b,depth) for u,a,b in seq],code,(f,.38*s,0),part)
            def optic(u,z,r,part=name,fog=False):
                n=16 if not k else 8
                def ring(r,d):
                    return [pos(u+r*cos(i*2*pi/n)/.87,z+r*sin(i*2*pi/n),d) for i in range(n)]
                A=ring(r,.019)
                for scale,d,col in [(.852,.026,8),(.64,.022,10),(.434,.026,2)]:
                    B=ring(r*scale,d)
                    ribbon(A,B,col,(f,.45*s,0),part,loop=True);A=B
                panel(A,14 if fog else 12,(f,.5*s,0),part)
                if not k:
                    for theta in [.51,2.38,3.8,5.61]:
                        v=u+.694*r*cos(theta);h=z+.684*r*sin(theta)
                        panel([pos(v+du*r,h+dz*r,.028) for du,dz in [(-.079,-.055),(.082,-.041),(.063,.067),(-.072,.083)]],14,(f,.5*s,0),part)
                    A=[pos(u+.31*r*cos(t),z+.34*r*sin(t),.028) for t in [.36,.96,1.56,2.2]]
                    ribbon(A,[(x,y,h-.0035) for x,y,h in A],8,(f,.5*s,0),part)
            if f>0:
                # swept triangular lenses with a stack of three reflectors
                outline=[(.557,.621,.628),(.631,.628,.689),(.729,.636,.757),(.822,.649,.788),(.91,.668,.805),(.966,.681,.815),(1,.696,.828),(1.074,.744,.846),(1.158,.851,.865)]
                strip(outline,11,.011)
                strip([(u,a+.008,b-.007) for u,a,b in outline[1:-1]],2,.015)
                strip([(.575,.632,.637),(.634,.638,.675),(.69,.645,.692)],5,.02,'indicator_L' if s>0 else 'indicator_R')
                if not k:
                    optic(.738,.687,.042)
                    optic(.855,.718,.057)
                    optic(.97,.771,.039)
                    strip([(u,a,a+.006) for u,a,b in outline],2,.024)
                    strip([(u,b-.006,b) for u,a,b in outline],1,.022)
                # Round fog lamps in recessed trim
                optic(.849,.401,.065,fog=True)
                grille=[(.047,.751,.754),(.118,.669,.756),(.25,.667,.758),(.37,.686,.76),(.47,.723,.763),(.53,.76,.764)]
                strip(grille,1,.012,'body')
                if not k:
                    strip([(u,a-.008,a) for u,a,b in grille],2,.018,'body')
                    for i in range(11):
                        u=.103+i*.035
                        a=np.interp(u+.041,[q[0] for q in grille],[q[1] for q in grille])
                        A=[pos(u,.751,.019),pos(u+.046,a,.019)]
                        ribbon(A,[(x,y+.006*s,z) for x,y,z in A],10,(1,s*.23,0))
                    A=[pos(u,.599+.066*u*u,.006) for u in us]
                    ribbon(A,[(x,y,z+.005) for x,y,z in A],7,(1,s*.4,0))
                    for v in [.309,.351,.392]:
                        strip([(0,v,v+.009),(.25,v,v+.009),(.525,v,v+.009)],7,.006,'body')
            else:
                col=[(.795,.77,1.072),(.882,.77,1.068),(.955,.778,1.067),(1,.784,1.064),(1.067,.797,1.071),(1.087,.818,1.068)]
                strip(col,2,.012)
                strip([(u,a,a+.058) for u,a,b in col],4,.021)
                strip([(u,b-.081,b-.024) for u,a,b in col],8,.018)
                if not k:
                    optic(.901,.9,.052)
                    strip([(.943,.834,.873),(1,.844,.881),(1.067,.86,.895)],5,.022,'indicator_L' if s>0 else 'indicator_R')
                    strip([(0,.87,.889),(.209,.867,.888),(.414,.849,.868)],2,.023,'body')
        if k==2:continue
        if not k and f<0:
            # tailgate nameplate
            panel([(-2.299,.541,.799),(-2.315,.362,.799),(-2.315,.362,.837),(-2.299,.541,.837)],[(565,986),(754,986),(754,1024),(565,1024)],(-1,0,0))
            A=[];B=[]
            for j in range(28):
                t=pi*j/14
                for pts,r in [(A,.073),(B,.077)]:
                    a=-1.754+r*cos(t);b=.829+r*sin(t)
                    pts.append((a,skin(a,b,1)[1]+.007,b))
            ribbon(A,B,7,(0,1,0),loop=True)
        z=.495 if f>0 else .761
        X=2.3825 if f>0 else 2.344
        q=[(-.25,-.055),(.25,-.055),(.26,-.045),(.26,.045),(.25,.055),(-.25,.055),(-.26,.045),(-.26,-.045)]
        A=[(f*X,y,z+h) for y,h in q];B=[(f*(X-.058),y,z+h) for y,h in q]
        panel(A,14,(f,0,0));ribbon(A,B,0,(f,0,0),loop=True)
        # Three diamonds in relief
        h=.698 if f==1 else 1.016
        for i in range(3):
            def point(u,v):
                a=i*2*pi/3
                y=(u*cos(a)-v*sin(a))*(1 if f==1 else .84)
                z=h+(u*sin(a)+v*cos(a))*(1 if f==1 else .84)
                return (2.286-.477*(z-h) if f>0 else -2.305+.157*(z-h)),y,z
            A=[point(a,b) for a,b in [(0,0),(.018,.031),(0,.062),(-.018,.031)]]
            panel(A,8,(f,0,0))
            ribbon(A,[(x-f*.018,y,z) for x,y,z in A],10,(f,0,0),loop=True)
def wheels(k):
    n=[32,16,8][k]
    profile=[[(.294,-.103),(.329,-.078),(.334,.068),(.325,.094),(.293,.107),(.228,.105),(.22,.11),(.212,.103),(.202,.026)],[(.326,-.095),(.334,.082),(.219,.107)],[(.334,-.099),(.334,.099)]][k]
    def p(i,j):
        r,y=profile[i];a=2*pi*j/n
        return r*sin(a),y,r*cos(a)
    def disk(q):return 1156+365*q[0],1906+365*q[2]
    for i in [0,len(profile)-1]:
        panel([p(i,j) for j in range(n)],disk if i else 0,(0,1 if i else -1,0),'wheel_FL')
    for i in range(len(profile)-1):
        for j in range(n):
            pts=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)]
            t=2*pi*(j+.5)/n;dr=profile[i][0]-profile[i+1][0];dy=profile[i+1][1]-profile[i][1]
            uv=patch(850+420*j/n,1711,420/n,25) if (i==1 and k==0 or i==0 and k) else disk if i<=4 else 8 if i==5 else 11
            panel(pts,uv,(dy*sin(t),dr,dy*cos(t)),'wheel_FL',True)
    if k==0:
        for i in range(5):
            a=2*pi*i/5+pi/2
            def vane(r,t,y):return r*cos(a)-t*sin(a),y,r*sin(a)+t*cos(a)
            rows=[]
            for r,t,w,y in [(.041,0,.039,.114),(.074,.003,.031,.111),(.136,.008,.024,.098),(.192,.004,.032,.104),(.217,0,.046,.108)]:
                rows.append([vane(r,t-w,y-.015),vane(r,t-w*.67,y),vane(r,t+w*.62,y+.001),vane(r,t+w,y-.014)])
            for j in range(3):ribbon([u[j] for u in rows],[u[j+1] for u in rows],[2,8,2][j],(0,1,0),'wheel_FL')
            for j in [0,3]:
                pts=[row[j] for row in rows]
                ribbon(pts,[(x,y-.025,z) for x,y,z in pts],10,(sin(a),0,-cos(a)),'wheel_FL')
        for r,y,code in [(.062,.116,8),(.029,.119,2)]:
            q=[(r*cos(t*pi/8),y,r*sin(t*pi/8)) for t in range(16)]
            panel(q,code,(0,1,0),'wheel_FL')
            ribbon(q,[(x,y-.025,z) for x,y,z in q],2,(0,1,0),'wheel_FL',loop=True)
        for i in range(5):
            a=2*pi*i/5+pi/2
            q=[(.044*cos(a)+.008*cos(t*pi/4),.117,.044*sin(a)+.008*sin(t*pi/4)) for t in range(8)]
            panel(q,7,(0,1,0),'wheel_FL')
            panel([(x*.989,.118,z*.989) for x,y,z in q[::2]],2,(0,1,0),'wheel_FL')
def mirrors(k):
    for s in [-1,1]:
        n=[14,6,3][k]
        prof=[(.793,.862,1.073,.052,.028),(.884,.799,1.096,.066,.038),(.911,.766,1.135,.082,.074),(.952,.756,1.139,.091,.083),(.994,.748,1.132,.076,.072),(1.016,.743,1.126,.049,.048)]
        rings=[]
        for i in ([0,1,2,3,4,5] if not k else [0,2,5] if k==1 else [0,5]):
            y,x,z,w,h=prof[i]
            rings.append([(x+w*cos(2*pi*j/n),s*y,z+h*max(-.77,sin(2*pi*j/n))) for j in range(n)])
        for k1,(a,b) in enumerate(zip(rings,rings[1:])):
            for j in range(n):
                t=2*pi*(j-.5)/n
                code=12 if cos(t)<-.66 and k1>=2 else 1 if k1<2 or sin(t)<-.41 else 6
                panel([a[j-1],a[j],b[j],b[j-1]],code,(cos(t),0,sin(t)),sm=True)
        panel(rings[-1],6,(0,s,0))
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
    s.render.resolution_x=960;s.render.resolution_y=600;s.render.resolution_percentage=100
    bpy.ops.mesh.primitive_plane_add(size=1800,location=(0,0,-.0005))
    bpy.context.object.data.materials.append(material('Sol',(.104,.116,.135)))
    for pos,power,size in [((3,-3,5),425,4),((-3,2,4),540,3),((2,0,6),430,5)]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        l=bpy.context.object;l.data.energy=power;l.data.size=size;l.data.shape='RECTANGLE';l.data.size_y=.86
        l.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add();s.camera=bpy.context.object;s.camera.data.type='PERSP'
def render(name,d,w,target=(0,0,.8)):
    cam=s.camera;cam.location=Vector(target)+Vector(d)*1.65;cam.data.lens=36*Vector(d).length*1.65/w
    cam.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
    s.render.filepath=str(root/'rendus'/('grandis_'+name+'.png'))
    bpy.ops.render.render(write_still=True)
generate(0)
if '--test' in sys.argv:
    generate(1);generate(2)
if preview:
    studio()
    render('01_avant',(3.6,-4,1.75),6.05)
    render('01_profil',(0,-4,.3),5.27)
    render('01_arriere',(-3,4,1.4),6.05)


if not preview and '--test' not in sys.argv:
    exec(compile((root/'scripts'/'grandis_finition.py').read_text(encoding='utf-8-sig'),'grandis_finition.py','exec'))
