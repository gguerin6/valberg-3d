// Rue Napoléon III, vieux Beuil. Côté nord : 2400, 316, 816, 2402, le recoin 2400/316, le passage montant du 2401, le jardin en terrasse.
// Côté sud : maison 790 et granges 791, 793 (rondins) et 2312 (bardeaux fendus).
// D'après les vues à pied de juillet 2015 (regard seulement), calées sur le laser à 20 cm près environ. Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
// Appelé par b2_e.js, qui prête sa boîte à outils (T). Portes-fenêtres des balcons du 2400, du 316 et du 816 : supposées (cachées par les balcons sur les photos).
import{LAMPES}from'./be_abords.js';import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,PT=9,ZINC='#8d9699',NOIR='#232120',GR=['#8d8a84','#a09b91','#77766f','#96897a','#aba291','#6f6f6b','#8a8078'],OC=['#a98a63','#9c7f5e','#b39a75'],SB='#efe9dc';
export const napoleon=(K,X,m,T)=>{const{neige,pas,fin,tube,choc,vol,pots}=X,{haut,sol,bas,moel,angle,enduit,cadre,cable,descente,linteau,ouvre,ferme,fen,seuil,balcon,boite,chevrons,rep}=T,quad=K.quad;
 // --- outils de la rue ---
 // mur de pierre : teinte moyenne E, appareil ap (0 noyés dans le mortier, 1 serrés, 2 équarris, 3 larges joints), nuances cols, plaques de mortier pl par m²
 const brut=(P,M,top,g,o)=>{const L=M.L,b=bas(M);let z=0;for(let i=0;i<=12;i++)z=Math.max(z,top(L*i/12));const B=[[-1,b-1],[L+1,b-1],[L+1,z+1],[-1,z+1]],S=L*(z-b);P.bo(-1,b-1,L+2,z-b+3,o.E);P.pierre(B,o.ap??0,o.v??1);P.use(0,L,b,z,o.f??'#8d867b',o.s??'#d6d0c4',o.n??.7);
  for(let i=0;i<S*(o.nu??1.6);i++)P.tache(rn()*L,b+rn()*(z-b),.10+rn()*.16,.07+rn()*.10,(o.cols??OC)[rn()*(o.cols??OC).length|0],.16+.22*rn());
  for(let i=0;i<S*(o.pl??.3);i++)plaque(P,rn()*L,b+rn()*(z-b),.15+rn()*.5,o.mo??o.E,o.pv??.5);
  for(let u=-.2;u<L;u+=.3)P.tache(u+.15,g(u)+.1,.36,.24+rn()*.3,'#575044',.30);for(let i=0;i<L*1.2;i++){const u=rn()*L;P.coul(u,top(u)-.03,.15+rn()*.5,.5+rn()*1.6,'#6d6353',.14)}};
 // plaque de mortier irrégulière qui cache les pierres
 const plaque=(P,u,y,a,c,v=.6)=>{const n=9,q=[...Array(n)].map((_,i)=>{const t=i/n*6.283,e=a*(.6+.5*rn());return[u+Math.cos(t)*e,y+Math.sin(t)*e*.55]}),p=P.bord(q,.06);P.poly(p,c,v);P.grain(p,.85)};
 // porte de planches brutes : ais inégaux, clous, une planche cassée au besoin
 const planches=(M,O,h,c,o={})=>{const k=o.k??-.1,n=o.n??Math.max(3,Math.round(h.w/.21)),w=(h.w-.03)/n;for(let i=0;i<n;i++){const e=o.casse===i?h.h*.3:0,d=rn()*.012;O.b(h.u+.015+i*w+.004,w-.008,k-.03,k-d,h.y+.01+e+(o.jeu?rn()*.06:0),h.y+h.h-.01,BOIS,O.va(c,.3))}
  for(const f of o.tr??[])O.b(h.u+.03,h.w-.06,k-.002,k+.026,h.y+h.h*f-.06,h.y+h.h*f+.06,BOIS,O.va(o.ct??c,.15));
  fin(()=>{if(o.clous!==0)for(let i=0;i<n;i++)for(const f of[.12,.34,.56,.78,.93])O.b(h.u+.015+i*w+w*.3,.016,k-.005,k+.008,h.y+h.h*f,h.y+h.h*f+.016,METAL,'#4a4642');if(o.anneau){const u=h.u+h.w*.78,y=h.y+h.h*.55;tube([...Array(13)].map((_,i)=>M.V(u+Math.cos(i/12*6.283)*.05,y+Math.sin(i/12*6.283)*.05,k+.02)),.008,'#35302c',0,5)}
   if(o.pent)for(const f of[.16,.8])for(const s of o.pent===2?[0,1]:[0])O.b(s?h.u+h.w-.04-h.w*.4:h.u+.04,h.w*.4,k+.0,k+.012,h.y+h.h*f-.02,h.y+h.h*f+.02,METAL,'#2f2a27')})};
 // volets clos à pentures noires, tenus par une planche clouée en travers
 const barres=(M,O,h,c,p)=>{ferme(O,h,c,{k:.012,p:.15});for(const y of[.14,.86])fin(()=>{for(const s of[0,1])O.b(s?h.u+h.w*.56:h.u+.02,h.w*.42,.034,.046,h.y+h.h*y-.022,h.y+h.h*y+.022,METAL,'#25211f')});O.b(p[0],p[1],.036,.07,p[2],p[2]+(p[4]??.13),BOIS,O.va(p[3]??c,.1),p[2]+(p[5]??0),p[2]+(p[4]??.13)+(p[5]??0))};
 // garde-corps de fer à barreaux droits : p, liste de points [u,k] sur le repère M
 const grille=(M,y,p,o={})=>{const h=o.h??.95,c=o.c??NOIR,s=o.pas??.115;for(let i=1;i<p.length;i++){const[a,e]=p[i-1],[d,f]=p[i],l=Math.hypot(d-a,f-e),q=t=>[a+(d-a)*t,e+(f-e)*t],ln=(v,r)=>tube([M.V(a,y+v,e),M.V(d,y+v,f)],r,c,0,5);ln(h,.02);ln(.09,.012);if(o.li)ln(h-o.li,.01);for(const t of[0,1]){const z=q(t);tube([M.V(z[0],y,z[1]),M.V(z[0],y+h,z[1])],.017,c,0,5)}
   const n=Math.max(1,Math.round(l/1.5));for(let j=1;j<n;j++){const z=q(j/n);tube([M.V(z[0],y,z[1]),M.V(z[0],y+h,z[1])],.015,c,0,5)}fin(()=>{const n=Math.max(2,Math.round(l/s));for(let j=1;j<n;j++){const z=q(j/n);tube([M.V(z[0],y+.09,z[1]),M.V(z[0],y+h,z[1])],.0075,o.cb??c,0,4)}})}};
 // gouttière demi-ronde le long d'un égout, k : débord
 const gout=(M,k,c='#8f989b',u0=0,u1=M.L)=>{const y=u=>K.yR(...M.at(u,k-.08))-.13;tube([M.V(u0-.05,y(u0+.1),k),M.V(u1+.05,y(u1-.1),k)],.065,c,1,8)};
 // bout de panne : rondin de k0 à k1, bout scié clair
 const rond=(M,u,z,k0,k1,r,c='#8a7a63')=>{const n=9,C=lin(c),f=rn()*6,R=[...Array(n)].map(()=>r*(.86+.28*rn())),p=(i,k,g=1)=>{const j=i%n,t=j/n*6.283+f;return M.V(u+Math.cos(t)*R[j]*g,z+(k-k0)*.05+Math.sin(t)*R[j]*g,k)};for(let i=0;i<n;i++){const o=rn()*9,l=k1-k0,w=r*.7;Q(p(i,k0),p(i+1,k0),p(i+1,k1,.93),p(i,k1,.93),BOIS,sc(C,.72+.5*rn()),[[o,o],[o+w,o],[o+w,o+l],[o,o+l]]);Q(p(i,k1,.93),p(i+1,k1,.93),p(i+1,k1,.02),p(i,k1,.02),BOIS,sc(lin('#a58f70'),.8+.3*rn()))}};
 // bloc de ciment de profil donné, points [k,y] du haut du mur vers le sol, entre u0 et u1
 const profil=(M,u0,u1,p,c,l=CIMENT)=>{const n=Math.max(1,Math.round((u1-u0)/.3)),C=lin(c),e=[...Array(n+1)].map(()=>(rn()-.5)*.03),V=(j,q,i)=>M.V(u0+(u1-u0)*j/n,q[1]+(i&&i<p.length-1?e[j]:0),q[0]+(i?e[n-j]*.8:0));for(let i=1;i<p.length;i++)for(let j=0;j<n;j++)Q(V(j,p[i],i),V(j+1,p[i],i),V(j+1,p[i-1],i-1),V(j,p[i-1],i-1),l,sc(C,.90+.18*rn()));for(const j of[0,n])for(let i=2;i<p.length;i++){const a=V(j,p[0],0),b=V(j,p[i-1],i-1),d=V(j,p[i],i);j?Q(a,b,d,d,l,sc(C,.86)):Q(a,d,b,b,l,sc(C,.86))}};
 // réverbère à tête blanche au bout d'un bras
 const lampe=(M,p,r='#a4a7a8')=>{tube(p.map(q=>M.V(...q)),.022,r,0,6);const e=p.at(-1),d=p.at(-2),n=Math.hypot(e[0]-d[0],e[2]-d[2])||1,U=(e[0]-d[0])/n,V=(e[2]-d[2])/n;tube([M.V(e[0]-U*.05,e[1],e[2]-V*.05),M.V(e[0]+U*.12,e[1]+.01,e[2]+V*.12),M.V(e[0]+U*.42,e[1]-.02,e[2]+V*.42)],.085,'#dfe0dc',0,9);const g=M.at(e[0]+U*.2,e[2]+V*.2);const q=[g[0],e[1]-.12,g[1]];q.fixe=1;if(!LAMPES.some(l=>Math.hypot(l[0]-q[0],l[2]-q[2])<.3))LAMPES.push(q)};
return{
// ------------------------------------------------ 2400 : moellons jointoyés clair, garage brun à quatre vantaux, fenêtre cintrée, balcon d'acier
zk_2400(){graine(2400);
 {const M=m(3),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#aeaaa1',CA='#c9c2b2',BR='#4b3224',VO='#4a3324';
  const ni={u:1.25,w:.85,y:1441.88,h:1.21,d:.17,c:'#cbc1ae',fond:'#a89c87'},ga={u:3.45,w:2.0,y:1441.3,h:2.0,d:.17,c:'#cfc8b9',fond:'#1b1310'},f1={u:3.55,w:.95,y:1444.42,h:1.78,d:.17,c:'#dcd6ca',fond:'#17120f'},f2={u:6.05,w:.98,y:1444.46,h:1.66,d:.17,c:'#dcd6ca',fond:'#17120f'},ar={u:8.0,w:.97,y:1442.0,h:1.18,d:.17,c:'#cfc8b9',fond:'#120f0d'},pe={u:8.5,w:.47,y:1445.6,h:.76,d:.17,c:'#cdc3b0',fond:'#17120f'},p1={u:2.55,w:.95,y:1446.95,h:2.0,d:.17,c:'#dcd6ca',fond:'#17120f'},p2={u:6.05,w:.95,y:1446.95,h:2.0,d:.17,c:'#dcd6ca',fond:'#17120f'},ho=[ni,ga,f1,f2,ar,pe,p1,p2];
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho,s:92,ech:1.25,ret:E,dessin:P=>{brut(P,M,top,g,{E,ap:0,cols:['#8d8a84','#84827d','#a88a6c','#b08a78','#c9c5bb'],mo:'#c6c3ba',pl:.5});
   // haut enduit crème, derrière le balcon
   {const q=P.bord([[-.4,1446.75],[L+.4,1446.75],[L+.4,1454],[-.4,1454]],.05);P.poly(q,'#cbbfa6',.94);P.grain(q,.35);P.use(0,L,1446.8,top(L/2),'#a39880','#e0d6c0',.7)}
   for(const s of[0,1])angle(P,s?L:0,s?-1:1,g(s?L:0)-.2,1446.7,['#8a8883','#9d9a92','#7a7973','#a59f93'],.42);
   // encadrements de ciment gris clair : niche, garage, arc
   const cd=(q,k='#bcb6a8')=>{const o=P.bord(q,.012);P.poly(o.map(p=>[p[0]+.012,p[1]-.02]),'#6b6457',.45);P.poly(o,k);P.grain(o,.45);return o};
   cd([[.77,1441.8],[2.2,1441.8],[2.2,1443.47],[.77,1443.47]]);cd([[2.85,1440.6],[5.67,1440.6],[5.67,1443.57],[2.85,1443.57]]);P.use(2.85,5.67,1441,1443.57,'#8d8778','#dfd8c9',1);
   cd([[7.75,1441.2],[9.17,1441.2],[9.17,1443.2],...[...Array(13)].map((_,i)=>[8.46+Math.cos(i/12*Math.PI)*.71,1443.2+Math.sin(i/12*Math.PI)*.47]),[7.75,1443.2]],'#aeaba1');P.use(7.75,9.17,1441.2,1443.6,'#7f7c73','#cfcbbf',1);
   P.bo(4.3,1443.63,.12,.09,'#8b8f90');for(const h of[f1,f2])P.coul(h.u+.4,h.y-.1,.9,.7,'#8a806e',.25);P.coul(8.7,1445.5,.5,.8,'#7d7362',.3)}});
  // niche : tablette ; petite baie
  O.appui(ni.u-.04,ni.w+.08,ni.y,.05,'#d6cfbf',.07);O.appui(pe.u-.12,pe.w+.24,pe.y,.09,'#e2dccd',.09);fen(O,pe,'#6e6a62',{v:1,sd:.96,ap:0});
  // garage : quatre vantaux, panneaux, petits carreaux à volutes
  for(let i=0;i<4;i++){const w=.5,u=ga.u+i*w,y=ga.y,k=-.1,c=()=>va(BR,.12);b(u+.004,w-.008,k-.035,k-.012,y,y+1.5,BOIS,c());for(const a of[u+.004,u+w-.074])b(a,.07,k-.012,k+.008,y,y+ga.h-.01,BOIS,c());for(const[v,e]of[[0,.2],[.84,.1],[1.46,.1],[1.92,.07]])b(u+.074,w-.148,k-.012,k+.008,y+v,y+v+e,BOIS,c());O.vitre(u+.07,w-.14,y+1.56,.36,k-.02,.95);
   fin(()=>{for(const s of[-1,1])for(const d of[.08,.27])vol(M,u+w/2+s*.05,y+1.56+d,.045,k-.005,s,lin('#8a8478'))})}
  fin(()=>{tube([M.V(ga.u+1.03,1442.35,-.09),M.V(ga.u+1.03,1442.35,-.03),M.V(ga.u+1.03,1442.2,-.03)],.013,'#b0aca2',0,5)});roche(K,M,ga.u-.1,ga.u+ga.w+.1,-.16,.05,1440.7,1441.305,CIMENT,lin('#8b867b'),.015,.006);
  for(const h of[f1,f2]){fen(O,h,'#3a2a21',{v:2,sd:h===f1?.93:.89,ca:'#d3ccbd'});ouvre(M,O,h,.45,VO,{z:'#37251b'})}
  for(const h of[p1,p2]){fen(O,h,'#3a2a21',{v:2,sd:.95,ap:0});ouvre(M,O,h,.45,VO)}
  // baie cintrée : vitre sombre, quatre fers fourchus
  fen(O,ar,'#2c2826',{v:2,sd:.96,ca:'#bfb8a9'});for(let i=0;i<4;i++){const u=ar.u+.12+i*.235,y=1442.0;b(u,.045,-.03,-.016,y,y+.72,METAL,'#7e8486');for(const s of[-1,1])Q(M.V(u+.0225+s*.022,y+.7,-.022),M.V(u+.0225,y+.7,-.022),M.V(u+.0225+s*.075,y+.92,-.01),M.V(u+.0225+s*.085,y+.86,-.01),METAL,lin('#7e8486'))}
  // descente de zinc sous le balcon, coude au pied
  tube([M.V(7.95,1446.64,.12),M.V(7.95,1446.4,.08),M.V(7.95,g(7.95)+.25,.08),M.V(7.95,g(7.95)+.1,.2)],.045,ZINC);fin(()=>{for(const y of[1442.1,1443.6,1445.1])b(7.88,.14,0,.13,y,y+.035,METAL,ZINC)});
  // balcon : consoles noires, caillebotis, garde-corps à barreaux, volutes à l'ouest
  {const u0=1.0,u1=9.35,D=1.05,y=1446.72;for(let i=0;i<8;i++){const u=u0+.05+i*(u1-u0-.16)/7;b(u,.06,0,D,y-.17,y-.02,METAL,NOIR);b(u-.02,.1,0,D,y-.17,y-.155,METAL,NOIR)}for(const k of[.02,D-.05])b(u0,u1-u0,k,k+.04,y-.09,y,METAL,NOIR);
   for(let k=.07;k<D-.05;k+=.043)b(u0,u1-u0,k,k+.006,y-.035,y-.002,METAL,'#4b4a47');fin(()=>{for(let u=u0+.07;u<u1;u+=.11)b(u,.007,.02,D,y-.02,y-.006,METAL,'#4b4a47')});
   grille(M,y,[[u0+.03,.03],[u0+.03,D-.03],[u1-.03,D-.03],[u1-.03,.03]],{h:.98,li:.16,cb:'#57544e',c:'#2b2927'});fin(()=>{for(let i=0;i<5;i++)for(const s of[-1,1])vol(M,u0+.3+i*.42,y+.5,.12,D-.03,s,lin('#2b2927'))});neige(M,u0,u1-u0,.05,D-.05,y,.06)}
  chevrons(M,O,'#5f3728',.34,.55);cable(M,[[-.1,1445.2,.05],[1.6,1445.5,.06],[4.8,1446.35,.06],[L,1446.4,.05]],.011)}
 // pignon ouest sur l'escalier du jardin : pierre jointoyée, deux fenêtres, trois plaques sombres
 {const M=m(4),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#aba598',a={u:2.86,w:.8,y:1446.42,h:1.15,d:.17,c:'#dcd6ca',fond:'#17120f'},c={u:3.98,w:.8,y:1446.42,h:1.15,d:.17,c:'#dcd6ca',fond:'#17120f'};
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[a,c],s:80,ech:1.15,ret:E,dessin:P=>{brut(P,M,top,g,{E,ap:0,cols:['#8d8a84','#7a7a78','#b0875a','#a39a86'],mo:'#b9b2a3',pl:.25});angle(P,L,-1,g(L)-.2,top(L),['#7f7f7c','#95938c','#b08a5c','#8b8983','#74746f'],.46)}});
  for(const h of[a,c])fen(O,h,'#3a2a21',{v:2,sd:h===a?.92:.97,ca:'#d3ccbd'});ouvre(M,O,a,.42,'#4a3324',{sauf:1});ouvre(M,O,c,.42,'#4a3324',{sauf:-1});for(const y of[1445.18,1444.45,1443.79])b(4.15,.4,0,.025,y,y+.36,METAL,'#2f3432');
  descente(M,6.52,g(6.5)+.12,top(6.5)+.05,ZINC,.08,.3);chevrons(M,O,'#5b3527',.55,.6);
  // marches de béton derrière la grille
  const N=rep(M.at(L-.95,0),[-M.D[0],-M.D[1]]);for(let i=0;i<10;i++){const y=1441.42+.185*i;b(L-1.3-i*.33,.36,.04,1.1,y-.5,y,CIMENT,sc(lin('#b0aca1'),.94+.1*rn()))}}
},
// ------------------------------------------------ 316 : vieux moellons à gros mortier, volets brun-rouge barrés, long balcon de planches
zk_316(){graine(316);const M=m(2),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#aea490',GP='#8e8a82',VR='#7d3a28';
 const pa={u:.84,w:.85,y:1441.2,h:2.0,d:.175,c:'#8f8572',fond:'#14100e'},cx=4.0,R=.375,pb={u:cx-R,w:2*R,y:1441.6,h:2.0,d:.175,c:'#8f8572',fond:'#2a211b'},pc={u:6.3,w:.99,y:1441.45,h:1.84,d:.175,c:'#8a806e',fond:'#17120f'},pd={u:8.39,w:.83,y:1442.35,h:1.76,d:.15,c:'#a59b88',fond:'#17120f'},v1={u:2.34,w:1.0,y:1444.45,h:1.63,d:.05},v2={u:5.84,w:1.0,y:1444.51,h:1.69,d:.05},pf={u:4.35,w:.9,y:1446.85,h:1.9,d:.15,c:'#8f8572',fond:'#17120f'},ho=[pa,pb,pc,pd,v1,v2,pf];
 peau(M,{u0:0,u1:L,y0:bas(M),top,ho,s:96,ech:1.6,ret:E,dessin:P=>{const lim=u=>1444.1+.45*Math.sin(u*1.3+.6)*.6+.12*Math.sin(u*5);
  brut(P,M,top,g,{E:'#a3937b',ap:0,cols:['#8a7c68','#b89a72','#a98468','#c2b498','#7f7668'],mo:'#b3a48b',pl:.5,f:'#75684f',s:'#cdbf9f'});
  // bas : mortier de chaux grumeleux d'où sortent les pierres
  {const l=[];for(let u=-.3;u<=L+.3;u+=.3)l.push([u,lim(u)]);const q=P.bord([[-.4,1440],[L+.4,1440],...l.reverse()],.12);P.poly(q,'#bab5ac',.88);P.pierre(q,0,.58);P.use(0,L,1441,1444.3,'#8f897f','#e2ddd4',1);for(let i=0;i<14;i++)plaque(P,rn()*L,1441.2+rn()*2.8,.2+rn()*.5,'#beb9b0',.7);plaque(P,7.75,1442.35,.62,'#aaa59c',.8);
   for(let i=0;i<240;i++){const u=rn()*L,y=1440.9+rn()*3.4,a=.015+rn()*.05;if(y>lim(u))continue;P.tache(u,y,a*1.5,a,'#5c564c',.34);P.tache(u-.012,y+a*.9,a*1.1,a*.6,'#f1ece2',.32)}}
  // ciment brun autour de la porte est, tableau de la porte basse
  {const q=P.bord([[7.84,1442.4],[8.4,1442.35],[8.4,1444.1],[7.84,1444.1]],.03);P.poly(q,'#a08f7a',.9);P.grain(q,.25);P.use(7.84,8.4,1442.4,1444.1,'#7f705d','#c0b29b',1)}{const q=P.bord([[7.3,1441.4],[8.35,1441.4],[8.3,1442.9],[7.9,1443.1],[7.35,1442.8]],.06);P.poly(q,'#a9a092',.8);P.grain(q,1);P.use(7.3,8.35,1441.4,1443,'#6f675b','#d8d0c1',1.6)}
  P.fend(.55,1445.4,1.3,-1.7,.012,'#3a3126');P.fend(.7,1445.9,.9,-1.4,.014,'#33291f');P.fend(7.6,1445.1,1.1,-.5,.02);for(let i=0;i<4;i++)P.tache(.5+rn()*.3,1444.9+i*.35,.13,.2,'#3a3126',.55);P.coul(5,1446.5,9,.9,'#4d4438',.3)}});
 // linteau de pierre pâle, arc de la porte cintrée
 roche(K,M,.66,1.95,-.12,.05,1443.18,1443.4,PIERRE,lin('#b9b0a0'),.03,.02);
 {const n=12,ys=pb.y+pb.h-R,p=t=>[cx+Math.cos(t)*R,ys+Math.sin(t)*R*.98];for(let i=0;i<n;i++){const a=p(i/n*Math.PI),e=p((i+1)/n*Math.PI),t=pb.y+pb.h;Q(M.V(e[0],e[1],.004),M.V(a[0],a[1],.004),M.V(a[0],t+.01,.004),M.V(e[0],t+.01,.004),CREPI,lin('#a59a87'));Q(M.V(e[0],e[1],-.17),M.V(a[0],a[1],-.17),M.V(a[0],a[1],.004),M.V(e[0],e[1],.004),CREPI,lin('#8f8573'))}
  for(let i=0;i<7;i++){const t=(i+.5)/7*Math.PI,c=Math.cos(t),s=Math.sin(t);roche(K,M,cx+c*(R+.12)-.09,cx+c*(R+.12)+.09,-.05,.03,ys+s*(R+.11)-.1,ys+s*(R+.11)+.1,PIERRE,sc(lin('#a89d8a'),.85+.3*rn()),.04,.03)}}
 planches(M,O,pa,'#4d4339',{k:-.15,n:4,clous:0});planches(M,O,pb,'#6f665a',{k:-.14,n:3,jeu:1});planches(M,O,pc,GP,{k:-.15,n:5,jeu:1,anneau:1});planches(M,O,pd,'#8f8c86',{k:-.11,n:4});
 // vieilles poutres de linteau
 roche(K,M,5.9,7.39,-.08,.06,1443.29,1443.46,BOIS,lin('#8a7f70'),.02,.012);roche(K,M,8.23,9.64,-.08,.07,1444.1,1444.27,BOIS,lin('#7f786d'),.02,.012);
 // deux marches de ciment sous la porte est, pierres du pied
 profil(M,8.3,9.34,[[-.12,1442.31],[.05,1442.29],[.15,1442.03],[.3,1441.93],[.41,1441.62],[.45,g(8.8)-.2]],'#8f8a7e');pas(M,8.3,1.04,0,.3,1441.96);roche(K,M,3.35,4.5,-.15,.2,1441.0,1441.6,PIERRE,lin('#a49a89'),.05,.03);roche(K,M,.75,1.75,-.12,.1,1440.8,1441.2,PIERRE,lin('#9c9384'),.04,.02);
 
 barres(M,O,v1,VR,[2.34,1.3,1444.98,'#6d4a34',.13,.02]);barres(M,O,v2,VR,[5.54,1.6,1445.1,VR,.14,.02]);planches(M,O,pf,'#6b3c2a',{k:-.09,n:4,tr:[.15,.8],clous:0});
 // balcon : vieilles planches, solives brun-rouge, barreaux blanchis ; bout ouest fermé de planches fanées
 {const u0=.05,u1=8.43,D=1.0,y=1446.72,c='#5b4a3a';for(let j=0,n=6;j<n;j++)for(const[a,e]of[[u0,3.1],[3.1,5.9],[5.9,u1]])b(a+.004,e-a-.008,.02+j*(D-.02)/n+.004,.02+(j+1)*(D-.02)/n-.004,y-.045+rn()*.006,y+rn()*.006,BOIS,va(c,.4));for(let i=0;i<8;i++)b(u0+.05+i*(u1-u0-.2)/7,.1,0,D-.03,y-.17,y-.045,BOIS,va('#6a3a2a',.2));b(u0,u1-u0,D-.03,D+.01,y-.1,y+.03,BOIS,va('#5f3c2c'));
  b(u0,u1-u0,D-.07,D-.01,y+.86,y+.93,BOIS,va('#6a4636'));b(u0,u1-u0,D-.055,D-.025,y+.1,y+.15,BOIS,va('#6a4636'));for(const u of[u0,2.9,5.7,u1-.09])b(u,.09,D-.09,D,y-.04,y+.95,BOIS,va(u>6?'#8a5a48':'#6a4636'));for(const v of[.1,.86])b(u1-.06,.05,0,D-.05,y+v,y+v+.06,BOIS,va('#6a4636'));
  for(let u=u0+.02;u<2.85;u+=.13)b(u,.125,D-.012,D+.008,y+.02,y+.92,BOIS,va('#a49a8c',.25));fin(()=>{for(let u=3.05;u<u1-.1;u+=.115)b(u,.022,D-.05,D-.03,y+.14,y+.87,BOIS,va('#cfc9be',.12));for(let k=.12;k<D-.1;k+=.12)b(u1-.045,.02,k,k+.022,y+.14,y+.87,BOIS,va('#cfc9be',.12))});neige(M,u0,u1-u0,.05,D-.08,y,.06);
  // parabole à l'ouest
  {const p=M.V(.35,y+1.35,D+.02);tube([M.V(.35,y+.9,D-.04),p],.018,'#8e8f8c',0,5);const n=14,q=(i,r)=>{const t=i/n*6.283;return M.V(.35+Math.cos(t)*r,y+1.42+Math.sin(t)*r,D+.1+(r>.2?.07:0))};for(let i=0;i<n;i++)Q(q(i,.02),q(i+1,.02),q(i+1,.33),q(i,.33),METAL,lin('#b9b6ac'))}}
 // tuyau blanc : le long du joint du 816, puis à l'horizontale jusqu'au-dessus de sa porte
 tube([M.V(9.62,1449.7,.06),M.V(9.5,1447.2,.06),M.V(9.74,1445.0,.06),M.V(9.9,1443.75,.07),M.V(L+.1,1443.6,.08),M.V(L+.75,1443.57,.06)],.026,'#dcd8cd',0,6);
 pots(M,-.05,.35,.08,1444.2,[.34,.3,[.30,.47,.16]]);cable(M,[[0,1446.45,.05],[3,1446.5,.05],[8.4,1446.4,.06],[L,1446.9,.05]],.012,'#8a7f63');gout(M,.68);
 // bras de lampe au coin du recoin
 lampe(M,[[-.05,1447.9,.02],[-.05,1448.25,.4],[-.05,1448.3,.75]])},
