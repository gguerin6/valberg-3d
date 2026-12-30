// Collisions : murs, marches, terrasses, garde-corps, glissières, poteaux, voitures garées
// Tout est ramené à des segments verticaux (murs), des cercles (poteaux) et des sols praticables
import{CHOCS}from'./placebeuil.js';
const PAS=.64,TETE=1.65,C=6,F=2;
export function makeMurs({O,geos,rails=[],poteaux=[],voitures=[],maison=null}){
 const S=[],G=new Map(),R=[],K=new Map(),SG=[],SK=new Map();
 const seg=(ax,az,bx,bz,y0,y1,t)=>{const i=S.push([ax,az,bx,bz,y0,y1,t])-1,x0=Math.floor((Math.min(ax,bx)-.5)/C),x1=Math.floor((Math.max(ax,bx)+.5)/C),z0=Math.floor((Math.min(az,bz)-.5)/C),z1=Math.floor((Math.max(az,bz)+.5)/C);for(let a=x0;a<=x1;a++)for(let b=z0;b<=z1;b++){const k=a*65536+b,l=G.get(k);l?l.push(i):G.set(k,[i])}};
 // maisons : pied des murs quand il est connu, sinon contour IGN
 const poly=[];for(const b of O.builds){if(b.PA)continue;const p=b.L&&b.L.W||b.r,n=p.length;if(n<3)continue;poly.push(p);for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n];const L=Math.hypot(a[0]-c[0],a[1]-c[1]);if(L<.05)continue;const T=b.L&&b.L.pT;if(T){/* passage voûté : le mur s'ouvre */const ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L,X=T[2]-T[0],Z=T[3]-T[1],D=ux*Z-uz*X,s=((T[0]-a[0])*Z-(T[1]-a[1])*X)/D,f=((T[0]-a[0])*uz-(T[1]-a[1])*ux)/D,A=T[4]/2*Math.hypot(X,Z)/Math.abs(D);if(s>0&&s<L&&f>-.1&&f<1.1&&A<T[4]){if(s-A>.05)seg(a[0],a[1],a[0]+ux*(s-A),a[1]+uz*(s-A),-1e9,1e9,'mur');if(s+A<L-.05)seg(a[0]+ux*(s+A),a[1]+uz*(s+A),c[0],c[1],-1e9,1e9,'mur');continue}}seg(a[0],a[1],c[0],c[1],-1e9,1e9,'mur')}const T=b.L&&b.L.pT;if(T){const l=Math.hypot(T[2]-T[0],T[3]-T[1]),X=-(T[3]-T[1])/l*T[4]/2,Z=(T[2]-T[0])/l*T[4]/2;for(const g of[-1,1])seg(T[0]+X*g,T[1]+Z*g,T[2]+X*g,T[3]+Z*g,-1e9,1e9,'mur')}}
 for(const s of O.murs||[])seg(...s,'mur');for(const s of O.PI?.murs||[])seg(...s,'mur');for(const s of O.RU?.murs||[])seg(...s,'rail');
 for(const s of O.ARS?.segs||[]){const y=O.ARS.h((s[0]+s[2])/2,(s[1]+s[3])/2);seg(...s,y-3,y+.8,'mur')}
 const VT=[];for(const s of CHOCS){if(s[6])VT.push([S.length,s[5]]);seg(...s.slice(0,6),'mur')}
 for(const s of O.MOB?.segs||[])seg(...s,'mur');
 for(const r of rails)seg(r[0],r[1],r[2],r[3],r[4]+.1,r[4]+(r[5]||.95),'rail');
 for(const[x,z,r]of poteaux){const i=R.push([x,z,r])-1,k=Math.floor(x/C)*65536+Math.floor(z/C),l=K.get(k);l?l.push(i):K.set(k,[i])}
 const VE=[];let eS=1;for(const[p,a,[l,L]=[.88,2.05],et]of voitures){if(et)VE.push(S.length);const s=Math.sin(a),c=Math.cos(a),q=(u,v)=>[p[0]+c*u+s*v,p[1]-s*u+c*v],e=[q(-l,-L),q(l,-L),q(l,L),q(-l,L)];for(let i=0;i<4;i++)seg(...e[i],...e[(i+1)%4],-1e9,1e9,'voiture')}
 // maisons détaillées : chaque face modélisée compte, avec sa vraie hauteur
 for(const g of geos){const P=g.P,co=g.co;for(let q=0;q<g.n;q++){const M=co[q*16+3];if(g.fx&&g.fx[q])continue;if(M===9||M===11&&0||M===12||M>16)continue;const a=q*12;let y0=1e9,y1=-1e9,L=0,u=0,v=0;for(let i=0;i<4;i++){const y=P[a+i*3+1];if(y<y0)y0=y;if(y>y1)y1=y;for(let j=0;j<i;j++){const d=Math.hypot(P[a+i*3]-P[a+j*3],P[a+i*3+2]-P[a+j*3+2]);if(d>L){L=d;u=i;v=j}}}if(L<.28||g.fx&&maison&&y1>maison.toit&&maison.sous(P[a],P[a+2]))continue;
   const e=[P[a+3]-P[a],P[a+4]-P[a+1],P[a+5]-P[a+2]],f=[P[a+6]-P[a],P[a+7]-P[a+1],P[a+8]-P[a+2]],nx=e[1]*f[2]-e[2]*f[1],ny=e[2]*f[0]-e[0]*f[2],nz=e[0]*f[1]-e[1]*f[0],N=Math.hypot(nx,ny,nz);if(N<1e-5)continue;
   if(Math.abs(ny)/N>.6){if(N<.03||M===7)continue;const i=SG.push([a,P])-1;let X0=1e9,X1=-1e9,Z0=1e9,Z1=-1e9;for(let k=0;k<4;k++){X0=Math.min(X0,P[a+k*3]);X1=Math.max(X1,P[a+k*3]);Z0=Math.min(Z0,P[a+k*3+2]);Z1=Math.max(Z1,P[a+k*3+2])}for(let b=Math.floor(X0/F);b<=Math.floor(X1/F);b++)for(let c=Math.floor(Z0/F);c<=Math.floor(Z1/F);c++){const k=b*65536+c,l=SK.get(k);l?l.push(i):SK.set(k,[i])}}
   else if(Math.abs(ny)/N<.35&&y1-y0>.025)seg(P[a+u*3],P[a+u*3+2],P[a+v*3],P[a+v*3+2],y0,y1,'mur')}}
 // intérieur du 1798 : cloisons, meubles, portes et sols
 const PT=[];if(maison){for(const s of maison.segs)seg(...s);maison.portes.forEach(p=>{PT.push([S.length,p.length,p.map(s=>s[5])]);for(const s of p)seg(...s)});for(const P of maison.sols){const i=SG.push([0,P])-1;let X0=1e9,X1=-1e9,Z0=1e9,Z1=-1e9;for(let k=0;k<4;k++){X0=Math.min(X0,P[k*3]);X1=Math.max(X1,P[k*3]);Z0=Math.min(Z0,P[k*3+2]);Z1=Math.max(Z1,P[k*3+2])}for(let b=Math.floor(X0/F);b<=Math.floor(X1/F);b++)for(let c=Math.floor(Z0/F);c<=Math.floor(Z1/F);c++){const k=b*65536+c,l=SK.get(k);l?l.push(i):SK.set(k,[i])}}}
 const porte=(i,ferme)=>{const[a,n,y]=PT[i];for(let k=0;k<n;k++)S[a+k][5]=ferme?y[k]:-1e9};if(maison)maison.ouvertes.forEach((v,i)=>v&&porte(i,false));
 // altitude d'une face sous un point, ou null
 const haut=(i,x,z)=>{const[a,P]=SG[i];for(const[u,v,w]of[[0,1,2],[0,2,3]]){const ax=P[a+u*3],az=P[a+u*3+2],bx=P[a+v*3]-ax,bz=P[a+v*3+2]-az,cx=P[a+w*3]-ax,cz=P[a+w*3+2]-az,d=bx*cz-bz*cx;if(Math.abs(d)<1e-7)continue;const X=x-ax,Z=z-az,s=(X*cz-Z*cx)/d,t=(bx*Z-bz*X)/d;if(s>=-.01&&t>=-.01&&s+t<=1.01)return P[a+u*3+1]+(P[a+v*3+1]-P[a+u*3+1])*s+(P[a+w*3+1]-P[a+u*3+1])*t}return null};
 // sol praticable le plus haut atteignable depuis des pieds à l'altitude y
 const sol=(x,z,y,base)=>{let h=base;const l=SK.get(Math.floor(x/F)*65536+Math.floor(z/F));if(l)for(const i of l){const q=haut(i,x,z);if(q!=null&&q<=y+PAS&&q>h)h=q}return h};
 // voitures présentes l'été seulement
 const un=(x,z,y,r,sauf)=>{if((VE.length||VT.length)&&O.ete){const e=O.ete()?1:0;if(e!==eS){eS=e;for(const i of VE)for(let k=0;k<4;k++)S[i+k][5]=e?1e9:-1e9;for(const[i,y]of VT)S[i][5]=e?y:-1e9}}let b=null,bd=r;const X=Math.floor(x/C),Z=Math.floor(z/C),l=G.get(X*65536+Z);if(l)for(const i of l){const s=S[i];if(s[5]<y+PAS||s[4]>y+TETE||s[6]===sauf)continue;const ex=s[2]-s[0],ez=s[3]-s[1],t=Math.max(0,Math.min(1,((x-s[0])*ex+(z-s[1])*ez)/(ex*ex+ez*ez||1))),dx=x-s[0]-ex*t,dz=z-s[1]-ez*t,d=Math.hypot(dx,dz);if(d<bd){bd=d;b=[dx,dz,d,r,s[6]]}}
  for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const m=K.get((X+a)*65536+Z+c);if(m)for(const i of m){const p=R[i],dx=x-p[0],dz=z-p[1],d=Math.hypot(dx,dz)-p[2];if(d<bd){bd=d;b=[dx,dz,Math.hypot(dx,dz),r+p[2],'poteau']}}}return b};
 // le pas traverse-t-il un mur ? (sécurité dans les passages étroits)
 const perce=(ax,az,bx,bz,y,sauf)=>{const l=G.get(Math.floor(bx/C)*65536+Math.floor(bz/C)),dx=bx-ax,dz=bz-az;if(l)for(const i of l){const s=S[i];if(s[5]<y+PAS||s[4]>y+TETE||s[6]===sauf)continue;const ex=s[2]-s[0],ez=s[3]-s[1],d=dx*ez-dz*ex;if(Math.abs(d)<1e-9)continue;const t=((s[0]-ax)*ez-(s[1]-az)*ex)/d,u=((s[0]-ax)*dz-(s[1]-az)*dx)/d;if(t>=0&&t<=1&&u>=0&&u<=1)return true}return false};
 // déplacement de (ox,oz) à (x,z) par petits pas, en glissant le long des obstacles
 const pousse=(x,z,ox,oz,y,r,sauf)=>{const n=Math.max(1,Math.ceil(Math.hypot(x-ox,z-oz)/(r*.7))),px=(x-ox)/n,pz=(z-oz)/n;if(n>60)return null;let X=ox,Z=oz,h=null;for(let i=0;i<n;i++){const X0=X,Z0=Z;X+=px;Z+=pz;for(let k=0;k<4;k++){const c=un(X,Z,y,r,sauf);if(!c)break;const d=c[2]||1e-4,nx=c[0]/d,nz=c[1]/d;X+=nx*(c[3]-c[2]+.002);Z+=nz*(c[3]-c[2]+.002);h={nx,nz,t:c[4]}}if(h&&perce(X0,Z0,X,Z,y,sauf)){X=X0;Z=Z0}}return h&&Object.assign(h,{x:X,z:Z})};
 const dans=(x,z,p)=>{let k=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])k=!k;return k};
 // une place libre au plus près d'un point
 const libre=(x,z,y,r=.4)=>{const ok=(X,Z)=>!un(X,Z,y(X,Z),r)&&!poly.some(p=>Math.abs(p[0][0]-X)<70&&Math.abs(p[0][1]-Z)<70&&dans(X,Z,p));for(let d=0;d<40;d+=.8)for(let i=0;i<(d?12:1);i++){const a=i*.5236+d,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(ok(X,Z))return[X,Z]}return[x,z]};
 // premier obstacle entre deux points à l'altitude y : fraction 0 à 1
 const vue=(x0,z0,x1,z1,y)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.35);for(let i=1;i<=n;i++){const t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,l=G.get(Math.floor(x/C)*65536+Math.floor(z/C));if(l)for(const j of l){const s=S[j];if(s[5]<y||s[4]>y||s[6]==='rail')continue;const ex=s[2]-s[0],ez=s[3]-s[1],u=Math.max(0,Math.min(1,((x-s[0])*ex+(z-s[1])*ez)/(ex*ex+ez*ez||1)));if(Math.hypot(x-s[0]-ex*u,z-s[1]-ez*u)<.22)return Math.max(0,(i-1.2)/n)}}return 1};
 return{tous:S,porte,sol,pousse,libre,vue,un,n:[S.length,SG.length,R.length]}}
