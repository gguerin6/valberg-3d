// Valberg, boucle est et carrefour nord (voies 40 et 23, bout de la voie 8) : murs de moellons du réservoir, soutènement et bancs de roche de la caserne,
// panneau du Lagopède, pylônes de fer et poteaux de bois avec leurs câbles, mélèzes morts, arceaux du parking.
// Relevé sur les photos de rue IGN 2026 (regard seulement) ; places : laser et photo aérienne.
import{outil}from'./immeuble.js';const{outils,peau,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={sg_accueil:[0,0,232,240],sg_suez:[240,0,110,112]},H=244;
export const dessine=(g,Y)=>{const A='Arial,sans-serif',t=(s,x,y,f,c='#2a2a2c',w)=>{g.font=f;g.fillStyle=c;g.fillText(s,x,Y+y,w)},bo=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,Y+y,w,h)},ci=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,Y+y,r,0,7);g.fill()};
 g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';bo(0,0,232,240,'#1c1c1e');bo(4,4,224,232,'#dedfdb');
 t('ACCUEIL',112,22,'700 16px '+A);t('CAMPING CARS',114,44,'700 16px '+A,'#2a2a2c',112);t('Hébergement Saisonnier',138,70,'700 14px '+A,'#2a2a2c',160);t('LAGOPEDE',140,92,'700 16px '+A);
 for(const y of[14,60]){bo(12,y,38,36,'#1c1c1e');bo(15,y+3,32,30,'#e9e9e4')}
 bo(19,24,22,12,'#1c1c1e');bo(37,28,7,8,'#1c1c1e');bo(23,27,7,4,'#e9e9e4');ci(24,37,3,'#1c1c1e');ci(38,37,3,'#1c1c1e');bo(19,80,24,5,'#1c1c1e');bo(19,71,3,16,'#1c1c1e');bo(23,75,9,5,'#1c1c1e');bo(40,80,3,8,'#1c1c1e');
 bo(186,12,34,42,'#2a5ba6');t('P',203,28,'700 25px '+A,'#f2f2ee');t('ACCUEIL',203,47,'700 7px '+A,'#f2f2ee');
 for(const x of[62,172]){ci(x,150,41,'#bfc1bd');ci(x,150,33,'#e6e6e1')}bo(40,137,27,20,'#2a2a2c');bo(68,143,14,14,'#2a2a2c');ci(48,159,4,'#2a2a2c');ci(75,159,4,'#2a2a2c');bo(145,144,24,13,'#2a2a2c');bo(172,150,28,8,'#2a2a2c');bo(178,144,14,7,'#2a2a2c');for(const x of[156,179,194])ci(x,159,3.5,'#2a2a2c');
 bo(84,210,66,7,'#1c1c1e');g.beginPath();g.moveTo(146,Y+199);g.lineTo(168,Y+213.5);g.lineTo(146,Y+228);g.closePath();g.fillStyle='#1c1c1e';g.fill();
 bo(240,0,110,112,'#dfe5dc');bo(240,62,110,50,'#a4bb45');t('SUEZ',295,32,'700 34px '+A,'#33505f',96)};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
// pierres d'un mur de moellons : cellules irrégulières rognées du joint, tirées une fois pour toute la longueur
const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
const pierres=(u0,u1,y0,y1,t,h,g,sd)=>{let s=sd*7919+13;const r=()=>(s=s*16807%2147483647)/2147483647,nx=Math.ceil((u1-u0)/t)+2,ny=Math.ceil((y1-y0)/h)+2,C=[],O=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)C.push([u0+(i-.5+(j%2)*.5+(r()-.5)*.8)*t,y0+(j-.5+(r()-.5)*.55)*h,r(),r(),r()]);
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const c=C[j*nx+i];let p=[[c[0]-t*1.7,c[1]-h*1.7],[c[0]+t*1.7,c[1]-h*1.7],[c[0]+t*1.7,c[1]+h*1.7],[c[0]-t*1.7,c[1]+h*1.7]];
  for(let b=-2;b<3&&p.length>2;b++)for(let a=-2;a<3;a++){const J=j+b,I=i+a;if(!a&&!b||J<0||I<0||J>=ny||I>=nx)continue;const q=C[J*nx+I],x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y)||1e-6;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-g*(.35+.9*c[3])/2);if(p.length<3)break}
  if(p.length<3)continue;let S=0;p.forEach((q,k)=>{const e=p[(k+1)%p.length];S+=q[0]*e[1]-e[0]*q[1]});if(S/2<.006)continue;
  const m=(q,z,f)=>[q[0]+(z[0]-q[0])*f,q[1]+(z[1]-q[1])*f];p=p.flatMap((q,k)=>[m(q,p[(k+p.length-1)%p.length],.05+.09*c[3]),m(q,p[(k+1)%p.length],.05+.09*c[4])]);O.push({p,c,t:c[2],v:c[4],S:S/2})}
 return O};
