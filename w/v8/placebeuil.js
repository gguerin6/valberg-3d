// Beuil, 2 place des Combattants en AFN et ses deux voisines : détail propre à ces trois maisons, mesuré sur Street View
// (nov. 2024 et visite de juin 2024 ; regard seulement) et au laser. Appelé par chalet.js pour les maisons qui portent mb=.
// m(i) : repère du côté i ; u depuis la gauche vu de dehors, y altitude, k avancée vers la rue.
import*as T from'three';
export const PAS=[]; // marches praticables, reprises par rues.js
const PL=0,ST=1,HP=2,ME=4,SN=5,SH=6,PT=9,SOM=[.13,.125,.12];
const NOIR='#24211f',ZINC='#8d8f8e',BOIS='#5a2a20',CIM='#8f8a82',BRUN='#4a2c20';
// une planche pour toutes les enseignes : relevées telles quelles
let PLA=null;const SG=[];
const R_={pin:[0,0,1024,150],pin2:[0,150,768,120],cad:[768,150,256,60],sou:[768,210,256,60],proxi:[0,270,512,320],kodak:[512,270,150,320],afn:[662,270,362,200],fl:[0,590,1024,434]};
const planche=()=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),t=(s,x,y,f,k,w)=>{g.font=f;g.fillStyle=k;g.fillText(s,x,y,w)};g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#e2bb1e';g.fillRect(0,0,1024,150);g.fillStyle='#c39a12';for(let i=0;i<34;i++)g.fillRect(i*30.6,0,1.5,150);
 t('LA POMME DE PIN',520,72,'900 84px Georgia,serif','#1e1a12',560);t('Parfumerie',120,48,'italic 700 34px Georgia,serif','#2a2414');t('Cadeaux',120,92,'italic 700 34px Georgia,serif','#2a2414');t('Photos',925,48,'italic 700 34px Georgia,serif','#2a2414');t('Souvenirs',925,92,'italic 700 34px Georgia,serif','#2a2414');
 g.fillStyle='#e8e4d6';g.fillRect(0,136,1024,14);
 g.fillStyle='#3a2a22';g.fillRect(0,150,768,120);t('LA POMME DE PIN',384,214,'900 88px Georgia,serif','#e9e6df',700);
 g.fillStyle='#d9a01c';g.fillRect(768,150,256,120);t('CADEAUX',896,181,'900 46px Arial,sans-serif','#b5281c',236);t('SOUVENIRS',896,241,'900 46px Arial,sans-serif','#b5281c',240);
 g.fillStyle='#4a2a26';g.fillRect(0,270,512,320);g.fillStyle='#7a1f3c';g.fillRect(16,286,480,104);g.fillStyle='#8fbf2c';g.fillRect(16,390,480,184);g.fillStyle='#f4f2ee';g.fillRect(150,300,212,74);t('Proxi',256,338,'900 66px Arial,sans-serif','#7a1f3c',196);
 t('Épicerie',256,418,'700 30px Arial,sans-serif','#20301a');t('Fromages et produits de pays',256,456,'700 30px Arial,sans-serif','#20301a',440);t('Charcuterie artisanale',256,494,'700 30px Arial,sans-serif','#20301a',440);g.fillStyle='#20301a';g.fillRect(150,534,170,12);g.beginPath();g.moveTo(320,518);g.lineTo(368,540);g.lineTo(320,562);g.fill();
 g.fillStyle='#e9e4d8';g.fillRect(512,270,150,320);g.fillStyle='#d9a21c';g.fillRect(520,278,134,304);t('Kodak',587,540,'900 44px Arial,sans-serif','#a8261c',122);g.fillStyle='#b5281c';g.fillRect(536,300,20,190);g.beginPath();g.moveTo(556,395);g.lineTo(640,300);g.lineTo(640,490);g.fill();
 g.fillStyle='#6e2430';g.fillRect(662,270,362,200);g.strokeStyle='#d8c9c0';g.lineWidth=5;g.strokeRect(672,280,342,180);t('Place des',843,316,'700 30px Georgia,serif','#e8ddd4');t('Combattants',843,358,'700 38px Georgia,serif','#e8ddd4');t('en Afrique du Nord',843,402,'700 30px Georgia,serif','#e8ddd4',320);t('1952 – 1962',843,438,'700 24px Georgia,serif','#e8ddd4');
 ['←  Mairie','←  P  Parking','←  Tables de Pique-Nique','←  Salle des Fêtes','←  Point de Vue','←  Jeux d’Enfants','Toilettes Publiques  →','Églises  →'].forEach((s,i)=>{const y=590+i*54;g.fillStyle='#4c2a20';g.fillRect(0,y,1024,50);g.textAlign=i<6?'left':'right';t(s,i<6?40:984,y+27,'700 38px Arial,sans-serif','#f0ece4',940)});
 const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};
