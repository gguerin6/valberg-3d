# python murs_vus.py valberg|beuil|launes -> murs_<z>.json : par mur [longueur, hauteur, état, meilleure photo, distance, part libre, relevé]
import sys,os,json,re,math
z=sys.argv[1];d={'valberg':'va','beuil':'be','launes':'fl'}[z];os.chdir('C:/valberg/travail/'+d);sys.path.insert(0,'.');sys.argv=['x']
from fac3 import *
REL={}
for l in FA:
    if not l or l[0]=='#':continue
    p=l.split('|');k=p[0].split()[0].lstrip('+')
    for s in p[2:] if len(p)>2 else []:
        m=re.match(r'([\d,]+)',s)
        if m:REL.setdefault(k,set()).update(int(t) for t in m[1].split(',') if t)
    REL.setdefault(k,set())
O={}
for k,b in LB.items():
    q=np.array(b['r']).reshape(-1,2);C=cotes(q);L=[]
    for i in range(len(b['i']) if 'i' in b else len(q)):
        l=C[i][2]
        if l<2:continue
        V=vues(k,i,1);h=b['z']-min(b['g']) if isinstance(b.get('g'),list) else 6
        e=0;r=None
        if V:s,a,Di,c,fr=V[0];e=2 if Di<=38 and fr>=.6 and c>=.4 else 1;r=[a['id'],round(Di),round(fr,1),round(c,2)]
        L.append([i,round(l,1),round(h,1),e,r,int(i in REL.get(k,()))])
    m=(q.min(0)+q.max(0))/2;O[k]=dict(a=b['a'],x=round(m[0]),z=round(m[1]),L=L,rel=int(k in REL))
json.dump(O,open(f'../murs_{z}.json','w'))
T=[(l[1]*l[2],l[3],l[5]) for b in O.values() for l in b['L']];S=sum(t[0] for t in T)
print(z,len(O),'bât.',len(T),'murs ; surface vue de près %.0f %%, de loin %.0f %%, jamais %.0f %% ; relevée mur par mur %.0f %% ; vue de près et non relevée %.0f %%'%tuple(100*sum(t[0] for t in T if f(t))/S for f in(lambda t:t[1]==2,lambda t:t[1]==1,lambda t:t[1]==0,lambda t:t[2],lambda t:t[1]==2 and not t[2])))
