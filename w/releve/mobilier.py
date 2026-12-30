# mobilier lu sur les photos (mobilier.txt) -> positions au sol -> ../v8/mobilier_data.js   (PYTHONUTF8=1)
import json,math,os,sys,collections
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from com import *
N=Net(H+'/reseau.json');PH=json.load(open(H+'/mobilier_photos.json'));RC=json.load(open(H+'/recalage.json'))
for o in PH:r=RC[o[0]];o[2],o[3],o[6]=r[0],r[1],r[2:4]  # retard d'horodatage des photos de juillet corrigé
HC=float(os.environ.get('HC','2.15'))
def az(n,u):
    _,j,x,z,_,_,hd=PH[n];return math.atan2(hd[0],-hd[1])+(math.pi/2 if j else 0)+(u/100-.5)*2*math.pi
def pos(n,u,Y,d=None):
    _,j,x,z,*_=PH[n];y=Y-224*(n%7);a=az(n,u);dep=max((y-62)*.1758,1.2)
    d=d or min(HC/math.tan(math.radians(dep)),45);return x+math.sin(a)*d,z-math.cos(a)*d,d
def lire():
    for l in open(H+'/mobilier.txt',encoding='utf8'):
        if l[0]=='#' or not l.strip():continue
        p=l.split();n=int(p[0]);o={k:v for k,v in(q.split('=') for q in p if '=' in q)};v=[float(q) for q in p[2:] if '=' not in q];d=float(o['d']) if 'd' in o else None
        yield n,p[1],v,o.get('c',''),d
def vues():
    # -> {photo: types remplacés}, [(photo,type,[x,z,...],c)]
    R={};L=[]
    import glob
    for l in [l for f in [H+'/mobilier_vues.txt',*sorted(glob.glob(H+'/mobilier_vues_s?.txt'))] for l in open(f,encoding='utf8')]:
        if l[0]=='#' or not l.strip():continue
        p=l.split()
        if p[0]=='vue':n=int(p[1]);X,Z=float(p[2]),float(p[3]);R[n]=set(p[5].split(',')) if len(p)>5 else set();continue
        c=''.join(v[2:] for v in p if v[:2]=='c=')
        if p[0]=='pose':L.append((980,p[1],[float(w) for w in p[2:] if '=' not in w],c));continue   # position en mètres
        v=[float(w) for w in p[1:] if '=' not in w]
        L.append((n,p[0],[(X if k%2==0 else Z)+(w-250)*.132 for k,w in enumerate(v)],c))
    return R,L
HW=np.array([N.C[i][min(len(N.C[i])-1,int(np.searchsorted(N.S[i],s)))][4] for i,s in N.M])
def rive(x,z):  # distance au bord de chaussée le plus proche
    v=np.array([x,z])-N.A[:,:2];t=np.clip((v*N.D).sum(1)/N.L**2,0,1);e=v-N.D*t[:,None];return float((np.hypot(*e.T)-HW).min())
