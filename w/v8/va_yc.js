// Valberg, secteur ouest (retouches yC) : 1940 et 2119 (résidence de 541), tour 531, abri 2219 et sa clôture, d'après les photos prises de la route.
// Repères : u depuis la gauche du mur vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,graine,rn}=outil;
export const R={};export const H=0;export const dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,fin}=X;
 const N='#5a3a2e',N2='#4a3029',E='#e2ddd2',TETE='#e8e3d8';
 const V2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)},toit=(M,u,e=.2)=>K.yR(...M.at(Math.max(.05,Math.min(M.L-.05,u)),-.1))-e-.42*Math.max(0,-u,u-M.L);
 const dalle=(M,O,u,w,k,y)=>{O.b(u,w,-.02,k,y-.2,y,CIMENT,'#cfc9bd');neige(M,u+.1,w-.2,k-.35,k-.1,y,.05)};
 // garde-corps : lames verticales espacées entre deux lisses
 const gc=(M,O,u,w,k,y,o={})=>{const h=o.h??1,b=O.b;b(u,w,k-.07,k,y+h-.07,y+h,BOIS,O.va(N,.1));b(u,w,k-.06,k-.01,y+.05,y+.13,BOIS,O.va(N,.1));const n=Math.max(1,Math.round(w/.17)),c=lin(N);for(let j=0;j<n;j++){const x=u+w*(j+.5)/n;V2(M.V(x-.045,y+.1,k-.035),M.V(x+.045,y+.1,k-.035),M.V(x+.045,y+h-.06,k-.035),M.V(x-.045,y+h-.06,k-.035),BOIS,sc(c,.8+.4*rn()))}};
 const joue=(M,O,x,k0,k1,y,h=1)=>O.b(x,.05,k0,k1,y-.05,y+h,BOIS,O.va(N,.1));
 const poteau=(M,O,u,k,y0)=>{for(const d of[-.12,.04])O.b(u+d,.08,k-.12,k,y0,toit(M,u,.3),BOIS,O.va(N2,.1))};
 const tete=(M,O,u,k=1.42)=>{const y=toit(M,u,.1);O.b(u-.1,.2,-.02,k,y-.4,y,CIMENT,TETE)};
 // travées : grande façade sous le pignon ; P = poteaux, L = niveaux, f0/f1 = bouts, k = avancée des balcons
 const loggias=(M,O,o)=>{const{b}=O,{P,L,k,sol}=o,u0=o.u0,u1=o.u1;
  // joues de maçonnerie qui portent les balcons
  for(const u of o.fins)b(u,.26,-.05,k+.12,sol,toit(M,u+.13,.22),CIMENT,E);
  for(const y of L){dalle(M,O,u0,u1-u0,k,y);gc(M,O,u0,u1-u0,k,y);
   for(const s of[0,1]){const x=s?P[P.length-1]:u0;b(x+.03,s?u1-x-.03:P[0]-x-.03,k-.03,k+.01,y-.05,y+1,BOIS,O.va(N,.1))} // panneaux pleins des deux bouts
   for(let i=1;i<P.length-1;i++){const x=P[i];b(x-.42,.4,k-.03,k+.01,y-.05,y+1,BOIS,O.va(N,.12));b(x-.03,.06,.1,k-.12,y,y+(i%2?1.9:1.05),BOIS,O.va(N,.12))}} // séparations entre logements
  for(const x of P)poteau(M,O,x,k+.02,L[0]-.2);
  // chevron clair sous la rive et têtes de pannes
  for(let i=0;i<P.length-1;i++){const a=P[i],c=P[i+1],r=o.r;const s=a<r&&c>r?[a,r,c]:[a,c];for(let j=0;j<s.length-1;j++)b(s[j],s[j+1]-s[j],k-.1,k+.02,toit(M,s[j],.5),toit(M,s[j],.24),BOIS,'#a79c8e',toit(M,s[j+1],.5),toit(M,s[j+1],.24))}
  for(const x of o.tetes??P)tete(M,O,x)};
 // logement du haut : garde-corps au nu du mur, poteau clair
 const attique=(M,O,u,w,y,r)=>{gc(M,O,u,w,.04,y,{h:.95});b_(O,u,w,y);for(const x of[r-1.55,r+1.4])O.b(x,.14,-.12,.03,y,toit(M,x,.25),BOIS,'#b9b1a3')},b_=(O,u,w,y)=>O.b(u-.05,w+.1,-.02,.05,y-.42,y,CIMENT,'#d3cdc1');
 // vitrage en biais sous le rampant
 const biais=(M,O,u,w,y)=>{const t0=toit(M,u,.75),t1=toit(M,u+w,.75);Q(M.V(u,y,.02),M.V(u+w,y,.02),M.V(u+w,t1,.02),M.V(u,t0,.02),METAL,lin('#2b3a46'));O.b(u-.05,w+.1,0,.05,y-.07,y,BOIS,N2);O.b(u-.05,w+.1,0,.05,t0-.02,t0+.06,BOIS,N2,t1-.02,t1+.06);for(const x of[u-.05,u+w-.03])O.b(x,.08,0,.05,y,toit(M,x+.04,.73),BOIS,N2)};
 // aile basse : balcon courant jusqu'au poteau, retour le long du pignon ; dir 1 = l'angle libre est à gauche
 const aile=(M,O,g,L,k)=>{const a=g.a,w=g.w;for(const y of L){dalle(M,O,a,w,k,y);gc(M,O,a,w,k,y)}joue(M,O,g.j,0,k,L[L.length-1]);if(g.po)for(const p of g.po)poteau(M,O,p,k+.02,L[0]-.2);for(const x of g.t)tete(M,O,x)};
