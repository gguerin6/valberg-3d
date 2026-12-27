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
    if name.startswith('wheel'):e.location=(1.506 if name[-2]=='F' else -1.384,.818 if name[-1]=='L' else -.818,.361)
N=2048
def side(p):return (647+p[0]*259,1306+p[2]*259)
def top(p):return (640+p[0]*143,1900+p[1]*143)
def end(p):return (1500+p[1]*187,(1546 if p[0]>0 else 1778)+p[2]*187)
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
L,R=-2.185,2.117
rear,front=-1.384,1.506
def mix(a,b,t):return tuple((1-t)*u+t*v for u,v in zip(a,b))
def blend(a,b,t):return a+(b-a)*t
def smooth(x):x=max(0,min(1,x));return x*x*(3-2*x)
def belt(x):return interp(x,[(L,1.137),(-1.92,1.169),(-1.49,1.213),(-1.21,1.193),(-.54,1.132),(.02,1.094),(.66,1.064),(.973,1.041),(1.2,1.016),(1.62,.986),(1.92,.887),(R,.812)])
def width(x):return interp(x,[(L,.821),(-1.98,.881),(-1.69,.931),(-1.36,.943),(-1.1,.926),(-.785,.89),(-.152,.874),(.56,.875),(.945,.898),(1.285,.924),(1.512,.939),(1.83,.921),(2,.882),(R,.828)])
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
    t=(z-.167)/(belt(x)-.167)
    d=interp(t,[(0,-.076),(.068,-.037),(.102,-.019),(.209,-.021),(.38,-.023),(.612,.003),(.754,.014),(.858,.018),(.92,.012),(1,0)])
    return x,(width(x)+d)*s,z
def zone(x,z,s):
    return x,s*(.959-.026*max(0,(abs(x)-1.61)/.36)),z
def ends(f,k):return [[0,.21,.38,.53,.631,.735,.816,.874,.942,1],[0,.49,.79,1],[0,.48,.81,1]][k]
def levels(k):return [[0,.058,.103,.188,.31,.405,.536,.645,.791,.852,.902,.956,1],[0,.103,.405,.7,.852,.956,1],[0,.405,.7,1]][k]
def fascia(f,u,t,s):
    x=R if f>0 else L
    z=blend(.167,belt(x),t)
    y=skin(x,z,s)[1]
    if f>0:
        q=interp(t,[(0,.662),(.058,.877),(.103,.936),(.31,.952),(.405,.975),(.536,.952),(.645,.936),(.791,.906),(.852,.842),(.902,.801),(.956,.744),(1,.641)])
        arc=.52*u**2+.48*u**5
        rise=(-.074+.028*t)*(1-u**3)
    else:
        q=interp(t,[(0,.23),(.058,.572),(.103,.728),(.188,.777),(.31,.815),(.405,1),(.536,.979),(.645,.92),(.791,.856),(.852,.844),(.902,.842),(.956,.811),(1,.992)])
        arc=.36*u**2+.64*u**6
        rise=.026*(1-u*u)
    if kfar() and t==.405:q=1
    return x+f*(2.395-abs(x))*(1-arc)*q,y*u,z+rise*t
def kfar():return current==2
def sidebody(k):
    n=[19,8,4][k]
    for s in [-1,1]:
        chain=[]
        def add(x,z=.167,q=None):
            chain.append((skin(x,z,s),q or skin(x,z,s)))
        add(L)
        for center in (rear,front):
            rad=.398 if k<2 else .419
            for i in range(-1,n+2):
                t=pi*(1-max(0,min(i,n))/n)
                z=.361 if 0<=i<=n else .167
                X=center+cos(t)*(rad+(.012 if z<.2 else 0))
                Z=z+sin(t)*rad
                X2=X+.052*cos(t);Z2=Z+.051*sin(t)
                a=zone(X,Z,s);b=zone(X2,Z2,s)
                chain.append((a,b if k<2 else a))
            if center==rear and k<2:
                for x in ([-.863,-.708,-.515,-.201,.107,.416,.724,.958] if k==0 else [-.35,.38]):add(x)
        if k<2:add(2.046)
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
                d=.013*math.exp(-((Z-(.902-.061*x))/.066)**2)-.039*bow*math.exp(-((Z-(.473-.055*x))/.098)**2)
                out.append((x,b+d*s,Z))
            return out+[sill(x,s)]
        for (a,A),(b,B) in zip(chain,chain[1:]):
            if a!=A and b!=B and abs(a[0]-b[0])<.21:
                panel([a,b,B,A],0,(0,s,0),sm=True)
            ribbon(row(A),row(B),side,(0,s,0))
            c=(a[0],.619*s,a[2]);d=(b[0],.619*s,b[2])
            panel([a,b,d,c],0,(b[2]-a[2],0,a[0]-b[0]))
            if k<2 and max(a[2],b[2])>.17:panel([c,d,(d[0],d[1],.167),(c[0],c[1],.167)],0,(0,s,0))
        if k==0:
            # Drop shadow along the lower doors
            A=[skin(q,.265-.012*q,s) for q in [-.925,-.71,-.24,.32,.71,1.043]]
            ribbon(A,[(x,y+.006*s,z+.013) for x,y,z in A],7,(0,s,0))
    panel([(L,-.619,.167),(R,-.619,.167),(R,.619,.167),(L,.619,.167)],0,(0,0,-1))
