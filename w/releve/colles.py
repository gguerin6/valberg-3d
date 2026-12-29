# Vieux Beuil : murs qui se font face à moins de 2,3 m sans ruelle (OpenStreetMap) ni jour au laser entre eux : maisons collées.
# python releve/colles.py DOSSIER (rasters du relevé, non fournis), depuis w/, avant batiments.py -> releve/colles_beuil.json, lu par mitoyens.py
import json,numpy as np
from PIL import Image,ImageDraw
L=json.load(open('v8/site/d/launes.json'));AX=[np.array(l) for t,n,l in json.load(open('releve/ruelles_beuil.json',encoding='utf8')) if 'Gouarge' not in n]
def da(p):
    m=9e9
    for l in AX:
        a,b=l[:-1],l[1:];U=b-a;s=np.clip(((p-a)*U).sum(1)/np.maximum(1e-9,(U*U).sum(1)),0,1);m=min(m,np.hypot(*(p-a-U*s[:,None]).T).min())
    return m
C={}
for k,b in L.items():
    if not(isinstance(b,dict) and b.get('i') and 3140<b['r'][0]<3345 and -1385<b['r'][1]<-1280):continue
    q=np.array(b['r']).reshape(-1,2);n=len(q);c=[]
    for i in range(n):
        e=q[(i+1)%n]-q[i];l=np.hypot(*e)
        if l<=1.2:continue
        u=e/l;o=np.array([u[1],-u[0]]);p,s=b['i'][i-1],b['i'][(i+1)%n];c.append((i,q[i]+u*p-o*b['i'][i],u,l-p-s,o))
    C[k]=c
K=list(C);R=[]
for x,k in enumerate(K):
    for k2 in K[x+1:]:
        for i,a,u,l,o in C[k]:
            for j,a2,u2,l2,o2 in C[k2]:
                if o@o2>-.93:continue
                h=lambda s:float((a2-a-u*s)@o2/(o@o2)) # Ã©cart Ã  l'abscisse s
                s=sorted([float((a2-a)@u),float((a2+u2*l2-a)@u)]);s0,s1=max(0,s[0]),min(l,s[1])
                if s1-s0<1:continue
                g0,g1=h(s0),h(s1);m=(g0+g1)/2
                if not(.12<m<2.3) or min(g0,g1)<-.6:continue
                d=[da(a+u*(s0+(s1-s0)*f)+o*m/2) for f in(.1,.5,.9)];R.append((k,i,k2,j,s0,s1,g0,g1,d,a,u,o))
                0 and print(k,i,k2,j,'%.1fâ†’%.1f ec %.2f/%.2f'%(s0,s1,g0,g1),'axe',np.round(d,1),'RUE' if max(d)<1.3 or sorted(d)[1]<1 else '')

T=np.load(__import__('sys').argv[1]+'/be/MNT.npy',mmap_mode='r');S=np.load(__import__('sys').argv[1]+'/be/MNS.npy',mmap_mode='r')
O=[]
for k,i,k2,j,s0,s1,g0,g1,d,a,u,o in R:
    rue=max(d)<2.3 or sorted(d)[1]<1
    H=[]
    for f in np.linspace(.12,.88,9):
        g=g0+(g1-g0)*f;p=a+u*(s0+(s1-s0)*f)+o*g/2;y,x=int((p[1]+1920)*2),int((p[0]-1960)*2);H.append(float(S[y,x]-T[y,x]))
    ouv=np.mean(np.array(H)<1.5)
    mb=L[k].get('mb') or L[k2].get('mb')
    if rue or mb or ouv>.3:
        if not rue and not mb:print('OUVERT',k,k2,np.round(H,1))
        continue
    O.append([k,i,k2,j])
print(len(O),'paires');json.dump(O,open('releve/colles_beuil.json','w'),separators=(',',':'))