// ------------------------------------------------ 816 : porte sombre à guichet, volets de pin vernis, deux balcons brun-rouge
zk_816(){graine(816);const M=m(4),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#a59d8d',BR='#5a332a',PIN='#a9602c';
 const pt={u:.88,w:1.12,y:1441.45,h:2.1,d:.175,c:'#988f7e',fond:'#110d0b'},f={u:1.83,w:1.0,y:1443.87,h:2.0,d:.175,c:'#cfc8ba',fond:'#17120f'},pf={u:1.7,w:.95,y:1446.6,h:1.95,d:.16,c:'#a59d8d',fond:'#17120f'},ho=[pt,f,pf];
 peau(M,{u0:0,u1:L,y0:bas(M),top,ho,s:100,ech:1.35,ret:E,dessin:P=>{brut(P,M,top,g,{E:'#a59f94',ap:0,cols:['#8d8a84','#b3a68e','#9b8b72','#a59684'],mo:'#b9b3a7',pl:.5});
  // étages : enduit gris lissé, repris au ciment
  {const l=[];for(let u=-.3;u<=L+.3;u+=.25)l.push([u,1443.68+.1*rn()]);const q=P.bord([[-.4,1455],[L+.4,1455],...l.reverse()],.05);P.poly(q,E);P.grain(q,.45);P.use(0,L,1443.8,top(2),'#7f786a','#cdc5b4',1);P.coul(L-.6,1446.2,.5,1.6,'#6f675a',.3);P.coul(.5,1446.3,.7,1.4,'#746b5d',.25);P.poly(P.bord([[2.9,1444.0],[3.7,1444.05],[3.6,1444.6],[3.1,1444.5]],.06),'#8f897d',.6)}}});
 planches(M,O,pt,'#2f2622',{k:-.12,n:5,tr:[.14,.5,.86],ct:'#352a25',clous:0});O.vitre(pt.u+.42,.26,pt.y+1.35,.32,-.088,.96);fin(()=>{for(let i=0;i<4;i++)b(pt.u+.44+i*.065,.014,-.09,-.07,pt.y+1.33,pt.y+1.69,METAL,'#4c4742');tube([M.V(pt.u+.95,pt.y+.98,-.09),M.V(pt.u+.95,pt.y+.98,-.03)],.022,'#6d675e',0,7)});roche(K,M,pt.u-.05,pt.u+pt.w+.1,-.14,.15,1440.9,1441.455,CIMENT,lin('#8d887c'),.02,.012);
 for(const y of[1443.56,1443.69])roche(K,M,.59,2.59,-.05,.075,y,y+.11,BOIS,lin('#5f5348'),.015,.012);
 fen(O,f,'#8a5a34',{v:2,sd:.91,ap:0,pb:[.42]});O.appui(.96,1.95,1443.86,.1,'#e4dfd3',.1);O.volet(1.2,.6,1443.9,1.98,.05,PIN,{p:.14,pent:-1});O.volet(2.87,.55,1443.9,1.98,.05,PIN,{p:.14,pent:1});planches(M,O,pf,'#5a3a2b',{k:-.09,n:4,tr:[.15,.8],clous:0});
 // balcon du premier étage : dessous à la peinture rouge écaillée, garde-corps de planches couchées
 const bal=(u,w,y,D,c,o)=>{for(let j=0,n=7;j<n;j++)b(u,w,.01+j*D/n+.004,.01+(j+1)*D/n-.004,y-.04,y,BOIS,va(o.d??c,.35));for(const e of[.06,w*.36,w*.68,w-.16])b(u+e,.1,0,D-.02,y-.17,y-.04,BOIS,va('#6d4a3b'));b(u,w,D-.02,D+.02,y-.12,y+.04,BOIS,va(c));for(const e of[0,w/2-.04,w-.08])b(u+e,.08,D-.08,D,y-.05,y+.92,BOIS,va(c));for(let j=0;j<4;j++){b(u,w,D,D+.022,y+.12+j*.205,y+.29+j*.205,BOIS,va(c,.3));for(const e of[u-.022,u+w])b(e,.022,.03,D,y+.12+j*.205,y+.29+j*.205,BOIS,va(c,.3))}b(u-.03,w+.06,D-.05,D+.05,y+.92,y+.96,BOIS,va(c));neige(M,u,w,.05,D-.06,y,.06)};
 bal(.35,3.0,1446.5,1.1,BR,{d:'#8b4636'});bal(.25,2.7,1449.05,1.1,'#4a3227',{d:'#5a4a3c'});fin(()=>{for(const k of[1.14,1.26])tube([M.V(.3,1450.05,k),M.V(1.6,1450.0,k),M.V(2.9,1450.05,k)],.004,'#d8d6cf',0,4)});
 tube([M.V(3.99,1449.2,.08),M.V(3.99,1444.55,.08),M.V(4.5,1443.9,.08),M.V(4.66,g(4.6)+.15,.08)],.05,'#d2cbb9');fin(()=>{for(const y of[1445.2,1447.0,1442.6])b(y<1444?4.56:3.92,.14,0,.12,y,y+.03,METAL,'#b9b3a3')});chevrons(M,O,'#5b4636',.38,.55);gout(M,.42);cable(M,[[0,1443.62,.08],[.5,1443.62,.08]],.02,'#dcd8cd')},
