# sol dégagé devant les garages et commerces sous une terrasse (devant.js)
p='v8/roads.js';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,a[:60];s=s.replace(a,b)
r("import{bourg}from'./rues.js';","import{bourg}from'./rues.js';import{devant}from'./devant.js';")
r("const grade=(x,z,h,fin)=>{const r=q(x,z);","const grade=(x,z,h,fin)=>{h=devant(x,z,h);const r=q(x,z);")
open(p,'w',encoding='utf8',newline='\n').write(s)
