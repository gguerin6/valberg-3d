// Valberg, voie 27 (retouches wA) : deux maisons neuves de 2020-2026, absentes du laser et de la photo aérienne pour la seconde ; belvédère du bord de route.
// Places et hauteurs calées ensemble sur quatre photos de rue de 2026 (regard seulement), le plan IGN et la photo aérienne.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';import{verre}from'./va_d.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;
export const R={},H=0,dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad,GL=8,W0={at:(x,z)=>[x,z]};
 const va=(c,e=.2)=>sc(typeof c==='string'?lin(c):c,1-e/2+e*rn()),mm=Math.min,MM=Math.max;
 const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[mm(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 const sol=(M,u,k)=>K.hAt(...M.at(u,k)),toitY=(M,u,k)=>K.yR(...M.at(u,k));
 // polygone plan dans le plan k d'un repère, sommets [u,y] dans le sens direct vu du dehors
 const plan=(M,p,k,l,c)=>{for(let i=1;i<p.length-1;i+=2){const a=p[0],b=p[i],d=p[i+1],e=p[mm(i+2,p.length-1)];Q(M.V(a[0],a[1],k),M.V(b[0],b[1],k),M.V(d[0],d[1],k),M.V(e[0],e[1],k),l,c)}};
 const T2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // vitrage à dessus en pente : yl à gauche, yr à droite
 const vitre=(M,u,w,y,yl,yr,k,sd=.4)=>{const h=MM(yl,yr)-y;K.K0.quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,yl,k),M.V(u+w,yr,k),GL,[mm(1,w/8),mm(1,h/4),sd],[[0,0],[w,0],[w,yl-y],[0,yr-y]])};
 const verre2=(a,b,c,d)=>verre(a,b,c,d,3);
 // poutre d'un point à un autre
 const poutre=(a,b,w,h,c,l=BOIS)=>{const d=[b[0]-a[0]+(Math.hypot(b[0]-a[0],b[2]-a[2])<1e-3?.002:0),b[1]-a[1],b[2]-a[2]],q=Math.hypot(d[0],d[2]),L=Math.hypot(...d),s=[-d[2]/q*w/2,0,d[0]/q*w/2],t=[-d[0]*d[1]/q/L*h/2,q/L*h/2,-d[2]*d[1]/q/L*h/2],p=(P,i,j)=>[P[0]+s[0]*i+t[0]*j,P[1]+t[1]*j,P[2]+s[2]*i+t[2]*j],k=typeof c==='string'?lin(c):c;
  for(const[i,j,x,y]of[[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1]])Q(p(a,i,j),p(b,i,j),p(b,x,y),p(a,x,y),l,sc(k,j+y<-1?.75:.92+.16*rn()));Q(p(a,1,-1),p(a,1,1),p(a,-1,1),p(a,-1,-1),l,k);Q(p(b,-1,-1),p(b,-1,1),p(b,1,1),p(b,1,-1),l,k)};
 // bardage vertical : lames de teintes variées, coupées autour des ouvertures [u,w,y,h]
 const lames=(M,u0,u1,yb,yt,ho,c,o={})=>{const p=o.p??.135,k=o.k??.035,e=o.e??.22,S=[u0,u1];for(let u=u0+p;u<u1-.02;u+=p)S.push(u);for(const h of ho)for(const u of[h[0],h[0]+h[1]])if(u>u0&&u<u1)S.push(u);S.sort((a,b)=>a-b);let n=-1,t=lin(c),z=0;
  for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i];if(b-a<.004)continue;const c0=(a+b)/2,j=Math.floor((c0-u0)/p);if(j!==n){n=j;t=va(c,e);z=.006*rn()}let L=[[yb(c0),0]];for(const h of ho)if(c0>h[0]&&c0<h[0]+h[1])L.push([h[2],1],[h[2]+h[3],0]);L=L.sort((a,b)=>a[0]-b[0]).map((q,i,A)=>[q,A[i+1]?A[i+1][0]:1e9]).filter(q=>!q[0][1]);
   for(const[[y0],y1]of L){const A=mm(y1,yt(a+.001)),B=mm(y1,yt(b-.001)),C=y0<=yb(c0)?yb(a):y0,D=y0<=yb(c0)?yb(b):y0;if(A-C<.02&&B-D<.02)continue;const f=b-S[i]===0&&Math.abs((b-u0)/p-Math.round((b-u0)/p))<.02?.007:0;Q(M.V(a,C,k+z),M.V(b-f,D,k+z),M.V(b-f,MM(B,D),k+z),M.V(a,MM(A,C),k+z),BOIS,t)}}};
 // encadrement noir et vitrage, posés entre la peau et le mur
 const fen=(M,u,w,y,h,o={})=>{const k=o.k??.012,t=.05,c=o.c??'#23272b',e=k+(o.e??.03);if(o.vo)store(M,u+t,w-2*t,y+t,h-2*t,k+.004,o.vo);else vitre(M,u+t,w-2*t,y+t,y+h-t,y+h-t,k,o.sd??(.2+.6*rn()));M.b(u,t,k-.01,e,y,y+h,4,c);M.b(u+w-t,t,k-.01,e,y,y+h,4,c);M.b(u,w,k-.01,e,y+h-t,y+h,4,c);M.b(u,w,k-.01,e+.01,y,y+t,4,c);for(let i=1;i<(o.n??1);i++)M.b(u+w*i/o.n-.03,.06,k-.01,e,y,y+h,4,c)};
 // brise-soleil : lames horizontales
 const store=(M,u,w,y,h,k,c)=>{const p=.075,n=Math.round(h/p);Q(M.V(u,y,k-.004),M.V(u+w,y,k-.004),M.V(u+w,y+h,k-.004),M.V(u,y+h,k-.004),METAL,sc(lin(c),.5));for(let i=0;i<n;i++){const a=y+h*i/n,b=y+h*(i+1)/n-.012;Q(M.V(u,a,k+.014),M.V(u+w,a,k+.014),M.V(u+w,b,k),M.V(u,b,k),METAL,va(c,.12))}};
 // porte de garage : panneaux horizontaux
 const garage=(M,u,w,y,h,k,c,n=4)=>{for(let i=0;i<n;i++)M.b(u,w,k-.05,k,y+h*i/n+.008,y+h*(i+1)/n-.008,4,va(c,.05));M.b(u,w,k-.07,k-.03,y,y+h,4,sc(lin(c),.5))};
 // ---- pierre
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 const pierre=(W,p,e,k,i0=0)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.10+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.75+.3*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.005);for(let i=i0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.78))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[mm(i+2,n-1)]),PIERRE,sc(k,.95+.1*rn()))};
 // opus incertum ; no : rectangles [u,w,y,h] laissés libres
 const opus=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.8;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=mm(y0,yb(s));y1=MM(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t)G.push([s+(rn()-.5)*t*.72,y+(rn()-.5)*ho*.72]);
  const D=(n,s,y,g=0)=>s>n[0]-g&&s<n[0]+n[1]+g&&y>n[2]-g&&y<n[2]+n[3]+g,ga=(o.g??.03)/2;
  for(const c of G){const s=mm(s1,MM(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>D(n,c[0],c[1],.03)))continue;let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.4)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(mm(s1,s+.1))-f(MM(s0,s-.1)))/(mm(s1,s+.1)-MM(s0,s-.1)),ma=pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.012);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);
   for(const n of no){const E=[[n[0]-c[0],1,0,n[0]],[c[0]-n[0]-n[1],-1,0,-n[0]-n[1]],[n[2]-c[1],0,1,n[2]],[c[1]-n[2]-n[3],0,-1,-n[2]-n[3]]].sort((a,b)=>b[0]-a[0])[0];if(E[0]>0)p=coupe(p,E[1],E[2],E[3]-.03)}
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.004)continue;pierre(W,p,(o.e??.05)*(.5+.6*rn()),sc(lin(cols[rn()*cols.length|0]),.86+.28*rn()))}};
 // plaquettes d'ardoise : lits minces, longueurs inégales, joints creux
 const ardoise=(W,s0,s1,yb,yt,cols,o={})=>{const h=.105;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1+.01;s+=.25){y0=mm(y0,yb(s));y1=MM(y1,yt(s))}const no=o.no??[];for(let y=y0;y<y1;y+=h){let s=s0-.3*rn();while(s<s1-.01){const l=.22+.5*rn();let a=MM(s0,s),b=mm(s1,s+l);s+=l;const c=(a+b)/2,z=y+h-.009;if(b-a<.03||yb(c)>y+h*.7||no.some(n=>c>n[0]-.12&&c<n[0]+n[1]+.12&&y+h>n[2]&&y<n[2]+n[3]))continue;const A=mm(z,yt(a)),B=mm(z,yt(b));if(A-y<.015&&B-y<.015)continue;const e=.012+.032*rn(),k=va(cols[rn()*cols.length|0],.3),V=W.V,A2=MM(A,y+.004),B2=MM(B,y+.004);b-=.006;Q(V(a,y,e),V(b,y,e),V(b,B2,e),V(a,A2,e),PIERRE,k);Q(V(a,A2,e),V(b,B2,e),V(b,B2,-.01),V(a,A2,-.01),PIERRE,sc(k,.9))}}};
 const fond=(W,s0,s1,yb,yt,l,c,k=0,no=[])=>{const S=[s0,s1,...no.flatMap(n=>[n[0],n[0]+n[1]])].filter(s=>s>=s0&&s<=s1);for(let s=s0+1;s<s1;s+=1)S.push(s);S.sort((a,b)=>a-b);for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],c0=(a+b)/2;if(b-a<.01)continue;const n=no.find(n=>c0>n[0]&&c0<n[0]+n[1]);if(n){if(n[2]>yb(c0)+.02)Q(W.V(a,yb(a),k),W.V(b,yb(b),k),W.V(b,n[2],k),W.V(a,n[2],k),l,c);Q(W.V(a,n[2]+n[3],k),W.V(b,n[2]+n[3],k),W.V(b,yt(b),k),W.V(a,yt(a),k),l,c)}else Q(W.V(a,yb(a),k),W.V(b,yb(b),k),W.V(b,yt(b),k),W.V(a,yt(a),k),l,c)}};
 // corps d'un mur libre : dos, dessus, bouts (la face est peinte à part)
 const corps=(W,s0,s1,yb,yt,ep,l,c,co)=>{const k=lin(c),n=MM(1,Math.round((s1-s0)/1.2)),V=W.V;for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n;Q(V(b,yb(b),-ep),V(a,yb(a),-ep),V(a,yt(a),-ep),V(b,yt(b),-ep),l,k);Q(V(a,yt(a),0),V(b,yt(b),0),V(b,yt(b),-ep),V(a,yt(a),-ep),l,k)}
  Q(V(s0,yb(s0),-ep),V(s0,yb(s0),0),V(s0,yt(s0),0),V(s0,yt(s0),-ep),l,k);Q(V(s1,yb(s1),0),V(s1,yb(s1),-ep),V(s1,yt(s1),-ep),V(s1,yt(s1),0),l,k);
  if(co)poutre(V(s0-.03,yt(s0)+.03,-ep/2),V(s1+.03,yt(s1)+.03,-ep/2),ep+.12,.07,co,CIMENT);X.choc(W,[[s0,-ep/2],[s1,-ep/2]],mm(yb(s0),yb(s1)),MM(yt(s0),yt(s1)))};
 // garde-corps noir à vitrage clair : y(s) pied, montants aux abscisses us
 const garde=(W,us,y,k,h=1.02,o={})=>{const N='#22262a',V=W.V;us.forEach(u=>W.b(u-.025,.05,k-.025,k+.025,y(u)-(o.d??.16),y(u)+h,4,N));for(let i=1;i<us.length;i++){const a=us[i-1],b=us[i];poutre(V(a,y(a)+h,k),V(b,y(b)+h,k),.05,.05,N,METAL);poutre(V(a,y(a)+.07,k),V(b,y(b)+.07,k),.035,.035,N,METAL);verre2(V(a+.04,y(a)+.11,k),V(b-.04,y(b)+.11,k),V(b-.04,y(b)+h-.05,k),V(a+.04,y(a)+h-.05,k))}};
 // clôture de planches neuves : trois lisses larges entre poteaux
 const cloture=(P,o={})=>{const c=o.c??'#c48f4d',q=P.map(([x,z,y])=>[x,y??K.hAt(x,z),z]);q.forEach(([x,y,z])=>{const M=repere([x-.06,z],[x+.06,z]);M.b(0,.12,-.06,.06,y-.4,y+1.02,2,va(c,.15))});for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i];for(const h of[.28,.56,.84]){const d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d),e=[d[1]/l*-.075,d[0]/l*.075];poutre([a[0]+e[0],a[1]+h,a[2]+e[1]],[b[0]+e[0],b[1]+h,b[2]+e[1]],.03,.16,va(c,.2))}X.choc(W0,[[a[0],a[2]],[b[0],b[2]]],mm(a[1],b[1])-.3,MM(a[1],b[1])+1)}};
 const rondin=(a,b,r,c,n=8)=>tube([a,b],r,c,0,n);
 const GRISB=['#aeaaa0','#9c988f','#8f8c85','#b2ac9f','#a2998a','#878581','#a5a29b'],BLANC=['#d3cec2','#c2bdb2','#b4b0a7','#dcd5c5','#c9bea8','#a9a7a2','#cfcabf'],ARD=['#6f6d69','#5d5d5c','#7f7a72','#877b6b','#505356','#75736e','#8d8577'],CADRE='#59656c',NUIT='#33434c';
 // ---- terrasse de la maison de bois : mur de pierre claire, garage et porte noirs, mur en pente, escalier
 const terrasse=()=>{const W=repere([-1441.79,-1760.95],[-1425.92,-1755.04]),T=1725.95,J='#8f897d',GA=[7.85,4.83,1722.93,2.17],PO=[13.81,1.7,1722.96,2.07],no=[GA,PO],yb=u=>mm(sol(W,u,.5)-.45,1722.6),yt=()=>T;
  fond(W,0,W.L,yb,yt,CIMENT,lin(J),.0,no);opus(W,0,W.L,yb,yt,.32,GRISB,{no,e:.05});W.b(0,W.L,-.3,.05,T-.02,T+.045,9,'#4a4c4c');
  for(const n of no)W.b(n[0],n[1],-.32,-.005,n[2]+n[3],T-.02,9,J);
  // garage : tableaux, porte à panneaux ; entrée en retrait : porte noire à filets clairs, côté vitré, joue blanche
  for(const[u,s]of[[GA[0],1],[GA[0]+GA[1],-1]]){const p=[W.V(u,GA[2]-.3,-.3),W.V(u,GA[2]-.3,0),W.V(u,GA[2]+GA[3],0),W.V(u,GA[2]+GA[3],-.3)];if(s<0)p.reverse();Q(...p.reverse(),CIMENT,lin('#3a3d3f'))}garage(W,GA[0],GA[1],GA[2],GA[3],-.16,'#2f3337',4);
  {const[u,w,y,h]=PO,k=-.93;W.b(u,w,k-.04,k,y-.3,y+h+.05,CREPI,'#d9d6cd');for(const[x,s]of[[u,1],[u+w,-1]]){const p=[W.V(x,y-.3,k),W.V(x,y-.3,0),W.V(x,y+h,0),W.V(x,y+h,k)];if(s>0)p.reverse();Q(...p,CREPI,lin('#dcd9d0'))}Q(W.V(u,y+h,k),W.V(u+w,y+h,k),W.V(u+w,y+h,0),W.V(u,y+h,0),CREPI,lin('#cfccc3'));W.b(u,w,k,.05,y-.3,y,9,'#a8a49b');
   W.b(u+.06,.92,k,k+.05,y+.01,y+h-.05,4,'#2a2d31');fin(()=>{for(let i=0;i<4;i++)W.b(u+.1,.7,k+.05,k+.056,y+.42+i*.42,y+.44+i*.42,4,'#b9bcbc');W.b(u+.9,.03,k+.05,k+.11,y+.95,y+1.15,4,'#c4c7c6')});vitre(W,u+1.02,.5,y+.05,y+h-.05,y+h-.05,k+.03,.5);pas(W,u,w,k,0,y)}
  fin(()=>{for(const u of[4.55,6.7,13.25,17.0].slice(0,3))W.b(u,.18,.05,.2,1724.75,1724.88,4,'#2a2c2e');W.b(16.05,.28,.045,.09,1724.0,1724.28,4,'#25282b')});
  garde(W,[.05,1.55,3.05,4.55,6.1,7.65,9.2,10.75,12.3,13.8,15.3,16.88],yt,.07);{const Z=repere(W.at(.05,-4.2),W.at(.05,.07));garde(Z,[0,1.4,2.8,4.25],yt,0)}
  X.choc(W,[[0,0],[W.L,0]],1722,T+1);
  // mur en pente vers la rue, enduit côté escalier
  const D=repere([-1425.92,-1755.04],[-1425.84,-1746.45]),t=s=>li([[0,1725.95],[3.4,1725.05],[5.7,1724.55],[8.59,1723.97]],s),b=s=>mm(sol(D,s,.5)-.45,1722.4),ep=.3;
  fond(D,0,D.L,b,t,CIMENT,lin(J));opus(D,0,D.L,b,t,.32,GRISB,{e:.05});for(let i=0;i<7;i++){const a=D.L*i/7,z=D.L*(i+1)/7;Q(D.V(z,1722,-ep),D.V(a,1722,-ep),D.V(a,t(a),-ep),D.V(z,t(z),-ep),CREPI,lin('#cfc6b6'))}{const Z=repere(D.at(D.L,0),D.at(D.L,-ep));fond(Z,0,ep,()=>1722.0,()=>t(D.L),CIMENT,lin(J));opus(Z,0,ep,()=>1722.0,()=>t(D.L),.3,BLANC,{e:.04})}
  for(const[a,z]of[[-.1,3.4],[3.4,5.7],[5.7,8.68]])poutre(D.V(a,t(a)+.03,-ep/2),D.V(z,t(z)+.03,-ep/2),ep+.14,.07,'#34373a',CIMENT);garde(D,[.06,1.55,3.05,4.55,6.05,7.55],t,-.1);X.choc(D,[[0,-.15],[D.L,-.15]],1722,1725);
  // escalier de béton clair entre ce mur et la clôture
  {const s0=7.62,n=20,h=(T-1722.35)/n,f=.32,k0=-1.62;for(let i=0;i<n;i++){const y=1722.35+h*(i+1),s=s0-f*(i+1);D.b(s,f+.02,k0,-ep,y-.4,y,9,va('#c0b196',.07));pas(D,s,f,k0,-ep,y);if(i%2)neige(D,s,f,k0,-ep,y)}const z=s0-f*n;D.b(-.6,z+.6,k0,-ep,T-.4,T,9,'#b8ab93');pas(D,-.6,z+.6,k0,-ep,T);
   const m_=s=>MM(1722.4+(s0-s)/f*h+.08,sol(D,s,k0-.7)+.05);for(let s=7.6;s>-.3;s-=.8){const a=MM(-.4,s-.8),Y=mm(m_(a),T+.35),Z=mm(m_(s),T+.35);poutre(D.V(a,(Y+1721.6)/2-.0,k0-.07),D.V(s,(Z+1721.6)/2,k0-.07),.14,(Y+Z)/2-1721.6,'#c4baa6',CIMENT)}}
  // aile de pierre en biais, à gauche du garage
  {const A=repere(W.at(3.08,2.25),W.at(3.08,0)),B=repere(W.at(2.72,0),W.at(2.72,2.25)),ta=s=>1723.05+1.6*s/2.25,tb=s=>1724.65-1.6*s/2.25,b_=()=>1722.4;for(const[M,f]of[[A,ta],[B,tb]]){fond(M,0,M.L,b_,f,CIMENT,lin(J));opus(M,0,M.L,b_,f,.38,BLANC,{e:.05})}poutre(W.V(2.9,1723.06,2.28),W.V(2.9,1724.68,0),.42,.09,'#b9b5aa',CIMENT);const Z=repere(W.at(2.72,2.25),W.at(3.08,2.25));fond(Z,0,Z.L,b_,()=>1723.05,CIMENT,lin('#a9a59a'));X.choc(W,[[2.9,0],[2.9,2.25]],1722,1724.4)}
  // édicule de béton à porte de bois, entre la terrasse et le talus
  {const E=repere([-1445.05,-1762.95],[-1442.95,-1761.9]),y=mm(sol(E,.3,.3),sol(E,2,.3)),C='#aaa496',h=2.05;for(const[u,w]of[[0,.42],[1.3,E.L-1.3]])E.b(u,w,-.3,0,y-.5,y+h,9,va(C,.08));E.b(.42,.88,-.3,0,y+1.82,y+h,9,C);E.b(0,.2,-2,-.3,y-.5,y+h,9,C);E.b(E.L-.2,.2,-2,-.3,y-.5,y+h,9,C);E.b(0,E.L,-2.1,-1.95,y-.5,y+h,9,C);E.b(-.15,E.L+.3,-2.2,.22,y+h,y+h+.19,9,'#b9b3a6');neige(E,-.1,E.L+.2,-2.1,.15,y+h+.19);
   for(let i=0;i<6;i++)E.b(.42+i*.147,.14,-.2,-.16,y,y+1.82,2,va('#7d4530',.25));for(const v of[.3,1.45])E.b(.46,.8,-.16,-.13,y+v,y+v+.1,2,va('#6d3b29',.1));X.choc(E,[[0,0],[E.L,0],[E.L,-2],[0,-2],[0,0]],y-.4,y+2)}};
 // ---- mur d'ardoise, clôtures de planches, petits blocs au bord de la cour de gravier
 const ardoiseMur=()=>{const P=[[-1424.26,-1747.1],[-1419.31,-1748.58],[-1416.3,-1751.2]],T=[1723.92,1725.18,1725.78];for(let i=0;i<2;i++){const M=repere(P[i],P[i+1]),t=s=>T[i]+(T[i+1]-T[i])*s/M.L,b=s=>mm(sol(M,s,.4)-.35,1722.9),no=i?[]:[[2.05,.42,1722.35,.72]];fond(M,0,M.L,b,t,CIMENT,lin('#4d4c49'));fin(()=>ardoise(M,0,M.L,b,t,ARD,{no}));corps(M,0,M.L,b,t,.3,CIMENT,'#8d897f','#33373a');
   if(!i){M.b(2.05,.42,-.02,.012,1722.3,1723.07,4,'#6b4a35');tube([M.V(2.3,1722.3,.12),M.V(2.3,1722.85,.12)],.1,'#cfc8b8',0,10);M.b(.55,.34,.04,.16,1723.18,1723.4,4,'#2b2f33');M.b(.7,.14,.16,.168,1723.23,1723.36,4,'#c9cccb')}}
  // jardin en pente derrière les deux murs (le relief est creusé dessous)
  const JA=[[[-1423.95,-1755.0,1725.98],[-1421.6,-1756.0,1726.45]],[[-1423.98,-1752.6,1725.5],[-1421.7,-1753.2,1725.95]],[[-1424.0,-1750,1724.72],[-1421.8,-1751.2,1725.5]],[[-1424.05,-1747.25,1723.95],[-1421.5,-1750.4,1725.3]],[[-1421.8,-1747.98,1724.58],[-1420.7,-1750.5,1725.4]],[[-1419.35,-1748.75,1725.17],[-1419.3,-1751.2,1725.62]],[[-1417.9,-1750.0,1725.47],[-1418.4,-1752.0,1725.75]],[[-1416.55,-1751.2,1725.76],[-1417.2,-1753.0,1725.95]]],pt=(q,e=.03)=>[q[0],q[2]+e,q[1]];
  for(let i=1;i<JA.length;i++)for(let j=0;j<3;j++){const f=(q,t)=>pt([0,1,2].map(n=>q[0][n]+(q[1][n]-q[0][n])*t)),a=JA[i-1],b=JA[i];quad(f(a,j/3),f(b,j/3),f(b,(j+1)/3),f(a,(j+1)/3),11,va('#59652f',.2))}
  cloture([[-1423.45,-1747.75,1724.1],[-1422.6,-1749.4,1724.85],[-1421.5,-1751.9,1725.6],[-1420.05,-1754.7],[-1418.7,-1757.3]]);cloture([[-1417.4,-1753.2,1725.95],[-1418.3,-1755.4],[-1419.3,-1757.7],[-1420.2,-1760.2]]);
  const q=[[-1409.05,-1745.7],[-1409.27,-1744.07],[-1410.6,-1741.95],[-1411.75,-1740.14],[-1413.0,-1738.45],[-1413.86,-1737.3],[-1414.35,-1735.3]];for(let i=1;i<q.length;i++){const M=repere(q[i-1],q[i]),y=s=>sol(M,s,.5),h=i===q.length-1?s=>.42-.22*s/M.L:()=>.42+.08*((i*7)%3-1),t=s=>y(s)+h(s),b=s=>y(s)-.35;fond(M,0,M.L,b,t,CIMENT,lin('#857a68'));opus(M,0,M.L,b,t,.46,['#a99b85','#b8a98f','#958774','#c2b59d','#9e9688'],{e:.12});corps(M,0,M.L,b,t,.4,PIERRE,'#a0937e')}};
 // ---- belvédère au bord sud de la voie 27 : platelage, cadre blanc, garde-corps, borne rouge, banc, lisse de rondins
 const belvedere=()=>{const A=[-1424.9,-1733.3],B=[-1427.2,-1730.2],C=[-1422.6,-1725.8],D=[-1420.0,-1728.9],y=1721.74,G='#a79b8a',M=repere(B,C),l=repere(A,B).L,L=M.L,V=(u,k,h)=>{const s=u/L,t=k/l,g=j=>(B[j]*(1-s)+C[j]*s)*(1-t)+(A[j]*(1-s)+D[j]*s)*t;return[g(0),h,g(1)]};
  // lames parallèles à la rue, fentes sombres
  Q(V(0,0,y-.05),V(0,l,y-.05),V(L,l,y-.05),V(L,0,y-.05),BOIS,lin('#4d453b'));{const n=27;for(let i=0;i<n;i++){const a=l*i/n,b=l*(i+1)/n-.016,c=va(G,.24);Q(V(0,a,y),V(0,b,y),V(L,b,y),V(L,a,y),BOIS,c)}}pas(repere([M.V(0,0,0)[0],M.V(0,0,0)[2]],C),0,L,-.02,l-.2,y);
  for(const[a,b]of[[[0,0],[L,0]],[[0,0],[0,l]],[[L,0],[L,l]],[[0,l],[L,l]]]){const p=V(...a,y-.13),q=V(...b,y-.13);poutre(p,q,.07,.24,va('#8d8070',.1))}
  for(const u of[.15,L*.35,L*.68,L-.15])for(const k of[.15,l*.55]){const p=V(u,k,y),g=K.hAt(p[0],p[2]);if(g<y-.2)rondin([p[0],g-.3,p[2]],[p[0],y-.1,p[2]],.07,'#7f7364',6)}
  // garde-corps : côté gauche puis bord du vide
  {const a=V(0,l*.56,y),b=V(0,.06,y),c=V(L,.06,y),F=[[a,b,2],[b,c,5]];for(const[p,q,n]of F){const S=repere([p[0],p[2]],[q[0],q[2]]),w=S.L;for(let i=0;i<=n;i++)S.b(MM(0,w*i/n-.05),.1,-.05,.05,y-.1,y+1.02,2,va(G,.12));for(const h of[.12,.88])S.b(0,w,-.035,.035,y+h,y+h+.08,2,va(G,.12));S.b(-.03,w+.06,-.07,.07,y+1.0,y+1.05,2,va(G,.1));fin(()=>{const N=Math.round(w/.17);for(let i=0;i<N;i++){const u=w*(i+.5)/N;S.b(u-.04,.08,-.012,.012,y+.2,y+.88,2,va(G,.22))}});X.choc(S,[[0,0],[w,0]],y-.3,y+1.05)}}
  // cadre blanc : fenêtre ouverte sur la vallée, frise de montagnes au trait, tablette de photos (sans texte lisible)
  {const P=repere([-1422.2,-1728.85],[-1422.78,-1730.72]),w=P.L,E=.09,Z='#e9e9e6';// face vers la rue : d vers le sud-ouest, o vers l'est
   const N=P.o[0]>0?P:repere([-1422.78,-1730.72],[-1422.2,-1728.85]),b=(u,s,a,z,k0=-E,k1=E,c=Z)=>N.b(u,s,k0,k1,y+a,y+z,4,c);b(0,w,0,.98);b(0,.2,.98,2.05);b(w-.2,.2,.98,2.05);b(0,w,2.05,2.42);b(.2,.045,1.0,2.05,-E+.01,E-.01,'#a81c30');for(const u of[-.012,w])b(u,.012,0,2.42,-E,E,'#9d2236');
   fin(()=>{const T=(p,h,c)=>{for(let i=1;i<p.length;i++)poutre(N.V(p[i-1][0],y+p[i-1][1],E+.002),N.V(p[i][0],y+p[i][1],E+.002),.006,h,c,METAL)};T([[.04,2.12],[.22,2.15],[.4,2.13],[.62,2.17],[.8,2.16],[.98,2.22],[1.08,2.19],[1.2,2.3],[1.28,2.24],[1.38,2.31],[1.5,2.22],[1.62,2.28],[1.75,2.17],[w-.04,2.12]],.008,'#7d3a40');T([[.04,2.09],[.5,2.12],[.9,2.11],[1.15,2.18],[1.4,2.14],[1.7,2.16],[w-.04,2.09]],.006,'#9b6468');for(const u of[.24,.58,1.2,1.34,1.52,1.7])N.b(u,.006,E,E+.004,y+2.2,y+2.4,4,'#a4303f');
    const q=(a,b,h0,h1,c,e=.0)=>{const f=h=>E+.02+.2*(1.03-h)/.25+e;T2(N.V(a,y+h0,f(h0)),N.V(b,y+h0,f(h0)),N.V(b,y+h1,f(h1)),N.V(a,y+h1,f(h1)),METAL,lin(c))};q(.12,w-.1,.76,1.04,'#e6e4df');q(.12,w-.1,1.0,1.04,'#cf7a86',.004);['#5f86a5','#8aa0a8','#6d7f6a','#77706a','#5b7391','#8d8a80'].forEach((c,i)=>{const a=.16+i*.265;q(a,a+.235,.79,.88,c,.004);q(a,a+.2,.92,.93,'#8b8885',.004);q(a,a+.22,.955,.965,'#8b8885',.004)})});X.choc(N,[[0,0],[w,0]],y-.2,y+2.4)}
  // borne rouge et banc
  {const S=repere([-1426.62,-1732.92],[-1426.42,-1733.02]),g=sol(S,.1,0);S.b(0,S.L,-.1,.1,g-.2,g+1.98,4,'#a31d2f');S.b(.03,S.L-.06,.1,.106,g+1.28,g+1.5,4,'#e8e6e2');S.b(-.25,S.L+.5,-.3,.3,g-.2,g+.03,9,'#b5ada0');X.choc(S,[[0,0],[S.L,0]],g,g+2)}
  {const S=repere([-1428.95,-1735.55],[-1430.4,-1736.8]),g=(sol(S,.2,0)+sol(S,1.7,0))/2,F='#2c2b29',B='#6e5a48',w=S.L;for(const u of[.12,w-.17]){S.b(u,.05,-.24,-.19,g-.1,g+.43,4,F);S.b(u,.05,.17,.22,g-.1,g+.43,4,F);S.b(u,.05,-.24,.22,g+.39,g+.43,4,F);poutre(S.V(u+.025,g+.42,-.2),S.V(u+.025,g+.86,-.33),.05,.04,F,METAL);poutre(S.V(u+.025,g+.62,.18),S.V(u+.025,g+.64,-.24),.05,.03,F,METAL)}for(let i=0;i<4;i++)S.b(0,w,-.2+i*.11,-.11+i*.11,g+.43,g+.465,2,va(B,.15));for(let i=0;i<3;i++)poutre(S.V(0,g+.55+i*.12,-.215-i*.035),S.V(w,g+.55+i*.12,-.215-i*.035),.025,.09,va(B,.15));X.choc(S,[[0,-.1],[w,-.1]],g,g+.85)}
  // lisse de rondins : un tronçon devant le platelage, puis le long de la voie
  const lisse=(P,h=.62)=>{const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=S[S.length-1],n=Math.round(L/2.15),q=[];for(let j=0;j<=n;j++){const s=L*j/n;let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=k=>P[i-1][k]+(P[i][k]-P[i-1][k])*t;q.push([f(0),K.hAt(f(0),f(1)),f(1)])}
   q.forEach(([x,g,z],j)=>{const i=MM(1,j),d=[q[i][0]-q[i-1][0],q[i][2]-q[i-1][2]],l=Math.hypot(...d),e=[d[1]/l*-.13,d[0]/l*.13];rondin([x+e[0],g-.35,z+e[1]],[x+e[0],g+h+.1,z+e[1]],.1,va('#94826c',.18));const M=repere([x+e[0]-.07,z+e[1]],[x+e[0]+.07,z+e[1]]);M.b(0,.14,-.07,.07,g+h+.08,g+h+.115,2,'#8a7862');if(j){const p=q[j-1];rondin([p[0],p[1]+h-.06,p[2]],[x,g+h-.06,z],.095,va('#a8957d',.12))}});for(let i=1;i<P.length;i++){const a=K.hAt(...P[i-1]),b=K.hAt(...P[i]);X.choc(W0,[P[i-1],P[i]],mm(a,b)-.3,MM(a,b)+h+.1)}};
  lisse([[-1423.3,-1732.2],[-1421.2,-1730.4]],.55);
  lisse([[-1425.95,-1734.35],[-1430.6,-1738.35],[-1436.3,-1743.3],[-1440.9,-1747.15],[-1446.4,-1751.85],[-1451,-1755.55],[-1455.7,-1759],[-1462.3,-1763.4],[-1468.4,-1767]])};
 const BEIGE=['#a39886','#b1a692','#958b7b','#bcb19d','#8b8376','#a89a84'],BRUNG=['#6a6255','#756b5b','#5f584d','#7e7362','#5a544b','#6f6658'],GRISP=['#8b877e','#9a968c','#77746d','#a49f93','#6e6b65','#8f887b'],VB='#6b635a',CI_='#8c8a83';
 // moellons en lits irréguliers, joints clairs : e saillie, h hauteur moyenne d'un lit
 const lits=(W,s0,s1,yb,yt,cols,o={})=>{const h0=o.h??.24;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1+.01;s+=.25){y0=mm(y0,yb(s));y1=MM(y1,yt(s))}
  for(let y=y0;y<y1;){const h=h0*(.72+.56*rn());let s=s0-.4*rn();while(s<s1-.02){const l=h0*(1.1+1.7*rn()),a=MM(s0,s),b=mm(s1,s+l);s+=l;const c=(a+b)/2;if(b-a<.06||yb(c)>y+h*.8||yt(c)<y+.05)continue;const j=.012,q=()=>(rn()-.5)*.1,A=mm(y+h-j+q(),yt(a)-.01),B=mm(y+h-j+q(),yt(b)-.01),r=.25+.5*rn(),bas=y+j,p=[[a+j+.05*rn(),MM(bas,bas+q())],[a+(b-a)*r,bas-.02*rn()],[b-j-.06*rn(),MM(bas,bas+q())],[b-j-.02*rn(),MM(B-.03*rn(),y+.05)],[a+(b-a)*(1-r),mm((A+B)/2+.03,yt(c)-.01)],[a+j+.03*rn(),MM(A-.04*rn(),y+.05)]];pierre(W,p,(o.e??.05)*(.5+.7*rn()),va(cols[rn()*cols.length|0],.24),2)}y+=h}};
 // mur libre de moellons le long d'un tracé [x,z] : t(s) dessus, b(s) pied ; pierres vues de près seulement
 const murM=(P,t,cols,o={})=>{let S=0;const ep=o.ep??.45;for(let i=1;i<P.length;i++){const M=repere(P[i-1],P[i]),s0=S,T=s=>t(s0+s),B=o.b?s=>o.b(s0+s):s=>mm(sol(M,s,.45)-.3,T(s)-.2);fond(M,0,M.L,B,T,CIMENT,lin(o.j??'#978d7c'));fin(()=>(o.op?opus:lits)(M,0,M.L,B,T,...(o.op?[o.op,cols]:[cols]),o));corps(M,0,M.L,B,T,ep,CIMENT,o.d??'#a0968a');if(!o.op)for(let k=0;k<Math.round(M.L/.5);k++){const a=M.L*k/Math.round(M.L/.5),b=M.L*(k+1)/Math.round(M.L/.5)-.02;Q(M.V(a,T(a)+.012,.04),M.V(b,T(b)+.012,.04),M.V(b,T(b)+.012,-ep),M.V(a,T(a)+.012,-ep),PIERRE,va(cols[rn()*cols.length|0],.2))}S+=M.L}return S};
 // barrière de bois à lisses : poteaux aux abscisses us, pied y(u)
 const barriere=(M,us,y,k,h,hs,c,o={})=>{const e=o.e??.1;for(const u of us)M.b(u-.06,.12,k-.06,k+.06,y(u)-(o.d??.1),y(u)+h,2,va(c,.18));for(let i=1;i<us.length;i++)for(const q of hs)poutre(M.V(us[i-1]-(i===1?.1:0),y(us[i-1])+q,k+.075),M.V(us[i]+(i===us.length-1?.1:0),y(us[i])+q,k+.075),.06,e,va(c,.18))};
 const poteauBois=(x,z,h=7.6,r=.13)=>{const y=K.hAt(x,z);rondin([x,y-.5,z],[x+.05,y+h,z+.04],r,'#6f675c',8);X.choc(W0,[[x-.1,z],[x+.1,z]],y-.3,y+3)};
