// Beuil, boulevard et avenue : maisons restées simples entre celles déjà dessinées. zc_788 (coin de la promenade, quatre faces),
// zc_pignon (2315, avec l'ancien 2314 : une seule maison), zc_blanche (2317 : aile blanche à trois niveaux et corps crème), zc_brune (2422), zc_baie (2308 : baie du pignon seulement).
// D'après les photos de rue (IGN 2026 ; regard seulement) et le laser. Repère d'un côté : u depuis la gauche vu du dehors, y altitude, k vers le dehors.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const PT=9,TAU=Math.PI*2,NO='#2a2726',OCRE=['#a8977c','#b5a48a','#9a8c76','#8f8470','#bcae96','#a08a6c'],GRIS=['#8d8c88','#7d7b77','#9b9890','#757370','#a39d92','#867f74'];
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,fin,tube,choc}=X,H=K.hex,quad=K.quad;
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.14+.22*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.45+.75*rn())]}),c=W.V(x+(rn()-.5)*.05,y+(rn()-.5)*.04,e*(.85+.6*rn())),v=q=>W.V(q[0],q[1],q[2]??-.01);
  for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(v(a),v(b),v(d),c,PIERRE,sc(k,.94+.12*rn()))}};
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 const moellons=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.82;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=Math.min(y0,yb(s));y1=Math.max(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t){const f=.62;G.push([s+(rn()-.5)*t*f,y+(rn()-.5)*ho*f])}
  const ga=(o.g??.022)/2;for(const c of G){const s=Math.min(s1,Math.max(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>dans(n,c[0],c[1],.05)))continue;
   let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.6)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(Math.min(s1,s+.1))-f(Math.max(s0,s-.1)))/(Math.min(s1,s+.1)-Math.max(s0,s-.1)),ma=Math.abs(pe(yt,s))>1.2?0:pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.01);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);for(const q of o.cp??[])p=coupe(p,...q);
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;pierre(W,p,(o.e??.06)*(.7+.6*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
 };
 const trous=(u0,u1,y0,y1,ho,g=.05)=>{let R=[[u0,u1,y0,y1]];for(const h of ho){const a=h.u-g,b=h.u+h.w+g,c=h.y-g,d=h.y+h.h+g;R=R.flatMap(([p,q,r,s])=>a>=q||b<=p||c>=s||d<=r?[[p,q,r,s]]:[[p,Math.min(q,Math.max(p,a)),r,s],[Math.max(p,Math.min(q,b)),q,r,s],[Math.max(p,a),Math.min(q,b),r,c],[Math.max(p,a),Math.min(q,b),d,s]].filter(t=>t[1]-t[0]>.1&&t[3]-t[2]>.1))}return R},
  pierres=(W,u0,u1,y0,y1,t,cols,ho=[],o={})=>{for(const[a,b,c,d]of trous(u0,u1,y0,y1,ho))moellons(W,a,b,()=>c,()=>d,Math.min(t,(b-a)*.9),cols,{e:.03,...o})},
  para=(M,u,y,k,r,c='#d5d5d2')=>{const n=14,A=[0,.55,1],P=(j,a)=>M.V(u+Math.cos(a)*r*A[j],y+Math.sin(a)*r*A[j],k+r*.26*A[j]*A[j]-Math.sin(a)*r*A[j]*.15);for(let j=1;j<3;j++)for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;quad(P(j,a),P(j,b),P(j-1,b),P(j-1,a),PT,H(c))}tube([M.V(u,y,k),M.V(u,y-.1,k-r*.5)],.02,'#8d9092',0,5);tube([M.V(u,y-r*.9,k+r*.4),M.V(u,y-.02,k+r)],.012,'#6f7274',0,5)},
  haut=(M,e=.18)=>u=>K.yR(...M.at(u,-.06))-e,
  // mur habillé : ouvertures ho, fond peint d'une couleur puis dessin
  mur=(M,y0,ho,c,dessin)=>{const T=haut(M);peau(M,{u0:0,u1:M.L,y0,top:T,ho:ho.map(h=>({d:.14,...h})),s:58,ret:c,dessin:P=>{P.bo(-1,y0-1,M.L+2,30,c);dessin(P,T)}});return T},
  // bardage de planches verticales, de y0(u) au toit, percé des trous ho
  bardage=(M,O,T,u0,u1,y0,c,ho=[],p=.22)=>{const n=Math.round((u1-u0)/p),w=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+i*w,z=Math.min(T(a+.01),T(a+w-.01)),k=.026+.008*rn(),kc=O.va(c,.42);let y=y0;for(const h of ho.filter(h=>h.u<a+w-.01&&h.u+h.w>a+.01).sort((x,y)=>x.y-y.y)){if(h.y>y+.02)O.b(a+.003,w-.006,0,k,y,h.y,BOIS,kc);y=h.y+h.h}if(z>y+.03)O.b(a+.003,w-.006,0,k,y,z,BOIS,kc);const A_=T(a+.003),B_=T(a+w-.003),kf=k-.003;if(z>y+.03&&Math.abs(A_-B_)>.02)quad(...(A_>B_?[M.V(a+.003,A_,kf),M.V(a+.003,z-.05,kf),M.V(a+w-.003,z-.05,kf),M.V(a+w-.003,B_,kf)]:[M.V(a+.003,z-.05,kf),M.V(a+w-.003,z-.05,kf),M.V(a+w-.003,B_,kf),M.V(a+.003,A_,kf)]),BOIS,kc)}O.b(u0,u1-u0,0,.045,y0-.09,y0+.03,BOIS,c)},
  // garde-corps de bois : balustres plats, montants, main courante
  garde=(M,O,u,w,k,y,h,c,pas=.15,l=.085)=>{O.b(u,w,k-.05,k+.05,y+h-.06,y+h,BOIS,O.va(c));O.b(u,w,k-.03,k+.03,y+.08,y+.16,BOIS,O.va(c));O.b(u,w,k-.03,k+.03,y+h-.2,y+h-.13,BOIS,O.va(c));const m=Math.max(1,Math.round(w/1.75));for(let i=0;i<=m;i++)O.b(u+(w-.1)*i/m,.1,k-.05,k+.05,y-.12,y+h-.02,BOIS,O.va(c));fin(()=>{const n=Math.round(w/pas);for(let i=0;i<n;i++)O.b(u+w*(i+.5)/n-l/2,l,k+.025,k+.05,y+.04,y+h-.07,BOIS,O.va(c,.35))});neige(M,u,w,k-.05,k+.05,y+h,.05)},
  // balcon : solives, plancher, garde-corps et ses retours
  balcon=(M,O,u,w,p,y,c,h=1,pas,l)=>{for(let i=0,n=Math.round(w/.75);i<=n;i++)O.b(u+(w-.12)*i/n,.12,0,p-.04,y-.3,y-.12,BOIS,O.va(c));for(let i=0,n=Math.round(p/.16);i<n;i++)O.b(u,w,p*i/n,p*(i+1)/n-.008,y-.12-.004*rn(),y-.06,BOIS,O.va(c));O.b(u-.02,w+.04,p-.02,p+.03,y-.32,y-.05,BOIS,O.va(c));garde(M,O,u,w,p-.02,y,h,c,pas,l);
   for(const x of[u+.03,u+w-.03]){for(const[a,b]of[[.08,.16],[h-.2,h-.13],[h-.06,h]])O.b(x-.03,.06,0,p-.05,y+a,y+b,BOIS,O.va(c));fin(()=>{const n=Math.round(p/.16);for(let i=0;i<n;i++)O.b(x-.013,.026,p*(i+.5)/n-.04,p*(i+.5)/n+.04,y+.04,y+h-.07,BOIS,O.va(c,.35))})}neige(M,u+.05,w-.1,.02,p-.1,y-.06,.07)},
  descente=(M,u,y0,y1,c,k=.09)=>{tube([M.V(u,y1,k+.35),M.V(u,y1-.3,k),M.V(u,y0,k)],.045,c,0,7);for(let y=y0+.5;y<y1-.4;y+=1.7)M.b(u-.06,.12,0,k+.05,y,y+.03,PT,'#6f6d68')},
  // paire de volets fermés, posés dans le tableau
  volets=(O,h,c,kp,k=.0)=>{const w=h.w/2;for(let i=0;i<2;i++)O.volet(h.u+i*w+.006,w-.012,h.y+.01,h.h-.02,k,c,{pent:i?-1:1,kp,bar:[.1,.5,.9]})},
  linteau=(O,u,w,y,c,h=.2,k=.09)=>O.b(u,w,-.05,k,y,y+h,BOIS,O.va(c));
 return{
 // --- 788 : pignon de planches sombres, enduit blanc, chaînes et soubassement de pierre à joints clairs ---
 zc_788(){graine(788);const BR='#3b2620',CR='#ddd9cd',VO='#3a2822',JO='#c9c2b2',T0=1459.8,sale=(P,L,a,b)=>{P.use(0,L,a,b,'#b9b2a0','#ece9e0',.7);for(let i=0;i<L*1.6;i++)P.coul(rn()*L,b-.02,.15+rn()*.3,.3+rn()*.7,'#8d8675',.2);P.bo(-1,T0+.02,L+2,8,'#2f211c')},
   pied=(P,L,a,b)=>{P.bo(-1,a-3,L+2,b-a+3,JO);P.grain([[-1,a-3],[L+1,a-3],[L+1,b],[-1,b]],.8);P.use(0,L,a-.5,b,'#9b927f','#ddd6c6',.8)};
  // 1. nord, côté rue : trois petites fenêtres dans le bardage, deux fenêtres et une porte sous linteaux de bois
  {const M=m(0),O=outils(K,M),L=M.L,yb=1456.3,A=[[2.75,.8],[4.8,.8],[6.45,.78]].map(([u,w])=>({u,w,y:1461.18,h:.84,fond:VO})),f0={u:1.15,w:1.0,y:1458.45,h:1.2,c:CR,fond:'#d5d2c8'},f1={u:3.5,w:1.36,y:1458.45,h:1.2,c:CR,fond:'#d5d2c8'},f2={u:6.05,w:1.3,y:1458.45,h:1.2,c:CR,fond:'#d5d2c8'},po={u:8.0,w:.86,y:1457.08,h:2.56,c:'#a99f8d',fond:'#2c1f1a'},ho=[...A,f0,f1,f2,po];
   const T=mur(M,yb,ho,CR,P=>{sale(P,L,1458,T0);pied(P,L,yb,1458.05);P.bo(7.62,yb,L-7.6,T0-yb,JO);P.grain([[7.62,yb],[L,yb],[L,T0],[7.62,T0]],.8)});
   bardage(M,O,T,0,L,T0,BR,A);
   for(const h of A){volets(O,h,'#4a2f25','#2a2522',.03);M.b(h.u-.08,h.w+.16,.03,.05,h.y+h.h,h.y+h.h+.07,PT,BR);M.b(h.u-.04,h.w+.08,.04,.21,h.y-.2,h.y-.03,PT,'#a3603f');neige(M,h.u-.03,h.w+.06,.05,.2,h.y-.03,.05)}
   // volets étroits, à moitié repliés devant un fond clair
   for(const h of[f1,f2])for(const x of[h.u+.02,h.u+h.w-.52])O.volet(x,.5,h.y+.01,h.h-.03,.02,VO,{pent:x<h.u+.1?1:-1,bar:[.14,.84]});O.volet(f0.u+.02,.94,f0.y+.01,f0.h-.03,.0,'#5a3226',{pent:1});
   linteau(O,f0.u-.4,1.75,1459.63,'#5a4132');linteau(O,f1.u-.1,1.6,1459.63,'#5a4132');linteau(O,f2.u-.1,1.55,1459.63,'#5a4132');linteau(O,po.u-.16,1.2,1459.62,'#5a4132',.22,.12);
   // porte à cadre et panneaux
   O.ais(po.u+.02,po.w-.04,po.y+.02,po.h-.04,-.07,'#4a2c21',.14);for(const y of[.06,.85,1.7,2.4])O.b(po.u+.02,po.w-.04,-.07,-.04,po.y+y,po.y+y+.1,BOIS,O.va('#4a2c21'));M.b(po.u+.76,.03,-.04,.0,po.y+1.02,po.y+1.16,PT,'#b8b2a4');roche(K,M,po.u-.06,po.u+po.w+.06,-.1,.34,po.y-.16,po.y,CIMENT,lin('#a39c8d'),.02,.01);
   pierres(M,0,7.62,1456.95,1458.02,.55,OCRE,[po]);pierres(M,7.64,L-.02,1456.8,T0-.04,.58,OCRE,[po]);pierres(M,.02,.34,1458.05,T0-.05,.3,OCRE);
   descente(M,L-.12,1457,T(L-.1),'#c9b9a0',.1);
   // palissades de lames horizontales, claires
   const lames=(u,w,k,y0,y1,c)=>{const n=Math.round((y1-y0)/.145),h=(y1-y0)/n;for(let i=0;i<n;i++)O.b(u,w,k,k+.035,y0+i*h,y0+(i+1)*h-.012,BOIS,O.va(c,.25));for(const x of[u+.02,u+w-.1])O.b(x,.08,k-.09,k-.002,y0-.3,y1+.02,BOIS,O.va(c));neige(M,u,w,k-.05,k+.04,y1,.05)};
   lames(.75,2.15,.55,1457.42,1459.2,'#a98c5c');lames(-1.55,2.25,1.75,1457.45,1459.45,'#b89a66');for(let i=0;i<13;i++)O.b(.7,.035,.6,1.74,1457.45+i*.15,1457.59+i*.15,BOIS,O.va('#a98c5c',.25));
   choc(M,[[-1.55,1.77],[.72,1.77],[.72,.57],[2.9,.57]],1456,1459.3);
  }
  // 2. ouest : mur blanc aveugle percé d'un pavé de verre, haut soubassement
  {const M=m(3),O=outils(K,M),L=M.L,yb=1452.2,v={u:2.0,w:.42,y:1457.75,h:1.95,c:CR,d:.08},T=mur(M,yb,[v],CR,P=>{sale(P,L,1456.4,T0);pied(P,L,yb,1456.45);P.bo(-.1,yb,.42,T0-yb,JO)});
   bardage(M,O,T,0,L,T0,BR);pierres(M,.02,L-.02,1452.7,1456.42,.88,OCRE);pierres(M,.02,.34,1456.45,T0-.05,.3,OCRE);
   for(let i=0;i<2;i++)for(let j=0;j<9;j++)M.b(v.u+.012+i*.205,.19,-.075,-.045-.006*rn(),v.y+.02+j*.214,v.y+.02+j*.214+.198,PT,O.va('#a3b0ae',.2));M.b(v.u,v.w,-.09,-.074,v.y,v.y+v.h,PT,'#c9c8c0');
   descente(M,.5,T0-.05,T(.5),'#b9ab96',.1);
   // lisse de rondins le long du talus, et petite barrière de piquets en haut
   const g=(u,k)=>K.hAt(...M.at(u,k)),p=[];for(let i=0;i<=5;i++){const u=.9+i*1.55,y=g(u,1.7);p.push(M.V(u,y+.82,1.7));tube([M.V(u,y-.3,1.62),M.V(u,y+.9,1.62)],.075,'#6d6253',0,7)}tube(p,.085,'#83755f',0,7);
   for(let i=0;i<5;i++){const u=.15+i*.14,y=g(u,1.1);O.b(u,.09,1.1,1.13,y-.1,y+.95-.05*(i%2),BOIS,O.va('#5a4334',.3))}{const y=g(.5,1.1);for(const h of[.25,.7])O.b(.1,.75,1.06,1.1,y+h,y+h+.07,BOIS,O.va('#5a4334'))}choc(M,[[.1,1.1],[.9,1.7],[8.65,1.7]],1451,1457.9);
  }
  // 3. sud, sur la vallée : deux loges sombres, grande vitre, rez de pierre
  {const M=m(2),O=outils(K,M),L=M.L,yb=1451.2,D={d:.165},l1={u:1.45,w:2.95,y:1456.95,h:2.5,c:'#8f8a80',fond:'#2e211c',...D},l2={u:2.75,w:1.95,y:1460.0,h:1.62,c:'#4a3a32',fond:'#8f8b83',...D},f1={u:6.6,w:2.1,y:1458.0,h:1.35,c:CR,...D},f2={u:6.45,w:2.05,y:1455.0,h:1.42,c:'#a39a88',...D},f3={u:2.75,w:.8,y:1454.55,h:1.5,c:'#8f8778',...D},ho=[l1,l2,f1,f2,f3];
   const T=mur(M,yb,ho,CR,P=>{sale(P,L,1456.5,T0);pied(P,L,yb,1456.5);P.bo(L-.42,yb,.5,1459.2-yb,JO)});
   bardage(M,O,T,0,L,T0,BR,[l2]);pierres(M,.02,L-.02,1452.0,1456.46,.9,OCRE,[f2,f3]);pierres(M,L-.4,L-.02,1456.5,1459.2,.34,OCRE);
   // loge du bas : porte vitrée au fond, garde-corps ajouré de planches
   O.fen(l1.u+1.75,1.05,l1.y+.05,2.05,-.1,'#3a2822',{v:1,bas:2.5,sd:.35});O.b(l1.u,l1.w,-.16,-.13,l1.y+2.15,l1.y+2.5,BOIS,'#4a3026');
   for(let i=0;i<4;i++)O.b(l1.u-.02,l1.w+.04,.01,.045,l1.y+.05+i*.235,l1.y+.22+i*.235,BOIS,O.va(VO,.3));for(const x of[0,.5,1])O.b(l1.u+(l1.w-.09)*x,.09,-.04,.012,l1.y-.02,l1.y+.98,BOIS,VO);neige(M,l1.u,l1.w,0,.05,l1.y+.96,.04);O.b(l1.u-.08,l1.w+.16,-.02,.07,l1.y-.12,l1.y-.02,CIMENT,'#c9c4b6');
   // loge du haut
   for(let i=0;i<3;i++)O.b(l2.u,l2.w,.03,.06,l2.y+.08+i*.26,l2.y+.24+i*.26,BOIS,O.va(VO,.3));for(const x of[0,.5,1])O.b(l2.u+(l2.w-.08)*x,.08,-.02,.032,l2.y,l2.y+.84,BOIS,VO);O.b(l2.u-.1,l2.w+.2,-.02,.07,l2.y+l2.h,l2.y+l2.h+.14,BOIS,BR);neige(M,l2.u,l2.w,.02,.07,l2.y+.84,.04);
   O.fen(f1.u,f1.w,f1.y,f1.h,-.08,'#3a2a24',{v:1,sd:.45});O.b(f1.u-.05,f1.w+.1,-.05,.05,f1.y+f1.h,f1.y+f1.h+.1,BOIS,'#4a3026');O.appui(f1.u-.04,f1.w+.08,f1.y,.06,'#cbc6b8');O.fen(f2.u,f2.w,f2.y,f2.h,-.09,'#6a665e',{v:1,sd:.3});O.fen(f3.u,f3.w,f3.y,f3.h,-.09,'#3a2a24',{v:1,sd:.4});descente(M,L-.1,1453.6,T(L-.1),'#c4b5a0',.1);
  }
  // 4. est : bandeau de fenêtres sous le bardage, vitrages bas
  {const M=m(1),O=outils(K,M),L=M.L,yb=1452.4,D={d:.15,c:'#8f8a80'},W=[[.25,2.15],[2.8,3.65],[6.95,1.2]].map(([u,w])=>({u,w,y:1457.92,h:1.1,...D})),b0={u:.3,w:3.1,y:1455.1,h:1.12,...D},ho=[...W,b0],T1=1459.2;
   const T=mur(M,yb,ho,CR,P=>{P.use(0,L,1456,T1,'#b9b2a0','#ece9e0',.7);pied(P,L,yb,1455.05);P.bo(-.1,yb,.36,T1-yb,JO);P.bo(-1,T1,L+2,8,'#2f211c');for(const h of W)P.coul(h.u,h.y,h.w,.5,'#8d8675',.22)});
   bardage(M,O,T,0,L,T1,BR);pierres(M,.02,.24,1455.1,T1-.05,.24,OCRE);pierres(M,.02,2.6,1452.9,1455.05,.6,OCRE);
   W.forEach((h,i)=>{O.fen(h.u,h.w,h.y,h.h,-.07,'#33241f',{v:i===1?2:1,sd:.4+.1*i})});O.fen(b0.u,b0.w,b0.y,b0.h,-.08,'#4a4038',{v:3,sd:.35});
  }
 },
 // --- 2315 : grand pignon gris, bas de pierre, volets de bois à pentures blanches, long balcon ---
 zc_pignon(){graine(2315);const M=m(2),O=outils(K,M),L=M.L,GR='#8c8c89',yS=1438.6,BR='#4a3027',yb=1431,PB='#dcdad2',
   v1={u:.8,w:1.25,y:1437.05,h:2.05},v2={u:.92,w:1.15,y:1434.95,h:1.9},at={u:4.2,w:.92,y:1440.0,h:.64},p1={u:3.7,w:1.15,y:1437.66,h:1.3},p2={u:6.95,w:1.1,y:1437.66,h:1.28},d1={u:4.1,w:.98,y:1434.95,h:1.85},d2={u:7.35,w:.95,y:1435.2,h:1.7},ho=[v1,v2,at,p1,p2,d1,d2].map(h=>({...h,c:'#77756f',fond:'#2c2320'}));
  const T=mur(M,yb,ho,GR,P=>{P.use(0,L,yS,1443,'#777775','#a5a4a0',.9);P.tache(5,1441.5,3,.8,'#7a7a78',.3);P.bo(-1,yb-1,L+2,yS-yb+1,'#8a877f');P.grain([[-1,yb],[L+1,yb],[L+1,yS],[-1,yS]],.9);P.grain([[-1,yS],[L+1,yS],[L+1,1444],[-1,1444]],.15);P.use(0,L,yb,yS,'#6d6a64','#a7a298',1);for(const h of[at,p1])P.coul(h.u,h.y-.1,h.w,.6,'#6a6966',.3);for(let i=0;i<3;i++)P.fend(1+rn()*7,yS+.4+rn(),.8+rn(),1.2+rn()*.7,.004,'#5c5b58')});
  pierres(M,.02,3.15,1431.9,yS-.03,.42,GRIS,[v1,v2]);pierres(M,3.15,L-.02,1431.9,1437.2,.52,GRIS,[d1,d2]);
  volets(O,v1,'#9a6236',PB,.03);for(const h of[v2,p1,p2,d1,d2,at])volets(O,h,BR,PB,.02);
  for(const h of[v1,v2,p1,p2,at])linteau(O,h.u-.12,h.w+.24,h.y+h.h,h===v1?'#5a3d2c':BR,.1,.07);for(const h of[v1,at])O.appui(h.u-.06,h.w+.12,h.y,.12,'#c2bdb0');
  balcon(M,O,3.2,L-3.25,1.15,1437.75,BR,.98,.15,.08);for(const u of[3.35,6.4,L-.3])O.b(u,.11,.05,1.0,1437.2,1437.44,BOIS,O.va(BR));
  // petit balcon bas, à droite
  balcon(M,O,6.75,L-6.85,.95,1435.45,BR,1,.15,.08);for(const u of[6.85,L-.25])O.b(u,.11,.78,.89,K.hAt(...M.at(u,.85))-.2,1435.2,BOIS,O.va(BR));
  descente(M,.12,1432.2,T(.15),'#8b8f92',.1);
 },
 // --- 2317 : aile blanche à trois niveaux, corps crème en retrait ---
 zc_blanche(){graine(2317);const BO='#6d4329',CR='#dcd8cd';
  {const M=m(4),O=outils(K,M),L=M.L,yb=1431.3,at={u:1.28,w:.98,y:1440.95,h:1.42},mi={u:.6,w:1.9,y:1438.7,h:1.42},ba={u:.72,w:1.8,y:1436.05,h:1.45},ho=[at,mi,ba].map(h=>({...h,d:.16,c:h===at?CR:'#7a5238'}));
   const T=mur(M,yb,ho,CR,P=>{P.use(0,L,yb,1443,'#bdb7a8','#ebe8df',.5);for(const h of[at,mi,ba])P.coul(h.u,h.y-.05,h.w,.7,'#9d9685',.22);P.use(0,L,yb,1433.2,'#8f8a78','#c5c0b0',1.1)});
   for(const h of[mi,ba]){for(const[u,w,y,g]of[[h.u-.08,h.w+.16,h.y+h.h-.02,.1],[h.u-.08,h.w+.16,h.y-.1,.1]])O.b(u,w,-.05,.05,y,y+g,BOIS,O.va(BO));for(const x of[h.u-.08,h.u+h.w-.02])O.b(x,.1,-.05,.05,h.y,h.y+h.h,BOIS,O.va(BO))}
   O.fen(mi.u,mi.w,mi.y,mi.h,-.09,BO,{v:3,sd:.4});O.ais(ba.u,ba.w,ba.y,ba.h,-.08,'#4d3426',.13);O.fen(at.u,at.w,at.y,at.h,-.09,'#4a2e22',{v:2,bas:2,sd:.3});
   garde(M,O,at.u-.02,at.w+.04,.03,at.y+.02,.78,'#4a2e22',.11,.07);O.appui(at.u-.14,at.w+.28,at.y-.02,.14,'#d6d2c6',.1);
   // auvent relevé au-dessus de la porte-fenêtre du haut, un peu plus haut que l'égout
   {const u=1.0,w=1.55,y0=1443.32,t=.05,c=lin('#77797a'),V=(a,y,k)=>M.V(a,y,k),ya=k=>y0+(.72-k)*.17,k0=-1.6,k1=.72;
    Q(V(u,ya(k1)+t,k1),V(u+w,ya(k1)+t,k1),V(u+w,ya(k0)+t,k0),V(u,ya(k0)+t,k0),METAL,c);Q(V(u+w,ya(k1),k1),V(u,ya(k1),k1),V(u,ya(k0),k0),V(u+w,ya(k0),k0),BOIS,lin('#6a3a26'));O.b(u-.03,w+.06,k1-.03,k1+.03,y0-.09,y0+.08,METAL,'#8a8d8e');
    for(const x of[u+.04,u+w-.04]){const y=k=>K.yR(...M.at(x,Math.min(k,.55)))-.05,q=[V(x,y(-1.3),-1.3),V(x,y(.55),.55),V(x,ya(.55),.55),V(x,ya(-1.3),-1.3)];if(ya(.55)>y(.55)+.02)x<u+.5?Q(q[0],q[1],q[2],q[3],BOIS,lin('#7a4a30')):Q(q[1],q[0],q[3],q[2],BOIS,lin('#7a4a30'))}neige(M,u,w,-.6,.7,ya(0)+.1,.12)}
   para(M,3.22,1441.8,.55,.4);O.b(3.2,.04,0,.36,1441.72,1441.76,METAL,'#8d9092');descente(M,L-.1,1432.4,T(L-.1),'#8b8f92',.09);descente(M,.08,1432.4,T(.1),'#8b8f92',.09);
   // retour de mur jusqu'à la maison grise voisine
   M.b(L,.42,-1.1,-.75,yb,1441.2,0,CR);
  }
  // corps crème : bardage brun sous l'avant-toit, fenêtre à volets, balcon ajouré ; la fenêtre de droite n'est vue que par son volet
  {const M=m(6),O=outils(K,M),L=M.L,yb=1433.6,CC='#d9d0b8',f={u:1.42,w:1.2,y:1440.5,h:1.08},g={u:6.02,w:1.1,y:1440.5,h:1.08},po={u:1.3,w:2.3,y:1435.0,h:2.05},ho=[{...f,c:CC},{...g,c:CC},{...po,c:'#8a6a52',fond:'#4a2c21'}];
   const T=mur(M,yb,ho,CC,P=>{P.use(0,L,yb,1444,'#c0b492','#ece4cf',.6);P.use(0,L,yb,1436,'#978d75','#c9bfa5',1.1);P.coul(f.u,f.y,f.w,.6,'#a3987c',.25)});
   bardage(M,O,T,0,L,1441.85,'#5d3a29');
   for(const h of[f,g]){O.fen(h.u,h.w,h.y,h.h,-.07,'#5a3a28',{v:2,sd:.35});O.appui(h.u-.06,h.w+.12,h.y,.08,'#cfc7b2');for(const x of[h.u-.68,h.u+h.w+.06])O.volet(x,.62,h.y-.02,h.h+.04,.045,'#80502f',{pent:x<h.u?-1:1,bar:[.12,.88]})}
   volets(O,po,'#5a3022','#2a2522',.0);balcon(M,O,.95,4.9,1.15,1437.75,'#8a5836',.92,.17,.07);O.b(1.0,.1,1.03,1.13,1437.6,T(1)-.35,BOIS,O.va('#8a5836'));for(const u of[1.0,5.7])O.b(u,.13,.95,1.08,K.hAt(...M.at(u,1))-.2,1437.5,BOIS,O.va('#7a4e32'));descente(M,.1,1435,T(.12),'#8b8f92',.09);
  }
 },
 // --- 2308 : maison de pierre ; baie triangulaire vitrée sous le faîte, antenne (le reste du mur vient du relevé) ---
 zc_baie(){graine(2308);const M=m(2),O=outils(K,M),c=M.L/2,y=1440.72,k=.035,w=.98,h=1.02,C='#4a3428';
  K.quad(M.V(c+w,y,k),M.V(c-w,y,k),M.V(c-.02,y+h,k),M.V(c+.02,y+h,k),8,[.25,.25,.4],[[0,0],[2*w,0],[w,h],[w,h]]);
  O.b(c-w-.1,2*w+.2,-.02,.09,y-.1,y,BOIS,C);for(const s of[-1,1]){const p=(a,e,z)=>M.V(c+s*a,e,z),q=[[w+.12,y],[w-.03,y],[0,y+h-.02],[0,y+h+.13]];for(const[z,r]of[[.08,0]]){const v=q.map(t=>p(t[0],t[1],z));s>0?Q(v[1],v[0],v[3],v[2],BOIS,O.va(C)):Q(v[0],v[1],v[2],v[3],BOIS,O.va(C))}const a=q.map(t=>p(t[0],t[1],.08)),b=q.map(t=>p(t[0],t[1],0));s>0?Q(b[0],b[3],a[3],a[0],BOIS,lin(C)):Q(b[3],b[0],a[0],a[3],BOIS,lin(C));s>0?Q(a[1],a[2],b[2],b[1],BOIS,lin(C)):Q(a[2],a[1],b[1],b[2],BOIS,lin(C))}O.b(c-.03,.06,.02,.07,y,y+h-.05,BOIS,C);
  para(M,M.L-.35,1438.8,.42,.36);O.b(M.L-.37,.04,0,.26,1438.7,1438.74,METAL,'#8d9092');
 },
 // --- 2422 : pignon de planches brunes, bas blanc, fenêtre à caisson ---
 zc_brune(){graine(2422);const BR='#4d2f24',CR='#dedbd1',f={u:4.65,w:1.15,y:1459.0,h:1.25};
  {const M=m(2),O=outils(K,M),L=M.L,yb=1452,T=mur(M,yb,[{...f,c:'#e6e4dc'}],CR,P=>{P.use(0,L,yb,1460.6,'#b9b3a4','#efece4',.6);P.use(0,L,yb,1455.5,'#8f8a78','#c5c0b0',.9);P.coul(f.u,f.y,f.w,.7,'#a09a8a',.22)});
   bardage(M,O,T,0,L,1460.62,BR);O.fen(f.u,f.w,f.y,f.h,-.07,'#55301f',{v:2,sd:.35});O.b(f.u-.1,f.w+.2,-.02,.16,f.y+f.h-.02,f.y+f.h+.24,METAL,'#e3e1da');for(const x of[f.u-.05,f.u+f.w])O.b(x,.05,-.02,.03,f.y,f.y+f.h,METAL,'#dcdad2');O.b(f.u-.1,f.w+.2,-.06,.09,f.y-.07,f.y,BOIS,'#6a3e2a');neige(M,f.u-.08,f.w+.16,.0,.15,f.y+f.h+.24,.05);
   para(M,6.95,1461.1,.42,.38);O.b(6.93,.04,.03,.24,1461.0,1461.04,METAL,'#8d9092')}
  // est : bardage plus bas, applique à l'angle
  {const M=m(1),O=outils(K,M),L=M.L,yb=1454.5,T=mur(M,yb,[],CR,P=>{P.use(0,L,yb,1458.7,'#b9b3a4','#efece4',.6)});bardage(M,O,T,0,L,1458.7,BR);
   descente(M,1.35,1456,1458.75,'#3a3634',.09);M.b(.86,.03,0,.2,1458.52,1458.55,PT,NO);M.b(.8,.15,.13,.28,1458.44,1458.48,PT,NO);M.b(.82,.11,.15,.26,1458.22,1458.44,PT,'#cfcaae');M.b(.84,.07,.17,.24,1458.18,1458.22,PT,NO)}
 }
 }};
