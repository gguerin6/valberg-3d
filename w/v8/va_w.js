// Valberg, complexe sportif, secteur W : salle (1279), piscine à verrière (2469), bâtiment rond, passage et annexe blanche (W1 à W3), garages à toit d'herbe (1043) ;
// sols, tennis, padel, terrain vert, basket, terrain clair à balustrade rouge, pavage rose, aire de jeux, grillages.
// D'après la photo aérienne et quatre photos de rue de 2026 (regard seulement) ; places et altitudes au laser, sauf l'annexe blanche et les deux padels, plus récents que lui.
// Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CIMENT,BOIS,METAL,graine,rn}=outil;
const PT=9;
export const R={},H=0,dessine=(g,Y)=>{};
export const maisons=(K,X,m)=>{const{fin}=X,W0={at:(x,z)=>[x,z]};
 const repere=(a,d)=>{const l=Math.hypot(...d);d=[d[0]/l,d[1]/l];const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?K.hex(c):c,y0,y1)}};
 const col=c=>typeof c==='string'?lin(c):c;
 // facette dont la normale va vers le point e (x,y,z)
 const vers=(e,p,l,c)=>{const[a,b,,d]=p,g=p[2],x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[g[0]-a[0],g[1]-a[1],g[2]-a[2]],n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];if(n[0]*(e[0]-a[0])+n[1]*(e[1]-a[1])+n[2]*(e[2]-a[2])<0)p=[p[0],p[3],p[2],p[1]];l===17?K.K0.quad(...p,17,col(c)):Q(...p,l,col(c))};
 // --- sols : couche 17 (couleur l'été, neige l'hiver) ---
 const plat=(p,c)=>{let s=0;for(let i=0,j=p.length-1;i<p.length;j=i++)s+=p[j][0]*p[i][2]-p[i][0]*p[j][2];if(Math.abs(s)<.01)return;const q=s>0?[...p].reverse():p;for(let i=1;i<q.length-1;i+=2)K.K0.quad(q[0],q[i],q[i+1],q[Math.min(i+2,q.length-1)],17,col(c))};
 // hauteur : plan A relevé, relevé d'un peu si le terrain du jeu dépasse ; sans plan, le terrain plus e
 const haut=(A,e=.05)=>A==null?(x,z)=>K.hAt(x,z)+e:(x,z)=>A+Math.min(.35,Math.max(0,K.hAt(x,z)+e-A));
 const coupe=(p,i,v,s)=>{const r=[];for(let a=0;a<p.length;a++){const P=p[a],q=p[(a+1)%p.length],f=(P[i]-v)*s,g=(q[i]-v)*s;if(f>=0)r.push(P);if(f*g<0){const t=f/(f-g);r.push([P[0]+(q[0]-P[0])*t,P[1]+(q[1]-P[1])*t])}}return r};
 const nappe=(poly,y,c,pas=2.5)=>{const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1]),k=col(c);for(let x=Math.floor(Math.min(...xs)/pas)*pas;x<Math.max(...xs);x+=pas){const b=coupe(coupe(poly,0,x,1),0,x+pas,-1);if(b.length<3)continue;for(let z=Math.floor(Math.min(...zs)/pas)*pas;z<Math.max(...zs);z+=pas){const p=coupe(coupe(b,1,z,1),1,z+pas,-1);if(p.length>2)plat(p.map(([X,Z])=>[X,y(X,Z),Z]),k)}}};
 // bord vertical d'une plate-forme
 const jupe=(poly,y,h,c)=>{const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length,cz=poly.reduce((s,p)=>s+p[1],0)/poly.length;for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/5)),P=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let j=0;j<n;j++){const p=P(j/n),q=P((j+1)/n),A=y(...p),B=y(...q);vers([2*p[0]-cx,A,2*p[1]-cz],[[p[0],A-h,p[1]],[q[0],B-h,q[1]],[q[0],B,q[1]],[p[0],A,p[1]]],CIMENT,c)}}};
 // rectangle découpé aux traits : une seule surface, donc aucun scintillement
 const tapis=(M,us,ks,y,f,max=4)=>{const den=l=>{l=[...new Set(l.map(v=>+v.toFixed(3)))].sort((a,b)=>a-b);const r=[l[0]];for(let i=1;i<l.length;i++){const n=Math.ceil((l[i]-l[i-1])/max);for(let j=1;j<=n;j++)r.push(l[i-1]+(l[i]-l[i-1])*j/n)}return r};us=den(us);ks=den(ks);for(let i=1;i<us.length;i++)for(let j=1;j<ks.length;j++){const c=f((us[i]+us[i-1])/2,(ks[j]+ks[j-1])/2);if(c)plat([[us[i-1],ks[j-1]],[us[i],ks[j-1]],[us[i],ks[j]],[us[i-1],ks[j]]].map(([u,k])=>{const[x,z]=M.at(u,k);return[x,y(x,z),z]}),c)}};
 const ruban=(p,w,c,e=.06,y=haut(null,e))=>{const S=p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]});for(let i=1;i<p.length;i++){const n=Math.max(1,Math.round(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/2)),P=(t,e)=>{const f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(S[i-1][j]+(S[i][j]-S[i-1][j])*t)*e,x=f(0),z=f(1);return[x,y(x,z),z]};for(let j=0;j<n;j++)for(const s of[-w/2,0])plat([P(j/n,s),P((j+1)/n,s),P((j+1)/n,s+w/2),P(j/n,s+w/2)],c)}};
 const cote=(p,d)=>p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[q[0]-(b[1]-a[1])/l*d,q[1]+(b[0]-a[0])/l*d]});
 // --- pièces dressées ---
 const O0=(M)=>outils(K,M).b;
 const pieu=(x,z,y0,y1,e,c,l=METAL)=>O0(repere([x,z],[1,0]))(-e/2,e,-e/2,e/2,y0,y1,l,c);
 const barre=(a,b,e,h,c,l=METAL)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]);if(L<.02)return;const M=repere([a[0],a[2]],[b[0]-a[0],b[2]-a[2]]),V=(t,y,k)=>M.V(L*t,(t?b[1]:a[1])+y,k),k=col(c);
  Q(V(0,-h/2,e/2),V(1,-h/2,e/2),V(1,h/2,e/2),V(0,h/2,e/2),l,k);Q(V(1,-h/2,-e/2),V(0,-h/2,-e/2),V(0,h/2,-e/2),V(1,h/2,-e/2),l,k);Q(V(0,h/2,e/2),V(1,h/2,e/2),V(1,h/2,-e/2),V(0,h/2,-e/2),l,k)};
 const fil=(a,b,h,c)=>{const p=[a,b,[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]];K.K0.quad(...p,PT,c);K.K0.quad(p[1],p[0],p[3],p[2],PT,c)};
 // grillage le long d'une ligne ; trous : [début, fin] en mètres ; br : hauteur du brise-vue
 const grillage=(p,h,y,o={})=>{const c=lin(o.c??'#31513c'),f=o.c?c:lin('#3f5f49'),t=o.trous??[];let s0=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/(o.pas??2.6)));let bloc=null;
   const P=j=>{const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;return[x,y(x,z),z]};
   for(let j=0;j<=n;j++){const q=P(j);if(i===1||j)pieu(q[0],q[2],Math.min(q[1],K.hAt(q[0],q[2]))-.1,q[1]+h,.07,c);if(!j)continue;const r=P(j-1),s=s0+L*(j-.5)/n;if(t.some(v=>s>v[0]&&s<v[1])){if(bloc)X.choc(W0,[bloc,[r[0],r[2]]],r[1]-1,r[1]+h);bloc=null;continue}bloc??=[r[0],r[2]];
    const H=(v,q)=>[q[0],q[1]+v,q[2]];barre(H(h-.03,r),H(h-.03,q),.05,.05,c);
    if(o.br)for(const[u,v]of[[r,q],[q,r]])Q(H(.1,u),H(.1,v),H(o.br,v),H(o.br,u),METAL,lin('#2c4636'));
    fin(()=>{for(let v=o.br?o.br+.3:.12;v<h-.15;v+=.3)fil(H(v,r),H(v,q),.012,f);const N=Math.round(L/n/.3);for(let w=1;w<N;w++){const T=w/N,x=r[0]+(q[0]-r[0])*T,z=r[2]+(q[2]-r[2])*T,g=r[1]+(q[1]-r[1])*T,e=.006*(q[0]-r[0])/(L/n),E=.006*(q[2]-r[2])/(L/n),A=[[x-e,g+(o.br??.1),z-E],[x+e,g+(o.br??.1),z+E],[x+e,g+h-.05,z+E],[x-e,g+h-.05,z-E]];K.K0.quad(...A,PT,f);K.K0.quad(A[1],A[0],A[3],A[2],PT,f)}})}
   if(bloc)X.choc(W0,[bloc,b],P(n)[1]-1,P(n)[1]+h);s0+=L}};
 // filet de jeu : poteaux, bande blanche, mailles de près
 const filet=(M,u0,u1,k,y,h,ba='#dcdcd4')=>{const a=M.V(u0,y,k),b=M.V(u1,y,k),up=(q,v)=>[q[0],q[1]+v,q[2]];pieu(a[0],a[2],y-.1,y+h+.05,.08,'#3c4a42');pieu(b[0],b[2],y-.1,y+h+.05,.08,'#3c4a42');barre(up(a,h-.03),up(b,h-.03),.03,.07,ba);const n=lin('#23292a');fin(()=>{for(let v=.06;v<h-.08;v+=.11)fil(up(a,v),up(b,v),.01,n);const N=Math.round((u1-u0)/.16),e=.005;for(let j=1;j<N;j++){const u=u0+(u1-u0)*j/N,q=[M.V(u-e,y+.04,k),M.V(u+e,y+.04,k),M.V(u+e,y+h-.06,k),M.V(u-e,y+h-.06,k)];K.K0.quad(...q,PT,n);K.K0.quad(q[1],q[0],q[3],q[2],PT,n)}});X.choc(M,[[u0,k],[u1,k]],y-.5,y+h)};
 const lampe=(x,z,h,n,az)=>{const y=K.hAt(x,z);pieu(x,z,y-.2,y+h,.15,'#8f9694');pieu(x,z,y-.2,y+.35,.34,'#a9a69d',CIMENT);const M=repere([x,z],[Math.cos(az),Math.sin(az)]),b=O0(M);b(-.55*n/2,.55*n,-.04,.04,y+h-.12,y+h-.04,METAL,'#8f9694');for(let i=0;i<n;i++)b(-.55*n/2+.08+.55*i,.4,.04,.34,y+h-.18,y+h+.1,METAL,'#5e6466');X.choc(W0,[[x-.12,z],[x+.12,z]],y-.5,y+h)};
 const muret=(p,e,h,c,y=(x,z)=>K.hAt(x,z),l=CIMENT)=>{const B=cote(p,e);for(let i=1;i<p.length;i++){const n=Math.max(1,Math.round(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/2.5)),I=(l,t)=>[l[i-1][0]+(l[i][0]-l[i-1][0])*t,l[i-1][1]+(l[i][1]-l[i-1][1])*t];for(let j=0;j<n;j++){const a=I(p,j/n),b=I(p,(j+1)/n),A=I(B,j/n),D=I(B,(j+1)/n),ya=y(...a),yb=y(...b),k=sc(col(c),.95+.1*rn()),V=(q,v)=>[q[0],v,q[1]],f=(e,...q)=>vers(e,q,l,k);
   f([2*a[0]-A[0],ya,2*a[1]-A[1]],V(a,ya-.4),V(b,yb-.4),V(b,yb+h),V(a,ya+h));f([2*A[0]-a[0],ya,2*A[1]-a[1]],V(A,ya-.4),V(D,yb-.4),V(D,yb+h),V(A,ya+h));f([a[0],ya+99,a[1]],V(a,ya+h),V(b,yb+h),V(D,yb+h),V(A,ya+h));if(!j&&i===1)f([2*a[0]-b[0],ya,2*a[1]-b[1]],V(a,ya-.4),V(A,ya-.4),V(A,ya+h),V(a,ya+h));if(j===n-1&&i===p.length-1)f([2*b[0]-a[0],yb,2*b[1]-a[1]],V(b,yb-.4),V(D,yb-.4),V(D,yb+h),V(b,yb+h))}
   if(h>.35)X.choc(W0,[p[i-1],p[i]],y(...p[i])-1,y(...p[i])+h)}};

 // ================= sols et terrains =================
 const terrains=()=>{graine(71);
  // --- cour goudronnée ---
  const G=[[-1227.5,-1137.5],[-1221.5,-1121.5],[-1216,-1108.5],[-1207.5,-1095.5],[-1200.5,-1084],[-1192.5,-1077.5],[-1186,-1070],[-1180,-1062]],D=[[-1166.8,-1060],[-1168.8,-1070.2],[-1174.8,-1078.8],[-1179.9,-1088.8],[-1187,-1104.8],[-1193,-1119.8],[-1198.6,-1132.3],[-1205,-1147]];nappe([...G,...D],haut(null,.07),'#a39c93',2);
  for(let i=0;i<18;i++){const t=(i+.3)/18,x=-1207+14*t,z=-1097+19*t,M=repere([x,z],[14,19]);tapis(M,[-1.3+.0,-.95],[-1.25,1.25],haut(null,.1),()=>lin('#d6d3ca'))}
  // --- pavage rose devant la salle, chemin des tennis ---
  const rose=[[-1277,-1105.5],[-1268,-1106],[-1253,-1104.7],[-1240,-1106.2],[-1228,-1108.3],[-1221,-1111.5]];ruban(rose,4.2,'#a68678',.07);nappe([[-1232.5,-1117.6],[-1224.2,-1121],[-1221.8,-1115.2],[-1229.8,-1111.9]],haut(null,.065),'#a68678');
  const mon=[[-1277.5,-1107],[-1281.5,-1112.5],[-1286,-1120],[-1290.5,-1126.5],[-1296,-1131.5]];ruban(mon,2.9,'#a29b8e',.065);muret(cote(rose,2.1),.22,.12,'#c2bdb0');muret(cote(mon,-1.6),.22,.14,'#b9b4a7');
  // --- tennis : traits pris dans le sol ---
  const TR=lin('#cfccb2'),dir=[.968,-.2505],court=(c,yA,k)=>{const M=repere(c,dir),e=.03,us=[],ks=[];for(const u of[-5.485,-4.115,0,4.115,5.485])us.push(u-e,u+e);for(const v of[-11.885,-6.4,6.4,11.885])ks.push(v-e,v+e);ks.push(-11.7,11.7);
    tapis(M,[-6.1,...us,6.1],[-12.6,...ks,12.6],haut(yA,.09),(u,v)=>{const a=Math.abs(u),b=Math.abs(v),n=(x,y)=>Math.abs(x-y)<e;return b<11.92&&a<5.52&&(n(a,5.485)||n(a,4.115)||n(b,11.885)&&a<5.52||n(b,6.4)&&a<4.12||n(a,0)&&(b<6.4||b>11.7))?TR:k});
    const y=haut(yA,.09)(...c);filet(M,-6.4,6.4,0,y,1.02);
    // chaise d'arbitre
    const b=O0(M),w='#d9dad6';for(const u of[7.0,7.5])for(const v of[-.3,.3])b(u,.05,v-.025,v+.025,y,y+1.6,METAL,w);b(6.98,.6,-.33,.33,y+1.6,y+1.66,METAL,w);b(7.52,.05,-.33,.33,y+1.66,y+2.25,METAL,w)};
  const eA=[[-1309.5,-1125.5],[-1294,-1129.2],[-1291.5,-1119],[-1285,-1095.5],[-1309,-1090.5],[-1308.3,-1118]],eB=[[-1316.4,-1087.3],[-1284.3,-1095],[-1275.2,-1060],[-1306.5,-1053]],oA='#878a62',oB='#918a66',tA=1655.27,tB=1655.22;
  nappe(eA,haut(tA,.05),oA,4);nappe(eB,haut(tB,.05),oB,4);jupe(eA,haut(tA,.05),.7,'#8f8a7c');jupe(eB,haut(tB,.05),.7,'#8f8a7c');
  court([-1297.9,-1110.5],tA+.03,lin(oA));court([-1303.3,-1071.65],tB+.03,lin(oB));court([-1287.7,-1075.6],tB+.03,lin(oB));
  const yT=haut(tA,.05);grillage([eA[1],eA[2],eA[3]],3.2,yT,{br:2,trous:[[18,19.6]]});grillage([eA[3],eA[4],eA[5],eA[0],eA[1]],3.2,yT);grillage([eB[1],eB[2]],3.2,yT,{br:2,trous:[[14,15.6]]});grillage([eB[2],eB[3],eB[0]],3.2,yT);grillage([eB[0],[-1309.6,-1088.9]],3.2,yT);
  // --- padel : deux courts bleus de 20 x 10 m, à la place du quatrième tennis ---
  const eD=[[-1278,-1095.5],[-1259.3,-1100],[-1249.6,-1062.2],[-1269,-1057]],yD=haut(1651.5,.05);nappe([[-1277.6,-1090.5],[-1257,-1090.5],[-1249.6,-1062.2],[-1269,-1057]],yD,'#4a4c4c',2);jupe([[-1277.2,-1090.5],[-1257,-1090.5],[-1249.6,-1062.2],[-1269,-1057]],yD,.6,'#a8a69e');
  for(const s of[-1,1]){const M=repere([-1263.4,-1075],dir),k0=s*5.35,yP=haut(1651.54,.09),bl=lin('#3b70a8'),e=.03,y=yP(...M.at(0,k0)),b=O0(M),N='#22262a';
   tapis(M,[-10,-6.98,-6.92,6.92,6.98,10],[k0-5,k0-e,k0+e,k0+5],yP,(u,v)=>Math.abs(Math.abs(u)-6.95)<e||Math.abs(v-k0)<e&&Math.abs(u)<6.95?lin('#dfe1de'):bl);
   filet(repere([-1263.4,-1075],[-.2505,-.968]),-k0-5,-k0+5,0,y,.92);// filet du nord au sud
   const P=(u,k,h)=>{b(u-.04,.08,k-.04,k+.04,y-.15,y+h,METAL,N)},T=(u,w,k0,k1,h)=>b(u,w,k0,k1,y+h-.05,y+h,METAL,N);
   for(const v of[-1,1]){for(let i=-5;i<=5;i++)P(i*2,k0+v*5,Math.abs(i)>3?4:3);T(-10,4,k0+v*5-.03,k0+v*5+.03,4);T(6,4,k0+v*5-.03,k0+v*5+.03,4);T(-10,20,k0+v*5-.03,k0+v*5+.03,2.98);for(let i=-2;i<=2;i++)P(v*10,k0+i*2.5,4);for(const h of[3,4])T(v*10-.03,.06,k0-5,k0+5,h);
    fin(()=>{const n=lin(N),L=(a,c,h0,h1)=>{for(let h=h0;h<h1;h+=.25)fil(M.V(...[a[0],y+h,a[1]]),M.V(c[0],y+h,c[1]),.01,n)};L([-10,k0+v*5],[-6,k0+v*5],3.1,4);L([6,k0+v*5],[10,k0+v*5],3.1,4);L([-6,k0+v*5],[6,k0+v*5],.15,3);L([v*10,k0-5],[v*10,k0+5],3.1,4)});
    X.choc(M,[[-10,k0+v*5],[10,k0+v*5]],y-.5,y+3);X.choc(M,[[v*10,k0-5],[v*10,k0-1]],y-.5,y+3);X.choc(M,[[v*10,k0+1],[v*10,k0+5]],y-.5,y+3)}}
  // cabane de bois et parasol, au nord des padels
  {const M=repere([-1267.6,-1092.2],[.968,-.2505]),b=O0(M),y=K.hAt(-1266,-1093);b(0,2.8,-2.2,0,y-.2,y+2.05,BOIS,'#8d6a48');b(.95,.85,0,.03,y,y+1.85,BOIS,'#6f5136');b(-.2,3.2,-2.4,.25,y+2.05,y+2.13,BOIS,'#6b655c',y+2.05,y+2.13);b(-.2,3.2,-2.4,-1.0,y+2.13,y+2.35,BOIS,'#6b655c');X.neige(M,-.2,3.2,-2.4,-1,y+2.35,.1);X.choc(M,[[0,0],[2.8,0],[2.8,-2.2],[0,-2.2],[0,0]],y-.5,y+2)}
  // --- terrain vert ---
  const V=[[-1252,-1102.3],[-1240,-1103.7],[-1228,-1105.6],[-1217,-1106],[-1213,-1094],[-1212,-1087],[-1214,-1084],[-1224,-1081.7],[-1240,-1079.3],[-1247.4,-1077.6]],yV=haut(1649.52,.05);nappe(V,yV,'#66835f',4);jupe(V,yV,.5,'#a8a69a');
  const panier=(x,z,d,c,w,h,bras)=>{const M=repere([x,z],[-d[1],d[0]]),b=O0(M),s=M.o[0]*d[0]+M.o[1]*d[1]>0?1:-1,y=K.hAt(x,z),B=(u,w,a,e,...r)=>b(u,w,Math.min(a*s,e*s),Math.max(a*s,e*s),...r);B(-.08,.16,-.08,.08,y-.2,y+3.2,METAL,c);B(-.06,.12,.05,bras,y+3.0,y+3.14,METAL,c);B(-w/2,w,bras,bras+.05,y+2.9,y+2.9+h,METAL,'#dcdedd');for(const v of[0,h-.07])B(-w/2,w,bras+.05,bras+.065,y+2.9+v,y+2.97+v,METAL,c);for(const u of[-w/2,w/2-.07])B(u,.07,bras+.05,bras+.065,y+2.9,y+2.9+h,METAL,c);
   fin(()=>{const C=M.at(0,s*(bras+.32)),r=.225;for(let i=0;i<12;i++){const p=a=>[C[0]+r*Math.cos(a*Math.PI/6),y+3.05,C[1]+r*Math.sin(a*Math.PI/6)];barre(p(i),p(i+1),.02,.02,'#c4562a')}for(let i=0;i<12;i++){const a=i*Math.PI/6,q=[C[0]+r*Math.cos(a),y+3.03,C[1]+r*Math.sin(a)],p=[C[0]+.13*Math.cos(a+.3),y+2.62,C[1]+.13*Math.sin(a+.3)],n=lin('#d8d8d2');K.K0.quad([p[0]-.006,p[1],p[2]],[p[0]+.006,p[1],p[2]],[q[0]+.006,q[1],q[2]],[q[0]-.006,q[1],q[2]],PT,n);K.K0.quad([p[0]+.006,p[1],p[2]],[p[0]-.006,p[1],p[2]],[q[0]-.006,q[1],q[2]],[q[0]+.006,q[1],q[2]],PT,n)}});X.choc(W0,[[x-.12,z],[x+.12,z]],y-.5,y+3)};
  panier(-1246.5,-1101,[.217,.976],'#7f8685',1.7,1,1.1);panier(-1240.5,-1079.2,[-.217,-.976],'#7f8685',1.7,1,1.1);
  // rampe de béton clair, du terrain vert à la plate-forme des padels
  {const M=repere([-1245.3,-1077.4],[-6.7,-1]),n=6,L=6.8;let y0=K.hAt(...M.at(-.2,-1.2));const y1=Math.max(y0+.4,K.hAt(...M.at(L+.3,-1.2)));const b=O0(M);for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+1)/n;b(L*i/n,L/n+.02,-2.5,0,y0-.5,y,CIMENT,sc(lin('#cbc8be'),.96+.08*rn()));X.pas(M,L*i/n,L/n,-2.5,0,y);X.neige(M,L*i/n+.03,L/n-.06,-2.45,-.05,y,.05)}}
  // --- basket bleu et vert : zone arrondie découpée bande par bande ---
  {const M=repere([-1200,-1135],[6.8,16.2]),L=17.57,P=14.4,y=(x,z)=>K.hAt(x,z)+.13,ve=lin('#7a9860'),bl=lin('#6ba3c8'),bf=lin('#4f8fbd'),bc=lin('#dfe2de'),c=8.8,kc=1.6,R=6.75,arc=(k,r)=>k<kc?r:k<kc+r?Math.sqrt(Math.max(0,r*r-(k-kc)**2)):0,ks=[.9,.96,kc];for(let i=1;i<=12;i++)ks.push(kc+(R-.03)*Math.sin(i*Math.PI/24));for(let i=0;i<=4;i++)ks.push(kc+R+.03+(P-.9-kc-R-.03)*i/4);ks.push(5.8,5.86,P-.96);ks.sort((a,b)=>a-b);
   const pose=(k0,k1,f)=>{const A=f(k0),B=f(k1),m=f((k0+k1)/2);for(let i=1;i<A.length;i++){if(Math.max(A[i][0]-A[i-1][0],B[i][0]-B[i-1][0])<.002)continue;plat([[A[i-1][0],k0],[A[i][0],k0],[B[i][0],k1],[B[i-1][0],k1]].map(([u,k])=>{const[x,z]=M.at(u,k);return[x,y(x,z),z]}),m[i][1])}};
   pose(0,.9,()=>[[0],[6,ve],[12,ve],[L,ve]]);pose(P-.9,P,()=>[[0],[6,ve],[12,ve],[L,ve]]);
   for(let i=1;i<ks.length;i++){const a=ks[i-1],b=ks[i],q=(a+b)/2;if(b-a<.003)continue;const bord=q<.96||q>P-.96;pose(a,b,k=>{const e=arc(k,R+.03),d=arc(k,R-.03),cl=q<5.83,w=cl&&!bord?1:0,z=2.45,t=q>5.8&&q<5.86&&!bord,E=Math.max(e,cl||t?0:0),Z=Math.min(z,d);return bord?[[0],[.9,ve],[L-.9,bc],[L,ve]]:[[0],[.9,ve],[.96,bc],[c-E,bl],[c-d,bc],[c-Z,ve],[c-Math.max(0,Z-.05),w||t?bc:ve],[c+Math.max(0,Z-.05),w?bf:t?bc:ve],[c+Z,w||t?bc:ve],[c+d,ve],[c+E,bc],[L-.96,bl],[L-.9,bc],[L,ve]]})}
   const p=M.at(c,.35);panier(p[0],p[1],M.o,'#3a6fa6',1.8,1.05,1.0);
   jupe([M.at(0,0),M.at(L,0),M.at(L,P),M.at(0,P)],y,.3,'#8f9a80')}
  // --- terrain clair, balustrade rouge, filets hauts ---
  {const q=[[-1203,-1111],[-1191,-1115.8],[-1182.9,-1097.3],[-1194.8,-1091.7]],y=(x,z)=>K.hAt(x,z)+.13;nappe(q,y,'#cdc9bd',2);jupe(q,y,.3,'#b9b5a9');
   for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),M=repere(a,[b[0]-a[0],b[1]-a[1]]),o=O0(M),n=Math.round(L/2);for(let j=0;j<n;j++){if(i===3&&j===Math.floor(n/2))continue;const u=L*j/n,w=L/n,g=y(...M.at(u+w/2,0));o(u,.09,-.045,.045,g-.3,g+.55,BOIS,'#7d342d');for(const v of[.05,.28])o(u,w,-.02,.02,g+v,g+v+.21,BOIS,sc(lin('#8e3b34'),.92+.16*rn()));o(u,w,-.05,.05,g+.5,g+.55,BOIS,'#7d342d');X.choc(M,[[u,0],[u+w,0]],g-.6,g+.6)}}
   const f=(i,t)=>{const a=q[i],b=q[(i+1)%4];return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]};for(let i=0;i<4;i++){const L=Math.hypot(f(i,1)[0]-f(i,0)[0],f(i,1)[1]-f(i,0)[1]),n=Math.round(L/4.2),h=4.5;for(let j=0;j<n;j++){const a=f(i,j/n),b=f(i,(j+1)/n),A=y(...a),B=y(...b);pieu(a[0],a[1],A-.3,A+h,.07,'#2f5a44');barre([a[0],A+h-.05,a[1]],[b[0],B+h-.05,b[1]],.04,.04,'#2f5a44');fin(()=>{const c=lin('#5a6a62');for(let v=1.5;v<h-.2;v+=.4)fil([a[0],A+v,a[1]],[b[0],B+v,b[1]],.008,c)})}}}
  // --- mâts d'éclairage ---
  for(const[x,z,h,n,a]of[[-1249.3,-1086,9.6,2,1.3],[-1252.6,-1072,9.6,2,1.3],[-1256.8,-1091,9.6,2,1.3],[-1224.3,-1082.5,9.6,2,0],[-1291.8,-1120.3,9.6,2,1.3],[-1287.5,-1103.8,9.6,2,1.3],[-1282.9,-1085.8,12,3,1.3],[-1278.2,-1068.6,12,3,1.3]])lampe(x,z,h,n,a);
  jeux()};

 // ================= aire de jeux =================
 const jeux=()=>{const bet='#aaa598';ruban([[-1216,-1039],[-1213.5,-1029],[-1215,-1026],[-1212,-1022],[-1211,-1010.7]],1,bet);ruban([[-1191.5,-1040],[-1189.3,-1027],[-1187.5,-1016]],1.1,bet);
  const y=(x,z)=>K.hAt(x,z)+.07,ve='#647f63',rond=(x,z)=>nappe([...Array(14)].map((_,i)=>[x+1.7*Math.cos(i*Math.PI/7),z+1.7*Math.sin(i*Math.PI/7)]),y,ve,4),rect=(x,z,a,b)=>{const M=repere([x,z],[.985,.17]);nappe([M.at(-a/2,-b/2),M.at(a/2,-b/2),M.at(a/2,b/2),M.at(-a/2,b/2)],y,ve)};
  // jeux à ressort
  [[-1208.7,-1035],[-1207.8,-1029.8],[-1208,-1024.7],[-1208.8,-1018]].forEach(([x,z],i)=>{rond(x,z);const b=O0(repere([x,z],[.8,.6])),g=y(x,z),c=['#8a6a3c','#6f7f4a','#8a4a3a','#4f6f86'][i];b(-.09,.18,-.09,.09,g,g+.42,METAL,'#4a4c4c');b(-.45,.9,-.11,.11,g+.42,g+.62,BOIS,c);b(.28,.12,-.09,.09,g+.62,g+.98,BOIS,c);b(.3,.07,-.24,.24,g+.86,g+.92,METAL,'#4a4c4c')});
  for(const[x,z,a,b]of[[-1197,-1035.4,5,6],[-1196,-1026,5.5,8.5],[-1194.5,-1018,3.6,8],[-1203.7,-1018,5.5,7]])rect(x,z,a,b);
  const bois='#8a6d4c',tour=(x,z,d,h)=>{const M=repere([x,z],d),b=O0(M),g=y(x,z);for(const u of[-.7,.6])for(const k of[-.7,.6])b(u,.1,k,k+.1,g-.2,g+h+1.75,BOIS,bois);b(-.75,1.5,-.75,.75,g+h-.08,g+h,BOIS,bois);for(const v of[.25,.55,.85]){b(-.7,1.4,-.72,-.67,g+h+v-.08,g+h+v,BOIS,bois);b(-.72,.05,-.7,.7,g+h+v-.08,g+h+v,BOIS,bois)}
   const T=g+h+1.7,F=v=>M.V(0,T+.65,v);for(const s of[-1,1])vers([M.V(s*9,T+20,0)[0],T+20,M.V(s*9,0,0)[2]],[M.V(s*.95,T,-.95),M.V(s*.95,T,.95),F(.95),F(-.95)],BOIS,'#6f5a42');for(const s of[-1,1])vers(M.V(0,T,s*9),[M.V(-.95,T,s*.95),M.V(.95,T,s*.95),F(s*.95),F(s*.95)],BOIS,'#6f5a42');
   // toboggan et échelle
   const p=[[.75,g+h],[1.2,g+h-.12],[h*1.35+.7,g+.3],[h*1.35+1.3,g+.26]],c=lin('#a9aeb0');for(let i=1;i<p.length;i++){const[a,A]=p[i-1],[e,E]=p[i];vers(M.V(0,g+99,0),[M.V(a,A,-.24),M.V(e,E,-.24),M.V(e,E,.24),M.V(a,A,.24)],METAL,c);vers(M.V(0,g-99,0),[M.V(a,A-.03,-.24),M.V(e,E-.03,-.24),M.V(e,E-.03,.24),M.V(a,A-.03,.24)],METAL,sc(c,.6));for(const s of[-.26,.24])barre(M.V(a,A+.08,s),M.V(e,E+.08,s),.03,.2,'#8d7a4a')}
   for(let v=.3;v<h;v+=.3)b(-.98,.05,-.3,.3,g+v,g+v+.05,BOIS,bois);b(-1.0,.07,-.34,-.27,g-.1,g+h,BOIS,bois);b(-1.0,.07,.27,.34,g-.1,g+h,BOIS,bois);X.choc(M,[[-.7,-.7],[.7,-.7],[.7,.7],[-.7,.7],[-.7,-.7]],g-.5,g+2)};
  tour(-1197.7,-1035,[0,-1],1.2);tour(-1196.3,-1025.5,[.1,-1],1.5);tour(-1203.7,-1017.6,[0,-1],1.2);
  {const b=O0(repere([-1194.5,-1018],[.17,.985])),g=y(-1194.5,-1018);b(-1.6,3.2,-.08,.08,g+.5,g+.64,BOIS,bois);b(-.12,.24,-.14,.14,g-.1,g+.5,METAL,'#4a4c4c');for(const u of[-1.2,1.15])b(u,.05,-.2,.2,g+.86,g+.91,METAL,'#4a4c4c'),b(u,.05,-.03,.03,g+.64,g+.86,METAL,'#4a4c4c')}
  for(const[x,z,a]of[[-1213,-1032,1.4],[-1209.5,-1014,.2],[-1189,-1031.5,1.4],[-1200,-1014.5,.3]]){const b=O0(repere([x,z],[Math.cos(a),Math.sin(a)])),g=y(x,z);for(const u of[-.75,.65])b(u,.1,-.2,.2,g-.1,g+.42,BOIS,'#6f5a42');b(-.9,1.8,-.22,.22,g+.42,g+.48,BOIS,'#8a6d4c');b(-.9,1.8,-.27,-.22,g+.62,g+.82,BOIS,'#8a6d4c');for(const u of[-.75,.65])b(u,.1,-.27,-.22,g+.42,g+.82,BOIS,'#6f5a42')}
  // clôture basse à lisses
  const c=[[-1208,-1040.5],[-1216,-1039],[-1213.5,-1029],[-1215,-1026],[-1212,-1022],[-1211,-1010.7],[-1204,-1010.3],[-1188,-1015.8],[-1175,-1020.5],[-1163,-1027.5],[-1158.7,-1033],[-1159.3,-1037],[-1167,-1045.3]];for(let i=1;i<c.length;i++){const a=c[i-1],b=c[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/2)),P=j=>{const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;return[x,K.hAt(x,z),z]};for(let j=1;j<=n;j++){const p=P(j-1),q=P(j);pieu(q[0],q[2],q[1]-.2,q[1]+1,.1,'#7f6b52',BOIS);for(const v of[.45,.85])barre([p[0],p[1]+v,p[2]],[q[0],q[1]+v,q[2]],.05,.1,'#8a7559',BOIS)}X.choc(W0,[a,b],P(n)[1]-1,P(n)[1]+1)}};

 // ================= bâtiments =================
 const verre=(O,u,w,y0,y1,k,c,p=1.3)=>{const n=Math.max(1,Math.round(w/p));for(let i=0;i<n;i++)O.vitre(u+w*i/n+.03,w/n-.06,y0+.04,y1-y0-.08,k,.9);for(let i=0;i<=n;i++)O.b(u+w*i/n-.03,.06,k-.05,k+.05,y0,y1,METAL,c);for(const v of[y0,y1-.06])O.b(u,w,k-.05,k+.05,v,v+.06,METAL,c)};
 return{
 vw_pelouse(){terrains();
  // bandeau vert en tête de la façade des garages
  const M=m(4),O=outils(K,M);O.b(0,M.L,0,.14,1653.55,1654.6,METAL,'#5c7850');O.b(-.05,M.L+.1,0,.2,1654.56,1654.64,METAL,'#4d6845');O.b(4.5,9.5,0,1.3,1652.95,1653.1,METAL,'#5c7850');X.neige(M,4.6,9.3,.05,1.25,1653.1,.08)},
 vw_salle(){graine(72);
  // grand pan de tôle penché, côté nord : du chéneau au pied
  {const M=m(0),L=M.L,b=O0(M),T=1657.85,k0=.12,k1=2.6,yb=1652.6,g=1648.4,n=Math.round(L/3.5),c='#8a8276';for(let i=0;i<n;i++){const a=L*i/n,e=L*(i+1)/n,k=sc(lin(c),.95+.1*rn());Q(M.V(a,yb,k1),M.V(e,yb,k1),M.V(e,T,k0),M.V(a,T,k0),METAL,k);Q(M.V(a,g,k1),M.V(e,g,k1),M.V(e,yb,k1),M.V(a,yb,k1),METAL,sc(k,.92))}
   b(-.05,L+.1,-.2,k0+.08,T-.06,T+.08,METAL,'#a89f8e');fin(()=>{for(let u=.4;u<L;u+=.8){const p=[M.V(u,yb,k1+.03),M.V(u+.05,yb,k1+.03),M.V(u+.05,T,k0+.03),M.V(u,T,k0+.03)];Q(...p,METAL,lin('#766e63'))}});
   for(const[u,s]of[[0,-1],[L,1]]){const w=M.V(u+s*9,yb,1);vers(w,[M.V(u,g,-.2),M.V(u,g,k1),M.V(u,yb,k1),M.V(u,yb,-.2)],METAL,'#6f665b');vers(w,[M.V(u,yb,-.2),M.V(u,yb,k1),M.V(u,T,k0),M.V(u,T,-.2)],METAL,'#6f665b')}X.choc(M,[[0,0],[0,k1],[L,k1],[L,0]],g,T);
   // panneau clair vu sur le pan, au bout est
   const P=(u,t)=>M.V(u,yb+(T-yb)*t,k1+(k0-k1)*t+.05);Q(P(.9,.1),P(3.6,.1),P(3.6,.72),P(.9,.72),METAL,lin('#8f9180'))}
  // pignon est : tôle nervurée brune, deux bandes claires, grilles
  {const M=repere([-1233.35,-1123.4],[-.385,-.9229]),L=18.9,O=outils(K,M),top=u=>{const v=L-u;return 1600+(v<8?57.72+.1*v:58.52-.08*(v-8))+.02},bas=u=>u>L-8.9?1649.2:1653.2,k0=-.12,k1=.02,X0=[0,2.2,4.2,5.4,6.6,L-8.9,L-8,L-4,L];for(let i=1;i<X0.length;i++){const a=X0[i-1],e=X0[i],c=i===2||i===4?'#a59d90':'#6f665b';Q(M.V(a,bas((a+e)/2),k1),M.V(e,bas((a+e)/2),k1),M.V(e,top(e),k1),M.V(a,top(a),k1),METAL,lin(c));fin(()=>{for(let u=a+.15;u<e-.05;u+=.3)O.b(u,.07,k1,k1+.035,bas((a+e)/2),top(u),METAL,sc(lin(c),.82))})}
   for(const[a,e]of[[0,L-8],[L-8,L]])barre(M.V(a,top(a)+.06,-.1),M.V(e,top(e)+.06,-.1),.36,.16,'#8f887b');vers(M.V(-9,1655,0),[M.V(0,1653.2,-.9),M.V(0,1653.2,k1),M.V(0,top(0),k1),M.V(0,top(0),-.9)],METAL,'#6f665b');
   for(const[u,y]of[[8,1656.6],[14.6,1656.5]]){O.b(u,.9,k1,k1+.06,y,y+.75,METAL,'#8b857a');for(let v=.08;v<.7;v+=.13)O.b(u+.06,.78,k1+.06,k1+.075,y+v,y+v+.05,METAL,'#4c4741')}}
  // auvent blanc de l'entrée sud-est, édicule blanc au sud
  {const M=m(8),y=1652.3;O0(M)(-.4,2.2,0,1.5,y-.14,y,METAL,'#dcdcd6');X.neige(M,-.35,2.1,.05,1.45,y,.08)}
  {const M=m(11),b=O0(M),g=K.hAt(...M.at(M.L/2,1.4));b(.15,2.5,0,2.4,g-.3,g+2.55,CIMENT,'#dddbd3');b(.05,2.7,0,2.5,g+2.55,g+2.65,METAL,'#c9c7bf');X.neige(M,.1,2.6,.05,2.45,g+2.65,.1);X.choc(M,[[.15,0],[.15,2.4],[2.65,2.4],[2.65,0]],g-.5,g+2.5)}},
 vw_piscine(){graine(73);const C=[-1242.46,-1074.9],P=(a,b)=>[C[0]+.9769*a+.2138*b,C[1]-.2138*a+.9769*b],V=(a,y,b)=>{const c=P(a,b);return[c[0],y,c[1]]};
  const pr=[[-.15,49.1],[0,51.3],[1,52.6],[2,53.6],[3,54.3],[5,55.4],[7,55.9],[8.7,56.2],[10.5,56.35],[12.3,56.1],[14,55.75],[15.5,55.25],[17,54.6],[18.2,53.75],[19.2,52.9],[20.1,51.4],[20.4,49.1]].map(([a,y])=>[a,1600+y]);
  const blocs=[[0,6,0],[6,12,-.07],[12,18,0],[18,24,-.2],[24,30,-.07],[30,35.6,0]],alu='#a7acab',ca=10.2;
  for(const[b0,b1,dy]of blocs){const p=pr.map(([a,y])=>[a+(a<ca?-dy*.7:dy*.7),y>1650?y+dy:y]),h=[p[0],...p.slice(1)];
   for(let i=1;i<h.length;i++){const[a,A]=h[i-1],[e,E]=h[i],m2=(b0+b1)/2,d=[V((a+e)/2+(((a+e)/2-ca)*3),(A+E)/2+12,m2)][0],bande=i===1||i===h.length-1;
    for(const[x,z]of[[b0,m2],[m2,b1]]){const q=[V(a,A,x),V(a,A,z),V(e,E,z),V(e,E,x)];vers(bande?V(a<ca?-20:40,A,x):d,q,METAL,sc(lin(bande?'#6f8791':'#b3bcbd'),.96+.07*rn()))}
    // traverses et arceaux d'aluminium
    fin(()=>{const n=4;for(let j=0;j<=n;j++){const z=b0+(b1-b0)*j/n,z0=Math.max(b0,z-.03),z1=Math.min(b1,z+.03),f=.035,na=a<ca?-f:f,ne=e<ca?-f:f;vers(d,[V(a+na,A+f,z0),V(a+na,A+f,z1),V(e+ne,E+f,z1),V(e+ne,E+f,z0)],METAL,alu)}const f=.03;vers(d,[V(a+(a<ca?-f:f),A+f,b0),V(a+(a<ca?-f:f),A+f,b1),V(a+(e-a)*.05,A+(E-A)*.05+f,b1),V(a+(e-a)*.05,A+(E-A)*.05+f,b0)],METAL,alu)});
    // tranche visible au ressaut entre deux éléments
    for(const[z,s]of[[b0,-1],[b1,1]])if(!bande&&z>0&&z<35)vers(V((a+e)/2,(A+E)/2,z+s*9),[V(a,A,z),V(e,E,z),V(e+(ca-e)*.03,E-.28,z),V(a+(ca-a)*.03,A-.28,z)],METAL,alu)}
   for(const s of[0,1]){const p=s?h[h.length-1]:h[0];barre(V(p[0],1649.2,b0),V(p[0],1649.2,b1),.2,.25,'#b5b3ab',CIMENT)}}
  // pignons vitrés, montants serrés
  const li=a=>{for(let i=1;i<pr.length;i++)if(a<=pr[i][0]){const[x,y]=pr[i-1],[e,E]=pr[i];return y+(E-y)*(a-x)/(e-x)}return pr[pr.length-1][1]};
  for(const s of[0,1]){const M=s?repere(P(0,35.6),[.9769,-.2138]):repere(P(20.25,0),[-.9769,.2138]),L=20.25,T=u=>li(s?u:L-u),O=outils(K,M),n=17,g=1649.25;
   for(let i=0;i<n;i++){const a=L*i/n,e=L*(i+1)/n,A=Math.min(T(a+.02),T(e-.02)),B=Math.max(T(a+.02),T(e-.02));if(A>g+.3)O.vitre(a+.03,e-a-.06,g+.1,A-g-.12,.0,.9);const p=[M.V(a,A,.01),M.V(e,A,.01),M.V(e,T(e-.02),.01),M.V(a,T(a+.02),.01)];if(B-A>.02)Q(...p,METAL,lin('#7f959e'))}
   for(let i=0;i<=n;i++){const a=Math.min(L-.03,Math.max(.03,L*i/n));O.b(a-.03,.06,-.04,.07,g,T(a),METAL,alu)}for(const v of[0,2.1,4.2])O.b(v>3?2:.2,L-(v>3?4:.4),-.04,.06,g+v,g+v+.07,METAL,alu);
   for(let i=1;i<pr.length;i++){const f=j=>s?pr[j][0]:L-pr[j][0];barre(M.V(f(i-1),pr[i-1][1]-.05,.04),M.V(f(i),pr[i][1]-.05,.04),.14,.16,alu)}}
  {const c=P(-.2,0),r=[P(-.2,0),P(20.4,0),P(20.4,35.6),P(-.2,35.6),c];X.choc(W0,r,1648,1655)}
  // coffret technique beige au pied du pignon nord
  {const M=repere([-1221.4,-1080.4],[-.9769,.2138]),g=K.hAt(-1222,-1080);O0(M)(0,1.5,-.8,0,g-.2,g+1.5,METAL,'#b9ab90')}},
 vw_rond(){graine(74);const c=[-1203,-1067.7],N=32,V=(i,r,y)=>[c[0]+r*Math.cos(i*2*Math.PI/N),y,c[1]+r*Math.sin(i*2*Math.PI/N)],dh=(i,r)=>V(i+.5,r*3,1652.5);
  // auvent et bandeau de béton, un peu évasé
  for(let i=0;i<N;i++){const k=sc(lin('#b3aea3'),.96+.08*rn()),up=V(i,0,1700),q=(e,r0,y0,r1,y1,f=1)=>vers(e,[V(i,r0,y0),V(i+1,r0,y0),V(i+1,r1,y1),V(i,r1,y1)],CIMENT,sc(k,f));q(dh(i,12.5),12.45,1651.8,12.75,1653.08);q(up,12.75,1653.08,12.35,1653.08,1.05);q(V(i+.5,0,1653),12.35,1653.08,12.35,1652.55,.9);q(up,12.35,1652.66,9.8,1652.7,.85);q(V(i,0,1600),12.45,1651.8,9.9,1651.8,.6);
   const s=[V(i,12.72,1653.08),V(i+1,12.72,1653.08)];if(i>=2&&i<=14)vers(V(i+.5,30,1653),[V(i,11.2,1652.6),V(i+1,11.2,1652.6),V(i+1,11.2,1653.4),V(i,11.2,1653.4)],METAL,'#6b2a2a'),vers(V(i+.5,0,1653),[V(i,11.15,1652.6),V(i+1,11.15,1652.6),V(i+1,11.15,1653.4),V(i,11.15,1653.4)],METAL,'#6b2a2a');K.K0.quad([s[1][0],s[1][1]+.06,s[1][2]],[s[0][0],s[0][1]+.06,s[0][2]],V(i,12.38,1653.14),V(i+1,12.38,1653.14),5,[.13,.125,.12])}
  // vitrages sombres sous l'auvent, à l'étage de la piscine
  for(let i=0;i<16;i++){const M=m(i),g=Math.max(1649.35,K.hAt(...M.at(M.L/2,.6))+.12);if(g<1650.4)verre(outils(K,M),.12,M.L-.24,g+.05,1651.75,.08,'#4a4643')}
  // lanternon : cône de bardeaux en trois rangs, jambes inclinées, mât
  const n=16,W=(i,r,y)=>[c[0]+r*Math.cos(i*2*Math.PI/n),y,c[1]+r*Math.sin(i*2*Math.PI/n)],r=[[3.3,1653.75],[2.2,1654.75],[1.12,1655.7],[.05,1656.6]];
  for(let i=0;i<n;i++){for(let j=1;j<r.length;j++){const[a,A]=r[j-1],[e,E]=r[j],k=sc(lin('#8f8174'),.86+.26*rn());vers(W(i+.5,40,1690),[W(i,a+.08,A),W(i+1,a+.08,A),W(i+1,e,E+.03),W(i,e,E+.03)],BOIS,k);vers(W(i,0,1600),[W(i,a+.08,A),W(i+1,a+.08,A),W(i+1,e,E-.06),W(i,e,E-.06)],BOIS,sc(k,.45))}
   vers(W(i+.5,30,1653),[W(i,1.9,1652.6),W(i+1,1.9,1652.6),W(i+1,1.9,1654.9),W(i,1.9,1654.9)],BOIS,'#3a2a26');if(i%4!==3){const a=W(i,4.5,1652.6),b=W(i,3.1,1653.85),t=[-Math.sin(i*2*Math.PI/n)*.07,Math.cos(i*2*Math.PI/n)*.07];const p=(q,s,h)=>[q[0]+t[0]*s,q[1]+h,q[2]+t[1]*s];vers(W(i,30,1690),[p(a,-1,.1),p(a,1,.1),p(b,1,.1),p(b,-1,.1)],BOIS,'#8c7f70');vers(W(i,0,1600),[p(a,-1,-.06),p(a,1,-.06),p(b,1,-.06),p(b,-1,-.06)],BOIS,'#6c6054');for(const s of[-1,1])vers([a[0]+t[0]*s*99,1653,a[2]+t[1]*s*99],[p(a,s,-.06),p(b,s,-.06),p(b,s,.1),p(a,s,.1)],BOIS,'#7a6e60')}}
  pieu(c[0],c[1],1656.4,1661.5,.09,'#c4c6c4')},
 vw_passage(){graine(75);for(const i of[0,2]){const M=m(i),O=outils(K,M),g=Math.max(1649.2,K.hAt(...M.at(M.L/2,.8)))+.1,d=u=>Math.hypot(M.at(u,.4)[0]+1203,M.at(u,.4)[1]+1067.7);let a=0,e=M.L;while(a<e&&d(a)<12.6)a+=.1;while(e>a&&d(e)<12.6)e-=.1;verre(O,a+.1,e-a-.1,g,1651.75,.06,'#4a4643');O.b(a,e-a,0,.75,1651.8,1652.75,CIMENT,'#5a554e');X.neige(M,a+.05,e-a-.1,.02,.72,1652.75,.08)}},
 vw_annexe(){graine(76);const M=m(1),L=M.L;for(let i=0;i<4;i++){const N=m(i);O0(N)(-.1,N.L+.2,0,.1,1652.75,1653.12,METAL,'#d3d1c8')}
  // appareils posés sur le toit, vus du ciel
  const b=O0(M);for(const[u,k]of[[L-3,-3],[L-3,-5.4],[L-10,-5.5],[L-13,-1.9],[L-16.4,-1.7]])b(u,1.2,k-.5,k+.5,1652.9,1653.65,METAL,'#8d9090')}}};
