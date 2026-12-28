import bpy,math,sys,bmesh,json,struct
from math import pi,sin,cos,sqrt
import numpy as np
from pathlib import Path
from mathutils import Vector as Vec
root=Path(__file__).resolve().parents[1]
folder=root/'rendus'
from mathutils import Matrix
names=['skis','snowboard','baton','luge','vtt']
N=2048
D,G,M,B,R,W,O,U,Y,T,A,C,L,P,S,K=range(16)
def tile(c):
    if c>=12:return (66,1550+256*(c-12),1982,1778+256*(c-12))
    x,y=512*(c%4),512*(c//4)
    return x+26,y+26,x+486,y+486
def add(p):
    V.append(tuple(p));return len(V)-1
def face(ids,c,uv=None,sm=False):
    if uv is None:
        uv=[(.5+.47*cos(2*pi*i/len(ids)),.5+.47*sin(2*pi*i/len(ids))) for i in range(len(ids))]
    x,y,a,b=tile(c)
    F.append(list(ids));UV.extend([(x+u*(a-x),y+v*(b-y)) for u,v in uv]);SM.append(sm)
def band(a,b,c,sm=False,lo=0,hi=1,closed=True):
    n=len(a)
    for i in range(n if closed else n-1):
        j=(i+1)%n;u=i/n;v=(i+1)/n
        face([a[i],a[j],b[j],b[i]],c,[(u,lo),(v,lo),(v,hi),(u,hi)],sm)
def basis(axis):
    z=Vec(axis).normalized();x=Vec((0,1,0)) if abs(z.x)>.8 else Vec((1,0,0))
    y=z.cross(x).normalized();return y.cross(z),y,z
def lathe(p,d,prof,n,col,sm=True,caps=True,loop=False,phase=0):
    x,y,z=basis(d);p=Vec(p)
    rows=[[add(p+z*h+r*(x*cos(2*pi*j/n+phase)+y*sin(2*pi*j/n+phase))) for j in range(n)] for h,r in prof]
    dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(prof,axis=0),axis=1))]
    dist/=dist[-1]+1e-12
    def code(i):return col[i%len(col)] if type(col)==list else col
    for i in range(len(rows)-1):
        a,b=prof[i];h,r=prof[i+1]
        band(rows[i],rows[i+1],code(i),sm and abs(h-a)>abs(r-b)*.47,dist[i],dist[i+1])
    if loop:band(rows[-1],rows[0],code(-1))
    elif caps:
        face(rows[0][::-1],code(0));face(rows[-1],code(-1))
def rod(a,b,r,n,c,r2=None):
    v=Vec(b)-Vec(a)
    lathe(a,v,[(0,r),(v.length,r if r2 is None else r2)],n,c)
def vertical(x,y,prof,n,c,**kw):lathe((x,y,0),(0,0,1),prof,n,c,**kw)
def block(p,dims,c,cut=.01):
    x,y,z=p;a,b,h=[v/2 for v in dims];e=min(cut,a*.68,b*.68)
    xy=[(-a,-b+e),(-a+e,-b),(a-e,-b),(a,-b+e),(a,b-e),(a-e,b),(-a+e,b),(-a,b-e)] if e else [(-a,-b),(a,-b),(a,b),(-a,b)]
    a,b=[[add((x+u,y+v,z+w)) for u,v in xy] for w in [-h,h]]
    band(a,b,c);face(a[::-1],c);face(b,c)

def tube(path,r,n,c,ref=(1,0,0),cap=True):
    path=list(map(Vec,path));a=None;d=0
    for i,p in enumerate(path):
        axis=((p-path[i-1]).normalized() if i else Vec())+((path[i+1]-p).normalized() if i<len(path)-1 else Vec())
        u,v,w=basis(axis)
        v=w.cross(Vec(ref)).normalized();u=v.cross(w)
        b=[add(p+r*(u*cos(2*pi*j/n)+v*sin(2*pi*j/n))) for j in range(n)]
        if a:
            h=d+(p-path[i-1]).length
            band(a,b,c,n>4,d/total,h/total);d=h
        else:
            total=sum((q-p).length for p,q in zip(path,path[1:]))
            if cap:face(b[::-1],c)
        a=b
    if cap:face(b,c)
