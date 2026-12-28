# relief fin et ruelles pavées du vieux Beuil
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
ouvre('v8/app.js')
r("PA.slice(1).entries()","PA.filter((p,i)=>i&&!p.fin).entries()")
# chaque terrain fin se raccorde à celui qui le contient
r("{const c=PA[0],p=PA.at(-1),ox=(c.i-p.i)*3,oz=(c.j-p.j)*3,f=(i,j)=>{const u=ox+i/2,v=oz+j/2,","for(const c of PA.slice(0,2)){const p=c.pr=PA.slice(2).find(p=>c.i>=p.i&&c.j>=p.j&&c.i<p.i+(p.w-1)/3&&c.j<p.j+(p.h-1)/3),K=c.n/3,ox=(c.i-p.i)*3,oz=(c.j-p.j)*3,f=(i,j)=>{const u=ox+i/K,v=oz+j/K,")
r("for(let i=0;i<c.w;i++)for(const j of[0,c.h-1])c.z[j*c.w+i]=f(i,j);","if(c.fin)for(let j=0;j<c.h;j++)for(let i=0;i<c.w;i++){let m=Math.min(1,Math.min(i,j,c.w-1-i,c.h-1-j)/9);if(m<1){m=m*m*(3-2*m);c.z[j*c.w+i]=f(i,j)*(1-m)+c.z[j*c.w+i]*m}}for(let i=0;i<c.w;i++)for(const j of[0,c.h-1])c.z[j*c.w+i]=f(i,j);")
r("const C=PA[0];if(i&&j&&!(p===PA.at(-1)&&i>(C.i-p.i)*3&&j>(C.j-p.j)*3&&i<=(C.i-p.i)*3+(C.w-1)/2&&j<=(C.j-p.j)*3+(C.h-1)/2))","if(i&&j&&!PA.some(C=>C.pr===p&&i>(C.i-p.i)*3&&j>(C.j-p.j)*3&&i<=(C.i-p.i)*3+(C.w-1)*3/C.n&&j<=(C.j-p.j)*3+(C.h-1)*3/C.n))")
r("j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const k=j*p.w+i,x=p.x0+i*p.dx,z=p.z0+j*p.dz,e=2.6;","j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const k=j*p.w+i,x=p.x0+i*p.dx,z=p.z0+j*p.dz,e=p.fin?1.2:2.6;")
r("\n  tw(6.99042,44.09409,4.6,20,C('#a3967f',3),.42,5.2);","") # clocher de Beuil : dans chalet.js
ferme()
ouvre('v8/roadmesh.js')
r(" RUE.fini();"," RUE.fini();ruelles({PA,hAt,shade,litAt,tx,LYR,NB,NZ,head,mesh,O,q});")
r("import{rues}from'./rues.js';","import{rues}from'./rues.js';import{ruelles}from'./ruelles.js';import{PA}from'./data.js';")
ferme()
ouvre('v8/roads.js')
r("c[6]=m>1/75?1:0})}\n  return{p,","c[6]=m>1/75?1:0})}\n  degage(p,IMG.la,k);return{p,")
r("import{bourg}from'./rues.js';","import{bourg}from'./rues.js';import{degage,DEG}from'./degage.js';export{DEG};")
ferme()
ouvre('v8/app.js')
# aucun arbre dans une maison (contours laser, 50 cm de marge)
r(" const tw=TREES.w,th=TREES.h/2,td=TREES.d,"," const GM=new Map();O.arM=0;for(const b of O.builds){const p=b.L&&b.L.W||b.r;if(!p||p.length<3)continue;const xs=p.map(c=>c[0]),zs=p.map(c=>c[1]);for(let i=Math.floor(Math.min(...xs)/16-.05);i<=Math.max(...xs)/16+.05;i++)for(let j=Math.floor(Math.min(...zs)/16-.05);j<=Math.max(...zs)/16+.05;j++){const k=i*9999+j;let l=GM.get(k);if(!l)GM.set(k,l=[]);l.push(p)}}\n const enMaison=(x,z)=>{for(const p of GM.get(Math.floor(x/16)*9999+Math.floor(z/16))||[]){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));if(Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t)<.5){O.arM++;return true}if((a[1]>z)!==(b[1]>z)&&x<ex*(z-a[1])/ez+a[0])c=!c}if(c){O.arM++;return true}}return false};\n const tw=TREES.w,th=TREES.h/2,td=TREES.d,")
r("{if(cache(x,z)||surTerrain(x,z)||k&&","{if(cache(x,z)||enMaison(x,z)||surTerrain(x,z)||k&&")
ferme()