def objets():
    R,L=vues();O=[]
    for n,t,v,c,d in lire():
        if t in R.get(n,()):continue
        g=[]
        for k in range(0,len(v),2):g+=pos(n,v[k],v[k+1],d)[:2]
        if t!='bar':  # tombé sur la chaussée : on prolonge la visée, pour rester du bon côté de la rue
            for k in range(0,40):
                D=pos(n,v[0],v[1],d)[2]+k*.25;x,z,_=pos(n,v[0],v[1],D)
                if rive(x,z)>.7:g=[x,z]+g[2:];break
        q=math.hypot(g[0]-PH[n][2],g[1]-PH[n][3])
        if t=='bar' and max(math.hypot(g[k]-PH[n][2],g[k+1]-PH[n][3]) for k in(0,2))>32:continue   # trop loin pour être placée
        if t=='bar':
            # longueur réelle 2,6 m par élément : on corrige le bout le plus loin
            l=math.hypot(g[2]-g[0],g[3]-g[1])
            if l<1.2:
                i,_,_,_,(ux,uz)=N.near((g[0]+g[2])/2,(g[1]+g[3])/2);mx,mz=(g[0]+g[2])/2,(g[1]+g[3])/2;g=[mx-ux*1.25,mz-uz*1.25,mx+ux*1.25,mz+uz*1.25]
        O.append((q,n,t,g,c))
    for n,t,g,c in L:O.append((0,n,t,g,c))
    O.sort(key=lambda o:o[0]);F=[]
    for q,n,t,g,c in O:
        P=[g]
        if t=='bar':
            l=math.hypot(g[2]-g[0],g[3]-g[1]);m=max(1,round(l/2.75));P=[[g[0]+(g[2]-g[0])*(k+a)/m if w==0 else g[1]+(g[3]-g[1])*(k+a)/m for a in(0,1) for w in(0,1)] for k in range(m)]
        for p in P:
            if len(p)==4 and t=='bar':x,z,a,l=(p[0]+p[2])/2,(p[1]+p[3])/2,-math.atan2(p[3]-p[1],p[2]-p[0]),2.6
            elif len(p)==4:x,z,a,l=(p[0]+p[2])/2,(p[1]+p[3])/2,-math.atan2(p[3]-p[1],p[2]-p[0]),math.hypot(p[2]-p[0],p[3]-p[1])
            else:x,z=p;a=None;l=0
            r={'bar':1.7,'cg':1.7,'cp':1.3,'ig':1.5,'jar':1.5,'lav':1.6,'jap':2.5,'tap':2.5,'arm':1.5,'bam':2}.get(t,5)
            if any(f[0]==t and math.hypot(f[1]-x,f[2]-z)<r for f in F):continue
            if a is None:
                # face à la route la plus proche
                i,s,e,dd,(ux,uz)=N.near(x,z);pt,_=N.at(i,s);a=math.atan2(pt[0]-x,pt[1]-z)
                # lu de face sur la photo : la face regarde le côté d'où il a été vu (sauf les colonnes de la photo 33, vues de dos)
                if n not in(33,5) and n<len(PH) and t!='banc' and math.sin(a)*(PH[n][2]-x)+math.cos(a)*(PH[n][3]-z)<0:a+=math.pi
            F.append([t,round(x,1),round(z,1),round((a+math.pi)%(2*math.pi)-math.pi,2),c,round(min(l,9),1),n])
    return F
if __name__=='__main__':
    # faux relevés de Beuil, contredits par les photos : totem devant le Mercantour, tronc devant Le Restaurant
    F=[f for f in objets() if (f[0],f[1],f[2]) not in(('tot',2903.9,-1569.6),('tron',3012.4,-1454.7),('bar',-1712.0,-1466.5),('bar',-1722.3,-1465.0),('bar',-1732.0,-1463.3),('bar',-1742.5,-1461.3),('bar',-1748.2,-1460.9),('bar',-1524.0,-1477.8),('bar',-1523.9,-1475.4),('bar',-1523.8,-1472.9),('tri',-1896.7,-1324.2))]   # et, à Valberg, barrières et tri posés du mauvais côté de l'avenue ouest, barrières devant la terrasse du Sapet (absentes de la photo 2dc63903)
    for f in F:
        if f[0]=='dir' and math.hypot(f[1]+1481,f[2]+1436.7)<1:f[1:4]=[-1482.3,-1435.7,.35]
    s='// fabriqué par w/releve/mobilier.py : type, x, z, orientation, variante, longueur, photo (relevé sur Panoramax 2026 et BD ORTHO, IGN)\nexport const MOBI='+json.dumps(F,separators=(',',':'))+';\n'
    open(H+'/../v8/mobilier_data.js','w',encoding='utf8').write(s);print(len(F),collections.Counter(f[0] for f in F).most_common())