return{
 // ---------------------------------------- maison de bois à la grande baie en pignon
 wa_bois(){graine(2733);const A=[-1434.88,-1761.22],B=[-1425.96,-1757.97],F=repere(A,B),L=F.L,yE=1731.9,yF=1734.9,T=1725.95,rampe=u=>yE+(yF-yE)*(1-Math.abs(u-L/2)/(L/2)),yt=u=>rampe(u)-.05,CL='#c39c6e',BO='#b98f63',RO='#a87955';
  const D=repere(B,[-1422.46,-1767.61]),G=repere([-1431.38,-1770.85],A),P=repere([-1422.46,-1767.61],[-1431.38,-1770.85]);
  // pignon : bandes de bardage de part et d'autre, fronton clair, baies dans un cadre de bois clair
  const pt=u=>rampe(u)-1.0,cad=[.86,L-.86],bas=()=>T-.35;
  lames(F,.0,cad[0],bas,u=>mm(yt(u),1731.12),[],RO,{e:.3});lames(F,cad[1],L,bas,u=>mm(yt(u),1731.12),[],RO,{e:.3});
  lames(F,0,cad[0],()=>1731.18,yt,[],BO);lames(F,cad[1],L,()=>1731.18,yt,[],BO);lames(F,cad[0],cad[1],u=>MM(1731.18,pt(u)+.02),yt,[],BO,{e:.18});
  for(const[a,b]of[[0,cad[0]],[cad[1],L]])for(const y of[1728.72,1731.12])F.b(a,b-a,.0,.055,y,y+.06,4,'#3b3632');
  // fond sombre derrière les baies, puis le quadrillage clair
  plan(F,[[cad[0],T-.3],[cad[1],T-.3],[cad[1],pt(cad[1])],[L/2,pt(L/2)],[cad[0],pt(cad[0])]],.004,METAL,lin('#1b1e21'));
  const U=[[1.05,2.35],[3.74,2.02],[6.1,2.25]];
  for(const[i,[u,w]]of U.entries()){if(i)fen(F,u,w,T+.02,2.33,{vo:'#34383c'});else fen(F,u,w,T+.02,2.33,{n:2,sd:.62});fen(F,u,w,1728.88,2.07,{n:2,sd:[.33,.72,.38][i]})}
  {const k=.012,N='#23272b',tr=(p,s)=>{const m_=p[0],n_=p[1];vitre(F,m_[0],n_[0]-m_[0],1731.42,m_[1],n_[1],k,s);for(const[a,b]of[[m_,n_],[[m_[0],1731.42],[n_[0],1731.42]],[[m_[0],1731.42],m_],[[n_[0],1731.42],n_]])if(Math.hypot(a[0]-b[0],a[1]-b[1])>.08)poutre(F.V(a[0],a[1],k+.015),F.V(b[0],b[1],k+.015),.05,.05,N,METAL)};
   const h=u=>pt(u)-.17;tr([[1.62,1731.46],[3.44,h(3.44)]],.6);tr([[L-3.44,h(L-3.44)],[L-1.62,1731.46]],.6);tr([[3.76,h(3.76)],[L/2,h(L/2)]],.55);tr([[L/2,h(L/2)],[L-3.76,h(L-3.76)]],.57)}
  const po=(u,w,y0,y1)=>F.b(u,w,.01,.15,y0,y1,2,va(CL,.1));
  for(const[u,w]of[[cad[0],.19],[3.41,.33],[5.77,.33],[cad[1]-.24,.24]])po(u,w,T-.3,u<1||u>8?1731.1:pt(u+(u>L/2?w:0))-.06);
  for(const[y,h]of[[1728.3,.56],[1730.97,.43]])F.b(cad[0],cad[1]-cad[0],.01,.17,y,y+h,2,va(CL,.08));
  for(const s of[0,1]){const x=u=>s?L-u:u;poutre(F.V(x(cad[0]-.02),pt(cad[0]),.09),F.V(x(L/2+.03),pt(L/2+.03),.09),.18,.2,CL)}
  // appliques noires
  for(const u of[2.1,7.6])F.b(u,.2,.17,.3,1728.5,1728.62,4,'#1f2224');
  // côté route de la crête : trois fentes hautes, une fenêtre basse ; les autres côtés ne sont vus sur aucune photo
  const HD=[[3.0,.52,1728.82,2.1],[5.36,.64,1728.8,2.1],[7.78,1.14,1728.78,2.1],[6.67,2.1,1727.05,1.02]],y1=()=>yE-.04;lames(D,0,D.L,()=>T-.5,()=>1728.7,HD,RO,{e:.26});lames(D,0,D.L,()=>1728.76,y1,HD,'#a57a57',{e:.26});D.b(0,D.L,0,.055,1728.7,1728.76,4,'#3b3632');for(const h of HD)fen(D,...h,{n:h[1]>.8?2:1,c:'#26201d'});
  lames(G,0,G.L,()=>T-.5,y1,[],RO,{e:.26,p:.15});G.b(0,G.L,0,.055,1728.7,1728.76,4,'#3b3632');lames(P,0,P.L,()=>T-.5,u=>yE+(yF-yE)*(1-Math.abs(u-P.L/2)/(P.L/2))-.05,[],RO,{e:.26,p:.15});
  // conduit de fumée, gouttières
  {const[x,z]=D.at(6.35,-2.9),y=K.yR(x,z);tube([[x,y-.1,z],[x,y+1.5,z]],.11,'#22252a',0,10);tube([[x,y+1.18,z],[x,y+1.42,z]],.15,'#2b2f34',0,10);tube([[x,y-.05,z],[x,y+.12,z]],.2,'#5a5f63',0,10)}
  for(const M of[D,G]){const y=yE-.05;poutre(M.V(-.1,y,.2),M.V(M.L+.1,y,.2),.11,.09,'#3a3f43',METAL)}
  tube([D.V(.12,T,.1),D.V(.12,yE-.1,.1)],.04,'#4a4e51',0,8);
    belvedere()},
 wa_terrasse(){graine(2734);terrasse();ardoiseMur()},
 // ---------------------------------------- maison au cadre gris
 wa_cadre(){graine(2735);const A=[-1416.56,-1751.05],B=[-1409.19,-1746.49],F=repere(A,B),L=F.L,CR=[-1402.06,-1758.01],CL=[-1409.43,-1762.57],D=repere(B,CR),G=repere(CL,A),P=repere(CR,CL),yE=1731.72,yF=1734.35,k0=-2.4,g=1723.02,y0=1725.35,y1=1726.25,ri=u=>yE+(yF-yE)*(1-Math.abs(u-L/2)/(L/2)),BA='#a18b75';
  // cadre : rives épaisses de panneaux gris, sous-face de bois miel, montant droit plein
  const eF=.86,eS=1.04,n=lin(CADRE),jo=sc(n,.55);for(const s of[0,1]){const x=u=>s?L-u:u,ord=(a,b,c,d)=>s?[b,a,d,c]:[a,b,c,d];for(const[a,b]of[[0,2.1],[2.1,L/2]]){Q(...ord(F.V(x(a),ri(a)-eF,.03),F.V(x(b-.012),ri(b)-eF,.03),F.V(x(b-.012),ri(b)-.02,.03),F.V(x(a),ri(a)-.02,.03)),METAL,sc(n,.97+.06*rn()))}
   T2(F.V(x(0),ri(0)-eF,.025),F.V(x(L/2),ri(L/2)-eF,.025),F.V(x(L/2),ri(L/2)-.03,.025),F.V(x(0),ri(0)-.03,.025),METAL,jo);
   // sous-face : lames parallèles à la façade
   const i0=s?.45:.0,N=17;for(let i=0;i<N;i++){const a=.03+(k0-.0-.03)*i/N,b=.03+(k0-.03)*(i+1)/N+.006,t=va('#bf7336',.26),e=k=>eF+(eS-eF)*(k-.03)/(k0-.03);T2(F.V(x(i0),ri(i0)-e(a),a),F.V(x(L/2),ri(L/2)-e(a),a),F.V(x(L/2),ri(L/2)-e(b),b),F.V(x(i0),ri(i0)-e(b),b),BOIS,t)}}
  // bout gauche de l'avant-toit
  T2(F.V(0,ri(0)-eS,k0),F.V(0,ri(0)-eF,.03),F.V(0,ri(0)-.04,.03),F.V(0,ri(0)-.04,k0),METAL,n);
  // montant droit : épaisseur de 42 cm, face intérieure grise
  F.b(L-.42,.42,k0,.03,y0,ri(L-.42)-.1,4,CADRE);
  // mur en retrait, bleu nuit : baies du haut en éventail, brise-soleil en bas
  const M=F,q=(u,w,ya,yb,k,c)=>M.b(u,w,k0-.02,k0+k,ya,yb,4,c);
  plan(M,[[-.0,y1],[L-.4,y1],[L-.4,ri(L-.4)-eS+.05],[L/2,yF-eS+.05],[0,ri(0)-eS+.05]],k0+.03,METAL,lin(NUIT));
  q(0,.3,y1,ri(0)-eS+.05,.045,CADRE);
  {const yb=1729.05,h=u=>ri(u)-eS-.42-.06*Math.abs(u-L/2)/2,K_=k0+.05;for(const[a,z]of[[1.28,4.22],[4.6,L-1.06]]){const n=[a,a+(z-a)/3+.05,a+(z-a)*2/3+.04,z];plan(M,a<4?[[a-.04,yb-.05],[z+.04,yb-.05],[z+.04,h(z)+.07],[a-.04,h(a)+.05]]:[[a-.04,yb-.05],[z+.04,yb-.05],[z+.04,h(z)+.05],[a-.04,h(a)+.07]],k0+.036,METAL,lin('#161b1f'));for(let i=1;i<4;i++){const u=n[i-1]+.05,w=n[i]-.05-u;vitre(M,u,w,yb+.04,h(u)-.05,h(u+w)-.05,K_,.32+.03*i);
     }for(const u of n)poutre(M.V(u,yb,k0+.07),M.V(u,h(u),k0+.07),.09,.08,'#1f262b',METAL);poutre(M.V(a,h(a),k0+.07),M.V(z,h(z),k0+.07),.08,.09,'#1f262b',METAL);poutre(M.V(a,yb,k0+.07),M.V(z,yb,k0+.07),.08,.09,'#1f262b',METAL);M.b(a-.06,z-a+.12,k0+.03,k0+.13,yb-.1,yb-.05,4,'#aeb3b3');const c=a<4?z:a;for(let j=1;j<3;j++){const u=a<4?n[j]:n[j],w=(z-a)/3;}
     const v=1730.72;for(let i=1;i<4;i++){const u=n[i-1],w=n[i];if(mm(h(u),h(w))>v+.12)M.b(u,w-u,k0+.05,k0+.1,v-.035,v+.035,4,'#1f262b')}}}
  store(M,1.28,2.95,y1+.05,2.1,k0+.05,'#3a464d');store(M,4.6,L-1.06-4.6,y1+.05,2.1,k0+.05,'#56626a');q(4.24,.34,y1,1728.9,.09,NUIT);q(.9,L-1.6,1728.42,1728.9,.06,NUIT);for(const[u,y]of[[.75,1728.6],[4.36,1728.6],[7.9,1728.6]])M.b(u,.12,k0+.06,k0+.16,y,y+.2,4,'#1f2224');
  // dalle du balcon : bandeau gris en trois panneaux, nez clair, garde-corps de verre sans montant
  for(const[a,b]of[[0,2.5],[2.5,6.2],[6.2,L]])M.b(a+.004,b-a-.008,-.02,.04,y0,y1,4,sc(n,.97+.06*rn()));M.b(.0,L-.42,k0,-.02,y0,y1-.01,9,'#c6c0b5');M.b(0,L-.42,-.12,.055,y1-.005,y1+.035,4,'#d9dbd8');M.b(.02,L-.46,k0,-.1,y1-.02,y1+.012,9,'#9b9a95');neige(M,.1,L-.7,k0+.1,-.2,y1);pas(M,0,L-.42,k0,0,y1);
  Q(M.V(0,y0,k0),M.V(0,y0,.03),M.V(0,y1,.03),M.V(0,y1,k0),METAL,n);
  {const h=1.08,e=-.05,S=[.05,1.08,2.05,3.1,4.2,5.35,6.45,L-.45];for(let i=1;i<S.length;i++){const a=S[i-1]+.008,b=S[i]-.008;verre2(M.V(a,y1+.03,e),M.V(b,y1+.03,e),M.V(b,y1+h,e),M.V(a,y1+h,e));M.b(a,b-a,e-.007,e+.007,y1+h,y1+h+.012,4,'#a9c0bd')}const I=repere(F.at(.05,k0),F.at(.05,-.05));verre2(I.V(0,y1+.03),I.V(I.L,y1+.03),I.V(I.L,y1+h),I.V(0,y1+h));I.b(0,I.L,-.007,.007,y1+h,y1+h+.012,4,'#a9c0bd')}
  X.choc(M,[[0,-.05],[L,-.05]],y0,y1+1.1);
  // rez-de-chaussée en retrait : enduit clair, garage et porte sombres
  const E='#ded8cd';M.b(.8,L-1.2,k0-.02,k0+.03,g-.5,y0,CREPI,E);M.b(.36,.46,k0,.0,g-.6,y0,CREPI,E);M.b(.36,.46,0,.03,g-.6,y0,4,CADRE);M.b(.35,.012,k0,.03,g-.6,y0,4,CADRE);
  M.b(L-.42,.42,-.42,.02,g-.6,y0,CREPI,'#e6e1d7');M.b(.82,L-1.24,k0,-.02,y0-.03,y0,CREPI,E);
  garage(M,1.56,4.64,g,2.12,k0+.06,'#2b333a',5);M.b(6.52,.98,k0+.03,k0+.07,g,g+2.12,4,'#262d33');M.b(6.62,.04,k0+.07,k0+.13,g+.25,g+1.85,4,'#c9ccca');M.b(.82,L-.82,k0,.12,g-.25,g,9,'#bdb8ad');
  // côté est : bardage gris-brun, bande d'ardoise, soubassement, escalier et palier
  const HD=[[6.86,.6,1729.35,1.8],[8.18,.53,1730.3,.85],[9.1,.55,1730.3,.85],[10.86,1.77,1730.05,1.12],[6.84,.52,1726.4,2.2],[8.24,1.3,1726.35,2.28],[10.82,1.86,1727.5,1.15]];
  lames(D,0,D.L,()=>y1,()=>1728.8,HD,BA,{e:.24});lames(D,0,D.L,()=>1728.84,()=>yE-.04,HD,BA,{e:.24,k:.055});D.b(0,D.L,.03,.07,1728.78,1728.84,4,'#6f6258');
  for(const[i,h]of HD.entries())i===5?(D.b(h[0],h[1],-.01,.03,h[2],h[2]+h[3],4,'#2f3b45'),D.b(h[0]+.42,.42,.03,.045,h[2]+.2,h[2]+h[3]-.15,4,'#5d7182')):fen(D,...h,{n:h[1]>1?2:1,c:'#2a2624'});
  const S=u=>sol(D,u,.35)-.45;fond(D,.44,D.L,u=>u<2.84?1725.58:S(u),()=>y1,CIMENT,lin('#55544f'),.008);ardoise(D,.44,2.84,()=>1725.58,()=>y1,ARD);ardoise(D,2.84,D.L,S,()=>y1,ARD);D.b(2.36,.48,-.02,.03,g-.6,1725.58,CREPI,E);D.b(.42,1.94,-.2,.02,y0-.02,1725.58,CREPI,E);
  {const a=4.55,z=8.95,N=11,t=1726.32,b=S(a)+.45,p=(z-a)/N,r=(t-b)/N;for(let i=0;i<N;i++){const y=b+r*(i+1);D.b(a+p*i,p+.02,.1,1.25,mm(y-.25,S(a+p*i)),y,9,va('#a39f96',.1));pas(D,a+p*i,p,.1,1.25,y)}D.b(z,D.L+1.2-z,.04,2.7,b-.6,t,9,'#a7a297');pas(D,z,D.L+1.2-z,.04,2.7,t);neige(D,z,D.L+1.2-z,.1,2.6,t);
   const W=repere(D.at(z-.1,2.72),D.at(D.L+1.2,2.72)),y_=u=>sol(W,u,.4)-.3;opus(W,0,W.L,y_,()=>t+.02,.55,['#a89a85','#b5a78f','#968a78','#c0b299'],{e:.12});const W2=repere(D.at(D.L+1.22,2.72),D.at(D.L+1.22,-.6)),y2=u=>sol(W2,u,.4)-.3;opus(W2,0,W2.L,y2,()=>t+.02,.55,['#a89a85','#b5a78f','#968a78','#c0b299'],{e:.12});X.choc(D,[[z,2.7],[D.L+1.2,2.7]],b,t)}
  D.b(12.55,.85,.1,.42,1726.4,1726.98,4,'#d7d8d4'); // pompe à chaleur
  // côté ouest et arrière
  const HG=[[1.1,2.72,1730.22,.86],[1.9,1.95,1727.65,.85]],kz=G.L+k0;lames(G,0,kz,u=>MM(y1-.3,sol(G,u,.3)-.4),()=>1728.55,HG,BA,{e:.24});lames(G,0,kz,()=>1728.62,()=>yE-.04,HG,BA,{e:.24,k:.055});G.b(0,kz,.03,.08,1728.52,1728.62,4,'#6f6258');for(const h of HG)fen(G,...h,{n:2,c:'#2a2624',vo:'#3a3f43'});tube([G.V(kz-.08,1726.2,.1),G.V(kz-.08,yE-.1,.1)],.045,'#2c3033',0,8);ardoise(G,0,G.L-.1,u=>sol(G,u,.3)-.4,()=>y1-.3,ARD);G.b(kz,-k0,0,.03,y0,y1,4,CADRE);
  const HP=[[2.75,.88,1729.15,2.2],[5.25,.85,1729.4,1.95]];lames(P,0,P.L,u=>sol(P,u,.3)-.3,u=>yE+(yF-yE)*(1-Math.abs(u-P.L/2)/(P.L/2))-.05,HP,BA,{e:.24,p:.15});for(const h of HP)fen(P,...h,{c:'#2a2624'});
  for(const N of[D,G])poutre(N.V(-.0,yE-.06,.13),N.V(N===D?N.L:N.L-.0,yE-.06,.13),.11,.09,'#3a3f43',METAL);tube([D.V(.1,g-.2,.1),D.V(.1,yE-.1,.1)],.045,'#2c3033',0,8)},
 // ------------------------------------------------ garages 2706 sous le 673 et mur rond de la maison (à brancher après ve_miel)
 wa_garages(){graine(2706);const A=1700,M=repere([-1513.9,-1795.2],[-1506.75,-1794.6]),T=1728.45,g=1726.2,yH=1728.03;
  // béton usé : piles, linteau, dalle
  for(const[u,w]of[[0,.93],[3.15,.55],[5.96,1.26]]){M.b(u,w,-.25,.03,g-.5,yH,9,va(CI_,.06));fin(()=>{for(let i=0;i<5;i++){const a=u+.03+(w-.3)*rn(),b=yH-1.5*rn()-.25,x=.12+.16*rn(),y=.1+.14*rn();Q(M.V(a,b-y,.034),M.V(a+x,b-y*.8,.034),M.V(a+x*.9,b,.034),M.V(a+.03,b+.02,.034),CREPI,va(rn()<.5?'#a39c8c':'#7b7b77',.12))}})}
  M.b(0,7.22,-.25,.035,yH,T-.2,9,'#83827c');M.b(-.12,7.45,-.3,.26,T-.2,T,9,'#a19c92');neige(M,-.05,7.3,-.25,.2,T,.05);pas(M,-.12,7.45,-.3,.25,T);
  fin(()=>{for(const[u,w,h]of[[3.17,.5,.75],[5.98,1.2,.85]])lits({V:(q,v,e=0)=>M.V(q,v,.03+e)},u,u+w,()=>g-.25,s=>g+h+.1*Math.sin(s*5),BRUNG,{h:.2,e:.035})});
  M.b(.9,5.1,-.2,.02,g-.5,g+.012,9,'#8d897f');
  // portes : quatre vantaux de planches couchées, brun rouge en haut, noircies puis grises en bas
  for(const[u,w]of[[.95,2.18],[3.72,2.22]]){M.b(u-.03,w+.06,-.16,-.1,g-.3,yH,2,'#1b1412');const n=11,h=yH-.03-g,tein=t=>t>.62?'#5b2e1f':t>.42?'#47271d':t>.26?'#2b2321':'#5a5751';for(let i=0;i<4;i++){const a=u+w*i/4+.012,l=w/4-.024;for(let j=0;j<n;j++)M.b(a+.06,l-.12,-.1,-.075,g+h*j/n+.005,g+h*(j+1)/n-.004,2,va(tein((j+.5+(rn()-.5)*1.4)/n),.32));for(const x of[a,a+l-.07])for(let j=0;j<3;j++)M.b(x,.07,-.1,-.055,g+h*j/3,g+h*(j+1)/3,2,va(['#4a4643','#38241d','#54291c'][j],.2));M.b(a,l,-.1,-.05,yH-.15,yH-.03,2,va('#54291c',.2))}}
  M.b(1.65,.17,-.06,-.02,g+1.2,g+1.42,4,'#3a3c3d');
  // planche de rive grise, au bas ondulé
  {const n=38,a0=-.2,w=7.55/n,c=lin('#8d877d');for(let i=0;i<n;i++){const a=a0+w*i,b=a+w,f=u=>T-.27+.018*Math.sin(u*5.1)+.012*Math.sin(u*11.7);Q(M.V(a,f(a),.3),M.V(b,f(b),.3),M.V(b,T+.03,.3),M.V(a,T+.03,.3),BOIS,i%7?c:va(c,.12))}Q(M.V(a0,T+.03,.3),M.V(a0+7.55,T+.03,.3),M.V(a0+7.55,T+.03,.26),M.V(a0,T+.03,.26),BOIS,c)}
  // barrière de bois grisé : trois lisses devant les poteaux
  barriere(M,[-.05,1.75,3.6,5.45,7.2],()=>T,.24,1.05,[.2,.58,.97],VB,{d:.22,e:.12});X.choc(M,[[-.15,.25],[7.3,.25]],T-.4,T+1.05);
  {const Z=repere(M.at(-.05,-2.6),M.at(-.05,.2));barriere(Z,[0,1.4,2.8],()=>T,0,1.0,[.2,.58,.95],VB);X.choc(Z,[[0,0],[2.8,0]],T-.2,T+1)}
  // escalier de gauche, son mur de béton et sa main courante
  {const k0=.55,n=13,y=i=>g+(T-g)*(i+1)/n;for(let i=0;i<n;i++){const k=k0-.29*i;M.b(-1.05,.98,k-.31,k,y(i)-.45,y(i),9,va('#99948a',.12));pas(M,-1.05,.98,k-.29,k,y(i));if(i%2)neige(M,-1,.9,k-.28,k-.02,y(i),.04)}const f=k0-.29*n;M.b(-1.05,1.1,f-1,f+.02,T-.4,T,9,'#99948a');pas(M,-1.05,1.1,f-1,f,T);
   for(let i=0;i<4;i++)M.b(-1.42,.36,-.7-.95*(i+1),-.7-.95*i,g-.4,1728.8+.18*i,9,va('#9c9280',.08));X.choc(M,[[-1.24,-.7],[-1.24,-4.5]],g,1729.2);
   tube([M.V(-1.0,g+.05,.62),M.V(-1.0,g+.75,.5),M.V(-1.0,T+.85,-3.2)],.022,'#8b8880',0,6);M.b(.2,.24,.12,.34,g-.2,g+.52,9,'#c6c1b4')}
  // mur de pierre à droite et bout de barrière qui monte
  murM([M.at(7.22,.02),M.at(9.0,.1)],s=>1728.85+.22*s,BRUNG,{j:'#625a4d',d:'#7d7568',h:.26,b:()=>g-.35});barriere(M,[7.25,8.65],u=>li([[7.25,T],[8.65,1729.2]],u),-.1,1.02,[.25,.6,.95],'#857c70');
  // fond de la terrasse : mur de moellons, contrefort en biais, mur de l'escalier
  murM([[-1512.9,-1802.6],[-1506.2,-1802.3]],s=>1733.3+.045*s,BRUNG,{j:'#625a4d',d:'#7d7568',b:()=>1728.1});murM([[-1514.7,-1802.68],[-1513.45,-1802.62]],s=>1732.2+.3*s,BRUNG,{j:'#625a4d',d:'#7d7568',b:()=>1728.1});
  {const N=repere([-1512.9,-1802.6],[-1506.2,-1802.3]),d=1.35,h0=1733.35,h1=1732.0,b=1728.2,c=lin('#7d7465'),V=N.V,a=-.58,z=0;Q(V(a,b,d),V(z,b,d),V(z,h1,d),V(a,h1,d),CREPI,c);Q(V(z,b,d),V(z,b,0),V(z,h0,0),V(z,h1,d),CREPI,sc(c,.95));Q(V(a,b,0),V(a,b,d),V(a,h1,d),V(a,h0,0),CREPI,sc(c,.95));Q(V(a,h1,d),V(z,h1,d),V(z,h0,0),V(a,h0,0),CREPI,sc(c,1.08));X.choc(N,[[a,0],[a,d],[z,d],[z,0]],b,h1)}
  const R=repere([-1505.2,-1807.2],[-1506.2,-1796]),L=R.L,ys=[[-.3,1728.45],[.6,1729.25],[4,1731.95],[8.3,1734.7],[11.25,1737.3]],y=s=>li(ys,s),tp=s=>li([[.6,1730.3],[4,1732.55],[8.3,1735.0],[11.25,1737.75]],s);
  // R : u de la maison vers la rue, face tournée vers la terrasse (ouest) ; s = distance depuis la rue
  {const u=s=>L-s,tf=v=>tp(L-v),wl=L-.6,bo=()=>1728.1;fond(R,0,wl,bo,tf,CIMENT,lin('#625a4d'));fin(()=>lits(R,0,wl,s=>MM(1728.1,sol(R,s,.5)-.4),tf,BRUNG,{h:.31}));corps(R,0,wl,bo,tf,.32,CIMENT,'#7d7568','#8a8274');
   const n=50,S0=-.3,S1=11.25,w=(S1-S0)/n;for(let i=0;i<n;i++){const s=S0+w*i,h=y(s+w*.6);R.b(u(s+w),w+.01,-1.35,-.32,h-.45,h,1,va('#7f7668',.18));pas(R,u(s+w),w,-1.35,-.32,h);if(i%2)neige(R,u(s+w),w,-1.3,-.37,h,.04)}
   // rampe de bois clair sur le mur, tube recourbé en bas
   barriere(R,[.75,2.1,3.45,4.8,6.15,7.5,8.85,10.2,11.15].map(u).reverse(),tf,-.16,.8,[.22,.7],'#b3a796',{d:.05,e:.11});tube([R.V(u(.3),1729.6,-.4),R.V(u(.35),1730.9,-.4),R.V(u(.7),1731.2,-.4),R.V(u(4),1733.4,-.4)],.022,'#8a867e',0,6);X.choc(R,[[u(11.2),-.16],[u(.6),-.16]],1728,1738)}
  // grand mur du haut, arrondi à gauche ; passage de l'escalier, puis pan de droite
  const H=1740.3;murM([[-1514.9,-1811.2],[-1514.5,-1809.2],[-1513.6,-1807.9],[-1512.3,-1807.4],[-1505.45,-1807.35]],()=>H,BRUNG,{h:.35,ep:.5});
  murM([[-1504.3,-1807.3],[-1498.2,-1807.3],[-1496.2,-1807.9],[-1494.8,-1809.3],[-1494,-1812]],s=>li([[0,1738.5],[3,1740.2]],s),BRUNG,{h:.35,ep:.4});
  murM([[-1505.45,-1809.1],[-1500.4,-1809.1]],()=>H,BRUNG,{h:.35,ep:.3,b:s=>1737+.55*s});murM([[-1505.45,-1807.35],[-1505.45,-1809.1]].reverse(),()=>H,BRUNG,{h:.35,ep:.3,b:()=>1736.9});
  {const Z=repere([-1505.5,-1807.9],[-1500.4,-1807.9]);Z.b(0,1.25,-1.2,.65,1736.8,1737.4,1,'#968c7c');pas(Z,0,1.25,-1.2,.65,1737.4);const n=16;for(let i=0;i<n;i++){const h=1737.4+2.85*(i+1)/n;Z.b(1.25+i*.24,.25,-1.2,-.0,h-.5,h,1,va('#968c7c',.16));pas(Z,1.25+i*.24,.25,-1.2,0,h)}}
  const D='#4a3a2e',bar=(P,t,sg=.25)=>{for(let i=1;i<P.length;i++){const M=repere(P[i-1],P[i]),n=MM(1,Math.round(M.L/1.9)),us=[];for(let j=0;j<=n;j++)us.push(M.L*j/n);barriere(M,us,t(i,M),-sg,.95,[.3,.6,.88],D);X.choc(M,[[0,-sg],[M.L,-sg]],H-1,H+1)}};
  bar([[-1514.9,-1811.2],[-1514.5,-1809.2],[-1513.6,-1807.9],[-1512.3,-1807.4],[-1505.45,-1807.35]],()=>()=>H);bar([[-1504.3,-1807.3],[-1501.3,-1807.3],[-1498.2,-1807.3],[-1496.2,-1807.9],[-1494.8,-1809.3],[-1494,-1812]],(i,M)=>i===1?u=>1738.5+1.7*u/M.L:()=>1740.2);
  poteauBois(-1517.6,-1795.0)},
 // ------------------------------------------------ mur, portillon et escalier entre le garage 1642 et le chalet 1635 (à brancher après ve_sapins)
 wa_portillon(){graine(1642);const S=repere([-1598.45,-1796.72],[-1590.9,-1795.6]),g=1725.05,G='#7d7265',t=u=>li([[.4,1726.85],[3,1727.05],[7,1727.3]],u);
  murM([S.at(.45,0),S.at(6.95,0)],s=>t(s+.45),GRISP,{op:.36,e:.06,g:.03,j:'#8f897c',b:()=>1724.6});{const Z=repere(S.at(6.95,0),S.at(6.95,-1.7));fond(Z,0,1.7,()=>1724.8,()=>t(6.95),CIMENT,lin('#8a8478'));fin(()=>opus(Z,0,1.7,()=>1724.8,()=>t(6.95),.36,GRISP,{e:.05}))}
  // coffrets et regard au pied du mur
  S.b(4.73,.34,.02,.09,1725.28,1726.33,4,'#cfc6ae');fin(()=>{S.b(4.75,.3,.09,.095,1725.78,1725.8,4,'#8d8775');S.b(.92,.22,.03,.08,1726.08,1726.24,4,'#b8b4a6');S.b(3.35,.14,.03,.07,1724.95,1725.17,9,'#23211e')});
  // deux marches, portillon de bois à barreaux entre deux poteaux
  S.b(6.95,1.75,.05,.62,1724.4,1724.98,9,'#aaa292');S.b(6.95,1.5,-.35,.25,1724.5,1725.17,9,'#b0a898');pas(S,6.95,1.75,.05,.62,1724.98);pas(S,6.95,1.5,-1.2,.25,1725.17);
  {const y=1725.24,h=1.2;for(const u of[7.02,8.3])S.b(u,.13,-.12,.02,1725.1,y+h+.22,2,va(G,.1));for(const[a,w]of[[7.17,.5],[7.72,.56]]){for(const u of[a,a+w-.08])S.b(u,.08,-.09,-.03,y,y+h,2,va(G,.2));for(const v of[.06,.8,1.08])S.b(a,w,-.085,-.035,y+v,y+v+.09,2,va(G,.2));fin(()=>{const n=3;for(let i=0;i<n;i++)S.b(a+.08+(w-.16)*(i+.5)/n-.025,.05,-.075,-.045,y+.15,y+.8,2,va(G,.25))})}X.choc(S,[[7.0,-.06],[8.4,-.06]],1725,1726.6)}
  // montée derrière le portillon et mur de soutènement de l'escalier, côté talus
  {const C=repere([-1590.5,-1795.3],[-1570.5,-1792.6]);C.b(-1.1,1.75,-1.65,-.05,1724.9,1725.62,9,'#a39b8d');for(let i=0;i<2;i++)S.b(6.97,1.4,-.35-.3*(i+1),-.35-.3*i,1724.9,1725.17+.15*(i+1),9,va('#a39b8d',.08));pas(C,-1.1,1.75,-1.65,-.05,1725.62);murM([C.at(-1.1,-1.68),C.at(6.9,-1.68)],s=>li([[0,1727.4],[2,1727.7],[6.2,1729.6],[8,1730.1]],s),GRISP,{op:.4,e:.05,ep:.35,j:'#8f897c',b:()=>1725.2})}
  // poteau électrique au ras du mur, gaine blanche
  {const p=S.at(6.15,.32);poteauBois(p[0],p[1],7.8);const q=S.at(6.4,.5);tube([[q[0],g-.2,q[1]],[q[0]+.12,g+2.9,q[1]-.12]],.028,'#dcdbd5',0,6)}},
 // ------------------------------------------------ annexe blanche du 1249 : baies d'atelier, auvent et acrotère (à brancher après vu_atelier)
 wa_baies(){graine(1249);const E=m(17),D=m(0),L=E.L,BL='#e9e8e4',y0=1724.4,y1=1725.62;
  for(const[a,z,n]of[[.32,4.86,6],[5.3,9.63,6]]){vitre(E,a+.05,z-a-.1,y0+.05,y1-.04,y1-.04,.02,.35);E.b(a,z-a,.0,.1,y0-.05,y0+.04,9,'#c9c6bf');E.b(a,z-a,0,.06,y1-.05,y1+.02,4,'#b9bcba');for(let i=0;i<=n;i++)E.b(a+(z-a-.05)*i/n,.05,.015,.065,y0,y1,4,'#c3c6c4')}
  for(const[a,z]of[[10,13.6],[14.35,17.8],[18.65,21.8],[22.65,26.05]]){E.b(a,z-a,.004,.012,1725.18,y1,4,'#1d1f21');E.b(a,z-a,.0,.05,1725.13,1725.19,CREPI,BL)}
  // petite fenêtre du retour
  vitre(D,.86,.74,1725.12,1725.62,1725.62,.02,.4);for(const u of[.8,1.56])D.b(u,.08,0,.05,1725.06,1725.68,4,'#8b8f8e');for(const y of[1725.06,1725.62])D.b(.8,.84,0,.05,y,y+.06,4,'#8b8f8e');
  // auvent mince, puis bandeau plein blanc à joints
  E.b(-.72,L+1.4,-.2,.75,1725.68,1726.0,CREPI,BL);E.b(-.72,L+1.4,-.3,.62,1726.0,1726.06,9,'#cfccc4');D.b(-.2,D.L+.9,-.2,.72,1725.68,1726.0,CREPI,BL);neige(E,-.65,L+1.2,0,.6,1726.06,.06);
  E.b(-.1,L+.15,-.2,.0,1726.0,1727.45,CREPI,BL);D.b(0,D.L+.1,-.2,.0,1726.0,1727.45,CREPI,BL);for(let i=1;i<7;i++)E.b(L*i/7,.05,.0,.01,1726.08,1727.42,4,'#8d9296');
  // main courante brune au coin du toit
  fin(()=>{const h=1727.45;tube([D.V(.2,h+.3,-.15),D.V(D.L,h+.3,-.15)],.03,'#6a4a40',0,6);tube([E.V(0,h+.3,-.15),E.V(2.6,h+.3,-.15)],.03,'#6a4a40',0,6);for(const p of[D.V(.2,h,-.15),D.V(1.2,h,-.15),E.V(1.3,h,-.15),E.V(2.6,h,-.15)])rondin(p,[p[0],h+.3,p[2]],.02,'#6a4a40',6)})},
 // ------------------------------------------------ 722 : petit poste enterré au bord de la voie 8, murs en aile et garde-corps blanc
 wa_abri(){graine(722);const M=m(1),L=M.L,g=1722.25,C='#d6cab8',T=1725.98,mur=(P,t,c)=>{const e=.22;for(let i=1;i<P.length;i++){const A=repere(P[i-1],P[i]),s0=i===1?0:repere(P[0],P[1]).L,f=s=>t(s0+s),b=s=>mm(sol(A,s,.3),sol(A,s,-.5),f(s)-.3)-.4;fond(A,0,A.L,b,f,CREPI,lin(c));corps(A,0,A.L,b,f,e,CREPI,c,'#b5ab99')}};
  // façade : porte de tôle blanche, pavés de verre, plaque
  M.b(1.0,1.2,0,.05,g+.02,g+2.05,4,'#d5d4cf');M.b(.94,.06,0,.07,g,g+2.1,4,'#b9bab6');M.b(2.2,.06,0,.07,g,g+2.1,4,'#b9bab6');M.b(.94,1.32,0,.07,g+2.05,g+2.11,4,'#b9bab6');M.b(.6,2.0,0,.4,g-.4,g,9,'#a7a196');pas(M,.6,2,0,.4,g);
  const v=mm(2.75,L-1.1);M.b(v,.95,0,.03,g+1.32,g+2.02,9,'#8f8a80');M.b(v,.6,0,.045,g+.68,g+1.2,4,'#c6c6c1');fin(()=>{M.b(2.08,.05,.05,.1,g+.95,g+1.07,4,'#4a4d50');M.b(1.03,1.1,.05,.054,g+.03,g+.12,4,'#7a4a36');for(let i=0;i<5;i++)for(let j=0;j<4;j++)M.b(v+.03+i*.18,.165,.03,.045,g+1.35+j*.162,g+1.5+j*.162,4,va('#a9b7b4',.12));for(let i=0;i<8;i++)M.b(.05+i*(L-.1)/7.2,.1,0,.5,1724.98,1725.12,2,va('#3d332c',.1))});
  // dalle de la terrasse au niveau de la route du haut, garde-corps blanc à barreaux
  M.b(-.15,L+.3,-3.6,-1.2,1725.1,T,9,'#a59f94');pas(M,-.15,L+.3,-3.6,-1.2,T);neige(M,-.1,L+.2,-3.5,-1.3,T,.06);
  const barres=(A,y)=>{const w=A.L,n=Math.round(w/.15);for(const h of[.08,.98])poutre(A.V(0,y(0)+h,0),A.V(w,y(w)+h,0),.04,.04,'#e2e0da',METAL);for(const u of[0,w])A.b(mm(MM(0,u-.02),w-.04),.04,-.02,.02,y(u)-.1,y(u)+1.0,4,'#e2e0da');fin(()=>{for(let i=1;i<n;i++){const u=w*i/n;A.b(u-.011,.022,-.011,.011,y(u)+.08,y(u)+.98,4,'#e2e0da')}});X.choc(A,[[0,0],[w,0]],mm(y(0),y(w))-.2,MM(y(0),y(w))+1)};
  barres(repere(M.at(-.1,-1.28),M.at(L+.1,-1.28)),()=>T);
  // murs en aile dans le talus : sud, puis nord
  const s=[-1375.75,-1769.5],n=[-1379.6,-1771.3];mur([n,s],u=>li([[0,1726.1],[1.05,1725.8],[1.95,1725.35],[4.25,1723.75]],u),'#cdb48c');barres(repere([-1379.55,-1771.4],[-1377.85,-1770.6]),u=>li([[0,1726.15],[1.05,1725.85],[1.9,1725.45]],u));
  mur([[-1373.3,-1775.5],[-1376,-1777.3]],u=>li([[0,1723.8],[1.1,1724.3],[3.25,1726.0]],u),'#c4b295');barres(repere([-1374.7,-1776.4],[-1376,-1777.25]),u=>1725.2+.55*u)},
 // ------------------------------------------------ 2191 : édicule bas au bord de la voie 29, porte à lames et pilier d'angle
 wa_poste(){graine(2191);const S=m(2),E=m(1),b=mm(sol(S,.5,.4),sol(S,1.2,.4));S.b(.2,.85,0,.05,b,b+1.95,4,'#8f9592');fin(()=>{for(let i=0;i<18;i++)S.b(.26,.73,.05,.065,b+.12+i*.098,b+.19+i*.098,4,va('#a2a7a4',.08))});S.b(1.12,.12,0,.05,b-.3,b+2.0,CREPI,'#cdbfa9');const y=u=>toitY(S,u,-.1)-.3;S.b(S.L-.34,.34,0,.07,sol(S,S.L-.2,.3)-.3,y(S.L-.2),CREPI,'#c0aa97');E.b(0,.34,0,.07,sol(E,.2,.3)-.3,y(S.L-.2),CREPI,'#c0aa97')},
 }};
