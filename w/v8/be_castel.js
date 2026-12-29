// Rue du Souvenir Français, rue du Castel et haut de la rue des Plattes, Beuil : 305 (grande maison à pignon), sa tourelle, 811, 2380, 2379, 2394, 784, 2367 et son annexe 2365, 787.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude. Noms mb : c305, ctour, c811, c2380, c2379, c2394, c784, c2367, c2365, c787.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ME=4,SN=5,PT=9,HP=2,TAU=Math.PI*2,FER='#2b2826',ROUI='#6a4434',ZINC='#7f8588';
export const R={csf:[0,0,250,92],ccas:[260,0,250,92],cpla:[520,0,250,92]};
export const H=94;
export const dessine=(g,Y)=>{const F='"Arial Narrow",Arial,sans-serif',pl=(x,a,b,n)=>{g.fillStyle='#efe9df';g.fillRect(x,Y,250,92);g.fillStyle='#6e2a24';g.fillRect(x+5,Y+5,240,82);g.fillStyle='#efe9df';g.beginPath();g.moveTo(x+15,Y+14);g.lineTo(x+43,Y+14);g.lineTo(x+43,Y+34);g.lineTo(x+29,Y+44);g.lineTo(x+15,Y+34);g.fill();g.textAlign='center';g.font='700 27px '+F;g.fillText(a,x+140,Y+38);g.font='700 '+n+'px '+F;g.fillText(b,x+125,Y+74,226)};
 pl(0,'RUE DU','SOUVENIR FRANÇAIS',28);pl(260,'Rue du','CASTEL',32);pl(520,'Rue','des PLATTES',32)};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 const lit=(W,s0,s1,yb,yt,c,no=[],ep=.4)=>{const k=lin(c),U=new Set([s0,s1]);for(let s=s0+.4;s<s1-.05;s+=.4)U.add(s);for(const n of no)for(let i=0;i<=10;i++)U.add(n.s-n.w/2*Math.cos(i/10*Math.PI));const u=[...U].sort((a,b)=>a-b);
  const f=(a,b,y0,y1,y2,y3)=>Q(W.V(a,y0),W.V(b,y1),W.V(b,y2),W.V(a,y3),CIMENT,sc(k,.93+.12*rn()));
  for(let i=1;i<u.length;i++){const a=u[i-1],b=u[i];if(b-a<.003)continue;const c=(a+b)/2,n=no.find(n=>Math.abs(c-n.s)<n.w/2);if(n){f(a,b,yb(a),yb(b),n.y,n.y);f(a,b,vo(n,a),vo(n,b),yt(b),yt(a));const g=sc(lin(n.c??'#5d5348'),.8);Q(W.V(a,n.y,-n.d),W.V(b,n.y,-n.d),W.V(b,vo(n,b),-n.d),W.V(a,vo(n,a),-n.d),PIERRE,g);Q(W.V(a,vo(n,a),-n.d),W.V(b,vo(n,b),-n.d),W.V(b,vo(n,b)),W.V(a,vo(n,a)),PIERRE,sc(g,.75));Q(W.V(a,n.y),W.V(b,n.y),W.V(b,n.y,-n.d),W.V(a,n.y,-n.d),PIERRE,sc(g,1.5))}else f(a,b,yb(a),yb(b),yt(b),yt(a));Q(W.V(a,yt(a)),W.V(b,yt(b)),W.V(b,yt(b),-ep),W.V(a,yt(a),-ep),CIMENT,k)}
  for(const n of no)for(const s of[-1,1]){const x=n.s+s*n.w/2;Q(W.V(x,n.y,-n.d),W.V(x,n.y),W.V(x,n.y+n.h),W.V(x,n.y+n.h,-n.d),PIERRE,sc(lin(n.c??'#5d5348'),.9))}
  for(const s of[s0,s1])Q(W.V(s,yb(s),-ep),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-ep),CIMENT,k)};
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.14+.22*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.78+.24*rn())]}),c=W.V(x+(rn()-.5)*.05,y+(rn()-.5)*.04,e*(.98+.2*rn())),v=q=>W.V(q[0],q[1],q[2]??-.01);
  for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(c,v(a),v(b),v(d),PIERRE,sc(k,.94+.12*rn()))}};
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 const moellons=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.82;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=Math.min(y0,yb(s));y1=Math.max(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t){const f=.62;G.push([s+(rn()-.5)*t*f,y+(rn()-.5)*ho*f])}
  const ga=(o.g??.022)/2;for(const c of G){const s=Math.min(s1,Math.max(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>dans(n,c[0],c[1],.05)))continue;
   let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.6)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(Math.min(s1,s+.1))-f(Math.max(s0,s-.1)))/(Math.min(s1,s+.1)-Math.max(s0,s-.1)),ma=Math.abs(pe(yt,s))>1.2?0:pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.01);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);for(const q of o.cp??[])p=coupe(p,...q);
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;p=p.flatMap((q,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],m=(z,t)=>[q[0]+(z[0]-q[0])*t,q[1]+(z[1]-q[1])*t],d=(Math.hypot(a[0]-q[0],a[1]-q[1])<.05||Math.hypot(b[0]-q[0],b[1]-q[1])<.05);return d?[q]:[m(a,.24),m(b,.24)]});pierre(W,p,(o.e??.06)*(.45+.4*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
  for(const n of no)claveaux(W,n,o.cl??cols,o.lc??.16,(o.e??.06)+.03)};
 const claveaux=(W,n,cols,l,e)=>{const R=n.w/2,N=Math.max(5,Math.round(Math.PI*(R+n.r)/2/.16)),k=()=>sc(lin(cols[rn()*cols.length|0]),.85+.35*rn()),P=(a,x)=>[n.s-Math.cos(a)*(R+x),n.y+n.h+Math.sin(a)*(n.r+x)];
  for(let i=0;i<N;i++){const a=i/N*Math.PI+.03,b=(i+1)/N*Math.PI-.03,q=l*(.85+.35*rn());pierre(W,[P(b,-.01),P(a,-.01),P(a,q),P(b,q)],e,k())}
  for(const s of[-1,1])for(let y=n.y;y<n.y+n.h-.05;y+=.2){const q=l*(.8+.5*rn()),x=n.s+s*(R-.01),z=x+s*q,h=Math.min(y+.185,n.y+n.h);pierre(W,s>0?[[x,y],[z,y],[z,h],[x,h]]:[[z,y],[x,y],[x,h],[z,h]],e,k())}pierre(W,[[n.s-R-.1,n.y-.1],[n.s+R+.1,n.y-.1],[n.s+R+.1,n.y],[n.s-R-.1,n.y]],e+.04,k())};
 // façade i, u compté depuis c au bord gauche du mur ; dégagements communs
 const dec=(M,c)=>({...M,at:(u,k=0)=>M.at(u-c,k),V:(u,y,k=0)=>M.V(u-c,y,k),r:(u,...a)=>M.r(u-c,...a),b:(u,...a)=>M.b(u-c,...a),ens:(u,...a)=>M.ens(u-c,...a)});
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 // deux vantaux fermés dans la baie, ou ouverts contre le mur
 const ferme=(O,h,c,o={})=>{const w=h.w/2;for(const s of[0,1])O.volet(h.u+.01+s*w,w-.015,h.y+.01,h.h-.02,o.k??-.05,c,{p:o.p??.12,pent:s?-1:1,bar:o.bar})};
 const ouvre=(O,h,l,c,o={})=>{const y=h.y-.02,H=h.h+.04;if(o.g!==0)O.volet(h.u-l-.02,l,y,H,.045,c,{p:.13,pent:1});if(o.d!==0)O.volet(h.u+h.w+.02,l,y,H,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,c,o);
 // lampe de rue ronde et aplatie au bout d'une crosse
 const lampe=(M,u,y,k)=>{tube([M.V(u-.05,y+.1,.0),M.V(u-.02,y+.18,k*.4),M.V(u,y+.1,k*.75)],.022,'#8a8f92',0,6);fin(()=>{roche(K,M,u-.2,u+.2,k*.6,k*.6+.52,y-.1,y+.12,METAL,lin('#b9bab4'),.105,0);roche(K,M,u-.15,u+.15,k*.6+.06,k*.6+.46,y-.17,y-.07,METAL,lin('#d9d8cf'),.045,0)})};
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const gout=(M,u0,u1,y,k,c=ZINC)=>tube([M.V(u0,y,k),M.V(u1,y,k)],.07,c,1,7);
 // garde-corps de barreaux droits : p points [u,k], y0 dalle au point, h
 const barreaux=(M,p,y,h,c,o={})=>{const W=chemin(M,p),n=Math.max(1,Math.round(W.L/(o.p??.13))),r=(a,b,v0,v1,e)=>T2(W.V(a,y(a)+v0,e),W.V(b,y(b)+v0,e),W.V(b,y(b)+v1,e),W.V(a,y(a)+v1,e),PT,H(c));
  for(let s=0;s<W.L-.01;s+=.8){const e=Math.min(W.L,s+.8);r(s,e,h-.045,h,0);r(s,e,.09,.12,0)}for(let s=0;;s+=o.pot??1.5){const a=Math.min(s,W.L);tube([W.V(a,y(a)-.1),W.V(a,y(a)+h)],.022,c,0,5);if(a>=W.L)break}
  fin(()=>{for(let j=0;j<=n;j++){const s=W.L*j/n;r(Math.max(0,s-.007),Math.min(W.L,s+.007),.1,h-.03,0)}});return W};
 // lucarne à deux pans : c axe, w mur, kf façade, yb bas, yp pied et ya faîte du toit, d débord, q(y) : k du grand toit à l'altitude y
 const lucarne=(M,O,{c,w,kf,yb,yp,ya,d,a,q,mur,tole,rive,tuile})=>{const kt=q(yp)-.05,ka=q(ya)-.05,g=kf+d,s=(ya-yp)/a,ym=yp+(a-w/2)*s-.06,cm=H(mur);
  O.b(c-w/2,w,kf-.08,kf,yb,ym,BOIS,mur);quad(M.V(c+w/2,ym,kf),M.V(c-w/2,ym,kf),M.V(c,ya-.09,kf),M.V(c,ya-.09,kf),HP,cm);
  const kb=q(yb)-.02,kh=q(ym)-.02;for(const e of[-1,1]){const u=c+e*w/2;T2(M.V(u,yb,kf),M.V(u,yb,kb),M.V(u,ym,kh),M.V(u,ym,kf),HP,sc(cm,.85));
   const P=[M.V(c+e*a,yp,g),M.V(c+e*a,yp,kt),M.V(c,ya,ka),M.V(c,ya,g)],b=(p,v)=>p.map(z=>[z[0],z[1]+v,z[2]]);T2(...P,ME,H(tole));T2(...b(P,-.05),HP,H(rive));const S=b(P,.06);T2(...S,SN,[.13,.125,.12]);
   T2(M.V(c+e*a,yp-.13,g),M.V(c,ya-.13,g),M.V(c,ya+.02,g),M.V(c+e*a,yp+.02,g),HP,H(rive));T2(M.V(c+e*a,yp-.06,kt),M.V(c+e*a,yp-.06,g),M.V(c+e*a,yp+.02,g),M.V(c+e*a,yp+.02,kt),HP,H(rive));
   fin(()=>{const n=tuile?Math.round((g-kt)/.2):Math.round((g-kt)/.33);for(let j=1;j<n;j++){const k=g+(kt-g)*j/n,kk=Math.max(k,ka);if(k<ka)continue;tube([M.V(c+e*a,yp+.015,k),M.V(c,ya+.015,kk)],tuile?.05:.014,tole,0,5)}})}
  tube([M.V(c,ya+.03,g),M.V(c,ya+.03,ka)],tuile?.075:.035,tole,0,6)};
 // salissures d'un vieil enduit
 const vieux=(P,u0,u1,y0,y1,f,s,n)=>{P.use(u0,u1,y0,y1,f,s,n);for(let i=0;i<(u1-u0)*1.6;i++)P.coul(u0+rn()*(u1-u0),y1-.05,.15+rn()*.5,.5+rn()*1.8,f,.18)};
 const cable=(M,p,r=.012)=>tube(p.map(q=>M.V(...q)),r,'#1d1c1b',0,5);
 const cadreP=(P,u,w,y,h,e,k,a=1)=>{P.poly(P.bord([[u-e,y-e*.5],[u+w+e,y-e*.5],[u+w+e,y+h+e],[u-e,y+h+e]],.01),k,a)};
return{
 // ------------------------------------------------ 305 : rue et pignon ouest
 c305(){graine(305);const B='#4a2e23',RB='#7a3526';{const M=dec(m(0),1.1),O=outils(K,M),{b}=O,U1=13.5,E='#cbb98f';
  const A={u:3.25,w:.95,y:1476.13,h:1.67,d:.14},C={u:10.03,w:.97,y:1476.28,h:1.62,d:.14},D={u:3.28,w:.98,y:1472.85,h:1.72,d:.14},G={u:10.03,w:.99,y:1472.9,h:1.8,d:.14},F1={u:6.78,w:.98,y:1476.14,h:1.7,d:.165,c:'#b8ad93'},F2={u:6.78,w:.76,y:1479.3,h:1.5,d:.165,c:'#b8ad93'},Pt={u:6.85,w:1.15,y:1472.05,h:2.55,d:.165,c:'#8f8c85',fond:'#1c1512'};
  const so=u=>1472.42+.018*(u-1.1);
  peau(M,{u0:1.1,u1:U1,y0:1469.4,top:haut(M),ho:[A,C,D,G,F1,F2,Pt],s:120,ret:E,dessin:P=>{P.bo(0,1469,15,14,E);
   P.tache(3,1474.6,3.2,1.6,'#b6ac97',.75);P.tache(2.2,1473.6,1.6,1.4,'#a29c8e',.7);P.tache(11.5,1476,2.4,2.2,'#d6c08c',.6);P.tache(9,1474.8,2,1.2,'#c4a86f',.5);P.tache(4,1477.6,2.6,1.2,'#d3bd84',.55);vieux(P,1.1,U1,1472.4,1479,'#9a8560','#ddcfa8',1);
   for(const h of[A,C,D,G])cadreP(P,h.u,h.w,h.y,h.h,.2,'#c6bb9f',.75);cadreP(P,F1.u,F1.w,F1.y,F1.h,.17,'#bcb299',.9);cadreP(P,F2.u,F2.w,F2.y,F2.h,.13,'#bcb299',.9);
   // reprises de mortier au-dessus des fenêtres basses
   P.poly(P.bord([[2.75,1474.62],[4.8,1474.55],[4.95,1474.95],[3.9,1475.05],[2.8,1474.98]],.07),'#a8a08d',.7);P.poly(P.bord([[9.2,1474.75],[11.5,1474.72],[11.45,1475.1],[9.3,1475.15]],.07),'#b3a88d',.7);
   for(const h of[A,C,D,G,F1])P.coul(h.u-.1,h.y-.08,h.w+.2,.9,'#8d7a55',.35);
   P.fend(11.1,1476.05,2.1,.28,.005);P.fend(4.5,1475.0,1.2,-.4,.004);P.fend(1.6,1475.9,1.3,-1.4,.004);for(const[u,y]of[[5.35,1475.75],[2.95,1475.9],[11.35,1476.2],[9.7,1476.1],[8.9,1473.2],[11.3,1472.95]])P.tache(u,y,.05,.05,'#4a3a2c',.8);
   P.bo(1.1,1478.72,3.6,.4,'#8f7d5a',.3);P.bo(9.4,1478.72,4.2,.4,'#8f7d5a',.3);
   const S=P.bord([[1,so(1)],[14,so(14)],[14,1469],[1,1469]],.012);P.poly(S,'#807c75');P.grain(S,.12);for(let i=0;i<70;i++)P.tache(1.1+rn()*12.4,1470.6+rn()*1.8,.2+rn()*.6,.1+rn()*.4,i%2?'#6a6660':'#96928a',.2);P.bo(1,1470.4,13,.75,'#5f5b54',.22);P.trait([[1,so(1)],[14,so(14)]],.02,'#5d5953',.6)}});
  for(const h of[A,C,D,G]){ferme(O,h,h===A||h===C?'#5b3426':'#38221b',{k:-.02});O.appui(h.u-.14,h.w+.28,h.y,.09,'#a9a192',.07)}
  for(const[h,l]of[[F1,.5],[F2,.4]]){fenetre(O,h,'#5c3a28',{pb:[.36,.67],sd:.3});ouvre(O,h,l,RB);O.appui(h.u-.12,h.w+.24,h.y,.09,'#a9a192',.07)}
  // porte : bâti sombre en retrait, imposte, cadre de pierre à épaules coupées et petit cartouche sculpté
  {const q='#96938c';b(6.86,1.13,-.16,-.13,1472.06,1474.58,BOIS,'#2a1a14');for(const s of[0,1]){const u=6.9+s*.54;O.ais(u,.51,1472.08,2.02,-.1,'#41271c',.13,.03);for(const y of[1472.2,1472.95])b(u+.07,.37,-.1,-.085,y,y+.6,BOIS,'#38211a')}b(6.88,1.09,-.13,-.08,1474.1,1474.2,BOIS,'#3a231a');O.vitre(6.95,.95,1474.22,.32,-.11,.4);tube([M.V(7.36,1473.1,-.08),M.V(7.36,1473.1,-.03),M.V(7.28,1473.1,-.03)],.012,'#6d6a62',0,5);
   for(const u of[6.32,8.0])for(const[y,h]of[[1472.05,.7],[1472.76,.62],[1473.39,.68],[1474.08,.5]])roche(K,M,u,u+.53,-.08,.05+(y<1472.1?.02:0),y,y+h-.006,PIERRE,sc(lin(q),.92+.16*rn()),.02,.006);
   {const y0=1474.58,y1=1475.08,p=[[6.32,y0],[8.53,y0],[8.53,y1-.22],[8.28,y1],[6.57,y1],[6.32,y1-.22]],k=.05,c=lin(q);Q(M.V(p[0][0],y0,k),M.V(p[1][0],y0,k),M.V(p[2][0],p[2][1],k),M.V(p[5][0],p[5][1],k),PIERRE,c);Q(M.V(p[5][0],p[5][1],k),M.V(p[2][0],p[2][1],k),M.V(p[3][0],y1,k),M.V(p[4][0],y1,k),PIERRE,c);for(let i=0;i<6;i++){const a=p[i],e=p[(i+1)%6];Q(M.V(a[0],a[1],-.05),M.V(e[0],e[1],-.05),M.V(e[0],e[1],k),M.V(a[0],a[1],k),PIERRE,sc(c,i?1:.6))}}
   fin(()=>{roche(K,M,7.24,7.62,.0,.1,1475.02,1475.14,PIERRE,lin('#a5a198'),.03,.01);roche(K,M,7.29,7.57,.02,.13,1475.12,1475.46,PIERRE,lin('#a09c93'),.06,.02);roche(K,M,7.22,7.64,.02,.12,1475.42,1475.52,PIERRE,lin('#aaa69d'),.04,.015);X.vol(M,7.2,1475.4,.07,.09,1,H('#a5a198'));X.vol(M,7.66,1475.4,.07,.09,-1,H('#a5a198'))})}
  for(const[u0,u1,k,y]of[[6.05,8.75,.42,1472.05],[5.7,9.0,.78,1471.7],[5.35,9.3,1.14,1471.36]]){roche(K,M,u0,u1,-.02,k,y-.36,y,PIERRE,lin('#8b877e'),.035,.012);pas(M,u0,u1-u0,0,k,y);neige(M,u0+.05,u1-u0-.1,Math.max(.03,k-.34),k-.04,y,.05)}
  // compteurs et gaine
  b(5.42,.34,0,.17,1473.2,1473.72,METAL,'#a8a79f');b(5.47,.24,.17,.185,1473.42,1473.62,METAL,'#6c6e6c');b(5.8,.34,0,.15,1473.55,1474.02,METAL,'#8e908b');b(4.7,.62,0,.1,1473.1,1473.42,CREPI,'#c9bd9c');cable(M,[[5.98,1473.55,.06],[5.9,1473.1,.1],[5.72,1473.0,.1],[5.62,1473.2,.09]],.03);
  cable(M,[[1.2,1478.55,.03],[4.6,1478.62,.03],[7.1,1478.75,.04],[9.6,1478.62,.03],[13.45,1478.5,.03]],.022);cable(M,[[5.86,1478.68,.03],[5.9,1476.2,.03],[5.97,1474.0,.05]],.024);tube([M.V(5.2,1476.1,0),M.V(5.2,1476.16,.32)],.014,ROUI,0,5);
  // descentes, gouttières de part et d'autre du pignon, chevrons sombres
  descente(M,1.36,1471.0,1478.35,ZINC);descente(M,13.3,1471.2,1478.35,ZINC);for(const u of[1.36,13.3])tube([M.V(u,1478.35,.07),M.V(u,1478.5,.2),M.V(u,1478.62,.62)],.045,ZINC);
  for(const[a,e]of[[.93,4.72],[9.42,14.28]]){gout(M,a,e,1478.66,.72);fin(()=>{for(let u=a+.3;u<e;u+=.55)b(u,.1,0,.62,1478.98,1479.1,BOIS,'#4a3227',1478.62,1478.74)})}
  lampe(M,1.8,1478.15,.55);
  // lucarnes : fronton de planches sombres sous un petit toit de tuiles débordant
  const q=y=>-4.08+(1482.3-y)/.76;for(const[c,w,a,yp,ya]of[[3.5,1.35,.95,1480.75,1481.6],[10.5,1.5,1.1,1480.8,1481.75]])lucarne(M,O,{c,w,a,yp,ya,kf:-.75,yb:1479.6,d:.45,q,mur:'#4b352b',tole:'#6a463b',rive:'#3f2c24',tuile:1})}
  // pignon ouest : balcon de bois en haut, balcon de fer au milieu, passage de ciment en bas
  {const M=dec(m(3),.55),O=outils(K,M),{b}=O,L=9.22,E='#c4b99c',Pm={u:4.05,w:.95,y:1475.05,h:2.2,d:.15},Pb={u:4.15,w:1.1,y:1472.12,h:2.3,d:.15},Ph={u:4.05,w:.95,y:1478.0,h:2.0,d:.15};
   peau(M,{u0:.55,u1:L,y0:1464.6,top:haut(M),ho:[Pm,Pb,Ph],s:64,ret:E,dessin:P=>{P.bo(0,1464,10,20,E);vieux(P,.55,L,1465,1481,'#94866a','#d8cfb6',1.1);P.poly(P.bord([[.5,1472.45],[1.5,1472.4],[1.3,1477.6],[.5,1478]],.1),'#d2c49c',.6);P.tache(3,1474,1.8,1.6,'#a99f88',.45);P.coul(3.6,1474.9,2,2.4,'#7f7460',.4);P.coul(3,1477.7,3,2,'#80755f',.4);P.fend(2.2,1477.5,2.2,-1.5,.005);P.bo(0,1464,10,2.4,'#827b6e',.35)}});
   for(const h of[Pm,Pb,Ph])ferme(O,h,'#4a2d22',{k:-.03,p:.14});
   // passage : dalle, mur de soutien, garde-corps de fer, trois marches au bout nord
   const W='#a39d91',y=1472.1;b(.55,6.6,0,1.25,y-.16,y,CIMENT,W);pas(M,.55,6.6,0,1.25,y);neige(M,.6,6.5,.03,1.2,y,.05);b(.55,6.6,1.03,1.25,1464.8,y-.14,CIMENT,'#8f8a80');b(7.0,.18,0,1.2,1464.8,y-.14,CIMENT,'#8f8a80');b(.55,6.6,1.13,1.25,y,y+.2,CIMENT,W);
   for(let i=0;i<3;i++){const u=.25-i*.32,h=y-.27*(i+1);b(u,.32,0,1.25,1468.6,h,CIMENT,'#99948a');pas(M,u,.32,0,1.25,h)}
   barreaux(M,[[.6,1.19],[7.1,1.19],[7.1,.05]],()=>y+.16,.92,FER,{p:.12});X.choc(M,[[.55,1.2],[7.1,1.2],[7.1,0]],1464.8,y+1.05);
   // balcon de fer
   {const f=1475.0,u=3.4,w=2.9,D=1.0,kc=H(FER);O.ais(u,w,f-.05,.05,D,'#5a4a3e',.14,D);for(const x of[u+.15,u+w/2,u+w-.27]){b(x,.12,0,D-.05,f-.2,f-.05,BOIS,'#4d3f35')}b(u,w,D-.06,D,f-.16,f-.04,BOIS,'#4d3f35');neige(M,u+.04,w-.08,.03,D-.05,f,.05);
    const p=[[u+.03,.02],[u+.03,D-.03],[u+w-.03,D-.03],[u+w-.03,.02]];for(let i=1;i<4;i++)for(const v of[.1,.55,1.18])tube([M.V(p[i-1][0],f+v,p[i-1][1]),M.V(p[i][0],f+v,p[i][1])],v>1?.018:.011,FER,0,5);for(const q of p.slice(1,3))tube([M.V(q[0],f,q[1]),M.V(q[0],f+1.18,q[1])],.016,FER,0,5);
    fin(()=>{const n=9;for(let j=0;j<=n;j++){const x=u+.03+(w-.06)*j/n;M.b(x-.007,.014,D-.037,D-.023,f+.1,f+1.18,PT,kc);if(j<n)for(const s of[-1,1]){const c=x+(w-.06)/n/2;X.vol(M,c,f+.98,.085,D-.03,s,kc);X.vol(M,c,f+.34,.085,D-.03,s,kc);quad(M.V(c+s*.075+.006,f+.42,D-.03),M.V(c+s*.075-.006,f+.42,D-.03),M.V(c+s*.01-.006,f+.9,D-.03),M.V(c+s*.01+.006,f+.9,D-.03),PT,kc)}}for(const e of[u+.03,u+w-.03])for(let k=.12;k<D-.08;k+=.12)tube([M.V(e,f+.1,k),M.V(e,f+1.18,k)],.007,FER,0,4)})}
   // balcon de bois sous le toit
   {const f=1477.95,u=2.6,w=4.3,D=1.1,c='#54483f';O.ais(u,w,f-.05,.05,D,c,.16,D);for(let j=0;j<6;j++)b(u+.08+j*(w-.28)/5,.12,0,D-.04,f-.21,f-.05,BOIS,O.va('#463b33'));b(u,w,D-.07,D,f-.18,f-.03,BOIS,'#463b33');neige(M,u+.04,w-.08,.03,D-.1,f,.05);b(u,w,D-.07,D,f+.92,f+1.0,BOIS,c);b(u,w,D-.05,D-.02,f+.1,f+.17,BOIS,c);for(const x of[u,u+w/2,u+w-.09])b(x,.09,D-.08,D+.01,f-.05,f+1.0,BOIS,c);for(const x of[u,u+w-.06])b(x,.06,0,D,f+.92,f+1.0,BOIS,c);fin(()=>{for(let j=1;j<30;j++)b(u+w*j/30-.03,.06,D-.05,D-.025,f+.12,f+.93,BOIS,O.va(c,.3))})}
   fin(()=>{b(1.1,.22,0,.09,1476.6,1476.95,CREPI,'#cfccc2');b(1.13,.2,0,.09,1476.1,1476.4,CREPI,'#cfccc2')});cable(M,[[1.2,1479.3,.03],[1.2,1476.1,.04]],.014);cable(M,[[.9,1478.9,.03],[1.2,1476.1,.04]],.01)}
  // muret du bord de rue, à l'ouest de la maison, jusqu'au vieux mur rond
  {const M=repere([3297.2,-1344.9],[1,0]),W=chemin(M,[[-4.2,1.6],[-2.4,.55],[0,0],[1.5,.6],[3.3,1.1],[5.3,2.1],[6.5,2.6],[8.2,3.05]]),yt=s=>1471.3+.012*(s-8),yb=s=>1468.6;lit(W,0,W.L,yb,yt,'#8c8379',[],.42);const ch=[...[-4.2,-2.4,0,1.5,3.3,5.3,6.5,8.2].map((u,i)=>[u,[1.6,.55,0,.6,1.1,2.1,2.6,3.05][i]])];X.choc(M,ch,1468.6,1471.3);
   const N=chemin(M,ch.slice().reverse());fin(()=>{for(const[w,y0,y1]of[[N,s=>1469.7,s=>yt(W.L-s)-.1],[W,yb,s=>yt(s)-.1]])moellons({V:(s,y,e)=>w===N?N.V(s,y,.42+e):w.V(s,y,e)},.02,w.L-.02,y0,y1,.46,['#93867a','#a08f80','#857a70','#9b8a76'],{e:.035,g:.03})});
   const c=lin('#98887a');for(let s=0;s<W.L-.05;s+=.9){const e=Math.min(W.L,s+.89),a=yt(s),z=yt(e);Q(W.V(s,a,.05),W.V(e,z,.05),W.V(e,z+.1,.02),W.V(s,a+.1,.02),CIMENT,c);Q(W.V(s,a+.1,.02),W.V(e,z+.1,.02),W.V(e,z+.1,-.44),W.V(s,a+.1,-.44),CIMENT,sc(c,.93+.14*rn()));Q(W.V(e,z,-.47),W.V(s,a,-.47),W.V(s,a+.1,-.44),W.V(e,z+.1,-.44),CIMENT,c);quad(W.V(s,a+.18,-.04),W.V(e,z+.18,-.04),W.V(e,z+.18,-.4),W.V(s,a+.18,-.4),SN,[.13,.125,.12])}}},
 // tourelle carrée enduite, collée au pignon est
 ctour(){for(const[i,L]of[[0,1.25],[1,4.0]]){const M=m(i),O=outils(K,M),E='#cfc4a2';graine(77+i);peau(M,{u0:0,u1:M.L,y0:i?1465:1472.9,top:haut(M,.05),ho:[],s:70,ret:E,dessin:P=>{P.bo(-1,1464,8,16,E);P.use(0,L,1465,1478,'#b3a684','#dcd3b8',.7);P.coul(0,1477.9,L,1.2,'#9d906f',.3)}});
  if(i){gout(M,-.05,M.L+.05,1477.72,.1);O.b(0,M.L,0,.03,1473.55,1474.35,METAL,'#5b6063')}else O.b(-.02,M.L,0,.03,1473.7,1474.3,METAL,'#5b6063')}},
 // ------------------------------------------------ 811 : maison basse crème et son pavillon de bardeaux
 c811(){graine(811);const M=dec(m(0),1.9),O=outils(K,M),{b}=O,E='#d3c8a0',W='#a4582a',P1={u:8.4,w:.95,y:1470.9,h:2.3,d:.165,c:'#c9be99',fond:'#17130f'},P2={u:12.15,w:.7,y:1471.12,h:2.03,d:.1};
  peau(M,{u0:1.9,u1:13.3,y0:1465.6,top:haut(M,.05),ho:[P1,P2],s:100,ret:E,dessin:P=>{P.bo(1,1465,13,10,E);P.use(1.9,13.3,1470,1473.6,'#b8ab82','#e0d8b8',.7);const S=P.bord([[1,1471.6],[14,1471.62],[14,1465],[1,1465]],.015);P.poly(S,'#c2b78f');P.grain(S,.9);P.use(1.9,13.3,1467,1471.5,'#a39873','#d3c9a4',.8);P.bo(1,1470.4,13,.45,'#8f8567',.28);P.bo(1,1473.25,13,.4,'#a89c78',.3);P.tache(12.9,1471.2,.4,.7,'#a19678',.4)}});
  // porte vernie rabattue sur le mur, à droite de sa baie
  O.ais(9.36,.89,1470.92,2.26,.07,W,.12,.04);for(const y of[1471.1,1472.0,1472.85])b(9.38,.85,.07,.095,y,y+.12,BOIS,O.va('#97502a',.1));b(8.36,.05,-.02,.03,1470.9,1473.24,BOIS,W);b(9.3,.06,-.02,.03,1470.9,1473.24,BOIS,W);b(8.36,1.0,-.02,.03,1473.2,1473.27,BOIS,W);tube([M.V(10.12,1471.95,.095),M.V(10.12,1471.95,.14),M.V(10.02,1471.95,.14)],.012,'#2a2826',0,5);
  O.ais(12.16,.68,1471.13,2.01,-.03,'#33241e',.115);for(const y of[1471.35,1472.8])b(12.18,.5,-.03,-.02,y,y+.04,METAL,'#1e1a18');b(12.08,.84,-.02,.06,1471.04,1471.12,CIMENT,'#a39d8f');b(8.34,1.0,-.1,.08,1470.82,1470.9,CIMENT,'#a39d8f');
  // compteur, boîte à lettres, grille, bandeau, gouttière
  b(7.42,.56,0,.13,1472.1,1472.72,METAL,'#c9c9c2');b(7.46,.48,.13,.14,1472.14,1472.68,METAL,'#d6d6cf');cable(M,[[7.7,1472.72,.05],[7.7,1473.5,.04]],.016);b(10.92,.24,0,.13,1471.98,1472.38,METAL,'#dcdcd6');b(10.95,.18,.13,.137,1472.26,1472.29,METAL,'#4a4a48');b(7.42,.18,0,.02,1470.9,1471.05,METAL,'#8c8f8c');
  b(4.9,8.4,.52,.6,1473.36,1473.58,BOIS,'#6b4636');gout(M,4.85,13.3,1473.52,.68,'#8d9295');descente(M,13.12,1471.0,1473.3,'#d9d8d0',.08);tube([M.V(13.12,1473.3,.08),M.V(13.12,1473.45,.6)],.04,'#d9d8d0');
  // nervures de tôle du toit plat, tuyau de poêle et châssis
  fin(()=>{const y=k=>k>-.85?1473.9-.24*(k+.85):1473.9+.065*(k+.85);for(let u=5.1;u<13.3;u+=.4)tube([M.V(u,y(.58)+.03,.58),M.V(u,y(-.85)+.03,-.85),M.V(u,y(-5.2)+.03,-5.2)],.016,'#5a6063',0,4)});
  tube([M.V(7.6,1473.7,-1.6),M.V(7.6,1474.7,-1.6)],.085,'#8f9496',0,10);tube([M.V(7.6,1474.72,-1.6),M.V(7.6,1474.84,-1.6)],.13,'#7b8082',0,10);for(const u of[10.3,11.05]){b(u,.6,-1.5,-.75,1473.88,1473.98,METAL,'#4b5053');K.K0.quad(M.V(u+.55,1473.99,-.8),M.V(u+.05,1473.99,-.8),M.V(u+.05,1473.99,-1.45),M.V(u+.55,1473.99,-1.45),8,[.07,.2,.4],[[0,0],[.5,0],[.5,.6],[0,.6]])}
  // trottoir et barrière au bord du vide, plaque de la rue
  b(5.6,7.7,0,1.05,1470.3,1470.86,CIMENT,'#918c82');pas(M,5.6,7.7,0,1.05,1470.86);neige(M,5.65,7.6,.05,1.0,1470.86,.05);
  {const g=u=>li([[2.1,1469.6],[3.6,1470.1],[6.3,1470.75]],u),t=u=>1471.75-.083*(6.3-u);for(let i=0;i<=3;i++){const u=2.1+i*1.4;b(u-.05,.1,.95,1.05,g(u)-.6,t(u)+.05,BOIS,O.va('#5a4a3e'))}for(const v of[0,-.55]){Q(M.V(2.05,t(2.05)+v-.12,1.06),M.V(6.35,t(6.35)+v-.12,1.06),M.V(6.35,t(6.35)+v,1.06),M.V(2.05,t(2.05)+v,1.06),BOIS,lin('#6a5748'));Q(M.V(2.05,t(2.05)+v,1.06),M.V(6.35,t(6.35)+v,1.06),M.V(6.35,t(6.35)+v,.96),M.V(2.05,t(2.05)+v,.96),BOIS,lin('#75614f'));Q(M.V(6.35,t(6.35)+v-.12,.96),M.V(2.05,t(2.05)+v-.12,.96),M.V(2.05,t(2.05)+v,.96),M.V(6.35,t(6.35)+v,.96),BOIS,lin('#6a5748'))}fin(()=>{for(let u=2.25;u<6.2;u+=.14)tube([M.V(u,t(u)-.6,1.01),M.V(u,t(u)-.08,1.01)],.008,'#4c4a47',0,4)});X.choc(M,[[2.05,1],[6.35,1]],1468.5,1471.8);
   tube([M.V(2.75,1469.2,1.2),M.V(2.9,1472.75,1.2)],.03,'#7a7d7e',0,7);b(2.55,.72,1.23,1.25,1472.24,1472.52,METAL,'#6e2a24');M.ens(2.55,.72,1472.24,1472.52,1.255,['ccas'])}},
 // ------------------------------------------------ 2380 : vieil enduit, encadrements blancs, deux lucarnes vertes
 c2380(){graine(2380);const V='#2f5f4a',BL='#d9d6cc',E='#a19680';{const M=dec(m(2),.1),O=outils(K,M),{b}=O,Pt={u:3.62,w:.82,y:1469.9,h:1.88,d:.165,c:BL,fond:'#1d1410'},F={u:1.27,w:.85,y:1470.57,h:1.33,d:.12,c:BL},G={u:4.18,w:.7,y:1472.94,h:.36,d:.16,fond:'#17150f'},T={u:5.68,w:.42,y:1471.54,h:.43,d:.16,fond:'#1a1712'};
  peau(M,{u0:.1,u1:8.25,y0:1465.8,top:haut(M,.12),ho:[Pt,F,G,T],s:150,ret:E,dessin:P=>{P.bo(-1,1465,11,10,E);P.tache(6.4,1471.8,2,1.4,'#a8987c',.6);P.tache(2.6,1472.5,2,.8,'#b0a48b',.55);vieux(P,.1,8.25,1468.5,1473.6,'#776c58','#bdb299',1.2);P.bo(-1,1473.05,11,.5,'#6d6350',.3);
   for(let i=0;i<9;i++)P.tache(4.9+rn()*3.2,1469.3+rn()*.7,.4+rn()*.6,.25+rn()*.3,'#6b6354',.35);P.tache(6.0,1469.9,1.1,.35,'#57504a',.4);P.chute([[5.3,1469.35],[6.7,1469.2],[6.5,1469.62],[5.6,1469.7]],'#8b8172',.07);
   // encadrements peints à la chaux, corniche évasée de la porte
   P.poly(P.bord([[3.2,1469.75],[3.36,1469.95],[3.36,1471.8],[3.2,1471.95],[3.12,1472.0],[3.12,1472.06],[4.92,1472.06],[4.92,1472.0],[4.82,1471.95],[4.7,1471.8],[4.7,1469.95],[4.86,1469.75]],.006),BL);P.poly(P.bord([[1.12,1470.45],[2.29,1470.45],[2.27,1471.97],[2.36,1472.03],[1.03,1472.03],[1.13,1471.97]],.006),BL);
   for(let i=0;i<14;i++)P.tache(rn()<.5?3.28:4.78,1470+rn()*1.8,.05,.1,'#a8a294',.4);P.fend(5.1,1472.9,1.3,-1.5,.004);P.bo(2.86,1471.5,.09,.12,'#2f2b28');P.coul(4.15,1472.9,.8,.9,'#6f6450',.4)}});
  // porte pleine à panneaux, seuil, deux marches
  b(3.64,.78,-.15,-.1,1469.9,1471.77,BOIS,'#4a2c1e');for(const s of[0,1]){const u=3.68+s*.37;for(const[y,h]of[[.1,.45],[.66,.35],[1.12,.6]])b(u,.33,-.1,-.075,1469.9+y,1469.9+y+h,BOIS,O.va('#5a3625',.15))}b(4.025,.03,-.1,-.065,1469.95,1471.74,BOIS,'#3d2419');tube([M.V(4.1,1470.85,-.07),M.V(4.1,1470.85,-.02),M.V(4.18,1470.85,-.02)],.01,'#8c8478',0,5);
  for(const[u0,u1,k,y]of[[3.3,4.72,.3,1469.87],[3.12,4.6,.68,1469.55],[3.0,4.45,1.05,1469.25]]){roche(K,M,u0,u1,-.02,k,y-.32,y,PIERRE,lin('#7d796f'),.04,.018);pas(M,u0,u1-u0,0,k,y);neige(M,u0+.05,u1-u0-.1,Math.max(.03,k-.34),k-.04,y,.05)}
  for(const s of[0,1])O.lames(1.29+s*.41,.4,1470.6,1.28,-.02,V,{mi:.64,g:s});
  fin(()=>{for(let j=1;j<7;j++)b(4.18+j*.1-.008,.016,-.05,-.034,1472.94,1473.3,METAL,'#2c2623');b(4.18,.7,-.055,-.03,1473.1,1473.13,METAL,'#2c2623')});b(5.7,.38,-.12,-.1,1471.56,1471.95,BOIS,'#2c221c');
  M.ens(7.6,.47,1470.7,1471.0,.022,['csf']);b(7.6,.47,0,.02,1470.7,1471.0,METAL,'#6e2a24');cable(M,[[.2,1473.12,.03],[4,1473.2,.03],[8.2,1473.15,.03]],.016);cable(M,[[5.05,1473.2,.03],[5.06,1471.95,.03]],.012);gout(M,-.05,8.35,1473.35,.34);descente(M,8.15,1468.4,1473.2,'#6d7274');
  // marquise : les lucarnes
  const q=y=>-3.76+(1477.25-y)/.93;for(const[c,vu,vw]of[[1.6,1.17,.94],[6.71,6.24,.9]]){lucarne(M,O,{c,w:1.16,a:.92,yp:1474.45,ya:1475.5,kf:-.26,yb:1473.5,d:.4,q,mur:'#4a4038',tole:'#5e6466',rive:'#4a3e35'});O.volet(vu,vw/2-.005,1473.67,.92,-.2,V,{p:.12});O.volet(vu+vw/2+.005,vw/2-.005,1473.67,.92,-.2,V,{p:.12})}
  // arrêts de neige en quinconce sur la tôle
  fin(()=>{for(let r=0;r<7;r++)for(let u=.5+(r%2)*.4;u<8.1;u+=.8){const k=-.55-r*.46,y=1477.25-.93*(k+3.76);if([1.6,6.71].some(c=>Math.abs(u-c)<1.05)&&r<5||k<-3.6)continue;b(u,.22,k-.05,k,y+.02,y+.1,METAL,'#4c5254')}});
  // main courante rouillée de la rampe, pierres plates, buisson
  {const g=(u,k)=>K.hAt(...M.at(u,k)),p=[[6.86,1.1],[8.4,1.15],[10.2,1.2]];tube([M.V(...[6.86,1470.15,1.1]),M.V(8.4,1469.75,1.15),M.V(10.2,1469.2,1.2)],.022,'#7d4a30',0,6);for(const[u,k]of p){const y=li([[6.86,1470.15],[8.4,1469.75],[10.2,1469.2]],u);tube([M.V(u,Math.min(y-.6,g(u,k)-.1),k),M.V(u,y,k)],.02,'#7d4a30',0,6)}X.choc(M,p,1467,1470);
   fin(()=>{for(let i=0;i<9;i++){const u=3+rn()*3.4,k=1.3+rn()*1.6,y=g(u,k);roche(K,M,u,u+.3+rn()*.35,k,k+.25+rn()*.25,y-.1,y+.04,PIERRE,lin('#8e897d'),.04,.02)}});X.pots(M,1.9,1.0,.45,g(2.4,.5),[.95,.42,[.5,.62,.35]])}}
  // aile ouest en retrait : volets orangés sous un petit auvent
  {const M=dec(m(0),8.25),O=outils(K,M),{b}=O,L=10.65,F={u:9.02,w:.52,y:1468.1,h:.8,d:.13,c:'#c9c3b5'};peau(M,{u0:8.25,u1:L,y0:1465.6,top:u=>Math.min(1473.32,haut(M,.1)(u)),ho:[F],s:80,ret:'#9a8f7a',dessin:P=>{P.bo(8,1465,4,10,'#9a8f7a');vieux(P,8.25,L,1467,1473.2,'#73695a','#b5ab95',1);P.poly(P.bord([[8.2,1465],[10.8,1465],[10.8,1469.0],[8.2,1469.05]],.03),'#b9b4a9',.8)}});
   fenetre(O,F,'#b9672f',{sd:.35});ouvre(O,F,.4,'#a8542a');const p=[[8.3,1469.1,.75],[10.6,1469.05,.75],[10.6,1469.85,0],[8.3,1469.9,0]].map(a=>M.V(...a));T2(...p,HP,H('#6b5344'));T2(...p.map(a=>[a[0],a[1]+.05,a[2]]),ME,H('#7a6a5c'));T2(...p.map(a=>[a[0],a[1]+.12,a[2]]),SN,[.13,.125,.12]);for(const u of[8.45,9.4,10.4])b(u,.09,0,.7,1469.68,1469.78,BOIS,'#6b4a38',1469.68,1469.78);gout(M,8.35,L+.1,1473.05,.3)}},
 // 2379 : appentis mitoyen, volets bleu-vert, porte encadrée de blanc sous un auvent de bois
 c2379(){graine(2379);const M=dec(m(1),.15),O=outils(K,M),{b}=O,L=.15+M.L,BL='#d9d6cc',F={u:1.95,w:.76,y:1473.4,h:.95,d:.12},Pt={u:2.35,w:.76,y:1469.55,h:2.1,d:.16,c:BL,fond:'#1a130f'};
  peau(M,{u0:.15,u1:L,y0:1466.8,top:haut(M,.1),ho:[F,Pt],s:140,ret:'#a19680',dessin:P=>{P.bo(-1,1466,6,12,'#a19680');vieux(P,0,L,1467.5,1475.5,'#776c58','#bdb299',1.2);P.poly(P.bord([[2.12,1469.4],[2.12,1471.86],[2.03,1471.94],[3.42,1471.94],[3.34,1471.86],[3.34,1469.4]],.006),BL);P.bo(-1,1466,6,1.6,'#6f675a',.3)}});
  ferme(O,F,'#2f6f74',{k:-.02});b(2.37,.72,-.13,-.09,1469.56,1471.63,BOIS,'#33211a');for(const y of[1469.7,1470.7])b(2.45,.56,-.09,-.075,y,y+.8,BOIS,'#3d271e');roche(K,M,2.1,3.3,-.02,.45,1469.0,1469.5,PIERRE,lin('#7d796f'),.04,.015);pas(M,2.1,1.2,0,.45,1469.5);roche(K,M,2.0,3.3,-.02,.85,1468.7,1469.22,PIERRE,lin('#7d796f'),.04,.015);pas(M,2,1.3,0,.85,1469.22);
  // auvent : planches et bardeaux, haut côté 2380, poteaux et cloison de planches à gauche
  {const p=[[.05,1471.45,1.05],[3.32,1472.35,1.05],[3.32,1472.5,0],[.05,1471.6,0]],q=v=>p.map(a=>M.V(a[0],a[1]+v,a[2]));T2(...q(0),HP,H('#4a3a30'));T2(...q(.07),HP,H('#5d4b3f'));T2(...q(.14),SN,[.13,.125,.12]);for(const k of[.05,.97])T2(M.V(.05,1471.3,k),M.V(3.32,1472.2,k),M.V(3.32,1472.36,k),M.V(.05,1471.46,k),HP,H('#3f3028'));for(const u of[.12,1.0]){const g=K.hAt(...M.at(u,.95));b(u,.1,.9,1.0,g-.2,1471.4+.27*u,BOIS,'#43342b')}O.ais(.14,.86,1469.3,.75,.95,'#4c3b30',.12)}
  lampe(M,.3,1472.6,.5);cable(M,[[1.75,1475.0,.03],[1.75,1471.9,.03]],.014)},
 // ------------------------------------------------ 2394 : ancienne grange, pignon de pierre enduite sur la rue
 c2394(){graine(2394);const E='#9a8b74',RO='#6d3325',arret=(M,u0,u1,ks)=>fin(()=>{ks.forEach((k,r)=>{for(let u=u0+(r%2)*.45;u<u1;u+=.9){const y=K.yR(...M.at(u,k));M.b(u,.24,k-.05,k,y+.02,y+.1,ME,'#4c5254')}})});
  {const M=dec(m(0),.62),O=outils(K,M),{b}=O,L=.62+M.L,Pt={u:4.16,w:1.19,y:1471.4,h:2.1,d:.165,c:'#6d5d4a',fond:'#14110f'};
   peau(M,{u0:.62,u1:L,y0:1468.4,top:haut(M,.14),ho:[Pt],s:110,ret:E,dessin:P=>{P.bo(0,1468,13,10,E);vieux(P,.62,L,1469,1476,'#6e604d','#c2b295',1.3);
    // pierres affleurant sous l'enduit usé
    for(let i=0;i<150;i++){const u=.8+rn()*10.6,y=1469.4+rn()*Math.min(6.2,6.4-Math.abs(u-5.9)*.95);const w=.1+rn()*.2,h=.06+rn()*.12;P.poly(P.bord([[u-w,y-h],[u+w,y-h*.8],[u+w*.9,y+h],[u-w*.8,y+h*.9]],.03),i%3?'#8a7f70':'#a3937a',.35+rn()*.3)}
    for(const p of[[[1.2,1469.3],[3.4,1469.3],[3.0,1470.4],[1.5,1470.3]],[[7.4,1472.2],[8.8,1472.0],[8.5,1473.0],[7.6,1473.1]]])P.chute(p,'#87796a',.09);P.bo(0,1468.4,13,1.6,'#6b604f',.25);P.fend(6.4,1474.6,1.5,-1.4,.006);P.coul(4.1,1471.35,1.3,1.2,'#5f5342',.45)}});
   O.ais(4.18,1.0,1471.42,2.05,-.07,'#38291f',.15);for(const y of[1471.8,1473.0])b(4.2,.95,-.07,-.045,y,y+.1,BOIS,'#2e2119');b(5.2,.13,-.08,.03,1471.4,1473.5,BOIS,'#a08d70');b(4.05,1.4,-.05,.05,1473.5,1473.66,BOIS,'#4d392b');b(4.05,1.4,-.05,.07,1471.3,1471.4,BOIS,'#4d392b');
   // échelle de meunier appuyée au mur
   {const g=1469.5,p=t=>[4.55+t*2.0,1471.34-t*(1471.34-g)];for(const k of[.12,.62]){const a=p(0),c=p(1);T2(M.V(a[0],a[1]-.09,k),M.V(c[0],c[1]-.09,k),M.V(c[0],c[1]+.09,k),M.V(a[0],a[1]+.09,k),HP,H('#2a221d'));T2(M.V(a[0],a[1]-.09,k+.045),M.V(c[0],c[1]-.09,k+.045),M.V(c[0],c[1]+.09,k+.045),M.V(a[0],a[1]+.09,k+.045),HP,H('#2a221d'))}for(let j=1;j<8;j++){const q=p(j/8);b(q[0]-.09,.18,.12,.66,q[1]-.02,q[1]+.02,BOIS,O.va('#332923'))}}
   // trottoir de ciment et bout de panne
   b(.4,11.6,0,1.0,1469.0,1469.86,CIMENT,'#8f8b82',1469.0,1469.62);b(1.0,.22,0,.5,1471.5,1471.72,BOIS,'#5a4030');b(10.9,.22,0,.5,1471.35,1471.57,BOIS,'#5a4030')}
  {const M=dec(m(1),.62),O=outils(K,M),{b}=O,L=.62+M.L,F={u:8.05,w:.82,y:1470.35,h:1.0,d:.14,c:'#c9bfa8'},D={u:4.3,w:1.0,y:1469.15,h:1.9,d:.15,c:'#c9bfa8',fond:'#17120f'};
   peau(M,{u0:.62,u1:L,y0:1464.4,top:haut(M,.1),ho:[F,D],s:70,ret:E,dessin:P=>{P.bo(0,1464,13,9,E);vieux(P,.62,L,1465,1471.6,'#6e604d','#c2b295',1.1);P.bo(4.05,1469,1.5,2.2,'#c9bfa8',.8);P.bo(7.8,1470.2,1.3,1.3,'#c9bfa8',.8)}});
   fenetre(O,F,'#4a2f24',{sd:.3});O.volet(6.98,.82,1470.33,1.04,.045,RO,{p:.13,pent:1});O.volet(8.93,.67,1470.33,1.04,.045,RO,{p:.13,pent:-1});O.ais(4.32,.47,1469.17,1.86,-.05,'#4a2d22',.12);O.appui(7.95,1.02,1470.35,.08,'#a9a192',.07);
   // auvent de tôle nervurée sur la terrasse du jardin
   {const p=v=>[[3.4,1471.0,1.55],[6.55,1471.0,1.55],[6.55,1471.42,0],[3.4,1471.42,0]].map(a=>M.V(a[0],a[1]+v,a[2]));T2(...p(0),ME,H('#7d8285'));T2(...p(.09),SN,[.13,.125,.12]);fin(()=>{for(let u=3.5;u<6.5;u+=.17)tube([M.V(u,1471.02,1.55),M.V(u,1471.44,0)],.014,'#8b9093',0,4)});for(const u of[3.55,6.4])tube([M.V(u,1470.5,.02),M.V(u,1471.0,1.45)],.018,FER,0,5)}
   gout(M,.1,11.95,1471.3,.62);arret(M,1,11.4,[.1,-1.2,-2.4,-3.5]);
   {const k=-2.6,y=u=>K.yR(...M.at(u,k)),y2=K.yR(...M.at(5,k-.75));b(5,.7,k-.75,k,y(5)+.03,y(5)+.1,METAL,'#40464a');K.K0.quad(M.V(5.65,y(5)+.11,k-.05),M.V(5.05,y(5)+.11,k-.05),M.V(5.05,y2+.11,k-.7),M.V(5.65,y2+.11,k-.7),8,[.09,.2,.4],[[0,0],[.6,0],[.6,.8],[0,.8]])}
   // clôture de lattes et portillon au bord de la rue
   {const y=u=>li([[9.5,1470.9],[12.3,1471.05]],u);for(const k of[]){}const W=repere(M.at(11.9,.35),M.o),n=22;for(let j=0;j<n;j++){const u=.05+j*.16,g=K.hAt(...W.at(u,0));W.b(u,.09,-.02,.02,g-.05,g+1.15+.03*rn(),HP,O.va('#4a352b'))}for(const v of[.3,.9])for(let j=0;j<4;j++){const u=.05+j*.88,g=K.hAt(...W.at(u,0)),h=K.hAt(...W.at(u+.88,0));T2(W.V(u,g+v,-.03),W.V(u+.88,h+v,-.03),W.V(u+.88,h+v+.09,-.03),W.V(u,g+v+.09,-.03),HP,H('#443027'))}X.choc(M,[[11.9,.35],[11.9,3.9]],1468.5,1471)}}
  {const M=dec(m(3),.62),O=outils(K,M),{b}=O,L=.62+M.L,OR='#a4522a',F={u:1.57,w:1.16,y:1469.75,h:1.25,d:.15,c:'#b9ad95'};
   peau(M,{u0:.62,u1:L,y0:1463.8,top:haut(M,.1),ho:[F],s:70,ret:E,dessin:P=>{P.bo(0,1463,13,10,E);vieux(P,.62,L,1465,1471.5,'#6e604d','#c2b295',1.1)}});
   fenetre(O,F,'#4d3024',{v:3,sd:.35});O.volet(.8,.74,1469.75,1.25,.045,OR,{p:.12});O.volet(2.8,.98,1469.75,1.25,.045,OR,{p:.12});b(1.39,1.78,-.02,.06,1471.0,1471.32,BOIS,'#a8562c');
   const f=1469.25,u=.35,w=4.6,D=2.15,c='#47302a';b(u,w,0,D,f-.16,f,CIMENT,'#9c5f48');pas(M,u,w,0,D,f);neige(M,u+.05,w-.1,.05,D-.1,f,.06);b(u+.02,w-.04,D-.25,D-.02,1463.6,f-.16,CIMENT,'#8d867a');b(u+.02,.22,0,D-.2,1463.8,f-.16,CIMENT,'#8d867a');b(u+w-.24,.22,0,D-.2,1463.8,f-.16,CIMENT,'#8d867a');
   for(const x of[u,u+w/2,u+w-.1])b(x,.1,D-.1,D,f-.1,f+.98,BOIS,c);for(const[y0,y1]of[[.12,.2],[.86,.95]]){b(u,w,D-.09,D-.02,f+y0,f+y1,BOIS,c);b(u,.07,0,D,f+y0,f+y1,BOIS,c);b(u+w-.07,.07,0,D,f+y0,f+y1,BOIS,c)}
   K.rang(Math.floor((w-.2)/.17),j=>b(u+.15+j*.17,.08,D-.075,D-.045,f+.2,f+.87,BOIS,O.va(c)));fin(()=>{for(const x of[u+.01,u+w-.05])for(let k=.1;k<D-.12;k+=.17)b(x,.03,k,k+.08,f+.2,f+.87,BOIS,O.va(c))});X.choc(M,[[u,0],[u,D],[u+w,D],[u+w,0]],1463.6,f+.98);
   gout(M,.1,11.95,1471.3,.62);arret(M,1,11.4,[.1,-1.2,-2.4,-3.5])}},
 // ------------------------------------------------ 784 : pignon ocre jaune, petit abri de bardeaux à droite
 c784(){graine(784);const M=dec(m(0),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#b89c66',a={u:3.1,w:.5,y:1467.6,h:.7,d:.16,fond:'#17130f'},c={u:4.1,w:.34,y:1467.6,h:.6,d:.16,fond:'#17130f'};
  peau(M,{u0:.45,u1:L,y0:1465.4,top:haut(M,.14),ho:[a,c],s:90,ret:E,dessin:P=>{P.bo(0,1465,10,9,E);P.use(.45,L,1466,1473.4,'#a28238','#d1b365',.8);P.bo(0,1465.4,10,1.0,'#8d7747',.3);P.coul(1,1473,8,1.2,'#92763a',.18)}});
  for(const h of[a,c])b(h.u,h.w,-.13,-.1,h.y,h.y+h.h,BOIS,'#2c211a');
  {const p=v=>[[8.75,1469.62,.25],[9.75,1469.2,.25],[9.75,1469.2,-1.5],[8.75,1469.62,-1.5]].map(q=>M.V(q[0],q[1]+v,q[2]));T2(...p(0),HP,H('#6a6257'));T2(...p(.06),HP,H('#7d776c'));T2(...p(.13),SN,[.13,.125,.12]);for(const k of[.12,-1.42]){const g=K.hAt(...M.at(9.6,k));b(9.55,.1,k-.05,k+.05,g-.2,1469.2,BOIS,'#5b4d40');b(8.9,.75,k-.04,k+.04,1469.02,1469.12,BOIS,'#5b4d40')}}
  // poinçon et rives grises
  {const y=K.yR(...M.at(5.12,.3));b(5.04,.16,.36,.5,y-.45,y+.28,BOIS,'#6f675c');fin(()=>{roche(K,M,5.02,5.22,.35,.52,y+.26,y+.44,BOIS,lin('#6f675c'),.06,0)})}},
 // ------------------------------------------------ 2367 et 2365 : maison à volets rouges et son annexe de pierre
 c2367(){graine(2367);const RB='#6d2a22',M=dec(m(1),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#a89c88',F={u:8.55,w:.62,y:1453.65,h:1.25,d:.14,c:'#c4baa4'},a={u:8.63,w:.42,y:1455.62,h:.69,d:.12},c={u:5.15,w:1.2,y:1456.65,h:.7,d:.12},Pt={u:8.45,w:.72,y:1450.6,h:1.8,d:.165,c:'#b3a994',fond:'#141110'};
  peau(M,{u0:.45,u1:L,y0:1445.8,top:haut(M,.12),ho:[F,a,c,Pt],s:80,ret:E,dessin:P=>{P.bo(0,1445,11,14,E);vieux(P,.45,L,1446,1458,'#7b705e','#c5bba4',1.1);P.poly(P.bord([[7.9,1455.15],[10.2,1455.1],[10.2,1455.4],[7.9,1455.42]],.03),'#8f8371',.5)}});
  fenetre(O,F,'#5a2a22',{pb:[.33,.66],sd:.3});ouvre(O,F,.4,RB);b(8.05,1.5,-.02,.05,1454.92,1455.12,BOIS,'#5d3a2c');O.volet(8.64,.4,1455.63,.67,-.02,'#5c2b22',{p:.13});ferme(O,c,'#5c2b22',{k:-.02});O.ais(8.46,.7,1450.62,1.76,-.09,'#241b17',.12);
  // palier et marches de ciment vers la rue, main courante rouillée
  const CI='#a19b90';b(8.3,.85,0,1.0,1452.76,1452.9,CIMENT,CI);pas(M,8.3,.85,0,1.0,1452.9);for(let i=0;i<5;i++){const u=9.15+i*.26,y=1452.72-i*.18;b(u,.28,0,1.0,y-.3,y,CIMENT,CI);pas(M,u,.26,0,1.0,y);neige(M,u,.26,.04,.96,y,.04)}neige(M,8.32,.8,.04,.96,1452.9,.05);b(9.05,.12,.05,.95,1450.0,1452.76,CIMENT,'#8f897e');
  tube([M.V(8.36,1453.75,.95),M.V(9.12,1453.75,.95),M.V(10.4,1452.85,.95)],.022,'#743c2a',0,6);fin(()=>{for(const[u,y0,y1]of[[8.36,1452.9,1453.75],[8.62,1452.9,1453.75],[8.88,1452.9,1453.75],[9.12,1452.9,1453.75],[9.55,1452.4,1453.45],[10.0,1452.05,1453.13],[10.4,1451.9,1452.85]])tube([M.V(u,y0,.95),M.V(u,y1,.95)],.012,'#743c2a',0,5)});X.choc(M,[[8.3,1],[10.45,1]],1450,1453.7);
  lampe(M,10.0,1455.6,.45);cable(M,[[7.9,1455.4,.03],[9.0,1455.35,.04],[9.9,1455.5,.03]],.016);
  {const y=K.yR(...M.at(5.7,.3));b(5.65,.1,.36,.46,y-.35,y+.3,BOIS,'#7a3a26')}
  // ---------- mur de soutien de la rue des Plattes : s le long du pied, d'ouest en est
  {const W0=repere([3326,-1322.4],[1,0]),PT_=[[0,0],[5,-1.3],[9,-2.9],[12,-4.2],[14.3,-5.1],[16.8,-6.2],[18.7,-8.3],[20.6,-10.6]],W=chemin(W0,PT_),cu=[0];for(let i=1;i<PT_.length;i++)cu.push(cu[i-1]+Math.hypot(PT_[i][0]-PT_[i-1][0],PT_[i][1]-PT_[i-1][1]));const S=u=>li(PT_.map((p,i)=>[p[0],cu[i]]),u),US=s=>li(PT_.map((p,i)=>[cu[i],p[0]]),s);
   const TO=[[0,1455.95],[10,1456.2],[14.4,1454.05],[16.8,1453.65],[20.6,1453.4]],PI=[[0,1452.6],[5,1452.35],[9,1451.6],[12,1451.05],[14.3,1450.7],[16.8,1450.3],[18.7,1450.0],[20.6,1449.9]],yt=s=>li(TO,US(s)),yb=s=>li(PI,US(s))-.35;
   lit(W,0,W.L,yb,yt,'#8d857a',[],.5);X.choc(W0,PT_,1449.5,1456.2);
   // enduit gris à l'ouest, moellons jointoyés, puis gros blocs de cargneule
   const GR=['#857c70','#978d7f','#7a7269','#a09482','#8c7f6d'],BL=['#85765c','#746c62','#80725d','#65605a','#8f7f61','#767060'];
   fin(()=>{moellons(W,S(4.2),S(13.4),yb,yt,.4,GR,{e:.055,g:.05});moellons(W,S(13.4),W.L-.02,yb,yt,.44,BL,{e:.06,g:.04})});
   for(let s=0;s<W.L-.05;s+=.7){const e=Math.min(W.L,s+.7),u=US(s);if(u<10||u>14.2)quad(W.V(s,yt(s)+.07,.04),W.V(e,yt(e)+.07,.04),W.V(e,yt(e)+.07,-.48),W.V(s,yt(s)+.07,-.48),SN,[.13,.125,.12])}
   // escalier en dents de scie sur la crête
   const s0=S(10),s1=S(14.4),n=12;for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,e=s0+(s1-s0)*(i+1)/n,y=yt(a)+.06,z=yt(e)-.12,c=sc(lin('#8f8a80'),.9+.2*rn()),k0=-1.0,k1=.03;Q(W.V(a,z,k1),W.V(e,z,k1),W.V(e,y,k1),W.V(a,y,k1),CIMENT,c);Q(W.V(a,y,k1),W.V(e,y,k1),W.V(e,y,k0),W.V(a,y,k0),CIMENT,c);Q(W.V(e,z,k1),W.V(e,z,k0),W.V(e,y,k0),W.V(e,y,k1),CIMENT,sc(c,.8));quad(W.V(a,y+.05,-.02),W.V(e,y+.05,-.02),W.V(e,y+.05,k0+.05),W.V(a,y+.05,k0+.05),SN,[.13,.125,.12])}
   const po=[8.6,10,11.4,12.8,14.2,16.6].map(S);for(const s of po)tube([W.V(s,yt(s)-.1,-.12),W.V(s,yt(s)+1.35,-.12)],.026,ROUI,0,6);
   fin(()=>{for(let i=1;i<po.length;i++){const a=po[i-1],e=po[i],q=(s,v)=>W.V(s,yt(a)+(yt(e)-yt(a))*(s-a)/(e-a)+v,-.12);for(const v of[.15,1.3])tube([q(a,v),q(e,v)],.006,'#5d4a42',0,4);if(i<5)for(let j=0;j<16;j++){const t=a+(e-a)*j/16,w=(e-a)/16,r=[(e-a)*.35,0];for(const d of[1,-1]){const A=q(Math.min(e,t+(d<0?(e-a)*.4:0)),.15),B=q(Math.min(e,t+(d>0?(e-a)*.4:0)),1.3);tube([A,B],.0035,'#6b5a52',0,3)}}}});
   // plaque, panneau d'information et poteau de randonnée : dans le plan de la façade sud, parallèle au mur
   const F2=m(2),loc=(x,z)=>{const p=F2.at(0,0),a=x-p[0],c=z-p[1];return[a*F2.D[0]+c*F2.D[1],a*F2.o[0]+c*F2.o[1]]};
   {const p=W.V(S(13.0),0,.17),[u,k]=loc(p[0],p[2]);F2.b(u-.31,.62,k-.02,k,1453.42,1453.68,METAL,'#6e2a24');F2.ens(u-.31,.62,1453.42,1453.68,k+.006,['cpla'])}
   {const p=W.V(S(13.6),0,.45),[u,k]=loc(p[0],p[2]);F2.b(u-.3,.6,k-.04,k,1451.75,1452.85,METAL,'#c9c4a8');F2.b(u-.28,.26,k,k+.004,1451.77,1452.5,METAL,'#4a3a30');for(const v of[-.2,.14])F2.b(u+v,.06,k-.1,k-.04,1450.4,1452.7,HP,'#6b5644')}
   {const p=W.V(S(17.2),0,.75),[u,k]=loc(p[0],p[2]),g=K.hAt(p[0],p[2]);F2.b(u-.07,.14,k-.05,k+.05,g-.3,g+2.6,HP,'#8a5a34');F2.b(u-.35,.95,k+.05,k+.08,g+1.95,g+2.2,HP,'#7a4c2c');F2.b(u-.06,.12,k+.05,k+.056,g+1.45,g+1.85,PT,'#b8323a')}}},
 c2365(){graine(2365);const RB='#6d2a22',M=dec(m(0),.9),O=outils(K,M),{b}=O,L=.9+M.L,OC='#a88c5c',BE='#b5a78e',F={u:6.5,w:.87,y:1453.58,h:1.32,d:.16,c:'#8b7550'},G={u:6.72,w:.8,y:1451.25,h:1.27,d:.16,c:'#c0b49c'},Pt={u:2.85,w:.82,y:1447.95,h:1.65,d:.16,fond:'#1a120e'};
  peau(M,{u0:.9,u1:L,y0:1445.6,top:haut(M,.08),ho:[F,G,Pt],s:80,ret:OC,dessin:P=>{P.bo(0,1445,10,12,OC);P.use(.9,L,1452.6,1455.6,'#7f6a48','#c4ab7a',1);const S=P.bord([[0,1452.5],[9,1452.72],[9,1445],[0,1445]],.02);P.poly(S,BE);P.grain(S,.95);P.use(.9,L,1446.5,1452.5,'#94876f','#cdc1a8',1);P.bo(0,1445,10,2.6,'#7f7563',.25);P.coul(6.1,1451.2,1.9,1,'#8d8069',.35)}});
  // moellons ocre de l'étage, posés autour de la fenêtre
  fin(()=>{const C=['#b0905a','#a07f4c','#bb9f6c','#8f7c5c','#a98f66','#7f7466','#c0a87a'],k=v=>()=>v,g=(a,e,y0,y1)=>moellons({V:(s,y,z)=>M.V(s,y,z+.004)},a,e,y0,y1,.29,C,{e:.03,g:.03}),t=()=>haut(M,.1)(4),lo=s=>1452.56+.02*(s-.9);g(.95,6.28,lo,k(t()));g(6.3,7.6,lo,k(1453.54));g(7.62,L-.03,lo,k(t()));g(6.3,7.6,k(1455.15),k(t()))});
  b(6.28,1.5,-.02,.07,1454.92,1455.12,BOIS,'#4a2f22');fenetre(O,F,'#6a3426',{sd:.55});b(6.42,1.02,-.05,.06,1453.5,1453.58,BOIS,'#5d3426');fenetre(O,G,'#6a3426',{sd:.25});ouvre(O,G,.5,RB);fin(()=>{for(let j=1;j<8;j++)tube([M.V(6.72+j*.1,1451.25,-.03),M.V(6.72+j*.1,1452.52,-.03)],.008,FER,0,4);for(const y of[1451.6,1452.1])tube([M.V(6.72,y,-.03),M.V(7.52,y,-.03)],.007,FER,0,4)});
  O.ais(2.87,.78,1447.97,1.6,-.08,'#4a2419',.13);b(2.7,1.12,-.03,.03,1449.6,1449.72,BOIS,'#4a3022');
  gout(M,.3,L+.1,1455.42,.66);descente(M,L-.1,1450.2,1452.7,'#d6d4ca');descente(M,L-.1,1452.7,1455.3,'#6b5a4c');cable(M,[[1,1452.62,.04],[4.5,1452.68,.04],[8.1,1452.78,.04],[8.1,1455.2,.04]],.014)},
 // ------------------------------------------------ 787 : au bout de la rue, murs aveugles côté rue
 c787(){graine(787);const E='#a59a86',f=(M,u1,y0,ho=[],bl)=>peau(M,{u0:0,u1,y0,top:haut(M,.08),ho,s:64,ret:E,dessin:P=>{P.bo(-1,1442,14,12,E);vieux(P,0,u1,1444,1452,'#7c715f','#c6bca6',1);if(bl)P.bo(0,1442,.28,12,'#cfcabd')}});
  {const M=m(0),O=outils(K,M);f(M,M.L,1444.8);descente(M,.35,1445.6,1450.7,ZINC);gout(M,-.3,M.L+.3,1450.8,.66)}
  {const M=dec(m(2),-2.95),O=outils(K,M),Pt={u:.85,w:.9,y:1444.45,h:2.1,d:.15};f({...M,V:(u,y,k)=>M.V(u-2.95,y,k),at:(u,k)=>M.at(u-2.95,k)},m(2).L,1443,[Pt]);O.ais(-2.08,.86,1444.47,2.05,-.05,'#4d3326',.13);O.b(-2.2,1.1,0,.5,1443.4,1444.42,CIMENT,'#958f84');pas(M,-2.2,1.1,0,.5,1444.42)}
  {const M=m(5),O=outils(K,M),h=[2.1,4.3].map(u=>({u,w:1.2,y:1449.5,h:1.3,d:.12}));f(M,M.L,1443,h,1);for(const a of h)ferme(O,a,'#8a2f2a',{k:-.02});const p=v=>[[1.9,1448.55,.9],[4.1,1448.55,.9],[4.1,1448.85,0],[1.9,1448.85,0]].map(a=>M.V(a[0],a[1]+v,a[2]));T2(...p(0),ME,H('#8b9093'));T2(...p(.07),SN,[.13,.125,.12])}}
}};
