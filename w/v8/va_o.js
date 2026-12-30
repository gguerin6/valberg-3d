// Valberg, route de Combarionne, secteur O : 979 (bâtiment technique du pré), 2580 (maison haute au grand panneau de bois), rangée 2185, 1215, 2184.
// D'après les photos de 2026 prises depuis la route du bas (45 à 145 m, regard seulement, caméras recalées) et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,Q,boite,lin,sc,CREPI,CIMENT,BOIS,METAL,graine,rn}=outil;
const PT=9,ZINC='#c9c9c4';
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,fin,tube,choc}=X,HX=K.hex;
 const haut=(M,e=.18)=>u=>K.yR(...M.at(u,-.06))-e;
 // mur habillé de u0 à u1 : ouvertures ho, fond peint puis dessin
 const mur=(M,y0,ho,c,dessin,o={})=>{const T=haut(M,o.e);peau(M,{u0:o.u0??0,u1:o.u1??M.L,y0,top:T,ho:ho.map(h=>({d:.14,...h})),s:o.s??46,ret:c,dessin:P=>{P.bo(-3,y0-1,M.L+5,30,c);dessin(P,T)}});return T};
 const sale=(P,L,a,b,f='#a39a86',s='#efeadd',n=.7)=>{P.use(0,L,a,b,f,s,n);for(let i=0;i<L*1.4;i++)P.coul(rn()*L,b-.02,.12+rn()*.3,.3+rn()*.8,f,.16)};
 // planches verticales au-dessus d'une ligne b(u)
 const planches=(M,O,T,u0,u1,b,c,ho=[],p=.2)=>{const n=Math.max(1,Math.round((u1-u0)/p)),w=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+i*w,z=Math.min(T(a+.01),T(a+w-.01)),k=.026+.008*rn(),kc=O.va(c,.35),B=[b(a),b(a+w)];let y=null;const bas=(y1)=>O.b(a+.003,w-.006,0,k,B[0],y1,BOIS,kc,B[1],y1);
  const t=ho.filter(h=>h.u<a+w-.02&&h.u+h.w>a+.02);if(!t.length){if(z>Math.max(...B)+.03)bas(z);continue}for(const h of t){bas(h.y);y=h.y+h.h}if(z>y+.03)O.b(a+.003,w-.006,0,k,y,z,BOIS,kc)}};
 const ferme=(O,h,c,o={})=>{const n=o.n??2,w=h.w/n;for(let i=0;i<n;i++)O.volet(h.u+.01+i*w,w-.015,h.y+.01,h.h-.02,o.k??.0,c,{p:.12,pent:i?-1:1})};
 const ouvre=(O,h,l,c,g=1,d=1)=>{if(g)O.volet(h.u-l-.02,l,h.y-.02,h.h+.04,.045,c,{p:.13,pent:1});if(d)O.volet(h.u+h.w+.02,l,h.y-.02,h.h+.04,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.07,c,o);
 // auvent en pente : du mur (y0) au bord (y1), dessus, dessous, rives
 const auvent=(M,u,w,p,y0,y1,c,e=.09,l=METAL)=>{const V=M.V,b=u+w,g=typeof c==='string'?lin(c):c,d=sc(g,.6),q=(a,b,c,d,l,k)=>Q(b,a,d,c,l,k);q(V(u,y1,p),V(b,y1,p),V(b,y0,0),V(u,y0,0),l,g);q(V(u,y0-e,0),V(b,y0-e,0),V(b,y1-e,p),V(u,y1-e,p),BOIS,d);q(V(u,y1-e,p),V(b,y1-e,p),V(b,y1,p),V(u,y1,p),BOIS,d);q(V(u,y0-e,0),V(u,y1-e,p),V(u,y1,p),V(u,y0,0),BOIS,d);q(V(b,y1-e,p),V(b,y0-e,0),V(b,y0,0),V(b,y1,p),BOIS,d);
  const a=y0+.05,z=y1+.05;K.quad(V(b,z,p),V(u,z,p),V(u,a,0),V(b,a,0),5,HX('#f3f6fa'))};
 // garde-corps de fer à barreaux galbés, dalle mince
 const fer=(M,O,u,w,p,y,h=.98,c='#cfcdc6',d='#c9c2ae')=>{const T2=(a,b,r)=>tube([a,b],r,c,0,4);O.b(u-.04,w+.08,0,p+.05,y-.13,y,CIMENT,d);const P=[[u,0],[u,p],[u+w,p],[u+w,0]];for(let i=1;i<4;i++)for(const v of[.07,h])T2(M.V(P[i-1][0],y+v,P[i-1][1]),M.V(P[i][0],y+v,P[i][1]),.014);
  const g=(x,k,a,b)=>tube([M.V(x,y+.07,k),M.V(x+a*.09,y+.27,k+b*.09),M.V(x+a*.03,y+.6,k+b*.03),M.V(x,y+h,k)],.0075,c,0,3);for(let i=0,n=Math.round(w/.2);i<=n;i++)g(u+w*i/n,p,0,1);for(let i=1,n=Math.round(p/.2);i<n;i++){g(u,p*i/n,-1,0);g(u+w,p*i/n,1,0)}neige(M,u+.05,w-.1,.03,p-.05,y,.06)};
 const loc=(M,x,z)=>{const a=M.at(0,0),b=M.at(1,0),D=[b[0]-a[0],b[1]-a[1]],q=[x-a[0],z-a[1]];return[q[0]*D[0]+q[1]*D[1],q[0]*M.o[0]+q[1]*M.o[1]]};
 // repère recalé sur un point du monde : les ouvertures restent en place si le mur est allongé vers sa voisine ; g et L : bouts du mur
 const cale=(M,x,z)=>{const s=loc(M,x,z)[0];return{...M,g:-s,L:M.L-s,at:(u,k=0)=>M.at(u+s,k),V:(u,y,k=0)=>M.V(u+s,y,k)}};
 const lint=(O,h,c,e=.12,g=.18)=>O.b(h.u-e,h.w+2*e,-.02,.07,h.y+h.h,h.y+h.h+g,BOIS,O.va(c));
 // tuyau de gouttière coudé
 const garde=(p,h=.9,c='#8f8c86')=>{for(const v of[.08,h])tube(p.map(q=>[q[0],q[1]+v,q[2]]),.018,c,0,5);fin(()=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(l/.13));for(let j=0;j<=n;j++){const f=j/n,x=a[0]+(b[0]-a[0])*f,z=a[2]+(b[2]-a[2])*f;tube([[x,a[1]+.08,z],[x,a[1]+h,z]],.008,c,0,3)}}})};
 return{
 // --- 979 : crépi clair sur pied de ciment, pignons de planches sombres, porte de service sur dalle, trois petites fenêtres au levant ---
 vo_979(){graine(979);const CR='#ddd5c5',GP='#8b857b',BR='#33241d',LI='#4b3227',YB=1633.45,Y=1636.12,pied=(P,L)=>{sale(P,L,YB,1636.4,'#a99f8e','#efe9dc',.6);P.bo(-1,1630,L+2,YB-1630,GP);P.use(0,L,1631.2,YB,'#6f695f','#a59f94',1.3)};
  const chev=(M,O,T,n)=>{for(let i=0;i<n;i++){const u=.1+(M.L-.3)*i/(n-1);O.b(u,.11,0,.5,T(u)-.2,T(u)-.04,BOIS,O.va(BR))}};
  {const M=m(0),O=outils(K,M),L=M.L,p={u:1.4,w:1.1,y:1632.94,h:2.15,c:CR,fond:'#cfcdc6'},f={u:3.05,w:2.85,y:1634.45,h:.56,c:'#4b3227'},T=mur(M,1630.6,[p,f],CR,P=>{pied(P,L);P.bo(-1,Y,L+2,6,'#241813');P.fend(4.0,1634.05,.7,-.6,.012,'#5d5348')});
   planches(M,O,T,0,L,()=>Y,BR,[],.17);O.b(0,L,0,.09,Y-.1,Y+.04,BOIS,LI);
   // porte de service blanche, deux vantaux ; bande vitrée à montants, sous deux linteaux décalés
   for(const x of[0,.55])O.b(p.u+x+.015,.52,-.1,-.05,p.y+.02,p.y+p.h-.03,METAL,'#dbd9d2');O.b(p.u+.62,.05,-.05,-.01,p.y+.95,p.y+1.1,METAL,'#3a3835');
   O.vitre(f.u,f.w,f.y,f.h,-.1,.2);for(let i=0;i<=5;i++)O.b(f.u+(f.w-.07)*i/5,.07,-.12,-.05,f.y,f.y+f.h,BOIS,O.va('#6a4b38'));fin(()=>{for(let i=1;i<20;i++)tube([M.V(f.u+f.w*i/20,f.y,-.03),M.V(f.u+f.w*i/20,f.y+f.h,-.03)],.009,'#5b5750',0,3)});
   O.b(p.u-.25,1.55,0,.13,p.y+p.h,p.y+p.h+.22,BOIS,LI);O.b(2.72,3.42,0,.13,f.y+f.h,f.y+f.h+.2,BOIS,LI);for(const x of[f.u-.12,f.u+f.w])O.b(x,.12,0,.1,f.y-.08,f.y+f.h,BOIS,LI);O.b(f.u-.05,f.w+.1,-.02,.08,f.y-.08,f.y,BOIS,LI);
   // dalle de béton sur piles, garde-corps de fer ; elle tourne l'angle du levant
   const h=1632.86;O.b(-1.25,4.1,0,1.3,h-.2,h,CIMENT,'#a8a197');O.b(2.55,.28,.05,1.25,1630.9,h-.2,CIMENT,'#8f897f');O.b(-1.2,.22,1.05,1.27,1630.6,h-.2,CIMENT,'#a39c92');neige(M,-1.2,4.0,.05,1.25,h,.08);
   const N=m(1),S=outils(K,N);S.b(N.L-3.6,3.6,0,1.25,h-.2,h,CIMENT,'#a8a197');S.b(N.L-3.5,.22,1.0,1.22,1630.6,h-.2,CIMENT,'#a39c92');neige(N,N.L-3.55,3.5,.05,1.2,h,.08);
   garde([N.V(N.L-2.9,h,1.2),M.V(-1.2,h,1.25),M.V(1.2,h,1.25)]);choc(M,[[2.8,0],[2.8,1.3],[-1.25,1.3],[-1.25,-3.6],[0,-3.6]],1630,h+.9);chev(M,O,T,6)}
  {const M=m(1),O=outils(K,M),L=M.L,F=[1.15,3.57,6.0].map(u=>({u,w:.62,y:1634.4,h:.72,c:'#8a6248'})),T=mur(M,1630.4,F,CR,P=>pied(P,L));
   for(const h of F){O.b(h.u,h.w,-.13,-.09,h.y,h.y+h.h,BOIS,'#b39a76');for(const x of[h.u-.06,h.u+h.w-.04])O.b(x,.1,-.08,.05,h.y-.05,h.y+h.h,BOIS,O.va('#7b523b'));O.b(h.u-.06,h.w+.12,-.08,.06,h.y-.08,h.y,BOIS,O.va('#7b523b'));O.b(h.u-.2,h.w+.4,-.02,.1,h.y+h.h,h.y+h.h+.17,BOIS,O.va(LI));for(const x of[.2,.4])O.b(h.u+x,.03,-.09,-.04,h.y,h.y+h.h,BOIS,O.va('#7b523b'))}
   O.b(9.3,.34,0,.14,1633.9,1634.3,METAL,'#b9b8b2');O.b(0,L,0,.1,1635.98,T(L/2)+.02,BOIS,O.va(LI));chev(M,O,T,12)}
  {const M=m(3),O=outils(K,M),L=M.L,T=mur(M,1631,[],CR,P=>pied(P,L));O.b(0,L,0,.1,1635.98,T(L/2)+.02,BOIS,O.va(BR));chev(M,O,T,12)}
  {const M=m(2),O=outils(K,M),L=M.L,T=mur(M,1630.8,[],CR,P=>{pied(P,L);P.bo(-1,Y,L+2,6,'#241813')});planches(M,O,T,0,L,()=>Y,BR,[],.17);chev(M,O,T,6)}
  // mur de béton gris sous la route, vu de la vallée
  {const M=m(1),p=[[-927,-793.5],[-924,-790],[-921,-786.5],[-918,-783],[-915,-779.5]];let lo=1e9,hi=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[d[1],-d[0]],c=[(a[0]+b[0])/2,(a[1]+b[1])/2],g=s=>K.hAt(c[0]+o[0]*s,c[1]+o[1]*s),y0=Math.min(g(-1.2),g(1.2))-.4,y1=Math.max(Math.max(g(-1.2),g(1.2))+.15,y0+1.35);lo=Math.min(lo,y0);hi=Math.max(hi,y1);
   boite([a[0]-o[0]*.13,a[1]-o[1]*.13],d,o,l,.26,y0,y1,CIMENT,sc(lin('#8c8a86'),.95+.1*rn()));K.box([a[0]-o[0]*.13,a[1]-o[1]*.13],d,o,l,.26,y1-.03,y1+.07,5,HX('#f3f6fa'))}choc(M,p.map(q=>loc(M,...q)),lo,hi)}
 },
 // --- 2580 : murs clairs, grand panneau de bois rouge en trapèze au pignon nord, fenêtres à volets clos au levant ---
 vo_2580(){graine(2580);const CR='#e4ddcd',BR='#64382a',VO='#6c3a2b',GP='#8a8377';
  {const M=m(0),O=outils(K,M),L=M.L,a={u:1.95,w:1.15,y:1655.8,h:1.1,c:CR,fond:VO},b={u:5.8,w:.7,y:1656.15,h:.85,c:CR},c={u:8.6,w:.65,y:1656.4,h:.9,c:CR},d={u:11.05,w:.65,y:1659.3,h:.7},x1=L-1.7,yb=1658.05,bas=u=>u<2.1?1660.6-(u-.05)*(1660.6-yb)/2.05:u>x1?yb+(u-x1)*2.5/1.45:yb,T=mur(M,1651.6,[a,b,c,d],CR,(P,T)=>{sale(P,L,1652.5,1658,'#aaa08d','#f1ecdf',.7);const q=[[.05,1660.6],[2.1,yb],[x1,yb],[L-.1,1660.7],[L-.1,1666],[.05,1666]];P.poly(P.bord(q,.004),'#3f2018');P.coul(L-1.2,1660,.3,2.2,'#a39a86',.2)});
   planches(M,O,T,.05,L-.1,bas,BR,[d],.19);ferme(O,a,VO);for(const h of[b,c])fenetre(O,h,'#5d3a2b',{v:1,sd:.2});fenetre(O,d,'#d9d2c4',{sd:.3});for(const h of[a,b,c])lint(O,h,'#4a2c20',.17,.16);
   for(const f of[.03,.22,.42,.62,.8,.97])O.b(L*f-.08,.16,0,.5,T(L*f)-.24,T(L*f)-.05,BOIS,O.va('#4a2c20'))}
  {const M=m(1),O=outils(K,M),L=M.L,F=[[1.45,1658.35,1.25],[5.2,1658.45,1.3],[1.7,1655.4,1.3],[5.45,1655.4,1.35]].map(([u,y,h])=>({u,y,h,w:1.1,c:CR,fond:VO})),p={u:3.3,w:.75,y:1652.7,h:1.35,c:GP,fond:'#2a211c'},T=mur(M,1650.6,[...F,p],CR,P=>{sale(P,L,1654.5,1660,'#aaa08d','#f1ecdf',.7);P.bo(-1,1650,L+2,4.35,GP);P.use(0,L,1651.5,1654.35,'#645e54','#a59d90',1.6)});
   for(const h of F){ferme(O,h,VO);lint(O,h,'#4a2c20',.14,.15);O.b(h.u-.05,h.w+.1,-.02,.07,h.y-.07,h.y,CIMENT,'#c9c1b0')}lint(O,p,'#4a3a30',.12,.14);
   for(let i=0;i<8;i++){const u=.1+(L-.3)*i/7;O.b(u,.13,0,.5,T(u)-.2,T(u)-.04,BOIS,O.va('#4a2c20'))}
   // contrefort évasé à l'angle aval
   const V=M.V,k=lin(CR),y0=1651,y1=1657,e=1.1,w=.55;Q(V(0,y0,e),V(w,y0,e),V(w,y1,.02),V(0,y1,.02),CREPI,k);Q(V(w,y0,e),V(w,y0,0),V(w,y1,0),V(w,y1,.02),CREPI,k);Q(V(0,y0,0),V(0,y0,e),V(0,y1,.02),V(0,y1,0),CREPI,k);choc(M,[[0,e],[w,e]],y0,1654)}
 },
 // --- 1215 : maison blanche à balcon, et bout de la grange de pierre qui continue le 2184 ---
 vo_1215(){graine(1215);const BL='#e6e0d3',GR='#a3988a',GS='#8b867e',VO='#6e3b2c',S=6.95;const M=cale(m(1),-862.13,-729.11),O=outils(K,M),L=M.L;
  {const p={u:.7,w:1.8,y:1638.28,h:2.2,c:BL},g={u:4.65,w:1.75,y:1639.45,h:1.1,c:BL},f={u:1.7,w:1.0,y:1636.55,h:1.05,c:BL},q={u:4.95,w:.42,y:1636.75,h:.75,c:BL,fond:VO},T=mur(M,1633.2,[p,g,f,q],BL,P=>{sale(P,S,1634.3,1641.3,'#a9a08f','#f2ede2',.9);P.use(0,S,1636.3,1638.2,'#978f82','#efe9dc',.6)},{u0:M.g,u1:S});
   fenetre(O,p,'#5b3a2c',{bas:4,sd:.35});ouvre(O,p,.38,VO,1,0);fenetre(O,g,'#5b3a2c',{v:3,sd:.35});ouvre(O,g,.6,VO,1,0);fenetre(O,f,'#8b8780',{sd:.35});ferme(O,q,VO,{n:1});for(const h of[g,f])O.b(h.u-.06,h.w+.12,-.02,.07,h.y-.07,h.y,CIMENT,'#cfc8ba');
   fer(M,O,.55,3.5,1.0,1638.2,.95,'#a58a7a','#ddd7ca');for(let i=0;i<7;i++){const u=.1+(S-.35)*i/6;O.b(u,.12,0,.5,T(u)-.2,T(u)-.04,BOIS,O.va('#6a5444'))}}
  {const w={u:8.0,w:.78,y:1636.6,h:1.3,c:'#b9b1a4',fond:'#3a3d40'},t={u:8.38,w:.5,y:1638.75,h:.5,c:GS,fond:'#211c19'};mur(M,1633.2,[w,t],GR,P=>{P.use(S,L,1634,1637.9,'#7d7365','#c0b6a6',1.6);P.bo(S-1,1637.9,L-S+2,6,GS);P.use(S,L,1637.9,1640.5,'#6f6a63','#a5a099',1.2);P.bo(7.8,1636.4,1.2,1.55,'#b5ad9f',.6);P.chute([[7.2,1635.6],[7.8,1635.4],[8.1,1636.1],[7.5,1636.4]],'#8b8071')},{u0:S});ferme(O,w,'#54585b');O.b(t.u-.1,.7,-.02,.06,t.y+t.h,t.y+t.h+.12,BOIS,'#4a3a30')}
  // descente de zinc coudée, à la limite des deux couvertures
  tube([M.V(6.8,1641.2,.55),M.V(7.25,1639.75,.12),M.V(7.18,1639.5,.1),M.V(7.18,1634.4,.1)],.06,ZINC,0,8)},
 // --- 2184 : grange de pierre enduite, fenêtre cernée de blanc, porte et grande baie sombres au pré ---
 vo_2184(){graine(2184);const GR='#a69b8c',GS='#8d8880';const M=cale(m(1),-869.94,-737.37),O=outils(K,M),L=M.L,p={u:.2,w:.85,y:1634.5,h:1.75,c:'#8f8576',fond:'#1f1a17'},b={u:1.7,w:1.6,y:1634.5,h:1.7,c:'#8f8576',fond:'#251a16'},w={u:3.1,w:.95,y:1636.95,h:1.25,c:'#ddd8cd'},t={u:3.5,w:.48,y:1638.8,h:.42,c:GS,fond:'#211c19'},T=mur(M,1633.2,[p,b,w,t],GR,P=>{P.use(M.g,L,1634.3,1638.1,'#7b7163','#c6bcac',1.8);P.poly(P.bord([[-3,1638.05],[2.4,1637.95],[4.9,1638.3],[L+1,1637.9],[L+1,1645],[-3,1645]],.12),GS);P.use(M.g,L,1638.2,1640,'#6f6a63','#a8a39b',1.2);
    P.poly(P.bord([[2.6,1636.5],[4.55,1636.5],[4.6,1638.55],[2.65,1638.5]],.07),'#dbd6ca');P.chute([[.9,1636.6],[1.9,1636.5],[2.1,1637.3],[1.2,1637.6]],'#8b8071');P.chute([[5.2,1635.2],[6.6,1635.0],[6.9,1636.1],[5.6,1636.4]],'#90866f');P.coul(3.5,1638.8,.4,1.8,'#6f675b',.25)},{u0:M.g});
   fenetre(O,w,'#77736b',{sd:.3});for(const h of[p,b])lint(O,h,'#5a4636',.14,.15);O.ais(p.u+.03,p.w-.06,p.y,p.h-.05,-.09,'#33261f',.15);O.b(t.u-.1,.7,-.02,.06,t.y+t.h,t.y+t.h+.1,BOIS,'#4a3a30');
   for(let i=0;i<9;i++){const u=M.g+.1+(L-M.g-.3)*i/8;O.b(u,.11,0,.45,T(u)-.18,T(u)-.04,BOIS,O.va('#5a4a3e'))}},
 // --- 2185 : bas blanc, haut de planches presque noires ; appentis de planches sur toute la longueur, aile basse au sud ---
 vo_2185(){graine(2185);const BL='#e6e0d3',BR='#35251d',VO='#6e4233',Y=1637.8;const M=m(1),O=outils(K,M),L=M.L,V=M.V,p={u:3.05,w:1.85,y:1636.15,h:1.5,c:BL},a={u:7.35,w:.9,y:1636.5,h:1.1,c:BL},b={u:9.1,w:1.0,y:1636.55,h:1.1,c:BL,fond:VO},c={u:10.85,w:.55,y:1636.55,h:1.1,c:BL};
  const T=mur(M,1633,[p,a,b,c],BL,P=>{sale(P,L,1636,Y,'#a9a08f','#f2ede2',.8);P.bo(5.3,1636,1.8,Y-1636,'#efeadf');P.bo(2.75,Y,L,8,'#241914');P.bo(-1,1637.95,3.75,8,'#241914')});
  planches(M,O,T,2.75,L,()=>Y,BR,[],.2);planches(M,O,u=>Math.min(T(u),T(1)),0,2.75,()=>1637.95,BR,[],.2);fenetre(O,p,'#5b3f31',{v:3,bas:3,sd:.35});fenetre(O,a,'#5b3f31',{sd:.35});ferme(O,b,VO);fenetre(O,c,'#5b3f31',{v:1,sd:.35});ouvre(O,a,.42,'#d8d2c5',0,1);
  for(let i=0;i<9;i++){const u=2.9+(L-3.1)*i/8;O.b(u,.12,0,.5,T(u)-.2,T(u)-.04,BOIS,O.va(BR))}
  // appentis : couverture claire en pente douce, façade de planches grises, porte verte, baie ouverte
  auvent(M,3.2,L-3.2,2.35,1636.05,1635.62,'#a49a8c',.1,CIMENT);const g=u=>K.hAt(...M.at(u,2.6))-.15,mr=(u,w,c)=>{const n=Math.round(w/.17);for(let i=0;i<n;i++)O.b(u+w*i/n+.003,w/n-.006,2.08,2.11+.01*rn(),g(u),1635.55,BOIS,O.va(c,.35))};
  mr(3.95,2.6,'#746d62');O.b(3.3,.62,2.07,2.12,g(3.5),1635.45,BOIS,O.va('#33483f'));mr(11.3,L-11.35,'#746d62');for(const u of[3.2,6.55,8.9,11.2,L-.12])O.b(u,.12,2.0,2.13,g(u),1635.6,BOIS,O.va('#4d4036'));
  Q(V(6.6,g(7),1.2),V(11.2,g(11),1.2),V(11.2,1635.7,1.2),V(6.6,1635.7,1.2),BOIS,[.012,.01,.009]);mr(6.7,4.45,'#4d463e');
  {const e=(u,s)=>{const q=[V(u,g(u),0),V(u,g(u),2.1),V(u,1635.55,2.1),V(u,1635.95,0)];s?Q(q[1],q[0],q[3],q[2],BOIS,lin('#6b645a')):Q(q[0],q[1],q[2],q[3],BOIS,lin('#6b645a'))};e(3.22,0);e(L-.02,1)}
  choc(M,[[3.2,0],[3.2,2.12],[L,2.12],[L,0]],1633,1636);
  // aile basse : petit auvent de tôle claire sur planches rouges
  auvent(M,-.2,2.9,1.2,1636.95,1636.62,'#d9d8d3',.07);{const h=u=>K.hAt(...M.at(u,1.2))-.1,n=14;for(let i=0;i<n;i++)O.b(2.6*i/n,2.6/n-.008,.98,1.01,h(1.3),1636.6,BOIS,O.va('#6b2c25',.3));choc(M,[[0,1.0],[2.6,1.0]],1634,1636.6)}
 }
 }};
