# relevé des bords et marquages -> ../v8/bords_data.js  (python w/releve/bords.py, PYTHONUTF8=1)
import json,os,sys,collections
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from com import *
N=Net(H+'/reseau.json');PH=collections.defaultdict(list)
# les photos de juillet sont horodatées avec 2,1 s de retard : positions corrigées dans recalage.json
RC=json.load(open(H+'/recalage.json'))
for c,s,g,i in json.load(open(H+'/photos.json')):PH[c].append([s,g,'..',i])
L=[];FX=[]
import glob
for l in [l for f in [H+'/bords.txt',*sorted(glob.glob(H+'/bords_s?.txt'))] for l in open(f,encoding='utf8')]:
    l=l.split('#')[0].strip()
    if not l:continue
    if l[0]=='L':
        _,c,r,a,v=l.split();s0,s1=map(int,r.split('-'));L.append([int(c),s0,s1,int('0t1'.index(a)),*['0t1v'.index(q) for q in v]]);continue
    if l[0]=='=':_,c,sd,r,k=l.split();FX.append([int(c),int(sd),*map(int,r.split('-')),k]);continue # tronçon fixé à la main : = voie côté(-1 gauche, 1 droite) début-fin code
    c,r=l.split(':',1)
    for it in r.split():
        s,k=it.split('=');p=min(PH[int(c)],key=lambda p:abs(p[0]-float(s)))
        if abs(p[0]-float(s))>1.6:print('photo absente',c,it);continue
        p[2]=k
FLIP={(18,4226)}
PN=collections.defaultdict(list)
for c,l in PH.items():
    for s,g,k,i in l:
        if (c,int(s)) in FLIP:k=k[::-1]
        r=RC[i];PN[r[4]].append([min(max(r[5],0),N.S[r[4]][-1]),r[6],k])
PH=PN
B={};km=collections.Counter()
for c,l in PH.items():
    l.sort();tot=N.S[c][-1];n=len(l)
    for sd in(0,1):
        R=[]
        for i,(s,g,k) in enumerate(l):
            a=0 if i==0 and s<45 else max(s-30,(l[i-1][0]+s)/2) if i else s-30
            b=tot if i==n-1 and tot-s<45 else min(s+30,(l[i+1][0]+s)/2) if i<n-1 else s+30
            # trou dans la couverture : prolongé si les deux côtés disent la même chose
            q=k[sd if g>0 else 1-sd]
            if R and R[-1][2]==q and (a-R[-1][1]<1 or a-R[-1][1]<130):R[-1][1]=b
            else:R.append([a,b,q])
        for a,b,q in R:B.setdefault(c,[]).append([sd*2-1,round(a),round(b),q]);km[q]+=(b-a)/1000
for c,sd,s0,s1,k in FX:
    R=[]
    for x in B.setdefault(c,[]):
        if x[0]!=sd or x[2]<=s0 or x[1]>=s1:R.append(x);continue
        if x[1]<s0:R.append([sd,x[1],s0,x[3]])
        if x[2]>s1:R.append([sd,s1,x[2],x[3]])
    B[c]=sorted(R+[[sd,s0,s1,k]])
o='// relevé des bords de route et des marquages, photo par photo (Panoramax, IGN 2026) ; fabriqué par w/releve/bords.py\n// BORDS[voie] : [côté (-1 gauche, 1 droite), début, fin, code] ; LIGNES : [voie, début, fin, axe, rive gauche, rive droite]\n'
open(H+'/../v8/bords_data.js','w',encoding='utf8').write(o+'export const BORDS='+json.dumps(B,separators=(',',':'))+';\nexport const LIGNES='+json.dumps(L,separators=(',',':'))+';\n')
print({k:round(v,1) for k,v in km.most_common()},'km ;',sum(map(len,B.values())),'troncons')
for q in'trRTBq':
    print(q,[(c,x[1],x[2],*N.at(c,(x[1]+x[2])/2)[0][:2].round().astype(int).tolist(),N.at(c,(x[1]+x[2])/2)[0][3].round(1)) for c in B for x in B[c] if x[3]==q])
