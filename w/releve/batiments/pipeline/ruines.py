# bâtiments du plan sans toit au laser : ruines, serres, morceaux d'un voisin (tri à l'œil sur la photo aérienne, décembre 2026)
import json,numpy as np
D='C:/valberg/travail/';W='C:/valberg/projet/w/'
VUES='2036 1105 1682 502 1104 1107 1597 1688 1712 1108 2230 1722 2612 1445 1122 1123 779 1592 1124 1685 781 2617 227 213 1723 1865 896 1679 712 1317 1674 1596 780 1686 1599 1924 894 1106 2229 205 2618 1866 2113 775 1443 1860'.split() # murs sans toit visibles sur la photo
BOIS='895 1442 413 1338 2616 1339 1719 753 749 1446 761 1707 2034 616 1499 663 897 752 1364 854 878 936 1917 1219 2160 1482'.split() # au plan, mais sous les arbres et sans toit au laser : ruine supposée
RETIRE='496 609 245 562 1643 607 693 1136 1385 814 2359 1255 1282 2177 1216 1214 1937 918 1135 2203 1997 2386 1045 2117 1315 290 1972 2622 1259 381 2089 1126 2411 1923 1159'.split() # débord ou balcon du voisin, ou rien sur la photo
SERRE='214 1868'.split()
B=json.load(open(W+'v8/site/d/plan.json'))['bat'];Z=json.load(open(D+'zxy.json'));K=json.load(open(D+'zones.json'));zk={k:z for z in Z for k in K[z]};M={}
def ch(z):
    if z not in M:M[z]=(np.load(D+z+'/MNS.npy',mmap_mode='r'),np.load(D+z+'/MNT.npy',mmap_mode='r'))
    return M[z]
R={};S={}
for k in VUES+BOIS+SERRE:
    z=zk[k];X,Y=Z[z];H,T=ch(z);q=np.array(B[int(k)]['w'],float).reshape(-1,2)[:-1]/100
    if (q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum()<0:q=q[::-1]
    at=lambda A,p:A[int((p[1]-Y)*2),int((p[0]-X)*2)];r=np.random.default_rng(int(k));E=[];G=[];vus=0;tot=0
    for a,b in zip(q,np.roll(q,-1,0)):
        l=float(np.hypot(*(b-a)));m=max(1,round(l/1.1));e=[];d=(b-a)/max(l,.01);n=np.array([d[1],-d[0]])
        for j in range(m+1):
            p=a+(b-a)*j/m;g=float(at(T,p));h=max(float(at(H,p+n*s)-at(T,p+n*s)) for s in(-.5,0,.5));tot+=1
            if .3<h<3.6 and k in VUES:vus+=1
            else:h=.5+1.5*r.random()**1.4 if h>=3.6 or k in BOIS else .25+.35*r.random()
            e.append(round(g+h+float(r.uniform(-.12,.12)),2));G.append(g)
        E.append(e)
    # coins : même hauteur des deux côtés
    for i in range(len(E)):
        v=round((E[i-1][-1]+E[i][0])/2,2);E[i-1][-1]=E[i][0]=v
    # pointe isolée (branche) : ramenée à la hauteur des voisins
    P=[v for e in E for v in e[:-1]];n=len(P);P=[min(v,max(P[i-1],P[(i+1)%n])+.45) for i,v in enumerate(P)];c=0
    for e in E:
        for j in range(len(e)-1):e[j]=round(P[c+j],2)
        c+=len(e)-1;e[-1]=round(P[c%n],2)
    o=dict(r=[round(float(v),2) for v in q.ravel()],g=round(min(G),2),A=round(abs(float((q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum()/2))),q=int(k)*7919%9973)
    if k in SERRE:S[k]=o
    else:R[k]={**o,'ru':E};print(k,'laser' if vus/tot>.4 else 'suppose',round(vus/tot,2),end=' ; ')
json.dump(dict(ruines=R,serres=S,retire=[int(k) for k in RETIRE]),open(W+'releve/isoles.json','w'),separators=(',',':'));print(len(R),len(S))