# waist position, roof station, rail height, width, centre height
roofline=[
(L,L,1.137,.821,1.163),
(-2.086,-2.066,1.166,.81,1.175),
(-1.922,-1.876,1.218,.768,1.236),
(-1.738,-1.664,1.298,.746,1.331),
(-1.589,-1.556,1.339,.73,1.38),
(-1.366,-1.396,1.395,.708,1.438),
(-1.145,-1.16,1.452,.682,1.504),
(-1.118,-1.131,1.46,.681,1.524),
(-.676,-.769,1.551,.67,1.597),
(-.314,-.395,1.577,.669,1.624),
(-.195,-.282,1.577,.672,1.624),
(.089,-.035,1.552,.68,1.6),
(.331,.151,1.509,.694,1.555),
(.536,.372,1.424,.721,1.47),
(.738,.615,1.304,.755,1.353),
(.899,.822,1.172,.794,1.218),
(.983,1.023,1.052,.846,1.089),
(1.212,1.212,1.026,.888,1.047),
(1.482,1.482,1.009,.908,.996),
(1.749,1.749,.948,.898,.923),
(1.954,1.954,.874,.867,.851),
(R,R,.812,.828,.766)]
def cabin(k):
    order=[range(22),[0,1,3,4,5,6,7,9,10,12,14,16,18,20,21],[0,1,3,4,9,12,14,16,18,21]][k]
    across=[[0,.25,.49,.657,.77,.864,.921,.96,1],[0,.91,1],[0,1]][k]
    for s in [-1,1]:
        def cross(i,u):
            x,X,z,w,m=roofline[i]
            if i in (0,21):
                f=-1 if i==0 else 1
                knots=ends(f,k)
                l=max(t for t in knots if t<=u);r=min(t for t in knots if t>=u)
                return mix(fascia(f,l,1,s),fascia(f,r,1,s),(u-l)/(r-l) if r>l else 0)
            arc=interp(i,[(0,0),(1,-.093),(4,-.062),(8,0),(11,0),(14,.088),(16,.152),(17,.131),(19,.133),(20,.154)])
            crease=.013*math.exp(-((u-.77)/.115)**2) if 17<=i<=20 else 0
            return X+arc*(1-u*u),w*s*u,m+(z-m)*(.64*u*u+.36*u**6)+crease
        def rail(i):
            x,X,z,w,m=roofline[i];p=sill(x,s);q=cross(i,1)
            if k==2:return [p,q]
            def pt(t):
                a,b,c=mix(p,q,t)
                return a,b+s*.012*sin(t*pi),c
            return [p,pt(.795 if i==4 else .18 if i==5 else .029),pt(.817 if i==4 else .886 if i==5 else .924),q]
        for i,j in zip(order,order[1:]):
            for a,b in zip(across,across[1:]):
                gl=1<=i<16 and (b<=.923 or k==2)
                points=[cross(i,a)]
                if i==0:points.extend(cross(i,t) for t in ends(-1,k) if a<t<b)
                points.extend([cross(i,b),cross(j,b)])
                if j==21:points.extend(cross(j,t) for t in reversed(ends(1,k)) if a<t<b)
                points.append(cross(j,a))
                panel(points,15 if gl else top if i>=16 else 6,(0,0,1),'glass' if gl else 'body',True)
            A=rail(i);B=rail(j)
            for l in range(len(A)-1):
                gl=(4<=i<16 and i not in (6,9) and l==1) if k<2 else 4<=i<16
                code=16 if gl and i<9 else 15 if gl else 1 if 4<=i<16 and l!=2 and (i>=6 or l==1) else 6
                panel([A[l],A[l+1],B[l+1],B[l]],code,(0,s,.26),'glass' if gl else 'body',True)
            if not k and 4<=i<16:
                a,b=A[1],B[1]
                ribbon([a,b],[(x,y+.004*s,z-.012) for x,y,z in (a,b)],1,(0,s,0))
                a,b=A[2],B[2]
                ribbon([a,b],[(x,y+.004*s,z+.016) for x,y,z in (a,b)],1,(0,s,0))
        if k==0:
            for i in [3,12,16]:
                A=[cross(i,u) for u in across[:7]]
                ribbon(A,[(x+.009,y,z+.003) for x,y,z in A],1,(0,0,1))
            A=[cross(i,.657) for i in range(16,22)]
            ribbon(A,[(x,y+.005*s,z+.0015) for x,y,z in A],7,(0,0,1))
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
            if f==1 and k:
                ribbon([fascia(f,u,v,s) for u,v in [(.929,.22),(.924,.586)]],[fascia(f,u,v,s) for u,v in [(.946,.22),(.992,.586)]],1,(1,s*.6,0),name)
            if k==2:continue
            def pos(u,v,d):
                X,Y,Z=fascia(f,min(u,1),v,s)
                if u>1:
                    X-=f*(u-1)*.84
                    Z=blend(.167,belt(X),v)
                    Y=skin(X,Z,s)[1]
                a=smooth((u-.61)/.42)
                return X+f*d*(1-a),Y+s*d*a,Z
            def strip(seq,code,depth,part=name):
                ribbon([pos(u,a,depth) for u,a,b in seq],[pos(u,b,depth) for u,a,b in seq],code,(f,.36*s,0),part)
            if f>0:
                lip=[(0,.881,.944),(.21,.879,.94),(.38,.875,.938),(.53,.87,.934),(.631,.862,.936),(.735,.861,.938),(.816,.866,.951),(.942,.883,.967),(1,.891,.969),(1.136,.915,.967),(1.223,.964,.965)]
                strip([(u,a-.004,b+.009) for u,a,b in lip],1,.013)
                strip([(u,a+.012,a+(b-a)*.69) for u,a,b in lip[:-1]],3,.019)
                if not k:
                    strip([(u,b-.021,b-.009) for u,a,b in lip[4:]],14,.021,'indicator_L' if s>0 else 'indicator_R')
                    strip([(.663,.638,.644),(.737,.552,.649),(.816,.559,.658),(.941,.566,.678),(1,.57,.694),(1.084,.578,.68),(1.104,.666,.674)],1,.012)
                    strip([(.773,.575,.619),(.82,.581,.624),(.912,.585,.639),(.958,.589,.641)],7,.017)
                    for a in [.805,.877,.949]:
                        strip([(a,.586,.62),(a+.039,.59,.63)],12,.021)
                    ribbon([pos(u,v,.013) for u,v in [(.944,.219),(.951,.338),(.958,.453),(.962,.581)]],[pos(u,v,.014) for u,v in [(.95,.219),(.966,.338),(.977,.453),(.989,.581)]],1,(1,s*.6,0),name)
                    strip([(0,.027,.121),(.38,.027,.121),(.734,.025,.113),(1,.016,.099)],0,.009,'body')
                    for v in [.152,.191,.23,.269]:
                        strip([(0,v,v+.009),(.25,v,v+.009),(.54,v,v+.009)],7,.009,'body')
            else:
                lip=[(0,.759,.92),(.21,.757,.921),(.38,.754,.923),(.53,.753,.926),(.631,.74,.928),(.735,.741,.931),(.816,.744,.934),(.942,.749,.94),(1,.766,.942),(1.124,.819,.939),(1.2,.897,.934),(1.227,.933,.934)]
                strip(lip,1,.016)
                strip([(0,.797,.884),(.21,.798,.883),(.38,.801,.881),(.53,.805,.88),(.631,.809,.877),(.735,.824,.872),(.783,.86,.868)],4,.023)
                if not k:
                    strip([(0,.864,.883),(.38,.864,.881),(.631,.862,.877),(.735,.855,.872)],17,.025)
                    strip([(.59,.765,.789),(.77,.764,.788),(.909,.765,.78)],14,.024)
                    strip([(.941,.816,.866),(1,.822,.873),(1.124,.856,.893),(1.185,.897,.901)],4,.024,'indicator_L' if s>0 else 'indicator_R')
                    # Sculpted lower rear valance with a raised border
                    rim=[(0,.325),(.21,.325),(.38,.323),(.53,.32),(.64,.311),(.71,.289),(.78,.209),(.851,.117),(.938,.099),(1,.102)]
                    strip([(u,v-.031,v) for u,v in rim],7,.021,'body')
                    strip([(u,v-.008,v) for u,v in rim],11,.024,'body')
                    strip([(u,v,v+.021) for u,v in rim],0,.017,'body')
                    strip([(0,.032,.066),(.32,.031,.067),(.454,.026,.057),(.591,.001,.012)],7,.018,'body')
                    strip([(.513,.222,.237),(.661,.218,.232),(.708,.21,.213)],4,.021)
        if k<2:
            z=.463 if f>0 else .355
            X=2.395 if f>0 else 2.365
            p=[(-.25,-.055),(.25,-.055),(.26,-.045),(.26,.045),(.25,.055),(-.25,.055),(-.26,.045),(-.26,-.045)]
            A=[(f*X,y,z+h) for y,h in p];B=[(f*(X-.052),y,z+h) for y,h in p]
            panel(A,14,(f,0,0))
            ribbon(A,B,0,(f,0,0),loop=True)
        if f>0 and not k:
            # Pair of resting wiper blades at the base of the windscreen
            for y1,y2 in [(-.646,-.041),(-.084,.517)]:
                def wipe(y):
                    t=y/.846
                    return 1.099-.131*t*t,y,1.133-.039*t*t
                A=[wipe(blend(y1,y2,i/6)) for i in range(7)]
                ribbon(A,[(x-.019,y,z+.012) for x,y,z in A],1,(1,0,1))
        if f<0 and not k:
            panel([(-2.394,-.27,.968),(-2.394,.27,.968),(-2.394,.27,1.004),(-2.394,-.27,1.004)],[(704,1758),(70,1758),(70,1804),(704,1804)],(-1,0,0))

