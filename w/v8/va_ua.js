// Valberg, secteur centre : 2214 (loges en zigzag, pans de pierre, bandeau de planches), 731 (La Ruche : balcons, poteaux, arcades), 730 (façade nord : conduits, garde-corps),
// 1051 (pignon ouest : loges du renfoncement), 689 (percements des pignons est de la chapelle), 1047 (garages de pierre).
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser et la vue aérienne pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={ua_panneau:[0,0,700,102],ua_marm:[704,0,300,62]},H=104;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';const t=(s,x,y,p,c,w)=>{g.font=p;g.fillStyle=c;g.fillText(s,x,Y+y,w)},F='Arial,sans-serif';
 // 731 : panneau beige du rez-de-chaussée ; l'enseigne manuscrite, illisible sur les photos, n'est pas reproduite
 g.fillStyle='#b9a27a';g.fillRect(0,Y,700,102);g.fillStyle='rgba(60,40,20,.35)';g.fillRect(0,Y,700,3);g.fillRect(0,Y+98,700,4);t('GLACIER',122,80,'700 20px '+F,'#2a221c',110);t('CRÊPERIE',364,80,'700 20px '+F,'#2a221c',120);t('RESTAURANT',612,80,'700 20px '+F,'#2a221c',140);
 g.strokeStyle='#2a221c';g.lineWidth=3;g.lineJoin='round';g.beginPath();[[396,58],[424,46],[440,52],[474,30],[486,36],[506,16],[528,40],[546,28],[572,48],[604,62]].forEach(([x,y],i)=>i?g.lineTo(x,Y+y):g.moveTo(x,Y+y));g.stroke();
 g.fillStyle='#e8dfc8';g.fillRect(704,Y,300,62);g.strokeStyle='#5a3a26';g.lineWidth=5;g.strokeRect(707,Y+3,294,56);t('LES MARMOTTES',854,32,'700 32px Georgia,serif','#4a2c1e',272);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 // repère entre deux points, de gauche à droite pour qui regarde
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,typeof c==='string'?H(c):c),
  sous=(M,u,w,k0,k1,y,c,y2=y)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y2,k1),M.V(u,y2,k1),CIMENT,lin(c)),
  joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))},// s>0 : regarde vers u décroissant
  dessus=(M,u,w,k0,k1,y,l,c)=>quad(M.V(u,y,k1),M.V(u+w,y,k1),M.V(u+w,y,k0),M.V(u,y,k0),l,H(c)),
  dalle=(M,O,u,w,k0,k1,y,e,c)=>{O.b(u,w,k0,k1,y-e,y,CIMENT,c);pas(M,u,w,k0,k1,y);neige(M,u+.05,w-.1,k0+.05,k1-.05,y,.05)};
 const barres=(M,O,u,w,k,y,h,c,p=.13,r=.3,l=BOIS)=>{O.b(u,w,k-.05,k+.01,y+h-.06,y+h,l,O.va(c,.1));O.b(u,w,k-.04,k,y+.06,y+.12,l,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round(w/p));for(let i=0;i<n;i++){const a=u+w*(i+.5)/n-w/n*r/2;Q(M.V(a,y+.1,k-.01),M.V(a+w/n*r,y+.1,k-.01),M.V(a+w/n*r,y+h-.04,k-.01),M.V(a,y+h-.04,k-.01),l,O.va(c,.2))}})},
  barJ=(M,O,u,k0,k1,y,h,c,p=.13,r=.3,l=BOIS)=>{O.b(u-.03,.06,k0,k1,y+h-.06,y+h,l,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round((k1-k0)/p));for(let i=0;i<n;i++){const a=k0+(k1-k0)*(i+.5)/n,e=(k1-k0)/n*r/2;Q(M.V(u,y+.08,a-e),M.V(u,y+.08,a+e),M.V(u,y+h-.04,a+e),M.V(u,y+h-.04,a-e),l,O.va(c,.2))}})};
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,t=o.t??.06;O.b(u,w,k-.02,k,y,y+h,METAL,o.fond??'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??.3);O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 const bard=(M,a,b,y0,y1,k,c,p=.3)=>{const n=Math.max(1,Math.round((b-a)/p)),f=typeof y1==='function'?y1:()=>y1,g=typeof y0==='function'?y0:()=>y0;for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,q=[g(u),g(v),f(v),f(u)];if(q[2]-q[1]<.02&&q[3]-q[0]<.02)continue;q[2]=Math.max(q[2],q[1]);q[3]=Math.max(q[3],q[0]);Q(M.V(u,q[0],k),M.V(v,q[1],k),M.V(v,q[2],k),M.V(u,q[3],k),BOIS,sc(lin(c),.86+.28*rn()))}};
 // repère avancé de d par rapport à un mur en retrait
 const av=(M,d)=>({L:M.L,o:M.o,D:M.D,at:(u,k=0)=>M.at(u,k+d),V:(u,y,k=0)=>M.V(u,y,k+d),b:(u,w,k0,k1,...r)=>M.b(u,w,k0+d,k1+d,...r)});
 // grille de fer devant une fenêtre
 const grille=(O,u,w,y,h,c='#d6d2c8',k=.12,p=.13)=>fin(()=>{const n=Math.max(2,Math.round(w/p));for(let i=0;i<=n;i++)O.b(u+(w-.016)*i/n,.016,k-.016,k,y-.04,y+h+.04,METAL,c);for(const v of[y+.04,y+h-.06])O.b(u,w,k-.02,k+.004,v,v+.022,METAL,c);for(const x of[u,u+w-.016])for(const v of[y+.04,y+h-.06])O.b(x,.016,0,k,v,v+.016,METAL,c)});
 return{
 // ------------------------------------------------ 2214 : loges triangulaires entre des voiles blancs en zigzag, garde-corps continus, bandeau de planches brun rouge, pans de pierre
 ua_2214(){graine(2214);const G=repere([-1604.9,-1555.67],[-1611.75,-1562.8]),O=outils(K,G),L=G.L,CR='#e9e4d8',BR='#85503f',BD='#8f5a42',DK='#5f4537',PI='#857c6c',g=1674.1,TO=1683.84,FL=[1678.65,1681.4];
  const Z=[[.3,-.35],[2.8,-2.1],[4.7,-.02],[7.9,-2.2],[9.75,-.02]],W=[];for(let i=1;i<5;i++)W.push(repere(G.at(...Z[i-1]),G.at(...Z[i])));const o=W.map(w=>outils(K,w));
  for(const w of W)face(w,0,w.L,g-.4,TO,0,0,CR);face(G,-.05,.35,g-.4,TO,-.35,0,CR);joue(G,9.75,-2.7,-.02,g-.4,TO,-1,0,CR);sous(G,-.05,L+.05,-2.68,.0,TO,CR);
  // un bord de balcon : bandeau brun, liseré crème, panneaux gris translucides entre poteaux de métal, main courante
  const bord=(M,P,a,b,y,n)=>{const l=b-a;P.b(a,l,-.05,.05,y-.42,y-.26,CIMENT,CR);P.b(a,l,-.05,.08,y-.26,y+.06,BOIS,P.va(BD,.1));P.b(a,l,-.02,.06,y+.96,y+1.03,BOIS,DK);for(let i=0;i<=n;i++)P.b(a+(l-.05)*i/n,.05,-.01,.04,y+.06,y+.96,METAL,'#84796f');
   for(let i=0;i<n;i++){const u=a+(l-.05)*i/n+.07,w=(l-.05)/n-.09,c=sc(lin('#939a98'),.9+.2*rn());Q(M.V(u,y+.14,.02),M.V(u+w,y+.14,.02),M.V(u+w,y+.9,.02),M.V(u,y+.9,.02),METAL,c);Q(M.V(u+w,y+.14,.012),M.V(u,y+.14,.012),M.V(u,y+.9,.012),M.V(u+w,y+.9,.012),METAL,c)}neige(M,a+.05,l-.1,-.02,.06,y+1.03,.04)};
  for(const y of FL){O.b(0,L,-2.6,-.04,y-.2,y,CIMENT,'#d3ccbd');bord(G,O,0,L,y,5)}
  // portes-fenêtres des logis et leurs coffres
  const volet=(B,t,w,y0,y1)=>{B.b(t,w,0,.05,y0,y1,METAL,'#e2dccf');fin(()=>{for(let v=.12;v<y1-y0-.05;v+=.11)B.b(t+.03,w-.06,.05,.056,y0+v,y0+v+.014,METAL,'#b9b2a4')});B.b(t-.05,w+.1,0,.16,y1,y1+.22,METAL,'#e7e2d6')};
  FL.forEach((y,e)=>{for(const[i,t,w]of[[0,.7,1.5],[2,1.5,1.6]]){const B=o[i];if(e===0&&i===2)volet(B,t,w,y+.03,y+2.1);else{baie(B,t,w,y+.03,2.1,'#e4e0d6',{n:2,sd:.25+.5*rn()});if(e===0)B.b(t-.05,w+.1,0,.16,y+2.1,y+2.34,METAL,'#e7e2d6')}}});
  // rez-de-chaussée : vitrine et comptoir de planches, porte, perron, fenêtre grillagée, descente d'eau
  baie(o[0],.04,1.5,1676.6,1.42,'#5a3a2c',{n:1,sd:.03});O.b(0,1.95,-1.4,-.08,g-.3,1675.45,PIERRE,'#7d766a');bard(G,0,2,1675.4,1676.35,-.03,'#75492f',.13);O.b(0,2.04,-.42,.0,1676.33,1676.4,BOIS,'#5a3828');joue(G,2,-1.7,-.03,g-.3,1676.35,-1,2,'#6a4632');
  o[0].b(1.8,.98,0,.05,1675.42,1677.5,BOIS,'#5e2d21');o[0].volet(1.86,.86,1675.45,1.98,.08,'#7c3a2a',{p:.13,bar:0});
  O.b(2.02,2.4,-2.1,-1.1,g-.4,1675.42,CIMENT,'#a7a297');pas(G,2.02,2.3,-2.1,-1.1,1675.42);for(let i=0;i<4;i++){const y=1675.42-.255*(i+1),k=-1.1+i*.36;O.b(2.02,2.4,k,k+.36,g-.4,y,CIMENT,O.va('#a7a297',.12));pas(G,2.02,2.4,k,k+.36,y);neige(G,2.05,2.3,k+.02,k+.34,y,.03)}
  baie(o[2],.2,3,1676.3,1.7,'#5d4a3e',{n:3,sd:.3});grille(o[2],.18,3.04,1676.28,1.74,'#a39d92',.2,.12);tube([G.V(9.72,TO,.13),G.V(9.72,g,.13)],.045,'#e2ddd1',0,7);
  // angle est : loge ouverte autour d'un poteau, balcons, volets roulants du rez-de-chaussée, murette de pierre
  const E=repere([-1597.2,-1535.6],[-1596.1,-1543.5]),e=outils(K,E),S=repere([-1614.5,-1538.2],[-1597.2,-1535.6]),s=outils(K,S),a=S.L-5;
  for(const y of FL){e.b(.02,E.L-.02,-1.05,-.04,y-.2,y,CIMENT,'#d3ccbd');s.b(a,4.98,-2.72,-.04,y-.2,y,CIMENT,'#d3ccbd');bord(E,e,0,E.L,y,4);bord(S,s,a,S.L,y,3)}sous(E,0,E.L,-1.05,0,TO,CR);sous(S,a,5,-2.72,0,TO,CR);
  e.b(.82,.46,-1.05,-.6,g-.3,TO,CREPI,CR);{const C=m(7),c=outils(K,C),x=C.L;for(const y of FL)baie(c,x-1.65,1.45,y+.03,2.1,'#6a5142',{n:2,sd:.3+.4*rn()});volet(c,.95,1.85,g+.35,1677.75);volet(c,3.1,Math.max(.6,x-3.25),g+.35,1677.75)}
  e.b(1.5,2.5,-.6,-.15,g-.4,1677,PIERRE,'#6f675a');neige(E,1.5,2.5,-.58,-.17,1677,.1);X.choc(E,[[1.5,-.1],[4,-.1],[4,-.6],[1.5,-.6],[1.5,-.1]],g-.4,1677);
  // bandeau de planches verticales au bord du toit ; la pierre, elle, monte jusqu'en haut
  const ba=(M,x,y,k)=>{const P=outils(K,M);P.b(x,y-x,k-.1,k,1683.74,1684.44,BOIS,'#6b3f32');bard(M,x,y,1683.75,1684.44,k+.006,BR,.17)},pi=(M,x,y,k)=>{M.b(x,y-x,k-.16,k,g-.4,1684.46,PIERRE,PI);M.b(x-.02,y-x+.04,k-.2,k+.03,1684.46,1684.5,METAL,'#5c5750')};
  ba(G,-.03,L+.05,.05);ba(E,-.05,E.L,.05);ba(S,0,S.L+.05,.05);{const A=m(3),B=m(4),D=m(2),F=m(5),J=m(6);ba(A,-.03,A.L+.02,.14);ba(B,.8,B.L,.14);pi(D,-.06,D.L+.02,.1);pi(F,-.06,F.L+.06,.1);pi(J,-.02,J.L+.02,.1);pi(B,-.06,.8,.13);
   // fenêtres basses grillagées de l'angle rentrant, coffre blanc maçonné dans l'angle
   const p=outils(K,A),q=outils(K,B);for(const[P,r]of[[p,[[.3,1679.55,1.45,.95],[.28,1676.25,1.5,1.15]]],[q,[[3.9,1679.6,.75,1],[3.7,1676.3,.65,1.2]]]])for(const[u,y,w,h]of r)grille(P,u-.03,w+.06,y-.02,h+.04,'#b9b4a8',.1,.13);
   p.b(0,A.L,0,.65,g-.4,1676,CREPI,CR);p.b(.75,.8,.65,.67,1674.7,1675.8,METAL,'#d9d4c8');neige(A,0,A.L,.02,.63,1676,.08);X.choc(A,[[0,.65],[A.L,.65]],g-.4,1676);
   // lampes en applique, à disque noir
   for(const[N,u,y]of[[D,.55,1679.15],[G,9.86,1679.05]]){tube([N.V(u,y-.35,.1),N.V(u,y-.05,.3),N.V(u,y+.05,.75)],.028,'#8d8f8e',0,6);tube([N.V(u,y+.04,.82),N.V(u,y+.1,.82)],.3,'#25231f',0,14);tube([N.V(u,y-.08,.82),N.V(u,y+.05,.82)],.1,'#e8e4d6',0,8)}}},
 // ------------------------------------------------ 731, La Ruche : arcades de pierre, bandeau crème, loges, balcons entre poteaux bruns, rive de planches
 ua_731(){graine(731);const BR='#40291f',CR='#dfd4bb',DL='#d6cab0',N=m(0),E=m(1);
  for(const[M,j]of[[N,0],[E,1]]){const O=outils(K,M),L=M.L,B=j?[[3.7,3.25],[10.95,3.3]]:[[3.9,3.3],[11.25,3.25]],P=j?[3.42,7.05,10.67,14.37]:[3.62,7.3,10.97,14.6];
   O.b(-.08,L+.16,0,.1,1679.33,1679.5,CIMENT,CR);O.b(-.05,L+.1,0,.05,1679.24,1679.33,CIMENT,'#cfc4aa');neige(M,0,L,0,.1,1679.5,.03);
   B.forEach(([u,w],q)=>{barres(M,O,u,w,-.03,1679.5,.55,BR,.105,.62);
    for(const y of[1681.6,1684.25]){O.b(u-.18,w+.36,-.02,.72,y-.17,y,CIMENT,DL);sous(M,u-.18,w+.36,0,.72,y-.175,'#cbbfa4');neige(M,u-.1,w+.2,.04,.66,y,.05);barres(M,O,u-.18,w+.36,.72,y,1,BR,.105,.62);for(const x of[u-.16,u+w+.16])barJ(M,O,x,0,.68,y,1,BR,.105,.6)}
    // cloison crème et porte-fenêtre au fond
    [1679.5,1681.6,1684.25].forEach((y,e)=>{const h=e?2.4:1.9,x=q?u+1.85:u+w*.5-.06;if(q||!j)O.b(x,.12,-1.08,-.02,y,y+h,CREPI,CR);baie(O,q?u+.35:u+w-1.62,1.3,y+.03,Math.min(2.05,h-.05),'#4a3228',{k:-1.05,n:2,sd:.2+.6*rn()});if(q)O.b(x+.2,.85,-1.08,-1.03,y+.03,y+Math.min(2.05,h-.05),BOIS,O.va('#4a2f26',.15))})});
   // poteaux, chapeaux en T, liens vers le mur ; poteaux pendants aux extrémités
   const po=(p,y0)=>{O.b(p-.1,.2,.62,.84,y0,1686.32,BOIS,O.va(BR,.14));O.b(p-.42,.84,.6,.86,1686.3,1686.52,BOIS,BR);O.b(p-.09,.18,.0,.62,1686.3,1686.5,BOIS,BR);for(const y of[1681.2,1683.85])if(y>y0)O.b(p-.09,.18,0,.66,y,y+.22,BOIS,O.va(BR,.14))};
   for(const p of P)po(p,1680.95);po(.32,1683.6);po(L-.32,1683.6);
   // appuis crème des fenêtres
   for(const u of j?[1,8.55,15.55]:[1.15,8.35,15.9])for(const y of[1679.8,1682.5,1685.15])O.b(u-.08,1.41,0,.09,y-.09,y,CIMENT,CR);
   // rive de planches au bord du toit
   const A=av(M,j?1.4:1.35);O.b(j?-.05:-1.4,L+(j?1.45:1.45),(j?1.4:1.35)-.08,(j?1.4:1.35)+.02,1686.76,1687.36,BOIS,'#463830');bard(A,j?-.05:-1.42,j?L+1.37:L+.05,1686.76,1687.36,.03,'#6a5647',.17)}
  // enseignes ; pan est : garage, passage, entrée et vitrines
  {const O=outils(K,N);ens(N,4.3,2.75,1678.44,1679.18,.06,'wc_ruche');O.b(12.05,5.5,0,.07,1678.36,1679.16,BOIS,'#a58f68');ens(N,12.05,5.5,1678.36,1679.16,.078,'ua_panneau')}
  {const O=outils(K,E),a=repere(E.at(17.66,.12),E.at(17.66,1.12)),b=repere(E.at(17.6,1.12),E.at(17.6,.12)),y=1678.25;O.b(17.6,.06,0,1.2,y+.9,y+.96,METAL,'#26211f');ens(a,0,1,y,y+.87,0,'wc_rond');ens(b,0,1,y,y+.87,0,'wc_rond')}
  // marches de terre cuite devant les deux vitrines du nord-est
  {const O=outils(K,E),y=1675.38;for(const[u,w]of[[11.35,2.55],[14.9,2.5]]){const g=sol(E,u+w/2,.8),n=Math.max(1,Math.round((y-g)/.22));for(let i=0;i<n;i++){const k=.1+.38*(i+1),t=y-(y-g)/n*i;O.b(u-.2,w+.4,0,k,g-.4,t,CIMENT,O.va('#a56a45',.12));pas(E,u-.2,w+.4,0,k,t);neige(E,u-.15,w+.3,Math.max(.02,k-.36),k-.03,t,.03)}}}},
 // ------------------------------------------------ 730, façade nord : cage d'escalier surélevée, avant-toit, conduits d'inox, grilles, auvent, soubassement (après vs_authentique)
 ua_730(){graine(73002);const M=m(2),O=outils(K,M),V=M.V,L=M.L,N=m(1),P=outils(K,N),IN='#aeb3b4',MU='#ddd5c6',t=u=>toitY(M,Math.min(L-.1,u),-.1),g=1674.4,h=1690.2,a=21.1;
  // cage d'escalier : 90 cm plus haute que le toit (laser), fenêtre à mi-étage
  O.b(a,L-a+.05,-4.6,.075,1688.1,h,CREPI,MU);P.b(-.03,2.33,-4.2,.075,1688.1,h,CREPI,MU);O.b(a-.06,L-a+.14,-4.7,.12,h,h+.08,METAL,'#8f8b84');P.b(-.06,2.42,-4.3,.12,h,h+.08,METAL,'#8f8b84');neige(M,a,L-a,-4.6,.05,h+.08,.2);neige(N,0,2.3,-4.2,.05,h+.08,.2);baie(O,23.2,.65,1688.52,1,'#6a5142',{k:.09,sd:.3});
  // avant-toit mince de la façade, tête de mur claire à l'ouest
  {const y0=t(.1),y1=t(a),k=.32,C=lin('#a0968a');Q(V(-.3,y0-.36,k),V(a,y1-.36,k),V(a,y1+.03,k),V(-.3,y0+.03,k),BOIS,C);Q(V(-.3,y0+.03,k),V(a,y1+.03,k),V(a,y1+.03,-.05),V(-.3,y0+.03,-.05),METAL,lin('#a9a397'));Q(V(-.3,y0-.36,-.02),V(a,y1-.36,-.02),V(a,y1-.36,k),V(-.3,y0-.36,k),CREPI,lin('#cfc6b6'));for(let i=0;i<7;i++)neige(M,i*3,3,-.02,.3,t(i*3+1.5)+.03,.1);
   const w=u=>toitY(N,u,-.1),b=N.L-.02,H_=lin(MU);Q(N.V(2.3,w(2.3)-.45,.075),N.V(b,w(b)-.45,.075),N.V(b,w(b)+.06,.075),N.V(2.3,w(2.3)+.06,.075),CREPI,H_);Q(N.V(2.3,w(2.3)+.06,.07),N.V(b,w(b)+.06,.07),N.V(b,w(b)+.06,-.05),N.V(2.3,w(2.3)+.06,-.05),METAL,lin('#a9a397'))}
  const conduit=(P,r)=>{tube(P,r,IN,0,10);fin(()=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);for(let s=.6;s<l;s+=1.05){const f=s/l,h=Math.min(1,f+.04/l),q=e=>[0,1,2].map(j=>a[j]+(b[j]-a[j])*e);tube([q(f),q(h)],r*1.07,'#8f9495',0,10)}}})};
  conduit([V(3.1,g,.27),V(3.1,t(3.1)-.12,.27)],.23);conduit([V(12,t(12)-.12,.24),V(12,1681.7,.24),V(12.2,1681.3,.24),V(13.95,1680.12,.24),V(15.2,1680.04,.24)],.19);conduit([V(12.5,t(12)-.12,.24),V(12.5,1681.95,.24),V(12.7,1681.6,.24),V(14.1,1680.6,.24),V(15.2,1680.5,.24)],.19);conduit([V(21.75,1680.6,.22),V(21.75,h+.05,.22)],.165);
  tube([V(L-.12,g,.08),V(L-.12,h,.08)],.05,'#8a8378',0,6);
  // auvent et caillebotis gris, grille sombre, pavés de verre, soubassement
  O.b(6.3,3.6,0,.55,1680.88,1680.97,METAL,'#8d8f8e');neige(M,6.3,3.6,.02,.53,1680.97,.08);for(const u of[6.5,8.2]){O.b(u,1.5,0,.05,1679.6,1680.75,METAL,'#7b7e7b');fin(()=>{for(let v=.06;v<1.1;v+=.09)O.b(u+.05,1.4,.05,.075,1679.6+v,1679.62+v,METAL,'#5d605e')})}
  O.b(19.9,1.2,0,.03,1678.55,1679.2,METAL,'#33322f');fin(()=>{for(let i=0;i<9;i++)O.b(19.95+i*.135,.03,.03,.045,1678.58,1679.17,METAL,'#5a5853')});
  O.b(1.1,.9,0,.02,1677.5,1678.3,CIMENT,'#8f9b98');fin(()=>{for(let i=0;i<5;i++)for(let j=0;j<4;j++)O.b(1.12+i*.176,.155,.02,.035,1677.52+j*.195,1677.52+j*.195+.175,METAL,O.va('#bccac7',.16))});
  O.b(0,L,0,.03,1674,1675.75,CIMENT,'#7d7468')},
 // ------------------------------------------------ 1051, pignon ouest : balcons d'angle autour d'un poteau vert d'eau, dernier niveau en planches sombres, soubassement (après vh_verts)
 ua_1051(){graine(105102);const F=repere([-1603.08,-1609.19],[-1609.64,-1602.74]),O=outils(K,F),S=repere([-1609.64,-1602.74],[-1608.04,-1601.11]),s=outils(K,S),L=F.L,D=S.L,a=L-1.75,WH='#ece7db',VI='#5fbf9f',BO='#4d403b',VE='#2a9c5a',NO='#1e1a18',g=1674.4,A=1679.47,T=1686.62;
  // soubassement jusqu'au premier plancher, cordon ; deux balcons pleins à l'ouest, à planches au sud
  O.b(a,1.75+.3,-D,.02,g,A,CREPI,WH);O.b(0,L+.3,.0,.07,A-.09,A+.03,CIMENT,WH);s.b(0,D,.3,.37,A-.09,A+.03,CIMENT,WH);neige(F,a,2,-D+.1,-.05,A+.03,.08);
  O.b(a,2.05,-.05,-.02,A+.93,A+.97,METAL,'#3a3632');s.b(0,D,.26,.29,A+.93,A+.97,METAL,'#3a3632');fin(()=>{for(let i=0;i<4;i++){O.b(a+.5+i*.5,.03,-.05,-.02,A+.03,A+.93,METAL,'#3a3632');s.b(.1+i*.68,.03,.26,.29,A+.03,A+.93,METAL,'#3a3632')}});
  for(const y of[1681.82,1684.32]){O.b(a,2.05,-D,.0,y-.2,y,CIMENT,WH);O.b(a-.06,2.11,-.1,.07,y-.2,y+.86,CREPI,WH);s.b(-.0,D,.18,.33,y-.2,y+.03,CIMENT,WH);barres(S,s,.05,D-.08,.3,y,.96,'#67564a',.17,.82);O.b(a,2,-.03,.0,y+.93,y+.97,METAL,'#3a3632');sous(F,a,2.02,-D+.02,-.02,y-.205,VI);neige(F,a+.05,1.9,-.55,-.12,y,.05)}
  O.b(8.52,.36,-.46,-.1,A,T,CREPI,VI);sous(F,a,1.75,-D,.02,T-.005,VI);
  // fond des loges : porte-fenêtre blanche, volets verts
  {const B=m(2),b=outils(K,B),w=B.L;for(const y of[A,1681.82,1684.32]){b.volet(.04,.42,y+.05,2.05,.07,VE,{p:.14,pent:-1});baie(b,.48,.82,y+.05,2.05,'#ece9e2',{n:2,sd:.3+.5*rn()});if(w>1.72)b.volet(1.32,.4,y+.05,2.05,.07,VE,{p:.14,pent:1})}}
  // dernier niveau bardé, ouvert à l'angle
  const Y=(M,u,k)=>toitY(M,u,k)-.14;bard(F,0,L,T,u=>Y(F,Math.min(L-.05,Math.max(.05,u)),-.05),.03,BO,.16);O.b(0,L,-.02,.045,T-.04,T+.04,BOIS,BO);bard(S,0,D,T,u=>Y(S,Math.min(D-.05,Math.max(.05,u)),-.05),.03,'#5a4b44',.16);s.b(0,D,-.02,.045,T-.04,T+.04,BOIS,BO);
  O.b(L-.62,.44,.03,.05,1687.9,1688.6,METAL,NO);{const e=Math.min(Y(S,.2,-.05),Y(S,D-.1,-.05))-.12;s.b(.16,D-.4,.03,.05,1687.85,Math.max(1688.3,e),METAL,NO);baie(s,.5,.75,1687.9,Math.max(.5,Math.min(1,e-1687.95)),'#ddd8ce',{k:.055,sd:.4})}
  // bouts blancs de la galerie du dernier étage, au sud (la baie verte du fond s'y voyait de l'ouest)
  {const G=m(9),y=1686.5;for(const[u,s_]of[[.1,1],[G.L-.1,-1]])for(const q of[1,-1])joue(G,u+(q>0?0:.09*s_),0,1.84,y,toitY(G,Math.min(G.L-.3,Math.max(.3,u)),.03)-.15,q*s_,0,WH,toitY(G,Math.min(G.L-.3,Math.max(.3,u)),1.84)-.15)}
  // façade nord : claustras de la cage d'escalier, à mi-étage
  {const N=m(5),n=outils(K,N);for(const y of[1679.75,1682.1,1684.45]){n.b(52.35,1.1,0,.03,y,y+1.25,CIMENT,'#d8d2c4');fin(()=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++)n.b(52.43+i*.26,.17,.03,.036,y+.08+j*.29,y+.29+j*.29,METAL,'#4a4844')})}}},
 // ------------------------------------------------ 689 : petits percements carrés du pignon est, fentes du haut de la nef (après vs_chapelle)
 ua_689(){graine(68902);const M=m(5),O=outils(K,M);let a=1,h=0;for(let u=.4;u<M.L-.3;u+=.1){const y=toitY(M,u,-.1);if(y>h){h=y;a=u}}
  [[1.4,[-.3,.3]],[1.95,[-.9,-.3,.3,.9]],[2.5,[-.9,-.3,.3,.9]],[3.05,[-.9,-.3,.3,.9]],[3.6,[-1.5,-.9,-.3,.3,.9]]].forEach(([d,U])=>{for(const x of U)O.b(a+x-.065,.13,-.01,.012,h-d-.065,h-d+.065,CIMENT,'#6d6457')});
  // fentes de la grande nef, au-dessus du toit bas (plan du ressaut relevé dans le jeu : k = .608 - .0297 s)
  const E=repere([-1460.43,-1429.39],[-1454.89,-1444.17]),e=outils(K,E);for(let i=0;i<7;i++){const s=1.86+1.02*i,k=.608-.0297*s,y1=toitY(E,s,-.7)-.5,y0=Math.max(s<2.6?0:toitY(E,s,1.3)+.15,y1-.88);if(y1-y0>.3)e.b(s-.04,.08,k-.02,k+.03,y0,y1,METAL,'#4a443d')}},
 // ------------------------------------------------ 1645 : volets de la fenêtre du milieu, bande de portes de bois, panneau blanc au texte illisible
 ua_1645(){graine(1645);const M=m(0),O=outils(K,M);for(const u of[2.88,4.48])O.volet(u,.84,1678.23,1,.06,'#6e3324',{p:.14,bar:0});O.b(.05,M.L-.1,0,.05,1676.74,1676.88,BOIS,'#5a2c20');O.b(2.2,.8,0,.03,1677.28,1677.7,METAL,'#d3d6d8')},
 // ------------------------------------------------ 1047 : garages de pierre brute, linteaux de bois, tronc creusé en jardinière
 ua_1047(){graine(1047);const M=m(2),O=outils(K,M),g=sol(M,5,.5);O.b(.5,2.75,.0,.14,1677.62,1677.86,BOIS,'#6d4c36');for(const u of[4,4.75,5.45]){O.b(u,.3,0,.012,1676.3,1677.55,METAL,'#1d1a17');O.b(u-.05,.05,0,.05,1676.25,1677.6,PIERRE,'#5f5a52');O.b(u+.3,.05,0,.05,1676.25,1677.6,PIERRE,'#5f5a52')}O.b(6.25,2.75,.0,.14,1677.62,1677.86,BOIS,'#46342a');tube([M.V(3.95,g+.28,.4),M.V(6,g+.28,.4)],.23,'#6b4733',0,9);O.b(4,1.95,.24,.56,g+.42,g+.5,CIMENT,'#4a3a2c');neige(M,3.98,2,.22,.58,g+.5,.06);X.choc(M,[[3.9,0],[3.9,.65],[6.05,.65],[6.05,0]],g-.2,g+.5)}
}};
