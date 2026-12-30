// Valberg, place Charles Ginésy, secteur yB : hôtel Les Mélèzes (1651), école de ski (1652), les trois maisons à l'ouest du Sapet (734, 736, 1649), entrée du parking couvert (2729).
// D'après les photos de rue de 2026 (et 2021 pour l'hôtel vu du nord), prises à 30-130 m : regard seulement. Hauteurs à 30 cm près, largeurs à 50 cm près. Rez-de-chaussée derrière les parasols : supposé, sans enseigne.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,HP=2,ME=4,PT=9;
export const R={yb_melezes:[0,0,400,110],yb_esf:[404,0,150,50],yb_decor:[560,0,130,110]};
export const H=112;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='alphabetic';g.textAlign='center';
 g.fillStyle='#d6cfbd';g.font='800 40px "Trebuchet MS",Arial,sans-serif';g.fillText('HOTEL',200,Y+42,170);g.font='800 46px "Trebuchet MS",Arial,sans-serif';g.fillText('LES MELEZES',200,Y+98,384);
 g.fillStyle='#a3202a';g.fillRect(404,Y,150,50);g.fillStyle='#f2ece6';g.font='italic 900 34px Arial,sans-serif';g.fillText('esf',462,Y+36);
 // décor peint du pignon : cartouche rose et ocre, motif illisible à cette distance, laissé en taches
 g.fillStyle='#b98a78';g.beginPath();for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,r=1+.07*Math.sin(a*9)+.05*Math.cos(a*5);g.lineTo(625+Math.cos(a)*56*r,Y+55+Math.sin(a)*46*r)}g.fill();
 g.fillStyle='#c79c86';g.beginPath();g.ellipse(625,Y+54,46,36,0,0,7);g.fill();g.fillStyle='#d9b884';for(const[x,y,r]of[[625,48,13],[603,58,8],[648,60,9],[617,76,7],[638,34,6]]){g.beginPath();g.arc(x,Y+y,r,0,7);g.fill()}g.strokeStyle='#a4705f';g.lineWidth=3;for(let i=0;i<9;i++){g.beginPath();g.arc(588+i*9,Y+50+((i*17)%23)-8,7,i,i+3.6);g.stroke()}g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c)),
  sous=(M,u,w,k0,k1,y,c,y2=y,l=CIMENT)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y2,k1),M.V(u,y2,k1),l,lin(c)),
  dessus=(M,u,w,k0,k1,y,c,y2=y,l=PT)=>quad(M.V(u,y2,k1),M.V(u+w,y2,k1),M.V(u+w,y,k0),M.V(u,y,k0),l,H(c));
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?HX(c):c,y0,y1)}};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 const dalle=(M,O,u,w,k0,k1,y,e,c,l=CIMENT)=>{O.b(u,w,k0,k1,y-e,y,l,c);pas(M,u,w,k0,k1,y);neige(M,u+.05,w-.1,k0+.05,k1-.05,y,.05)};
 const lisses=(O,u,w,k,y,c,n=4)=>{for(let i=0;i<n;i++)O.b(u,w,k-.04,k,y+.1+i*.2,y+.24+i*.2,BOIS,O.va(c,.16));O.b(u,w,k-.09,k+.03,y+.95,y+1,BOIS,O.va(c,.12))};
 const joues=(O,u,w,k,y,c,n=4)=>{for(const x of[u,u+w-.05]){for(let i=0;i<n;i++)O.b(x,.05,.03,k-.04,y+.1+i*.2,y+.24+i*.2,BOIS,O.va(c,.16));O.b(x-.02,.09,.03,k-.04,y+.95,y+1,BOIS,O.va(c,.12))}};
 const planches=(O,u,w,k,y,h,c,p=.2,r=.72)=>{O.b(u,w,k-.06,k+.03,y+h-.08,y+h,BOIS,O.va(c,.1));O.b(u,w,k-.05,k-.02,y+.08,y+.17,BOIS,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round(w/p));for(let i=0;i<n;i++)O.b(u+w*(i+.5)/n-w/n*r/2,w/n*r,k-.03,k,y+.04,y+h-.06,BOIS,O.va(c,.22))})};
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,t=o.t??.06;O.b(u,w,k-.02,k,y,y+h,METAL,'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??.3);O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 // jambe de force : du mur (k0,yb) à la sablière (k1,yt), section .15 ; assise de bois au pied
 const jambe=(M,O,u,yb,k1,yt,c,e=.075,k0=.04)=>{const V=M.V,h=.17,q=sc(lin(c),.8+.35*rn());Q(V(u-e,yb-h,k0),V(u-e,yt-h,k1),V(u-e,yt,k1),V(u-e,yb,k0),BOIS,q);Q(V(u+e,yt-h,k1),V(u+e,yb-h,k0),V(u+e,yb,k0),V(u+e,yt,k1),BOIS,q);Q(V(u-e,yb-h,k0),V(u+e,yb-h,k0),V(u+e,yt-h,k1),V(u-e,yt-h,k1),BOIS,sc(q,.8));Q(V(u-e,yt,k1),V(u+e,yt,k1),V(u+e,yb,k0),V(u-e,yb,k0),BOIS,q);O.b(u-e-.02,e*2+.04,0,.1,yb-.45,yb+.1,BOIS,O.va(c,.2))};
 const volets=(O,u,w,y,h,lv,c,k=.05)=>{O.volet(u-lv-.03,lv,y,h,k,c,{});O.volet(u+w+.03,lv,y,h,k,c,{})};
 // baie cintrée en anse de panier, vide sombre
 const arc=(M,u,w,y,h,c,k=.02)=>{const n=10,f=t=>y+h-(h*.3)*(1-Math.pow(1-Math.pow(Math.abs(2*t-1),2.4),.5));for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;Q(M.V(u+w*a,y,k),M.V(u+w*b,y,k),M.V(u+w*b,f(b),k),M.V(u+w*a,f(a),k),BOIS,lin(c))}};
 // store de toile incliné, bordé d'un lambrequin
 const store=(M,O,u,w,k0,y0,k1,y1,c)=>{dessus(M,u,w,k0,k1,y0,c,y1);sous(M,u,w,k0,k1,y0-.02,c,y1-.02);O.b(u,w,k1-.02,k1+.01,y1-.24,y1+.01,CIMENT,sc(lin(c),.9));fin(()=>{for(const x of[u+.12,u+w/2,u+w-.16]){const a=M.V;for(const[p,q]of[[x,x+.05]])Q(a(p,y0-.07,k0),a(q,y0-.07,k0),a(q,y1-.07,k1-.05),a(p,y1-.07,k1-.05),METAL,lin('#c9c7c1'))}})};
 const desc=(M,u,y0,y1,k=.08,c='#8d9194')=>tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);
 const BR='#5f4636',A=1673.2;
 // sous-face d'avant-toit : panneaux clairs entre chevrons
 const caisson=(M,O,u0,u1,k1,c,cl,p=.8)=>{const n=Math.round((u1-u0)/p);for(let i=0;i<n;i++){const u=u0+(u1-u0)*i/n,w=(u1-u0)/n,y=toitY(M,u+w/2,.05)-.34,z=toitY(M,u+w/2,k1)-.34;sous(M,u+.14,w-.14,.02,k1,y,cl,z);const a=M.V;Q(a(u,y-.12,.02),a(u+.14,y-.12,.02),a(u+.14,z-.12,k1),a(u,z-.12,k1),BOIS,sc(lin(c),.8+.3*rn()));Q(a(u,y-.12,.02),a(u,z-.12,k1),a(u,z+.02,k1),a(u,y+.02,.02),BOIS,lin(c));Q(a(u+.14,z-.12,k1),a(u+.14,y-.12,.02),a(u+.14,y+.02,.02),a(u+.14,z+.02,k1),BOIS,lin(c))}};
 return{
 // ================================================ 1651 : hôtel Les Mélèzes
 yb_melezes(){graine(1651);const S=m(4),O=outils(K,S),E=m(3),P=outils(K,E),L=S.L,VO='#cfc8b9',N=1677.45,B=1680.2;
  // façade sud, étage : deux grandes baies cintrées, petites fenêtres, balcon de bois
  dalle(S,O,.1,L-.1,0,1.2,N,.18,'#5a4030',BOIS);const c0=7.6,c1=11.6,BA='#56392c';planches(O,.1,c0-.1,1.18,N,.98,BA,.13,.62);planches(O,c1,L-c1,1.18,N,.98,BA,.24,.9);
  O.b(c0,c1-c0,1.1,1.14,N+.02,N+.96,BOIS,'#5a3c2d');O.b(c0,c1-c0,1.1,1.21,N+.9,N+.98,BOIS,BA);{const n=8,w=(c1-c0)/n,h=.24;for(let i=0;i<n;i++)for(let j=0;j<4;j++){const y=N+.03+j*h,a=i%2?y+h*.55:y-.0,b=i%2?y:y+h*.55,u=c0+w*i;Q(S.V(u,Math.min(a,N+.8),1.155),S.V(u+w,Math.min(b,N+.8),1.155),S.V(u+w,Math.min(b+h*.42,N+.89),1.155),S.V(u,Math.min(a+h*.42,N+.89),1.155),BOIS,lin(j%2?'#a88d72':'#8d735b'))}}
  O.b(.1,.05,.02,1.16,N+.05,N+.97,BOIS,BA);O.b(L-.06,.05,.02,1.16,N+.05,N+.97,BOIS,BA);
  arc(S,4.6,4.8,N,2.08,'#2a1d17');arc(S,10.6,4.4,N,2.08,'#2a1d17');for(const[u,w]of[[4.6,4.8],[10.6,4.4]])baie(O,u+w*.2,w*.6,N+.02,1.45,'#3a281f',{k:.035,n:3,sd:.12});
  O.fen(2.9,.9,N+.05,1.95,.08,'#4a3527',{});volets(O,2.9,.9,N+.05,1.95,.42,VO);O.fen(17.1,.9,N+.85,1.05,.08,'#4a3527',{});
  // bardage de l'attique : fenêtres à volets clairs, jambes de force, sous-face claire
  for(const[u,w]of[[.8,1.15],[12.3,1.6],[16.75,1.5]]){O.fen(u,w,B+.35,1.15,.08,'#4a3527',{});volets(O,u,w,B+.35,1.15,.55,VO)}
  O.b(0,L,0,.05,B-.08,B+.1,BOIS,'#4b3629');caisson(S,O,.1,L-.05,1.42,'#4f392c','#d8d2c6');O.b(0,L,1.2,1.38,toitY(S,L/2,1.3)-.52,toitY(S,L/2,1.3)-.34,BOIS,'#54402f');
  for(let i=0;i<9;i++)jambe(S,O,Math.min(L-.15,.25+i*2.38),B-.15,1.3,toitY(S,L/2,1.3)-.42,'#6e5442');desc(S,.08,A-.1,toitY(S,.1,.1)-.4,.1,'#b9b7b1');
  // rez-de-chaussée sous deux stores ; vitrines supposées
  O.b(.1,2.3,.0,.06,A-.1,N-.2,BOIS,'#6b3a2a');fin(()=>{for(let u=.14;u<2.3;u+=.19)O.b(u,.17,.06,.075,A,N-.25,BOIS,O.va('#713e2c',.25))});for(const u of[2.8,7,11.2,15.3])baie(O,u,3.4,A+.35,2.5,'#4d382b',{n:3,sd:.04});
  store(S,O,.5,8.3,.06,N-.22,2.9,N-1.35,'#cdb4a0');store(S,O,9.1,L-9.4,.06,N-.22,2.9,N-1.35,'#2f8f68');
  // terrasse : parasols clairs aux places lues sur la vue aérienne, une table et deux chaises dessous
  for(const[x,z,r]of[[-1643.6,-1483.4,1.7],[-1639.6,-1482.6,1.7],[-1635.8,-1482.3,1.7],[-1639.8,-1479.2,1.6],[-1635.6,-1479,1.6],[-1631.6,-1481.2,1.6],[-1627.6,-1480.6,1.6],[-1623.6,-1480.2,1.6],[-1619.8,-1480,1.6]]){const p=S.at(0),u=(x-p[0])*S.D[0]+(z-p[1])*S.D[1],k=(x-p[0])*S.o[0]+(z-p[1])*S.o[1],T=K.hAt(x,z);X.para?.push([x,z,T,T+2.45,r,'#e6e0d2',.55]);for(const[a,t]of[[-.75,0],[.75,Math.PI]]){const q=S.at(u+a,k+.3);X.chai?.push([q[0],q[1],K.hAt(...q),Math.atan2(-S.D[1],S.D[0])+t])}fin(()=>{O.b(u-.36,.72,k-.06,k+.66,T+.71,T+.75,BOIS,'#7d6148');O.b(u-.04,.08,k+.26,k+.34,T,T+.71,METAL,'#3a3a3a')})}
  // bout ouest de la place : souche claire plaquée sur le pignon est du 1942, du pied jusqu'au-dessus du faîte (photos 5752c349, e6117494)
  {const G=repere([-1726.21,-1475.21],[.1291,-.9916]),B=outils(K,G);B.b(8.05,1.25,-.1,.42,1671.5,1690.1,CREPI,'#d9d1c1');B.b(7.97,1.41,-.18,.5,1690.1,1690.22,CIMENT,'#6d6a66');neige(G,8,1.35,-.15,.47,1690.23,.12)}
  // pignon est : lettres claires sur bardage, décor peint, long balcon, jambes de force
  const Y=1680.9,l=E.L;P.b(0,18.6,0,.05,Y-.09,Y+.08,BOIS,'#4b3629');fin(()=>{for(let y=Y+.12;y<toitY(E,2.6,-.1)-.3;y+=.19){let a=null;for(let u=0;u<=18.6;u+=.3){const i=toitY(E,Math.min(18.5,u+.15),-.1)-.3>y+.17;if(i&&a===null)a=u;if((!i||u>18.3)&&a!==null){const b=i?18.6:u;if(b-a>.4)P.b(a,b-a,.0,.018,y,y+.175,BOIS,P.va(BR,.26));a=null}}}});
  ens(E,.45,3.75,Y+.62,Y+2.02,.045,'yb_melezes');ens(E,1.15,2.75,Y-3.0,Y-.65,.03,'yb_decor');arc(E,4.65,.62,N+.05,1.45,'#33261f',.025);
  dalle(E,P,5.9,13.5,0,1,N,.17,'#8b8178');P.b(0,5.9,0,.7,N-.12,N+.02,CIMENT,'#d9d3c6');planches(P,5.9,13.5,.98,N,.95,'#4f382b',.15,.5);P.b(5.9,.05,.02,.95,N+.05,N+.95,BOIS,BA);P.b(19.35,.05,.02,.95,N+.05,N+.95,BOIS,BA);
  for(const u of[7.9,11.7,15.6]){P.fen(u,.95,N+.03,2.15,.08,'#4a3527',{});}for(const u of[6.3,7,9.6,11,13.7,14.9,17.2])jambe(E,P,u,Y-.35,.95,toitY(E,u,.95)-.3,'#6e5442',.06);desc(E,.12,A,Y+.3,.1,'#6e5a4c');
  for(const[u,w]of[[.8,2.3],[3.9,2.3],[7.4,2.6],[11,2.6],[14.6,2.6]])baie(P,u,w,sol(E,u+w/2,.4)+.35,2.35,'#5a4636',{n:2,sd:.05})},
 // ================================================ 1652 : école de ski au rez-de-chaussée
 yb_esf(){graine(1652);const S=m(6),O=outils(K,S),L=S.L,V=S.V,N=1676.85,B=1680.15,BO='#a8713f',VO='#6d4b31';
  // renfoncement sombre entre les deux maisons
  const G=2.3;{const y1=toitY(S,L-.1,.1)-.15;O.b(L+.0,G,-.1,.09,A-.4,y1,BOIS,'#46342a');fin(()=>{for(let u=L+.02;u<L+G-.1;u+=.2)O.b(u,.18,.09,.105,A-.3,y1-.05,BOIS,O.va('#4a372b',.3))});O.b(L,G,0,.95,N-.16,N,BOIS,'#54402f');planches(O,L+.02,G-.04,.93,N,.95,'#56392c',.14,.62);desc(S,L+.2,A-.1,y1,.12,'#b9b7b1')}
  // étage : balcon à lisses blondes et poteaux clairs jumelés
  dalle(S,O,-.1,L+.1,0,1.15,N,.16,'#6a4c34',BOIS);lisses(O,-.1,L+.1,1.13,N,BO,4);joues(O,-.1,L+.1,1.13,N,BO,4);for(let i=0;i<=4;i++)for(const e of[-.14,.05])O.b(Math.min(L-.1,Math.max(-.1,(L-.1)*i/4+e)),.09,1.13,1.18,N-.12,N+.97,BOIS,O.va('#cdbf97',.12));for(const u of[.4,2.6,4.8,7])O.b(u,.14,.02,1.1,N-.34,N-.16,BOIS,O.va('#5a4030',.2));
  for(const[u,w]of[[1.15,1.25],[5.45,1.15]]){O.fen(u,w,N+.03,2.15,.08,'#5a4231',{});volets(O,u,w,N+.03,2.15,.62,VO)}
  // attique de bois : festons de planches au pied, deux fenêtres, jambes jumelées
  O.b(0,L,0,.05,B-.05,B+.12,BOIS,'#54402f');fin(()=>{for(let u=.04;u<L-.1;u+=.24)O.b(u,.2,.0,.045,B-.17-.05*rn(),B,BOIS,O.va(BR,.2));for(let y=B+.14;y<toitY(S,L/2,0)-.35;y+=.18)O.b(0,L,0,.016,y,y+.165,BOIS,O.va(BR,.24))});
  for(const[u,w]of[[1.6,.8],[5.7,.9]]){O.fen(u,w,B+.4,1.25,.09,'#4a3527',{});O.b(u+.08,w-.16,.09,.1,B+.46,B+.85,BOIS,'#4f8a72')}
  caisson(S,O,0,L,1.42,'#54402f','#7d5e45');O.b(0,L,1.2,1.38,toitY(S,L/2,1.3)-.52,toitY(S,L/2,1.3)-.34,BOIS,'#54402f');for(const u of[.2,.85,2.75,3.35,5.0,5.6,7.2,7.75])jambe(S,O,u,B-.1,1.3,toitY(S,L/2,1.3)-.42,'#74563f');desc(S,.1,A,toitY(S,.1,.1)-.4,.1,'#8d7a68');
  // boutique : piles et soubassement de pierre, menuiseries claires, deux bandeaux rouges
  for(const[u,w]of[[0,.5],[7.05,L-7.05]])face(S,u,w,A-.4,N-.2,.05,ST,'#8f8a80');for(const[u,w]of[[.5,2.3],[4.1,2.95]])face(S,u,w,A-.4,A+.62,.05,ST,'#8f8a80');
  baie(O,.5,2.3,A+.65,2.1,'#ddd9d0',{n:2,sd:.04});baie(O,2.9,1.05,A+.12,2.63,'#ddd9d0',{sd:.04});baie(O,4.1,2.9,A+.65,2.1,'#ddd9d0',{n:3,sd:.04});
  for(const u of[.35,4.6]){O.b(u,2.6,.02,.45,A+2.6,A+3,CIMENT,'#a3202a');ens(S,u+.75,1.15,A+2.62,A+2.98,.465,'yb_esf')}O.b(3.05,1.45,.02,.1,A+2.8,A+3.15,BOIS,'#4a3427')},
 // ================================================ 736 : façade blanche étroite, grand avant-toit, balcon rustique
 yb_bouquet(){graine(736);const S=m(6),O=outils(K,S),L=S.L,E=m(5),N=1677.6,B=1682.4,VO='#d3ccbd',BB='#6d6155';
  for(const u of[1.35,4.05,6.8]){O.fen(u,1.05,1681.1,1.15,.08,'#4a3a2e',{});volets(O,u,1.05,1681.1,1.15,.52,VO);O.b(u-.05,1.15,0,.1,1681.02,1681.1,CIMENT,'#cfc8ba');O.fen(u,1.05,N+.03,2.2,.08,'#4a3a2e',{});volets(O,u,1.05,N+.03,2.2,.52,VO)}
  // balcon : garde-corps de branches croisées
  dalle(S,O,-.7,L+.7,0,1.05,N,.17,'#6a5a4c',BOIS);O.b(-.7,L+.7,.97,1.05,N+.9,N+.98,BOIS,BB);O.b(-.7,L+.7,.98,1.04,N+.12,N+.18,BOIS,BB);O.b(-.7,L+.7,.98,1.03,N+.52,N+.57,BOIS,BB);for(let i=0;i<=7;i++){const u=-.7+(L+.6)*i/7;O.b(u,.1,.96,1.06,N,N+1,BOIS,O.va(BB,.2));if(i<7)for(const s of[0,1]){const w=(L+.6)/7,a=S.V,y=N+.18,h=.72,p=s?y+h:y,q=s?y:y+h,k=1.012+.012*s;Q(a(u+.1,p-.03,k),a(u+w,q-.03,k),a(u+w,q+.04,k),a(u+.1,p+.04,k),BOIS,O.va(BB,.25))}}for(const x of[-.7,L-.06])O.b(x,.06,.02,.97,N+.9,N+.98,BOIS,BB);
  // haut de bois sombre : trois baies en retrait, écriteau effacé, pannes à bouts clairs
  O.b(.0,L,0,.05,B-.06,B+.12,BOIS,'#3a2c24');fin(()=>{for(let y=B+.14;y<toitY(S,L/2,0)-.4;y+=.2)O.b(0,L,0,.018,y,y+.185,BOIS,O.va('#4a3930',.28))});for(const u of[1.5,4.1,6.7])O.b(u,1.25,.0,.03,B+1.3,Math.min(B+2.6,toitY(S,u+.6,0)-.45),BOIS,'#1f1713');
  O.b(1.5,L-1.9,.05,.1,B+.5,B+1.08,CIMENT,'#b9b2a4');
  for(let i=0;i<8;i++){const u=.1+(L-.35)*i/7,y=toitY(S,u+.1,1.1)-.34;O.b(u,.17,0,1.12,y-.18,y,BOIS,O.va('#3f2f26',.2));O.b(u+.01,.15,1.12,1.14,y-.17,y-.01,CIMENT,'#b8ab97')}
  for(let i=0;i<9;i++){const y=B+.3+i*.3;if(y<toitY(S,L-.2,0)-.6)O.b(L-.32,.3,0,.3+.07*i,y,y+.2,BOIS,O.va('#5b4636',.25))}
  // pignon est au-dessus du Sapet : bande de tôle bleue sous la rive
  for(let i=0;i<10;i++){const a=E.L*i/10,b=E.L*(i+1)/10,k=.03,y=toitY(E,a,-.1)-.12,z=toitY(E,b,-.1)-.12;quad(E.V(a,y-.34,k),E.V(b,z-.34,k),E.V(b,z,k),E.V(a,y,k),ME,H('#4f8fae'))}
  // rez-de-chaussée derrière les parasols : supposé
  baie(O,.5,2.7,A+.65,2.4,'#5a4636',{n:2,sd:.05});baie(O,3.7,1.1,A+.45,2.6,'#5a4636',{sd:.05});baie(O,5.3,3.3,A+.65,2.4,'#5a4636',{n:3,sd:.05})},
 // ================================================ 1649 : bardage presque noir sous un toit en appentis, volets clairs
 yb_brun(){graine(1649);const S=m(8),O=outils(K,S),W=m(9),P=outils(K,W),VO='#bdbab2',y=1677.45,SO='#463a33';
  const lam=(M,O,L,y0)=>fin(()=>{for(let z=y0;z<toitY(M,0,-.1)-.3;z+=.2){let b=0;while(b<L&&Math.max(toitY(M,b,-.1),0)-.28>z+.18)b+=.25;b=Math.min(b,L);if(b>.4)O.b(0,b,0,.018,z,z+.185,BOIS,O.va(SO,.3))}});lam(S,O,S.L,1677.3);
  for(const u of[.6,3.5,6.4])if(u+1.3<S.L){O.fen(u,1.35,y,1.45,.08,'#2f2722',{});O.volet(u+1.4,1.4,y,1.45,.05,VO,{p:.2})}
  O.b(-.2,S.L+.1,0,1.5,1676.95,1677.12,BOIS,'#3c3029');for(const u of[.1,4.6,S.L-.4])O.b(u,.14,1.3,1.44,A-.2,1676.95,BOIS,'#4a3a30');neige(S,-.1,S.L,.1,1.4,1677.12,.06);
  baie(O,.7,3.6,A+.4,2.7,'#4d3c30',{n:3,sd:.05});baie(O,4.9,1.1,A+.2,2.9,'#4d3c30',{sd:.05});baie(O,6.5,2.8,A+.4,2.7,'#4d3c30',{n:2,sd:.05});
  fin(()=>{for(let z=1679.05;z<toitY(W,W.L/2,-.1)-.3;z+=.2)P.b(0,W.L,0,.018,z,z+.185,BOIS,P.va(SO,.3))});P.b(0,W.L,0,.03,1677.3,1679,CIMENT,'#a7a49d');for(const u of[.35,3.1]){P.fen(u,.95,1677.75,1.1,.11,'#2f2722',{});P.volet(u+1.0,.95,1677.72,1.16,.07,VO,{p:.2})}
  baie(P,.5,2.1,A+.6,2.3,'#4d3c30',{n:2,sd:.05});baie(P,3,2,A+.6,2.3,'#4d3c30',{n:2,sd:.05})},
 yb_734(){graine(734);const W=m(3),P=outils(K,W),L=W.L,SO='#463a33';
  const a=-1.55,l=L+2.9,yt=toitY(W,L/2,-.1)-.3;P.b(a,l,0,.05,1680.3,yt,BOIS,SO);P.b(a,l,0,.05,A-.3,1680.3,CREPI,'#a7a49d');fin(()=>{for(let z=1680.4;z<yt-.1;z+=.2)P.b(a,l,.05,.068,z,z+.185,BOIS,P.va(SO,.3))});P.b(a,l,0,.09,1680.2,1680.36,BOIS,'#3a2e27');
  for(const u of[.7,L-2.1]){P.fen(u,1.1,1677.75,1.15,.13,'#2f2722',{});P.volet(u+1.15,.55,1677.72,1.2,.09,'#bdbab2',{})}for(const u of[.4,L/2+.2])baie(P,u,L/2-.7,A+.55,2.4,'#4d3c30',{k:.07,n:2,sd:.05})},
 // ================================================ 2729 : portique de béton de l'entrée du parking couvert, sous le 730
 yb_garage(){graine(2729);const F=m(0),O=outils(K,F),L=F.L,D=2.55,T=1679.6,y=u=>sol(F,u,.3),BE='#cfc9bd';
  // u depuis le sud : pile pleine, ouverture, pilier nord, linteau
  O.b(0,1.7,-.05,D,y(.8)-.5,T-.2,CREPI,BE);O.b(L-.4,.4,-.05,D,y(L)-.5,T-.2,CREPI,BE);O.b(1.7,L-2.1,D-.3,D,T-.75,T-.2,CREPI,BE);sous(F,1.7,L-2.1,0,D,T-.22,'#b3ada1');
  const p=L-2.95,b=y(L-1.6);O.b(p,2.45,.01,.05,b,b+2.15,METAL,'#6f7274');fin(()=>{for(let z=b+.03;z<b+1.6;z+=.1)O.b(p+.05,2.35,.05,.075,z,z+.088,METAL,O.va('#b9b8b2',.06))});for(const e of[.12,1.3])O.b(p+e,1.03,.05,.07,b+1.66,b+2.06,METAL,'#33373a');
  O.b(2.6,.95,.01,.06,b+1.1,b+1.7,METAL,'#dedcd6');tube([F.V(2.3,b,1.4),F.V(2.3,b+.95,1.4),F.V(3.5,b+.95,.3)],.025,'#4b4e50')}
 }};
