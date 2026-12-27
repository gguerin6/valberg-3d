# place des Launes : branchement
p='./v8/app.js';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("import{paire}from'./paire.js';","import{paire}from'./paire.js';import{inQ,setQ,qy,sousQ,pasArbre}from'./zoneq.js';")
rep("const pz=PA.map(p=>{","setQ(IMG.qj.g);const pz=PA.map(p=>{")
rep("z>-1019.2?1552.35:1554.2)}}","z>-1019.2?1552.35:1554.2);if(p.n>3)o[k]=sousQ(x,z,o[k])}}")
rep("const surf=(x,z)=>{","const surf=(x,z)=>{if(inQ(x,z,1))return qy(x,z);")
rep("b.PA=i===9||i===1734||i===1735||i===2506;","b.PA=[9,1734,1735,2506,1743,1744,1772,2522,2523,45,1761,124,2518,75,1816,2607].includes(i);")
rep("return inside(x,z,8)&&wood(x,z)?[x,z,","return inside(x,z,8)&&wood(x,z)&&!pasArbre(x,z)?[x,z,")
rep("for(const s of parkSpots)cars.push(s);","for(const s of parkSpots)cars.push(s);cars.push([[1580.6,-999.6],3.05],[[1586.4,-999.9],.05],[[1592.6,-998.6],-.42],[[1575.2,-957.4],-.5],[[1579,-955.6],2.75]);")
rep("&&inP(p,q.r)))cars.push(","&&inP(p,q.r))&&!inQ(...p))cars.push(")
rep("mobile,noise:tx.noise,hAt,G:G.builds})}","mobile,noise:tx.noise,hAt,G:G.builds});const U=O.U=paireU;paire({J:IMG.qj,im:{pa:IMG.qa,ps:IMG.qs,pg:IMG.qg,qm:IMG.qm,pp:IMG.qp},mobile,noise:tx.noise,hAt,G:G.builds,share:U,surf:(x,z)=>{const r=RF.q(x,z);return r.sd<.3?r.y:null}})}")
rep("paire({J:IMG.pj,im:IMG,","const paireU=paire({J:IMG.pj,im:IMG,")
rep("$('home').onclick=home;","$('home').onclick=home;$('place').onclick=()=>{const po=innerWidth<innerHeight;cam.fov=po?74:52;cam.updateProjectionMatrix();fly={a:cam.position.clone(),b:ctl.target.clone(),t:new T.Vector3(1599,1551,-985),p:po?new T.Vector3(1604,1583,-934):new T.Vector3(1589,1575,-934),s:performance.now()};keepY=true;fold(true)};")
open(p,'w').write(s)
q='./v8/roadmesh.js';r=open(q).read()
def R(a,b):
    global r;assert r.count(a)==1,(r.count(a),a);r=r.replace(a,b)
if 'zoneq' not in r:
    r="import{inQ}from'./zoneq.js';"+r
    R("return x>1489.5&&x<1510.5&&z>-1021&&z<-1011.1}","return x>1489.5&&x<1510.5&&z>-1021&&z<-1011.1||inQ(x,z,1.6)}")
    R("(x,z,ux,uz,h)=>{if(!inV(x,z)||rnd()>.055)return;","(x,z,ux,uz,h)=>{if(!inV(x,z)||rnd()>.055||inQ(x,z,-1))return;")
    R("if(r.sd<.3||r.j>0||!inside(X,Z,20)","if(r.sd<.3||r.j>0||!inside(X,Z,20)||inQ(X,Z,0)")
    R("if(q(X,Z).sd<1||","if(q(X,Z).sd<1||inQ(X,Z,0)||");R("if(r.sd<.45||","if(r.sd<.45||inQ(X,Z,0)||")
    R("<75)spans.push(","<75&&!inQ((pl[i][0]+pl[i-1][0])/2,(pl[i][2]+pl[i-1][2])/2,0))spans.push(")
    R("if(r.sd>.6&&r.j<=0&&inside(X,Z,16))","if(r.sd>.6&&r.j<=0&&inside(X,Z,16)&&!inQ(X,Z,0))")
    open(q,'w').write(r)
d=open('./v8/data.js').read()
if 'place.json' not in d:
    a="pj:need('paire.json').then(r=>r.json()),";assert a in d
    d=d.replace(a,a+"pp:gray('paire.png'),qj:need('place.json').then(r=>r.json()),qp:gray('place.png'),qa:picture('ql_a.webp'),qs:picture('ql_s.webp'),qg:picture('qg.webp'),qm:picture('qm.webp'),");open('./v8/data.js','w').write(d)
