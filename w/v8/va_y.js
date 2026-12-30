// Valberg, secteur Y : bâtiments laissés de côté à l'est et au sud. 1257 (immeuble blanc de 34 m), 1266 (chalet à la tour de pierre), 2066 (pignon doré), « L'Eden Blanc » (2207), 2242 (loges), 1270, 1261 ;
// plus le totem de VAL' FIT, l'enseigne et les porte-menus de L'Italiano, l'escalier de bois du 1256.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;
export const R={vy_eden:[0,0,300,92],vy_ital:[304,0,330,120],vy_fit:[640,0,60,150]};
export const H=150;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';
 g.fillStyle='#a9a69d';g.fillRect(0,Y,300,92);g.strokeStyle='#77746c';g.lineWidth=5;g.strokeRect(3,Y+3,294,86);g.fillStyle='#3a3834';g.font='italic 400 50px "Monotype Corsiva","Brush Script MT",Georgia,serif';g.fillText("L'Eden Blanc",150,Y+48,274);
 g.fillStyle='#1d2422';g.fillRect(304,Y,330,120);g.fillStyle='#dfe2dc';g.font='italic 700 62px "Brush Script MT",Georgia,serif';g.fillText("L'Italiano",470,Y+48,290);g.font='italic 700 26px Georgia,serif';g.fillText('Restaurant',380,Y+96,130);for(const[c,i]of[['#3f8a4c',0],['#e6e6e0',1],['#b8353a',2]]){g.fillStyle=c;g.fillRect(470+i*48,Y+98,48,5)}
 g.fillStyle='#4a2f29';g.fillRect(640,Y,60,150);g.save();g.translate(670,Y+88);g.rotate(-Math.PI/2);g.fillStyle='#eceae6';g.font='800 34px Arial,sans-serif';g.fillText("VAL' FIT",0,2,116);g.restore();g.strokeStyle='#eceae6';g.lineWidth=5;g.beginPath();g.moveTo(684,Y+10);g.lineTo(658,Y+17);g.lineTo(684,Y+25);g.stroke();
 g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,ens:(u,w,y0,y1,k,[z])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[z]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // faces simples
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c));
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
 // garde-corps le long d'un fil : montants et mains courantes, barreaux ou planches
 const garde=(W,a,b,y,o)=>{const h=o.h??1.02,c=o.c,e=o.e??0,l=o.l??BOIS;for(const[v,q]of o.li??[[h-.08,.08],[.08,.07]])planche(W,a,b,y+v,y+v+q,e-.035,e+.035,l,va(c,.1));const n=Math.max(1,Math.round((b-a)/(o.pot??2)));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.05,Math.max(a+.05,a+(b-a)*i/n)),y-(o.des??.1),y+h+(o.tete??0),.09,e-.045,e+.045,l,va(c,.1));
  if(o.p)fin(()=>{const N=Math.round((b-a)/o.p),r=o.r??.6;for(let i=0;i<N;i++){const s=a+(b-a)*(i+.5)/N,z=o.p*r/2,k=va(o.cb??c,.22);Q(W.V(s-z,y+.1,e),W.V(s+z,y+.1,e),W.V(s+z,y+h-.06,e),W.V(s-z,y+h-.06,e),l,k);Q(W.V(s+z,y+.1,e),W.V(s-z,y+.1,e),W.V(s-z,y+h-.06,e),W.V(s+z,y+h-.06,e),l,k)}})};
 // dalle le long d'un fil : dessus, dessous, chant
 const dalleF=(W,a,b,y0,y1,e0,e1,c,cs=c,mat=CIMENT)=>{const q=bouts(W,a,b),V=W.V;for(let i=1;i<q.length;i++){const s=q[i-1],t=q[i];Q(V(s,y1,e1),V(t,y1,e1),V(t,y1,e0),V(s,y1,e0),mat,lin(c));Q(V(s,y0,e0),V(t,y0,e0),V(t,y0,e1),V(s,y0,e1),mat,lin(cs));Q(V(s,y0,e1),V(t,y0,e1),V(t,y1,e1),V(s,y1,e1),mat,lin(c))}
  for(const[s,g]of[[a,1],[b,-1]]){const p=[V(s,y0,e0),V(s,y0,e1),V(s,y1,e1),V(s,y1,e0)];if(g<0)p.reverse();Q(...p,mat,lin(c))}};
 const filDe=(...L)=>fil(L.flatMap(([M,a,b],i)=>i?[M.at(b??M.L)]:[M.at(a??0),M.at(b??M.L)]));
 const mm=(...a)=>Math.min(...a);
 // refend ou pilier montant sous un toit qui s'élève vers la rue
 const voile=(M,u,w,k0,k1,yb,l,c)=>{const q=typeof c==='string'?lin(c):c,h=k=>toitY(M,Math.max(.1,mm(M.L-.1,u+w/2)),k)-.3,V=M.V,a=h(k0),b=h(k1);
  Q(V(u,yb,k1),V(u+w,yb,k1),V(u+w,b,k1),V(u,b,k1),l,q);Q(V(u,yb,k0),V(u,yb,k1),V(u,b,k1),V(u,a,k0),l,q);Q(V(u+w,yb,k1),V(u+w,yb,k0),V(u+w,a,k0),V(u+w,b,k1),l,q)};
 // balcon en porte-à-faux : dalle et garde-corps sur trois côtés
 const balcon=(M,u,w,k,y,e,c,o)=>{M.b(u,w,.02,k,y-e,y,CREPI,c);garde(fil([M.at(u+.05,.03),M.at(u+.05,k-.05),M.at(u+w-.05,k-.05),M.at(u+w-.05,.03)]),0,2*k+w-.26,y,{pot:1.5,des:0,...o});neige(M,u+.1,w-.2,.1,k-.12,y)};
 const mur=(M,a,b,e,ya,yb,ga,gb,l,c)=>{const N=repere(M.at(...a),M.at(...b));N.b(0,N.L,-e/2,e/2,gb,yb,l,c,ga,ya);X.choc(M,[a,b],mm(ga,gb),mm(ya,yb));return N};
 // enseigne debout à deux poteaux
 const T2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // ---- pièces hors des maisons
 // totem de VAL' FIT, sur l'herbe près de l'entrée du 2167 (photo bae6e)
 const totem=()=>{const M=repere([-1187.01,-1177.22],[-1186.89,-1176.70]),y0=K.hAt(-1186.95,-1176.96),y1=1659.85;M.b(0,.54,-.05,.05,y0-.3,y1,METAL,'#4a2f29');M.ens(.01,.52,y1-1.35,y1-.02,.056,[['vy_fit']]);X.choc(M,[[0,0],[.54,0]],y0-.3,y1)};
 // L'Italiano : panneau sur deux poteaux blancs, deux porte-menus sous auvent de bardeaux (photo 0787f)
 const italiano=()=>{const M=repere([-1391.73,-1375.53],[-1391.34,-1374.01]),y1=1672.62,g=K.hAt(-1391.5,-1374.8);for(const u of[-.04,M.L-.04])M.b(u,.08,-.04,.04,g-.3,y1+.04,METAL,'#e4e3de');M.b(0,M.L,-.02,.045,y1-.64,y1,METAL,'#1d2422');M.ens(.02,M.L-.04,y1-.62,y1-.02,.052,[['vy_ital']]);
  for(const[a,b]of[[[-1387.6,-1374.2],[-1387.3,-1372.7]],[[-1386.6,-1372.3],[-1386.4,-1370.8]]]){const N=repere(a,b),h=K.hAt(...N.at(.75,0));for(const u of[.08,1.34])N.b(u,.1,-.05,.05,h-.3,h+1.9,BOIS,va('#a5652f',.1));N.b(.18,1.16,-.03,.03,h+.85,h+1.6,BOIS,'#8a4a2a');
   for(let i=0;i<4;i++){const k=.42-.21*i,y=h+1.72+.14*i;T2(N.V(-.05,y,k),N.V(1.57,y,k),N.V(1.57,y+.16,k-.24),N.V(-.05,y+.16,k-.24),BOIS,va('#b3aca0',.12))}X.choc(N,[[.1,0],[1.4,0]],h-.3,h+1.6)}};
 // escalier de bois à marches ajourées, dans la sixième travée de la galerie du 1256 (photo 0a69f)
 const escalier=()=>{const M=repere([-1243.46,-1333.26],[-1215.94,-1324.02]),y0=1688.05,n=10,h=2.8/n;for(let i=0;i<n-1;i++){const y=y0+h*(i+1),k=1.28-.115*i;M.b(21.35,1.9,k-.17,k,y-.05,y,BOIS,va('#8a5a3a',.14))}for(const u of[21.27,23.25])poutre(M.V(u+.04,y0,1.3),M.V(u+.04,y0+2.75,.12),.07,.2,'#5a3d2b')};
