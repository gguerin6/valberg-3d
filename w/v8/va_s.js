// Valberg, place Charles Ginésy côté est et nord, secteur S : 1662 (long chalet de pierre), 728 (poteaux bruns), 730 (balcons décalés), chapelle et clocher (689), Le Blanche Neige (726), terrasse du 742, 2657.
// D'après les photos de rue de 2026, regard seulement ; places et altitudes au laser et par rayons.
// Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,HP=2,ME=4,GL=8,PT=9;
export const R={vs_dolciami:[0,0,300,36],vs_lupains:[304,0,230,36],vs_pain:[538,0,130,36],vs_domo:[672,0,150,36],vs_ubac:[826,0,198,36],vs_skiset:[0,40,110,36],vs_botton:[114,40,300,36],vs_alpes:[418,40,190,36],vs_atchoum:[612,40,170,36],vs_burger:[786,40,150,36],vs_ours:[0,80,300,36],vs_resto:[304,80,130,36],vs_auth:[438,80,200,36],vs_precision:[642,80,200,36],vs_crep:[846,80,178,36],vs_bear:[0,118,42,42],vs_emily:[46,118,50,42],vs_neige:[0,162,300,86],vs_sport:[234,118,150,36],vs_loc:[388,118,110,30],vs_proxi:[502,118,94,36],vs_h0:[600,118,30,36],vs_h1:[630,118,30,36],vs_h2:[660,118,30,36],vs_h3:[690,118,30,36],vs_h4:[720,118,30,36],vs_hot:[754,118,50,42]};
export const H=250;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';
 const t=(n,bg,L)=>{const[x,y,w,h]=R[n];if(bg){g.fillStyle=bg;g.fillRect(x,Y+y,w,h)}for(const[s,c,f,X,V,mw,al]of L){g.fillStyle=c;g.font=f;g.textAlign=al??'center';g.fillText(s,x+X*w,Y+y+V*h,(mw??.94)*w)}},A='Arial,sans-serif',S='Georgia,serif';
 t('vs_dolciami','#8f1530',[['Maison DOLCIAMI','#efe6e0','700 22px '+S,.5,.52,.5],['BOUCHERIE','#efe6e0','700 12px '+S,.13,.3,.2],['ROTISSERIE','#efe6e0','700 12px '+S,.13,.7,.2],['TRAITEUR','#efe6e0','700 12px '+S,.87,.3,.2],['FROMAGER','#efe6e0','700 12px '+S,.87,.7,.2]]);
 t('vs_lupains','#d5d0c2',[['LES LUPAINS','#4c4a42','400 20px '+S,.3,.55,.5],['Pains au Levain Naturel','#4c4a42','400 13px '+S,.77,.58,.42]]);
 t('vs_pain','#d9d9d8',[['PAIN ARTISANAL','#6d6d6d','400 15px '+A,.5,.54]]);
 t('vs_domo','#e6e4e0',[['DOMO SERVICE VALLEES','#2b3040','700 13px '+A,.55,.42,.82]]);{const[x,y]=R.vs_domo;g.fillStyle='#a52338';g.beginPath();g.moveTo(x,Y+y);g.lineTo(x+18,Y+y);g.lineTo(x+4,Y+y+36);g.lineTo(x,Y+y+36);g.fill();g.fillStyle='#8a8a88';g.fillRect(x+30,Y+y+25,96,2)}
 t('vs_ubac','#e4e8ea',[['UBAC','#2a4a72','800 26px '+A,.83,.56,.3]]);{const[x,y]=R.vs_ubac;g.fillStyle='#7fae62';g.beginPath();g.moveTo(x,Y+y+36);g.lineTo(x,Y+y+20);g.lineTo(x+34,Y+y+8);g.lineTo(x+70,Y+y+24);g.lineTo(x+104,Y+y+36);g.fill();g.fillStyle='#4a7d9c';g.beginPath();g.moveTo(x+110,Y+y+30);g.lineTo(x+122,Y+y+8);g.lineTo(x+134,Y+y+30);g.fill()}
 t('vs_skiset','#1d2230',[['SKISET','#d9dbe0','800 22px '+A,.5,.55]]);
 t('vs_botton','#20263c',[['BOTTON','#dfe0e4','800 20px '+A,.5,.55,.3],['Location','#c9ccd4','400 12px '+A,.14,.56,.2],['Ski-Shop','#c9ccd4','400 12px '+A,.3,.56,.2],['Bootfitting','#c9ccd4','400 12px '+A,.71,.56,.2],['Outdoor','#c9ccd4','400 12px '+A,.88,.56,.2]]);
 t('vs_alpes','#dcdedd',[['ALPES HOME SERVICE','#5d6468','600 16px '+A,.55,.55,.8]]);
 t('vs_atchoum','#e9e8e6',[["A'TCHOUM",'#22242a','800 23px "Trebuchet MS",'+A,.4,.56,.68],['!!!','#b8202c','800 23px '+A,.86,.56]]);
 t('vs_burger','#1f2122',[['Burger','#e4e2dc','600 22px "Trebuchet MS",'+A,.6,.55]]);
 t('vs_ours','#1f2122',[['brasserie','#e4e2dc','600 22px "Trebuchet MS",'+A,.32,.55,.4],["L'ours blanc",'#e4e2dc','600 22px "Trebuchet MS",'+A,.78,.55,.4]]);
 t('vs_resto','#7a5a42',[['RESTAURANT','#d8c6a8','700 18px '+S,.5,.55]]);t('vs_auth','#77736c',[["L'AUTHENTIQUE",'#e2ded4','400 19px '+S,.5,.55]]);
 t('vs_precision','#202228',[['PRECISION SKI','#eceaea','800 19px '+A,.6,.42,.72],['LOCATION | VENTE - RENTAL | RETAIL','#b9bbc0','400 8px '+A,.6,.78,.72]]);{const[x,y]=R.vs_precision;g.fillStyle='#c02030';g.fillRect(x+9,Y+y+6,12,22);g.fillStyle='#2c5aa0';g.fillRect(x+21,Y+y+6,11,22)}
 t('vs_crep','#8a4f3a',[['RESTAURANT  CRÊPERIE','#e0cbb6','700 15px '+S,.5,.55]]);
 {const[x,y]=R.vs_bear,X=x+21,V=Y+y+21,o=(a,b,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(X+a,V+b,r,0,7);g.fill()};o(0,0,21,'#e6e4df');o(0,0,19.5,'#17191a');for(const a of[-6,6])o(a,-5,3,'#e6e4df');o(0,3,9,'#e6e4df');o(0,6,3,'#17191a');o(-3.5,1,1,'#17191a');o(3.5,1,1,'#17191a');g.fillStyle='#e6e4df';g.font='700 8px '+A;g.textAlign='center';g.fillText('BAR',X,V-13)}
 {const[x,y,w,h]=R.vs_emily;g.fillStyle='#6f6a78';g.beginPath();g.ellipse(x+w/2,Y+y+h/2,w/2,h/2,0,0,7);g.fill();g.fillStyle='#ded9dd';g.textAlign='center';g.font='italic 700 10px '+S;g.fillText('la table',x+w/2,Y+y+15);g.fillText("d'Emily",x+w/2,Y+y+28)}
 t('vs_neige',0,[['LE','#eceae4','800 27px '+A,.5,.17],['BLANCHE','#eceae4','800 29px '+A,.5,.5],['NEIGE','#eceae4','800 27px '+A,.5,.84]]);
 t('vs_sport','#26282a',[['SPORT 2000','#dcdad6','800 22px '+A,.5,.55]]);t('vs_loc','#3a4248',[['LOCATION DE SKIS','#d2d4d4','600 12px '+A,.5,.55]]);t('vs_proxi','#7a1524',[['Proxi','#ece4e0','800 24px '+A,.5,.52]]);
 'HOTEL'.split('').forEach((c,i)=>t('vs_h'+i,0,[[c,'#eceae4','800 34px '+S,.5,.55]]));t('vs_hot','#26282a',[['HÔTEL','#dcd8cc','700 14px '+S,.5,.25],['Le Blanche','#dcd8cc','italic 400 9px '+S,.5,.62],['Neige','#dcd8cc','italic 400 9px '+S,.5,.85]]);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,ens:(u,w,y0,y1,k,[n])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[n]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,typeof c==='string'?H(c):c),
  sous=(M,u,w,k0,k1,y,c,y2=y)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y2,k1),M.V(u,y2,k1),CIMENT,lin(c)),
  joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))},// s>0 : regarde vers u décroissant
  dessus=(M,u,w,k0,k1,y,l,c)=>quad(M.V(u,y,k1),M.V(u+w,y,k1),M.V(u+w,y,k0),M.V(u,y,k0),l,H(c)),
  dalle=(M,O,u,w,k0,k1,y,e,c)=>{O.b(u,w,k0,k1,y-e,y,CIMENT,c);pas(M,u,w,k0,k1,y);neige(M,u+.05,w-.1,k0+.05,k1-.05,y,.05)};
 // barreaux ou planches : une seule face chacun, main courante et lisse basse pleines
 const barres=(M,O,u,w,k,y,h,c,p=.13,r=.3,l=BOIS)=>{O.b(u,w,k-.05,k+.01,y+h-.06,y+h,l,O.va(c,.1));O.b(u,w,k-.04,k,y+.06,y+.12,l,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round(w/p));for(let i=0;i<n;i++){const a=u+w*(i+.5)/n-w/n*r/2;Q(M.V(a,y+.1,k-.01),M.V(a+w/n*r,y+.1,k-.01),M.V(a+w/n*r,y+h-.04,k-.01),M.V(a,y+h-.04,k-.01),l,O.va(c,.2))}})},
  barJ=(M,O,u,k0,k1,y,h,c,p=.13,r=.3,l=BOIS)=>{O.b(u-.03,.06,k0,k1,y+h-.06,y+h,l,O.va(c,.1));fin(()=>{const n=Math.max(1,Math.round((k1-k0)/p));for(let i=0;i<n;i++){const a=k0+(k1-k0)*(i+.5)/n,e=(k1-k0)/n*r/2;Q(M.V(u,y+.08,a-e),M.V(u,y+.08,a+e),M.V(u,y+h-.04,a+e),M.V(u,y+h-.04,a-e),l,O.va(c,.2))}})};
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,t=o.t??.06;O.b(u,w,k-.02,k,y,y+h,METAL,o.fond??'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??.3);O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // store en toile : pan incliné et lambrequin, enseigne facultative sur le lambrequin
 const store=(M,u,w,k,d,y,p,v,c,n,c2)=>{const a=M.V,z=y-p,L=lin(c),N=c2?Math.round(w/.22):1;for(let i=0;i<N;i++){const x=u+w*i/N,e=u+w*(i+1)/N,q=i%2&&c2?lin(c2):L;Q(a(x,z,k+d),a(e,z,k+d),a(e,y,k),a(x,y,k),BOIS,q);Q(a(x,z-v,k+d),a(e,z-v,k+d),a(e,z,k+d),a(x,z,k+d),BOIS,q)}Q(a(u,z,k),a(u,z,k+d),a(u,y,k),a(u,y,k),BOIS,sc(L,.85));Q(a(u+w,z,k+d),a(u+w,z,k),a(u+w,y,k),a(u+w,y,k),BOIS,sc(L,.85));if(n)ens(M,u+.05,w-.1,z-v,z,k+d+.015,n)};
 // bras de bois oblique, du mur (y0,k0) à l'avant-toit (y1,k1)
 const bras=(M,u,y0,k0,y1,k1,c,w=.09,e=.2)=>{const a=M.V,k=lin(c),p=[a(u-w,y0,k0),a(u-w,y1,k1),a(u-w,y1+e,k1),a(u-w,y0+e,k0)],q=[a(u+w,y0,k0),a(u+w,y1,k1),a(u+w,y1+e,k1),a(u+w,y0+e,k0)];Q(...p,BOIS,k);Q(q[1],q[0],q[3],q[2],BOIS,k);Q(q[0],q[1],p[1],p[0],BOIS,sc(k,.75));Q(p[3],p[2],q[2],q[3],BOIS,k)};
 // disque face au dehors : œil-de-bœuf vitré et sa couronne de pierre
 const oeil=(M,O,u,y,r,k,c)=>{const n=12,P=(i,q,e=k)=>M.V(u+Math.cos(i*2*Math.PI/n)*q,y+Math.sin(i*2*Math.PI/n)*q,e);for(let i=0;i<n;i++){Q(P(i,r),P(i,r*1.35),P(i+1,r*1.35),P(i+1,r),PIERRE,O.va(c,.2));if(i%2===0)Q(M.V(u,y,k-.01),P(i,r,k-.01),P(i+1,r,k-.01),P(i+2,r,k-.01),METAL,lin('#1d2326'))}O.b(u-.02,.04,k-.01,k+.02,y-r,y+r,BOIS,'#5a3a28');O.b(u-r,2*r,k-.01,k+.02,y-.02,y+.02,BOIS,'#5a3a28')};
 // mur de pierre percé d'arcades : L = [u, largeur, naissance, flèche], fond en retrait de p
 const arcade=(M,O,u0,u1,k,y0,y1,L,c,p=.4)=>{const V=M.V;let x=u0;const N=10;for(const[u,w,yn,fl]of L){if(u>x)face(M,x,u-x,y0,y1,k,ST,c);const a=t=>yn+fl*Math.sqrt(Math.max(0,1-(2*t-1)**2));joue(M,u,k-p,k,y0,yn,-1,ST,c);joue(M,u+w,k-p,k,y0,yn,1,ST,c);
   for(let j=0;j<N;j++){const s=j/N,t=(j+1)/N,A=u+w*s,B=u+w*t,ya=a(s),yb=a(t);quad(V(A,ya,k),V(B,yb,k),V(B,y1,k),V(A,y1,k),ST,H(c));Q(V(B,yb,k-p),V(B,yb,k),V(A,ya,k),V(A,ya,k-p),CIMENT,sc(lin(c),.75));if(fl>.1){const e=(X,Y)=>[u+w/2+(X-u-w/2)*1.12,yn+(Y-yn)*1.24+.02],q=e(A,ya),r=e(B,yb);Q(V(A,ya,k+.02),V(B,yb,k+.02),V(r[0],r[1],k+.02),V(q[0],q[1],k+.02),PIERRE,sc(lin(c),.85+.3*rn()))}}x=u+w}if(u1>x)face(M,x,u1-x,y0,y1,k,ST,c)};
 // lampe de cuivre en col de cygne
 const lampe=(M,O,u,y,k)=>{tube([M.V(u,y,k),M.V(u,y+1,k+.02),M.V(u,y+1.35,k+.3),M.V(u,y+1.35,k+.62),M.V(u,y+1.15,k+.72)],.03,'#9aa0a0');O.b(u-.2,.4,k+.52,k+.92,y+.9,y+.98,METAL,'#a86a48');O.b(u-.1,.2,k+.62,k+.82,y+.98,y+1.2,METAL,'#a86a48')};
 const DB='#6b3f2a';
 // îlot planté devant la chapelle : muret de pierre, pelouse, allée rouge, massif, rocher et mât au drapeau (photo aérienne et photos e6117494, 782c670d)
 const ilot=()=>{const p=[[-1477.2,-1456.4],[-1481.2,-1457],[-1487.6,-1459],[-1494.8,-1461],[-1500.4,-1461.4],[-1503.6,-1460.6],[-1506,-1458.6],[-1506.4,-1455.8],[-1504.4,-1453.4],[-1498,-1448.6],[-1490.4,-1441.8]],
   entre=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),M=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]);M.L=l;return M},C='#9a9386';
  const muret=(p,h,e,c)=>{for(let i=1;i<p.length;i++){const M=entre(p[i-1],p[i]),n=Math.max(1,Math.round(M.L/1.6)),t=u=>Math.max(sol(M,u,-.8),sol(M,u,.1)+.1)+h;for(let j=0;j<n;j++){const a=M.L*j/n,w=M.L/n,y0=Math.min(sol(M,a,.3),sol(M,a+w,.3),sol(M,a,-.3),sol(M,a+w,-.3))-.3,T=(t(a)+t(a+w))/2;M.b(a-.02,w+.04,-e/2,e/2,y0,T,PIERRE,c);M.b(a-.02,w+.04,-e/2-.03,e/2+.03,T,T+.05,PIERRE,'#aaa396');neige(M,a,w,-e/2,e/2,T+.05,.12)}
    X.choc(M,[[0,0],[M.L,0]],sol(M,M.L/2,0)-.6,t(M.L/2))}};
  muret(p,.22,.42,C);muret([[-1478,-1451.2],[-1485.2,-1452.2],[-1490.2,-1453],[-1491.9,-1451.9],[-1491.3,-1449.9],[-1487.6,-1449.2]],.3,.35,C);
  // pelouse et allée, posées sur le terrain
  const nap=(P,e,l,f)=>{for(const q of P)K.quad(...q.map(([x,z])=>[x,K.hAt(x,z)+e,z]),l,f(q))};
  const zo=[...p,[-1487.5,-1447.5],[-1480.5,-1449.5],[-1477.2,-1451.5]],Z=[];for(let z=-1462;z<-1441;z+=.7){const xs=[];for(let i=0,j=zo.length-1;i<zo.length;j=i++){const a=zo[i],b=zo[j],c=z+.35;if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;Z.push([[a,z+.7],[b,z+.7],[b,z],[a,z]])}}}
  nap(Z,.17,11,()=>H('#465f2b').map(v=>v*(.92+.16*rn())));
  const c=[[-1477.6,-1454.4],[-1481.5,-1454.7],[-1485.2,-1455],[-1488.4,-1455.2],[-1490.8,-1454.8],[-1492.8,-1453.7],[-1493.9,-1452.2],[-1494,-1450.4],[-1493.2,-1448.7],[-1491.6,-1446.6],[-1489.4,-1443.9]],B=(e,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[c[i][0]-(b[1]-a[1])/l*e,c[i][1]+(b[0]-a[0])/l*e]};
  const bande=(e0,e1,h,l,k)=>{for(let i=1;i<c.length;i++){const q=[B(e1,i-1),B(e1,i),B(e0,i),B(e0,i-1)].map(([x,z])=>[x,K.hAt(x,z)+h,z]);const s=(q[1][2]-q[0][2])*(q[3][0]-q[0][0])-(q[1][0]-q[0][0])*(q[3][2]-q[0][2]);if(s<0)q.reverse();K.quad(...q,l,H(k))}};
  for(const[a,b]of[[-1.3,-.45],[-.45,.45],[.45,1.3]])bande(a,b,.23,11,'#6f6058');bande(-1.48,-1.3,.27,11,'#b9b3a6');bande(1.3,1.48,.27,11,'#b9b3a6');
  // massif : terre, touffes et fleurs blanches ; rocher ; mât blanc et drapeau
  const b=[-1500,-1456],dome=(x,z,r,h,k)=>{const g=K.hAt(x,z)+.04,n=7,P=(i,R,v)=>[x+R*Math.cos(i*6.2832/n)*r,g+v*h,z+R*Math.sin(i*6.2832/n)*r];for(let i=0;i<n;i++){Q(P(i+1,1,0),P(i,1,0),P(i,.78,.65),P(i+1,.78,.65),PIERRE,sc(lin(k),.8+.2*rn()));Q(P(i+1,.78,.65),P(i,.78,.65),P(0,0,1),P(0,0,1),PIERRE,sc(lin(k),1+.2*rn()))}};
  dome(b[0],b[1],2.5,.22,'#6b5a45');for(let i=0;i<34;i++){const a=rn()*6.283,r=2.2*Math.sqrt(rn()),x=b[0]+r*Math.cos(a),z=b[1]+r*Math.sin(a),w=.2+.16*rn();dome(x,z,w,.25+w*.9,['#4c6a30','#5a7a38','#46602c'][i%3]);}
  dome(-1496.3,-1454.3,.75,1.05,'#a39c90');
  {const x=-1497.5,z=-1456.2,g=K.hAt(x,z);tube([[x,g-.2,z],[x,g+5,z],[x,g+10,z]],.055,'#e2e2de',0,8);const M=repere([x+.06,z],[.94,.34]);['#26386f','#e8e6e0','#a5242c'].forEach((k,i)=>{const u=i*.42,T=(a,b)=>[M.V(u,g+a-.1*i,.06*Math.sin(i*2)),M.V(u+.42,g+a-.1*(i+1),.06*Math.sin(i*2+2)),M.V(u+.42,g+b-.1*(i+1),.06*Math.sin(i*2+2)),M.V(u,g+b-.1*i,.06*Math.sin(i*2))];const q=T(8.6,9.8);Q(...q,CIMENT,lin(k));Q(q[1],q[0],q[3],q[2],CIMENT,lin(k))});X.choc(M,[[-.15,0],[.1,0]],g-.3,g+9)}};