def beam(p,q,w,h,c,cut=0):
    p,q=Vec(p),Vec(q);d=q-p
    x=Vec((0,0,1)).cross(d).normalized();y=d.normalized().cross(x)
    start=len(V);block((0,0,0),(w,h,d.length),c,cut)
    for i in range(start,len(V)):
        a,b,t=V[i];V[i]=tuple((p+q)*.5+x*a+y*b+d.normalized()*t)
def tray(p,sx,sy,r,profile,n,colors,tilt=0):
    rot=Matrix.Rotation(tilt,3,'Y')
    prev=None
    for j,(z,t) in enumerate(profile):
        xy=[]
        for i in range(4):
            x=(sx*.5-r)*(1 if i in (0,3) else -1)
            y=(sy*.5-r)*(1 if i<2 else -1)
            for a in np.linspace(i*pi/2,(i+1)*pi/2,n+1):
                xy.append((x+(r-t)*cos(a),y+(r-t)*sin(a)))
        row=[add(Vec(p)+rot@Vec((x,y,z))) for x,y in xy]
        uv=[(.5+x/sx,.5+y/sy) for x,y in xy]
        if prev is None:face(row[::-1],colors[0],uv[::-1])
        else:
            dist=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy+[xy[0]],axis=0),axis=1))]
            dist/=dist[-1]
            for i in range(len(row)):
                l=(i+1)%len(row);v=dist[i];w=dist[i+1]
                face([prev[i],prev[l],row[l],row[i]],colors[j-1],[(v,0),(w,0),(w,1),(v,1)],n>1 and i%(n+1)!=n)
        prev=row
    face(row,colors[-1],uv)

def transform(start,p,rot):
    for i in range(start,len(V)):V[i]=tuple(Vec(p)+rot@Vec(V[i]))
def sliceX(rows,cols,sm=False):
    prev=None
    for j,(x,profile) in enumerate(rows):
        row=[add((x,y,z)) for y,z in profile]
        if prev is None:face(row[::-1],cols[0])
        else:
            for i in range(len(row)):
                b=(i+1)%len(row)
                face([prev[i],prev[b],row[b],row[i]],cols[i%len(cols)],[(i/len(row),(j-1)/len(rows)),((i+1)/len(row),(j-1)/len(rows)),((i+1)/len(row),j/len(rows)),(i/len(row),j/len(rows))],sm)
        prev=row
    face(prev,cols[0])
def deck(k,snow):
    if snow:
        seq=[(-.78,.019,.058),(-.773,.059,.054),(-.755,.096,.043),(-.731,.121,.026),(-.696,.139,.01),(-.64,.148,.002),(-.578,.149,0),(-.45,.14,.001),(-.27,.13,.002),(-.14,.126,.003),(0,.125,.003)]
        seq+=[(-x,y,z) for x,y,z in seq[-2::-1]]
        if k:seq=[seq[i] for i in [0,2,4,6,9,11,14,16,18,20]]
    else:
        seq=[(-.785,.031,.024),(-.782,.044,.022),(-.766,.052,.016),(-.738,.054,.007),(-.665,.055,0),(-.568,.053,.001),(-.41,.048,.002),(-.21,.043,.003),(0,.04,.004),(.185,.041,.003),(.357,.045,.002),(.52,.052,.001),(.635,.059,0),(.72,.063,.003),(.78,.064,.01),(.828,.061,.024),(.871,.052,.048),(.901,.036,.071),(.913,.017,.083),(.915,.008,.085)]
        if k:seq=[seq[i] for i in [0,3,4,7,9,12,14,16,18,19]]
    prev=None
    for i,(x,w,z) in enumerate(seq):
        h=.009 if snow else .006+.01*max(0,1-abs(x/.77)**1.7)
        row=[add((x,y,Z)) for y,Z in [(-w,z),(w,z),(w,z+h),(-w,z+h)]]
        u=(x-seq[0][0])/(seq[-1][0]-seq[0][0]);v=w/(.3 if snow else .13)
        if prev:
            for l,c in enumerate([B,G,P if snow else L,G]):
                q=(l+1)%4
                face([prev[l],prev[q],row[q],row[l]],c,[(a,.5+b) for a,b in [(u0,v0),(u0,-v0),(u,-v),(u,v)]] if l==2 else [(u0,0),(u0,1),(u,1),(u,0)],False)
        else:face(row[::-1],G)
        prev=row;u0=u;v0=v
    face(row,G)
