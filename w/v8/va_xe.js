// Valberg, route de Guillaumes à la sortie ouest : parking à rondins, murs de moellons, grillage, garage et portillon, carrière à chevaux, mur-jardinières, et compléments de maisons.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect, le laser et la photo aérienne pour les places et les hauteurs. Boîte à outils de va_g.js et va_q.js.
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
 // clôture : poteaux et lisses rondes ; y(s) bas, hs hauteurs des lisses
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,6)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,6)}};
 const sol=(x,z)=>K.hAt(x,z),NOIR=['#5f5b53','#6b675e','#55524b','#777167','#4d4a45'];
 // boîte posée entre deux points du plan : repère local, u de gauche à droite vu de devant
 const rep=(a,d)=>{const o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};return{L:1,D:d,o,at,V,r:()=>{}}};
// moellons à joints, repris de va_q.js
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 const moellons=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.82;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=Math.min(y0,yb(s));y1=Math.max(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t){const f=.62;G.push([s+(rn()-.5)*t*f,y+(rn()-.5)*ho*f])}
  const ga=(o.g??.022)/2;for(const c of G){const s=Math.min(s1,Math.max(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>dans(n,c[0],c[1],.05)))continue;
   let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.6)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(Math.min(s1,s+.1))-f(Math.max(s0,s-.1)))/(Math.min(s1,s+.1)-Math.max(s0,s-.1)),ma=Math.abs(pe(yt,s))>1.2?0:pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.01);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);for(const q of o.cp??[])p=coupe(p,...q);
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;if(t>.6)p=p.flatMap((q,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],m=(z,t)=>[q[0]+(z[0]-q[0])*t,q[1]+(z[1]-q[1])*t],d=(Math.hypot(a[0]-q[0],a[1]-q[1])<.05||Math.hypot(b[0]-q[0],b[1]-q[1])<.05);return d?[q]:[m(a,.24),m(b,.24)]});pierre(W,p,(o.e??.06)*(.45+.4*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
  for(const n of no)claveaux(W,n,o.cl??cols,o.lc??.16,(o.e??.06)+.03)};
 const claveaux=(W,n,cols,l,e)=>{const R=n.w/2,N=Math.max(5,Math.round(Math.PI*(R+n.r)/2/.16)),k=()=>sc(lin(cols[rn()*cols.length|0]),.85+.35*rn()),P=(a,x)=>[n.s-Math.cos(a)*(R+x),n.y+n.h+Math.sin(a)*(n.r+x)];
  for(let i=0;i<N;i++){const a=i/N*Math.PI+.03,b=(i+1)/N*Math.PI-.03,q=l*(.85+.35*rn());pierre(W,[P(b,-.01),P(a,-.01),P(a,q),P(b,q)],e,k())}
  for(const s of[-1,1])for(let y=n.y;y<n.y+n.h-.05;y+=.2){const q=l*(.8+.5*rn()),x=n.s+s*(R-.01),z=x+s*q,h=Math.min(y+.185,n.y+n.h);pierre(W,s>0?[[x,y],[z,y],[z,h],[x,h]]:[[z,y],[x,y],[x,h],[z,h]],e,k())}pierre(W,[[n.s-R-.1,n.y-.1],[n.s+R+.1,n.y-.1],[n.s+R+.1,n.y],[n.s-R-.1,n.y]],e+.04,k())};
 // axe de la route de Guillaumes (x, z, altitude, abscisse) ; A(s,k) : point à k mètres à l'est
 const AX=[[-1845.2,-1421.7,1670.16,186.07],[-1852.2,-1417.6,1670.07,194.19],[-1861.8,-1408.3,1669.92,207.58],[-1868.4,-1399.1,1669.78,218.92],[-1875.2,-1385.2,1669.59,234.39],[-1882.2,-1371.8,1669.37,249.51],[-1889.3,-1358.2,1669.16,264.86],[-1895.5,-1344.8,1668.93,279.63],[-1901.4,-1330.8,1668.68,294.82],[-1905.7,-1317.3,1668.44,309],[-1908.2,-1302.7,1668.23,323.81],[-1909.3,-1290.6,1668.07,335.96],[-1908.3,-1275.2,1667.9,351.4],[-1905.6,-1263.8,1667.74,363.14],[-1901.2,-1249.6,1667.53,378],[-1896.5,-1235.2,1667.36,393.15],[-1891.5,-1219.8,1667.31,409.34],[-1887.1,-1206.3,1667.39,423.54],[-1883.4,-1194.1,1667.54,436.3],[-1883.1,-1183.1,1667.71,447.32],[-1883.6,-1171.3,1668.06,459.14],[-1885.6,-1162,1668.54,468.66],[-1890.4,-1150.9,1668.71,480.77],[-1896.5,-1142.6,1669,491.1],[-1903.7,-1137.4,1669.31,500],[-1916.9,-1131.4,1669.75,514.51],[-1931.8,-1125.6,1670.13,530.5],[-1941.4,-1122.1,1670.38,540.72],[-1955.4,-1115.4,1670.78,556.24],[-1969.3,-1107.9,1671.24,572.04]],
  xy=s=>[0,1,2].map(j=>li(AX.map(a=>[a[3],a[j]]),s)),A=(s,k)=>{const a=xy(s-2),b=xy(s+2),c=xy(s),l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[c[0]+(b[1]-a[1])/l*k,c[1]-(b[0]-a[0])/l*k]},yr=s=>xy(s)[2],yn=(x,z)=>{let d=1e9,y=0;for(let v=186;v<=312;v+=3){const c=xy(v),q=Math.hypot(c[0]-x,c[1]-z);if(q<d){d=q;y=c[2]}}return y};
 // mur décrit par ses points le long de la route : [abscisse, recul, hauteur au-dessus de la route]
 const long=P=>{const p=P.map(q=>A(q[0],q[1])),W=chemin(p),S=P.map((q,i)=>[W.S[i],yr(q[0])+q[2]]);return{p,W,t:s=>li(S,s),s:v=>li(P.map((q,i)=>[q[0],W.S[i]]),v),v:s=>li(P.map((q,i)=>[W.S[i],q[0]]),s)}};
 // tronçon plein d'un mur entre s0 et s1
 const plein=(W,s0,s1,b,t,c,e0=-.42,e1=0,l=CIMENT)=>{const n=Math.max(1,Math.round((s1-s0)/1)),k=lin(c),V=W.V,q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.94+.12*rn())));for(let i=0;i<n;i++){const u=s0+(s1-s0)*i/n,v=s0+(s1-s0)*(i+1)/n,A=b(u),B=b(v),C=t(u),D=t(v);q(V(u,A,e1),V(v,B,e1),V(v,D,e1),V(u,C,e1));q(V(u,C,e1),V(v,D,e1),V(v,D,e0),V(u,C,e0),1.08);q(V(v,B,e0),V(u,A,e0),V(u,C,e0),V(v,D,e0),.8)}q(V(s0,b(s0),e0),V(s0,b(s0),e1),V(s0,t(s0),e1),V(s0,t(s0),e0),.9);q(V(s1,b(s1),e1),V(s1,b(s1),e0),V(s1,t(s1),e0),V(s1,t(s1),e1),.9)};
 // terre et herbe derrière un mur : du dessus du mur jusqu'à la rencontre du terrain ; E = [avancée, montée]
 const calotte=(W,s0,s1,t,E,c='#5b6b35')=>{const n=Math.max(1,Math.round((s1-s0)/1.6)),k=lin(c),P=(s,j)=>{const[x,z]=W.at(s,E[j][0]),y=t(s)+E[j][1],g=sol(x,z);return[x,Math.max(y,g-.05),z,y>g-.05]};for(let i=0;i<n;i++)for(let j=1;j<E.length;j++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n,p=[P(a,j-1),P(b,j-1),P(b,j),P(a,j)];if(p.some(q=>q[3]))K.quad(...p.map(q=>q.slice(0,3)),11,sc(k,.88+.24*rn()))}};
 const grille=(W,s0,s1,y,h=1.4,c='#2f6b4a')=>{const n=Math.max(1,Math.round((s1-s0)/2.6));for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;tube([W.V(s,y(s)-.2,-.2),W.V(s,y(s)+h,-.2)],.028,c,1,5)}for(const q of[0,s1-s0-1])if(q>=0)tube([W.V(s0+(q?s1-s0:0),y(s0+(q?s1-s0:0))+h*.8,-.2),W.V(s0+(q?s1-s0-1:1),y(s0+(q?s1-s0-1:1)),-.2)],.02,c,1,4);
  fin(()=>{const k=lin(c),r=.006,f=(a,b)=>{const u=(b[0]-a[0]),l=Math.hypot(u,b[1]-a[1]),dx=-(b[1]-a[1])/l*r,dy=u/l*r,V=(s,v)=>W.V(s,y(s)+v,-.2);Q(V(a[0]-dx,a[1]-dy),V(b[0]-dx,b[1]-dy),V(b[0]+dx,b[1]+dy),V(a[0]+dx,a[1]+dy),METAL,k)};for(const v of[.05,h/2,h-.03])for(let i=0;i<n;i++)f([s0+(s1-s0)*i/n,v],[s0+(s1-s0)*(i+1)/n,v]);
   for(let s=s0-h;s<s1;s+=.24)for(const d of[1,-1]){let a=d>0?[s,0]:[s,h],b=d>0?[s+h,h]:[s+h,0];const co=(p,q,x)=>{const t=(x-p[0])/(q[0]-p[0]);return[x,p[1]+(q[1]-p[1])*t]};if(a[0]<s0)a=co(a,b,s0);if(b[0]>s1)b=co(a,b,s1);if(b[0]-a[0]>.05)f(a,b)}})};
 const poteauB=(x,z,h,a=0)=>{const g=sol(x,z)-.4,c=lin('#bab5a9'),d=[Math.cos(a),Math.sin(a)],W=rep([x,z],d),V=(u,v,k)=>W.V(u,v,k),B=(u0,u1,k0,k1,y0,y1,r)=>{const q=[[u0,k1],[u1,k1],[u1,k0],[u0,k0]];for(let i=0;i<4;i++){const[a,b]=q[i],[e,f]=q[(i+1)%4];Q(V(a,y0,b),V(e,y0,f),V(e*r,y1,f*r),V(a*r,y1,b*r),CIMENT,sc(c,[1,.9,.95,.9][i]))}};for(const[u,v,k]of[[-.17,-.095,.13],[.095,.17,.13],[-.095,.095,.055]])B(u,v,-k,k,g,g+h+.4,.62);B(-.24,.24,-.2,.2,g-.1,g+.62,1);X.choc(W,[[-.18,0],[.18,0]],g,g+3);return g+h+.4};
