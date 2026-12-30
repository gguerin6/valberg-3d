// Valberg, place Charles Ginésy, secteur H : 1051 (volets verts), « Cœur de station » et supermarché, immeuble brun, Le Sapet et sa terrasse, 688, Chalet Suisse, mobilier de la place.
// D'après les photos de rue de 2026 (2021 pour le 1051), regard seulement ; places et altitudes au laser, sauf « Cœur de station », bâti après le laser et mesuré sur trois photos.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,HP=2,ME=4,SN=5,GL=8,PT=9;
export const R={vh_utile:[0,0,300,110],vh_u:[302,0,110,110],vh_coeur:[414,0,200,110],vh_sapet:[616,0,250,110],vh_ecu:[868,0,90,110],vh_val:[0,112,130,44],vh_suisse:[134,112,300,48],vh_sport:[438,112,230,44],vh_ruche:[672,112,200,48]};
export const H=160;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='alphabetic';g.textAlign='left';
 const rond=(x,y,r)=>{g.fillStyle='#2fb0a8';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#e9e9e6';g.beginPath();g.arc(x,y,r*.88,0,7);g.fill()},U=(x,y,r)=>{g.fillStyle='#c01525';g.font=`900 ${r*1.35}px "Arial Black",Arial,sans-serif`;g.textAlign='center';g.fillText('U',x,y+r*.48);g.textAlign='left'};
 rond(56,Y+55,52);U(60,Y+55,52);g.font='700 78px "Trebuchet MS",Arial,sans-serif';g.fillStyle='#c01525';g.fillText('tile',104,Y+84,170);
 rond(357,Y+55,53);U(357,Y+55,53);
 g.fillStyle='#6d1230';g.fillRect(414,Y,200,110);g.fillStyle='#f1e6e4';g.font='700 27px Georgia,serif';g.textAlign='center';g.fillText('Cœur de station',514,Y+62,186);g.font='400 12px Arial,sans-serif';g.fillText('valberg',582,Y+78);
 g.fillStyle='#e8dcb4';g.fillRect(616,Y,250,110);g.strokeStyle='#8a6a3a';g.lineWidth=3;g.strokeRect(620,Y+4,242,102);g.fillStyle='#5a3a20';g.font='700 34px "Old English Text MT",Georgia,serif';g.fillText('Le Sapet',741,Y+38);g.font='600 13px Georgia,serif';g.fillText('Restaurant Brasserie',741,Y+58);g.fillText('Pizzas',741,Y+75);g.fillText('Spécialités de Montagne',741,Y+92,200);
 g.fillStyle='#2b2f33';g.beginPath();g.moveTo(870,Y+2);g.lineTo(956,Y+2);g.lineTo(956,Y+82);g.lineTo(913,Y+108);g.lineTo(870,Y+82);g.fill();g.fillStyle='#d5d2c8';g.font='700 19px "Old English Text MT",Georgia,serif';g.fillText('Le Sapet',913,Y+22,80);for(const[x,y,r]of[[905,52,17],[925,62,14],[900,72,12],[918,44,10]]){g.beginPath();g.arc(x,Y+y,r,0,7);g.fill()}g.fillStyle='#2b2f33';for(const[x,y,r]of[[899,50,6],[912,60,8],[925,66,5],[918,48,4]]){g.beginPath();g.arc(x,Y+y,r,0,7);g.fill()}
 g.fillStyle='#d9d9d6';g.font='600 34px "Trebuchet MS",Arial,sans-serif';g.fillText('Valberg',65,Y+146,124);
 g.fillStyle='#cfc9bb';g.font='700 23px "Old English Text MT",Georgia,serif';g.fillText('Hôtel',240,Y+131);g.fillText('Chalet Suisse',284,Y+155,280);
 g.fillStyle='#8f1a22';g.fillRect(438,Y+112,230,44);g.fillStyle='#ece6e2';g.font='800 27px "Arial Black",Arial,sans-serif';g.fillText('SPORTING',553,Y+144,190);
 g.fillStyle='#23211f';g.font='italic 700 40px Georgia,serif';g.fillText('La Ruche',772,Y+148,194);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,ens:(u,w,y0,y1,k,[n])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),n),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 // face plane vers le dehors, dessus, dessous
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c)),
  sous=(M,u,w,k0,k1,y,c,y2=y)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y2,k1),M.V(u,y2,k1),CIMENT,(q=>[q[0]*.92,q[1]*.97,q[2]*1.13])(lin(c))),
  joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))};// s>0 : regarde vers u décroissant
 const dalle=(M,O,u,w,k0,k1,y,e,c)=>{O.b(u,w,k0,k1,y-e,y,CIMENT,c);pas(M,u,w,k0,k1,y);neige(M,u+.05,w-.1,k0+.05,k1-.05,y,.05)};
 // garde-corps à lisses horizontales, garde-corps à planches ou barreaux verticaux
 const lisses=(O,u,w,k,y,c,n=4)=>{for(let i=0;i<n;i++)O.b(u,w,k-.04,k,y+.1+i*.2,y+.24+i*.2,BOIS,O.va(c,.16));O.b(u,w,k-.09,k+.03,y+.98,y+1.03,BOIS,O.va(c,.12));fin(()=>{for(let i=1;i<3;i++)O.b(u+w*i/3-.04,.08,k-.12,k-.04,y-.18,y+.98,BOIS,O.va(c,.12))})};
 const lisJ=(M,O,u,k0,k1,y,c,n=4)=>{for(let i=0;i<n;i++)O.b(u-.02,.04,k0,k1,y+.1+i*.2,y+.24+i*.2,BOIS,O.va(c,.16));O.b(u-.05,.1,k0,k1,y+.98,y+1.03,BOIS,O.va(c,.12))};
 const planches=(O,u,w,k,y,h,c,p=.2,r=.72)=>{O.b(u,w,k-.05,k+.02,y+h-.08,y+h,BOIS,O.va(c,.1));O.b(u,w,k-.05,k-.02,y+.1,y+.18,BOIS,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round(w/p));for(let i=0;i<n;i++)O.b(u+w*(i+.5)/n-w/n*r/2,w/n*r,k-.03,k,y+.04,y+h-.06,BOIS,O.va(c,.22))})};
 const desc=(M,u,y0,y1,k=.08,c='#8d9194')=>tube([M.V(u,y0,k),M.V(u,y1,k)],.05,c);
 // baie : cadre et vitrage posés devant le mur
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,t=o.t??.06;O.b(u,w,k-.02,k,y,y+h,METAL,o.fond??'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??.3);O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 const porte=(O,u,w,y,h,c,n=1)=>{O.b(u-.05,w+.1,0,.03,y,y+h+.05,METAL,sc(lin(c),.7));for(let i=0;i<n;i++)O.b(u+w*i/n+.01,w/n-.02,.03,.055,y+.02,y+h,METAL,O.va(c,.06));O.b(u+w*(n>1?.5:.85)-.02,.05,.055,.09,y+1,y+1.05,METAL,'#b9bbb9')};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // ------- « Cœur de station » : repère commun, u depuis le bout sud-est, k vers la route
 const G=repere([-1526,-1577.3],[-.725,-.689]),VB='#6e5e50',PB='#6a5645',GR='#7f8385',BL='#dedcd6',GV='#59615c',ZI='#8d9194';
 const vert=(M,O,u,w,y0,y1,k,c=VB,p=.18)=>{const n=Math.max(1,Math.round(w/p));{const t=typeof y1==='function'?y1:()=>y1;quad(M.V(u,y0,k-.004),M.V(u+w,y0,k-.004),M.V(u+w,t(u+w),k-.004),M.V(u,t(u),k-.004),PT,H('#3a3028'))}for(let i=0;i<n;i++){const z=sc(lin(c),.74+.5*rn()),a=u+w*i/n+.006,b=u+w*(i+1)/n-.006;quad(M.V(a,y0,k),M.V(b,y0,k),M.V(b,typeof y1==='function'?y1(b):y1,k),M.V(a,typeof y1==='function'?y1(a):y1,k),PT,z)}};
 // aile à balcons filants : poteaux moisés, dalles, lisses, plafonds, baies
 const aile=(u0,u1,po,ys,w0)=>{const O=outils(K,G),D=1.62;for(const y of ys){dalle(G,O,u0,u1-u0,.0,D,y,.24,BL);O.b(u0,u1-u0,D,D+.05,y-.34,y+.02,BOIS,O.va(PB,.1));
   for(let i=0;i<po.length;i++){const a=po[i]+.16,b=(po[i+1]??u1)-.16;if(b-a>.4)lisses(O,a,b-a,D-.02,y,PB)}for(const u of[u0+.03,u1-.03])lisJ(G,O,u,.05,D-.05,y,PB)}
  po.forEach((u,i)=>{const y1=toitY(G,u,D)-.12;for(const e of[-.14,.05])O.b(u+e,.09,D-.24,D+.07,ys[0]-.36,y1,BOIS,O.va(PB,.14));
   // arbalétrier oblique du mur à la tête du poteau
   const a=G.V,y=toitY(G,u,.1)-.75,z=y1-.05,k=sc(lin(PB),.85);Q(a(u-.06,y-.2,.02),a(u-.06,z-.2,D),a(u-.06,z,D),a(u-.06,y,.02),BOIS,k);Q(a(u+.06,z-.2,D),a(u+.06,y-.2,.02),a(u+.06,y,.02),a(u+.06,z,D),BOIS,k);Q(a(u-.06,y-.2,.02),a(u+.06,y-.2,.02),a(u+.06,z-.2,D),a(u-.06,z-.2,D),BOIS,sc(k,.7))});
  for(const y of ys)for(let i=0;i<po.length-1;i++){const w=po[i+1]-po[i],l=Math.min(w-.8,2.1);baie(O,po[i]+(w-l)/2,l,y+.02,2.15,'#4a4f50',{n:2,sd:.2+.6*rn()});if(i%2){O.b(po[i]+.32,.2,.02,.1,y+2,y+2.2,METAL,'#d8d6cc')}}
  sous(G,u0,u1-u0,0,2.3,toitY(G,(u0+u1)/2,.02)-.2,'#cfcdc6',toitY(G,(u0+u1)/2,2.3)-.2);w0?.(O)};
 // ------- mobilier de la place : bornes et barrières de bois calées sur les photos de 2026, bacs lus sur la vue aérienne ; posé sur le terrain du jeu
 const MO=repere([0,0],[1,0]),place=()=>{const V=(x,y,z)=>[x,y,z],h=(x,z)=>K.hAt(x,z),va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
  const borne=(x,z)=>{const y=h(x,z)-.1,t=y+.95,r=.115,k=va('#5c4032',.2),n=8,p=(i,y,r)=>V(x+Math.cos(i*Math.PI*2/n)*r,y,z-Math.sin(i*Math.PI*2/n)*r);for(let i=0;i<n;i++)Q(p(i,y,r),p(i+1,y,r),p(i+1,t,r),p(i,t,r),BOIS,sc(k,.92+.16*rn()));for(let i=0;i<n;i+=2)Q(V(x,t+.015,z),p(i,t,r),p(i+1,t,r),p(i+2,t,r),BOIS,sc(k,.8))};
  for(const q of[[-1529.4,-1455.8],[-1529.4,-1457.3],[-1529.5,-1458.7],[-1529.5,-1461.8],[-1529.6,-1467.2],[-1529.7,-1469],[-1529.3,-1471.8],[-1519.1,-1513.5],[-1519,-1515],[-1519,-1517.9],[-1523.3,-1518.1],[-1522.7,-1524.1],[-1670.8,-1483.5],[-1671.9,-1482],[-1669.6,-1490.4],[-1669.7,-1488.8],[-1669.6,-1487]])borne(...q);
  // barrière : trois poteaux, lisses, barreaux, deux rondins au pied
  const barriere=(x,z,x2,z2)=>{const l=Math.hypot(x2-x,z2-z),B=repere([x,z],[(x2-x)/l,(z2-z)/l]),O=outils(K,B),y=Math.min(h(x,z),h(x2,z2)),C='#a2663c';for(const k of[-.17,.17])O.b(-.1,l+.2,k-.07,k+.07,y-.05,y+.12,BOIS,va('#7d6550'));for(const u of[0,l/2-.05,l-.1])O.b(u,.1,-.05,.05,y+.08,y+1.02,BOIS,va(C));O.b(-.04,l+.08,-.06,.06,y+1,y+1.07,BOIS,va(C));O.b(0,l,-.03,.03,y+.25,y+.32,BOIS,va(C));O.b(0,l,-.03,.03,y+.84,y+.9,BOIS,va(C));
   fin(()=>{const n=Math.round(l/.17);for(let i=0;i<n;i++)O.b(l*(i+.5)/n-.03,.06,-.015,.015,y+.3,y+.86,BOIS,va(i%3?C:'#8d8072'))});X.choc(B,[[0,0],[l,0]],y-.2,y+1.05)};
  for(const q of[[-1674.1,-1479.5,-1675.7,-1477],[-1668.3,-1486.7,-1666.6,-1484.5],[-1670.2,-1474,-1671.9,-1472]])barriere(...q);
  // bacs d'acier rouillé : conifère ou fleurs
  const bac=(x,z,c,s=.55)=>{const y=h(x,z),t=y+.62,A='#6b4532';for(let i=0;i<4;i++){const p=[[-s,s],[s,s],[s,-s],[-s,-s]],a=p[i],b=p[(i+1)%4];quad(V(x+a[0],y-.15,z+a[1]),V(x+b[0],y-.15,z+b[1]),V(x+b[0],t,z+b[1]),V(x+a[0],t,z+a[1]),ME,va(A,.12))}Q(V(x-s,t-.05,z+s),V(x+s,t-.05,z+s),V(x+s,t-.05,z-s),V(x-s,t-.05,z-s),CIMENT,lin('#4a3a2c'));
   X.choc(MO,[[x-s,-z-s],[x+s,-z-s],[x+s,-z+s],[x-s,-z+s],[x-s,-z-s]].map(([a,b])=>[a,-b]),y-.2,t);
   if(c)for(let e=0;e<4;e++){const n=9,b=t+.05+e*.4,r=.62-.13*e,g=lin(['#2c4231','#33503a','#2a3f30','#3a5640'][e]);for(let i=0;i<n;i++){const a=(i+rn()*.4)*2*Math.PI/n,d=2*Math.PI/n*.98,R_=r*(.8+.35*rn()),w=x+(rn()-.5)*.04;Q(V(x+Math.cos(a)*R_,b-.1*rn(),z-Math.sin(a)*R_),V(x+Math.cos(a+d)*R_,b-.1*rn(),z-Math.sin(a+d)*R_),V(w,b+.72,z),V(w,b+.72,z),BOIS,sc(g,.7+.6*rn()))}}
   else X.pots(MO,x-.4,.8,z,t-.05,[.4,.32,[1.5,1.1,.5]])};
  for(const q of[[-1642.4,-1533.2],[-1636.1,-1534.2],[-1625.7,-1533.1],[-1622.8,-1531],[-1635.2,-1527.8],[-1628.8,-1528.9],[-1604.4,-1528.1],[-1662.6,-1472.1],[-1657.2,-1479.9],[-1646.7,-1478.5],[-1636.2,-1477.2],[-1626,-1476.2],[-1611,-1474.4],[-1646.7,-1470.7],[-1636.6,-1469.9],[-1606.3,-1464.3],[-1594.9,-1472.7],[-1589.9,-1471.8],[-1586.7,-1487.8],[-1599.4,-1508.8]])bac(...q,1);
  for(const q of[[-1601.5,-1506.2],[-1612.6,-1491.5],[-1594.1,-1496.2],[-1588.1,-1524.9],[-1569.9,-1529.4],[-1576.2,-1538.3]])bac(...q,0,.7);
  // grand bac carré au bord de la place, devant le passage piéton
  bac(-1534.5,-1466.5,0,.85)};
return{
 // ------------------------------------------------ bloc bas de bois, accueil « Cœur de station »
 vh_station(){graine(7101);const O=outils(K,G),y=1676.85,E=repere(G.at(0,-12),[.689,-.725]),P=outils(K,E);
  // façade sur la route : planches verticales, vitrages étroits, claire-voie
  const h=u=>toitY(G,u,.3)-.2;vert(G,O,0,9.4,y+.35,h,.035);face(G,0,9.4,y-.6,y+.35,.03,ST,'#a39a8a');
  for(const u of[.6,2.05])baie(O,u,.55,y+.4,2.5,'#4d4a45',{k:.05,sd:.35});for(let i=0;i<8;i++)O.b(4.75+i*.24,.1,.036,.044,y+1.2,y+2.75,METAL,'#17191a');porte(O,3.75,.75,y+.15,1.95,'#6a5a4c');desc(G,3.4,y,h(3.4));desc(G,9.2,y+1.2,h(9.2));
  // face sud-est : porte vitrée, vitrages étroits, poteau blanc, auvent
  const e=u=>toitY(E,u,.3)-.2,ye=u=>Math.min(y,sol(E,u,.6));vert(E,P,0,12,y+.3,u=>Math.min(e(u),y+3.45),.035);face(E,0,12,y-1.2,y+.3,.03,ST,'#a39a8a');
  for(const u of[.45,.9,1.25])P.b(u,.2,.036,.045,y+.35,y+3,METAL,'#1b1d1e');for(const u of[2.2,2.95,3.7])baie(P,u,.5,y+.35,2.65,'#4d4a45',{k:.05,sd:.35});
  baie(P,6.3,2.5,y+.05,3.05,'#3b4244',{k:.05,n:1,sd:.25});P.b(6.36,2.38,.075,.09,y+2.05,y+2.12,METAL,'#3b4244');P.b(7.52,.06,.075,.1,y+.1,y+2.05,METAL,'#3b4244');ens(E,6.45,2.2,y+2.13,y+2.93,.1,'vh_coeur');
  P.b(-.5,13.2,.02,1.45,y+3.42,y+3.68,METAL,GR);sous(E,-.5,13.2,.02,1.45,y+3.41,'#c9c6bf');neige(E,-.4,13,.1,1.35,y+3.68,.12);P.b(9.25,.3,.95,1.25,y-.3,y+3.42,CIMENT,'#e2e0da');desc(E,5.4,y,y+3.4);desc(E,11.3,y,y+3.4);
  // étage en retrait : volume gris-vert, grand auvent sur poteaux
  O.b(-.6,10,-11.6,.5,1683.35,1683.62,METAL,GR);sous(G,-.6,10,-2.7,.5,1683.34,'#cfcdc6');neige(G,-.5,9.8,-11.4,.4,1683.62,.14);O.b(1.6,3.6,-2.9,-1.4,1680.9,1683.35,CIMENT,'#77756a');for(const k of[-6.5,-9])O.b(-.1,.2,k,k+.2,y+3.68,1683.35,METAL,'#878b8d');
  vert(G,O,5.4,4,y+3.9,y+4.9,-.35,PB);pas(G,-.4,9.6,-2.8,.4,h(4)+.1)},
 // ------------------------------------------------ aile à deux étages de balcons
 vh_balcons(){graine(7102);const y=1676.85;aile(9.45,28.4,[9.65,12.35,15.2,18.1,21.2,24.5,27.95],[y+3.2,y+5.95],O=>{
   baie(O,9.95,1.35,y+.1,2.45,'#3b4244',{n:2,sd:.02});baie(O,13.25,.75,y+.1,2.45,'#3b4244',{sd:.02});baie(O,15.35,.75,y+.1,2.45,'#3b4244',{sd:.02});for(const[u,w]of[[9.95,1.35],[13.25,.75],[15.35,.75]])O.b(u+.06,w-.12,.02,.06,y+1.12,y+1.17,METAL,'#3b4244');O.b(11.6,.85,.01,.04,y+2.2,y+2.65,METAL,'#4a4d4c');
   O.b(16.5,1.55,.01,.2,y+.45,y+1.75,METAL,'#4a5052');for(let i=0;i<6;i++)for(let j=0;j<4;j++)O.b(16.55+i*.245,.225,.2,.208,y+.5+j*.31,y+.79+j*.31,METAL,'#5b6264');
   O.b(18.5,1.85,.005,.03,y,y+2.45,METAL,'#26282a');O.b(18.45,.08,.0,.08,y,y+2.5,BOIS,VB);O.b(20.3,.08,0,.08,y,y+2.5,BOIS,VB);O.b(18.45,1.93,0,.08,y+2.45,y+2.55,BOIS,VB);porte(O,19.2,1,y+.02,2.1,'#3b4244');
   for(const[u,w]of[[22.7,.95],[25.6,1]])porte(O,u,w,y+.05,2.15,GV);O.b(27,.9,.01,.04,y+1.75,y+2.3,METAL,'#4a4d4c');for(const u of[18.25,21.3,28.1])desc(G,u,y,y+2.95)})},
 // ------------------------------------------------ tour de bois, livraisons sous la dalle, mur de pierre au rond U, terrasse et son auvent
 vh_lien(){graine(7103);const O=outils(K,G),y=1676.8;vert(G,O,29.6,4.4,y+.2,u=>toitY(G,u,-.1)-.2,.06);
  for(const v of[3.6,6.2])baie(O,29.75,.5,y+v,1.7,'#3a3d3d',{k:.08,sd:.4});
  dalle(G,O,28.7,15.4,.02,1.15,y+3.2,.26,'#c9c6be');porte(O,29.15,1.2,y+.05,2.3,GV);porte(O,34.3,1,y+.05,2.15,GV);
  O.b(36.4,3.6,.0,.03,y-.05,y+2.7,METAL,'#3b3f3d');for(let i=0;i<4;i++)O.b(36.5+i*.86,.84,.03,.05,y,y+2.55,METAL,O.va(GV,.06));for(const u of[40.5,41.55,42.6])baie(O,u,.55,y+.75,1.95,'#3a3d3d',{sd:.3});desc(G,43.85,y,y+5);desc(G,28.95,y,y+2.9);
  ens(G,37,1.75,y+3.45,y+5.2,.12,'vh_u');O.b(37.55,.65,.0,.1,y+3.95,y+4.7,METAL,'#2fb0a8');
  // terrasse : dessus de mur, auvent sur poteau, fenêtre du mur blanc
  O.b(34.4,9.7,-.45,.12,1682.05,1682.2,CIMENT,'#b5b0a6');pas(G,34.4,9.5,-4.4,.1,1682.2);O.b(34.2,8.6,-4.6,.35,1685.35,1685.62,METAL,GR);sous(G,34.2,8.6,-4.6,.35,1685.34,'#cfcdc6');neige(G,34.3,8.4,-4.5,.25,1685.62,.14);O.b(39.4,.26,-.3,-.04,1682.2,1685.35,BOIS,O.va(PB,.1));O.b(42.2,.2,-.3,-.1,1682.2,1685.35,METAL,'#878b8d')},
 // ------------------------------------------------ aile à un étage de balcons sur le mur de pierre
 vh_galerie(){graine(7104);const y=1676.85;aile(44.05,72.7,[44.25,48.4,53.1,58,63.3,68.3,72.5],[y+3.75],O=>{
   porte(O,50.3,1.5,y+.05,2.5,GV,2);for(const u of[53.8,57.9,62.1,65.9]){O.b(u,1.65,.005,.03,y+2.7,y+3.3,METAL,'#1f2224');O.vitre(u+.05,1.55,y+2.74,.52,.04,.3);O.b(u-.04,1.73,0,.06,y+2.62,y+2.7,CIMENT,'#8f8a80')}
   porte(O,69.4,1.2,y+.62,2.2,'#4a4f50');for(const u of[44.4,64.4])desc(G,u,y,y+3.4)})},
 // ------------------------------------------------ supermarché : enseigne, entrée sous la dalle, étages de bois, avancée de pierre et sa terrasse
 vh_utile(){graine(7105);const O=outils(K,G),y=1677.6,E=repere(G.at(84,0),[-.689,.725]),P=outils(K,E),T=y+3.65;
  ens(G,72.78,2.75,y+2.3,y+3.3,.1,'vh_utile');ens(G,75.75,1,y+2.5,y+2.85,.06,'vh_val');O.b(75.4,.6,.01,.05,y+.8,y+1.9,METAL,'#e2e0da');ens(G,75.45,.5,y+1.3,y+1.8,.06,'vh_u');
  O.b(76.6,3.5,.0,.03,y-.1,y+2.95,METAL,'#2a2d2d');for(const[u,w]of[[76.7,.95],[77.7,1.35],[79.1,.95]])baie(O,u,w,y-.02,2.55,'#4a4f50',{k:.05,sd:.03});for(const u of[77.2,78.4,79.6])O.b(u-.07,.14,.6,.74,y+2.9,y+2.94,METAL,'#fff6dc');
  O.b(75.6,9.7,.0,1.6,y+2.95,y+3.2,CIMENT,'#cbc8c0');neige(G,75.7,9.4,.1,1.5,y+3.2,.12);desc(G,80.5,y-.2,y+2.95);
  // fenêtres carrées des deux étages, bande d'ombre entre les étages
  for(const v of[T+.85,T+3.35])for(const u of[74.1,76.5]){O.b(u-.1,1.15,0,.09,v-.1,v+1.2,BOIS,O.va(PB,.1));baie(O,u,.95,v,1.1,'#3f4443',{k:.1,sd:.3})}O.b(72.6,7.9,.0,.05,T+2.45,T+2.53,BOIS,O.va('#4c4037',.1));
  // terrasse sur l'avancée, balcon haut d'angle et poteaux du grand toit, vus du nord-ouest
  const W=repere(G.at(80.4,0),[-.689,.725]),B=outils(K,W),S=1681.5;P.b(-.1,14,-.42,.06,S-.02,S+.42,PIERRE,'#a39a8a');neige(E,0,13.8,-.36,0,S+.42,.06);const yb=S+2.45;dalle(W,B,-1.3,14.6,0,2.2,yb,.22,BL);lisses(B,-1.3,14.6,2.18,yb,PB,4);lisJ(W,B,-1.28,.05,2.15,yb,PB);
  for(let i=0;i<7;i++){const u=.2+i*2.2,t=toitY(W,u,2.05)-.15;for(const e of[-.13,.05])B.b(u+e,.08,1.95,2.25,yb-.3,t,BOIS,B.va(PB,.14));if(i<6){baie(B,u+.25,1.6,S+.08,2.05,'#4a4f50',{n:2,sd:.4});baie(B,u+.25,1.6,yb+.05,2,'#4a4f50',{n:2,sd:.5})}}
  // face nord-ouest du rez-de-chaussée : bandeau de bois à l'enseigne, dalle, panneaux de bois et vitrages
  vert(E,P,.4,9.6,y+3.15,S+.05,.12);P.b(.0,10.4,.0,1.35,y+2.9,y+3.12,CIMENT,'#cbc8c0');neige(E,.1,10.2,.15,1.25,y+3.12,.1);ens(E,.8,2.9,y+2.95,y+4.02,.3,'vh_utile');ens(E,3.8,1.05,y+3.02,y+3.37,.26,'vh_val');
  face(E,2.2,7.8,y-1.4,y+2.9,.03,PT,'#2e2a27');for(let i=0;i<4;i++){vert(E,P,2.3+i*2,1.15,y+.2,y+2.88,.1);baie(P,3.5+i*2,.75,y+.2,2.6,'#3f4443',{k:.06,sd:.3})}P.b(2.2,7.8,.02,.16,y-1.2,y+.2,CIMENT,'#aaa69d')},
 // ------------------------------------------------ 1051 : arcades de pierre, volets verts, voiles blancs, dernier étage en balcon
 vh_verts(){graine(1051);const M=m(9),O=outils(K,M),A=1674.62,F=1.8,g=2.37,U=i=>.2+i*g,n=23,VE='#2a9c5a',VI='#5fb99a',BL='#ece7db',BR='#8d7c6b',PI=['#b7ad9b','#a99f8e','#c0b7a6','#9f9686'],V=M.V;
  const T='LsppLggggLppLggggLppLgg',NI=[4.95,7.3,9.85];
  for(let i=0;i<n;i++){const u=U(i),t=T[i],lo=u+.21,hi=u+g-.21,R_=(hi-lo)/2,c=u+g/2,na=2.85,fl=.62,arc=x=>A+na+fl*Math.sqrt(Math.max(0,1-((x-c)/R_)**2));
   // pile, arc, intrados
   for(const[a,b]of[[u,lo],[hi,u+g]]){face(M,a,b-a,A-.4,A+4.85,F,ST,PI[i%4]);}joue(M,lo,F-.45,F,A-.4,A+na,-1,ST,PI[1]);joue(M,hi,F-.45,F,A-.4,A+na,1,ST,PI[1]);
   const N=8;for(let j=0;j<N;j++){const a=lo+(hi-lo)*j/N,b=lo+(hi-lo)*(j+1)/N,ya=arc(a),yb=arc(b);quad(V(a,ya,F),V(b,yb,F),V(b,A+4.85,F),V(a,A+4.85,F),ST,H(PI[i%4]));Q(V(b,yb,F-.45),V(b,yb,F),V(a,ya,F),V(a,ya,F-.45),CIMENT,sc(lin(PI[1]),.8));
    const e=(x,y)=>[c+(x-c)*1.14,A+na+(y-A-na)*1.38+.02],p=e(a,ya),q=e(b,yb);Q(V(a,ya,F+.025),V(b,yb,F+.025),V(q[0],q[1],F+.025),V(p[0],p[1],F+.025),PIERRE,sc(lin(PI[(i+j)%4]),.85+.3*rn()))}
   // vitrine et porte au fond de la galerie
   baie(O,u+.35,1.7,A+.12,2.35,'#5a4032',{k:.03,n:2,sd:.12+.3*rn()});
   // étages
   const S=(w,h,y,v)=>{const a=c-w/2;O.b(a-.06,w+.12,F,F+.07,y-.09,y,CIMENT,BL);for(const s of[0,1])O.volet(a+s*w/2+.005,w/2-.01,y,h,F+.045,VE,{p:.13,pent:s?-1:1})};
   if(t!=='g'){face(M,u,g,A+4.85,A+12,F,0,BL);NI.forEach((v,j)=>{const w=t==='L'?1.55:t==='s'?.8:.95;if(t==='L'&&j===1){S(1.6,1.85,A+7.3);dalle(M,O,u+.12,g-.24,F,F+1.05,A+7.22,.2,'#e2ddd1');planches(O,u+.14,g-.28,F+1.02,A+7.22,1,BR,.21);for(const x of[u+.16,u+g-.16])O.b(x-.02,.04,F,F+1,A+7.3,A+8.2,BOIS,O.va(BR,.1))}else S(w,t==='L'?1.6:1.35,A+v+(t==='L'?.05:.3)-(j===1?-.05:0))})}
   else{for(const v of[4.85,7.2,9.7]){dalle(M,O,u,g,0,F+.05,A+v+.02,.2,'#e2ddd1');for(const s of[0,1]){const x=u+.35+s*.84;O.volet(x,.82,A+v+.06,2.05,.06,VE,{p:.14,pent:s?-1:1})}planches(O,u+.12,g-.24,F-.02,A+v+.02,1,BR,.21);sous(M,u,g,0,F,A+v+2.28,VI)}
    if(T[i-1]!=='g')joue(M,u+.09,0,F,A+4.85,A+12,-1,0,BL);if(T[i+1]!=='g')joue(M,u+g-.09,0,F,A+4.85,A+12,1,0,BL);
    fin(()=>{for(const v of[4.85,7.2])for(const s of[-1,1]){const x=s<0?u+.1:u+g-.1,z=x-s*.55,k=lin('#6b5644'),q=[V(Math.min(x,z)-.03,A+v+(s<0?1.75:2.28),F+.01),V(Math.max(x,z)-.03,A+v+(s<0?2.28:1.75),F+.01),V(Math.max(x,z)+.03,A+v+(s<0?2.28:1.75)+.07,F+.01),V(Math.min(x,z)+.03,A+v+(s<0?1.75:2.28)+.07,F+.01)];Q(...q,BOIS,k)}})}}
  // bandeau de pierre, plafond de la galerie, bouts, dalle à denticules du dernier étage, garde-corps, fond vert, plafond
  O.b(.1,54.7,F-.02,F+.09,A+4.78,A+4.9,CIMENT,'#c4bbaa');sous(M,.1,54.7,0,F,A+4.62,'#d9d3c6');for(const[u,s]of[[.2,1],[54.71,-1]]){joue(M,u,0,F,A-.4,A+4.85,s,ST,PI[0]);joue(M,u,0,F,A+4.85,A+12,s,0,BL)}
  dalle(M,O,.2,54.5,0,F+.95,A+12.12,.22,'#e6e1d5');fin(()=>{for(let i=0;i<110;i++)O.b(.35+i*.495,.16,F+.3,F+.9,A+11.78,A+11.9,CIMENT,'#d8d2c5')});
  for(let i=0;i<n;i++){face(M,U(i),g,A+12.12,toitY(M,U(i)+.1,.03)-.15,.03,0,'#3f9f6b');for(const s of[0,1])O.volet(U(i)+.3+s*.89,.87,A+12.16,2.05,.07,VE,{p:.15,bar:0});planches(O,U(i)+.1,g-.2,F+.9,A+12.12,1.05,'#6d7a70',.18,.24)}
  const ya=toitY(M,27,.05)-.16,yb=toitY(M,27,3.35)-.16;sous(M,.2,54.5,0,3.35,ya,'#8fc4a4',yb);
  // voiles blancs qui s'évasent jusqu'à l'avant-toit
  for(let i=0;i<=n;i++){const u=Math.min(54.65,U(i)),p=[[F,A+9.3],[F+.5,A+10.9],[F+1.05,A+12.6],[3.3,A+14.6]],to=k=>toitY(M,Math.min(54.6,Math.max(.25,u)),k)-.18,w=.08;for(const s of[-1,1])for(let j=1;j<p.length;j++){const[a,ya]=p[j-1],[b,yb]=p[j],q=[V(u+s*w,ya,a),V(u+s*w,yb,b),V(u+s*w,to(b),b),V(u+s*w,to(a),a)];if(s>0)q.reverse();quad(...q,0,H(BL))}
   for(let j=1;j<p.length;j++){const[a,ya]=p[j-1],[b,yb]=p[j];quad(V(u-w,ya,a),V(u+w,ya,a),V(u+w,yb,b),V(u-w,yb,b),0,H(BL))}quad(V(u-w,p[3][1],3.3),V(u+w,p[3][1],3.3),V(u+w,to(3.3),3.3),V(u-w,to(3.3),3.3),0,H(BL))}
  // lanternes en applique
  fin(()=>{for(let i=1;i<n;i+=2){const u=U(i),y=A+3.75;tube([V(u,y+.3,F),V(u,y+.36,F+.3),V(u,y+.12,F+.32)],.014,'#23211f',0,5);O.b(u-.08,.16,F+.24,F+.4,y-.16,y+.12,METAL,'#cfc7a8');O.b(u-.1,.2,F+.22,F+.42,y+.12,y+.16,METAL,'#23211f')}});
  // descentes grises de la façade arrière
  const N=m(5);for(const u of[10.5,31.8])desc(N,u,sol(N,u,.4),toitY(N,u,-.1)-.2,.09)},
 // ------------------------------------------------ immeuble de bardage brun : consoles sous le toit, balcons à lisses, enseigne de la maison voisine
 vh_brun(){graine(2017);place();const C='#85502f',N=m(1),E=m(3),W=m(10);
  const cons=(M,us,D,b)=>{const O=outils(K,M);for(const u of us){const y=toitY(M,u,D-.1)-.2,k=lin(C),V=M.V,w=.07,p=[V(u-w,y-b,.02),V(u-w,y-.16,D),V(u-w,y,D),V(u-w,y-b+.24,.02)],q=[V(u+w,y-.16,D),V(u+w,y-b,.02),V(u+w,y-b+.24,.02),V(u+w,y,D)];Q(...p,BOIS,k);Q(...q,BOIS,k);Q(p[0],q[1],q[0],p[1],BOIS,sc(k,.7));Q(p[2],q[3],q[2],p[3],BOIS,k)}};
  cons(N,[.4,3.2,6.3,9.6,13],1.6,3);cons(E,[.4,2.6,5.2],1.1,1.9);
  const O=outils(K,N);for(const[u,w,y]of[[2.9,3.3,1680.75],[7,4.6,1680.75],[2.9,4.2,1683.35],[8,4.6,1683.35]]){dalle(N,O,u,w,0,1.25,y,.16,'#7a5236');const n=3;for(let i=0;i<n;i++)O.b(u,w,1.2,1.24,y+.12+i*.32,y+.3+i*.32,BOIS,O.va(C,.16));for(const x of[u+.05,u+w/2,u+w-.05])O.b(x-.06,.12,1.12,1.26,y-.2,y+1.05,BOIS,O.va(C,.1));for(const x of[u+.03,u+w-.03])for(let i=0;i<n;i++)O.b(x-.02,.04,.02,1.2,y+.12+i*.32,y+.3+i*.32,BOIS,O.va(C,.16))}
  for(let i=0;i<5;i++){const w=outils(K,W),u=2+i*4.2;if(i%2===0){dalle(W,w,u,3.4,0,.55,1680.7,.14,'#7a5236');for(let j=0;j<3;j++)w.b(u,3.4,.5,.54,1680.82+j*.32,1681+j*.32,BOIS,w.va(C,.16))}}
  // pergola grise et toile claire devant le rez-de-chaussée nord
  const y=sol(N,6,3);O.b(-.5,13.6,.05,3.6,y+2.95,y+3.02,METAL,'#d9d4c8');for(const u of[-.4,4.2,8.6,12.9])O.b(u,.12,3.45,3.57,sol(N,u,3.5)-.2,y+3.1,METAL,'#8f9694');O.b(-.5,13.6,3.44,3.58,y+3,y+3.14,METAL,'#8f9694');
  // enseigne lue sur la maison crème voisine (731), façade nord
  const S=repere([-1521.8,-1513.78],[-.9976,-.0694]);},
 // ------------------------------------------------ 1650 Le Sapet : pignon de bardage, terrasse sur mur de pierre
 vh_sapet(){graine(1650);const M=m(1),O=outils(K,M),S=m(2),P=outils(K,S),V=M.V,C='#6a5546',T=1675.15;
  const fe=(O,u,w,y,h)=>{O.b(u-.12,w+.24,0,.12,y-.12,y,CIMENT,'#d9d3c6');O.b(u-.03,w+.06,0,.03,y,y+h+.03,BOIS,'#3a2a20');O.fen(u,w,y,h,.09,'#4a3226',{v:w>.8?2:1})};
  fe(O,3.1,1,1679.15,1);fe(O,5.4,.6,1679.3,.75);fe(O,7.2,.9,1679.15,1);fe(O,5.2,.55,1681.35,.45);ens(M,2.75,1.15,1681.2,1682.6,.08,'vh_ecu');fin(()=>O.b(2.72,1.2,.02,.06,1682.55,1682.64,BOIS,C));
  porte(O,4.4,1,T+.02,2.05,'#4a2c1e');fe(O,6.6,1.1,T+.9,1.1);fe(O,1.6,1,T+.9,1.1);
  // face sud : deux rangs de fenêtres, balcon de bois
  for(const u of[1.5,4.6,7.6,10.4])fe(P,u,.75,1681,.95);for(const u of[1.4,4.5,7.5,10.3])P.fen(u,1,1678.25,2,.08,'#4a3226',{});dalle(S,P,.6,11.6,0,1.05,1678.2,.16,'#6b4630');planches(P,.6,11.6,1.03,1678.2,1,'#5f3a28',.17,.8);for(const u of[2.6,6.2,9.8]){baie(P,u-.7,1.9,S.V(0,0)[1]+sol(S,u,.4)+.3,2.1,'#4a3226',{n:2,sd:.04})}
  // terrasse : dalle, mur de pierre, marches au sud, garde-corps à balustres, panneaux
  const k1=10.6,u0=.2,u1=9.2,PI=['#8f8c85','#7f7c76','#9c9890','#8a857b'];quad(V(u0,T,k1),V(u1,T,k1),V(u1,T,.05),V(u0,T,.05),PT,H('#b3ada2'));pas(M,u0,u1-u0,.05,k1,T);neige(M,u0+.1,u1-u0-.2,.3,k1-.3,T,.07);
  // moellons du mur : gauche et droite vus du dehors
  const mur=(W,L,yh)=>{const bas=u=>Math.min(yh-.3,K.hAt(...W.at(u,.3))-.15);face(W,0,L,Math.min(bas(0),bas(L)),yh,0,PT,'#a9a49a');W.b(-.02,L+.04,-.34,.05,yh-.02,yh+.07,9,'#a39e94');
   for(let y=Math.min(bas(0),bas(L)),j=0;y<yh-.08;y+=.27,j++)for(let u=(j%2)*-.2;u<L-.05;){const w=.28+.4*rn(),a=Math.max(.02,u),b=Math.min(L-.02,u+w-.03),h=Math.min(yh-.02,y+.25);if(b-a>.12){const e=()=>.05+.04*rn(),d=()=>(rn()-.5)*.05,c=sc(lin(PI[rn()*4|0]),.8+.45*rn()),x=(a+b)/2,p=[[a+.02,y+.02+Math.abs(d())],[x+d(),y+.005],[b-.02,y+.02+Math.abs(d())],[b-.005,(y+h)/2],[b-.03,h-.02],[x+d(),h],[a+.03,h-.03],[a+.005,(y+h)/2]].map(q=>W.V(q[0],Math.min(q[1],yh-.02),.012)),z=W.V(x,(y+h)/2,.05+.035*rn());for(let i=0;i<8;i+=2)Q(z,p[i],p[(i+1)%8],p[(i+2)%8],PIERRE,sc(c,.94+.12*rn()))}u+=w}};
  const E=repere(M.at(u0,k1),M.D),F=repere(M.at(u0,0),M.o),FO=outils(K,F),EO=outils(K,E),D2=repere(M.at(u1,k1),[-M.o[0],-M.o[1]]);mur(E,u1-u0,T);mur(D2,k1-.1,T);
  const Fr=repere(M.at(u0,7.4),M.o),Fl=repere(M.at(u0,1.2),M.o);mur(Fr,k1-7.4,T);mur(Fl,3.4,T);
  const zs=sol(F,6,1.6),nb=Math.max(2,Math.min(6,Math.round((T-zs)/.17)));for(let i=0;i<nb;i++){const y=T-(T-zs)*i/nb,k=.02+i*.32;FO.b(4.6,2.8,-.05,k+.32,y-.4,y-.02,CIMENT,FO.va('#a7a298',.1));pas(F,4.6,2.8,k,k+.32,y-.02)}
  const garde=(W,B,a,b,pa=[])=>{const L=b-a,n=Math.max(1,Math.round(L/2.2));for(let i=0;i<=n;i++){const u=a+L*i/n;B.b(Math.min(b-.18,Math.max(a,u-.09)),.18,-.26,-.08,T,T+1.12,BOIS,B.va(C,.1));B.b(Math.min(b-.21,Math.max(a-.03,u-.12)),.24,-.29,-.05,T+1.12,T+1.17,BOIS,B.va(C,.1))}B.b(a,L,-.22,-.12,T+.94,T+1.02,BOIS,B.va(C,.1));B.b(a,L,-.2,-.14,T+.14,T+.21,BOIS,B.va(C,.1));
   fin(()=>{const N=Math.round(L/.19);for(let i=0;i<N;i++){const u=a+L*(i+.5)/N;if(pa.some(p=>u>p-.1&&u<p+1.9))continue;for(const[w,y0,y1]of[[.03,.2,.34],[.055,.34,.52],[.03,.52,.62],[.055,.62,.8],[.03,.8,.95]])B.b(u-w,w*2,-.19,-.15,T+y0,T+y1,BOIS,B.va(C,.14))}});X.choc(W,[[a,-.17],[b,-.17]],T-.8,T+1.1)};
  garde(E,EO,0,u1-u0,[3.2]);garde(F,FO,1.3,4.5);garde(F,FO,7.5,k1);garde(D2,outils(K,D2),.1,k1-.4);
  EO.b(3.2,1.85,-.08,-.03,T+.12,T+1.08,BOIS,'#e8dcb4');ens(E,3.22,1.81,T+.14,T+1.06,-.02,'vh_sapet');FO.b(7.7,1.5,-.08,-.03,T+.14,T+1.04,BOIS,'#e8dcb4');ens(F,7.72,1.46,T+.16,T+1.02,-.02,'vh_sapet');
  for(const[u,k]of[[2.4,2.6],[5.2,2.8],[2.6,5.9],[5.6,8.3],[8,4.6]]){const p=M.at(u,k);X.para?.push([p[0],p[1],T,T+2.35,1.65,'#e9e2d0',.55]);for(const[a,b,r]of[[-.75,0,0],[.75,0,Math.PI]]){const q=M.at(u+a,k+b);X.chai?.push([q[0],q[1],T,Math.atan2(-M.D[1],M.D[0])+r])}O.b(u-.38,.76,k-.38,k+.38,T+.7,T+.74,BOIS,'#8a6a4c');O.b(u-.04,.08,k-.04,k+.04,T,T+.7,METAL,'#3a3a3a')}},
 // ------------------------------------------------ 688 : bloc central sous une voussure de bois, boutiques, balcons filants
 vh_sporting(){graine(688);const M=m(2),O=outils(K,M),L=M.L,A=1674.25,BO='#4a3a33',V=M.V,D=1.85,NI=[A+3.05,A+6,A+8.95],BL='#efe6dd';
  const bloc=(M,O,L,kk)=>{for(const y of NI){dalle(M,O,.1,L-.2,0,kk,y,.18,BL);planches(O,.12,L-.24,kk-.03,y,.98,BO,.14,.55)}};bloc(M,O,L,1.25);
  // voussure : du mur à l'avant-toit
  const y0=A+11.1,yt=toitY(M,L/2,D)-.2,n=8,p=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;p.push([.05+(D-.05)*(1-Math.cos(a)),y0+(yt-y0)*Math.sin(a)])}
  for(let i=1;i<=n;i++){const[a,b]=p[i-1],[c,d]=p[i];for(let j=0;j<4;j++){const q=sc(lin('#5f4231'),.82+.36*rn()),u=.25+(L-.5)*j/4,w=(L-.5)/4;Q(V(u,b,a),V(u+w,b,a),V(u+w,d,c),V(u,d,c),BOIS,q)}}
  for(const f of[.09,.24,.39,.58,.73,.88]){const y=p[2],r=.3,c=(V(0,0),lin('#1d1c1c'));for(let i=0;i<12;i+=2){const e=(i,R=r)=>V(L*f+Math.cos(i*Math.PI/6)*R,(p[1][1]+p[3][1])/2+Math.sin(i*Math.PI/6)*R*.98,(p[1][0]+p[3][0])/2+.09+Math.sin(i*Math.PI/6)*R*(p[3][0]-p[1][0])/(p[3][1]-p[1][1]));Q(e(0,0),e(i),e(i+1),e(i+2),METAL,c)}}
  // voiles blancs des deux bouts
  for(const u of[0,L-.26]){O.b(u,.26,0,1.3,A-.3,y0,CIMENT,BL);for(let i=1;i<=n;i++){const[a,b]=p[i-1],[c,d]=p[i],t=k=>toitY(M,u+.13,Math.min(D-.02,k))-.05;for(const s of[0,1]){const x=u+s*.26,q=[V(x,b-.42,a),V(x,d-.42*(1-i/n)-.1,c),V(x,t(c),c),V(x,t(a),a)];if(s)q.reverse();quad(...q,0,H(BL))}quad(V(u,b-.42,a+.005),V(u+.26,b-.42,a+.005),V(u+.26,d-.42*(1-i/n)-.1,c+.005),V(u,d-.42*(1-i/n)-.1,c+.005),0,H(BL))}}
  const vo=(O,u,w,y,h)=>{O.b(u-.05,w+.1,0,.03,y,y+h+.05,BOIS,'#e6ddd2');rn()<.6?O.ais(u,w,y,h,.06,'#7a4a2e',.12):O.fen(u,w,y,h,.09,'#6a4530',{})};
  for(const y of NI)for(const[u,w]of[[.75,1.3],[3.2,1.4],[5.6,1.3],[8.4,1.5],[10.9,1.4],[13.5,1.4]])vo(O,u,w,y+.02,2.05);
  // rez-de-chaussée : piles de pierre et vitrines
  for(const[u,w]of[[7.1,1.2],[10.2,1.2]])face(M,u,w,A-.3,A+2.85,.06,ST,'#a39a8c');baie(O,.7,1.8,A+.35,1.75,'#5b6a72',{sd:.03});baie(O,3.2,1.6,A+.05,2.2,'#4d5a62',{n:2,sd:.03});baie(O,5.7,1.1,A+.3,1.85,'#4d5a62',{sd:.03});baie(O,8.45,1.5,A+.3,1.9,'#5b6a72',{sd:.03});baie(O,12.2,2.6,A+.2,2.1,'#4d5a62',{n:2,sd:.03});
  // bloc est : balcons, haut de bardage avancé à oculi, boutique rouge
  const E=m(4),B=outils(K,E),l=E.L;bloc(E,B,l,1.6);for(const y of NI)for(const u of[1,4])vo(B,u,1.4,y+.02,2.05);for(const u of[.12])B.b(u,.2,1.4,1.6,A+3,A+11.1,BOIS,B.va('#4f3a2c',.1));
  const h=toitY(E,l/2,1.65)-.15;B.b(0,l,0,1.65,A+10.95,h,BOIS,'#5f4231');fin(()=>{for(let y=A+11.05;y<h-.1;y+=.2)B.b(.0,l,1.65,1.665,y,y+.17,BOIS,B.va('#66483a',.3))});for(const u of[2,4.8]){const c=lin('#1d1c1c');for(let i=0;i<12;i+=2){const e=(i,R=.27)=>E.V(u+Math.cos(i*Math.PI/6)*R,A+13+Math.sin(i*Math.PI/6)*R,1.68);Q(e(0,0),e(i),e(i+1),e(i+2),METAL,c)}}
  baie(B,.6,1.9,A+.3,2,'#8f1a22',{sd:.03});baie(B,2.8,1.4,A+.05,2.25,'#8f1a22',{n:2,sd:.03});baie(B,4.5,2.1,A+.3,2,'#8f1a22',{sd:.03});B.b(.2,l-.5,.0,.3,A+2.36,A+2.82,METAL,'#8f1a22');ens(E,2.4,2.1,A+2.38,A+2.8,.32,'vh_sport');
  // pignon est
  const P=m(5),T=outils(K,P);for(const y of[A+4.1,A+7,A+9.75])for(const u of[1.5,6.6]){T.b(u-.16,1.62,0,.09,y-.16,y+1.32,CIMENT,'#f4ece4');T.ais(u,1.3,y,1.18,.1,['#7a4a2e','#93562c','#6f4a35'][rn()*3|0],.13)}T.b(7.3,1.35,.0,.06,A+.05,A+2.15,METAL,'#5a2026');T.vitre(7.38,1.19,A+.15,1.9,.07,.03);
  {const c=lin('#1d1c1c');for(let i=0;i<12;i+=2){const e=(i,R=.3)=>P.V(9.3+Math.cos(i*Math.PI/6)*R,A+13.1+Math.sin(i*Math.PI/6)*R,.05);Q(e(0,0),e(i),e(i+1),e(i+2),METAL,c)}}},
 // ------------------------------------------------ 1644 Hôtel Chalet Suisse : volets rouges à croix, colombage, verrière
 vh_suisse(){graine(1644);const M=m(7),O=outils(K,M),A=1674.4,RO='#a3202b';
  const croix=(M,O,u,w,y,h,k)=>{O.ais(u,w,y,h,k,RO,.14);const c='#efe9e2',x=u+w/2,z=y+h*.55,a=.15;O.b(x-.045,.09,k,k+.012,z-a,z+a,METAL,c);O.b(x-a,2*a,k,k+.012,z-.045,z+.045,METAL,c)};
  const fv=(M,O,u,y,w=.8,h=1.05)=>{O.b(u-.04,w+.08,0,.03,y-.04,y+h+.04,BOIS,'#2c1c16');O.fen(u,w,y,h,.09,'#e2dccf',{});croix(M,O,u-.62,.56,y,h,.08);croix(M,O,u+w+.06,.56,y,h,.08)};
  const g=u=>sol(M,u,.5);for(const u of[2.1,6.1,9.9,13.3,16.4,20,23.7])if(A+6.35>g(u)+.3)fv(M,O,u,A+6.3);
  ens(M,2.5,3.9,A+5.45,A+6.1,.08,'vh_suisse');
  for(const u of[1.7,6.2,9])fv(M,O,u,A+4.2,.95,.95);for(const u of[.6,3.6,5.1,8.2,10.8,12]){const V=M.V,k=lin('#3f2820');for(const s of[-1,1])Q(V(u-.06,A+4,.05),V(u+.06,A+4,.05),V(u+.06+s*.35,A+5.4,.05),V(u-.06+s*.35,A+5.4,.05),BOIS,k)}
  // véranda au pied, bandeau gris, store
  O.b(.4,11.6,.05,3.2,A+3.55,A+3.72,METAL,'#b9b7b0');neige(M,.5,11.4,.1,3.1,A+3.72,.1);for(const u of[.5,3.4,6.3,9.2,11.85])O.b(u,.12,3.05,3.17,g(u)-.4,A+3.55,METAL,'#6c7072');for(let i=0;i<4;i++)baie(O,.62+i*2.9,2.72,A+.95,2.55,'#6c7072',{k:3.08,n:3,sd:.02});O.b(.4,11.6,3.02,3.12,A-.6,A+.95,CIMENT,'#a39c90');
  O.b(12.2,5.2,.05,2.2,A+3,A+3.1,METAL,'#8b9298');
  // pignon nord sur la place
  const N=m(0),P=outils(K,N),B='#4a2a22';for(const[y,us]of[[1674.4+6.5,[3.4,7.2,11]],[1674.4+3.8,[1.6,5.2,8.9,12.6]]])for(const u of us)if(y+1.3<toitY(N,u+.4,-.1)-.2)fv(N,P,u,y,.9,1.1);fv(N,P,7.5,A+9.2,.8,1);
  for(const[y,u,w]of[[A+5.95,2.4,11.4],[A+3.2,.6,15]]){dalle(N,P,u,w,0,1.05,y,.16,B);planches(P,u,w,1.03,y,.95,'#5a3428',.18,.75)}for(const u of[1.2,5,8.8,12.6])baie(P,u,2.4,sol(N,u+1,.5)+.15,2.2,'#4a3428',{n:3,sd:.04})}};
};
