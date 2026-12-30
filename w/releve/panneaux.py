# tri des panneaux détectés (Panoramax, IGN) : corrections faites à l'œil sur gros plans -> ../v8/panneaux_data.js
import json,math,os,sys,collections
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
from com import *
S=json.load(open(H+'/panneaux_bruts.json'));N=Net(H+'/reseau.json');RC=json.load(open(H+'/recalage.json'))
def taille(t):
    if t in('give_way','stop') or t.startswith(('FR:A','hazard','yield')):return .85
    if t.startswith(('FR:B21','FR:C','FR:J','FR:B6')) or t=='no_parking':return .6
    if t.startswith('FR:B') or t in('no_entry','maxspeed','maxweightrating','maxwidth','maxheight'):return .75
    if t.startswith('FR:EB') or t=='city_limit':return 1.4
    return .8
HW=np.array([N.C[i][min(len(N.C[i])-1,int(np.searchsorted(N.S[i],s)))][4] for i,s in N.M])
def rive(X,Z):
    I=np.where((np.minimum(N.A[:,0],N.A[:,2])<X.max()+25)&(np.maximum(N.A[:,0],N.A[:,2])>X.min()-25)&(np.minimum(N.A[:,1],N.A[:,3])<Z.max()+25)&(np.maximum(N.A[:,1],N.A[:,3])>Z.min()-25))[0]
    if not len(I):return np.full(len(X),30.)
    v0=X[:,None]-N.A[I,0];v1=Z[:,None]-N.A[I,1];t=np.clip((v0*N.D[I,0]+v1*N.D[I,1])/N.L[I]**2,0,1);return (np.hypot(v0-N.D[I,0]*t,v1-N.D[I,1]*t)-HW[I]).min(1)
# les photos de juillet sont horodatées avec 2,1 s de retard : chaque panneau est replacé d'après recalage.json
dep=[]
for s in S:
    V=[]
    for id,b in s['m']:
        x,z,hx,hz,c,q,g,j,ok=RC[id]
        if ok:p,t=N.at(c,q);l=min(p[4]*.5,1.6);hx,hz=t[0]*g,t[1]*g;x,z=p[0]-hz*l,p[1]+hx*l
        u=(b[0]+b[2])/2/b[4];h=math.atan2(hx,-hz)+(math.pi/2 if j else 0)+(u-.5)*2*math.pi;an=max((b[2]-b[0])/b[4]*2*math.pi,(b[3]-b[1])/b[5]*math.pi)*.93;V.append((an,x,z,math.sin(h),-math.cos(h),taille(s['t'])/an))
    V.sort(reverse=True);an,x,z,dx,dz,d0=V[0];r=np.r_[np.arange(2,30,.25),np.arange(30,90,.5)];gx,gz=[v.ravel() for v in np.meshgrid(r,np.linspace(-6,6,25))];w=np.abs(gz)<1.5+gx*.12;gx,gz=gx[w],gz[w];X=x+dx*gx-dz*gz;Z=z+dz*gx+dx*gz
    sd=rive(X,Z);L=-.5*np.where(sd<.5,(sd-.5)/.3,np.where(sd>2,(sd-2)/2.5,0))**2
    for an,x,z,dx,dz,d0 in V:a=(X-x)*dx+(Z-z)*dz;e=(X-x)*dz-(Z-z)*dx;L=L+np.maximum(-.5*(np.log(np.maximum(a,.5)/d0)/.28)**2-.5*(e/(.6+np.maximum(a,0)*.03))**2,-9)
    k=int(L.argmax());dep.append(math.hypot(X[k]-s['x'],Z[k]-s['z']));s.update(x=float(X[k]),z=float(Z[k]),fx=-V[0][3],fz=-V[0][4])
print('deplacement des panneaux (m)',np.percentile(dep,[10,25,50,75,90]).round(1))
I=lambda s:[int(v) for v in s.split()]
# chantier, barrières mobiles, autocollants privés, fausses détections, doublons illisibles
NON=set(I('54 58 77 89 97 98 139 143 145 166 170 195 202 221 236 239 241 244 248 250 279 280 288 299 317 321 324 327 332 333 334 335 342 348 360 361 365 366 368 380 386 389 398 401 413 427 446 456 457 464 483 485 486 493 505 512 541 551 552 557 564 569 571 586 608 623 632 633 657 659 685 686 692 694 154 155 282 660 677 458 361 623 45 347'))
def k(c,s):return {i:c for i in I(s)}
FIX={**k('J4d','0'),**k('B6d','64 84 101 120 162 163 172 177 408 591'),**k('B6a1','43 48 59 130 152 210 235 338 367 384 405 406 409 415 425 452 474 514 520 521 548'),
 **k('AB3a','96 118 127 274 319 506 513 542 567 573 610 649 662 664 665 673'),**k('B1','223 390 498 510'),**k('C1a','19 230 284 419 473 529 592'),**k('B13-3.5','182 218 426 431 465 466 626 641 654 666 693'),**k('B13-5','444'),**k('B13-12','28 399'),
 **k('B33-50','63'),**k('B14-50','9 330 595 607'),**k('B14-70','434 594'),**k('A14','129'),**k('AB2','454'),**k('B10a','67 326 503 554'),**k('J4','138 144 243'),**k('J4g','447 576'),**k('B0','370'),**k('J5','123 209 323 596 690'),**k('C1p','260 426 609 627')}
