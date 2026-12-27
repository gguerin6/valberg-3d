# largeurs réelles des routes et tracé des routes empierrées et chemins : IGN BD TOPO (troncon_de_route, GeoJSON WFS)
# usage : python3 pistes.py troncon_de_route.json   -> v8/site/d/pistes.json
import json,math,sys
from collections import defaultdict
R=6378137;W0,S0,E0,N0=6.890,44.046,7.010,44.118;rad=math.pi/180
mx=lambda l:R*l*rad;my=lambda l:R*math.log(math.tan(math.pi/4+l*rad/2))
cx,cy,K=(mx(W0)+mx(E0))/2,(my(S0)+my(N0))/2,math.cos((S0+N0)/2*rad);HW,HH=(mx(E0)-mx(W0))*K/2,(my(N0)-my(S0))*K/2
P=lambda c:((mx(c[0])-cx)*K,-(my(c[1])-cy)*K)
F=json.load(open(sys.argv[1],encoding='utf8'))['features'];J=json.load(open('v8/site/d/plan.json',encoding='utf8'))
def seg(p,a,b):
    dx,dz=b[0]-a[0],b[1]-a[1];L=dx*dx+dz*dz or 1e-9;t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L));return math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dz*t)
G=defaultdict(list)
def put(g,a,b,v,m=12):
    for i in range(int((min(a[0],b[0])-m)//30),int((max(a[0],b[0])+m)//30)+1):
        for j in range(int((min(a[1],b[1])-m)//30),int((max(a[1],b[1])+m)//30)+1):g[i,j].append((a,b,v))
for f in F:
    q=f['properties']
    if not(q['nature'].startswith('Route à') or q['nature']=='Rond-point'):continue
    l=[P(c) for c in f['geometry']['coordinates']];w=q['largeur_de_chaussee'] or 3.5
    if q['nature']=='Route à 2 chaussées':w=max(w,4)
    for a,b in zip(l,l[1:]):put(G,a,b,w)
rd=[];h=[];st=defaultdict(int)
for r in J['rd']:
    p=[(r[i]/10,r[i+1]/10,r[i+3]/100) for i in range(2,len(r),4)];rd.append(p);o=[]
    for i,(x,z,w) in enumerate(p):
        a=p[max(0,i-1)];b=p[min(len(p)-1,i+1)];an=math.atan2(b[1]-a[1],b[0]-a[0]);bst=None
        for A,B,v in G.get((int(x//30),int(z//30)),[]):
            d=seg((x,z),A,B);e=math.atan2(B[1]-A[1],B[0]-A[0])-an;d+=3*abs(math.sin(e))
            if d<6 and(bst is None or d<bst[0]):bst=(d,v)
        o.append(min(w,bst[1]/2+.12) if bst else min(w,2.8));st['ok' if bst else 'sans']+=1
    for _ in range(3):o=[min(p[i][2],(o[max(0,i-1)]+2*o[i]+o[min(len(o)-1,i+1)])/4) for i in range(len(o))]
    h.append([round(v*100) for v in o])
print('points',dict(st))
RG=defaultdict(list)
for p in rd:
    for a,b in zip(p,p[1:]):put(RG,a,b,0)
ars=json.loads(open('v8/ars.js',encoding='utf8').read().split('export const ARS=')[1].split(']]')[0]+']]}')['l']
for a,b in zip(ars,ars[1:]):put(RG,a,b,1)
def sup(p):return any(seg(p,a,b)<(4.5 if v else 1.2) for a,b,v in RG.get((int(p[0]//30),int(p[1]//30)),[]))
def rdp(l,e):
    if len(l)<3:return l
    m=max(range(1,len(l)-1),key=lambda i:seg(l[i],l[0],l[-1]))
    return rdp(l[:m+1],e)[:-1]+rdp(l[m:],e) if seg(l[m],l[0],l[-1])>e else [l[0],l[-1]]
T=[];km=defaultdict(float)
# tronçons bout à bout de même nature réunis, pour des virages continus
E=[];nd=defaultdict(list)
for f in F:
    q=f['properties']
    if q['nature'] not in('Route empierrée','Chemin') or q['fictif'] or q['etat_de_l_objet']!='En service' or q['position_par_rapport_au_sol'] not in('0',None):continue
    l=[P(c) for c in f['geometry']['coordinates']];t=0 if q['nature'][0]=='R' else 1
    if len(l)<2:continue
    E.append((t,q['largeur_de_chaussee'] or(3.0 if t==0 else 2.4),l));k=len(E)-1
    for e in(0,-1):nd[round(l[e][0],1),round(l[e][1],1)].append(k)
used=set()
def suite(l,t):
    while 1:
        v=nd[round(l[-1][0],1),round(l[-1][1],1)];n=[k for k in v if k not in used and E[k][0]==t]
        if len(v)!=2 or len(n)!=1:return l
        k=n[0];used.add(k);m=E[k][2]
        if math.dist(m[0],l[-1])>.2:m=m[::-1]
        l=l+m[1:]
for k,(t,w,l) in enumerate(E):
    if k in used:continue
    used.add(k);l=suite(l,t);l=suite(l[::-1],t);q=[l[0]]
    for a,b in zip(l,l[1:]):
        n=max(1,int(math.dist(a,b)//4))
        q+=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n) for i in range(1,n+1)]
    cur=[]
    def fin():
        global cur
        if len(cur)>1:
            L=sum(math.dist(a,b) for a,b in zip(cur,cur[1:]))
            if L>8:
                km[t]+=L/1000;c=rdp(cur,.35);o=[t,round(w*10)];X=Z=0
                for x,z in c:x,z=round(x*10),round(z*10);o+=[x-X,z-Z];X,Z=x,z
                T.append(o)
        cur=[]
    for p in q:
        if abs(p[0])>HW-30 or abs(p[1])>HH-30 or sup(p):fin()
        else:cur.append(p)
    fin()
print('pistes',len(T),{k:round(v,1) for k,v in km.items()},'points',sum(len(t)//2-1 for t in T))
s=json.dumps({'h':h,'p':T},separators=(',',':'));open('v8/site/d/pistes.json','w').write(s);print(len(s)//1000,'Ko')
