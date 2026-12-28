# lot 9 d'Astra : pièces de façade et de toit
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
ouvre('v8/app.js')
r("[...'srgabe'].flatMap","[...'srgabehk'].flatMap");r("for(const f of'srgabe')","for(const f of'srgabehk')")
r("from'./chalet.js';","from'./chalet.js';import{pieces}from'./pieces.js';")
r("hAt,mobile,mat:M,G:G.builds});const paireU","hAt,mobile,mat:M,G:G.builds,PV:O.PV,route:(x,z)=>RF.q(x,z).sd});if(chalets.PI.length)O.PI=pieces({PV:O.PV,L:chalets.PI,gr:G.builds});const paireU")
r('O.PV.maj(cam);post.render()','O.PV.maj(cam);O.PI&&O.PI.maj(cam);post.render()')
ferme()
