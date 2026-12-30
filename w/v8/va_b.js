// Valberg, rue Saint-Jean, secteur B : 568, 1934 (rondins), 538 et 1935 (une seule maison), 545, 1653, 1670 (palissade), 698 (garage), 696, 729 et 1646, 1042.
// D'après les photos de rue de 2026 (regard seulement, caméras recalées) et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,Q,boite,lin,sc,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const PT=9,ZINC='#8a8d8d',GRISP=['#8d8a83','#7d7a73','#9b978e','#757169','#a39c90','#87807a'];
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{neige,fin,tube,choc}=X,HX=K.hex,quad=K.quad;
 const haut=(M,e=.18)=>u=>K.yR(...M.at(u,-.06))-e;
 // mur habillé : ouvertures ho, fond peint puis dessin
 const mur=(M,y0,ho,c,dessin,e)=>{const T=haut(M,e);peau(M,{u0:0,u1:M.L,y0,top:T,ho:ho.map(h=>({d:.14,...h})),s:52,ret:c,dessin:P=>{P.bo(-1,y0-1,M.L+2,30,c);dessin(P,T)}});return T};
 const sale=(P,L,a,b,f='#a39a86',s='#efeadd',n=.7)=>{P.use(0,L,a,b,f,s,n);for(let i=0;i<L*1.4;i++)P.coul(rn()*L,b-.02,.12+rn()*.3,.3+rn()*.8,f,.16)};
 // rangs horizontaux (rondins ou planches) de y0 au toit, percés des trous ho
 const rangs=(M,O,T,u0,u1,y0,y1,c,ho=[],p=.2,e=.055)=>{const N=Math.max(2,Math.round((u1-u0)/.1)),S=[...Array(N+1)].map((_,i)=>u0+(u1-u0)*i/N);for(let y=y0;y<y1;y+=p){const t=Math.min(y+p-.012,y1);let a=null;const seg=[];S.forEach((u,i)=>{const ok=T(u)>y+p*.7;if(ok&&a===null)a=u;if(a!==null&&(!ok||i===N)){if(u-a>.15)seg.push([a,u]);a=null}});
  let R_=seg;for(const h of ho)if(h.y<t-.03&&h.y+h.h>y+.03)R_=R_.flatMap(([a,b])=>h.u>=b||h.u+h.w<=a?[[a,b]]:[[a,h.u],[h.u+h.w,b]].filter(s=>s[1]-s[0]>.04));
  for(const[a,b]of R_)O.b(a,b-a,0,e*(.82+.18*rn()),y,t,BOIS,O.va(c,.3))}};
 // bardage de planches verticales au-dessus de y0
 const bardage=(M,O,T,u0,u1,y0,c,ho=[],p=.2)=>{const n=Math.round((u1-u0)/p),w=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+i*w,z=Math.min(T(a+.01),T(a+w-.01)),k=.026+.008*rn(),kc=O.va(c,.4);let y=y0;for(const h of ho.filter(h=>h.u<a+w-.02&&h.u+h.w>a+.02).sort((x,y)=>x.y-y.y)){if(h.y>y+.02)O.b(a+.003,w-.006,0,k,y,h.y,BOIS,kc);y=Math.max(y,h.y+h.h)}if(z>y+.03)O.b(a+.003,w-.006,0,k,y,z,BOIS,kc)}};
 // têtes de rondins croisés à un angle
 const tetes=(O,u,y0,y1,c,f=()=>.2)=>fin(()=>{for(let y=y0;y<y1;y+=.2)O.b(u,.15,-.02,f(y),y,y+.18,BOIS,O.va(c,.25))});
 const ferme=(O,h,c,o={})=>{const n=o.n??2,w=h.w/n;for(let i=0;i<n;i++)O.volet(h.u+.01+i*w,w-.015,h.y+.01,h.h-.02,o.k??.0,c,{p:.12,pent:i?-1:1})};
 const ouvre=(O,h,l,c,g=1,d=1)=>{if(g)O.volet(h.u-l-.02,l,h.y-.02,h.h+.04,.045,c,{p:.13,pent:1});if(d)O.volet(h.u+h.w+.02,l,h.y-.02,h.h+.04,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.07,c,o);
 const descente=(M,u,y0,y1,c=ZINC,k=.09)=>tube([M.V(u,y1,k+.3),M.V(u,y1-.35,k),M.V(u,y0,k)],.045,c,0,6);
 // auvent en pente : du mur (y0) au bord (y1), dessus, dessous, rives
 const auvent=(M,u,w,p,y0,y1,c,e=.09,l=METAL)=>{const V=M.V,b=u+w,g=typeof c==='string'?lin(c):c,d=sc(g,.6),q=(a,b,c,d,l,k)=>Q(b,a,d,c,l,k);q(V(u,y1,p),V(b,y1,p),V(b,y0,0),V(u,y0,0),l,g);q(V(u,y0-e,0),V(b,y0-e,0),V(b,y1-e,p),V(u,y1-e,p),BOIS,d);q(V(u,y1-e,p),V(b,y1-e,p),V(b,y1,p),V(u,y1,p),BOIS,d);q(V(u,y0-e,0),V(u,y1-e,p),V(u,y1,p),V(u,y0,0),BOIS,d);q(V(b,y1-e,p),V(b,y0-e,0),V(b,y0,0),V(b,y1,p),BOIS,d);
  const a=y0+.05,z=y1+.05;K.quad(V(b,z,p),V(u,z,p),V(u,a,0),V(b,a,0),5,HX('#f3f6fa'))};
 // balcon de bois : solives, plancher, garde-corps de planches (l large, pas)
 const balcon=(M,O,u,w,p,y,h,c,o={})=>{const pa=o.p??.16,l=o.l??.13,{b}=O;b(u,w,0,p,y-.1,y,o.dalle?CIMENT:BOIS,o.dalle??O.va(c));if(!o.dalle)for(let i=0,n=Math.round(w/1.2);i<=n;i++)b(u+(w-.12)*i/n,.12,0,p-.03,y-.28,y-.1,BOIS,O.va(c));
  b(u,w,p-.07,p+.02,y+h-.06,y+h,BOIS,O.va(c));b(u,w,p-.05,p-.01,y+.1,y+.17,BOIS,O.va(c));for(let i=0,n=Math.max(1,Math.round(w/1.9));i<=n;i++)b(u+(w-.09)*i/n,.09,p-.08,p,y,y+h,BOIS,O.va(c));
  if(o.lisses)for(let j=1;j<=o.lisses;j++){const v=y+h*(j-.35)/o.lisses;b(u,w,p-.02,p+.012,v-.06,v+.06,BOIS,O.va(c));for(const x of[u,u+w-.03])b(x,.03,0,p,v-.06,v+.06,BOIS,O.va(c))}
  else fin(()=>{for(let x=u+pa/2;x<u+w-l/2;x+=pa)b(x-l/2,l,p-.01,p+.015,y+.03,y+h-.07,BOIS,O.va(c,.3));for(const x of[u,u+w-.025])for(let k=pa/2;k<p-l/2;k+=pa)b(x,.025,k-l/2,k+l/2,y+.03,y+h-.07,BOIS,O.va(c,.3))});
  for(const x of[u,u+w-.06])b(x,.06,0,p,y+h-.06,y+h,BOIS,O.va(c));neige(M,u+.05,w-.1,.03,p-.1,y,.07)};
 // garde-corps de fer à barreaux galbés, dalle mince
 const fer=(M,O,u,w,p,y,h=.98,c='#cfcdc6',d='#c9c2ae')=>{const T2=(a,b,r)=>tube([a,b],r,c,0,4);O.b(u-.04,w+.08,0,p+.05,y-.13,y,CIMENT,d);const P=[[u,0],[u,p],[u+w,p],[u+w,0]];for(let i=1;i<4;i++)for(const v of[.07,h])T2(M.V(P[i-1][0],y+v,P[i-1][1]),M.V(P[i][0],y+v,P[i][1]),.014);
  const g=(x,k,a,b)=>tube([M.V(x,y+.07,k),M.V(x+a*.09,y+.27,k+b*.09),M.V(x+a*.03,y+.6,k+b*.03),M.V(x,y+h,k)],.0075,c,0,3);for(let i=0,n=Math.round(w/.2);i<=n;i++)g(u+w*i/n,p,0,1);for(let i=1,n=Math.round(p/.2);i<n;i++){g(u,p*i/n,-1,0);g(u+w,p*i/n,1,0)}neige(M,u+.05,w-.1,.03,p-.05,y,.06)};
 // porte de garage : vantaux de bois sombre, cadre d'acier, bande vitrée en haut
 const garage=(O,h,n,c,a='#8f9290')=>{const w=h.w/n,k=-.07,v=.42,t=h.y+h.h;for(let i=0;i<n;i++){const u=h.u+i*w;O.ais(u+.05,w-.1,h.y+.05,h.h-v-.08,k,c,.16);O.vitre(u+.05,w-.1,t-v,v-.05,k-.01,.3);for(const x of[u+.005,u+w-.055])O.b(x,.05,k-.03,k+.02,h.y+.02,t-.01,METAL,a);for(const y of[h.y+.02,t-v-.05,t-.06])O.b(u+.005,w-.01,k-.03,k+.02,y,y+.05,METAL,a)}};
 // --- repère du monde : [x,z] vers [u,k], et chemin de points du monde ---
 const loc=(M,x,z)=>{const a=M.at(0,0),b=M.at(1,0),D=[b[0]-a[0],b[1]-a[1]],q=[x-a[0],z-a[1]];return[q[0]*D[0]+q[1]*D[1],q[0]*M.o[0]+q[1]*M.o[1]]};
 const marche=(p,pas,f)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/pas)),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(let j=0;j<n;j++)f([a[0]+d[0]*L*j/n,a[1]+d[1]*L*j/n],d,L/n,i===p.length-1&&j===n-1)}};
 // lisse de rondins : poteaux et deux lisses, comme partout dans la rue
 const lisse=(M,p,h=.95,c='#8b7a60')=>{const g=(q)=>K.hAt(q[0],q[1]),po=q=>tube([[q[0],g(q)-.3,q[1]],[q[0],g(q)+h+.08,q[1]]],.065,c,0,7);marche(p,2.3,(a,d,l,fini)=>{const e=[a[0]+d[0]*l,a[1]+d[1]*l];po(a);if(fini)po(e);for(const v of[h*.45,h*.9])tube([[a[0],g(a)+v,a[1]],[e[0],g(e)+v,e[1]]],.05,c,0,6)});const y=p.map(g);choc(M,p.map(q=>loc(M,...q)),Math.min(...y)-1,Math.max(...y)+h)};
 // mur bas de pierres : corps, puis moellons en assises irrégulières sur les deux faces
 const muret=(M,p,ht,ep=.35,cols=GRISP,t_=1)=>{let lo=1e9,hi=-1e9;marche(p,1.1,(a,d,l)=>{const o=[d[1],-d[0]],A=[a[0]-o[0]*ep/2,a[1]-o[1]*ep/2],c=[a[0]+d[0]*l/2,a[1]+d[1]*l/2],g=Math.min(K.hAt(c[0]+o[0]*.6,c[1]+o[1]*.6),K.hAt(c[0]-o[0]*.6,c[1]-o[1]*.6))-.25,t=ht(c,g+.25);lo=Math.min(lo,g);hi=Math.max(hi,t);boite(A,d,o,l+.01,ep,g,t-.05,CIMENT,lin('#8b867c'));
   fin(()=>{for(let y=g+.1,j=0;y<t-.04;j++){const h=Math.min(t-y,(.15+.1*rn())*t_);for(let s=-.02;s<l-.04;){const w=Math.min(l-s,(.22+.3*rn())*t_);boite([A[0]+d[0]*(s+.008)-o[0]*(.02+.03*rn()),A[1]+d[1]*(s+.008)-o[1]*(.02+.03*rn())],d,o,Math.max(.03,w-.016),ep+.05+.03*rn(),y,y+h-.016,PIERRE,sc(lin(cols[rn()*cols.length|0]),.85+.3*rn()));s+=w}y+=h}});const N=[a[0]-o[0]*ep/2,a[1]-o[1]*ep/2];K.box(N,d,o,l,ep,t-.03,t+.06,5,HX('#f3f6fa'))});choc(M,p.map(q=>loc(M,...q)),lo,hi)};
 return{
 // --- 568 : chalet de rondins brun-rouge, grand débord, base maçonnée, balcon au pignon aval ---
 vb_568(){graine(568);const BR='#54251b',BA='#3d1f18';
  {const M=m(2),O=outils(K,M),L=M.L,yb=1678.6,f={u:2.35,w:.95,y:1682.0,h:.92,c:'#c9c2b2',fond:'#3a1f18'},g={u:5.6,w:.42,y:1682.5,h:.34,c:'#c9c2b2',fond:'#2b2522'},T=mur(M,yb,[f,g],'#d6cfbf',P=>{sale(P,L,1680,1683);P.bo(-1,1683,L+2,9,'#2f1812')});
   rangs(M,O,T,0,L,1683.0,1692,BR,[],.2);ferme(O,f,BR);
   tetes(O,-.15,1683.0,T(.05)-.1,BR,y=>y<1684.6?.2:.2+(y-1684.6)*.42);tetes(O,L,1683.0,T(L-.05)-.1,BR,y=>y<1684.6?.2:.2+(y-1684.6)*.42);
   balcon(M,O,.05,5.0,1.0,1683.15,1.1,BA,{p:.17,l:.15});}
  {const M=m(1),O=outils(K,M),L=M.L,T=mur(M,1680.2,[],'#2f1812',P=>{});rangs(M,O,T,0,L,1682.5,1694,BR,[],.2);tetes(O,-.15,1682.7,T(.05)-.1,BR);tetes(O,L,1682.7,T(L-.05)-.1,BR);
   const y=Math.min(1685.95,T(1.2)-.1);auvent(M,1.3,8.2,2.1,y,y-.42,'#6e4a40',.12);for(const u of[1.5,5.3,9.2])tube([M.V(u,y-1.3,.06),M.V(u,y-.42,1.6)],.055,BA,0,6);
   lisse(M,[[-1804.5,-1746.5],[-1797.5,-1740.5],[-1789,-1731]]);}
 },
 // --- 1934 : rondins, tôle grise, porte-fenêtre et lattes au pignon, long pan aveugle sur la rue ---
 vb_1934(){graine(1934);const BR='#613222',SO='#33201a';
  {const M=m(1),O=outils(K,M),L=M.L,v={u:2.9,w:1.1,y:1684.55,h:.8,fond:SO},w={u:7.4,w:1.3,y:1683.7,h:1.05,c:'#5a3526'},p={u:5.5,w:.85,y:1682.75,h:1.95,fond:SO},ho=[v,w,p],T=mur(M,1680.6,ho,'#3b2019',P=>{P.bo(-1,1680,L+2,2.45,'#7d776d')});
   rangs(M,O,T,0,L,1682.45,1691,BR,ho,.19,.06);ferme(O,v,SO,{k:.03});fenetre(O,w,'#a08a6c',{sd:.35});O.ais(p.u+.02,p.w-.04,p.y+.02,p.h-.04,-.04,SO,.14);for(const h of[w,p]){for(const x of[h.u-.09,h.u+h.w])O.b(x,.09,0,.075,h.y-.05,h.y+h.h+.09,BOIS,O.va(SO));O.b(h.u-.09,h.w+.18,0,.075,h.y+h.h,h.y+h.h+.09,BOIS,O.va(SO))}
   balcon(M,O,5.0,Math.min(4.7,L-5.1),1.1,1682.72,1.0,SO,{p:.15,l:.1});for(const u of[-.15,L])tetes(O,u,1682.5,T(u<0?.05:L-.05)-.05,BR);
   for(const f of[.05,.27,.5,.73,.95]){const u=L*f;O.b(u-.09,.18,0,.5,T(u)-.24,T(u)-.05,BOIS,O.va(BR))}
   lisse(M,[[-1789,-1731],[-1783.5,-1725.3]]);}
  {const M=m(2),O=outils(K,M),L=M.L,T=mur(M,1680.6,[],'#3b2019',P=>{P.bo(-1,1680,L+2,2.45,'#7d776d')});rangs(M,O,T,0,L,1682.45,1691,BR,[],.19,.06);for(const u of[-.15,L])tetes(O,u,1682.5,T(L/2)-.05,BR)}
 },
 // --- 1935 et 538 : une seule maison, crépi crème, planches brun sombre dès 1684,2, pied de pierre grise ---
 vb_1935(){graine(1935);const BL='#34231d',CR='#dcd6c4',GP='#7f7a71',Y=1684.2;
  {const M=m(1),O=outils(K,M),L=M.L,a={u:3.15,w:1.15,y:1683.0,h:1.16,c:CR},b={u:6.0,w:.7,y:1683.2,h:.96,c:CR},T=mur(M,1679.2,[a,b],CR,P=>{sale(P,L,1682.3,Y);P.bo(-1,1678,7.6+1,4.32,GP);P.use(0,7.6,1680.4,1682.3,'#5f5a52','#9d978c',1.4);P.bo(-1,1678,1.35,Y-1678,GP);P.use(0,.35,1680.4,Y,'#5f5a52','#9d978c',1.4);P.bo(-1,Y,L+2,9,'#271a15')});
   rangs(M,O,T,0,L,Y,1691,BL,[],.17,.03);for(const h of[a,b])fenetre(O,h,'#7a5638',{sd:.4});ouvre(O,a,.72,BL);ouvre(O,b,.68,BL,1,0);O.appui(a.u-.05,a.w+.1,a.y);O.appui(b.u-.05,b.w+.1,b.y)}
  {const M=m(0),O=outils(K,M),L=M.L,p={u:.6,w:.95,y:1681.35,h:2.75,c:'#77726a'},a={u:2.8,w:.5,y:1683.45,h:.7,c:CR},b={u:4.15,w:.9,y:1683.5,h:.66,c:CR},v={u:5.6,w:.8,y:1683.45,h:.72,c:CR,fond:BL},g={u:5.75,w:1.4,y:1680.95,h:1.4,c:'#77726a',fond:'#231b17'},T=mur(M,1679.2,[p,a,b,v,g],CR,P=>{sale(P,L,1682,Y);P.bo(-1,1678,L+2,4.05,GP);P.bo(-1,1678,2.95,Y-1678,GP);P.use(0,L,1680.3,1682.05,'#5f5a52','#9d978c',1.4);P.use(0,1.95,1682,Y,'#5f5a52','#9d978c',1.4);P.bo(-1,Y,L+2,9,'#271a15')});
   rangs(M,O,T,0,L,Y,1692,BL,[],.17,.03);O.ais(p.u+.02,p.w-.04,p.y+.02,p.h-.04,-.09,'#2e1f19',.14);fenetre(O,a,BL,{v:1});fenetre(O,b,BL);ouvre(O,b,.42,BL,1,0);ferme(O,v,'#4a2a20');ferme(O,g,'#2e211c',{k:-.06});auvent(M,5.3,L-5.3,1.45,1682.75,1682.42,'#77756f');
   for(let i=0;i<3;i++)O.b(.3,1.6,0,.95-.3*i,1680.5+.28*i,1680.78+.28*i,CIMENT,'#8f8a80')}
 },
 vb_538(){graine(538);const BL='#34231d',CR='#dcd6c4',GP='#7f7a71',Y=1684.2;
  {const M=m(0),O=outils(K,M),L=M.L,a={u:.82,w:1.3,y:1683.35,h:.8,c:CR,fond:BL},b={u:3.22,w:.5,y:1683.5,h:.66,c:CR},g={u:.92,w:2.6,y:1680.95,h:1.45,c:'#77726a',fond:'#231b17'},T=mur(M,1679.2,[a,b,g],CR,P=>{sale(P,L,1682,Y);P.bo(-1,1678,L+2,4.05,GP);P.use(0,L,1680.3,1682.05,'#5f5a52','#9d978c',1.4);P.bo(-1,Y,L+2,9,'#271a15')});
   rangs(M,O,T,0,L,Y,1692,BL,[],.17,.03);ferme(O,a,'#4a2a20');fenetre(O,b,BL,{v:1});ferme(O,g,'#2e211c',{k:-.06});auvent(M,0,4.3,1.45,1682.75,1682.42,'#77756f')}
  {const M=m(3),O=outils(K,M),L=M.L,a={u:1.7,w:.78,y:1682.9,h:1.25,c:CR,fond:BL},b={u:4.15,w:1.1,y:1682.65,h:1.5,c:CR,fond:BL},T=mur(M,1679.6,[a,b],CR,P=>{sale(P,L,1682,Y);P.bo(-1,1678,L+2,4.05,GP);P.use(0,L,1680.8,1682.05,'#5f5a52','#9d978c',1.4);P.bo(-1,Y,L+2,9,'#271a15')});
   rangs(M,O,T,0,L,Y,1691,BL,[],.17,.03);ferme(O,a,BL);ferme(O,b,BL);
   // bande vitrée de la grande lucarne, sur la face posée dans le toit
   const k=-.34,u=3.25,w=2.95;O.b(u-.1,w+.2,k-.05,k+.03,1686.62,1687.42,BOIS,'#6a4a32');for(let i=0;i<4;i++){O.vitre(u+w*i/4+.04,w/4-.08,1686.72,.6,k+.045,.35);O.b(u+w*i/4-.03,.06,k+.03,k+.07,1686.64,1687.4,BOIS,O.va('#8a6040'))}O.b(u-.15,w+.3,k,k+.12,1687.4,1687.5,BOIS,'#6a4a32')}
 },
 // --- 545 : volets de l'aile, sous l'avant-toit ; le reste vient du relevé ---
 vb_545(){graine(545);const M=m(1),O=outils(K,M),k=-2.52;for(const u of[.7,2.7,4.7]){O.b(u-.05,1.1,k,k+.04,1684.3,1685.2,BOIS,'#241814');O.volet(u,.48,1684.35,.8,k+.07,'#4a2a22',{});O.volet(u+.5,.48,1684.35,.8,k+.07,'#4a2a22',{})}
  lisse(M,[[-1754.6,-1665.4],[-1745,-1663.6],[-1735,-1662]])},
 // --- 1653 : abouts de poutres, rive, pilier de pierre, lisse du trottoir au-dessus de la cour basse ---
 vb_1653(){graine(1653);{const M=m(0),O=outils(K,M),L=M.L,T=haut(M,.05);for(let u=1.2;u<L-.6;u+=2.8)O.b(u,.2,0,.55,T(u)-.42,T(u)-.16,BOIS,O.va('#8c867c',.15));O.b(0,L,0,.06,T(L/2)-.5,T(L/2)-.42,BOIS,'#5b2a20');
   // pilier qui dépasse du toit
   const a=L-.55,t=T(L-.3)+.55;O.b(a,.5,-.1,.6,1676.0,t,CIMENT,'#8b867c');fin(()=>{for(let y=1676.4;y<t-.05;y+=.24)for(let j=0;j<2;j++)O.b(a-.02+j*.27,.25,.55,.63+.03*rn(),y,y+.215,PIERRE,O.va(GRISP[rn()*6|0],.25));for(let y=1676.4;y<t-.05;y+=.24)for(let j=0;j<2;j++)O.b(a-.05,.06,-.05+j*.33,.25+j*.33,y,y+.215,PIERRE,O.va(GRISP[rn()*6|0],.25))});neige(M,a,.5,-.1,.6,t,.08);
   // garde-corps à lames du trottoir, sur bordure de pierre
   const A=[.3,4.0],B=[L-.6,2.1],l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(l/2),p=f=>M.at(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f),e=p(1),s=p(0),d=[(e[0]-s[0])/l,(e[1]-s[1])/l],o=[d[1],-d[0]],G=q=>K.hAt(q[0]+(M.o[0])*.7,q[1]+(M.o[1])*.7);let gm=1e9;
   for(let i=0;i<n;i++){const q=p(i/n),g=G(p((i+.5)/n)),w=l/n;gm=Math.min(gm,g);boite([q[0]-o[0]*.12,q[1]-o[1]*.12],d,o,w+.01,.24,g-.35,g+.1,CIMENT,lin('#969187'));boite([q[0]-o[0]*.05,q[1]-o[1]*.05],d,o,.1,.1,g+.05,g+1.1,BOIS,O.va('#5a3626'));for(const v of[.24,.52,.8,1.0])boite([q[0]-o[0]*.015,q[1]-o[1]*.015],d,o,w,.03,g+v,g+v+.14,BOIS,O.va('#6b4230',.25))}
   choc(M,[A,B],gm-3,gm+1.1)}
  {const M=m(6),O=outils(K,M),T=haut(M,.05);for(const u of[.25,.7])tube([M.V(u,1680.9,.05),M.V(u,Math.min(1682.2,T(u)-.2),.55)],.06,'#3a2a24',0,6)}
 },
 // --- 698 : garage à toit plat, fenêtres d'acier, quatre vantaux ---
 vb_698(){graine(698);const E='#beaa94',A='#7b8083';
  {const M=m(2),O=outils(K,M),L=M.L,w=[{u:2.7,w:1.95,y:1679.52,h:1.25},{u:7.35,w:1.95,y:1679.52,h:1.25}],T=mur(M,1676.6,w,E,P=>{sale(P,L,1678.3,1681.2,'#8d7d6a','#d6c8b4',1.3);P.bo(-1,1676,L+2,2.75,'#93877a',.55)},.1);
   for(const h of w){O.vitre(h.u,h.w,h.y,h.h,-.09,.15);for(let i=0;i<=4;i++)O.b(h.u+(h.w-.035)*i/4,.035,-.09,-.05,h.y,h.y+h.h,METAL,A);for(let i=0;i<=3;i++)O.b(h.u,h.w,-.09,-.055,h.y+(h.h-.035)*i/3,h.y+(h.h-.035)*i/3+.035,METAL,A);O.b(h.u-.06,h.w+.12,-.02,.05,h.y-.07,h.y,CIMENT,'#b3a390')}
   O.b(-.05,L+.1,-.15,.07,1681.18,1681.38,CIMENT,'#a39c90');neige(M,0,L,-.15,.06,1681.38,.1)}
  {const M=m(1),O=outils(K,M),L=M.L,g={u:1.1,w:4.15,y:1678.3,h:2.6,c:'#a89a88'};mur(M,1676.2,[g],E,P=>{sale(P,L,1678,1681.2,'#8d7d6a','#d6c8b4',1.3)},.1);garage(O,g,4,'#7d5c42');O.b(-.05,L+.1,-.15,.07,1681.18,1681.38,CIMENT,'#a39c90');
   muret(M,[[-1601.4,-1658.45],[-1598,-1656.8],[-1594.6,-1655.2]],(c)=>K.hAt(c[0]+.8,c[1]-1.6)+.12,.4)}
 },
 // --- 696 : grand pignon blanc et crème, planches sombres en pointe, dalle nue, balcons de fer galbés, garages ---
 vb_696(){graine(696);const M=m(2),O=outils(K,M),L=M.L,g=1680.4,CR='#e2dcca',JA='#d6c293',VO='#5a2620',S=(u,w,h,H,o={})=>({u,w,y:g+h,h:H,c:CR,...o});
  const f1=S(1.75,.85,5.6,.9),p1=S(5.05,.85,5.05,1.65),f2=S(6.9,.8,5.75,.85),p2=S(8.55,.85,5.05,1.65),f3=S(12.15,.75,5.2,.95),o1=S(2.2,1.6,2.62,1.95,{fond:'#4a453f'}),f4=S(4.75,.6,3.6,1.0),f5=S(6.8,.8,3.55,.9),p3=S(10.4,.95,2.5,1.75),f0=S(.8,.65,1.4,.8),p4=S(2.0,2.2,.25,2.0,{c:JA}),p5=S(4.85,.8,.3,1.95,{c:JA}),f6=S(7,.95,1.35,.6),g1=S(9.75,2.3,.12,1.75,{c:JA}),ho=[f1,p1,f2,p2,f3,o1,f4,f5,p3,f0,p4,p5,f6,g1],Y=g+6.8;
  const T=mur(M,1678.6,ho,CR,P=>{sale(P,L,g+.6,Y,'#b3aa95','#f0ebdd',.7);P.bo(-1,1678,L+2,g+.6-1678,JA);for(const h of[p4,p5,g1])P.bo(h.u-.16,g,h.w+.32,h.h+.42,JA);P.use(0,L,g,g+.6,'#a8925f','#e2d2a8',.8);P.bo(-1,Y,L+2,9,'#3a302a')});
  bardage(M,O,T,0,L,Y,'#54463c',[{u:6.8,w:.75,y:g+7.5,h:1.1}]);O.ais(6.82,.71,g+7.5,1.1,.02,'#6a5848',.12);
  for(const h of[f1,f2,f3,f4,f5])fenetre(O,h,'#5b4636',{sd:.3});for(const h of[p1,p2,p3])fenetre(O,h,'#5b4636',{bas:5,sd:.35});ouvre(O,f1,.42,VO);ouvre(O,p1,.42,VO);ouvre(O,f2,.38,VO);ouvre(O,p2,.42,VO);ouvre(O,f3,.4,VO);ouvre(O,f4,.32,VO,1,0);ouvre(O,p3,.47,VO);ouvre(O,f5,.4,VO);
  fenetre(O,f0,'#5b4636',{v:1});fenetre(O,f6,'#5b4636');ferme(O,p4,'#5e3324',{k:-.05,n:3});O.ais(p5.u+.02,p5.w-.04,p5.y+.02,p5.h-.04,-.06,'#5e3324',.13);garage(O,g1,2,'#5a2f22');
  for(const h of[f1,f2,f3,f4,f5,f0,f6])O.b(h.u-.05,h.w+.1,-.02,.07,h.y-.06,h.y,CIMENT,'#cfc7b4');
  O.b(3.7,6.3,0,1.05,g+4.9,g+5.03,CIMENT,'#c4bca8');neige(M,3.75,6.2,.05,1.0,g+5.03,.08);fer(M,O,.4,5.5,1.0,g+2.55);fer(M,O,8.0,5.0,1.0,g+2.45);
  descente(M,.12,g,T(.1));for(const f of[.08,.3,.5,.7,.92])O.b(L*f-.08,.16,0,.5,T(L*f)-.24,T(L*f)-.05,BOIS,O.va('#4a3a30'));
  // mur ouest de la maison, au-dessus de l'annexe basse : deux fenêtres à volets
  {const W=m(3),P=outils(K,W),k=.02+W.at(0,0)[0]*0;for(const u of[-3.75,-.85]){const h={u,w:.85,y:1684.35,h:1.15};P.b(u-.06,.97,k,k+.05,h.y-.06,h.y+1.21,CIMENT,'#cfc7b4');P.vitre(u+.05,.75,h.y+.05,1.05,k+.06,.3);for(const x of[u,u+.39,u+.78])P.b(x,.07,k+.05,k+.085,h.y,h.y+h.h,BOIS,'#5b4636');for(const x of[u-.47,u+.9])P.volet(x,.45,h.y-.02,h.h+.04,k+.07,VO,{pent:1})}}
 },
 // --- 729 : corps blanc étroit, deux balcons de bois l'un sur l'autre, vitrage au rez ---
 vb_729(){graine(729);const M=m(2),O=outils(K,M),L=M.L,g=1684.1,BR='#6b2c22',CR='#e6e2d8',v={u:.35,w:L-.75,y:g+2.2,h:1.35,c:CR},a={u:.95,w:.85,y:g+3.85,h:1.6,c:CR,fond:BR},b={u:1.05,w:.95,y:g+6.65,h:1.35,c:CR,fond:BR},T=mur(M,1682.6,[v,a,b],CR,P=>{sale(P,L,g,1692.4)});
  O.fen(v.u,v.w,v.y,v.h,-.07,'#7a7068',{v:3,sd:.35});bardage(M,O,()=>g+2.15,.25,L-.3,g+1.0,BR,[],.16);ferme(O,a,BR);ferme(O,b,BR);
  balcon(M,O,.02,L-.04,1.5,g+3.8,1.15,BR,{lisses:4,dalle:'#d9d4c8'});balcon(M,O,.02,L-.04,1.5,g+6.55,1.15,BR,{lisses:4,dalle:'#d9d4c8'});for(const u of[.02,L-.14])O.b(u,.12,1.36,1.48,g-.2,g+7.7,BOIS,u<.1?'#d9d5cb':'#6b2c22');
 },
 // --- 1646 : véranda à cadres bruns sous auvent, pierre au-dessus ---
 vb_1646(){graine(1646);const M=m(4),O=outils(K,M),L=M.L,g=1684.1,BO='#4a2c20',CR='#dcd8cd',v={u:.3,w:L-.45,y:g+1.45,h:2.2,c:BO},a={u:L-3.1,w:.95,y:g+5.0,h:.65,c:'#8a8378',fond:BO},b={u:L-1.15,w:.5,y:g+5.0,h:.5,c:'#8a8378'},T=mur(M,1682.6,[v,a,b],'#8a8378',P=>{P.use(0,L,g+4,1692,'#645d53','#aaa294',1.8);P.bo(-1,1682,L+2,g+1.3-1682,CR);P.bo(-1,g+1.3,L+2,2.6,'#3b251c')});
  {const n=3,w=v.w/n;for(let i=0;i<n;i++)O.fen(v.u+i*w,w-.02,v.y,v.h,-.06,BO,{v:2,pb:[.42],sd:.35})}O.b(0,L,0,.12,g+1.25,g+1.4,CIMENT,'#d9d4c8');O.b(0,L,0,.16,g+3.75,g+4.1,BOIS,BO);ferme(O,a,'#5a3828');fenetre(O,b,BO,{v:1});
  fin(()=>{for(let y=g+4.75,j=0;y<T(L/2)-.3;y+=.23,j++)for(let u=(j%2)*-.2;u<L-.1;){const w=.3+.35*rn(),x=Math.max(0,u),e=Math.min(L,u+w)-.02;if(e>x+.05&&![a,b].some(h=>x<h.u+h.w+.05&&e>h.u-.05&&y<h.y+h.h+.05&&y+.2>h.y-.05))O.b(x,e-x,0,.02+.03*rn(),y,y+.21,PIERRE,O.va(GRISP[rn()*6|0],.3));u+=w}});
  auvent(M,-.1,L+.15,1.75,g+4.7,g+4.3,'#8a837a',.12,BOIS);for(const u of[.05,L-.15])O.b(u,.1,1.55,1.65,g-.3,g+4.28,BOIS,O.va(BO));
  muret(M,[[-1593.2,-1674.6],[-1587.8,-1674.4],[-1583.2,-1674.2]],(c,y)=>y+.62,.4);
 },
 // --- 1042 : chalet de planches sombres sur base blanche, balcon d'angle côté aval ---
 vb_1042(){graine(1042);const BR='#46291f',CR='#dcd7ca',VC='#8f6540',BA='#3b2720';
  {const M=m(0),O=outils(K,M),L=M.L,g=1716.15,Y=g+3.15,a={u:3.0,w:.8,y:g+1.6,h:.9,c:CR,fond:BA},b={u:6.45,w:.8,y:g+1.3,h:1.1,c:CR,fond:BA},c={u:6.3,w:1.2,y:g+3.65,h:1.6},d={u:2.45,w:.7,y:g+6.75,h:.75},e={u:6.35,w:.75,y:g+6.75,h:.75},ho=[a,b,c,d,e],T=mur(M,g-1.8,ho,CR,P=>{sale(P,L,g,Y);P.bo(-1,Y,L+2,14,'#2c1a14')});
   rangs(M,O,T,0,L,Y,1730,BR,[c,d,e],.2,.035);ferme(O,a,BA);ferme(O,b,BA);fenetre(O,c,'#5b4030',{bas:4,sd:.4});ouvre(O,c,.6,VC);for(const h of[d,e]){fenetre(O,h,'#5b4030',{sd:.3});ouvre(O,h,.42,VC)}
   balcon(M,O,5.2,L-5.2+1.2,1.25,g+3.0,1.1,BA,{p:.15,l:.14});for(const u of[5.35,L-.2])tube([M.V(u,g+1.9,.05),M.V(u,g+2.8,1.05)],.07,BA,0,6)}
  {const M=m(3),O=outils(K,M),g=1717;balcon(M,O,0,3.0,1.2,1719.15,1.1,BA,{p:.15,l:.14})}
  {const M=m(1),O=outils(K,M),L=M.L,T=mur(M,1715.6,[],'#2c1a14',P=>{P.bo(-1,1715,L+2,2.6,CR)}),s=L/2+.75,V=M.V,k=.06,y=T(s+.5)-1.75;rangs(M,O,T,0,L,1717.6,1730,BR,[],.2,.035);
   // petite fenêtre au bord haut incliné, à droite du faîte
   O.b(s-.07,1.24,.02,.05,y-.07,y,BOIS,BA);K.quad(V(s+1.1,y,k),V(s,y,k),V(s,y+.62,k),V(s+1.1,y+.14,k),8,[.14,.15,.4],[[0,0],[1.1,0],[1.1,.62],[0,.14]]);for(const[u,h]of[[s-.07,.7],[s+1.1,.2]])O.b(u,.07,.02,.08,y-.07,y+h,BOIS,BA)}
 },
 // --- 1670 : palissade de piquets gris sombre sur muret de pierre, le long du trottoir ---
 vb_1670(){graine(1670);const M=m(6),O=outils(K,M),p=[[-1654.5,-1631],[-1645,-1619.5],[-1633,-1609],[-1626.2,-1603.4]],h=.5;muret(M,p,(c,y)=>y+h,.34,GRISP,1.45);
  marche(p,2,(a,d,l)=>{const o=[d[1],-d[0]],c=[a[0]+d[0]*l/2,a[1]+d[1]*l/2],g=Math.min(K.hAt(c[0]+o[0]*.6,c[1]+o[1]*.6),K.hAt(c[0]-o[0]*.6,c[1]-o[1]*.6))+h;boite([a[0]-o[0]*.05,a[1]-o[1]*.05],d,o,.1,.1,g-.1,g+1.15,BOIS,O.va('#4a4540'));for(const v of[.25,.85])boite([a[0]+o[0]*.0,a[1]+o[1]*.0],d,o,l,.04,g+v,g+v+.07,BOIS,O.va('#4a4540'));
   fin(()=>{for(let s=.05;s<l-.05;s+=.21)boite([a[0]+d[0]*s-o[0]*.03,a[1]+d[1]*s-o[1]*.03],d,o,.11,.025,g+.05,g+1.05+.12*rn(),BOIS,O.va('#57514a',.35))})})}
 }};
