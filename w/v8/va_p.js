// Valberg, route du Lagas, rue des Mélèzes, rue des Prés, place du Lagas : 1173, 1163, 963, 956, 1177, 1293, 984, 2181, 1211, 1188, 1150 et 2169, 1169, 955, 1309, 2174, 962.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,PT=9,HP=2,ZINC='#8b8f90';
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const ouvre=(O,h,l,c,o={})=>{const y=h.y-.02,H=h.h+.04;if(o.g!==0)O.volet(h.u-l-.02,l,y,H,.045,c,{p:.13,pent:1});if(o.d!==0)O.volet(h.u+h.w+.02,l,y,H,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,c,o);
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,METAL,c)})};
 const auvents=(O,us,y,c,D=.55)=>fin(()=>{for(const u of us)O.b(u-.07,.14,-.02,D,y(u)-.32,y(u)-.14,BOIS,O.va(c,.1))}); // bouts de pannes sous l'avant-toit
 const cadreb=(O,h,c,e=.09)=>{O.b(h.u-e,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u+h.w,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u-e,h.w+2*e,-.02,.03,h.y+h.h,h.y+h.h+e,BOIS,c)};
 const garde=(M,O,u,w,k,y,h,c,o={})=>{const e=o.e??.05,p=o.p??.15,l=o.l??.1,{b}=O;b(u,w,k-.07,k+.03,y+h-.06,y+h,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+.08,y+.15,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+h-.2,y+h-.13,BOIS,O.va(c,.1));for(const x of o.po??[])b(x-.05,.1,k-.07,k+.03,y-.02,y+h,BOIS,o.cp??c);
  fin(()=>{for(let x=u+p/2;x<u+w-l/2;x+=p)b(x-l/2,l,k,k+.025,y+.02,y+h-.07,BOIS,O.va(c,.25))});
  if(o.ret)for(const[x,s]of[[u,-1],[u+w,1]].filter((_,i)=>o.ret===1||o.ret===2+i)){b(x-.03,.06,o.k0??0,k,y+h-.06,y+h,BOIS,O.va(c,.1));b(x-.03,.06,o.k0??0,k,y+.08,y+.15,BOIS,O.va(c,.1));fin(()=>{for(let q=(o.k0??0)+p/2;q<k-l/2;q+=p)b(s<0?x-.025:x,.025,q-l/2,q+l/2,y+.02,y+h-.07,BOIS,O.va(c,.25))})}};
 const planche=(O,h,c,o={})=>{const n=o.v??1,w=h.w/n;for(let i=0;i<n;i++){O.ais(h.u+.01+i*w,w-.02,h.y+.02,h.h-.03,o.k??-.06,c,o.p??.14);for(const f of o.bar??[.15,.8])O.b(h.u+.04+i*w,w-.08,(o.k??-.06),(o.k??-.06)+.025,h.y+h.h*f-.05,h.y+h.h*f+.05,BOIS,O.va(c,.1))}};
 const bardage=(M,O,u0,u1,y0,t,c,o={})=>{const p=o.p??.16,k=o.k??.03;for(let u=u0;u<u1-.02;u+=p){const w=Math.min(p-.004,u1-u),a=t(u),b=t(u+w),l=typeof y0==='function'?y0(u+w/2):y0,q=O.va(c,.22);if(Math.min(a,b)<l+.02)continue;Q(M.V(u,l,k),M.V(u+w,l,k),M.V(u+w,b,k),M.V(u,a,k),BOIS,q);fin(()=>{Q(M.V(u,l,0),M.V(u+w,l,0),M.V(u+w,l,k),M.V(u,l,k),BOIS,sc(q,.6))})}};
 const volee=(M,O,u0,u1,y0,y1,k0,k1,c,o={})=>{const n=Math.max(2,Math.round(Math.abs(y1-y0)/.172)),s=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+s*i,y=y0+(y1-y0)*(i+1)/n,u=Math.min(a,a+s),w=Math.abs(s);O.b(u,w,k0,k1,o.so!=null?Math.min(o.so,y-.3):y-.36,y,o.m??CIMENT,O.va(c,.08));pas(M,u,w,k0,k1,y);neige(M,u+.02,w-.04,k0+.04,k1-.04,y,.04)}};
 const muret=(M,p,y0,ep,l,c,co)=>{const kc=lin(c),W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const e=ep/2,b=s=>typeof y0==='function'?y0(s):y0,h=s=>li(p.map((q,i)=>[S[i],q[2]]),s),n=Math.max(1,Math.ceil(W.L/1.2)),T=[...new Set([...S,...[...Array(n+1)].map((_,i)=>W.L*i/n)])].sort((a,b)=>a-b).filter((v,i,t)=>!i||v-t[i-1]>.01);
  for(let i=1;i<T.length;i++){const s=T[i-1]+1e-4,t=T[i]-1e-4,f=(a,z,w,k)=>Q(W.V(a,b(a),w),W.V(z,b(z),w),W.V(z,h(z),w),W.V(a,h(a),w),l,k);f(s,t,e,kc);f(t,s,-e,kc);const x=e+(co?.05:0),d=co?.07:0;Q(W.V(s,h(s)+d,x),W.V(t,h(t)+d,x),W.V(t,h(t)+d,-x),W.V(s,h(s)+d,-x),co?CIMENT:l,co?lin(co):kc);if(co)for(const g of[1,-1]){const a=g>0?s:t,z=g>0?t:s;Q(W.V(a,h(a),g*x),W.V(z,h(z),g*x),W.V(z,h(z)+d,g*x),W.V(a,h(a)+d,g*x),CIMENT,lin(co))}}
  for(const[s,g]of[[1e-4,-1],[W.L-1e-4,1]])Q(W.V(s,b(s),g*e),W.V(s,b(s),-g*e),W.V(s,h(s),-g*e),W.V(s,h(s),g*e),l,kc);X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...T.map(b)),Math.max(...p.map(q=>q[2])));return{W,h,b,e}};
 const rampeBois=(M,O,p,h,c)=>{const q=p.map(([u,k,y])=>M.V(u,y+h,k));for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],l=Math.hypot(b[0]-a[0],b[2]-a[2])||1,x=[(b[2]-a[2])/l*.035,(a[0]-b[0])/l*.035],k=lin(c),v=(t,s,d)=>[t[0]+x[0]*s,t[1]+d,t[2]+x[1]*s];T2(v(a,1,0),v(b,1,0),v(b,1,-.12),v(a,1,-.12),BOIS,k);T2(v(a,-1,0),v(b,-1,0),v(b,-1,-.12),v(a,-1,-.12),BOIS,k);T2(v(a,1,0),v(b,1,0),v(b,-1,0),v(a,-1,0),BOIS,k)}for(const[u,k,y]of p)O.b(u-.05,.1,k-.05,k+.05,y-.3,y+h-.04,BOIS,c)};
 const console_=(M,O,u,y,c,D=.62,dy=1.15,w=.07)=>{const P=[[.03,-dy],[.1,-dy*.62],[.28,-dy*.27],[D,-.06]],k=lin(c),e=.13;for(let i=1;i<P.length;i++){const[a,f]=P[i-1],[b,g]=P[i];for(const s of[-1,1]){const x=u+s*w,q=[M.V(x,y+f,a),M.V(x,y+g,b),M.V(x,y+g-e*.2,b+e),M.V(x,y+f-e*.2,a+e)];T2(...q,BOIS,sc(k,.9))}Q(M.V(u-w,y+f-e*.2,a+e),M.V(u+w,y+f-e*.2,a+e),M.V(u+w,y+g-e*.2,b+e),M.V(u-w,y+g-e*.2,b+e),BOIS,k)}O.b(u-w-.01,2*w+.02,0,D+.12,y-.06,y+.12,BOIS,O.va(c,.1))};
 const lisses=(M,O,p,y,ys,c,cm,o={})=>{const W=chemin(M,p),q=(a,b,v,h)=>{const k=O.va(c,.2);T2(W.V(a,y+v,.02),W.V(b,y+v,.02),W.V(b,y+v+h,.02),W.V(a,y+v+h,.02),BOIS,k)};for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(const v of ys){q(s+1e-3,s+l-1e-3,v,o.h??.1)}const n=Math.max(1,Math.round(l/(o.pas??1.7)));for(let j=0;j<=n;j++){const a=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y,-.02);tube([[a[0],y-.08,a[2]],[a[0],y+(o.H??1.04),a[2]]],.022,cm,0,5)}s+=l}}; // ------- aides propres à ce fichier
 const toitA=(M,k=.3,e=.2)=>u=>K.yR(...M.at(Math.min(Math.max(u,.05),M.L-.05),k))-e;
 // garde-corps à barreaux de métal, le long d'une ligne [u,k] ; barreaux plats
 const barres=(M,p,y,h,c,o={})=>{const W=chemin(M,p),r=o.r??.022,P=o.pas??.13,k=lin(c),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const v=(s,q)=>W.V(Math.min(W.L-1e-3,Math.max(1e-3,s)),q);
  for(const q of[y+h,y+.1])for(let i=1;i<S.length;i++)tube([v(S[i-1]+1e-3,q),v(S[i]-1e-3,q)],r,c,0,4);
  for(const s of S)tube([v(s,y-.05),v(s,y+h)],r,c,0,4);
  fin(()=>{for(let i=1;i<S.length;i++){const n=Math.max(1,Math.round((S[i]-S[i-1])/P));for(let j=1;j<n;j++){const s=S[i-1]+(S[i]-S[i-1])*j/n;T2(v(s-.009,y+.1),v(s+.009,y+.1),v(s+.009,y+h),v(s-.009,y+h),METAL,k)}}})};
 // balcon de bois : plancher, garde-corps, abouts de poutres, jambes de force
 const balcon=(M,O,u,w,k,y,h,c,o={})=>{O.b(u,w,0,k,y-.13,y,BOIS,O.va(o.cd??c,.08));garde(M,O,u,w,k-.03,y,h,c,{ret:1,...o});for(const x of o.co??[]){if(o.j===0)O.b(x-.07,.14,0,k-.1,y-.3,y-.13,BOIS,O.va(c,.1));else console_(M,O,x,y-.19,o.cj??c,k-.18,o.dy??.8,.055)}pas(M,u,w,0,k,y);neige(M,u+.05,w-.1,.05,k-.08,y,.04)};
 const consoles=(M,O,us,c,o={})=>{for(const u of us){const t=K.yR(...M.at(Math.min(Math.max(u,.05),M.L-.05),.25))-.34;console_(M,O,u,t,c,o.D??.5,o.dy??.8,o.w??.07)}};
 const pannes=(M,O,us,c,D=.5)=>auvents(O,us,toitA(M,.25,.04),c,D);
 // lambrequin ou planche de rive posée sous l'avant-toit
 const poteau=(M,u,k,y0,y1,c,r=.07)=>M.b(u-r,2*r,k-r,k+r,y0,y1,BOIS,c);
 const sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // clôture de rondins au sol : points [x,z] du monde
 const mo=repere([0,0],[1,0]);
 const segs=(p,f)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),E=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]);f(E,outils(K,E),l,i)}};
 // deux lisses de rondins sur poteaux, qui suivent le sol
 const lices=(p,c)=>segs(p,(E,O,l,i)=>{const n=Math.max(1,Math.round(l/2.3)),g=u=>sol(E,u,0);for(let j=0;j<n+(i===p.length-1);j++){const u=l*j/n,y=g(u);tube([E.V(u,y-.4),E.V(u,y+1.12)],.075,c,0,6)}for(let j=0;j<n;j++){const a=l*j/n,b=l*(j+1)/n;for(const h of[.45,.95])tube([E.V(a+.01,g(a)+h,.06),E.V(b-.01,g(b)+h,.06)],.05,c,0,5)}X.choc(E,[[0,0],[l,0]],Math.min(g(0),g(l))-.2,Math.max(g(0),g(l))+1.05)});