def ski(k):
    deck(k,False)
    block((-.007,0,.023),(.446,.062,.015),D,.008 if not k else 0)
    for s in (-1,1):
        x=s*.175
        block((x,0,.04),(.101,.071,.024),M,.009 if not k else 0)
        if k:
            block((x,0,.065),(.065,.065,.044),D,0);continue
        block((x,0,.052),(.087,.068,.011),O,.008)
        if s>0:
            for y in [-.025,.025]:
                beam((.139,y,.061),(.19,y*.48,.075),.024,.029,D,.007)
            block((.198,0,.071),(.048,.051,.035),D,.012)
            block((.2,0,.09),(.029,.032,.006),G,.006)
            vertical(.2,0,[(.093,.006),(.095,.006)],6,M)
            block((.134,0,.036),(.029,.054,.009),G,.004)
        else:
            beam((-.152,0,.066),(-.205,0,.086),.06,.033,D,.008)
            beam((-.196,0,.091),(-.249,0,.057),.043,.014,M,.004)
            rod((-.182,-.034,.073),(-.182,.034,.073),.008,6,G)
            for y in [-.046,.046]:
                tube([(-.134,y*.58,.038),(-.134,y,.036),(-.214,y,.01)],.003,4,G,(0,0,1))
def snowboard(k):
    deck(k,True)
    for s in (-1,1):
        start=len(V)
        block((0,0,.026),(.236,.131,.026),D,.024 if not k else 0)
        if not k:
            vertical(0,0,[(.039,.051),(.043,.051)],9,M)
            for a in range(4):vertical(.031*cos(a*pi/2),.031*sin(a*pi/2),[(.043,.006),(.046,.006)],5,G)
        for t in [-1,1]:
            beam((-.099,.062*t,.068),(.097,.062*t,.042),.012,.037,U,.003 if not k else 0)
        beam((-.096,0,.065),(-.137,0,.205),.113,.023,D,.01 if not k else 0)
        if not k:
            beam((-.111,0,.068),(-.148,0,.202),.073,.012,U,.005)
            beam((-.131,0,.184),(-.141,0,.215),.11,.023,O,.007)
        for x,h in [(.071,.088),(-.044,.139)]:
            if k:
                tube([(x,-.062,.056),(x,0,h),(x,.062,.056)],.016,3,B,cap=False)
            else:
                tube([(x,-.062,.054),(x,-.053,h-.016),(x,-.025,h),(x,.025,h),(x,.053,h-.016),(x,.062,.054)],.018,6,B)
                block((x,-.044,h-.004),(.045,.033,.019),G,.005)
                block((x,-.044,h+.008),(.023,.026,.008),O,.004)
        transform(start,(s*.266,0,0),Matrix.Rotation(-pi/2+s*.247,3,'Z'))
