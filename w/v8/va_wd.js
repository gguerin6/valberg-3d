// Valberg, reprise de l'ouest, de l'avenue et des chemins bas : murs, îlot, armoires électriques, arbres pourpres, portillon, et compléments de maisons déjà dessinées.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect, le laser et la photo aérienne pour les places et les hauteurs. Boîte à outils de va_g.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={},H=0,dessine=(g,Y)=>{};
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
 const rep_=(M,u0=0,L=3.5)=>{const p=[M.at(u0),M.at(u0+L)];return chemin(p)};
 const sol=(x,z)=>K.hAt(x,z),NOIR=['#5f5b53','#6b675e','#55524b','#777167','#4d4a45'];
 // boîte posée entre deux points du plan : repère local, u de gauche à droite vu de devant
 const rep=(a,d)=>{const o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};return{L:1,D:d,o,at,V,r:()=>{}}};
 // arbre à feuillage pourpre : tronc, puis touffes teintées, l'été seulement
 const pourpre=(x,z,h,r)=>{const g=sol(x,z);tube([[x,g-.3,z],[x+.05,g+h*.35,z],[x,g+h*.62,z+.05]],.05+h*.012,'#4a3c38',0,6);for(let i=0;i<4;i++){const a=i*1.57+.4;tube([[x,g+h*(.24+.06*i),z],[x+Math.cos(a)*r*.6,g+h*(.44+.07*i),z+Math.sin(a)*r*.6]],.035,'#4a3c38',0,5)}
  const T=[[0,0,.40,.72],[0,0,.68,.5]];for(let i=0;i<5;i++){const a=i*1.257+.3;T.push([Math.cos(a)*r*.5,Math.sin(a)*r*.5,.30+.07*(i%3),.55])}for(const[u,w,y,q]of T)X.pots(W0,x+u-.15,.3,z+w,g+h*y,[h*.36,r*q,[.42,.16,.24]])};
 // feuilles d'un pan de mur : joints creux entre planches, coupés aux ouvertures ho=[u,y,l,h]
 const joints=(M,u0,u1,y0,top,p,ho,c)=>{const k=lin(c);for(let y=y0;y<y0+14;y+=p){let s=null;const n=Math.ceil((u1-u0)/.25),ok=u=>y<top(u)-.12&&!ho.some(h=>u>h[0]-.14&&u<h[0]+h[2]+.14&&y>h[1]-.12&&y<h[1]+h[3]+.14);for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n,v=i<n&&ok(u+.12);if(v&&s===null)s=u;if(!v&&s!==null){if(u-s>.2)Q(M.V(s,y,.006),M.V(u,y,.006),M.V(u,y+.012,.006),M.V(s,y+.012,.006),METAL,k);s=null}}}};
 return{
 // ---------------------------------------- points 60, 61 et 62 : carrefour bas de l'avenue et départ de la route de Guillaumes
 wd_ouest(){graine(6061);
  // 60 : mur bas à joints clairs sous la haie, mur de pierres sèches en face, barrière de rondins de la voie privée
  mur([[-1878.2,-1173.4],[-1873.7,-1171.7],[-1868,-1170.8],[-1861,-1170.8],[-1858.5,-1171.3]],.9,{jo:'#a8a193',ta:[.42,.24],cs:['#8f8a80','#a0998b','#7f7b72','#9c9280']});
  mur([[-1856,-1160.5],[-1866,-1156.5],[-1874.5,-1151.5]],1.3,{jo:'#4b483f',ta:[.46,.24],cs:NOIR,e:.06});
  {const p=[[-1875,-1171.2],[-1875,-1166.7]],W=chemin(p),y=s=>sol(...W.at(s));for(const h of[.36,.72])tube([W.V(-.1,y(0)+h,0),W.V(W.L+.15,y(W.L)+h,0)],.095,'#8a7a66',0,8);for(const s of[.35,W.L/2,W.L-.35])tube([W.V(s,y(s)-.3,-.17),W.V(s,y(s)+.86,-.17)],.085,'#75675a',0,7);X.choc(W0,p,y(0)-.3,y(0)+.9);
   const G=rep([-1874.1,-1171],[0,1]),O=outils(K,G),h=u=>sol(...G.at(u,0))+.03;for(let i=0;i<4;i++){const u=i*1.08;O.b(u,1.06,-.2,.2,h(u+.5)-.1,h(u+.5)+.02,CIMENT,'#aaa599');O.b(u+.03,1,-.13,.13,h(u+.5),h(u+.5)+.03,METAL,'#5a4a40');fin(()=>{for(let j=0;j<7;j++)O.b(u+.08+j*.14,.07,-.12,.12,h(u+.5)+.03,h(u+.5)+.034,METAL,'#231f1c')})}}
  // 61 : muret de pierres sombres, puis blocs de béton creux plantés, en quinconce, couchés sur le talus mesuré au laser
  if(0){const A=[[-1885.9,-1144.3],[-1889.6,-1139.9],[-1894.8,-1136],[-1900.9,-1132.9],[-1906.8,-1130.1],[-1918.2,-1125.3],[-1929.5,-1121],[-1939.3,-1117.5],[-1950.5,-1111.9],[-1954,-1110.4]];
   mur([[-1881.5,-1146.5],...A],[[0,.55],[4.8,.95],[9,1.05],[72,1],[84,.7]],{jo:'#4b483f',ta:[.6,.27],cs:NOIR,e:.06});
   const W=chemin(A),N=13,hr=.36,sm=(s,e)=>(sol(...W.at(s,e))*2+sol(...W.at(Math.max(0,s-1.2),e))+sol(...W.at(Math.min(W.L,s+1.2),e)))/4,pied=s=>sm(s,1.4)+.95,E=(s,y)=>{for(let e=-.45;e>-4.4;e-=.1)if(sm(s,e)>=y)return e+.16;return null},P=[];
   const n=Math.floor(W.L/.5),ph=[];for(let i=0;i<=n;i++){const s=W.L*i/n,b=pied(s),l=[];for(let j=0;j<=N;j++){const e=E(s,b+j*hr);l.push(e===null?null:Math.min(e,j?l[j-1]??-.45:-.45))}for(let j=1;j<=N;j++)if(l[j-1]===null)l[j]=null;ph.push([s,b,l])}
   const terre=lin('#46492f');for(let i=0;i+2<=n;i+=2)for(let j=0;j<N;j++){const a=ph[i],b=ph[i+2],v=[a[2][j],b[2][j],b[2][j+1],a[2][j+1]];if(v.some(t=>t===null))continue;K.quad(W.V(a[0],a[1]+j*hr,v[0]),W.V(b[0],b[1]+j*hr,v[1]),W.V(b[0],b[1]+(j+1)*hr,v[2]),W.V(a[0],a[1]+(j+1)*hr,v[3]),11,sc(terre,.8+.4*rn()))}
   fin(()=>{for(let i=0;i<n;i++)for(let j=0;j<N;j++){if((i+j)%2||rn()<.07)continue;const a=ph[i],b=ph[i+1],x=a[2][j],y=b[2][j],t=a[2][j+1],r=b[2][j+1];if([x,y,t,r].some(q=>q===null))continue;const d=.16+.05*rn(),y0=a[1]+j*hr+.02,y1=b[1]+j*hr+.02,h=hr-.05,s0=a[0]+.02,s1=b[0]-.02,k=sc(lin(['#8f887b','#9b9486','#7d776b','#867a69'][rn()*4|0]),.8+.35*rn()),e=Math.max(x,t)+d,g=Math.max(y,r)+d,V=W.V;
     Q(V(s0,y0,e),V(s1,y1,g),V(s1,y1+h,g),V(s0,y0+h,e),CIMENT,k);Q(V(s0,y0+h,e),V(s1,y1+h,g),V(s1,y1+h,g-.07),V(s0,y0+h,e-.07),CIMENT,sc(k,1.12));Q(V(s0,y0,t-.02),V(s0,y0,e),V(s0,y0+h,e),V(s0,y0+h,t-.02),CIMENT,sc(k,.85));Q(V(s1,y1,g),V(s1,y1,r-.02),V(s1,y1+h,r-.02),V(s1,y1+h,g),CIMENT,sc(k,.85))}});
   // herbes qui débordent des blocs
   for(let i=3;i<n;i+=5){const j=(i*7)%N,q=ph[i];if(q[2][j]===null)continue;X.pots(W,q[0],.3,q[2][j]+.12,q[1]+j*hr+.2,[.34,.24,[.5,.62,.3]])}}},
 // ---------------------------------------- avenue et chemins bas : armoires, îlot, arbres pourpres, portillon
 wd_avenue(){graine(5745);
  // 57 : poste de béton adossé au talus et ses coffrets
  {const z=[-1312.5,-1316],G=rep([-1055.8,z[0]],[0,-1]),O=outils(K,G),L=3.5,g=u=>sol(-1055.3,z[0]-u),b=g(L),t=b+2.15,C='#b3a894';O.b(0,L,-1.5,0,b-.7,t,CIMENT,C);O.b(-.12,L+.24,-1.6,.18,t,t+.16,CIMENT,'#97907f');neige(rep_(G),()=>t+.16,-1.55,.12);
   for(const[u,w,h]of[[.18,.95,1.75],[1.35,.95,1.75]]){O.b(u,w,0,.03,b+.28,b+.28+h,METAL,'#a59c89');for(let i=0;i<6;i++)O.b(u+.12,w-.24,.03,.042,b+.5+i*.085,b+.54+i*.085,METAL,'#6d675a')}O.b(2.55,.7,0,.02,b+1.25,b+1.75,METAL,'#5f5a50');for(let i=0;i<5;i++)O.b(2.58,.64,.02,.04,b+1.28+i*.1,b+1.33+i*.1,METAL,'#9a927f');
   X.choc(G,[[0,-1.4],[0,0],[L,0],[L,-1.4]],b-.5,t);
   const cof=(u,w,h,c,p,k=0)=>{const y=g(u);O.b(u,w,k-.45,k,y-.4,y+h,CIMENT,c);O.b(u-.03,w+.06,k-.48,k+.04,y+h,y+h+.05,CIMENT,'#8f897b');O.b(u+.07,w-.14,k,k+.02,y+.2,y+h-.12,METAL,p)};
   cof(-1,.62,1,'#b9b0a0','#8b8c8a',-.35);cof(L+.35,1.1,1.3,'#cdc4ae','#c3b99f',.1);cof(L+1.6,.42,.9,'#cdc4ae','#c3b99f',.1);cof(-5.2,.4,.75,'#dcdad2','#cfcdc4',-.35);cof(L+4.9,.4,.75,'#dcdad2','#cfcdc4',.25)}
  // 45 : îlot vert du carrefour, bordure de béton blanc (étroit : la place laissée par les deux chaussées du jeu)
  {const p=[[-1143.4,-1323.9],[-1140,-1325.1],[-1135,-1325.75],[-1128.9,-1325.75],[-1127.9,-1325],[-1127.9,-1323],[-1128.9,-1322.3],[-1134,-1322.3],[-1140,-1322.6],[-1143.4,-1323.2]],q=[...p].reverse();
   for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],G=rep(a,d),O=outils(K,G),y=Math.max(sol(...a),sol(...b));O.b(-.02,l+.04,-.09,.09,y-.25,y+.3,CIMENT,sc(lin('#cfcbc0'),.95+.08*rn()))}
   const c=[[-1143.3,-1323.55],[-1140,-1323.85],[-1135,-1324.02],[-1129,-1324.02],[-1128,-1324]];for(let i=1;i<c.length;i++){const[a,b]=[c[i-1],c[i]],e=[.28,1.17,1.65,1.65,.98],P=(m,s,v)=>[m[0],sol(m[0],m[1]+s*v)+.27,m[1]+s*v];K.quad(P(a,1,e[i-1]),P(b,1,e[i]),P(b,-1,e[i]),P(a,-1,e[i-1]),11,lin('#6c6842'))}}
  // 41, 40 : le talus est de la roche nue, dessinée par xc_roches (va_xc.js)
  // 47, 64, 66 : arbres pourpres
  pourpre(-1343.5,-1309.2,6,1.9);pourpre(-1048.5,-950,8,2.3);pourpre(-1051.5,-947.5,7.4,2.1);pourpre(-1012.5,-909.5,9,2.8);
  // 59 : portillon à piquets sur son seuil, petit abri de planches à deux pans, boîte à toit de bardeaux, bordure de pierre
  {const p=[[-1175.9,-1135],[-1175.2,-1139.2]].reverse(),W=chemin(p),y=s=>Math.max(sol(...W.at(s)),sol(...W.at(s,.8)))+.3;const f={b:s=>sol(...W.at(s,.5))-.4,t:y};corps(W,f,.26,CIMENT,'#9a9384',.04);const o={h:1,l:.075,p:.15,c:'#b08a5c'};piquets(W,.05,W.L-.05,y,o);X.choc(W0,p,y(0)-.6,y(0)+1);
   const G=rep([-1174.75,-1134.85],[0,-1]),O=outils(K,G),g=sol(-1174.9,-1135.4)-.05,B='#a8794a',t=g+2.25;O.b(0,1.06,-.9,0,g,t,BOIS,B);fin(()=>{for(let i=0;i<14;i++)O.b(.01,1.04,0,.02,g+.05+i*.155,g+.19+i*.155,BOIS,O.va(B,.16))});for(const u of[0,.98])O.b(u,.08,0,.03,g,t,BOIS,'#8a6238');
   {const c=lin('#4c4742'),k0=-1.05,k1=.16,V=G.V,a=[-.14,t-.04],m=[.53,t+.38],b=[1.2,t-.04];Q(V(a[0],a[1],k1),V(m[0],m[1],k1),V(m[0],m[1],k0),V(a[0],a[1],k0),METAL,c);Q(V(m[0],m[1],k1),V(b[0],b[1],k1),V(b[0],b[1],k0),V(m[0],m[1],k0),METAL,c);Q(V(0,t,0),V(1.06,t,0),V(.53,t+.33,0),V(.53,t+.33,0),BOIS,lin(B));Q(V(1.06,t,-.9),V(0,t,-.9),V(.53,t+.33,-.9),V(.53,t+.33,-.9),BOIS,lin(B));Q(V(a[0],a[1]-.02,k0),V(m[0],m[1]-.02,k0),V(m[0],m[1]-.02,k1),V(a[0],a[1]-.02,k1),BOIS,sc(lin(B),.7));Q(V(m[0],m[1]-.02,k0),V(b[0],b[1]-.02,k0),V(b[0],b[1]-.02,k1),V(m[0],m[1]-.02,k1),BOIS,sc(lin(B),.7))}
   X.choc(G,[[0,-.9],[0,0],[1.06,0],[1.06,-.9]],g-.3,t);
   {const N=rep([-1175.5,-1132.9],[0,-1]),P=outils(K,N),h=sol(-1175.6,-1133.2);P.b(.22,.12,-.2,-.08,h-.4,h+1,BOIS,'#7a5a3c');P.b(0,.58,-.36,0,h+.95,h+1.35,BOIS,B);for(const[k0,k1,a,b]of[[-.44,-.18,h+1.33,h+1.52],[-.18,.08,h+1.52,h+1.33]])Q(N.V(-.06,b,k1),N.V(.64,b,k1),N.V(.64,a,k0),N.V(-.06,a,k0),BOIS,lin('#6a5a4a'))}
   mur([[-1178.5,-1148],[-1175.5,-1139.6]],.35,{jo:'#7f796c',ta:[.4,.17]})}},
 // ---------------------------------------- 1671 : planches horizontales lisses, joints fins
 wd_planches(){graine(16711);const C='#8d8b83';fin(()=>{const M=m(3),N=m(1),h=(M,k=-.12)=>u=>K.yR(...M.at(Math.max(.1,Math.min(M.L-.1,u)),k))-.25;
  joints(M,.2,M.L-.2,1668.0,h(M),.19,[[1.35,1671.3,.95,1.75],[3.2,1672.2,.42,.65],[3.8,1672.2,.42,.65],[4.75,1672.2,.42,.65],[5.5,1672.2,.42,.65],[7.1,1671.25,1.35,1.9]],C);
  joints(N,.2,N.L-.2,1667.7,h(N),.19,[[.3,1670.84,1.5,.9],[3.6,1670.84,1.8,.9],[8.6,1670.84,1.8,.9],[.9,1667.5,1.7,2.2],[3.5,1667.5,7,2.1]],C)})},
 // ---------------------------------------- 1662 : cadres de bois brun et linteaux de pierre des fenêtres
 wd_cadres(){graine(16622);const B='#5b3d2d',cadre=(M,O,u,y,w,h,lt)=>{const e=.075;for(const[a,c]of[[u-.01,e],[u+w-e+.01,e],[u+w/2-.035,.07]])O.b(a,c,.0,.05,y,y+h,BOIS,B);O.b(u,w,0,.05,y,y+e,BOIS,B);O.b(u,w,0,.05,y+h-e,y+h,BOIS,B);if(lt){const n=7,a0=u-.12,L=w+.24;for(let i=0;i<n;i++)O.b(a0+L*i/n+.008,L/n-.016,0,.045,y+h+.02,y+h+.24+.03*rn(),PIERRE,O.va('#a3967f',.25));O.b(u-.1,w+.2,0,.09,y-.1,y-.01,PIERRE,'#a89c86')}};
  fin(()=>{const M=m(7),O=outils(K,M),N=m(5),P=outils(K,N),S=m(6),T=outils(K,S);for(const y of[1678.4,1681.1])for(let i=0;i<7;i++)cadre(M,O,4.7+3.82*i,y,1.2,1,1);for(let i=0;i<5;i++)cadre(M,O,8.6+3.88*i,1683.8,.8,1.1);for(const u of[13.9,19.3])cadre(M,O,u,1686.4,.7,1.1);cadre(M,O,16.9,1686.25,1,1.9);
   for(const[u,w]of[[1.8,1.2],[3.3,1.2],[6.1,1.3],[7.8,1.3]])cadre(N,P,u,1678.15,w,1.05,1);cadre(N,P,3,1680.7,1.4,.95,1);for(const y of[1678.2,1681])cadre(S,T,1.3,y,.9,1.1,1)})},
 // ---------------------------------------- 1257 : bandes de bois brun entre les travées, devant les renfoncements
 wd_bandes(){graine(12571);const M=m(0),O=outils(K,M);for(const[u,w,y]of[[6.1,.6,1727.55],[12.1,.6,1727.55],[20.6,.5,1726.45],[26.46,.62,1726.45]]){const t=K.yR(...M.at(u+w/2,.05))-.3;O.b(u,w,.02,.46,y,t,BOIS,'#46302a');fin(()=>{const n=4;for(let i=0;i<n;i++)O.b(u+w*i/n+.008,w/n-.016,.46,.48,y+.02,t-.02,BOIS,O.va('#4a2f29',.2))})}},
 // ---------------------------------------- 2207 : stores blancs baissés, fenêtres du milieu
 wd_eden(){graine(22071);const M=m(9),O=outils(K,M),st=(u,w,y,h,k)=>{O.b(u-.06,w+.12,k-.02,k+.04,y-.06,y+h+.06,CREPI,'#d3d0c8');O.b(u,w,k+.04,k+.05,y,y+h,CREPI,'#e9e8e3');fin(()=>{for(let i=1;i*.14<h;i++)O.b(u,w,k+.05,k+.054,y+i*.14,y+i*.14+.012,METAL,'#b9b7b0')})};
  st(7.6,1.3,1672.2,1.4,.03);st(7.6,1.2,1674.9,1.3,.03);O.fen(7.6,1.2,1669.4,1,.09,'#e6e4de')},
 // ---------------------------------------- 1261 : entrée, mur blanc de blocs et jardinière ronde de pierre
 wd_brun(){graine(12611);const M=m(2),O=outils(K,M),y=u=>sol(...M.at(u,2)),C=[2.7,1.95],r=.75,g=Math.min(y(2),y(3.4)),n=14;
  O.b(3.55,2.3,1.35,1.6,y(4.6)-.4,y(4.6)+1.05,CREPI,'#dedad0');O.b(3.5,2.4,1.3,1.65,y(4.6)+1.05,y(4.6)+1.13,CIMENT,'#bdb7a9');neige(rep_(M,3.5,2.4),()=>y(4.6)+1.13,1.33,1.62);X.choc(M,[[3.5,1.5],[5.9,1.5]],g-.3,g+1.1);
  const P=(i,R,h)=>M.V(C[0]+R*Math.cos(i/n*6.2832),h,C[1]+R*Math.sin(i/n*6.2832)),t=g+.62;for(let i=0;i<n;i++){for(let j=0;j<4;j++){const a=g-.25+j*(t-g+.25)/4,b=a+(t-g+.25)/4-.015;Q(P(i+1-.06,r+.02*rn(),a),P(i,r+.02*rn(),a),P(i,r,b),P(i+1-.06,r,b),PIERRE,sc(lin(['#9a9080','#aca18e','#877e70'][rn()*3|0]),.85+.3*rn()))}Q(P(i+1,r+.03,t),P(i,r+.03,t),P(i,r-.18,t),P(i+1,r-.18,t),CIMENT,lin('#a59b89'));Q(P(i+1,r-.18,t-.04),P(i,r-.18,t-.04),P(0,0,t-.04),P(0,0,t-.04),CIMENT,lin('#4a3d30'))}
  X.pots(M,C[0]-.3,.6,C[1],t+.05,[.4,.28,[.8,1,.6]]);X.choc(M,[[C[0]-r,C[1]],[C[0],C[1]+r],[C[0]+r,C[1]]],g-.3,t)}
 }};
