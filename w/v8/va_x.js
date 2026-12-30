// Valberg, centre, secteur X : pied de la tour (701) et sa liaison (743), longue barre à voiles blancs (2126), maison de lauzes (695), Le Valbergan (557).
// D'après les photos de rue de 2026, regard seulement ; toits et contours au laser.
// Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={vx_snack:[0,0,512,80],vx_rond:[516,0,80,80],vx_ovale:[600,0,80,80],vx_etage:[684,0,336,40],vx_brass:[684,44,160,36],vx_nom:[848,44,172,36]};
export const H=84;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';
 const S='Georgia,serif',I='italic 400 ',f=(n,c)=>{const[x,y,w,h]=R[n];if(c){g.fillStyle=c;g.fillRect(x,Y+y,w,h)}return[x+w/2,Y+y+h/2,w,h]},t=(s,x,y,p,c,w)=>{g.font=p;g.fillStyle=c;g.fillText(s,x,y,w)};
 let a=f('vx_snack','#cfc4b2');t('SNACK',86,a[1]+4,'700 40px '+S,'#2f4a3a',150);t('CRÊPERIE',418,a[1]+4,'700 40px '+S,'#2f4a3a',178);
 a=f('vx_rond');g.fillStyle='#d6ccbb';g.beginPath();g.arc(a[0],a[1],39,0,7);g.fill();g.strokeStyle='#7d8a7c';g.lineWidth=2;g.stroke();t('CRÊPERIE',a[0],a[1]-20,'700 11px '+S,'#7d8a7c',56);t('Le Valbergan',a[0],a[1]+2,I+'16px '+S,'#5f7264',72);
 a=f('vx_ovale');g.fillStyle='#1f6a52';g.beginPath();g.arc(a[0],a[1],39,0,7);g.fill();t('RESTAURANT',a[0],a[1]-22,'700 9px Arial,sans-serif','#cfe0d6',56);t('Le',a[0]-6,a[1]-4,I+'18px '+S,'#dfe9e2');t('Valbergan',a[0],a[1]+14,I+'17px '+S,'#dfe9e2',70);
 a=f('vx_etage','#2f6b3f');t('RESTAURANT au 1er étage',a[0],a[1]+1,'700 23px Arial,sans-serif','#c3cfc4',310);
 a=f('vx_brass','#2a6e58');t('Brasserie',a[0],a[1]+1,I+'27px '+S,'#dfe9e2',145);a=f('vx_nom','#1f4f40');t('Le Valbergan',a[0],a[1]+1,I+'20px '+S,'#cfdcd4',160);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,ens:(u,w,y0,y1,k,[n])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[n]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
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
 const store=(M,u,w,k,d,y,p,v,c,n,c2)=>{const a=M.V,z=y-p,L=lin(c),N=c2?Math.round(w/.22):1;for(let i=0;i<N;i++){const x=u+w*i/N,e=u+w*(i+1)/N,q=i%2&&c2?lin(c2):L;Q(a(x,z,k+d),a(e,z,k+d),a(e,y,k),a(x,y,k),BOIS,q);Q(a(x,z-v,k+d),a(e,z-v,k+d),a(e,z,k+d),a(x,z,k+d),BOIS,q)}Q(a(u,z,k),a(u,z,k+d),a(u,y,k),a(u,y,k),BOIS,sc(L,.85));Q(a(u+w,z,k+d),a(u+w,z,k),a(u+w,y,k),a(u+w,y,k),BOIS,sc(L,.85));if(n)ens(M,u+.05,w-.1,z-v,z,k+d+.015,n)};
 const bard=(M,a,b,y0,y1,k,c,p=.3)=>{const n=Math.max(1,Math.round((b-a)/p)),f=typeof y1==='function'?y1:()=>y1,g=typeof y0==='function'?y0:()=>y0;for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,q=[g(u),g(v),f(v),f(u)];if(q[2]-q[1]<.02&&q[3]-q[0]<.02)continue;q[2]=Math.max(q[2],q[1]);q[3]=Math.max(q[3],q[0]);Q(M.V(u,q[0],k),M.V(v,q[1],k),M.V(v,q[2],k),M.V(u,q[3],k),BOIS,sc(lin(c),.86+.28*rn()))}};
 // repère avancé de d par rapport à un mur en retrait
 const av=(M,d)=>({L:M.L,o:M.o,D:M.D,at:(u,k=0)=>M.at(u,k+d),V:(u,y,k=0)=>M.V(u,y,k+d),b:(u,w,k0,k1,...r)=>M.b(u,w,k0+d,k1+d,...r)});
