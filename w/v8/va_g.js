// Valberg, abords de la rue Saint-Jean : murs, blocs, clôtures et palissades qui ne longent pas la chaussée (le reste est dans bords.txt, feuillus.js et parvis.js).
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les hauteurs. À appeler une fois par groupe, depuis placebeuil.js.
// Chaque tracé va de gauche à droite pour qui regarde le mur ; le devant est du côté de o = (-dz, dx). Hauteurs au-dessus du sol pris 1,6 m devant.
import{outil}from'./immeuble.js';const{Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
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
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(h.y??a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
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
 return{
 // ---------------------------------------- du 2226 au 2120, côté montagne
 vg_ouest(){graine(1901);
  // 2212 : muret de pierre qui meurt vers l'est, clôture à deux lisses dessus
  {const p=[[-1692.5,-1669.8],[-1682,-1668.2],[-1669,-1665.2]],[W,f]=mur(p,[[0,.3],[6,.75],[13,.95],[18,.9],[W_(p),.35]],{bar:1,e:.022,ta:[.4,.22],jo:'#9f988a',cs:['#a39c8f','#8f897d','#b0a998','#7f7a70']});lisses(W,.3,W.L-.3,s=>f.t(s)-.02,{e:-.2,c:'#766a5a',r:.066,hs:[.4,.84],po:.98})}
  // 2226 : mur gris sous la haie de lauriers
  mur([[-1657.2,-1671.5],[-1657,-1666.4],[-1643.8,-1664.2],[-1643.4,-1666.4]],1.45,{ta:[.4,.2],cs:['#8c8b87','#9b9a95','#7b7a77','#a6a49d'],co:'#a5a29a'});
  // 2120 : murs bas à enduit crème, clôture sombre
  {const[W,f]=enduit([[-1778.5,-1745],[-1781.5,-1740],[-1778,-1735],[-1770.3,-1727.8]],[[0,.55],[5.8,1.15],[12,1.1],[22.5,1.0]],'#dccba2');lisses(W,.2,W.L-.2,s=>f.t(s)-.02,{e:-.12,c:'#4a3a2f',hs:[.35,.7],po:.8})}
  enduit([[-1764.9,-1720.3],[-1754,-1712.2]],{y:1682.72},'#cdbd9a');enduit([[-1754.2,-1712.6],[-1746.5,-1727]],[[0,1.2],[4,.8],[16,.6]],'#d6c8a6');
  // palissade de planches entre la haie et la résidence (photo H24.1)
  {const p=[[-1753.95,-1712.35],[-1751.35,-1710.75]],W=chemin(p),n=22,c=lin('#7d6a58');for(let i=0;i<n;i++){const a=W.L*i/n+.004,b=W.L*(i+1)/n-.004,t=1683.18+(rn()-.5)*.08,e=.014*rn(),y=1681.0,k=sc(c,.78+.44*rn());Q(W.V(a,y,e),W.V(b,y,e),W.V(b,t,e),W.V(a,t,e),BOIS,k);Q(W.V(b,y,e-.03),W.V(a,y,e-.03),W.V(a,t,e-.03),W.V(b,t,e-.03),BOIS,k);Q(W.V(a,t,e),W.V(b,t,e),W.V(b,t,e-.03),W.V(a,t,e-.03),BOIS,k)}X.choc(W0,p,1681,1683.2)}
  // de l'autre côté du chemin : blocs en V, clôture sur le talus
  {const[W,f]=blocs([[-1795,-1759],[-1785,-1746],[-1776.5,-1757.5]],[[0,1.2],[16.4,1.55],[30.7,1.2]]);lisses(W,.4,15.6,s=>Math.max(f.t(s),K.hAt(...W.at(s,-1.3)))-.05,{e:-1.3,c:'#8a7560'})}
  // 1655 et 2124 : clôtures à deux lisses, portillon à piquets
  cloture([[-1715.4,-1681],[-1710.3,-1678.2],[-1702.7,-1675.5]],{c:'#86705a'});
  cloture([[-1730.6,-1694.4],[-1726.8,-1688.9]],{c:'#86705a'});cloture([[-1726.7,-1688.7],[-1726.1,-1687.8]],{h:.95,c:'#86705a'},piquets)},
 // ---------------------------------------- lacet et côté est
 vg_lacet(){graine(1249);
  mur([[-1804.4,-2079.7],[-1801.4,-2076.7],[-1798,-2073.2],[-1794.4,-2069.9]],[[0,.8],[4,1.05],[10,1.1],[14,1.25]],{ta:[.52,.36],e:.03,cs:['#9b9284','#8b8374','#a79d8d','#7f786b'],jo:'#8b8478'});
  // belvédère du lacet : lisses basses au bord de l'enrobé, palissade derrière
  cloture([[-1842.5,-2140.3],[-1848.5,-2142.6],[-1856,-2143.2]],{h:.6,hs:[.45],po:.55,c:'#8a7560'});
  cloture([[-1843,-2141.6],[-1848.6,-2143.8],[-1856.4,-2144.4]],{h:1.1,c:'#7a6a5b'},piquets)},
 // ---------------------------------------- centre : clôture du parking de la chapelle, îlot planté devant le 2207
 vg_centre(){graine(689);cloture([[-1475.2,-1449.9],[-1462.4,-1446.9],[-1452,-1443.2],[-1445.2,-1440.3],[-1440.7,-1439.9]],{c:'#7a6b5a',hs:[.42,.82],po:.95});
  const z=[[-1349.5,-1316.5],[-1345,-1317.2],[-1342.6,-1314.8],[-1341.3,-1311],[-1341.2,-1308.3],[-1338.2,-1304.7],[-1332,-1299.8],[-1326.6,-1294.4],[-1320.3,-1289],[-1316.4,-1285.2],[-1315.9,-1282.4],[-1318.4,-1280.2],[-1322,-1280],[-1325.7,-1281.6],[-1332,-1288.8],[-1340,-1299],[-1347.5,-1309.8]];
  gazon(z,.34);cloture([...z,z[0]],{c:'#84745f',hs:[.09,.54],po:.64,p:2.2,r:.075,h:.6})},
 // ---------------------------------------- 1220 : mur de pierre et talus planté devant les balcons
 vg_1220(){/* mur de moellons et plantes : sf_1220, dans va_sf.js */},
 // ---------------------------------------- blocs de part et d'autre du garage du 684 (les murs suivants, vers l'est, sont dans va_e.js)
 vg_est(){graine(781);
  mur([[-1720.1,-1963.7],[-1719.95,-1961.9],[-1719.75,-1960.1]],[[0,.6],[1.6,1.25],[3.4,2]],{ta:[.66,.48],e:.08,cs:['#6f685d','#7d7568','#625c52','#857b6a'],jo:'#3f3930'});}
 }};
const W_=p=>p.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-p[i][0],q[1]-p[i][1]),0);