TXT={11:'EB10 LES LAUNES|D28',62:'EB10 PÉONE|D29',199:'EB10 VALBERG|D28',222:'EB10 ST BRÈS|D28',393:'EB10 VALBERG|D28',35:'EB10 BEUIL|D30',14:'EB20 BEUIL|D30',95:'EB20 BEUIL|D30',51:'EB20 BEUIL|D28',116:'EB20 VALBERG|D28',36:'E52 D30'}
PLQ={}
for t,s in {'300 m':'2 102 331 462 358','700 m':'55 56 133 481','500 m':'121 213 257 614','4,5 km':'61 132 180 461 491','3,5 km':'13 106','5 km':'57 167 66 126 254','1,6 km':'285 303 532 533','7 km':'391 392','2,5 km':'68 537','2 km':'7 148 621 553','1 km':'157 463 196 387 671','150 m':'18 93 160 259 308 353','50 m':'590','1 LACET':'49 80 159 258 566 630 524','2 LACETS':'105 355','3 LACETS':'526','2 PASSAGES':'232 340 371','<>':'12 43 99 227 237 249 293 359 394 101','->':'38 42 59 584','<-':'425 439','^':'100 384','v':'316 216','GRATUIT':'24 33 71 94 296 315 388 405 415 618','RÉSERVÉ':'46 161 527'}.items():
    for i in I(s):PLQ[i]=t
GEN={'give_way':'AB3a','FR:AB3':'AB3a','no_entry':'B1','stop':'AB4','no_parking':'B6a1','yield_ahead':'AB3b','FR:B14[30]':'B14-30','maxspeed':'B14-30','FR:B14[50]':'B14-50','FR:B14[20]':'B14-20','FR:B33[50]':'B33-50','FR:B33[70]':'B33-70','maxweightrating':'B13-3.5','FR:B13':'B13-3.5','maxwidth':'B11','maxheight':'B12','FR:J5':'J5','FR:B8':'B10a','FR:B1;FR:M1':'B1','FR:B6d;FR:M6a':'B6d','FR:B6d;FR:M6h':'B6d','hazard':'A14','FR:C1a':'C1a'}
E=[]
for i,s in enumerate(S):
    if i in NON or s['t'].startswith('FR:AK') or not s['ok']:continue
    c=TXT.get(i) or FIX.get(i) or GEN.get(s['t']) or s['t'].replace('FR:','')
    if c in('yes','city_limit') or ';' in c:continue
    E.append(dict(s,i=i,c=c,p=PLQ.get(i,'')))
# même mât : deux boîtes empilées sur une même photo
box=collections.defaultdict(list)
for j,e in enumerate(E):
    for id,b in e['m']:box[id].append((j,b))
par=list(range(len(E)))
def f(a):
    while par[a]!=a:a=par[a]
    return a
sou={}
for l in box.values():
    for a in range(len(l)):
        for b in range(a+1,len(l)):
            (i,A),(j,B)=l[a],l[b]
            if i==j:continue
            w=min(A[2]-A[0],B[2]-B[0]);o=min(A[2],B[2])-max(A[0],B[0]);h=max(A[3]-A[1],B[3]-B[1])
            if A[1]>B[1]:i,j,A,B=j,i,B,A
            if o>.5*w and B[1]-A[3]<1.3*h and B[1]>A[1]+.4*h and .4<(A[3]-A[1])/(B[3]-B[1])<2.2:par[f(i)]=f(j);sou[(i,j)]=1
G=collections.defaultdict(list)
for j in range(len(E)):G[f(j)].append(j)
M=[]
for l in G.values():
    b=max(l,key=lambda j:E[j]['smax']);l.sort(key=lambda j:-sum((j,o) in sou for o in l)+sum((o,j) in sou for o in l));e=E[b]
    w=np.array([E[j]['smax'] for j in l]);x=sum(E[j]['x']*v for j,v in zip(l,w))/w.sum();z=sum(E[j]['z']*v for j,v in zip(l,w))/w.sum()
    seen=[];q=[]
    for j in l:
        if E[j]['c'] not in seen:seen.append(E[j]['c']);q.append([E[j]['c'],E[j]['p']])
    M.append(dict(x=x,z=z,fx=e['fx'],fz=e['fz'],s=e['smax'],q=q,i=[E[j]['i'] for j in l],id=e['b']['id']))
