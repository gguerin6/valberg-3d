// Place San-Bastia et rue Napoléon III, côté sud : 2309, 2310, 2311 et son aile 2743, 2313, 808 et le sol entre elles.
// D'après les vues à pied de juillet 2015 (regard seulement), calées sur le laser à 30 cm près environ. Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
// Appelé par b2_e.js, qui prête sa boîte à outils (T).
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ME=4,PT=9,ZINC='#858a8c',NOIR='#1f1e1d';
export const sanBastia=(K,X,m,T)=>{const{neige,pas,fin,tube,choc,vol,pots}=X,{haut,sol,bas,moel,angle,enduit,cadre,cable,descente,ouvre,ferme,fen,porte,fleurs,boite,chevrons,rep}=T,quad=K.quad;
 // garde-corps de fer : main courante plate, lisse et volutes dessous, barreaux ; p : pieds [x,y,z]
 const fer=(p,o={})=>{const h=o.h??.9,c=o.c??NOIR;for(let i=1;i<p.length;i++){const a=p[i-1],e=p[i],M=rep([a[0],a[2]],[e[0]-a[0],e[2]-a[2]]),L=M.L,O=outils(K,M),y=u=>a[1]+(e[1]-a[1])*u/L,li=(v,d,k)=>O.b(0,L,-k,k,y(0)+v,y(0)+v+d,METAL,c,y(L)+v,y(L)+v+d);
   li(h-.022,.022,.024);li(h-.17,.012,.007);li(.08,.014,.009);const n=Math.max(1,Math.round(L/1.35));for(let j=0;j<=n;j++){const u=Math.min(L-.012,Math.max(.012,L*j/n));O.b(u-.012,.024,-.012,.012,y(u)-.05,y(u)+h-.02,METAL,c)}
   fin(()=>{const q=Math.max(2,Math.round(L/.125));for(let j=1;j<q;j++){const u=L*j/q;O.b(u-.006,.012,-.006,.006,y(u)+.09,y(u)+h-(o.vol===0?.02:.165),METAL,c)}if(o.vol!==0)for(let j=0;j<=n;j++)for(const[d,s]of[[-.22,1],[-.1,-1],[.1,1],[.22,-1]]){const u=L*j/n+d;if(u>.05&&u<L-.05)vol(M,u,y(u)+h-.092,.052,0,s,lin(c))}});
   if(o.choc!==0)choc(M,[[0,0],[L,0]],Math.min(a[1],e[1])-.1,Math.max(a[1],e[1])+h)}};
 // rampe de bois sur barreaux carrés ; p : pieds [x,y,z]
 const bois=(p,h=.95,c='#6b4a33')=>{for(let i=1;i<p.length;i++){const a=p[i-1],e=p[i],M=rep([a[0],a[2]],[e[0]-a[0],e[2]-a[2]]),L=M.L,O=outils(K,M),y=u=>a[1]+(e[1]-a[1])*u/L;O.b(-.03,L+.06,-.04,.04,y(0)+h-.06,y(0)+h,BOIS,O.va(c),y(L)+h-.06,y(L)+h);O.b(0,L,-.02,.02,y(0)+.1,y(0)+.15,BOIS,O.va(c),y(L)+.1,y(L)+.15);
   for(const u of[.03,L-.03])O.b(u-.035,.07,-.035,.035,y(u)-.05,y(u)+h-.03,BOIS,O.va(c));fin(()=>{const q=Math.max(2,Math.round(L/.14));for(let j=1;j<q;j++){const u=L*j/q;O.b(u-.014,.028,-.012,.012,y(u)+.12,y(u)+h-.05,BOIS,O.va(c,.3))}});choc(M,[[0,0],[L,0]],Math.min(a[1],e[1])-.1,Math.max(a[1],e[1])+h)}};
 // jardinière de lames de bois, coins croisés
 const bac=(M,u,w,k0,k1,y,h,o={})=>{const O=outils(K,M),n=Math.round(h/.115);for(let j=0;j<n;j++){const s=j%2?.035:0,c=()=>O.va('#a2795a',.2);O.b(u-s,w+2*s,k1-.045,k1,y+j*h/n+.004,y+(j+1)*h/n-.004,BOIS,c());O.b(u-s,w+2*s,k0,k0+.045,y+j*h/n+.004,y+(j+1)*h/n-.004,BOIS,c());for(const v of[u,u+w-.045])O.b(v,.045,k0+.045-(j%2?0:.08),k1-.045+(j%2?0:.08),y+j*h/n+.004,y+(j+1)*h/n-.004,BOIS,c())}
  M.b(u+.04,w-.08,k0+.04,k1-.04,y,y+h-.05,PT,'#3b3026');neige(M,u+.05,w-.1,k0+.05,k1-.05,y+h-.05,.08);// feuillage, puis petites fleurs éparses
  for(const f of k1-k0>.45?[.3,.7]:[.5])pots(M,u+.05,w-.1,k0+(k1-k0)*f,y+h-.08,[.34+.1*rn(),.25,[.40+.12*rn(),.62+.1*rn(),.27]]);for(let i=0,n=o.n??Math.round(w*4);i<n;i++)pots(M,u+.08+rn()*(w-.26),.1,k0+(k1-k0)*(.2+.6*rn()),y+h+.1+rn()*.14,[.12,.085,(o.fl??[[1.6,.5,.75]])[i%(o.fl?.length??1)]]);choc(M,[[u,k0],[u+w,k0],[u+w,k1],[u,k1],[u,k0]],y-.2,y+h)};
 // porte à deux vantaux et panneaux moulurés
 const panneaux=(M,O,h,c,o={})=>{const k=o.k??-.1,v=o.v??2,w=h.w/v,{b,va}=O;for(let i=0;i<v;i++){const x=h.u+i*w+.006,z=w-.012;b(x,z,k-.04,k-.012,h.y,h.y+h.h,BOIS,va(c,.08));for(const a of[x,x+z-.09])b(a,.09,k-.012,k,h.y,h.y+h.h,BOIS,va(c,.08));for(const f of o.f??[0,.36,.52,.94])b(x+.09,z-.18,k-.012,k,h.y+h.h*f,h.y+h.h*f+(f===0?.16:.1),BOIS,va(c,.08))}
  if(v===2)b(h.u+w-.022,.044,k,k+.014,h.y,h.y+h.h,BOIS,va(c,.08));fin(()=>{const u=o.bo??h.u+w+(v===2?.07:.32);b(u-.035,.07,k,k+.05,h.y+1.0,h.y+1.07,METAL,o.cb??'#9b9c9a')})};
 const g2=(M,y=1400)=>(u,k=.4)=>K.hAt(...M.at(u,k)),V3=(M,u,y,k)=>{const c=M.at(u,k);return[c[0],y,c[1]]};
return{
// ------------------------------------------------ 2311, la maison à la fresque : façade nord sur la rue, pignon et escalier du 44
zj_fresque(){graine(2311);
 {// façade nord : enduit aveugle, taché, deux petites baies et une peinture effacée
  const N=m(0),O=outils(K,N),L=N.L,g=sol(N),top=haut(N,.2),E='#aca28f',c1={u:4.4,w:.45,y:1444.9,h:.56,d:.17,fond:'#17130f'},c2={u:6.3,w:.4,y:1447.35,h:.75,d:.17,fond:'#17130f'};
  peau(N,{u0:0,u1:L,y0:bas(N),top,ho:[c1,c2],s:84,ret:E,dessin:P=>{enduit(P,N,top,g,E,'#8f8470','#d0c5ae',.9);const B=[[-1,1440],[L+1,1440],[L+1,1450],[-1,1450]];P.grain(B,.42);
   // pied au ciment, sombre et irrégulier
   {const l=[];for(let u=-.3;u<=L+.3;u+=.35)l.push([u,g(u)+.62+.5*rn()]);const q=P.bord([[-.4,1439],[L+.4,1439],...l.reverse()],.05);P.poly(q,'#8d887c',.75);P.grain(q,.55);for(let u=0;u<L;u+=.3)P.tache(u,g(u)+.18,.38,.42,'#57524a',.32)}
   for(let i=0;i<9;i++)P.coul(rn()*L,top(3)-.2-rn()*.8,.2+rn()*.5,1.2+rn()*2.6,'#7d7462',.2);
   // trace pâle d'un ancien toit, en biais
   P.trait([[1.9,1444.7],[3.3,1446.0],[5.2,1447.9]],.05,'#d9d0bd',.5);P.trait([[1.95,1444.62],[3.35,1445.9],[5.25,1447.8]],.03,'#8c98a0',.35);
   P.poly(P.bord([[1.7,1444.45],[2.6,1444.5],[2.62,1445.3],[2.15,1445.42],[1.72,1445.25]],.04),'#cbb79c',.55);P.poly(P.bord([[1.86,1444.6],[2.45,1444.62],[2.42,1445.12],[1.9,1445.1]],.05),'#a9826c',.3);
   P.chute([[4.27,1444.8],[4.98,1444.76],[5.02,1445.6],[4.6,1445.66],[4.3,1445.55]],'#9a8d7a',.06);cadre(P,c2,.07,'#9a8d7a',.8);
   P.fend(3.5,1446.6,1.5,-1.2,.005);P.fend(6.0,1447.2,1.1,-1.8,.004)}});
  fin(()=>{O.b(c1.u+.04,.2,-.15,-.08,c1.y,c1.y+.24,CREPI,'#8a4a38');O.b(c1.u+.26,.14,-.16,-.07,c1.y,c1.y+.13,CREPI,'#94826a')});
  chevrons(N,O,'#5b4635',.52,.62);descente(N,.1,g(.1)-.05,top(.1)-.02,ZINC,.08,.42);descente(N,L-.12,g(L)+1.5,top(L)-.02,'#8a7f72',.08,.42);tube([N.V(L-.12,g(L)-.05,.09),N.V(L-.12,g(L)+1.5,.09)],.062,'#cfcac0');
  tube([N.V(-.3,K.yR(...N.at(0,.55))-.1,.58),N.V(L,K.yR(...N.at(L,.55))-.1,.58)],.065,'#7f868a',1,7);cable(N,[[.1,1447.2,.05],[3.6,1447.32,.06],[L,1447.25,.05]],.014)}
 // --- pignon (u depuis l'angle sud-est)
 const G=m(1),O=outils(K,G),{b}=O,L=G.L,g=sol(G,.3),top=haut(G,.2),E='#ada390',BR='#4a2c1f',pf={u:2.87,w:.75,y:1443.43,h:2.14,d:.17,c:'#cfc6b4',fond:'#191512'},f1={u:.88,w:.89,y:1444.27,h:1.18,d:.175,c:'#ddd8cc'},f2={u:2.95,w:.7,y:1446.8,h:1.3,d:.17,c:'#cfc8ba'},fb={u:.89,w:.9,y:1441.47,h:1.3,d:.12,c:'#8d8677'},pb={u:2.41,w:.94,y:1440.79,h:1.85,d:.16,c:'#7d776c',fond:'#120e0b'};
 peau(G,{u0:0,u1:L,y0:Math.min(bas(G),1439.4),top,ho:[pf,f1,f2,fb,pb],s:96,ret:E,dessin:P=>{const z=top(2.1)+.3;P.bo(-1,1438,L+2,z-1436,E);P.grain([[-1,1438],[L+1,1438],[L+1,z+1],[-1,z+1]],.4);P.use(0,L,1440.4,z,'#978b76','#d2c8b2',.9);
  for(let i=0;i<8;i++){const u=rn()*L;P.coul(u,top(u)-.05,.2+rn()*.4,.7+rn()*1.8,'#85796a',.2)}
  // bas du mur : gros enduit gris sombre, bord déchiqueté
  {const q=P.bord([[-.4,1439],[2.5,1439],[2.42,1442.2],[2.1,1442.72],[1.72,1442.62],[1.5,1442.86],[.95,1442.74],[.6,1442.92],[.2,1442.78],[-.4,1442.9]],.09);P.poly(q.map(p=>[p[0]+.01,p[1]-.015]),'#4e483f',.6);P.poly(q,'#7f7a6f');P.grain(q,.85);P.use(0,2.4,1440,1442.7,'#5f5a51','#9c968a',1.6);for(let i=0;i<70;i++){const u=rn()*2.35,y=1440.2+rn()*2.4;P.tache(u,y,.05+rn()*.12,.04+rn()*.09,i%2?'#55504a':'#a49d90',.4)}}
  {const q=P.bord([[2.4,1439],[L+.4,1439],[L+.4,1443.3],[2.4,1443.3]],.04);P.poly(q,'#8f8879',.75);P.grain(q,.6)}
  // entourage de pierres nues autour de la porte
  {const q=P.bord([[2.3,1443.35],[2.36,1444.3],[2.25,1445.1],[2.42,1445.75],[2.9,1445.98],[3.5,1445.9],[3.86,1445.6],[3.8,1444.7],[3.95,1444.0],[3.85,1443.35]],.1);P.poly(q,'#8b8170');P.grain(q,.7);moel(P,2.3,3.9,1443.4,1445.9,.27,['#a89a80','#8f8672','#b7aa90','#7d7565','#9c8a6b'],{vide:.04,no:[{u:2.8,w:.89,y:1443.3,h:2.35}]})}
  // peintures effacées : cadres roses, frise en dents sous la rive nord, demi-cercle pâle
  for(const h of[f1,f2])cadre(P,h,.17,'#c9a392',.32);P.poly(P.bord([[2.72,1446.7],[3.86,1446.72],[3.9,1448.2],[3.3,1448.34],[2.74,1448.2]],.06),'#dad4c6',.72);
  {const A=[3.66,1449.0],B=[4.86,1447.9],n=16,d=[(B[0]-A[0])/n,(B[1]-A[1])/n];for(let i=0;i<n;i++){const u=A[0]+d[0]*i,y=A[1]+d[1]*i;P.poly([[u,y],[u+d[0],y+d[1]],[u+d[0]-.1,y+d[1]-.14],[u-.1,y-.14]],i%2?'#d9d0c0':'#b98273',.75);P.poly([[u,y],[u+d[0],y+d[1]],[u+d[0]/2-.09,y+d[1]/2-.13]],i%2?'#a04d3e':'#c79a88',.75)}}
  {const c=1.29,y=1442.86,a=(r,s)=>[...Array(17)].map((_,i)=>[c+Math.cos(i/16*Math.PI)*r,y+Math.sin(i/16*Math.PI)*r*s]);P.poly(a(.56,1.12),'#d8c3a4',.62);P.trait(a(.5,1.12),.025,'#b99a78',.55);P.poly(a(.4,1.05),'#ddd2bc',.55);for(const e of[-.17,.17])for(const r of[.14,.1,.06])P.trait([...Array(13)].map((_,i)=>[c+e+Math.cos(i/12*Math.PI)*r,y+.04+Math.sin(i/12*Math.PI)*r*1.5]),.022,'#b98a80',.6)}
  P.fend(1.0,1443.95,1.2,-1.9,.006);P.fend(1.5,1444.1,.9,-1.2,.004);P.fend(3.3,1446.6,.7,-1.6,.004);
  // oculus
  {const o=(r,k,a)=>P.poly([...Array(24)].map((_,i)=>[2.43+Math.cos(i*Math.PI/12)*r,1449.5+Math.sin(i*Math.PI/12)*r]),k,a);o(.235,'#cdc3b0',.9);o(.17,'#16120f',1)}}});
 // porte au rideau de lanières, fenêtres, volets
 fin(()=>{for(let j=0;j<16;j++)b(pf.u+.03+j*.0432,.038,-.085-.012*(j%2),-.078-.012*(j%2),pf.y+.03,pf.y+pf.h-.05,CIMENT,sc(lin(j%3?'#c9ced2':'#7f93a4'),.85+.25*rn()));b(pf.u,pf.w,-.1,-.06,pf.y+pf.h-.06,pf.y+pf.h,BOIS,O.va('#6a5846'))});
 fen(O,f1,'#8f4d22',{v:2,sd:.4,ca:'#c9c2b2'});ouvre(G,O,f1,.45,'#3a2a22');fen(O,f2,'#4c3424',{v:2,sd:.6,ca:'#cbc4b4'});O.volet(f2.u+f2.w*.5,f2.w*.5+.06,f2.y-.03,f2.h+.06,.05,'#40291d',{pent:-1});
 ferme(O,fb,'#4d2d1f',{k:-.02});O.appui(fb.u-.08,fb.w+.16,fb.y,.09,'#b6ae9d',.09);porte(G,O,pb,'#4b2b1d',{p:.155,k:-.08});b(.03,.42,0,.018,1442.6,1442.9,METAL,'#8a2a22');
 b(3.86,.22,0,.12,1446.2,1446.46,CIMENT,'#c9c6bd');cable(G,[[L-.05,1448.1,.06],[4.2,1447.42,.07],[4.0,1446.46,.07]],.013);tube([G.V(3.6,1450.45,.1),G.V(L+.05,1448.4,.55)],.012,'#1f1e1c',0,5);
 // --- balcon sur dalle, jardinières, pots suspendus
 const YB=1443.42;roche(K,G,2.3,3.91,-.05,.85,1443.25,1443.4,CIMENT,lin('#9d978b'),.012,.006);neige(G,2.36,1.5,.04,.8,YB,.05);
 const R=(u,y,k)=>V3(G,u,y,k);fer([R(3.86,YB,.82),R(2.33,YB,.82),R(2.33,YB,.03)],{h:1.02,choc:0});
 for(const[u,w,l]of[[2.42,.66,[[.3,.22,[.62,.8,.3]],[.22,.16,[1.7,1.25,.35]]]],[3.14,.66,[[.62,.32,[.42,.62,.26]],[.4,.2,[.5,.72,.3]]]]])for(const e of l)fleurs(G,u,w,.93,1444.5,{c:'#a0593c',r:e});for(const[u,y]of[[3.3,1444.86],[3.62,1444.95]])pots(G,u,.1,.96,y,[.14,.1,[1.6,.3,.35]]);M3(2.24,.42);
 function M3(u,k){G.b(u-.09,.18,k-.3,k+.3,1444.34,1444.5,PT,'#a85a3a');pots(G,u-.05,.1,k,1444.48,[.34,.24,[.46,.66,.28]])}
 for(const[u,k]of[[2.55,.98],[3.0,.98],[3.45,.98]]){tube([G.V(u,1443.72,k),G.V(u,1443.92,k)],.095,'#e3e1da',0,9);fin(()=>{tube([G.V(u-.09,1443.92,k),G.V(u,1444.4,k-.1)],.004,'#d5d3cc',0,3);tube([G.V(u+.09,1443.92,k),G.V(u,1444.4,k-.1)],.004,'#d5d3cc',0,3)});pots(G,u-.08,.16,k,1443.92,[.34,.24,[.44,.64,.28]]);pots(G,u-.05,.1,k+.03,1444.08,[.12,.1,[1.6,.6,.85]])}
 tube([G.V(2.5,1443.4,.7),G.V(2.5,1443.62,.7)],.11,'#a85a3a',0,9);pots(G,2.42,.16,.7,1443.62,[.5,.26,[.34,.52,.2]]);
 // --- escalier : palier puis onze marches vers la place
 const S={u:3.91,w:.94,k0:.95,g:.255,r:.175},gy=(u,k)=>K.hAt(...G.at(u,k)),pied=k=>Math.min(gy(S.u,k),gy(S.u+S.w,k))-.45,CE='#8d8a82',CR='#958d7f';
 b(S.u,S.w,-.05,S.k0,pied(.5),YB-.06,CREPI,CR);roche(K,G,S.u-.02,S.u+S.w+.02,-.05,S.k0+.03,YB-.07,YB,CIMENT,lin(CE),.012,.005);pas(G,2.3,L-2.3,-.1,S.k0,YB);neige(G,S.u+.08,S.w-.16,.05,S.k0-.04,YB,.05);
 for(let i=1;i<=10;i++){const a=S.k0+S.g*(10-i),e=a+S.g,y=1441.5+S.r*i;b(S.u,S.w,a,e,pied((a+e)/2),y-.05,CREPI,sc(lin(CR),.94+.1*rn()));b(S.u-.012,S.w+.024,a-.01,e+.018,y-.05,y,CIMENT,O.va(CE,.12));pas(G,S.u,S.w,a,e,y);neige(G,S.u+.1,S.w-.2,a+.03,e-.02,y,.045)}
 // flanc côté rue, peint, avec le 44 et la boîte aux lettres
 const k1=S.k0+S.g*10,F=rep(G.at(L+.012,k1),[-G.o[0],-G.o[1]]),Fo=outils(K,F),fl=u=>Math.min(YB-.07,1441.52+S.r/S.g*u);
 peau(F,{u0:0,u1:k1,y0:pied(k1)+.02,top:fl,s:70,ret:CR,dr:.02,dessin:P=>{P.bo(-1,1439,6,6,CR);P.grain([[-1,1439],[5,1439],[5,1445],[-1,1445]],.5);P.use(0,k1,1441,1443.4,'#7f7768','#cfc5b1',1.6);for(let i=0;i<9;i++){const u=.2+rn()*3.2;P.coul(u,fl(u)-.02,.12+rn()*.3,.4+rn()*.9,'#6d665a',.3)}for(let u=0;u<k1;u+=.25)P.tache(u,K.hAt(...F.at(u,.3))+.1,.32,.3,'#4f4a42',.35);P.fend(2.4,1443.2,1.1,-1.7,.005)}});
 fin(()=>{for(const u of[2.74,2.85]){Fo.b(u+.052,.017,0,.008,1443.13,1443.26,METAL,'#23272d');Fo.b(u,.082,0,.008,1443.165,1443.181,METAL,'#23272d');Fo.b(u,.017,0,.008,1443.165,1443.25,METAL,'#23272d')}});
 F.b(k1-.75,.25,0,.12,1442.75,1443.05,PT,'#dcdad3');fin(()=>F.b(k1-.72,.19,.12,.126,1442.97,1442.995,ME,'#2b2927'));
 for(const[a,e]of[[.05,1.15],[1.15,2.3],[2.3,3.4]]){const y=K.hAt(...F.at((a+e)/2,.2));roche(K,F,a,e,-.02,.34,y-.3,y+.16,CIMENT,lin('#8f8a80'),.03,.012)}
 choc(G,[[L-.03,0],[L-.03,k1]],pied(1),YB+.8);choc(G,[[S.u+.03,.9],[S.u+.03,k1]],pied(1),YB+.8);
 const pe=k=>k<S.k0?YB:YB-(k-S.k0)*S.r/S.g-.0;fer([R(L-.05,YB,.04),R(L-.05,YB,.93),R(L-.05,pe(k1-.06),k1-.06)],{choc:0});fer([R(S.u+.05,YB,.88),R(S.u+.05,pe(k1-.06),k1-.06)],{choc:0});
 // --- passage de béton entre l'escalier, le pignon et le parterre
 const e3=(a,c)=>[a[0],c,a[1]],q=(a,b_,c,d,kc)=>quad(a,b_,c,d,11,lin(kc)),E1=G.at(S.u,k1),E2=[3141.2,-1353.48],C=[3139.9,-1352.86],SE=G.at(-.03,.08),NE=G.at(S.u,.0),yP=x=>x<3137.2?1440.55+(x-3136.3)*.17:x<3138.4?1440.7+(x-3137.2)*.07:x<3139.5?1440.78+(x-3138.4)*.336:Math.min(1441.47,1441.15+(x-3139.5)*.3);
 {const n=8,A=i=>{const t=i/n;return[NE[0]+(E1[0]-NE[0])*t,NE[1]+(E1[1]-NE[1])*t]},B=i=>{const t=i/n;return t<.72?[SE[0]+(C[0]-SE[0])*t/.72,SE[1]+(C[1]-SE[1])*t/.72]:[C[0]+(E2[0]-C[0])*(t-.72)/.28,C[1]+(E2[1]-C[1])*(t-.72)/.28]};for(let i=0;i<n;i++){const a=A(i),c=A(i+1),d=B(i),f=B(i+1),s=sc(lin('#8f8a80'),.92+.12*rn());quad(e3(d,yP(d[0])),e3(f,yP(f[0])),e3(c,yP(c[0])),e3(a,yP(a[0])),11,s)}}
 // muret de retenue et garde-corps au-dessus de la ruelle
 {const M=rep(C,[SE[0]-C[0],SE[1]-C[1]]),l=M.L,o=outils(K,M),n=4;for(let i=0;i<n;i++){const a=l*i/n,e=l*(i+1)/n,t=u=>yP(M.at(u,0)[0])+.03;o.b(a,e-a,-.2,0,Math.min(t(a),t(e))-1.7,t(a)-.05,CREPI,'#8f8878',Math.min(t(a),t(e))-1.7,t(e)-.05);o.b(a,e-a,-.22,.03,t(a)-.05,t(a),CIMENT,'#a09a8d',t(e)-.05,t(e))}fer([e3(C,yP(C[0])+.04),e3(M.at(l-.06,0),yP(M.at(l,0)[0])+.04)],{h:.88});}
 // --- parterre du cerisier : grille de fer, dahlias jaunes
 {const A=[3142.1,-1352.08],B=[3141.25,-1353.5],D=[3140.75,-1351.44],y=p=>K.hAt(...p)+.05,P=[A,B,C,D,A];quad(e3(D,y(D)),e3(A,y(A)),e3(B,y(B)),e3(C,Math.max(y(C),yP(C[0]))),11,lin('#57492f'));fer(P.map(p=>e3(p,y(p)-.02)),{h:.86});
  tube([[3140.83,y(C)-.3,-1352.5],[3140.86,y(C)+.9,-1352.47],[3140.8,y(C)+1.75,-1352.4]],.092,'#5d5248',1,9);
  const M=rep(C,[B[0]-C[0],B[1]-C[1]]);for(const k of[.2,.5,.8,1.1,1.4])pots(M,.14,M.L-.28,k,y(C)+.02,[.62+.3*rn(),.3,[.36+.08*rn(),.54+.1*rn(),.22]]);for(let i=0;i<14;i++){const u=.12+rn()*(M.L-.34);pots(M,u,.1,.12+rn()*1.3,y(C)+.55+rn()*.45,[.13,.085,[1.75,1.3,.25]])}}
 // jardinière de bois devant le parterre, pot de terre cuite au bord du passage
 bac(rep([3142.32,-1353.92],[.605,.797]),0,.99,0,.56,K.hAt(3142.2,-1353.5),.47,{fl:[[1.5,.28,.38],[1.5,.28,.38],[1.6,.6,.8],[1.7,1.3,.4]],n:7});
 {const M=rep([3138.4,-1352.25],[1,0]),y=yP(3138.4);tube([M.V(0,y,0),M.V(0,y+.2,0)],.155,'#a4583a',0,12);tube([M.V(0,y+.18,0),M.V(0,y+.4,0)],.2,'#a8603f',0,12);pots(M,-.12,.24,0,y+.4,[.62,.36,[.46,.62,.32]])}
 },
// ------------------------------------------------ aile basse au sud de la 2311 : coin couvert, garde-corps blanc ; muret, rampes, terrasse et marches de la ruelle
zj_aile(){graine(2743);const M=m(1),O=outils(K,M),{b}=O,L=M.L,Y0=1440.28;b(-.02,L+.02,-.02,1.36,1438.4,Y0-.06,CREPI,'#aaa294');b(-.04,L+.04,-.02,1.4,Y0-.06,Y0,CIMENT,'#9d978b');pas(M,0,L,0,1.36,Y0);neige(M,.1,L-.2,.9,1.3,Y0,.06);
 const B='#e6e4de',li=(u,w,k0,k1)=>{b(u,w,k0,k1,Y0+.83,Y0+.89,BOIS,B);b(u,w,k0,k1,Y0+.12,Y0+.17,BOIS,B)};li(0,L,1.3,1.34);li(0,.04,.02,1.34);for(const[u,k]of[[0,1.29],[L/2,1.29],[L-.06,1.29],[0,.02]])b(u,.06,k,k+.06,Y0,Y0+.92,BOIS,B);fin(()=>{for(let u=.12;u<L-.06;u+=.12)b(u,.05,1.305,1.33,Y0+.1,Y0+.86,BOIS,B);for(let k=.14;k<1.26;k+=.12)b(.008,.024,k,k+.05,Y0+.1,Y0+.86,BOIS,B)});choc(M,[[0,.02],[0,1.32],[L,1.32]],1438.6,Y0+.9);
 tube([M.V(L-.4,Y0,1.05),M.V(L-.4,Y0+.3,1.05)],.16,'#a4583a',0,9);pots(M,L-.6,.4,1.05,Y0+.3,[.75,.3,[.3,.44,.26]]);
 // muret et rampe en haut de la ruelle
 const hy=(x,z)=>K.hAt(x,z);{const W=rep([3144.0,-1349.8],[-2.6,.3]),l=W.L,t=u=>1441.88-.78*u/l;const n=4;for(let i=0;i<n;i++){const a=l*i/n,e=l*(i+1)/n;W.b(a,e-a,-.1,.1,1439.2,t(a),PT,'#a19a8c',1439.2,t(e))}for(let i=0;i<n;i++){const a=l*i/n,e=l*(i+1)/n;outils(K,W).b(a,e-a,-.13,.13,t(a),t(a)+.05,CIMENT,'#b0aa9d',t(e),t(e)+.05)}choc(W,[[0,0],[l,0]],1439,1442.6);bois([[3144.0,1441.92,-1349.8],[3141.4,1441.15,-1349.5]],.95)}
 // palier, marches qui descendent derrière le muret, le long du pignon de la 808
 {const y0=1440.55,P=rep([3140.4,-1349.25],[1,0]),o=outils(K,P);o.b(0,1.05,0,1.1,1437.6,y0-.06,CREPI,'#9d9586');o.b(-.02,1.09,-.02,1.12,y0-.06,y0,CIMENT,'#9f998d');pas(P,0,1.05,0,1.1,y0);neige(P,.05,.95,.05,1.05,y0,.06);
  for(let i=1;i<=6;i++){const u=1.05+(i-1)*.33,y=y0-.155*i;o.b(u,.33,0,1.1,1437.2,y-.06,CREPI,'#968e80');roche(K,P,u-.01,u+.35,-.02,1.12,y-.07,y,CIMENT,lin(i%2?'#a19b8f':'#969084'),.012,.006);pas(P,u,.33,0,1.1,y);neige(P,u+.03,.27,.06,1.04,y,.045)}
  bois([[3141.41,y0-.05,-1348.05],[3140.47,y0,-1348.2]],.92)}
 // terrasse devant la porte de la 2313, jardinières au bord
 {const y=1440.65,P=rep([3137,-1348.9],[1,0]),o=outils(K,P),F=x=>-1344.22+(x-3139.72)*.398;const w=[3137,3137.85,3138.7,3139.5,3140.4];for(let i=0;i<4;i++){const a=w[i],e=w[i+1],k=i===3?1.75:Math.min(F(e),-1343.9)+1348.9+.25;o.b(a-3137,e-a,0,k,1436.8,y-.07,CREPI,sc(lin('#a59b8b'),.95+.08*rn()));o.b(a-3137,e-a-.012,-.03,k,y-.07,y,CIMENT,o.va('#9c968a',.08));pas(P,a-3137,e-a,0,k,y);neige(P,a-3136.96,e-a-.08,.4,k-.4,y,.06)}
  for(const[u,s]of[[.12,.9],[1.2,.9],[2.28,.9]])bac(P,u,s,.04,.44,y,.42,{fl:[u<.5?[1.6,.6,.85]:[1.7,1.25,.4]],n:u<2?3:0});choc(P,[[.02,0],[.02,3.4]],1438,y+.05)}
 // poteau de bois à l'angle de la 2313
 {const y=hy(3134.1,-1347.7);tube([[3134.1,y-.3,-1347.7],[3134.1,1446.4,-1347.7]],.1,'#6e5f4f',0,9);tube([[3134.1,1446.2,-1347.7],[3135.3,1446.9,-1349.4],[3136.4,1447.75,-1350.9]],.012,'#1f1e1c',0,5);const M=rep([3134.0,-1347.7],[.2,0]);choc(M,[[0,-.1],[.2,-.1],[.2,.1],[0,.1],[0,-.1]],y-.3,y+3)}},
// ------------------------------------------------ 2310, la maison blanche du 42 : deux portes, enseigne de bois, niche
zj_blanche(){graine(2310);const M=m(0),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#dedcd5',BR='#6f3324',y1=Math.max(g(1.2)+.62,1442.05),p1={u:.81,w:.92,y:y1,h:1444.37-y1,d:.175,c:'#e2e0d9'},im={u:.81,w:.92,y:1444.37,h:.15,d:.175,c:'#e2e0d9'},y2=Math.max(g(3.2)+.06,1441.55),p2={u:2.81,w:.92,y:y2,h:1443.62-y2,d:.14,c:'#e2e0d9'},ni={u:4.9,w:.33,y:1443.48,h:.44,d:.17,c:'#c9c6be',fond:'#a5a29a'},f={u:4.32,w:.86,y:1444.88,h:1.26,d:.175,c:'#e2e0d9'};
 peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[p1,im,p2,ni,f],s:84,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#bdb8ab','#ecebe6',.4);P.grain([[-1,1438],[L+1,1438],[L+1,1450],[-1,1450]],.18);for(let u=0;u<L;u+=.28)P.tache(u,g(u)+.12,.34,.3,'#8b867a',.3);for(const u of[1.0,3.0,3.5,5.2])P.coul(u,1443.9-rn()*.5,.12,.9,'#b3a894',.18);cadre(P,p1,.11,'#e9e7e1',.7);
  P.fend(3.9,1442.5,.9,-1.7,.003,'#8f8a7e');P.poly(P.bord([[L-.12,1439],[L+.3,1439],[L+.3,1449],[L-.03,1449]],.05),'#a39a88',.8)}});
 panneaux(M,O,p1,BR,{k:-.13,f:[0,.5,.93]});O.vitre(im.u+.02,im.w-.04,im.y+.01,im.h-.02,-.15,.3);b(im.u,im.w,-.16,-.12,im.y-.02,im.y+.02,BOIS,O.va(BR,.1));panneaux(M,O,p2,'#7c4229',{v:1,k:-.09,f:[0,.38,.93],bo:p2.u+.44});fin(()=>{b(p2.u+.14,.34,-.09,-.078,p2.y+.86,p2.y+.95,BOIS,O.va('#6b3520'));b(p2.u+.34,.16,-.09,-.084,p2.y+1.6,p2.y+1.65,METAL,'#b08a4a')});
 // deux marches usées, peintes en ocre
 roche(K,M,.66,1.86,-.1,.34,g(1.2)-.3,y1-.02,CIMENT,lin('#ab9365'),.02,.01);roche(K,M,.6,1.95,.3,.66,g(1.2)-.3,(y1+g(1.2))/2-.02,CIMENT,lin('#a6997f'),.02,.01);pas(M,.66,1.2,-.1,.34,y1-.02);pas(M,.6,1.35,.34,.66,(y1+g(1.2))/2-.02);neige(M,.72,1.05,.06,.3,y1-.02,.05);
 // volets entrouverts, rideau, appui blanc
 b(f.u+.02,f.w-.04,-.17,-.16,f.y,f.y+f.h,CIMENT,'#2a2220');fin(()=>{for(let j=0;j<5;j++)b(f.u+.26+j*.07,.062,-.12-.02*(j%2),-.1-.02*(j%2),f.y+.02,f.y+f.h-.03,CIMENT,sc(lin('#b5622c'),.8+.3*rn()))});for(const[u,s]of[[f.u-.24,-1],[f.u+f.w-.2,1]])O.volet(u,.44,f.y-.02,f.h+.02,.05,'#74382a',{p:.22,bar:[.05,.5,.92],pent:-s});roche(K,M,4.0,5.5,-.02,.07,1444.68,1444.78,CIMENT,lin('#e4e2dc'),.01,.004);
 // enseigne de bois en ruban (texte non repris), numéro, gaine blanche
 fin(()=>{b(2.72,1.04,.012,.05,1444.06,1444.4,BOIS,'#8b5c36');b(2.78,.9,.05,.056,1444.12,1444.34,BOIS,'#a97c4e');b(2.79,.2,.056,.06,1444.13,1444.33,CREPI,'#6f9fb0');b(3.44,.22,.056,.06,1444.13,1444.33,CREPI,'#7f9a5a');b(3.7,.13,.0,.035,1444.0,1444.32,BOIS,'#7a4f2e');b(2.66,.1,.0,.035,1444.02,1444.12,BOIS,'#7a4f2e')});M.b(2.2,.12,0,.012,1443.72,1443.84,ME,'#3b3833');tube([M.V(1.95,1442.6,.02),M.V(1.95,1444.55,.02),M.V(1.8,1444.62,.02),M.V(.2,1444.6,.02)],.012,'#d8d6d0',0,5);
 chevrons(M,O,'#6a4a34',.7,.6);tube([M.V(0,K.yR(...M.at(0,.75))-.1,.8),M.V(L,K.yR(...M.at(L,.75))-.1,.8)],.065,'#7f868a',1,7)},
