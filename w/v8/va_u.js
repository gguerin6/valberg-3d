// Valberg, secteur U : résidence en arc du belvédère (1305), ateliers et logements de la route des Launes (1249), « Le Val d'Azur » (2069), 2067, 2056, 2065, « Le Gypaète » (1153).
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,HP=2,ME=4,SN=5;
export const R={vu_azur:[0,0,520,96],vu_gypa:[524,0,300,60]};
export const H=96;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='alphabetic';g.textAlign='center';
 g.fillStyle='#4a2c28';g.fillRect(0,Y,520,96);g.fillStyle='#e6dcd2';g.font='700 50px "Trebuchet MS",Arial,sans-serif';g.fillText("LE VAL D'AZUR",262,Y+58,470);g.font='700 20px Arial,sans-serif';g.fillText('RÉSIDENCE',420,Y+84,150);
 g.fillStyle='#6d7072';g.fillRect(524,Y,300,60);g.fillStyle='#34373a';g.font='italic 700 38px Georgia,serif';g.fillText('Le Gypaète',674,Y+43,280);
 g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,ens:(u,w,y0,y1,k,[z])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[z]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // faces simples
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c)),
  sous=(M,u,w,k0,k1,y,c,y2=y)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y2,k1),M.V(u,y2,k1),CIMENT,lin(c)),
  joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))};// s>0 : regarde vers u décroissant
 // ligne brisée P (points x,z, de gauche à droite vue du dehors) : V(s,y,e), e vers le dehors ; onglets aux coins
 const fil=P=>{const S=[0],n=P.length;for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const N=P.map((_,i)=>{const f=i=>{const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},a=f(Math.max(1,i)),b=f(Math.min(n-1,i+1)),x=a[0]+b[0],z=a[1]+b[1],q=2/(x*x+z*z);return[x*q,z*q]});
  return{L:S[n-1],S,V:(s,y,e=0)=>{let i=1;while(i<n-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),g=(A,j)=>A[i-1][j]+(A[i][j]-A[i-1][j])*t;return[g(P,0)+g(N,0)*e,y,g(P,1)+g(N,1)*e]}}};
 // coupures d'un tronçon [a,b] aux coins du fil
 const bouts=(W,a,b)=>[a,...W.S.filter(s=>s>a+.02&&s<b-.02),b];
 // planche courante : face, dos, dessus, dessous
 const planche=(W,a,b,y0,y1,e0,e1,l,c,o)=>{const q=bouts(W,a,b);for(let i=1;i<q.length;i++){const s=q[i-1],t=q[i],V=W.V;Q(V(s,y0,e1),V(t,y0,e1),V(t,y1,e1),V(s,y1,e1),l,c);if(!o){Q(V(t,y0,e0),V(s,y0,e0),V(s,y1,e0),V(t,y1,e0),l,c)}Q(V(s,y1,e1),V(t,y1,e1),V(t,y1,e0),V(s,y1,e0),l,c);if(o!==2)Q(V(s,y0,e0),V(t,y0,e0),V(t,y0,e1),V(s,y0,e1),l,sc(c,.75))}};
 const poteauF=(W,s,y0,y1,w,e0,e1,l,c)=>{const V=W.V,a=s-w/2,b=s+w/2;Q(V(a,y0,e1),V(b,y0,e1),V(b,y1,e1),V(a,y1,e1),l,c);Q(V(b,y0,e0),V(a,y0,e0),V(a,y1,e0),V(b,y1,e0),l,c);Q(V(a,y0,e0),V(a,y0,e1),V(a,y1,e1),V(a,y1,e0),l,c);Q(V(b,y0,e1),V(b,y0,e0),V(b,y1,e0),V(b,y1,e1),l,c)};
 // poutre d'un point à un autre (x,y,z), section w x h
 const poutre=(a,b,w,h,c,l=BOIS)=>{const d=[b[0]-a[0]+(Math.hypot(b[0]-a[0],b[2]-a[2])<1e-3?.002:0),b[1]-a[1],b[2]-a[2]],q=Math.hypot(d[0],d[2]),L=Math.hypot(...d),s=[-d[2]/q*w/2,0,d[0]/q*w/2],t=[-d[0]*d[1]/q/L*h/2,q/L*h/2,-d[2]*d[1]/q/L*h/2],p=(P,i,j)=>[P[0]+s[0]*i+t[0]*j,P[1]+t[1]*j,P[2]+s[2]*i+t[2]*j],k=typeof c==='string'?lin(c):c;
  for(const[i,j,x,y]of[[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1]])Q(p(a,i,j),p(b,i,j),p(b,x,y),p(a,x,y),l,sc(k,j+y<-1?.75:.92+.16*rn()))};
 // baie vitrée : cadre et vitrage devant le mur
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.03,t=o.t??.06;O.b(u-.02,w+.04,0,k,y-.02,y+h+.02,METAL,'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??(.12+.8*rn()));O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 const porte=(O,u,w,y,h,c,n=1)=>{O.b(u-.05,w+.1,0,.03,y,y+h+.05,METAL,sc(lin(c),.7));for(let i=0;i<n;i++)O.b(u+w*i/n+.01,w/n-.02,.03,.055,y+.02,y+h,BOIS,O.va(c,.06));O.b(u+w*(n>1?.5:.85)-.02,.05,.055,.09,y+1,y+1.05,METAL,'#b9bbb9')};
 // volet roulant baissé, rideau métallique à lames
 const roulant=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,p=o.p??.28;O.b(u-.05,w+.1,0,k,y-.02,y+h+.05,METAL,sc(lin(c),.55));const n=Math.round(h/p);for(let i=0;i<n;i++)O.b(u,w,k,k+.03,y+h*i/n+.012,y+h*(i+1)/n,METAL,O.va(c,.05))};
 const desc=(M,u,y0,y1,k=.08,c='#7f7a74')=>tube([M.V(u,y0,k),M.V(u,y1,k)],.05,c);
 // garde-corps le long d'un fil : montants et mains courantes, barreaux ou planches
 const garde=(W,a,b,y,o)=>{const h=o.h??1.02,c=o.c,e=o.e??0,l=o.l??BOIS;for(const[v,q]of o.li??[[h-.08,.08],[.08,.07]])planche(W,a,b,y+v,y+v+q,e-.035,e+.035,l,va(c,.1));const n=Math.max(1,Math.round((b-a)/(o.pot??2)));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.05,Math.max(a+.05,a+(b-a)*i/n)),y-(o.des??.1),y+h+(o.tete??0),.09,e-.045,e+.045,l,va(c,.1));
  if(o.p)fin(()=>{const N=Math.round((b-a)/o.p),r=o.r??.6;for(let i=0;i<N;i++){const s=a+(b-a)*(i+.5)/N,z=o.p*r/2,k=va(o.cb??c,.22);Q(W.V(s-z,y+.1,e),W.V(s+z,y+.1,e),W.V(s+z,y+h-.06,e),W.V(s-z,y+h-.06,e),l,k);Q(W.V(s+z,y+.1,e),W.V(s-z,y+.1,e),W.V(s-z,y+h-.06,e),W.V(s+z,y+h-.06,e),l,k)}})};
 // dalle le long d'un fil : dessus, dessous, chant
 const dalleF=(W,a,b,y0,y1,e0,e1,c,cs=c,mat=CIMENT)=>{const q=bouts(W,a,b),V=W.V;for(let i=1;i<q.length;i++){const s=q[i-1],t=q[i];Q(V(s,y1,e1),V(t,y1,e1),V(t,y1,e0),V(s,y1,e0),mat,lin(c));Q(V(s,y0,e0),V(t,y0,e0),V(t,y0,e1),V(s,y0,e1),mat,lin(cs));Q(V(s,y0,e1),V(t,y0,e1),V(t,y1,e1),V(s,y1,e1),mat,lin(c))}
  for(const[s,g]of[[a,1],[b,-1]]){const p=[V(s,y0,e0),V(s,y0,e1),V(s,y1,e1),V(s,y1,e0)];if(g<0)p.reverse();Q(...p,mat,lin(c))}};
 // main courante et câbles sur montants de métal
 const cable=(W,a,b,y,h,e,c='#6f7274')=>{const n=Math.max(1,Math.round((b-a)/1.6));planche(W,a,b,y+h-.04,y+h,e-.025,e+.025,METAL,lin(c));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.03,Math.max(a+.03,a+(b-a)*i/n)),y,y+h-.03,.05,e-.02,e+.02,METAL,lin(c));fin(()=>{for(const v of[.62,.78,.93])planche(W,a,b,y+v*h-.01,y+v*h+.01,e-.008,e+.008,METAL,sc(lin(c),.8),1)})};
 // claire-voie de lattes grises sur montants
 const claire=(W,a,b,y0,y1,e,c,p=.24,l=.13)=>{const n=Math.floor((y1-y0)/p);for(let i=0;i<n;i++)planche(W,a,b,y0+i*p,y0+i*p+l,e-.02,e+.02,BOIS,va(c,.2),2);for(const s of[a+.12,(a+b)/2,b-.12])poteauF(W,s,y0,y1,.08,e-.09,e-.021,BOIS,sc(lin(c),.7))};
 const filDe=(...L)=>fil(L.flatMap(([M,a,b],i)=>i?[M.at(b??M.L)]:[M.at(a??0),M.at(b??M.L)]));
 const GRIS='#8b8378',ROUGE='#6b3324',FER='#6d6f70';