def pole(k):
    if k:
        vertical(0,0,[(-1.125,.003),(-.073,.009),(-.07,.018),(.075,.017)],5,[O,M,B])
        vertical(0,0,[(-1.05,.038),(-1.04,.038)],5,D)
        pts=[(-.018,.052),(-.084,-.103),(-.06,-.123),(-.018,.024)]
        rows=[[add((x+dx,0,z)) for dx in (-.005,.005)] for x,z in pts]
        for a,b in zip(rows,rows[1:]):face(a+b[::-1],B)
        return
    vertical(0,0,[(-1.125,.001),(-1.104,.006),(-1.061,.007),(-1.039,.008),(-.828,.0085),(-.223,.009),(-.197,.009),(-.075,.009)],7,[G,D,B,M,O,W,D])
    vertical(0,0,[(-.078,.02),(-.064,.022),(-.052,.017),(.036,.015),(.056,.021),(.069,.021),(.075,.014)],7,[O,D,B,B,D,O,O])
    vertical(0,0,[(-1.054,.01),(-1.049,.04),(-1.043,.042),(-1.04,.012)],6,D)
    tube([(-.012,0,.054),(-.044,0,.035),(-.083,.006,-.07),(-.079,.012,-.122),(-.053,.014,-.124),(-.032,.006,-.059),(-.019,0,.045)],.007,4,B,(0,1,0),False)
def sled(k):
    # rolled upper edges, moulded tub with a recessed seat
    path=[(-.525,.101,.445,.495),(-.497,.176,.392,.495),(-.452,.203,.238,.472),(-.406,.216,.145,.391),(-.339,.224,.108,.328),(-.202,.228,.106,.29),(-.066,.221,.112,.261),(.061,.213,.129,.229),(.166,.204,.123,.209),(.298,.197,.114,.212),(.397,.193,.128,.239),(.463,.172,.158,.281),(.506,.127,.211,.289),(.525,.072,.245,.294)]
    if k:path=[path[i] for i in (0,2,4,6,8,10,12,13)]
    rows=[]
    for x,w,z,t in path:
        h=t-z
        half=[(w*.68,z),(w*.87,z+.13*h),(w*.963,t-.026),(w,t-.015),(w,t-.004),(w*.972,t),(w*.90,t-.003),(w*.873,t-.019),(w*.802,z+.025+.12*h),(w*.65,z+.022)]
        if k:half=[half[i] for i in (0,4,6,9)]
        rows.append((x,[(-a,b) for a,b in half[::-1]]+half))
    sliceX(rows,[U]*len(rows[0][1]),True)
    for s in (-1,1):
        y=s*.114
        beam((-.409,y,.049),(.4,y,.049),.046,.046,M,.009 if not k else 0)
        for x in (-.292,.286):
            block((x,y,.093),(.114,.064,.067),D,.01 if not k else 0)
            rod((x,y-.025,.044),(x,y+.025,.044),.044,6 if k else 14,B)
            if not k:rod((x,y-.03,.044),(x,y+.03,.044),.024,10,G)
        if not k:
            tube([(-.296,s*.217,.304),(-.25,s*.221,.349),(-.204,s*.22,.351),(-.079,s*.211,.308),(-.059,s*.206,.256)],.013,8,D,(0,1,0))
            beam((.146,s*.092,.162),(.324,s*.092,.159),.096,.026,B,.011)
            for j in range(6):block((.165+.026*j,s*.092,.178-.00042*j),(.012,.087,.006),M,.002)
    if not k:
        tray((-.222,0,.134),.294,.317,.049,[(0,.023),(.017,0),(.035,.013)],2,[B,D,T])
        tray((-.425,0,.309),.294,.303,.047,[(-.014,.016),(0,0),(.026,.015)],2,[D,B,T],1.164)
    else:
        block((-.217,0,.148),(.29,.31,.033),T,0)
        beam((-.368,0,.175),(-.48,0,.44),.301,.034,T)
def brake(k):
    rod((0,-.041,0),(0,.041,0),.033,6 if k else 14,M)
    rod((0,0,0),(-.076,0,.218),.014,5 if k else 10,D)
    rod((-.076,-.073,.218),(-.076,.073,.218),.023,6 if k else 12,R)
    if not k:
        for y in [-.071,.071]:rod((-.076,y-.006,.218),(-.076,y+.006,.218),.026,9,B)

def axle(x,z,y0,y1,r,n,c):
    rod((x,y0,z),(x,y1,z),r,n,c)
