// Valberg, points 42 à 46, 55 à 59 et 63 à 66 : murs de soutènement, rail doublé, garages, terrasses, parking de l'Aiglon, cabane, trampolines et maison jaune.
// D'après les photos de rue (IGN 2025 et 2026 ; regard seulement) pour l'aspect, le laser et la photo aérienne pour les places et les hauteurs. Boîte à outils de va_g.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={xd_quad:[0,0,480,150],xd_neige:[490,0,240,70]},H=152;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3f6a4c';g.fillRect(0,Y,480,150);g.fillStyle='#4c7a59';g.fillRect(0,Y,480,6);
 g.fillStyle='#e9ece4';g.font='800 25px Arial,sans-serif';g.fillText('RANDO',240,Y+20);g.fillText('QUAD',240,Y+44);g.strokeStyle='#e9ece4';g.lineWidth=4;g.beginPath();g.moveTo(240,Y+58);g.lineTo(300,Y+98);g.lineTo(240,Y+138);g.lineTo(180,Y+98);g.closePath();g.stroke();
 // silhouette du quad dans son losange ; petites lignes illisibles sur photo : simples traits
 g.fillStyle='#20302a';g.fillRect(212,Y+88,56,14);g.fillRect(228,Y+78,24,12);for(const x of[214,266]){g.beginPath();g.arc(x,Y+108,11,0,7);g.fill()}g.fillStyle='#c4d0c4';for(const x of[30,350])for(let i=0;i<6;i++)g.fillRect(x+(i%2)*6,Y+34+i*17,88-(i%3)*14,i%2?4:7);
 g.fillStyle='#ecebe6';g.fillRect(490,Y,240,70);g.fillStyle='#2b3a55';g.font='italic 800 36px Arial,sans-serif';g.fillText('MotoNeige',610,Y+37,222);g.restore()};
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
 const rep_=(M,u0=0,L=3.5)=>{const p=[M.at(u0),M.at(u0+L)];return chemin(p)};
 const sol=(x,z)=>K.hAt(x,z),NOIR=['#5f5b53','#6b675e','#55524b','#777167','#4d4a45'];
 // boîte posée entre deux points du plan : repère local, u de gauche à droite vu de devant
 const rep=(a,d)=>{const o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};return{L:1,D:d,o,at,V,r:()=>{}}};
 // mur de pierre à hauteurs absolues : T profil du dessus [[s,altitude]…] ; barbacanes bb [[s,y]…]
 const murA=(p,T,o={})=>{const W=chemin(p),f={b:s=>Math.min(sol(...W.at(s,1.3)),sol(...W.at(s,.5)),li(T,s)-.5)-.35,t:s=>li(T,s)};corps(W,f,.45,CIMENT,o.jo??'#6d675b');fin(()=>appareil(W,f,...(o.ta??[.75,.36]),o.e??.05,o.cs??PM));
  if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.09};corps(W,g,.5,CIMENT,o.co,.07)}neige(W,s=>f.t(s)+(o.co?.09:0),-.45,.05);heurt(p,W,f,o.bar?1:.05);return[W,f]};
 const PM=['#8d8372','#7d7363','#998e7b','#6f6759','#a0937e'],PS=['#625f59','#74706a','#55534f','#827c72','#6b6459'];
 const barbacanes=(W,f,p,hs)=>fin(()=>{for(let s=p*.6,i=0;s<W.L-.4;s+=p,i++){const y=f.b(s)+.35+hs[i%hs.length];if(y>f.t(s)-.4)continue;Q(W.V(s,y,.075),W.V(s+.14,y,.075),W.V(s+.14,y+.17,.075),W.V(s,y+.17,.075),CIMENT,lin('#1d1b19'))}});
 // garde-corps à barreaux fins
 const barreaux=(W,s0,s1,y,o={})=>{const{h=1,c='#4d6a58',p=.13,e=-.2,po=2}=o,n=Math.max(1,Math.round((s1-s0)/po));for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;tube([W.V(s,y(s)-.05,e),W.V(s,y(s)+h+.03,e)],.026,c,0,6)}for(const v of[.12,h])for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n;tube([W.V(a,y(a)+v,e),W.V(b,y(b)+v,e)],.02,c,0,5)}
  fin(()=>{const k=lin(c);for(let s=s0+p;s<s1;s+=p){const a=W.V(s,y(s)+.12,e),b=W.V(s+.018,y(s)+.12,e),d=W.V(s+.018,y(s)+h,e),g=W.V(s,y(s)+h,e);Q(a,b,d,g,METAL,k);Q(b,a,g,d,METAL,k)}})};
 // barrière basse : une lisse ronde sur des bouts de rondins ; trous [s0,s1] sans lisse
 const rondins=(p,c='#8d7d68')=>{const W=chemin(p),y=s=>sol(...W.at(s)),n=Math.max(1,Math.round(W.L/2.6)),P=i=>W.L*i/n;for(let i=0;i<=n;i++){const s=Math.min(W.L-.1,Math.max(.1,P(i)));tube([W.V(s,y(s)-.3),W.V(s,y(s)+.5)],.085,'#77684f',0,7)}for(let i=1;i<p.length;i++){const m=Math.max(1,Math.round((W.S[i]-W.S[i-1])/4));for(let j=0;j<m;j++){const a=W.S[i-1]+(W.S[i]-W.S[i-1])*j/m,b=W.S[i-1]+(W.S[i]-W.S[i-1])*(j+1)/m;tube([W.V(a,y(a)+.58),W.V(b,y(b)+.58)],.085,c,0,7)}X.choc(W0,[p[i-1],p[i]],Math.min(y(W.S[i-1]),y(W.S[i]))-.2,Math.max(y(W.S[i-1]),y(W.S[i]))+.7)}};
 // clôture brune à lisses plates
 const planchettes=(p,o={})=>{const{hs=[.42,.85],c='#46362d',pas=2.5,h=1.05,dy=null}=o,W=chemin(p),y=dy??(s=>sol(...W.at(s))),n=Math.max(1,Math.round(W.L/pas));for(let i=0;i<=n;i++){const s=W.L*i/n;tube([W.V(s,y(s)-.35),W.V(s,y(s)+h)],.062,c,0,4)}
  const k=lin(c);for(const v of hs)for(let i=0;i<n;i++){const a=W.L*i/n,b=W.L*(i+1)/n,A=y(a)+v,B=y(b)+v,e=.09,d=.05;Q(W.V(a,A,e),W.V(b,B,e),W.V(b,B+.13,e),W.V(a,A+.13,e),BOIS,k);Q(W.V(b,B,d),W.V(a,A,d),W.V(a,A+.13,d),W.V(b,B+.13,d),BOIS,k);Q(W.V(a,A+.13,e),W.V(b,B+.13,e),W.V(b,B+.13,d),W.V(a,A+.13,d),BOIS,sc(k,1.15));Q(W.V(b,B,e),W.V(a,A,e),W.V(a,A,d),W.V(b,B,d),BOIS,sc(k,.7))}
  for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+h)}return W};
 // pergola : quatre poteaux, deux sablières, chevrons ; c centre, d direction du long côté
 const pergola=(c,d,L,l,h=2.35,table=1)=>{const G=rep([c[0]-d[0]*L/2+d[1]*l/2,c[1]-d[1]*L/2-d[0]*l/2],d),O=outils(K,G),g=sol(...c),C='#8a6d4c';for(const u of[.15,L-.27])for(const k of[.15,l-.27]){O.b(u,.12,k,k+.12,Math.min(g,sol(...G.at(u,k)))-.2,g+h,BOIS,O.va(C,.1));X.choc(G,[[u,k],[u+.12,k+.12]],g-.2,g+h)}
  for(const k of[.14,l-.27])O.b(0,L,k,k+.13,g+h,g+h+.16,BOIS,C);for(let i=0;i<7;i++)O.b(.1+i*(L-.3)/6,.08,-.15,l+.15,g+h+.16,g+h+.3,BOIS,O.va('#957856',.12));fin(()=>{for(const u of[.27,L-.27])for(const k of[.2,l-.2])tube([G.V(u,g+h-.5,k),G.V(u+(u<1?.45:-.45),g+h+.02,k)],.035,C,0,4)});
  if(table){const u=L/2-.9,k=l/2;O.b(u,1.8,k-.36,k+.36,g+.7,g+.76,BOIS,'#7c5238');for(const e of[-.78,.52])O.b(u,1.8,k+e,k+e+.26,g+.42,g+.47,BOIS,'#7c5238');for(const s of[.25,1.45])O.b(u+s,.09,k-.7,k+.7,g+.02,g+.42,BOIS,'#5f4130');X.choc(G,[[u,k-.7],[u+1.8,k-.7],[u+1.8,k+.7],[u,k+.7],[u,k-.7]],g,g+.76)}};
 const touffe=(x,z,y,h,r,c,w=.3)=>X.pots(W0,x,w,z,y,[h,r,c]);
 return{
 // ---------------------------------------- 42 : grand mur du parking haut, mur du chemin en contrebas ; 42 et 57 : tube doublant la glissière ; 43 : blocs au bout du talus, muret de la rue
 xd_haut(){graine(4201);const A=1600;
  {const p=[[-1054.3,-1382.6],[-1047.6,-1379.8],[-1045.3,-1384.5],[-1043.4,-1388.5],[-1040,-1394.5],[-1037.9,-1399],[-1037.9,-1407]],[W,f]=murA(p,[[0,A+97.35],[7.3,A+97.4],[17,A+97.8],[24,A+98.2],[37,A+98.7]],{co:'#a39a8a',bar:1});barbacanes(W,f,2.6,[.5,1.9,3.2]);barreaux(W,.1,W.L-.1,s=>f.t(s)+.09,{h:1})}
  {const p=[[-1043.6,-1378.5],[-1040.6,-1384],[-1037,-1389.2],[-1035.6,-1392.2],[-1034.5,-1395]],[W,f]=murA(p,[[0,A+92.75],[19,A+92.95]],{co:'#9b9282',bar:1});barreaux(W,.1,W.L-.1,s=>f.t(s)+.09,{h:1,po:2.2})}
  // tube galvanisé sur poteaux, derrière la glissière de la route
  {const V=[[-1025.5,-1380.8],[-1031,-1374.3],[-1035.4,-1368.3],[-1039.3,-1362.2],[-1041.7,-1357.5],[-1043.3,-1352.7],[-1044.8,-1345.4],[-1046.3,-1337],[-1047.8,-1329.1],[-1049.5,-1320.7],[-1050.8,-1313.1],[-1051.6,-1305.6],[-1051.4,-1303.2],[-1050.8,-1301.1],[-1048.1,-1295]],W=chemin(V),est=W.at(20,1)[0]>W.at(20,0)[0]?1:-1,k=est*5.5,n=Math.round(W.L/2),y=s=>{let a=0;for(let i=-3;i<4;i++)a+=sol(...W.at(Math.max(0,Math.min(W.L,s+i*1.5)),k*.8));return a/7},C='#a3a8aa';
   for(let i=0;i<=n;i++){const s=W.L*i/n,g=y(s);tube([W.V(s,Math.min(g,sol(...W.at(s,k)))-.4,k),W.V(s,g+1.02,k)],.05,'#8b9092',0,4);if(i<n){const b=W.L*(i+1)/n;tube([W.V(s,g+1.05,k),W.V(b,y(b)+1.05,k)],.034,C,0,6)}}}
  // blocs clairs empilés au bout du talus, contre l'immeuble
  {const W=chemin([[-1070.6,-1414.6],[-1073.2,-1417.4]]);for(const[s,e,a,b,c,dy]of[[.6,.1,.75,.4,.5,.25],[2,.05,.8,.42,.5,.3],[1.2,-.1,.85,.32,.55,.95],[2.5,-.2,.7,.3,.5,1.05],[1.7,-.3,.7,.26,.5,1.5]])rocher(W,s,sol(...W.at(s,.3))+dy,e,a,b,c,sc(lin('#b3ab9b'),.9+.2*rn()));X.choc(W0,[[-1070.6,-1414.6],[-1073.2,-1417.4]],A+98,A+100)}
 },
 // ---------------------------------------- 1153 : portes de garage à hublots, au pied de la façade nord et sur la rue
 xd_gypaete(){graine(11531);const D='#33353a',porte=(M,O,u,w,k,h)=>{const g=Math.min(sol(...M.at(u,k+1)),sol(...M.at(u+w,k+1)));O.b(u-.12,.12,k,k+.07,g-.2,g+h+.12,METAL,'#24262a');O.b(u+w,.12,k,k+.07,g-.2,g+h+.12,METAL,'#24262a');O.b(u,w,k,k+.07,g+h,g+h+.12,METAL,'#24262a');O.b(u,w,k,k+.03,g-.2,g+h,METAL,D);
   fin(()=>{const n=5;for(let i=1;i<n;i++)O.b(u,w,k+.03,k+.036,g+h*i/n-.012,g+h*i/n+.012,METAL,'#17181b');const m=Math.max(4,Math.round(w/.62));for(let i=0;i<m;i++){const x=u+(i+.5)*w/m-.2;O.b(x,.4,k+.03,k+.045,g+h*.66,g+h*.66+.2,METAL,'#1d1f22');O.b(x+.03,.34,k+.045,k+.05,g+h*.66+.03,g+h*.66+.17,METAL,'#aab4ba')}})};
  {const M=m(1),O=outils(K,M);porte(M,O,4.25,2.95,.01,3.95);porte(M,O,7.75,3.2,.01,3.95);O.b(11,1.05,.01,.05,sol(...M.at(11.5,1))-.1,sol(...M.at(11.5,1))+2.1,METAL,'#2b2d31')}
  {const M=m(3),O=outils(K,M);porte(M,O,.9,3,.02,3);porte(M,O,5.4,4.6,.02,3)}
 },
 // ---------------------------------------- 1220 : terrasse du rez-de-chaussée derrière le mur de rue, soubassement de pierre aux trois baies
 xd_panneaux(){graine(12201);
  {const M=m(4),O=outils(K,M),k=2.05,y=u=>Math.max(sol(...M.at(u,k)),sol(...M.at(u,k-1)));for(let u=.4;u<M.L-.5;u+=2.05){const w=Math.min(2.05,M.L-.4-u),t=y(u+w/2)+.45;O.b(u,w,k-.14,k,t-.95,t,CREPI,'#dcd6c8');O.b(u+.05,w-.1,k-.085,k-.06,t+.1,t+.72,METAL,'#4a3a44');O.b(u,w,k-.1,k-.04,t+.74,t+.8,METAL,'#3a2d2c');O.b(u,.05,k-.1,k-.04,t,t+.78,METAL,'#3a2d2c')}
   for(let u=.6;u<M.L-.6;u+=2)X.choc(M,[[u,k-.05],[Math.min(M.L-.5,u+2),k-.05]],y(u)-.4,y(u)+1.25);
   // lavandes grises qui débordent sur la rue, deux petits cyprès, sapin bleu au coin
   for(let u=.8;u<M.L-1;u+=.95+.5*rn()){const c=M.at(u,3.72);touffe(c[0],c[1],sol(...M.at(u,3))+.05,.42+.2*rn(),.32,rn()<.7?[1.25,1.2,1.35]:[.8,1,.55])}
   for(const u of[5.2,8.9]){const c=M.at(u,2.55),g=sol(...c);for(const[h,r,y]of[[.9,.36,.1],[.8,.27,.75],[.7,.15,1.35]])touffe(c[0]-.15,c[1],g+y,h,r,[1.05,1.2,.45])}}
  {const M=m(6),O=outils(K,M),D=1.75,L=M.L,T=1700.05;let g=1e9;for(let u=0;u<=L;u++)g=Math.min(g,sol(...M.at(u,D+.4)));O.b(0,L,0,D,g-.4,T-.14,PIERRE,'#7b766b');O.b(-.08,L+.1,0,D+.12,T-.14,T,CIMENT,'#b9b3a6');neige(rep_(M,0,L),()=>T,.05,D+.1);
   const W=chemin([M.at(0,D),M.at(L,D)]),f={b:()=>g-.35,t:()=>T-.16},dv=W.at(1,1),s_=(dv[0]-M.at(1,D)[0])*M.o[0]+(dv[1]-M.at(1,D)[1])*M.o[1];fin(()=>{if(s_>0)appareil(W,f,.6,.3,.035,['#7d786d','#8c867a','#69655c','#979083'])});
   for(const u of[1.6,5.3,9]){O.b(u-.1,2.9,D,D+.06,T-1.3,T-.35,BOIS,'#4b2f28');O.b(u,2.7,D+.06,D+.075,T-1.2,T-.45,METAL,'#39434a');for(const v of[.88,1.78])O.b(u+v,.05,D+.075,D+.09,T-1.2,T-.45,BOIS,'#4b2f28')}
   for(let i=0;i<7;i++)O.b(.05+i*(L-.18)/6,.07,D-.05,D+.02,T,T+1,BOIS,'#4a2f2a');O.b(0,L,D-.06,D+.03,T+.96,T+1.04,BOIS,'#4a2f2a');O.b(.1,L-.2,D-.03,D,T+.12,T+.86,METAL,'#4d3b45');X.choc(M,[[0,.1],[0,D],[L,D],[L,.1]],g-.4,T+1)}
 },
 // ---------------------------------------- 1256 : linteaux et appuis blancs du pignon, gaine blanche au coin
 xd_schiste(){graine(12562);const M=m(1),O=outils(K,M),W='#e4e1d8',A=1600,h=u=>K.yR(...M.at(u,-.2))-.14,yb=K.hAt(...M.at(-1.2,.3))-.5;
  // le pignon de pierre avance jusqu'au nu des balcons ; linteaux blancs ; gaine blanche étroite au bord et son câble (photos cb6e16, cf2f7a, 0a69f7)
  M.b(-1.47,1.5,-.36,0,yb,h(-1.45),1,'#6b655d',yb,h(-.02));
  for(const[u,y,w]of[[7,98.37,.9],[8.35,97.02,.95],[10.7,96.97,1],[5.25,95.74,1.7],[5.15,93.05,.95],[8.3,92.95,.85]])O.b(u-.05,w+.1,0,.05,A+y,A+y+.28,CREPI,W);
  O.b(-.36,.09,0,.06,A+87.4,A+91.3,METAL,'#b2b3b0');fin(()=>O.b(-.32,.025,0,.03,A+91.5,A+99,METAL,'#35332f'))},
 // ---------------------------------------- 59 : garage sous la terrasse, murets et clôture de piquets, talus d'herbe, escalier à droite
 xd_loges(){graine(5901);const A=1600,M=rep([-1174.8,-1152],[.2149,.9766]),O=outils(K,M),g=A+54.2;
  // porte pliante claire, passage vitré sombre, panneau blanc
  {const C='#c6c4bd';O.b(7.45,.13,0,.06,g-.1,g+2.42,CIMENT,'#b4b1a8');O.b(11.8,.13,0,.06,g-.1,g+2.42,CIMENT,'#b4b1a8');O.b(7.45,4.48,0,.06,g+2.3,g+2.42,CIMENT,'#b4b1a8');for(let i=0;i<7;i++){const u=7.58+i*.603;O.b(u,.585,.0,i%2?.05:.035,g,g+2.3,METAL,O.va(C,.05));fin(()=>{for(let j=1;j<4;j++)O.b(u+j*.145,.012,.05,.056,g+.05,g+2.25,METAL,'#8f8d86')})}
   O.b(12.5,1.2,0,.045,g,g+2.15,METAL,'#2b2f31');fin(()=>{O.b(12.6,.48,.045,.05,g+.35,g+2.05,METAL,'#515c61');O.b(13.12,.48,.045,.05,g+.35,g+2.05,METAL,'#515c61')});O.b(13.85,1.2,0,.05,g+.1,g+2.25,CREPI,'#e3e0d8')}
  // clôture de piquets gris sur un rang de pierres, à gauche du portillon
  mur([[-1177.6,-1153.4],[-1177.1,-1150],[-1176.6,-1147]],.35,{jo:'#777164',ta:[.42,.22],cs:PM});cloture([[-1177.8,-1153.4],[-1177.3,-1150],[-1176.8,-1147]],{c:'#7d7467',h:1},piquets);
  gazon([[-1180.6,-1165],[-1172.6,-1166],[-1172.2,-1157.6],[-1175.2,-1152.9],[-1177.9,-1153.6]],.06,'#56603a');
  // à droite : marches de pierre et lisses brunes au bord de la pelouse
  {const a=[-1175.6,-1131.8],G=rep(a,[0,1]),P=outils(K,G),n=6;for(let i=0;i<n;i++){const x=a[0]+.2+i*.34,y=Math.max(sol(x,a[1]+.6),sol(a[0],a[1]+.6)+.02+i*.16);P.b(0,1.3,-.2-i*.34-.36,-.2-i*.34,y-.5,y+.05,PIERRE,sc(lin('#8c8577'),.9+.2*rn()))}}
 },
 // ---------------------------------------- 63 et 64 : mur sombre et sa lisse, trampolines à voile, cabane des quads, mur au pied du talus du 982
 xd_bas(){graine(6301);const A=1600;
  {const p=[[-1110.3,-1039.3],[-1104,-1034],[-1100,-1030.5],[-1096,-1027.5],[-1092,-1024]],[W,f]=murA(p,[[0,A+49.6],[8,A+49.4],[14,A+49.25],[24,A+49]],{jo:'#67635a',cs:PS,ta:[.46,.25]});barbacanes(W,f,1.9,[.35,1.2,.75,1.6]);
   planchettes(p.map((_,i)=>W.at(W.S[i],-.3)),{dy:f.t,hs:[.22,.5,.78,1.02],c:'#2f2826',h:1.15,pas:2.4});{const G=rep(W.at(W.L),[.7,.71]),O=outils(K,G),y=f.t(W.L);O.b(-.1,.75,-.55,.12,f.b(W.L),y+.25,PIERRE,'#6d6860');O.b(-.16,.87,-.61,.18,y+.25,y+.34,CIMENT,'#8f8a80')}}
  // structure à élastiques : mât central, quatre mâts obliques, voile brune, tapis bleus, clôture de bois
  X.ete(()=>{const G=rep([-1132,-1030.5],[.76,.65]),O=outils(K,G),g=sol(-1132,-1030.5),R=3.5,C='#b9bcbd',J='#cfd23a',CO=[[-R,-R],[R,-R],[R,R],[-R,R]].map(v=>v.map(t=>t*.92)),S=8,ht=g+7.9;
   tube([G.V(0,g-.2,0),G.V(0,ht,0)],.075,C,0,8);tube([G.V(0,ht-.45,0),G.V(0,ht+.1,0)],.1,J,0,8);const bout=CO.map(([u,k])=>G.V(u,g+6.8,k));
   CO.forEach(([u,k],i)=>{tube([G.V(u*.28,g+.1,k*.28),bout[i]],.06,C,0,7);const v=CO[(i+1)%4];tube([G.V(u*.945,g+6.42,k*.945),bout[i]],.09,J,0,7);tube([G.V(u*1.05,g,k*1.05),bout[i]],.012,'#d9d8d2',0,4);fin(()=>{const m=[(u+v[0])/2*.9,(k+v[1])/2*.9];tube([bout[i],G.V(m[0]-(v[0]-u)*.06,g+2.1,m[1]-(v[1]-k)*.06)],.014,'#e4e3dd',0,4);tube([bout[(i+1)%4],G.V(m[0]+(v[0]-u)*.06,g+2.1,m[1]+(v[1]-k)*.06)],.014,'#e4e3dd',0,4)});
    // tapis entre deux mâts : cadre, toile sombre, bord bleu
    const m=[(u+v[0])/2*.8,(k+v[1])/2*.8],h=g+.75,n=10,P=(j,r,y)=>G.V(m[0]+Math.cos(j/n*6.2832)*r,y,m[1]+Math.sin(j/n*6.2832)*r);for(let j=0;j<n;j++){Q(P(j+1,1.02,h),P(j,1.02,h),P(j,.98,h+.04),P(j+1,.98,h+.04),METAL,lin('#2f62a8'));Q(P(j+1,1,h+.04),P(j,1,h+.04),P(j,.75,h+.04),P(j+1,.75,h+.04),METAL,lin('#3a74c0'));if(j%2===0)Q(P(j+2,.75,h+.03),P(j+1,.75,h+.03),P(j,.75,h+.03),G.V(m[0],h,m[1]),METAL,lin('#25282b'));if(j%2===0)tube([P(j,.95,h),P(j,.95,g)],.022,'#8d9294',0,4)}});
   // voile : creux entre les quatre pointes et le mât
   const vo=(a,b)=>{const u=a*.86*R*.92/.92,k=b*.86*R,q=Math.max(Math.abs(a),Math.abs(b)),e=Math.abs(a*b),in_=1-.22*(1-e)*q*q;return G.V(u*in_*1.05,g+7.75-(1-e)*.35*q-.98*Math.pow(q,.8)*(1-.12*e),k*in_*1.05)},co=lin('#7a5c42');for(let i=0;i<S;i++)for(let j=0;j<S;j++){const a=-1+2*i/S,b=-1+2*j/S,d=2/S,p=[vo(a,b+d),vo(a+d,b+d),vo(a+d,b),vo(a,b)];Q(p[3],p[2],p[1],p[0],METAL,co);Q(p[0],p[1],p[2],p[3],METAL,sc(co,1.25))}
   const cl=(a,b)=>{const p=[G.at(...a),G.at(...b)],W=chemin(p),y=s=>sol(...W.at(s)),B='#6b3f2e';lisses(W,0,W.L,y,{hs:[.2,.88],c:B,po:.98,p:2.1,r:.045});fin(()=>{const k=lin('#75462f');for(let s=.12;s<W.L-.1;s+=.17){const q=[W.V(s,y(s)+.2,.06),W.V(s+.09,y(s)+.2,.06),W.V(s+.09,y(s)+.88,.06),W.V(s,y(s)+.88,.06)];Q(...q,BOIS,k);Q(q[1],q[0],q[3],q[2],BOIS,k)}});X.choc(W0,p,y(0)-.2,y(0)+1)};cl([-4.2,-4],[4.2,-4]);cl([4.2,-4],[4.2,4]);cl([4.2,4],[-4.2,4]);cl([-4.2,4],[-4.2,.6]);X.choc(G,[[-.3,-.3],[.3,.3]],g,ht)});
  // cabane de bois à deux pans, bâche verte et panneau, estrade, rondins, bac
  {const n=[.67,-.742],d=[n[1],-n[0]],G=rep([-1061.2-d[0]*1.95,-976.7-d[1]*1.95],d),O=outils(K,G),w=3.9,P=3.5,g=sol(-1061.2,-976.7),B='#8a7864',F=g+3.75,E_=g+2.72,s=-.95,pi=(F-E_)/(w/2+.85),yt=u=>F-Math.abs(u-w/2)*pi;
   for(const u of[0,w-.16])for(const k of[-.16,-P])O.b(u,.16,k,k+.16,Math.min(g,sol(...G.at(u,k)))-.4,yt(u+.08)-.05,BOIS,O.va(B,.08));
   const pl=(u,W_,k0,k1)=>{for(let j=0;j<11;j++)O.b(u,W_,k0,k1,g+.1+j*.22,g+.31+j*.22,BOIS,O.va(B,.14))};pl(.02,.05,-P,-.1);pl(w-.07,.05,-P,-.1);pl(0,w,-P,-P+.05);O.b(0,w,-P,-.02,g-.5,g+.14,BOIS,'#7a5d42');
   // bâche sur la face ouverte, pignon en planches
   X.ensV(G.V(.35,g+.3,-.03),G.V(w-.35,g+.3,-.03),G.V(w-.35,g+2.45,-.03),G.V(.35,g+2.45,-.03),['xd_quad']);O.b(.3,w-.6,-.09,-.045,g+.25,g+2.5,METAL,'#355840');O.b(0,w,-.16,0,g+2.5,g+2.68,BOIS,'#7b6954');
   for(const k of[-.02,-P])for(let i=0;i<13;i++){const u=.02+i*.297,t=yt(u+.15)-.1;if(t>g+2.7)O.b(u,.285,k-.03,k,g+2.68,t,BOIS,O.va('#85725d',.15))}
   const T_=(a,b,k0,k1,o,l,c)=>Q(...[[a,k1],[b,k1],[b,k0],[a,k0]].map(([u,k])=>G.V(u,yt(u)+o,k)),l,c),gr=lin('#a8aaa9');for(const[a,b]of[[s+.1,w/2],[w/2,w-s-.1]]){T_(a,b,-P-.55,.95,.1,METAL,gr);const q=[[a,.95],[b,.95],[b,-P-.55],[a,-P-.55]].map(([u,k])=>G.V(u,yt(u)+.02,k));Q(q[3],q[2],q[1],q[0],BOIS,lin('#73614e'));for(const k of[.95,-P-.55]){const e=[[a,.0],[b,.0],[b,.16],[a,.16]].map(([u,y])=>G.V(u,yt(u)-.04+y,k));k>0?Q(...e,BOIS,lin('#6a5947')):Q(e[1],e[0],e[3],e[2],BOIS,lin('#6a5947'))}}
   for(const u of[s+.1,w-s-.1]){const e=[G.V(u,yt(u)-.04,-P-.55),G.V(u,yt(u)-.04,.95),G.V(u,yt(u)+.12,.95),G.V(u,yt(u)+.12,-P-.55)];u>0?Q(e[1],e[0],e[3],e[2],BOIS,lin('#6a5947')):Q(...e,BOIS,lin('#6a5947'))}
   for(const a of[-1,1])for(let j=0;j<4;j++)K.quad(...[[w/2+a*(w/2+.85)*j/4,.95],[w/2+a*(w/2+.85)*(j+1)/4,.95],[w/2+a*(w/2+.85)*(j+1)/4,-P-.55],[w/2+a*(w/2+.85)*j/4,-P-.55]].sort((p,q)=>0)[a>0?'slice':'reverse']().map(([u,k])=>G.V(u,yt(u)+.17,k)),5,[.13,.125,.12]);
   for(const u of[.02,w-.18])tube([G.V(u+.08,E_-.75,.02),G.V(u+.08,yt(u)-.02,.85)],.05,'#7b6954',0,5);
   O.b(-.1,w+.2,.02,1.15,g-.3,g+.13,BOIS,'#8d7b64');for(const u of[-.25,.15,w-.35,w+.05,w+.4])tube([G.V(u,g-.3,1.35),G.V(u,g+.85+.12*rn(),1.35)],.13,'#8a7862',0,9);
   // panneau blanc du côté droit, bac de bois et borne à gauche
   X.ensV(G.V(w+.03,g+1.2,-.7),G.V(w+.03,g+1.2,-2.5),G.V(w+.03,g+1.72,-2.5),G.V(w+.03,g+1.72,-.7),['xd_neige']);
   {const u=-3.4,h=sol(...G.at(u+.9,.6));O.b(u,1.9,.2,1.1,h-.3,h+.75,BOIS,'#85735f');for(let j=1;j<4;j++)O.b(u-.01,1.92,.19,1.115,h+j*.19,h+j*.19+.015,BOIS,'#5f4a37');X.pots(G,u+.2,1.5,.65,h+.74,[.28,.22,[.7,1,.5]]);X.choc(G,[[u,1.1],[u+1.9,1.1],[u+1.9,.2],[u,.2],[u,1.1]],h-.3,h+.8);const H_=sol(...G.at(-1,.7));tube([G.V(-1,H_-.2,.7),G.V(-1.03,H_+1.25,.7)],.17,'#9a9484',0,7)}
   X.choc(G,[[0,0],[w,0],[w,-P],[0,-P],[0,0]],g-.5,g+2.6)}
  // mur de pierre grise au pied du talus, à droite du 982
  {const p=[[-1042,-990.5],[-1037,-986],[-1036.3,-984],[-1038.5,-978.5]];mur(p,[[0,1.4],[10,1.25],[14.5,.8]],{jo:'#6b675e',cs:PS,ta:[.42,.24]})}
 },
 // ---------------------------------------- 65 et 66 : lisses de rondins du parking, pergolas, clôture brune de l'autre côté de la route
 xd_parking(){graine(6501);
  for(const p of[[[-1055.8,-961.8],[-1043.8,-949.6],[-1031.8,-937.4],[-1025,-937.8],[-1021.6,-935.6],[-1021.4,-926.6],[-1016.4,-921.6]],[[-1014.6,-919.8],[-1003.9,-906.9]],[[-1002.1,-905.2],[-987.6,-892.9]],[[-984.2,-893.8],[-980,-893.4],[-977.3,-891.1],[-976.5,-884],[-960.3,-871.7]],[[-957.7,-869.7],[-944.3,-859.6]]])rondins(p);
  pergola([-985.6,-887.4],[.78,.625],4.3,3.3,2.35,0);pergola([-996.4,-886.4],[.78,-.625],4.2,3.4);pergola([-970.8,-872.8],[.985,.17],4.6,3.5,2.35,0);
  planchettes([[-953.2,-891.2],[-949,-889.4],[-941.6,-885],[-936.6,-880.6]])
 },
 // ---------------------------------------- 2178 : maison jaune, auvent de bardeaux, soubassement, porte cintrée, mur et clôture devant
 xd_jaune(){graine(2178);const M=m(2),O=outils(K,M),B='#4a3a2c',y=u=>sol(...M.at(u,.8)),g=Math.max(y(2.5),y(3.4)),P=PM;
  for(const[a,b]of[[0,2.35],[3.55,M.L]]){const W=chemin([M.at(b,0),M.at(a,0)]),V=chemin([M.at(a,0),M.at(b,0)]),X_=(W.at(.5,1)[0]-W.at(.5)[0])*M.o[0]+(W.at(.5,1)[1]-W.at(.5)[1])*M.o[1]>0?W:V,f={b:s=>sol(...X_.at(s,.8))-.4,t:s=>g+.5};corps(X_,f,.02,CIMENT,'#8a8172',.05);fin(()=>appareil(X_,f,.42,.22,.09,P))}
  // auvent sur deux consoles
  {const u0=1.95,u1=4.05,h=g+2.85,k=.95,n=4,c=lin('#5d4938');for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;Q(M.V(u0,h-.42*b,k*b),M.V(u1,h-.42*b,k*b),M.V(u1,h-.42*a+.03,k*a),M.V(u0,h-.42*a+.03,k*a),BOIS,sc(c,.9+.2*rn()))}Q(M.V(u1,h-.48,k),M.V(u0,h-.48,k),M.V(u0,h-.06,0),M.V(u1,h-.06,0),BOIS,sc(c,.7));O.b(u0,u1-u0,k-.05,k,h-.5,h-.4,BOIS,'#4a392c');for(const u of[u0+.12,u1-.2]){O.b(u,.08,0,.8,h-.52,h-.44,BOIS,B);tube([M.V(u+.04,h-1.1,.03),M.V(u+.04,h-.5,.7)],.04,B,0,5)}neige(rep_(M,u0,u1-u0),()=>h-.2,.05,.9)}
  // arc de la baie de droite
  fin(()=>{const u=7.05,r=.5,yc=g+1.6;for(let i=0;i<8;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI,p=(t,R,k=.02)=>M.V(u+Math.cos(t)*R,yc+Math.sin(t)*R*.55,k);Q(p(a,r),p(b,r),M.V(u,yc,.02),M.V(u,yc,.02),BOIS,lin(B));Q(p(a,r+.1,.04),p(b,r+.1,.04),p(b,r,.04),p(a,r,.04),PIERRE,lin('#9a8f7c'))}});
  // au bord de la route : deux murs de pierre, marches entre eux, lisses brunes sur celui de droite
  mur([[-965.1,-900.3],[-961.7,-897.4]],1.2,{jo:'#777164',cs:P,ta:[.42,.24]});{const p=[[-960.2,-896.1],[-957.6,-894],[-955.5,-892.4]],[W,f]=mur(p,1.2,{jo:'#777164',cs:P,ta:[.42,.24]});planchettes(p.map((_,i)=>W.at(W.S[i],-.22)),{dy:f.t,h:.95,pas:2})}
  {const G=rep([-961.7,-897.4],[.755,.655]),S=outils(K,G),a=sol(...G.at(1,.4)),b=sol(...G.at(1,-2.6)),n=Math.max(3,Math.round((b-a)/.17));for(let i=0;i<n;i++)S.b(0,1.98,-.02-(i+1)*.34,-.02-i*.34,a-.4,a+(i+1)*(b-a)/n,PIERRE,S.va('#8c8475',.1))}
  // appentis brun à gauche
  {const G=m(3),gN=rep(M.at(0,-.2),M.D),N=outils(K,gN),w=1.25,h=Math.max(sol(...gN.at(-.6,.6)),g);N.b(-w,w,-2.6,0,h-1.4,h+2.1,BOIS,'#5a4030');fin(()=>{for(let i=0;i<8;i++)N.b(-w+i*.156+.01,.13,0,.02,h-1.2,h+2.05,BOIS,N.va('#5e4433',.2));N.b(-1.02,.8,.02,.05,h,h+1.95,BOIS,'#3f2c22')});Q(gN.V(-w-.15,h+2.12,.25),gN.V(0,h+2.45,.25),gN.V(0,h+2.45,-2.75),gN.V(-w-.15,h+2.12,-2.75),METAL,lin('#8f5a42'));X.choc(gN,[[0,0],[-w,0],[-w,-2.6]],h-.4,h+2)}
 }
 }};