# doublons restants : même famille à moins de 9 m, tournés du même côté
M.sort(key=lambda m:(-len(m['q']),-m['s']));K=[]
for m in M:
    d=None
    for o in K:
        co={a for a,_ in m['q']};r=math.hypot(o['x']-m['x'],o['z']-m['z']);same=co<={a for a,_ in o['q']}
        lim=14 if any(a[0] in'AEBJ' and a[:2]!='B6' for a in co) else 7
        if m['s']<3.3 and 'B21-1' not in co:lim=32
        if same and r<lim and o['fx']*m['fx']+o['fz']*m['fz']>-.1:d=o
    if d is None:K.append(m)
    else:
        d['i']+=m['i']
        for a in d['q']:
            for b in m['q']:
                if a[0]==b[0] and not a[1]:a[1]=b[1]
out=[]
for m in K:
    r=N.near(m['x'],m['z']);print(r) if not out else None
    out.append([round(m['x'],1),round(m['z'],1),round(m['fx'],2),round(m['fz'],2),[a+('/'+b if b and not(b=='GRATUIT' and a[0]=='B') else '') for a,b in m['q']]])
# panneaux de direction lus sur les photos en haute définition
out+=[[2899,-1590,.75,-.66,['<GUILLAUMES','<LES LAUNES','<VALBERG']],[-3433.1,-3883.1,.9,.43,['<GUILLAUMES']],[-1398.7,-1728.5,.4,.92,['>Rte de la ROUILLE BASSE']],[-1689.7,-1481.6,.96,.26,['#D29','>PEONE*3,9m','#D28','<GUILLAUMES']]]
# Valberg, relevé de décembre 2026 : panneaux absents des photos (OTE), déplacés ou corrigés (DEP : x, z, nouveau x, z, sens, codes)
OTE=[[-1066.9,-1561.2],[-1510.0,-1496.3],[-1297.7,-1289.9],[-969.0,-892.2],[-1187.0,-1123.2]]
DEP=[[-1790.3,-1991.0,-1788.75,-1986.04,None,None,1],[-1810.9,-1774.5,-1813.46,-1777.63,None,None,0],[-1770.6,-1723.2,-1775.45,-1729.14,None,None,0],[-1132.6,-1057.0,-1130.45,-1056.93,None,None,0],[-1522.7,-1479.1,-1521.5,-1473.0,None,None,0],[-1190.2,-1185.4,-1190.2,-1185.4,None,["B6d"],0],[-1181.9,-1103.5,-1185.7,-1112.5,None,["C1a/<>"],0],[-903.6,-855.4,-907.4,-848.9,None,None,0],[-1768.3,-1451.1,-1768.3,-1449.8,None,None,1],[-1792.0,-1437.7,-1786.8,-1442.0,None,["B6d/SAUF VÉHICULES ÉLECTRIQUES"],1],[-1887.8,-1380.1,-1886.4,-1390.6,None,None,0],[-1499.5,-1470.2,-1496.28,-1471.09,None,None,0],[-804.0,-1545.7,-796.5,-1548.5,None,None,0],[-1042.7,-1278.3,-1042.2,-1271.9,[0,1],None,0],[-1873.8,-1155.8,-1878.3,-1155.9,[0.39,-0.92],["B1","C1a/RÉSERVÉ"],0]]
def pres(x,z):
    o=min(out,key=lambda o:math.hypot(o[0]-x,o[1]-z))
    if math.hypot(o[0]-x,o[1]-z)>1.5:print('panneau introuvable',x,z);return None
    return o
for x,z in OTE:
    o=pres(x,z)
    if o:out.remove(o)
for x,z,X,Z,f,c,g in DEP:
    o=pres(x,z)
    if o:o[:2]=[X,Z];o[2:4]=f or o[2:4];o[4]=c or o[4];o[5:]=[1]*g
out+=[[-1756.18,-1711.17,-0.94,0.35,["B6a1"]],[-1597.0,-1630.7,-0.26,0.97,["AB4"]],[-1049.5,-1265.4,-0.14,-0.99,["B0"]],[-1898.9,-1837.5,0.45,-0.89,["B6a1"]],[-1319.8,-1501.4,-0.99,-0.13,["B6a1"]],[-1760.6,-1453.5,-0.86,-0.51,["B6d"],1]]
open(H+'/../v8/panneaux_data.js','w',encoding='utf8').write('// panneaux relevés sur les photos de rue Panoramax (IGN, Licence Ouverte) : x, z, direction du regard, panneaux de haut en bas/panonceau\nexport const PANN='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
json.dump(K,open(H+'/panneaux_tries.json','w',encoding='utf8'),ensure_ascii=False)
print(len(E),'retenus,',len(M),'mats,',len(K),'apres doublons');print(collections.Counter(a for m in K for a,_ in m['q']).most_common())
print([m['i'] for m in K if len(m['q'])>1])
