# conifères entièrement calculés (coniferes.js) à la place des modèles à rameaux photographiés et des photos détourées : mêmes places et mêmes hauteurs (laser), dix formes selon l'essence et la densité, et les mêmes arbres de près et au loin
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("iceMat,makeTrees,makePost,carMat}from'./gfx.js';","iceMat,makePost,carMat}from'./gfx.js';import{makeTrees,ampleur,hauteur}from'./coniferes.js';")
# au loin : l'instance porte son essence, sa forme et la densité autour d'elle ; près et loin, même couleur propre à l'arbre
R("new T.InstancedMesh(TR.duo(q%4>1?1:0,a.length,n),TR.farM,n);{const E=m.geometry.attributes.esp.array,de=t=>2*Math.round(100*(q%4>1?.7:densite((grid.get(key(t[0],t[2]))||[[],[]]).reduce((s,l)=>s+l.length,0))));a.forEach((t,i)=>{setI(m,i,t,1);E[i]+=de(t)});b.forEach((t,i)=>{setI(m,a.length+i,t,1);E[a.length+i]+=de(t)})}",
  "new T.InstancedMesh(TR.duo(q%4>1?1:0,n),TR.farM,n);{const E=m.geometry.attributes.esp.array,vo=TR.vo||=TR.voisins(bk.flatMap((l,i)=>i%4<2?l:[]));[...a,...b].forEach((t,i)=>{E[i]=TR.code(t,q%4>1?null:vo(t));setI(m,i,t,1)})}")
# largeur du houppier : varie d'un arbre à l'autre
R("dummy.scale.set(t[3]*t[5]*w,t[3],t[3]*t[5]*w);","{const L=t[3]*t[5]*w*(t[8]??=ampleur(t));dummy.scale.set(L,t[3]*(t[9]??=hauteur(t)),L)}")
R("m.setColorAt(i,t[6]&&!m.castShadow?c.setRGB(s*.98,s*1.12,s*1.22):c.setRGB(","m.setColorAt(i,c.setRGB(")
# de près : une maille par forme ; seuls les arbres à portée sont dessinés en détail, les autres ne servent qu'à l'ombre, allégés
R("const oA=ombreArbre(tx,TR.mel),cap=mobile?500:3600,near=TR.geo.map(g=>{","const oA=ombreArbre(tx,TR),cap=mobile?300:2200,near=TR.geo.map(g=>{")
R("m.customDepthMaterial=oA;G.trees.add(m);return m});","m.customDepthMaterial=oA;const u=g.userData;m.onBeforeRender=()=>{m.count=u.nv||0;g.setDrawRange(0,u.nI)};m.onBeforeShadow=()=>{m.count=u.no||0;g.setDrawRange(u.nI,u.nJ)};G.trees.add(m);return m});")
R("A=m.instanceMatrix.array,B=m.instanceColor.array;let q=0;for(let i=0;i<n;i++){","A=m.instanceMatrix.array,B=m.instanceColor.array,om_=[],pose=i=>{A.set(M.subarray(i*16,i*16+16),q*16);B.set(C.subarray(i*3,i*3+3),q*3);q++};let q=0;for(let i=0;i<n;i++){")
R("SF.radius=S[i*4+3]+3+d*.055;let v=FC.intersectsSphere(SF);if(!v&&om){SF.radius=S[i*4+3]+5;v=FL.intersectsSphere(SF)}if(!v)continue;if(q!==i||1){A.set(M.subarray(i*16,i*16+16),q*16);B.set(C.subarray(i*3,i*3+3),q*3)}q++}m.count=q;",
  "SF.radius=S[i*4+3]+3+d*.055;if(d<NR3.value+3&&FC.intersectsSphere(SF))pose(i);else if(om){SF.radius=S[i*4+3]+5;if(FL.intersectsSphere(SF))om_.push(i)}}m.geometry.userData.nv=q;for(const i of om_)pose(i);m.geometry.userData.no=m.count=q;")
R("let R=NR;const ct=[0,0];for(const[d,t]of l){const k=t[6];","let R=NR;const ct=near.map(()=>0);for(const[d,t]of l){const k=TR.rang(t);")
R("if(TPS)TPS.maj(dt);","if(TPS)TPS.maj(dt);TR.lum(hl,dl);")
R("NR3.value=v?(mobile?20:30):mobile?46:46;","NR3.value=mobile?30:43;")
open(p,'w',encoding='utf8').write(s)
