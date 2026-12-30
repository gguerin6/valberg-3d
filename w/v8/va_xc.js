// Valberg, versant est (rue de l'atelier, voies 32 et 40) : façade à lames de bois, escalier du chalet brun, bancs de roche des talus, clôture à lisses.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect, le laser et la photo aérienne pour les places et les hauteurs. Boîte à outils de va_g.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const R={},H=0,dessine=(g,Y)=>{};
// pied du talus [x, z, largeur, hauteur], le haut du talus étant du côté de (dz, -dx)
const FER=[[-1216.9,-1506.2,2.0,1.6],[-1217.3,-1501.8,2.2,2.1],[-1214.6,-1497.4,2.2,2.7],[-1211.9,-1493.2,2.3,3.4],[-1209.6,-1488.7,3.3,4.0],[-1207.0,-1484.5,3.6,4.3],[-1204.2,-1480.4,3.9,4.6],[-1201.4,-1476.2,3.3,4.8],[-1199.6,-1471.9,3.3,4.7],[-1198.2,-1467.1,2.7,4.4],[-1195.5,-1462.7,2.8,4.6],[-1192.6,-1458.6,2.9,4.6],[-1189.0,-1455.0,2.3,4.5],[-1185.9,-1451.0,2.5,4.1],[-1182.4,-1447.4,2.8,3.8],[-1178.0,-1444.6,2.6,3.5],[-1173.7,-1441.9,2.6,3.2],[-1168.8,-1440.2,2.4,3.1],[-1163.9,-1438.9,2.2,2.9],[-1158.9,-1438.0,2.1,2.8],[-1153.7,-1438.0,2.3,2.7],[-1148.7,-1439.3,2.1,2.8],[-1143.9,-1441.4,2.5,2.9],[-1140.3,-1445.1,2.7,2.8],[-1138.0,-1450.0,3.1,2.9],[-1138.3,-1455.4,3.1,2.9],[-1139.5,-1460.4,3.7,3.4],[-1141.0,-1465.3,4.6,4.2],[-1143.0,-1470.0,5.0,4.6],[-1144.9,-1474.6,5.3,5.0],[-1146.7,-1479.2,5.8,5.5],[-1148.4,-1484.0,6.3,5.9],[-1150.4,-1488.5,6.5,6.1],[-1152.0,-1493.2,6.8,6.5],[-1153.2,-1498.0,7.7,6.9],[-1155.1,-1502.2,7.6,6.9],[-1156.2,-1506.8,8.0,7.0],[-1156.9,-1511.4,8.3,6.8],[-1157.7,-1515.9,7.9,6.3],[-1158.2,-1520.8,7.5,5.8],[-1158.1,-1525.4,5.7,4.7],[-1156.6,-1530.1,3.9,3.3],[-1155.8,-1531.6,3.6,2.9]],
 HAUT32=[[-1170.4,-1555.0,2.3,2.4],[-1172.5,-1558.7,2.5,2.3],[-1174.9,-1563.1,2.9,2.3],[-1177.8,-1567.2,2.9,2.2],[-1181.0,-1571.1,2.7,2.1],[-1184.1,-1575.1,2.6,2.2],[-1187.1,-1579.1,2.6,2.3],[-1190.1,-1583.1,2.9,2.3],[-1193.5,-1586.8,2.8,2.3],[-1197.0,-1590.4,2.9,2.4],[-1200.6,-1593.9,2.9,2.3],[-1204.4,-1597.3,2.9,2.3],[-1208.2,-1600.6,2.5,2.1],[-1211.8,-1604.0,2.6,2.0],[-1215.7,-1607.3,2.3,1.7],[-1219.1,-1609.7,2.0,1.5]],
 TAL40=[[-1268.6,-1712.3,2.0,1.2],[-1272.5,-1713.7,2.2,1.5],[-1277.3,-1715.0,2.4,1.8],[-1282.2,-1716.2,2.6,2.2],[-1286.3,-1716.8,3.2,2.4]];