return{
 // 1305 : résidence en arc du belvédère, galeries de bois grisé au nord, grands balcons au sud
 vu_arc(){const M=m,[m0,m1,m2,m3,m4,m5,m6,m7]=[0,1,2,3,4,5,6,7].map(M);
  const gal=(W,a,b,sc_,ye)=>{const y=1728.5;dalleF(W,a,b,y-.18,y,.02,1.36,'#a39a8c','#b3a68f');
   for(const[v,h]of[[-1.2,.24],[-.9,.24],[-.6,.26],[-.28,.28],[.06,.26]])planche(W,a,b,y+v,y+v+h,1.38,1.43,BOIS,va(GRIS,.16));
   for(const[v,h]of[[-3.62,.22],[-3.34,.22],[-3.06,.22],[-2.78,.22],[-2.5,.2]])planche(W,a,b,y+v,y+v+h,1.38,1.43,BOIS,va(GRIS,.16));
   dalleF(W,a,b,y-3.05,y-2.9,.02,1.36,'#a39a8c');
   const n=Math.round((b-a)/2.6);for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.06,Math.max(a+.06,a+(b-a)*i/n)),y-3.7,y+.3,.1,1.28,1.375,BOIS,sc(lin(GRIS),.65));
   cable(W,a,b,y+.3,.75,1.33);for(const[s,t]of sc_)claire(W,s,t,y+.36,ye,1.4,GRIS);
   // panne de rive et chevrons rouges sous l'égout
   planche(W,a,b,ye-.02,ye+.2,1.2,1.4,BOIS,lin(ROUGE))};
  // ouest : du porche au garage
  const W=filDe([m3],[m2],[m1,0,5.4]),l3=m3.L,l2=l3+m2.L;gal(W,0,W.L,[[l3+6,l3+7.7],[l3+14.9,l3+17.1],[l2+4,l2+5.35]],1731.3);
  // est : de la partie pleine au porche
  const E=filDe([m6,7,m6.L],[m5],[m4,0,3.3]),e5=m6.L-7,e4=e5+m5.L;gal(E,0,E.L,[[2.1,3.3],[e5+3,e5+4.3],[e5+8.9,e5+10.2]],1731.1);
  // celliers de bois brun-rouge, sur les deux niveaux
  for(const[O,u,w]of[[m2,7.9,2.9],[m5,4.35,2.1]])for(const y of[1725.62,1728.5]){const o=outils(K,O),n=Math.round(w/.72);O.b(u,w,.02,.9,y,y+2.66,BOIS,ROUGE);for(let i=0;i<n;i++)o.b(u+w*i/n+.025,w/n-.05,.9,.94,y+.05,y+2.1,BOIS,va(ROUGE,.14));o.b(u,w,.9,.93,y+2.16,y+2.62,BOIS,va(ROUGE,.1))}
  // appliques, descentes de zinc
  for(const[O,l]of[[m3,[1,4]],[m2,[2.4,4.4,11.1,14.1]],[m1,[1.6]],[m5,[.4,10.6,12.6]]])for(const u of l)O.b(u,.14,.01,.15,1730.7,1730.98,METAL,'#7d7a74');
  tube([m2.V(5.1,1731.4,1.45),m2.V(5.7,1731.1,.8),m2.V(5.9,1730.6,1.5),m2.V(5.9,1724.6,1.5)],.05,'#8b9094');desc(m1,4.6,1728,1731.9,1.5,'#8b9094');desc(m5,10.4,1726,1731.3,1.5,'#8b9094');
  m2.b(1.45,.3,.02,.3,1725.4,1731.5,CREPI,'#e2ddd0');m5.b(10.8,.3,.02,.3,1725.6,1731.2,CREPI,'#e2ddd0');
  // aile est : mur plein à l'aplomb du toit
  {const y=1731.25;m6.b(.35,6.6,.02,1.12,1724.4,y,HP,'#d9d4c4');desc(m6,1.35,1725,y,1.17,'#8b9094')}
  // porche : murs, claire-voie, marches, fermes de bois et chevrons
  {const y=1728.5,k=1.8;m4.b(3.35,.16,.02,k,1725.8,y+3,CREPI,'#d9d4c4');m4.b(7.1,.16,.02,k,1725.8,y+2.7,CREPI,'#d9d4c4');
   const P=filDe([m4]);claire(P,3.5,4.95,y,y+4.3,1.1,'#9a8260');P.V;m4.b(3.62,1.2,1.12,1.16,y+2.55,y+3.5,METAL,'#8d9aa0');
   for(const[u,w]of[[4.95,.22],[6.75,.22]]){m4.b(u,w,.02,1.5,1726,y+1.5,CREPI,'#e2ddd0',1726,y+1.5);const a=m4.V(u,y+1.5,1.5),b=m4.V(u,y+.25,2.9);const g=(s,q)=>{const p=[m4.V(u+s,1726,1.5),m4.V(u+s,1726,2.9),m4.V(u+s,y+.25,2.9),m4.V(u+s,y+1.5,1.5)];if(q)p.reverse();Q(...p,CREPI,lin('#e2ddd0'))};g(0,0);g(w,1);Q(m4.V(u,1726,2.9),m4.V(u+w,1726,2.9),m4.V(u+w,y+.25,2.9),m4.V(u,y+.25,2.9),CREPI,lin('#e2ddd0'));Q(b,m4.V(u+w,y+.25,2.9),m4.V(u+w,y+1.5,1.5),a,CREPI,lin('#c9c4b6'))}
   m4.b(3.4,3.9,.02,1.6,1726,y,CIMENT,'#a59f94');for(let i=0;i<3;i++){const h=y-.16*(i+1);m4.b(5.17,1.58,1.6+.32*i,1.92+.32*i,1726,h,CIMENT,'#aaa498');pas(m4,5.17,1.58,1.6+.32*i,1.92+.32*i,h)}pas(m4,3.4,3.9,0,1.6,y);
   const O=outils(K,m4);porte(O,5.35,1.2,y,2.35,'#3b3835',2);O.vitre(5.45,.42,y+.3,1.8,.07,.3);O.vitre(6.03,.42,y+.3,1.8,.07,.3);
   // pignon : planches sous le rampant, vitrage en triangle, éventail
   const t=u=>toitY(m4,u,1.4)-.3,p=[];for(let u=.2;u<7.1;u+=.23){const a=Math.max(y+3.35,0),b=Math.min(t(u),t(u+.23));if(b>a+.1)Q(m4.V(u,a,.06),m4.V(u+.22,a,.06),m4.V(u+.22,t(u+.22),.06),m4.V(u,t(u),.06),BOIS,va(ROUGE,.18))}
   let um=0,ym=0;for(let u=0;u<7.2;u+=.1)if(t(u)>ym){ym=t(u);um=u}
   poutre(m4.V(.1,y+3.3,1.3),m4.V(7.15,y+3.3,1.3),.16,.24,ROUGE);poutre(m4.V(um,y+3.3,1.3),m4.V(um,ym,1.3),.16,.16,ROUGE);
   for(const u of[1.2,2.6,4.6,6.1])if(t(u)>y+3.6)poutre(m4.V(um,y+3.4,1.3),m4.V(u,t(u),1.3),.12,.14,ROUGE);
   Q(m4.V(um-1.5,y+3.45,.1),m4.V(um+1.2,y+3.45,.1),m4.V(um,ym-.6,.1),m4.V(um,ym-.6,.1),METAL,lin('#26323a'));
   for(const u of[.3,1.9,3.5,5.2,6.9]){const a=toitY(m4,u,.1)-.22;poutre(m4.V(u,a,.05),m4.V(u,toitY(m4,u,1.75)-.22,1.75),.12,.2,ROUGE)}}
  // bloc ouest : garages, mur du noyau, terrasse couverte et son parapet de pierre
  {const o0=outils(K,m0);for(const u of[.7,3.5])roulant(o0,u,2.3,1729.3,2.15,'#4a4643',{p:.45});
   const A=m(16),p16=[-1193.4,-1424.0],p0=[-1188.0,-1436.2],o=outils(K,A),yf=1728.4;
   for(const[u,w]of[[1.6,1.1],[2.75,1.1],[5.6,.9]])o.b(u,w,.03,.08,yf+.05,yf+(u>5?1.5:2.2),BOIS,va('#6a4630',.1));
   // arc de pierre
   const c=[-1186.2,-1426.9],r=5.6,P=[];for(let i=0;i<=9;i++){const a=(75+i*19)*Math.PI/180;P.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r*.95])}
   const Z=fil(P.slice().reverse()),Z2=Z.V(Z.L/2,0,1),cc=[c[0],c[1]],ext=Math.hypot(Z2[0]-cc[0],Z2[2]-cc[1])>r,W_=ext?Z:fil(P);
   for(let i=1;i<W_.S.length;i++){const s=W_.S[i-1],t=W_.S[i],n=3;for(let j=0;j<n;j++){const a=s+(t-s)*j/n,b=s+(t-s)*(j+1)/n,g=Math.min(H_(a),H_(b))-.8,q=sc(lin('#9b938a'),.95+.1*rn());Q(W_.V(a,g,.4),W_.V(b,g,.4),W_.V(b,1729.25,.4),W_.V(a,1729.25,.4),PIERRE,q);Q(W_.V(b,yf-.3,0),W_.V(a,yf-.3,0),W_.V(a,1729.25,0),W_.V(b,1729.25,0),PIERRE,q)}}
   function H_(s){const v=W_.V(s,0,.6);return K.hAt(v[0],v[2])}
   planche(W_,0,W_.L,1729.25,1729.37,-.06,.46,CIMENT,lin('#cfc8ba'));
   {const v=[];for(let s=0;s<=W_.L+.01;s+=W_.L/10)v.push(W_.V(Math.min(s,W_.L),yf,.05));const a=[A.V(A.L,yf,0),A.V(0,yf,0)],C=A.V(A.L/2,yf,0);for(let i=1;i<v.length;i++){const q=[v[i-1],v[i],C,C];const N=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);quad(...(N>0?[q[1],q[0],C,C]:q),11,H('#a8a093'))}}
   X.choc(A,[...Array(6)].map((_,i)=>{const v=W_.V(W_.L*i/5,0,.2),e=A.at(0);const dx=v[0]-e[0],dz=v[2]-e[1];return[dx*A.D[0]+dz*A.D[1],dx*A.o[0]+dz*A.o[1]]}),1723,1729.4);
   // poteaux et jambes sous le bord du toit, chevrons
   const G=repere(p0,p16),yt=(u,k)=>K.yR(...G.at(u,k));const s_=(G.at(1,-2)[0]-p0[0])*A.o[0]+(G.at(1,-2)[1]-p0[1])*A.o[1]<0?1:-1;
   for(const u of[1,4.6,8.4,12.2]){const k=-.9*s_,v=G.at(u,k),b=Math.max(K.hAt(...v)-.4,1723.5),h=yt(u,k)-.42;poutre([v[0],b,v[1]],[v[0],h,v[1]],.22,.22,'#8d6a48');for(const d of[-1.1,1.1]){const q=G.at(u+d,k);poutre([v[0],h-1.3,v[1]],[q[0],yt(u+d,k)-.45,q[1]],.12,.14,'#8d6a48')}}
   {const a=G.at(.2,-.9*s_),b=G.at(13.1,-.9*s_);poutre([a[0],yt(.2,-.9*s_)-.35,a[1]],[b[0],yt(13.1,-.9*s_)-.35,b[1]],.18,.28,'#7a4a34')}
   for(let u=.6;u<13;u+=.85){const a=G.at(u,-.15*s_),w=Math.min(6.6,99),b=G.at(u,-w*s_);poutre([a[0],K.yR(...a)-.2,a[1]],[b[0],K.yR(...b)-.2,b[1]],.1,.16,'#8a4a38')}}
  // sud : balcons de bois grisé par travées
  const trav=(M,a,b,o={})=>{const W=filDe([M]);for(const y of o.y??[1725.6,1728.5]){dalleF(W,a,b,y-.22,y,.02,2.2,'#b09a78','#b09a78');for(const[v,h]of[[-.38,.22],[-.13,.22],[.12,.22],[.37,.2]])planche(W,a,b,y+v,y+v+h,2.2,2.26,BOIS,va(GRIS,.16));
    for(const s of[a,b])for(const[v,h]of[[-.38,.22],[-.13,.22],[.12,.22],[.37,.2]])M.b(s==a?a:b-.05,.05,.1,2.2,y+v,y+v+h,BOIS,va(GRIS,.16));
    cable(W,a,b,y+.4,.7,2.17,FER)}
   // écran de lattes en bout, bras obliques et panne
   const y=1728.5;fin(()=>{for(let i=0;i<9;i++)M.b(b-.06,.04,.25,1.5,y+.62+i*.21,y+.74+i*.21,BOIS,va(GRIS,.2))});
   for(const u of[a+.1,b-.1])poutre(M.V(u,1723.6,1.35),M.V(u,toitY(M,u,2.1)-.35,2.12),.16,.2,'#7d6a55');
   for(let i=1;i<3;i++){const u=a+(b-a)*i/3;poutre(M.V(u,1731.3,.05),M.V(u,toitY(M,u,1.9)-.4,1.9),.14,.2,'#6b4636')}
   const t=u=>toitY(M,u,1.9);poutre(M.V(a,t(a+.1)-.35,1.95),M.V(b,t(b-.1)-.35,1.95),.18,.28,'#6b4636');
   for(let u=a+.3;u<b;u+=.8)poutre(M.V(u,toitY(M,u,.1)-.17,.03),M.V(u,toitY(M,u,2.4)-.17,2.4),.09,.14,'#7a3d2c')};
  trav(m(14),.1,m(14).L-.1);trav(m(13),.1,m(13).L-.1);{const M=m(12);trav(M,.1,9);
   // hall d'entrée du jardin : pierre en bas, grande baie à carreaux, vitrage en éventail
   const L=M.L,y=1725.6;M.b(9.15,.2,.02,.5,1723.4,1731.4,CREPI,'#d9d4c4');{const t=1725.7;for(const[O,u,w]of[[M,9.35,L-9.35]]){O.b(u,w,.02,.3,1723.3,t,PIERRE,'#a9a196');const o=outils(K,O);baie(o,u+.1,w-.2,t+.1,2.4,'#7a4a34',{n:3,k:.1});baie(o,u+.1,w-.2,t+2.7,2.5,'#7a4a34',{n:3,k:.1});poutre(O.V(u+.2,t+5.4,.2),O.V(u+w*.6,toitY(O,u+w*.6,.2)-.3,.2),.12,.14,ROUGE);poutre(O.V(u+w-.2,t+5.4,.2),O.V(u+w*.3,toitY(O,u+w*.3,.2)-.3,.2),.12,.14,ROUGE)}}}
  {const M=m(11);M.b(.05,2.1,.02,.5,1723.3,1725.7,PIERRE,'#a9a196');M.b(.05,2.1,.02,.35,1725.7,1731.6,CREPI,'#cfcabc');trav(M,2.7,M.L-.1)}
  trav(m(10),.1,m(10).L-.1);trav(m(9),.1,m(9).L-.1);trav(m(8),.1,m(8).L-.1);
  // angle sud-est : poteau oblique, descente
  poutre(m7.V(-1.2,1724.6,-.4),m7.V(-2.2,1731.9,-.05),.2,.24,'#7d6a55');desc(m7,m7.L-.15,1726,1731.4,.08,'#8b9094');
  // clôture de bois rond en bord de route : posée avec les abords
 },
 // 1249 : ateliers et logements de la route des Launes
 vu_atelier(){const g0=1721.22,A=m(14),B=m(15),C=m(1),D=m(16),E=m(17),VOLET='#8c8f90',BL='#e9e8e4';
  {const o=outils(K,A);for(const[u,w]of[[.75,3.9],[5.2,4],[9.75,3.95],[14.2,4],[18.75,3.95],[23.2,3.1]]){roulant(o,u,w,g0,2.9,VOLET);A.b(u-.42,.34,0,.3,g0-.4,g0+3.1,CREPI,BL)}A.b(A.L-.2,.2,0,.3,g0-.4,g0+3.1,CREPI,BL);
   A.b(0,A.L+1.1,0,1.35,g0+3.1,g0+3.42,CREPI,BL);
   const W=fil([A.at(0,1.26),A.at(A.L+1.02,1.26),A.at(A.L+1.02,.02)]);garde(W,0,W.L,g0+3.42,{c:'#6e5048',p:.15,pot:2.2,h:1.05});
   for(const[u,w]of[[0,2.1],[4.2,2.3],[7.9,1.9],[11.8,1.9],[15.6,1],[18.1,2.4],[22,1.3],[25.3,1.3]])A.b(u,w,0,.05,g0+3.42,g0+6.15,CREPI,'#d3cdbe');
   for(let i=0;i<8;i++){const u=.5+i*3.66,y=toitY(A,u,.05);A.b(u,.18,0,.58,y-.62,y-.25,BOIS,'#e2ded4',y-.4,y-.25)}}
  {const o=outils(K,B),L=B.L;for(const[u,w]of[[.05,1.9],[2.3,4.55],[7.25,4.4],[12.05,4.5]])roulant(o,u,w,g0,2.85,u>12?'#7c7e7e':VOLET);for(const u of[1.98,6.9,11.7,16.6])B.b(u,.32,0,.12,g0-.4,g0+3,CREPI,BL);
   for(const u of[17,21.75]){const w=u>21?L-22:4.55;B.b(u,w,.01,.05,g0,g0+2.95,BOIS,'#a8672f');o.vitre(u+.15,w-.3,g0+.1,2.6,.06,.35);for(const s of[0,.5])for(let i=0;i<=3;i++)B.b(u+.13+(w-.3)*(s+i/6)-.0,.05,.062,.1,g0+.08,g0+2.72,METAL,'#d9dad6');for(let j=0;j<4;j++)B.b(u+.13,w-.26,.062,.1,g0+.08+j*.87,g0+.13+j*.87,METAL,'#d9dad6')}
   B.b(-.3,L+.3,0,.5,g0+3,g0+3.16,CREPI,BL);B.b(-.3,L-.3,.42,.5,g0+3.16,g0+4.6,CREPI,BL);B.b(-.3,L-.3,.0,.42,g0+4.45,g0+4.6,CREPI,BL);
   B.b(10,2,.5,.54,g0+3.4,g0+4.45,METAL,'#d8c92a');for(const y of[4.1,3.86,3.68])B.b(10.75,y>4?1:.7,.54,.545,g0+y,g0+y+.07,METAL,'#4a4a30')}
  {const o=outils(K,C);roulant(o,1.55,4.15,g0,3.48,'#a9adae',{p:.1});C.b(1.25,.3,0,.04,g0,g0+3.65,CREPI,BL);C.b(5.7,.3,0,.04,g0,g0+3.65,CREPI,BL);
   for(const[u,w]of[[.73,1.81],[5.6,4.26]])C.b(u,w,0,.07,g0+4.78,g0+7.35,CREPI,'#dedbd3');for(const u of[.95,5.8,9.5]){C.b(u,.4,0,.5,g0+3.95,g0+4.8,CREPI,BL)}C.b(.7,9.6,0,.14,g0+4.45,g0+4.78,CREPI,BL);C.b(4.5,1.05,0,.1,g0+8.77,g0+9.03,BOIS,'#4a3028');for(const y of[8.05,8.3])C.b(4.5,1.05,.06,.09,g0+y,g0+y+.03,METAL,'#d8d8d4');
   for(const u of[.15,C.L-.35]){const y=toitY(C,u,0)-.3;C.b(u,.2,0,.58,y-.25,y,BOIS,'#e2ded4')}}
  {const o=outils(K,D);roulant(o,.9,4.9,g0,3.1,VOLET)}
  },
 // 2069 : « Le Val d'Azur », balcons par groupes, rez-de-chaussée vitré
 vu_azur(){const M=m(10),g=1679.87,W=filDe([M]),BR='#8a6a50',o=outils(K,M),BL='#dcd8cd';
  const balc=(a,b,y,d=1.62)=>{dalleF(W,a,b,g+y-.26,g+y,.02,d,BL,'#cfcabd');const F=fil([M.at(a+.05,.02),M.at(a+.05,d-.06),M.at(b-.05,d-.06),M.at(b-.05,.02)]);garde(F,0,F.L,g+y,{c:BR,p:.16,pot:2,r:.78})};
  for(const[a,b,L]of[[.1,8,[5.95,8.9,11.85]],[13.2,20.4,[5.95,8.9]],[13.2,16.4,[11.85]],[26.9,33,[5.95,8.9]],[30.2,33,[11.85]],[38.2,43.4,[5.95,8.9,11.85]]])for(const y of L)balc(a,b,y);
  // poteaux : béton clair au bord, bois orangé ailleurs
  const pt=(u,y0,y1,k,w,c,l=BOIS)=>M.b(u-w/2,w,k,k+w,g+y0,g+y1,l,c);pt(7.4,3.3,13.7,1.2,.34,'#cfcac0',CREPI);
  for(const[u,y]of[[3.6,3.4],[14.2,0],[17.6,0],[39.6,3.4],[30.6,0]]){const t=toitY(M,u,1.3)-.35-g;pt(u,y,Math.min(t,14.5),1.25,.22,'#8c5232')}
  for(const u of[20.7,26.8]){pt(u,0,toitY(M,u,1.2)-.35-g,1.15,.24,'#8c5232')}
  // séparations de balcon
  for(const[u,L]of[[4.4,[5.95,8.9]],[16.8,[5.95,8.9]],[30,[5.95,8.9]],[41,[5.95,8.9]]])for(const y of L)M.b(u,.07,.02,1.3,g+y,g+y+1.9,BOIS,'#7a4030');
  // rez-de-chaussée vitré entre poteaux clairs
  for(let i=0;i<5;i++){const u=17.75+i*2.96;baie(o,u+.16,2.7,g+.6,4.35,'#3a3d3e',{n:3,k:.1});M.b(u-.14,.3,0,.32,g-.3,g+5.1,CREPI,'#d8d3c8')}M.b(32.4,.3,0,.32,g-.3,g+5.1,CREPI,'#d8d3c8');
  M.b(20.45,6.7,1.2,1.32,g+5.02,g+6.0,BOIS,'#4a2c28');M.ens(20.55,6.5,g+5.04,g+5.98,1.33,['vu_azur']);
  // terrasses latérales sur murs clairs
  for(const[a,b]of[[.1,16.6],[33.2,43.4]]){dalleF(W,a,b,g+3.08,g+3.38,.02,1.68,BL,'#cfcabd');const F=fil([M.at(a+.05,.02),M.at(a+.05,1.6),M.at(b-.05,1.6),M.at(b-.05,.02)]);garde(F,0,F.L,g+3.38,{c:BR,li:[[.94,.09],[.66,.14],[.4,.14],[.14,.14]],pot:2})}
  // muret de pierres sèches, enrochement
  {const u0=10.6,u1=32.6;const n=10,w=(u1-u0)/n;for(let i=0;i<=n;i++){const a=u0+w*i,y=sol(M,Math.min(u1,a),2.3);M.b(a-.06,.12,2.1,2.22,y-.4,g+1.72,BOIS,'#3d2f27');if(i<n)for(let j=0;j<6;j++)M.b(a,w,2.05,2.1,g+.12+j*.26,g+.33+j*.26,BOIS,va('#544032',.2))}X.choc(M,[[u0,1.95],[u1,1.95],[u1,2.45],[u0,2.45]],g-.6,g+1.9)}
  graine(2069);for(let j=0;j<4;j++)for(let i=0;i<10-j;i++){const u=36.3+.68*(i+.5*j)+.12*rn(),k=1.2-.27*j+.08*rn(),r=.5+.12*rn(),y=sol(M,u,1.1)+.14+j*.31*(.72+.05*i),a=rn()*3,c=M.at(u,k),q=va('#80796c',.2),t=1.618,V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(v=>{const f=r*.5*(.86+.24*rn()),X_=v[0]*f*1.35,Z_=v[2]*f;return[c[0]+X_*Math.cos(a)-Z_*Math.sin(a),y+r*.12+v[1]*f*.95,c[1]+X_*Math.sin(a)+Z_*Math.cos(a)]});for(const[i,j,l]of[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]])Q(V[i],V[j],V[l],V[l],PIERRE,sc(q,.92+.14*rn()))}},
 // 2067 : coursives de bois grisé sur la rue haute
 vu_coursive(){const M=m(11),g=1715.78,W=filDe([M]),P='#8f8674',BL='#e4dfd3';
  const cours=(a,b,y,d=1.3)=>{dalleF(W,a,b,g+y-.16,g+y,.02,d,'#9a917f','#8a7f6c',BOIS);const F=fil([M.at(a+.05,.02),M.at(a+.05,d-.05),M.at(b-.05,d-.05),M.at(b-.05,.02)]);garde(F,0,F.L,g+y,{c:P,p:.17,r:.8,pot:2.3,tete:.06});for(let u=a+.5;u<b;u+=2.3)M.b(u,.12,.02,d-.1,g+y-.36,g+y-.16,METAL,'#2c2a29',g+y-.2,g+y-.16)};
  cours(1.7,17.75,5);cours(18.15,37.3,5);
  // coursive basse, escalier, murs des terrasses
  dalleF(W,18.2,37.2,g+2.6,g+2.85,.02,1.75,BL,BL,CREPI);{const F=fil([M.at(18.25,1.6),M.at(37.1,1.6)]);garde(F,0,F.L,g+2.85,{c:P,p:.17,r:.8,h:.8,pot:2.3})}
  {const n=13,u0=7.4,u1=11.6,k0=1.35,k1=2.25;for(let i=0;i<n;i++){const u=u0+(u1-u0)*i/n,y=g+2.75+2.25*(i+1)/n;M.b(u,(u1-u0)/n+.03,k0,k1,y-.05,y,BOIS,va(P,.12));pas(M,u,(u1-u0)/n,k0,k1,y)}
   for(const k of[k0,k1])poutre(M.V(u0,g+2.8,k),M.V(u1,g+5,k),.06,.24,sc(lin(P),.8));poutre(M.V(u0,g+3.75,k1),M.V(u1,g+5.95,k1),.07,.09,P);fin(()=>{for(let i=0;i<24;i++){const u=u0+(u1-u0)*(i+.5)/24,y=g+2.85+2.2*(i+.5)/24;M.b(u,.12,k1-.02,k1+.02,y,y+.95,BOIS,va(P,.2))}});
   M.b(11.6,.9,1.3,2.25,g+4.84,g+5,BOIS,P);for(const u of[11.65,12.4])M.b(u,.1,2.15,2.25,g+2.2,g+6,BOIS,sc(lin(P),.8))}
  for(const[a,b,h]of[[1,6.2,3.05],[6.35,9.4,3.3]]){let y=9e9;for(let u=a;u<=b;u+=1)y=Math.min(y,sol(M,u,2.3));y=Math.min(y,g+2);M.b(a,b-a,2.3,2.5,y-.4,g+h,CREPI,BL);X.choc(M,[[a,2.3],[b,2.3],[b,2.5],[a,2.5]],y-.4,g+h)}
  // consoles de bois rouge sous l'avant-toit
  for(let u=.8;u<37;u+=2.9){const y=toitY(M,u,.1)-.24;M.b(u,.14,0,1.2,y-.22,y,BOIS,'#7a4a34')}},
 // 2056 : deux corps décalés, balcon et escalier de bois
 vu_etages(){const A=m(5),B=m(3),a0=1710.98,b0=1716.15,P='#8f8674',BL='#e4dfd3';
  const balc=(M,a,b,y,d,ends=1)=>{const W=filDe([M]);dalleF(W,a,b,y-.18,y,.02,d,'#9a917f','#8a7f6c',BOIS);const F=ends?fil([M.at(a+.05,.02),M.at(a+.05,d-.05),M.at(b-.05,d-.05),M.at(b-.05,.02)]):fil([M.at(a,d-.05),M.at(b,d-.05)]);garde(F,0,F.L,y,{c:P,p:.17,r:.8,pot:2.2,tete:.06});for(let u=a+.4;u<b;u+=2.2)M.b(u,.12,.02,d-.1,y-.4,y-.18,METAL,'#2c2a29',y-.22,y-.18)};
  balc(A,3.6,A.L,a0+8.72,1.15);balc(A,4.3,A.L,a0+6.2,1.15);
  balc(B,8.9,B.L-.1,b0+1.15,1.15);
  // entrée de garage basse et son palier
  B.b(5.2,.35,.02,2.1,b0-.9,b0+3.55,CREPI,BL);B.b(8.3,.35,.02,2.1,b0-.9,b0+3.55,CREPI,BL);B.b(5.2,3.45,.02,2.1,b0+3.3,b0+3.6,CREPI,BL);B.b(5.5,2.85,.02,.08,b0-.5,b0+3.3,CIMENT,'#8f8b84');
  {const F=fil([B.at(5.25,2.05),B.at(8.6,2.05),B.at(8.6,.05)]);garde(F,0,F.L,b0+3.6,{c:P,p:.17,r:.8,pot:1.7,tete:.06})}
  {const n=8,u0=2.4,u1=5.2;for(let i=0;i<n;i++){const u=u0+(u1-u0)*i/n,y=b0+2.2+1.4*(i+1)/n;B.b(u,(u1-u0)/n+.03,1.1,2.05,y-.05,y,BOIS,va(P,.12));pas(B,u,(u1-u0)/n,1.1,2.05,y)}for(const k of[1.1,2.05])poutre(B.V(u0,b0+2.15,k),B.V(u1,b0+3.55,k),.06,.24,sc(lin(P),.8));poutre(B.V(u0,b0+3.15,2.05),B.V(u1,b0+4.55,2.05),.07,.09,P);fin(()=>{for(let i=0;i<16;i++){const u=u0+(u1-u0)*(i+.5)/16,y=b0+2.25+1.4*(i+.5)/16;B.b(u,.12,2.03,2.07,y,y+.9,BOIS,va(P,.2))}})}
  B.b(.1,5.1,2.15,2.35,Math.min(sol(B,1,2.4),sol(B,4,2.4))-.4,b0+2.5,CREPI,BL);X.choc(B,[[.1,2.15],[8.6,2.15],[8.6,2.35],[.1,2.35]],b0-1,b0+2.5);dalleF(filDe([B]),.1,5.2,b0+1.9,b0+2.1,.02,2.15,'#a8a298');
  for(let u=.9;u<A.L;u+=2.6){const y=toitY(A,u,.1)-.22;A.b(u,.14,0,.55,y-.2,y,BOIS,'#7a4a34')}for(let u=9.4;u<B.L;u+=2.6){const y=toitY(B,u,.1)-.22;B.b(u,.14,0,.55,y-.2,y,BOIS,'#7a4a34')}},
 // 2065 : deux corps clairs, balcons à panneaux sombres, stores
 vu_terrasses(){const g=1719.3,VE='#343a4c',FE='#5a4238';
  for(const[i,D]of[[7,[[.4,.5,2.6],[4.9,.5,5]]],[9,[[.3,.5,2.6],[4.6,.5,5]]]]){const M=m(i),L=M.L,W=filDe([M]),y=g+5.85;
   dalleF(W,.1,L-.1,y-.3,y,.02,1.46,'#d8d1c0','#cdc6b5',CREPI);const F=fil([M.at(.15,.02),M.at(.15,1.4),M.at(L-.15,1.4),M.at(L-.15,.02)]);
   garde(F,0,F.L,y,{c:FE,l:METAL,h:1.02,pot:2.2});{const q=bouts(F,0,F.L);for(let j=1;j<q.length;j++){const a=q[j-1]+.03,b=q[j]-.03,n=Math.max(1,Math.round((b-a)/2.2));for(let t=0;t<n;t++)planche(F,a+(b-a)*t/n+.05,a+(b-a)*(t+1)/n-.05,y+.12,y+.9,-.012,.012,METAL,va(VE,.12),2)}}
   for(const v of[g+1.85,y])for(const u of[L*.5])M.b(u,.05,.02,1.35,v+.05,v+1.75,METAL,'#6d6a60',v+.05,v+1.35);
   // stores repliés
   for(const[u,w]of[[.5,3.4],[5.6,3.6],[9.6,2.8]])for(const v of[g+4.25,g+8.35])if(u+w<L)M.b(u,w,.02,.3,v,v+.16,METAL,'#e4e1d8');
   // rez de terrasse : garde-corps bas au bord du soubassement
   for(const u of[.6,L-.8])M.b(u,.16,.02,.18,g+4.7,g+4.95,METAL,'#d9d7cf')}},
 // 2670 : soubassement de pierre mêlée, couronnement, garage
 vu_soubassement(){const M=m(4),L=M.L,t=1719.75,g=1716.7,o=outils(K,M);
  M.b(-.05,L+.1,-.3,.07,t-.02,t+.1,CIMENT,'#9b7f6e');
  {const F=fil([M.at(.2,-.12),M.at(24.8,-.12)]);garde(F,0,F.L,t+.1,{c:'#6d4a3c',l:METAL,h:.5,li:[[.42,.06]],pot:2.6})}
  M.b(25.1,4,0,.12,g+2.45,g+3,CREPI,'#ddd6c6');for(const u of[25.1,28.75])M.b(u,.35,0,.12,g-.6,g+2.45,CREPI,'#ddd6c6');M.b(25.45,3.3,.005,.03,g-.3,g+2.45,CIMENT,'#7d776c');roulant(o,26.6,2.1,g-.1,2.4,'#3d3a37',{k:.04});
  for(const u of[15.4]){M.b(u,.6,.0,.05,g+1.4,g+2.02,METAL,'#8f9290');for(let i=0;i<7;i++)M.b(u+.04,.52,.05,.075,g+1.44+i*.08,g+1.49+i*.08,METAL,'#d2d3cf')}},
 // 1153 : « Le Gypaète », bardage de bois sur socle noir, loggias en cadre de métal gris
 vu_gypaete(){const g=1698,A=m(1),B=m(3),S=m(2),GR='#66696b',NO='#2b2622',LA='#a5683c';
  const bandes=(M,L)=>{for(const y of L){const n=Math.ceil(M.L/1.5);let a=null;for(let i=0;i<=n;i++){const u=M.L*i/n,ok=i<n&&toitY(M,u+.4,-.1)>g+y+.5;if(ok&&a==null)a=u;if(!ok&&a!=null){M.b(a,u-a,0,.09,g+y,g+y+.14,BOIS,NO);a=null}}}};
  bandes(A,[7.6,10.2,12.8,15.4]);bandes(S,[4.3,7,9.7,12.4,15.1]);bandes(B,[4.3,7,9.7]);bandes(m(4),[4.3,7,9.7]);bandes(m(0),[7.6,10.2]);
  // loggia en cadre : joues, plancher, linteau rampant, garde-corps de lames
  const loggia=(M,a,b,y0,d,L,mil)=>{const e=.3,t=u=>toitY(M,u,.05)-.05;for(const u of[a,...mil,b-e])M.b(u,e,.02,d,g+y0,t(u+e/2),METAL,GR);M.b(a+e,b-a-2*e,.02,d-.02,g+y0,g+y0+.42,METAL,sc(lin(GR),.92));
   {const y1=t(a),y2=t(b);Q(M.V(a,y1-.45,d),M.V(b,y2-.45,d),M.V(b,y2,d),M.V(a,y1,d),METAL,lin(GR));Q(M.V(a,y1,.02),M.V(a,y1,d),M.V(b,y2,d),M.V(b,y2,.02),METAL,lin('#7d7f7f'));Q(M.V(a,y1-.45,.02),M.V(b,y2-.45,.02),M.V(b,y2-.45,d),M.V(a,y1-.45,d),METAL,lin('#55585a'))}
   const X_=[a+e,...mil.flatMap(u=>[u,u+e]),b-e];for(let i=0;i<X_.length;i+=2){const u0=X_[i],u1=X_[i+1];for(const y of L){if(g+y+1.2>t(u1))continue;if(y>y0+1)M.b(u0,u1-u0,.02,d-.08,g+y-.24,g+y,CREPI,'#c9c6be');const F=fil([M.at(u0,d-.1),M.at(u1,d-.1)]);planche(F,0,F.L,g+y+.95,g+y+1.02,-.03,.03,METAL,lin(NO));planche(F,0,F.L,g+y+.06,g+y+.12,-.03,.03,METAL,lin(NO));const n=Math.round(F.L/.14);fin(()=>{for(let j=0;j<n;j++){const s=(j+.5)*F.L/n,k=va(LA,.3),h=1.02+.16*rn();Q(F.V(s-.04,g+y+.05,.04),F.V(s+.04,g+y+.05,.04),F.V(s+.04,g+y+h,.04),F.V(s-.04,g+y+h,.04),BOIS,k);Q(F.V(s+.04,g+y+.05,.03),F.V(s-.04,g+y+.05,.03),F.V(s-.04,g+y+h,.03),F.V(s+.04,g+y+h,.03),BOIS,k)}})}}};
  loggia(A,3.4,7,9.35,1.2,[9.8,12.4],[]);loggia(A,6.85,12.7,7,1.45,[7.45,10.05,12.65],[]);
  {const F=fil([A.at(.9,.55),A.at(6.9,.55)]);A.b(-.05,7.1,.02,.62,g+4.3,g+5,METAL,GR);garde(F,0,F.L,g+5,{c:LA,p:.16,r:.4,h:.95,l:METAL})}
  loggia(B,5.4,14.2,9.7,1.4,[10.15,12.85],[9.6]);
  // auvent d'entrée, poteau oblique, porte vitrée
  {const w=S.L;S.b(-.1,w+3.3,.02,2.6,g+4.3,g+5,METAL,GR);S.b(w-.1,3.2,-.3,.02,g+4.3,g+5,METAL,GR);S.ens(w*.35,2.9,g+4.36,g+4.94,2.62,['vu_gypa']);poutre(S.V(w+2.6,g-.3,1.9),S.V(w+2.2,g+4.35,2),.26,.26,'#a09d96');const o=outils(K,S);baie(o,.4,Math.min(1.8,w-.6),g+.05,2.3,'#2a2c2e',{n:2,k:.05})}
 }}};