// ------------------------------------------------ 2402 : enduit blanchi et bande rose effacée, volets verts, balcon de planches neuves
zk_2402(){graine(2402);const VE='#1f7a4a',VP='#8fae96',PL='#b5743d';
 {const M=m(2),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#cbc6bc';
  const pt={u:3.22,w:.9,y:1441.6,h:1.82,d:.175,c:'#8f8778',fond:'#0f0c0a'},fe={u:1.64,w:.08,y:1442.62,h:.54,d:.15,fond:'#15110e'},f0={u:.5,w:.72,y:1444.66,h:1.1,d:.17,c:'#c7c0b3',fond:'#17120f'},f1={u:3.16,w:.87,y:1444.58,h:1.4,d:.17,c:'#c7c0b3',fond:'#17120f'},h0={u:.75,w:.9,y:1446.6,h:2.0,d:.16,c:'#cbc6bc',fond:'#17120f'},h1={u:3.0,w:.9,y:1446.6,h:2.0,d:.16,c:'#cbc6bc',fond:'#17120f'},ho=[pt,fe,f0,f1,h0,h1];
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho,s:100,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#a09a8e','#e4e0d6',.8);P.grain([[-1,1440],[L+1,1440],[L+1,1456],[-1,1456]],.3);
   // bas de mortier brut et de pierres
   {const l=[];for(let u=-.3;u<=L+.3;u+=.25)l.push([u,(u>2.4&&u<4.4?1443.5:1443.55)+.05*rn()]);const q=P.bord([[-.4,1440],[L+.4,1440],...l.reverse()],.03);P.poly(q,'#b0aca3');P.pierre(q,0,.5);P.use(0,L,1441,1443.5,'#86827a','#d6d2c8',1);for(let i=0;i<7;i++)plaque(P,4.3+rn()*2,1441.2+rn()*2.2,.3+rn()*.5,'#b3afa6',.8);for(let i=0;i<160;i++){const u=rn()*L,y=1441+rn()*2.5,a=.015+rn()*.045;P.tache(u,y,a*1.4,a,'#5b564d',.32);P.tache(u-.01,y+a*.9,a,a*.6,'#efebe0',.3)}}
   // bande rose passée, traces rouges
   {const q=P.bord([[-.4,1443.56],[4.9,1443.55],[4.95,1444.06],[2,1444.12],[-.4,1444.1]],.05);P.poly(q,'#c5a79d',.75);for(let i=0;i<60;i++)P.tache(rn()*4.8,1443.6+rn()*.45,.05+rn()*.2,.03+rn()*.08,i%2?'#a97468':'#d8cdc4',.35)}
   P.coul(f1.u+.4,1444.5,1.2,.5,'#8f877b',.3);P.coul(4.86,1444.2,.3,.9,'#7d776d',.35);P.tache(4.9,1442.85,.28,.42,'#a59b83',.9);for(let i=0;i<9;i++)P.chute((([u,y,a])=>[[u-a,y-a*.7],[u+a*.8,y-a*.6],[u+a,y+a*.6],[u-a*.6,y+a*.8]])([4.9+rn()*.7,1443.9+rn()*3.4,.05+rn()*.1]),'#a39c8e',.03);
   // chaîne d'angle irrégulière, mise à nu
   for(let y=1441.1,j=0;y<1449.5;j++){const h=.36+.3*rn(),w=.42+.2*rn(),q=P.bord([[L-w,y+.02],[L+.2,y+.02],[L+.2,y+h-.02],[L-w*.9,y+h-.02]],.04);P.poly(q.map(p=>[p[0]-.012,p[1]-.02]),'#565047',.6);P.poly(q,['#9b968a','#8c8981','#aaa08c','#a79a82'][j%4]);P.use(L-w,L,y,y+h,'#6f6a60','#cdc6b5',2);P.grain(q,.8);y+=h}
   P.fend(1.9,1445.9,1.4,-1.2,.004);P.fend(5.2,1447.2,1.6,-1.7,.005)}});
  planches(M,O,pt,'#4a4035',{k:-.13,n:4,casse:2,tr:[.55],ct:'#42382f',clous:0});roche(K,M,2.56,4.28,-.06,.05,1443.4,1443.54,BOIS,lin('#6f6458'),.015,.012);roche(K,M,3.15,4.2,-.14,.08,1441.0,1441.6,CIMENT,lin('#a6a196'),.02,.012);
  for(const h of[f0,f1]){fen(O,h,'#5e3f2a',{v:2,sd:h===f0?.95:.86,ap:0});O.appui(h.u-.1,h.w+.2,h.y,.075,'#8b5c4d',.08)}
  for(const[u,w,y,h]of[[.03,.44,1444.7,1.34],[1.24,.46,1444.7,1.34],[2.65,.48,1444.62,1.48],[4.06,.48,1444.62,1.48]])O.lames(u,w,y,h,.055,VE,{g:u<1||u===2.65?0:1});for(const h of[h0,h1]){fen(O,h,'#5e3f2a',{v:2,sd:.93,ap:0});ouvre(M,O,h,.42,VP,{lames:1})}
  // balcon : planches neuves, quatre poutres, garde-corps de fer noir
  {const u0=-.3,u1=5.01,D=1.1,y=1446.56;for(let i=0,n=Math.round((u1-u0)/.13);i<n;i++)b(u0+i*(u1-u0)/n+.002,(u1-u0)/n-.004,.01,D,y-.04,y,BOIS,va(PL,.25));for(const e of[.12,1.75,3.4,5.08])b(u0+e,.13,0,D-.04,y-.2,y-.04,BOIS,va('#a4622f',.12));b(u0,u1-u0,D-.03,D+.015,y-.16,y+.02,BOIS,va('#a4622f'));grille(M,y,[[u0+.03,.02],[u0+.03,D-.03],[u1-.03,D-.03],[u1-.03,.02]],{h:1.0,pas:.11});neige(M,u0,u1-u0,.05,D-.05,y,.06)}
  // descente noire, boîte de jonction, câbles, lampe d'angle
  tube([M.V(4.86,1443.12,.06),M.V(4.86,1446.4,.06),M.V(4.86,top(4.86)-.1,.06)],.035,'#2c2b2a',0,7);boite(M,5.62,1445.68,'#c9c7c0',.24,.18,.1);cable(M,[[5.74,1445.7,.06],[5.7,1444.2,.05],[5.72,1442.4,.05]],.012);cable(M,[[-.2,1446.25,.05],[2.4,1446.3,.06],[5.6,1445.8,.06],[L,1446.0,.05]],.013);lampe(M,[[L-.12,1446.6,.02],[L-.1,1446.95,.35],[L-.08,1447.0,.62]]);chevrons(M,O,'#6a5140',.7,.55);gout(M,.74)
  fin(()=>tube([...Array(11)].map((_,i)=>M.V(5.75+Math.cos(i/10*6.283)*.07,1442.0+Math.sin(i/10*6.283)*.1,.04)),.014,'#4a3e36',0,5))}
 // pignon est sur le passage : enduit beige brun, porte haute, boîte rouge, main courante de bois
 {const M=m(1),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#b3a68e',pt={u:3.64,w:.88,y:1444.02,h:2.2,d:.17,c:'#bfb39c',fond:'#17120f'},f={u:2.2,w:1.0,y:1450.43,h:1.02,d:.16,c:'#c7bba4',fond:'#17120f'};
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[pt,f],s:84,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#8f8169','#d0c4ab',1);P.grain([[-1,1440],[L+1,1440],[L+1,1456],[-1,1456]],.35);for(let y=1441.1,j=0;y<1449;j++){const h=.36+.3*rn(),w=.3+.22*rn(),q=P.bord([[-.2,y+.02],[w,y+.02],[w*.92,y+h-.02],[-.2,y+h-.02]],.04);P.poly(q,['#9b968a','#8c8981','#aaa08c'][j%3],.9);P.grain(q,.8);y+=h}
   {const l=[];for(let u=-.3;u<=L+.3;u+=.3)l.push([u,g(u)+.55+.4*rn()]);const q=P.bord([[-.4,1440],[L+.4,1440],...l.reverse()],.07);P.poly(q,'#8d8371',.75);P.grain(q,.9)}cadre(P,pt,.1,'#bdb19a',.8);P.fend(1.2,1448.2,2.2,-1.3,.005)}});
  planches(M,O,pt,'#6e4a30',{k:-.09,n:6,tr:[.12,.5,.88],clous:0});seuil(M,pt,'#a29d92');for(let i=0;i<2;i++){const y=1444.0-.2*(i+1);b(pt.u-.1,pt.w+.2,0,.3*(i+1),y-.5,y,CIMENT,'#aaa69b');pas(M,pt.u-.1,pt.w+.2,.3*i,.3*(i+1),y)}boite(M,3.17,1445.05,'#9c2f27',.24,.3,.1);fen(O,f,'#5e3f2a',{v:2,sd:.95,ca:'#b9ae99'});ouvre(M,O,f,.5,VE,{lames:1});
  tube([M.V(.23,1442.92,.09),M.V(3.51,1444.49,.09)],.032,'#7a4526',0,8);fin(()=>{for(const u of[.45,1.9,3.3]){const y=1442.92+(u-.23)*.479;tube([M.V(u,y-.02,.09),M.V(u,y-.08,.05),M.V(u,y-.08,0)],.01,'#3a342f',0,5)}});chevrons(M,O,'#6a5140',.45,.6)}
 // passage : marches de béton à giron incliné, rochers et herbes au pied du 2401, portillon vert en haut
 {const a=[3139.12,-1358.88],N=rep(a,[.176,-.984]),O_=outils(K,N),J=[[0,41.7],[.98,42.1],[1.9,42.52],[2.9,42.95],[3.9,43.36],[4.9,43.68],[5.9,44.0],[6.9,44.36],[7.9,44.75]];for(let i=0;i<8;i++){const[d,y]=J[i],[e,z]=J[i+1],w=2.86+d*.066,q=1400+y+.18,r=1400+z-.005;O_.b(d,e-d+.01,0,w,1400+y-.8,q,CIMENT,sc(lin('#a9a59b'),.92+.12*rn()),1400+z-.8,r);fin(()=>O_.b(d-.012,.03,.01,w-.01,q-.05,q+.004,CIMENT,'#b7b3a8'));for(let j=0;j<3;j++){const t=d+(e-d)*j/3;pas(N,t,(e-d)/3,0,w,q+(r-q)*(j+.5)/3)}neige(N,d+.05,e-d-.1,.1,w-.1,(q+r)/2+.02,.05)}
  for(let i=0;i<13;i++){const d=.35+i*.5+rn()*.2,w=2.86+d*.066,y=1400+J[Math.min(8,d|0)][1]+.1,s=.28+.3*rn();roche(K,N,d,d+s*1.4,w-.32+rn()*.12,w+.22,y-.4,y+.1+s*(i<4?1.3:.5),PIERRE,sc(lin('#8f8570'),.8+.4*rn()),.09,.06)}for(const[d,k]of[[.75,2.6],[1.5,2.7],[2.2,2.75],[3.4,2.85]])pots(N,d,.25,k,1400+J[Math.round(d)][1]+.3,[.22,.2,[.32,.5,.18]]);
  const y=1444.62;for(const k of[.06,1.32,2.62]){tube([N.V(7.0,y-.1,k),N.V(7.0,y+1.02,k)],.025,'#2f6a55',0,6)}for(const v of[.12,.98])tube([N.V(7.0,y+v,.06),N.V(7.0,y+v,2.62)],.015,'#2f6a55',0,5);fin(()=>{for(let k=.18;k<2.6;k+=.115)tube([N.V(7.0,y+.12,k),N.V(7.0,y+.98,k)],.007,'#2f6a55',0,4)});choc(N,[[7.0,0],[7.0,2.9]],y-.3,y+1)}
},
// ------------------------------------------------ recoin 2400/316 (mur de pierres sèches), jardin en terrasse à l'ouest du 2400, poteau en échelle
recoin(){graine(2401);
 {const a=[3117.5,-1360.86],M=rep(a,[.86,.95]),O=outils(K,M),L=M.L,g=u=>K.hAt(...M.at(u,.4)),t=u=>1443.32+.06*Math.sin(u*7);peau(M,{u0:0,u1:L,y0:1440.6,top:t,s:110,ech:1.3,ret:'#6d675b',dr:.4,dessin:P=>{P.bo(-1,1439,L+2,6,'#6f6a60');P.pierre([[-1,1439],[L+1,1439],[L+1,1445],[-1,1445]],0,1);P.use(0,L,1441,1443.4,'#4f4a40','#a9a292',1.4);for(let i=0;i<7;i++)P.tache(rn()*L,1441.2+rn()*1.8,.1,.08,'#6f7a3e',.5)}});
  O.b(-.1,L+.2,-.5,-.02,1443.1,1443.36,PIERRE,'#8f887a');O.b(0,L,-1.5,-.4,1442.6,1443.25,CIMENT,'#6f6552');for(let i=0;i<5;i++)pots(M,.05+rn()*.5,.4,-.5-rn()*.5,1443.3+rn()*.5,[.42,.4,[.42,.36,.24]]);
  O.b(-.35,L+.6,-.75,-.6,1445.35,1445.52,METAL,'#8a4b30');const v=i=>-.35+(L+.7)*i/8;for(let i=0;i<8;i++)Q(M.V(v(i)+.01,1447.0,.12),M.V(v(i+1)-.01,1447.0,.12),M.V(v(i+1)-.01,1447.35,-1.1),M.V(v(i)+.01,1447.35,-1.1),BOIS,O.va('#7d7264',.3)),Q(M.V(v(i)+.01,1446.97,.12),M.V(v(i)+.01,1447.32,-1.1),M.V(v(i+1)-.01,1447.32,-1.1),M.V(v(i+1)-.01,1446.97,.12),BOIS,O.va('#5b5043',.3));O.b(-.35,L+.7,.08,.16,1446.9,1447.05,BOIS,'#6d6152');tube([M.V(-.3,1447.15,.24),M.V(L+.3,1447.05,.24)],.06,'#d9d6cc',0,8);choc(M,[[0,0],[L,0]],1440.8,1443.4)}
 {const S=[[3098.2,-1369.75,1443.2],[3102.2,-1366.75,1443.12],[3103.6,-1366.32,1443.1],[3106.18,-1365.22,1443.21]],BO='#5b524b';for(let i=1;i<S.length;i++){const a=S[i-1],e=S[i],M=rep([a[0],a[1]],[e[0]-a[0],e[1]-a[1]]),O=outils(K,M),{b,va}=O,L=M.L,y=u=>a[2]+(e[2]-a[2])*u/L,g=u=>K.hAt(...M.at(u,.45));
   peau(M,{u0:0,u1:L,y0:Math.min(g(0),g(L))-.6,top:y,s:92,ech:.85,ret:'#a9a399',dr:.4,dessin:P=>{const z=1444;P.bo(-1,1439,L+2,6,'#aea79b');P.pierre([[-1,1439],[L+1,1439],[L+1,z],[-1,z]],0,1);P.use(0,L,1440.5,1443.3,'#7f7c75','#cbc7be',.8);for(let i=0;i<L*3;i++)P.tache(rn()*L,1441+rn()*2.2,.12+rn()*.2,.08+rn()*.14,['#7d8078','#a08a72','#8e9290'][i%3],.22);P.bo(-1,y(L/2)-.06,L+2,.2,'#8d8472',.6);for(let u=0;u<L;u+=.3)P.tache(u,g(u)+.12,.35,.3,'#575044',.35)}});
   b(-.02,L+.04,-.36,.03,y(0)-.07,y(0),CIMENT,'#b2ab9b',y(L)-.07,y(L));quad(M.V(0,y(0)-.02,-.35),M.V(L,y(L)-.02,-.35),M.V(L,y(L)-.02,-1.9),M.V(0,y(0)-.02,-1.9),17,[.085,.13,.045]);neige(M,0,L,-.34,.0,Math.max(y(0),y(L)),.07);choc(M,[[0,0],[L,0]],1440.6,y(0)+.95);
   const n=Math.max(1,Math.round(L/1.7));for(let j=0;j<=n;j++){const u=Math.min(L-.05,Math.max(.05,L*j/n));tube([M.V(u,y(u)-.1,-.2),M.V(u,y(u)+.98,-.2)],.028,'#6d4a35',0,7)}for(const v of[.2,.5,.8])for(let j=0;j<n;j++){const u=L*j/n;b(u-.06,L/n+.12,-.17-(j%2?.02:0),-.145-(j%2?.02:0),y(u)+v+rn()*.02,y(u)+v+.17,BOIS,va(BO,.35),y(u+L/n)+v+rn()*.02,y(u+L/n)+v+.17)}
   for(let u=.2;u<L-.3;u+=.55)pots(M,u,.3,-.55-rn()*.5,y(u)+.05+rn()*.25,[.5+.3*rn(),.45+.3*rn(),[.23+.1*rn(),.36+.1*rn(),.14]])}
  // grille de fer du 2400
  const M=rep([3106.2,-1365.2],[.76,1.16]),L=M.L,c='#262523';for(const v of[1441.62,1442.78])tube([M.V(0,v),M.V(L,v)],.018,c,0,5);for(const u of[0,L])tube([M.V(u,1441.0),M.V(u,1442.95)],.026,c,0,6);for(let u=.12;u<L-.05;u+=.12)tube([M.V(u,1441.5),M.V(u,1442.92)],.009,c,0,5);M.b(.02,.24,-.02,.03,1442.5,1442.64,ME,c);choc(M,[[0,0],[L,0]],1440.9,1443)}
 // poteau de béton ajouré et sa lampe
 {const M=rep([3095.72,-1367.05],[.8,.6]),y0=K.hAt(3095.72,-1367.05),y1=1448.3,H=y1-y0,w=t=>.17-.07*t,BE='#aaa597';for(const s of[-1,1]){const n=6;for(let i=0;i<n;i++){const t=i/n,e=(i+1)/n;Q(M.V(s*w(t)-.035,y0+H*t,.07),M.V(s*w(t)+.035,y0+H*t,.07),M.V(s*w(e)+.035,y0+H*e,.05),M.V(s*w(e)-.035,y0+H*e,.05),CIMENT,lin(BE));Q(M.V(s*w(t)+.035,y0+H*t,-.07),M.V(s*w(t)-.035,y0+H*t,-.07),M.V(s*w(e)-.035,y0+H*e,-.05),M.V(s*w(e)+.035,y0+H*e,-.05),CIMENT,lin(BE));for(const r of[-.035,.035])Q(...(r>0?[M.V(s*w(t)+r,y0+H*t,.07),M.V(s*w(t)+r,y0+H*t,-.07),M.V(s*w(e)+r,y0+H*e,-.05),M.V(s*w(e)+r,y0+H*e,.05)]:[M.V(s*w(t)+r,y0+H*t,-.07),M.V(s*w(t)+r,y0+H*t,.07),M.V(s*w(e)+r,y0+H*e,.05),M.V(s*w(e)+r,y0+H*e,-.05)]),CIMENT,lin(BE))}}
  for(let y=.35;y<H-.1;y+=.42){const t=y/H;M.b(-w(t),2*w(t),-.045,.045,y0+y,y0+y+.12,PT,BE)}M.b(-.14,.28,-.06,.06,y1-.1,y1,PT,BE);lampe(M,[[0,1447.45,0],[.2,1447.62,.25],[.4,1447.62,.5]]);choc(M,[[-.2,.1],[.2,.1],[.2,-.1],[-.2,-.1],[-.2,.1]],y0-.2,y0+2)}},
