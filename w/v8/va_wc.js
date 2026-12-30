// Valberg, points 17 à 38 du tour : ce qui manquait en comparant photo et jeu. Mur et clôture de la voie 27, clôtures et cabane devant le Lagopède, La Ruche (731),
// jardinières du giratoire, bornes du parking de la chapelle, tertre du parking Valberg Plaza, affiches de l'école de ski, enseignes ovales du 730.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect, la vue aérienne et le laser pour les places. Outils de murs et de clôtures : ceux de va_g.js.
// Chaque tracé va de gauche à droite pour qui regarde ; le devant est du côté de o = (-dz, dx).
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={wc_ruche:[0,0,330,92],wc_rond:[334,0,120,104],wc_emily:[458,0,150,150],wc_esfr:[612,0,60,150],wc_esfb:[676,0,150,150],wc_loc:[830,0,130,150]},H=152;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';
 const t=(s,x,y,p,c,w)=>{g.font=p;g.fillStyle=c;g.fillText(s,x,Y+y,w)},SC='"Monotype Corsiva","Brush Script MT",Georgia,serif';
 t('La Ruche',165,46,'italic 700 88px '+SC,'#2a2320',316);
 g.fillStyle='#1c1b1b';g.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;g.lineTo(394+58*Math.cos(a),Y+52+50*Math.sin(a))}g.closePath();g.fill();g.strokeStyle='#e8e4da';g.lineWidth=4;g.stroke();t('La Ruche',394,52,'italic 700 28px '+SC,'#f0ece2',92);
 t('la table',527,34,'italic 700 40px '+SC,'#b0576a',130);t("d'Emily",535,92,'italic 700 56px '+SC,'#8e2f45',140);
 g.fillStyle='#c01f3a';g.fillRect(612,Y,60,150);g.save();g.translate(642,Y+75);g.rotate(-Math.PI/2);t2(g,'ESF','italic 900 58px "Arial Black",Arial,sans-serif','#f2eeee',140);g.restore();
 g.fillStyle='#e9e9e8';g.fillRect(676,Y,150,150);t('ESF',772,70,'italic 900 40px "Arial Black",Arial,sans-serif','#c01f3a',88);g.fillStyle='#27458f';g.beginPath();g.arc(704,Y+70,15,0,7);g.fill();g.fillStyle='#c01f3a';g.beginPath();g.arc(704,Y+70,8,0,7);g.fill();
 g.fillStyle='#1f2d62';g.fillRect(830,Y,130,150);g.fillStyle='#e6e8ee';g.fillRect(842,Y+8,106,86);g.fillStyle='#c4202f';g.beginPath();g.arc(876,Y+34,11,0,7);g.fill();g.strokeStyle='#24367f';g.lineWidth=13;g.beginPath();g.moveTo(868,Y+76);g.quadraticCurveTo(906,Y+72,926,Y+30);g.stroke();t('LOCATION',895,112,'700 20px Arial,sans-serif','#dfe2ec',110);t('RENT',895,134,'700 20px Arial,sans-serif','#dfe2ec',80);
 g.restore()};