return{
 // ------------------------------------------------ 1173 : grande résidence blanche, trois étages de balcons
 vp_lagas(){graine(1173);const BL='#e9e7e0',OC='#cfa860',MR='#6b2f1c',Ys=[1686.1,1688.8,1691.55];
  const dalle=(M,u,w,k,y,c=OC)=>{M.b(u,w,0,k,y-.2,y,CREPI,c);pas(M,u,w,0,k,y);neige(M,u+.05,w-.1,.06,k-.08,y,.05)},clois=(M,u,k,y,h=2.45)=>M.b(u-.03,.06,.02,k,y,y+h,CREPI,'#e4e1d8');
  // sud : balcons sur toute la largeur, cinq poteaux d'acier blanc
  {const M=m(6),L=M.L,k=1.65,po=[-1.35,3.7,8.4,13,L-.25];Ys.forEach((y,i)=>{dalle(M,-1.5,L+1.45,k,y);barres(M,[[L-.08,.05],[L-.08,k-.06],[-1.44,k-.06],[-1.44,-1.3]],y,1.0,BL,{pas:.14});for(const u of po.slice(1,4))clois(M,u+.12,k-.12,y,i==2?2.2:2.48)});
   for(const u of po){const g=sol(M,u,k+.05);tube([M.V(u,g-.3,k+.04),M.V(u,K.yR(...M.at(Math.min(L-.1,Math.max(.1,u)),1.6))-.25,k+.04)],.07,BL,0,8)}
   fin(()=>{for(const u of[4.32,6.72,9.2,11.7,14.1])M.b(u-.02,.12,0,.05,1683.3,1685.85,CREPI,OC)})}
  // ouest : balcons du pignon gauche et balcons d'angle à droite
  {const M=m(7),L=M.L;Ys.forEach((y,i)=>{const a=y-.05;dalle(M,-1.3,7.35,1.45,a);barres(M,[[6.0,1.4],[-1.24,1.4],[-1.24,.05]],a,1.0,BL,{pas:.14});M.b(5.95,.12,.02,1.45,a,a+1.05,CREPI,OC);clois(M,3.35,1.3,a);
    M.b(8.1,L-8.1+.1,0,1.45,a-.2,a,CREPI,OC);pas(M,8.1,L-8,0,1.45,a);barres(M,[[8.16,.05],[8.16,1.4],[L+.1,1.4]],a,1.0,BL,{pas:.14})});
   for(const u of[-1.2,6.0,8.15]){const g=sol(M,u,1.4);tube([M.V(u,g-.3,1.42),M.V(u,1694.3,1.42)],.06,BL,0,8)}}
  // est : loggias à garde-corps pleins, puis balcons filants
  const file=(M,u0,u1,ys,k,n,wo)=>{for(const y of ys){dalle(M,u0,u1-u0,k,y,'#d9cfb8');barres(M,[[u0+.05,.05],[u0+.05,k-.05],[u1-.05,k-.05],[u1-.05,.05]],y,1.0,wo??BL,{pas:.17});for(let i=1;i<n;i++)clois(M,u0+(u1-u0)*i/n,k-.1,y,2.3)}for(let i=0;i<=n;i++){const u=Math.min(u1-.1,Math.max(u0+.1,u0+(u1-u0)*i/n));tube([M.V(u,sol(M,u,k)-.3,k),M.V(u,Math.min(1694.6,K.yR(...M.at(Math.min(M.L-.1,Math.max(.1,u)),.4))-.2),k)],.06,BL,0,6)}};
  {const M=m(5),y=[1686.35,1689.05,1691.85];for(const h of y){dalle(M,9.5,4.5,1.0,h);M.b(9.5,4.5,.92,1.0,h,h+1.0,CREPI,OC);for(const u of[9.5,13.92])M.b(u,.08,0,.92,h,h+1.0,CREPI,OC)}}
  {const Y=[1685.75,1688.3,1690.85];file(m(1),.3,29.8,Y,1.15,8);file(m(3),.3,m(3).L-.3,Y,1.15,8)}
  for(const i of[6,7]){const M=m(i),O=outils(K,M);O.b(-.6,M.L+.8,-.02,.06,1694.25,1694.4,BOIS,MR)}},
 // ------------------------------------------------ 1163 : bandeau de planches, bouts de poutres clairs, garde-corps de fer
 vp_mono(){graine(1163);const M=m(2),O=outils(K,M),L=M.L,g=1685.72;O.b(0,L,0,.06,g+7.03,g+7.14,BOIS,'#2c1f19');
  fin(()=>{for(const u of[1.2,5.7,10.3,14.9,19.6])O.b(u-.09,.18,-.02,.6,toitA(M,.3,.36)(u),toitA(M,.3,.12)(u),BOIS,O.va('#b59a74',.1))});
  barres(M,[[13.2,.9],[19,.9]],Math.max(sol(M,14,.9),sol(M,18.8,.9))+.05,.95,'#3a3633');M.b(15.65,3.5,0,.05,1689.1,1689.25,BOIS,'#3a2a22');fin(()=>{for(let i=1;i<3;i++)O.b(15.8+3.2*i/3-.04,.08,-.06,.03,1686.72,1689.02,BOIS,'#3a2a22')});
  {const N=m(1),P=outils(K,N),y=N.L>9?1688.2:1688;balcon(N,P,7.6,3.9,1.05,y,1.0,'#6a4a34',{p:.17,co:[7.9,9.5,11.2]})}},
 // ------------------------------------------------ 963 : véranda de bois, passerelle d'entrée
 vp_veranda(){graine(963);const M=m(2),O=outils(K,M),g=1684.25,B='#4a2018';
  O.b(0,M.L,0,.07,g+2.2,g+2.33,BOIS,'#5a2c20');for(const u of[.05,1.48,3.08,4.68,6.68,9.02,11.25])O.b(u,.13,0,.05,g+2.33,g+3.55,BOIS,O.va(B,.1));O.b(0,M.L,0,.06,g+3.5,g+3.62,BOIS,O.va(B,.1));
  // petit auvent de la porte
  {const y=g+3.62,k=lin('#a89f90');T2(M.V(3.0,y,.62),M.V(4.8,y,.62),M.V(4.8,y+.28,.03),M.V(3.0,y+.28,.03),METAL,k);O.b(3.0,1.8,.56,.63,y-.08,y+.01,BOIS,B)}
  // seuil au niveau du sol de la véranda
  {const a=sol(M,3.9,1.2),z=g+1.08;if(z-a>.12)volee(M,O,2.7,3.2,a,z,.1,1.2,'#8a7a68',{m:BOIS});O.b(3.2,1.45,.05,1.2,z-.14,z,BOIS,'#8a7a68');pas(M,3.2,1.45,.05,1.2,z)}
  // passerelle de bois au bout droit
  {const a=Math.max(sol(M,10.9,.2),sol(M,10.9,2.4))+.12;for(let i=0;i<17;i++)O.b(9.85,2.1,.1+i*.15,.235+i*.15,a-.06,a,BOIS,O.va('#8a7a68',.15));pas(M,9.85,2.1,.1,2.65,a);for(const u of[9.9,11.9])rampeBois(M,O,[[u,.2,a],[u,1.4,a],[u,2.6,a]],.95,'#6a4a38')}
  pannes(M,O,[.2,2.4,4.6,6.8,9,11.2],B,.5);const N=m(3),P=outils(K,N);pannes(N,P,[.3,N.L/2,N.L-.3],B,.5)},
 // ------------------------------------------------ 956 : grange de pierre
 vp_grange(){graine(956);const M=m(0),O=outils(K,M),b=O.b,g=1683.9,B='#5f3626',y0=Math.max(g+.1,sol(M,11,.3));
  b(9.55,3.25,-.02,.05,g+2.86,g+3.04,BOIS,'#4a3226');planche(O,{u:9.85,w:2.7,y:y0,h:g+2.85-y0},B,{v:2,k:.02,p:.17});for(const u of[9.7,12.55])b(u,.14,0,.09,y0-.05,g+2.86,BOIS,O.va('#4a3226',.1));
  for(const h of[{u:2.2,w:.8,y:g+2.2,h:1.5},{u:6.3,w:.9,y:g+2.2,h:1.5}]){planche(O,h,'#6a4a34',{k:.02,p:.15});cadreb(O,h,'#4a3226',.1)}
  const N=m(1),P=outils(K,N),t=toitA(N,.02,.12);bardage(N,P,.05,N.L-.05,1687.45,t,'#4a372b',{p:.2});P.b(0,N.L,0,.1,1687.3,1687.46,BOIS,'#3f2f25');pannes(N,P,[.25,N.L*.5,N.L-.25],'#4a372b',.55);descente(N,.12,1681.7,1687.2,ZINC,.08);
  pannes(M,O,[.3,3.2,6.2,9.2],'#4a372b',.5)},
 // ------------------------------------------------ 1177 : palier et escalier de fer, menuiseries turquoise
 vp_turquoise(){graine(1177);const M=m(1),O=outils(K,M),g=1679.48,F='#8d9496',y=g+4.45,k=1.05,a=sol(M,2.0,.6);
  M.b(4.45,1.75,.02,k,y-.09,y,METAL,F);pas(M,4.45,1.75,0,k,y);neige(M,4.5,1.6,.05,k-.05,y,.04);
  const y1=a+.05;{const n=Math.round((y-y1)/.18);for(let i=0;i<n;i++){const u=4.45-(i+1)*.27,v=y-(i+1)*(y-y1)/n;M.b(u,.29,.1,k-.05,v-.04,v,METAL,F);pas(M,u,.29,.1,k-.05,v)}
   const u1=4.45-n*.27;for(const e of[.1,k-.05])T2(M.V(u1,y1-.2,e),M.V(4.45,y-.25,e),M.V(4.45,y-.02,e),M.V(u1,y1+.03,e),METAL,lin(F));tube([M.V(u1,y1+.95,k-.05),M.V(4.45,y+.95,k-.05)],.02,F,0,5);fin(()=>{for(let i=0;i<=n;i++){const q=4.45-i*.27,v=y-i*(y-y1)/n;tube([M.V(q,v-.05,k-.05),M.V(q,v+.95,k-.05)],.012,F,0,4)}})}
  barres(M,[[4.5,k-.03],[6.15,k-.03],[6.15,.05]],y,.98,F,{pas:.12});for(const u of[4.55,6.1])tube([M.V(u,sol(M,u,k)-.2,k-.06),M.V(u,y,k-.06)],.035,F,0,6);
  // cheminée en pilastre, aération ronde
  {const t=K.yR(...M.at(4.45,-.05));M.b(4.15,.5,0,.22,Math.max(sol(M,4.4,.2),1679.6),t+.1,CREPI,'#c6bca0')}fin(()=>M.b(5.45,.24,0,.03,g+7.1,g+7.34,METAL,'#8a8478'));
  // garde-corps de la terrasse devant les portes basses
  {const q=sol(M,8.1,.6);if(q<g+2.6){M.b(7.3,1.75,.02,1.1,g+2.25,g+2.42,CIMENT,'#b5afa2');pas(M,7.3,1.75,0,1.1,g+2.42)}lisses(M,O,[[6.6,1.15],[M.L+.1,1.15]],Math.max(g+2.42,q),[.35,.7,1.0],'#7a5a40','#6a6a68',{h:.09,pas:1.2})}
  const N=m(0),P=outils(K,N);P.b(6.2,1.2,0,.03,1682.1,1684.0,BOIS,'#8d8578');planche(P,{u:6.3,w:1,y:1682.95,h:.95},'#7a3f30',{k:.04});P.b(6.32,.96,.03,.05,1682.16,1682.93,BOIS,'#9a938a')},
 // ------------------------------------------------ 1293 : porche à l'est, panneaux à l'ouest, grand avant-toit
 vp_miel(){graine(1293);const B='#7a4a2c',M=m(3),O=outils(K,M),g=1683.25,L=M.L,y=Math.max(g+3.5,sol(M,5,.8)+.05);
  O.b(1.9,L-1.9,.02,1.6,y-.16,y,BOIS,'#8a765f');pas(M,1.9,L-1.9,0,1.6,y);neige(M,2,L-2.1,.1,1.5,y,.04);poteau(M,2.3,1.45,y,1689.75,B);poteau(M,L-.2,1.45,y,1689.75,B);O.b(1.9,L-1.8,1.36,1.54,1689.6,1689.78,BOIS,O.va(B,.1));
  {const k=lin('#a9aaa8');T2(M.V(1.7,1689.72,1.75),M.V(L+.2,1689.72,1.75),M.V(L+.2,1690.05,.3),M.V(1.7,1690.05,.3),METAL,k)}
  // terrasse fermée de vieilles planches, du côté bas
  fin(()=>{for(let u=1.95;u<4.3;u+=.17)O.b(u,.155,1.56,1.585,y-.1,y+.85+.05*rn(),BOIS,O.va('#8a7a6a',.25))});O.b(1.95,2.4,1.585,1.62,y+.6,y+.7,BOIS,'#6a5a4a');for(const u of[2,4.2]){const a=sol(M,u,1.5);if(a<y-.3)poteau(M,u,1.5,a-.2,y,B,.06)}
  descente(M,L-.12,sol(M,L-.1,.1),1689.8,'#dedbd2',.06);
  const N=m(5),P=outils(K,N),h=1683.73;for(const u of[3.45,4.7,6.55,8.1,9.5])P.b(u,.14,0,.07,h+3.35,1689.75,BOIS,O.va('#8a633e',.12));P.b(3.45,6.2,0,.08,h+3.25,h+3.4,BOIS,'#7a5636');
  const E=m(0),W=outils(K,E);pannes(E,W,[.3,3.4,6.9,10.4,E.L-.3],'#4e3626',.58)},
 // ------------------------------------------------ 984 et 2181 : la ferme
 vp_ferme_a(){graine(984);const M=m(0),O=outils(K,M),g=1681.76;for(const[u,w,y,h]of[[3.7,1.1,2.8,.85],[6.2,.9,2.9,.8]])O.b(u-.06,w+.12,0,.06,g+y-.08,g+y,CIMENT,'#a89f92');
  // petit escalier de bois au bout gauche
  {const a=sol(M,2.4,.6);volee(M,O,2.4,.7,a,a+1.05,.1,.95,'#7a6350',{m:BOIS});O.b(-.3,1,.1,.95,a+.93,a+1.05,BOIS,'#7a6350');pas(M,-.3,1,.1,.95,a+1.05);rampeBois(M,O,[[2.35,.92,a+.1],[.7,.92,a+1.05],[-.25,.92,a+1.05]],.92,'#6e5542')}},
 vp_ferme_b(){graine(2181);const M=m(0),O=outils(K,M),g=1682.36;fin(()=>{for(const[u,w]of[[.4,1],[3.1,1]])O.b(u-.05,w+.1,0,.06,g+1.72,g+1.8,CIMENT,'#b3a294')});
  {const h={u:10.4,w:.9,y:g+.15,h:2};cadreb(O,h,'#5a3a26',.08);planche(O,h,'#6a4028',{k:.012,p:.15})}cadreb(O,{u:4.9,w:.8,y:g+.2,h:2.1},'#5a3a26',.08);
  O.b(0,M.L,.4,.52,1686.02,1686.12,METAL,'#8a9088');descente(M,M.L-.15,g+.1,1686,'#9a9d98');
  const N=m(3),P=outils(K,N),t=toitA(N,.02,.12);P.b(0,N.L,0,.07,1683.05,1683.2,BOIS,'#5a4430');pannes(N,P,[.3,N.L/2,N.L-.3],'#5a4430',.55);for(const u of[.3,N.L-.3])console_(N,P,u,t(u)-.2,'#5a4430',.5,.8);
  {const q=1683.35;balcon(N,P,N.L-2.3,2.3,.6,q,.95,'#7a6048',{p:.2,co:[N.L-2.1,N.L-.2],dy:.6})}},
 // ------------------------------------------------ 1211 : perron de bois sur rue, balcon au pignon
 vp_1211(){graine(1211);const B='#a9825a',S='#5a4030',M=m(0),O=outils(K,M),g=1681.67,y=g+4.3;
  O.b(2.7,2.6,.02,1.1,y-.14,y,BOIS,'#7a5c40');pas(M,2.7,2.6,0,1.1,y);neige(M,2.8,2.4,.05,1,y,.04);garde(M,O,2.7,2.6,1.07,y,.98,B,{p:.19,l:.06,ret:2,po:[2.75,5.25]});for(const u of[2.85,5.15]){const a=sol(M,u,1);poteau(M,u,.98,a-.2,y-.1,S,.06)}
  const a=sol(M,8.7,.6);volee(M,O,8.7,5.3,a,y,.1,1.05,'#a39a8c',{so:a-.3});rampeBois(M,O,[[8.7,1.0,a+.15],[7,1.0,a+(y-a)*.5],[5.3,1.0,y]],.92,B);
  const N=m(1),P=outils(K,N),h=1685.4;balcon(N,P,3,5.8,1.05,h,1.0,B,{p:.16,l:.07,co:[3.3,5.9,8.5],cj:S,cp:S,po:[3.05,5.9,8.75]});X.pots?.(N,3.3,5.2,1.12,h+.85,[.3,.16,[2.2,.8,.9]]);
  for(const i of[1,3]){const E=m(i),W=outils(K,E);pannes(E,W,[.3,E.L*.25,E.L/2,E.L*.75,E.L-.3],S,.58);W.b(0,E.L,0,.06,1688.35,1688.48,BOIS,S)}},
 // ------------------------------------------------ 1188 : galerie de bois sur poteaux, porche d'angle, clins
 vp_pentu(){graine(1188);const B='#6a3a24',C='#6a3018',D='#8a7260',y=1684.36,E=[[-922.3,-1112],[-927.8,-1111.7],[-933.4,-1108.8],[-932.7,-1104.5],[-931.4,-1101.6],[-930.7,-1098.9],[-928.4,-1096.4]],I=[[-921.4,-1109.6],[-926.5,-1109.2],[-930.7,-1107],[-929.7,-1104],[-928.2,-1101],[-928,-1099.5],[-926.8,-1098]],V=(p,h)=>[p[0],h,p[1]],O=outils(K,mo);
  // sol : lames parallèles au bord, bandeau, poteaux et garde-corps à quatre lisses
  for(let i=1;i<E.length;i++){const n=11;for(let j=0;j<n;j++){const f=(e,q,t)=>[e[0]+(q[0]-e[0])*t,e[1]+(q[1]-e[1])*t],s=j/n,t=(j+.93)/n,a=f(E[i-1],I[i-1],s),b=f(E[i],I[i],s),c=f(E[i],I[i],t),d=f(E[i-1],I[i-1],t);quad(V(a,y),V(b,y),V(c,y),V(d,y),BOIS,O.va(D,.18))}
   const a=E[i-1],b=E[i];T2(V(a,y-.28),V(b,y-.28),V(b,y),V(a,y),BOIS,lin(B));const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[d[1],-d[0]],g=Math.max(1,Math.round(L/1.5));pas(repere(a,d),0,L,-2.2,0,y);
   for(let j=0;j<g+(i===E.length-1);j++){const p=[a[0]+d[0]*L*j/g,a[1]+d[1]*L*j/g],s=K.hAt(p[0]+o[0]*.3,p[1]+o[1]*.3);tube([V(p,Math.min(s,y)-.3),V(p,y+1.02)],.055,B,0,4)}
   for(const h of[.2,.46,.72,.98])T2(V(a,y+h),V(b,y+h),V(b,y+h+.1),V(a,y+h+.1),BOIS,O.va(C,.18));X.choc(repere(a,d),[[0,0],[L,0]],y-.3,y+1.05)}
  // porche au bout droit de la façade nord : poteau d'angle
  {const M=m(7),P=outils(K,M);cadreb(P,{u:6,w:.95,y:1684.4,h:2},'#4a2418',.08);poteau(M,M.L-.1,1.2,y,1687.5,B,.08);P.b(4.6,M.L-4.5,1.1,1.28,1687.42,1687.6,BOIS,P.va(B,.1));cadreb(P,{u:3.6,w:.6,y:1685.81,h:.7},'#4a2418',.07)}
  {const M=m(0),P=outils(K,M);for(const h of[{u:2.1,w:1,y:1685.35,h:1.5},{u:2.5,w:.9,y:1688.25,h:1.1},{u:.7,w:.5,y:1688.75,h:.7}])cadreb(P,h,'#4a2418',.08);pannes(M,P,[.3,2.8,M.L-.3],B,.55);
   // appentis du porche, à gauche
   poteau(M,-.1,1.1,Math.min(sol(M,0,1.1),y),1687.9,B,.07);poteau(M,1.5,1.1,Math.min(sol(M,1.5,1.1),y),1687.9,B,.07);T2(M.V(-.4,1687.95,1.35),M.V(1.8,1687.95,1.35),M.V(1.8,1688.7,.02),M.V(-.4,1688.7,.02),METAL,lin('#4c4e51'));P.b(-.4,2.2,1.28,1.36,1687.82,1687.98,BOIS,B)}
  {const M=m(3),P=outils(K,M);for(const h of[{u:5.5,w:.9,y:1685.53,h:1.1},{u:8,w:1.8,y:1685.63,h:1}])cadreb(P,h,'#4a2418',.08);pannes(M,P,[.3,2.3,4.3,6.3,8.3,10.3,M.L-.3],B,.5)}},
 // ------------------------------------------------ 1150 : aile du grand chalet rouge, garage, balcon à balustres découpés
 vp_rouge_a(){graine(1150);const R_='#7a2418',S='#4a1712',M=m(5),O=outils(K,M),g=1685.3,y=g+2.75;
  balcon(M,O,0,6.05,1.1,y,1.0,R_,{p:.17,l:.135,co:[.25,2.1,3.95,5.85],cj:S,cp:S,po:[.05,2,4,6]});X.pots?.(M,.4,5.2,1.18,y+.82,[.28,.15,[2.4,.7,.9]]);
  O.b(4.0,2.15,0,.08,g+2.27,g+2.42,BOIS,S);for(const u of[4,6.05])O.b(u,.1,0,.08,g+.2,g+2.3,BOIS,S);
  for(const u of[.12,6.45,M.L-.12])O.b(u-.09,.18,0,.09,g+2.45,toitA(M,.05,.1)(u),BOIS,O.va(S,.1));consoles(M,O,[.2,3.8,M.L-.2],S,{D:.42});
  for(const i of[2,6]){const N=m(i),P=outils(K,N);pannes(N,P,[.3,N.L*.3,N.L*.5,N.L*.7,N.L-.3],S,.42)}},
 // ------------------------------------------------ 2169 : escalier rouge, porche, panneau peint
 vp_rouge_b(){graine(2169);const R_='#7a2418',S='#4a1712',M=m(1),O=outils(K,M),g=1685.54,y=1688.15,L=M.L;
  // panneau peint : taches neutres dans un cadre (le dessin réel n'est pas repris)
  O.b(.45,1.35,.01,.03,g+3.15,g+4.95,METAL,'#aeb3a4');fin(()=>{for(const[u,w,a,h,c]of[[.45,1.35,3.15,.6,'#6f7a58'],[.45,.8,3.75,.4,'#8f958a'],[.95,.85,3.75,.65,'#9a9d96']])O.b(u,w,.03,.034,g+a,g+a+h,METAL,c)});cadreb(O,{u:.45,w:1.35,y:g+3.15,h:1.8},S,.08);
  // escalier vers le porche
  const a=sol(M,1.2,.7);volee(M,O,1.2,L-.1,a,y,.08,1.05,R_,{m:BOIS});{const n=Math.round((L-1.3)/.17);rampeBois(M,O,[[1.2,1.03,a+.1],[2.8,1.03,(a+y)/2],[L-.1,1.03,y]],.95,S);fin(()=>{for(let i=1;i<n;i++){const u=1.2+(L-1.3)*i/n,v=a+(y-a)*i/n;O.b(u-.05,.1,1.0,1.025,v+.1,v+.86,BOIS,O.va(R_,.2))}})}
  {const N=m(0),P=outils(K,N);P.b(-1.1,3.6,.0,1.35,y-.16,y,BOIS,'#6a3a2c');pas(N,-1.1,3.6,0,1.35,y);neige(N,-1,3.4,.05,1.25,y,.04);garde(N,P,0,2.5,1.32,y,1.0,R_,{p:.17,l:.135,ret:3,cp:S,po:[.05,2.45]});for(const u of[.05,2.4]){poteau(N,u,1.25,Math.min(sol(N,u,1.25),y-.2)-.2,1690.75,S,.09)}
   P.b(-.3,3.1,1.16,1.36,1690.7,1690.9,BOIS,R_);T2(N.V(-.5,1690.85,1.6),N.V(3,1690.85,1.6),N.V(3,1691.5,.02),N.V(-.5,1691.5,.02),METAL,lin('#6a4038'));cadreb(P,{u:1.1,w:.9,y:1685.74+2.45,h:2},S,.1);
   pannes(N,P,[3.2,N.L/2,10.4,N.L-.3],S,.55)}
  consoles(M,O,[.2,L-.2],S)},
 // ------------------------------------------------ 1169 : consoles, deux balcons au sud
 vp_1169(){graine(1169);const B='#5a3c2a',S='#4a3428',M=m(0),O=outils(K,M),g=1681.23;
  O.b(3.35,5.3,0,.07,g+3.05,g+3.3,BOIS,S);O.b(5.9,.2,0,.04,g+.6,g+3.05,CREPI,'#cfcabf');pannes(M,O,[.25,2.9,5.7,8.5,M.L-.25],S,.58);
  consoles(m(3),outils(K,m(3)),[1,3,6.7,9],S,{dy:1});consoles(m(1),outils(K,m(1)),[1,3.6,6.4,9],S,{dy:1});
  const N=m(2),P=outils(K,N),h=1679.51,L=N.L;balcon(N,P,0,L,1.2,h+5.65,1.0,B,{p:.16,l:.1,co:[.4,3,5.7,8.4,L-.4],cj:S,dy:1,po:[.05,L/2,L-.05]});balcon(N,P,-.6,L+.9,1.25,h+3.4,1.0,B,{p:.16,l:.1,co:[.4,2.9,7.1,L-.4],cj:S,dy:1,po:[-.5,L/2,L+.2]});
  pannes(N,P,[.25,2.9,L/2,8.5,L-.25],S,.58)},
 // ------------------------------------------------ 955 : balcon découpé sous le pignon
 vp_955(){graine(955);const B='#4a342a',S='#33231c',M=m(0),O=outils(K,M),g=1680.61;O.b(0,M.L,0,.08,g+3.32,g+3.46,BOIS,S);
  balcon(M,O,4.4,3.7,1.0,g+5.6,1.0,B,{p:.17,l:.14,co:[4.6,6.25,7.9],cj:S,po:[4.45,8.05]});
  for(const i of[0,4]){const N=m(i),P=outils(K,N);pannes(N,P,[.3,N.L*.25,N.L/2,N.L*.75,N.L-.3],S,.58)}consoles(m(5),outils(K,m(5)),[.4,3.4,6.6,9.6],S)
  ;fin(()=>{for(let y=g+3.65;y<g+6.2;y+=.36)O.b(-.09,.2,-.1,.1,y,y+.2,BOIS,O.va(B,.2))})},
 // ------------------------------------------------ 1309 : deux balcons au pignon, volets à motifs clairs
 vp_1309(){graine(1309);const B='#5e3024',S='#3f211a',M=m(7),O=outils(K,M),g=1680.76;O.b(0,M.L,0,.08,g+2.22,g+2.36,BOIS,S);
  fin(()=>{for(const[u,w]of[[6.6,2],[10.2,1.9]]){cadreb(O,{u,w,y:g+.95,h:.95},S,.08);for(const f of[.25,.75]){const c=u+w*f,y=g+1.42;for(const[a,b]of[[.11,.03],[.03,.11]])O.b(c-a,2*a,.05,.062,y-b,y+b,BOIS,'#d8cfbd');for(const v of[-.3,.3])O.b(c-.14,.28,.05,.06,y+v-.015,y+v+.015,BOIS,'#d8cfbd')}}});
  consoles(M,O,[.3,3.3,6.3,9.4,M.L-.3],S,{dy:.9});
  const N=m(6),P=outils(K,N),L=N.L,h=1680.84;balcon(N,P,0,L,1.15,h+2.5,1.05,B,{p:.17,l:.14,co:[.3,4,6.3,L-.3],cj:S,po:[.05,L/2,L-.05]});balcon(N,P,0,L,1.1,h+5.5,1.05,B,{p:.17,l:.14,co:[.3,L/2,L-.3],cj:S,po:[.05,L/2,L-.05]});
  // ferme apparente dans le pignon
  {const t=toitA(N,.4,.2),q=(a,b)=>{const k=lin(S);T2(N.V(a[0],a[1]-.11,.5),N.V(b[0],b[1]-.11,.5),N.V(b[0],b[1]+.11,.5),N.V(a[0],a[1]+.11,.5),BOIS,k)},y=h+8.15,c=L*.55;q([.6,y],[L-.4,y]);q([c,y],[c,t(c)-.1])}
  pannes(N,P,[.3,L*.3,L*.55,L*.8,L-.3],S,.58)},
 // ------------------------------------------------ 2174 : garde-corps à lattes claires au sud
 vp_2174(){graine(2174);const B='#b8976c',S='#8a6a48',M=m(8),O=outils(K,M),L=M.L;balcon(M,O,5,4.35,1.0,1683.95,1.0,B,{p:.125,l:.055,co:[5.3,9.0],cj:S,cp:S,po:[5.05,9.3]});
  // terrasse de bois (970) : garde-corps à lattes sur ses trois côtés libres
  {const q=[[-525.4,-876.8],[-516.9,-874.9],[-517.7,-871.3],[-526.2,-873.1]];for(const i of[1,2,3]){const a=q[(i+1)%4],b=q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),E=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]),P=outils(K,E),n=Math.round(l/2);garde(E,P,.05,l-.1,-.05,1681.3,1.0,B,{p:.125,l:.055,cp:S,po:[...Array(n+1)].map((_,j)=>.1+(l-.2)*j/n)});P.b(0,l,-.02,.05,1681.08,1681.3,BOIS,S);X.choc(E,[[0,-.05],[l,-.05]],1681.2,1682.35)}}
  ;pannes(M,O,[.3,2.6,L/2,7,L-.3],S,.58);
  lices([[-531.6,-875],[-531,-868],[-531.2,-862.9],[-526.7,-862.2],[-517,-862.3]],'#4a3a30');
  const N=m(4),P=outils(K,N);pannes(N,P,[.3,N.L/2,N.L-.3],S,.55);{const W=m(2),q=outils(K,W);cadreb(q,{u:1.9,w:.9,y:1681.15,h:2},S,.08)}},
 // ------------------------------------------------ 962 : porche bas à lambrequin festonné, piliers de pierre
 vp_962(){graine(962);const B='#5a3d2a',M=m(11),O=outils(K,M),L=M.L,t=toitA(M,.5,.12);
  // festons sous la rive du pignon bas
  fin(()=>{for(let u=.1;u<L-.1;u+=.3){const y=t(u+.14);O.b(u,.26,.5,.525,y-.2,y,BOIS,O.va(B,.15));O.b(u+.06,.14,.5,.525,y-.27,y-.2,BOIS,O.va(B,.15))}});consoles(M,O,[.4,3.1,6.6,L-.4],B,{dy:.9});
  // jardin tenu par un mur de béton au bord de la rue, clôture de bois à barreaux dessus
  {const p=[[-545.4,-818.6],[-548.3,-814.8],[-548.5,-809],[-548.4,-802.8]],W=chemin(mo,p),h=1669.75;muret(mo,p.map(([x,z])=>[x,z,h]),s=>{const q=W.V(Math.min(W.L-.02,Math.max(.02,s)),0);return K.hAt(q[0]-.5,q[2])-.5},.24,CIMENT,'#9a958b');
   segs(p,(E,P,l)=>{const n=Math.max(1,Math.round(l/1.9));garde(E,P,.02,l-.04,.03,h-.02,1.0,'#8a4f2c',{p:.17,l:.07,cp:'#74401f',po:[...Array(n+1)].map((_,j)=>.07+(l-.14)*j/n)})})}
  for(const i of[5,7]){const N=m(i),P=outils(K,N);pannes(N,P,[.3,N.L/2,N.L-.3],B,.55)}
  {const N=m(5),P=outils(K,N);for(const u of[.25,N.L-.25]){const g=sol(N,u,.5);N.b(u-.2,.4,.12,.52,g-.3,g+1.7,PIERRE,'#9a9184');poteau(N,u,.32,g+1.7,toitA(N,.3,.3)(u),B,.08)}}}
}};