// ------------------------------------------------ 790 : crépi gris olive, encadrements crème, volets brun-rouge, soubassement de pierre
zk_790(){graine(790);const E='#8b8063',CR='#cbc1a8',VR='#96543d',R=(P,M,top,g)=>{enduit(P,M,top,g,E,'#6b6754','#a8a28a',.7);P.grain([[-1,1438],[M.L+1,1438],[M.L+1,1454],[-1,1454]],.85)};
 {const M=m(0),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2);
  const pt={u:1.52,w:.75,y:1441.1,h:2.27,d:.17,c:CR,fond:'#17120f'},v={u:3.49,w:.92,y:1441.8,h:1.55,d:.06,c:CR},f1={u:1.38,w:.86,y:1445.02,h:1.58,d:.165,c:CR,fond:'#17120f'},f2={u:3.47,w:.9,y:1445.06,h:1.62,d:.165,c:CR,fond:'#17120f'},gr={u:2.78,w:.4,y:1448.14,h:.46,d:.12,c:CR,fond:'#1b1512'},ho=[pt,v,f1,f2,gr];
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho,s:96,ret:E,dessin:P=>{R(P,M,top,g);
   // soubassement : pierres taillées à joints rosés, bandeau de ciment
   {const z=1441.62,q=P.bord([[-.4,1440],[L+.4,1440],[L+.4,z],[-.4,z]],.012);P.poly(q,'#8a7a6e');P.grain(q,.4);for(let y=1440.5,j=0;y<z-.05;y+=.224,j++)for(let u=-.3-(j%2)*.24,w;u<L+.2;u+=w+.028){w=.34+.2*rn();const h=.198,o=P.bord([[u,y],[u+w,y],[u+w,y+h],[u,y+h]],.014);P.poly(o.map(p=>[p[0]+.008,p[1]-.012]),'#4d4840',.55);P.poly(o,['#75736b','#83807a','#676660','#8b8478','#7a7268'][rn()*5|0]);P.tache(u+w*.4,y+h*.7,w*.4,h*.3,'#d9d3c5',.3);P.grain(o,.35)}P.bo(-1,z,L+2,.09,'#a99388');P.grain([[-1,z],[L+1,z],[L+1,z+.09],[-1,z+.09]],.2)}
   // encadrements crème : moulure à double filet à la porte
   const cd=(h,e,y0=0,k=CR)=>{const q=P.bord([[h.u-e,h.y-y0],[h.u+h.w+e,h.y-y0],[h.u+h.w+e,h.y+h.h+e],[h.u-e,h.y+h.h+e]],.006);P.poly(q.map(p=>[p[0]+.008,p[1]-.012]),'#4f4a3d',.5);P.poly(q,k);P.grain(q,.12)};cd(pt,.34,.3);for(const e of[.27,.2,.1]){const a=pt.u-e,z=pt.u+pt.w+e,t=pt.y+pt.h+e*.85;P.trait([[a,pt.y-.2],[a,t],[z,t],[z,pt.y-.2]],.016,'#a59a80',.8);P.trait([[a+.014,pt.y-.2],[a+.014,t-.014],[z-.014,t-.014],[z-.014,pt.y-.2]],.01,'#efe7d3',.8)}
   cd(v,.13,.08);cd(f1,.12,.1);cd(f2,.12,.1);cd(gr,.13,.13);for(const h of[f1,f2]){for(const s of[-1,1])P.tache(h.u+h.w/2+s*(h.w/2+.28),h.y+.1,.13,.11,'#b5ad99',.9);P.coul(h.u+h.w/2,h.y-.12,1.0,.8,'#b7a98e',.28);P.coul(h.u+h.w*.3,h.y-.12,.3,.7,'#a0764f',.25)}
   P.use(0,L,1443.6,1444.9,'#5f5c4b','#8d8873',.8)}});
  // porte à deux vantaux inégaux, imposte vitrée, bouton pâle
  {const k=-.1,c='#57432c',y=pt.y,w=pt.w/2;O.vitre(pt.u+.03,pt.w-.06,y+2.03,.2,k-.02,.4);b(pt.u,pt.w,k-.02,k+.025,y+1.93,y+2.02,BOIS,va(c,.1));for(let i=0;i<2;i++){const u=pt.u+i*w;b(u+.004,w-.008,k-.04,k-.014,y,y+1.93,BOIS,va(c,.08));for(const a of[u+.004,u+w-.074])b(a,.07,k-.014,k+.004,y,y+1.93,BOIS,va(c,.08));for(const[f,e]of[[0,.2],[.78,.1],[1.0,.07],[1.84,.08]])b(u+.074,w-.148,k-.014,k+.004,y+f,y+f+e,BOIS,va(c,.08))}for(const u of[pt.u-.02,pt.u+pt.w-.03])b(u,.05,k-.02,k+.02,y,y+pt.h,BOIS,va(c,.08));fin(()=>tube([M.V(pt.u+w+.06,y+.95,k),M.V(pt.u+w+.06,y+.95,k+.07)],.035,'#d9d7cf',0,8));seuil(M,pt,'#b0a99a')}
  ferme(O,v,VR,{k:.0,p:.2});b(v.u+v.w/2-.03,.06,.0,.016,v.y,v.y+v.h,BOIS,va(VR));fin(()=>{for(const s of[0,1])for(const y of[.13,.84])b(s?v.u+v.w-.03:v.u-.05,.08,.0,.02,v.y+v.h*y-.03,v.y+v.h*y+.03,METAL,'#3c2d26')});boite(M,.51,1442.1,'#cfd1ce',.4,.32,.17);
  // persiennes à projection : haut à lames, panneau du bas relevé à l'horizontale
  for(const h of[f1,f2]){fen(O,h,'#5a2f22',{v:2,sd:h===f1?.93:.96,ca:CR});const w=h.w/2,t=h.y+h.h-.02,q=h.y+h.h*.6,e=.44,C=()=>va('#6f3524',.14);
   for(let i=0;i<2;i++){const u=h.u+i*w+.008,z=w-.016;for(const a of[u,u+z-.042])b(a,.042,-.036,.0,h.y+.02,t,BOIS,C());for(const[a,d]of[[t-.05,t],[q-.025,q+.03],[h.y+.02,h.y+.075]])b(u+.042,z-.084,-.036,.0,a,d,BOIS,C());b(u+z/2-.011,.022,-.03,.003,q+.03,t-.05,BOIS,C());
    for(let y=q+.036;y<t-.07;y+=.036)Q(M.V(u+.042,y,-.003),M.V(u+z-.042,y,-.003),M.V(u+z-.042,y+.035,-.03),M.V(u+.042,y+.035,-.03),BOIS,C());
    for(const a of[u,u+z-.042])b(a,.042,.004,e,q-.045,q-.01,BOIS,C());b(u,z,e-.045,e,q-.045,q-.01,BOIS,C());for(let k=.03;k<e-.05;k+=.037)Q(M.V(u+.042,q-.042,k),M.V(u+z-.042,q-.042,k),M.V(u+z-.042,q-.014,k+.033),M.V(u+.042,q-.014,k+.033),BOIS,C())}
   fin(()=>{for(const u of[h.u+.03,h.u+h.w-.03])tube([M.V(u,q-.03,e-.03),M.V(u,q-.5,.0)],.005,'#3c2d26',0,4)})}
  fin(()=>{for(let i=0;i<3;i++)b(gr.u+.02,gr.w-.04,-.1,-.07,gr.y+.06+i*.15,gr.y+.14+i*.15,BOIS,'#8d8468')});
  // rives brun-rouge, dessous de toit, gouttières de zinc
  chevrons(M,O,'#43281f',.3,5);cable(M,[[.12,1449.0,.06],[.14,1446.0,.06],[.18,1443.9,.07],[.3,1443.5,.06]],.012);cable(M,[[.12,1448.4,.05],[-.2,1448.8,.3]],.012)}
 // côté est : ciment gris, bas grossier, fenêtre à volets, haute cheminée
 {const M=m(1),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),f={u:5.36,w:.62,y:1445.27,h:1.05,d:.165,c:'#cdbd98',fond:'#17120f'};
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[f],s:84,ret:'#8b8a83',dessin:P=>{enduit(P,M,top,g,'#8b8a83','#6b6a64','#a8a79e',1);P.grain([[-1,1438],[L+1,1438],[L+1,1454],[-1,1454]],.45);const l=[];for(let u=-.3;u<=L+.3;u+=.3)l.push([u,1443.35+.12*rn()]);const q=P.bord([[-.4,1437],[L+.4,1437],...l.reverse()],.03);P.poly(q,'#8d8d87');P.grain(q,1);P.use(0,L,1440,1443.4,'#5f5f5a','#b4b4ad',1.6);cadre(P,f,.1,'#cbb98f',1)}});
  fen(O,f,'#6e4a34',{v:1,sd:.86,ca:'#d1c19b'});ouvre(M,O,f,.36,'#8d4630',{p:.12});chevrons(M,O,'#5a4a3c',.42,.6);gout(M,.46);descente(M,L-.12,1444.2,top(L)-.05,ZINC,.07,.4);
  {const u=4.15,y=K.yR(...M.at(4.4,-.3))-.4;b(u,.48,-.55,-.07,y,1449.1,CREPI,'#c9bd9c');b(u-.05,.58,-.6,-.02,1449.1,1449.2,CIMENT,'#b9ae92');b(u+.06,.36,-.49,-.13,1449.2,1449.36,CREPI,'#c0b491');b(u-.02,.52,-.57,-.05,1449.36,1449.42,CIMENT,'#aaa189')}}},
