# hauteur des murs de soutènement (code w de bords.txt) à Valberg, lue sur le terrain laser (MNT 0,5 m, non fourni) -> ../v8/murs_h.js
# python releve/murs_h.py <dossier de MNT.npy>   (depuis w/, PYTHONUTF8=1) ; à relancer après bords.py
import sys,json,re,math,numpy as np
sys.path.insert(0,'releve');from com import *
M=np.load(sys.argv[1]+'/MNT.npy',mmap_mode='r');N=Net('releve/reseau.json')
def z(x,y):
    i=(y+2220)*2;j=(x+2060)*2;a,b=int(i),int(j)
    if a<0 or b<0 or a>=M.shape[0]-1 or b>=M.shape[1]-1:return None
    f,g=i-a,j-b;return float(M[a,b]*(1-f)*(1-g)+M[a+1,b]*f*(1-g)+M[a,b+1]*(1-f)*g+M[a+1,b+1]*f*g)
B=json.loads(re.search(r'BORDS=(\{.*?\});',open('v8/bords_data.js',encoding='utf8').read())[1]);O={}
for c,l in B.items():
    for sd,a,b,k in l:
        if k!='w':continue
        R=[]
        for s in np.arange(a+1,b,4):
            p,u=N.at(int(c),s);nx,ny=-u[1]*sd,u[0]*sd;h=float(p[3]);P=[z(p[0]+nx*.25*i,p[1]+ny*.25*i) for i in range(52)]
            if any(v is None for v in P):continue
            i0=max(0,int((h-2)*4));d=[P[i+3]-P[i] for i in range(i0,int((h+3)*4))];j=i0+int(np.argmax(d))+3
            for _ in range(5):
                if P[j+1]-P[j]>.18:j+=1
            R.append([int(s),min(5.2,max(.8,P[j]-P[0]+.1))])
        if len(R)<3:continue
        v=[r[1] for r in R];m=[float(np.median(v[max(0,i-2):i+3])) for i in range(len(v))];m=[sum(m[max(0,i-1):i+2])/len(m[max(0,i-1):i+2]) for i in range(len(m))]
        O.setdefault(f'{c}:{sd}',[]).extend([r[0],round(q,2)] for r,q in zip(R,m))
open('v8/murs_h.js','w',encoding='utf8').write('// hauteur des murs de soutènement de Valberg au laser ; fabriqué par w/releve/murs_h.py : voie:côté -> [abscisse, hauteur]\nexport const MURH='+json.dumps(O,separators=(',',':'))+';\n')
print({k:(len(v),max(q[1] for q in v)) for k,v in O.items()})