// ------------------------------------------------ 2309 : vieil enduit ocre, bande de ciment, petite porte basse ; pignon ouest de moellons
zj_rugueuse(){graine(2309);
 {const M=m(0),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#a08f73',p={u:2.32,w:.66,y:g(2.6)+.08,h:0,d:.17,c:'#8f7f66',fond:'#110e0b'};p.h=1443.04-p.y;
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[p],s:84,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#76684f','#c4b593',1.5);P.grain([[-1,1438],[L+1,1438],[L+1,1450],[-1,1450]],.9);for(let i=0;i<340;i++){const u=rn()*L,y=1441+rn()*5.6;P.tache(u,y,.03+rn()*.1,.025+rn()*.07,i%3?'#5f5442':'#cbbd9f',.45)}moel(P,2.9,L,()=>1441,()=>1442.9,.24,['#a6987e','#8d826c','#b7ab92'],{vide:.45,a:.7});
   {const q=P.bord([[-.4,1439],[2.05,1439],[1.95,1442.2],[1.45,1443.3],[1.22,1444.5],[.6,1444.72],[-.4,1444.66]],.05);P.poly(q,'#8b8a82');P.grain(q,.5);P.use(0,1.7,1441,1444.5,'#6f6f69','#a7a69d',1.2);P.coul(1.2,1443.6,.5,2.2,'#5e6056',.35)}for(let u=0;u<L;u+=.28)P.tache(u,g(u)+.15,.36,.34,'#4d473c',.38);P.poly(P.bord([[2.0,1441.2],[2.32,1441.2],[2.32,1443.2],[2.05,1443.15]],.04),'#a88a55',.6)}});
  O.ais(p.u+.04,p.w-.06,p.y,p.h,-.1,'#3a2c20',.16,.03);b(p.u-.02,.09,-.12,.02,p.y,p.y+p.h,BOIS,O.va('#a77f48'));b(p.u-.22,1.05,-.06,.03,p.y+p.h,p.y+p.h+.14,BOIS,O.va('#7a6a55'));M.b(.43,.14,0,.012,1443.44,1443.66,PT,'#dedcd4');
  M.b(3.42,.32,0,.16,1442.68,1443.12,PT,'#e2e1dc');b(3.3,.6,-.03,.12,1443.18,1443.26,BOIS,O.va('#806c54'));tube([M.V(3.55,1442.68,.05),M.V(3.6,g(3.6),.05)],.018,'#cfcdc6',0,5);
  const y0=g(L)-.05;tube([M.V(L-.1,y0,.08),M.V(L-.1,y0+1.35,.08)],.055,'#8a4636');descente(M,L-.1,y0+1.35,top(L)-.02,'#8f9698',.08,.5);tube([M.V(L-.24,y0+.7,.05),M.V(L-.24,1446.0,.05)],.022,'#b9b7af',0,5);chevrons(M,O,'#4f4032',.7,.5);tube([M.V(0,K.yR(...M.at(0,.75))-.1,.8),M.V(L+.2,K.yR(...M.at(L,.75))-.1,.8)],.065,'#8b8d8a',1,7);cable(M,[[0,1446.3,.06],[2.4,1446.1,.08],[L,1445.9,.05]],.013)}
 {const M=m(3),O=outils(K,M),{b}=O,L=M.L,g=sol(M),f={u:.57,w:.78,y:1444.3,h:.8},h={u:2.02,w:.46,y:1446.2,h:.72};
  for(const[u,w,y,e]of[[f.u-.12,f.w+.24,f.y+f.h,.12],[f.u-.12,.07,f.y-.05,f.h+.05],[f.u+f.w+.05,.07,f.y-.05,f.h+.05]])b(u,w,-.02,.17,y,y+e,BOIS,O.va('#4a382a'));b(f.u-.06,f.w+.12,-.02,.12,f.y-.06,f.y,BOIS,O.va('#5a4636'));b(h.u+h.w-.06,.06,-.1,.0,h.y,h.y+h.h,BOIS,O.va('#a07440'));
  tube([M.V(1.8,1445.62,0),M.V(1.8,1445.62,.24),M.V(1.8,1445.35,.26)],.075,'#a9adae',0,9);cable(M,[[.1,1446.1,.06],[1.7,1446.9,.08],[1.8,1445.8,.1]],.013);cable(M,[[.1,1446.0,.06],[3.2,1448.3,.08]],.013);
  // marches dehors, le long du pignon
  const y0=g(0)+.02;for(let i=0;i<4;i++){const y=y0+.17*(i+1),u=.12+i*.34,w=i===3?1.3:.34;b(u,w,0,.86,1437.6,y-.05,CREPI,'#948b7b');roche(K,M,u-.02,u+w,0,.9,y-.06,y,CIMENT,lin('#aaa499'),.012,.006);pas(M,u,w,0,.88,y);neige(M,u+.05,w-.08,.08,.8,y,.045)}
  const a=M.at(.2,.84),e=M.at(1.14,.84),d=M.at(2.4,.84);fer([[a[0],y0+.17,a[1]],[e[0],y0+.68,e[1]],[d[0],y0+.68,d[1]]],{c:'#6b3f34',vol:0,h:.88})}},