// ------------------------------------------------ 791 : grange de pierre, grande porte à trois panneaux sous un vieux linteau, tôle ondulée claire
zk_791(){graine(791);const M=m(0),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.18),E='#918871',pt={u:1.6,w:1.68,y:1441.5,h:2.02,d:.13,c:'#b9b2a2',fond:'#17120f'};
 peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[pt],s:96,ech:1.4,ret:E,dessin:P=>{brut(P,M,top,g,{E,ap:0,cols:['#9d8a66','#8a8779','#a8956c','#7f7d74'],mo:'#9a917b',pl:.45});const q=P.bord([[1.42,1441.0],[3.44,1441.0],[3.44,1443.63],[1.42,1443.63]],.012);P.poly(q,'#b5aea0');P.grain(q,.35);P.use(1.42,3.44,1441,1443.63,'#8a8374','#d8d1c1',1);angle(P,0,1,g(0)-.2,1443.4,['#8f8a7c','#a39878','#7f7d74'],.34);angle(P,L,-1,g(L)-.2,1443.4,['#8f8a7c','#a39878','#7f7d74'],.34)}});
 {const w=pt.w/3;for(let i=0;i<3;i++){O.ais(pt.u+i*w+.006,w-.012,pt.y+.01,pt.h-.02,-.04,'#6f4a34',.14,.03)}fin(()=>{for(const[i,s]of[[0,1],[1,-1],[2,-1]])for(const f of[.15,.82])b(s>0?pt.u+i*w:pt.u+i*w+w*.3,w*.7,-.042,-.03,pt.y+pt.h*f-.022,pt.y+pt.h*f+.022,METAL,'#3b322c');b(pt.u+w*2-.02,.04,-.04,-.02,pt.y,pt.y+pt.h,BOIS,va('#5e3e2b'));b(pt.u+w*2+.08,.05,-.04,.0,pt.y+.95,pt.y+1.1,METAL,'#2b2724')})}
 roche(K,M,.9,3.99,-.06,.06,1443.64,1443.81,BOIS,lin('#7c7062'),.02,.012);roche(K,M,1.54,3.1,-.05,.4,1440.6,1441.2,PIERRE,lin('#7d776b'),.05,.03);roche(K,M,3.12,4.54,-.05,.42,1440.6,1441.17,PIERRE,lin('#746f63'),.05,.03);pas(M,1.54,3.0,0,.42,1441.2);roche(K,M,1.5,3.4,-.13,.05,1441.0,1441.505,CIMENT,lin('#8f897c'),.02,.012);
 boite(M,.04,1443.0,'#c9a93a',.17,.22,.09);{const z=u=>top(u)-.02;tube([M.V(.12,1443.25,.05),M.V(.12,z(.12)-.12,.05),M.V(.3,z(.3)-.04,.06)],.02,'#9da2a2',0,6);tube([M.V(.28,1441.2,.05),M.V(.28,z(.28)-.12,.05)],.025,'#8f9495',0,6)};boite(M,1.02,1442.95,'#77736a',.13,.16,.03);
 // liteaux brun-rouge et bout de panne à l'ouest, tôle ondulée en débord
 fin(()=>{const y=(u,k)=>K.yR(...M.at(u,k));for(const s of[0,1])for(let i=0;i<7;i++){const u=s?L-.1-i*.36:.1+i*.36;if(u<0||u>L)continue;b(u-.035,.07,0,.42,y(u,.2)-.12,y(u,.2)-.04,BOIS,va('#7a3f2e'))}});b(L-.35,.16,-.1,.4,K.yR(...M.at(L-.3,.1))-.42,K.yR(...M.at(L-.3,.1))-.26,BOIS,'#6d5a46')},