return{
 // ------------------------------------------------ 1662 : long chalet de pierre, u depuis l'angle du plan, k 0 = mur du corps central
 vs_long(){graine(1662);const G=repere([-1481.65,-1416.11],[-.7581,-.6521]),O=outils(K,G),C='#a3947c',y0=1673.4,F=1674.15;
  // bout gauche : boutique basse et sa terrasse, mur du fond en retrait
  const T=1676.55;face(G,-1.62,.6,y0,T-.35,-.1,ST,C);face(G,5.1,.6,y0,T-.35,-.1,ST,C);joue(G,-1.62,-2.85,-.1,y0-.3,T-.35,1,ST,C);joue(G,-1.02,-.5,-.1,y0,T-.35,-1,ST,C);
  face(G,-1.02,6.12,y0,F+.1,-.32,ST,C);baie(O,-1,1.1,F,2.05,'#d9d6cf',{k:-.45,sd:.3});baie(O,.2,2.2,F+.35,1.7,'#d9d6cf',{k:-.45,n:2,sd:.03});baie(O,2.5,2.55,F+.35,1.7,'#d9d6cf',{k:-.45,n:2,sd:.03});
  O.b(-1.8,7.5,-2.85,.05,T-.35,T,CIMENT,'#d5d0c4');pas(G,-1.7,7.4,-2.8,0,T);neige(G,-1.6,7.2,-2.7,-.1,T,.1);barres(G,O,-.9,6.5,.0,T,1,'#4a382c',.12,.8);barJ(G,O,-1.6,-2.7,-.9,T,1.1,'#6a4a38',.12,.95);O.b(-1.65,.7,-.55,0,T,T+.75,PIERRE,C);
  store(G,-.9,6.4,0,1.5,T-.12,.75,.42,'#9b1836','vs_dolciami');X.choc(G,[[-1.62,-2.8],[-1.62,-.1],[5.7,-.1]],y0,T);X.pots(G,0,4.6,-.15,T+1,[.4,.2,[1,1.3,.8]]);
  // corps central : stores, enseignes, œils-de-bœuf, lampes
  store(G,6.5,5.8,0,1.7,1677.45,.7,.36,'#d8d3c5','vs_lupains');store(G,12.7,8,0,1.5,1677.55,.6,.3,'#cfc7a8',0,'#8f8a72');
  oeil(G,O,7.5,1675.75,.42,.03,C);oeil(G,O,36.7,1675.7,.45,.03,C);oeil(G,O,10.8,1684,.36,.05,DB);oeil(G,O,33.8,1684,.36,.05,DB);
  O.b(24.6,2.9,.0,.12,1677.38,1677.85,METAL,'#d9d9d8');ens(G,24.6,2.9,1677.38,1677.85,.13,'vs_pain');store(G,25.2,3.4,0,1.1,1677.35,.45,.22,'#c4452c');ens(G,28.15,3.85,1677.1,1677.8,.1,'vs_domo');ens(G,32.3,5.3,1677.15,1677.8,.1,'vs_ubac');
  for(const u of[7,24.2,37.9])lampe(G,O,u,1678.4,.02);
  // passage voûté : jour au fond, marche de pierre le long du mur
  O.b(8.9,15,0,.45,y0,F+.1,PIERRE,'#8d867a');pas(G,8.9,15,0,.45,F+.1);
  // cheminées blanches, relevées une à une sur la photo aérienne ; chapeau de béton sur quatre plots
  for(const[x,z,w]of[[-1512.6,-1440.6,1.3],[-1508.8,-1437.2,1.3],[-1505.6,-1434.2,1.6],[-1500.7,-1429.8,2],[-1495.8,-1425.3,2],[-1492.6,-1422.8,1.5],[-1488.5,-1419.2,2],[-1522,-1437.9,1.9],[-1517.9,-1434,1.9],[-1514.3,-1430.7,1.4],[-1511.1,-1427.9,2],[-1509,-1425.6,1.6],[-1504,-1421,1.5],[-1501.5,-1419,2.2],[-1498.5,-1416.3,1.6]]){const u=(x-G.at(0,0)[0])*G.D[0]+(z-G.at(0,0)[1])*G.D[1],k=(x-G.at(0,0)[0])*G.o[0]+(z-G.at(0,0)[1])*G.o[1],t=toitY(G,u,k),h=Math.max(toitY(G,u-w/2,k),toitY(G,u+w/2,k))+.95;O.b(u-w/2,w,k-.33,k+.33,t-1,h,CIMENT,'#dedbd2');for(const a of[-w/2,w/2-.14])for(const e of[-.33,.19])O.b(u+a,.14,k+e,k+e+.14,h,h+.22,CIMENT,'#cfccc3');O.b(u-w/2-.1,w+.2,k-.43,k+.43,h+.22,h+.3,CIMENT,'#d5d2c9');neige(G,u-w/2-.05,w+.1,k-.38,k+.38,h+.3,.12)}
  // balcon du pignon, sous le faîte
  {const y=1686.2;dalle(G,O,20.9,4.4,0,.95,y,.14,'#5f3c2a');barres(G,O,20.9,4.4,.93,y,.95,'#8a4a34',.34,.86);for(const u of[20.95,25.25])barJ(G,O,u,.05,.9,y,.95,'#8a4a34',.3,.8);for(const u of[21.3,24.9])bras(G,u,y-.9,.02,y-.3,.8,DB)}
  // jambes de force sous le grand avant-toit de droite, plafond de bois
  for(const u of[40.2,44.3,48.2,52.4,56.6]){const t=toitY(G,u,-.8);bras(G,u,t-2.7,-2.48,t-.5,-.75,DB,.1,.22)}
  for(const[a,b,k0,k1]of[[38.4,57.9,-2.5,-.62],[5.8,38.2,0,.6],[-2.1,4.6,-2.8,-1.65]]){const n=Math.max(1,Math.round((b-a)/6));for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;for(const[s,e]of p<23.2&&q>23.2?[[p,23.2],[23.2,q]]:[[p,q]]){const Y=u=>toitY(G,u===23.2?(s===23.2?23.3:23.1):u,(k0+k1)/2)-.24;Q(G.V(s,Y(s),k0),G.V(e,Y(e),k0),G.V(e,Y(e),k1),G.V(s,Y(s),k1),BOIS,sc(lin('#7a4630'),.95+.1*rn()))}}}
  // bout droit : retour, enseignes et store du magasin de ski, œil-de-bœuf, pilier d'angle
  store(G,38.35,9.3,-2.5,1.25,1677,.35,.4,'#20263c','vs_botton');for(const[u,w,n]of[[44.65,1.8,'vs_skiset']]){O.b(u,w,-2.5,-2.42,1677.2,1677.68,METAL,'#1d2230');ens(G,u,w,1677.2,1677.68,-2.4,n)}
  X.ensV(G.V(38.33,1676.7,-.15),G.V(38.33,1676.7,-2.05),G.V(38.33,1677.15,-2.05),G.V(38.33,1677.15,-.15),['vs_skiset']);O.b(48.3,4.2,-2.5,-2.4,1677,1677.6,METAL,'#dcdedd');ens(G,48.3,4.2,1677,1677.6,-2.38,'vs_alpes');
  oeil(G,O,50.4,1678.9,.4,-2.46,C);O.b(54.4,1.3,-2.5,-1.15,y0,toitY(G,55,-1.2)-.35,PIERRE,C);X.choc(G,[[54.4,-2.5],[54.4,-1.15],[55.7,-1.15],[55.7,-2.5]],y0,1677)},
 // ------------------------------------------------ 728 : poteaux bruns, poutres sous les dalles, claires-voies
 vs_poteaux(){graine(728);const BR='#7a4630',GC='#7d8b90',CR='#e6dccb',D=1.62,N1=[1679.4,1682.1,1684.8],N2=[1679.4,1682.1,1684.8,1687.55,1690.25];
  const corps=(i,ys,pas_,joints,brise)=>{const M=m(i),O=outils(K,M),L=M.L,a=joints[0],b=L-joints[1],n=Math.round((b-a)/pas_);
   for(const y of ys){O.b(a,b-a,0,D,y-.2,y,CIMENT,CR);pas(M,a,b-a,0,D,y);neige(M,a+.05,b-a-.1,.1,D-.05,y,.05);const v=ys.indexOf(y)===0?1:0;barres(M,O,a,b-a,D-.05,y,1,GC,.13,.3,METAL);if(v&&i===4)O.b(7,12,D-.09,D-.07,y+.12,y+.93,BOIS,'#3f8f74')}
   for(let j=0;j<=n;j++){const u=a+.08+(b-a-.16)*j/n,t=toitY(M,Math.min(L-.1,Math.max(.1,u)),D-.1)-.2;O.b(u-.1,.2,D,D+.18,ys[0]-.75,t,BOIS,O.va('#683a2b',.16));
    for(const y of[...ys])bras(M,u,y-.44,.02,y-.44,D,'#683a2b',.085,.23);if(j<n)for(let e=0;e<ys.length;e++)if((j+e*0)%2===1&&j%4===3)O.b(u-.04,.08,.05,1.1,ys[e],ys[e]+1.9,CIMENT,'#d6cdbd')}
   for(const u0 of brise)for(let j=0;j<8;j++){const u=u0+j*.36;O.b(u,.09,D+.14,D+.22,ys[0]-.75,toitY(M,Math.min(L-.1,u),D)-.75,BOIS,O.va('#9a5636',.2))}
   const w=9;for(let j=0;j<w;j++){const p=L*j/w+.05,q=L*(j+1)/w,y=toitY(M,(p+q)/2,.5)-.18;Q(M.V(p,y,.02),M.V(q-.05,y,.02),M.V(q-.05,y,D),M.V(p,y,D),BOIS,sc(lin('#6e4a38'),.94+.12*rn()))}return[M,O]};
  const[B,P]=corps(4,N1,2,[.95,1.7],[6.8,17]),[A,O]=corps(6,N2,2.1,[0,1.6],[]);corps(7,N2,1.75,[0,0],[]);
  // voiles crème aux bouts
  for(const[M,q,u,w]of[[B,P,0,.95],[B,P,28.75,1.65],[A,O,14.25,1.55]])q.b(Math.min(u,M.L-w),w,0,D+.12,1675,toitY(M,Math.min(u,M.L-w)+w/2,D-.1)-.17,CIMENT,CR);
  // joue du dernier étage du bas corps et retour de la tour
  // rez-de-chaussée du bas corps : murs de pierre, boutique, véranda noire de la brasserie, terrasses
  const y=1676.3;face(B,.95,28,1674.9,1679.2,.03,0,'#6d6357');for(const u of[1.1,5.1,9.6,14,18.5,23,27.6])P.b(u,.55,.03,.35,1675,1679.2,PIERRE,'#8f877a');
  baie(P,1.7,3.2,y,2.35,'#b9b4aa',{k:.06,n:3,sd:.03});P.b(.75,3.4,D+.1,D+.2,1678.55,1679.2,METAL,'#e9e8e6');ens(B,.75,3.4,1678.55,1679.2,D+.22,'vs_atchoum');for(let i=0;i<4;i++){P.b(1.6,1.7,.6+i*.35,3.2,1675,y-i*.2,BOIS,'#7a5a48');pas(B,1.6,1.7,.6+i*.35,3.2-0,y-i*.2)}
  for(const u of[-.1,3.45])P.b(u,1.5,2.6,3.3,1675.2,1676.75,BOIS,'#35502f');
  const v=(u0,u1,n)=>{const k=2.65;P.b(u0,u1-u0,.05,k,1675,y,CIMENT,'#d8cdb2');pas(B,u0,u1-u0,.05,k,y);barres(B,P,u0,u1-u0,k,y,.95,'#a8703c',.3,.72);P.b(u0-.1,u1-u0+.2,k-.2,k+.05,1678.15,1678.72,METAL,'#1f2122');P.b(u0-.1,u1-u0+.2,.05,k-.2,1678.6,1678.72,METAL,'#3a3432');neige(B,u0,u1-u0,1.7,k,1678.72,.08);const c=Math.round((u1-u0)/1.9);for(let i=0;i<=c;i++)P.b(u0+(u1-u0-.08)*i/c,.08,k-.16,k-.08,y+.9,1678.15,METAL,'#b9b9a8');for(let i=0;i<c;i++)P.vitre(u0+(u1-u0)*i/c+.1,(u1-u0)/c-.12,y+.95,1.2,k-.12,.04);X.choc(B,[[u0,.1],[u0,k],[u1,k],[u1,.1]],1675,y+.95)};
  v(4.2,9.7);v(11.4,16.1);ens(B,4.95,4.6,1678.2,1678.66,2.72,'vs_ours');ens(B,3.95,1.05,1677.9,1678.95,2.75,'vs_bear');ens(B,12.6,2.1,1678.2,1678.66,2.72,'vs_burger');baie(P,9.85,1.4,1675.7,2.4,'#2a2c2c',{k:.4,n:2,sd:.3});
  store(B,16.6,5.6,D,1.5,1678.95,.45,.3,'#7a2430');store(B,22.6,6,D,1.3,1678.95,.45,.36,'#7a1524');P.b(23.2,1.5,D+1.28,D+1.31,1678.12,1678.6,METAL,'#7a1524');ens(B,23.2,1.5,1678.12,1678.6,D+1.34,'vs_proxi');baie(P,17.1,4.9,1675.7,2.5,'#6b4a36',{k:.06,n:4,sd:.03});baie(P,23.4,4,1675.7,2.6,'#7d2434',{k:.06,n:3,sd:.03});
  // ours blanc debout devant l'entrée, sur la terrasse
  {const g=sol(B,11,3.6),W=lin('#dddcd6'),NO=lin('#26282a'),ov=(u,y,k,a,h,p,c=W,t=0,n=12,m=8)=>{const P=(i,j)=>{const f=j/m*Math.PI,e=i/n*6.28319,R=Math.sin(f),yy=Math.cos(f)*h,zz=Math.sin(e)*R*p;return B.V(u+Math.cos(e)*R*a,g+y+yy*Math.cos(t)-zz*Math.sin(t),k+zz*Math.cos(t)+yy*Math.sin(t))};for(let i=0;i<n;i++)for(let j=0;j<m;j++)Q(P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j),CIMENT,sc(c,.94+.1*rn()))};
   outil.roche(K,B,10.55,11.5,3.3,4.15,g-.05,g+.12,CIMENT,W,.05,.02);for(const s_ of[-1,1]){const u=11.02+s_*.2;ov(u,.42,3.72,.19,.42,.22);ov(u,.16,3.9,.15,.1,.24);ov(u+s_*.2,1.28,3.78,.1,.36,.12,W,.35);ov(u+s_*.17,1,3.98,.09,.13,.1);ov(u-s_*.05,2.17,3.66,.07,.08,.04);ov(u-s_*.11,2.03,3.97,.02,.02,.02,NO,0,6,4)}
   ov(11.02,.95,3.68,.36,.6,.3);ov(11.02,1.42,3.68,.29,.42,.25);ov(11.02,1.78,3.7,.17,.24,.17);ov(11.02,2,3.78,.18,.19,.21);ov(11.02,1.94,3.99,.09,.08,.14);ov(11.02,1.97,4.13,.035,.03,.02,NO,0,6,4);X.choc(B,[[10.6,3.4],[11.45,3.4],[11.45,4.1],[10.6,4.1],[10.6,3.4]],g,g+2)}
  // rez-de-chaussée de la tour : vitrages sombres, terrasse de bois et son garde-corps
  const t=1676.5;face(A,0,14.3,1674.9,1679.2,.02,ST,'#8a8378');for(let i=0;i<4;i++)baie(O,.8+i*3.35,2.7,t,2.3,'#3a2f28',{k:.05,n:2,sd:.03});store(A,.6,13,D,1.6,1679,.4,.25,'#2f6b52');
  },
 // ------------------------------------------------ 730 : trois rangs de balcons décalés, rez-de-chaussée de pierre
 vs_authentique(){graine(730);const G=repere([-1550.9,-1538.55],[.9944,.1055]),O=outils(K,G),L=31.15,BR='#8c6c4a',CR='#e8e0d2',ys=[1679.75,1682.6,1685.45,1688.35],k0=-1.02,k1=.02,y=1676.15,C='#9b948a';
  // rangées : garde-corps de planches, dalle ; entre deux, corps blanc aux joues obliques
  const rangs=[[[0,4.5],[6.5,12.1],[14.4,19.9],[22.1,27.5],[29.6,L]],[[2.4,8.2],[10.1,15.9],[18,23.5],[25.6,L]],[[0,3.9],[5.6,11.5],[13.7,19.4],[21.5,27],[29.1,L]]];
  rangs.forEach((r,e)=>{const a=ys[e],b=ys[e+1];O.b(0,L,k0,k1-.12,a-.18,a,CIMENT,CR);pas(G,0,L,k0,k1,a);let x=0;for(const[u,v]of[...r,[L,L]]){if(u-x>.3){const p=x+.02,q=u-.02,d=.55,t=e===2?undefined:b-.18,Y=w=>t??toitY(G,Math.min(L-.1,w),-.4)-.25;quad(G.V(p,a-.18,k1-.12),G.V(q,a-.18,k1-.12),G.V(q,Y(q),k1-.12),G.V(p,Y(p),k1-.12),0,H(CR));
     for(const[s,w]of[[p,p-d],[q,q+d]]){const z=[G.V(w,a,k0+.02),G.V(s,a,k1-.12),G.V(s,Y(s),k1-.12),G.V(w,Y(w),k0+.02)];if(s===q)z.reverse();quad(...z,0,H('#efe9dd'))}}x=v}
   for(const[u,v]of r){O.b(u,v-u,k1-.12,k1+.12,a-.2,a+.02,BOIS,O.va(BR,.1));barres(G,O,u,v-u,k1+.1,a,1.18,BR,.21,.74);const w=v-u;if(w>3){O.volet(u+.75,1.5,a+.02,2.05,k0+.07,'#6a4436',{p:.18});baie(O,u+3,1.5,a+.02,2.05,'#7a5a48',{k:k0+.03,n:2,sd:.3+.4*rn()})}else baie(O,u+.6,Math.min(1.2,w-.7),a+.02,2.05,'#7a5a48',{k:k0+.03,sd:.4})}});
  // poteaux bruns de toute la hauteur, bandeau de bois, rive claire
  for(let i=0;i<9;i++){const u=Math.min(L-.32,1.1+i*3.83);O.b(u-.02,.32,-.42,k1+(i===8?.13:0),ys[0]-.2,toitY(G,Math.min(L-.1,u+.1),-.2)-.3,BOIS,O.va(BR,.14))}
  for(let i=0;i<5;i++){const a=L*i/5,b=L*(i+1)/5,t=toitY(G,(a+b)/2,0)-.12;O.b(a,b-a,-.1,.2,t-1.05,t-.05,BOIS,O.va(BR,.1))}
  // rez-de-chaussée : arcades de pierre avancées sous les balcons
  const kf=-.42,A=[[2.2,2.2,1677.9,.7],[6.4,2.2,1677.9,.7],[10.2,2.3,1677.9,.7],[14,2.3,1677.9,.7],[18,1.9,1677.8,.6],[20.35,1.5,1677.8,.6],[22.3,2.1,1677.8,.6],[26.1,2.2,1678,.65]];arcade(G,O,0,L,kf,1675.2,ys[0]-.18,A,C,.5);joue(G,L,k0-.1,kf,1675.2,ys[0]-.18,-1,ST,C);
  A.forEach(([u,w,q,f],i)=>baie(O,u-.05,w+.1,y,q+f-y,'#4a3a30',{k:k0+.08,n:2,sd:i===7?.4:.03}));
  store(G,8.8,8.5,kf,2.6,1679.3,.95,.25,'#2f9a68');store(G,17.7,6.7,kf,1.9,1679.3,.55,.32,'#77736c','vs_auth');O.b(25.9,2.2,kf,kf+.08,1679,1679.45,BOIS,'#7a5a42');ens(G,25.9,2.2,1679,1679.45,kf+.1,'vs_resto');
  // face est : enseigne ronde
  {const E=m(3);const P=outils(K,E);for(let e=0;e<3;e++)barres(E,P,8.85,2.5,.08,1680.5+e*2.75,.95,BR,.22,.72)}
  // garage bas au nord : dalle, mur courbe et porte à lames, vus de la route
  {const E=repere([-1520.2,-1553.2],[-.0373,-.9993]),P=outils(K,E);P.b(-.1,5.4,-6,.25,1679.2,1679.62,CIMENT,'#cfcabd');P.b(2.3,2.7,.0,.05,1676.7,1679.15,METAL,'#8b8d8c');for(let i=1;i<8;i++)P.b(2.3,2.7,.05,.06,1676.7+i*.3,1676.72+i*.3,METAL,'#5d605f')}},
 // ------------------------------------------------ 689 : porche de pierre, mur peint, clocher
 vs_chapelle(){graine(688);ilot();graine(689);// porche, parvis, escalier et mur du fond : va_xa.js (xa_chapelle)
  // clocher : fût de pierre qui s'amincit, quatre baies superposées qui le traversent du nord au sud, croix de métal
  const T=repere([-1451.8,-1441],[.9463,.3232]),P=outils(K,T),h0=1676.5,h1=1690,w=t=>1-.28*t,d=t=>.8-.18*t,Y=t=>h0+(h1-h0)*t,oy=[1681.2,1683.1,1685,1686.9];
  const S=(u,t,k)=>T.V(u*w(t),Y(t),k*d(t)),CL='#6d655a',n=18;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,k=H(CL).map(v=>v*(.92+.16*rn()));for(const s of[-1,1]){const q=[S(s,a,-s),S(s,a,s),S(s,b,s),S(s,b,-s)];if(s>0)q.reverse(),q.push(q.shift());const z=s>0?[S(1,a,1),S(1,a,-1),S(1,b,-1),S(1,b,1)]:[S(-1,a,-1),S(-1,a,1),S(-1,b,1),S(-1,b,-1)];quad(...z,ST,k);
    const m0=Y(a),m1=Y(b),ou=oy.some(o=>m1>o+.05&&m0<o+1.35);const A=[-s,-.45*s,.45*s,s];for(let j=0;j<3;j++){if(j===1&&ou)continue;quad(S(A[j],a,s),S(A[j+1],a,s),S(A[j+1],b,s),S(A[j],b,s),ST,k)}}}
  for(const o of oy){const t=(o+.7-h0)/(h1-h0),e=.45*w(t),q=d(t);for(const s of[-1,1])joue(T,s*e,-q,q,o,o+1.4,s<0?-1:1,ST,CL);dessus(T,-e,2*e,-q,q,o,ST,CL);sous(T,-e,2*e,-q,q,o+1.4,'#5d574c');P.b(-.2,.4,-.2,.2,o+.35,o+.8,METAL,'#4a4a40');P.b(-.12,.24,-.12,.12,o+.8,o+1,METAL,'#4a4a40');P.b(-e,2*e,-.03,.03,o+1.02,o+1.1,METAL,'#3a332c')}
  P.b(-.74,1.48,-.64,.64,h1-.02,h1+.12,PIERRE,CL);neige(T,-.7,1.4,-.6,.6,h1+.12,.12);P.b(-.05,.1,-.05,.05,h1,h1+2.6,METAL,'#6a3a30');P.b(-.55,1.1,-.05,.05,h1+1.7,h1+1.8,METAL,'#6a3a30');X.choc(T,[[-1,-.8],[1,-.8],[1,.8],[-1,.8],[-1,-.8]],h0-.5,h1)},
 // ------------------------------------------------ 726, Le Blanche Neige : terrasse sur arcades, balcon, enseignes
 vs_neige(){graine(726);const G=repere([-1458.45,-1400.42],[-.8117,-.5841]),O=outils(K,G),C='#968f83',BO='#a8703a',kw=-1.08,kf=.12,y0=1672.9,T=1676.15,V=G.V;
  const A=[[.6,2,1674.9,.7],[3.3,1.5,1674.9,.7],[6.3,2,1674.9,.75],[9.4,2.5,1674.9,.85],[12.1,2.4,1674.7,1.1],[15.8,2.2,1674.7,1.15]];arcade(G,O,0,19.15,kf,y0,T-.22,A,C,.35);joue(G,0,-1.2,kf,y0,T-.2,1,ST,C);joue(G,19.15,-1.2,kf,y0,T-.2,-1,ST,C);
  O.b(-.1,19.4,kw-.1,.35,T-.22,T,CIMENT,'#aba598');pas(G,-.1,19.4,kw,.35,T);neige(G,0,19.2,kw+.1,.25,T,.08);barres(G,O,-.1,19.4,.3,T,1.05,BO,.24,.7);barJ(G,O,19.25,kw,.25,T,1.05,BO,.24,.7);
  const kb=kf-.33,VE='#1f5a44';baie(O,.6,2,y0+.6,2.7,VE,{k:kb,n:3,sd:.03});baie(O,3.3,1.5,y0+.5,2.6,VE,{k:kb,n:2,sd:.3});
  // baies peintes : aplats de paysage, dessins non reproduits
  for(const[u,w,b]of[[6.3,2,.9],[9.4,2.5,1.75]]){face(G,u,w,y0,y0+b,kb+.18,ST,C);face(G,u,w,y0+b,1675.8,kb,0,'#4f8a4a');O.b(u+w*.1,w*.35,kb,kb+.01,y0+b+.1,y0+b+.7,BOIS,'#b9a24c');O.b(u+w*.55,w*.3,kb,kb+.01,y0+b+.1,y0+b+.9,BOIS,'#3f6f9a')}
  // porte verte et ses vitraux en losanges
  O.b(12.1,2.4,kb-.02,kb,y0+.6,1675.85,METAL,'#23302b');{const k=['#b8433a','#c9a53c','#3f7f9c','#4f8f58','#d8d2c0','#8a4a7a'];for(const s of[0,1])for(let i=0;i<4;i++)for(let j=0;j<6;j++){const u=12.22+s*1.62+(i+.5)*.14,v=1674.45+j*.22+(i%2)*.11;if(((u-13.3)/1.2)**2+Math.max(0,(v-1674.7)/1.1)**2>.86)continue;Q(V(u,v-.11,kb+.01),V(u+.07,v,kb+.01),V(u,v+.11,kb+.01),V(u-.07,v,kb+.01),METAL,lin(k[Math.floor(rn()*6)]))}}
  O.volet(12.2,.7,y0+.7,.95,kb+.05,VE,{bar:0});O.volet(13.7,.7,y0+.7,.95,kb+.05,VE,{bar:0});O.b(12.85,.9,kb,kb+.05,y0+.6,1675.6,BOIS,VE);O.vitre(12.95,.7,1674.6,.85,kb+.07,.3);for(const u of[15.8,16.9])O.volet(u,1.1,y0+.5,3,kb+.04,VE,{p:.16,bar:0});
  store(G,-.2,8.4,.35,1.1,T-.12,.35,.22,'#4a4f4c');
  // balcon de bois de l'étage, consoles sous l'avant-toit
  const yb=1679.1;dalle(G,O,9.3,5.6,kw,0,yb,.16,'#c9a878');barres(G,O,9.3,5.6,0,yb,1.05,BO,.24,.7);for(const u of[9.33,14.87])barJ(G,O,u,kw,-.05,yb,1.05,BO,.24,.7);for(const u of[9.8,12.1,14.4])bras(G,u,yb-.75,kw,yb-.3,-.1,'#d9d6cc');
  for(let i=0;i<9;i++){const u=1.6+i*2.1,t=toitY(G,u,-.05)-.2;bras(G,u,t-1.3,kw+.02,t-.25,-.05,'#5d7a70',.05,.13)}
  ens(G,4.5,1,1679,1680.1,-.1,'vs_hot');O.b(4.4,1.2,-.14,-.11,1679,1680.1,METAL,'#26282a');
  // pignon ouest : lettres, balcons, consoles
  const E=repere([-1469.17,-1385.52],[.5841,-.8117]),P=outils(K,E),ke=-1.08;ens(E,12.7,2.6,1680,1681.4,ke+.06,'vs_neige');for(let i=0;i<5;i++)ens(E,16.6,.34,1680.6-i*.42,1681-i*.42,ke+.06,'vs_h'+i);
  for(const u of[10.2,12.5,15])bras(E,u,toitY(E,u,-.1)-2,ke,toitY(E,u,-.1)-.45,-.05,'#5d7a70',.05,.14)},
 // ------------------------------------------------ 742 : commerces sous la terrasse courbe
 vs_precision(){/* refait dans va_xa.js (xa_commerces) */},
 // ------------------------------------------------ 2657 : terrasse sur boutique, escalier et son porche
 vs_sport(){graine(2657);const M=repere([-1446.77,-1381.49],[-.7621,-.6475]),O=outils(K,M),BO='#a8703a',T=1676.35;
  O.b(0,17,-.2,.3,T-.3,T,CIMENT,'#a39d91');barres(M,O,0,16.9,.25,T,1.05,BO,.24,.7);O.b(2,2,.3,.33,T+.2,T+.65,METAL,'#3a4248');ens(M,2,2,T+.2,T+.65,.35,'vs_loc');O.b(6.8,3.2,.02,.1,T-.95,T-.5,METAL,'#26282a');ens(M,6.8,3.2,T-.95,T-.5,.12,'vs_sport');
  for(const u of[.1,4.8])store(M,u,4.6,.1,2.1,1675.1,.75,.25,'#dedbd2');
  // escalier perpendiculaire à la façade, garde-corps, porche à deux pans
  const n=16,u=17,w=1.9,g=1673.2,e=(T-g)/n,f=.33;for(let i=0;i<n;i++){const y=T-e*i;O.b(u,w,i*f,(i+1)*f,g-.5,y,CIMENT,O.va('#a9a499',.08));pas(M,u,w,i*f,(i+1)*f,y)}
  fin(()=>{const N=22,S=lin(BO);for(const s of[u-.03,u+w+.03])for(let i=0;i<N;i++){const k=n*f*(i+.2)/N,y=T-k*(T-g)/(n*f);Q(M.V(s,y+.05,k),M.V(s,y+.05,k+.15),M.V(s,y+1,k+.15),M.V(s,y+1,k),BOIS,O.va(BO,.2))}});for(const s of[u-.03,u+w+.03]){const a=M.V(s,T+1,0),b=M.V(s,g+1,n*f);tube([a,b],.05,BO)}X.choc(M,[[u,0],[u,n*f]],g-.4,T+1);X.choc(M,[[u+w,0],[u+w,n*f]],g-.4,T+1);
  const kp=n*f-2.2,ke=n*f+.3,h=g+2.5;for(const k of[kp,ke])for(const s of[u-.25,u+w+.1])O.b(s,.16,k-.08,k+.08,g-.4,h,BOIS,BO);for(const k of[kp,ke]){O.b(u-.4,w+.8,k-.07,k+.07,h,h+.16,BOIS,BO)}
  const r=h+1.05,V=M.V,a=u-.55,b=u+w+.55,c=u+w/2,A=kp-.4,B=ke+.45,C=lin('#a07048');for(let i=0;i<5;i++){const p=i/5,q=(i+1)/5,y=t=>h+.1+(r-h-.1)*t;Q(V(a+(c-a)*p,y(p)+.03,A),V(a+(c-a)*p,y(p)+.03,B),V(a+(c-a)*q,y(q),B),V(a+(c-a)*q,y(q),A),BOIS,sc(C,.85+.3*rn()));Q(V(b+(c-b)*p,y(p)+.03,B),V(b+(c-b)*p,y(p)+.03,A),V(b+(c-b)*q,y(q),A),V(b+(c-b)*q,y(q),B),BOIS,sc(C,.85+.3*rn()))}
  for(const k of[A+.05,B-.05])for(const s of[a,b]){const p=[V(s,h+.02,k),V(c,r-.08,k),V(c,r+.08,k),V(s,h+.2,k)];Q(...p,BOIS,lin(BO))}}
}};
