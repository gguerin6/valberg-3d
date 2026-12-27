# allègement : dalles, zones, arbres visibles, sol en dernier, mémoire rendue, reprise si la carte graphique décroche
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{solsTex,surPiste}from'./sols.js';","import{solsTex,surPiste}from'./sols.js';import{allege,libere,majZones}from'./allege.js';")
# arbres proches : la liste complète est gardée, seuls ceux du champ ou de la zone d'ombre sont envoyés
i=s.index("  l.sort((p,q)=>p[0]-q[0]);let R=NR;const ct=[0,0];");j=s.index("uC.value.set(x,z,Math.max(R,1),R)}}",i)
s=s[:i]+"""  l.sort((p,q)=>p[0]-q[0]);let R=NR;const ct=[0,0];for(const[d,t]of l){const k=t[6];if(ct[k]>=cap){R=d;break}const i=ct[k]++;setI(near[k],i,t,1);const s=TL[k].s,h=t[3];s[i*4]=t[0];s[i*4+1]=t[1]+h*.5;s[i*4+2]=t[2];s[i*4+3]=h*.62+1}near.forEach((m,k)=>{TL[k].n=ct[k];TL[k].m.set(m.instanceMatrix.array.subarray(0,ct[k]*16));TL[k].c.set(m.instanceColor.array.subarray(0,ct[k]*3))});TV.x=1e9;"""+s[j:]
R(" let cx=1e9,cz=1e9;refresh=(x,z)=>{",""" const TL=near.map(()=>({n:0,m:new Float32Array(cap*16),c:new Float32Array(cap*3),s:new Float32Array(cap*4)})),TV={x:1e9,y:0,z:0,dx:0,dy:0,dz:0,f:0,lx:0,lz:0,q:0},FC=new T.Frustum(),FL=new T.Frustum(),PM=new T.Matrix4(),SF=new T.Sphere(),DV=new T.Vector3();
 trier=()=>{const p=cam.position,e=cam.matrixWorldInverse.elements,dx=e[2],dy=e[6],dz=e[10],L=dl.target.position;if(Math.hypot(p.x-TV.x,p.y-TV.y,p.z-TV.z)<2.5&&dx*TV.dx+dy*TV.dy+dz*TV.dz>.9986&&cam.fov===TV.f&&cam.aspect===TV.a&&Math.hypot(L.x-TV.lx,L.z-TV.lz)<4&&shS===TV.q)return;Object.assign(TV,{x:p.x,y:p.y,z:p.z,dx,dy,dz,f:cam.fov,a:cam.aspect,lx:L.x,lz:L.z,q:shS});
  FC.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const sc_=dl.shadow.camera;sc_.position.copy(dl.position);sc_.lookAt(L);sc_.updateMatrixWorld();FL.setFromProjectionMatrix(PM.multiplyMatrices(sc_.projectionMatrix,sc_.matrixWorldInverse));const om=dl.shadow.intensity>0;
  near.forEach((m,k)=>{const{n,m:M,c:C,s:S}=TL[k],A=m.instanceMatrix.array,B=m.instanceColor.array;let q=0;for(let i=0;i<n;i++){SF.center.set(S[i*4],S[i*4+1],S[i*4+2]);const d=Math.hypot(SF.center.x-p.x,SF.center.z-p.z);SF.radius=S[i*4+3]+3+d*.055;let v=FC.intersectsSphere(SF);if(!v&&om){SF.radius=S[i*4+3]+5;v=FL.intersectsSphere(SF)}if(!v)continue;if(q!==i||1){A.set(M.subarray(i*16,i*16+16),q*16);B.set(C.subarray(i*3,i*3+3),q*3)}q++}m.count=q;for(const a of[m.instanceMatrix,m.instanceColor]){a.clearUpdateRanges();a.addUpdateRange(0,q*a.itemSize);a.needsUpdate=true}})};
 let cx=1e9,cz=1e9;refresh=(x,z)=>{""")
