// Chaussées écartées des murs relevés au laser : l'axe IGN passe par endroits à moins d'une demi-largeur d'une façade
const C=24,G=new Map(),K=(x,z)=>Math.floor(x/C)*65536+Math.floor(z/C);let pret=0;
const prepare=LA=>{pret=1;for(const k in LA){const b=LA[k],r=b.r;if(!r||k[0]==='_')continue;const n=r.length/2;let cx=0,cz=0;for(let i=0;i<n;i++){cx+=r[2*i]/n;cz+=r[2*i+1]/n}for(let i=0;i<n;i++){const j=(i+1)%n,ax=r[2*i],az=r[2*i+1],bx=r[2*j],bz=r[2*j+1],m=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/.8));for(let t=0;t<m;t++){const x=ax+(bx-ax)*t/m,z=az+(bz-az)*t/m,q=K(x,z);let l=G.get(q);if(!l)G.set(q,l=[]);l.push([x,z,cx,cz])}}}};
// chaussée poussée à la main : [abscisse, côté, mètres] par voie (axe IGN décalé)
export const DEG=[],POUSSE={119:[[22,1,1]],13:[[12,-1,1.5],[20,-1,1.5],[28,-1,1.5],[34,-1,1.2]]};
// p : points [x,z,y,demi-largeur,s,…] d'une voie ; modifiés sur place
const R=14;
// endroits où une façade mord sur la chaussée : [distance le long de la voie, côté où s'écarter, de combien]
const mord=p=>{const H=[];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<.05)continue;const ux=dx/L,uz=dz/L,V=new Set();for(let t=0;t<=L+11;t+=12)for(const e of[-9,0,9])for(const f of[-9,0,9])V.add(K(a[0]+ux*Math.min(t,L)+e,a[1]+uz*Math.min(t,L)+f));
  for(const q of V)for(const[x,z,cx,cz]of G.get(q)||[]){const t=(x-a[0])*ux+(z-a[1])*uz;if(t<0||t>L)continue;const o=-(x-a[0])*uz+(z-a[1])*ux,w=a[3]+(b[3]-a[3])*t/L;if(Math.abs(o)>w)continue;const oc=-(cx-a[0])*uz+(cz-a[1])*ux,g=oc>0?1:-1,need=w-o*g-.35+.12;if(need>.25)H.push([a[4]+t,-g,need])}}return H},pire=H=>H.reduce((m,h)=>Math.max(m,h[2]),0);
const long=N=>{let s=0;N.forEach((c,i)=>{if(i)s+=Math.hypot(c[0]-N[i-1][0],c[1]-N[i-1][1]);c[4]=s});return N};
const force=(H,s,g)=>{let P=0;for(const h of H)if(!g||h[1]===g){const u=Math.max(0,1-Math.max(0,Math.abs(h[0]-s)-2.5)/R);P=Math.max(P,Math.min(h[2],2.4)*u*u*(3-2*u))}return P};
const pousse=(N,H)=>{const T=N.at(-1)[4];return long(N.map((c,i)=>{const e=Math.min(1,c[4]/8,(T-c[4])/8),d=(force(H,c[4],1)-force(H,c[4],-1))*e,a=N[Math.max(0,i-1)],b=N[Math.min(N.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=c.slice();o[0]-=(b[1]-a[1])/l*d;o[1]+=(b[0]-a[0])/l*d;return o}))};
const serre=(N,H)=>N.map(c=>{const o=c.slice(),r=force(H,c[4]);if(r){o[3]=Math.max(Math.min(1.25,c[3]),c[3]-r);o[5]=Math.min(c[5],o[3])}return o});
// p : points [x,z,y,demi-largeur,s,…] d'une voie, modifiés sur place : on écarte, on resserre, ou les deux, selon ce qui dégage le mieux
// chaussée relevée à sa vraie hauteur (laser) : [abscisse, mètres] par voie ; 119 : bout de la rue sur la place San-Bastia
const HAUT={119:[[0,.56],[2.2,.5],[4.5,.36],[6.7,.2],[9.1,0]]};
// demi-largeur corrigée : [abscisse, demi-largeur] ; 88 : rampe piétonne de l'entrée de Beuil
const LARG={88:[[752,1.45],[764,1.45],[776,3]]};
export function degage(p,LA,ci){const G_=LARG[ci];if(G_)for(const c of p)for(let i=1;i<G_.length;i++){const[a,h]=G_[i-1],[b,k]=G_[i];if(c[4]>=a&&c[4]<b){c[3]=Math.min(c[3],h+(k-h)*(c[4]-a)/(b-a));c[5]=Math.min(c[5],c[3])}}const Y=HAUT[ci];if(Y)for(const c of p)for(let i=1;i<Y.length;i++){const[a,h]=Y[i-1],[b,k]=Y[i];if(c[4]>=a&&c[4]<b){c[2]+=h+(k-h)*(c[4]-a)/(b-a);break}}if(!pret)prepare(LA);const H=[...mord(p),...(POUSSE[ci]||[])],m0=pire(H);if(m0<.45)return;
 const N=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=b[4]-a[4],m=H.some(h=>h[0]>a[4]-R&&h[0]<b[4]+R)?Math.ceil(L/3):1;for(let k=1;k<m;k++)N.push(a.map((v,j)=>v+(b[j]-v)*k/m));N.push(b)}
 const A=pousse(N,H),B=serre(N,H),D=serre(A,mord(A)),L=[[A,0],[D,.12],[B,.2]].map(([n,c])=>[n,pire(mord(n))+c]).sort((a,b)=>a[1]-b[1])[0];
 DEG.push([ci,+m0.toFixed(1),+L[1].toFixed(1)]);if(L[1]>m0-.1)return;p.length=0;p.push(...L[0])}