def ring(y,r1,r2,w,n,c):
    lathe((0,y,0),(0,1,0),[(-w/2,r1),(-w/2,r2),(w/2,r2),(w/2,r1)],n,c,caps=False,loop=True)
def wheel(k,rear):
    n=24 if k else 48
    if k:
        lathe((0,0,0),(0,1,0),[(-.019,.289),(-.032,.344),(-.017,.3683),(.017,.3683),(.032,.344),(.019,.289)],n,[D,B,B,B,D,M],caps=False,loop=True)
    else:
        lathe((0,0,0),(0,1,0),[(-.019,.292),(-.019,.312),(-.029,.323),(-.032,.341),(-.028,.353),(-.017,.362),(0,.364),(.017,.362),(.028,.353),(.032,.341),(.029,.323),(.019,.312),(.019,.292)],n,[D,B,B,B,B,B,B,B,B,B,B,D,M],caps=False,loop=True)
        for i in range(40):
            for j in [-1,0,1]:
                start=len(V)
                block((0,0,0),(.025,.017,.007),B,0)
                angle=(i+abs(j)*.41)*pi/20
                rot=Matrix.Rotation(angle,3,'Y')
                transform(start,rot@Vec((0,j*.021,.3648 if not j else .355)),rot@Matrix.Rotation(-j*.514,3,'X')@Matrix.Rotation(.23*(-1)**i,3,'Z'))
        for s in (-1,1):
            ring(.019*s,.294,.299,.002,40,G)
    axle(0,0,-.055,.055,.024,8 if k else 16,D)
    for s in (-1,1):
        axle(0,0,s*.029,s*.037,.038,8 if k else 16,M)
    count=16 if k else 32
    for i in range(count):
        a=i*2*pi/count;b=a+(.47 if i%4<2 else -.47);s=(-1)**i
        rod((.033*cos(b),.033*s,.033*sin(b)),(.295*cos(a),0,.295*sin(a)),.0016 if k else .00118,3 if k else 4,G)
    ring(.044,.075,.102,.004,16 if k else 32,G)
    for i in range(6):
        a=i*pi/3
        rod((.019*cos(a),.044,.019*sin(a)),(.083*cos(a+.31),.044,.083*sin(a+.31)),.006,3 if k else 5,M)
    if not k:
        for i in range(12):
            t=i*pi/6
            axle(.092*cos(t),.092*sin(t),.045,.0468,.0048,5,D)
        axle(0,0,.05,.083,.012,10,G)
    if rear:
        if k:rod((0,-.034,0),(0,-.069,0),.089,12,M,.029)
        else:
            for i in range(7):
                y=-.034-i*.005
                axle(0,0,y,y-.003,.096-i*.011,18,G if i%2 else M)
