// Valberg, rue Saint-Jean (secteur A) : 2124 (hôtel de pierre), 541 et 1938 (un seul immeuble), 2212 (chalet blanc à escalier extérieur).
// D'après les photos de rue (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche du mur vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={va_enseigne:[0,0,314,160],va_soleil:[318,0,120,120],va_motif:[442,0,190,120]};
export const H=160;
export const dessine=(g,Y)=>{const F='Georgia,"Times New Roman",serif',lo=(x,y,r)=>{g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r*.8,y);g.lineTo(x,y+r);g.lineTo(x-r*.8,y);g.closePath();g.fill()};
 // grand panneau peint, dessiné couché (sa largeur est la hauteur de la bande)
 g.save();g.beginPath();g.rect(0,Y,314,160);g.clip();g.transform(0,1,-1,0,314,Y);g.fillStyle='#7c2a20';g.fillRect(0,0,160,314);g.fillStyle='#c89a4a';g.fillRect(15,15,130,284);
 for(let i=0;i<9;i++)for(const x of[15,145]){g.fillStyle='#7c2a20';g.beginPath();g.arc(x,31+i*31.5,9,0,7);g.fill();g.fillStyle='#e6d9b8';g.beginPath();g.arc(x+(x<80?-5:5),31+i*31.5,3.2,0,7);g.fill()}
 g.fillStyle='#9c2f24';lo(80,74,38);g.fillStyle='#ecd9a0';g.beginPath();g.arc(80,74,15,0,7);g.fill();g.fillStyle='#9c2f24';g.beginPath();g.arc(87,70,13,0,7);g.fill();
 g.textAlign='center';g.fillStyle='#4a1c14';g.font='700 26px '+F;g.fillText('LE',80,146);g.font='700 19px '+F;g.fillText('CHASTELLAN',80,170,116);
 g.fillStyle='#6b3a26';g.beginPath();g.arc(80,204,11,0,7);g.fill();g.beginPath();g.moveTo(80,212);g.lineTo(106,284);g.lineTo(54,284);g.closePath();g.fill();g.restore();
 g.fillStyle='#8f8a80';g.fillRect(318,Y,120,120);g.fillStyle='#d9a033';g.beginPath();for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?42:58;g.lineTo(378+Math.cos(a)*r,Y+60+Math.sin(a)*r)}g.fill();g.fillStyle='#a8372a';g.beginPath();g.arc(378,Y+60,34,0,7);g.fill();g.fillStyle='#e2b045';g.beginPath();g.arc(378,Y+60,25,0,7);g.fill();
 g.fillStyle='#7c2a20';g.fillRect(442,Y,190,120);g.strokeStyle='#d0a040';g.lineWidth=4;g.strokeRect(452,Y+10,170,100);g.fillStyle='#d0a040';lo(537,Y+60,36);g.fillStyle='#7c2a20';lo(537,Y+60,20);g.fillStyle='#d0a040';lo(480,Y+60,14);lo(594,Y+60,14)};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,quad=K.quad;
 const V2=(M,a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // dalle de balcon : dessus, nez et dessous, un peu de neige au bord
 const dalle=(M,O,u,w,k0,k1,y,c='#a09a90',e=.2)=>{O.b(u,w,k0,k1,y-e,y,CIMENT,c);if(k1-k0>.5)neige(M,u+.1,w-.2,Math.max(k0+.35,k1-.4),k1-.1,y,.05)};
 // garde-corps de bois tourné ; un large ais ajouré au milieu de chaque demi-travée ; retours vers le mur
 const tourne=(M,O,u,w,k,y,c,o={})=>{const h=o.h??1.05,{b,va}=O,col=lin(c),J=K.K0?.quad??quad;b(u,w,k-.08,k,y+h-.07,y+h,BOIS,va(c,.1));b(u,w,k-.07,k-.01,y+.09,y+.16,BOIS,va(c,.1));
  const nb=Math.max(1,Math.round(w/3.2));for(let j=0;j<=nb;j++)b(Math.min(u+w-.1,u+w*j/nb),.1,k-.09,k+.01,y,y+h+.03,BOIS,va(c,.1));
  const larges=[];for(let j=0;j<nb*2;j++)larges.push(u+w*(j+.5)/nb/2);
  fin(()=>{for(const x of larges){b(x-.13,.26,k-.06,k-.03,y+.16,y+h-.07,BOIS,va(c,.15));for(const f of[.35,.62])b(x-.035,.07,k-.03,k-.026,y+h*f,y+h*f+.09,BOIS,'#1c1310')}
   const n=Math.round(w/.13);for(let j=1;j<n;j++){const x=u+w*j/n;if(larges.some(a=>Math.abs(a-x)<.17))continue;const q=sc(col,.8+.35*rn());for(const[a,z,l]of[[.16,.42,.022],[.42,.7,.036],[.7,h-.07,.022]])V2(M,M.V(x-l,y+a,k-.045),M.V(x+l,y+a,k-.045),M.V(x+l,y+z,k-.045),M.V(x-l,y+z,k-.045),BOIS,q)}});
  if(o.ret!==0)for(const[x,i]of[[u,1],[u+w-.06,2]])if((o.ret??3)&i){b(x,.06,0,k,y+h-.07,y+h,BOIS,va(c,.1));b(x,.06,0,k,y+.09,y+.16,BOIS,va(c,.1));fin(()=>{for(let q=.13;q<k-.08;q+=.13)V2(M,M.V(x+.03,y+.16,q-.03),M.V(x+.03,y+.16,q+.03),M.V(x+.03,y+h-.07,q+.03),M.V(x+.03,y+h-.07,q-.03),BOIS,sc(col,.8+.3*rn()))})}};
 // garde-corps sombre de planches verticales, jupe découpée sous la dalle
 const planches=(M,O,u,w,k,y,c,o={})=>{const{b,va}=O,h=o.h??1.05,j0=o.j??.26;b(u,w,k-.09,k+.02,y+h-.05,y+h,BOIS,va(c,.1));b(u,w,k-.06,k-.035,y-j0*.6,y+h-.05,BOIS,sc(lin(c),.75));
  fin(()=>{const n=Math.max(1,Math.round(w/.15));for(let j=0;j<n;j++)b(u+w*j/n+.006,w/n-.012,k-.035,k,y-j0*(j%2?.72:1),y+h-.05,BOIS,va(c,.28))})};
 // le même, perpendiculaire au mur (joue)
 const joue=(M,O,x,k0,k1,y,c,o={})=>{const{b,va}=O,h=o.h??1.05,j0=o.j??.26;b(x,.05,k0,k1,y-j0*.6,y+h-.02,BOIS,va(c,.1));fin(()=>{for(let k=k0+.15;k<k1;k+=.15)for(const s of[-.004,.05])b(x+s,.004,k-.007,k+.007,y-j0*.6,y+h-.05,BOIS,sc(lin(c),.4))})};
 const toit=(M,u,e=.2)=>K.yR(...M.at(u,-.1))-e;
 // lettre en relief : pièces convexes à quatre coins (repère de la lettre, 0..1), chant coloré
 const lettre=(M,u,y,w,h,k0,k1,P,cf,cc)=>{for(const p of P){const q=p.map(([a,b])=>[u+a*w,y+b*h]),f=k=>q.map(c=>M.V(c[0],c[1],k)),A=f(k0),B=f(k1);Q(B[0],B[1],B[2],B[3],METAL,lin(cf));for(let i=0;i<4;i++){const j=(i+1)%4;Q(A[i],A[j],B[j],B[i],METAL,lin(cc))}}};
 const re=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]],OO=[...Array(12)].map((_,i)=>{const p=(a,r)=>[.5+Math.cos(a)*.5*r[0],.5+Math.sin(a)*.5*r[1]],a=i*Math.PI/6,z=a+Math.PI/6,E=[1,1],I=[.52,.6];return[p(a,E),p(z,E),p(z,I),p(a,I)]});
 const L_={H:[re(0,0,.24,1),re(.76,0,1,1),re(.24,.4,.76,.6)],O:OO,T:[re(0,.8,1,1),re(.38,0,.62,.8)],E:[re(0,0,.24,1),re(.24,.8,1,1),re(.24,.41,.85,.6),re(.24,0,1,.2)],L:[re(0,0,.24,1),re(.24,0,1,.2)]};
 // volée droite pleine de bois ou de ciment
 const volee=(M,O,u0,u1,y0,y1,k0,k1,c)=>{const n=Math.max(2,Math.round(Math.abs(y1-y0)/.175)),s=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+s*i,y=y0+(y1-y0)*(i+(y1<y0?0:1))/n,u=Math.min(a,a+s),w=Math.abs(s);O.b(u,w,k0,k1,y-.3,y,CIMENT,O.va(c,.08));pas(M,u,w,k0,k1,y);neige(M,u+.02,w-.04,k0+.04,k1-.04,y,.04)}};
 // garde-corps rampant de planches ajourées : de (u0,y0) à (u1,y1)
 const rampe=(M,O,u0,y0,u1,y1,k,c,h=.95)=>{const a=u0<u1?[u0,y0,u1,y1]:[u1,y1,u0,y0],f=u=>a[1]+(a[3]-a[1])*(u-a[0])/(a[2]-a[0]),bar=(d0,d1)=>O.b(a[0],a[2]-a[0],k-.05,k,a[1]+d0,a[1]+d1,BOIS,O.va(c,.1),a[3]+d0,a[3]+d1);bar(h-.07,h);bar(.05,.12);for(const u of[a[0],a[2]-.09])O.b(u,.09,k-.07,k+.02,f(u)-.05,f(u)+h+.05,BOIS,O.va(c,.1));
  fin(()=>{const n=Math.round((a[2]-a[0])/.17);for(let j=0;j<n;j++){const u=a[0]+(a[2]-a[0])*(j+.5)/n;O.b(u-.055,.11,k-.035,k-.012,f(u)+.12,f(u)+h-.07,BOIS,O.va(c,.25))}})};
