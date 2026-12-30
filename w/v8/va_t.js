// Valberg est, secteur T : résidence de l'avenue (1025 et 2007 réunis), 1067, 1220, 1256, 1154 et sa passerelle, 2167, 2220, piscine (2469).
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser pour les places, les toits et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude (A = 1600).
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const A=1600;
export const R={vt_gen:[0,0,300,60],vt_lav:[304,0,200,120],vt_fit:[508,0,300,60],vt_ref:[0,64,300,56]};
export const H=124;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';
 g.fillStyle='#c9b98f';g.fillRect(0,Y,300,60);g.fillStyle='#3a2a1c';g.font='italic 700 40px Georgia,serif';g.fillText('Le Genhome',150,Y+31,280);
 g.fillStyle='#f1f1ee';g.fillRect(304,Y,200,120);g.fillStyle='#1f4f9a';g.font='800 34px Arial,sans-serif';g.fillText('LAVERIE',404,Y+26,186);g.font='700 21px Arial,sans-serif';g.fillText('AUTOMATIQUE',404,Y+57,186);g.fillStyle='#c2202a';g.font='800 26px Arial,sans-serif';g.fillText('SELF 7J/7',404,Y+91,186);
 g.fillStyle='#1c1a19';g.fillRect(508,Y,300,60);g.fillStyle='#efefec';g.font='800 42px Arial,sans-serif';g.fillText("VAL' FIT",658,Y+32,270);
 g.fillStyle='#4c4b4d';g.fillRect(0,Y+64,300,56);g.fillStyle='#f0e6d2';g.font='600 15px Georgia,serif';g.fillText('RESTAURANT',150,Y+77);g.font='700 30px Georgia,serif';g.fillText('Le REFUGE',150,Y+101,280);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,quad=K.quad;
 const repere=(a,d)=>{const l=Math.hypot(...d);d=[d[0]/l,d[1]/l];const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k];return{L:0,o,D:d,at,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?K.hex(c):c,y0,y1),V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]}}};
 const de=(a,d)=>{const M=repere(a,d);return(u,v)=>M.at(u,v)};
 const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a)}return P[P.length-1][1]};
 const T2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // panneau plein, lames verticales en relief visibles de près
 const planches=(M,O,u,w,k,y0,y1,c,p=.19)=>{O.b(u,w,k-.05,k,y0,y1,BOIS,O.va(c,.08));fin(()=>{const n=Math.max(1,Math.round(w/p)),e=w/n;for(let i=0;i<n;i++)Q(M.V(u+e*i+.012,y0,k+.014),M.V(u+e*(i+1)-.012,y0,k+.014),M.V(u+e*(i+1)-.012,y1,k+.014),M.V(u+e*i+.012,y1,k+.014),BOIS,O.va(c,.34))})};
 // garde-corps à lisses horizontales
 const lisses=(M,O,u,w,k,y,c,o={})=>{const h=o.h??1,n=o.n??4;for(let i=0;i<n;i++){const v=y+.14+(h-.2)*i/(n-1);O.b(u,w,k-.05,k,v-(o.e??.075),v+(o.e??.075),BOIS,O.va(c,.14))}const N=Math.max(1,Math.round(w/(o.p??2.2)));for(let i=0;i<=N;i++)O.b(u+(w-.07)*i/N,.07,k-.12,k-.05,y,y+h,o.m??METAL,o.mc??'#4a4a48')};
 // mur en avant du nu, percé de baies {u,y,w,h}
 const troue=(M,u0,u1,yb,y1,k,ho,l,c,k0=0)=>{const kc=lin(c),U=[...new Set([u0,u1,...ho.flatMap(h=>[h.u,h.u+h.w])])].sort((a,b)=>a-b);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],q=(a+b)/2;let ya=yb(a),yz=yb(b);const f=(p,r,s)=>Q(M.V(a,p,k),M.V(b,r,k),M.V(b,s,k),M.V(a,s,k),l,kc);for(const h of ho.filter(h=>h.u<q&&h.u+h.w>q).sort((p,r)=>p.y-r.y)){if(h.y>Math.min(ya,yz)+.02)f(Math.min(ya,h.y),Math.min(yz,h.y),h.y);ya=yz=h.y+h.h}if(y1>Math.min(ya,yz))f(ya,yz,y1)}
  Q(M.V(u0,y1,k),M.V(u1,y1,k),M.V(u1,y1,k0),M.V(u0,y1,k0),l,kc);
  for(const h of ho){const a=h.u,b=h.u+h.w,f=h.y,g=h.y+h.h,e=k-.24,q=sc(kc,.75);Q(M.V(a,f,e),M.V(a,f,k),M.V(a,g,k),M.V(a,g,e),l,q);Q(M.V(b,f,k),M.V(b,f,e),M.V(b,g,e),M.V(b,g,k),l,q);Q(M.V(a,g,k),M.V(b,g,k),M.V(b,g,e),M.V(a,g,e),l,sc(q,.8));Q(M.V(a,f,e),M.V(b,f,e),M.V(b,f,k),M.V(a,f,k),l,kc)}};
 // baie d'un mur « troue » : vitrée, ou panneau plein (garage, porte)
 const baie=(M,O,h,k,c)=>{if(h.p)planches(M,O,h.u,h.w,k-.18,h.y,h.y+h.h,h.p,h.g??.2);else O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,k-.16,c,{v:Math.max(1,Math.round(h.w/1.1)),sd:.3})};
 const poutre=(M,a,b,e,k0,k1,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/l*e/2,y=(b[0]-a[0])/l*e/2,q=lin(c),p=(P,s,k)=>M.V(P[0]+x*s,P[1]+y*s,k);Q(p(a,-1,k1),p(b,-1,k1),p(b,1,k1),p(a,1,k1),BOIS,q);Q(p(a,1,k1),p(b,1,k1),p(b,1,k0),p(a,1,k0),BOIS,q);Q(p(b,-1,k1),p(a,-1,k1),p(a,-1,k0),p(b,-1,k0),BOIS,sc(q,.6))};
 const toitY=(M,u,k=.3)=>K.yR(...M.at(u,k));
 // bandeau de rive sur la partie haute d'un côté (au-dessus de ymin)
 const bandeau=(M,O,k0,k1,h,ymin,c,d=0)=>{const N=Math.max(2,Math.round(M.L/.5));let s=null;for(let i=0;i<=N;i++){const u=Math.min(M.L-.03,Math.max(.03,M.L*i/N)),y=toitY(M,u,.1);if(y>ymin){s??=[u,y];s[2]=u;s[3]=y}}if(s&&s[2]-s[0]>.4){const u=s[0]-d,w=s[2]-s[0]+2*d;O.b(u,w,k0,k1,s[1]-h,s[1]+.07,CREPI,c,s[3]-h,s[3]+.07)}return s};