return{
 // 1257 : piliers blancs, six balcons à barreaux noirs, terrasses et garages dessous
 vy_long(){graine(1257);const M=m(0),L=M.L,W='#d8d3c7',N='#2b2927',yG=1727.5,yD=1726.4,us=16.2;
  for(const[u,w]of[[2.9,3.2],[10.1,2],[21.1,2],[27.1,2.8]])voile(M,u,w,.02,.5,(u<us?yG:yD)-.1,CREPI,lin(W));
  for(const[u,w]of[[0,.4],[6.7,.4],[12.7,.4],[16.05,.95],[20.15,.4],[26.1,.36],[L-.35,.35]])voile(M,u,w,.02,.5,(u<us-.2?yG:yD)-.1,CREPI,lin(W));
  // fentes vitrées des larges piliers
  for(const[u,y]of[[3.5,1730.2],[28.2,1729.1]]){M.b(u,.62,.5,.52,y-2.5,y+2.1,BOIS,'#4a312a');outils(K,M).vitre(u+.06,.5,y+.7,1.3,.53,.3)}
  // linteaux
  for(const[u,w,y]of[[.4,2.5,1734.3],[7.1,3,1734.3],[13.1,2.95,1734.3],[17,3.15,1732.9],[23.1,3,1732.9],[29.9,2.5,1732.9]]){const t=toitY(M,u+w/2,.05)-.28;if(t>y+.1)M.b(u,w,.02,.3,y,t,CREPI,W);const z=u<us?1732.1:1730.8;M.b(u,w,.02,.14,z,z+(u<us?.38:.48),CREPI,W)}
  for(const[u,w,y]of[[-.1,3.05,1730.1],[7.05,3.1,1730.1],[13.05,3,1730.1],[17.15,3.1,1728.95],[22.9,3.2,1728.95],[29.8,3,1728.95]])balcon(M,u,w,1.42,y,.18,W,{c:N,l:METAL,h:.95,p:.13,r:.3,e:0});
  // terrasses : murs blancs, dalles, garde-corps de bois et séparations
  M.b(-.6,us+.6,.02,2.4,1723.2,yG,CREPI,W);M.b(us,L+.5-us,.02,2.4,1721.8,yD,CREPI,W);for(const[u,w,y]of[[-.5,us+.4,yG],[us+.1,L+.3-us,yD]]){M.b(u-.1,w+.2,2.36,2.5,y-.02,y+.07,CIMENT,'#d5d1c6');neige(M,u,w,.3,2.3,y);pas(M,u,w,0,2.4,y)}
  const G=fil([M.at(-.55,.05),M.at(-.55,2.32),M.at(us-.02,2.32),M.at(us-.02,.4)]),D=fil([M.at(us+.05,2.32),M.at(L+.42,2.32),M.at(L+.42,.05)]);
  garde(G,0,G.L,yG+.05,{c:'#4a3a35',h:1,p:.2,r:.62,pot:2.2});garde(D,0,5.2,yD+.05,{c:'#54403a',h:1,p:.2,r:.62});garde(D,5.2,D.L,yD+.05,{c:'#7d4034',h:1,p:.2,r:.62});
  for(const[u,y,c,h]of[[7.4,yG,'#7a7068',1.7],[14.9,yG,'#7a7068',1.7],[21.3,yD,'#8a4234',1.6],[27.9,yD,'#8a4234',1.6]])M.b(u,.06,.52,2.3,y,y+h,BOIS,c);
  // dessous : garage et portillon à droite, ouverture sombre à gauche
  {const o=outils(K,M),g=Math.max(1723.2,sol(M,29.6,2.6)-.05),t=1725.7;M.b(28,3.3,2.41,2.44,g,t,METAL,'#4b3a33');for(let i=0;i<5;i++)M.b(28.04,3.22,2.44,2.46,g+(t-g)*i/5+.03,g+(t-g)*(i+1)/5,BOIS,va('#5d463c',.08));M.b(26.2,1.35,2.41,2.43,g,t,METAL,'#26231f');fin(()=>{for(let i=0;i<8;i++)M.b(26.26+i*.165,.05,2.43,2.46,g+.05,t-.05,METAL,'#59544c')});
   const h=Math.max(1724.2,sol(M,2,2.6)-.05);M.b(-.4,4.8,2.41,2.43,h,1726.95,CIMENT,'#2f2a27')}
  // murs obliques des deux entrées
  mur(M,[5.6,2.4],[5.6,5],.24,yG,1725.3,1723.4,1723.6,CREPI,W);mur(M,[25.4,2.4],[26.1,5.2],.24,yD-.05,1724.2,1722.6,1722.6,CREPI,W);
  // enrochement du talus
  {const p=outil.PAS_,v=p?.v;if(p)p.v=.42;for(let i=0;i<22;i++){const u=6.2+i*.86+rn()*.15,w=.75+.25*rn(),k=4+.25*rn(),y=sol(M,u+w/2,k+.4);if(u>25)break;roche(K,M,u,u+w,k,k+.75,y-.35,y+.4+.2*rn(),PIERRE,sc(lin('#8d877c'),.85+.3*rn()),.34,.12)}if(p)p.v=v}
  X.choc(M,[[-.6,0],[-.6,2.4],[us,2.4],[L+.5,2.4],[L+.5,0]],1722.5,yD+.9)},
 // 1266 : chalet brun, abouts de pannes clairs, tour de pierre à fente vitrée
 vy_chalet(){graine(1266);const S=m(6),E=m(5),B='#4d342b',C='#b9b5aa';
  for(let u=.5;u<S.L;u+=2.62){const h=k=>toitY(S,mm(u,S.L-.2),k)-.24;poutre(S.V(u,h(-.05),.02),S.V(u,h(.5)+.02,.72),.16,.24,C)}
  const g=(M,a,b,k,y,p)=>{M.b(a,b-a,.02,k,y-.18,y,BOIS,sc(lin(B),.8));const W=fil([M.at(a,k-.05),M.at(b,k-.05)]);garde(W,0,W.L,y,{c:B,h:1,p:.2,r:.86,pot:2.6});neige(M,a+.05,b-a-.1,.05,k-.12,y)};
  g(S,0,S.L+1.15,1.2,1670.5);g(E,-1.15,E.L-.1,1.15,1670.5);g(S,0,S.L,1.1,1672.8);
  // jardinières de la galerie haute
  fin(()=>{for(let i=0;i<7;i++)S.b(1+i*2.8,1.5,1.1,1.32,1673.5,1673.72,BOIS,'#5d4034')});
  S.b(0,S.L+.9,.02,.95,1668.1,1668.35,BOIS,sc(lin(B),.8));E.b(-.9,E.L+.8,.02,.9,1668.1,1668.35,BOIS,sc(lin(B),.8));
  // tour : deux piles de pierre, vitrage sombre entre elles, dalle
  const T=m(3),o=outils(K,T),t=toitY(T,T.L/2,-.8);T.b(0,.75,.02,.28,1663.2,t-.1,PIERRE,'#8d877c');T.b(1.75,T.L-1.75,.02,.28,1663.2,t-.1,PIERRE,'#8d877c');for(let y=1664.2;y<t-1;y+=2.45)o.vitre(.8,.9,y,2.3,.06,.35);for(let y=1666.5;y<t-.5;y+=2.45)T.b(.75,1,.03,.12,y,y+.14,METAL,'#3a3632');
  T.b(-.2,T.L+.4,-.3,.5,t-.02,t+.2,CIMENT,'#a39d92')},
 // 2066 : pignon de bois doré, balcons blancs à ferronnerie
 vy_dore(){graine(2066);const M=m(1),W='#ece9e2',F='#8f8b86',b=(u,w,y)=>balcon(M,u,w,1.25,y,.3,W,{c:F,l:METAL,h:.95,p:.16,r:.22});
  b(-.9,4.8,1670.62);b(-.9,4.8,1673.32);b(7.9,4,1670.62);b(7.9,4,1673.28);
  // volutes de fer
  fin(()=>{for(const[u,w]of[[-.8,4.6],[8,3.8]])for(const y of[1670.62,1673.3])for(let i=0;i<Math.round(w/.8);i++){const c=u+.4+i*.8,p=[];for(let a=0;a<=6;a++)p.push(M.V(c+.2*Math.cos(a*.9),y+.48+.24*Math.sin(a*.9),1.23));tube(p,.012,F,0,4)}});
  for(let u=.5;u<8.8;u+=1.35){const h=k=>toitY(M,u,k)-.2;poutre(M.V(u,h(0),.02),M.V(u,h(.5),.6),.12,.18,'#8a5a30')}
  // mur brun de la terrasse, planches et portes de bois dessous
  M.b(-2.6,13,.02,1.4,1667.75,1667.95,CIMENT,'#a08468');M.b(-2.6,13,1.3,1.46,1667.75,1668.88,CREPI,'#94765e');neige(M,-2.4,12.6,.1,1.25,1667.95);
  for(let i=0;i<9;i++){const u=-2.5+i*1.44,g=sol(M,u+.7,1.2)-.2;if(g<1667.6)M.b(u,1.4,1.24,1.32,g,1667.74,BOIS,va(i>3&&i<7?'#94593d':'#94704c',.12))}
  X.choc(M,[[-2.6,1.4],[10.4,1.4]],1664.5,1668.9);escalier()},
 // 2207 « L'Eden Blanc » : plaque, poteaux et jambes de bois du pignon, piles du porche
 vy_eden(){graine(2207);const M=m(9),N=m(8),B='#6c4032',b0=u=>sol(M,u,.4)-.2;
  M.b(5.5,2.1,.01,.05,1670.62,1671.3,METAL,'#8d8a82');M.ens(5.53,2.04,1670.65,1671.27,.056,[['vy_eden']]);
  for(const[u,s]of[[-.02,1],[M.L-.16,-1]]){const h=toitY(M,mm(M.L-.1,Math.max(.1,u)),.3)-.3;M.b(u,.18,.2,.38,b0(u),h,BOIS,B);for(const y of[1670.45,1673.15])if(y<h)poutre(M.V(u+.09,y-1,.29),M.V(u+.09+s*.8,y-.12,.29),.12,.14,B)}
  // garde-corps du rez-de-chaussée, pannes sous le débord
  for(const[a,z]of[[0,3.85],[9.2,M.L]]){const W=fil([M.at(a,.25),M.at(z,.25)]);garde(W,0,W.L,1668.15,{c:B,h:1.05,pot:1.9,li:[[.3,.13],[.6,.13],[.92,.13]]})}
  for(const u of[.6,3.6,6.4,9.2,11.9]){const h=k=>toitY(M,u,k)-.22;poutre(M.V(u,h(0),.02),M.V(u,h(.5),.6),.14,.2,B)}
  // porche nord : piles claires et marche
  for(const u of[2.15,6.15,8.2,11.1])N.b(u,.42,.02,.2,sol(N,u,.3)-.3,1670.05,CREPI,'#dcd6ca');N.b(2.3,9.2,.02,.9,1667.4,1668.12,CIMENT,'#a7a298');pas(N,2.3,9.2,0,.9,1668.12);
  totem();italiano()},
 // 2242 : trame de trois travées de loges blanches
 vy_loges(){graine(2242);const M=m(5),L=M.L,W='#dedcd4',k=1.4,g=mm(sol(M,1,1.5),sol(M,L-1,1.5))-.4;
  for(const[u,w]of[[0,.2],[3.72,.2],[7.6,.2],[L-.2,.2]])voile(M,u,w,.02,k,g,CREPI,lin(W));
  for(const y of[1658.9,1661.85,1664.8]){M.b(.02,L-.04,.02,k-.03,y-.2,y,CREPI,W);for(const[a,b]of[[.2,3.72],[3.92,7.6],[7.8,L-.2]]){const Z=fil([M.at(a,k-.1),M.at(b,k-.1)]);garde(Z,0,Z.L,y,{c:'#c4c1b9',l:METAL,h:.92,p:.13,r:.28,pot:3.6,des:0,li:[[.08,.04]]});planche(Z,0,Z.L,y+.92,y+1,-.05,.05,BOIS,lin('#3a2a26'));neige(M,a,b-a,.05,k-.2,y)}}
  M.b(.2,L-.4,.02,k-.1,g,1656.8,CIMENT,'#c9c6bc')},
 // 1270 : balcons à dalle trapézoïdale, terrasse sur mur de pierre
 vy_creme(){graine(1270);const M=m(3),W='#ddd3b8',B='#4a342c',t=1724.4,k=1.7;
  for(const[u,w]of[[-.05,3.8],[4.9,3.7],[10.3,3.9]])balcon(M,u,w,1.15,1727.15,.26,W,{c:B,h:.95,p:.16,r:.55});
  for(const[u,w]of[[.6,3.3],[5.6,3],[11,3.6]]){const h=toitY(M,u+w/2,.05)-.3;if(h>1730.5)M.b(u,w,.02,.5,1730.35,mm(h,1731.1),CREPI,W)}
  // cloisons de bois entre les logements
  for(const u of[4.45,9.7])M.b(u,.07,.02,1.5,t,t+1.9,BOIS,'#3d2c27');
  for(let i=0;i<4;i++){const u=-.3+i*3.85,g=mm(sol(M,u+.1,k+.2),sol(M,u+3.7,k+.2))-.4;if(g<t-.2)M.b(u,3.86,.02,k,g,t-.12,PIERRE,sc(lin('#8f897e'),.96+.08*rn()))}
  M.b(-.35,15.5,.02,k+.08,t-.13,t,CIMENT,'#b5ada0');const Z=fil([M.at(-.3,.05),M.at(-.3,k-.08),M.at(15.05,k-.08),M.at(15.05,.05)]);garde(Z,0,Z.L,t,{c:B,h:.95,p:.18,r:.5});neige(M,-.2,15.2,.1,k-.2,t);pas(M,-.3,15.4,0,k,t);X.choc(M,[[-.3,0],[-.3,k],[15.05,k],[15.05,0]],1719.5,t+.9)},
 // 1261 : bandeau de toit brun, deux grands balcons filants, loges du dernier niveau
 vy_brun(){graine(1261);const M=m(2),L=M.L,B='#3c2622',C='#c9c4b8';
  M.b(-.6,L+1.2,.5,.66,1724.35,1725.6,BOIS,'#3d2925');for(let i=0;i<24;i++)M.b(-.6+(L+1.2)*i/24+.01,(L+1.2)/24-.02,.66,.68,1724.37,1725.58,BOIS,va('#4f302a',.14));
  Q(M.V(-.6,1723.5,.02),M.V(L+.6,1723.5,.02),M.V(L+.6,1724.36,.55),M.V(-.6,1724.36,.55),BOIS,lin('#4a302c'));
  for(const y of[1716.05,1718.92]){M.b(-.6,L+1,.02,1.3,y-.2,y,CIMENT,C);const Z=fil([M.at(-.55,.05),M.at(-.55,1.25),M.at(L+.35,1.25),M.at(L+.35,.05)]);garde(Z,0,Z.L,y,{c:B,h:1.12,p:.2,r:.6,pot:2.4});neige(M,-.4,L+.6,.1,1.1,y);
   for(const u of[4.7,9.6,14.6,19.2,23.8])M.b(u,.06,.02,1.2,y,y+2.1,BOIS,'#3a2824')}
  for(const u of[2,10.8,19.4])balcon(M,u,5.4,.5,1721.2,.14,C,{c:B,h:1,p:.16,r:.4,pot:2.7});
  // entrée : piles de pierre sous le premier balcon
  for(const[u,w]of[[-.55,.75],[8.1,1.2]])M.b(u,w,.02,1.2,sol(M,Math.max(0,u),1)-.4,1715.85,PIERRE,'#a69c88')},
}};
