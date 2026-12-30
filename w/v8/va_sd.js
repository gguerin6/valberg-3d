// Valberg, secteur D : la descente est (voie 27 de 2800 à 3200, voie 60) et la sortie du village jusqu'à la jonction du bas.
// D'après les photos de rue de 2025 et 2026 (regard seulement) ; places et hauteurs au laser et sur la photo aérienne. Boîte à outils de va_xd.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
// chantier vu sur les photos de 2026 à l'emplacement du bâtiment démoli (x -988, z -920) : provisoire. 0 pour l'enlever. GRUE : sa grue, 45 m, visible de tout le village.
const CHANTIER=1,GRUE=0;
export const R={sd_loc:[0,0,470,96],sd_plein:[0,100,420,40]},H=144;
export const dessine=(g,Y)=>{g.save();g.fillStyle='#151515';g.fillRect(0,Y,470,96);g.fillStyle='#f2f1ec';g.textAlign='center';g.textBaseline='middle';g.font='800 56px Arial,sans-serif';g.fillText('LOCATION SKI',235,Y+51,380);g.fillStyle='#b9c832';g.fillRect(14,Y+20,8,56);g.fillRect(448,Y+20,8,56);g.restore();g.save();g.fillStyle='#ded2ae';g.fillRect(0,Y+100,420,40);g.fillStyle='#2b211c';g.textAlign='center';g.textBaseline='middle';g.font='700 30px Arial,sans-serif';g.fillText('LE  PLEIN  SUD',210,Y+121,392);g.restore()};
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
 const rondins=(p,c='#8d7d68')=>{const W=chemin(p),y=s=>sol(...W.at(s)),n=Math.max(1,Math.round(W.L/2)),P=i=>W.L*i/n;for(let i=0;i<=n;i++){const s=Math.min(W.L-.1,Math.max(.1,P(i)));tube([W.V(s,y(s)-.3),W.V(s,y(s)+.5)],.085,'#5a4c3c',0,7)}for(let i=1;i<p.length;i++){const m=Math.max(1,Math.round((W.S[i]-W.S[i-1])/4));for(let j=0;j<m;j++){const a=W.S[i-1]+(W.S[i]-W.S[i-1])*j/m,b=W.S[i-1]+(W.S[i]-W.S[i-1])*(j+1)/m;tube([W.V(a,y(a)+.58),W.V(b,y(b)+.58)],.085,c,0,7)}X.choc(W0,[p[i-1],p[i]],Math.min(y(W.S[i-1]),y(W.S[i]))-.2,Math.max(y(W.S[i-1]),y(W.S[i]))+.7)}};
 // clôture brune à lisses plates
 const planchettes=(p,o={})=>{const{hs=[.42,.85],c='#46362d',pas=2.5,h=1.05,dy=null}=o,W=chemin(p),y=dy??(s=>sol(...W.at(s))),n=Math.max(1,Math.round(W.L/pas));for(let i=0;i<=n;i++){const s=W.L*i/n;tube([W.V(s,y(s)-.35),W.V(s,y(s)+h)],.062,c,0,4)}
  const k=lin(c);for(const v of hs)for(let i=0;i<n;i++){const a=W.L*i/n,b=W.L*(i+1)/n,A=y(a)+v,B=y(b)+v,e=.09,d=.05;Q(W.V(a,A,e),W.V(b,B,e),W.V(b,B+.13,e),W.V(a,A+.13,e),BOIS,k);Q(W.V(b,B,d),W.V(a,A,d),W.V(a,A+.13,d),W.V(b,B+.13,d),BOIS,k);Q(W.V(a,A+.13,e),W.V(b,B+.13,e),W.V(b,B+.13,d),W.V(a,A+.13,d),BOIS,sc(k,1.15));Q(W.V(b,B,e),W.V(a,A,e),W.V(a,A,d),W.V(b,B,d),BOIS,sc(k,.7))}
  for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+h)}return W};
 // ------- outils du secteur D
 const T2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // boîte de maçonnerie (pierre des murs du jeu) : u0..u1, avancée k0..k1, dessus de béton
 const mac=(M,u0,u1,k0,k1,y0,y1,c='#a09788',co='#b7b0a2',e=.04)=>{const k=lin(c),V=M.V;K.quad(V(u0,y0,k1),V(u1,y0,k1),V(u1,y1,k1),V(u0,y1,k1),1,k);K.quad(V(u1,y0,k1),V(u1,y0,k0),V(u1,y1,k0),V(u1,y1,k1),1,k);K.quad(V(u0,y0,k0),V(u0,y0,k1),V(u0,y1,k1),V(u0,y1,k0),1,k);K.quad(V(u1,y0,k0),V(u0,y0,k0),V(u0,y1,k0),V(u1,y1,k0),1,k);if(co)outils(K,M).b(u0-e,u1-u0+2*e,k0-e,k1+e,y1,y1+.08,CIMENT,co)};
 // mur de maçonnerie le long d'une ligne, dessus [[s,altitude]…]
 const murM=(p,T,o={})=>{const W=chemin(p),k=lin(o.c??'#a09788'),t=s=>li(T,s),b=s=>Math.min(sol(...W.at(s,1.2)),sol(...W.at(s,.3)),t(s)-.3)-.3,U=coupes(W,1.6),e=o.ep??.4;for(let i=1;i<U.length;i++){const a=U[i-1],z=U[i];K.quad(W.V(a,b(a),0),W.V(z,b(z),0),W.V(z,t(z),0),W.V(a,t(a),0),1,k);K.quad(W.V(z,b(z),-e),W.V(a,b(a),-e),W.V(a,t(a),-e),W.V(z,t(z),-e),1,k);const c=lin(o.co??'#b9b2a4');Q(W.V(a,t(a),.05),W.V(z,t(z),.05),W.V(z,t(z)+.09,.05),W.V(a,t(a)+.09,.05),CIMENT,c);Q(W.V(a,t(a)+.09,.05),W.V(z,t(z)+.09,.05),W.V(z,t(z)+.09,-e-.05),W.V(a,t(a)+.09,-e-.05),CIMENT,c);Q(W.V(z,t(z),-e-.05),W.V(a,t(a),-e-.05),W.V(a,t(a)+.09,-e-.05),W.V(z,t(z)+.09,-e-.05),CIMENT,c)}
  for(const[s,g]of[[0,-1],[W.L,1]]){const p=[W.V(s,b(s),0),W.V(s,b(s),-e),W.V(s,t(s),-e),W.V(s,t(s),0)];K.quad(...(g>0?p:[p[1],p[0],p[3],p[2]]),1,k)}neige(W,s=>t(s)+.09,-e,.04);for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],b(W.S[i-1]),Math.max(t(W.S[i-1]),t(W.S[i]))+.1);return W};
 // poutre inclinée dans le plan (avancée, hauteur) : de (k0,y0) à (k1,y1), largeur e, épaisseur h
 const jambe=(M,u,e,k0,y0,k1,y1,h,c)=>{const l=Math.hypot(k1-k0,y1-y0),a=(y1-y0)/l*h/2,b=-(k1-k0)/l*h/2,q=lin(c),P=(w,t,z)=>z?M.V(u+w,y1+b*t,k1+a*t):M.V(u+w,y0+b*t,k0+a*t);T2(P(0,1,0),P(e,1,0),P(e,1,1),P(0,1,1),BOIS,q);T2(P(0,-1,0),P(e,-1,0),P(e,-1,1),P(0,-1,1),BOIS,sc(q,.8));for(const w of[0,e])T2(P(w,-1,0),P(w,1,0),P(w,1,1),P(w,-1,1),BOIS,sc(q,.9))};
 // glissière de métal galvanisé : profil à creux, poteaux
 const glis=(p,h=.75)=>{const W=chemin(p),y=s=>sol(...W.at(s)),U=coupes(W,2),k=lin('#b3b7b8'),z=[[h,.05],[h-.09,.1],[h-.155,.04],[h-.22,.1],[h-.31,.05]];for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i];for(let j=1;j<z.length;j++){const[A,e]=z[j-1],[B,f]=z[j];T2(W.V(a,y(a)+B,f),W.V(b,y(b)+B,f),W.V(b,y(b)+A,e),W.V(a,y(a)+A,e),METAL,sc(k,j%2?1:.82))}}for(const s of U)tube([W.V(Math.min(W.L-.05,s+.02),y(s)-.4,0),W.V(Math.min(W.L-.05,s+.02),y(s)+h-.03,0)],.05,'#9da2a3',0,5);for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],Math.min(y(W.S[i-1]),y(W.S[i]))-.2,Math.max(y(W.S[i-1]),y(W.S[i]))+h)};
 const GR='#5f5344',PR=['#8b8578','#9a9486','#7c766a','#a59e8f','#8f887a'];