return{
 // ------------------------------------------------ 1940
 yc_haut(){graine(1940);const F=[1679.2,1681.85,1684.5],A=1687.2,k=1.15;
  {const M=m(6),O=outils(K,M),r=6.95,W=M.L;loggias(M,O,{P:[.75,3.85,6.95,10.05,Math.min(13.1,W-.75)],L:F,k,sol:1675.9,u0:.26,u1:W-.26,fins:[0,W-.26],r});
   attique(M,O,4,5.9,A,r);biais(M,O,1.5,1.65,A-.35);biais(M,O,W-3.1,1.65,A-.35)}
  {const M=m(8),O=outils(K,M),p=M.L-2.85;aile(M,O,{a:-1.2,w:p+1.2,j:p-.05,po:[p,-1.1],t:[.4,p]},F.slice(0,2),1.3);
   // balcon bas jusqu'à la joue, fermé au bout par un panneau de bois
   dalle(M,O,p,M.L-p,1.3,F[0]);gc(M,O,p,1.5,1.3,F[0]);O.b(p+1.5,M.L-p-1.5,1.24,1.3,F[0]-.05,F[0]+1.75,BOIS,O.va('#6a4634',.1))}
  {const M=m(4),O=outils(K,M),p=2.85;aile(M,O,{a:p,w:M.L-p+1.1,j:p,po:[p,M.L+1],t:[p,M.L-.4]},F.slice(0,2),1.2)}
  {const M=m(9),O=outils(K,M);for(const y of F.slice(0,2)){dalle(M,O,M.L-6,6,1.45,y);gc(M,O,M.L-6,7.2,1.45,y);joue(M,O,M.L-6,0,1.45,y)}}
  {const M=m(2),O=outils(K,M);for(const y of F.slice(0,2)){dalle(M,O,1,7,1,y);gc(M,O,1,7,1,y);joue(M,O,1,0,1,y);joue(M,O,7.95,0,1,y)}for(const x of[1.1,4.2,7.9]){poteau(M,O,x,1.03,F[0]-.2);tete(M,O,x,1.05)}}},
 // ------------------------------------------------ 2119
 yc_bas(){graine(2119);const F=[1679.1,1681.75],k=1.15;
  {const M=m(4),O=outils(K,M),W=M.L,r=W/2;loggias(M,O,{P:[.75,r,W-.75],L:F,k,sol:1675.9,u0:.26,u1:W-.26,fins:[0,W-.26],r:99})}
  {const M=m(6),O=outils(K,M),p=M.L-2.6;aile(M,O,{a:-.3,w:p+.3,j:p-.05,po:[p],t:[.5,p]},F,1.05)}
  {const M=m(2),O=outils(K,M),p=2.6;aile(M,O,{a:p,w:M.L-p+.3,j:p,po:[p],t:[p,M.L-.5]},[F[0]],1.05)}},
 // ------------------------------------------------ 531 : tour à balcons d'angle, avant-corps d'ardoise entre les balcons, grande dalle de toit
 // côtés 0, 1 et 2 : 3 et 0 lus sur photo et vue aérienne ; 1 et 2 par symétrie, non vus
 yc_tour(){graine(531);const CR='#dfd9c9',AR='#262c3c',BL='#e9e6dd',TOP=1697.02,k=1.45,F=[1694.5,1691.7,1688.9,1686.1,1683.3,1680.5,1677.7];
  const S=[{B:[[-1.45,4.3],[8.4,16.1],[18.6,99]],P:[[4.3,8.4,[4.75,6.95]],[16.1,18.6,[16.85]]],n:6},{B:[[-1.45,4.05],[10.3,99]],P:[[4.05,10.3,[5.2,8.15]]],n:6},{B:[[-1.45,6.5],[9,16.7],[20.8,99]],P:[[6.5,9,[7.25]],[16.7,20.8,[17.15,19.35]]],n:5},{B:[[-1.45,3.9],[10.15,99]],P:[[3.9,10.15,[5.25,8.05]]],n:6}];
  S.forEach((s,i)=>{const M=m(i),O=outils(K,M),b=O.b,L=M.L,sol=Math.min(K.hAt(...M.at(0,1)),K.hAt(...M.at(L/2,1)),K.hAt(...M.at(L,1)))-.4,bas=y=>Math.max(...[.1,.5,.9].map(t=>K.hAt(...M.at(L*t,1.2))))<y+.05;
   b(-1.5,L+3,1.5,1.55,TOP-.03,1697.42,CIMENT,'#d5cbb8');Q(M.V(-1.5,TOP,0),M.V(L+1.5,TOP,0),M.V(L+1.5,TOP,1.52),M.V(-1.5,TOP,1.52),CIMENT,lin('#cfc8b8'));
   for(const[u,v,W]of s.P){b(u,v-u,-.02,1,sol,TOP,CIMENT,O.va(AR,.03));
    F.forEach((y,j)=>{if(!bas(y+.3))return;for(const x of W){const w=1,h=1.15,a=y+.95;b(x-.1,w+.2,1,1.09,a-.12,a-.06,CIMENT,BL);b(x-.07,w+.14,1,1.05,a-.07,a+h+.07,METAL,BL);if((x*7+j*5+i*3|0)%3){b(x,w,1.03,1.085,a,a+h,METAL,O.va('#dcd9cf',.05));continue}b(x,w,1.03,1.062,a,a+h,METAL,'#39434c');b(x+w/2-.03,.06,1.05,1.075,a,a+h,METAL,BL)}})}
   for(const[p,q0]of s.B){const q=Math.min(q0,L+1.45),bout=q0>90,g=p<0;
    F.forEach((y,j)=>{if(j>s.n-1&&!bas(y)||!bas(y))return;const a=g?0:p;b(a,q-a,-.02,k,y-.2,y,CIMENT,CR);neige(M,a+.1,q-a-.2,k-.35,k-.08,y,.05);
     // barreaux blancs, main courante sombre
     b(p,q-p,k-.07,k-.01,y+.98,y+1.03,METAL,'#3b3734');b(p,q-p,k-.055,k-.025,y+.08,y+.12,METAL,BL);
     const n=Math.round((q-p)/.14),c=lin(BL);fin(()=>{for(let t=0;t<n;t++){const x=p+(q-p)*(t+.5)/n;V2(M.V(x-.014,y+.12,k-.04),M.V(x+.014,y+.12,k-.04),M.V(x+.014,y+.98,k-.04),M.V(x-.014,y+.98,k-.04),METAL,c)}});
     // écrans sombres contre les avant-corps
     if(!g)b(p,.05,1,k,y,y+1.9,METAL,'#4a4640');if(!bout)b(q-.05,.05,1,k,y,y+1.9,METAL,'#4a4640')})}});
  // toit : local technique et murets
  {const M=m(3),O=outils(K,M),T=1697.38,e=1.5,mu=(u,w,k0,k1)=>O.b(u-e,w,k0+e,k1+e,T-.05,T+.9,CIMENT,'#d8cfbc');mu(4.2,7.1,-7.15,-6.65);mu(4.2,.5,-18,-7.15);mu(4.2,7.1,-18.5,-18)}},
 // ------------------------------------------------ 2219 : moitié ouverte de l'abri, à l'est (la moitié ouest est le mur ordinaire, mis en retrait)
 yc_abri(){graine(22190);const g=1670.42,C='#5a4636',P0='#5f5348',q=[[-1885.86,-1271.21],[-1880.78,-1268.01],[-1885.09,-1261.18],[-1890.17,-1264.38]],d=[-.5337,.8457],o=[-.8463,-.5327];
  // repère : s du nord au sud le long du bord est, e vers l'ouest
  const A=(s,e)=>[q[1][0]+d[0]*s+o[0]*e,q[1][1]+d[1]*s+o[1]*e],M={L:8.07,D:[-d[0],-d[1]],o:[-o[0],-o[1]],r:()=>{},at:(u,k)=>A(8.07-u,-k),V:(u,y,k)=>{const c=A(8.07-u,-k);return[c[0],y,c[1]]}},O=outils(K,M),t=(e,x=.12)=>(e<3.19?1673.24+.19*e:1673.85-.2*(e-3.19))-x,b=O.b;
  for(const u of[.3,2.75,5.3,7.77]){b(u-.08,.16,-.33,-.17,g-.3,t(.25,.3),BOIS,O.va(C,.12));const[x,z]=M.at(u,-.25);X.choc({at:(a,c)=>[a,c]},[[x-.1,z],[x+.1,z]],g-.2,g+2.4)}
  b(.1,7.87,-.34,-.16,t(.25,.31),t(.25,.12),BOIS,O.va(C,.1));
  // entraits et chevrons sous la tôle
  for(const u of[.25,2.75,5.3,7.8])for(let j=0;j<4;j++){const e0=.1+j*.8,e1=e0+.8,a=(e,x)=>M.V(u-.06,t(e,x),-e),c=(e,x)=>M.V(u+.06,t(e,x),-e),k=lin(C);V2(a(e0,.3),a(e1,.3),a(e1,.12),a(e0,.12),BOIS,k);V2(c(e0,.3),c(e1,.3),c(e1,.12),c(e0,.12),BOIS,k);V2(a(e0,.3),a(e1,.3),c(e1,.3),c(e0,.3),BOIS,k)}
  // fond de planches au nord
  for(let j=0;j<13;j++){const y=g-.1+j*.21;for(let i=0;i<3;i++){const e=.17+i,f=e+1,h=Math.min(y+.2,t(e,.14));if(h>y)V2(M.V(7.8,y,-e),M.V(7.8,y,-f),M.V(7.8,h,-f),M.V(7.8,h,-e),BOIS,sc(lin(P0),.8+.4*rn()))}}
  {const a=A(.27,.1),c=A(.27,3.2);X.choc({at:(x,z)=>[x,z]},[a,c],g-.3,g+2.4)}
  // petite affiche blanche, sans texte, sur le côté de la route
  {const N=m(3),Z=outils(K,N);Z.b(N.L*.5,.35,.02,.035,g+1.05,g+1.55,METAL,'#d9dad6')}
  // haut du talus : poteaux verts à jambes de force ; le grillage ne tient plus que vers le sud
  {const G='#2f6b4a',p=[[-1896.6,-1277.5],[-1895.2,-1273.2],[-1893.9,-1268.8],[-1893.4,-1265.2],[-1894.2,-1262],[-1896.6,-1260.2],[-1898.9,-1258.6]],y=p.map(c=>K.hAt(...c)),tb=X.tube;
   p.forEach((c,i)=>{const h=y[i],z=[c[0],c[1]];tb([[c[0],h-.3,c[1]],[c[0],h+1.5,c[1]]],.03,G,0,6);if([0,2,4].includes(i))for(const s of[-1,1]){const n=p[i+s];if(!n)continue;const l=Math.hypot(n[0]-c[0],n[1]-c[1]),x=c[0]+(n[0]-c[0])/l*.8,v=c[1]+(n[1]-c[1])/l*.8;tb([[c[0],h+.95,c[1]],[x,K.hAt(x,v)-.05,v]],.018,G,0,5)}});
   fin(()=>{for(let i=4;i<p.length;i++){const a=p[i-1],c=p[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]),V=(s,h)=>{const f=s/l;return[a[0]+(c[0]-a[0])*f,y[i-1]+(y[i]-y[i-1])*f+h,a[1]+(c[1]-a[1])*f]};for(const h of[.06,.72,1.4])tb([V(0,h),V(l,h)],.006,G,0,3);for(let w=-1.35;w<l;w+=.2)for(const s of[0,1]){const x0=Math.max(0,w),x1=Math.min(l,w+1.35);if(x1-x0<.05)continue;const f=x=>s?1.4-(x-w):.05+(x-w);tb([V(x0,f(x0)),V(x1,f(x1))],.0035,G,0,3)}}});
   for(let i=4;i<p.length;i++)X.choc({at:(x,z)=>[x,z]},[p[i-1],p[i]],Math.min(y[i],y[i-1])-.3,Math.max(y[i],y[i-1])+1.4)}}
}};
