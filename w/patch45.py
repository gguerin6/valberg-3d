# ni poteau ni lampadaire de bord de route sur la place Joseph Garnier de Beuil, piétonne et pavée
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
s=s.replace("import{ruelles}from'./ruelles.js'","import{ruelles,surPlace}from'./ruelles.js'")
for a in("if(q(X,Z).sr<1||inQ(X,Z,0)","if(r.sr<.45||inQ(X,Z,0)"):
    assert s.count(a)==1,a;s=s.replace(a,a+"||surPlace(X,Z)")
assert 'surPlace}' in s
open(p,'w',encoding='utf8',newline='\n').write(s)
# ni accotement ni congère au milieu de cette place
s=open(p,encoding='utf8').read();a="RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null"
assert s.count(a)==2;s=s.replace(a,a+"||surPlace(x,z)")
open(p,'w',encoding='utf8',newline='\n').write(s)
