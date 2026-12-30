// Valberg, rue Jean Mineur et route de Péone (secteur J) : 528 La Résidence et ses deux annexes, 532 Pharmacie et Le Schuss avec leurs vitrines,
// 530, 699 entrée du parking, 1941, 533, 536, 2125. Photos de rue (regard seulement) pour l'aspect, laser pour les places et les altitudes.
// Repères : u depuis la gauche du mur vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const H=154;
export const R={vj_pharma:[0,0,300,46],vj_schuss:[306,0,250,50],vj_jaune:[0,54,330,62],vj_resto:[336,54,190,96],vj_pizza:[530,54,180,96],vj_rouge:[716,54,150,96],vj_plaza:[0,120,230,34],vj_tabac:[870,54,106,40],vj_drap:[984,0,36,152]};
export const dessine=(g,Y)=>{const F='Georgia,"Times New Roman",serif',A='Arial,Helvetica,sans-serif',f=(n,c)=>{const[x,y,w,h]=R[n];g.fillStyle=c;g.fillRect(x,Y+y,w,h);return[x,Y+y,w,h]},t=(s,x,y,p,c,m)=>{g.font=p;g.fillStyle=c;g.fillText(s,x,y,m)};
 g.save();g.textAlign='center';g.textBaseline='middle';let[x,y,w,h]=f('vj_pharma','#e9ebe8');t('PHARMACIE',x+w/2,y+h/2+2,'700 38px '+A,'#55b596',w-24);
 [x,y,w,h]=f('vj_schuss','#7d5030');g.strokeStyle='#4e2f1c';g.lineWidth=3;g.strokeRect(x+3,y+3,w-6,h-6);t('LE  SCHUSS',x+w/2,y+h/2+1,'700 34px '+F,'#efe9da',w-26);
 [x,y,w,h]=f('vj_jaune','#e8dc1e');t('BAR - GRILL au feu de bois',x+w/2,y+16,'italic 700 19px '+F,'#4a5a2a',w-40);t('LA RESIDENCE',x+w/2,y+42,'700 32px '+F,'#3f5226',w-30);
 [x,y,w,h]=f('vj_resto','#3b3a39');t('Restaurant',x+w/2,y+20,'15px '+A,'#e8e6e0');t('LA RESIDENCE',x+w/2,y+47,'700 25px '+F,'#f0eee8',w-14);t('BAR - GRILL AU FEU DE BOIS',x+w/2,y+74,'12px '+A,'#d8d5cc',w-14);
 [x,y,w,h]=f('vj_pizza','#c5bfb3');g.strokeStyle='#a5a19a';g.lineWidth=4;g.strokeRect(x+2,y+2,w-4,h-4);t('PIZZAS',x+w/2,y+38,'700 42px '+A,'#b3465a',w-20);t('à emporter',x+w/2,y+72,'italic 700 23px '+F,'#7a5a66');
 [x,y,w,h]=f('vj_rouge','#8d1f25');t('Le Schuss',x+w/2,y+34,'italic 700 27px '+F,'#f0e6da',w-10);t('Valberg',x+w/2,y+66,'italic 22px '+F,'#f0e6da');
 [x,y,w,h]=f('vj_plaza','#efeee9');
 [x,y,w,h]=f('vj_tabac','#2c2f3c');t('TABAC PRESSE',x+w/2,y+h/2,'700 15px '+A,'#e2e2e4',w-8);
 [x,y,w,h]=f('vj_drap','#34312f');[...'RÉSIDENCE'].forEach((c,i)=>t(c,x+w/2,y+12+i*16,'700 17px '+F,'#efede6'));g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,N='#4a3830',sol=(M,u,k)=>K.hAt(...M.at(u,k));
 const V2=(M,a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)},toit=(M,u,e=.2)=>K.yR(...M.at(Math.min(M.L-.08,Math.max(.08,u)),-.12))-e;
 // plancher de balcon : bois sur solives apparentes, ou dalle de ciment
 const plat=(M,O,u,w,k,y,c,o={})=>{const e=o.e??.16;if(o.d){O.b(u,w,-.02,k,y-e,y,CIMENT,c)}else{O.b(u,w,-.02,k,y-.05,y,BOIS,O.va(c,.1));O.b(u,w,k-.07,k,y-e,y-.05,BOIS,O.va(c,.1));const n=Math.max(1,Math.round(w/(o.p??.85)));for(let j=0;j<=n;j++)O.b(u+(w-.1)*j/n,.1,-.02,k+.1,y-e-.02,y-.05,BOIS,O.va(c,.15))}if(k>.6)neige(M,u+.1,w-.2,Math.max(.35,k-.45),k-.12,y,.05)};
 // lisses couchées, montants ; retours vers le mur (1 gauche, 2 droite)
 const lisses=(M,O,u,w,k,y,c,o={})=>{const h=o.h??1.05,n=o.n??4,t=o.t??.13,{b,va}=O,r=o.r??3,s=(h-.12)/n;for(let i=0;i<n;i++)b(u,w,k-.035,k,y+.12+i*s,y+.12+i*s+t,BOIS,va(c,.2));if(o.v)O.vitre(u+.02,w-.04,y+.12+s*(n-2)+t,s-t,k-.02,.4);
  const q=Math.max(1,Math.round(w/1.7));for(let j=0;j<=q;j++)b(u+(w-.08)*j/q,.08,k-.115,k-.035,y-.05,y+h,BOIS,va(c,.12));for(const[x,z]of[[u,1],[u+w-.035,2]])if(r&z)for(let i=0;i<n;i++)b(x,.035,0,k-.035,y+.12+i*s,y+.12+i*s+t,BOIS,va(c,.2))};
 // barreaux tournés (ventre au milieu) ou droits
 const barr=(M,O,u,w,k,y,c,o={})=>{const h=o.h??1.02,{b,va}=O,r=o.r??3,col=lin(c),pt=o.p??.15,g=o.g??.03;b(u,w,k-.08,k,y+h-.07,y+h,BOIS,va(c,.1));b(u,w,k-.07,k-.01,y+.07,y+.14,BOIS,va(c,.1));const nb=Math.max(1,Math.round(w/2.1));for(let j=0;j<=nb;j++)b(u+(w-.1)*j/nb,.1,k-.09,k+.01,y,y+h+.03,BOIS,va(c,.1));
  const pr=o.d?[[.14,h-.07,g]]:[[.14,.36,g*.65],[.36,.66,g*1.35],[.66,h-.07,g*.65]];fin(()=>{const n=Math.round(w/pt);for(let j=1;j<n;j++){const x=u+w*j/n,q=sc(col,.8+.35*rn());for(const[a,z,l]of pr)V2(M,M.V(x-l,y+a,k-.04),M.V(x+l,y+a,k-.04),M.V(x+l,y+z,k-.04),M.V(x-l,y+z,k-.04),BOIS,q)}});
  for(const[x,z]of[[u,1],[u+w-.06,2]])if(r&z&&k>.25){b(x,.06,0,k-.08,y+h-.07,y+h,BOIS,va(c,.1));b(x,.06,0,k-.08,y+.07,y+.14,BOIS,va(c,.1));fin(()=>{for(let q=.13;q<k-.1;q+=pt)V2(M,M.V(x+.03,y+.14,q-g),M.V(x+.03,y+.14,q+g),M.V(x+.03,y+h-.07,q+g),M.V(x+.03,y+h-.07,q-g),BOIS,sc(col,.85+.3*rn()))})}};
 // jambe de force courbe du mur au bord du toit
 const sous=(M,u,k,e=.2)=>K.yR(...M.at(Math.min(M.L-.08,Math.max(.08,u)),k))-e,chevron=(M,u,D,c,q=.07)=>tube([M.V(u,sous(M,u,-.1),-.02),M.V(u,Math.min(sous(M,u,-.1)+.02,sous(M,u,D)),D)],q,c,0,4);
 const jambe=(M,u,D,c,o={})=>{const y=toit(M,u,.22),z=Math.min(y,sous(M,u,D*.9,.24)),l=o.l??1.15;chevron(M,u,D,c,.085);tube([M.V(u,y-l,.05),M.V(u,y-l*.62,D*.22),M.V(u,(y-l*.26)*.5+(z-l*.2)*.5,D*.55),M.V(u,z-.1,D*.88)],.075,c,0,5)};
 const linteau=(O,u,w,y,c=N)=>O.b(u-.16,w+.32,-.02,.05,y,y+.26,BOIS,O.va(c,.15)),appui=(O,u,w,y,c='#b7b0a2')=>O.b(u-.07,w+.14,-.02,.08,y-.07,y,CIMENT,c);
 const volets=(O,u,w,y,h,c)=>{O.volet(u-w/2-.04,w/2,y,h,.045,c,{p:.13});O.volet(u+w+.04,w/2,y,h,.045,c,{p:.13})};
 // store de toile incliné, lambrequin
 const store=(M,O,u,w,k0,k1,y0,y1,c)=>{const q=lin(c);Q(M.V(u,y1,k1),M.V(u+w,y1,k1),M.V(u+w,y0,k0),M.V(u,y0,k0),BOIS,q);Q(M.V(u+w,y1-.02,k1),M.V(u,y1-.02,k1),M.V(u,y0-.02,k0),M.V(u+w,y0-.02,k0),BOIS,sc(q,.55));O.b(u,w,k1-.02,k1,y1-.2,y1,BOIS,q)};
 // clôture suivant le sol : pts [[u,k]…] ; d : planches debout, l : lisses couchées
 const cloture=(M,pts,h,c,o={})=>{for(let i=1;i<pts.length;i++){const A=M.at(...pts[i-1]),B=M.at(...pts[i]),L=Math.hypot(B[0]-A[0],B[1]-A[1]),D=[(B[0]-A[0])/L,(B[1]-A[1])/L],o_=[-D[1],D[0]],at=(u,k=0)=>[A[0]+D[0]*u+o_[0]*k,A[1]+D[1]*u+o_[1]*k],W={L,D,o:o_,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},b:M.b},O=outils(K,W),{b,va}=O,n=Math.max(1,Math.round(L/(o.t??2))),g=u=>K.hAt(...at(u))+(o.y??0);
   for(let j=0;j<n;j++){const u=L*j/n,w=L/n,y0=g(u),y1=g(u+w),bar=(a,z,k0,k1,q)=>b(u,w,k0,k1,y0+a,y0+z,BOIS,va(q??c,.15),y1+a,y1+z);if(o.po)b(u-.17,.34,-.17,.17,y0-.3,y0+h+.12,CIMENT,o.po);else b(u-.05,.1,-.05,.05,y0-.3,y0+h+.04,BOIS,va(c,.1));
    if(o.l){for(let i=0;i<o.l;i++)bar(.18+(h-.2)*i/o.l,.18+(h-.2)*i/o.l+(h-.2)/o.l*.68,.05,.08)}else{bar(.16,.24,-.03,.02);bar(h-.2,h-.12,-.03,.02);const p=o.p??.14,q=Math.round(w/p),l=o.w??.1,z=lin(c);fin(()=>{for(let i=0;i<q;i++){const x=u+w*(i+.5)/q,y=y0+(y1-y0)*(i+.5)/q,e=sc(z,.8+.35*rn());V2(W,W.V(x-l/2,y+.06,.03),W.V(x+l/2,y+.06,.03),W.V(x+l/2,y+h,.03),W.V(x-l/2,y+h,.03),BOIS,e)}})}}
   const ys=[0,L/2,L].map(g);X.choc(W,[[0,0],[L,0]],Math.min(...ys)-.3,Math.max(...ys)+h)}};
 // muret droit entre deux points du monde, dessus à l'altitude y
 const muret=(A,B,y,c,e=.28)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),D=[(B[0]-A[0])/L,(B[1]-A[1])/L],o=[-D[1],D[0]],at=(u,k=0)=>[A[0]+D[0]*u+o[0]*k,A[1]+D[1]*u+o[1]*k],W={L,D,o,at,V:(u,h,k=0)=>{const p=at(u,k);return[p[0],h,p[1]]}},g=Math.min(...[[0,-.6],[0,.6],[L,-.6],[L,.6]].map(p=>K.hAt(...at(...p))));outils(K,W).b(0,L,-e/2,e/2,g-.5,y,CIMENT,c);X.choc(W,[[0,0],[L,0]],g-.5,y)};
 // piles de pierre et lisses de rondins au-dessus du mur de la route
 const piles=(M,O,us,k)=>{const G=us.map(u=>sol(M,u,k));us.forEach((u,i)=>{const g=G[i];for(let j=0;j<4;j++)O.b(u-.38+(j%2)*.03,.76-(j%2)*.06,k-.35,k+.35,g-.5+j*.5,g+j*.5,PIERRE,O.va('#98928a',.2));O.b(u-.42,.84,k-.39,k+.39,g+1.5,g+1.6,CIMENT,'#aaa59c');if(i)for(const h of[.45,1.3])tube([M.V(us[i-1]+.36,G[i-1]+h,k),M.V(u-.36,g+h,k)],.075,'#8a705a',1,7)});X.choc(M,us.map(u=>[u,k]),Math.min(...G)-.5,Math.max(...G)+1.5)};
 // lettre en relief : quadrilatères du repère 0..1
 const re=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],L_={L:[re(0,0,.24,1),re(.24,0,1,.18)],A:[[[0,0],[.24,0],[.6,1],[.4,1]],[[.76,0],[1,0],[.6,1],[.4,1]],re(.27,.28,.73,.44)],R:[re(0,0,.22,1),re(.22,.82,.9,1),re(.22,.42,.9,.58),re(.72,.58,.94,.82),[[.4,.42],[.72,0],[1,0],[.66,.42]]],E:[re(0,0,.24,1),re(.24,.82,1,1),re(.24,.41,.85,.58),re(.24,0,1,.18)],S:[re(0,.82,1,1),re(0,.58,.24,.82),re(0,.42,1,.58),re(.76,.18,1,.42),re(0,0,1,.18)],I:[re(.38,0,.62,1)],D:[re(0,0,.24,1),re(.24,.82,.8,1),re(.24,0,.8,.18),re(.76,.12,1,.88)],N:[re(0,0,.22,1),re(.78,0,1,1),[[.22,1],[.22,.7],[.78,0],[.78,.3]]],C:[re(0,0,.24,1),re(.24,.82,1,1),re(.24,0,1,.18)]};
 const mot=(M,s,u,y,w,h,k,c)=>{const q=lin(c);let x=u;const n=[...s].length;[...s].forEach((l,i)=>{const a=(i-(n-1)/2)/n*2,dy=.28*(1-a*a);for(const p of L_[l]??[])Q(...p.map(([a,b])=>M.V(x+a*w*.8,y+dy+b*h,k)),METAL,q);x+=l===' '?w*.6:w})};
