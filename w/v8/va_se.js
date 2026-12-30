// Valberg, secteur E (avenue Saint-Bernard) : îlot et mur du parking au carrefour de la montée, garage du chalet au toit vert.
// D'après les photos de rue de 2026 (IGN ; regard seulement) pour l'aspect, recalées sur le laser pour les places ; altitudes de la chaussée du jeu.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={se_loc:[0,0,150,108]};
export const H=108;
// panneau lu sur la porte du garage (photo de rue de 2026), sans coordonnées
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.fillStyle='#dcdad2';g.fillRect(0,Y,150,108);g.strokeStyle=g.fillStyle='#74808c';g.lineWidth=5;g.beginPath();g.arc(32,Y+20,9,0,7);g.stroke();g.fillRect(41,Y+17,60,6);g.fillRect(84,Y+22,5,8);g.fillRect(93,Y+22,5,7);g.textAlign='center';g.textBaseline='alphabetic';g.font='600 19px Arial,sans-serif';g.fillText('Location chalet',75,Y+55,140);g.fillText('Week-end /',75,Y+77,140);g.fillText('Semaine',75,Y+99,140);g.restore()};
const MOE=['#8b857a','#989184','#77726a','#a19a8c','#6c675f'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
// bornes : côté pharmacie (BN), côté rue du Dôme (BS), places lues sur les photos de rue
const BN=[[-1692.6,-1494.8],[-1689.9,-1494.1],[-1687.9,-1493.9],[-1685.8,-1493.2],[-1684,-1492.6]],BS=[[-1688.2,-1480.9],[-1689.9,-1480.1],[-1691.6,-1479.5]];
export const maisons=(K,X,m)=>{const{fin}=X,W0={at:(x,z)=>[x,z]};
 // chemin le long d'une ligne brisée : V(s, altitude, avancée vers le devant)
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 // boîte orientée posée en mètres : centre, angle, étendue
 const bo=(x,z,a,u0,u1,w0,w1,y0,y1,l,c)=>{const C=Math.cos(a),S_=Math.sin(a),p=(u,w,y)=>[x+u*C-w*S_,y,z+u*S_+w*C],k=lin(c);Q(p(u0,w1,y0),p(u1,w1,y0),p(u1,w1,y1),p(u0,w1,y1),l,k);Q(p(u1,w0,y0),p(u0,w0,y0),p(u0,w0,y1),p(u1,w0,y1),l,sc(k,.9));Q(p(u1,w1,y0),p(u1,w0,y0),p(u1,w0,y1),p(u1,w1,y1),l,sc(k,.95));Q(p(u0,w0,y0),p(u0,w1,y0),p(u0,w1,y1),p(u0,w0,y1),l,sc(k,.95));Q(p(u0,w1,y1),p(u1,w1,y1),p(u1,w0,y1),p(u0,w0,y1),l,sc(k,1.08))};
 // gros bloc arrondi : icosaèdre cabossé sans ses faces du dessous
 const bloc=(c,r,a,co='#8d877b')=>{const t=1.618,q=sc(lin(co),.9+.2*rn()),V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(v=>{const f=r*.5*(.86+.26*rn()),x=v[0]*f*1.3,z=v[2]*f;return[c[0]+x*Math.cos(a)-z*Math.sin(a),c[1]+v[1]*f*.8,c[2]+x*Math.sin(a)+z*Math.cos(a)]});for(const[i,j,l]of[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]])Q(V[i],V[j],V[l],V[l],PIERRE,sc(q,.92+.14*rn()))};
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
return{
 // ------------------------------------------------ carrefour de la montée vers la chapelle
 se_carrefour(){graine(7001);
  // îlot d'herbe sèche dans sa bordure de béton blanc : [x, z, altitude de la chaussée], pointe ouest, bord sud, bord nord
  {const P=[[-1144.4,-1322.4,1690.74],[-1142.5,-1321.5,1690.83],[-1138,-1321.2,1691.08],[-1133,-1321.2,1691.45],[-1130.4,-1321.6,1691.62],[-1127.5,-1323.5,1691.86],[-1124.5,-1325.7,1692.05],[-1121.7,-1327.8,1692.14],[-1121.4,-1328.8,1692.15],[-1122.6,-1329.6,1692.1],[-1126,-1329.9,1691.9],[-1130,-1329.6,1691.68],[-1134.5,-1328.6,1691.43],[-1139,-1327,1691.16],[-1142.6,-1324.7,1690.92]],n=P.length,h=.13,C='#d6d3c9',
    I=P.map((p,i)=>{const a=P[(i+n-1)%n],b=P[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[p[0]+(b[1]-a[1])/l*.17,p[1]-(b[0]-a[0])/l*.17,p[2]]}),v=(p,y)=>[p[0],p[2]+y,p[1]];
   for(let i=0;i<n;i++){const j=(i+1)%n,k=sc(lin(C),.93+.12*rn());Q(v(P[i],-.12),v(P[j],-.12),v(P[j],h),v(P[i],h),CIMENT,sc(k,.92));Q(v(P[i],h),v(P[j],h),v(I[j],h),v(I[i],h),CIMENT,k);K.quad(v(P[i],h+.09),v(P[j],h+.09),v(I[j],h+.09),v(I[i],h+.09),5,[.13,.125,.12])}
   const c=[-1132.6,1691.45+h+.06,-1325.4],g=lin('#766f5e'),w=y=>[c[0],c[1]+y,c[2]];for(let i=0;i<n;i+=2){const a=I[i],b=I[(i+1)%n],d=I[i+2>n?0:(i+2)%n];K.quad(c,v(a,h-.02),v(b,h-.02),v(d,h-.02),17,[.10,.12,.0045]);K.quad(w(.1),v(a,h+.08),v(b,h+.08),v(d,h+.08),5,[.13,.125,.12])}
   // regards de fonte au bord de l'herbe
   for(const[x,z]of[[-1133.7,-1326.5],[-1132.3,-1326]])K.quad([x-.35,1691.63,z+.35],[x+.35,1691.65,z+.35],[x+.35,1691.65,z-.35],[x-.35,1691.63,z-.35],4,lin('#5e5a54'))}
  // mur de moellons derrière le parking, sous la montée : [x, z, altitude du haut, largeur de la bande d'herbe]
  {const P=[[-1106.5,-1322.6,1692.75,.42],[-1101,-1320.4,1692.95,.42],[-1095,-1317.3,1693.1,.65],[-1088,-1313.6,1693.05,2.3],[-1081,-1309.5,1692.9,4.8],[-1075,-1305.2,1692.75,4.8],[-1069.8,-1300.9,1692.45,4.8]],W=chemin(P),T=s=>li(P.map((p,i)=>[W.S[i],p[2]]),s),F=s=>li(P.map((p,i)=>[W.S[i],p[3]]),s),B=s=>K.hAt(...W.at(s,.9))-.35,L=W.L,N=Math.round(L/1.3),jo=lin('#8a8377'),
    q=(a,b,c,d,z=1)=>Q(a,b,c,d,CIMENT,sc(jo,z*(.94+.12*rn())));
   for(let i=0;i<N;i++){const a=L*i/N,b=L*(i+1)/N;q(W.V(a,B(a)),W.V(b,B(b)),W.V(b,T(b)),W.V(a,T(a)));q(W.V(a,T(a)),W.V(b,T(b)),W.V(b,T(b),-.4),W.V(a,T(a),-.4));K.quad(W.V(a,T(a)+.07,.03),W.V(b,T(b)+.07,.03),W.V(b,T(b)+.07,-.42),W.V(a,T(a)+.07,-.42),5,[.13,.125,.12]);
    // herbe qui remonte jusqu'au talus
    const e=(s,t)=>-.36-(F(s)-.36)*t,y=(s,t)=>Math.max(T(s)-.02+.24*(F(s)-.36)*t,K.hAt(...W.at(s,e(s,t)))+.03);for(let j=0;j<3;j++)K.quad(W.V(a,y(a,j/3),e(a,j/3)),W.V(b,y(b,j/3),e(b,j/3)),W.V(b,y(b,(j+1)/3),e(b,(j+1)/3)),W.V(a,y(a,(j+1)/3),e(a,(j+1)/3)),11,lin('#5f683a'))}
   q(W.V(0,B(0),-.4),W.V(0,B(0)),W.V(0,T(0)),W.V(0,T(0),-.4));q(W.V(L,B(L)),W.V(L,B(L),-.4),W.V(L,T(L),-.4),W.V(L,T(L)));
   fin(()=>{const h=.3,w=.62;for(let j=0;j<5;j++){let s=-(j%2)*w*.4;while(s<L-.05){let l=w*(.6+.85*rn());if(L-s-l<w*.35)l=L-s;const a=Math.max(0,s)+.014,b=Math.min(L,s+l)-.014;s+=l;const Y=(u,r)=>Math.max(B(u)+.2,T(u)-.02-(r)*h+.03*Math.sin(u*2.3+r*1.7)*(r?1:0)),y0=Y(a,j+1)+.012,y1=Y(b,j+1)+.012,y2=Y(b,j)-.012,y3=Y(a,j)-.012;if(b-a<.08||y2-y1<.07||y3-y0<.07)continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
     pierre(W,[[a+r(),y0],[b-r(),y1],[b,y1+r()],[b-r(),y2],[a+r(),y3],[a,y3-r()]],.05*(.7+.6*rn()),sc(lin(MOE[rn()*MOE.length|0]),.82+.36*rn()))}}});
   for(let i=1;i<P.length;i++)X.choc(W0,[P[i-1],P[i]].map(p=>[p[0],p[1]]),B(W.S[i])-.2,Math.max(P[i-1][2],P[i][2]))}},
 // ------------------------------------------------ 2659 : garage de pierre sous la terrasse du chalet au toit vert
 se_garage(){graine(2659);const M=m(2),O=outils(K,M),{b}=O,L=M.L,g=1683.56,N='#46302a',BL='#d9d6ce',Z='#c9c7c1';
  // entre deux piles de pierre : porte de planches, bandeau de fenêtres, panneau sombre, dans des cadres blancs
  b(.6,L-1.2,0,.03,g-.4,g+2.36,CREPI,'#8d867a');
  for(const u of[.72,1.86,4.36,5.02])if(u<L-.5)b(u,.07,.02,.08,g,g+2.2,BOIS,BL);b(.72,L-1.4,.02,.08,g+2.14,g+2.22,BOIS,BL);b(1.93,2.43,.02,.08,g+1.02,g+1.1,BOIS,BL);
  b(.79,1.07,.02,.05,g,g+2.14,BOIS,N);b(4.43,Math.min(.59,L-5),.02,.05,g,g+2.14,BOIS,N);fin(()=>{for(let i=1;i<6;i++)b(.79+1.07*i/6-.006,.012,.05,.056,g+.05,g+2.1,BOIS,'#2c1e1a')});
  b(1.15,.28,.05,.064,g+1.64,g+1.94,METAL,'#e2e0d8');b(.82,1.01,.05,.06,g+.64,g+1.36,METAL,'#dcdad2');X.ensV(M.V(.82,g+.64,.066),M.V(1.83,g+.64,.066),M.V(1.83,g+1.36,.066),M.V(.82,g+1.36,.066),['se_loc']);
  O.fen(1.94,2.41,g+1.11,1.02,.1,BL,{v:2,sd:.25});
  // escalier de pierre brute à droite du garage
  for(let i=0;i<13;i++){const y=g+.08+.185*(i+1),k=.1-.33*i;b(L+.14+.06*rn(),.95,k-.45,k,Math.min(y-.5,K.hAt(...M.at(L+.6,k-.2))-.2),y,PIERRE,O.va('#857f74',.28));X.neige(M,L+.18,.86,k-.33,k-.02,y)}
  // casquette de zinc, puis bord gaufré de la terrasse
  b(-.15,L+.3,0,.6,g+2.38,g+2.5,METAL,Z);const y=[g+2.5,g+2.84],c=lin('#bfbdb6');for(let i=0;i<12;i++){const a=-.15+(L+.3)*i/12,e=(L+.3)/12;Q(M.V(a,y[0],.58),M.V(a+e/2,y[0],.62),M.V(a+e/2,y[1],.2),M.V(a,y[1],.16),METAL,c);Q(M.V(a+e/2,y[0],.62),M.V(a+e,y[0],.58),M.V(a+e,y[1],.16),M.V(a+e/2,y[1],.2),METAL,sc(c,.9))}
  X.neige(M,-.1,L+.2,.05,.5,g+2.84)},
 // ------------------------------------------------ terrasse de La Résidence : mobilier d'été, lampadaire à deux globes, totem (photo 39e34d)
 se_residence(){graine(5280);const M=m(0),O=outils(K,M),{b}=O,T=1672.58;
  {const u=11.9,k=6.25,g='#8d9194',p=(a,y)=>M.V(u+a,y,k);X.tube([p(0,T),p(0,T+2.75)],.045,g);X.tube([p(0,T+2.5),p(.2,T+2.42),p(.36,T+2.55),p(.4,T+2.78)],.022,g);X.tube([p(0,T+2.5),p(-.2,T+2.42),p(-.36,T+2.55),p(-.4,T+2.78)],.022,g);
   for(const a of[-.4,.4])for(let j=0;j<6;j++)for(let i=0;i<10;i++){const q=(i,j)=>{const f=j/6*Math.PI,t=i/10*6.28319,r=.19*Math.sin(f);return M.V(u+a+Math.cos(t)*r,T+2.95+.19*Math.cos(f),k+Math.sin(t)*r)};Q(q(i,j),q(i,j+1),q(i+1,j+1),q(i+1,j),METAL,lin('#e6e2d2'))}}
  b(16.85,.2,6.17,6.27,T,T+2.5,METAL,'#77797b');
  X.ete(()=>{for(const[u,k,a]of[[10.6,5.4,.1],[12.9,5.5,-.1],[15,5.3,.15],[11.8,3.4,.2],[14.2,3.3,0],[3,5.3,.1],[5.4,5.2,0]]){const c=M.at(u,k),r=u>9;bo(c[0],c[1],a,-.36,.36,-.36,.36,T+.71,T+.75,METAL,r?'#2b2c2e':'#8a6a48');bo(c[0],c[1],a,-.04,.04,-.04,.04,T,T+.71,METAL,'#2b2c2e');X.choc(W0,[[c[0]-.36,c[1]],[c[0]+.36,c[1]]],T,T+.75);
   for(let i=0;i<4;i++){const e=a+i*Math.PI/2+.2*(rn()-.5),d=.68+.1*rn(),x=c[0]+Math.sin(e)*d,z=c[1]-Math.cos(e)*d,G=r?'#c8421f':'#7d5a3a';bo(x,z,e,-.2,.2,-.2,.2,T+.42,T+.46,METAL,G);bo(x,z,e,-.2,.2,-.22,-.19,T+.46,T+.86,METAL,G);fin(()=>{for(const p of[-.2,.17])for(const q of[-.2,.17])bo(x,z,e,p,p+.03,q,q+.03,T,T+.42,METAL,G)})}}})},
 // ------------------------------------------------ toit-terrasse sous l'avenue, face au 1067 : édicule de béton au nu de la façade (laser : 3 m de côté, haut à 1684,85) et ses deux gaines (photo 721b46)
 se_edicule(){const x=-1359,z=-1378.7,a=Math.atan2(-.57,-.82),C=Math.cos(a),S_=Math.sin(a),P=(u,w,y)=>[x+u*C-w*S_,y,z+u*S_+w*C],e=(...q)=>bo(x,z,a,...q);
  e(-1.35,1.35,-1.4,1.7,1681.6,1684.72,CREPI,'#c4beb1');e(-1.43,1.43,-1.48,1.78,1684.72,1684.86,CIMENT,'#8f8a80');K.quad(P(-1.38,1.73,1684.92),P(1.38,1.73,1684.92),P(1.38,-1.43,1684.92),P(-1.38,-1.43,1684.92),5,[.13,.125,.12]);e(-.45,.1,.5,1,1684.86,1685.2,METAL,'#4a4b4b');
  // deux gaines : du sol au toit entre deux fenêtres, puis vers l'édicule le long du bord, sur deux appuis
  for(const[u,w]of[[6.3,1.12],[5.88,1.52]]){const q=P(u,2.02,0);X.tube([[q[0],K.hAt(q[0],q[2])-.1,q[2]],P(u,2.02,1682.7),P(u-.06,1.9,1682.98),P(u-.25,w+.12,1683.1),P(u-.6,w,1683.12),P(2.2,w,1683.12)],.17,'#a3a7a6',0,10)}
  e(1.7,2.3,.9,1.72,1682.5,1683.36,METAL,'#8d9290');for(const u of[3,4.3])e(u,u+.07,1,1.62,1682.45,1682.97,METAL,'#6f7371')},
 // ------------------------------------------------ paroi de béton projeté derrière le 2068 et le 1067 (pied et crête lus sur le laser, aspect sur la photo 721b46)
 se_paroi(){graine(6870);const P=[[-1350,-1432.5,-1438],[-1344,-1428.3,-1434],[-1338,-1424.5,-1430],[-1332,-1421,-1426.2],[-1326,-1415,-1420.2],[-1320,-1410.8,-1415.8],[-1314,-1406.8,-1411.8],[-1308,-1402.6,-1407.8],[-1302,-1398.6,-1403.6],[-1296,-1394.3,-1399.8]],n=32,m=6,C=lin('#696863'),z=(x,k)=>li(P.map(p=>[p[0],p[k]]),x),
   G=Array.from({length:n+1},(_,i)=>{const x=-1350+54*i/n,a=z(x,1)+.4,b=z(x,2)-.2;return Array.from({length:m+1},(_,j)=>{const t=j/m,w=a+(b-a)*t;let y=0,q=0;for(let a=-2;a<=2;a++)for(let e=-1;e<=1;e++){y+=K.hAt(x+a*1.7*.82,w+a*1.7*.57+e*.9);q++}return[x-.28,Math.max(y/q+.16,K.hAt(x,w)+.07),w+.42]})}),k=Array.from({length:n},(_,i)=>1+.035*Math.sin(i*1.7)+.03*Math.sin(i*.61+2));
  const nr=(i,j)=>{const a=G[Math.max(0,i-1)][j],b=G[Math.min(n,i+1)][j],c=G[i][Math.max(0,j-1)],d=G[i][Math.min(m,j+1)],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]],q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...q)||1;return q.map(e=>e/l)},NN=G.map((r,i)=>r.map((_,j)=>nr(i,j)));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)Q(G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1],CIMENT,sc(C,k[i]*(1.02-.012*j)),undefined,undefined,undefined,[NN[i][j],NN[i+1][j],NN[i+1][j+1],NN[i][j+1]]);
  // pelouse entre le 2068 et la tour du 1067, tenue par un rang de gros blocs (photo 721b46, vue aérienne)
  {const A=[[-1345,-1398.8],[-1345.3,-1403.9],[-1342.6,-1406.6],[-1338.6,-1411.3]],B=[[-1341.6,-1396.4],[-1338.8,-1400.4],[-1335.4,-1405.1],[-1332.3,-1409.3]],N=12,M=6,f=(P,t)=>{const s=t*3,i=Math.min(2,s|0),u=s-i;return[P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u]},g=(i,j)=>{const a=f(A,i/N),b=f(B,i/N),t=j/M,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;return[x,K.hAt(x,z)+.3,z]};
   for(let i=0;i<N;i++)for(let j=0;j<M;j++)K.quad(g(i,j),g(i,j+1),g(i+1,j+1),g(i+1,j),11,lin('#56663a'));
   for(let r=0;r<2;r++)for(let i=0;i<5-r;i++){const t=(i+.4+r*.5)/4.6,x=-1344.5+2.75*t,z=-1398.2+1.95*t,y=K.hAt(x,z)+.22+r*.5;bloc([x+r*.12,y,z-r*.2],.42+.12*rn(),.62*rn()+.4)}
   X.choc(W0,[[-1344.7,-1398.1],[-1341.7,-1396.1]],1680.8,1682.7)}
  // têtes d'ancrage
  fin(()=>{for(let i=1;i<n;i++)for(const j of i%2?[1,3]:[2,4]){const p=G[i][j],q=G[i][j+1],d=[-.57*.07,.03,.82*.07],u=[.82*.13,0,.57*.13],y=[(q[0]-p[0])*.06,(q[1]-p[1])*.06,(q[2]-p[2])*.06],v=(s,t)=>[p[0]+d[0]+u[0]*s+y[0]*t,p[1]+d[1]+y[1]*t,p[2]+d[2]+u[2]*s+y[2]*t];Q(v(-1,-1),v(1,-1),v(1,1),v(-1,1),METAL,lin('#c9c7c0'))}})},
 // ------------------------------------------------ pointe pavée devant la brasserie, entre l'avenue et la rue du Dôme
 se_triangle(){graine(5570);const g=(x,z)=>1672.39+.033*(x+1687)+.068*(z+1484.1);
  // bornes de bois sombre à bague claire : [x, z, sol]
  const borne=(x,z,y)=>{const n=8,h=.86,r=.085,k=sc(lin('#4c332a'),.85+.3*rn()),c=lin('#8f8272'),p=(i,Y,q=r)=>[x+Math.sin(i/n*6.28319)*q,Y,z+Math.cos(i/n*6.28319)*q];for(let i=0;i<n;i++){Q(p(i,y-.2),p(i+1,y-.2),p(i+1,y+h-.05),p(i,y+h-.05),BOIS,sc(k,.88+.24*rn()));Q(p(i,y+h-.05),p(i+1,y+h-.05),p(i+1,y+h,r*.5),p(i,y+h,r*.5),BOIS,sc(k,1.15));Q(p(i,y+h,r*.5),p(i+1,y+h,r*.5),[x,y+h+.01,z],[x,y+h+.01,z],BOIS,sc(k,1.2));Q(p(i,y+h-.17,r+.004),p(i+1,y+h-.17,r+.004),p(i+1,y+h-.13,r+.004),p(i,y+h-.13,r+.004),METAL,c)}X.choc(W0,[[x-.09,z],[x+.09,z]],y-.2,y+h)};
  for(const[x,z]of BN)borne(x,z,K.hAt(x,z)+.26);for(const[x,z]of BS)borne(x,z,g(x,z));
  // clôture de lames brunes de la terrasse, bac de bois clair devant
  {const W=chemin([[-1697.3,-1484.4],[-1693,-1483.5]]),L=W.L,y=s=>g(...W.at(s)),f=(a,b,e,y0,y1,c)=>{Q(W.V(a,y(a)+y0,e),W.V(b,y(b)+y0,e),W.V(b,y(b)+y1,e),W.V(a,y(a)+y1,e),BOIS,c);Q(W.V(b,y(b)+y0,e-.05),W.V(a,y(a)+y0,e-.05),W.V(a,y(a)+y1,e-.05),W.V(b,y(b)+y1,e-.05),BOIS,c);Q(W.V(a,y(a)+y1,e),W.V(b,y(b)+y1,e),W.V(b,y(b)+y1,e-.05),W.V(a,y(a)+y1,e-.05),BOIS,c)},v=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
   for(let i=0;i<=3;i++){const s=(L-.1)*i/3;f(s,s+.1,.02,-.15,1.05,v('#3f2a22'))}f(0,L,0,.93,1,v('#8a6a4a',.1));f(0,L,-.01,.12,.2,v('#4a3127',.1));const n=Math.round(L/.17);for(let i=0;i<n;i++){const a=L*(i+.12)/n,b=L*(i+.8)/n;f(a,b,.03,.06,.95,v('#4f342a',.3))}X.choc(W0,[[-1697.3,-1484.4],[-1693,-1483.5]],1671.6,1673.3);
   const s0=1.5,s1=2.7;{const c=v('#a9743f');Q(W.V(s1,y(s1)-.03,-.52),W.V(s0,y(s0)-.03,-.52),W.V(s0,y(s0)+.6,-.52),W.V(s1,y(s1)+.6,-.52),BOIS,c)}Q(W.V(s0,y(s0)-.03,-.52),W.V(s0,y(s0)-.03,-.07),W.V(s0,y(s0)+.6,-.07),W.V(s0,y(s0)+.6,-.52),BOIS,v('#96653a'));Q(W.V(s1,y(s1)-.03,-.07),W.V(s1,y(s1)-.03,-.52),W.V(s1,y(s1)+.6,-.52),W.V(s1,y(s1)+.6,-.07),BOIS,v('#96653a'));Q(W.V(s0,y(s0)+.58,-.07),W.V(s1,y(s1)+.58,-.07),W.V(s1,y(s1)+.58,-.52),W.V(s0,y(s0)+.58,-.52),BOIS,lin('#3a2f26'))}
  // tables et fauteuils de treillis gris, l'été
  X.ete(()=>{const G='#8b8d8c';
   for(const[x,z,a]of[[-1692.2,-1481.9,.3],[-1694.4,-1481.3,.1],[-1696.2,-1482.4,.5],[-1696,-1480,.2]]){const y=g(x,z);bo(x,z,a,-.35,.35,-.35,.35,y+.71,y+.75,METAL,'#6f5c4a');bo(x,z,a,-.04,.04,-.04,.04,y,y+.71,METAL,'#4a4a49');bo(x,z,a,-.22,.22,-.22,.22,y,y+.03,METAL,'#4a4a49');X.choc(W0,[[x-.35,z],[x+.35,z]],y-.2,y+.75);
    for(let i=0;i<4;i++){const b=a+i*Math.PI/2+.25*(rn()-.5),d=.72+.12*rn(),cx=x+Math.sin(b)*d,cz=z-Math.cos(b)*d,t=g(cx,cz);bo(cx,cz,b,-.24,.24,-.22,.24,t+.42,t+.45,METAL,G);bo(cx,cz,b,-.24,.24,-.25,-.22,t+.45,t+.86,METAL,G);fin(()=>{for(const u of[-.24,.22]){bo(cx,cz,b,u,u+.02,-.24,-.22,t,t+.42,METAL,G);bo(cx,cz,b,u,u+.02,.22,.24,t,t+.64,METAL,G);bo(cx,cz,b,u,u+.02,-.24,.24,t+.63,t+.65,METAL,G)}})}}})}}};