def frame(k):
    n=6 if k else 12
    bb=(-.192,0,.353)
    rod((.38,0,.83),(.311,0,.962),.04,n,C,.033)
    tube([(-.192,0,.353),(-.104,0,.373),(.132,0,.615),(.371,0,.854)],.044,n,C,(0,1,0))
    tube([(-.284,0,.686),(-.104,0,.737),(.182,0,.896),(.329,0,.931)],.027,n,C,(0,1,0))
    tube([bb,(-.199,0,.493),(-.299,0,.731)],.034,n,C,(0,1,0))
    rod((-.298,0,.712),(-.35,0,.842),.018,n,D)
    axle(-.192,.353,-.051,.051,.041,n,M)
    for s in [-1,1]:
        tube([(-.63,s*.075,.3683),(-.47,s*.068,.361),(-.27,s*.062,.403),(-.165,s*.037,.421)],.017,n,D,(0,1,0))
        tube([(-.63,s*.073,.3683),(-.472,s*.064,.469),(-.296,s*.054,.602),(-.234,s*.027,.61)],.015,n,C,(0,1,0))
        axle(-.63,.3683,s*.048,s*.08,.025,n,M)
        beam((-.285,s*.041,.606),(-.126,s*.041,.676),.022,.05,D,.009 if not k else 0)
    for x,z in [(-.16,.414),(-.238,.623),(-.127,.676)]:
        axle(x,z,-.052,.052,.025,n,M)
        if not k:axle(x,z,-.057,.057,.014,8,G)
    # coil shock
    p=Vec((-.138,0,.431));d=Vec((.012,0,.245));a,b,c=basis(d)
    rod(p,p+d,.021,n,D)
    if k:rod(p+.13*d,p+.83*d,.032,n,O)
    else:
        for i in [.12,.83]:rod(p+i*d,p+(i+.049)*d,.036,10,M)
        tube([p+(.17+t*.666)*d+.029*(cos(t*14*pi)*a+sin(t*14*pi)*b) for t in np.linspace(0,1,78).tolist()],.005,5,O,d)
        rod((-.162,0,.419),(-.138,0,.441),.017,8,M)
    rows=[]
    for x,w,z in [(-.481,.036,.856),(-.457,.069,.853),(-.401,.076,.843),(-.33,.047,.836),(-.278,.026,.841),(-.216,.019,.843),(-.201,.008,.844)]:
        rows.append((x,[(-w*.8,z-.014),(w*.8,z-.014),(w,z+.004),(w*.75,z+.018),(0,z+.023),(-w*.75,z+.018),(-w,z+.004)]))
    sliceX(rows,[M,D,B,T,T,B,D],True)
    if not k:
        for y in [-.025,.025]:tube([(-.462,y,.847),(-.404,y,.81),(-.327,y,.815),(-.257,y,.834)],.005,6,M,(0,1,0))
        for i in range(3):
            t=.55+i*.052
            rod((-.104+.475*t,0,.373+.481*t),(-.104+.475*(t+.026),0,.373+.481*(t+.026)),.0455,12,[O,W,O][i])
        rod((-.277,0,.68),(-.299,0,.732),.036,12,D)
        block((-.592,.048,.449),(.078,.039,.043),D,.01)
        tube([(.349,.031,.913),(.16,.041,.864),(-.035,.046,.77),(-.216,.054,.691),(-.289,.063,.583),(-.436,.076,.492),(-.591,.064,.451)],.004,5,B,(0,1,0))
        tube([(-.35,-.061,.389),(-.595,-.089,.398),(-.701,-.091,.39),(-.718,-.094,.33),(-.668,-.09,.28),(-.59,-.085,.307)],.004,5,B,(0,1,0))
        for x,z in [(-.593,.304),(-.55,.238)]:axle(x,z,-.089,-.077,.01,8,G)
    # chain and jockey wheels
    for x,z in [(-.593,.304),(-.55,.238)]:
        axle(x,z,-.074,-.055,.024,n,D)
    beam((-.62,-.078,.366),(-.548,-.078,.231),.011,.032,M)
    for p,q in [((-.633,-.054,.423),(-.192,-.054,.423)),((-.203,-.054,.286),(-.558,-.062,.215)),((-.565,-.063,.221),(-.683,-.054,.36))]:
        beam(p,q,.009,.009,G)