return{
 // ---------------------------------------- D0 : glissière au bord sud-ouest du premier parking
 sd_haut(){graine(8800);glis([[-1096,-1003.5],[-1089.6,-997.4],[-1079.6,-988],[-1072.4,-981.3],[-1067.3,-976.4]])},
 // ---------------------------------------- D5, D6 : pignon ouest de l'hôtel 1180, talus d'herbe, clôture, mât du radar pédagogique
 sd_descente(){graine(8801);const M=m(5),O=outils(K,M),N='#2c241f';
  // sept jambes de force sur corbeaux de béton, chacune tenue par un moise court
  for(const u of[1.7,3.4,4.9,6.4,8.1,9.8,11.5]){if(u>M.L-.3)continue;const yt=K.yR(...M.at(u,1.3))-.32,y0=yt-3,ym=yt-1.35;O.b(u-.2,.4,0,.52,y0-.36,y0,CIMENT,'#bbb4a5');jambe(M,u-.09,.18,.34,y0,1.32,yt,.2,N);O.b(u-.07,.14,0,1.12,ym-.1,ym+.1,BOIS,N)}
  // talus d'herbe entre le garage 2179 et le pignon ; petit bord de pierres, clôture basse
  gazon([[-928.3,-873.7],[-925.2,-872],[-921.8,-870.5],[-918.4,-869.2],[-915.4,-868.8],[-913.2,-869.6],[-906.4,-880.9],[-908,-884.5],[-918,-887],[-924.7,-880]],.07,'#74833a');
  mur([[-921,-870.2],[-918.4,-869.2],[-915.5,-868.7]],.4,{ta:[.5,.26],cs:GRIS,e:.07});
  planchettes([[-914.8,-880.8],[-919,-876.4],[-923.1,-871.9]],{hs:[.42,.78],c:'#3f2f26',h:.92,pas:2.2});
  // mât, panneau solaire et afficheur de vitesse sur un dé de béton
  {const G=rep([-917.5,-868],[.86,.51]),P=outils(K,G),g=sol(-917.5,-868);P.b(-.45,.9,-.45,.45,g-.3,g+.3,CIMENT,'#a8a294');X.choc(G,[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45],[-.45,-.45]],g-.3,g+1.2);tube([G.V(0,g+.3,0),G.V(0,g+5.1,0)],.055,'#8f9496',0,8);
   const q=(u,y,k)=>G.V(u,g+y,k),a=[q(-.47,3.72,.42),q(.47,3.72,.42),q(.47,4.2,-.1),q(-.47,4.2,-.1)];Q(...a,METAL,lin('#d9dcdc'));Q(...[[-.44,3.745,.42],[.44,3.745,.42],[.44,4.18,-.085],[-.44,4.18,-.085]].map(v=>q(...v)),METAL,lin('#232e45'));Q(a[1],a[0],a[3],a[2],METAL,lin('#b9bdbe'));fin(()=>{for(let i=1;i<6;i++){const u=-.44+.88*i/6;Q(q(u-.006,3.75,.425),q(u+.006,3.75,.425),q(u+.006,4.18,-.078),q(u-.006,4.18,-.078),METAL,lin('#aab2bd'))}});
   P.b(-.12,.1,-.28,.28,g+1.85,g+2.85,METAL,'#e4e6e5');P.b(-.135,.015,-.24,.24,g+2.1,g+2.6,METAL,'#1b1d1f')}},
 // ---------------------------------------- garage 2179 : porte blanche à nervures
 sd_garage(){graine(8807);const G=rep([-931.2,-875.85],[.829,.559]),O=outils(K,G),g=sol(...G.at(1.4,.3));O.b(.24,2.27,-.16,-.1,g+.06,g+2.04,CREPI,'#dedcd5');fin(()=>{for(let s=.345;s<2.48;s+=.105)O.b(s,.012,-.1,-.096,g+.08,g+2.02,CREPI,'#a5a39c');O.b(1.32,.06,-.07,-.04,g+.85,g+.97,METAL,'#3a3a38');O.b(.12,.1,-.12,-.02,g,g+2.15,BOIS,'#4a352b');O.b(2.53,.1,-.12,-.02,g,g+2.15,BOIS,'#4a352b');O.b(.12,2.51,-.12,-.02,g+2.07,g+2.19,BOIS,'#4a352b')})},
 // ---------------------------------------- D6 à D9 : carrefour de la voie 60, bouts de parkings, enseigne de la location
 sd_carrefour(){graine(8802);
  for(const p of[[[-913,-848.2],[-910.5,-849.9],[-908.7,-848.9],[-908.8,-846.9],[-909.6,-846.3],[-913,-848.2]],[[-932.4,-851.3],[-927.7,-850.5],[-921.9,-851.4],[-923.4,-847.7]],[[-864.6,-820.6],[-867,-819.6],[-874.5,-818.2]],[[-829.4,-798.6],[-832.5,-796.2],[-841,-794.6]],[[-801.3,-772],[-804,-770.8],[-812.3,-770]]])rondins(p,GR);
  // quatre poteaux de bois et leur chaîne devant les garages 2656
  {const P=[[-865.5,-838.4],[-863.5,-837.3],[-861.3,-836.1],[-859,-834.9]].map(([x,z])=>[x,sol(x,z),z]);for(const[x,y,z]of P){tube([[x,y-.3,z],[x,y+.95,z]],.06,'#7d6c58',0,6);X.choc(W0,[[x-.05,z],[x+.05,z]],y-.2,y+.95)}for(let i=1;i<4;i++){const[a,b]=[P[i-1],P[i]];tube([0,.25,.5,.75,1].map(t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+.8-.5*t*(1-t),a[2]+(b[2]-a[2])*t]),.014,'#8d9192',0,4)}}},
 // ---------------------------------------- D3, D4 : piste de skate, béton clair et creux roses, posée sur le relief du laser
 sd_skate(){graine(8803);const P=[[-992.1,-874.8],[-989.2,-875.5],[-985.8,-873.6],[-982.7,-870.1],[-975.5,-864.9],[-966.4,-859.2],[-959.5,-856.5],[-956.5,-854.3],[-951.9,-848.6],[-950.6,-844.4],[-950.8,-839.8],[-951.9,-836],[-961.4,-838.7],[-969.4,-843.6],[-974.7,-847.8],[-982.3,-852.4],[-989.2,-856.5],[-998.7,-861.9],[-995.6,-865.3],[-992.6,-872.1]],
   dans=(x,z,Z)=>{let r=false;for(let i=0,j=Z.length-1;i<Z.length;j=i++){const a=Z[i],b=Z[j];if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])r=!r}return r},
   seg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return Math.hypot(x-a[0]-u*t,z-a[1]-v*t)},ro=lin('#c58a80'),gr=lin('#bdb8ae'),be=lin('#b9a98d');
  X.ete(()=>{const s=1.05;for(let z=-880;z<-834;z+=s)for(let x=-1004;x<-948;x+=s){const a=x+s/2,b=z+s/2,te=Math.hypot(a+996.8,b+873.6)<5.4;if(!te&&!dans(a,b,P))continue;const r1=seg(a,b,[-980,-857.5],[-969,-852]),r2=seg(a,b,[-965,-843.5],[-955.5,-846]),k=te?be:r1<4.3||r2<4.6?ro:gr;K.quad(...[[x,z+s],[x+s,z+s],[x+s,z],[x,z]].map(([x,z])=>[x,sol(x,z)+.13,z]),9,sc(k,.93+.12*rn()))}})},
 // ---------------------------------------- D2 : chantier de 2026 (bungalows empilés, escalier, clôtures mobiles), sans nom d'entreprise
 sd_chantier(){if(!CHANTIER)return;graine(8806);const M=rep([-988.1,-921.9],[.707,.707]),O=outils(K,M),g=Math.max(sol(...M.at(0,-1)),sol(...M.at(6,-1)))+.12,C='#a9aaa6',S='#8b9194',S1='#9c9e9a';
  const mod=(u,w,y)=>{O.b(u,w,-2.45,0,y+.16,y+2.5,CREPI,C);O.b(u,w,-2.45,.02,y,y+.18,CREPI,S1);O.b(u,w,-2.45,.02,y+2.46,y+2.66,CREPI,S1);fin(()=>{for(const s of[u,u+w-.12])O.b(s,.12,-.02,.025,y+.16,y+2.5,CREPI,S1);for(let s=u+1.1;s<u+w-.5;s+=1.12)O.b(s,.012,0,.006,y+.2,y+2.45,CREPI,'#7d7f7a')})};
  O.b(0,6,-2.4,-.05,g-.6,g,CIMENT,'#6f6b64');mod(0,6,g);mod(0,6,g+2.7);for(const u of[2.26,3.22])O.b(u,.2,0,.035,g+2.73,g+2.82,METAL,'#1b1c1c');X.choc(M,[[0,-2.45],[0,0],[6,0],[6,-2.45]],g-.5,g+5.3);
  mod(-3.6,3,g);X.choc(M,[[-3.6,-2.45],[-3.6,0],[-.6,0],[-.6,-2.45]],g-.5,g+2.7);
  // tour d'escalier galvanisée au bout sud-est
  {const u=6.15,w=1.9,z='#a9aeb0';for(const s of[u,u+w])for(const k of[-2.3,-.1])tube([M.V(s,g-.4,k),M.V(s,g+(s>u?3.8:3.8),k)],.035,z,0,4);O.b(u,w,-2.3,-1.35,g+2.66,g+2.72,METAL,S);for(let i=0;i<12;i++)O.b(u+w-.1-.15*(i+1),.24,-1.25,-.15,g+.2+.205*i,g+.23+.205*i,METAL,S);for(const k of[-1.25,-.15])tube([M.V(u+w,g+1.1,k),M.V(u,g+3.7,k)],.022,z,0,4);tube([M.V(u,g+3.75,-2.3),M.V(u+w,g+3.75,-2.3),M.V(u+w,g+3.75,-1.3)],.022,z,0,4);X.choc(M,[[u,-2.3],[u+w,-2.3],[u+w,-.1],[u,-.1]],g-.3,g+3)}
  // clôtures mobiles : cadres de tube, treillis, plots de béton
  for(const p of[[[-980.8,-914.4],[-972.9,-907.1]],[[-1000.6,-934.4],[-991.4,-924.2],[-982.4,-915.2]]]){const W=chemin(p),n=Math.round(W.L/3.4),y=s=>sol(...W.at(s));for(let i=0;i<n;i++){const a=W.L*i/n+.03,b=W.L*(i+1)/n-.03,A=y(a)+.12,B=y(b)+.12;tube([W.V(a,A,0),W.V(a,A+1.95,0),W.V(b,B+1.95,0),W.V(b,B,0),W.V(a,A,0)],.021,'#a7acad',0,4);fin(()=>{const k=lin('#a4a9aa');for(let t=1;t<14;t++){const s=a+(b-a)*t/14,q=y(s)+.12;T2(W.V(s-.005,q,0),W.V(s+.005,q,0),W.V(s+.005,q+1.95,0),W.V(s-.005,q+1.95,0),METAL,k)}for(let v=.3;v<1.9;v+=.32)T2(W.V(a,A+v,0),W.V(b,B+v,0),W.V(b,B+v+.01,0),W.V(a,A+v+.01,0),METAL,k)})}
   for(let i=0;i<=n;i++){const s=Math.min(W.L-.3,Math.max(.3,W.L*i/n)),c=W.at(s),G=rep(c,[.707,-.707]);outils(K,G).b(-.35,.7,-.11,.11,y(s)-.1,y(s)+.13,CIMENT,'#a39e93')}X.choc(W0,p,y(0)-.3,y(0)+2)}
  if(GRUE){const G=rep([-964.7,-912.8],[.707,.707]),y=sol(-964.7,-912.8),z='#d9dad6',r=.6,T=46;for(const[a,b]of[[-r,-r],[r,-r],[r,r],[-r,r]])tube([G.V(a,y,b),G.V(a,y+T,b)],.07,z,0,4);for(let i=0;i<T/1.5-1;i++)for(const[a,b,c,d]of[[-r,-r,r,-r],[r,-r,r,r],[r,r,-r,r],[-r,r,-r,-r]])tube([G.V(i%2?a:c,y+i*1.5,i%2?b:d),G.V(i%2?c:a,y+i*1.5+1.5,i%2?d:b)],.03,z,0,3);const q=s=>Math.floor(Math.abs(s)/6)%2?'#b8242a':'#e4e2dc';for(let s=-12;s<38;s+=2){for(const[k,v]of[[-.6,0],[.6,0],[0,1.1]])tube([G.V(s,y+T+v,k),G.V(s+2,y+T+v,k)],.055,q(s),0,4);tube([G.V(s,y+T,-.6),G.V(s+1,y+T+1.1,0),G.V(s+2,y+T,.6)],.03,q(s),0,3)}outils(K,G).b(-11.5,2.6,-.7,.7,y+T-1.6,y+T,CIMENT,'#8d8a83')}},
 // ---------------------------------------- D9 : potager du 987, murs de gros moellons, filet vert, cabanon
 sd_potager(){graine(8804);const G=rep([-831.2,-818.4],[.85,.527]),O=outils(K,G),ro=(x,z)=>[x,sol(x,z),z];
  murA([[-827,-826.2],[-829.6,-822.4],[-832.3,-818.7]],[[0,1631.45],[4.6,1631.05],[9.1,1630.65]],{ta:[.62,.3],cs:PR,e:.07,jo:'#6b655a'});
  murA([[-832.3,-818.6],[-830.2,-816.4],[-828.2,-815],[-823.8,-812.1],[-822.7,-811.3]],[[0,1630.65],[4,1630.7],[8,1630.55],[12.5,1630.3]],{ta:[.62,.3],cs:PR,e:.07,jo:'#6b655a'});
  // terre du potager, rangs de légumes l'été
  for(let i=0;i<7;i++)for(let j=0;j<5;j++){const u=.6+1.45*i,k=-.6-1.35*j,p=[[u,k],[u+1.45,k],[u+1.45,k-1.35],[u,k-1.35]].map(([a,b])=>{const c=G.at(a,b);return[c[0],sol(...c)+.08,c[1]]});K.quad(...p,11,sc(lin('#43372b'),.9+.2*rn()))}
  for(let j=0;j<5;j++)for(let i=0;i<6;i++){const a=.9+1.5*i,b=a+1.5,k=-1.05-1.3*j,t=.26+.1*(j%3),p=(u,q,h)=>{const c=G.at(u,q);return[c[0],sol(...c)+h,c[1]]},v=sc(lin('#567f2e'),.82+.3*rn());K.quad(p(a,k+.36,.06),p(b,k+.36,.06),p(b,k,t),p(a,k,t),11,v);K.quad(p(a,k,t),p(b,k,t),p(b,k-.36,.06),p(a,k-.36,.06),11,v)}
  X.ete(()=>{
   // filet d'ombrage tendu à 1,9 m sur des piquets
   const h=(u,k)=>1632.85+.03*Math.sin(u*1.3+k),V=(u,k)=>G.V(u,h(u,k)-.06*Math.sin(u*2.1),k),q=lin('#2c8a68');for(let i=0;i<7;i++){const a=1.3+1.43*i,b=a+1.43,f=u=>-3+.18*(u-1.3),r=u=>-7.4+.12*(u-1.3);T2(V(a,f(a)),V(b,f(b)),V(b,r(b)),V(a,r(a)),CREPI,sc(q,.92+.16*rn()))}
   for(let i=0;i<5;i++)for(const s of[0,1]){const u=1.3+2.5*i,k=s?-7.4+.12*(u-1.3):-3+.18*(u-1.3),y=h(u,k);tube([G.V(u,sol(...G.at(u,k))-.2,k),G.V(u,y+.04,k)],.03,'#7a6a55',0,5)}});
  // cabanon de planches grises
  {const C=rep([-826.9,-824.2],[.61,.79]),P=outils(K,C),g=Math.min(sol(...C.at(0)),sol(...C.at(3)))-.1;P.b(0,3.1,-1.7,0,g-.3,g+1.75,BOIS,'#b3a993');for(let i=0;i<11;i++)P.b(.01+i*.281,.265,0,.02,g+.05,g+1.72,BOIS,P.va('#b6ac96',.16));P.b(1.1,.85,.02,.04,g+.08,g+1.6,BOIS,'#8d8a80');Q(C.V(-.15,g+1.74,.2),C.V(3.25,g+1.74,.2),C.V(3.25,g+2.02,-1.85),C.V(-.15,g+2.02,-1.85),METAL,lin('#8b8f8e'));Q(C.V(3.25,g+1.7,.2),C.V(-.15,g+1.7,.2),C.V(-.15,g+1.98,-1.85),C.V(3.25,g+1.98,-1.85),BOIS,lin('#6d665a'));X.choc(C,[[0,0],[3.1,0],[3.1,-1.7],[0,-1.7],[0,0]],g-.2,g+1.9)}},
 // ---------------------------------------- D11, D12 : mur de pierre à l'est du 957, portail cintré, escalier, garage sous terrasse du 1157 (places : ressauts du laser ; dessin : photo 2847a4f9)
 sd_rond(){graine(8805);const F=rep([-761.5,-772.6],[1,0]),R=rep([-758.15,-772.6],[.33,-.944]),G=rep([-757.1,-775.7],[1,0]),O=outils(K,F),P=outils(K,G),g=sol(...F.at(1.5,1)),e=Math.max(g,1625.5),T=1628.85,H=1627.5,PB='#948a7b',CO='#8d8678';
  murM([[-781.6,-779.9],[-777.9,-777.6],[-775.4,-775.6],[-773,-773.9],[-770,-772.9],[-761.5,-772.6]],[[0,1627.3],[12,1627.35],[22.2,H-.09]],{c:PB,co:CO});
  // portail bas : deux piles, arc, porte de bois à pointes de fer
  const a0=.5,la=.95,ar=u=>g+1.2+Math.sqrt(Math.max(0,la*la/4-(u-a0-la/2)**2));mac(F,0,a0,-.45,0,g-.4,H,PB,null);mac(F,a0+la,1.95,-.45,0,g-.4,H,PB,null);
  for(let i=0;i<8;i++){const a=a0+la*i/8,b=a+la/8;K.quad(F.V(a,ar(a),0),F.V(b,ar(b),0),F.V(b,H,0),F.V(a,H,0),1,lin(PB));K.quad(F.V(b,ar(b),-.45),F.V(a,ar(a),-.45),F.V(a,H,-.45),F.V(b,H,-.45),1,lin(PB));Q(F.V(a,ar(a),-.45),F.V(b,ar(b),-.45),F.V(b,ar(b),0),F.V(a,ar(a),0),CIMENT,lin('#7d766a'))}
  O.b(-.04,2.03,-.49,.04,H,H+.08,CIMENT,CO);O.ais(a0+.02,la-.04,g+.05,1.3,-.22,'#4a3527',.16);fin(()=>{for(let i=0;i<7;i++)tube([F.V(a0+.09+.128*i,g+1.35,-.2),F.V(a0+.09+.128*i,g+1.5,-.2)],.012,'#2a2624',0,4)});X.choc(F,[[0,0],[1.95,0]],g-.3,H);
  // muret, escalier raide vers la terrasse de la maison, murs des deux côtés
  mac(F,1.95,3.35,-.35,0,g-.4,g+1.02,PB,CO);X.choc(F,[[1.95,0],[3.35,0]],g-.3,g+1.1);
  for(let i=0;i<15;i++){const y=g+.2*(i+1);O.b(2.1,1.1,-.75-.225*(i+1),-.75-.225*i,y-.55,y,CIMENT,O.va('#756c60',.1))}
  murM([F.at(2.02,-.4),F.at(2.02,-4)],[[0,g+1.75],[1,g+1.85],[3.6,g+3.15]],{c:PB,co:CO,ep:.22});
  mac(R,0,1.05,-.3,0,g-.4,g+1.45,PB,CO);mac(R,1.05,2.1,-.3,0,g-.4,g+2.05,PB,CO);mac(R,2.1,3.3,-.3,0,g-.4,g+2.75,PB,CO);X.choc(R,[[0,0],[3.3,0]],g-.4,g+2.8);
  // garage : porte brune sous un linteau de béton, dalle, garde-corps à barreaux
  mac(G,-.1,.5,-.5,0,e-.5,T-.2,PB,null);P.b(.5,.22,-.4,.02,e-.3,T-.2,CIMENT,'#8b8375');P.b(3.9,.45,-.4,.02,e-.3,T-.2,CIMENT,'#8b8375');P.b(.72,3.18,-.4,.02,e+2.3,T-.2,CIMENT,'#8b8375');P.ais(.72,3.18,e+.03,2.27,-.2,'#35251f',.16);mac(G,4.35,5.25,-4.6,-.02,e-.5,T-.2,PB,null);
  P.b(-.15,5.5,-5,.14,T-.18,T,CIMENT,'#9d9585');fin(()=>{for(let i=0;i<4;i++)P.b(.35+1.6*i,.22,.0,.16,T-.27,T-.18,CIMENT,'#a08a78')});X.choc(G,[[-.1,-4.6],[-.1,.05],[5.25,.05],[5.25,-4.6]],e-.4,T+.9);
  {const W=chemin([G.at(-.02,.1),G.at(5.27,.1),G.at(5.27,-4.6)]);barreaux(W,0,W.L,()=>T,{h:.92,c:'#5d372c',p:.12,e:-.04,po:1.75})}
  // mur de soutènement qui s'écarte à droite et descend ; plantes de la terrasse
  murM([G.at(5.25,.02),[-751.3,-774.6],[-750.8,-773.6],[-750.2,-772.6],[-749.2,-771.9]],[[0,T-.3],[1.2,T-.5],[2.4,T-.8],[3.5,T-1.1],[4.8,e+1.45]],{c:PB,co:CO});
  gazon([[-770.5,-773.3],[-759.9,-773],[-759.9,-776.3],[-770.5,-776.3]],.06,'#5d6a33');
  X.ete(()=>{X.pots(F,-7.5,7.2,-.85,H-.15,[.55,.42,[.75,1,.45]]);X.pots(F,-5,4.8,-1.9,H+.05,[.75,.5,[.6,.85,.38]])})},
 // ---------------------------------------- D13 : nom de la résidence sur le bandeau clair des garages 992 (lisible sur 0ad7cb3a)
 sd_plein(){const M=m(3),k=.115;X.ensV(M.V(6.55,1629.18,k),M.V(9.85,1629.18,k),M.V(9.85,1629.55,k),M.V(6.55,1629.55,k),['sd_plein'])}
}};