return{
 // ------------------------------------------------ 2124 : hôtel de pierre, tour à droite
 va_hotel(){graine(2124);const F=[0,1684.1,1686.55,1689,1691.45,1693.9,1696.35],C1='#8f4a22',C2='#7b3a2c',C3='#7a5548',VR='#74301f';
  {const M=m(10),O=outils(K,M),{b}=O,B=[[1.2,2],[4.3,2.1],[7.6,2.1],[11,2.2],[13.95,3],[17.6,3.4]],k=.95,bal=(u,w,f,c)=>{dalle(M,O,u,w,-.02,k,F[f]);tourne(M,O,u,w,k,F[f],c)};
   bal(1.2,19.8,1,C1);for(const f of[2,3])for(const[u,w]of B)bal(u,w,f,C2);for(const i of[2,3,4,5])bal(...B[i],4,i>3?C3:C2);for(const i of[4,5])bal(...B[i],5,C3);bal(13.95,7.05,6,C3);
   // corbeaux de pierre sous les dalles, retours du balcon filant
   for(const u of[1.0,3.6,6.9,10.2,13.4,17.2,20.8])b(u,.24,-.02,.7,F[1]-.55,F[1]-.2,PIERRE,O.va('#8a8479',.15),F[1]-.4,F[1]-.2);
   // pilier d'angle de la tour : gros blocs à peine saillants
   {let y=1681,j=0;while(y<F[1]-.3){const h=.42+.12*rn();b(13.32+(j%2)*.04,1.16-(j%2)*.1,-.02,.07,y+.012,Math.min(y+h,F[1]-.22)-.012,PIERRE,O.va('#918b80',.22));y+=h;j++}}
   // fonds des quatre renfoncements : enduit, porte de bois
   const fond=(u,w,y,h,p,pw,ph,c,vi)=>{const R_=-.9+.06;b(u+.01,w-.02,R_-.03,R_,y,y+h-.02,CIMENT,'#b3aa9b');if(vi){b(p-.09,pw+.18,R_,R_+.05,y,y+ph+.09,BOIS,O.va(c,.1));for(const s of[0,1]){const x=p+s*pw/2;b(x+.02,pw/2-.04,R_+.05,R_+.075,y+.04,y+.55,BOIS,O.va(c,.12));O.vitre(x+.05,pw/2-.1,y+.6,ph-.68,R_+.06,.3)}}else{O.ais(p,pw,y+.03,ph,R_+.05,c,.14);b(p-.08,.08,R_,R_+.07,y,y+ph+.08,BOIS,O.va(c,.1));b(p+pw,.08,R_,R_+.07,y,y+ph+.08,BOIS,O.va(c,.1));b(p-.08,pw+.16,R_,R_+.07,y+ph+.03,y+ph+.11,BOIS,O.va(c,.1))}};
   fond(1.2,2,1681.63,2.24,1.65,1.1,2,'#8a5230',1);fond(4.4,2,1681.43,2.44,4.7,1,2.05,'#7d4a2c');fond(7.8,2.2,1681.31,2.54,8.35,1,2.05,'#7d4a2c');fond(11.2,2.1,1681.21,2.64,11.4,1.7,2.15,'#a85f2c',1);
   fin(()=>b(10.55,.3,0,.12,1682.3,1682.75,METAL,'#b9bab6'));
   // porche vitré de l'entrée, voûte de bardeaux
   {const a=18.6,w=3.1,D=2.5,y0=1680.8,e=1682.9,N='#4a3022',mo=(u,k,l=.12)=>b(u,l,k-.12,k,y0-.3,e,BOIS,O.va(N,.1));
    for(const u of[a,a+1.38,a+2.4,a+w-.12])mo(u,D);b(a,w,D-.12,D,e-.12,e+.06,BOIS,N);b(a,w,.0,D+.05,y0-.35,y0+.02,CIMENT,'#9b958b');
    const pan=(u,l,p)=>{b(u,l,D-.08,D-.04,y0,y0+(p?.45:.9),BOIS,O.va(N,.1));O.vitre(u,l,y0+(p?.45:.9),e-.12-y0-(p?.45:.9),D-.06,.35)};pan(a+.12,1.26,0);pan(a+1.5,.44,1);pan(a+1.96,.44,1);b(a+1.93,.05,D-.09,D-.03,y0,e-.1,BOIS,N);pan(a+2.52,.46,0);
    for(const[x,s]of[[a,-1],[a+w-.1,1]]){b(x,.1,0,D-.1,y0-.3,y0+.9,BOIS,O.va(N,.1));b(x,.1,0,D-.1,e-.12,e+.06,BOIS,N);b(x,.1,D/2-.05,D/2+.05,y0+.9,e-.1,BOIS,N);const p=x+(s<0?.03:.07),A=[M.V(p,y0+.9,0),M.V(p,y0+.9,D-.1),M.V(p,e-.12,D-.1),M.V(p,e-.12,0)],c=lin('#2a3036');V2(M,...A,METAL,c)}
    const n=10,P=j=>{const t=j/n*2-1;return[a+w/2+t*(w/2+.18),e+.06+.5*(1-t*t)]};for(let j=0;j<n;j++){const p=P(j),q=P(j+1),c=O.va('#5b4433',.15);Q(M.V(p[0],p[1],D+.25),M.V(q[0],q[1],D+.25),M.V(q[0],q[1],0),M.V(p[0],p[1],0),BOIS,c);Q(M.V(q[0],q[1]-.05,D+.2),M.V(p[0],p[1]-.05,D+.2),M.V(p[0],p[1]-.05,0),M.V(q[0],q[1]-.05,0),BOIS,sc(c,.5));Q(M.V(p[0],e,D),M.V(q[0],e,D),M.V(q[0],q[1]-.03,D),M.V(p[0],p[1]-.03,D),BOIS,O.va(N,.15));if(j>2&&j<7)neige(M,p[0],q[0]-p[0],.05,D+.15,Math.min(p[1],q[1]),.08)}
    for(const u of[a+.06,a+w-.06]){b(u-.07,.14,D,D+.14,1682.3,1682.55,METAL,'#d8cfa8');b(u-.09,.18,D-.01,D+.16,1682.55,1682.6,METAL,'#23211f')}
    X.choc(M,[[a,0],[a,D],[a+w,D],[a+w,0]],y0-.3,e);
    // bacs à petits conifères
    for(const[u,q]of[[a-.95,1.5],[a-.1,3.1]]){const y=K.hAt?K.hAt(...M.at(u+.3,q)):y0;b(u,.6,q-.3,q+.3,y-.1,y+.45,BOIS,'#6a4a34');X.pots(M,u+.05,.5,q,y+.42,[.9,.24,[.35,.6,.35]])}}}
  {const M=m(9),O=outils(K,M),{b}=O;
   [...'HOTEL'].forEach((c,i)=>lettre(M,.75,1699.5-i*1.56,1.3,1.3,.03,.27,L_[c],'#ece9e2','#7a2620'));
   M.ens(2.4,1,1691.5,1692.5,.03,['va_soleil']);
   {const u=1.4,w=2.8,y0=1685.5,y1=1691,k=.05;b(u-.04,w+.08,0,k-.01,y0-.04,y1+.04,CIMENT,'#7c2a20');X.ensV(M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),M.V(u,y0,k),['va_enseigne'])}
   for(let f=0;f<5;f++){const y=1684.5+f*2.45;if(y+1.75>toit(M,13.6)-.1)break;b(11,2.5,0,.03,y,y+1.6,BOIS,'#7c2a20');M.ens(11,2.5,y,y+1.6,.04,['va_motif']);for(const v of[y-.09,y+1.6])b(10.92,2.66,-.02,.09,v,v+.09,CIMENT,'#dcd8ce')}
   // volets clairs ouverts des fenêtres du fond, grand panneau brun, appuis
   for(const[u,y,w,h]of[[19.2,1684.6,1.1,1.1],[22.4,1684.6,1.1,1.1],...[0,1,2,3].map(j=>[18.6+j*3.1,1687.1,1,1.1])]){O.volet(u-w/2-.03,w/2,y,h,.045,'#cbbd9f',{bar:0,p:.16});O.volet(u+w+.03,w/2,y,h,.045,'#cbbd9f',{bar:0,p:.16});b(u-.08,w+.16,-.02,.08,y-.07,y,CIMENT,'#b7b0a2')}
   b(24.6,2,0,.05,1684.4,1686,BOIS,'#5d4030');for(let f=0;f<6;f++)b(6.02,1.31,-.02,.08,1684.33+f*2.45,1684.4+f*2.45,CIMENT,'#b7b0a2');
   tube([M.V(6.2,1684.05,.09),M.V(27,1684.05,.09)],.07,'#8b8d8c',1,7);tube([M.V(15.6,1684,.09),M.V(15.6,1681.1,.09)],.045,'#dcdad4')}
  {const M=m(11),O=outils(K,M),{b}=O;for(const[u,y]of[[2.1,1685.5],[5.9,1685.3],[2.2,1687.8],[6,1687.7]])b(u-.08,1.21,-.02,.08,y-.07,y,CIMENT,'#b7b0a2');
   for(const u of[.8,3.4,6,8.6]){const y=toit(M,u);b(u-.1,.2,-.02,1.6,y-.32,y-.1,BOIS,'#4a3226');tube([M.V(u,y-1.3,.02),M.V(u,y-.3,1.2)],.08,'#4a3226',0,4)}
   // clôture de planches devant le mur
   for(let u=0;u<M.L-.5;u+=1.5){const w=Math.min(1.5,M.L-.4-u),y=K.hAt?K.hAt(...M.at(u+w/2,2.5)):1681.9;b(u,.1,2.4,2.5,y-.2,y+1.72,BOIS,O.va('#6e5240',.15));O.b(u,w,2.5,2.525,y+.06,y+1.7,BOIS,O.va('#7d5e48',.12));fin(()=>O.ais(u,w,y+.06,1.64,2.55,'#7d5e48',.18,.02))}X.choc(M,[[0,2.5],[M.L-.4,2.5]],1681.5,1683.6)}},
 // ------------------------------------------------ 541 et 1938 : un seul immeuble ; s = u+1.6 (côté 7), u+10 (côté 5)
 va_clos(){graine(541);const N='#3b302b',E='#cfc6b4',F=[1684.25,1686.85,1689.45];
  {const M=m(7),O=outils(K,M),{b}=O,k=1.12,A=m(0),OA=outils(K,A),l=2.6;
   for(const y of F){dalle(M,O,-1.3,4.7,-.02,k,y,'#8f887b');dalle(A,OA,A.L-l,l+.01,-.02,1.3,y,'#8f887b');planches(M,O,-1.3,4.7,k,y,N);joue(M,O,3.38,0,k,y,N);planches(A,OA,A.L-l,l+k,1.3,y,N);joue(A,OA,A.L-l,0,1.3,y,N)}
   const po=(u,q,e=.16)=>b(u-e/2,e,q-e,q,1681.4,toit(M,Math.max(.1,u),.12)-(q>.5?.02:0),BOIS,O.va(N,.1));po(-1.24,k+.03);po(3.3,k+.03);po(3.56,k+.03);
   // vitrage en triangle sous le toit
   {const y0=1692.1,p=[.4,2.4],t=p.map(u=>Math.min(toit(M,u,.35),1693.6));Q(M.V(p[0],y0,.03),M.V(p[1],y0,.03),M.V(p[1],t[1],.03),M.V(p[0],t[0],.03),METAL,lin('#2b3238'));for(const u of[p[0],1.4,p[1]])b(u-.04,.08,0,.06,y0,Math.min(toit(M,u,.33),1693.6),BOIS,N);b(p[0]-.04,p[1]-p[0]+.08,0,.07,y0-.08,y0,BOIS,N)}
   // gaine haute enduite, plus haute que le toit
   const g=8.4;b(6.4,g-6.4,-.4,2.25,1681.2,1696.85,CIMENT,E,1681.2,1696.6);b(6.34,g-6.28,-.4,2.31,1696.85,1696.95,CIMENT,'#a39c8e',1696.6,1696.7);neige(M,6.4,g-6.4,-.3,2.2,1696.75,.2);X.choc(M,[[6.4,0],[6.4,2.25],[g,2.25],[g,0]],1681,1696);
   for(const u of[.1,2.4])b(u-.1,.2,0,1.15,toit(M,u)-.3,toit(M,u)-.08,CIMENT,'#dcd6ca')}
  {const M=m(5),O=outils(K,M),{b}=O,k=1.1,A=m(4),OA=outils(K,A),l=3;
   for(const y of F){planches(M,O,.4,4.55,.06,y,N,{j:.16});b(3.7,1.1,.0,.04,y+.02,y+1,BOIS,sc(lin(N),.8))}
   for(const y of F)b(2.72,.16,-.14,.02,y,y+2.3,BOIS,O.va(N,.1));
   const w=M.L-8.1+1.25;for(const y of F.slice(0,2)){dalle(M,O,8.1,w,-.02,k,y,'#8f887b');planches(M,O,8.1,w,k,y,N);joue(M,O,8.1,0,k,y,N);dalle(A,OA,0,l,-.02,1.25,y,'#8f887b');planches(A,OA,-k,l+k,1.25,y,N);joue(A,OA,l-.05,0,1.25,y,N)}
   const po=(u,q)=>b(u-.08,.16,q-.16,q,1681.4,toit(M,Math.min(M.L-.1,u),.12)-(u>M.L?(u-M.L)*.4:0),BOIS,O.va(N,.1));po(7.86,k+.03);po(8.12,k+.03);po(M.L+1.2,k+.03);
   for(const u of[1.4,5,8.6,M.L-.2])b(u-.1,.2,0,1.15,toit(M,u)-.3,toit(M,u)-.08,CIMENT,'#dcd6ca')}},
 // ------------------------------------------------ 2212 : chalet blanc, trois balcons, escalier extérieur à droite
 va_2212(){graine(2212);const M=m(2),O=outils(K,M),{b}=O,C='#7a5145',G=1680.4,k=1.1,F=[G+3.1,G+5.7,G+8.3];
  for(const y of F){const u=2.6,w=7.85;b(u,w,-.02,k,y-.2,y,CIMENT,'#d6d0c4');neige(M,u+.1,w-.2,k-.4,k-.1,y,.05);const h=1;b(u,w,k-.07,k+.03,y+h-.06,y+h,BOIS,O.va(C,.1));b(u,w,k-.05,k,y+.06,y+.13,BOIS,O.va(C,.1));for(let x=u;x<u+w+.1;x+=w/4)b(Math.min(x,u+w-.1),.1,k-.08,k+.02,y-.1,y+h,BOIS,O.va(C,.1));
   fin(()=>{const n=Math.round(w/.2);for(let j=0;j<n;j++){const x=u+w*(j+.5)/n;b(x-.075,.15,k-.03,k-.005,y+.02,y+h-.06,BOIS,O.va(C,.22));b(x-.02,.04,k-.005,k-.002,y+.48,y+.62,BOIS,'#1c1310')}});
   for(const x of y===F[0]?[u]:[u,u+w-.05]){b(x,.05,0,k,y+h-.06,y+h,BOIS,O.va(C,.1));b(x+.01,.03,0,k-.05,y+.08,y+h-.06,BOIS,O.va(C,.15))}}
  // escalier : du bout droit du premier balcon vers un palier, puis retour vers la gauche jusqu'au sol
  const S='#a39d92',yp=G+1.2,g=K.hAt?K.hAt(...M.at(11.7,1.6)):G+.15;volee(M,O,10.4,12.9,F[0],yp,.08,1,S);b(12.9,1.2,.02,2,g-.4,yp,CIMENT,S);pas(M,12.9,1.2,.02,2,yp);neige(M,12.95,1.1,.1,1.9,yp,.06);volee(M,O,12.9,11.65,yp,g+.05,1.08,2,S);
  rampe(M,O,10.4,F[0],12.9,yp,1.05,C);rampe(M,O,11.65,g+.1,12.9,yp,2.02,C);b(12.9,1.2,1.97,2.02,yp+.05,yp+.95,BOIS,O.va(C,.1));b(14.06,.05,.02,2.02,yp+.05,yp+.95,BOIS,O.va(C,.1));for(const q of[[14,2],[12.9,2]])b(q[0],.1,1.94,2.04,yp-.05,yp+1.02,BOIS,O.va(C,.1));
  X.choc(M,[[14.1,0],[14.1,2.02],[12.9,2.02],[11.65,2.02]],G-.2,yp+1);
  fin(()=>b(13.55,.34,2.03,2.2,yp-.35,yp-.05,METAL,'#c9c4b6'));
  // petit auvent de tuiles au-dessus de la porte vitrée, volets orangés, store replié
  {const u=.6,w=1.9,y=G+2.55;Q(M.V(u,y,.9),M.V(u+w,y,.9),M.V(u+w,y+.38,0),M.V(u,y+.38,0),BOIS,lin('#8a5a44'));Q(M.V(u+w,y-.05,.9),M.V(u,y-.05,.9),M.V(u,y+.32,0),M.V(u+w,y+.32,0),BOIS,lin('#4a3226'));b(u,w,.86,.92,y-.1,y+.01,BOIS,'#5a3a2c');for(const x of[u+.1,u+w-.2])b(x,.1,0,.85,y-.12,y-.02,BOIS,'#5a3a2c')}
  for(const x of[.42,2.12])O.volet(x,.54,G+.22,2.05,.045,'#a8602f',{bar:[.2,.8]});
  b(3.6,4.6,.02,.2,F[0]-.55,F[0]-.4,METAL,'#d9d3c6');
  for(const u of[.4,3.6,7.1,10.6,13.8]){const y=toit(M,Math.min(M.L-.1,u));b(u-.1,.2,0,.55,y-.32,y-.12,BOIS,'#e2ddd2')}}
}};
