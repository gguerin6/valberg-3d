// Toits complexes : le relevé laser (grille de 1,2 m) est ramené à quelques pans plans, d'aplomb sur les murs.
// Les arêtes tombent juste (faîtages, noues) et les différences de niveau restent franches, sans vague.
export function pans([x,z,nx,nz,q],r,base){
 const S=1.2,t=atob(q),n=nx*nz,ok=new Uint8Array(n);let a=Float32Array.from({length:n},(_,k)=>base+t.charCodeAt(k)*.15);
 const dedans=(X,Z)=>{let k=false,m=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const p=r[i],c=r[j];if(p[1]>Z!==c[1]>Z&&X<(c[0]-p[0])*(Z-p[1])/(c[1]-p[1])+p[0])k=!k;const ex=c[0]-p[0],ez=c[1]-p[1],s=Math.max(0,Math.min(1,((X-p[0])*ex+(Z-p[1])*ez)/(ex*ex+ez*ez||1)));m=Math.min(m,Math.hypot(X-p[0]-ex*s,Z-p[1]-ez*s))}return k?m:-m};
 for(const e of[.9,.5,0]){let c=0;for(let k=0;k<n;k++){ok[k]=dedans(x+(k%nx)*S,z+(k/nx|0)*S)>e?1:0;c+=ok[k]}if(c>12)break}
 const vois=(k,R,f)=>{const i=k%nx,j=k/nx|0;for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const I=i+u,J=j+v;if(I>=0&&J>=0&&I<nx&&J<nz)f(J*nx+I,u,v)}};
 {const o=a.slice();for(let k=0;k<n;k++)if(ok[k]){const l=[];vois(k,1,m=>ok[m]&&l.push(a[m]));l.sort((p,c)=>p-c);o[k]=l[l.length>>1]}a=o}
 const V=[];for(let k=0;k<n;k++)if(ok[k])V.push(k);if(V.length<8)return null;
 // direction dominante des murs
 let cs=0,sn=0;r.forEach((p,i)=>{const c=r[(i+1)%r.length],dx=c[0]-p[0],dz=c[1]-p[1],L=Math.hypot(dx,dz),t=Math.atan2(dz,dx)*4;cs+=L*Math.cos(t);sn+=L*Math.sin(t)});const ax=Math.atan2(sn,cs)/4;
 const X=k=>(k%nx)*S,Z=k=>(k/nx|0)*S,ev=(P,k)=>P[0]*X(k)+P[1]*Z(k)+P[2];
 const cale=(P,l)=>{const s=Math.hypot(P[0],P[1]);let ux=0,uz=0;if(s>.07){let t=Math.atan2(P[1],P[0]),d=(t-ax)/(Math.PI/2);d=(d-Math.round(d))*Math.PI/2;if(Math.abs(d)<.3)t-=d;ux=Math.cos(t);uz=Math.sin(t)}
  let m=l.length,su=0,sh=0,suu=0,suh=0;for(const k of l){const u=X(k)*ux+Z(k)*uz;su+=u;sh+=a[k];suu+=u*u;suh+=u*a[k]}const D=m*suu-su*su,p=D>1e-3*m?(m*suh-su*sh)/D:0;return[ux*p,uz*p,(sh-p*su)/m]};
 let sd=V.length*7919+1;const al=()=>(sd=(sd*48271)%2147483647)/2147483647,lab=new Int16Array(n).fill(-1),PL=[];let L=V.slice();
 for(let g=0;g<8&&L.length>6;g++){let bs=0,bp=null;for(let e=0;e<140;e++){const A=L[al()*L.length|0],R=e%2?9:5,o=()=>{for(let c=0;c<8;c++){const i=A%nx+Math.round((al()-.5)*R),j=(A/nx|0)+Math.round((al()-.5)*R),k=j*nx+i;if(i>=0&&j>=0&&i<nx&&j<nz&&ok[k]&&lab[k]<0)return k}return A},B=o(),C=o(),x1=X(B)-X(A),z1=Z(B)-Z(A),x2=X(C)-X(A),z2=Z(C)-Z(A),D=x1*z2-x2*z1;if(Math.abs(D)<5)continue;const h1=a[B]-a[A],h2=a[C]-a[A];let P=[(h1*z2-h2*z1)/D,(x1*h2-x2*h1)/D,0];if(Math.hypot(P[0],P[1])>1.3)continue;P[2]=a[A]-P[0]*X(A)-P[1]*Z(A);let m=0;for(const k of L)if(Math.abs(ev(P,k)-a[k])<.32)m++;if(m>bs){bs=m;bp=P}}
  if(!bp||bs<Math.max(6,V.length*.045))break;for(let c=0;c<3;c++){const l=L.filter(k=>Math.abs(ev(bp,k)-a[k])<.42);if(l.length<5)break;bp=cale(bp,l)}
  const id=PL.push(bp)-1;let c=0;L=L.filter(k=>{if(Math.abs(ev(bp,k)-a[k])<.42){lab[k]=id;c++;return false}return true});if(c<4){PL.pop();for(let k=0;k<n;k++)if(lab[k]===id)lab[k]=-1;break}}
 if(!PL.length||L.length>V.length*.5)return null;
 // cases sans pan : pan voisin le plus proche en hauteur, puis lissage des frontières
 for(let g=0;g<200;g++){const o=lab.slice();let s=0;for(let k=0;k<n;k++){if(lab[k]>=0)continue;let b=-1,bd=1e9;vois(k,1,(m,u,v)=>{const l=lab[m];if(l<0)return;const d=(ok[k]?Math.abs(ev(PL[l],k)-a[k]):0)+(u&&v?.1:0)+(ok[m]?0:.05);if(d<bd){bd=d;b=l}});if(b>=0)o[k]=b;else s++}lab.set(o);if(!s)break}
 for(let g=0;g<6;g++){const o=lab.slice();for(let k=0;k<n;k++){const c={};vois(k,g<3?2:1,m=>{c[lab[m]]=(c[lab[m]]||0)+1});let b=lab[k];for(const l in c)if(c[l]>c[b]+1)b=+l;o[k]=b}lab.set(o)}
 // faîtage (min) ou noue (max) entre deux pans voisins
 const N=PL.length,sg=new Float32Array(N*N);for(let k=0;k<n;k++){const l=lab[k],h=ev(PL[l],k);for(let m=0;m<N;m++)if(m!==l){const d=Math.max(-1,Math.min(1,ev(PL[m],k)-h));sg[l*N+m]+=d;sg[m*N+l]+=d}}
 const pr=Array.from({length:n},(_,k)=>{const s=new Set();vois(k,2,m=>s.add(lab[m]));s.delete(lab[k]);return[...s]});let hi=-1e9,lo=1e9;for(const k of V){hi=Math.max(hi,a[k]);lo=Math.min(lo,a[k])}
 const ca=p=>{const i=Math.max(0,Math.min(nx-1,Math.round((p[0]-x)/S))),j=Math.max(0,Math.min(nz-1,Math.round((p[1]-z)/S)));return j*nx+i};
 const h=(p,k=ca(p))=>{const l=lab[k],u=p[0]-x,w=p[1]-z,f=P=>P[0]*u+P[1]*w+P[2],v=f(PL[l]);let y=v;for(const m of pr[k]){const o=f(PL[m]);if(Math.abs(o-v)<1.1)y=sg[l*N+m]>0?Math.min(y,o):Math.max(y,o)}return Math.max(lo-1.5,Math.min(hi+1.2,y))};
 // points d'un bord : tous les mètres, plus les ressauts, doublés
 const bord=(p,q)=>{const D=Math.hypot(q[0]-p[0],q[1]-p[1]),at=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],m=Math.max(1,Math.round(D/.4)),o=[p];let a0=h(p);for(let i=1;i<=m;i++){const t1=i/m,b=h(at(t1));if(Math.abs(b-a0)>.55){let u=(i-1)/m,v=t1,hu=a0,hv=b;for(let g=0;g<7;g++){const c=(u+v)/2,y=h(at(c));if(Math.abs(y-hu)<Math.abs(y-hv)){u=c;hu=y}else{v=c;hv=y}}const e=.012/D;o.push(at(Math.max(0,u-e)),at(Math.min(1,v+e)))}else if(i%3===0&&i<m)o.push(at(t1));a0=b}o.push(q);return o};
 const coupe=(P,A,v,s)=>{const o=[];P.forEach((p,i)=>{const c=P[(i+1)%P.length],d=(p[A]-v)*s,e=(c[A]-v)*s;if(d>=0)o.push(p);if(d*e<0){const t=d/(d-e);o.push([p[0]+(c[0]-p[0])*t,p[1]+(c[1]-p[1])*t])}});return o};
 const toit=(P,th,bas,tri,roofC,mur)=>{const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),i0=Math.floor((Math.min(...xs)-x)/S+.5),i1=Math.floor((Math.max(...xs)-x)/S+.5),j0=Math.floor((Math.min(...zs)-z)/S+.5),j1=Math.floor((Math.max(...zs)-z)/S+.5),cl=(i,j)=>Math.max(0,Math.min(nz-1,j))*nx+Math.max(0,Math.min(nx-1,i)),W=(p,k)=>[p[0],Math.max(bas,h(p,k))+th,p[1]];
  for(let i=i0;i<=i1;i++){const x0=x+(i-.5)*S,A=coupe(coupe(P,0,x0,1),0,x0+S,-1);if(A.length<3)continue;for(let j=j0;j<=j1;j++){const z0=z+(j-.5)*S,Q=coupe(coupe(A,1,z0,1),1,z0+S,-1);if(Q.length<3)continue;const k=cl(i,j);for(let g=1;g<Q.length-1;g++){const c=Q[g],e=Q[g+1];if(Math.abs((c[0]-Q[0][0])*(e[1]-Q[0][1])-(c[1]-Q[0][1])*(e[0]-Q[0][0]))>1e-4)tri(W(Q[0],k),W(c,k),W(e,k),roofC)}
   Q.forEach((p,g)=>{const c=Q[(g+1)%Q.length];for(const[A_,v,kk]of[[0,x0,cl(i-1,j)],[1,z0,cl(i,j-1)]])if(kk!==k&&lab[kk]!==lab[k]&&Math.abs(p[A_]-v)<1e-6&&Math.abs(c[A_]-v)<1e-6){const u=W(p,k),w=W(c,k),U=W(p,kk),Y=W(c,kk);if(Math.abs(u[1]-U[1])+Math.abs(w[1]-Y[1])>.06){tri(u,w,Y,mur);tri(u,Y,U,mur)}}})}}};
 
 // débord : il prolonge le pan qui coiffe le mur, pour que ressauts du mur et du toit tombent au même endroit
 const debord=(r,big,th,bas,quad,edge,roofC)=>{const V=(p,y)=>[p[0],y,p[1]],y=(p,w)=>Math.max(bas,h(p,ca(w)));r.forEach((p,i)=>{const n=(i+1)%r.length,q=r[n],D=Math.hypot(q[0]-p[0],q[1]-p[1]);if(D<.02)return;const s=bord(p,q),ex=w=>{const t=Math.min(1,Math.hypot(w[0]-p[0],w[1]-p[1])/D);return[big[i][0]+(big[n][0]-big[i][0])*t,big[i][1]+(big[n][1]-big[i][1])*t]};
  for(let k=1;k<s.length;k++){const a=s[k-1],c=s[k],A=ex(a),B=ex(c),ha=y(a,a),hc=y(c,c),hA=y(A,a),hB=y(B,c);quad(V(A,hA-.02),V(B,hB-.02),V(B,hB+.16),V(A,hA+.16),edge);quad(V(A,hA+.16),V(B,hB+.16),V(B,hB+th),V(A,hA+th),roofC);quad(V(A,hA+th),V(B,hB+th),V(c,hc+th),V(a,ha+th),roofC);quad(V(a,ha-.02),V(c,hc-.02),V(B,hB-.02),V(A,hA-.02),edge)}})};
 return{h,bord,toit,debord,N}}