// ------------------------------------------------ 2313 : façade nord rosée, chaînes d'angle et bandeau roses, deux portes
zj_quoins(){graine(2313);const M=m(2),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#cdbeb0',R=['#c39385','#b98879','#cda193','#c08a7b'],p1={u:.8,w:.95,y:1440.67,h:2.03,d:.15,c:'#a7a196',fond:'#17120f'},p2={u:3.1,w:.92,y:1439.12,h:1.88,d:.15,c:'#a7a196',fond:'#17120f'},v=[1443.1,1443.62].map(y=>({u:.34,w:.24,y,h:.24,d:.08,fond:'#3a2620'}));
 peau(M,{u0:0,u1:L,y0:Math.min(bas(M),1437.6),top,ho:[p1,p2,...v],s:84,ret:E,dessin:P=>{const z=top(1)+.4;P.bo(-1,1436,L+2,z-1435,E);P.grain([[-1,1436],[L+1,1436],[L+1,z+1],[-1,z+1]],.3);P.use(0,L,1438,z,'#a89888','#e2d6ca',.7);for(let i=0;i<9;i++){const u=rn()*L;P.coul(u,top(u)-.05,.2+rn()*.5,.8+rn()*2,'#a08f80',.2)}
  {const q=P.bord([[-.4,1435],[L+.4,1435],[L+.4,1440.0],[4.6,1440.2],[4.2,1441.25],[2.6,1441.22],[2.3,1440.9],[-.4,1440.82]],.04);P.poly(q,'#a19b90',.9);P.grain(q,.5);P.use(0,L,1438,1440.8,'#7f796e','#bab3a6',1)}
  P.bo(0,1442.84,L,.14,'#c0897b');P.trait([[0,1442.98],[L,1442.98]],.012,'#8f6457',.6);P.trait([[0,1442.84],[L,1442.84]],.012,'#8f6457',.6);angle(P,0,1,1440.82,z,R,.36);angle(P,L,-1,1440.0,z,R,.36);
  cadre(P,p1,.13,'#a7a196',1);cadre(P,p2,.14,'#a29c91',1);for(let u=0;u<L;u+=.3)P.tache(u,g(u)+.15,.36,.36,'#57524a',.35);P.fend(2.4,1444.6,1.6,-1.4,.004)}});
 panneaux(M,O,p1,'#6b4029');panneaux(M,O,p2,'#7a4a30',{v:1});fin(()=>{for(const h of v)for(let i=0;i<3;i++){b(h.u+.02+i*.075,.05,-.05,-.01,h.y,h.y+h.h,CREPI,'#b26a50');b(h.u,h.w,-.045,-.012,h.y+.04+i*.075,h.y+.06+i*.075,CREPI,'#a8624a')}});boite(M,4.42,1440.2,'#24221f',.35,.4,.14);
 roche(K,M,p2.u-.1,p2.u+p2.w+.1,-.12,.3,g(3.5)-.3,p2.y,CIMENT,lin('#9c968a'),.02,.01);pas(M,p2.u-.1,p2.w+.2,-.1,.3,p2.y);chevrons(M,O,'#5b4635',.05,.6)},