def wheels(k):
    n=[36,18,8][k]
    profile=[[(.315,-.119),(.354,-.094),(.361,.067),(.354,.099),(.328,.121),(.276,.122),(.27,.126),(.257,.119),(.237,.032)],[(.354,-.115),(.361,.086),(.267,.121)],[(.361,-.112),(.361,.114)]][k]
    def p(i,j):
        r,y=profile[i];a=2*pi*j/n
        return r*sin(a),y,r*cos(a)
    def disk(q):return 1874+427*q[0],1737+427*q[2]
    for i in [0,len(profile)-1]:
        panel([p(i,j) for j in range(n)],disk if i else 0,(0,1 if i else -1,0),'wheel_FL')
    for i in range(len(profile)-1):
        for j in range(n):
            pts=[p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)]
            t=2*pi*(j+.5)/n;dr=profile[i][0]-profile[i+1][0];dy=profile[i+1][1]-profile[i][1]
            uv=patch(850+420*j/n,1711,420/n,25) if (i==1 and k==0 or i==0 and k) else disk if i<=4 else 8 if i==5 else 11
            panel(pts,uv,(dy*sin(t),dr,dy*cos(t)),'wheel_FL',True)
    if k==0:
        # Ten sculpted Helix vanes, with a folded edge and a swept root
        for i in range(10):
            a=2*pi*i/10
            def vane(r,t,y):return r*cos(a+t),y,r*sin(a+t)
            rows=[]
            for r,t,w,y in [(.05,.46,.217,.117),(.085,.18,.19,.128),(.154,.071,.153,.127),(.227,.008,.132,.122),(.267,0,.129,.125)]:
                rows.append([vane(r,t-w,y-.013),vane(r,t-w*.64,y+.003),vane(r,t+w*.68,y-.004),vane(r,t+w,y-.024)])
            for j in range(3):
                ribbon([u[j] for u in rows],[u[j+1] for u in rows],[2,8,10][j],(0,1,0),'wheel_FL')
            for j in [0,3]:
                pts=[row[j] for row in rows]
                ribbon(pts,[(x,y-.024,z) for x,y,z in pts],11,(sin(a),0,-cos(a)),'wheel_FL')
        for r,y,code in [(.067,.119,1),(.039,.124,7)]:
            q=[(r*cos(t*pi/8),y,r*sin(t*pi/8)) for t in range(16)]
            panel(q,code,(0,1,0),'wheel_FL')
            ribbon(q,[(x,y-.029,z) for x,y,z in q],1,(0,1,0),'wheel_FL',loop=True)
def mirrors(k):
    for s in [-1,1]:
        n=[14,6,3][k]
        prof=[(.819,.924,1.049,.063,.021),(.899,.866,1.075,.061,.021),(.926,.817,1.121,.089,.056),(.986,.799,1.131,.103,.071),(1.04,.792,1.127,.086,.057),(1.0645,.791,1.121,.046,.039)]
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
    s.render.filepath=str(root/'rendus'/('model_y_'+name+'.png'))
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
    exec(compile((root/'scripts'/'model_y_finition.py').read_text(encoding='utf-8-sig'),'model_y_finition.py','exec'))