return{
 // ------------------------------------------------ 701 : pignons en redents, bandeaux de bois et fenêtres en bande au nord, retours crème à l'est
 vx_pied(){graine(701);const OR='#8a4630',BR='#85482f',BA='#9a6045',CR='#e3d3ae',NO='#2e2622',LI=.46;
  for(const i of[0,2,4,6]){const M=m(i),O=outils(K,M),L=M.L,T=u=>toitY(M,Math.max(.05,Math.min(L-.05,u)),-.05)-.12,w=L-LI-.1;
   bard(M,0,L,1683.1,T,.05,BR,.32);
   // deux rangées de fenêtres de bois, puis de petites fenêtres grillagées sous le bandeau bas
   for(const[y,h]of[[1681.55,1.6],[1678.95,1.6],[1677.04,.74]]){O.b(LI,w,0,.03,y,y+h,BOIS,O.va(OR,.12));const f=w*.36;for(const u of[LI+w*.06,LI+w*.56])baie(O,u,f,y+.02,h-.05,NO,{k:.05,n:2,sd:.25+.6*rn()});for(const u of[LI+w*.43,LI+w*.93])O.b(u-.03,w*.12,.03,.05,y,y+h,BOIS,O.va(OR,.25));if(h<1)fin(()=>{for(let v=LI+w*.06;v<LI+w*.92;v+=.13)O.b(v,.02,.1,.12,y,y+h,METAL,'#3a332e')})}
   if(i===6){O.b(LI,1,0,.05,sol(M,1,.3)-.1,1677.02,BOIS,'#9a7048');for(const v of[LI+.33,LI+.66])O.b(v,.012,.05,.056,1675,1677,BOIS,'#6d4c30')}
   for(const y of[1680.45,1677.8]){O.b(-.28,L+.26,0,.28,y,y+1.15,BOIS,O.va(BA,.12));O.b(-.3,L+.29,-.02,.31,y+1.12,y+1.17,METAL,'#4a3a30');neige(M,-.25,L+.2,.04,.26,y+1.17,.05)}
   O.b(0,.4,.01,.12,1674.4,1683.1,CIMENT,CR);O.b(L-.12,.09,.02,.1,1674.6,T(L-.1),METAL,'#d9d6cf')}
  for(const i of[1,3,5]){const M=m(i),L=M.L;bard(M,0,L,1683,u=>toitY(M,Math.max(.05,Math.min(L-.05,u)),-.05)-.12,.05,'#85432f',.3)}},
 // ------------------------------------------------ 743 : liaison de la tour, travée vitrée au nord et loges sombres devant le pignon
 vx_lien(){graine(743);const P=(u,k)=>[-1662.06-.1211*u-.9926*k,-1566+.9926*u-.1211*k],G=repere(P(-24.1,-23.5),[-.9926,-.1211]),O=outils(K,G),A=repere(P(-20.5,-23.5),[.1211,-.9926]),E=outils(K,A),BA='#7d5338',FO='#83502f',CR='#e4dccd',NO='#2a2422',g=1674.6,W=3.3,k=.02;
  O.b(-.1,W+.1,-.1,.16,1683.65,1685.25,BOIS,FO);E.b(-.02,3.6,-.1,.12,1683.65,1685.25,BOIS,FO);
  for(const[y,c]of[[1682.05,.15],[1679.5,.9]]){O.b(.55,W-.6,0,.03,y,y+1.6,BOIS,O.va('#8a4f28',.1));baie(O,1.05,W-1.2,y+.03,1.55,NO,{k:.05,n:3,sd:c});if(c>.5)for(const u of[1.75,2.35])O.b(u,.26,.063,.075,y+.12,y+1.45,CIMENT,'#cfd2cf')}
  for(const y of[1680.98,1678.4]){O.b(-.12,W+.12,0,.22,y,y+1.08,BOIS,O.va(BA,.1));E.b(0,3.62,0,.1,y,y+1.08,BOIS,O.va(BA,.1))}
  O.b(.02,.5,.01,.1,g,1683.65,CIMENT,CR);O.b(W-.14,.1,.02,.14,g,1685.2,METAL,'#cfccc6');
  // loges : u de 3,3 à 10, fond = pignon de la tour, 1,2 m en retrait
  const a=W,b=9.9,w=b-a,f=-1.18;O.b(a,w,-.12,.14,1683.65,1685.2,BOIS,O.va(FO,.08));O.b(a,w,f,-.1,1684.75,1684.95,METAL,'#8d8f8e');neige(G,a,w,f,-.12,1684.95,.12);sous(G,a,w,f,-.12,1683.7,'#d8cfbe');
  for(const y of[1680.85,1678.25]){O.b(a,w,f,.02,y-.2,y,CIMENT,'#cfc7b8');pas(G,a,w,f,0,y);O.b(a,w,-.04,.03,y-.12,y+1.15,BOIS,O.va('#4f3428',.1));for(let i=0;i<Math.round(w/.2);i++)O.b(a+.02+i*.2,.17,.03,.045,y-.1,y+1.13,BOIS,O.va('#4f3428',.22));baie(O,a+.9,1.7,y,2.1,NO,{k:f+.05,n:2,sd:.3});baie(O,a+4.1,1.7,y,2.1,NO,{k:f+.05,n:2,sd:.5});O.b(a+3.2,.16,f,0,y,y+2.75,CIMENT,'#ddd5c6')}
  O.b(b-.18,.18,f,.02,g,1683.7,CIMENT,'#ddd5c6');X.choc(G,[[b-.18,0],[b,0]],g,1683)},
 // ------------------------------------------------ 2126 : balcons filants de planches, voiles blancs qui dépassent du versant brun
 vx_voiles(){graine(2126);const BL='#e6e2d9',PL='#73604f',MU='#d9d6cd',PO='#4a3428',r=-1,F=[1672.55,1675.2],top=1677.75,g=1669.2;
  // s : bout de la travée qui porte le voile (0 gauche, 1 droite)
  for(const[i,s]of[[30,0],[28,0],[26,0],[24,0],[23,1],[21,1],[19,1]]){const M=av(m(i),1),O=outils(K,M),L=M.L,e=.34,a=s?0:e,b=s?L-e:L,w=b-a,n=Math.max(2,Math.round(w/3.35)),V=M.V,k1=.42;
   const v=s?L-e:0,W=H(BL),z=[[g,r-.1],[g,.92],[1678.55,.92],[1680.95,r+.25],[1680.95,r-.5],[1680.2,r-.5],[1680.2,r-.1]];
   // voile : joues, chant, dessus incliné
   for(const[u,q]of[[v,1],[v+e,-1]])for(const p of[[V(u,g,r-.1),V(u,g,.92),V(u,1678.55,.92),V(u,1678.55,r-.1)],[V(u,1678.55,r-.1),V(u,1678.55,.92),V(u,1680.95,r+.25),V(u,1680.95,r-.1)],[V(u,1679.6,r-.6),V(u,1679.6,r-.1),V(u,1680.95,r-.1),V(u,1680.95,r-.6)]])quad(...(q>0?p:p.reverse()),0,W);
   quad(V(v,g,.92),V(v+e,g,.92),V(v+e,1678.55,.92),V(v,1678.55,.92),0,W);quad(V(v,1678.55,.92),V(v+e,1678.55,.92),V(v+e,1680.95,r+.25),V(v,1680.95,r+.25),0,W);quad(V(v,1680.95,r+.25),V(v+e,1680.95,r+.25),V(v+e,1680.95,r-.6),V(v,1680.95,r-.6),0,W);quad(V(v+e,1679.6,r-.6),V(v,1679.6,r-.6),V(v,1680.95,r-.6),V(v+e,1680.95,r-.6),0,W);
   X.choc(M,[[v,.9],[v+e,.9]],g,1678);X.choc(M,[[v+e/2,r],[v+e/2,.9]],g,1678);
   for(const y of F){O.b(a,w,r,k1,y-.18,y,CIMENT,'#d2cdc2');pas(M,a,w,r,k1,y);neige(M,a+.05,w-.1,-.1,k1-.05,y,.06);barres(M,O,a,w,k1,y-.05,1.1,PL,.17,.72)}
   O.b(a,w,k1-.2,k1+.02,top-.02,top+.2,BOIS,O.va(PO,.1));sous(M,a,w,r,k1,top+.02,'#5a4236');
   // logis : panneaux clairs entre poteaux bruns, une baie sombre par travée
   [M.at(L/2,.5)].forEach(p=>{const g0=K.hAt(...p)+.05;[g0,...F].forEach((y,e2)=>{const h=(e2<2?F[e2]-.2:top)-y;for(let j=0;j<n;j++){const u=a+w*j/n,l=w/n,x=rn()<.35;O.b(u-.06*(j>0),.12,r,r+.1,y,y+h,BOIS,O.va(PO,.15));O.b(u+.08,l-.1,r,r+.05,y+h-.32,y+h,BOIS,O.va(PO,.15));const c=l*.36;O.b(u+.1+(x?c:0),l-.16-c,r,r+.045,y+.05,y+h-.32,METAL,O.va(MU,.08));baie(O,u+.1+(x?0:l-.16-c),c,y+.03,h-.36,PO,{k:r+.03,sd:.2+.5*rn()})}})});
   // toile rayée au 1er étage d'une travée sur deux (photo 53f180f1)
   if(i===28||i===21)store(M,a+w*.5,2.9,r+.06,1.2,F[1]-.24,.42,.16,'#d9d4c8',0,'#6a5a4c');
   // clôture basse de planches devant le rez-de-chaussée
   const kk=1.1,x0=s?.1:e+.1,x1=s?L-e-.1:L-.1,N=Math.round((x1-x0)/.17);fin(()=>{for(let j=0;j<N;j++){const u=x0+j*.17,y=sol(M,u,kk),h=.78+.1*rn(),p=[V(u,y-.1,kk),V(u+.12,y-.1,kk),V(u+.12,y+h,kk),V(u,y+h,kk)],c=O.va('#5d4c3f',.25);Q(...p,BOIS,c);Q(p[1],p[0],p[3],p[2],BOIS,c)}});X.choc(M,[[x0,kk],[x1,kk]],sol(M,L/2,kk)-.5,sol(M,L/2,kk)+.8)}},
 // ------------------------------------------------ 695 : maison de pierre, deux balcons à lisses sur poteaux blancs, baies brunes
 vx_lauze(){graine(695);const M=m(4),O=outils(K,M),L=M.L,BL='#dcd8cf',RO='#6a2b26',BR='#6b3420',GR='#8f8a84',D=1.5,a=7.6,b=L-.1,w=b-a,g=1682.4;
  const lis=(y,c,d)=>{for(let j=0;j<4;j++)O.b(a,w,D-.05,D-.01,y+.18+j*.25,y+.32+j*.25,BOIS,O.va(j%2?c:d,.12));for(const u of[a+.02,b-.06])for(let j=0;j<4;j++)O.b(u,.04,.02,D-.05,y+.18+j*.25,y+.32+j*.25,BOIS,O.va(j%2?c:d,.12));for(let j=0;j<=4;j++)O.b(a+(w-.07)*j/4,.07,D-.12,D-.05,y,y+1.1,BOIS,O.va('#5a3a30',.1))};
  for(const[y,c,d]of[[1690.45,BL,'#7a2f34'],[1687.65,GR,'#6a4a42']]){O.b(a,w,0,D,y-.18,y,CIMENT,BL);pas(M,a,w,0,D,y);neige(M,a+.05,w-.1,.1,D-.1,y,.08);lis(y,c,d)}
  O.b(b-.32,.3,D-.4,D-.1,g,1687.47,CIMENT,BL);O.b(a+.05,.22,D-.36,D-.14,1687.65,1690.27,BOIS,RO);O.b(a+w*.55,.22,D-.36,D-.14,1687.65,1690.27,BOIS,RO);O.b(b-.27,.22,D-.36,D-.14,1687.65,1690.27,BOIS,RO);X.choc(M,[[b-.32,D-.1],[b,D-.1]],g,1687);
  // murs clairs des balcons, portes et volets rouges
  face(M,a,w,1684.6,1691.3,.03,0,'#cfcbc2');for(const[u,y]of[[a+1,1687.67],[a+w*.62,1687.67]]){O.volet(u,1.1,y,1.95,.08,'#6a2028',{bar:0});O.volet(u+1.3,.55,y+.75,1.2,.08,'#6a2028',{bar:0})}
  // panneau brun et sa fenêtre, baie vitrée brune de gauche, mur blanc bas
  O.b(a+.2,5,.03,.12,1684.85,1686.35,BOIS,O.va(BR,.1));for(let j=0;j<9;j++)O.b(a+.24+j*.55,.5,.12,.135,1684.9,1686.3,BOIS,O.va('#7a3a22',.2));baie(O,a+.5,4,1686.35,1.2,BR,{k:.06,n:2,sd:.5});
  O.b(2.4,4.7,0,.05,1684.9,1688.25,BOIS,O.va(BR,.1));baie(O,2.6,4.3,1685.55,2.35,BR,{k:.07,n:4,sd:.6});O.b(2.2,5.1,0,.3,1688.25,1688.5,BOIS,O.va('#3f2a22',.1));O.b(2.3,4.9,.0,.16,1684.72,1684.9,CIMENT,BL);
  baie(O,5.4,.7,1689.2,.95,'#4a3a32',{sd:.3});O.b(5.3,.9,0,.1,1689.08,1689.2,CIMENT,BL)},
 // ------------------------------------------------ 557 : enseignes du Valbergan (lisibles sur 52cc375c et 3717df88)
 vx_valbergan(){graine(557);const A=m(2),O=outils(K,A),B=av(m(4),1.5),P=outils(K,B),C=m(1),E=outils(K,C);
  const y=1676.4;O.b(.8,5.1,.3,.36,y,y+.82,BOIS,'#cfc4b2');ens(A,.8,5.1,y,y+.82,.375,'vx_snack');ens(A,2.72,1.24,y-.2,y+1.04,.4,'vx_rond');for(const u of[1,3.3,5.7])O.b(u,.06,-.3,.3,y-.1,y+.05,METAL,'#4a4744');
  const L=B.L;P.b(L-4.6,3.4,-.12,-.06,1675.74,1676.22,BOIS,'#2f6b3f');ens(B,L-4.6,3.4,1675.74,1676.22,-.045,'vx_etage');
  ens(B,L-1.15,1.1,1676.45,1677.55,.1,'vx_ovale');P.b(L-.65,.1,-.05,.09,1676.6,1677.4,METAL,'#1f6a52');
  store(B,.3,Math.max(2,L-1.5),-1.55,1.15,1678.95,.5,.26,'#23574a','sa_spe');
  E.b(2.2,1.9,.02,.08,1674.98,1675.42,BOIS,'#2a6e58');ens(C,2.2,1.9,1674.98,1675.42,.095,'vx_brass')}}};