return{
 // ------------------------------------------------ 528 : La Résidence
 vj_residence(){graine(528);const F1=1676.15,F2=1678.6,F3=1681.2,c='#54413a',RO='#b4283f';
  {const M=m(0),O=outils(K,M),{b}=O,e=1.1;
   plat(M,O,2.5,10.5,e,F2,c);lisses(M,O,2.5,10.5,e,F2,c,{h:1.2,n:5,t:.16});plat(M,O,6.45,3.2,1.2,F3,c);lisses(M,O,6.45,3.2,1.2,F3,c,{h:1.2,n:5,t:.16});plat(M,O,10.3,M.L-10.3+1.1,e,F1,c);lisses(M,O,10.3,M.L-10.3+1.1,e,F1,c,{n:4,r:1});
   for(const[u,w,y]of[[1.25,.95,8.65],[4.05,1.1,8.65],[7.8,1.05,8.65],[11.3,1.05,8.65],[14.05,1,8.75],[1.25,.95,6.2],[4.05,1,6.2],[8.6,.7,6.2],[11.3,1,6.15],[14.05,1,6.15],[7.55,1.1,11]])linteau(O,u,w,1672.2+y);
   for(const[u,w,y]of[[1.25,.95,4.9],[4.05,1,4.9],[8.6,.7,4.9],[1.35,.95,7.35],[14.05,1,7.35],[4.35,.75,9.6],[11.6,.8,9.6]])appui(O,u,w,1672.2+y,'#8f887b');
   volets(O,8.6,.7,1677.1,1.25,RO);for(const u of[.35,2.9,4.9,11.6,13.9,M.L-.35])jambe(M,u,1.35,c);for(const u of[6.2,9.95])jambe(M,u,1.35,c,{l:1.3});
   mot(M,'LA RESIDENCE',6.35,1676.3,.31,.42,.07,'#3a3634');
   // entrée sous un petit auvent, encadrement rouge, stores orange et rouge
   store(M,O,10.5,5.2,.02,1.5,1675.55,1675.15,'#e0562a');store(M,O,.4,4.6,.02,1.5,1675.5,1675.1,'#a81f3a');b(6.05,1.45,0,.9,1674.85,1674.97,BOIS,c);for(const u of[6.12,7.38])tube([M.V(u,1674.3,.03),M.V(u,1674.87,.8)],.04,c,0,4);for(const u of[6.05,7.35])b(u,.15,0,.06,1672.5,1674.85,BOIS,'#6a4632');
   b(16.2,.16,0,.05,1673.2,1674,METAL,'#3a3634');
   // terrasse de plain-pied : dalle, bandeau de planches, garde-corps d'acier gris au bord
   const T=1672.58,k1=6.7,u1=M.L+.6,n=7,W=(u1+.2)/n;b(-.2,u1+.2,0,k1,1671,T,CIMENT,'#8f897d');pas(M,-.2,u1+.2,0,k1,T);neige(M,1,u1-2,1.8,k1-.4,T,.05);for(const y of[.0,.2,.4])b(9.8,u1-9.8,k1,k1+.03,T-.72+y,T-.55+y,BOIS,O.va('#8a7660',.15));
   for(let j=0;j<=4;j++)b(9.8+(u1-9.86)*j/4,.06,k1-.08,k1-.02,T,T+1.05,METAL,'#6f757a');for(const y of[.3,.55,.8])b(9.8,u1-9.8,k1-.065,k1-.035,T+y,T+y+.035,METAL,'#6f757a');b(9.8,u1-9.8,k1-.08,k1-.02,T+1.03,T+1.08,METAL,'#6f757a');
   // moitié ouest : garde-corps à barreaux de bois sur le mur, pile de pierre à la jonction (photo 39e34d)
   b(9.4,.4,k1-.36,k1+.05,1671.3,T+1.02,PIERRE,'#8a857b');for(let j=0;j<=5;j++)b(-.2+9.5*j/5,.1,k1-.12,k1-.02,T-.05,T+1.04,BOIS,'#6f4329');for(const y of[.1,.93])b(-.2,9.6,k1-.1,k1-.04,T+y,T+y+.09,BOIS,'#7d4d2e');fin(()=>{for(let i=0;i<60;i++){const u=-.12+9.5*i/60,q=O.va('#8a5634',.25),y0=T+.19,y1=T+.93,k=k1-.07;Q(M.V(u,y0,k),M.V(u+.095,y0,k),M.V(u+.095,y1,k),M.V(u,y1,k),BOIS,q);Q(M.V(u+.095,y0,k),M.V(u,y0,k),M.V(u,y1,k),M.V(u+.095,y1,k),BOIS,q)}});X.choc(M,[[-.2,k1-.05],[u1,k1-.05]],T-.5,T+1.08);
   // panneau du restaurant sur deux poteaux
   for(const u of[6.9,9.05])b(u,.12,k1-.32,k1-.2,T,T+3.1,BOIS,'#5a4434');b(6.7,2.65,k1-.22,k1-.14,T+1.95,T+3.05,BOIS,'#3b3a39');M.ens(6.7,2.65,T+1.95,T+3.05,k1-.13,['vj_resto'])}
  {const M=m(3),O=outils(K,M),{b}=O,e=1.1;
   plat(M,O,-1.1,4.6,e,F1,c);lisses(M,O,-1.1,4.6,e,F1,c,{n:4,r:2});plat(M,O,6.6,M.L-6.6,e,1675.75,c);lisses(M,O,6.6,M.L-6.6,e,1675.75,c,{n:4,r:1});plat(M,O,.6,10,e,F2,c);lisses(M,O,.6,10,e,F2,c,{n:4});plat(M,O,3.4,4.4,e,F3+.02,c);lisses(M,O,3.4,4.4,e,F3+.02,c,{n:4});
   for(const y of[1678.25,1680.75])for(const[u,w]of[[2.5,1.1],[8.4,1.2]])linteau(O,u,w,y);linteau(O,8.1,.9,1683.02);
   volets(O,2.3,.9,1681.9,1.2,'#a8406a');volets(O,8.1,.9,1681.8,1.2,'#b4304a');volets(O,5.05,1,1681.25,1.95,'#a8304a');appui(O,2.3,.9,1681.9);appui(O,8.1,.9,1681.8);
   b(2.6,.12,0,.07,1672.7,1674.95,BOIS,RO);b(3.93,.12,0,.07,1672.7,1674.95,BOIS,RO);b(2.6,1.45,0,.07,1674.85,1674.97,BOIS,RO);
   for(const u of[.4,2.2,8.9,10.6])jambe(M,u,1.05,c);tube([M.V(.15,1682.4,.1),M.V(.15,1672.6,.1)],.05,'#8f8a80')}
  {const M=m(2),O=outils(K,M),{b}=O,B='#e9e6de';
   for(const[u,w]of[[3.4,1.5],[14.6,1.2]])b(u,w,-.02,.5,1672.3,toit(M,u,.12),CIMENT,B);
   // balcons blancs à claustra carré
   for(const[u,w,y]of[[8.9,3.2,1680.1],[8.9,3.2,1676.9]]){b(u,w,-.02,1.05,y-.14,y,CIMENT,B);const h=.95;b(u,w,.95,1.05,y,y+.12,CIMENT,B);b(u,w,.95,1.05,y+h-.1,y+h,CIMENT,B);for(let j=0;j<=10;j++)b(u+(w-.12)*j/10,.12,.95,1.05,y+.12,y+h-.1,CIMENT,B);b(u,w,.95,1.05,y+.45,y+.55,CIMENT,B);for(const x of[u,u+w-.1])b(x,.1,0,.95,y,y+h,CIMENT,B);neige(M,u,w,.92,1.06,y+h,.06)}
   plat(M,O,6.9,3.4,1,1678.45,c);lisses(M,O,6.9,3.4,1,1678.45,c,{n:4});plat(M,O,11,3.3,1,1678.4,c);lisses(M,O,11,3.3,1,1678.4,c,{n:4});for(const u of[.4,2.2,6.2,8.7,11.2,13.8])jambe(M,u,1,c,{l:.9})}
  {const M=m(1),O=outils(K,M),e=1.2;plat(M,O,.4,9.6,e,F2,c);lisses(M,O,.4,9.6,e,F2,c,{n:4});plat(M,O,2.6,4.6,e,F3,c);lisses(M,O,2.6,4.6,e,F3,c,{n:4});for(const y of[1680.8,1683.45])linteau(O,8.2,1.05,y);for(const u of[.5,2,7.6,10.6])jambe(M,u,1.9,c,{l:1.4});tube([M.V(M.L-.15,1682.6,.1),M.V(M.L-.15,1675.7,.1)],.05,'#8f8a80')}},
 vj_annexe(){graine(2801);const c='#5a4336',G='#8d8a84',y0=1672.68;
  for(const i of[0,1]){const M=m(i),O=outils(K,M),{b}=O,L=M.L;b(-.12,L+.24,-.02,.35,y0-.3,y0,CIMENT,'#cfc9ba');neige(M,0,L,.08,.32,y0,.06);
   // piles de pierre, garde-corps de verre, poutre et débord de bois
   for(const u of i?[L*.45,L-.62]:[.02,L*.5,L-.62]){O.b(u,.6,.02,.34,y0,y0+1.15,PIERRE,O.va('#a0988a',.15));b(u-.04,.68,-.01,.38,y0+1.15,y0+1.25,CIMENT,'#d2b27a');b(u+.2,.2,.08,.28,y0+1.25,1675.1,BOIS,c)}
   O.vitre(.3,L-.6,y0+.12,.85,.2,.4);for(const y of[.08,1])b(.3,L-.6,.18,.23,y0+y,y0+y+.05,METAL,G);
   b(-.75,L+1.5,-.02,.75,1675.02,1675.12,BOIS,'#a87444');b(-.75,L+1.5,.7,.78,1675.05,1675.72,BOIS,O.va('#7a5a44',.1));neige(M,-.7,L+1.4,.05,.7,1675.6,.12);
   if(i)M.ens(L-5.2,4.6,1675.06,1675.72,.8,['vj_jaune']);else{b(1.2,2.7,.79,.83,1675.1,1675.7,METAL,'#2c2f3c');M.ens(1.2,2.7,1675.1,1675.7,.84,['vj_tabac'])}}
  {const M=m(1),O=outils(K,M),{b}=O;// pavés de verre du sous-sol
   b(.5,3.9,0,.04,1671.4,1672.2,CIMENT,'#d8d5cc');fin(()=>{for(let i=0;i<13;i++)for(let j=0;j<3;j++)b(.56+i*.29,.25,.04,.06,1671.45+j*.25,1671.66+j*.25,METAL,O.va('#aebcb9',.2))})}
  {const M=m(0),O=outils(K,M),{b}=O;// enseigne en drapeau et barrière de bois devant
   b(M.L-.35,.12,.8,1.5,1675.3,1678.6,METAL,'#34312f');for(const[x,s]of[[M.L-.355,0],[M.L-.225,1]])X.ensV(...(s?[M.V(x,1675.35,1.5),M.V(x,1675.35,.8),M.V(x,1678.55,.8),M.V(x,1678.55,1.5)]:[M.V(x,1675.35,.8),M.V(x,1675.35,1.5),M.V(x,1678.55,1.5),M.V(x,1678.55,.8)]),['vj_drap']);
   const y=1672.58,n=M.L;b(2.2,n-2.2,.34,3.5,1671,y,CIMENT,'#a9a398');pas(M,2.2,n-2.2,.34,3.5,y);barr(M,O,2.2,n-2.4,3.45,y,'#b0622e',{d:1,g:.05,p:.16,r:1});X.choc(M,[[2.2,.3],[2.2,3.45],[n-.2,3.45]],y-1.2,y+1.05)}},
 vj_annexe2(){graine(2802);const c='#5f463a',y=1675.72;for(const i of[1,2,3]){const M=m(i),O=outils(K,M);O.b(-.06,M.L+.12,-.02,.14,y-.16,y,CIMENT,'#dedad0');lisses(M,O,0,M.L,.1,y,c,{h:1.02,n:4,r:0});X.choc(M,[[0,.05],[M.L,.05]],y-.1,y+1.05)}},
 // ------------------------------------------------ 532 : Pharmacie et Le Schuss
 vj_schuss(){graine(532);const c='#5b4336',T2=1678.2,V='#7a4a30';
  {const M=m(0),O=outils(K,M),{b}=O,e=1.05;
   plat(M,O,.75,8.35,e,T2,'#cbc5b8',{d:1,e:.18});barr(M,O,.75,8.35,e,T2,c);plat(M,O,9.55,M.L-9.55+.5,e,1677,'#cbc5b8',{d:1,e:.18});barr(M,O,9.55,M.L-9.55+.5,e,1677,c);plat(M,O,9.45,M.L-9.45+.6,e+.05,1679.5,'#cbc5b8',{d:1,e:.18});barr(M,O,9.45,M.L-9.45+.6,e+.05,1679.5,c);
   volets(O,2.35,1.2,T2+.05,2,V);volets(O,6.35,1.3,T2+.05,2,V);store(M,O,.95,2.9,.02,.95,1677.95,1677.65,'#2f5a48');store(M,O,4.8,3.6,.02,.95,1677.95,1677.65,'#d8d8d2');
   // abouts de chevrons rouge brun sous l'avant-toit, poteaux
   fin(()=>{for(let u=.3;u<M.L;u+=.62)chevron(M,u,1.3,'#7a3e26',.06)});for(const u of[9.35,M.L-.1])b(u-.08,.16,.02,.18,1677,toit(M,u,.2),BOIS,c)}
  {const M=m(5),O=outils(K,M),{b}=O;
   for(const[u,w,y,h]of[[4.6,1.2,1678.9,1.4],[7.4,.9,1678.9,1.4],[4.4,1.2,1673.35,1.1]]){volets(O,u,w,y,h,'#8a4e2c');appui(O,u,w,y)}for(const[u,w,y]of[[.1,1.1,1678.5],[9.7,.7,1679.5],[3.7,1.5,1676],[7.2,1.25,1676.1],[9.9,.6,1676.6],[7.5,1,1673.6]])appui(O,u,w,y,'#e4e0d8');
   b(0,7.1,-.02,.16,1677.65,1677.8,CIMENT,'#e6e2da');neige(M,0,7,.02,.15,1677.8,.04);b(.02,3.3,0,.07,1676.35,1676.95,BOIS,'#7d5030');M.ens(.02,3.3,1676.35,1676.95,.08,['vj_schuss']);b(.05,2.3,0,.09,1674.5,1675.75,METAL,'#6d6a66');M.ens(.05,2.3,1674.5,1675.75,.1,['vj_pizza']);
   tube([M.V(M.L-.12,1682.2,.09),M.V(M.L-.12,1672.8,.09)],.05,'#a9adb0');cloture(M,[[2,1.05],[M.L-.4,1.05]],1.15,'#4e3a30',{p:.13,w:.11});
   fin(()=>{for(let u=.3;u<M.L;u+=.65)chevron(M,u,.5,'#7a3e26',.06)})}
  {const M=m(1),O=outils(K,M),{b}=O;for(const[u,w,y]of[[.45,.5,1676.85],[2.9,.55,1676.85],[7.1,.5,1676.9],[9.7,.8,1676.85],[8,.45,1679],[10.9,.75,1679.1],[13,.75,1679.1]])appui(O,u,w,y,'#d8d3c8');b(0,5.9,-.02,.16,1675.75,1675.9,CIMENT,'#a9a398');
   b(12.4,1.9,0,.06,1673.6,1675,BOIS,'#e6e4dd');b(12.36,1.98,0,.05,1673.54,1675.06,BOIS,'#8b8f90');fin(()=>{for(let i=0;i<4;i++)for(let j=0;j<3;j++)b(12.5+i*.44,.36,.06,.065,1673.68+j*.43,1674.04+j*.43,BOIS,O.va(['#5a6f8a','#8a8f94','#3f4a52','#7a8a6a'][(i+j)%4],.3))});
   fin(()=>{for(let u=.5;u<M.L;u+=1.1)chevron(M,u,.5,'#5a4032',.08)})}
  {const M=m(4),O=outils(K,M);O.b(4.1,1.5,-.02,.06,1675.15,1675.35,BOIS,N);appui(O,4.5,.8,1679.7);appui(O,4.4,.9,1676.8)}},
 vj_vitrines(){graine(2803);const D='#33291f',c='#5b4336',T=1675.95;const M=m(0),O=outils(K,M),{b}=O;
  // piles de pierre, coffres blancs « PHARMACIE », stores verts, cadres sombres
  for(const u of[0,4.15,8.3])b(u,.45,-.02,.3,1672.2,T+.95,PIERRE,O.va('#9c9486',.12));for(const u of[0,4.15,8.3]){b(u-.03,.51,-.03,.33,T+.95,T+1.03,CIMENT,'#b7b0a2');neige(M,u,.45,0,.3,T+1.03,.08)}
  for(const[u,w,y,h]of[[.6,3.25,1672.85,1.85],[4.75,3.3,1672.55,2.1]]){b(u-.1,w+.2,-.02,.34,T-.52,T,METAL,'#e9ebe8');M.ens(u-.1,w+.2,T-.52,T,.35,['vj_pharma']);store(M,O,u-.05,w+.1,.05,.75,T-.55,T-.82,'#7f8f2e');for(const x of[u-.06,u+w/2-.04,u+w-.04])b(x,.1,0,.08,y,y+h,METAL,D);for(const z of[y-.06,y+h-.03])b(u-.06,w+.14,0,.08,z,z+.09,METAL,D);barr(M,O,u-.12,w+.24,.12,T,c,{r:0,p:.13})}
  b(.45,3.7,-.02,.1,1672.2,1672.8,CIMENT,'#c9c4b8');
  // porche de bois à pignon du Schuss, planches au-dessus
  {const a=9.28,w=5.25,k=1.35,e=1674.95,s=a+w/2,f=1676.05;for(const u of[a,s-1.2,s+1.1,a+w-.14])b(u,.14,k-.14,k,1672.2,e,BOIS,O.va(c,.1));b(a,w,k-.16,k,e-.05,e+.12,BOIS,c);for(const u of[a,a+w-.14])b(u,.14,0,k-.14,e-.05,e+.12,BOIS,c);
   for(const g of[-1,1]){const p=s+g*(w/2+.3),q=e-.02,A=[M.V(p,q,0),M.V(p,q,k+.45),M.V(s,f,k+.45),M.V(s,f,0)];{const E=(a,b)=>[0,1,2].map(j=>(A[0][j]*(1-a)+A[3][j]*a)*(1-b)+(A[1][j]*(1-a)+A[2][j]*a)*b),nr=7,nc=9;for(let r=0;r<nr;r++)for(let c_=0;c_<nc;c_++){const d=(r%2)*.5,b0=Math.max(0,(c_-d)/nc),b1=Math.min(1,(c_+1-d)/nc+(c_===nc-1?d/nc:0)),z=[E(r/nr,b0),E(r/nr,b1),E((r+1)/nr,b1),E((r+1)/nr,b0)];z[0]=[z[0][0],z[0][1]+.025,z[0][2]];z[1]=[z[1][0],z[1][1]+.025,z[1][2]];const q=O.va('#aba496',.34);g>0?Q(z[1],z[0],z[3],z[2],BOIS,q):Q(...z,BOIS,q)}}const B=A.map(v=>[v[0],v[1]-.08,v[2]]);g>0?Q(...B,BOIS,lin('#43342b')):Q(B[1],B[0],B[3],B[2],BOIS,lin('#43342b'));
    // rive festonnée rouge brun
    const n=14;for(let j=0;j<n;j++){const h=t=>[p+(s-p)*t,q+(f-q)*t],P=h(j/n),R_=h((j+1)/n),l=j%2?.2:.27,z=[M.V(P[0],P[1]-l,k+.46),M.V(R_[0],R_[1]-l,k+.46),M.V(R_[0],R_[1]+.03,k+.46),M.V(P[0],P[1]+.03,k+.46)];g>0?Q(z[1],z[0],z[3],z[2],BOIS,O.va('#7d6e63',.2)):Q(...z,BOIS,O.va('#7d6e63',.2))}}
   Q(M.V(a+.05,e+.1,k-.05),M.V(a+w-.05,e+.1,k-.05),M.V(s,f-.1,k-.05),M.V(s,f-.1,k-.05),BOIS,lin('#57443a'));store(M,O,a-.1,w+.4,k+.3,k+1.6,e-.02,e-.5,'#77787a');neige(M,s-.35,.7,.1,k+.35,f-.02,.1);
   O.ais(a+.1,M.L-a-.1,T-.35,1.05,.05,'#6a4634',.2);b(a,M.L-a+.05,0,.1,T+.68,T+.76,BOIS,c);X.choc(M,[[a,k-.05],[a+.2,k-.05]],1672,e);X.choc(M,[[a+w-.2,k-.05],[a+w,k-.05]],1672,e)}
  // globes
  for(const u of[-.15,M.L+.1])tube([M.V(u,T+.3,.4),M.V(u,T+.62,.4)],.16,'#e6e2d4',1,8);
  {const A=m(3),P=outils(K,A);P.b(1,1.7,0,.06,1674.55,1675.55,BOIS,'#8d1f25');A.ens(1,1.7,1674.55,1675.55,.07,['vj_rouge']);P.ais(0,A.L,T-.35,1.05,.05,'#6a4634',.2)}
  {const A=m(1),P=outils(K,A);barr(A,P,.2,A.L-.6,-.05,T,c,{r:0});X.choc(A,[[0,0],[A.L,0]],T-.1,T+1)}},
 // ------------------------------------------------ 530 : un seul versant, loges, contreforts de pierre
 vj_pente(){graine(530);const c='#5e3c2c',y1=1676.68,y2=1678.83;
  {const M=m(1),O=outils(K,M),{b}=O;barr(M,O,.35,3.75,.02,y1,c,{r:0,h:.55});barr(M,O,.35,3.75,.02,y2,c,{r:0});b(.02,.3,-.02,.1,y1,toit(M,.2,.1),BOIS,c);b(.3,3.85,-.02,.06,y2-.16,y2,BOIS,'#d9c9a4');
   volets(O,7,1.2,1677.5,1.1,'#9c4f2a');appui(O,7,1.2,1677.5);appui(O,7.15,.7,1679.5);b(6.3,2.5,-.02,.05,1676.32,1676.55,BOIS,'#6a4430');
   // escalier de pierre au coin gauche, vers la loge
   const g=sol(M,-1,1),n=Math.round((y1-g)/.18);for(let i=0;i<n;i++){const u=-.2-(n-i)*.27,y=g+(y1-g)*(i+1)/n;b(u,.28,.1,1.25,Math.min(g,y)-.4,y,PIERRE,O.va('#a59c8c',.12));pas(M,u,.28,.1,1.25,y)}b(-.2,.75,.1,1.25,g-.4,y1,PIERRE,'#a59c8c');pas(M,-.2,.75,.1,1.25,y1);
   b(-.2-n*.27,n*.27+.2,1.25,1.33,g+.85,g+.93,BOIS,O.va(c,.1),y1+.85,y1+.93);b(-.2,.75,1.25,1.33,y1+.85,y1+.93,BOIS,c);X.choc(M,[[-.2-n*.27,1.3],[.5,1.3]],g-.3,y1+.9);
   fin(()=>{for(let u=.4;u<M.L;u+=.9)chevron(M,u,.55,c)})}
  {const M=m(2),O=outils(K,M),{b}=O,e=1.5,L=M.L;
   // cinq contreforts à fruit portant la première galerie
   for(let j=0;j<5;j++){const u=.1+(L-1)*j/4,g=sol(M,u,1)-.3;for(let i=0;i<6;i++){const f=i/6,y=g+(y1-.3-g)*f,z=g+(y1-.3-g)*(i+1)/6,k=.55+(e-.5)*(i/5);b(u,.8,-.02,k,y,z,PIERRE,O.va('#a59c8c',.18))}}
   plat(M,O,0,L,e,y1,'#cfc4ae',{d:1,e:.28});barr(M,O,0,L,e,y1,c);plat(M,O,0,L,e,y2,'#d9c9a4',{d:1,e:.2});barr(M,O,0,L,e,y2,c);for(const u of[.05,L/2-.1,L-.25])for(const[a,z]of[[y1,y2-.2],[y2,Math.min(toit(M,u,.1),y2+3)]])b(u,.2,e-.2,e,a,z,BOIS,c);X.choc(M,[[0,0],[0,e],[L,e],[L,0]],sol(M,L/2,1),y1)}
  // clôture sur la rue : palis miel, piliers crème
  {const M=m(1);cloture(M,[[6.6,7.4],[13,7.4]],1.05,'#7d5c3e',{t:6.4,p:.22,w:.1,po:'#e4dcc6'});cloture(M,[[-3.5,7.4],[4.6,7.4]],1.05,'#7d5c3e',{t:4.1,p:.22,w:.1,po:'#e4dcc6'});const O=outils(K,M),g=sol(M,4.8,7.4);O.b(4.6,.34,7.23,7.57,g-.3,g+1.17,CIMENT,'#e4dcc6')}},
 // ------------------------------------------------ 699 : entrée du parking Valberg Plaza
 vj_parking(){graine(699);const E='#ece0bc',Z=1678.15;
  {const M=m(5),O=outils(K,M),{b}=O,L=M.L,k=4.8,y=u=>sol(M,u,2.4);
   b(-1.9,L+2.6,-.02,k,1677.35,1678.45,CIMENT,E);b(-1.85,L+2.5,.02,k-.04,1677.3,1677.36,CIMENT,'#cfc4a4');neige(M,-1.8,L+2.4,.1,k-.1,1678.45,.18);M.ens(2.4,1.7,1677.52,1678.25,k+.01,['sa_plaza']);
   for(const[u,q]of[[2.95,.55],[-1.8,k-.05],[L+.2,k-.05]]){b(u,.45,q-.45,q,y(u)-.4,1677.35,CIMENT,E);X.choc(M,[[u,q-.45],[u,q],[u+.45,q],[u+.45,q-.45],[u,q-.45]],y(u)-.4,1677.4)}}
  {const M=m(2),O=outils(K,M),n=20,r=2.15,cx=M.L-1.6,ck=-1.1,c=M.at(cx,ck),y0=1675,y1=1680.7,q=lin(E);// tour ronde
   const p=i=>{const a=i/n*Math.PI*2;return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]};for(let i=0;i<n;i++){const a=p(i),b=p(i+1);Q([b[0],y0,b[1]],[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],CREPI,q);Q([b[0],y1,b[1]],[a[0],y1,a[1]],[c[0],y1,c[1]],[c[0],y1,c[1]],CIMENT,sc(q,.85))}
   X.choc({at:(u,k)=>[u,k]},[...Array(13)].map((_,i)=>{const a=i/12*Math.PI*2;return[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r]}),y0,y1);O.b(cx-.35,.7,1.02,1.09,1676.3,1677.3,METAL,'#b9b4a4');fin(()=>{for(let y=1676.35;y<1677.3;y+=.1)O.b(cx-.32,.64,1.09,1.11,y,y+.05,METAL,'#8f8b7e')});
   O.b(-.05,M.L-3.6,-.3,.06,Z,Z+.12,CIMENT,'#d8ccaa')}
  // murets crème du terre-plein engazonné, devant l'entrée
  muret([-1692,-1560.6],[-1674.9,-1560.6],1676.02,'#e2d8bc');muret([-1674.9,-1560.7],[-1674.9,-1566.2],1676.02,'#e2d8bc');muret([-1674.9,-1566.2],[-1682.6,-1567.1],1675.95,'#e2d8bc')},
 // ------------------------------------------------ 1941 : chalet de planches couchées
 vj_miel(){graine(1941);const c='#8a4a28',y=1672.75,A='#a8653a';const M=m(2),O=outils(K,M),{b}=O,e=1.3;
  b(-.02,M.L+.04,-.02,.07,y-.74,y-.05,CIMENT,'#d3cec3');plat(M,O,1.7,11.1,e,y,'#9a5a34',{e:.12});lisses(M,O,1.7,11.1,e,y,A,{h:1,n:4,t:.17});
  volets(O,11.5,1.2,1672.95,1.85,'#c07a30');for(const u of[.5,2.6,M.L/2,M.L-2.6,M.L-.5])jambe(M,u,1.75,'#b08a50',{l:1.5});
  for(const i of[1,3]){const W=m(i),P=outils(K,W);for(let u=.6;u<W.L;u+=2.4)jambe(W,u,1.3,'#b08a50',{l:1})}},
 // ------------------------------------------------ 533 : immeuble blanc à pignon sombre
 vj_blanc(){graine(533);const F=[1669.35,1672.3,1674.95],c='#6a5a50',D='#e8e4dc';
  {const M=m(3),O=outils(K,M),A=m(0),OA=outils(K,A),C=m(2),OC=outils(K,C),e=1.1,L=M.L;
   for(const y of F){for(const[u,w,r]of[[-e,5.85,2],[12.4,L-12.4+e,1]]){plat(M,O,u,w,e,y,D,{d:1,e:.22});lisses(M,O,u,w,e,y,c,{h:1.02,n:4,t:.14,r,v:1})}plat(A,OA,A.L-3,3,e,y,D,{d:1,e:.22});lisses(A,OA,A.L-3,3,e,y,c,{n:4,t:.14,r:1,v:1});plat(C,OC,0,3,e,y,D,{d:1,e:.22});lisses(C,OC,0,3,e,y,c,{n:4,t:.14,r:2,v:1})}
   for(const[u,w,y]of[[7.4,1.15,3.9],[8.85,1.15,3.9],[7.35,1.1,6.5],[8.75,1.1,6.5],[7.2,2.4,9.05],[7.2,1,11.35]])appui(O,u,w,1666.1+y,'#dcd8ce');volets(O,7.3,1,1675.15,1.2,'#6f6a50');piles(M,O,[11.4,16.2],7);
   fin(()=>{for(let u=.3;u<L;u+=1.5)chevron(M,u,.55,'#2f221c',.08)})}
  {const M=m(0),O=outils(K,M);for(const[u,w,y]of[[.6,2.05,9],[1.2,1,6.2]])appui(O,u,w,1666.1+y)}},
 // ------------------------------------------------ 536 : grand chalet rouge au-dessus du mur de la route
 vj_rouge(){graine(536);const c='#a2432e',y=1671.45,s='#6e2f22';
  {const M=m(9),O=outils(K,M),e=1.35;plat(M,O,-.9,M.L+.9+e,e,y,s,{p:.62,e:.24});barr(M,O,-.9,M.L+.9+e,e,y,c,{r:1,p:.16,g:.04});plat(M,O,5,4.4,e-.1,1674.1,s,{p:.62,e:.2});barr(M,O,5,4.4,e-.1,1674.1,'#b0603a',{p:.14,g:.045,d:1});
   for(const[u,w]of[[1.6,1.1],[4.2,1.1],[7,1.1],[12,1.1]]){O.b(u-.1,w+.2,-.02,.05,1669.08,1669.12+.08,BOIS,'#b08050');X.pots(M,u,w,.18,1669.1,[.35,.2,[.9,.6,.5]])}fin(()=>{for(let u=.4;u<M.L;u+=1.3)chevron(M,u,.55,s,.09)});
   // garde-corps rouge au bord de la terrasse, au-dessus du mur de pierre de la route
   const g=sol(M,M.L/2,3.2);barr(M,O,-1,M.L+2,3.5,g+.02,c,{r:0,p:.16,g:.035,d:1});X.choc(M,[[-1,3.47],[M.L+1,3.47]],g-.5,g+1.05)}
  {const M=m(8),O=outils(K,M);plat(M,O,0,8.6,1.35,y,s,{p:.62,e:.24});barr(M,O,0,8.6,1.35,y,c,{r:2,p:.16,g:.04})}},
 // ------------------------------------------------ 2125 : chalet noir et pierre
 vj_noir(){graine(2125);const c='#33261f',RO='#b3202a';const M=m(5),O=outils(K,M);
  piles(M,O,[-1.6,2.4,6.4,10.4],7.6);volets(O,1.9,1.2,1671.3,1.2,RO);volets(O,8,.7,1671.3,1.2,RO);for(const[u,w,y]of[[1.9,1.2,4.1],[4.7,1,4.1],[8,.7,4.1],[4.1,1,6.9]])appui(O,u,w,1667.2+y,'#c9c4b8');for(const u of[.5,2.6,6,M.L-.5])jambe(M,u,.6,c,{l:.8});
  O.b(0,M.L,-.02,.08,1672.72,1672.86,BOIS,c)}}};