return{
 // ---------------------------------------- point 51 : parking de part et d'autre de la route, lisse de rondins, bordure et grillage
 xe_parking(){graine(5101);
  // deux tronçons : le long de l'allée du 2115, puis au bord des places
  for(const p of[[[-1912.6,-1317.6],[-1911.9,-1322.1],[-1910.7,-1330.8],[-1910,-1335]],[[-1902.8,-1354.5],[-1897.1,-1364.1],[-1896.1,-1369],[-1888.6,-1383.7],[-1885.3,-1390.6],[-1880.8,-1399.9],[-1875.4,-1408.6],[-1868.5,-1417],[-1862,-1423],[-1856,-1427.8],[-1849,-1431]]]){const W=chemin(p),n=Math.round(W.L/2.45),c='#8b7a66',y=s=>{const q=W.at(s);return q[1]>-1356?sol(...q):Math.max(sol(...q),yn(...q)-.02)};
   for(let i=0;i<=n;i++){const s=.12+(W.L-.24)*i/n,g=y(s);tube([W.V(s,g-.35,-.12),W.V(s,g+.72,-.12)],.085,sc(lin('#77685a'),.85+.3*rn()),0,7);if(i<n){const e=.12+(W.L-.24)*(i+1)/n;tube([W.V(s-.1,g+.56,.05),W.V(e+.1,y(e)+.56,.05)],.095,sc(lin(c),.85+.3*rn()),0,7)}}
   fin(()=>{for(let i=0;i<=n;i++){const s=.12+(W.L-.24)*i/n,g=y(s);tube([W.V(s,g-.1,-.12),W.V(s,g+.07,-.12)],.17,'#a19d92',0,8)}});
   for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],Math.min(y(W.S[i-1]),y(W.S[i]))-.3,Math.max(y(W.S[i-1]),y(W.S[i]))+.75)}
  // côté talus : bordure de béton
  {const p=[];for(let s=188;s<=305;s+=6.5)p.push(A(s,7.9));const W=chemin(p),y=s=>Math.max(sol(...W.at(s,.5)),sol(...W.at(s)),yn(...W.at(s)));plein(W,0,W.L,s=>y(s)-.3,s=>y(s)+.13,'#aaa79d',-.16,0)}},
 // ---------------------------------------- points 54 et 60 : mur de moellons, grillage vert, garage et portillon du chalet
 xe_mur(){graine(5402);
  const L=long([[370.5,5.3,.5],[383,5.2,.55],[405,5.3,.6],[413,5.05,.6],[417.5,4.95,.7],[417.7,4.95,1.1],[423.6,4.8,1.25],[423.8,4.8,1.95],[429,4.78,2.05],[433,4.78,2.2],[437,4.78,2.5],[441,4.85,2.6],[444,5.2,2.7],[446.9,5.75,2.7],[449,6.2,2.45],[452,6.35,1.8],[455.6,5.95,1.05]]),W=L.W,b=s=>Math.min(sol(...W.at(s,.5)),yr(L.v(s)))-.35,sm=L.t,
   pa=[L.s(390),L.s(394)],po=[L.s(433.3),L.s(434.3)],ga=[L.s(444.1),L.s(446.7)],J='#cfc9bb',CS=['#978d83','#a59b8e','#877e75','#b2a899','#93887c','#a6937f'],C2=['#77736a','#858075','#696660','#928b7d','#7f7a70','#9a8f7a'],yg=yr(445.4)+.02,yp=yr(434)+.02;
  const T=[[0,pa[0],b,sm],[pa[1],po[0],b,sm],[po[0],po[1],()=>yp+1.95,sm],[po[1],ga[0],b,sm],[ga[0],ga[1],()=>yg+2.05,sm],[ga[1],W.L,b,sm]];
  for(const[u,v,y0,y1]of T)if(y0===b&&u<L.s(423)&&v>L.s(424)){plein(W,u,L.s(423.7),b,sm,J);plein(W,L.s(423.7),v,b,sm,'#857f73')}else plein(W,u,v,y0,y1,u>L.s(423)?'#857f73':J);
  fin(()=>{for(const[u,v,y0,y1]of T){if(y0===b)for(let a=u;a<v-.01;){const z=L.s(423.7);let e=Math.min(v,a+12);if(a<z-.1&&e>z)e=z;moellons(W,a,v-e<2?v:e,s=>Math.max(b(s)+.1,yr(L.v(s))-.25),s=>y1(s)-.05,a>L.s(423)?.31:.42,a>L.s(423)?C2:CS,{g:a>L.s(423)?.022:.05,e:.045});a=v-e<2?v:e}}
   // linteaux, puis dalle du garage
   plein(W,ga[0]-.25,ga[1]+.25,()=>yg+2.05,()=>yg+2.3,'#9b968a',-.1,.05);plein(W,po[0]-.12,po[1]+.12,()=>yp+1.95,()=>yp+2.12,'#8b867b',-.1,.05)});
  plein(W,ga[0]-.7,ga[1]+.9,s=>sm(s),s=>sm(s)+.14,'#a5a094',-1.4,.12);
  neige(W,s=>sm(s),-.4,-.02);
  // porte sombre et porte de garage, en retrait
  {const f=(a,e,k,y0,h,c)=>Q(W.V(a,y0,k),W.V(e,y0,k),W.V(e,y0+h,k),W.V(a,y0+h,k),BOIS,lin(c));f(po[0],po[1],-.4,yp-.1,2.05,'#2b2622');f(ga[0],ga[1],-.3,yg-.1,2.15,'#ab8a55');fin(()=>{for(let j=1;j<5;j++)f(ga[0],ga[1],-.295,yg+j*.41,.018,'#8a6a38');for(let j=1;j<5;j++)f(po[0]+j*.2,po[0]+j*.2+.012,-.395,yp,1.95,'#15110f')});
   for(const[u,v,k,h,y]of[[...po,-.4,1.95,yp],[...ga,-.3,2.05,yg]]){const c=lin('#8f897d');Q(W.V(u,y-.3,0),W.V(u,y-.3,k),W.V(u,y+h,k),W.V(u,y+h,0),CIMENT,c);Q(W.V(v,y-.3,k),W.V(v,y-.3,0),W.V(v,y+h,0),W.V(v,y+h,k),CIMENT,c)}}
  fin(()=>{const a=ga[0]-.95,y=yg+1.35;Q(W.V(a,y,.075),W.V(a+.5,y,.075),W.V(a+.5,y+.5,.075),W.V(a,y+.5,.075),METAL,lin('#26282a'))});
  {const[x,z]=A(412.5,6.6),g=sol(x,z);tube([[x,g-.2,z],[x,g+.55,z]],.24,'#d9d6c9',0,10);tube([[x-.0,g+.5,z-.3],[x,g+.78,z-.2],[x,g+.86,z],[x,g+.78,z+.2],[x,g+.5,z+.3]],.13,'#d9a51f',0,7)}
  // sol herbeux derrière
  calotte(W,0,L.s(443),sm,[[-.40,-.12],[-1.4,-.05],[-3,.05],[-5,.15],[-7.5,.3],[-10.5,.4]]);calotte(W,L.s(443),W.L,sm,[[-.40,-.12],[-1.4,-.05],[-3,.25],[-4.6,.6],[-6,1]]);
  // goudron devant le garage et le portillon, jusqu'à la chaussée
  {const c=lin('#77746e'),n=12,P=(i,j)=>{const v=437+(457-437)*i/n,w=W.at(L.s(Math.min(v,455.4)),.02),e=A(v,4.45),t=j/3,x=w[0]+(e[0]-w[0])*t,z=w[1]+(e[1]-w[1])*t;return[x,Math.max(sol(x,z)+.03,yr(v)-.02),z]};for(let i=0;i<n;i++)for(let j=0;j<3;j++)K.quad(P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j),11,sc(c,.94+.12*rn()))}
  // bande rouge passée entre la chaussée et le mur bas
  {const c=lin('#8d6a5e'),P=(v,j)=>{const[x,z]=A(v,j?5.2:4.45);return[x,Math.max(sol(x,z)+.03,yr(v)-.03),z]};for(let v=368;v<417;v+=1.75)K.quad(P(v,0),P(v+1.75,0),P(v+1.75,1),P(v,1),11,sc(c,.92+.16*rn()))}
  // grillage, portail vert, puis clôture brune à deux lisses
  grille(W,.1,pa[0]-.05,sm);grille(W,pa[1]+.05,L.s(423.7),sm);
  {const y=yr(392)+.05,g='#2f6b4a',m=(pa[0]+pa[1])/2;for(const s of[pa[0]+.05,pa[1]-.05])tube([W.V(s,y-.3,-.25),W.V(s,y+1.9,-.25)],.05,g,1,7);for(const[u,v]of[[pa[0]+.12,m-.03],[m+.03,pa[1]-.12]]){for(const[p,q]of[[[u,.12],[v,.12]],[[u,1.75],[v,1.75]],[[u,.12],[u,1.75]],[[v,.12],[v,1.75]],[[u,.95],[v,.95]]])tube([W.V(p[0],y+p[1],-.25),W.V(q[0],y+q[1],-.25)],.022,g,1,5);fin(()=>{for(let s=u+.12;s<v;s+=.12)tube([W.V(s,y+.12,-.25),W.V(s,y+1.75,-.25)],.007,g,1,3)})}
   const O=outils(K,rep(W.at(pa[1]+.35,-.75),[(W.at(pa[1]+1)[0]-W.at(pa[1])[0]),(W.at(pa[1]+1)[1]-W.at(pa[1])[1])].map((v,_,a)=>v/Math.hypot(...a))));const yc=sm(pa[1]);O.b(0,.6,-.3,0,yc-.4,yc+1.05,CIMENT,'#cfc6b0');O.b(-.03,.66,-.33,.03,yc+1.05,yc+1.1,CIMENT,'#a59f90')}
  {const u=L.s(424),v=L.s(448.2),n=Math.round((v-u)/2.1),c='#5b4636',y=s=>sm(s);const B=(s,w,e0,e1,a,b,k)=>{const t=sc(lin(k),.85+.3*rn()),V=W.V;Q(V(s,a,e1),V(s+w,a,e1),V(s+w,b,e1),V(s,b,e1),BOIS,t);Q(V(s+w,a,e0),V(s,a,e0),V(s,b,e0),V(s+w,b,e0),BOIS,t);Q(V(s,b,e1),V(s+w,b,e1),V(s+w,b,e0),V(s,b,e0),BOIS,t);Q(V(s,a,e0),V(s,a,e1),V(s,b,e1),V(s,b,e0),BOIS,t);Q(V(s+w,a,e1),V(s+w,a,e0),V(s+w,b,e0),V(s+w,b,e1),BOIS,t)};
   for(let i=0;i<=n;i++){const s=u+(v-u)*i/n;B(s-.07,.14,-.34,-.2,y(s)-.1,y(s)+.92,c);if(i<n){const e=u+(v-u)*(i+1)/n;for(const h of[.32,.68])for(const[p,q,r,z]of[[-.2,-.2,1,0],[-.14,-.14,1,1]]){const t=sc(lin(c),.9+.2*rn()),a=W.V(s,y(s)+h,p),b=W.V(e,y(e)+h,p),d=W.V(e,y(e)+h+.15,p),f=W.V(s,y(s)+h+.15,p);z?Q(a,b,d,f,BOIS,t):Q(b,a,f,d,BOIS,t);if(z)Q(f,d,W.V(e,y(e)+h+.15,-.2),W.V(s,y(s)+h+.15,-.2),BOIS,t)}}}}
  for(let i=1;i<L.p.length;i++){const a=W.S[i-1],e=W.S[i];X.choc(W0,[L.p[i-1],L.p[i]],Math.min(b(a),b(e)),Math.max(sm(a),sm(e))+1)}
  // portillon de fer noir entre deux piliers de pierre, marches qui montent au chalet
  {const M=rep([-1877.35,-1175.7],[.05,.9987]),O=outils(K,M),g=Math.max(sol(-1878.2,-1174.8),sol(-1877.4,-1174.8)),P='#8b867a';O.b(-.1,2.2,-.55,.35,g-.4,g+.1,CIMENT,'#aaa598');
   for(const u of[0,1.45]){O.b(u,.5,-.5,0,g-.4,g+1.5,CIMENT,'#8d877b');O.b(u-.05,.6,-.55,.05,g+1.5,g+1.6,CIMENT,'#7d786e')}
   fin(()=>{for(const u of[0,1.45])moellons({V:(s,y,e)=>M.V(u+s,y,e)},.02,.48,()=>g+.05,()=>g+1.48,.24,['#77736a','#858075','#928b7d'],{e:.035});for(let i=0;i<7;i++)O.b(.55+i*.135,.018,-.26,-.242,g+.16,g+1.3+.12*Math.sin(i/6*Math.PI),METAL,'#1c1c1d');for(const y of[.2,.95,1.28])O.b(.5,.95,-.265,-.24,g+y,g+y+.03,METAL,'#1c1c1d')});
   for(let i=0;i<9;i++){const k=-1-i*.62,q=M.at(1,k),y=Math.max(g+.1+i*.15,sol(...q)+.05);O.b(.45,1.05,k-.36,k+.3,y-.35,y,CIMENT,O.va('#8f897d',.14))}
   X.choc(M,[[0,0],[1.95,0]],g-.4,g+1.5)}
  // poteaux électriques de béton
  poteauB(-1882.6,-1208.6,9.2,.32);poteauB(...A(369.2,5.7),9.2,.32)},
 // ---------------------------------------- point 54, est : carrière à chevaux, soutènement de blocs clairs et garde-corps brun
 xe_carriere(){graine(5403);
  const p=[[-1886.8,-1250],[-1881.2,-1230.5],[-1879,-1229],[-1869.6,-1231.8],[-1868,-1236],[-1873.6,-1253.6]],W=chemin(p),y=1669.12,b=s=>sol(...W.at(s,.5))-.3,h=Math.max(...p.map(q=>sol(...q)));
  const t=()=>Math.max(y,h-.1)+.08;plein(W,0,W.L,s=>Math.min(b(s),t()-.3),t,'#c0bbaf',-.4,0);
  fin(()=>{const f={b,t};appareil(W,f,.46,.29,.05,['#98928a','#8a857d','#a59f95','#908b84']);plein(W,0,W.L,()=>t()-.15,()=>t()+.1,'#e6e2d8',-.46,.075)});neige(W,()=>t()+.1,-.42,.02);
  const n=Math.round(W.L/2);for(let i=0;i<=n;i++){const s=.1+(W.L-.2)*i/n;tube([W.V(s,t()+.05,-.2),W.V(s,t()+1.15,-.2)],.04,'#6b5140',0,6);if(i<n)for(const v of[.45,.8,1.12]){const e=.1+(W.L-.2)*(i+1)/n;tube([W.V(s,t()+v,-.2),W.V(e,t()+v,-.2)],.035,'#6b5140',0,5)}}
  for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],t()-1.6,t()+1.1);
  // sable
  const c=[-1877.4,-1240.8],k=lin('#a89a80');const D=p.map(q=>[c[0]+(q[0]-c[0])*.955,c[1]+(q[1]-c[1])*.955]);D.forEach((a,i)=>{const e=D[(i+1)%D.length],P=(q,f)=>{const x=c[0]+(q[0]-c[0])*f,z=c[1]+(q[1]-c[1])*f;return[x,Math.max(t()-.12,sol(x,z)+.03),z]};for(let r=0;r<4;r++)for(let j=0;j<3;j++){const m=v=>[a[0]+(e[0]-a[0])*v,a[1]+(e[1]-a[1])*v];K.quad(P(m(j/3),r/4),P(m(j/3),(r+1)/4),P(m((j+1)/3),(r+1)/4),P(m((j+1)/3),r/4),11,sc(k,.94+.12*rn()))}})},
 // ---------------------------------------- point 61 : muret de pierre sombre, puis jardinières de béton empilées en quinconce, pré au-dessus
 xe_jardinieres(){graine(6102);
  const L=long([[481.5,5.3,.8],[491,5.3,.9],[500,5.3,.9],[514.5,5.3,.9],[530.5,5.3,.88],[540.7,5.3,.85],[556.2,5.3,.85],[562.5,5.3,.6]]),W=L.W,sm=L.t,b=s=>Math.min(sol(...W.at(s,.5)),yr(L.v(s)))-.35;
  plein(W,0,W.L,b,sm,'#5f5b52',-.45,0);fin(()=>{for(let a=0;a<W.L-.1;){const e=W.L-a<16?W.L:a+12;moellons(W,a,e,s=>yr(L.v(s))-.2,s=>sm(s)-.05,.5,['#4f4c47','#5a5751','#44423e','#676259'],{g:.035,e:.05});a=e}});plein(W,0,W.L,s=>sm(s)-.01,s=>sm(s)+.05,'#6f6b61',-.47,.04);neige(W,s=>sm(s)+.05,-.45,.02);
  for(let i=1;i<L.p.length;i++){const a=W.S[i-1],e=W.S[i];X.choc(W0,[L.p[i-1],L.p[i]],Math.min(b(a),b(e)),Math.max(sm(a),sm(e))+1.5)}
  const HA=[[483,.9],[485,2],[488,3.5],[492,5.2],[496,5.8],[500,6.1],[512,6.4],[526,6.2],[532,5.4],[536,4.6],[540,4.4],[552,4.25],[556,2.9],[560,2.2],[562.4,.9]],hm=s=>Math.max(0,li(HA,L.v(s))-.88),pas=.405,PE=.49,e0=-.42,
   V=(s,h)=>W.V(s,sm(s)+h,e0-h*PE),n=Math.round(W.L/.62),d=W.L/n,terre='#3f3a2a';
  // terre du talus entre les jardinières
  for(let i=0;i<n;i+=3){const u=i*d,v=Math.min(W.L,(i+3)*d),a=hm(u),e=hm(v),m=Math.max(1,Math.ceil(Math.max(a,e)/1.4));for(let j=0;j<m;j++)if(a+e>.1)Q(V(u,a*j/m-.02),V(v,e*j/m-.02),V(v,e*(j+1)/m),V(u,a*(j+1)/m),CIMENT,sc(lin(j%2?terre:'#4a4a2c'),.8+.35*rn()))}
  fin(()=>{const CS=['#59514a','#625a50','#4e473f','#554e46','#69615a'];for(let j=0;j<15;j++)for(let i=0;i<n;i++){if((i+j)%2)continue;const s=(i+.5)*d,h=j*pas;if(h+pas*.8>hm(s)||rn()<.05)continue;const r=d*.47,k=sc(lin(CS[rn()*5|0]),.8+.35*rn()),y=sm(s)+h+.02,e=e0-h*PE,H=pas*.84,D=.27+.05*rn(),P=[[-r,-.12],[-r*.62,D*.75],[r*.62,D*.75],[r,-.12]];
    // devant arrondi à trois pans, bord aminci, terre dedans
    P[1][1]=P[2][1]=D*.8;for(let q=0;q<3;q++){const[a,x]=P[q],[c,z]=P[q+1];Q(W.V(s+a*.94,y,e+x*.8),W.V(s+c*.94,y,e+z*.8),W.V(s+c,y+H,e+z),W.V(s+a,y+H,e+x),CIMENT,sc(k,q===1?1:.86))}
    Q(W.V(s+P[1][0],y+H-.03,e+P[1][1]-.01),W.V(s+P[2][0],y+H-.03,e+P[2][1]-.01),W.V(s+P[3][0],y+H-.03,e-.2),W.V(s+P[0][0],y+H-.03,e-.2),CIMENT,sc(lin(rn()<.6?'#55652f':'#4a3c2a'),.75+.5*rn()))}});
  // plantes qui débordent
  for(let i=2;i<n;i+=2)for(let q=0;q<1;q++){const s=(i+rn())*d,h=rn()*(hm(s)-.3);if(h<.2)continue;const e=e0-h*PE+.16;X.pots(W,s,.3,e,sm(s)+h+.12,[.16+.16*rn(),.16+.12*rn(),[.15+.06*rn(),.19+.05*rn(),.10]])}
  // pré derrière le sommet
  {const pr=[[0,0],[1.6,.55],[3.6,1.7],[5.6,2.7],[7.6,3.1],[10,3.2]],m=Math.round(W.L/1.8),k=lin('#5f7038'),P=(i,j)=>{const s=W.L*i/m,h=hm(s),f=Math.min(1,h/4.5),e=e0-h*PE-pr[j][0],y=sm(s)+h+pr[j][1]*f*(j<2?.8:1),q=W.at(s,e),g=sol(...q);return[q[0],Math.max(y,g-.05),q[1],y>g-.05]};
   for(let i=0;i<m;i++)for(let j=1;j<pr.length;j++){const p=[P(i,j-1),P(i+1,j-1),P(i+1,j),P(i,j)];if(p.some(q=>q[3]))K.quad(...p.map(q=>q.slice(0,3)),11,sc(k,.88+.24*rn()))}}},

 // ---------------------------------------- 1671 : petits bois, garde-corps droits à panneaux de sapins, portes, cour pavée
 xe_blanc(){graine(16712);const M=m(3),N=m(1),O=outils(K,M),P=outils(K,N),C='#cfcec6',g=1667.05;
  for(const[u,w,y]of[[.35,2.35,g+4.2],[6.2,3.25,g+4.15]]){const k=.9,D='#8f8e86',p=[[u+.05,.05],[u+.05,k],[u+w-.05,k],[u+w-.05,.05]];
   for(let i=1;i<4;i++){const[a,c]=[p[i-1],p[i]];for(const v of[.1,.98])tube([M.V(a[0],y+v,a[1]),M.V(c[0],y+v,c[1])],.035,C,0,5);for(const q of[a,c])tube([M.V(q[0],y,q[1]),M.V(q[0],y+1.03,q[1])],.04,C,0,5)}
   fin(()=>{for(let x=u+.62;x<u+w-.6;x+=.125)O.b(x,.055,k-.02,k+.02,y+.1,y+.98,BOIS,O.va(C,.06));for(const x of[u+.05,u+w-.05])for(let q=.12;q<k-.05;q+=.125)O.b(x-.02,.04,q,q+.055,y+.1,y+.98,BOIS,O.va(C,.06));
    for(const x of[u+.07,u+w-.62]){O.b(x,.55,k-.02,k+.02,y+.1,y+.98,BOIS,O.va(C,.05));for(const c of[.15,.40]){const z=k+.024,l=lin(D),t=(a,b,h0,h1)=>Q(M.V(x+c-a,y+h0,z),M.V(x+c+a,y+h0,z),M.V(x+c+b,y+h1,z),M.V(x+c-b,y+h1,z),BOIS,l);t(.095,.03,.30,.48);t(.08,.022,.44,.62);t(.06,.004,.58,.80);t(.018,.018,.22,.30)}}})}
  // petits bois des portes-fenêtres et des fenêtres de l'aile
  fin(()=>{const c='#dcdbd3',B=(o,u,w,y,h,n,r)=>{for(let i=1;i<n;i++)o.b(u+w*i/n-.015,.03,-.06,-.02,y,y+h,BOIS,c);for(let i=1;i<r;i++)o.b(u,w,-.06,-.02,y+h*i/r-.014,y+h*i/r+.014,BOIS,c)};B(O,1.4,.85,g+4.3,1.65,4,4);B(O,7.15,1.25,g+4.25,1.8,4,4);for(const[u,w]of[[.35,1.4],[3.65,1.7],[8.65,1.7]])B(P,u,w,1670.88,.82,4,2);
   // garage : grand panneau à lames horizontales ; porte de service : joint du milieu et poignée
   const h=1665.84,q='#c9c7bb';P.b(3.5,7,-.02,.075,h+1.72,h+3.86,BOIS,q);for(let i=1;i<9;i++)P.b(3.5,7,.075,.079,h+1.72+i*.238,h+1.735+i*.238,BOIS,'#98968b');for(const u of[3.42,10.5])P.b(u,.1,-.02,.1,h+1.7,h+3.95,BOIS,C);P.b(3.42,7.18,-.02,.1,h+3.86,h+3.98,BOIS,C);P.b(1.77,.05,.09,.14,h+2.75,h+2.87,METAL,'#4a4a4c')});
  // cour pavée entre l'aile et la bande rouge
  {const n=17,r=14,c=lin('#a7a296'),E=(i,j)=>{const a=N.at(.15+(N.L+1.2)*i/n,.12),s=li([[0,381],[1,396.2]],1-i/n),b=A(s,-5.9),t=j/r;return[a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t]},s0=N.at(0,0)[1],s1=N.at(N.L,0)[1],F=(i,j)=>{const a=N.at(.15+(N.L-.1)*i/n,.12);let e=381;for(let v=378,d=1e9;v<402;v+=.3){const q=A(v,-5.9),w=Math.hypot(q[0]-a[0],q[1]-a[1]);if(w<d){d=w;e=v}}const b=A(e,-5.9),t=j/r,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;return[x,sol(x,z)+.035,z]};
   const G=[];for(let i=0;i<=n;i++){G.push([]);for(let j=0;j<=r;j++)G[i].push(F(i,j))}for(let i=0;i<n;i++)for(let j=0;j<r;j++){const p=[G[i][j],G[i+1][j],G[i+1][j+1],G[i][j+1]],v=(p[1][0]-p[0][0])*(p[3][2]-p[0][2])-(p[1][2]-p[0][2])*(p[3][0]-p[0][0]);K.quad(...(v>0?[p[1],p[0],p[3],p[2]]:p),11,sc(c,.86+.28*rn()))}}},
 // ---------------------------------------- point 60 : 766, chalet de pierre : jambes de force, volets, terrasse de bois sur poteaux
 xe_766(){graine(766);const M=m(9),N=m(0),O=outils(K,M),P=outils(K,N),B='#46332a',g=1670.35,L=M.L;
  const T=u=>K.yR(...M.at(Math.min(L-.08,Math.max(.08,u)),.1))-.2;
  for(const u of[.18,1.45,L-.2]){const t=T(u);O.b(u-.08,.16,0,.14,t-1.15,t,BOIS,B);O.b(u-.075,.15,.1,.85,t-.16,t,BOIS,B);tube([M.V(u,t-1.0,.1),M.V(u,t-.12,.78)],.07,B,0,6)}
  // deux volets pleins, l'un à tête en accolade
  {const g=1670.7;O.b(.42,.68,0,.05,g+1.05,g+1.8,BOIS,B);fin(()=>{O.b(.5,.52,0,.05,g+1.8,g+1.9,BOIS,B);O.b(.62,.28,0,.05,g+1.9,g+1.97,BOIS,B);for(let i=1;i<5;i++)O.b(.42+i*.136,.01,.05,.054,g+1.05,g+1.8,BOIS,'#231914')});
  O.b(1.7,.78,0,.05,g+.75,g+1.5,BOIS,'#54382b');O.b(1.64,.9,0,.08,g+.66,g+.75,BOIS,B)}
  // terrasse de bois au nord-est, sur poteaux
  {const E=m(2),q=outils(K,E),D=2.4,y=1673.1,w=Math.min(E.L,5.6),b=(u,k)=>sol(...E.at(u,k))-.2;q.b(0,w,0,D,y-.2,y,BOIS,'#5d4638');for(const u of[.1,w/2,w-.1])tube([E.V(u,b(u,D-.15),D-.15),E.V(u,y+.95,D-.15)],.075,B,0,6);for(const v of[.4,.92])tube([E.V(.05,y+v,D-.1),E.V(w-.05,y+v,D-.1)],.045,B,0,5);for(const u of[.05,w-.05])for(const v of[.4,.92])tube([E.V(u,y+v,.05),E.V(u,y+v,D-.1)],.045,B,0,5);X.neige(E,.1,w-.2,.1,D-.2,y,.06)}},
 // ---------------------------------------- 2115 : terrasse à garde-corps vert au pied de la façade sud, poteau de bois
 xe_2115(){graine(2115);const M=m(2),O=outils(K,M),y=1662.98,L=M.L,D=2,w=8.4,u=L-w,G='#3f6b4d';O.b(u,w,0,D,Math.min(sol(...M.at(u,D)),y-.4)-.3,y,CIMENT,'#aaa499');X.pas(M,u,w,0,D,y);X.neige(M,u+.05,w-.1,.05,D-.1,y,.05);
  const p=[[u+.06,.05],[u+.06,D-.06],[L-2.2,D-.06]];for(let i=1;i<p.length;i++){const[a,c]=[p[i-1],p[i]],l=Math.hypot(c[0]-a[0],c[1]-a[1]),V=(t,h)=>M.V(a[0]+(c[0]-a[0])*t,y+h,a[1]+(c[1]-a[1])*t);for(const h of[.1,.95])tube([V(0,h),V(1,h)],.025,G,1,5);for(const t of[0,1])tube([V(t,0),V(t,1)],.03,G,1,5);fin(()=>{for(let j=1;j<l/.14;j++)tube([V(j*.14/l,.1),V(j*.14/l,.95)],.008,G,1,3)})}X.choc(M,p,y-1,y+1);
  const x=-1923.6,z=-1279.2,g=sol(x,z);tube([[x,g-.4,z],[x+.08,g+4,z],[x+.2,g+8.2,z+.05]],.12,'#6d5a48',0,8);X.choc(W0,[[x-.12,z],[x+.12,z]],g,g+3)},
 // ---------------------------------------- point 60 : 1668, parapets de pierre à lisses de planches et cour dallée, côté sud
 xe_parapets(){graine(1669);
  for(const[p,h]of[[[[-1891.7,-1176.6],[-1890.7,-1178.4],[-1890.6,-1183.6]],.72],[[[-1890.4,-1187.4],[-1890.3,-1194.0]],.62]]){const[W,f]=mur(p,h,{jo:'#8d8576',ta:[.4,.22],cs:['#7f786b','#8d8677','#6f695e','#a0937c'],bar:1}),n=Math.max(1,Math.round(W.L/1.7)),c='#7c6650';
   const B=(s,w,e0,e1,a,b,z,q)=>{const t=sc(lin(c),.85+.3*rn()),V=W.V;Q(V(s,a,e1),V(s+w,z,e1),V(s+w,z+q,e1),V(s,a+q,e1),BOIS,t);Q(V(s+w,z,e0),V(s,a,e0),V(s,a+q,e0),V(s+w,z+q,e0),BOIS,t);Q(V(s,a+q,e1),V(s+w,z+q,e1),V(s+w,z+q,e0),V(s,a+q,e0),BOIS,t)};
   for(let i=0;i<=n;i++){const s=.08+(W.L-.16)*i/n;tube([W.V(s,f.t(s)-.1,-.2),W.V(s,f.t(s)+.62,-.2)],.055,c,0,6);if(i<n){const e=.08+(W.L-.16)*(i+1)/n;for(const v of[.12,.40])B(s,e-s,-.15,-.11,f.t(s)+v,0,f.t(e)+v,.17)}}}
  {const p=[[-1900,-1191.4],[-1891.3,-1194.1],[-1891.1,-1178.6],[-1893.2,-1180.6],[-1897.4,-1185.4]],c=[-1893.6,-1188],k=lin('#a29c90');p.forEach((a,i)=>{const e=p[(i+1)%p.length],P=(t,f)=>{const x=c[0]+(a[0]+(e[0]-a[0])*t-c[0])*f,z=c[1]+(a[1]+(e[1]-a[1])*t-c[1])*f;return[x,sol(x,z)+.04,z]};for(let r=0;r<5;r++)for(let j=0;j<5;j++){const q=[P(j/5,r/5),P(j/5,(r+1)/5),P((j+1)/5,(r+1)/5),P((j+1)/5,r/5)],v=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]);K.quad(...(v>0?q:q.reverse()),11,sc(k,.92+.16*rn()))}})}},
}};