// teinte #rrggbb assombrie ou éclaircie
const nu=(h,k)=>'#'+[1,3,5].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('');
const SOMBRE=['#4b4b4e','#434449','#51504e','#3d3e43','#56524d','#48474a','#4f4a45','#46484d'],JOINT='#574f45';
// peinture : mortier, ombre dans le joint, pierre au contour cassé, arête éclairée, nuances
const peintP=(P,L,u0,u1,y0,y1,o={})=>{const cs=o.cs??SOMBRE,jo=o.jo??JOINT;P.bo(u0,y0,u1-u0,y1-y0,jo);P.grain([[u0,y0],[u1,y0],[u1,y1],[u0,y1]],.25);P.use(u0,u1,y0,y1,'#6b6055','#3a322a',.8);
 for(const q of L){const[x,y]=q.c;if(x<u0-1||x>u1+1||y<y0-1||y>y1+1)continue;const b=P.bord(q.p,.034),k=cs[q.t*cs.length|0],l=.84+.3*q.v,w=Math.sqrt(q.S);P.poly(b.map(v=>[v[0]+.004,v[1]-.02]),'#1b1714',.55);P.poly(b,nu(k,l));P.grain(b,.05);
  // cassures : facettes claires et creux sombres
  for(let i=0;i<4;i++)P.tache(x+(rn()-.5)*w*.8,y+(rn()-.5)*w*.6,w*(.12+.2*rn()),w*(.07+.12*rn()),nu(k,i%2?l*.68:l*1.38),.35+.35*rn());
  if(q.v>.55)for(let i=0;i<2;i++){const X=x+(rn()-.5)*w*.6,Y=y+(rn()-.5)*w*.45,e=w*(.07+.12*rn());P.poly([[X-e,Y-e*.2],[X-e*.1,Y+e*.4*rn()],[X+e*1.1,Y+e*.25],[X+e*.3,Y-e*.45]],nu(k,l*(i?.7:1.6)),.5)}
  if(q.t*7%1>.6)P.trait([[x-w*.35,y+w*.2*(q.t-.5)],[x,y+w*.14*(q.v-.6)],[x+w*.35,y-w*.2*(q.t-.5)]],.009,nu(k,.45),.6)}
 for(let i=0;i<(u1-u0)*.8;i++)P.coul(u0+rn()*(u1-u0),y1-.1-rn()*.8,.15+.5*rn(),.8+1.8*rn(),i%3?'#2a2521':'#a89c8a',.10+.10*rn())};
