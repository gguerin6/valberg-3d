// Vieux Beuil, est et Castel : façades sud vues depuis la vallée (1371, 2327, 275, 278, 276, 1375, 2335, 800) et cabane de pierre du parking (2300).
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes. Vues de 75 à 180 m : formes et places réelles à 30 cm près, menus détails approchés.
// Repères : u depuis la gauche vu du dehors (0 = angle du toit), k vers le dehors (0 = mur), y altitude. Noms mb : zg_creme, zg_brise, zg_galeries, zg_parapet, zg_recoin, zg_loge, zg_planches, zg_vitree, zg_cabane.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ME=4,SN=5,PT=9,HP=2,FER='#2b2826',BLANC='#d9d6cc';
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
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
 const dec=(M,c)=>({...M,at:(u,k=0)=>M.at(u-c,k),V:(u,y,k=0)=>M.V(u-c,y,k),r:(u,...a)=>M.r(u-c,...a),b:(u,...a)=>M.b(u-c,...a),ens:(u,...a)=>M.ens(u-c,...a)});
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const ferme=(O,h,c,o={})=>{const w=h.w/2;for(const s of[0,1])O.volet(h.u+.01+s*w,w-.015,h.y+.01,h.h-.02,o.k??-.05,c,{p:o.p??.12,pent:s?-1:1,bar:o.bar})};
 const ouvre=(O,h,l,c,o={})=>{const y=h.y-.02,H=h.h+.04;if(o.g!==0)O.volet(h.u-l-.02,l,y,H,.045,c,{p:.13,pent:1});if(o.d!==0)O.volet(h.u+h.w+.02,l,y,H,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,c,o);
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const barreaux=(M,p,y,h,c,o={})=>{const W=chemin(M,p),n=Math.max(1,Math.round(W.L/(o.p??.13))),r=(a,b,v0,v1,e)=>T2(W.V(a,y(a)+v0,e),W.V(b,y(b)+v0,e),W.V(b,y(b)+v1,e),W.V(a,y(a)+v1,e),PT,H(c));
  for(let s=0;s<W.L-.01;s+=.8){const e=Math.min(W.L,s+.8);r(s,e,h-.045,h,0);r(s,e,.09,.12,0)}for(let s=0;;s+=o.pot??1.5){const a=Math.min(s,W.L);tube([W.V(a,y(a)-.1),W.V(a,y(a)+h)],.022,c,0,5);if(a>=W.L)break}
  fin(()=>{for(let j=0;j<=n;j++){const s=W.L*j/n;r(Math.max(0,s-.007),Math.min(W.L,s+.007),.1,h-.03,0)}});return W};
 const vieux=(P,u0,u1,y0,y1,f,s,n)=>{P.use(u0,u1,y0,y1,f,s,n);for(let i=0;i<(u1-u0)*1.6;i++)P.coul(u0+rn()*(u1-u0),y1-.05,.15+rn()*.5,.5+rn()*1.8,f,.18)};
 const cadreP=(P,u,w,y,h,e,k,a=1)=>{P.poly(P.bord([[u-e,y-e*.5],[u+w+e,y-e*.5],[u+w+e,y+h+e],[u-e,y+h+e]],.01),k,a)};
 // balcon : plancher de bois ou dalle, solives, de u0 à u1, avancée D, dessus à y ; f(u) garde le plancher sur les pentes
 const plancher=(M,O,u0,u1,D,y,c,o={})=>{const w=u1-u0,{b}=O;b(u0,w,0,D,y-.13,y,BOIS,c);b(u0-.02,w+.04,D-.06,D+.03,y-.2,y+.02,BOIS,o.bande??c);const n=Math.max(2,Math.round(w/1.25)+1);for(let i=0;i<n;i++){const u=u0+.08+(w-.28)*i/(n-1);b(u,.12,0,D-.08,y-.3,y-.13,BOIS,c)}neige(M,u0+.05,w-.1,.04,D-.08,y,.05)};
 // garde-corps de fer sur trois côtés
 const fer=(M,u0,u1,D,y,c=FER,o={})=>barreaux(M,[[u0+.02,0],[u0+.02,D-.03],[u1-.02,D-.03],[u1-.02,0]],()=>y,o.h??.95,c,{p:o.p??.14,pot:o.pot??1.6});
 // garde-corps de planches
 const planches=(M,O,u0,u1,D,y,h,c)=>{const{b}=O;for(const v of[.12,h-.09])b(u0,u1-u0,D-.07,D-.02,y+v,y+v+.09,BOIS,c);b(u0,.09,D-.1,D-.01,y,y+h,BOIS,c);b(u1-.09,.09,D-.1,D-.01,y,y+h,BOIS,c);const n=Math.round((u1-u0-.1)/.16);for(let j=0;j<n;j++)b(u0+.05+(u1-u0-.1)*j/n+.012,(u1-u0-.1)/n-.024,D-.02,D+.008,y+.05,y+h-.03,BOIS,O.va(c,.3));for(const u of[u0,u1-.05])b(u,.05,0,D-.08,y+h-.12,y+h-.03,BOIS,c)};
 // parabole tournée vers le sud
 const parabole=(M,u,y,k,r=.38)=>{const n=12,c=M.V(u,y,k),P=j=>{const a=j/n*Math.PI*2;return M.V(u+Math.cos(a)*r,y+Math.sin(a)*r*.95,k+.09-Math.sin(a)*.05)},w=lin('#dcdad3');for(let j=0;j<n;j++){const a=P(j),e=P(j+1);Q(c,a,e,e,METAL,sc(w,.9+.1*Math.sin(j)));Q(c,e,a,a,METAL,sc(w,.6))}fin(()=>{tube([M.V(u,y-r*.9,k+.12),M.V(u,y-.02,k+.36)],.012,'#8d8f8f',0,4);tube([M.V(u,y-.04,k-.02),M.V(u,y-.1,Math.max(0,k-.35))],.02,'#8d8f8f',0,5)})};
 // appareil de moellons peint : assises irrégulières et joints
 const appareil=(P,u0,u1,y0,y1,cols,h=.2)=>{for(let y=y0,j=0;y<y1;j++){const e=h*(.75+.5*rn());for(let u=u0-rn()*.3;u<u1;){const w=h*(1.1+1.7*rn()),a=Math.max(u0,u+.012),b=Math.min(u1,u+w-.012);if(b-a>.03){const q=[[a,y+.012+rn()*.02],[b,y+.012+rn()*.02],[b,y+e-.012-rn()*.03],[a,y+e-.012-rn()*.03]];P.poly(q,cols[rn()*cols.length|0],.7+.3*rn());P.trait([q[0],q[1]],.012,'#4e463b',.3)}u+=w}y+=e}};
 // pièce de toile ou de tôle inclinée, du mur vers le dehors
 const pente=(M,u0,u1,k0,y0,k1,y1,c,l=ME)=>T2(M.V(u0,y1,k1),M.V(u1,y1,k1),M.V(u1,y0,k0),M.V(u0,y0,k0),l,H(c));
return{
 // ------------------------------------------------ 1371 : haute maison crème au-dessus des autres
 zg_creme(){graine(1371);const M=dec(m(4),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#cdbfa6',V='#a08a6c',
  A={u:4.7,w:.85,y:1458.3,h:1.3,d:.14},B={u:1.0,w:.8,y:1456.5,h:1.15,d:.14},C={u:5.7,w:.8,y:1456.1,h:1.3,d:.14},D={u:7.62,w:.78,y:1453.4,h:1.3,d:.14},G={u:1.65,w:.8,y:1453.65,h:1.2,d:.14};
  peau(M,{u0:.45,u1:L,y0:1445.2,top:haut(M),ho:[A,B,C,D,G],s:64,ret:E,dessin:P=>{P.bo(0,1445,11,18,E);vieux(P,.45,L,1450,1461,'#a3927a','#dfd3bc',1);P.tache(6.5,1454.5,2.6,2,'#bfa58c',.5);P.tache(2.5,1458.2,2,1.4,'#b9aa92',.5);P.coul(4.6,1458.2,1,1.8,'#97876f',.4);P.coul(5.6,1456,1,1.6,'#97876f',.35);for(const h of[A,B,C,D,G])cadreP(P,h.u,h.w,h.y,h.h,.1,'#d9cdb6',.55);P.bo(0,1445,11,2.4,'#8d8068',.35);P.fend(6.9,1457.3,1.6,-1.7);P.fend(3.3,1456.2,1.3,-1.4)}});
  for(const h of[A,B,C,D,G]){fenetre(O,h,'#5f4a3a',{sd:.15+rn()*.4});O.appui(h.u-.06,h.w+.12,h.y,.06,'#a99c86')}ouvre(O,D,.38,V);ouvre(O,G,.38,V);
  descente(M,L-.12,1449.6,1456.9,'#d2cfc4');
  // chevrons sous l'avancée du toit
  for(let i=0;i<=8;i++){const u=.6+(L-.9)*i/8,y=K.yR(...M.at(u,.2));b(u-.05,.1,0,.4,y-.24,y-.1,BOIS,'#4a3227')}},
 // ------------------------------------------------ 2327 : pignon bas devant la maison crème
 zg_brise(){graine(2327);const M=dec(m(2),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#c9bfae',V='#6a5040',
  A={u:3.6,w:.78,y:1451.15,h:.85,d:.13},B={u:1.9,w:.7,y:1449.3,h:1.1,d:.13},G={u:4.2,w:2.0,y:1448.65,h:1.8,d:.165,c:'#6d5f50',fond:'#1b1613'},D={u:8.2,w:.6,y:1449.05,h:.8,d:.13},F={u:1.6,w:1.1,y:1446.75,h:1.1,d:.13},J={u:4.1,w:1.2,y:1446.75,h:1.1,d:.13},N={u:8.35,w:.5,y:1446.9,h:.6,d:.13},Pt={u:1.6,w:.9,y:1443.62,h:2.0,d:.16,fond:'#1a130f'};
  peau(M,{u0:.45,u1:L,y0:1442.9,top:haut(M),ho:[A,B,G,D,F,J,N,Pt],s:72,ret:E,dessin:P=>{P.bo(0,1442,11,13,E);vieux(P,.45,L,1443,1453,'#9b8d78','#ddd3c1',1.1);P.tache(2.6,1448.7,1.5,1,'#c3a48f',.6);P.tache(7.4,1448.4,1.6,1.4,'#b3a58f',.6);cadreP(P,B.u,B.w,B.y,B.h,.11,'#e6e1d5',.95);for(const h of[A,F,J])cadreP(P,h.u,h.w,h.y,h.h,.08,'#d8cfbf',.6);P.poly(P.bord([[0,1442],[11,1442],[11,1444.3],[7,1444.5],[3,1444.2],[0,1444.4]],.05),'#8f8573',.7);P.chute([[6.6,1447.9],[7.4,1447.7],[7.5,1447.1],[6.7,1447.0]]);P.fend(3.1,1450.9,1.4,-1.9)}});
  for(const h of[A,B,D,N])fenetre(O,h,h===B?'#e0dcd0':'#5a4636',{sd:.25+rn()*.3,v:h.w<.65?1:2});for(const h of[F,J]){fenetre(O,h,'#6a5040',{sd:.4});ouvre(O,h,.5,V);O.appui(h.u-.06,h.w+.12,h.y,.06)}
  // grande baie sombre, portes vitrées au fond, linteau de bois
  O.fen(4.24,1.0,1448.67,1.74,-.1,'#5b4a3c',{v:1,sd:.6});O.fen(5.22,.94,1448.67,1.74,-.1,'#5b4a3c',{v:1,sd:.45});b(4.05,2.3,-.03,.06,1450.45,1450.65,BOIS,'#4a3a30');
  fer(M,4.1,6.3,.32,1448.62,'#4b4540');b(4.05,2.3,0,.34,1448.5,1448.62,CIMENT,'#a89e8d');neige(M,4.1,2.2,.02,.3,1448.62,.04);
  O.ais(1.62,.86,1443.64,1.96,-.07,'#5b4434',.13);O.appui(1.5,1.1,1443.62,.18,'#9a9181');
  for(let i=0;i<=8;i++){const u=.6+(L-.9)*i/8,y=K.yR(...M.at(u,.2));b(u-.05,.1,0,.4,y-.24,y-.1,BOIS,'#4a3f38')}},
 // ------------------------------------------------ 275 : trois galeries superposées sous le toit clair
 zg_galeries(){graine(275);const M=dec(m(2),.62),O=outils(K,M),{b}=O,L=.62+M.L,E='#c9c1b0',BR='#4d3427',RG='#7c5040',
  A={u:2.7,w:.85,y:1451.02,h:1.95,d:.15},C={u:4.95,w:.9,y:1451.02,h:1.85,d:.12},D={u:7.4,w:.85,y:1451.02,h:1.9,d:.16,fond:'#1a1411'},F={u:2.9,w:2.0,y:1448.32,h:1.98,d:.16,fond:'#1b1512'},G={u:7.5,w:.9,y:1448.32,h:1.7,d:.16,fond:'#1b1512'},I={u:3.2,w:1.1,y:1446.55,h:1.2,d:.14},J={u:6.5,w:1.2,y:1444.95,h:2.3,d:.16,fond:'#17110e'};
  peau(M,{u0:.62,u1:L,y0:1442.7,top:haut(M,.12),ho:[A,C,D,F,G,I,J],s:72,ret:E,dessin:P=>{P.bo(0,1442,11,13,E);vieux(P,.62,L,1448.2,1454,'#9a8f7b','#ded8ca',1);P.tache(1.7,1452,1,1.1,'#d9d5c4',.6);const o=P.bord([[0,1441],[11,1441],[11,1448.15],[0,1448.2]],.03);P.poly(o,'#b08c62');P.use(.62,L,1445.2,1448.1,'#85633f','#c9a77c',1.2);P.coul(1.5,1448,3,1.6,'#6f5235',.3);const q=P.bord([[0,1441],[11,1441],[11,1445.0],[7.5,1445.2],[4,1445.6],[0,1445.4]],.08);P.poly(q,'#8f8674');appareil(P,.62,L,1442.8,1445.1,['#a09682','#8a806e','#b0a48c','#7c7364','#968a74'],.22)}});
  // étage : bardage rouge-brun, volets clos, porte
  fin(()=>O.ais(4.42,.5,1451.02,2.0,.03,RG,.15));fin(()=>O.ais(5.88,1.2,1451.02,2.0,.03,RG,.15));O.ais(2.72,.81,1451.04,1.9,-.08,'#6b4a3a',.13);O.ais(7.42,.81,1451.04,1.85,-.1,'#33241d',.13);ferme(O,C,'#8a5a46');
  O.fen(2.92,.98,1448.34,1.94,-.08,'#4a3329',{v:1,sd:.5});O.fen(3.9,.98,1448.34,1.94,-.08,'#4a3329',{v:1,sd:.35});O.fen(7.52,.86,1448.34,1.66,-.08,'#4a3329',{v:1,sd:.6});fenetre(O,I,'#6a4334',{sd:.3});b(3.05,1.4,-.02,.05,1447.75,1447.9,BOIS,BR);O.ais(6.52,1.16,1444.97,2.26,-.08,'#5e4436',.14);
  plancher(M,O,.7,9.2,1.12,1451,BR);fer(M,.7,9.2,1.12,1451,'#3a302b');plancher(M,O,1.75,8.95,1.05,1448.3,BR);fer(M,1.75,8.95,1.05,1448.3,'#3a302b');plancher(M,O,2.9,9.2,1.0,1444.92,'#5a4a3f');fer(M,2.9,9.2,1.0,1444.92,'#3a302b');
  // poteaux jusqu'à la sablière
  const ys=K.yR(...M.at(5,1.05))-.12;b(.62,L-.62,.98,1.1,ys-.18,ys,BOIS,BR);for(const u of[.72,3.85,6.95,9.08])b(u,.12,.98,1.1,1451,ys-.18,BOIS,BR);for(const u of[2.95,6.05,8.8]){b(u,.11,.9,1.01,1444.95,1448.1,BOIS,BR)}for(const u of[3.1,8.95])b(u,.12,.8,.92,1443.0,1444.7,BOIS,BR);
  // tuyau blanc oblique, descente et parabole
  tube([M.V(1.15,1451.0,1.2),M.V(1.5,1448.8,.9),M.V(1.95,1446.4,.12),M.V(1.95,1444.2,.12)],.055,BLANC,0,7);tube([M.V(.7,1452.8,1.42),M.V(9.2,1452.75,1.42)],.07,'#c9c8c0',1,7);descente(M,9.12,1443.9,1450.8,BLANC);parabole(M,8.75,1450.05,1.12,.4)},
 // ------------------------------------------------ 278 : pignon ocre, balcon à parapet plein porté par deux piles
 zg_parapet(){graine(278);const E='#b3987a',ST=['#9d8f79','#86796a','#ae9f86','#7a6e60','#a6927a','#94836c'];
  {const M=dec(m(4),.15),O=outils(K,M),{b}=O,L=.15+M.L,A={u:1.4,w:.78,y:1452.2,h:.92,d:.15},B={u:3.9,w:.74,y:1452.25,h:.8,d:.15},C={u:2.9,w:.58,y:1453.45,h:.68,d:.13},D={u:2.35,w:1.05,y:1450.1,h:1.85,d:.16,fond:'#17120f'},G={u:3.3,w:.75,y:1446.3,h:1.9,d:.165,fond:'#120e0c'};
   peau(M,{u0:.15,u1:L,y0:1441.6,top:haut(M,.13),ho:[A,B,C,D,G],s:88,ret:E,dessin:P=>{P.bo(0,1441,5,14,E);vieux(P,.15,L,1443,1454,'#7f684f','#cdb596',1.2);P.poly(P.bord([[0,1452.9],[1.3,1453.05],[3.2,1453.3],[5,1453.2],[5,1455],[0,1455]],.05),'#968a7b',.75);P.poly(P.bord([[.9,1441],[4.4,1441],[4.4,1449.9],[.9,1449.9]],.05),'#8c705a',.75);P.tache(2.6,1448.8,1.7,1.2,'#6a5344',.6);P.tache(1.8,1446,1.2,1.4,'#7a6350',.5);P.coul(1.3,1452.1,1,1.3,'#7d6852',.4);P.coul(3.8,1452.2,.9,1.2,'#7d6852',.35);P.fend(3.3,1452.9,1.2,-1.5);P.chute([[.5,1447.6],[.95,1447.4],[.85,1446.7],[.4,1446.8]])}});
   fenetre(O,A,'#4f3e33',{sd:.3});O.appui(1.3,.98,1452.2,.08,'#cfc5b2');fenetre(O,B,'#4f3e33',{sd:.5});O.appui(3.82,.9,1452.25,.07,'#cfc5b2');fenetre(O,C,'#8d8679',{sd:.2});O.fen(2.37,1.01,1450.12,1.8,-.09,'#6b5140',{sd:.4});O.ais(3.32,.71,1446.32,1.86,-.1,'#3a2a22',.14);
   // balcon : dalle, parapet plein, store affaissé
   b(1.05,L-1.05,0,.92,1449.95,1450.08,CIMENT,'#8d7c6b');b(1.05,L-1.05,.86,.94,1450.08,1450.92,CREPI,'#b59c88');b(1.05,.08,0,.86,1450.08,1450.92,CREPI,'#ab927e');b(L-.08,.08,0,.86,1450.08,1450.92,CREPI,'#ab927e');b(1.0,L-.95,.83,.97,1450.92,1450.98,CIMENT,'#a08e7b');fin(()=>{for(let u=1.12;u<L-.08;u+=.11)b(u,.05,.94,.955,1450.12,1450.88,CREPI,'#a78d79')});neige(M,1.1,L-1.2,.04,.84,1450.08,.05);
   {const n=6,y=t=>1451.18-.16*Math.sin(t*Math.PI)+.12*t;for(let i=0;i<n;i++){const a=i/n,e=(i+1)/n,U=t=>1.55+(L-1.6)*t;T2(M.V(U(a),y(a),.9),M.V(U(e),y(e),.9),M.V(U(e),1451.62,.02),M.V(U(a),1451.62,.02),HP,H('#8b7765'));T2(M.V(U(a),y(a)-.12,.9),M.V(U(e),y(e)-.12,.9),M.V(U(e),y(e),.9),M.V(U(a),y(a),.9),HP,H('#77634f'))}}for(const u of[1.6,L-.12])tube([M.V(u,1450.95,.9),M.V(u,1451.25,.9)],.02,'#6a5a4c',0,5);
   // piles crépies évasées sous le balcon
   for(const[a,w]of[[.15,1.05],[4.25,L-4.25]]){b(a,w,0,.42,1441.6,1449.1,CREPI,'#b0957a');const c=lin('#aa8f74');Q(M.V(a,1449.1,.42),M.V(a+w,1449.1,.42),M.V(a+w,1449.95,.88),M.V(a,1449.95,.88),CREPI,sc(c,.85));Q(M.V(a,1449.1,0),M.V(a,1449.1,.42),M.V(a,1449.95,.88),M.V(a,1449.95,0),CREPI,c);Q(M.V(a+w,1449.1,.42),M.V(a+w,1449.1,0),M.V(a+w,1449.95,0),M.V(a+w,1449.95,.88),CREPI,c)}
   parabole(M,.35,1451.65,.3,.36);for(const u of[.35,1.2,2.2,4.0,4.6]){const y=K.yR(...M.at(u,.05));b(u-.05,.1,-.02,.12,y-.22,y-.09,BOIS,'#5a463a')}}
  // côté ouest : moellons, fente et panneau blanc
  {const M=dec(m(5),.15),O=outils(K,M),{b}=O,L=.15+M.L,N={u:4.72,w:.36,y:1450.15,h:.95,d:.15};
   peau(M,{u0:.15,u1:L,y0:1442.8,top:haut(M,.12),ho:[N],s:72,ret:'#94876f',dessin:P=>{P.bo(-1,1442,8,13,'#8d816d');appareil(P,.1,L+.1,1442.8,1453.2,ST,.24);P.use(.15,L,1443,1453,'#6d6253','#bcae95',.6);P.poly(P.bord([[5.15,1442],[6,1442],[6,1454],[5.2,1454]],.04),'#b3987a',.8)}});
   fenetre(O,N,'#4f3e33',{v:1,sd:.2});fin(()=>moellons(M,.2,4.6,()=>1449.5,()=>1452.7,.42,ST,{e:.05,g:.04}));
   b(2.55,2.45,0,.05,1447.9,1449.3,CIMENT,'#d8d6ce');for(const u of[2.5,3.75,4.97])b(u,.06,0,.07,1447.8,1449.38,BOIS,'#8f8a80')}},
 // ------------------------------------------------ 276 : renfoncement étroit entre deux maisons
 zg_recoin(){graine(276);const M=dec(m(2),.15),O=outils(K,M),{b}=O,L=.15+M.L,E='#a5826a',A={u:.6,w:1.25,y:1447.4,h:1.5,d:.165,c:'#6a5748'};
  peau(M,{u0:.15,u1:L,y0:1442.7,top:haut(M,.1),ho:[A],s:72,ret:E,dessin:P=>{P.bo(0,1442,3,9,E);vieux(P,.15,L,1443,1449.7,'#77594a','#bf9c82',1.1);P.poly(P.bord([[0,1448.95],[3,1448.95],[3,1450.2],[0,1450.2]],.03),'#6b5a4c',.8);P.tache(1.2,1445.5,1,1.2,'#8d6c58',.5)}});
  fenetre(O,A,'#76838f',{sd:.55});b(.2,L-.25,.0,.14,1449.66,1449.86,METAL,'#d6d5ce');b(.5,1.45,-.02,.05,1448.9,1449.05,BOIS,'#4a382d')},
 // ------------------------------------------------ 1375 : moellons ocre, grenier ouvert, deux balcons sombres
 zg_loge(){graine(1375);const ST=['#a99d86','#958a76','#b8ab92','#857a68','#a3957c','#9b9182'],BO='#3d2d25';
  {const M=dec(m(4),.62),O=outils(K,M),{b}=O,L=.62+M.L,A={u:4.2,w:3.25,y:1446.5,h:1.32,d:.165,c:'#5f554a',fond:'#0f0c0a'},B={u:5.1,w:1.05,y:1445.15,h:1.25,d:.12},D={u:4.8,w:1.3,y:1442.42,h:1.95,d:.16,fond:'#1a120e'},G={u:1.0,w:1.15,y:1446.85,h:1.2,d:.165,fond:'#120e0c'},I={u:1.15,w:.9,y:1443.52,h:1.95,d:.16,fond:'#120e0c'};
   peau(M,{u0:.62,u1:L,y0:1437.2,top:haut(M,.13),ho:[A,B,D,G,I],s:72,ret:'#958a77',dessin:P=>{P.bo(0,1436,10,13,'#8b806d');appareil(P,2.3,L,1437.2,1448.6,ST,.21);P.use(2.4,L,1438,1448,'#6f6455','#c6baa2',.6);P.poly(P.bord([[0,1436],[2.38,1436],[2.38,1449],[0,1449]],.02),'#6f6254');P.use(.62,2.35,1438,1448.3,'#4e4339','#8d7f6d',1.3);P.coul(5,1445.1,1.3,1.2,'#5f5546',.3);P.coul(2.8,1442.2,3.6,2.4,'#5f5546',.35)}});
   fin(()=>{const n=[A,B,D].map(h=>({s:h.u+h.w/2,w:h.w,y:h.y,h:h.h,r:0})),k=v=>()=>v,W={V:(s,y,z)=>M.V(s,y,z+.002)},g=(a,e,y0,y1)=>moellons(W,a,e,y0,y1,.4,ST,{e:.045,g:.035}),t=u=>haut(M,.16)(u);g(2.42,4.18,k(1442.3),t);g(7.47,L-.02,k(1441.5),t);g(4.2,5.0,k(1444.95),k(1446.4));g(6.22,7.45,k(1444.95),k(1446.4))});
   // grenier : poteaux et lisse de bois devant le vide
   b(4.15,3.35,-.12,-.02,1447.72,1447.9,BOIS,BO);for(const u of[5.25,6.4])b(u,.1,-.12,-.03,1446.5,1447.74,BOIS,BO);O.ais(4.24,1.0,1446.52,.75,-.1,'#4b392e',.16);
   ferme(O,B,'#5e3a2c');b(4.98,1.3,-.02,.1,1445.03,1445.14,CIMENT,'#d5cfc0');
   // auvent de tôle au-dessus du balcon
   pente(M,3.0,7.1,0,1444.98,.62,1444.72,'#8c877e');T2(M.V(3.0,1444.62,.62),M.V(7.1,1444.62,.62),M.V(7.1,1444.73,.62),M.V(3.0,1444.73,.62),HP,H('#a29a8c'));fin(()=>{for(const u of[3.2,5.0,6.85])tube([M.V(u,1444.3,.03),M.V(u,1444.72,.55)],.018,'#4a423b',0,5)});neige(M,3.05,4,.06,.55,1444.86,.04);
   O.ais(4.82,.63,1442.44,1.9,-.08,'#54352a',.14);O.ais(5.46,.62,1442.44,1.9,-.08,'#54352a',.14);
   plancher(M,O,2.6,6.55,.95,1442.38,BO);{const y=1442.38;for(const v of[.1,1.14]){b(2.6,3.95,.86,.92,y+v,y+v+.07,BOIS,BO);for(const u of[2.6,6.48])b(u,.06,0,.86,y+v,y+v+.07,BOIS,BO)}for(const u of[2.6,4.55,6.45])b(u,.09,.84,.93,y-.05,y+1.24,BOIS,BO);for(let u=2.74;u<4.5;u+=.17)b(u,.05,.87,.9,y+.16,y+1.14,BOIS,'#a08e74');b(4.68,1.74,.86,.89,y+.17,y+1.12,BOIS,'#4c4c50')}
   // partie gauche, dans l'ombre : petit toit de bois, balcon, parabole
   O.ais(1.17,.86,1443.54,1.9,-.1,'#2c211b',.14);b(1.02,1.1,-.14,-.06,1446.87,1447.3,BOIS,'#3b2c24');
   pente(M,.4,2.5,0,1446.85,1.05,1446.5,'#4a4039');T2(M.V(.4,1446.38,1.05),M.V(2.5,1446.38,1.05),M.V(2.5,1446.52,1.05),M.V(.4,1446.52,1.05),HP,H(BO));neige(M,.45,2,.06,1.0,1446.68,.04);
   plancher(M,O,.4,2.45,1.0,1443.48,BO);for(const u of[.42,2.33])b(u,.1,.88,.98,1443.4,1446.5,BOIS,BO);planches(M,O,.42,2.43,1.0,1443.48,.95,BO);parabole(M,1.62,1445.7,.95,.34);
   descente(M,2.42,1438.8,1448.1,'#6c655c');tube([M.V(.4,1447.85,.5),M.V(8.8,1447.6,.42)],.065,'#6f6a63',1,7)}
  // côté est : grand mur aveugle, enduit gris usé sur la pierre
  {const M=dec(m(3),.45),L=.45+M.L;peau(M,{u0:.45,u1:L,y0:1438.2,top:haut(M,.13),s:64,ret:'#94897a',dessin:P=>{P.bo(0,1437,5,15,'#8b806d');appareil(P,.4,L,1438.2,1451,ST,.21);const o=P.bord([[.75,1441.2],[5,1440.6],[5,1452],[.72,1452]],.12);P.poly(o,'#958a7a',.93);P.grain(o,.6);P.use(.7,L,1441,1450.5,'#6f6556','#b5a995',1.2);P.chute([[2.0,1443.6],[2.9,1443.9],[3.0,1443.0],[2.2,1442.7]]);P.chute([[1.2,1446.9],[1.7,1447.1],[1.75,1446.4],[1.25,1446.3]])}})}},
 // ------------------------------------------------ 2335 : pignon de planches, étages en galerie, colonne blanche
 zg_planches(){graine(2335);const M=dec(m(2),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#b0a899',BR='#5a3526',BF='#43291f',
  A={u:2.0,w:.8,y:1446.75,h:1.45,d:.13},B={u:4.2,w:.8,y:1446.75,h:1.45,d:.13},C={u:3.3,w:.78,y:1445.05,h:.86,d:.13},D={u:.95,w:.9,y:1444.02,h:1.9,d:.16,fond:'#14100f'},F={u:2.0,w:.85,y:1444.02,h:1.9,d:.16,fond:'#14100f'},G={u:.9,w:3.9,y:1441.95,h:1.1,d:.15};
  peau(M,{u0:.45,u1:L,y0:1438.1,top:haut(M,.13),ho:[A,B,C,D,F,G],s:76,ret:E,dessin:P=>{P.bo(0,1437,8,16,E);vieux(P,.45,L,1439,1449,'#7f7666','#d0c9ba',1.1);P.bo(0,1449.0,8,4,'#4a3127');P.poly(P.bord([[3.05,1443.9],[5.4,1443.9],[5.4,1446.1],[3.05,1446.1]],.015),'#dcd9cf',.95);P.poly(P.bord([[0,1437],[8,1437],[8,1440.4],[0,1440.6]],.06),'#8b8271',.8)}});
  ferme(O,A,'#4e3227');ferme(O,B,'#4e3227');fenetre(O,C,'#e6e3da',{sd:.45});b(3.2,.98,-.02,.07,1444.98,1445.05,CIMENT,'#e0ddd3');O.fen(.97,.86,1444.04,1.86,-.08,'#50606c',{v:1,sd:.5});O.fen(2.02,.81,1444.04,1.86,-.08,'#50606c',{v:1,sd:.3});for(let i=0;i<4;i++)O.fen(.92+i*.965,.955,1441.97,1.06,-.08,'#6b5342',{v:1,sd:.2+.15*i});
  // pignon : planches debout au nu de l'avancée, jour sombre, garde-corps plein
  {const k=.72,y0=1450.92,c=u=>K.yR(...M.at(u,k))-.13,n=30,a=.7,e=6.2;for(let i=0;i<n;i++){const u=a+(e-a)*i/n,w=(e-a)/n,t=Math.min(c(u),c(u+w));if(t>y0+.03)b(u+.004,w-.008,k-.03,k,y0-rn()*.02,t,BOIS,O.va(BR,.3))}
   let u0=.6,u1=6.4;while(c(u0)<y0)u0+=.05;while(c(u1)<y0)u1-=.05;b(u0,u1-u0,k-.08,k+.03,y0-.12,y0+.04,BOIS,BF);
   plancher(M,O,.55,5.3,.86,1449.3,BF);let v0=.6,v1=5.3;while(c(v0)<1450.42)v0+=.05;while(c(v1)<1450.42)v1-=.05;planches(M,O,v0,v1,.88,1449.3,1.08,BR);for(const u of[v0,2.85,v1-.1])b(u,.11,.74,.85,1449.3,Math.min(y0-.1,c(u+.05)),BOIS,BF)}
  // store clair replié
  pente(M,.5,5.0,.02,1449.12,.98,1448.78,'#d6d2c6',HP);b(.48,4.54,.94,1.06,1448.62,1448.8,METAL,'#dedbd0');
  plancher(M,O,.85,5.3,.9,1446.4,BF);fer(M,.85,5.3,.9,1446.4,'#3a2f29');fin(()=>{for(const u of[1.2,2.5,3.8])b(u,.9,.9,1.08,1446.75,1446.93,BOIS,'#5b4030')});
  // colonne blanche à deux lucarnes minuscules
  b(5.32,1.1,0,.6,1446.5,1448.5,CREPI,'#dcd8cc');b(5.28,1.18,0,.64,1446.38,1446.52,BOIS,BF);b(5.32,1.1,0,.55,1443.6,1446.38,CREPI,'#c4b59c');b(5.28,1.18,0,.66,1448.48,1448.56,BOIS,BF);for(const[u,y,k]of[[5.75,1448.05,.6],[5.68,1445.35,.55]]){b(u,.26,k,k+.012,y,y+.3,METAL,'#15120f');b(u-.03,.32,k,k+.03,y-.05,y,CIMENT,'#bdb29d')}b(5.32,1.1,0,.55,1438.4,1443.6,CREPI,'#a59a86');
  plancher(M,O,.45,5.25,.88,1443.95,BF);fer(M,.45,5.25,.88,1443.95,'#3a2f29');plancher(M,O,.45,5.25,.88,1441.2,'#5e4030');planches(M,O,.47,5.23,.9,1441.2,.95,'#6b4636');for(const u of[.5,5.1])b(u,.11,.74,.85,1438.3,1441.1,BOIS,BF);
  descente(M,.56,1439.0,1449.1,'#d6d3c8',.1)},
 // ------------------------------------------------ 800 : pignon à grande baie, panneaux clairs entre les bois
 zg_vitree(){graine(800);const M=dec(m(2),.45),O=outils(K,M),{b}=O,L=.45+M.L,E='#cfc7b5',BR='#4e382c',CL='#d8cfb4',
  A={u:3.25,w:2.0,y:1445.86,h:2.05,d:.165,fond:'#15110f'},B={u:1.0,w:1.15,y:1443.1,h:1.1,d:.13},D={u:4.4,w:.95,y:1442.15,h:2.0,d:.15},G={u:3.2,w:1.0,y:1439.8,h:1.6,d:.14};
  peau(M,{u0:.45,u1:L,y0:1438,top:haut(M,.13),ho:[A,B,D,G],s:72,ret:E,dessin:P=>{P.bo(0,1437,9,13,E);vieux(P,.45,L,1441.5,1445.7,'#93887a','#e0d9ca',1);P.bo(0,1445.75,9,5,BR);P.use(.45,L,1445.8,1449,'#33241c','#6a5040',1);
   for(const p of[[[.95,1446.0],[2.95,1446.0],[2.95,1446.66],[2.1,1446.66]],[[2.4,1446.92],[3.15,1446.92],[3.15,1447.5]],[[5.5,1446.0],[7.4,1446.0],[6.35,1446.66],[5.5,1446.66]],[[5.4,1446.92],[6.05,1446.92],[5.4,1447.4]]])P.poly(p,CL);
   appareil(P,.45,L,1438,1441.4,['#b0a48c','#9b8f78','#c0b49b','#877c6a','#a6987f'],.22);P.coul(1,1445.5,6.5,1.6,'#7e7364',.4);P.fend(6.4,1444.8,1.6,-1.6)}});
  b(3.25,.1,-.1,.03,1445.86,1447.9,BOIS,BR);b(5.15,.1,-.1,.03,1445.86,1447.9,BOIS,BR);O.fen(3.35,.9,1445.88,1.98,-.08,'#4a3a30',{v:1,sd:.3});O.fen(4.25,.9,1445.88,1.98,-.08,'#4a3a30',{v:1,sd:.5});b(1.9,5.0,-.02,.06,1446.68,1446.88,BOIS,BR);b(3.1,2.3,-.02,.06,1447.9,1448.06,BOIS,BR);
  // rampants de bois sous le toit
  for(const[a,e]of[[.6,4.0],[4.0,7.75]])for(let i=0;i<8;i++){const u=a+(e-a)*i/8,w=(e-a)/8,y=v=>K.yR(...M.at(v,.05))-.14;b(u,w,0,.07,y(u)-.2,y(u),BOIS,BR,y(u+w)-.2,y(u+w))}
  plancher(M,O,.35,8.0,.95,1445.8,BR);fer(M,.35,8.0,.95,1445.8,'#3d3530',{h:.9});b(3.25,1.9,.9,.93,1445.95,1446.6,BOIS,'#7c849a');for(const u of[1.7,6.5])b(u,.12,.78,.9,1442.05,1445.55,BOIS,BR);
  fenetre(O,B,'#6b4634',{sd:.35});ouvre(O,B,.5,'#a0522d');O.appui(.94,1.27,1443.1,.06);O.fen(4.42,.91,1442.17,1.94,-.09,'#6b4634',{sd:.4});plancher(M,O,1.4,7.4,.95,1442.05,'#5b463a');fer(M,1.4,7.4,.95,1442.05,'#3d3530');ferme(O,G,'#7a4a34');
  parabole(M,.75,1445.15,.3,.42);parabole(M,6.35,1444.75,.95,.4)},
 // ------------------------------------------------ 2300 : cabane de moellons du parking, toit de bardeaux
 zg_cabane(){graine(2300);const ST=['#85827b','#6f6d68','#98938a','#7c776e','#a19a8d','#64625e'],BO='#3f332c',k=v=>()=>v;
  {const M=dec(m(2),.15),O=outils(K,M),{b}=O,L=.15+M.L,A={u:.5,w:.58,y:1467.72,h:1.62,d:.165,c:'#5d5a54',fond:'#0d0b0a'},P_={u:1.42,w:.76,y:1467.13,h:2.21,d:.165,c:'#5d5a54',fond:'#1a110d'},B={u:2.52,w:.6,y:1467.72,h:1.62,d:.165,c:'#5d5a54',fond:'#0d0b0a'},t=haut(M,.16);
   peau(M,{u0:.15,u1:L,y0:1466.5,top:t,ho:[A,P_,B],s:90,ret:'#77736b',dessin:P=>{P.bo(0,1466,4,4,'#716d65');appareil(P,.1,L+.1,1466.5,1469.6,ST,.19);P.use(.15,L,1466.8,1469.5,'#55524c','#a8a294',.6)}});
   fin(()=>{const W={V:(s,y,z)=>M.V(s,y,z+.002)},g=(a,e,y0,y1)=>moellons(W,a,e,k(y0),k(y1),.3,ST,{e:.055,g:.03}),h=t(1.8)-.03;g(.17,.48,1466.9,h);g(1.1,1.4,1466.9,h);g(2.2,2.5,1466.9,h);g(3.14,L-.02,1466.9,h);g(.5,1.08,1466.9,1467.6);g(2.52,3.12,1466.9,1467.6)});
   for(const h of[A,B]){b(h.u-.05,h.w+.1,-.12,.09,1467.62,1467.72,CIMENT,'#cbc6ba');for(let y=1467.8;y<1469.28;y+=.165)tube([M.V(h.u,y,-.05),M.V(h.u+h.w,y,-.05)],.062,'#2f2925',0,7)}
   O.ais(1.44,.72,1467.15,2.17,-.09,'#6d3f28',.12);b(1.44,.72,-.09,-.065,1467.55,1467.65,BOIS,'#5a3422');b(1.44,.72,-.09,-.065,1468.85,1468.95,BOIS,'#5a3422');b(2.02,.03,-.09,-.03,1468.1,1468.24,METAL,'#26221f');
   b(.1,L,-.02,.1,1469.34,1469.52,BOIS,BO);for(let i=0;i<5;i++)b(.2+i*.78,.09,-.05,.22,1469.42,1469.56,BOIS,BO);
   roche(K,M,3.2,3.72,.18,.62,1467.0,1467.55,PIERRE,lin('#a89f90'),.16,.05)}
  {const M=dec(m(3),.15),L=.15+M.L,t=haut(M,.14);peau(M,{u0:.15,u1:L,y0:1466.5,top:t,s:90,ret:'#77736b',dessin:P=>{P.bo(0,1466,3,5,'#716d65');appareil(P,.1,L+.1,1466.5,1470.2,ST,.19)}});fin(()=>moellons({V:(s,y,z)=>M.V(s,y,z+.002)},.17,L-.02,k(1467.0),t,.3,ST,{e:.055,g:.03}))}}
}};
