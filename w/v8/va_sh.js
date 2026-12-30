// Valberg, secteur H (nord-ouest : voie 27 du 1264 au 737, voies 33 et 36) : murs, clôtures, rochers et haies des abords, d'après les photos de rue IGN 2026 (regard seulement), l'aérienne et le laser.
// Boîte à outils recopiée de va_g.js. Tracés de gauche à droite pour qui regarde le mur, devant = (-dz, dx).
import{outil}from'./immeuble.js';const{Q,peau,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={},H=0,dessine=(g,Y)=>{};
const GRIS=['#8f8a80','#a0998b','#7c786f','#989083','#b0a897'],BLOC=['#a09a8c','#b1a996','#8b867b','#bcb4a2','#969080'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
// moellons d'un mur : cellules irrégulières rognées du joint, tirées une fois pour toute la longueur (d'après va_sg.js) ; dans(x,y) : partie utile
const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
const cellules=(u1,y0,y1,t,h,g,sd,dans)=>{let s=sd*7919+13;const r=()=>(s=s*16807%2147483647)/2147483647,nx=Math.ceil(u1/t)+2,ny=Math.ceil((y1-y0)/h)+2,C=[],O=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)C.push([(i-.5+(j%2)*.5+(r()-.5)*.8)*t,y0+(j-.5+(r()-.5)*.55)*h,r(),r(),r()]);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const c=C[j*nx+i];if(!dans(c[0],c[1]))continue;let p=[[c[0]-t*1.7,c[1]-h*1.7],[c[0]+t*1.7,c[1]-h*1.7],[c[0]+t*1.7,c[1]+h*1.7],[c[0]-t*1.7,c[1]+h*1.7]];
  for(let b=-2;b<3&&p.length>2;b++)for(let a=-2;a<3;a++){const J=j+b,I=i+a;if(!a&&!b||J<0||I<0||J>=ny||I>=nx)continue;const q=C[J*nx+I],x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y)||1e-6;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-g*(.5+.8*c[3])/2);if(p.length<3)break}
  if(p.length<3)continue;let A=0;p.forEach((q,k)=>{const e=p[(k+1)%p.length];A+=q[0]*e[1]-e[0]*q[1]});if(A/2<.006)continue;
  const m=(q,z,f)=>[q[0]+(z[0]-q[0])*f,q[1]+(z[1]-q[1])*f];p=p.flatMap((q,k)=>[m(q,p[(k+p.length-1)%p.length],.09+.09*c[3]),m(q,p[(k+1)%p.length],.09+.09*c[4])]);O.push({p,c,t:c[2],v:c[4],S:A/2})}
 return O};
