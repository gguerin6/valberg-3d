from pathlib import Path
src=(Path(__file__).parent/'front_build.py').read_text(encoding='utf-8-sig')
exec(src[:src.index('def atlas():')].replace("if '--test'","if False"))
names='teleski_pylone teleski_motrice teleski_retour teleski_perche lampadaire_crosse lampadaire_droit lampadaire_plat lampadaire_ancien lampadaire_bras lampadaire_lyre glissiere_rondins cloture_lisses cloture_rondins cloture_barreaux cloture_palines palissade_planches grillage_vert mur_alveoles bloc_1 bloc_2 bloc_3 bloc_4'.split()
args=sys.argv[sys.argv.index('--')+1:]
ids=[int(a) for a in args if a.isdigit()] or list(range(22))
def family(i):return 'metal13' if i<10 or i==16 else 'bois13' if i<16 else 'pierre13'
def tile(c):
    if I==17 and c==3:return 1081,1081,1985,1300
    if I==21 and c==3:return 1081,1381,1985,1985
    if I>=17:
        x=(c%2)*1024;y=(c//2)*1024
        return x+55,y+55,x+969,y+969
    if 10<=I<16:return 104,c*256+14,1944,c*256+242
    if c==15:return 1076,1076,1996,1996
    x=c%4*512;y=c//4*512
    return x+28,y+28,x+484,y+484
def bake(kind):
    import zlib
    def png(key,a):
        def chunk(k,b):return struct.pack('>I',len(b))+k+b+struct.pack('>I',zlib.crc32(k+b))
        (root/'textures'/(kind+'_'+key+'.png')).write_bytes(bytes.fromhex('89504e470d0a1a0a')+chunk(b'IHDR',struct.pack('>2I5B',N,N,8,6 if a.shape[2]==4 else 2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in a),7))+chunk(b'IEND',b''))
    metal=kind=='metal13';wood=kind=='bois13'
    N=512 if metal else 1024
    rgb=np.zeros((N,N,3));orm=rgb.copy();norm=rgb.copy();alpha=np.full((N,N,1),255)
    rng=np.random.default_rng(815)
    colors=([(38,94,88),(69,117,104),(109,112,111),(54,53,51),(40,43,49),(153,156,155),(211,204,190),(28,38,64),(153,148,133),(97,77,59),(58,92,65),(32,76,53),(149,146,136),(180,177,154),(44,84,53)] if metal else [(170,146,116),(94,66,47),(131,112,94),(153,139,121),(167,129,92),(125,98,77),(78,69,60),(175,156,135)] if wood else [(137,126,108),(91,89,85),(169,144,111),(126,113,95)])
    for c,base in enumerate(colors):
        w,h=(128,128) if metal else (N,128) if wood else (512,512)
        if c==14:w=h=256
        x0=0 if wood else (c% (4 if metal else 2))*w;y0=N-h*(1+(c if wood else c//(4 if metal else 2)))
        if c==14:x0=256;y0=0
        if c==13:x0=128
        if c==12:x0=0
        sl=np.s_[y0:y0+h,x0:x0+w];y,x=np.indices((h,w))
        def noise(a,b=None):
            b=b or a
            u=x/a;v=y/b;l=u.astype(int);m=v.astype(int)
            r=rng.standard_normal((m.max()+2,l.max()+2))
            u-=l;v-=m;u=u*u*(3-2*u);v=v*v*(3-2*v)
            return (1-v)*(r[m,l]*(1-u)+r[m,l+1]*u)+v*(r[m+1,l]*(1-u)+r[m+1,l+1]*u)
        g=noise(1);a=noise(21);b=noise(6);q=noise(2);p=noise(56)
        if wood:
            t=y+noise(170,38)*3+noise(35,12)*.5
            for j in range(3):
                dx=(x-rng.uniform(40,980))/2.7;dy=y-rng.uniform(15,107);r=np.hypot(dx,dy)
                t+=dy*1.6*np.exp(-r*r/310)
            fiss=np.maximum(0,noise(95,1.3)+.25*g-1.27)
            f=9*np.sin(t*1.6+noise(61,5)*1.8)+noise(106,2)*10+noise(35,1)*7+g*4+a*4-74*fiss
            col=base+f[...,None]+np.clip(noise(165,13),0,1.5)[...,None]*[12,17,23]
            relief=f*.48;rough=181;met=0
        elif metal:
            chip=np.clip((b*.53+g*.26+q*.4+a*.21-1.23)*3,0,1)
            f=(a*3+b*2+g*2+q*1.5+chip*23)
            if c in [8,13]:f+=np.sin(x*1.63)*9+np.cos(y*.18)*10
            col=base+f[...,None]+chip[...,None]*[25,-8,-21]
            relief=f*.51;rough=78 if c in (8,13) else 132;met=185 if c in (2,5) else 32
            if c==14:
                mask=np.minimum(abs((x+y)%23-11),abs((x-y)%23-11))<=1
                alpha[sl]=mask[...,None]*255
        else:
            f=p*10+a*12+b*10+q*10+g*7
            crack=np.clip(1-abs(p+.3*a+.084*b+.033*q)*26,0,1)
            f-=crack*49
            col=base+f[...,None]+np.clip(a*.36+p*.45+.17*b,0,1)[...,None]*[31,6,-24]
            if c==1:
                moss=np.clip(noise(16,54)*.6+q*.35+g*.24-.58,0,1)
                col+=moss[...,None]*[-28,1,-45]
            relief=f*.66;rough=198;met=0
        if not metal and not wood and c==3:col[365:]=np.array([72,48,30])+f[365:,:,None]*.73
        v,u=np.gradient(relief)
        occ=sum(np.maximum(0,np.roll(relief,s,axis)-relief) for s in (-5,-2,2,5) for axis in (0,1))/8
        rgb[sl]=col;orm[sl]=np.stack([251-occ*2.7,rough-f*.59,np.full_like(g,met)],2)
        norm[sl]=np.stack([128-2*u,128+2*v,255-g*0],2)
    if metal:rgb=np.concatenate([rgb,alpha],2)
    for k,a in [('couleur',rgb),('normales',norm),('ORM',orm)]:png(k,np.clip(a,0,255).astype('uint8'))
if '--bake' in args:
    for kind in (('pierre13',) if '--stone' in args else ('metal13','bois13','pierre13')):bake(kind)
exec(src[src.index('def materials'):src.index('def lens')].replace("'front_neige'","family(i)").replace("'front_neige_'","family(i)+'_'").replace("return {'service':m}", """if i in (1,16):
        texnode=next(n for n in nt.nodes if n.type=='TEX_IMAGE' and 'couleur' in n.image.name)
        clip=nt.nodes.new('ShaderNodeMath');clip.operation='GREATER_THAN';clip.inputs[1].default_value=.45
        link(texnode.outputs[1],clip.inputs[0]);link(clip.outputs[0],bs.inputs['Alpha'])
        m.use_backface_culling=False
    return {family(i):m}"""))

def bar(a,b,r,c=0,n=None):
    v=Vec(b)-Vec(a)
    lathe(a,v,[(0,r),(v.length,r)],n or lvl(8,5,3),c,caps=False)
def strip(a,b,v,c):
    a,b,v=map(Vec,(a,b,v));patch([a-v,b-v,b+v,a+v],c)
def ring(p,d,r,c,n,spokes):
    p=Vec(p);u,v,z=basis(d);h=min(.072,r*.093)
    if K==2:
        disc(p-z*h,z,r,2*h,c,n);return
    prof=[(-h,r*.91),(-h,r),(-h*.64,r), (0,r*.963),(.64*h,r),(h,r),(h,r*.91)] if not K else [(-h,r*.9),(-h,r),(h,r),(h,r*.9)]
    lathe(p,d,prof,n,c,loop=True)
    disc(p-z*h*1.65,z,r*.166,h*3.3,2,n//2)
    for j in range(spokes):
        t=tau*j/spokes;a=u*cos(t)+v*sin(t)
        bar(p+a*r*.14,p+a*r*.92,r*.035,1,5 if not K else 3)
def tower():
    part('pied')
    if K==2:bar((0,0,-.3),(0,0,.4),.396,12,4)
    else:
        slab(0,0,.018,.792,.784,.636,12,.061)
        disc((0,0,.336),Z,.321,.064,0,lvl(20,8,4))
        if not K:
            for j in range(8):disc((.273*cos(j*pi/4),.273*sin(j*pi/4),.4-.029),Z,.027,.029,2,6)
    part('module',(0,0,.4))
    bar((0,0,.4),(0,0,1.4),.18,0,lvl(20,10,4))
    if K!=2:
        for j in range(4):bar((.148,0,.525+j*.25),(.39,0,.525+j*.25),.018,2)
    if not K:bar((.374,0,.4),(.374,0,1.4),.02,1)
    part('head',(0,0,2.1))
    bar((0,0,1.4),(0,0,2.96),.18,0,lvl(20,10,4))
    if not K:
        for j in range(6):bar((.15,0,1.52+j*.25),(.39,0,1.52+j*.25),.018,2)
        bar((.374,0,1.4),(.374,0,2.96),.02,1)
    for s in (-1,1):
        h=2.1+.264*s
        bar((0,0,h),(0,s*1.1,h),.075,0,lvl(9,5,3))
        if K!=2:
            bar((0,0,h-.388*s),(0,s*.967,h),.04,1)
            for x in (-.188,.188):
                p=(x,s*1.1,1.935)
                disc((x,s*1.1-.062,1.935),Y,.165,.124,3,lvl(16,8,4))
                if not K:
                    for side in (-1,1):
                        disc((x,s*1.1+side*.062,1.935),Y*side,.138,.016,1,12)
                        disc((x,s*1.1+side*.078,1.935),Y*side,.048,.045,2,8)
            box(0,s*.994,1.935,.548,.055,.091,0)
            bar((0,s*.994,h),(0,s*.994,1.935),.048,0)
            if not K:
                bar((0,0,2.94),(0,s*1.155,h+.08),.018,2)
                for x in (-.226,.226):bar((x,s*.994,1.935),(0,s*.994,h),.025,0)
        else:disc((0,s*1.02,1.93),Y*s,.32,.16,3,5)
def station():
    drive=I==1
    part('station')
    bar((0,0,0),(0,0,7.5),.25,0,lvl(24,12,4))
    if K!=2:
        disc((0,0,0),Z,.295,.116,2,12)
        for z in (.14,3.8,5.25,7.35):disc((0,0,z),Z,.267,.082,1,12)
        for y in (-.197,.197):bar((-.33,y,.06),(-.33,y,7.49),.021,1)
        for j in range(24):bar((-.33,-.21,.214+.303*j),(-.33,.21,.214+.303*j),.016,2,6 if not K else 3)
        if not K:
            for j in range(8):
                disc((.268*cos(j*pi/4),.268*sin(j*pi/4),.116),Z,.022,.038,3,6)
                bar((-.33,0,.31+j*.94),(-.221,0,.31+j*.94),.023)
    for s in (-1,1):
        bar((0,0,3.27),(s*1.34,0,4.987),.081,0)
        bar((0,0,6.53),(s*1.34,0,5.014),.049,1)
        if K!=2:
            bar((0,0,7.272),(s*1.33,0,5.08),.018,2)
            if not K:
                for t in (-1,1):
                    bar((0,0,3.49),(s*1.23,t*.79,4.97),.042,0)
                    bar((0,0,6.72),(s*1.311,t*.8,5.05),.021,2)
                    bar((s*1.31,t*.79,5.023),(s*1.31,t*.79,5.5),.028,0)
                bar((0,0,7.184),(s*.672,0,7.47),.033,0)
    box(0,0,5,2.74,1.644,.164,0)
    if drive:
        slab(-.38,.14,5.394,1.742,.933,.62,0,.111)
        if K!=2:
            box(-.38,.14,5.713,1.793,.97,.077,1)
            box(.716,0,5.238,.424,.666,.334,5)
            if not K:
                for j in range(12):box(-.96+j*.064,-.335,5.432,.027,.019,.296,3,.004)
                ring((.04,-.486,5.415),Y,.381,2,22,6)
        for s in (-1,1):
            y=.854*s
            for z in (3.686,4.98):bar((-1.29,y,z),(1.256,y,z),.032)
            if K!=2:
                for x in (-1.29,0,1.256):bar((x,y,3.66),(x,y,5),.028)
                for j in range(2):
                    x=-1.29+j*1.274
                    patch([(x,y,3.686),(x+1.274,y,3.686),(x+1.274,y,4.98),(x,y,4.98)],15,s>0)
                if not K:
                    for z in (4.039,4.402):bar((-1.29,y,z),(1.256,y,z),.021)
            bar((0,y,5),(1.878,-.14,4.916),.067)
        box(.1,-1.365,4.342,2.648,.096,.105,1)
        for x in (-1.154,1.24):bar((x,-.691,5),(x,-1.365,4.33),.041)
        part('poulie',(1.83,-.14,4.914))
        ring((1.83,-.14,4.914),Y,.583,2,lvl(32,14,6),8 if not K else 4)
        part('perches')
        for j in range(10):
            x=-.994+.21*j
            if K==2:
                if j%3==0:strip((x,-1.365,4.33),(x-.113,-1.63,2.36),(.055,0,0),3)
            else:
                if not K:
                    disc((x,-1.44,4.34),Y,.079,.13,3,8)
                    rail([(x,-1.41,4.34),(x,-1.45,4.14),(x,-1.602,3.994),(x,-1.63,3.83),(x-.113,-1.63,2.36)],.021,2,6)
                    bar((x-.113,-1.63,2.36),(x-.09,-1.63,2.689),.028,3)
                else:
                    bar((x,-1.41,4.34),(x,-1.63,4),.025,2,3)
                    bar((x,-1.63,4),(x-.113,-1.63,2.36),.022,3,3)
    part('bullwheel',(0,0,4.6))
    ring((0,0,4.6),Z,1.1,0,lvl(40,18,12),10 if not K else 6)
def stick():
    part('pince')
    if K==2:strip((0,0,0),(.09,0,-.18),(.037,0,0),2)
    else:
        box(0,0,-.034,.214,.094,.068,3)
        bar((0,0,-.04),(.09,0,-.18),.034,1)
        if not K:
            for x in (-.064,.064):disc((x,-.061,-.036),Y,.035,.122,2,10)
            disc((.09,-.056,-.18),Y,.042,.112,3)
    part('tube',(.09,0,-.18))
    if K==2:bar((.09,0,-.18),(0,0,-2.36),.023,2)
    else:
        rail([(.09,0,-.18),(.08,0,-.234),(.018,0,-.306),(0,0,-.39),(0,0,-2.36)],.024,2,lvl(10,4,3))
        if not K:
            for z in (-.54,-2.36):pole(0,0,z,z+.104,.029,3)
    part('tige',(.09,0,-.18))
    if K==2:
        bar((0,0,-.421),(0,0,-2.601),.015,3)
        strip((0,0,-2.6),(-.151,0,-2.7),(.026,0,0),3)
        lathe((-.151,0,-2.7),Z,[(-.018,.146),(.024,.146)],4,3,caps=False)
    else:
        bar((0,0,-.421),(0,0,-2.565),.015,5)
        bar((0,0,-2.51),(-.151,0,-2.7),.018,3)
        lathe((-.151,0,-2.7),Z,[(-.018,.124),(.002,.146),(.024,.141),(.014,.046),(.047,.031)] if not K else [(-.018,.146),(.024,.146)],lvl(20,8,4),3)

def light():
    i=I;low=K==2
    if i==4:part('mat')
    if i!=8:
        h={4:7.78,5:7.94,6:8.141,7:6.25,9:4.85}[i]
        c=7 if i==9 else 6 if i==7 else 5
        if low:bar((0,0,0),(0,0,h),.075,c,4)
        else:
            prof=[(0,.122),(.164,.12),(.203,.101),(1.061,.094),(1.1,.078),(h-.1,.042),(h,.043)] if not K else [(0,.106),(h,.044)]
            if i==7:prof=[(0,.099),(5.151,.083),(5.167,.052),(h,.052)]
            lathe((0,0,0),Z,prof,lvl(16,8,4),c)
            if not K:
                for z in (.1,.953):disc((0,0,z),Z,.121 if z<.2 else .098,.034,c,16)
    if i==4:
        part('crosse')
        if low:
            for a,b in zip([(0,0,6.53),(.34,0,7.63),(1.11,0,8.29)],[(.34,0,7.63),(1.11,0,8.29),(2.15,0,8.467)]):bar(a,b,.038,5,3)
            lathe((2.15,0,0),Z,[(7.834,.129),(8.025,.358),(8.5,.047)],5, [8,4],caps=False);return
        for z in [6.377,7.251]:
            disc((0,0,z),Z,.066,.094,2,10)
            bar((0,0,z+.04),(.183,0,z+.04),.028,2)
        pts=[(.172,0,6.245),(.172,0,6.731)]+[(.172+1.978*(1-cos(t)),0,6.731+1.73*sin(t)) for t in np.linspace(.1,pi/2,lvl(14,6,3))]
        rail(pts,.039,5,lvl(8,4,3))
        disc((2.15,0,8.296),Z,.041,.201,4,8)
        lathe((2.15,0,0),Z,[(7.835,.06),(7.865,.18),(7.972,.27),(7.968,.346),(8.013,.346),(8.057,.267),(8.175,.212),(8.246,.143),(8.268,.079),(8.341,.07)] if not K else [(7.84,.12),(7.98,.346),(8.22,.172),(8.329,.06)],lvl(24,10,5),[8,13,4,4,4,4,4,4,4] if not K else [8,4,4])
    elif i==5:
        if low:
            bar((0,0,7.93),(.663,0,8.116),.046,5,3)
            lathe((.66,0,0),Z,[(7.851,.117),(8.109,.386),(8.35,.105)],6,[8,5],caps=False,phase=pi/2);return
        rail([(0,0,7.866),(.086,0,7.964),(.283,0,8.018),(.662,0,8.018)],.042,5,lvl(8,4,3))
        rail([(.66,.36*cos(t),8.118+.327*sin(t)) for t in np.linspace(pi,2*pi,lvl(13,7,3))],.027,2,lvl(7,4,3))
        lathe((.66,0,0),Z,[(7.872,.068),(7.914,.143),(8.011,.204),(8.153,.214),(8.13,.321),(8.191,.32),(8.281,.239),(8.35,.078)] if not K else [(7.878,.102),(8.122,.317),(8.35,.086)],lvl(21,10,5),[13,8,13,4,5,5,5] if not K else [8,5])
        if not K:
            for s in (-1,1):disc((.66,.294*s,8.136),Y*s,.041,.089,2)
    elif i in [6,7,8]:
        x,z,width,r={6:(.74,8.14,.633,.185),7:(1.72,8.196,.598,.139),8:(1.2,.757,.668,.164)}[i]
        pts=[(0,0,8.099),(.052,0,8.159),(.538,0,8.159)] if i==6 else [(1.72*(1-cos(t)),0,6.25+1.961*sin(t)) for t in np.linspace(0,1.46,lvl(15,6,3))] if i==7 else [(.028,0,0),(.044,0,.117),(.085,0,.207),(.191,0,.298),(1.054,0,.692)]
        if low:
            if i==6:pts=[pts[0],pts[-1]]
            if i==8:pts=[(0,0,0),pts[-1]]
            for a,b in zip(pts,pts[1:]):strip(a,b,(.0 if i==8 else .027,0,-.024),2)
            X1=x-width/2;X2=x+width/2
            for sign in (-1,1):
                patch([(X1,0,z-.088),(x,sign*r,z),(X2,0,z+.031),(x,0,8.25 if i==6 else 8.35 if i==7 else .909)],2,sign>0)
                patch([(X1,0,z-.088),(x,0,z-.113),(X2,0,z+.031),(x,sign*r,z)],8,sign>0)
            return
        rail(pts,.028 if i==8 else .04,2 if i!=7 else 5,lvl(8,5,3))
        if i==8:slab(.021,0,.071,.042,.116,.223,2)
        if i==6:
            slab(.74,0,8.171,.634,.37,.158,2,.084)
            slab(.796,0,8.088,.451,.306,.05,8,.066)
            if not K:
                for j in range(6):box(.466+.031*j,0,8.087,.015,.252,.029,4,.004)
        else:
            n=lvl(12,6,3)
            for j,t in enumerate(np.linspace(-1,1,lvl(10,5,3))):
                a=sqrt(1-.96*t*t)
                row=[add((x+width*.5*t,r*a*cos(k*tau/n),z+(.119 if i==8 else .045)*t+.134*a*sin(k*tau/n))) for k in range(n)]
                if j:
                    for k in range(n):
                        l=(k+1)%n;face([old[k],old[l],row[l],row[k]],8 if k>=n/2 and t>-.48 else 5,sm=True)
                else:face(row[::-1],2)
                old=row
            face(row,5)
            if i==7:
                for idx,p in enumerate(V):
                    if p[2]>8.25:V[idx]=(*p[:2],p[2]+(.012 if not K else .03))
    else:
        for j in range(3):
            u=X*cos(tau*j/3)+Y*sin(tau*j/3);p=u*.538
            pts=[Z*4.63+u*.068,Z*4.154+u*.105,Z*4.022+u*.181,Z*3.956+u*.305,Z*3.98+u*.432,Z*4.056+u*.511,Z*4.218+p,Z*4.319+p]
            if low:
                for a,b in zip(pts[::3],pts[3::3]):strip(a,b,u*.036,7)
                lathe(p,Z,[(4.185,.046),(4.95,.269)],4,13,caps=True)
            else:
                rail(pts,.031,7,lvl(8,4,3))
                lathe(p,Z,[(4.23,.047),(4.359,.071),(4.532,.15),(4.553,.147),(4.81,.238),(4.853,.269),(4.89,.267),(4.95,.049)] if not K else [(4.23,.046),(4.548,.147),(4.866,.259),(4.95,.07)],lvl(20,8,4),[2,5,5,13,8,2,5] if not K else [5,13,2])
        if not low:disc((0,0,4.633),Z,.079,.084,7,10)

def timber(a,b,r,c,n,cap=False,bow=0,tilt=0):
    a,b=Vec(a),Vec(b);u,v,d=basis(b-a)
    steps=4 if not K and bow else 1
    for j in range(steps+1):
        p=a.lerp(b,j/steps)+Z*(bow*sin(pi*j/steps))
        row=[]
        for h in range(n):
            t=tau*h/n
            q=p+r*(u*cos(t)+v*sin(t))*(1+.042*sin(h*5+j*3) if j and j!=steps else 1)
            if j==steps:q.z-=tilt*(1+cos(t))
            row.append(add(q))
        if j:
            for h in range(n):
                l=(h+1)%n
                face([old[h],old[l],row[l],row[h]],c, [((j-1)/steps,h/n),((j-1)/steps,(h+1)/n),(j/steps,(h+1)/n),(j/steps,h/n)],True)
        old=row
    if cap:face(row,c)
def board(x,y,z,w,d,h,c,rounded=False):
    a=x-w/2;b=x+w/2
    pts=[(a,z),(b,z)]
    if rounded:
        pts+=[(x+w*.5*cos(t),z+h-w*.5+w*.5*sin(t)) for t in np.linspace(0,pi,7 if not K else 2)]
    else:pts+=[(b,z+h-.012),(b-.009,z+h),(a+.009,z+h),(a,z+h-.008)] if not K else [(b,z+h),(a,z+h)]
    rows=[]
    for s in (-1,1):
        row=[add((u,y+s*d*.5,v)) for u,v in pts]
        uv=[((v-z)/h,(u-a)/w) for u,v in pts]
        face(row[:: -s],c,uv[::-s]);rows.append(row)
    for j in range(len(pts)):
        l=(j+1)%len(pts)
        if K and j==0:continue
        face([rows[0][l],rows[0][j],rows[1][j],rows[1][l]],c,[(1,0),(0,0),(0,1),(1,1)])
def fence():
    i=I;low=K==2
    if i==16:
        bar((.032,0,0),(.032,0,1.5),.032,0,lvl(16,7,4))
        if not low:
            disc((.032,0,1.435),Z,.032,.065,0,8)
            for z in ([.057,.51,.995,1.464] if not K else [.057,1.464]):bar((0,.03,z),(2.5,.03,z),.005,0,4)
        nx,ny=(3,2) if not K else (2,1) if K==1 else (1,1)
        for j in range(nx):
            for l in range(ny):
                x=j*2.5/nx;z=l*1.41/ny+.055
                patch([(x,.034,z),(x,.034,z+1.41/ny),(x+2.5/nx,.034,z+1.41/ny),(x+2.5/nx,.034,z)],15,uv=[(0,0),(0,.9),(.9,.9),(.9,0)])
        return
    h=[.8,1.1,1,1.2,.95,1.8][i-10];c=i-10
    if i==15:
        if low:
            for j in range(2):box(.5+j,0,.9,1,.063,1.8,5) if False else patch([(j,.031,0),(j,.031,1.8),(j+1,.031,1.8),(j+1,.031,0)],5,uv=[(0,0),(1,0),(1,1),(0,1)])
            strip((0,0,1.8),(2,0,1.8),Y*.031,5)
            patch([(0,-.031,0),(2,-.031,0),(2,-.031,1.8),(0,-.031,1.8)],5,uv=[(0,0),(0,1),(1,1),(1,0)])
            return
        for j in range(14):
            board((j+.5)/7,.002*sin(j),0,1/7,.057,h-.043*abs(sin(j*2.76)),[5,2,5,3,5,5,2][j%7])
            if not K:
                for z in (.327,1.427):disc(((j+.5)/7,.029+.002*sin(j),z),Y,.007,.003,6,4)
        return
    r=[.108,.066,.074,.071,.061][c]
    if i==14:
        if low:
            for j in range(7):strip(((j+.5)*2/7,.043,.071),((j+.5)*2/7,0,.95),X*.08,4)
            for z in (.263,.754):strip((0,-.049,z),(2,-.049,z),Z*.045,4)
            strip((.061,-.153,0),(.061,-.153,.95),X*.061,4);return
        for j in range(12):board((j+.5)/6,.026,.067,.099,.034,.883,4 if j%3 else 0,True)
        for z in (.263,.754):box(1,-.013,z,2,.056,.091,4)
        board(.061,-.096,0,.122,.114,.95,4)
        if not K:
            for j in range(0,12,2):
                for z in (.263,.754):disc(((j+.5)/6,.043,z),Y,.008,.003,6,5)
        return
    for j in range(2 if i==10 else 1):
        if i==11:board(r,-.041,0,.132,.132,h,c) if not low else strip((r,-.107,0),(r,-.107,h),-X*r,c)
        else:
            timber((j*2+r,-r,0),(j*2+r,-r,h),r,c,lvl(16,7,3),not low,tilt=.027 if i==10 else .009)
            if not K and i==10:
                lathe((j*2+r,-r,0),Z,[(0,.108),(.174,.108)],12,6,caps=False)
    if i==10:
        if not K:bar((1.993,.097,.62),(2.007,.097,.62),.101,6,20)
        for j in range(2):
            timber((2*j, .097,.62),(2*j+2,.097,.62),.1,c,lvl(20,6,3),bow=.004)
            if not K:
                for x in (2*j+.111,2*j+1.903):disc((x,.193,.62),Y,.021,.012,6,8)
        return
    for z in ([.333,.905] if i==11 else [.282,.81] if i==12 else [.17,1.035]):
        if i==11:
            if low:strip((0,.071,z),(2,.071,z),-Z*.077,c)
            else:
                st=len(UV)
                box(1,.048,z,2,.048,.155,c)
                for k in range(st,len(UV)-(8 if K else 16)):
                    u,v=UV[k];UV[k]=(104+(v-270)*1840/228,270+(u-104)*228/1840)
        elif low:strip((0,.108,z),(2,.108,z),-Z*.055,c)
        else:timber((0,.054,z),(2,.054,z),.055,c,lvl(14,6,3),bow=.014 if z<.5 else -.016)
        if not K:disc((r,.069 if i==11 else .103,z),Y,.014,.012,6,8)
    if i==13:
        for j in range(9):
            x=.244+j*.203
            if low:
                if j%2==0:strip((x,.053,.17),(x,.053,1.035),X*.025,3)
            else:timber((x,.053,.211),(x,.053,.989),.025,c,lvl(8,4,3))

def wall():
    if K==2:
        prof=[(0,0)]
        for j in range(3):prof.extend([(.39,j/3+.089),(.39,j/3+.205),(.109,(j+1)/3)])
        prof.append((0,1))
        a,b=[[add((x,y,z)) for x,z in prof] for y in (-1,1)]
        face(a,1);face(b[::-1],1)
        for k in range(len(prof)):
            l=(k+1)%len(prof)
            face([b[k],b[l],a[l],a[k]],3 if k in (2,5,8) else 1,[(0,0),(0,1),(1,1),(1,0)])
        return
    for j in range(3):
        z=j/3
        shift=[0,.25,.125][j]
        for k in range(-1,4):
            y=-.75+shift+k*.5
            l=max(-1,y-.25);r=min(1,y+.25)
            if r<=l:continue
            if K==1:
                l+=.011;r-=.011
                pts=[(.14,l,z),(.14,r,z),(.39,r,z+.229),(.39,l,z+.229)]
                patch(pts,1,True)
                patch([(.39,l,z+.229),(.39,r,z+.229),(.39,r,z+.288),(.39,l,z+.288)],1)
                patch([(.39,l,z+.288),(.39,r,z+.288),(.14,r,z+.288),(.14,l,z+.288)],3)
                for b in (-1,1):
                    a=y+.216*b
                    if -1<a<1:
                        patch([(.14,a,z+.288),(.39,a,z+.288),(.35,a,z+1/3),(.14,a,z+1/3)],1,b>0)
                        patch([(.39,a-.033,z+.288),(.39,a+.033,z+.288),(.35,a+.033,z+1/3),(.35,a-.033,z+1/3)],1)
                continue
            def span(a,b,prof,c):
                if b-a<.0001:return
                rows=[]
                for u in (a,b):
                    row=[add((x,u,z+h)) for x,h in prof]
                    rows.append(row)
                face(rows[0],c);face(rows[1][::-1],c)
                band(rows[1],rows[0],c)
            span(l+.011,r-.011,[(.108,.008),(.165,.008),(.383,.085),(.39,.108),(.39,.191),(.373,.214),(.147,.198),(.108,.172)],1)
            for s in (-1,1):
                a=y+s*.214
                if -1<a<1:span(a-.033,a+.033,[(.132,.16),(.38,.178),(.372,.242),(.276,1/3),(.132,1/3)],1)
            u=max(l,y-.183);v=min(r,y+.183)
            if v>u:
                span(u,v,[(.132,.19),(.364,.206),(.353,.223),(.284,.249+.014*sin(j+k)),(.139,.279)],3)
        if K==1:
            box(.07,0,z+1/6,.14,2,1/3,1)
        else:
            for a in range(4):box(.07,a*.5-.75,z+1/6,.14,.5,1/3,1,0)
def rock():
    m=I-18
    w,h,d=[(1,.7,.8),(1.3,.8,.8),(1.6,.9,.9),(1.8,1,.9)][m]
    rng=random.Random(878+m)
    n=lvl(20,10,4);nr=lvl(11,6,3)
    pts=[]
    for j in range(nr):
        t=j/(nr-1);a=sin(t*pi)
        s=1-(.216 if j in (0,nr-1) else .055 if j in (1,nr-2) else 0)
        row=[]
        for k in range(n):
            angle=tau*k/n+.069*sin(k*2+m)+.038*sin(j*2+k)
            x,y=cos(angle),sin(angle)
            x=math.copysign(abs(x)**.43,x);y=math.copysign(abs(y)**.52,y)
            f=s*(1+.064*sin(angle*3+m+t*1.6)+rng.uniform(-.041,.041))
            xx=x*f+(.12 if m==1 else -.032)*t
            yy=y*f+.067*x*t+(.19 if m==2 else -.05)*t
            z=t+.063*sin(k*1.27+j*.75)*a+.037*x+.034*y
            if m==0:z+=.102*x*y*t
            if m==1:yy*=1-.29*t
            if m==2:z+=.058*sin(y*5)*t
            if m==3:z*=.68-.31*y
            row.append([xx,yy,z])
        pts.append(row)
    pts=np.array(pts)
    pts=(pts-pts.min((0,1)))/np.ptp(pts,axis=(0,1))*[d,w,h]-[0,w/2,0]
    rows=[[add(p) for p in row] for row in pts]
    def facet(idx):
        p=np.array([V[k] for k in idx])
        normal=np.cross(p[1]-p[0],p[2]-p[0]);ax=np.argmax(abs(normal))
        uv=np.delete((p+[0,w/2,0])/[d,w,h],ax,1)
        face(idx,m,uv)
    for j in range(nr-1):
        for k in range(n):
            l=(k+1)%n
            a,b,c,e=rows[j][k],rows[j][l],rows[j+1][l],rows[j+1][k]
            if (j+k)%2:facet([a,b,c]);facet([a,c,e])
            else:facet([a,b,e]);facet([b,c,e])
    facet(rows[0][::-1]);facet(rows[-1])

def make(i,k):
    global data,axes,K,I
    data={};axes={};K=k;I=i
    if i>=5:part(names[i])
    if i<4:[tower,station,station,stick][i]()
    elif i<10:light()
    elif i<17:fence()
    elif i==17:wall()
    else:rock()
    return data,axes
if '--sizes' in args:
    for i in ids:
        for k in range(3):
            a,p=make(i,k)
            pts=np.array([v for vs,f,u,s in a.values() for v in vs])
            print(i,k,sum(len(q)-2 for v,f,u,s in a.values() for q in f),np.ptp(pts,0).round(3),pts.min(0).round(3))
def lens(i):
    pts=np.array([v for vs,f,u,s in make(i,0)[0].values() for v in vs])
    t=(pts.max(0)+pts.min(0))/2;d=np.ptp(pts,0)
    v=(5,-8,2.1) if i<4 else (3,-8,1) if i<10 else (-3,8,2.5) if i<17 else (8,-4,3)
    return t,v,max(d[2]*1.78,d[0]*1.17,d[1]*1.29,1.3)
if '--simple' in args or '--detail' in args:
    for i in ids:
        clear();s=studio();s.cycles.samples=2
        if i in (0,3,8):bpy.data.objects['Plane'].location.z=-3
        simple='--simple' in args
        list(meshes(i,1 if simple else 0,None if simple else materials(i)))
        shot(names[i]+('_01_volumes' if simple else '_02_detail'),*lens(i),360,240)

if '--export' in args:
    exp=src[src.index("if '--export'"):src.index("if '--review'")]
    exec(exp.replace('        dest=root/',"""        if i==3:
            parents['tube'].parent=parents['pince'];parents['tige'].parent=parents['tube'];parents['tige'].location=(0,0,0)
        dest=root/"""))
def review13(i):
    s=studio();s.cycles.samples=3
    if i in (0,3,8):bpy.data.objects['Plane'].location.z=-3
    t,d,w=lens(i)
    focus=[(0,0,2.127),(.421,0,4.633),(0,0,4.578),(.02,0,-.224),(1.88,0,8.04),(.58,0,8.08),(.613,0,8.1),(1.55,0,8.1),(.88,0,.68),(0,0,4.429),(2,0,.591),(.18,0,.896),(.18,0,.722),(.29,0,.861),(.59,0,.658),(.581,0,1.35),(.283,0,1.137),(.231,0,.5)]
    f=focus[i] if i<18 else (t[0]*1.78,0,t[2])
    sw=[3.5,4.71,3.8,.708,1.94,1.42,1.38,1.51,1.57,2.52,1.12,1.18,1.28,1.38,1.15,1.46,1.16,1.43][i] if i<18 else .91
    for j,key in enumerate(['03_avant','03_arriere','03_gros_plan','LOD0','LOD1','LOD2']):
        if j==3:
            mat=bpy.data.materials.new('Filaire');mat.use_nodes=True
            nt=mat.node_tree;w1=nt.nodes.new('ShaderNodeWireframe');w1.use_pixel_size=True;w1.inputs[0].default_value=.68
            mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.51,.7,.84,1);mix.inputs[2].default_value=(.004,.012,.02,1)
            nt.links.new(w1.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs[0])
            s.cycles.samples=1
        if j>=3:
            for o in s.objects:
                if o.type=='MESH' and '_LOD' in o.name:
                    o.data.materials[0]=mat;o.hide_render=not o.name.endswith(str(j-3))
        v=(-d[0],-d[1],d[2]) if j==1 else (3,-8,-3) if j==2 and 4<=i<=9 else d
        if j==2 and 4<=i<=9:bpy.data.objects['Plane'].hide_render=True
        if j==3:bpy.data.objects['Plane'].hide_render=False
        if '--close' in args and j!=2:continue
        shot(names[i]+'_'+key,f if j==2 else t,v,sw if j==2 else w,510 if j<3 else 324,340 if j<3 else 216)
if '--review' in args:
    for i in ids:
        clear();loadasset(names[i]);review13(i)

