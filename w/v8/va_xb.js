// Valberg, centre et Dôme, secteur xB : façades arrière du Valbergan (556 et 557), toit de la Maison Valbergane (737), terrasse de rondins du 728.
// D'après les photos de rue de 2026 (regard seulement) ; contours et toits au laser.
// Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={},H=0,dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X;
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 const face=(M,u,w,y0,y1,k,l,c)=>Q(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,lin(c)),
  sous=(M,u,w,k0,k1,y,c)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y,k1),M.V(u,y,k1),CIMENT,lin(c)),
  sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // store de toile : pan incliné, lambrequin, joues
 const store=(M,u,w,k,d,y,p,v,c)=>{const a=M.V,z=y-p,L=lin(c);Q(a(u,z,k+d),a(u+w,z,k+d),a(u+w,y,k),a(u,y,k),BOIS,L);Q(a(u,y-.02,k),a(u+w,y-.02,k),a(u+w,z-.02,k+d),a(u,z-.02,k+d),BOIS,sc(L,.7));Q(a(u,z-v,k+d),a(u+w,z-v,k+d),a(u+w,z,k+d),a(u,z,k+d),BOIS,L)};
 // baie : fond sombre, vitrage clair, cadre de bois et montants
 const cadre=(O,u,w,y,h,k,c,n=1,t=.07,sd=.03)=>{O.b(u,w,k-.02,k,y,y+h,METAL,'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,sd);for(const[a,b]of[[u,t],[u+w-t,t]])O.b(a,b,k,k+.06,y,y+h,BOIS,c);O.b(u+t,w-2*t,k,k+.06,y+h-t,y+h,BOIS,c);O.b(u+t,w-2*t,k,k+.06,y,y+t,BOIS,c);for(let i=1;i<n;i++)O.b(u+w*i/n-t/2,t,k,k+.06,y+t,y+h-t,BOIS,c)};
 const DB='#3a2620',BR='#5f3c33',BL='#dcd9d1',BE='#c9c4b8';
return{
 // ------------------------------------------------ 556 : véranda du restaurant au premier, magasin au rez-de-chaussée ; mur arrière sur la route de Péone
 xb_556(){graine(556);const M=m(2),O=outils(K,M),W=4.35,D=2.3,y0=1675.9,y1=1676.22,L=M.L;
  // dalle, muret blanc, vitrage d'angle, bandeau vert et beige, bardeaux de cèdre en rive
  O.b(-.1,W+.2,0,D+.12,y0,y1,CIMENT,BL);sous(M,-.1,W+.2,0,D+.12,y0-.005,'#a9a59b');O.b(-.05,W+.1,D-.06,D+.02,y1,1676.55,CREPI,'#e2dfd6');O.b(W-.03,.08,0,D+.02,y1,1676.55,CREPI,'#e2dfd6');O.b(-.12,W+.24,D-.1,D+.1,1676.55,1676.62,CIMENT,BE);
  cadre(O,0,W,1676.62,1.12,D-.06,DB,4);
  const E={...M,at:(u,k=0)=>M.at(W+k,D-u),V:(u,y,k=0)=>{const c=M.at(W+k,D-u);return[c[0],y,c[1]]}};
  // côté est : panneaux posés à la main, le repère tourné n'a pas de boîte
  Q(E.V(0,1676.55,.02),E.V(D,1676.55,.02),E.V(D,1677.74,.02),E.V(0,1677.74,.02),METAL,lin('#20282a'));for(const u of[0,D/2-.035,D-.07])Q(E.V(u,1676.55,.05),E.V(u+.07,1676.55,.05),E.V(u+.07,1677.74,.05),E.V(u,1677.74,.05),BOIS,lin(DB));
  for(const y of[1676.8,1676.98])tube([E.V(.05,y,.07),E.V(D,y,.07)],.016,DB);for(const y of[1676.8,1676.98])tube([M.V(.05,y,D+.03),M.V(W,y,D+.03)],.016,DB);
  O.b(-.1,W+.2,-.1,D+.02,1677.74,1678.3,BOIS,'#cfc7a6');O.b(-.12,W-.1,D+.02,D+.05,1677.76,1678.26,BOIS,'#1f5644');ens(M,.6,2.3,1677.8,1678.22,D+.065,'vx_nom');Q(E.V(.05,1677.8,.13),E.V(D,1677.8,.13),E.V(D,1678.24,.13),E.V(.05,1678.24,.13),BOIS,lin('#cfc7a6'));
  O.b(-.35,W+.7,-.1,D+.3,1678.3,1678.76,BOIS,'#5d4234');O.b(-.3,W+.6,-.1,D+.25,1678.76,1678.8,METAL,'#8b8c89');neige(M,-.3,W+.6,0,D+.25,1678.8,.14);
  fin(()=>{const n=Math.round((W+.7)/.2);for(let i=0;i<n;i++){const a=-.35+(W+.7)*i/n;O.b(a+.01,(W+.7)/n-.02,D+.3,D+.325,1678.24+.05*rn(),1678.76,BOIS,O.va('#7b5a44',.35))}const q=Math.round((D+.3)/.2);for(let i=0;i<q;i++){const a=(D+.3)*i/q-.3,b=a+(D+.3)/q-.02,c=sc(lin('#7b5a44'),.8+.4*rn()),y=1678.24+.05*rn();Q(E.V(a,y,.375),E.V(b,y,.375),E.V(b,1678.76,.375),E.V(a,1678.76,.375),BOIS,c)}});
  // rez-de-chaussée : piliers de pierre, vitrines à cadre de bois, bandeau bleu du magasin, store bleu
  const g=Math.max(sol(M,.6,.4),sol(M,3.6,.4))+.05;O.b(-.1,L,.0,.03,g-.6,y0,CREPI,'#7d5a42');for(const[u,w]of[[0,.5],[L-.55,.5]])O.b(u,w,.03,.16,g-.4,1675.4,PIERRE,'#93897b');cadre(O,.55,L-1.15,g+.02,1674.75-g,.05,'#7a4326',2,.09);O.b(0,L-.05,.05,.13,1674.86,1675.4,METAL,'#1f2d62');ens(M,.7,2,1674.9,1675.36,.145,'vr_inter');
  store(M,-.05,W+.1,D+.05,1.25,1675.88,.62,.22,'#2f62a6');for(const u of[0,W])tube([M.V(u,1675.5,D),M.V(u,1675.25,D+1.2)],.02,'#c9cbc9');
  // mur nord : rive brune entre l'enduit et les planches
  {const N=m(0),P=outils(K,N);P.b(-.02,N.L-1.3,0,.09,1675.83,1675.97,BOIS,BR);P.b(N.L-1.32,.05,0,.07,1670.4,1679,CIMENT,'#8f8c85')}},
 // ------------------------------------------------ 557, côté route de Péone : véranda fermée de panneaux blancs sur son socle de béton, mur blanc puis bardage brun (après vx_valbergan)
 xb_veranda(){graine(5571);const M=m(0),O=outils(K,M),A=10.35,b=1672.7,t=1675.12,n=8,w=A/n;
  O.b(-.1,12.4,0,.34,1672.36,b,CIMENT,'#d4d1c8');O.b(-.12,12.44,.0,.38,b-.1,b,CIMENT,'#dedbd3');neige(M,0,12.2,.05,.36,b,.05);
  for(let i=0;i<n;i++){const u=i*w,v=i===1;O.b(u+.03,w-.06,.02,.05,b,1673.42,CREPI,O.va('#e3e0d9',.05));O.b(u+.03,w-.06,.02,.05,1673.5,t,v?METAL:CREPI,v?'#a9bdb5':O.va('#e6e3dc',.05));O.b(u,w,.02,.09,1673.41,1673.49,METAL,'#eceae4');O.b(u-.03,.06,.02,.09,b,t,METAL,'#eceae4');if(i%2===0||i===n-1)O.b(u+(i===n-1?w:0)-.05,.1,.03,.15,b,t+.05,BOIS,O.va(DB,.15))}
  O.b(-.15,A+1.3,.02,.24,t,t+.3,BOIS,O.va('#54342a',.1));O.b(-.15,A+1.3,.24,.27,t+.2,t+.34,BOIS,'#47291f');
  // volet roulant brun au bout de la véranda, muret dessous
  O.b(A+.12,1,.02,.06,1673.45,t,BOIS,DB);fin(()=>{for(let i=0;i<14;i++)O.b(A+.15,.94,.06,.075,1673.47+i*.117,1673.56+i*.117,METAL,O.va('#4b3129',.15))});
  // soupiraux à grille dans le soubassement, coffrets
  for(const u of[1.2,4.6,8.1]){const y=Math.max(sol(M,u+.5,.5)+.12,1671.5);if(y<1672.1){O.b(u,1.05,.0,.03,y,1672.25,METAL,'#17191a');fin(()=>{for(let i=0;i<8;i++)O.b(u+.08+i*.125,.02,.03,.05,y,1672.25,METAL,'#4a4a48')})}}
  O.b(13,.45,.02,.2,1672.9,1673.5,METAL,'#c9c7c0');O.b(12.8,.35,.02,.06,1674.7,1675.05,METAL,'#bdbab0');tube([M.V(12.55,1672.3,.07),M.V(12.55,1675.9,.07)],.04,'#7d7a74');
  // petit balcon blanc au-dessus de la véranda, panneau vert ; rive et enseigne du bardage
  O.b(12.45,M.L-12.45,0,.1,1675.85,1676,BOIS,'#6b4636');O.b(15.6,1.75,.03,.08,1676.35,1677.35,BOIS,'#1f4f40');ens(M,15.65,1.65,1676.45,1677.2,.095,'vx_nom')},
 // ------------------------------------------------ 737 : longues rangées de bardeaux gris, posées sur chaque versant (branché après va_2212, sa voisine)
 xb_bardeaux(){graine(7371);const t=.36756,c=Math.cos(t),s=Math.sin(t),LW=(u,w)=>[(u-2196.919)*c-(w-931.364)*s,(u-2196.919)*s+(w-931.364)*c];
  // [w au faîte, w en bas, altitude du faîte]
  const P=[[-.36,-4.5,1685.53],[-.36,2.39,1685.53],[8.07,2.41,1688.45],[8.07,11.85,1688.45],[15.66,11.88,1688.45],[15.66,19.4,1688.45],[23.18,19.44,1688.45]],V=(u,w,y)=>{const p=LW(u,w);return[p[0],y,p[1]]};
  const C=['#8d8c88','#97958f','#858481','#9d9b95','#8a8883'];
  for(const[f,b,y]of P){const g=Math.sign(b-f),L=Math.abs(b-f),n=Math.max(1,Math.round(L/.335)),d=L/n,Z=(q,e)=>y-q+e;
   const plan=(a,e,z,ha,hb,k,l)=>{const q=[V(a,f+g*z,Z(z,ha)),V(e,f+g*z,Z(z,ha)),V(e,f+g*(z-d),Z(z-d,hb)),V(a,f+g*(z-d),Z(z-d,hb))];const[A,B,,D]=q,h=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]);K.quad(...(h>0?q:[q[1],q[0],q[3],q[2]]),11,k)};
   for(let i=1;i<=n;i++){const z=i*d,k=lin(C[i*3%5]);let a=1.42;while(a<18.05){let e=a+3.2+2.4*rn();if(18.08-e<1.5)e=18.08;plan(a,e,z,.31,.23,sc(k,.86+.26*rn()),11);a=e}
    // chant de la rangée : ombre sous le bardeau
    const q=[V(1.42,f+g*z,Z(z,.12)),V(18.08,f+g*z,Z(z,.12)),V(18.08,f+g*z,Z(z,.31)),V(1.42,f+g*z,Z(z,.31))];Q(...(g<0?[q[1],q[0],q[3],q[2]]:q),BOIS,lin('#33312e'))}}},
 // ------------------------------------------------ 728 : terrasse de rondins, rampe le long du mur ouest, massif fleuri et marches (après vs_poteaux)
 xb_terrasse(){graine(7281);const A=m(6),O=outils(K,A),t=1676.5,k1=5.2,C='#7b5b40',F='#5b4331',V=A.V,u0=-2.8,u1=13.6;
  const plancher=(u,w,a,b)=>{O.b(u,w,a,b,t-.09,t,BOIS,'#6d523e');pas(A,u,w,a,b,t);neige(A,u+.1,w-.2,Math.max(a,1.8)+.05,b-.1,t,.08);fin(()=>{const n=Math.round((b-a)/.32);for(let i=1;i<n;i++)O.b(u,w,a+(b-a)*i/n-.008,a+(b-a)*i/n+.008,t,t+.004,BOIS,'#3f2f24')})};
  plancher(.05,u1-.05,.05,k1);plancher(u0,.05-u0,1.9,k1);
  // dessous sombre, rondins couchés, pieux
  const bas=(u,k)=>sol(A,u,k)-.25;face(A,u0,u1-u0,1674.3,t-.05,k1-.25,BOIS,'#2b211a');Q(V(u0+.2,1674.3,1.9),V(u0+.2,1674.3,k1),V(u0+.2,t-.05,k1),V(u0+.2,t-.05,1.9),BOIS,lin('#2b211a'));
  for(const y of[1675.28,1675.72,1676.2]){const L=[[u0,3.15],[4.85,u1]];for(const[a,b]of y>1675.4?L:[[4.85,u1]])tube([V(a,y+.03*rn(),k1-.1),V(b,y+.03*rn(),k1-.1)],.13,O.va(F,.2),0,7);if(y>1675.4)tube([V(u0+.05,y,1.9),V(u0+.05,y,k1)],.12,O.va(F,.2),0,7)}
  const pieu=(u,k,h)=>tube([V(u,bas(u,k),k),V(u,h,k)],.095,O.va(C,.25),1,7);
  const rail=(a,b,k)=>{for(const h of[.32,.98])tube([V(a,t+h,k),V(b,t+h,k)],h>.5?.065:.045,O.va(C,.2),0,6);const n=Math.max(1,Math.round((b-a)/2.1));for(let i=0;i<=n;i++)pieu(a+(b-a)*i/n,k,t+1.08);fin(()=>{const q=Math.round((b-a)/.31);for(let i=0;i<q;i++){const u=a+(b-a)*(i+.5)/q-.1,h=.84+.05*rn();O.b(u,.2,k+.03,k+.055,t+.14,t+h,BOIS,O.va(C,.35))}})};
  rail(u0,3.15,k1);rail(4.85,u1,k1);
  const cote=(u,s,a,b,ya,yb)=>{const f=k=>ya+(yb-ya)*(k-a)/(b-a);for(const h of[.32,.98])tube([V(u,f(a)+h,a),V(u,f(b)+h,b)],h>.5?.065:.045,O.va(C,.2),0,6);fin(()=>{const n=Math.round((b-a)/.31);for(let i=0;i<n;i++){const k=a+(b-a)*(i+.5)/n,y=f(k),p=[V(u+s*.05,y+.14,k-.1),V(u+s*.05,y+.14,k+.1),V(u+s*.05,y+.86,k+.1),V(u+s*.05,y+.86,k-.1)],q=O.va(C,.35);Q(...(s<0?p:[p[1],p[0],p[3],p[2]]),BOIS,q);Q(...(s<0?[p[1],p[0],p[3],p[2]]:p),BOIS,sc(q,.7))}})};
  cote(u1-.02,1,1.7,k1,t,t);cote(u0,-1,1.9,k1,t,t);pieu(u1-.02,1.8,t+1.08);
  // rampe d'accès : du pied du mur ouest vers la terrasse
  {const a=-4.6,b=1.9,ya=sol(A,-1.9,a)+.08,n=7,f=k=>ya+(t-ya)*(k-a)/(b-a);cote(u0,-1,a,b,ya,t);for(const k of[a+.05,(a+b)/2])pieu(u0,k,f(k)+1.08);Q(V(u0,f(a),a),V(-1,f(a),a),V(-1,t,b),V(u0,t,b),BOIS,lin('#6d523e'));Q(V(-1,f(a),a),V(u0,f(a),a),V(u0,t,b),V(-1,t,b),BOIS,lin('#6d523e'));Q(V(u0,1674.2,a),V(u0,1674.2,b),V(u0,t-.03,b),V(u0,ya,a),BOIS,lin(F));Q(V(-1,1674.2,b),V(-1,1674.2,a),V(-1,ya,a),V(-1,t-.03,b),BOIS,lin(F));for(let i=0;i<n*2;i++){const p=a+(b-a)*i/(n*2),q=a+(b-a)*(i+1)/(n*2);pas(A,u0,1.8,p,q,f((p+q)/2))}X.choc(A,[[u0,a],[u0,b]],ya-1,t+1)}
  X.choc(A,[[u0,1.9],[u0,k1],[3.15,k1]],1674.3,t+1);X.choc(A,[[4.85,k1],[u1,k1],[u1,.1]],1674.3,t+1);
  // marches de pierre dans l'ouverture, puis palier large
  for(let i=0;i<8;i++){const y=t-(i+1)*.2,k=k1-.05+i*.31,g=Math.min(sol(A,3.2,k+.3),sol(A,4.8,k+.3));if(y<g+.03)break;const L=i>3?1.9:0;O.b(3.15-L*.2,1.7+L,k-.02,k+.33,g-.3,y,PIERRE,O.va('#99948a',.12));pas(A,3.15-L*.2,1.7+L,k-.02,k+.33,y);neige(A,3.2-L*.2,1.6+L,k,k+.3,y,.04)}
  // massif fleuri tenu par un muret de pierres sèches
  {const a=-3.1,b=2.7,k=6.75,T=u=>Math.max(sol(A,u,k),sol(A,u,k+.4))+.42,N=8;for(let i=0;i<N;i++){const u=a+(b-a)*i/N,w=(b-a)/N,h=T(u+w/2)+.06*rn();O.b(u+.01,w-.02,k-.16,k+.16,h-.95,h,PIERRE,O.va('#a09a8d',.2));const q=[V(u,T(u)-.06,k-.1),V(u+w,T(u+w)-.06,k-.1),V(u+w,1675.72,k1+.05),V(u,1675.72,k1+.05)];K.quad(...q,11,lin('#4c5a34'))}
   for(const[u,e]of[[a,-1],[b,1]]){const p=[V(u,1674.2,k1),V(u,1674.2,k),V(u,T(u)-.06,k),V(u,1675.72,k1)];if(e>0)p.reverse();Q(...p,PIERRE,lin('#8f897d'))}
   X.choc(A,[[a,k1],[a,k],[b,k],[b,k1]],1674,1675.3);fin(()=>{for(let i=0;i<4;i++)X.pots(A,a+.25+i*1.4,1.2,5.55+.35*(i%2),1675.55,[.45,.28,[1,1.3,.8]])})}
  // panneau d'affichage de bois sous son petit toit
  {const u=5.7,k=7.3,g=sol(A,u+.5,k);for(const a of[u,u+1.05])O.b(a,.13,k-.07,k+.07,g-.2,g+2.05,BOIS,O.va('#8a6a4a',.15));O.b(u+.13,.92,k-.04,k+.04,g+.95,g+1.95,BOIS,'#6a4c36');O.b(u+.2,.78,k+.04,k+.05,g+1.02,g+1.88,CIMENT,'#c9c5ba');const y=g+2.05,p=e=>[V(u-.3,y,k+e*.55),V(u+1.48,y,k+e*.55),V(u+1.48,y+.38,k),V(u-.3,y+.38,k)],q=p(-1);Q(...p(1),BOIS,lin('#8d7a66'));Q(q[1],q[0],q[3],q[2],BOIS,lin('#8d7a66'));const l=p(1);Q(l[1],l[0],l[3],l[2],BOIS,lin('#5a4636'));Q(...q,BOIS,lin('#5a4636'));X.choc(A,[[u,k],[u+1.18,k]],g,g+2)}}
}};