def fork(k):
    n=6 if k else 12
    for s in [-1,1]:
        y=s*.073
        rod((.63,y,.3683),(.482,y,.66),.027,n,D,.024)
        rod((.484,y,.656),(.313,y,.987),.019,n,A)
        axle(.63,.3683,s*.047,s*.098,.029,n,M)
        if not k:
            for t in [.27,.31,.858,.957]:
                p=Vec((.63,y,.3683));v=Vec((-.148,0,.292))
                rod(p+t*v,p+(t+.037)*v,.028,n,O if t<.9 else M)
            rod((.324,y,.963),(.308,y,.994),.024,n,D)
    for x,z in [(.393,.808),(.309,.977)]:
        block((x,0,z),(.068,.196,.033),D,.018 if not k else 0)
    beam((.31,0,.982),(.364,0,1.016),.056,.047,M,.009)
    tube([(.324,-.392,1.047),(.357,-.163,1.039),(.366,-.072,1.016),(.366,.072,1.016),(.357,.163,1.039),(.324,.392,1.047)],.014,n,D)
    for s in (-1,1):
        rod((.344,s*.265,1.043),(.323,s*.398,1.047),.019,n,B)
        if not k:
            for i in range(7):
                t=.283+.015*i
                rod((.386-.16*t,s*t,1.043+.032*(t-.265)),(.385-.16*t,s*(t+.004),1.043+.032*(t-.265)),.0199,8,D)
            for t in (.267,.391):rod((.384-.15*t,s*t,1.045),(.382-.15*t,s*(t+.009),1.045),.021,10,O)
            rod((.35,s*.252,1.041),(.412,s*.23,1.008),.013,8,M)
            rod((.412,s*.23,1.008),(.397,s*.343,.995),.007,7,G)
            tube([(.412,s*.23,1.008),(.456,s*.185,.961),(.47,s*.064,.911),(.438,-s*.098,.876),(.349,-s*.052,.902)],.0037,5,B,(0,0,1))
    if not k:
        tube([(.521,-.072,.596),(.495,-.055,.692),(.468,0,.727),(.495,.055,.692),(.521,.072,.596)],.018,8,D)
        tube([(.417,-.225,1.013),(.468,-.127,.909),(.458,.032,.807),(.478,.094,.603),(.562,.059,.438)],.004,5,B)
        block((.563,.046,.428),(.051,.031,.061),D,.009)
def crank(k):
    n=6 if k else 12
    axle(0,0,-.073,.073,.023,n,G)
    ring(-.055,.05,.071,.008,16 if k else 32,D)
    for i in range(4):
        a=i*pi/2
        rod((0,-.055,0),(.058*cos(a),-.055,.058*sin(a)),.01,n,M)
    for s in (-1,1):
        beam((0,.072*s,0),(-s*.16,.081*s,s*.04),.023,.033,D,.008 if not k else 0)
        axle(-s*.16,s*.04,s*.064,s*.095,.021,n,M)
def pedal(k):
    for x in [-.045,.045]:block((x,0,0),(.017,.104,.018),O,.005 if not k else 0)
    for y in [-.045,0,.045]:block((0,y,0),(.081,.014,.017),O,.004 if not k else 0)
    axle(0,0,-.054,.054,.011,6 if k else 10,D)
    if not k:
        for x in [-.045,.045]:
            for y in [-.04,-.013,.013,.04]:
                vertical(x,y,[(-.013,.003),(.013,.003)],5,G)
parents_map={'brake':'luge','Wheel_Front':'Fork','Pedal_L':'Crank','Pedal_R':'Crank'}
def make(name,k):
    global V,F,UV,SM
    origin=(0,0,0)
    specs={
    'skis':[('ski_L',ski,(0,.1,0)),('ski_R',ski,(0,-.1,0))],
    'snowboard':[('snowboard',snowboard,origin)],
    'baton':[('baton',pole,origin)],
    'luge':[('luge',sled,origin),('brake',brake,(.049,0,.16))],
    'vtt':[('Frame',frame,origin),('Fork',fork,(.347,0,.895)),('Wheel_Front',lambda k:wheel(k,False),(.63,0,.3683)),('Wheel_Rear',lambda k:wheel(k,True),(-.63,0,.3683)),('Crank',crank,(-.192,0,.353)),('Pedal_L',pedal,(-.352,.145,.393)),('Pedal_R',pedal,(-.032,-.145,.313))]}
    parts={}
    for part,fn,pos in specs[name]:
        V=[];F=[];UV=[];SM=[];fn(k)
        if part=='Fork':V=[tuple(Vec(p)-Vec(pos)) for p in V]
        parts[part]=(pos,V,F,UV,SM)
    return parts
if '--test' in sys.argv:
    for name in names:
        for k in range(2):
            parts=make(name,k)
            counts={key:sum(len(f)-2 for f in val[2]) for key,val in parts.items()}
            coords=np.concatenate([np.array(v)+p for p,v,*_ in parts.values()])
            print(name,k,sum(counts.values()),counts,np.ptp(coords,axis=0).round(3))