R("let refresh=()=>{},TG=null;","let refresh=()=>{},trier=()=>{},TG=null;")
# dernière étape de l'image
R("MB.maj(cam.position,saison);labels();post.render()}","MB.maj(cam.position,saison);labels();trier();majZones(cam,ren.domElement.height);post.render()}")
# sol dessiné après le reste : ce qui le cache lui évite son calcul
R("m.receiveShadow=true;sc.add(m)}}}","m.receiveShadow=true;m.renderOrder=2;sc.add(m)}}}")
R("Data.gm);m.receiveShadow=true;sc.add(m)}","Data.gm);m.receiveShadow=true;m.renderOrder=2;sc.add(m)}")
R("Data.gm);M.receiveShadow=true;sc.add(M)}","Data.gm);M.receiveShadow=true;M.renderOrder=2;sc.add(M)}")
R("sc.add(new T.Mesh(g,farMat(tx,farU,FAR)))","{const m=new T.Mesh(g,farMat(tx,farU,FAR));m.renderOrder=3;sc.add(m)}")
# passage unique, avant la première image
R("const loop=()=>{const n=performance.now(),e=n-last;","""sc.updateMatrixWorld(true);O.allege=allege([...sc.children.filter(o=>o.isMesh&&(o.renderOrder===2||o.renderOrder===3)).map(o=>[o,{min:120}]),[G.builds,{}],[G.deco,{}]]);
for(const o of[...sc.children.filter(o=>o.isMesh&&(o.renderOrder===2||o.renderOrder===3)),G.builds,G.deco,G.roads,G.lifts,G.water])libere(o);
// la carte graphique décroche : nouvelle tentative, en plus léger, deux fois au plus
{const el=ren.domElement,cle='valberg.reprise';el.addEventListener('webglcontextlost',e=>{e.preventDefault();window.__stop=1;let n=0;try{const v=JSON.parse(sessionStorage.getItem(cle)||'[0,0]');n=Date.now()-v[1]<6e5?v[0]:0;sessionStorage.setItem(cle,JSON.stringify([n+1,Date.now()]))}catch{n=9}const d=document.createElement('div');d.setAttribute('role','status');d.style.cssText='position:fixed;inset:0;z-index:200;display:grid;place-content:center;justify-items:center;gap:16px;padding:24px;text-align:center;background:#0f2238;color:#fff;font:600 18px/1.4 Barlow,Arial,sans-serif';const p=document.createElement('p');p.style.margin='0';p.textContent=n<2?'La carte graphique a décroché. La page redémarre en plus léger.':'La carte graphique décroche trop souvent. Ferme les autres onglets, puis recharge la page.';d.append(p);if(n>=2){const b=document.createElement('button');b.textContent='Recharger';b.style.cssText='min-height:44px;padding:10px 22px;border:0;border-radius:8px;font:inherit;background:#fff;color:#0f2238';b.onclick=()=>location.reload();d.append(b)}document.body.append(d);if(n<2)setTimeout(()=>location.reload(),1800)});
 try{const v=JSON.parse(sessionStorage.getItem(cle)||'null');if(v&&Date.now()-v[1]<6e5)QU.leger()}catch{}}
const loop=()=>{const n=performance.now(),e=n-last;""")
R("ski.RES=NET;","ski.RES=NET;for(const k of['nx','nz','cov','sh','ph','farT','groom','fac','fd','la','mc','mn','tc','ta','nn','pp','qp','trees','z5','far','plan'])delete IMG[k];")
# listes de construction des murs : 125 Mo gardés pour rien une fois les bâtiments faits
R("const t=0;O.FL=FL_}}","const t=0;O.FL=FL_}for(const l of[pos,col,lay,fpos,fuv,dp,dc,dB,dF,dG])l.length=0}")
open(p,'w',encoding='utf8').write(s)