const t2=(g,s,p,c,w)=>{g.font=p;g.fillStyle=c;g.fillText(s,0,2,w)};
const GRIS=['#8f8a80','#a0998b','#7c786f','#989083','#b0a897'],BLOC=['#a09a8c','#b1a996','#8b867b','#bcb4a2','#969080'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{fin,tube}=X,W0={at:(x,z)=>[x,z]};
 // chemin le long d'une ligne brisée : V(s, altitude, avancée)
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 // coupures régulières, en gardant les angles
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 // sol devant et dessus du mur, lissés
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
 // corps plein : face, dessus, dos, bouts
 const corps=(W,f,ep,l,c,e=0)=>{const k=lin(c),U=coupes(W,1.2),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 // une pierre en saillie : contour (s,y), biseau, face
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
 // appareil irrégulier : rangs ondulés, pierres de taille variable
 const appareil=(W,f,w,h,e,cs)=>{const T=s=>f.t(s)-.02;let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,T(s)-f.b(s));const n=Math.max(1,Math.round(m/h));for(let j=0;j<n;j++){let s=-(j%2)*w*.4*rn();while(s<W.L-.04){let l=w*(.6+.9*rn());if(W.L-s-l<w*.35)l=W.L-s;const a=Math.max(0,s)+.012,b=Math.min(W.L,s+l)-.012;s+=l;if(b-a<.06)continue;const Y=(u,v)=>T(u)-m+m*v/n+.03*Math.sin(u*2.3+j*1.7)*(v>0&&v<n?1:0),lo=(u,v)=>Math.max(f.b(u),Y(u,v)),y0=lo(a,j)+.012,y1=lo(b,j)+.012,y2=Y(b,j+1)-.012,y3=Y(a,j+1)-.012;if(y2-y1<.05||y3-y0<.05)continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
    pierre(W,[[a+r(),y0],[b-r(),y1],[b,y1+r()],[b-r(),y2],[a+r(),y3],[a,y3-r()]],e*(.7+.6*rn()),sc(lin(cs[rn()*cs.length|0]),.82+.36*rn()))}}};
 const neige=(W,f,e0,e1)=>{const U=coupes(W,1.2),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
 const heurt=(p,W,f,h)=>{for(let i=1;i<p.length;i++){const a=W.S[i-1],b=W.S[i];X.choc(W0,[p[i-1],p[i]],Math.min(f.b(a),f.b(b)),Math.max(f.t(a),f.t(b))+h)}};
 // mur de pierre à joints : h hauteur, ta [largeur, hauteur] des pierres ; co couronnement
 const mur=(p,h,o={})=>{const W=chemin(p),f=profil(W,h);corps(W,f,.42,CIMENT,o.jo??'#857f74');fin(()=>appareil(W,f,...(o.ta??[.42,.24]),o.e??.045,o.cs??GRIS));if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.07};corps(W,g,.48,CIMENT,o.co,.09)}neige(W,s=>f.t(s)+(o.co?.07:0),-.44,.04);heurt(p,W,f,o.bar?1:.05);return[W,f]};
 const enduit=(p,h,c)=>{const W=chemin(p),f=profil(W,h);corps(W,f,.22,CREPI,c);neige(W,f.t,-.21,-.01);heurt(p,W,f,.8);return[W,f]};
 // enrochement : gros blocs posés sur deux ou trois rangs, chacun en retrait du précédent
 const blocs=(p,h,cs=BLOC)=>{const W=chemin(p),f=profil(W,h);let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,f.t(s)-f.b(s)-.3);const n=Math.max(1,Math.round(m/.62));for(let j=0;j<n;j++){let s=-.4*rn();while(s<W.L-.2){const l=.65+.75*rn(),c=Math.min(W.L-.2,Math.max(.2,s+l/2)),b=f.b(c)+.22,t=f.t(c),r=(t-b)/n,y=b+r*(j+.5);s+=l*.94;rocher(W,c,y,-.28-j*.22,l*.56,r*.62,.42+.16*rn(),sc(lin(cs[rn()*cs.length|0]),.85+.3*rn()))}}heurt(p,W,f,.05);return[W,f]};
 // un bloc : sphère de 8 par 5, cabossée et à facettes
 const rocher=(W,s,y,e,a,b,c,k)=>{const n=8,m=5,d=Array.from({length:12},()=>.80+.3*rn()),o=rn()*6,P=(i,j)=>{const t=i/m*Math.PI-Math.PI/2,f=(j%n)/n*Math.PI*2+o,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.72),w=i%m?d[(i*5+j%n*3)%12]:.92;return W.V(s+q(Math.cos(f)*Math.cos(t))*a*w,y+q(Math.sin(t))*b*w,e+q(Math.sin(f)*Math.cos(t))*c*w)};
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)Q(P(i,j+1),P(i,j),P(i+1,j),P(i+1,j+1),PIERRE,sc(k,.9+.2*rn()))};
 // clôture : poteaux et lisses rondes ; y(s) bas, hs hauteurs des lisses
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,6)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,6)}};
 // piquets jointifs ou espacés entre deux lisses
 const piquets=(W,s0,s1,y,o={})=>{const{h=1,l=.08,p=.17,c='#76624f'}=o,B=(s,w,e0,e1,a,b,k)=>{const t=lin(k);for(const[u,v,z]of[[e1,e1,1],[e0,e0,-1]])z>0?Q(W.V(s,a,u),W.V(s+w,a,u),W.V(s+w,b,u),W.V(s,b,u),BOIS,t):Q(W.V(s+w,a,v),W.V(s,a,v),W.V(s,b,v),W.V(s+w,b,v),BOIS,t);Q(W.V(s,b,e1),W.V(s+w,b,e1),W.V(s+w,b,e0),W.V(s,b,e0),BOIS,sc(t,1.1));Q(W.V(s,a,e0),W.V(s,a,e1),W.V(s,b,e1),W.V(s,b,e0),BOIS,t);Q(W.V(s+w,a,e1),W.V(s+w,a,e0),W.V(s+w,b,e0),W.V(s+w,b,e1),BOIS,t)};
  lisses(W,s0,s1,y,{hs:[.25,h-.2],c,po:h+.04,p:2,r:.035});fin(()=>{const n=Math.round((s1-s0)/p);for(let i=0;i<n;i++){const s=s0+(i+.5)*(s1-s0)/n-l/2;B(s,l,.075,.10,y(s)+.08,y(s)+h*(.97+.05*rn()),c)}})};
 const cloture=(p,o={},g=lisses)=>{const W=chemin(p),y=s=>K.hAt(...W.at(s));g(W,.05,W.L-.05,y,o);for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+(o.h??1.05))}return W};
 // pelouse posée sur le terrain, l'été ; neige l'hiver
 const gazon=(p,e,k='#4b5f2e')=>{const x0=Math.min(...p.map(q=>q[1])),x1=Math.max(...p.map(q=>q[1]));for(let z=x0;z<x1;z+=.7){const c=z+.35,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[a,z+.7],[b,z+.7],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+e,z]),11,sc(lin(k),.9+.2*rn()))}}}};

 const HX=K.hex,quad=K.quad,sol=(M,u,k)=>K.hAt(...M.at(u,k)),neigeM=X.neige;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?HX(c):c,y0,y1)}};
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 // panneau plein en ellipse, tranche comprise
 const ovale=(M,u,y,a,b,k,c,bord)=>{const n=20,p=(i,f,e)=>M.V(u+Math.cos(i/n*6.28319)*a*f,y+Math.sin(i/n*6.28319)*b*f,e);for(let i=0;i<n;i++){Q(p(i,1,k-.05),p(i+1,1,k-.05),p(i+1,1,k),p(i,1,k),METAL,lin(bord));Q(p(i,.93,k),p(i,1,k),p(i+1,1,k),p(i+1,.93,k),METAL,lin(bord));Q(M.V(u,y,k),p(i,.93,k),p(i+1,.93,k),M.V(u,y,k),METAL,lin(c))}};
 // clôture de cadres de fer brun : deux lisses hautes, barreaux fins et planches larges en alternance (photos 818c2ce9 et be53efda)
 const grille=(W,s0,s1,y,o={})=>{const{h=1.05,e=0,p=2.15,fer='#6b3f30',bo='#40302a'}=o,n=Math.max(1,Math.round((s1-s0)/p));
  const barre=(a,b,w,e0,e1,y0,y1,l,k)=>{const V=W.V,A=y(a),B=y(b);Q(V(a,A+y0,e1),V(b,B+y0,e1),V(b,B+y1,e1),V(a,A+y1,e1),l,k);Q(V(b,B+y0,e0),V(a,A+y0,e0),V(a,A+y1,e0),V(b,B+y1,e0),l,k);if(w===2)return;if(w){Q(V(a,A+y1,e1),V(b,B+y1,e1),V(b,B+y1,e0),V(a,A+y1,e0),l,sc(k,1.1));Q(V(a,A+y0,e0),V(b,B+y0,e0),V(b,B+y0,e1),V(a,A+y0,e1),l,sc(k,.7))}else{Q(V(a,A+y0,e0),V(a,A+y0,e1),V(a,A+y1,e1),V(a,A+y1,e0),l,sc(k,.85));Q(V(b,B+y0,e1),V(b,B+y0,e0),V(b,B+y1,e0),V(b,B+y1,e1),l,sc(k,.85))}};
  const f=lin(fer);for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n;barre(a-.045,a+.045,0,e-.045,e+.045,-.35,h+.02,METAL,f);if(i===n-1)barre(b-.045,b+.045,0,e-.045,e+.045,-.35,h+.02,METAL,f);
   for(const[u,v]of[[h-.045,h],[h-.2,h-.16],[.1,.14]])barre(a+.045,b-.045,1,e-.02,e+.02,u,v,METAL,f);
   fin(()=>{const m=4,q=(b-a-.09)/(2*m+1);for(let j=0;j<2*m+1;j++){const c=a+.045+q*(j+.5),w=j%2?.075:.02;barre(c-w,c+w,j%2?0:2,e-.014,e+.014,.14,h-.2,j%2?BOIS:METAL,j%2?sc(lin(bo),.75+.5*rn()):f)}})}};
 // plein de terre d'une jardinière ou d'un tertre
 const terre=(p,y,k)=>{let x=0,z=0;for(const q of p){x+=q[0]/p.length;z+=q[1]/p.length}for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],s=(a[0]-x)*(b[1]-z)-(a[1]-z)*(b[0]-x),[u,v]=s>0?[b,a]:[a,b];quad([x,y,z],[u[0],y,u[1]],[(u[0]+v[0])/2,y,(u[1]+v[1])/2],[v[0],y,v[1]],11,sc(lin(k),.92+.16*rn()))}};
 const BORNES=[[-1438.2,-1439.84],[-1436.3,-1439.41],[-1434.61,-1438.56],[-1432.89,-1437.76],[-1431.16,-1436.96],[-1429.42,-1436.21],[-1427.96,-1435.42],[-1426.28,-1434.54],[-1424.6,-1433.65],[-1422.92,-1432.77],[-1421.49,-1432],[-1419.86,-1431.02],[-1418.23,-1430.04],[-1416.6,-1429.07],[-1415.15,-1428.21],[-1413.56,-1427.16]];
 const PIED=['#6a655c','#57534c','#7c766b','#4c4944','#857d70'],YR=K.yR;
 return{
 // ---------------------------------------- voie 27, du 728 jusqu'au carrefour de la rue Saint-Jean : mur de pierre sombre et clôture brune
 wc_talus(){graine(3601);const p=[[-1509.7,-1511],[-1507.4,-1524],[-1506.5,-1533],[-1506.3,-1542],[-1506.8,-1551],[-1508.6,-1562],[-1510.4,-1569.5],[-1513.7,-1577.9],[-1517.9,-1584.6],[-1524.8,-1592.8],[-1533.3,-1601.1],[-1544.2,-1611.1],[-1554.4,-1621.2],[-1566.4,-1633],[-1575.5,-1641.3],[-1584.6,-1646.6]].reverse();
  const[W,f]=mur(p,[[0,.4],[25,.5],[55,1.15],[85,1.4],[110,1.6],[122,1.75],[160,1.75],[172,1.3]],{ta:[.9,.52],cs:PIED,co:'#7f7a70',jo:'#4b4843',bar:1});grille(W,.15,31.3,s=>f.t(s)+.06,{e:-.2});grille(W,54.2,W.L-.15,s=>f.t(s)+.06,{e:-.2}); // entre les deux : le bloc de sb_route
  // herbe du pré, ramenée au ras du couronnement
  const E=[-.3,-1.6,-3.2,-5.4],n=Math.round((W.L-60)/2.4),Y=(s,j)=>{const q=W.V(s,0,E[j]),h=K.hAt(q[0],q[2])+.03,t=f.t(s)-.03;return[q[0],j===3?h:j?Math.max(h,t+(h-t)*[0,.12,.5][j]):t,q[2]]};
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=60+(W.L-60)*i/n,b=60+(W.L-60)*(i+1)/n;quad(Y(a,j),Y(b,j),Y(b,j+1),Y(a,j+1),11,sc(lin('#6b7a3e'),.92+.16*rn()))}},
 // ---------------------------------------- voie 23, devant le Lagopède : muret et clôture derrière les conteneurs, clôture au bord des arbres, cabane de planches
 wc_lagopede(){graine(3602);const c={fer:'#8a4a34',bo:'#5f3527'};
  const[W,f]=mur([[-1085.7,-1543.3],[-1082.7,-1549.8],[-1078.7,-1555.9],[-1076,-1560.5],[-1074.4,-1565]],[[0,.45],[12,.5],[24,.4]],{ta:[.34,.2],cs:GRIS,bar:1});grille(W,.15,W.L-.1,s=>f.t(s)-.02,{e:-.2,h:.95,...c});
  const p=[[-1057.2,-1558.1],[-1060.4,-1556],[-1064,-1553.6],[-1067.4,-1550.1],[-1071.3,-1545],[-1074.6,-1540.4]].reverse(),E=chemin(p),y=s=>K.hAt(...E.at(s))-.02;grille(E,.1,E.L-.1,y,{h:1.05,...c});for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],y(E.S[i])-.4,y(E.S[i])+1.1);
  // cabane basse : planches couchées, petite fenêtre, toit plat inachevé
  {const a=[-1055.6,-1563.6],M=repere(a,[-.2588,.9659]),q=Math.min(...[[0,0],[2.6,0],[0,-3.2],[2.6,-3.2]].map(v=>sol(M,...v))),y0=q-.15,yh=Math.max(...[[0,0],[2.6,0],[0,-3.2],[2.6,-3.2]].map(v=>sol(M,...v)))+1.95,n=13;
   for(let i=0;i<n;i++){const u=y0+(yh-y0)*i/n,v=y0+(yh-y0)*(i+1)/n-.012;M.b(0,2.6,-3.2,0,u,v,2,sc(lin('#8a5a3c'),.82+.34*rn()))}for(const[u,k]of[[-.05,-.03],[2.53,-.03],[-.05,-3.23],[2.53,-3.23]])M.b(u,.12,k-.06,k+.09,y0,yh,2,'#6f452e');
   M.b(-.18,2.96,-3.4,.2,yh,yh+.07,2,'#6b4a36');for(let i=0;i<5;i++)M.b(-.24+i*.72,.09,-3.45,.26,yh+.07,yh+.16,2,'#a5835f');neigeM(M,-.15,2.9,-3.35,.15,yh+.16,.12);
   M.b(.75,1.05,0,.04,yh-1.15,yh-.6,2,'#c0a27c');M.b(.83,.89,.02,.05,yh-1.08,yh-.67,4,'#3c4a50');X.choc(M,[[0,0],[2.6,0],[2.6,-3.2],[0,-3.2],[0,0]],y0,yh)}},
 // ---------------------------------------- 731, La Ruche : rez-de-chaussée d'arcades, étages à balcons creusés dans le mur, poteaux et poutres bruns
 wc_ruche(){graine(731);const BR='#4a3028',VO='#5a241f',CR='#e3d9bf',ZI='#3d2c25';
  for(const[j,B,P,D,e]of[[0,[[3.8,3.4],[10.45,3.55]],[3.55,7.3,10.2,14.1],0,.0],[1,[[6.2,4.2],[12.35,3.9]],[5.95,10.5,12.1,16.4],.55,.0]]){const M=m(j),O=outils(K,M),L=M.L,g=Math.min(sol(M,.5,.5),sol(M,L/2,.5),sol(M,L-.5,.5)),F=[4.5,7.1,9.7].map(v=>g+v+D),t=u=>YR(...M.at(u,-.1));
   // bandeau crème au-dessus de la pierre
   O.b(-.02,L+.04,0,.09,F[0]-.36,F[0]-.08,CIMENT,CR);
   for(const[u,w]of B)F.forEach((y,i)=>{const h=Math.min(2.25,t(u+w/2)-y-.4);if(h<1.5)return;
    // logis au fond du balcon : porte-fenêtre à deux battants et volets repliés
    const l=1.5,x=u+(i%2?.55:w-l-.55);O.b(x-.07,l+.14,-1.08,-1.03,y,y+2.06,BOIS,BR);O.vitre(x,l/2-.03,y+.08,1.9,-1.02,.35+.4*rn());O.vitre(x+l/2+.03,l/2-.03,y+.08,1.9,-1.02,.35+.4*rn());
    O.b(u-.05,w+.1,-.03,.12,y-.16,y+.02,BOIS,O.va(BR,.15));neigeM(M,u+.1,w-.2,-.8,-.1,y+.02,.04);
    O.b(u,w,.0,.07,y+.92,y+1.0,BOIS,BR);O.b(u,w,.01,.05,y+.12,y+.18,BOIS,BR);fin(()=>{const n=Math.round(w/.125);for(let q=0;q<n;q++)O.b(u+(q+.5)*w/n-.02,.04,.015,.05,y+.18,y+.92,BOIS,O.va(BR,.2))})});
   // poteaux sur deux niveaux, poutre et consoles sous le toit
   for(const u of P){const y=F[0]+(j?0:.02);O.b(u,.2,.02,.22,y,t(u)-.2,BOIS,O.va(BR,.12))}
   O.b(-.1,L+.2,.0,.2,Math.min(t(.4),t(L-.4))-.34,Math.min(t(.4),t(L-.4))-.12,BOIS,ZI);
   for(let u=.3;u<L-.2;u+=1.75)O.b(u,.14,.0,.55,t(u)-.3,t(u)-.12,BOIS,BR);
   if(!j){ens(M,4.25,2.75,F[0]-1.16,F[0]-.42,.075,'wc_ruche')}else{const a=repere(M.at(16.5,.12),M.o),b=repere(M.at(16.44,1.12),[-M.o[0],-M.o[1]]),y=F[0]-1.12;O.b(16.44,.06,.0,1.2,y+.9,y+.96,METAL,'#26211f');ens(a,0,1,y,y+.87,.0,'wc_rond');ens(b,0,1,y,y+.87,.0,'wc_rond')}}},
 // ---------------------------------------- giratoire de l'avenue : deux jardinières de pierre maçonnée
 wc_jardinieres(){graine(3603);for(const[p,h]of[[[[-1810.6,-1448.7],[-1809.6,-1451],[-1805.8,-1450.7],[-1804.7,-1449.3],[-1805.7,-1447.7],[-1808.6,-1447.5]],.8]]){let c=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];c+=a[0]*b[1]-b[0]*a[1]}const q=c>0?[...p].reverse():p,[W,f]=mur([...q,q[0]],h,{ta:[.34,.24],cs:['#7d766a','#8f877a','#6b655b','#9c9484'],jo:'#a39c8e'});terre(q.map(v=>{let x=0,z=0;for(const r of q){x+=r[0]/q.length;z+=r[1]/q.length}return[x+(v[0]-x)*.86,z+(v[1]-z)*.86]}),Math.min(f.t(.1),f.t(W.L/2))-.08,'#54603a')}},
 // ---------------------------------------- bornes de bois brun entre l'avenue et le chemin, au parking de la chapelle
 wc_bornes(){graine(3604);for(const[x,z]of BORNES){const y=K.hAt(x,z),n=8,c=lin('#5b382b'),p=(i,r,h)=>[x+Math.cos(i/n*6.28319)*r,h,z+Math.sin(i/n*6.28319)*r];for(let i=0;i<n;i++){Q(p(i+1,.115,y-.3),p(i,.115,y-.3),p(i,.115,y+1.1),p(i+1,.115,y+1.1),BOIS,sc(c,.85+.3*rn()));Q(p(i+1,.115,y+1.1),p(i,.115,y+1.1),p(i,.075,y+1.15),p(i+1,.075,y+1.15),BOIS,sc(c,1.15));Q(p(i+1,.075,y+1.15),p(i,.075,y+1.15),[x,y+1.15,z],[x,y+1.15,z],BOIS,sc(c,1.25))}X.choc(W0,[[x-.11,z],[x+.11,z]],y,y+1.1)}},
 // ---------------------------------------- 699 : terre-plein plein de terre et d'herbe derrière ses murets, au lieu d'une cuve vide
 wc_tertre(){graine(3605);terre([[-1691.9,-1560.75],[-1675.05,-1560.75],[-1675.05,-1566.05],[-1682.6,-1566.9],[-1684.5,-1564.6],[-1691.9,-1564.6]],1675.9,'#5b6b35')},
 // ---------------------------------------- 2022 : affiches de l'école de ski, sur la vitre de droite
 wc_barre(){const W=repere([-1662.06,-1566],[-.1211,.9926]);ens(W,19.85,.52,1674.82,1677.0,.056,'wc_esfr');ens(W,20.42,1.34,1674.95,1676.5,.056,'wc_esfb')},
 // ---------------------------------------- 1660 : petit panneau de location à l'angle, vu des deux côtés
 wc_angle(){const M=m(3),y=1676.75;const O=outils(K,M);O.b(-1.5,.09,1.52,2.36,y,y+.97,METAL,'#1f2d62');const o=M.o;ens(repere(M.at(-1.515,1.53),o),0,.82,y+.01,y+.96,.0,'wc_loc');ens(repere(M.at(-1.395,2.35),[-o[0],-o[1]]),0,.82,y+.01,y+.96,.0,'wc_loc')},
 // ---------------------------------------- 730 : deux enseignes ovales sur la pierre, avec leur petite lampe
 wc_emily(){const G=repere([-1550.9,-1538.55],[.9944,.1055]),E=m(3);for(const[M,u,y,k]of[[G,29.85,1678.55,-.33],[E,5.3,1679.05,.13]]){ovale(M,u,y,.43,.74,k,'#6d6b6a','#5a3a3e');ens(M,u-.33,.66,y-.3,y+.36,k+.012,'wc_emily');tube([M.V(u-.35,y+.98,k-.12),M.V(u-.35,y+1.02,k+.4)],.014,'#2a2624');tube([M.V(u-.35,y+1.02,k+.4),M.V(u-.35,y+.88,k+.46)],.04,'#2a2624')}}
 }};
