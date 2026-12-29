# Beuil : poteaux relevés à la place des poteaux automatiques, lampes de l'avenue, remblai de route resserré dans le bourg
def f(p,*P):
    s=open(p,encoding='utf8').read()
    for a,b in P:
        assert s.count(a)==1,(p,s.count(a),a[:80]);s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
f('v8/roadmesh.js',("import{inQ}from'./zoneq.js';","import{inQ}from'./zoneq.js';import{releve}from'./be_abords.js';"),("if(q(X,Z).sr<1||inQ(X,Z,0)||surPlace(X,Z)","if(q(X,Z).sr<1||inQ(X,Z,0)||surPlace(X,Z)||releve(X,Z)"),("if(r.sr<.45||inQ(X,Z,0)||surPlace(X,Z)","if(r.sr<.45||inQ(X,Z,0)||surPlace(X,Z)||releve(X,Z)"))
f('v8/roads.js',("Math.max(3,Math.min(10.4,","Math.max(3,Math.min(10.4-6.4*(x>2700?bourg(x,z):0),"))
# talus de neige : ne grimpe plus sur la terre retenue par un mur au bord de la route
import io
p='v8/roadmesh.js';t=io.open(p,encoding='utf8',newline='').read()
a='o>1.2?Math.max(hAt(X,Z)+.13,y-.10+u*.9)';assert t.count(a)==1
t=t.replace(a,'o>1.2?Math.min(y+.75,Math.max(hAt(X,Z)+.13,y-.10+u*.9))')
a='h=hAt(X,Z)+.03;return[X,m===0';assert t.count(a)==1
t=t.replace(a,'h=Math.min(y+.7,hAt(X,Z)+.03);return[X,m===0')
a='u<-.5?hAt(X,Z)-.22:';assert t.count(a)==1
t=t.replace(a,'u<-.5?Math.min(y+.35,hAt(X,Z)-.22):')
# coin entre deux rues de niveaux différents : talus coupé au lieu de grimper d'une rue à l'autre
a='if(pr&&pr.tk!==tk)pr=null===pr';assert t.count(a)==1
t=t.replace(a,'if(pr&&Math.abs(pr.y-y)>.5)pr=null;'+a)
a='pr={tk,b,s:st5,nn}';assert t.count(a)==1
t=t.replace(a,'pr={tk,b,s:st5,nn,y}')
io.open(p,'w',encoding='utf8',newline='').write(t)