const nu=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
const TMO=['#66625b','#5a5751','#74706a','#4e4c48','#7d776c','#625c52','#5d5c59','#6f695e','#484642','#6b665c','#575550','#787268','#615d56','#53514c','#6d675b','#8b7a60'];
// peinture : mortier en creux, ombre sous chaque pierre, bas sombre, haut éclairé, cassures claires et creux
const peintM=(P,L,u0,u1,y0,y1)=>{P.bo(u0,y0,u1-u0,y1-y0,'#5b5449');P.grain([[u0,y0],[u1,y0],[u1,y1],[u0,y1]],.45);
 for(let i=0;i<(u1-u0)*(y1-y0)*5;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.05+.2*rn(),.04+.12*rn(),i%2?'#39332a':'#7a7162',.28*rn());
 for(const q of L){const[x,y]=q.c;if(x<u0-.7||x>u1+.7||y<y0-.7||y>y1+.7)continue;const k=TMO[q.t*TMO.length|0],l=.84+.34*q.v,w=Math.sqrt(q.S),b=P.bord(q.p,.045);
  P.poly(b.map(v=>[x+(v[0]-x)*1.05+.008,y+(v[1]-y)*1.05-.022]),'#1a1611',.6);P.poly(b,nu(k,l*.86));P.grain(b,.65);
  P.tache(x,y-w*.34,w*.55,w*.26,nu(k,.42),.55);P.tache(x-w*.05,y+w*.22,w*.46,w*.24,nu(k,1.5),.5);
  for(let i=0;i<9;i++){const X=x+(rn()-.5)*w*.85,Y=y+(rn()-.5)*w*.7,e=w*(.04+.10*rn());if(i%3)P.tache(X,Y,e*1.3,e*.8,i%2?'#c2bcae':'#1f1c18',.18+.30*rn());else P.poly([[X-e,Y-e*.3],[X-e*.2,Y+e*.6],[X+e*1.1,Y+e*.3],[X+e*.4,Y-e*.6]],nu(k,rn()<.5?.6:1.55),.5)}}
 for(let i=0;i<(u1-u0)*.7;i++)P.coul(u0+rn()*(u1-u0),y1-.1-rn()*.7,.15+.4*rn(),.6+1.5*rn(),'#2a2521',.08+.08*rn())};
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
 const sol=(x,z)=>K.hAt(x,z);
 // mur de moellons d'un seul tenant : face peinte (moellons bombés, joints creux), dessus, neige ; plein derrière jusqu'au talus
 const moellons=(p,h,c='#8f897d',o={})=>{const W=chemin(p),f=profil(W,h),U=coupes(W,1.5),k=lin(c),q=(a,b,c,d,z=1)=>K.quad(a,b,c,d,1,sc(k,z*(.95+.1*rn())));
  for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(b,B,-.5),W.V(a,A,-.5),W.V(a,C,-.42),W.V(b,D,-.42))}
  // face peinte, un pan par tronçon ; dessus de mortier usé
  const y9=Math.max(...U.map(f.t))+.3,F=cellules(W.L,Math.min(...U.map(f.b))-.2,y9,.325,.26,.065,o.sd??620,(x,y)=>x>-.6&&x<W.L+.6&&y>f.b(x)-.4&&y<f.t(x)+.4);
  for(let i=1;i<p.length;i++){const A=p[i-1],B=p[i],s0=W.S[i-1],s1=W.S[i],l=s1-s0,d=[(B[0]-A[0])/l,(B[1]-A[1])/l],n=[-d[1],d[0]],at=(u,k=0)=>[A[0]+d[0]*(u-s0)+n[0]*k,A[1]+d[1]*(u-s0)+n[1]*k],M={L:l,D:d,o:n,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]}},R=[0,.25,.5,.75,1].map(t=>s0+l*t),y0=Math.min(...R.map(f.b)),y1=Math.max(...R.map(f.t));
   peau(M,{u0:s0,u1:s1,y0,top:f.t,s:78,dr:.45,ret:'#4f4a45',dessin:P=>peintM(P,F,s0-.05,s1+.05,y0-.1,y1+.12)})}
  for(let i=1,V=coupes(W,.55);i<V.length;i++){const a=V[i-1],b=V[i];Q(W.V(a,f.t(a),.02),W.V(b,f.t(b),.02),W.V(b,f.t(b)-.02,-.45),W.V(a,f.t(a)-.02,-.45),CIMENT,sc(lin('#5f594f'),.8+.35*rn()))}
  for(const[s,g]of[[0,1],[W.L,-1]]){const P=[W.V(s,f.b(s),-.5),W.V(s,f.b(s),0),W.V(s,f.t(s),0),W.V(s,f.t(s),-.42)];if(g<0)P.reverse();q(...P)}
  neige(W,f.t,-.44,.02);heurt(p,W,f,o.haut??.05);
  // terre-plein herbeux entre le haut du mur et le talus du terrain
  if(o.plein){const m=o.plein,V=coupes(W,1.2),d=V.map(s=>{const t=f.t(s)-.04;let e=.4;while(e<m&&sol(...W.at(s,-e))<t+(e-.4)*(o.pente??.25))e+=.25;return e}),n=4,Pt=(i,j)=>{const s=V[i],e=.4+(d[i]-.4)*j/n,t=f.t(s)-.04+(e-.4)*(o.pente??.25)+(j%n?.05*Math.sin(s*1.7+j*2.1):0);return W.V(s,j===n?Math.min(t,sol(...W.at(s,-e))+.02):t,-e)};
   for(let i=1;i<V.length;i++)for(let j=0;j<n;j++)K.quad(Pt(i-1,j),Pt(i,j),Pt(i,j+1),Pt(i-1,j+1),11,sc(lin('#4f5f30'),.85+.25*rn()))}
  return[W,f]};
 // clôture de bois à lisses rondes déjà grisées, posée au sol ; portillon : [début, largeur]
 const bois=(p,o={})=>{const W=chemin(p),y=s=>sol(...W.at(s)),c=o.c??'#8d7d68',O={hs:o.hs??[.5,.92],c,po:o.po??1.05,p:o.p??2.3,r:o.r??.05},t=o.portillon;if(!t)lisses(W,.05,W.L-.05,y,O);else{lisses(W,.05,t[0],y,O);lisses(W,t[0]+t[1],W.L-.05,y,O);piquets(W,t[0]+.06,t[0]+t[1]-.06,y,{h:1,c,p:.16})}
  for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+1)}};
 // pilier de pierre à chapeau
 const pilier=(x,z,h,a=0,l=.2)=>{const y=sol(x,z)-.2,c=Math.cos(a),s=Math.sin(a),P=(i,v,e=0)=>{const[q,r]=[[-1,1],[1,1],[1,-1],[-1,-1]][i%4];return[x+(q*c-r*s)*(l+e),v,z+(q*s+r*c)*(l+e)]},k=lin('#8b857a'),t=y+h+.2;for(let i=0;i<4;i++){K.quad(P(i,y),P(i+1,y),P(i+1,t),P(i,t),1,sc(k,.9+.15*rn()));K.quad(P(i,t,.05),P(i+1,t,.05),P(i+1,t+.07,.05),P(i,t+.07,.05),9,lin('#a29c90'))}K.quad(P(0,t+.07,.05),P(1,t+.07,.05),P(2,t+.07,.05),P(3,t+.07,.05),9,lin('#a8a296'));X.choc(W0,[[x-l,z],[x+l,z]],y,t)};
 // pylône blanc en treillis : quatre montants, croisillons sur chaque face, projecteurs en tête
 const pylone=(x,z,h,a=.5)=>{const y=sol(x,z),w=v=>.31-.12*v/h,ca=Math.cos(a),sa=Math.sin(a),C=[[-1,-1],[1,-1],[1,1],[-1,1]],P=(i,v)=>{const[q,r]=C[i%4],l=w(v);return[x+(q*ca-r*sa)*l,y+v,z+(q*sa+r*ca)*l]},c='#d9dad6';for(let i=0;i<4;i++)tube([P(i,-.3),P(i,h)],.028,c,0,5);
  fin(()=>{const n=Math.round(h/.62);for(let i=0;i<4;i++)for(let j=0;j<n;j++)tube([P(i+(j%2),h*j/n),P(i+1-(j%2),h*(j+1)/n)],.012,c,0,3)});tube([[x-.35*ca,y+h,z-.35*sa],[x+.35*ca,y+h,z+.35*sa]],.03,c,0,5);X.choc(W0,[[x-.3,z-.3],[x+.3,z+.3]],y,y+3);X.choc(W0,[[x-.3,z+.3],[x+.3,z-.3]],y,y+3)};
 const GARC=[[-1849.5,-2143.4],[-1853,-2143],[-1855.6,-2142.2],[-1857.3,-2140.9],[-1859.4,-2139.1],[-1861.3,-2136.3],[-1862.3,-2133.2],[-1862.4,-2130.1],[-1862.1,-2127.4],[-1860.4,-2125]].reverse(),
  BASB=[[-1850.2,-2140.3],[-1851.8,-2140.2],[-1854.8,-2139.3],[-1857.9,-2137.6],[-1860.3,-2134.6],[-1861.4,-2131.2],[-1861.5,-2127.7]].reverse();
 const BARR=[[-1390.1,-1739.8],[-1386.5,-1749.2],[-1383.2,-1758.7],[-1380,-1768.3]];
 return{
 // ---------------------------------------- voies 27 et 33 : grand mur de moellons derrière son trottoir d'enrobé, du parking au carrefour
 sh_mur(){graine(6420);moellons([[-1815.6,-1963.8],[-1819.7,-1962],[-1823.6,-1959.7],[-1827.6,-1956.9],[-1831.3,-1953.9],[-1834.6,-1951],[-1837.6,-1947.5],[-1840.4,-1943.9],[-1842.2,-1940.3],[-1843.5,-1937.7],[-1844.8,-1935],[-1847.3,-1930.9],[-1849.9,-1926.6],[-1852.2,-1922.4],[-1854.6,-1918.1],[-1856.9,-1913.7],[-1859.2,-1909.3],[-1861.3,-1905],[-1863.2,-1900.6],[-1864.6,-1896.5],[-1865.2,-1893.2],[-1864.6,-1890],[-1862.8,-1887],[-1860.6,-1884.8],[-1858.6,-1883.2]],
   [[0,1.5],[5,2.4],[13,3.1],[22,3.55],[28,3.45],[34,3.2],[40,2.95],[50,2.8],[56,2.7],[64,2.1],[72,1.65],[80,1.45],[90,1.25],[96,1.15],[104,.95]],'#8a7f6f',{plein:7});pilier(-1888.3,-1858.5,1.25,.3)},
 // ---------------------------------------- abords du 2133 et du 568 : pelouse sous le mur de pierre, clôtures
 sh_abords(){graine(6422);bois([[-1797.5,-1768.5],[-1800.8,-1765.2]].reverse(),{c:'#54423a'});bois([[-1794.6,-1760.4],[-1789.6,-1753.2],[-1784.8,-1746.6]],{c:'#8a7a66'});bois([[-1808,-1757.3],[-1812.4,-1763]],{c:'#8a7a66'})},
 // ---------------------------------------- 1655 : clôture à deux lisses et portillon devant les épicéas
 sh_portillon(){graine(6425);
  bois([[-1731.2,-1694],[-1728.6,-1690.4],[-1725.6,-1687.2],[-1721.5,-1684.5]],{c:'#87765f',portillon:[8.2,1.1]})},
 // ---------------------------------------- 1264 et 1042 : clôture du bord de route ; barrière entre la voie 29 et le parking
 sh_lisses(){graine(6401);bois([[-1395.9,-1712.9],[-1405,-1716.5],[-1413.5,-1719.6],[-1418.5,-1721.7]],{c:'#8f8271',hs:[.38,.72,1.02],po:1.12});
  bois(BARR,{c:'#8c7a63',hs:[.5,.95],r:.06})},
 // ---------------------------------------- virage du belvédère : balustrade de bois au bord du vide, barrière basse de rondins
 sh_belvedere(){graine(6416);const c='#75675a',W=chemin(GARC),y=s=>sol(...W.at(s)),n=Math.round(W.L/1.6),A=i=>W.L*i/n;
  for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4),W.V(s,b+1.1)],.055,c,0,6)}for(let i=0;i<n;i++)for(const h of[.2,.98])tube([W.V(A(i),y(A(i))+h),W.V(A(i+1),y(A(i+1))+h)],.035,c,0,5);
  fin(()=>piquets(W,.05,W.L-.05,s=>y(s)+.1,{h:.92,l:.085,p:.15,c}));for(let i=1;i<GARC.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[GARC[i-1],GARC[i]],Math.min(a,b)-.3,Math.max(a,b)+1.1)}
  bois(BASB,{c:'#82745f',hs:[.42],po:.44,r:.085,p:1.9})},
 // ---------------------------------------- 2738 : pylône blanc près du lampadaire
 sh_pylone(){graine(6412);pylone(-1717.4,-1974.2,9.6)}}};