return{
 // ------------------------------------------------ résidence de 73 m : piliers blancs montant en cheminée, loges à garde-corps de bois presque noir
 vt_genhome(){graine(1025);const M=repere([-1355.48+.655*4.45,-1351.21-.756*4.45],[.756,.655]),O=outils(K,M),{b}=O,W='#e9e7e1',N='#33201a',D=2.2,F=[1670,1672.9,1675.8,1678.7],
   LO=[[.8,6],[7,9.55],[12.55,15.3],[16.3,20.55],[24.35,28],[29,34],[34.4,37],[38,40.6],[41,46.1],[47.1,49.3],[49.55,55.7],[56.7,59.25],[64.55,70.2],[71.2,72.4]],PI=[[6,7],[15.3,16.3],[28,29],[37,38],[46.1,47.1],[55.7,56.7],[70.2,71.2]];
  const sol=u=>li([[0,1667.5],[8,1667.5],[16,1667.3],[26,1666.9],[36,1666.4],[44,1666],[52,1665.6],[60,1665.1],[73,1664.6]],u),bas=u=>Math.min(sol(u),K.hAt(...M.at(u,2.3)))-.5,toit=u=>Math.min(toitY(M,u,1.2),toitY(M,u,2))-.18;
  // piliers-cheminées
  for(const[a,z]of PI){b(a,z-a,0,2.35,bas(a),1685,CREPI,W);b(a-.08,z-a+.16,-.08,2.43,1685,1685.1,CIMENT,'#8d8a84');for(const k of[.4,1.05,1.7])for(const s of[a-.012,z-.008])b(s,.02,k,k+.4,1684.32,1684.64,METAL,'#211c1a')}
  // dalles, refends, bouts et joues des cours
  for(const[a,z]of LO)for(const y of F)b(a,z-a,0,D,y-.24,y,CREPI,W);
  for(const[a,z]of[[9.55,12.55],[20.55,24.35],[59.25,64.55]]){b(a,z-a,0,D,1669.76,1670,CREPI,W);planches(M,O,a,z-a,D-.04,1670.05,1671.02,N)}
  for(const[a,z]of[[.3,.8],[72.4,73.25]])b(a,z-a,0,D+.02,bas(a),Math.min(toit(a+.05),toit(z-.05)),CREPI,W);
  for(const u of[34.07,34.27,40.67,40.87])b(u-.06,.12,0,D-.02,1670,toit(u),CREPI,W);
  for(const u of[9.62,12.48,20.62,24.28,49.42,59.32,64.48])F.forEach((y,i)=>{b(u-.07,.14,0,D,y,i===3?Math.max(y+2,toit(u+(u===9.62||u===20.62||u===59.32||u===49.42?-.3:.3))):y+2.1,CREPI,W);if(i<3)b(u-.05,.1,.1,D-.12,y+2.1,y+2.66,BOIS,'#2a1d18')});
  // garde-corps pleins et claustras en damier
  LO.forEach(([a,z],j)=>F.forEach((y,i)=>{const w=z-a,c=w>2.4?Math.min(1.4,w*.42):0,g=(i+j)%2;planches(M,O,a+(c&&g?c:0),w-c,D-.03,y+.05,y+1.02,N);b(a,w,D-.12,D+.02,y+1.0,y+1.07,BOIS,N);if(c){const u=g?a:z-c,yh=i<3?y+2.64:Math.min(toit(u+.05),toit(u+c-.05))-.05;const q=Math.round(c/.21);b(u,c,D-.02,D+.04,y+.95,y+1.05,BOIS,N);b(u,c,D-.02,D+.04,yh-.18,yh-.08,BOIS,N);for(let i=0;i<q;i++)b(u+c*(i+.5)/q-.055,.11,D+.03,D+.1,y-.12,yh,BOIS,O.va('#33211a',.2))}}));
  // terrasses hautes : dalle et garde-corps noir
  for(const[a,z]of[[.8,2.6],[19.7,20.5],[49.55,52.3],[71.5,72.4]]){b(a,z-a,0,D,1681.26,1681.42,CREPI,W);lisses(M,O,a,z-a,D-.03,1681.45,'#241b18',{n:5,e:.03,mc:'#241b18'})}
  // soubassement blanc et ses baies
  const h=[[37.5,2,1667.2,2.1],[42.7,2.3,1667.1,2.1],[46.9,1.1,1667.1,2.1],[31,2.5,1666.75,2.35,'#4a3226'],[24.8,2.6,1667.1,2.2],[61.6,1.1,1667.2,1.9],[63,1,1667.2,1.9],[66.5,2.8,1667.15,1.95],[71,1.3,1667.2,1.9],[58.3,1.9,1665.35,1.25],[63,2,1664.95,1.6],[68,1.8,1664.85,1.75],[71,1.2,1664.7,2,'#6a2c22']].map(([u,w,y,H,p])=>({u,w,y,h:H,p}));
  troue(M,.8,72.4,bas,1669.77,1.95,h,CREPI,W);h.forEach(q=>baie(M,O,q,1.95,'#3a2a22'));
  for(const q of[h[0],h[1],h[2]])fin(()=>lisses(M,O,q.u,q.w,1.99,q.y,'#3a2a22',{h:.95,n:3,e:.04}));
  X.ensV(M.V(39.75,1667.7,1.97),M.V(42.35,1667.7,1.97),M.V(42.35,1668.3,1.97),M.V(39.75,1668.3,1.97),['vt_gen']);
  // enseigne de la laverie, en drapeau contre un pilier, lisible des deux côtés
  {const u=56.2,p=(k,y,e)=>M.V(u+e,y,k);b(u-.05,.1,2.42,4.3,1672,1673.15,METAL,'#d9d9d5');X.ensV(p(4.3,1672,.06),p(2.42,1672,.06),p(2.42,1673.15,.06),p(4.3,1673.15,.06),['vt_lav']);X.ensV(p(2.42,1672,-.06),p(4.3,1672,-.06),p(4.3,1673.15,-.06),p(2.42,1673.15,-.06),['vt_lav'])}
  X.choc(M,[[.3,0],[.3,2.2],[73.25,2.2],[73.25,0]],1663,1670)},
 // ------------------------------------------------ immeuble aux galeries de bois gris sur soubassement de gravier lavé
 vt_galeries(){graine(1067);const M=repere([-1341.4+.561*2.4,-1396-.828*2.4],[.828,.561]),O=outils(K,M),{b}=O,G='#86694b',B='#80705f',S='#8c8474',bas=u=>K.hAt(...M.at(u,2.8))-.5,D=2.6;
  const g=[{u:.3,w:3.8,y:1681.6,h:2.6,p:'#e6e5e0',g:.42},{u:5.2,w:4,y:1681.25,h:2.35,p:'#e6e5e0',g:.42}].map(q=>({...q,y:Math.max(q.y,K.hAt(...M.at(q.u+2,3)))}));g.forEach(q=>q.h=Math.max(2,q.h));
  troue(M,-.3,10.5,bas,1685.76,D,g,PIERRE,S);g.forEach(q=>baie(M,O,q,D));for(const u of[-.3,10.3])b(u,.2,0,D-.01,bas(u),1685.76,PIERRE,S);
  troue(M,10.5,31.4,bas,1684.4,D-.1,[],PIERRE,S);b(31.2,.2,0,D-.1,bas(31),1684.4,PIERRE,S);
  // tour de bois à gauche, trois fenêtres à persiennes
  b(-.3,2.7,0,D+.1,1685.76,Math.min(1695.2,toitY(M,.3,.5)-.2),BOIS,G);planches(M,O,-.3,2.7,D+.14,1685.8,Math.min(1695.1,toitY(M,.3,.5)-.25),G,.2);
  for(const y of[1686.9,1689.9,1692.9]){O.fen(.75,1.05,y,1.35,D+.26,'#6a5a48',{v:2,sd:.3});b(.68,1.19,D+.12,D+.17,y-.07,y+1.42,BOIS,'#6a5a48');for(const u of[.13,1.86])fin(()=>O.lames(u,.5,y,1.35,D+.2,'#5f4a39'))}
  const gal=(a,z,F,po)=>{for(const y of F){b(a,z-a,0,D,y-.2,y,BOIS,B);lisses(M,O,a,z-a,D,y,B,{n:4,e:.09,mc:'#55534e'})}for(const u of po)b(u-.09,.18,D-.24,D-.06,1684.4,F[F.length-1]+2.6,BOIS,'#6c5d4d')};
  gal(2.4,18.8,[1686,1689,1692],[6.4,10.5,14.6,18.7]);gal(29,31.9,[1686,1689,1692],[31.7]);
  // treille en biais au-dessus du dernier balcon
  b(2.4,16.4,D-.28,D-.08,1694.55,1694.75,BOIS,B);for(let u=2.6;u<18.8;u+=.9)b(u,.09,0,D+.1,1694.75,1694.9,BOIS,'#6c5d4d');for(let i=0;i<4;i++)poutre(M,[2.5+i*4.05,1692.3],[2.5+i*4.05+1.5,1694.6],.12,D-.2,D-.1,'#6c5d4d');
  // grande boîte de bois en surplomb
  {const h=[{u:21,w:1.4,y:1692.8,h:2.5},{u:25.5,w:1.5,y:1692.8,h:2.5}],c='#a5743f';troue(M,19.3,29,()=>1692.2,1696.4,1.7,h,BOIS,c);h.forEach(q=>baie(M,O,q,1.7,'#5a3f2a'));for(const u of[19.3,28.9])b(u,.1,0,1.69,1692.2,1696.4,BOIS,c);b(19.3,9.7,0,1.68,1692.05,1692.2,BOIS,'#7a5730');fin(()=>{for(let y=1692.4;y<1696.3;y+=.2){let a=19.3;for(const q of[...h.filter(q=>y>q.y-.05&&y<q.y+q.h),{u:29,w:0}]){if(q.u>a)b(a,q.u-a,1.7,1.715,y,y+.012,BOIS,'#6f4c28');a=q.u+q.w}}});for(const u of[19.6,28.6])poutre(M,[u,1690.6],[u,1692.1],.18,.0,1.5,'#7a5730')}
  // ferme apparente du pignon
  {const c='#8a6340',Y=u=>toitY(M,u,.6)-.28;for(const[a,z]of[[1.2,12.5],[12.5,31.4]]){const ya=Y(a),yz=Y(z);poutre(M,[a,ya],[z,yz],.26,.7,.95,c)}b(4.5,24,.7,.95,1697.4,1697.62,BOIS,c);for(const u of[7,12.4,18,24]){const y=Y(u);if(y>1697.8)b(u-.1,.2,.72,.93,1697.6,y,BOIS,c)}}
  X.choc(M,[[-.3,0],[-.3,D],[31.4,D-.1],[31.4,0]],1680,1686)},
 // ------------------------------------------------ immeuble crème à garde-corps violacés, pignons lambrissés
 vt_panneaux(){graine(1220);const V='#5d4650',L='#94592c',W='#e6e0d0';
  const bal=(M,O,u,w,y,D)=>{O.b(u,w,0,D,y-.2,y,CREPI,W);const n=Math.max(1,Math.round(w/1.3)),e=w/n;for(let i=0;i<n;i++)O.b(u+e*i+.04,e-.08,D-.07,D-.03,y+.1,y+.92,METAL,O.va(V,.1));O.b(u,w,D-.09,D-.01,y+.95,y+1.02,BOIS,'#5a3a2c');for(let i=0;i<=n;i++)O.b(u+(w-.05)*i/n,.05,D-.12,D-.07,y,y+.98,METAL,'#4a4244');for(const s of[u,u+w-.05])O.b(s,.05,0,D-.08,y+.1,y+.95,METAL,V)};
  {const M=m(6),O=outils(K,M);for(const y of[1701.8,1704.55,1707.3])bal(M,O,2,6.8,y,1.35);bal(M,O,.05,M.L-.1,1710,1.35);for(const u of[.05,M.L-.3])O.b(u,.25,0,1.3,1710,toitY(M,u+.1,.6)-.2,CREPI,W);lambris(M,O,.05,M.L-.05,1712.9,1.15,L);}
  {const M=m(4),O=outils(K,M);for(const y of[1701.8,1704.55,1707.3,1710.05])bal(M,O,1.7,6.5,y,1.35);for(const y of[1701.9,1704.6])bal(M,O,13.7,9.6,y,1.35);bal(M,O,12.2,M.L-12.3,1707.35,1.35);O.b(12.1,.2,0,1.35,1707.35,toitY(M,12.3,.6)-.2,CREPI,W);O.b(M.L-.25,.2,0,1.35,1707.35,toitY(M,M.L-.3,.6)-.2,CREPI,W);lambris(M,O,12.2,M.L-.05,1710.1,1.15,L)}},
 // ------------------------------------------------ immeuble de pierre grise : galeries entre refends, bandeau blanc, étage de lambris sous le débord
 vt_schiste(){graine(1256);const M=m(2),O=outils(K,M),{b}=O,L=M.L,W='#e8e5dd',B='#5a372c',P='#3f474f',D=1.45,bas=u=>K.hAt(...M.at(u,1.5))-.4,F=[1688.55,1691.4,1694.3],Z=1697.1,U=[.1,...[...Array(7)].map((_,i)=>3.7+3.4*i),L-.12];
  // poteaux d'acier gris bleu ; dalles sombres aux deux premiers étages, blanche au troisième
  for(const u of U)b(u-.08,.16,D-.2,D-.04,bas(u),F[2]-.2,METAL,P);
  F.forEach((y,i)=>b(0,L,0,i>1?D:D-.06,y-.22,y,CREPI,i>1?W:'#857a70'));
  // garde-corps : planches couchées au premier, barreaux de bois au deuxième
  for(let i=1;i<U.length;i++){const a=U[i-1]+.1,w=U[i]-U[i-1]-.2;for(let j=0;j<5;j++)b(a,w,D-.06,D-.02,F[0]+.08+j*.19,F[0]+.25+j*.19,BOIS,O.va(B,.18));for(const y of F.slice(0,2))b(a-.02,w+.04,D-.1,D+.02,y+1.03,y+1.1,BOIS,B);b(a,w,D-.07,D-.02,F[1]+.1,F[1]+.18,BOIS,B);fin(()=>{const n=Math.round(w/.24);for(let j=0;j<n;j++){const u=a+w*(j+.5)/n-.05;T2(M.V(u,F[1]+.18,D-.04),M.V(u+.1,F[1]+.18,D-.04),M.V(u+.1,F[1]+1.03,D-.04),M.V(u,F[1]+1.03,D-.04),BOIS,O.va(B,.22))}})}
  // claustra de lames devant la septième travée, garde-corps bas de la terrasse
  for(let j=0;j<20;j++)b(22.8,1.2,D-.03,D+.01,F[0]+.06+j*.19,F[0]+.18+j*.19,BOIS,O.va('#6b4133',.16));
  {const g=K.hAt(...M.at(26.5,1.4));lisses(M,O,24.2,L-24.35,D-.02,g,'#6b3b2d',{n:4,h:1,e:.06,mc:P,p:4.6})}
  // bandeau blanc du troisième étage : loggias à garde-corps et fenêtres
  {const h=U.slice(1).map((z,i)=>{const c=(z+U[i])/2;return[0,3,5,7].includes(i)?{u:c-1.15,w:2.3,y:F[2]+.02,h:2.2,lo:1}:{u:c-.68,w:1.36,y:F[2]+.95,h:1.2}});troue(M,0,L,()=>F[2],Z-.25,D+.02,h,CREPI,W);
   for(const q of h)if(q.lo){b(q.u,q.w,D-.12,D-.02,q.y+.93,q.y+1,BOIS,B);b(q.u,q.w,D-.09,D-.04,q.y+.06,q.y+.14,BOIS,B);fin(()=>{for(let j=0;j<10;j++){const u=q.u+q.w*(j+.5)/10-.05;T2(M.V(u,q.y+.14,D-.06),M.V(u+.1,q.y+.14,D-.06),M.V(u+.1,q.y+.93,D-.06),M.V(u,q.y+.93,D-.06),BOIS,O.va(B,.22))}})}else{baie(M,O,q,D+.02,'#4a3a32');b(q.u-.12,q.w+.24,D+.02,D+.12,q.y-.09,q.y,CREPI,W)}}
  // dernier niveau en retrait : terrasse, garde-corps, poteaux de métal bleu-gris portant le débord
  b(0,L,0,D+.05,Z-.25,Z,CREPI,W);lisses(M,O,0,L,D,Z,B,{n:4,e:.07,mc:'#5d6b75',p:3.6});for(const u of U)b(Math.max(.03,Math.min(L-.1,u))-.03,.09,D-.1,D-.01,Z,toitY(M,Math.max(.1,Math.min(L-.1,u)),.9)-.25,METAL,'#5d6b75');
  fin(()=>{for(let u=.3;u<L;u+=1.13)b(u,.12,0,D,toitY(M,u,.7)-.42,toitY(M,u,.7)-.22,BOIS,'#7e3a2a')})},
 // ------------------------------------------------ entrée haute du 1154 : passerelle rouge, porche de pierre, volume blanc aux trois hublots
 vt_passerelle(){graine(1154);const p=de([-1106.4,-1298.1],[.7105,.7037]),M=repere(p(15.3,.62),[-.7105,-.7037]),O=outils(K,M),{b}=O,S='#857d6f',W='#dedbd4',R_='#7d2a2e',y=1691.95,bas=u=>K.hAt(...M.at(u,2.5))-.6;
  b(2.4,5.2,0,4.1,bas(5),1697.2,PIERRE,S);b(2.3,5.4,-.05,4.2,1697.2,1697.35,CIMENT,'#6f6a62');
  b(3.55,2.9,4.1,4.16,y,y+2.75,BOIS,'#4e2e1c');planches(M,O,3.7,2.6,4.22,y+.02,y+2.6,'#7a4526',.16);
  for(const s of[-1,1]){const c=5,q=lin('#5f625f'),P=(x,h,k)=>M.V(c+s*x,h,k),a=P(0,1696.25,4.05),e=P(0,1696.25,5.2),f=P(2,1695.35,5.2),g=P(2,1695.35,4.05);if(s>0)Q(e,f,g,a,METAL,q);else Q(f,e,a,g,METAL,q);const d=v=>[v[0],v[1]-.1,v[2]];if(s>0)Q(d(a),d(g),d(f),d(e),BOIS,lin('#6a4a34'));else Q(d(g),d(a),d(e),d(f),BOIS,lin('#6a4a34'));poutre(M,s>0?[c,1696.17]:[c-2,1695.27],s>0?[c+2,1695.27]:[c,1696.17],.16,5.08,5.2,'#6a4a34');poutre(M,[c+s*1.75,1694.4],[c+s*1.75,1695.35],.14,4.1,4.25,'#6a4a34')}
  b(.2,2.2,0,2.55,bas(1),1696.3,CREPI,W);b(.15,2.3,-.02,2.62,1696.3,1696.42,CIMENT,'#8d8a84');for(const u of[.75,1.3,1.85]){const n=12,k=lin('#1d3a30'),c=[u,1694.9];for(let i=0;i<n;i+=2){const q=j=>M.V(c[0]+Math.cos(j/n*6.2832)*.2,c[1]+Math.sin(j/n*6.2832)*.2,2.57);Q(M.V(c[0],c[1],2.57),q(i),q(i+1),q(i+2),METAL,k)}}
  // tablier jusqu'au trottoir de la route
  const k1=12.4,a=3,z=7;b(a,z-a,4.1,k1,y-.35,y,CIMENT,'#8f8a82');Q(M.V(a,y+.012,k1),M.V(z,y+.012,k1),M.V(z,y+.012,4.12),M.V(a,y+.012,4.12),CIMENT,lin(R_));pas(M,a,z-a,4.1,k1,y);neige(M,a+.1,z-a-.2,4.2,k1-.1,y+.01);
  for(const u of[a+.06,z-.06]){const f=(h,e)=>b(u-e/2,e,4.15,k1-.6,y+h-.05,y+h+.03,BOIS,'#5b3527');f(.12,.06);f(1.05,.1);for(let k=4.2;k<k1-.5;k+=2.3)b(u-.05,.1,k,k+.1,y,y+1.05,BOIS,'#5b3527');fin(()=>{for(let k=4.4;k<k1-.65;k+=.17)b(u-.02,.04,k,k+.045,y+.12,y+1.02,BOIS,'#6a3f2e')});X.choc(M,[[u,4.1],[u,k1-.6]],y-.5,y+1.1)}
  X.choc(M,[[.2,0],[.2,2.55],[2.4,2.55],[2.4,4.1],[7.6,4.1],[7.6,0]],1684,1696)},
 // ------------------------------------------------ immeuble à grand bandeau blanc
 vt_fit(){graine(2167);for(const i of[1,2,8]){const M=m(i),O=outils(K,M);bandeau(M,O,.42,.74,1.55,1666,'#e8e6e1',.6)}
  const M=m(8),O=outils(K,M),y=1660.2;O.b(17,7.6,.02,.16,y-.62,y+.62,METAL,'#1c1a19');X.ensV(M.V(17.6,y-.58,.18),M.V(23.4,y-.58,.18),M.V(23.4,y+.58,.18),M.V(17.6,y+.58,.18),['vt_fit'])},
 // ------------------------------------------------ immeuble du restaurant : rive blanche tout autour, enseigne
 vt_refuge(){graine(2220);for(let i=0;i<8;i++){const M=m(i),O=outils(K,M);O.b(-.62,M.L+1.24,.5,.7,1681.6,1682.56,CREPI,'#e6e2d8')}
  const M=m(6),O=outils(K,M),y=1672.95;O.b(14.4,9.4,.02,.12,y-.05,y+.1,BOIS,'#3e2c24');T2(M.V(14.4,y-.95,1.36),M.V(23.8,y-.95,1.36),M.V(23.8,y,.1),M.V(14.4,y,.1),CREPI,lin('#57565a'));Q(M.V(14.4,y-1.2,1.36),M.V(23.8,y-1.2,1.36),M.V(23.8,y-.94,1.36),M.V(14.4,y-.94,1.36),CREPI,lin('#4c4b4d'));X.ensV(M.V(17.7,y-1.5,1.38),M.V(20.5,y-1.5,1.38),M.V(20.5,y-.96,1.38),M.V(17.7,y-.96,1.38),['vt_ref'])},
 // ------------------------------------------------ piscine : verrière en berceau et cône de bardeaux
 vt_bains(){graine(2469);const p=de([-1242.46,-1074.9],[.977,-.214]),M=repere(p(0,36),[.977,-.214]),O=outils(K,M),{b}=O,Lv=36.2,Lu=20.6,h=u=>1653.15+3.1*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u/Lu*2-1),2.3))),C=lin('#c9d2d1'),B='#e6e7e4',n=12,nb=12,y0=1649;// k : du pignon sud (0) vers le nord (−36)
  for(let j=0;j<nb;j++)for(let i=0;i<n;i++){const a=Lu*i/n,z=Lu*(i+1)/n,k=-Lv*j/nb,q=-Lv*(j+1)/nb;Q(M.V(a,h(a),k),M.V(z,h(z),k),M.V(z,h(z),q),M.V(a,h(a),q),METAL,sc(C,.94+.1*rn()))}
  for(let j=0;j<=nb;j++){const k=-Lv*j/nb;for(let i=0;i<n;i++){const a=Lu*i/n,z=Lu*(i+1)/n;Q(M.V(a,h(a)+.05,k+.06),M.V(z,h(z)+.05,k+.06),M.V(z,h(z)+.05,k-.06),M.V(a,h(a)+.05,k-.06),METAL,lin(B))}}
  // pignons vitrés à montants, longs pans
  const g=lin('#4f6468');for(const[k,s]of[[0,1],[-Lv,-1]]){for(let i=0;i<n;i++){let a=Lu*i/n,z=Lu*(i+1)/n;if(s<0)[a,z]=[z,a];Q(M.V(a,y0-.5,k),M.V(z,y0-.5,k),M.V(z,h(z),k),M.V(a,h(a),k),METAL,sc(g,.85+.3*rn()))}for(let i=0;i<=n;i++){const u=Lu*i/n;b(Math.min(Lu-.1,Math.max(0,u-.05)),.1,Math.min(k,k+s*.09),Math.max(k,k+s*.09),y0-.5,h(u),METAL,B)}for(const y of[1651.2,1653.1])b(0,Lu,Math.min(k,k+s*.08),Math.max(k,k+s*.08),y,y+.09,METAL,B)}
  for(const s of[0,1]){const u=s?Lu:0;for(let j=0;j<nb;j++){let k=-Lv*j/nb,q=-Lv*(j+1)/nb;if(!s)[k,q]=[q,k];Q(M.V(u,y0-.5,k),M.V(u,y0-.5,q),M.V(u,1653.15,q),M.V(u,1653.15,k),METAL,sc(g,.85+.3*rn()));b(s?Lu:-.09,.09,-Lv*j/nb-.12,-Lv*j/nb,y0-.5,1653.2,METAL,B)}b(s?Lu:-.1,.1,-Lv,0,1652.95,1653.2,METAL,B);b(s?Lu:-.1,.1,-Lv,0,y0-.5,1649.7,CIMENT,'#b9b6ae')}
  X.choc(M,[[0,0],[Lu,0],[Lu,-Lv],[0,-Lv],[0,0]],1648,1653);
  // toit rond : cône de bardeaux et rive grise
  {const N=repere(p(36.6,15.6),[.977,-.214]),nn=24,c='#6f655a';for(let r=0;r<5;r++){const a=5.2*(1-r/5),z=5.2*(1-(r+1)/5),ya=1652.7+3.3*r/5,yz=1652.7+3.3*(r+1)/5+(r<4?.03:0);for(let i=0;i<nn;i++){const t=i/nn*6.2832,w=(i+1)/nn*6.2832,P=(R,t,y)=>N.V(Math.cos(t)*R,y,Math.sin(t)*R);Q(P(a,w,ya),P(a,t,ya),P(z+.001,t,yz),P(z+.001,w,yz),BOIS,sc(lin(c),.85+.3*rn()))}}}}};
 // lambris sous un pignon : planches verticales de y0 au toit
 function lambris(M,O,u0,u1,y0,k,c){const n=Math.round((u1-u0)/.42),e=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+e*i,z=a+e,ya=toitY(M,a,.6)-.16,yz=toitY(M,z,.6)-.16;if(Math.min(ya,yz)<y0+.1)continue;const q=O.va(c,.2);Q(M.V(a+.006,y0,k),M.V(z-.006,y0,k),M.V(z-.006,yz,k),M.V(a+.006,ya,k),BOIS,q)}O.b(u0,u1-u0,0,k,y0-.12,y0,BOIS,c)}
};