export const maisons=(K,X,m)=>{const{fin,tube}=X,W0={at:(x,z)=>[x,z]},sol=(x,z)=>K.hAt(x,z);
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,6)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,6)}};
 const cloture=(p,o={},g=lisses)=>{const W=chemin(p),y=s=>K.hAt(...W.at(s));g(W,.05,W.L-.05,y,o);for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+(o.h??1.05))}return W};
 // banc de roche litée : une peau qui sort de l'herbe par plaques, en bancs et ressauts irréguliers, et replonge sous le terrain. t0 : part basse laissée à l'herbe ; o.f(s) : [teintes, relief, épaisseur des lits] ; o.c : part couverte
 const hz=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},br=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);return(hz(a,b)*(1-f)+hz(a+1,b)*f)*(1-g)+(hz(a,b+1)*(1-f)+hz(a+1,b+1)*f)*g};
 const banc=(T,o)=>{const W=chemin(T.map(p=>[p[0],p[1]])),J=(s,k)=>li(T.map((p,i)=>[W.S[i],p[k]]),s),t0=o.t0??0,U=coupes(W,.5),N=o.n,
   // pied et crête du talus tel qu'il est dans le jeu (la chaussée a pu le repousser), lissés le long du tracé
   PC=U.map(s=>{const h=d=>sol(...W.at(s,-d)),b=h(0);let a=-1,c=0;for(let d=0;d<15;d+=.25){const p=(h(d+.4)-h(d-.4))/.8;if(p>.42){if(a<0)a=Math.max(0,d-.2);c=d+.35}else if(a>=0&&d>c+1.2)break}return a<0?null:[a,Math.max(c,a+.5)]}),
   LI=U.map((_,i)=>{let a=0,b=0,n=0;for(let j=Math.max(0,i-4);j<=Math.min(U.length-1,i+4);j++)if(PC[j]){a+=PC[j][0];b+=PC[j][1];n++}return n?[a/n,b/n]:null}),
   G=U.map((s,a)=>{const l=[];for(let j=0;j<=N;j++){const t=t0+(1-t0)*j/N,sj=s+(j%2?.05:0)*(a<U.length-1?1:0),g=LI[a]?-(LI[a][0]+(LI[a][1]-LI[a][0])*t):-.1,y0=sol(...W.at(sj,g)),[,re,li_]=o.f(sj),
     pl=br(sj/3.4+o.g,t*2.2+o.g)*.65+br(sj/1.1,t*5+o.g)*.35,bd=Math.min(1,Math.min(t-t0,1-t)*5+.12)*Math.min(1,Math.min(s,W.L-s)/2.5),e=Math.max(0,Math.min(1,(pl-(1-o.c)+.12)*4))*bd,
     h=y0/li_+br(sj/5,o.g)*2.4+sj*.05,lt=Math.floor(h),fr=h-lt,sa=(.35+.65*hz(lt,o.g))*(fr<.75?1:.35),d=LI[a]&&e>.02?e*(.12+re*(.25+.95*sa*(.5+1.*br(sj/.9,lt*3.1))))-.04:-.35;
     l.push({p:W.V(sj,y0+d*.75,g+d*.7),e,lt})}return l});
  // ombrage doux : normales moyennées aux sommets, un reste de facette
  const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},di=(a,b)=>a.map((x,k)=>x-b[k]),I=U.length-1,
   NO=G.map((l,i)=>l.map((_,j)=>{const n=un(cr(di(G[Math.min(I,i+1)][j].p,G[Math.max(0,i-1)][j].p),di(G[i][Math.min(N,j+1)].p,G[i][Math.max(0,j-1)].p)));return n[1]<0?n.map(x=>-x):n})),
   CO=G.map((l,i)=>l.map((v,j)=>{const c=o.f(U[i])[0],A=lin(c[0]),B=lin(c[(v.lt%c.length+c.length)%c.length]);return sc(A.map((x,k)=>(x*.65+B[k]*.35)*[.98,1.13,1.22][k]),.6+.3*br(U[i]/3.5,j*.9)+.08*br(3,j*2.3))}));
  for(let i=1;i<=I;i++)for(let j=0;j<N;j++){const q=[G[i-1][j],G[i][j],G[i][j+1],G[i-1][j+1]];if(Math.max(...q.map(v=>v.e))<.03||!LI[i]||!LI[i-1])continue;const n=[NO[i-1][j],NO[i][j],NO[i][j+1],NO[i-1][j+1]],P=q.map(v=>v.p),f=un(cr(di(P[2],P[0]),di(P[3],P[1]))),g=f[1]<0?f.map(x=>-x):f;
   Q(...P,PIERRE,CO[i][j],P.map((v,k)=>[U[i-(k%3?0:1)],(v[1]+v[0]*.3)]),[[12,0],[12,0],[12,0],[12,0]],CO[i][j+1],n.map(v=>un(v.map((x,k)=>x*.62+g[k]*.38))))}};
 const BRUN=['#82786a','#948a79','#8b7a63','#746b5e','#a09683'],GRIS_=['#827f78','#94908a','#716e67','#9f9b92','#857c6e'];
 return{
 // talus nus au bord de la rue : fer à cheval autour du pré (calcaire gris et raide à l'ouest, roche litée brune à l'est) et haut du talus de la voie 32
 xc_roches(){graine(4127);banc(FER,{n:20,c:.68,g:3.7,f:s=>s<95?[GRIS_,.85,.75]:[BRUN,.85,.55]});banc(HAUT32,{t0:.36,n:8,c:.6,g:8.1,f:()=>[BRUN,.45,.3]});banc(TAL40,{t0:.06,n:5,c:.5,g:14.3,f:()=>[BRUN,.4,.28]})},
 // façade blanche à fentes verticales : lames de bois sombre, volets roulants bruns, deux colonnes de loggias, socle de pierre
 xc_lames(){graine(1273);const M0=m(3),dc=.52,M={...M0,L:M0.L-dc,at:(u,k)=>M0.at(u+dc,k),V:(u,y,k)=>M0.V(u+dc,y,k),b:(u,...q)=>M0.b(u+dc,...q)},O=outils(K,M),g0=1722.5,BL='#e6e4de',BO='#46282a',VR='#5b332f',LI='#e9e7e1',t=7.85,ep=.2,F=[[.95,.78],[4.85,.88],[6.3,.88],[8.25,.8],[12.45,.7]],BA=[[2.36,1.9],[9.75,1.9]],
   S=[...F.map(([u,w])=>[u,w,3.7]),...BA.map(([u,w])=>[u,w,2.85])].sort((a,b)=>a[0]-b[0]);
  // peau blanche en avant, percée de fentes
  let u=-dc;for(const[a,w,h]of S){O.b(u,a-u,0,ep,g0+2.15,g0+t,CREPI,BL);O.b(a,w,0,ep,g0+2.15,g0+h,CREPI,BL);u=a+w}O.b(u,M.L-u,0,ep,g0+2.15,g0+t,CREPI,BL);
  O.b(-dc,.9+dc,0,ep,g0-.4,g0+2.15,CREPI,BL);O.b(3.46,.12,0,ep,g0-.4,g0+2.15,CREPI,BL);O.b(.9,2.56,0,ep,g0+2.06,g0+2.15,CREPI,BL);
  // socle de pierre et pile blanche à sa gauche
  O.b(3.58,M.L-3.58,0,ep+.05,g0-.4,g0+2.1,PIERRE,'#9a8c77');O.b(3.56,.66,ep,ep+.32,g0-.4,g0+1.95,PIERRE,'#9a8c77');O.b(3.52,.74,ep,ep+.36,g0+1.95,g0+2.72,CREPI,BL);X.neige(M,3.52,.74,ep,ep+.36,g0+2.73);
  // bardage du haut, lames verticales
  fin(()=>{for(let v=-dc;v<M.L-.02;v+=.13){const w=Math.min(.126,M.L-v),y=K.yR(...M.at(v+w/2,-.1))-.12;if(y>g0+t)O.b(v,w,.01,ep+.03,g0+t,y,BOIS,O.va(BO))}
   for(const[a,w]of F){O.ais(a,w,g0+4.77,1.63,.08,BO,.11);O.b(a,w,.02,.07,g0+3.76,g0+4.72,METAL,VR);for(let y=g0+3.86;y<g0+4.7;y+=.1)O.b(a,w,.07,.075,y,y+.012,METAL,sc(lin(VR),.6));for(const y of[3.7,4.72,6.4])O.b(a-.03,w+.06,.02,ep+.05,g0+y,g0+y+.05,CREPI,LI);
     if(a<8){O.b(a,w,.02,.07,g0+6.45,g0+t,METAL,VR);for(let y=g0+6.55;y<g0+t;y+=.1)O.b(a,w,.07,.075,y,y+.012,METAL,sc(lin(VR),.6))}else O.b(a,w,.02,.09,g0+7.42,g0+t,BOIS,BO)}
   for(const[a,w]of BA){O.b(a,w,.02,.06,g0+2.9,g0+5.03,METAL,VR);for(let y=g0+3;y<g0+5;y+=.1)O.b(a,w,.06,.065,y,y+.012,METAL,sc(lin(VR),.6));O.ais(a,w,g0+5.03,.6,ep+.02,BO,.11);O.b(a-.02,w+.04,.06,ep+.05,g0+5.63,g0+5.7,BOIS,'#8a4e34');O.b(a-.04,w+.08,.02,ep+.05,g0+2.8,g0+2.87,CREPI,LI);
     for(const y of[2.95,5.72]){O.b(a,w,ep-.03,ep+.03,g0+y+.93,g0+y+1,BOIS,BO);O.b(a,w,ep-.02,ep+.02,g0+y+.02,g0+y+.08,BOIS,BO);const n=Math.round(w/.13);for(let i=0;i<n;i++)O.b(a+w*(i+.12)/n,w/n*.76,ep-.012,ep+.012,g0+y+.08,g0+y+.93,BOIS,O.va(BO))}}
   // porte de garage : planches brunes, cinq lames pâles
   O.ais(.93,2.5,g0+.03,2.02,.06,'#3e2522',.125);for(const v of[2.05,2.28,2.51,2.75,2.98])O.b(v,.1,.06,.072,g0+.12,g0+1.95,BOIS,'#8b8a80');O.b(1.63,.03,.06,.11,g0+.85,g0+1.05,METAL,'#b9bbba');
   // boîtes aux lettres
   O.b(.1,.62,ep,ep+.2,g0+.95,g0+1.55,METAL,'#3b3d40');for(let i=0;i<4;i++)O.b(.15+(i%2)*.27,.24,ep+.2,ep+.21,g0+1.28-(i>>1)*.27,g0+1.48-(i>>1)*.27,METAL,'#cfccbd')});},
 // immeuble crème : abouts de poutres blancs sous l'avant-toit de la façade ouest
 xc_creme(){const M=m(3),O=outils(K,M);for(const u of[.02,3.75,7.4,11.05,M.L-.3]){const y=K.yR(...M.at(u+.14,.4))-.3;O.b(u,.28,0,.72,y-.36,y,CREPI,'#d6cfc1')}},
 // chalet brun : escalier de bois et balcon en avant du pignon, volume blanc dessous, clôture à lisses au bord de la rue
 xc_escalier(){graine(1264);const M=m(0),O=outils(K,M),g0=1720.5,BO='#5e2c22',FO='#4a2620',u0=3.2,u1=7.6,u2=12.4,k0=.02,k1=1.12,h=2.95,n=16;
  O.b(u1,u2-u1,k0,k1-.06,g0-.5,g0+h-.14,CREPI,'#dcd7cb');O.b(u1-.05,u2-u1+.12,k0,k1+.04,g0+h-.14,g0+h,BOIS,FO);X.pas(M,u1,u2-u1,k0,k1,g0+h);
  for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n,w=(u1-u0)/n,y=g0+h*(i+1)/n;O.b(a-.02,w+.05,k0,k1,y-.05,y,BOIS,O.va(BO));X.pas(M,a,w,k0,k1,y)}
  X.neige(M,u1,u2-u1,k0+.1,k1,g0+h+.01);
  fin(()=>{const Y=u=>g0+h*Math.min(1,(u-u0)/(u1-u0));
   for(let u=u0+.35;u<u1;u+=.14){const y=Y(u)-.1;if(y>g0+.05)O.b(u,.134,k1-.1,k1-.07,g0-.3,y,BOIS,O.va('#7a3b28'))}
   for(const k of[k1-.03]){Q(M.V(u0,g0-.1,k+.04),M.V(u1,g0+h-.3,k+.04),M.V(u1,g0+h,k+.04),M.V(u0,g0+.2,k+.04),BOIS,lin('#8a5a48'))}
   const mc=(p,r)=>tube(p.map(([u,y,k])=>M.V(u,y,k)),r,FO,0,6);
   mc([[u0,Y(u0)+1.05,k1],[u1,g0+h+1,k1]],.045);mc([[u0,Y(u0)+.25,k1],[u1,g0+h+.12,k1]],.03);O.b(u0-.06,.1,k1-.05,k1+.05,g0-.3,g0+1.15,BOIS,FO);
   for(let u=u0+.14;u<u1;u+=.15)O.b(u,.08,k1-.015,k1+.015,Y(u)+.2,Y(u)+1.02,BOIS,O.va(BO));
   for(const u of[u1,9.2,10.8,u2-.1])O.b(u,.1,k1-.05,k1+.05,g0+h,g0+h+1.05,BOIS,FO);O.b(u1,u2-u1,k1-.04,k1+.04,g0+h+.95,g0+h+1.03,BOIS,FO);O.b(u1,u2-u1,k1-.03,k1+.03,g0+h+.08,g0+h+.14,BOIS,FO);
   for(let u=u1+.12;u<u2-.1;u+=.14)O.b(u,.1,k1-.012,k1+.012,g0+h+.14,g0+h+.95,BOIS,O.va(BO));
   O.b(u2-.06,.06,k0,k1,g0+h+.95,g0+h+1.03,BOIS,FO);for(let k=k0+.06;k<k1-.1;k+=.14)O.b(u2-.04,.024,k,k+.1,g0+h+.08,g0+h+.95,BOIS,O.va(BO))});
  X.choc(M,[[u1,k1],[u2,k1]],g0,g0+h+1);X.choc(M,[[u0,k1],[u1,k1]],g0,g0+h+1);
  const L_={hs:[.42,.85],c:'#8b7358',p:2.1,r:.055,po:.95};cloture([[-1373,-1678],[-1370.5,-1682.5],[-1365.6,-1691],[-1377.8,-1699]],L_);cloture([[-1383.8,-1702.6],[-1386,-1705],[-1390.5,-1708.8],[-1396.5,-1713.6]],L_)},
 }};
