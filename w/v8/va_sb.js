// Valberg, secteur B : cour du 1653 et son garde-corps, carrefour de la voie 34 devant Utile, stationnement et bloc d'aération de la voie 27, entrée est de la place Ginésy.
// D'après les photos de rue de 2026 (IGN ; regard seulement) pour l'aspect ; places par visées croisées de deux photos, laser et vue aérienne. Outils de murs et de clôtures : ceux de va_wc.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={sb_b6d:[0,0,96,96],sb_b6a:[100,0,72,96]},H=98;
// disque d'arrêt interdit du garde-corps, petit panneau blanc de stationnement interdit
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);const disc=(x,y,r,croix)=>{g.fillStyle='#f0eeea';g.beginPath();g.arc(x,Y+y,r,0,7);g.fill();g.fillStyle='#1c3f94';g.beginPath();g.arc(x,Y+y,r*.95,0,7);g.fill();g.strokeStyle='#c01f2a';g.lineWidth=r*.2;g.beginPath();g.arc(x,Y+y,r*.83,0,7);g.stroke();for(const s of croix?[-1,1]:[1]){g.beginPath();g.moveTo(x-s*r*.58,Y+y-r*.58);g.lineTo(x+s*r*.58,Y+y+r*.58);g.stroke()}};
 disc(48,48,47,1);g.fillStyle='#e6e5e0';g.fillRect(100,Y,72,96);disc(136,40,27,0);g.fillStyle='#5a5a58';g.fillRect(110,Y+76,52,3);g.fillRect(116,Y+83,40,3);g.restore()};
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
 const h=(x,z)=>K.hAt(x,z),
  disque=(W,s,y,e,w,n)=>X.ensV(W.V(s-w,y-w,e),W.V(s+w,y-w,e),W.V(s+w,y+w,e),W.V(s-w,y+w,e),[n]),
  pres=(W,x,z)=>{let b=0,d=1e9;for(let s=0;s<=W.L;s+=.1){const q=W.at(s),l=Math.hypot(q[0]-x,q[1]-z);if(l<d){d=l;b=s}}return b},
  cyl=(x,z,y0,y1,r,c,l=METAL,n=10)=>{const p=(i,y)=>[x+Math.cos(i*2*Math.PI/n)*r,y,z-Math.sin(i*2*Math.PI/n)*r],k=lin(c);for(let i=0;i<n;i++)Q(p(i,y0),p(i+1,y0),p(i+1,y1),p(i,y1),l,sc(k,.94+.12*rn()));for(let i=0;i<n;i+=2)Q([x,y1,z],p(i,y1),p(i+1,y1),p(i+2,y1),l,sc(k,1.05))},
  borne=(x,z,c='#5c4032',l=BOIS,t=.85)=>{const y=h(x,z);cyl(x,z,y-.1,y+t,.115,c,l);X.choc(W0,[[x-.1,z],[x+.1,z]],y-.2,y+t)};
 return{
 // ---------------------------------------- 1653 : garde-corps de la cour basse sur sa bordure de pierres, deux disques, bornes, souche de cheminée (photos dc286ce3 et 629a0f13)
 sb_cour(){graine(16531);
  const[W,f]=mur([[-1605.9,-1641.5],[-1607.3,-1643.1],[-1609.6,-1644.5],[-1613.4,-1645.75],[-1618.5,-1646.6],[-1623.5,-1647.35],[-1630.5,-1648.2],[-1637.4,-1649.2],[-1647.9,-1650.7],[-1649.1,-1650.2],[-1649.3,-1646.6]],.3,{ta:[.36,.15],cs:['#8f8678','#a39a8a','#7d7466','#989083'],jo:'#6f695e',bar:1});
  grille(W,.1,W.L-.1,s=>f.t(s)-.03,{e:-.2,h:1.06});
  for(const q of[[-1639.5,-1649.6],[-1630.2,-1648.1]]){const s=pres(W,...q);disque(W,s,f.t(s)+.6,-.13,.31,'sb_b6d')}
  borne(-1649.8,-1651.2);borne(-1651.6,-1650);
  const d=m(0).D,c=[-1614.18,-1641.12],C=repere([c[0]-d[0]*.6,c[1]-d[1]*.6],d),O=outils(K,C),y=K.yR(...c);O.b(0,1.2,-.45,.45,y-.7,1686.05,CREPI,'#97918a');for(const u of[.06,.96])for(const k of[-.4,.22])O.b(u,.18,k,k+.18,1686.05,1686.3,CIMENT,'#847e75');O.b(-.12,1.44,-.58,.58,1686.3,1686.4,CIMENT,'#a39d93');neigeM(C,-.1,1.4,-.55,.55,1686.4,.12);
  // en face, au pied du talus : petits panneaux blancs de stationnement interdit sur piquets
  for(const[x,z]of[[-1632.6,-1662.8],[-1630,-1662.1],[-1625.1,-1660.9],[-1622.6,-1660.3],[-1621,-1659],[-1617.3,-1659.6]]){const y=h(x,z),M=repere([x-.15,z-.02],[.99,.141]),P=outils(K,M);tube([[x,y-.3,z-.03],[x,y+1.1,z-.03]],.022,'#8a8c8c',0,5);P.b(0,.3,-.012,.004,y+.72,y+1.14,METAL,'#d9dad6');ens(M,0,.3,y+.72,y+1.14,.008,'sb_b6a')}},
 // ---------------------------------------- carrefour de la voie 34 : bordure basse du massif, bac blanc au pied d'Utile (photos d7ffe66d et 5dd85488)
 sb_carrefour(){graine(16532);
  mur([[-1605.2,-1632.8],[-1604.5,-1637],[-1604.15,-1640.2],[-1604.5,-1641.7],[-1605.7,-1642.6],[-1607.2,-1643.25]],.15,{ta:[.4,.17],cs:['#b5a896','#c4b7a6','#a09483','#cbc0b0'],jo:'#a0968a'});
  const a=[-1593.3,-1630.6],b=[-1596.2,-1627],l=Math.hypot(b[0]-a[0],b[1]-a[1]),E=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]),O=outils(K,E),y0=Math.min(h(...a),h(...b)),t=Math.max(h(...a),h(...b))+.62;
  O.b(0,l,-.45,.45,y0-.3,t,CREPI,'#bcb8ae');O.b(.1,l-.2,-.35,.35,t,t+.02,CIMENT,'#4a3c2f');neigeM(E,0,l,-.45,.45,t+.02,.1);X.choc(E,[[0,.45],[l,.45],[l,-.45],[0,-.45],[0,.45]],y0-.2,t);
  // trottoir rouge d'Utile : il tourne l'angle du magasin et s'élargit jusqu'aux bacs, bordure claire
  {const M=repere([-1586.9,-1635.35],[-.689,.725]),B=[[-2.3,1.75],[-1.2,1.95],[-.4,2.1],[.55,2.45],[2.2,3.2],[4.3,4.1],[5.9,4.5],[8.3,4.5],[10.5,3.9],[12.5,3.1],[13.4,2.2]],w=u=>li(B,u),y=(u,k)=>h(...M.at(u,k))+.14,P=(u,k,d=0)=>M.V(u,y(u,k)+d,k),n=20,bo=lin('#6b665d');
   for(let i=0;i<n;i++){const a=-2.3+15.7*i/n,b=-2.3+15.7*(i+1)/n,A=w(a),C=w(b),p=a<-.05?-.3:.02,q=b<-.05?-.3:.02,f=(k,W,j)=>k+(W-.26-k)*j/3,z=sc(bo,.92+.16*rn());
    for(let j=0;j<3;j++)quad(P(a,f(p,A,j+1)),P(b,f(q,C,j+1)),P(b,f(q,C,j)),P(a,f(p,A,j)),9,sc(lin('#5f403c'),.93+.14*rn()));
    quad(P(a,A),P(b,C),P(b,C-.26),P(a,A-.26),9,z);quad(P(a,A,-.35),P(b,C,-.35),P(b,C),P(a,A),9,sc(z,.9));X.pas(M,a,b-a,0,(A+C)/2,(y(a,A/2)+y(b,C/2))/2)}
   quad(P(13.4,2.2,-.35),P(13.4,.02,-.35),P(13.4,.02),P(13.4,2.2),9,bo);quad(P(-2.3,-.3,-.35),P(-2.3,1.75,-.35),P(-2.3,1.75),P(-2.3,-.3),9,bo)}},
 // ---------------------------------------- voie 27 : bloc de béton couvert de dalles, à grilles (aération du parking couvert), à la place de la clôture (photos dcb15ebc et 818c2ce9)
 sb_route(){graine(16533);const T=[[-1509.7,-1511],[-1507.4,-1524],[-1506.5,-1533],[-1506.3,-1542],[-1506.8,-1551],[-1508.6,-1562],[-1510.4,-1569.5],[-1513.7,-1577.9],[-1517.9,-1584.6],[-1524.8,-1592.8],[-1533.3,-1601.1],[-1544.2,-1611.1],[-1554.4,-1621.2],[-1566.4,-1633],[-1575.5,-1641.3],[-1584.6,-1646.6]].reverse(),S=chemin(T),a=31.6,b=53.9,p=[S.at(a),...T.filter((_,i)=>S.S[i]>a+.5&&S.S[i]<b-.5),S.at(b)],W=chemin(p),G=[];
  for(let i=0;i<=20;i++){let y=0;for(let j=-2;j<3;j++)y+=h(...W.at(Math.max(0,Math.min(W.L,W.L*i/20+j*.8)),1.3))/5;G.push([W.L*i/20,y])}
  const g=s=>li(G,s),f={b:s=>g(s)-.5,t:s=>g(s)+.95},q=(s,w,y0,y1,e,l,k)=>Q(W.V(s,g(s)+y0,e),W.V(s+w,g(s+w)+y0,e),W.V(s+w,g(s+w)+y1,e),W.V(s,g(s)+y1,e),l,k);
  corps(W,f,1.75,CIMENT,'#8b877e',.1);corps(W,{b:s=>f.t(s)-.01,t:s=>f.t(s)+.1},1.85,PIERRE,'#77726a',.18);
  fin(()=>{const C=['#8a857b','#979186','#7b766c','#a09a8e','#857f74'];for(let j=0;j<6;j++){const e1=.17-j*.335,e0=e1-.335;for(let s=-.2*rn();s<W.L-.1;){const l=.26+.36*rn(),a=Math.max(.02,s),b=Math.min(W.L-.02,s+l),d=()=>.008+.035*rn(),v=(s,e)=>W.V(s,f.t(s)+.112,e);s+=l;if(b-a>.1)Q(v(a+d(),e1-d()),v(b-d(),e1-d()),v(b-d(),e0+d()),v(a+d(),e0+d()),PIERRE,sc(lin(C[rn()*5|0]),.82+.36*rn()))}}});neige(W,s=>f.t(s)+.1,-1.84,.17);
  const n=8,w=(W.L-.4)/n;for(let i=0;i<n;i++){const s=.35+i*w;q(s,w-.3,.3,.82,.106,METAL,lin('#1f2223'));fin(()=>{for(let j=0;j<5;j++)q(s,w-.3,.33+j*.1,.385+j*.1,.125,METAL,sc(lin('#84867f'),.9+.2*rn()))})}
  const y0=Math.min(...G.map(v=>v[1])),y1=Math.max(...G.map(v=>v[1]))+1;X.choc(W0,[...p.map((_,i)=>W.at(W.S[i],.15)),...p.map((_,i)=>W.at(W.S[i],-1.8)).reverse(),W.at(0,.15)],y0-.3,y1)},
 // ---------------------------------------- entrée est de la place : borne d'accès, bornes, grand bac d'acier rouillé ; terrasse aux chaises rouges devant La Ruche (photos 782c670d et b9d00046)
 sb_place(){graine(16534);
  {const x=-1529.5,z=-1463.3,y=h(x,z);cyl(x,z,y-.1,y+1,.14,'#34383a');cyl(x,z,y+1,y+1.1,.135,'#c9cac6');cyl(x,z,y+1.1,y+1.16,.12,'#7e1c1c');X.choc(W0,[[x-.1,z],[x+.1,z]],y-.2,y+1.1)}
  borne(-1529.6,-1465,'#6f7375',METAL,.78);borne(-1529.5,-1460.2);
  {const x=-1534.5,z=-1464.4,M=repere([x-.85,z],[1,0]),O=outils(K,M),y=h(x,z);O.b(0,1.7,-.85,.85,y-.15,y+.98,METAL,'#6b4532');O.b(.05,1.6,-.8,.8,y+.98,y+.99,CIMENT,'#4a3a2c');for(const[u,w,k0,k1]of[[0,1.7,.79,.86],[0,1.7,-.86,-.79],[0,.07,-.79,.79],[1.63,.07,-.79,.79]])O.b(u,w,k0,k1,y+.94,y+1.02,METAL,'#5d3a29');neigeM(M,.05,1.6,-.8,.8,y+.99,.12);X.choc(M,[[0,-.85],[1.7,-.85],[1.7,.85],[0,.85],[0,-.85]],y-.2,y+1)}
  X.ete(()=>{const RO='#5c0f12',FE='#4a4b4c',chaise=(x,z,y,a)=>{const O=outils(K,repere([x,z],[-Math.sin(a),Math.cos(a)]));O.b(-.21,.42,-.21,.21,y+.43,y+.46,METAL,RO);O.b(-.21,.42,-.24,-.205,y+.48,y+.84,METAL,RO);for(const u of[-.2,.175])for(const k of[-.22,.18])O.b(u,.025,k,k+.025,y,y+(k<0?.5:.43),METAL,RO)};
   for(const[i,x]of[-1530.7,-1534].entries())for(let j=0;j<3;j++){const z=-1517.9-2.1*j-(i?.35:0),y=h(x,z)+.01,M=repere([x-.35,z],[1,0]),O=outils(K,M);O.b(0,.7,-.35,.35,y+.71,y+.74,METAL,'#8f8a82');O.b(.32,.06,-.03,.03,y,y+.71,METAL,FE);O.b(.15,.4,-.2,.2,y,y+.025,METAL,FE);for(let q=0;q<4;q++)if(rn()>.12){const a=q*Math.PI/2+(rn()-.5)*.5;chaise(x+Math.cos(a)*.74,z+Math.sin(a)*.74,h(x+Math.cos(a)*.74,z+Math.sin(a)*.74)+.01,a)}X.choc(M,[[0,0],[.7,0]],y-.1,y+.75)}})}}};