export const maisons=(K,X,m)=>{const{fin,tube}=X,W0={at:(x,z)=>[x,z]},sol=(x,z)=>K.hAt(x,z);
 const entre=(a,b,f=0,yb=0)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k];return{L,D:d,o,at,V:(u,y,k=0)=>{const c=at(u,k-(f?Math.max(0,y-yb)*f:0));return[c[0],y,c[1]]}}};
 const neige=(M,a,b,k0,k1,y)=>{const n=Math.max(1,Math.round((b-a)/1.2)),c=[.13,.125,.12];for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,A=y(u),B=y(v),V=M.V;K.quad(V(u,A+.08,k1),V(v,B+.08,k1),V(v,B+.08,k0),V(u,A+.08,k0),5,c);K.quad(V(u,A-.02,k1),V(v,B-.02,k1),V(v,B+.08,k1),V(u,A+.08,k1),5,c)}};
 const choc=(p,bas,haut)=>{for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],bas,haut)};
 // terre et herbe entre la crête d'un mur et le versant du jeu, qui ne remonte que plusieurs mètres en arrière ; bouts fermés jusqu'au sol
 const terreplein=(M,a,b,k,top,c='#55603a',o={})=>{const n=Math.max(1,Math.round((b-a)/1.4)),R=[0,.12,.35,.65,1],A=[];for(let i=0;i<=n;i++){const u=a+(b-a)*i/n,t=top(u)-.03;let e=0,m=-1e9;for(let q=k-.4;q>k-(o.d??13);q-=.4){const h=sol(...M.at(u,q));if(h>m){m=h;e=q}if(h>t-.1)break}const y=Math.min(t,m+.02);A.push(R.map(f=>{const g=M.at(u,k+(e-k)*f);return[g[0],f?Math.max(t+(y-t)*f*f,sol(...g)+(f<1?.03:-.05)):t,g[1]]}))}
  for(let i=0;i<n;i++)for(let j=0;j<4;j++)K.quad(A[i][j],A[i+1][j],A[i+1][j+1],A[i][j+1],11,sc(lin(c),.85+.3*rn()));
  for(const[l,s]of[[A[0],1],[A[n],-1]])for(let j=0;j<4;j++){const p=l[j],q=l[j+1],P=[p[0],Math.min(p[1],sol(p[0],p[2])-.3),p[2]],Z=[q[0],Math.min(q[1],sol(q[0],q[2])-.3),q[2]];s>0?K.quad(Z,P,p,q,11,sc(lin(c),.8)):K.quad(P,Z,q,p,11,sc(lin(c),.8))}};
 // mur de moellons peint, en facettes le long d'une ligne brisée (de gauche à droite vu de la route)
 const murP=(p,top,o)=>{let s=0;const T=p.slice(1).map((q,i)=>{const M=entre(p[i],q),r={M,s0:s,s1:s+M.L};s+=M.L;return r}),L=s,y1=Math.max(...[...Array(41)].map((_,i)=>top(L*i/40)))+.1;let y0=1e9;for(const t of T)for(let u=0;u<=t.M.L;u+=.5)y0=Math.min(y0,sol(...t.M.at(u,.25))-.35);
  const F=pierres(0,L,y0,y1,o.t??.4,o.h??.3,o.g??.045,o.sd);
  for(const{M,s0,s1}of T){const D={L:M.L,D:M.D,o:M.o,at:M.at,V:(u,y,k)=>M.V(u-s0,y,k)},a=s0,b=s1;peau(D,{u0:a,u1:b,y0,top,s:o.s??62,dr:.45,ret:'#4f4a45',dessin:P=>peintP(P,F,a-.05,b+.05,y0-.1,y1+.1,o)});
   const n=Math.max(1,Math.round(M.L/.55));for(let i=0;i<n;i++){const u=a+M.L*i/n,v=a+M.L*(i+1)/n,A=top(u),B=top(v);Q(D.V(u,A,.02),D.V(v,B,.02),D.V(v,B-.02,-.45),D.V(u,A-.02,-.45),CIMENT,sc(lin('#57514a'),.8+.35*rn()))}
   neige(D,a,b,-.45,.03,top);terreplein({at:(u,k)=>D.V(u,0,k).filter((_,i)=>i!==1)},a,b,-.42,top);choc([M.at(0,0),M.at(M.L,0)],y0,Math.max(top(a),top(b))+.1)}
  return{T,L,at:(s,k=0)=>{const t=T.find(t=>s<=t.s1)??T[T.length-1];return t.M.at(s-t.s0,k)}}};
 const GALVA='#a3a8aa';
 const gardeCorps=(W,s0,s1,top,k=-.22)=>{const V=(s,y)=>{const c=W.at(s,k);return[c[0],y,c[1]]},n=Math.max(1,Math.round((s1-s0)/1.9)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++)tube([V(A(i),top(A(i))-.2),V(A(i),top(A(i))+1.05)],.024,GALVA,0,6);for(const h of[.55,1.05])tube(Array.from({length:n+1},(_,i)=>V(A(i),top(A(i))+h)),.024,GALVA,0,6)};
 // barre à section carrée, visible aussi de loin
 const barre=(a,b,e,c,l=METAL)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],q=Math.hypot(d[0],d[2]),x=q>1e-3?[-d[2]/q*e/2,0,d[0]/q*e/2]:[e/2,0,0],Lg=Math.hypot(...d),y=[(d[1]*x[2]-d[2]*x[1])/Lg,(d[2]*x[0]-d[0]*x[2])/Lg,(d[0]*x[1]-d[1]*x[0])/Lg],p=(P,i,j)=>P.map((v,n)=>v+x[n]*i+y[n]*j),k=typeof c==='string'?lin(c):c;
  for(const[i,j,u,v]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])Q(p(a,i,j),p(a,u,v),p(b,u,v),p(b,i,j),l,k)};
 // câble tendu entre deux points, avec sa flèche
 const cable=(a,b,f=.6,r=.014,c='#1f1f21')=>{const n=Math.max(4,Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/5)),p=[...Array(n+1)].map((_,i)=>{const t=i/n;return a.map((v,k)=>v+(b[k]-v)*t-(k===1?4*f*t*(1-t):0))});for(let i=0;i<n;i++)barre(p[i],p[i+1],r*2,c,METAL)};
 // poteau de bois rond, un peu conique, penché de (dx,dz) en tête
 const poteau=(x,z,h,r,c='#6e5f52',dx=0,dz=0)=>{const y=sol(x,z)-.5,n=8,P=(i,t)=>{const a=i/n*Math.PI*2,q=r*(1-.28*t);return[x+dx*t+Math.cos(a)*q,y+(h+.5)*t,z+dz*t+Math.sin(a)*q]},k=lin(c);for(let i=0;i<n;i++)Q(P(i+1,0),P(i,0),P(i,1),P(i+1,1),BOIS,sc(k,.85+.3*rn()));for(let i=0;i<n;i+=2)Q(P(0,1),P(i+2,1),P(i+1,1),P(i,1),BOIS,sc(k,.8));X.choc(W0,[[x-r,z],[x+r,z]],y,y+3);return[x+dx,y+h+.5,z+dz]};
 // mât carré en treillis : e(t) largeur ; c couleur
 const treillis=(x,z,ang,h,e,c,o={})=>{const g=Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>sol(x+i*e(0)/2,z+j*e(0)/2)))-.3,ca=Math.cos(ang),sa=Math.sin(ang),P=(i,y)=>{const[a,b]=[[-1,-1],[1,-1],[1,1],[-1,1]][i%4],w=e(Math.max(0,(y-g)/h))/2;return[x+(a*ca-b*sa)*w,y,z+(a*sa+b*ca)*w]},cc=()=>sc(lin(c),.8+.4*rn()),N=[];let y=g+(o.bas??.6);while(y<g+h-.2){N.push(y);y+=Math.max(.55,e((y-g)/h)*(o.pas??1.05))}N.push(g+h);
  for(let i=0;i<4;i++){const S=[g,...N];for(let j=1;j<S.length;j+=2)barre(P(i,S[j-1]),P(i,S[Math.min(S.length-1,j+1)]),o.r??.07,cc())}
  fin(()=>{for(let j=1;j<N.length;j++)for(let i=0;i<4;i++){const s=(j+i)%2;barre(P(i+s,N[j-1]),P(i+1-s,N[j]),(o.r??.07)*.62,cc());if(j%2||j===N.length-1)barre(P(i,N[j]),P(i+1,N[j]),(o.r??.07)*.62,cc())}});
  X.choc(W0,[[x-e(0)/2,z],[x+e(0)/2,z]],g,g+3);X.choc(W0,[[x,z-e(0)/2],[x,z+e(0)/2]],g,g+3);return{g,P,N}};
 // mélèze mort : fût et rameaux nus qui retombent
 const mort=(x,z,h,sd)=>{graine(sd);const y=sol(x,z)-.2,k=lin('#5b5049'),n=6,pe=[(rn()-.5)*.5,(rn()-.5)*.5],A=t=>[x+pe[0]*t*t,y+h*t,z+pe[1]*t*t],r=t=>.15*(1-t)+.012;for(let j=0;j<4;j++){const t=j/4,u=(j+1)/4,a=A(t),b=A(u);for(let i=0;i<n;i++){const p=(c,q,i)=>[c[0]+Math.cos(i/n*6.283)*r(q),c[1],c[2]+Math.sin(i/n*6.283)*r(q)];Q(p(a,t,i+1),p(a,t,i),p(b,u,i),p(b,u,i+1),BOIS,sc(k,.8+.4*rn()))}}
  const nb=Math.round(h*4);for(let i=0;i<nb;i++){const t=.14+.82*(i+rn()*.6)/nb,a=i*2.4+rn(),L=(2.3*(1-t)+.45)*(.55+.6*rn()),p=A(t),d=[Math.cos(a),Math.sin(a)],q=[p[0]+d[0]*L*.55,p[1]-L*.10,p[2]+d[1]*L*.55],s=[p[0]+d[0]*L,p[1]-L*(.02+.25*rn()),p[2]+d[1]*L],c=sc(k,.75+.5*rn());barre(p,q,.05,c,BOIS);barre(q,s,.034,c,BOIS);fin(()=>{for(const f of[.5]){const o=q.map((v,n)=>v+(s[n]-v)*f),w=.25+.25*rn();barre(o,[o[0]+d[1]*w*(f>.5?1:-1),o[1]-w*.8,o[2]-d[0]*w*(f>.5?1:-1)],.012,c,BOIS)}})}};
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 const hz=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},br=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,f=u*u*(3-2*u),g=v*v*(3-2*v);return(hz(a,b)*(1-f)+hz(a+1,b)*f)*(1-g)+(hz(a,b+1)*(1-f)+hz(a+1,b+1)*f)*g};
 // distance du pied T (versant du côté (dz,-dx)) où le talus atteint l'altitude y
 const monte=(W,s,y,dm)=>{let a=sol(...W.at(s,0));if(a>=y)return 0;for(let d=.3;d<=dm;d+=.3){const b=sol(...W.at(s,-d));if(b>=y)return d-.3*(b-y)/(b-a||1);a=b}return null};
 // parement de petites pierres en assises : une seule nappe réglée, tendue juste devant le relief ; clôture sur la crête
 const parement=(T,y0,y1)=>{const W=chemin(T),n=Math.round(W.L/3),R=[0,.2,.4,.6,.8,1],S=[...Array(n+1)].map((_,i)=>{const s=W.L*i/n;let m=-1e9;for(let d=2;d<27;d+=.5)m=Math.max(m,sol(...W.at(s,-d)));const h=Math.max(y0+2,Math.min(y1,m-.15)),d=R.map(f=>monte(W,s,y0+(h-y0)*f,34)??27);let e=.25;d.forEach((v,j)=>{e=Math.max(e,d[0]+(d[5]-d[0])*R[j]-v+.25)});return[h,d[0]-e,d[5]-e]});
  const doux=k=>{const a=S.map((_,i)=>Math.min(...[-1,0,1].map(j=>S[Math.max(0,Math.min(n,i+j))][k])));return a.map((_,i)=>{let q=0,c=0;for(let j=-2;j<=2;j++)if(a[i+j]!=null){q+=a[i+j];c++}return q/c})},H=doux(0),A=doux(1),B=doux(2);for(const g of[A,B]){g[0]+=1.7;g[n]+=1.7;g[1]+=.35;g[n-1]+=.35}const f=(L,u)=>{const x=Math.max(0,Math.min(n-1e-6,u/W.L*n)),i=Math.floor(x);return L[i]+(L[i+1]-L[i])*(x-i)},V=(u,y,k=0)=>{const g=f(A,u);return W.V(Math.max(0,Math.min(W.L,u)),y,k-g-(f(B,u)-g)*(y-y0)/(f(H,u)-y0))},L=W.L,b=y0-.5;
  peau({L,V},{u0:0,u1:L,y0:b,top:u=>f(H,u),s:18,dr:1.4,ret:'#4f4b44',ech:2,dessin:P=>{P.bo(-.1,b-.1,L+.2,y1-b+.3,'#57534b');P.pierre([[-.1,b-.1],[L+.1,b-.1],[L+.1,y1+.2],[-.1,y1+.2]],2,1);P.use(0,L,b,y1,'#6e685d','#3f3c36',.45);
   for(let y=b,i=0;y<y1;y+=.5,i++){P.bo(0,y,L,.5,i%2?'#69645a':'#47443d',.12+.16*rn());P.trait(Array.from({length:Math.ceil(L/1.5)+1},(_,j)=>[j*1.5,y+(rn()-.5)*.07]),.05,'#26231f',.5)}
   for(let i=0;i<L*.6;i++)P.coul(rn()*L,y1-rn()*5,.4+1.4*rn(),1.5+3*rn(),i%3?'#35322c':'#7d776b',.12+.12*rn())}});
  for(let i=0;i<n;i++){const u=L*i/n,v=L*(i+1)/n,p=V(u,b),q=V(v,b),lo=m=>[m[0],Math.min(m[1]-.2,sol(m[0],m[2])-.3),m[2]];Q(lo(p),lo(q),q,p,CIMENT,lin('#5a554c'));
   const c=V(u,H[i]),e=V(v,H[i+1]),bk=(j,h)=>{const g=W.at(L*j/n,-(S[j][2]+3));return[g[0],Math.max(h-.05,sol(...g)+.03),g[1]]};K.quad(c,e,bk(i+1,H[i+1]),bk(i,H[i]),11,sc(lin('#55603a'),.9+.2*rn()))}
  let q=null;const N=Math.round(L/2.7);for(let i=0;i<=N;i++){const u=L*i/N,c=V(u,f(H,u),-.5),e=[c[0],c[1]+1.15,c[2]];barre([c[0],c[1]-.4,c[2]],e,.06,'#55585a');if(q)barre(q,e,.035,'#55585a');q=e}};
 // béton brut coulé : nuances larges, coulures blanches de calcaire, joints de coffrage
 const peintB=(P,u0,u1,y0,y1,c,co=[])=>{P.bo(u0-.1,y0-.1,u1-u0+.2,y1-y0+.2,c);P.grain([[u0-.1,y0-.1],[u1+.1,y0-.1],[u1+.1,y1+.1],[u0-.1,y1+.1]],.45);P.use(u0,u1,y0,y1,nu(c,1.28),nu(c,.62),1.1);
  for(let i=0;i<(u1-u0)*2.2;i++)P.coul(u0+rn()*(u1-u0),y1-rn()*.5,.10+.35*rn(),1+2.6*rn(),i%3?nu(c,.5):nu(c,1.35),.10+.14*rn());
  for(const[u,y,h,w=.09]of co){P.coul(u-w/2,y,w,h,'#e2dccf',.95);P.coul(u-w,y,w*2,h*.8,'#cfc8ba',.5);P.tache(u,y,.07,.05,'#2a2724',.9)}};
 return{
 // ---------------------------------------- 2639 : façade et murs de soutènement de la route en moellons sombres, garde-corps, réduit de béton
 sg_eau(){graine(26391);const M=m(0),O=outils(K,M),L=M.L,top=K.yR(...M.at(L/2,-.06))-.12;
  {let y0=1e9;for(let u=0;u<=L;u+=.5)y0=Math.min(y0,sol(...M.at(u,.3))-.35,sol(...M.at(u,.05))-.35);const F=pierres(0,L,y0,top,.36,.2,.05,2639);peau(M,{u0:0,u1:L,y0,top:()=>top-.7,ho:[{u:4.63,w:2.52,y:1701.9,h:3.5,d:.15,c:'#6d675f'},{u:4.63,w:2.52,y:1706,h:top-.72-1706,d:.15,c:'#6d675f'}],s:66,ret:'#4f4a45',dessin:P=>peintP(P,F,-.05,L+.05,y0-.1,top+.1)})}
  // au nord-ouest : le mur avance d'un mètre sur la façade et suit la route sur seize mètres
  const N=[[-1082.35,-1461.25],[-1083.95,-1464],[-1086.6,-1467.9],[-1089.05,-1471],[-1091.5,-1473.6]],tN=s=>li([[0,1706.95],[6,1706.85],[12,1706.95],[14.4,1706.8],[15.5,1706.15]],s)+.05*Math.sin(s*1.9)+.03*Math.sin(s*4.7),
   A=murP(N,tN,{sd:311,t:.5,h:.27,g:.05});
  {const r=entre(M.at(L-.02,-.1),N[0]),y0=sol(...N[0])-.5;for(const s of[1,-1]){const a=r.V(0,y0),b=r.V(r.L,y0),c=r.V(r.L,tN(0)),d=r.V(0,tN(0));Q(...(s>0?[a,b,c,d]:[b,a,d,c]),PIERRE,lin('#7c7467'))}}
  gardeCorps(A,.15,7.4,tN);
  // au sud-est : même mur, bout taillé en biais
  const S=[[-1066,-1440],[-1069,-1443.2],[-1070.8,-1446.1],[-1072.6,-1448.3],[-1075.15,-1451.95]],tS=s=>li([[0,sol(-1065.2,-1440.6)+1.1],[2.4,1706.2],[5,1706.55],[15.1,1706.75]],s)+.05*Math.sin(s*2.1+1)+.03*Math.sin(s*5.3),
   B=murP(S,tS,{sd:733,t:.48,h:.26,g:.05});
  {const r=entre(S[4],M.at(.02,-.1)),y0=sol(...S[4])-.5;for(const s of[1,-1]){const a=r.V(0,y0),b=r.V(r.L,y0),c=r.V(r.L,tS(B.L)),d=r.V(0,tS(B.L));Q(...(s>0?[a,b,c,d]:[b,a,d,c]),PIERRE,lin('#57524d'))}}
  gardeCorps(B,B.L-7,B.L-.1,tS);
  // réduit de béton, porte gris-bleu
  {const g=sol(...M.at(1,1.3)),C='#5f5b58';O.b(.45,1.22,0,.77,g-.4,g+2.28,CIMENT,C);O.b(.38,1.38,0,.88,g+2.28,g+2.4,CIMENT,'#77726b');O.b(.56,1.02,.77,.80,g+.06,g+2.14,METAL,'#6b7a94');M.ens(6.02,.5,1703.55,1704.06,-.066,['sg_suez']);fin(()=>{for(const y of[.06,2.08])O.b(.54,1.06,.77,.815,g+y,g+y+.06,METAL,'#5d6a80');O.b(1.42,.05,.80,.83,g+1.02,g+1.14,METAL,'#3a3c3e');O.b(1.67,.05,.3,.44,g+1.72,g+1.9,CREPI,'#a68a68')});
   X.choc(M,[[.45,0],[.45,.8],[1.67,.8],[1.67,0]],g-.3,g+2.3);
   // caisse de planches
   const c='#5b4639',u0=.45,w=1.45,k0=1.05,k1=1.95;for(const[a,b,e,f]of[[u0,w,k1-.04,k1],[u0,w,k0,k0+.04],[u0,.04,k0,k1],[u0+w-.04,.04,k0,k1]])for(let j=0;j<4;j++)O.b(a,b,e,f,g-.05+j*.165,g+.1+j*.165,BOIS,O.va(c,.25));O.b(u0+.04,w-.08,k0+.04,k1-.04,g+.05,g+.3,BOIS,'#2a211c');fin(()=>{for(const u of[u0+.02,u0+w/2-.05,u0+w-.12])O.b(u,.1,k1,k1+.025,g-.05,g+.63,BOIS,O.va(c,.2))});X.choc(M,[[u0,k1],[u0+w,k1],[u0+w,k0]],g-.2,g+.7)}
  // gaine grise au pied, tuyau noir jusqu'à l'avant-toit
  {const g=sol(...M.at(1.95,.4));O.b(1.86,.19,0,.13,g-.15,g+2.72,METAL,'#a9acab');tube([M.V(1.955,g+2.6,.08),M.V(1.955,top-.1,.08),M.V(1.7,top+.1,.35)],.022,'#1d1d1f',0,5)}
 },
 // ---------------------------------------- 1223 : cour au sud, mur de béton penché contre la montagne, bancs de calcaire, panneau et poteaux du carrefour
 sg_caserne(){graine(12231);
  const y0=1706.7,f=.24;
  {const a=[-1123.1,-1507.1],b=[-1124.9,-1514.9],M=entre(a,b,f,1707),t=u=>li([[-1.2,1712.2],[0,1712.2],[7.9,1711.25]],u)+.03*Math.sin(u*2.3);
   peau(M,{u0:-1.25,u1:M.L,y0,top:t,s:44,dr:.3,ret:'#6d665e',dessin:P=>peintB(P,-1.25,M.L,y0,1712.4,'#8b8177',[[.7,1709.6,1.1],[2.7,1709.7,.5],[3.3,1711.2,2.0],[3.45,1708.7,1.2,.12],[4.1,1709.5,.5],[4.75,1711,1.6],[5.9,1711.1,.4],[6.05,1709.6,.7]])});
   for(let i=0;i<8;i++){const u=-1.2+(M.L+1.2)*i/8,v=-1.2+(M.L+1.2)*(i+1)/8;Q(M.V(u,t(u)),M.V(v,t(v)),M.V(v,t(v)-.02,-.32),M.V(u,t(u)-.02,-.32),CIMENT,sc(lin('#9b9184'),.9+.2*rn()))}
   neige(M,-1.2,M.L,-.3,.02,t);const g=1.25;terreplein({at:(u,k)=>M.at(u,k-g)},-1.2,M.L,-.2,t,'#565f38');choc([a,b],y0,1711)}
  {const a=[-1110.5,-1502.6],b=[-1116.9,-1505.6],c=[-1123.1,-1507.1],T=[[0,1707.6],[2.6,1709.2],[7.1,1710.45],[13.4,1712.2],[15,1712.2]],W=[entre(a,b,f,1707),entre(b,c,f,1707)],S=[0,W[0].L];
   W.forEach((M,i)=>{const D={...M,V:(u,y,k)=>M.V(u-S[i],y,k)},u0=S[i],u1=S[i]+M.L+(i?1.25:0),t=u=>li(T,u);peau(D,{u0,u1,y0:y0-.6,top:t,s:44,dr:.3,ret:'#5f5b56',dessin:P=>peintB(P,u0,u1,y0-.6,1712.4,'#767069',i?[[9.3,1708.8,.5,.06],[11.4,1709.4,.4,.06]]:[[3.6,1708.4,.4,.06]])});
    const n=8;for(let j=0;j<n;j++){const u=u0+(u1-u0)*j/n,v=u0+(u1-u0)*(j+1)/n;Q(D.V(u,t(u)),D.V(v,t(v)),D.V(v,t(v)-.02,-.32),D.V(u,t(u)-.02,-.32),CIMENT,sc(lin('#a0978a'),.9+.2*rn()))}
    neige(D,u0,u1,-.3,.02,t);terreplein({at:(u,k)=>{const v=D.V(u,t(u),k);return[v[0],v[2]]}},u0,u1,-.2,t,'#565f38');choc([M.at(0),M.at(M.L)],y0-.6,1710)})}
  // grand parement au-dessus de la cour et des garages (photos G5, G6, G7)
  parement([[-1128,-1490],[-1127.5,-1500],[-1126.8,-1510],[-1126.6,-1522],[-1126.6,-1534],[-1126.8,-1547]],1716.8,1727.7);
  // muret bas de béton au bord de la route
  {const p=[[-1103.4,-1500.3],[-1104.6,-1505],[-1105,-1509.4],[-1104.7,-1513]];for(let i=1;i<p.length;i++){const M=entre(p[i-1],p[i]),A=sol(...M.at(0,.4)),B=sol(...M.at(M.L,.4)),L=M.L+.02,c=sc(lin('#87827a'),.92+.12*rn()),v=(u,y,k)=>M.V(u,y,k),f=(u0,u1,y0,y1,Y0,Y1,k,K_)=>{const w=u1-u0;Q(v(u0,y0,k),v(u1,y1,k),v(u1,Y1,K_),v(u0,Y0,K_),CIMENT,c,[[u0,0],[u1,0],[u1,1],[u0,1]])};f(0,L,A-.5,B-.5,A+.52,B+.52,0,0);f(0,L,A+.52,B+.52,A+.52,B+.52,0,-.26);f(L,0,B-.5,A-.5,B+.52,A+.52,-.26,-.26);if(i===1)Q(v(0,A-.5,-.26),v(0,A-.5,0),v(0,A+.52,0),v(0,A+.52,-.26),CIMENT,c);if(i===p.length-1)Q(v(L,B-.5,0),v(L,B-.5,-.26),v(L,B+.52,-.26),v(L,B+.52,0),CIMENT,c);choc([p[i-1],p[i]],Math.min(A,B)-.3,Math.max(A,B)+.55)}}
  // panneau d'accueil du Lagopède, face aux voitures qui montent du sud
  {const a=[-1095.02,-1504.9],b=[-1093.56,-1505.3],M=entre(a,b),O=outils(K,M),g=Math.max(sol(...a),sol(...b)),y=g+2.05;for(const u of[.12,M.L-.18])O.b(u,.06,-.09,-.03,sol(...M.at(u,-.06))-.4,y+1.5,METAL,GALVA);O.b(0,M.L,-.03,0,y,y+1.6,METAL,'#8e9294');X.ensV(M.V(0,y,.012),M.V(M.L,y,.012),M.V(M.L,y+1.6,.012),M.V(0,y+1.6,.012),['sg_accueil']);choc([a,b],g,g+2)}
  // ligne électrique sur poteaux de bois
  const p1=poteau(-1086.3,-1487.3,9,.14,'#6b5b4d'),q1=poteau(-1086.55,-1547.05,9.6,.135,'#6a5746'),q2=poteau(-1086.25,-1547.3,9.6,.135,'#70604f');for(const d of[-.22,.22]){cable([p1[0]+d,p1[1]-.15,p1[2]],[q1[0]+d,q1[1]-.2,q1[2]],.9);}
  // vieux poteau penché au-dessus du Lagopède (photo G5)
  {const c=poteau(-1087,-1567.6,8.4,.13,'#574a40',.8,-.5);for(const d of[-.2,.2])cable([q1[0]+d,q1[1]-.2,q1[2]],[c[0]+d,c[1]-.15,c[2]],.3);cable([c[0],c[1]-.15,c[2]],[-1111,c[1]+3,-1617],1)}
  fin(()=>{for(const p of[p1,q1])barre([p[0]-.32,p[1]-.2,p[2]],[p[0]+.32,p[1]-.2,p[2]],.07,'#8b8f91')})
 },
 // ---------------------------------------- 1153 : éperon, mât de fer et poteau de bois, coffret, mélèzes morts, arceaux du parking du 2171
 sg_eperon(){graine(11533);
  const X0=-1047.6,Z0=-1430.8,P=treillis(X0,Z0,.35,10.3,()=>.72,'#8f9493',{pas:1.15,r:.07}),h=P.g+10.3;fin(()=>{for(const s of[-.5,.5])barre([X0-.75,h-.5+s,Z0-.3],[X0+.75,h-.5+s,Z0+.3],.06,'#7f8483');for(let i=0;i<3;i++)barre([X0+.05*i,h-.4,Z0+.1],[X0+.05*i,P.g+2,Z0+.1],.03,'#1d1d1f')});
  const w=poteau(-1046.9,-1428,6.4,.13,'#7d7166',-.22,.1),s=[-1052.6,sol(-1052.6,-1380.2)+8.2,-1380.2],r=[-1075.7,K.yR(-1076.2,-1451.8)-.35,-1451.2];
  cable([X0,h-.3,Z0],r,.7);cable([X0,h-.35,Z0],[s[0],s[1]-.15,s[2]],1.1);cable([X0,h-1.2,Z0],[w[0],w[1]-.1,w[2]],.1);
  {const M=entre([-1046.35,-1425.5],[-1045.95,-1426.3]),O=outils(K,M),g=sol(-1046.3,-1426);O.b(0,M.L,-.36,0,g-.3,g+1.02,METAL,'#8d9191');O.b(-.03,M.L+.06,-.4,.04,g+1.02,g+1.07,METAL,'#9da1a0');fin(()=>O.b(.05,M.L-.1,0,.015,g+.12,g+.95,METAL,'#7f8484'));choc([M.at(0),M.at(M.L)],g-.2,g+1)}
  mort(-1041.8,-1431,11.5,77);mort(-1042.6,-1428.4,10.6,91);
  // arceaux de tube galvanisé à l'entrée du parking
  for(const[a,b]of[[[-1044.3,-1418.6],[-1042.2,-1419.3]],[[-1042.6,-1417.1],[-1040.7,-1417.8]]]){const g=sol(...a),e=sol(...b),V=(p,y)=>[p[0],y,p[1]],q=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];tube([V(a,g-.2),V(a,g+.82),V(q(.05),g+.95),V(q(.95),e+.95),V(b,e+.82),V(b,e-.2)],.03,GALVA,0,7);tube([V(a,g+.5),V(b,e+.5)],.024,GALVA,0,6);choc([a,b],Math.min(g,e)-.2,Math.max(g,e)+1)}
 },
 // ---------------------------------------- talus de la voie 8 : blocs de calcaire clair entre les touffes ; poteau double de la boucle
 sg_talus8(){graine(80);
  // poteau de bois sur le talus, en face du dépôt (photos G18 et G19)
  poteau(-1370.8,-1791.9,7,.1,'#5f5248');
  const a=poteau(-1296.4,-1731.9,7,.13,'#7a6f64'),b=[-1294.9,sol(-1294.9,-1730.9)-.4,-1730.9],n=8,k=lin('#75695e');for(let i=0;i<n;i++){const P=(i,q)=>{const e=i/n*Math.PI*2,r=q?.09:.12,c=q?[a[0]+.1,a[1]-.25,a[2]+.05]:b;return[c[0]+Math.cos(e)*r,c[1],c[2]+Math.sin(e)*r]};Q(P(i+1,0),P(i,0),P(i,1),P(i+1,1),BOIS,sc(k,.85+.3*rn()))}
  X.choc(W0,[[-1295,-1730.9],[-1294.8,-1730.9]],b[1],b[1]+2.5);cable([a[0],a[1]-.1,a[2]],[-1309,a[1]-5,-1796],1.6);cable([a[0],a[1]-.1,a[2]],[-1246,a[1]-1.5,-1727],1.2)},
 // ---------------------------------------- 1220 : talus de terre ocre et de roche entre l'avenue et la route haute
 // ---------------------------------------- 1276 : pignon nord-est, terrasse à garde-corps sur socle, balcon sous le toit entre deux poteaux (photo G2, vu de 45 m)
 sg_chalet7(){graine(12761);const M=m(2),W=m(1),O=outils(K,M),P=outils(K,W),L=M.L,f=1728,h=1730.6,C='#8a6c4c',B='#7b6047',g=u=>sol(...M.at(u,2.2))-.4,D=2.2;
  const rail=(p,y)=>{for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/1.6)),V=(t,y)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t];for(let j=0;j<=n;j++)barre(V(j/n,y),V(j/n,y+1.05),.1,C,BOIS);barre(V(0,y+1.05),V(1,y+1.05),.11,C,BOIS);barre(V(0,y+.14),V(1,y+.14),.06,C,BOIS);
    fin(()=>{const k=Math.round(l/.17);for(let j=0;j<k;j++){const t=(j+.5)/k,e=.05/l,q=sc(lin(B),.85+.3*rn());Q(V(t-e,y+.16),V(t+e,y+.16),V(t+e,y+1),V(t-e,y+1),BOIS,q);Q(V(t+e,y+.16),V(t-e,y+.16),V(t-e,y+1),V(t+e,y+1),BOIS,q)}})}};
  O.b(.1,L-.1+D*.45,0,D,f-.28,f,BOIS,'#77604a');O.b(.25,L*.5,0,D-.2,g(2),f-.28,BOIS,'#a5835c');O.b(.25+L*.5,L*.5-.1,0,D-.2,g(8),f-.28,PIERRE,'#6e6a66');P.b(0,W.L*.8,0,.95,f-.28,f,BOIS,'#77604a');
  rail([M.at(.15,.05),M.at(.15,D-.08),M.at(L+D*.42,D-.08),W.at(.05,.88),W.at(W.L*.8,.88)],f);
  O.b(2.5,5.3,0,.95,h-.2,h,BOIS,'#77604a');rail([M.at(2.55,.05),M.at(2.55,.88),M.at(7.75,.88),M.at(7.75,.05)],h);
  for(const u of[2.6,6.9])O.b(u-.09,.18,.8,.98,f,K.yR(...M.at(u,.9))-.22,BOIS,C);X.choc(M,[[.1,D],[L,D]],g(5),f+1)},
 // ---------------------------------------- 1249 : porte blanche unie et gaine de ventilation galvanisée au bout du mur nord-ouest (photo G0)
 sg_atelier(){const M=m(17),O=outils(K,M),g=sol(...M.at(25.4,.3)),B='#dfddd6';O.b(24.8,1.3,0,.01,g+.2,g+2.95,CREPI,'#d9d7cf');for(const[u,w,y,h]of[[24.74,.06,g+.12,2.86],[26.1,.03,g+.12,2.86],[24.74,1.39,g+2.95,.05]])O.b(u,w,0,.02,y,y+h,CREPI,'#8f8c84');O.b(24.7,1.5,0,.06,g+.06,g+.16,CIMENT,'#a5a199');
  {const M=m(1),O=outils(K,M),g=sol(...M.at(9.2,.3));O.b(8.85,.82,0,.01,g+.05,g+2.1,CREPI,'#dcdad3');for(const[u,w,y,h]of[[8.82,.03,g+.02,2.11],[9.67,.02,g+.02,2.11],[8.82,.87,g+2.1,.03]])O.b(u,w,0,.015,y,y+h,CREPI,'#9a978f');fin(()=>O.b(9.55,.03,.01,.05,g+1.02,g+1.14,METAL,'#6f7476'))}
  O.b(25.1,.6,.78,1.14,1725.24,1728.3,METAL,'#a9aeb0');O.b(25.1,.6,0,.8,1725.22,1725.6,METAL,'#9da2a4');fin(()=>{for(let y=1725.5;y<1728.3;y+=.45)O.b(25.07,.66,.76,1.17,y,y+.035,METAL,'#8c9193');O.b(26.0,.03,.05,.09,g+1.1,g+1.24,METAL,'#6f7476')})},
 // ---------------------------------------- 1020 : pylône de fer rouillé au bord de la voie 8
 sg_pylone(){graine(10201);const x=-1357.3,z=-1788.9,c='#5e3d2e',h=10.8,e=t=>2.05-1.45*t,P=treillis(x,z,.42,h,e,c,{pas:.62,r:.085,bas:1.2}),g=P.g;
  // herse contre l'escalade, câbles et gaine blanche, armement en tête
  fin(()=>{const y=g+2.75;for(let i=0;i<4;i++){const a=P.P(i,y),b=P.P(i+1,y),o=[(a[0]+b[0])/2-x,(a[2]+b[2])/2-z],l=Math.hypot(...o),d=[o[0]/l*.16,o[1]/l*.16];barre(a,b,.07,c);barre([a[0]+d[0],y+.05,a[2]+d[1]],[b[0]+d[0],y+.05,b[2]+d[1]],.03,c);for(let k=0;k<13;k++){const t=(k+.5)/13,p=[a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t];barre([p[0],y,p[1]],[p[0]+d[0]*1.6,y-.24,p[1]+d[1]*1.6],.014,c)}}
   tube([[x-.35,g,z+.2],[x-.35,g+2.6,z+.2]],.055,'#d9d8d2',0,7);tube([[x-.35,g+2.5,z+.2],[x-.2,g+7,z+.1],[x-.1,g+h-.6,z]],.035,'#1c1c1e',0,6)});
  const d=[.31,.95];for(const y of[h-.25,h-1.5])barre([x-d[0]*1.4,g+y,z-d[1]*1.4],[x+d[0]*1.4,g+y,z+d[1]*1.4],.1,c);for(const s of[-1,1])barre([x+d[0]*1.4*s,g+h-.25,z+d[1]*1.4*s],[x+d[0]*.3*s,g+h-1.5,z+d[1]*.3*s],.08,c);fin(()=>{for(const t of[-1.3,-.65,0,.65,1.3])barre([x+d[0]*t,g+h-.2,z+d[1]*t],[x+d[0]*t,g+h+.18,z+d[1]*t],.07,'#5d6a63')})
 }}};