export function enseignes(G){if(!SG.length)return;const P=[],N=[],U=[];for(const[a,b,c,d,r]of SG){const q=R_[r[0]].slice(),n=r[1];if(n!=null){q[1]+=n*54;q[3]=50}const u0=q[0]/1024,u1=(q[0]+q[2])/1024,v0=1-(q[1]+q[3])/1024,v1=1-q[1]/1024,A=new T.Vector3(...a),n3=new T.Vector3(...b).sub(A).cross(new T.Vector3(...d).sub(A)).normalize();for(const[p,u,v]of[[a,u0,v0],[b,u1,v0],[c,u1,v1],[a,u0,v0],[c,u1,v1],[d,u0,v1]]){P.push(...p);N.push(n3.x,n3.y,n3.z);U.push(u,v)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));PLA=planche();const m=new T.Mesh(g,new T.MeshLambertMaterial({map:PLA}));m.receiveShadow=true;G.add(m);SG.length=0}
export function detail(b,K){const{quad,box,box0,hex,sc,dtx}=K,H=hex;
 const m=i=>{const f=K.cote(i),D=[-f.d[0],-f.d[1]],at=(u,k=0)=>f.at(f.L-u,k),V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:f.L,o:f.o,D,at,V,
   // plan vu de face, boîte (u,largeur,avancée de k0 à k1,y0,y1), boîte à deux altitudes (gauche, droite)
   r:(u,w,y0,y1,k,l,c)=>quad(V(u+w,y0,k),V(u,y0,k),V(u,y1,k),V(u+w,y1,k),l,typeof c==='string'?H(c):c),
   b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>{const kc=typeof c==='string'?H(c):c;(Math.min(w,k1-k0,y1-y0)<.3?box:box0)(at(u+w,k0),f.d,f.o,w,k1-k0,g0??y0,g1??y1,l,kc,y0,y1)},
   ens:(u,w,y0,y1,k,n)=>SG.push([V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),n])}};
 const fin=f=>{dtx(1);f();dtx(0)},c_=k=>typeof k==='string'?H(k):k;
 // tuyau : suite de points, rayon ; ouv : demi-rond ouvert vers le haut (gouttière)
 const tube=(p,r,k,ouv,n=8)=>fin(()=>{const kc=c_(k);const F=p.map((a,i)=>{const q=p[Math.max(0,i-1)],s=p[Math.min(p.length-1,i+1)],t=new T.Vector3(s[0]-q[0],s[1]-q[1],s[2]-q[2]).normalize(),x=new T.Vector3(0,1,0).cross(t);if(x.lengthSq()<1e-4)x.set(1,0,0);x.normalize();const y=new T.Vector3().crossVectors(t,x);return{a,x,y}});const an=j=>ouv?Math.PI+Math.PI*j/n:2*Math.PI*j/n,q=(f,j,R=r)=>{const A=an(j),c=Math.cos(A)*R,s=Math.sin(A)*R;return[f.a[0]+f.x.x*c+f.y.x*s,f.a[1]+f.x.y*c+f.y.y*s,f.a[2]+f.x.z*c+f.y.z*s]};
  for(let i=1;i<F.length;i++)for(let j=0;j<n;j++){const l=.78+.3*Math.abs(Math.cos(an(j+.5)-.9));quad(q(F[i-1],j),q(F[i],j),q(F[i],j+1),q(F[i-1],j+1),PT,sc(kc,l));if(ouv)quad(q(F[i],j,r*.9),q(F[i-1],j,r*.9),q(F[i-1],j+1,r*.9),q(F[i],j+1,r*.9),PT,sc(kc,.55))}});
 // tôle ondulée entre deux bords (a→b en bas, d→c en haut)
 const onde=(a,b,c,d,k,pas=.1,amp=.016)=>fin(()=>{const kc=c_(k),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(L/pas)*4,m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t],h=j=>Math.sin(j*Math.PI/2)*amp;for(let j=0;j<n;j++){const A=m(a,b,j/n),B=m(a,b,(j+1)/n),C=m(d,c,(j+1)/n),E=m(d,c,j/n);A[1]+=h(j);E[1]+=h(j);B[1]+=h(j+1);C[1]+=h(j+1);quad(A,B,C,E,PT,sc(kc,[1.18,.92,.74,1.0][j%4]*(.94+.12*K.rn())))}});
 // volute de fer forgé
 const vol=(M,u,y,r,k,s,kc)=>{let p=null;for(let j=0;j<=11;j++){const t=j/11,a=t*Math.PI*2.6,R=r*(1-t*.78),q=[u+s*Math.sin(a)*R,y-Math.cos(a)*R];if(p){const w=.011;quad(M.V(p[0]-w,p[1]-w,k),M.V(q[0]-w,q[1]-w,k),M.V(q[0]+w,q[1]+w,k),M.V(p[0]+w,p[1]+w,k),PT,kc)}p=q}};
 const grille=(M,u,w,y0,y1,nv=7)=>{M.r(u,w,y0,y1,.012,PT,[.018,.02,.022]);fin(()=>{for(let j=0;j<=nv;j++)M.b(u+w*j/nv-.008,.016,.02,.036,y0,y1,PT,'#2c3334')});for(const[a,c]of[[y0,y0+.05],[y1-.05,y1],[y1-.17,y1-.14]])M.b(u-.02,w+.04,.02,.05,a,c,PT,'#2c3334')};
 const neige=(M,u,w,k0,k1,y,e=.09)=>M.b(u,w,k0,k1,y-.01,y+e,SN,SOM);
 const pas=(M,u,w,k0,k1,y)=>{const c=M.at(u+w/2,(k0+k1)/2);PAS.push({x:c[0],z:c[1],dx:M.D[0],dz:M.D[1],l:w/2,w:(k1-k0)/2,y})};
 // ferrures d'un volet fermé
 const pent=(M,u,w,y0,y1,k='#1e1a18')=>fin(()=>{for(const f of[.14,.84])for(const s of[-.06,w-.12])M.b(u+s,.18,.03,.045,y0+(y1-y0)*f-.02,y0+(y1-y0)*f+.02,PT,k)});
 const G={
 afn(){// la maison de la place : face sur la place (côté 1), face sur le boulevard (côté 3)
  const M=m(1),L=M.L,s0=1462.45,yp=1463.42;
  // crépi : encadrement de ciment autour de la porte, seuil, appui de fenêtres
  const pf=2.8,pw=.88,pb=1463.37,ph=2.02;M.b(pf-.34,.34,0,.025,s0-.3,pb+ph+.36,PT,CIM);M.b(pf+pw,.27,0,.025,s0-.3,pb+ph+.36,PT,CIM);M.b(pf,pw,0,.025,pb+ph,pb+ph+.36,PT,CIM);M.b(pf-.2,pw+.42,0,.2,pb-.17,pb,PT,'#9d968b');
  M.b(pf+.02,pw-.04,-.13,-.075,pb+.01,pb+ph-.02,HP,'#4d2519');for(const[a,w,y0,y1]of[[.13,.62,.98,1.88],[.13,.29,.2,.8],[.46,.29,.2,.8]]){const q=(da,y0,y1,w)=>M.b(pf+da,w,-.075,-.058,pb+y0,pb+y1,HP,'#5a2c1d');fin(()=>{q(a,y0,y0+.035,w);q(a,y1-.035,y1,w);q(a,y0,y1,.035);q(a+w-.035,y0,y1,.035);M.b(pf+a+.07,w-.14,-.075,-.064,pb+y0+.07,pb+y1-.07,HP,'#532819')})}M.b(pf+.06,pw-.12,-.075,-.045,pb+.84,pb+.9,HP,'#5a2c1d');fin(()=>M.b(pf+pw-.1,.035,-.075,-.03,pb+.95,pb+1.1,PT,'#8a7a55'));
  M.b(pf+pw/2-.06,.12,.02,.035,pb+ph+.2,pb+ph+.29,PT,'#6d4a3c');
  for(const[u,w,y]of[[.98,.83,1464.09],[1.88,.66,1465.99],[4.98,.5,1464.21]])M.b(u-.05,w+.1,0,.07,y-.07,y,PT,'#cbbd98');
  pent(M,.98,.83,1464.09,1465.41);fin(()=>{for(const y of[1464.34,1464.76])M.b(5.18,.36,.035,.06,y,y+.035,PT,'#b8ad9a')});
  // grosse trace du crépi autour du ciment
  // trappe de tôle du soupirail de gauche
  M.b(.4,1.12,.01,.035,1462.62,1463.4,ME,'#8d9190');fin(()=>{for(const[u,y]of[[.44,1463.38],[1.42,1463.38],[.44,1462.72],[1.42,1462.72]])M.b(u,.05,.03,.055,y-.05,y+.03,PT,NOIR)});
  grille(M,4.42,1.05,1462.42,1463.22);
  // boîte aux lettres
  M.b(4.2,.27,.02,.14,1464.02,1464.38,PT,'#7c1d22');M.b(4.19,.29,.02,.16,1464.36,1464.43,PT,'#8a2227');fin(()=>M.b(4.32,.1,.14,.146,1464.28,1464.3,PT,'#e2ddd2'));
  // escalier : palier de pierre, marches vers la gauche
  const zt=1463.2;M.b(2.52,1.32,0,1.12,s0-.8,zt-.09,ST,'#8a7a66');M.b(2.48,1.4,0,1.18,zt-.09,zt,PT,'#a08c72');neige(M,2.52,1.32,.02,1.12,zt,.07);pas(M,2.48,1.4,0,1.18,zt);
  [[2.16,zt-.2],[1.82,zt-.4],[1.48,zt-.58]].forEach(([u,y],j)=>{M.b(u,.36,.05,1.1-j*.04,s0-.8,y-.05,ST,'#84745f');M.b(u-.02,.38,.03,1.13-j*.04,y-.06,y,PT,'#978570');neige(M,u,.34,.05,1.08,y,.06);pas(M,u,.38,0,1.13,y)});
  M.b(3.9,.72,0,.85,s0-.7,s0+.16,PT,'#9c8f7b');pas(M,3.9,.72,0,.85,s0+.16);M.b(4.62,1.7,0,.72,s0-.7,s0+.03,PT,'#a29883',s0-.7,s0+.03);M.b(0,1.5,0,.7,s0-.6,s0+.06,PT,'#a29883');
  // toit : tôles ondulées rouges posées en deux rangs, faîtage, gouttière de zinc et sa descente de biais
  const Y=(u,k)=>{const c=M.at(u,-k);return K.yR(c[0],c[1])},P=(u,k,e)=>{const c=M.at(u,-k);return[c[0],K.yR(c[0],c[1])+e,c[1]]};
  onde(P(L-.02,-.34,.03),P(.02,-.34,.03),P(.02,1.5,.03),P(L-.02,1.5,.03),'#56312f');onde(P(L-.75,1.2,.075),P(.5,1.2,.075),P(.5,3.3,.055),P(L-.75,3.3,.055),'#5d3432');onde(P(L-.4,3.0,.095),P(1.2,3.0,.095),P(1.2,4.5,.06),P(L-.4,4.5,.06),'#593230');
  tube([.02,.25,.5,.75,1].map(f=>{const u=-.05+(L+.15)*f;return M.V(u,Y(.5+(L-1)*f,-.3)-.09-.07*f,.42)}),.075,ZINC,1);
  {const y=Y(L-.4,-.3)-.18;tube([M.V(L-.12,y,.42),M.V(L-.1,y-.22,.42),M.V(L+.02,y-.36,.44),M.V(L+.78,y-.86,.42),M.V(L+.86,y-.98,.2),M.V(L+.86,y-1.4,.06),M.V(L+.86,1462.6,.06)],.05,ZINC)}
  // bavette de tôle grise entre le toit rouge et celui de la voisine
  {const a=P(L-.02,-.3,.05),c=P(L-.02,2.9,.06),e=[a[0],a[1]+.75,a[2]];quad(a,c,[c[0],c[1]+.05,c[2]],e,ME,H('#9aa0a2'))}
  // grand tuyau de zinc à l'angle de la mairie annexe
  tube([M.V(.02,1467.0,.12),M.V(.02,1462.5,.12)],.06,'#6f7270');fin(()=>{for(const y of[1463.3,1464.6,1466])M.b(-.06,.16,.03,.19,y,y+.05,PT,'#55585a')});
  // plaque de rue sur le mur de la maison voisine
  {const D=[.768,.641],O=[.641,-.768],P=(s,y,k=0)=>[3216.19+D[0]*s-O[0]*(.31-k),y,-1379.09+D[1]*s-O[1]*(.31-k)];SG.push([P(1.15,1465.05),P(.53,1465.05),P(.53,1465.4),P(1.15,1465.4),['afn']])}
  // face sur le boulevard : deux balcons de bois, porte de cave, meurtrière, descente blanche
  const B=m(3),W='#7a4a34';for(const[u0,l,y]of[[.55,3.9,1463.92],[.15,3.7,1466.42]]){const D=.98;B.b(u0,l,0,D,y-.1,y,HP,sc(H(W),.8));for(const u of[u0+.25,u0+l/2,u0+l-.35]){B.b(u,.14,0,D-.08,y-.27,y-.1,HP,sc(H(W),.7));fin(()=>B.b(u+.02,.1,0,.42,y-.42,y-.27,HP,sc(H(W),.62)))}
   const g=(q,w,k0,k1)=>{B.b(q,w,k0,k1,y+.9,y+.97,HP,W);B.b(q,w,k0,k1,y+.1,y+.16,HP,W)};g(u0,l,D-.07,D);for(const u of[u0,u0+l-.07]){g(u,.07,0,D);fin(()=>{for(let k=.15;k<D-.1;k+=.15)B.b(u+.01,.045,k,k+.035,y+.14,y+.92,HP,sc(H(W),.95))});B.b(u-.01,.09,D-.08,D+.01,y-.12,y+1.02,HP,W)}
   K.rang(Math.ceil((l-.16)/.14),j=>{const A=[B.at(u0+.12+j*.14,D-.055),[-B.D[0],-B.D[1]],B.o,.05,.03,y+.14,y+.92,HP,sc(H(W),.9+.2*K.rn())];box(...A);return A});neige(B,u0+.05,l-.1,.04,D-.1,y,.08)}
  B.b(1.82,1.15,0,.03,1456.6,1458.78,PT,'#8d857b');B.r(1.92,.95,1456.75,1458.62,.036,SH,'#6d3a2e');B.b(1.78,1.23,0,.06,1458.62,1458.76,HP,'#6b5a48');B.r(2.85,.14,1459.6,1460.12,.012,PT,[.02,.02,.02]);B.b(2.82,.2,0,.05,1459.55,1459.6,PT,'#a39c90');B.r(4.3,.34,1461.9,1462.36,.012,PT,[.03,.03,.035]);
  tube([B.V(B.L-.25,1467.5,.55),B.V(B.L-.25,1467.2,.3),B.V(B.L-.25,1466.8,.07),B.V(B.L-.25,1456.9,.07)],.05,'#d8d4ca');tube([B.V(-.1,K.yR(...B.at(.3,.7))-.08,.86),B.V(B.L,K.yR(...B.at(B.L-.4,.7))-.12,.86)],.075,'#6b5a50',1)},
 voisine(){// maison au balcon : pilier de cheminée à gauche, balcon de bois rouge sombre, quatre marches
  const M=m(1),L=M.L,s0=1462.3,cr='#c6baa0';
  M.b(0,.72,0,.3,s0-1,1463.34,PT,'#8a8078');M.b(0,.72,0,.3,1463.34,1467.95,PL,cr);fin(()=>M.b(.12,.36,.3,.312,1462.42,1462.62,PT,'#4a2a20'));
  // cheminée enduite, cerclée de fer, couverte d'une dalle
  const C=(a,c,y0,y1,l,k)=>M.b(a,c-a,-.62,.02,y0,y1,l,k);C(.06,.68,1467.6,1471.45,PL,'#b8a78c');C(.03,.71,1468.3,1469.0,ME,'#8f979c');fin(()=>{for(const y of[1469.95,1471.0])M.b(.04,.66,-.64,.04,y,y+.045,PT,'#c9c7c0')});for(const u of[.06,.56])M.b(u,.12,-.62,.02,1471.45,1471.72,PL,'#b8a78c');C(.02,.72,1471.72,1471.8,PT,'#7d766b');neige(M,.03,.68,-.62,.02,1471.8,.12);
  // antenne râteau et parabole sur leur mât
  tube([M.V(-.06,1468.9,-.2),M.V(-.06,1472.5,-.2)],.018,'#4e4f50');fin(()=>{M.b(-.075,.03,-.75,.35,1472.3,1472.33,PT,'#77787a');for(let j=0;j<9;j++)M.b(-.32,.52,-.72+j*.12,-.705+j*.12,1472.31,1472.32,PT,'#8a8b8d')});
  const par=(M,u,y,k,r,kc)=>fin(()=>{const n=16,c=[u,y,k],q=(a,R,e)=>M.V(u+Math.cos(a)*R,y+Math.sin(a)*R*.98,k+.12+e-Math.sin(a)*R*.3);for(let j=0;j<n;j++){const a=j/n*6.283,e=(j+1)/n*6.283;quad(q(e,r,0),q(a,r,0),q(a,r*.55,-.07),q(e,r*.55,-.07),PT,H(kc));quad(q(e,r*.55,-.07),q(a,r*.55,-.07),q(a,.001,-.1),q(e,.001,-.1),PT,sc(H(kc),.94))}M.b(u-.012,.024,k+.05,k+.55,y-r*.75,y-r*.7,PT,'#6a6b6c');M.b(u-.04,.08,k+.5,k+.6,y-r*.75,y-r*.6,PT,'#3a3b3c')});
  par(M,-.05,1471.4,.05,.36,'#a9acad');tube([M.V(.95,1466.0,.86),M.V(.95,1468.05,.86)],.018,'#6d6e70');par(M,.95,1467.6,.95,.33,'#8d9092');
  // balcon
  const y=1465.86,D=1.0,W='#4a2a22',u0=.72,l=L-.78;M.b(u0,l,0,D,y-.09,y,HP,sc(H(W),.8));for(let j=0;j<4;j++){const u=u0+.25+j*(l-.6)/3;M.b(u,.17,0,D-.1,y-.29,y-.09,HP,sc(H(W),.7))}
  for(const[a,c]of[[.92,1.0],[.1,.16]]){M.b(u0,l,D-.07,D,y+a,y+c,HP,W);for(const u of[u0,u0+l-.07])M.b(u,.07,0,D,y+a,y+c,HP,W)}for(const u of[u0-.01,u0+l*.5,u0+l-.08])M.b(u,.09,D-.08,D+.01,y-.14,y+1.04,HP,W);
  K.rang(Math.ceil((l-.16)/.17),j=>{const A=[M.at(u0+.12+j*.17,D-.055),[-M.D[0],-M.D[1]],M.o,.055,.035,y+.14,y+.94,HP,sc(H(W),.9+.2*K.rn())];box(...A);return A});fin(()=>{for(const u of[u0,u0+l-.06])for(let k=.15;k<D-.1;k+=.17)M.b(u,.05,k,k+.035,y+.14,y+.94,HP,W)});neige(M,u0+.05,l-.1,.04,D-.1,y,.08);
  // porte de planches, bas doublé de blanc, soupirail grillagé, numéro
  M.b(1.02,.97,.0,.05,1462.98,1463.37,PT,'#d9d6cf');fin(()=>{M.b(1.5,.012,.05,.056,1462.98,1463.37,PT,'#77736c');for(const u of[1.0,1.86])M.b(u,.14,.05,.07,1463.12,1463.15,PT,'#b9b5ac');M.b(1.42,.11,.01,.025,1464.98,1465.08,PT,'#5a4438')});pent(M,1.06,.89,1463.4,1464.8);pent(M,2.61,.79,1464.3,1465.3);M.b(2.55,.12,.0,.012,1464.3,1464.5,PT,'#d8d2c4');
  grille(M,2.38,1.25,1462.24,1463.12);M.b(2.3,1.4,0,.06,1463.12,1463.17,PT,'#7a726a');
  [[1462.96,.34],[1462.76,.66],[1462.56,.98],[1462.36,1.3]].forEach(([y,k],j)=>{M.b(.84-j*.03,1.44+j*.07,j?k-.34:0,k,s0-.8,y,PT,j%2?'#8d867c':'#958e83');neige(M,.86,1.4,Math.max(0,k-.32),k-.02,y,.05);pas(M,.84,1.5,k-.34,k,y)});
  tube([M.V(L-.05,1467.5,.75),M.V(L-.05,1467.2,.4),M.V(L-.05,1466.9,.07),M.V(L-.05,1463.4,.07)],.05,'#d9d6cd');tube([M.V(L-.05,1463.4,.07),M.V(L-.05,1462.3,.07),M.V(L-.05,1462.12,.22)],.058,'#5c4438');tube([M.V(-.1,K.yR(...M.at(.4,.75))-.1,.92),M.V(L+.05,K.yR(...M.at(L-.4,.75))-.14,.92)],.075,'#4c4a48',1);
  // face sur le boulevard : ancienne boutique, auvent de tôle brune sur trois consoles cintrées
  const B=m(3),bd=1457.35,b0='#5a3d2c',yv=1461.35;onde(B.V(5.45,yv-.42,1.02),B.V(-.05,yv-.42,1.02),B.V(-.05,yv,0),B.V(5.45,yv,0),'#3a2d29',.13,.02);quad(B.V(5.45,yv-.45,1.0),B.V(-.05,yv-.45,1.0),B.V(-.05,yv-.03,0),B.V(5.45,yv-.03,0),HP,H('#4a3428'));B.b(-.05,5.5,.95,1.02,yv-.52,yv-.42,HP,'#46322a');quad(B.V(5.4,yv-.34,1.0),B.V(0,yv-.34,1.0),B.V(0,yv+.07,.02),B.V(5.4,yv+.07,.02),SN,SOM);
  for(const u of[.45,2.45,4.35])for(let j=0;j<7;j++){const a=j/7*1.571,e=(j+1)/7*1.571,p=(t,R)=>[.93-R*Math.cos(t),yv-1.42+R*Math.sin(t)],W=(u,q)=>B.V(u,q[1],q[0]),k=H('#4a3024'),A=p(a,.9),C=p(e,.9),D=p(a,.8),E=p(e,.8);quad(W(u,D),W(u,E),W(u,C),W(u,A),HP,k);quad(W(u+.1,A),W(u+.1,C),W(u+.1,E),W(u+.1,D),HP,k);quad(W(u+.1,D),W(u,D),W(u,E),W(u+.1,E),HP,sc(k,.8));quad(W(u,A),W(u+.1,A),W(u+.1,C),W(u,C),HP,k)}
  // devanture : volets de bois de la vitrine, porte vitrée, boiserie, linteaux
  B.b(.3,1.9,0,.07,1460.25,1460.5,HP,b0);B.b(.35,.09,0,.07,1458.55,1460.25,HP,b0);B.b(2.06,.09,0,.07,1458.55,1460.25,HP,b0);B.b(.3,1.9,0,.1,1458.45,1458.55,HP,b0);for(let j=0;j<4;j++)B.r(.45+j*.4,.39,1458.56,1460.25,.03,SH,sc(H('#6a4632'),.92+.08*(j%2)));
  B.b(2.5,.12,0,.08,bd-.1,1460.2,HP,b0);B.b(3.68,.12,0,.08,bd-.1,1460.2,HP,b0);B.b(2.4,1.5,0,.1,1460.2,1460.5,HP,'#6b5240');B.r(2.62,1.06,bd+.12,1460.2,.02,HP,'#4c3021');fin(()=>{for(const[u,w]of[[2.7,.42],[3.18,.42]]){B.r(u,w,bd+1.1,1460.05,.03,PT,[.05,.055,.06]);B.b(u-.02,w+.04,.02,.045,bd+1.05,bd+1.1,HP,b0)}});
  // rangs de fer dans l'enduit, porte de l'escalier à encadrement de pierre
  fin(()=>{for(const y of[1458.75,1459.3,1459.85])B.b(3.85,1.0,0,.014,y,y+.02,PT,'#4c423a')});for(const u of[5.55,6.75])for(let y=bd-.1,j=0;y<1459.7;y+=.36,j++)B.b(u-(j%2?.03:0),.2,0,.035,y,y+.35,PL,sc(H('#a59a88'),.85+.25*K.rn()));B.r(5.75,1.0,bd,1459.62,.02,SH,'#5f4433');for(let j=0;j<8;j++){const v=j/8*Math.PI,w=(j+1)/8*Math.PI,q=(a,R)=>B.V(6.25-Math.cos(a)*R,1459.62+Math.sin(a)*R*.7,.03);quad(q(v,.7),q(w,.7),q(w,.5),q(v,.5),PL,sc(H('#a59a88'),.85+.25*K.rn()));quad(q(w,.5),q(v,.5),B.V(6.25,1459.62,.02),B.V(6.25,1459.62,.02),PT,[.03,.03,.035])}
  for(const[u,w,y]of[[2.1,1.05,1463.5],[2.1,1,1466.3],[5.75,.85,1463.4],[5.6,.85,1466.5]])B.b(u-.14,w+.28,0,.05,y,y+.13,HP,'#5c4a3a');
  tube([B.V(.1,1467.4,.6),B.V(.1,1467.1,.3),B.V(.1,1466.8,.07),B.V(.1,1457.5,.07)],.055,'#77797a');tube([B.V(0,K.yR(...B.at(.4,.7))-.08,.86),B.V(B.L+.1,K.yR(...B.at(B.L-.4,.7))-.08,.86)],.075,'#6b5a50',1)},
 jaune(){// maison jaune : porche de bois sur deux poteaux, lucarnes, descentes de zinc, soupirail
  const M=m(0),W='#4a2a22',g0=K.hAt(...M.at(7.4,1.3)),yb=g0+2.55,ya=yb+1.15,u0=6.1,u1=8.85,c=(u0+u1)/2,D=1.75;
  for(const u of[6.4,8.35]){M.b(u,.2,1.3,1.5,g0-.4,yb,HP,'#52261d');M.b(u-.02,.24,0,1.6,yb,yb+.14,HP,W)}M.b(u0+.15,u1-u0-.3,1.34,1.48,yb,yb+.14,HP,W);M.b(u0-.1,u1-u0+.3,0,1.7,g0-.4,g0+.08,PT,'#9a9184');
  for(const s of[0,1]){const e=s?u1:u0,q=(u,y,k)=>M.V(u,y,k),A=[q(e,yb+.05,D),q(e,yb+.05,.02),q(c,ya,.02),q(c,ya,D)],P=s?A:[A[1],A[0],A[3],A[2]];quad(...P,HP,H('#77695c'));quad(...[P[1],P[0],P[3],P[2]].map(p=>[p[0],p[1]-.05,p[2]]),HP,H('#4c3428'));quad(...P.map(p=>[p[0],p[1]+.08,p[2]]),SN,SOM);const a=q(e,yb+.05,D),b=q(c,ya,D),lo=p=>[p[0],p[1]-.16,p[2]],F=s?[lo(a),lo(b),b,a]:[lo(b),lo(a),a,b];quad(...F,HP,H(W));fin(()=>{for(let j=1;j<11;j++){const f=j/11,y=yb+.05+(ya-yb-.05)*f+.012,u=e+(c-e)*f;M.b(u-.012,.024,.02,D,y-.012,y+.006,HP,'#4f453c')}})}
  {const t=M.V(c,ya-.12,1.42),l=M.V(6.4,yb+.12,1.42),r=M.V(8.55,yb+.12,1.42);quad(r,l,t,t,HP,H('#5a3024'))}
  M.b(13.8,.36,0,.02,1462.55,1462.95,PT,[.03,.03,.03]);tube([M.V(M.L-.12,1469.3,.33),M.V(M.L-.12,1468.7,.3),M.V(M.L-.12,1468.4,.08),M.V(M.L-.12,1462.6,.08)],.06,'#6f7270');fin(()=>{for(const y of[1463.4,1464.9,1466.5])M.b(M.L-.2,.16,.0,.15,y,y+.05,PT,'#55585a')});tube([M.V(.75,1469.3,.33),M.V(.75,1468.8,.08),M.V(.75,1462.4,.08)],.055,'#7a7c7b');
  tube([M.V(.05,K.yR(...M.at(.4,.3))-.08,.42),M.V(M.L,K.yR(...M.at(M.L-.4,.3))-.08,.42)],.07,'#777a7a',1);
  // lucarnes à pignon de bois
  for(const[u,w,k]of[[12.9,2.1,-1.1],[4.6,1.9,-1.1]]){const y=(a,b)=>K.yR(...M.at(a,b)),yp=y(u,k),h=yp+1.05,t=h+1.15;let r=k;while(r>-5&&y(u,r)<t)r-=.1;let e=k;while(e>-5&&y(u,e)<h)e-=.1;const l=u-w/2,d=u+w/2,o=.22,H_=H(W);
   M.r(l,w,yp-.3,h,k,HP,W);quad(M.V(d,h,k),M.V(l,h,k),M.V(u,t,k),M.V(u,t,k),HP,H_);M.b(u-.36,.72,k,k+.05,h-.72,h+.28,HP,'#7a4a34');fin(()=>{for(const s of[-.3,.03])M.r(u+s,.27,h-.66,h+.22,k+.055,PT,[.10,.115,.13])});
   quad(M.V(l,yp-.3,k),M.V(l,yp-.3,e),M.V(l,h,e),M.V(l,h,k),HP,H_);quad(M.V(d,yp-.3,e),M.V(d,yp-.3,k),M.V(d,h,k),M.V(d,h,e),HP,H_);quad(M.V(l,yp-.3,e),M.V(l,yp-.3,k),M.V(l,h,k),M.V(l,h,e),HP,H_);quad(M.V(d,yp-.3,k),M.V(d,yp-.3,e),M.V(d,h,e),M.V(d,h,k),HP,H_);
   for(const s of[-1,1]){const f=1.2,b=u+s*(w/2+o),yb_=h-(t-h)*o/(w/2),P=[M.V(b,yb_,k+.3),M.V(b,yb_,e-.1),M.V(u,t+.02,r),M.V(u,t+.02,k+.3)],Q=s>0?P:[P[1],P[0],P[3],P[2]];quad(...Q,ME,H('#8a625c'));quad(Q[1],Q[0],Q[3],Q[2],HP,H('#4a3226'));quad(...Q.map(p=>[p[0],p[1]+.1,p[2]]),SN,SOM)}}},
 pomme(){// boutique La Pomme de Pin : store, balcon de fer forgé, pignon et sa terrasse
  const M=m(3),L=M.L,sol=1458.4;
  // auvent de tôle, bandeau jaune, enseigne de bois, jambes de force
  const yv=1461.95,D=1.02;onde(M.V(5.15,yv-.5,D),M.V(.38,yv-.5,D),M.V(.38,yv,.02),M.V(5.15,yv,.02),'#8d8874',.12,.012);quad(M.V(5.15,yv-.53,D),M.V(.38,yv-.53,D),M.V(.38,yv-.03,0),M.V(5.15,yv-.03,0),HP,H('#5a4032'));quad(M.V(5.1,yv-.42,D),M.V(.42,yv-.42,D),M.V(.42,yv+.08,.03),M.V(5.1,yv+.08,.03),SN,SOM);
  M.ens(.42,4.7,1461.02,1461.42,D+.01,['pin']);M.b(.42,4.7,D-.02,D,1461.02,1461.42,PT,'#c9a51c');fin(()=>{for(let j=0;j<24;j++){const u=.42+j*4.7/24;quad(M.V(u+4.7/24,1461.02,D),M.V(u,1461.02,D),M.V(u+.03,1460.95,D),M.V(u+4.7/24-.03,1460.95,D),PT,H('#d9b21e'))}});
  M.b(1.72,2.2,.86,.9,1460.62,1460.95,HP,'#3a2a22');M.ens(1.74,2.16,1460.63,1460.94,.905,['pin2']);M.ens(.62,.98,1460.78,1460.98,.95,['cad']);M.ens(4.0,.98,1460.78,1460.98,.95,['sou']);
  for(const u of[.45,4.95]){for(let j=0;j<1;j++){const q=[M.V(u,1460.3,.02),M.V(u+.12,1460.3,.02),M.V(u+.12,yv-.58,D-.08),M.V(u,yv-.58,D-.08)],w=q.map(p=>[p[0],p[1]+.16,p[2]]);quad(q[1],q[0],q[3],q[2],HP,H(BRUN));quad(w[0],w[1],w[2],w[3],HP,H(BRUN));quad(q[0],w[0],w[3],q[3],HP,H(BRUN));quad(w[1],q[1],q[2],w[2],HP,H(BRUN))}M.b(u,.12,0,.1,1460.25,yv-.05,HP,BRUN)}
  // balcon : dalle de béton, fer forgé à volutes
  const y=1463.95,u0=.42,l=4.6,E=1.1,F=H(NOIR);M.b(u0,l,0,E,y-.2,y,PT,'#aaa496');neige(M,u0+.05,l-.1,.04,E-.1,y,.09);M.b(u0,l,E-.05,E-.02,y+.96,y+1.0,PT,F);M.b(u0,l,E-.05,E-.02,y+.06,y+.09,PT,F);for(const u of[u0,u0+1.25,u0+2.4,u0+3.5,u0+l-.03])M.b(u,.03,E-.05,E-.02,y,y+1.0,PT,F);
  fin(()=>{const n=18,e=l/n;for(let j=0;j<n;j++){const u=u0+e*(j+.5),s=j%2?1:-1;vol(M,u,y+.74,.115,E-.035,s,F);vol(M,u,y+.5,.115,E-.035,-s,F);vol(M,u,y+.26,.115,E-.035,s,F)}});
  for(const u of[u0,u0+l-.03]){M.b(u,.03,0,E-.03,y+.96,y+1.0,PT,F);M.b(u,.03,0,E-.03,y+.06,y+.09,PT,F);fin(()=>{for(let k=.12;k<E-.1;k+=.12)M.b(u+.005,.016,k,k+.016,y+.08,y+.97,PT,F)})}
  // parabole sur le balcon, descentes, coffret, compteur, enseignes
  tube([M.V(.75,y,E-.1),M.V(.75,1466.6,E-.1)],.02,'#9a9b9a');fin(()=>{const n=18,q=(a,R,e)=>M.V(.75+Math.cos(a)*R,1466.5+Math.sin(a)*R,E+.02+e-Math.sin(a)*R*.25);for(let j=0;j<n;j++){const a=j/n*6.283,e=(j+1)/n*6.283;quad(q(e,.44,0),q(a,.44,0),q(a,.24,-.09),q(e,.24,-.09),PT,H('#a8a69e'));quad(q(e,.24,-.09),q(a,.24,-.09),q(a,.001,-.12),q(e,.001,-.12),PT,H('#9d9b94'))}M.b(.74,.02,E,E+.55,1466.15,1466.17,PT,'#6a6b6c')});
  tube([M.V(4.62,1468.9,.45),M.V(4.62,1468.5,.2),M.V(4.62,1468.2,.07),M.V(4.62,1464.0,.07)],.05,'#c9bfa4');tube([M.V(5.0,1463.7,.6),M.V(5.4,1463.68,.3),M.V(5.45,1463.5,.07),M.V(5.45,1459.3,.07)],.05,'#d5d0c4');tube([M.V(5.45,1459.3,.07),M.V(5.45,1458.0,.07)],.056,'#5a4236');tube([M.V(-.35,K.yR(...M.at(.3,.4))-.1,.58),M.V(L+.1,K.yR(...M.at(L-.3,.4))-.1,.58)],.07,'#a49a84',1);
  M.b(5.02-.12,.42,.01,.1,1459.25,1460.25,HP,'#5b3a2a');fin(()=>M.b(5.06,.1,.1,.108,1459.55,1460.05,PT,[.02,.02,.02]));M.b(5.12,.2,0,.1,1461.65,1462.25,PT,'#cfcabf');
  M.b(4.56,.92,.02,.07,1462.42,1463.02,HP,'#4a2a26');M.ens(4.57,.9,1462.43,1463.01,.075,['proxi']);
  // caisson lumineux perpendiculaire au mur
  {const u=.5,q=(k,y)=>M.V(u,y,k),r=(k,y)=>M.V(u+.14,y,k);M.b(u,.14,.12,.46,1462.3,1462.96,PT,'#d8d3c4');SG.push([q(.13,1462.32),q(.45,1462.32),q(.45,1462.94),q(.13,1462.94),['kodak']].map((v,i)=>i<4?[v[0]-M.D[0]*.004,v[1],v[2]-M.D[1]*.004]:v));SG.push([r(.45,1462.32),r(.13,1462.32),r(.13,1462.94),r(.45,1462.94),['kodak']].map((v,i)=>i<4?[v[0]+M.D[0]*.004,v[1],v[2]+M.D[1]*.004]:v));fin(()=>{for(const y of[1462.45,1462.8])M.b(u+.05,.04,0,.12,y,y+.03,PT,'#6d6a62')})}
  fin(()=>{const g=.68;M.b(g,.18,.0,.02,1459.35,1459.55,PT,'#4a3a30');for(let j=0;j<5;j++)M.b(.95+j*.09,.014,.0,.02,1458.98,1459.83,PT,'#22201e')});M.b(1.5,2.2,0,.55,sol-.6,sol+.02,PT,'#a29883',sol-.6,sol+.1);
  // rideau de bois : rainures
  fin(()=>{for(let j=0;j<7;j++)M.b(1.76,1.33,-.11,-.1,sol+.1+j*.27,sol+.112+j*.27,PT,[.03,.02,.015])});
  // souches : brique, puis enduit clair
  const ch=(x,z,w,y1,k)=>{const cu=M.D,o=M.o,y0=K.yR(x,z)-.5,p=(a,c)=>[x+cu[0]*a+o[0]*c,z+cu[1]*a+o[1]*c];box0(p(w/2,-w/2),[-cu[0],-cu[1]],o,w,w,y0,y1,PL,H(k));fin(()=>{if(k[1]==='8')for(let y=y1-.08;y>y0+.5;y-=.085)box0(p(w/2+.004,-w/2-.004),[-cu[0],-cu[1]],o,w+.008,w+.008,y,y+.012,PT,H('#b9a896'))});for(const a of[-1,1])box0(p(a*(w/2-.06)+.06,-w/2),[-cu[0],-cu[1]],o,.12,w,y1,y1+.2,PL,H(k));box0(p(w/2+.07,-w/2-.07),[-cu[0],-cu[1]],o,w+.14,w+.14,y1+.2,y1+.28,PT,H('#8f897c'));box0(p(w/2+.07,-w/2-.07),[-cu[0],-cu[1]],o,w+.14,w+.14,y1+.28,y1+.42,SN,SOM)};ch(3204.55,-1388.18,.75,1471.15,'#8a4a3a');ch(3205.95,-1386.35,.62,1471.05,'#c9c3b4');
  // pignon nord : auvent de la porte, jambes de force, boîte aux lettres
  const N=m(0),ya=1464.3,t0=1461.2;quad(N.V(2.45,ya-.55,1.35),N.V(-.2,ya-.55,1.35),N.V(-.2,ya,0),N.V(2.45,ya,0),ME,H('#6b5a50'));quad(N.V(-.2,ya-.62,1.35),N.V(2.45,ya-.62,1.35),N.V(2.45,ya-.07,0),N.V(-.2,ya-.07,0),HP,H('#4a3024'));N.b(-.2,2.65,1.31,1.38,ya-.72,ya-.53,HP,BRUN);quad(N.V(2.4,ya-.46,1.33),N.V(-.15,ya-.46,1.33),N.V(-.15,ya+.09,.03),N.V(2.4,ya+.09,.03),SN,SOM);
  for(const u of[.1,2.15]){const q=[N.V(u,1462.85,.02),N.V(u+.13,1462.85,.02),N.V(u+.13,ya-.72,1.2),N.V(u,ya-.72,1.2)],w=q.map(p=>[p[0],p[1]+.18,p[2]]);quad(q[1],q[0],q[3],q[2],HP,H(BRUN));quad(...w,HP,H(BRUN));quad(q[0],w[0],w[3],q[3],HP,H(BRUN));quad(w[1],q[1],q[2],w[2],HP,H(BRUN))}
  N.b(1.75,.28,.01,.13,1462.35,1462.75,PT,'#4a3a2c');for(const[u,w,y]of[[2.95,.5,1467.0],[2.95,.5,1464.85],[3.35,.38,1462.55]])N.b(u,w,0,.07,y-.08,y,PT,'#cbbd98');
  // terrasse : pilier de pierre à l'angle, lisses de bois, panneaux de direction à son pied
  const A=[3202.35,-1391.1],Z=[3201.75,-1396],l0=Math.hypot(Z[0]-A[0],Z[1]-A[1]),d=[(Z[0]-A[0])/l0,(Z[1]-A[1])/l0],o=[d[1],-d[0]].map(v=>-v),p=(s,k)=>[A[0]+d[0]*s-o[0]*k,A[1]+d[1]*s-o[1]*k],yt=1461.2;
  box0(p(-.05,-.05),d,[-o[0],-o[1]],.5,.5,yt-2.2,yt+1.05,ST,H('#968b76'));box0(p(-.1,-.1),d,[-o[0],-o[1]],.6,.6,yt+1.05,yt+1.13,PT,H('#a59d8e'));box0(p(-.1,-.1),d,[-o[0],-o[1]],.6,.6,yt+1.12,yt+1.24,SN,SOM);
  // parement de pierre jusqu'au couronnement
  for(const[a,c]of[[A,Z],[Z,[3205.4,-1396.3]],[[3205.4,-1396.3],[3206.9,-1393.3]]]){const L=Math.hypot(c[0]-a[0],c[1]-a[1]),e=[(c[0]-a[0])/L,(c[1]-a[1])/L],w=[-e[1],e[0]],o=(w[0]*(3204.3-a[0])+w[1]*(-1393.8-a[1]))>0?[-w[0],-w[1]]:w,x=[a[0]-o[0]*.1,a[1]-o[1]*.1],y=[a[0]+e[0]*L-o[0]*.1,a[1]+e[1]*L-o[1]*.1],r=e[0]*o[1]-e[1]*o[0]>0;box0(r?x:y,r?e:[-e[0],-e[1]],o,L,.14,yt-.85,yt+.02,ST,H('#968b76'));box0(r?x:y,r?e:[-e[0],-e[1]],o,L,.17,yt+.02,yt+.07,PT,H('#a59d8e'))}
  for(const s of[2.3,4.55])box0(p(s,.08),d,[-o[0],-o[1]],.12,.12,yt-.05,yt+1.0,HP,H('#6e4c36'));for(const y of[.18,.5,.82])box(p(.45,.1),d,[-o[0],-o[1]],4.3,.07,yt+y,yt+y+.14,HP,H('#7a563c'));box(p(.45,.06),d,[-o[0],-o[1]],4.3,.16,yt+.98,yt+1.03,HP,H('#7a563c'));box(p(.45,.06),d,[-o[0],-o[1]],4.3,.16,yt+1.02,yt+1.1,SN,SOM);
  {const q=[3201.35,-1393.2],e=[-.35,.937],n=[-.937,-.35],g=K.hAt(...q);box0([q[0]-.05,q[1]-.05],[1,0],[0,1],.1,.1,g-.3,g+2.75,HP,H('#5a3226'));for(let i=0;i<8;i++){const y=g+2.68-i*.17,w=.62,P=(s,yy)=>[q[0]+e[0]*s+n[0]*.075,yy,q[1]+e[1]*s+n[1]*.075];box([q[0]-e[0]*w+n[0]*.04,q[1]-e[1]*w+n[1]*.04],e,n,w*2,.03,y-.145,y,HP,H('#4c2a20'));SG.push([P(-w,y-.143),P(w,y-.143),P(w,y-.002),P(-w,y-.002),['fl',i]])}}
 }};
 G[b.mb]?.()}