// Murs : les couleurs relevées sur les photos sont prises à l'ombre (clarté 0,41 en moyenne pour 0,79 en vrai).
// Recalées sur les 199 façades relevées à l'œil ; bois en haut et soubassement de pierre dans les mêmes proportions qu'elles.
const PAL='e8dcb9 e4dccb dcd6c8 dcd5c6 e6e2da d8d4ca ddd6c4 e6dfcd dcd0bc e6e0d2 e4dccf e0dad4 e2d8c6 e4e0d8 e2ddd2 d0c6b2 e8e2d6 e0d8c6 cfc4b4 d6c7ae e8ecec e4d8b8 d8cdbd d6c8b4 e4d8c4 e4dcc2'.split(' '),BOIS='4d3930 543128 52281e 54352a 5e3833 56312c 725a40 533422 6d483b 755d41 55392a 553c2d 5e3d2e 785d40 57352d'.split(' '),PIE='9c9080 8d877e 7d786f 8b857a 948b80'.split(' ');
const PALB='cfc0a8 d8d0be ccc4b4 d9d2bd dccfae d8c090 dcd6c8 dcd4c0 d8c49a d6c9a8 dad6ba e0cdb0 dccf9e dac6a4 d2c2a0 d2c8ae d8c896 e4d6d2 d6cfbe'.split(' '),PIEB='9a9284 8d887c 857f76 9a948a 8f8a80 9a9080 9a968c 948e84'.split(' ');
export function murs(b,id,old,holy,C){if(holy)return null;const h=k=>{const v=Math.sin(id*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)},pi=(l,k)=>'#'+l[h(k)*l.length|0],hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
 let w=pi(old?PALB:PAL,1),bois=h(2)<(old?0:.07);if(b.wc){const n=parseInt(b.wc,16),c=[(n>>16)/255,(n>>8&255)/255,(n&255)/255],l=.3*c[0]+.59*c[1]+.11*c[2],s=(Math.max(...c)-Math.min(...c))/Math.max(...c),L=(old?.66:.72)+(old?.26:.22)*l,m=parseInt(w.slice(1),16),p=[(m>>16)/255,(m>>8&255)/255,(m&255)/255],pl=.3*p[0]+.59*p[1]+.11*p[2];bois=!old&&s>.29&&l<.38&&c[0]>c[2]*1.2&&h(2)<.4;w=hx(c.map((v,i)=>{let e=v/l;e=1+(e-1)*.55;if(c[2]>c[0])e=1;return L*(old?.9+.1*pl/.8:1)*(e*(old?.2:.4)+p[i]/pl*(old?.8:.6))}))}
 const E=C(w,0),B=C(pi(BOIS,3),h(4)<.5?1:2),P=C(pi(old?PIEB:PIE,5),3),M=b.m||'';if(bois)return{w:B,u:B,l:h(6)<.45?P:B,t:0};if(old)return h(7)<(M[0]==='1'?.42:.24)?{w:P,u:P,l:P,t:0}:{w:E,u:E,l:E,t:0};
 return{w:E,u:h(8)<.43?B:E,l:h(9)<(M.includes('1')||M[0]==='2'?.34:.16)?P:E,t:h(8)<.43?1:0}}