// ------------------------------------------------ 793 : grange de bois, pièces équarries croisées aux angles, porte orangée à carreaux martelés
zk_793(){graine(793);const BO='#bfae93',tj=[];
 const M=m(0),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.16),y0=Math.min(g(0),g(L))-.1,pt={u:2.05,w:1.33,y:1441.2,h:1.9};
 // pièces de bois du pignon : chacune un peu différente ; coupées par la porte et par le rampant
 const rang=(M,u0,u1,yb,h,k,no,cl=1)=>{const b=(M.b),y1=yb+h-.012;const seg=no&&yb<no.y+no.h&&y1>no.y?[[u0,no.u],[no.u+no.w,u1]]:[[u0,u1]];for(const[a,e]of seg){if(e-a<.05)continue;const c=sc(lin(BO),.78+.4*rn()),d=.012*(rn()-.5);roche(K,M,a,e,-.12,k+d,yb+.006,y1,BOIS,c,.028,.012)}};
 const v0=PAS_.v;PAS_.v=.7;let y=y0;const H=()=>.235+.06*rn();
 while(1){const h=H();let a=-1,e=-1;for(let u=0;u<=L+.001;u+=.05)if(top(Math.min(L,u))>y+h){if(a<0)a=u;e=u}if(a<0||e-a<.35)break;const pl=a<.03&&e>L-.03;rang(M,pl?-.24:a,pl?L+.24:Math.min(L,e),y,h,.05,pt);tj.push([y,h,pl]);y+=h}
 // bouts des pièces des longs pans, en croix aux angles ; longs pans
 for(const[s,S]of[[0,m(3)],[1,m(1)]]){for(let j=0;j<tj.length;j++){const[yb,h,pl]=tj[j];if(!pl)break;const z=yb+h*.5,u=s?L-.2:.0;roche(K,M,u,u+.2,-.1,.27+.05*rn(),z-h*.46,z+h*.46,BOIS,sc(lin('#9b8e7c'),.75+.4*rn()),.03,.015);const N=S,n=2;for(let i=0;i<n;i++)roche(K,N,N.L*i/n+.01,N.L*(i+1)/n-.01,-.12,.05+.012*rn(),yb+.006+(i?.01:0),yb+h-.006,BOIS,sc(lin(BO),.72+.4*rn()),.028,.012)}}
 PAS_.v=v0;
 b(0,L,-.3,-.05,y0,1442.9,BOIS,'#2a2119');
 // poteaux et linteau de la porte
 for(const u of[pt.u,pt.u+pt.w-.19])roche(K,M,u,u+.19,-.12,.1,1441.0,1443.09,BOIS,lin('#8d7f6d'),.02,.012);roche(K,M,1.94,3.42,-.1,.14,1443.08,1443.22,BOIS,lin('#7f7568'),.02,.012);
 {const u=2.27,w=.89,y=1441.22,c='#b0561f',k=-.02,C=()=>va(c,.1);b(u,w,k-.03,k-.012,y,1442.1,BOIS,C());fin(()=>{for(let i=1;i<9;i++)b(u+.1+i*(w-.2)/9,.008,k-.012,k-.006,y+.12,1442.03,BOIS,va('#6d3412'))});for(const a of[u,u+w-.1,u+w/2-.03])b(a,a===u+w/2-.03?.06:.1,k-.012,k+.01,a===u+w/2-.03?1442.1:y,1443.05,BOIS,C());for(const v of[y,1442.02,1442.5,1442.95])b(u+.1,w-.2,k-.012,k+.01,v,v+(v===y?.14:.09),BOIS,C());for(let i=0;i<2;i++)for(const v of[1442.11,1442.59])b(u+.1+i*(w/2-.07),w/2-.13,k-.02,k-.012,v,v+.38,CREPI,'#b9b7a8');fin(()=>tube([M.V(u+.06,1442.05,k),M.V(u+.06,1442.05,k+.05),M.V(u+.15,1442.05,k+.05)],.01,'#8f8a7c',0,5));roche(K,M,1.95,3.5,-.12,.2,1440.7,1441.2,PIERRE,lin('#8d8779'),.03,.02)}
 // coffret, bouts de pannes, gros chevrons orangés, billot de bois
 boite(M,.78,1442.28,'#8a5a33',.2,.27,.12);O.vitre(.81,.14,1442.36,.14,.125,.4);for(const[u,z]of[[.54,1442.61],[.87,1443.26],[1.13,1443.57],[1.41,1443.79],[1.65,1444.1],[2.24,1444.62],[3.27,1444.25],[3.56,1444.09],[4.03,1443.5],[4.43,1443.17]]){const r=.08+.035*rn();if(z+r>top(u)+.04)continue;rond(M,u,z,-.02,.3+.16*rn(),r)}
 {let i=0,mx=0,um=0;for(let u=0;u<=L;u+=.05)if(top(u)>mx){mx=top(u);um=u}for(const[a,e]of[[-.25,um],[um,L+.25]])for(const k of[.06,.2]){const ya=K.yR(...M.at(Math.max(-.2,a),k))-.2,ye=K.yR(...M.at(Math.min(L+.2,e),k))-.2;b(a,e-a,k,k+.07,ya-.14,ya,BOIS,va('#a45a2a'),ye-.14,ye)}}
 roche(K,M,L+.1,L+.5,.35,.75,g(L)-.2,g(L)+.42,BOIS,lin('#8d7b62'),.06,.02);tube([M.V(-.05,1443.0,.3),M.V(-.12,1441.3,.12)],.03,'#cfcabc',0,6)},