// ------------------------------------------------ 808 : façade ocre et bleue sur la place, pignon de ciment gris sur la ruelle
zj_ocre(){graine(808);
 {const M=m(0),O=outils(K,M),{b}=O,L=M.L,g=sol(M),top=haut(M,.2),E='#b3a893',OC='#c2944f',BL='#3f558c',VE='#6f7c70',BU='#6f93b4',H=(c,w,y,h,o={})=>({u:L-c-w/2,w,y,h,d:.17,c:'#a49b88',...o}),gv=H(2.38,1.06,1442.72,1.4,{fond:'#17130f'}),yd=g(L-5.63)+.12,pt=H(5.63,.9,yd,1443.88-yd,{c:'#9d9483',fond:'#17130f'}),tr=H(5.63,.9,1443.9,.32,{c:'#9d9483'}),fr=H(8.53,.74,1442.98,1.14,{c:'#e6e4de'}),fa=H(2.31,1.1,1445.55,1.43,{fond:'#17130f'}),fo=H(5.5,1.1,1445.48,1.38,{fond:'#17130f'}),fu=H(8.61,.8,1445.4,1.2,{fond:'#17130f'});
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[gv,pt,tr,fr,fa,fo,fu],s:90,ret:E,dessin:P=>{enduit(P,M,top,g,E,'#8f8673','#cdc2ab',1.1);P.grain([[-1,1439],[L+1,1439],[L+1,1451],[-1,1451]],.4);
   // bas repris au ciment gris, plaques d'ancien enduit ocre
   {const l=[];for(let u=-.3;u<=L+.3;u+=.5)l.push([u,1442.9+.9*rn()]);const q=P.bord([[-.4,1439],[L+.4,1439],...l.reverse()],.08);P.poly(q,'#8f8c83',.72);P.grain(q,.6);P.use(0,L,1441.6,1443.6,'#6e6b63','#b0a898',1)}
   for(const[c,y,a,e]of[[4.35,1442.75,.55,.42],[3.2,1442.0,.4,.5],[4.0,1443.35,.42,.25],[1.2,1443.1,.5,.45],[1.7,1442.1,.6,.3],[8.0,1442.75,.2,.32],[6.0,1444.2,.45,.14]]){const u=L-c;P.chute([[u-a,y-e*.6],[u-a*.2,y-e],[u+a*.9,y-e*.5],[u+a,y+e*.6],[u+a*.1,y+e],[u-a*.8,y+e*.5]],'#a98f62',.08)}
   for(let i=0;i<8;i++){const u=rn()*L,y=1442.4+rn()*4,a=.15+rn()*.35;P.poly(P.bord([[u-a,y-a*.5],[u+a*.8,y-a*.6],[u+a,y+a*.4],[u-a*.4,y+a*.7]],.07),'#9b968b',.55)}
   // encadrements ocre bordés de bleu, bandeau, losange
   for(const h of[fa,fo]){const q=P.bord([[h.u-.19,h.y-.03],[h.u+h.w+.19,h.y-.03],[h.u+h.w+.19,h.y+h.h+.2],[h.u-.19,h.y+h.h+.2]],.006);P.poly(q,BL,.9);const r=P.bord([[h.u-.16,h.y-.03],[h.u+h.w+.16,h.y-.03],[h.u+h.w+.16,h.y+h.h+.17],[h.u-.16,h.y+h.h+.17]],.006);P.poly(r,OC,.95);P.use(h.u-.16,h.u+h.w+.16,h.y,h.y+h.h+.17,'#93703a','#d8b377',.8)}
   {const a=fo.u+fo.w+.19,q=P.bord([[a,1445.33],[L+.2,1445.4],[L+.2,1445.55],[a,1445.48]],.02);P.poly(q,OC,.85);const r=P.bord([[L-1.5,1445.36],[L-.9,1445.36],[L-.95,1445.6],[L-1.4,1445.58]],.06);P.poly(r,E,.8)}
   {const c=L-2.41,y=1444.95;P.poly(P.bord([[c-.33,y],[c,y-.43],[c+.31,y],[c,y+.42]],.03),'#c09050',.85);P.tache(c+.1,y+.1,.25,.2,'#d9b780',.35)}
   P.trait([...Array(13)].map((_,i)=>[fu.u+fu.w/2+Math.cos(i/12*Math.PI)*.55,fu.y+fu.h-.02+Math.sin(i/12*Math.PI)*.24]),.05,'#c8a566',.55);
   // linteau de briques de la porte, jambages de pierre
   P.poly(P.bord([[pt.u-.12,1444.24],[pt.u+pt.w+.12,1444.24],[pt.u+pt.w+.05,1444.5],[pt.u+.2,1444.55],[pt.u-.05,1444.45]],.04),'#94604a',.85);for(const s of[0,1])for(let y=yd-.2,j=0;y<1443.9;j++){const e=.42+.2*rn(),w=.2+.16*rn(),a=s?pt.u+pt.w:pt.u-w,q=P.bord([[a,y+.01],[a+w,y+.01],[a+w,Math.min(1443.95,y+e)-.01],[a,Math.min(1443.95,y+e)-.01]],.012);P.poly(q,['#a89f8c','#97907f','#b5ac98'][j%3]);P.grain(q,.25);y+=e}
   {const u=L-3.93;P.poly(P.bord([[u-.42,1444.08],[u+.1,1444.05],[u+.4,1444.2],[u+.32,1444.55],[u-.3,1444.52]],.05),'#76746e',.95)}
   P.fend(L-6.6,1445.1,2.2,-1.5,.005);P.fend(L-4.6,1444.9,1.1,-.3,.004);for(let u=0;u<L;u+=.28)P.tache(u,g(u)+.14,.35,.33,'#4d483f',.36)}});
  // volets clos gris-vert, volets bleus, fenêtre grillée
  for(const h of[gv,fa,fo])ferme(O,h,VE,{k:-.015,p:.18});O.appui(gv.u-.08,gv.w+.16,gv.y,.07,'#c6c0b1');ferme(O,fu,BU,{k:-.015,p:.2});fen(O,fr,'#8a5a34',{v:2,sd:.55,ca:'#dedbd2'});ouvre(M,O,fr,.38,BU);fin(()=>{for(let i=0;i<6;i++)b(fr.u+.08+i*.116,.014,-.05,-.036,fr.y+.02,fr.y+fr.h-.02,METAL,'#2c2a28');for(const f of[.12,.55,.9])b(fr.u,fr.w,-.054,-.032,fr.y+fr.h*f-.01,fr.y+fr.h*f+.01,METAL,'#2c2a28');for(let i=0;i<5;i++)vol(M,fr.u+.14+i*.116,fr.y+fr.h*.72,.045,-.043,i%2?1:-1,lin('#2c2a28'))});
  // porte de bois à panneaux, imposte à grille verte, boîte aux lettres en maisonnette, trois bouches rondes
  panneaux(M,O,pt,'#5b3a26',{v:1,k:-.09,f:[0,.36,.5,.94],bo:pt.u+.45,cb:'#a58a52'});seuilP(M,pt);O.vitre(tr.u+.02,tr.w-.04,tr.y,tr.h,-.13,.35);fin(()=>{for(const y of[tr.y,tr.y+.1,tr.y+.21,tr.y+tr.h-.02])b(tr.u,tr.w,-.06,-.045,y,y+.02,METAL,'#2f7a5c');for(let i=0;i<=5;i++)b(tr.u+i*(tr.w-.02)/5,.02,-.06,-.045,tr.y,tr.y+tr.h,METAL,'#2f7a5c');for(let i=0;i<5;i++)vol(M,tr.u+.1+i*.175,tr.y+.1,.05,-.04,i%2?1:-1,lin('#b98a3c'))});
  {const u=L-6.62;b(u,.27,0,.15,1443.12,1443.42,BOIS,'#b47a3c');Q(M.V(u-.04,1443.41,.19),M.V(u+.135,1443.56,.19),M.V(u+.135,1443.56,0),M.V(u-.04,1443.41,0),BOIS,lin('#a66d33'));Q(M.V(u+.135,1443.56,.19),M.V(u+.31,1443.41,.19),M.V(u+.31,1443.41,0),M.V(u+.135,1443.56,0),BOIS,lin('#a66d33'));Q(M.V(u,1443.42,.15),M.V(u+.27,1443.42,.15),M.V(u+.135,1443.55,.15),M.V(u+.135,1443.55,.15),BOIS,lin('#b47a3c'));fin(()=>b(u+.06,.15,.15,.156,1443.34,1443.365,METAL,'#2b2320'))}
  fin(()=>{for(let i=0;i<3;i++){const u=L-3.93-.2+i*.2;tube([M.V(u,1444.3,0),M.V(u,1444.3,.025)],.078,'#c9bd97',0,12);const n=14;for(let j=0;j<n;j++){const a=j/n*6.283,e=(j+1)/n*6.283;Q(M.V(u,1444.3,.026),M.V(u+Math.cos(a)*.05,1444.3+Math.sin(a)*.05,.026),M.V(u+Math.cos(e)*.05,1444.3+Math.sin(e)*.05,.026),M.V(u,1444.3,.026),CIMENT,lin(j%2?'#5a5240':'#b9ad88'))}}});
  b(L-.8,.45,0,.015,1444.01,1444.28,METAL,'#8a2a22');
  // descentes, câble sous le toit, planches de rive neuves, jardinière
  descente(M,.12,g(.12)-.05,top(.12)-.02,'#a8adae',.08,.4);descente(M,L-.1,g(L)+1.3,top(L)-.02,ZINC,.08,.4);tube([M.V(L-.1,g(L)-.05,.08),M.V(L-.1,g(L)+1.3,.08)],.055,'#6b4638');chevrons(M,O,'#5b4635',.5,.62);
  {const y=u=>K.yR(...M.at(u,.52))-.03,s=u=>y(u)-.3;b(-.1,3.7,.5,.535,s(0),y(0),BOIS,'#b06a35',s(3.6),y(3.6));b(3.62,L-3.55,.5,.53,s(4)+.1,y(4),BOIS,'#6b5846',s(L)+.1,y(L))}tube([M.V(-.15,K.yR(...M.at(0,.55))-.08,.6),M.V(L+.1,K.yR(...M.at(L,.55))-.08,.6)],.065,'#aab0b2',1,7);
  cable(M,[[.2,top(0)-.28,.05],[4,top(4)-.3,.06],[L-.2,top(L)-.26,.05]],.02);cable(M,[[2.75,top(3)-.3,.04],[2.8,1444.3,.03]],.014,'#8e8b84');{const c=L-1.58;bac(M,c-.75,1.5,.14,.6,g(c)+.02,.5,{fl:[[1.55,.35,.4],[1.6,.7,.85]],n:7})}}
 {const M=m(3),O=outils(K,M),L=M.L,g=sol(M),top=haut(M,.2),E='#99948a',a={u:4.45,w:.8,y:1449.0,h:.62,d:.17,fond:'#14100d'},l1={u:3.95,w:.62,y:1440.5,h:.95,d:.17,fond:'#14100d'},l2={u:5.35,w:.62,y:1440.5,h:.95,d:.17,fond:'#14100d'};
  peau(M,{u0:0,u1:L,y0:bas(M),top,ho:[a,l1,l2],s:70,ret:E,dessin:P=>{const z=top(4.8)+.4;P.bo(-1,1436,L+2,z-1435,E);P.grain([[-1,1436],[L+1,1436],[L+1,z+1],[-1,z+1]],.5);P.use(0,L,1438,z,'#77736a','#b3ada1',1.1);for(let i=0;i<14;i++){const u=rn()*L;P.coul(u,top(u)-.05-rn()*1.5,.2+rn()*.5,1.2+rn()*3,'#6d695f',.2)}
   // pierre nue dans le haut du pignon
   {const h=u=>1448.35+.35*Math.sin(u*1.7)+.2*Math.sin(u*4.1),q=[];for(let u=.6;u<=L-.6;u+=.4)q.push([u,h(u)]);const r=P.bord([...q,[L-.6,z+1],[.6,z+1]],.08);P.poly(r,'#847a68');P.grain(r,.75);moel(P,.6,L-.6,u=>h(u)+.05,u=>top(u),.17,['#978c77','#8a806d','#a3987f','#7f7666','#94835f'],{vide:.2,no:[a],a:.7})}
   angle(P,0,1,1441.0,1447.6,['#b7ad99','#a59b88','#c3baa6'],.4);for(const h of[l1,l2])cadre(P,h,.08,'#87827a',.7);for(let u=0;u<L;u+=.3)P.tache(u,g(u)+.2,.4,.45,'#4f4a42',.35);P.fend(2.2,1446.5,3.2,-1.4,.006);P.fend(6.4,1445.4,2.4,-1.7,.005)}});
  fin(()=>{for(const h of[l1,l2])for(let i=0;i<3;i++)O.b(h.u+.12+i*.19,.016,-.08,-.064,h.y,h.y+h.h,METAL,'#2a2725')});cable(M,[[.1,1447.0,.05],[4,1447.3,.06],[L-.2,1446.6,.05]],.014)}
 function seuilP(M,h){roche(K,M,h.u-.12,h.u+h.w+.12,-.14,.16,h.y-.35,h.y,PIERRE,lin('#8f887a'),.02,.012);pas(M,h.u-.12,h.w+.24,-.14,.16,h.y)}}
}};