// ------------------------------------------------ 2312 : grange enduite d'ocre, toit de bardeaux fendus gris argent, petite porte grise
zk_2312(){graine(2312);const M=m(0),O=outils(K,M),{b,va}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#93805b',pt={u:2.59,w:1.13,y:1441.12,h:1.64,d:.16,c:'#a89a7a',fond:'#1a1511'};
 peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[pt],s:92,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#7d6b48','#c9b58a',1.6);P.grain([[-1,1439],[L+1,1439],[L+1,1448],[-1,1448]],.85);
  // pierres qui affleurent sous l'enduit usé
  for(let i=0;i<16;i++){const u=rn()*L,y=1441.2+rn()*3.4,a=.2+.35*rn();if(y>top(u)-.35||u>2.2&&u<4.5&&y<1443.2)continue;const q=P.bord([...Array(9)].map((_,j)=>{const t=j/9*6.283,e=a*(.6+.5*rn());return[u+Math.cos(t)*e,y+Math.sin(t)*e*.6]}),.07);P.pierre(q,0,.45+.35*rn())}for(let i=0;i<7;i++){const u=rn()*L,y=1441.4+rn()*2.6;if(y>top(u)-.3||u>2.2&&u<4.5&&y<1443.2)continue;const a=.15+rn()*.3;P.chute([[u-a,y-a*.5],[u+a*.8,y-a*.6],[u+a,y+a*.4],[u-a*.4,y+a*.6]],'#8d7f62',.07)}
  {const q=P.bord([[2.42,1441.0],[4.27,1441.0],[4.27,1442.84],[2.42,1442.84]],.03);P.poly(q,'#9c8c69',.85);P.grain(q,.3)}
  // trois gros blocs au coin nord-est
  for(const[y,h,w]of[[1441.0,.5,.95],[1441.55,.42,.8],[1442.0,.5,.7]]){const q=P.bord([[-.3,y],[w,y+.03],[w*.95,y+h-.03],[-.3,y+h-.03]],.03);P.poly(q.map(p=>[p[0]+.012,p[1]-.02]),'#4f4635',.6);P.poly(q,['#8f8369','#82775f','#998b6e'][rn()*3|0]);P.use(0,w,y,y+h,'#6f654f','#cdbf9f',2);P.grain(q,.5)}P.fend(.9,1444.0,1.4,-1.1,.008)}});
 // porte : planches grises verticales entre des traverses larges, linteau de bois, tableau ouest profond
 planches(M,O,pt,'#8d8a82',{k:-.12,n:6,tr:[.08,.36,.62,.92],ct:'#97948b',clous:0});for(const u of[pt.u-.13,pt.u+pt.w])b(u,.13,-.12,.02,1441.0,1442.78,BOIS,va('#80766a'));roche(K,M,1.98,4.58,-.08,.06,1442.8,1443.0,BOIS,lin('#7a7063'),.02,.014);roche(K,M,2.4,3.95,-.14,.14,1440.7,1441.13,PIERRE,lin('#8f887a'),.03,.02);
 // bouts de pannes
 for(const[u,z]of[[2.03,1444.2],[.52,1442.9],[4.86,1444.1],[6.16,1442.96],[3.35,1445.1]]){if(z+.1>top(u)+.05)continue;rond(M,u,z,-.05,.3+.08*rn(),.1+.02*rn(),'#6f6353')}
 // bardeaux fendus : huit rangs par pan, planche par planche
 {const N=m(0),F=(()=>{let u=0,z=0;for(let v=-.6;v<=L+1.6;v+=.05){const y=K.yR(...N.at(v,-.5));if(y>z){z=y;u=v}}return u})(),D0=.27,D1=-(m(1).L)-.3;
  const plan=(u0,u1)=>{const y=(u,k)=>K.yR(...N.at(u,k)),r=8,s=Math.sign(u1-u0),W=Math.abs(u1-u0);for(let j=0;j<r;j++){const a=u0+s*W*j/r,e=u0+s*W*Math.min(1,(j+1)/r+.045);for(let k=D0;k>D1;){const w=.085+.085*rn(),z=Math.max(D1,k-w),kk=(k+z)/2,l=e+s*(rn()-.35)*.09,ya=y(a,kk),ye=y(e-s*.06,kk);if(!(ya>1430&&ye>1430)){k=z;continue}const pe=(ye-ya)/Math.abs(e-s*.06-a)*Math.abs(l-a)+ya,c=sc(lin(rn()<.14?'#7f7869':'#a59d8c'),.80+.34*rn()),h0=.035+.010*rn(),h1=.072+.016*rn(),p=[N.V(a,ya+h0,k-.003),N.V(l,pe+h1,k-.003),N.V(l,pe+h1,z+.003),N.V(a,ya+h0,z+.003)];
     Q(...(s>0?p:[p[1],p[0],p[3],p[2]]),BOIS,c);const f=[N.V(l,pe+h1-.045,k-.006),N.V(l,pe+h1-.045,z+.006),N.V(l,pe+h1,z+.006),N.V(l,pe+h1,k-.006)];Q(...(s>0?f:[f[1],f[0],f[3],f[2]]),BOIS,sc(c,.6));if(k===D0)Q(...(s>0?[N.V(a,ya,k),N.V(l,pe,k),N.V(l,pe+h1,k),N.V(a,ya+h0,k)]:[N.V(l,pe,k),N.V(a,ya,k),N.V(a,ya+h0,k),N.V(l,pe+h1,k)]),BOIS,sc(c,.7));k=z}}};
  plan(F,-.08);plan(F,L+1.19)}
 chevrons(M,O,'#5d5143',.32,.9)}
}};
