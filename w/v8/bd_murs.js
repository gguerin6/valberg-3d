// Boulevard du Colonel Marcel Pourchier, Beuil, côté montagne : maison grise (1400) et tous les murs, du 788 à la crêperie.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes. Appelé par placebeuil.js (mb=grise).
// Deux repères propres : A le long du 1400 (u=0 au bord gauche de l'annexe), B entre l'hôtel et la crêperie. u vers l'est, k vers la rue, y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ME=4,PT=9,TAU=Math.PI*2,GRIS=['#6f6a66','#7d766e','#5f5b5a','#8a8178','#75695f'],ORS=['#a18b69','#aa9067','#8f8069','#877e71','#9c835e','#8e7c62','#a5947a'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const murs17=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 // chemin d'un mur vu de la rue, de gauche à droite : V(s le long, y, e en avant)
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 // hauteur de voûte d'une niche {s centre, w, y bas, h piédroit, r flèche, d fond}
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 // lit de mortier percé de ses niches, dessus et bouts fermés
 const lit=(W,s0,s1,yb,yt,c,no=[],ep=.4)=>{const k=lin(c),U=new Set([s0,s1]);for(let s=s0+.4;s<s1-.05;s+=.4)U.add(s);for(const n of no)for(let i=0;i<=10;i++)U.add(n.s-n.w/2*Math.cos(i/10*Math.PI));const u=[...U].sort((a,b)=>a-b);
  const f=(a,b,y0,y1,y2,y3)=>Q(W.V(a,y0),W.V(b,y1),W.V(b,y2),W.V(a,y3),CIMENT,sc(k,.93+.12*rn()));
  for(let i=1;i<u.length;i++){const a=u[i-1],b=u[i];if(b-a<.003)continue;const c=(a+b)/2,n=no.find(n=>Math.abs(c-n.s)<n.w/2);if(n){f(a,b,yb(a),yb(b),n.y,n.y);f(a,b,vo(n,a),vo(n,b),yt(b),yt(a));const g=sc(lin(n.c??'#5d5348'),.8);Q(W.V(a,n.y,-n.d),W.V(b,n.y,-n.d),W.V(b,vo(n,b),-n.d),W.V(a,vo(n,a),-n.d),PIERRE,g);Q(W.V(a,vo(n,a),-n.d),W.V(b,vo(n,b),-n.d),W.V(b,vo(n,b)),W.V(a,vo(n,a)),PIERRE,sc(g,.75));Q(W.V(a,n.y),W.V(b,n.y),W.V(b,n.y,-n.d),W.V(a,n.y,-n.d),PIERRE,sc(g,1.5))}else f(a,b,yb(a),yb(b),yt(b),yt(a));Q(W.V(a,yt(a)),W.V(b,yt(b)),W.V(b,yt(b),-ep),W.V(a,yt(a),-ep),CIMENT,k)}
  for(const n of no)for(const s of[-1,1]){const x=n.s+s*n.w/2;Q(W.V(x,n.y,-n.d),W.V(x,n.y),W.V(x,n.y+n.h),W.V(x,n.y+n.h,-n.d),PIERRE,sc(lin(n.c??'#5d5348'),.9))}
  for(const s of[s0,s1])Q(W.V(s,yb(s),-ep),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-ep),CIMENT,k)};
 // une pierre : contour (s,y), biseau puis face bosselée
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.14+.22*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.45+.75*rn())]}),c=W.V(x+(rn()-.5)*.05,y+(rn()-.5)*.04,e*(.85+.6*rn())),v=q=>W.V(q[0],q[1],q[2]??-.01);
  for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(v(a),v(b),v(d),c,PIERRE,sc(k,.94+.12*rn()))}};
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 // moellons irréguliers : pavage de Voronoï resserré d'un joint ; cp : demi-plans a*s+b*y<=c
 const moellons=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.82;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=Math.min(y0,yb(s));y1=Math.max(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t){const f=.62;G.push([s+(rn()-.5)*t*f,y+(rn()-.5)*ho*f])}
  const ga=(o.g??.022)/2;for(const c of G){const s=Math.min(s1,Math.max(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>dans(n,c[0],c[1],.05)))continue;
   let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.6)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(Math.min(s1,s+.1))-f(Math.max(s0,s-.1)))/(Math.min(s1,s+.1)-Math.max(s0,s-.1)),ma=Math.abs(pe(yt,s))>1.2?0:pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.01);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);for(const q of o.cp??[])p=coupe(p,...q);
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;pierre(W,p,(o.e??.06)*(.7+.6*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
  for(const n of no)claveaux(W,n,o.cl??cols,o.lc??.16,(o.e??.06)+.03)};
 // encadrement de niche : claveaux et piédroits
 const claveaux=(W,n,cols,l,e)=>{const R=n.w/2,N=Math.max(5,Math.round(Math.PI*(R+n.r)/2/.16)),k=()=>sc(lin(cols[rn()*cols.length|0]),.85+.35*rn()),P=(a,x)=>[n.s-Math.cos(a)*(R+x),n.y+n.h+Math.sin(a)*(n.r+x)];
  for(let i=0;i<N;i++){const a=i/N*Math.PI+.03,b=(i+1)/N*Math.PI-.03,q=l*(.85+.35*rn());pierre(W,[P(b,-.01),P(a,-.01),P(a,q),P(b,q)],e,k())}
  for(const s of[-1,1])for(let y=n.y;y<n.y+n.h-.05;y+=.2){const q=l*(.8+.5*rn()),x=n.s+s*(R-.01),z=x+s*q,h=Math.min(y+.185,n.y+n.h);pierre(W,s>0?[[x,y],[z,y],[z,h],[x,h]]:[[z,y],[x,y],[x,h],[z,h]],e,k())}pierre(W,[[n.s-R-.1,n.y-.1],[n.s+R+.1,n.y-.1],[n.s+R+.1,n.y],[n.s-R-.1,n.y]],e+.04,k())};
 // blocs équarris par assises, face éclatée
 const assises=(W,s0,s1,yb,yt,n,cols,o={})=>{for(let j=0;j<n;j++){let s=s0+(j%2)*.0;while(s<s1-.02){let w=(o.w??.34)*(.75+.9*rn());if(s1-s-w<.16)w=s1-s;const f=(x,v)=>{const a=yb(x);return a+(yt(x)-a)*v},g=.012,a=s+g,b=s+w-g,v0=j/n,v1=(j+1)/n,r=()=>(rn()-.5)*.02,h=o.trou?.(s+w/2,j);if(yt(s+w/2)-yb(s+w/2)>.05)pierre(W,[[a+r(),f(a,v0)+g],[b+r(),f(b,v0)+g+r()],[b+r(),f(b,v1)-g],[a+r(),f(a,v1)-g+r()]],(o.e??.07)*(.6+.8*rn()),sc(lin(cols[rn()*cols.length|0]),.78+.42*rn()));if(h){const y=f(a,v0),z=f(a,v1),q=a+.09;Q(W.V(a-.01,y,.085),W.V(q,y,.085),W.V(q,z,.085),W.V(a-.01,z,.085),CIMENT,[.012,.011,.01])}s+=w}}};
 // chaperon le long d'un mur
 const chaperon=(W,s0,s1,e0,e1,y,h,c,l=CIMENT)=>{const n=Math.max(1,Math.round((s1-s0)/.8)),k=lin(c);for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n-.004,A=y(a),B=y(b),q=sc(k,.92+.16*rn());Q(W.V(a,A,e1),W.V(b,B,e1),W.V(b,B+h,e1),W.V(a,A+h,e1),l,q);Q(W.V(a,A+h,e1),W.V(b,B+h,e1),W.V(b,B+h,e0),W.V(a,A+h,e0),l,q);Q(W.V(b,B,e0),W.V(a,A,e0),W.V(a,A+h,e0),W.V(b,B+h,e0),l,q)}for(const s of[s0,s1])Q(W.V(s,y(s),e0),W.V(s,y(s),e1),W.V(s,y(s)+h,e1),W.V(s,y(s)+h,e0),l,k)};
 // couche 11 : crépi teinté l'été, neige l'hiver
 // sol en pente posé derrière un mur : y(u,k)
 const sol=(M,u0,u1,k0,k1,y,c,l=11,p=.45)=>{const a=Math.ceil((u1-u0)/p),b=Math.ceil((k1-k0)/p),k=lin(c),A=i=>u0+(u1-u0)*i/a,B=j=>k0+(k1-k0)*j/b,z=(u,v)=>y(u,v);for(let i=0;i<a;i++)for(let j=0;j<b;j++){const u=A(i),v=A(i+1),s=B(j),t=B(j+1);K.quad(M.V(u,z(u,t),t),M.V(v,z(v,t),t),M.V(v,z(v,s),s),M.V(u,z(u,s),s),l,sc(k,.94+.12*rn()))}};
 // touffes d'herbe et d'iris
 const herbes=(M,u0,u1,k0,k1,y,n,h,cs)=>fin(()=>{for(let i=0;i<n;i++){const u=u0+rn()*(u1-u0),k=k0+rn()*(k1-k0),g=y(u,k)-.02,q=lin(cs[rn()*cs.length|0]);for(let j=0;j<4;j++){const a=rn()*TAU,l=h*(.5+.7*rn()),e=.014+.012*rn(),x=Math.cos(a),z=Math.sin(a),f=l*(.2+.4*rn()),b=M.V(u+z*e,g,k-x*e),c=M.V(u-z*e,g,k+x*e),t=M.V(u+x*f,g+l,k+z*f);Q(b,c,t,t,CREPI,sc(q,.7+.6*rn()))}}});
 // solides de révolution et ellipsoïdes (statues, pots)
 const tour=(M,u,k,y,P,l,c,n=14)=>{const q=typeof c==='string'?lin(c):c,p=(i,j)=>{const a=j/n*TAU;return M.V(u+Math.cos(a)*P[i][0],y+P[i][1],k+Math.sin(a)*P[i][0])};for(let i=1;i<P.length;i++)for(let j=0;j<n;j++)Q(p(i-1,j+1),p(i-1,j),p(i,j),p(i,j+1),l,q)};
 const ell=(M,u,k,y,a,b,c,co,p=0,n=14,h=9)=>{const C=Math.cos(p),S=Math.sin(p),e=(i,j)=>{const t=i/h*Math.PI,f=j/n*TAU;return[-Math.cos(t),Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f)]},g=v=>{const x=v[0]*a,z=v[1]*b;return M.V(u+x*C-z*S,y+x*S+z*C,k+v[2]*c)},nn=v=>{const x=v[0]/a,z=v[1]/b,w=v[2]/c,l=Math.hypot(x,z,w),r=(x*C-z*S)/l,s=w/l;return[M.D[0]*r+M.o[0]*s,(x*S+z*C)/l,M.D[1]*r+M.o[1]*s]};
  for(let i=0;i<h;i++)for(let j=0;j<n;j++){const q=[e(i,j),e(i,j+1),e(i+1,j+1),e(i+1,j)];Q(...q.map(g),CREPI,typeof co==='function'?co(e(i+.5,j+.5)):co,null,null,null,q.map(nn))}};
 const vache=(M,u,k,y,s,co)=>{const E=(x,z,h,a,b,c,p=0,q=co,n=16,v=10)=>ell(M,u+x*s,k+z*s,y+h*s,a*s,b*s,c*s,q,p,n,v),B=x=>typeof co==='function'?co([x,.2,.1]):co;
  E(-.05,0,.98,.78,.33,.29);E(-.55,0,1.03,.33,.31,.29);E(.52,0,1.05,.32,.33,.25);E(-.1,0,.76,.45,.2,.22);E(.86,0,1.2,.34,.17,.13,.55);E(1.17,0,1.37,.17,.14,.12,-.35);E(1.33,0,1.27,.13,.085,.085,-.45);E(-.42,0,.68,.14,.1,.12);
  for(const z of[-1,1]){E(1.08,z*.2,1.44,.05,.05,.11);tube([M.V(u+1.1*s,y+1.48*s,k+z*.08*s),M.V(u+1.12*s,y+1.55*s,k+z*.17*s),M.V(u+1.15*s,y+1.64*s,k+z*.17*s)],.018*s,'#d9d6cc',0,6);
   for(const[x,d]of[[.55,.05],[-.68,-.06]]){E(x,z*.15,.68,.12,.3,.09,0,co,10,8);const p=[[x,.55],[x+d*.4,.36],[x-d*.2,.07]];tube(p.map(([a,h])=>M.V(u+a*s,y+h*s,k+z*.15*s)),.05*s,'#dcdad4',0,8);E(x-d*.2+.02,z*.15,.04,.08,.05,.06,0,B(x),10,6)}}
  tube([M.V(u-.84*s,y+1.2*s,k),M.V(u-.93*s,y+.95*s,k),M.V(u-.92*s,y+.6*s,k+.03*s)],.02*s,'#dcdad4',0,6);E(-.92,.03,.52,.03,.1,.03,0,co,8,6)};
 const cactus=(M,u,k,y,s)=>{const V='#8fcf22',c=lin(V);tour(M,u,k,y,[[.13*s,0],[.17*s,.2*s],[.185*s,.2*s],[.185*s,.27*s],[.15*s,.27*s],[0,.25*s]],CREPI,V);const br=(p,r)=>{tube(p.map(([a,h])=>M.V(u+a*s,y+h*s,k)),r*s,V,0,10);const e=p[p.length-1];ell(M,u+e[0]*s,k,y+e[1]*s,r*s,r*1.2*s,r*s,c,0,10,6)};br([[0,.2],[0,.7],[0,1.25]],.095);br([[0,.58],[.17,.6],[.21,.7],[.21,.9]],.055);br([[0,.72],[-.16,.74],[-.2,.83],[-.2,1.0]],.05)};

 // ---------------------------------------------------------------- de part et d'autre de la maison grise
 // rocher fracturé : facettes planes, chacune avec son retrait et son inclinaison
 const falaise=(M,u0,u1,yb,yt,k,ep,cs)=>{const G=[];for(let i=0,n=(u1-u0)*13;i<n;i++)G.push([u0+rn()*(u1-u0),1451.6+rn()*3.4,(rn()-.5)*.3,(rn()-.5)*.7,(rn()-.35)*.6,sc(lin(cs[rn()*cs.length|0]),.75+.5*rn())]);
  const a=Math.ceil((u1-u0)/.09),b=16,pr=(u,y)=>{let m=9,g;for(const q of G){const d=(q[0]-u)**2+((q[1]-y)*1.5)**2;if(d<m){m=d;g=q}}return g},P=[];
  for(let i=0;i<=a;i++){P.push([]);for(let j=0;j<=b;j++){const u=u0+(u1-u0)*i/a,y=yb(u)+(yt(u)-yb(u))*j/b,g=pr(u,y),e=Math.min(1,i/5,(a-i)/5),t=Math.max(0,(j/b-.62)/.38),v=i&&i<a?(rn()-.5)*.035:0;P[i].push([M.V(u+v,y+(j&&j<b?v:0),Math.max(k-ep*.95,k-ep*(1-e)*.7-ep*.75*t*t+(g[2]+(u-g[0])*g[3]-(y-g[1])*g[4])*e*.8)),g[5]])}}
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){const A=P[i][j],B=P[i+1][j],C=P[i+1][j+1],D=P[i][j+1],c=sc(A[1],(B[1]===A[1]&&D[1]===A[1]?1:.72)*(.92+.16*rn()));Q(A[0],B[0],C[0],C[0],PIERRE,c);Q(A[0],C[0],D[0],D[0],PIERRE,c)}};
 // poteaux de bois du boulevard, lampe et câbles (places calées sur deux photos ; hauteurs à 50 cm près)
 const poteaux=()=>{const fil=(a,b,f=.5,r=.011)=>tube([...Array(17)].map((_,i)=>{const t=i/16;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-4*f*t*(1-t),a[2]+(b[2]-a[2])*t]}),r,'#1d1c1b',0,4),A=[];
  for(const[x,z,y0,y1,l]of[[3047.5,-1450.9,1449.6,1458.6,0],[3090.85,-1437.15,1452.0,1462.7,1],[3115.1,-1429.6,1457.2,1463.2,1]]){tube([[x,y0,z],[x+.03,(y0+y1)/2,z],[x+.05,y1,z]],.12,'#6d5c4b',0,8);tube([[x+.05,y1,z],[x+.05,y1+.05,z]],.13,'#4d5052',0,8);A.push([x+.05,y1-.25,z]);
   if(l){const h=y1-1.3,e=[x-.42,h+.42,z+1.15];tube([[x,h,z],[x-.12,h+.3,z+.35],e],.026,'#a4a7a8',0,6);tube([e,[e[0]-.2,e[1]+.02,e[2]+.55]],.075,'#c3c5c4',1,8)}}
  fil(A[0],A[1],1.1);fil(A[1],A[2],.7);fil(A[1],[3098.4,1465.6,-1441.6],.25,.007);fil(A[2],[3122.5,1463.4,-1437],.2,.007)};
 const ouest=()=>{graine(1700);const M=repere([3050.317,-1459.806],[.93785,.34705]),O=outils(K,M),{b}=O;
  const fr=[[-3,9.25],[-1,8.65],[.5,8.3],[2,8],[3.5,7.8],[5,7.35],[8,7.1],[11,6.8],[12.5,6.7],[14,6.45],[19.8,6.4]],F=u=>li(fr,u),rue=u=>li([[-3,1449.75],[.5,1450],[6.5,1450.45],[12.5,1450.75],[17,1451.1],[21,1451.35]],u),ht=u=>li([[-3,1452.55],[.5,1452.75],[5,1452.85],[17,1453.02]],u);
  // grand mur d'assises le long de la rue ; son bout descend avec l'escalier
  const n=9,uh=17.2,ub=19.75,g=(ub-uh)/n,W=chemin(M,fr.map(p=>[...p])),su=u=>{let s=0;for(let i=1;i<fr.length;i++){const[a,k]=fr[i-1],[c,l]=fr[i],L=Math.hypot(c-a,l-k);if(u<=c)return s+L*(u-a)/(c-a);s+=L}return s},T=[];for(let i=0;i<=80;i++){const u=-3+22.8*i/80;T.push([su(u),u])}const us=s=>li(T,s);
  const top=s=>{const u=us(s);if(u<uh)return ht(u);const j=Math.min(n-1,Math.floor((u-uh)/g));return 1453.02-(j+1)*.193+.17},pied=s=>rue(us(s))-.35,S1=su(uh);
  lit(W,0,S1,pied,top,'#a49a86',[],.5);assises(W,0,S1,pied,top,9,GRIS,{w:.36,e:.038,trou:(s,j)=>j===3&&Math.abs((s%4.6)-2.3)<.13});
  for(let j=0;j<n;j++){const a=su(uh+j*g),z=su(uh+(j+1)*g),y=top((a+z)/2),q=Math.max(1,Math.round((y-pied(a))/.27));lit(W,a,z,pied,()=>y,'#a49a86',[],.42);assises(W,a,z,pied,()=>y,q,GRIS,{w:.3,e:.036});b(uh+j*g,g,5.98,6.42,y,y+.05,CIMENT,'#9f988b')}
  X.choc(M,[...fr.filter(p=>p[0]<17).map(p=>[p[0],p[1]+.03]),[17.2,6.42],[18.6,6.42]],1448,1452.6);X.choc(M,[[18.6,6.42],[19.75,6.42]],1448,1451.9);X.choc(M,[[17,5.02],[19.8,5.05],[21.2,5.15]],1449,1452.7);X.choc(M,[[-.5,3.6],[7.45,3.6]],1452,1454.5);X.choc(M,[[8.5,3.6],[16.9,3.6]],1452,1454.5);
  // plaque brune, joint clair de reprise
  {const s=su(11.55);chaperon(W,s,s+.62,.09,.11,()=>1452.2,.34,'#5a2a30',METAL);chaperon(W,s+.06,s+.14,.11,.114,()=>1452.42,.08,'#d8d4cc')}
  // dessus en herbe, iris
  const he=(u,k)=>ht(u)+.06+Math.min(.28,(F(u)-.45-k)*.16);{const H=(u,v)=>4+(F(u)-.12-4)*v,k=lin('#66703c'),a=44,b=10,q=(i,j)=>{const u=-3+(uh+3)*i/a,v=H(u,j/b);return M.V(u,j>b-2?ht(u)+.02:he(u,v),v)};for(let i=0;i<a;i++)for(let j=0;j<b;j++)K.quad(q(i,j+1),q(i+1,j+1),q(i+1,j),q(i,j),11,sc(k,.94+.12*rn()))}herbes(M,-2.8,uh-.1,4.2,9.1,(u,k)=>k>F(u)-.1?-99:he(u,k),2600,.26,['#6f8040','#8a9150','#5d7038']);herbes(M,-2.8,8,6,8,(u,k)=>k>F(u)-.5?-99:he(u,k),260,.6,['#5f7d4a','#6d8a55']);
  for(let u=-3;u<uh-.1;u+=.95){const w=Math.min(.95,uh-u),f=Math.min(F(u),F(u+w));neige(M,u,w,4.1,f-.05,he(u,f-1.6)+.04,.1);pas(M,u,w,4.1,f-.05,he(u,f-1.2))}
  // escalier de la rue : neuf marches qui montent vers l'ouest, derrière le bout du mur
  for(let j=0;j<n;j++){const u=ub-(j+1)*g,y=1451.28+(j+1)*.193;b(u,g+(j?.03:0),5.05,5.98,y-.5,y-.05,CIMENT,O.va('#8d877b',.12));b(u-.01,g+.05,5.05,5.98,y-.05,y,CIMENT,O.va('#b0aa9d',.1));pas(M,u,g,5.05,5.98,y);neige(M,u,g-.03,5.08,5.95,y,.07)}
  // mur de pierre au fond de l'escalier, puis sous la haie jusqu'à l'hôtel
  {const E=chemin(M,[[17.0,5.02],[19.8,5.05],[21.2,5.15]]),yb=()=>1450.9,yt=s=>s<2.6?1453.25:1452.65;lit(E,0,E.L,yb,yt,'#9a9384',[],.4);moellons(E,0,E.L,yb,yt,.36,['#7c766d','#8c8577','#9c8460','#6c6862'],{e:.06});chaperon(E,0,E.L,-.42,.05,s=>yt(s),.06,'#99938a');neige(M,17,2.6,4.6,5.05,1453.31,.09)}
  // mur de moellons entre le 788 et la maison grise, clôture de perches
  {const P=chemin(M,[[-4.9,4.35],[-2.6,4.05],[-.5,3.7]]),yb=()=>1453.0,yt=s=>1455.0-.12*s;lit(P,0,P.L,yb,yt,'#8f8878',[],.45);moellons(P,0,P.L,yb,yt,.3,['#857b6e','#96897a','#74695f','#a08c6e'],{e:.07});neige(M,-4.8,4.2,3.6,4.0,1454.75,.1)}
  for(const u of[-2.7,-1.2,.3]){const y=he(u,6.6);b(u,.1,6.5,6.6,y-.3,y+1.02,BOIS,O.va('#5b5148'))}for(const h of[.48,.9])b(-2.8,3.3,6.6,6.66,he(-2.8,6.6)+h,he(-2.8,6.6)+h+.09,BOIS,'#665b50',he(.4,6.6)+h,he(.4,6.6)+h+.09);
  // mur de parpaings nus devant la maison : porte basse sous la terrasse, palette adossée, partie basse à droite
  {const kf=3.6,yb=1453.0,yt=1454.52,po=[7.45,8.5],P=(u0,u1,y0,y1)=>{for(let y=y1,j=0;y>y0+.01;y-=.2,j++)for(let u=u0-(j%2)*.2;u<u1-.01;u+=.4){const a=Math.max(u0,u),z=Math.min(u1,u+.4);if(z-a<.03)continue;b(a+.004,z-a-.008,kf-.2,kf-rn()*.008,Math.max(y0,y-.2)+.004,y-.004,CIMENT,sc(lin(['#a09d95','#aba79d','#969389','#a59e90'][rn()*4|0]),.86+.22*rn()))}b(u0,u1-u0,kf-.19,kf-.012,y0,y1-.004,CIMENT,'#837f76')};
   P(-.5,po[0],yb,yt);P(po[1],15.6,yb,yt);P(15.6,16.9,yb,1454.2);b(-.52,16.1,kf-.24,kf+.02,yt,yt+.05,CIMENT,'#a29c90');b(15.6,1.3,kf-.22,kf+.01,1454.2,1454.24,CIMENT,'#9b9588');for(const u of[po[0]-.02,po[1]+.02-.12])b(u,.12,1.6,kf,yb,yt,CIMENT,'#7b776e');b(po[0],1.05,1.55,1.6,yb,yt,CIMENT,'#2c2a28');b(po[0]+.12,.8,1.6,1.64,yb+.3,yt-.12,BOIS,'#6c6a66');b(po[0]-.05,1.15,1.5,kf,yt-.1,yt,CIMENT,'#8f8a80');b(po[0],1.05,1.6,kf,yb-.1,yb+.06,CIMENT,'#7b766c');
   fin(()=>{for(let j=0;j<9;j++)if(j!==5)b(10.05+j*.15,.1,kf+.05,kf+.07,1453.22+rn()*.03,1454.05+rn()*.03,BOIS,O.va('#a8937a',.35));for(const y of[1453.3,1453.65,1453.98])b(10.0,1.36,kf+.01,kf+.05,y,y+.09,BOIS,O.va('#96826a'));for(const u of[14.4,16.2])b(u,.09,kf,kf+.006,1453.55,1453.64,CIMENT,'#23211f')});
   // terrasse devant la maison
   b(-.5,16.1,0,kf-.2,1454.3,1454.56,CIMENT,'#8f897c');pas(M,-.5,16.1,-.05,kf-.2,1454.56);neige(M,-.45,16,.05,kf-.05,1454.56,.09);herbes(M,-.3,15.4,3.0,3.4,()=>1454.56,90,.22,['#6f8040','#8a9150'])}
  // second escalier, de ciment, montant vers l'est ; palier ; volée le long de l'hôtel
  for(let j=0;j<8;j++){const u=16.75+j*.28,y=1453.2+(j+1)*.18;b(u,.31,2.25,3.35,y-.7,y,CIMENT,O.va('#a39d90',.12));pas(M,u,.28,2.25,3.35,y);neige(M,u,.26,2.28,3.32,y,.07);b(u-.05,.35,3.35,3.55,1452.9,y+.3,CIMENT,O.va('#a9a498',.1))}
  b(18.98,1.15,.75,3.55,1452.9,1454.64,CIMENT,'#9c968a');b(18.95,1.2,3.35,3.55,1454.6,1454.95,CIMENT,'#a9a498');pas(M,18.98,1.15,.75,3.35,1454.64);neige(M,19,1.1,.8,3.3,1454.64,.08);
  for(let j=0;j<12;j++){const k=.75-(j+1)*.29,y=1454.64+(j+1)*.2;b(18.6,1.15,k,k+.31,y-.7,y,CIMENT,O.va('#a09a8e',.12));pas(M,18.6,1.15,k,k+.29,y);neige(M,18.62,1.1,k+.02,k+.27,y,.07)}
  // mur de pierres dorées de la terrasse, sa niche et son garde-corps
  {const D=chemin(M,[[12.22,-.78],[18.35,-.78],[18.37,-.85],[18.4,-4.1]]),yb=()=>1454.3,yt=()=>1457.05,no=[{s:4.32,w:.62,y:1455.72,h:.42,r:.31,d:.24,c:'#77706a'}],C=['#a98a5c','#a28150','#b0966e','#8b8a88','#97938c','#997c58','#8f8e8b'];
   lit(D,0,D.L,yb,yt,'#b5aa94',no,.4);moellons(D,0,D.L,yb,yt,.33,C,{no,e:.045,cl:['#8f8b85','#9b9488'],lc:.17,g:.03});chaperon(D,0,D.L,-.42,.05,yt,.05,'#9d968a');fin(()=>{for(const s of[1.35,3.2,5.2])chaperon(D,s,s+.09,.05,.055,()=>1455.95,.09,'#1f1c1a');for(const s of[1.1,5.6]){chaperon(D,s,s+.16,.05,.17,()=>1456.62,.13,'#3b3733',METAL)}});
   b(12.25,6.1,-2.6,-1.15,1456.8,1457.08,CIMENT,'#8c8678');pas(M,12.25,6.1,-2.7,-.8,1457.1);neige(M,12.3,6.0,-2.5,-.85,1457.1,.1);
   const B='#5a3d2e';for(let i=0;i<=5;i++){const s=.06+i*1.2;chaperon(D,s,s+.1,-.3,-.2,()=>1457.08,1.0,B,BOIS)}for(const[h,e]of[[.95,.07],[.14,.06],[.72,.05]])chaperon(D,.05,D.L-.05,-.28,-.22,()=>1457.1+h,e,B,BOIS);
   fin(()=>{for(let s=.2;s<D.L-.1;s+=.135)chaperon(D,s,s+.07,-.21,-.185,()=>1457.16+rn()*.03,.66+rn()*.04,rn()>.5?'#6a4836':'#523629',BOIS)})}
 };

 // ---------------------------------------------------------------- entre l'hôtel et la crêperie
 const est=()=>{graine(1797);const M=repere([3084,-1440.6],[.94342,.33161]),O=outils(K,M),{b}=O,BE='#b7a998',R=1452.15;
  // garage : dalle débordante, mur et pilier, porte de bois brun, poteau
  b(.35,4.5,-3.2,1.35,1454.55,1455.0,CREPI,BE);b(.32,4.56,1.33,1.38,1454.96,1455.03,METAL,'#4b4540');for(const u of[.32,4.83])b(u,.05,-3.2,1.38,1454.96,1455.03,METAL,'#4b4540');pas(M,.35,4.5,-3.3,1.33,1455.03);
  b(.42,4.36,-3.1,1.3,1455.0,1455.035,CREPI,'#5c7a35');herbes(M,.5,4.7,-.3,1.2,()=>1455.03,260,.13,['#6d9a3a','#84ad48','#55803a']);neige(M,.4,4.4,-3.1,1.28,1455.04,.12);
  {const S=chemin(M,[[.62,-3.1],[.62,.9],[1.15,.9]]),y0=()=>1451.8,y1=()=>1454.56;lit(S,0,S.L,y0,y1,'#8f8674',[],.35);assises(S,0,S.L,y0,y1,10,['#8a7d6a','#9a8c76','#7a6e60','#a3937a'],{w:.36,e:.03})}
  b(3.3,1.5,.55,.9,1451.8,1454.56,CREPI,'#c2b7a6');b(4.55,.25,-3,.9,1451.8,1454.56,CREPI,'#b5aa9a');b(1.15,2.15,.3,.45,1454.25,1454.56,CREPI,'#a99d8c');b(3.12,.17,1.08,1.26,R-.2,1454.56,BOIS,'#4a2f26');b(1.1,2.2,-.3,1.25,R-.25,R+.01,CIMENT,'#8c867b');
  for(const s of[0,1]){O.ais(1.17+s*1.065,1.05,R,2.1,.42,'#4b332a',.13);for(const f of[.16,.84])b(1.2+s*1.065,.98,.42,.445,R+2.1*f-.06,R+2.1*f+.06,BOIS,'#3f2a22')}b(1.15,2.15,.36,.5,R+2.1,R+2.18,BOIS,'#3a261f');fin(()=>b(2.27,.03,.445,.5,R+.95,R+1.12,METAL,'#b9b4aa'));
  // verdure tombante sous la dalle, pot rouge au pied
  X.pots(M,1.1,2.1,1.1,1454.42,[.6,.24,[1.35,1.45,.4]]);X.pots(M,1.0,1.4,1.0,1454.2,[.55,.22,[.8,1.2,.4]]);tour(M,.95,1.5,R,[[.13,0],[.18,.3],[.2,.3],[.2,.37],[.16,.37],[0,.35]],CREPI,'#a3202a');for(let j=0;j<4;j++)X.pots(M,.85,.2,1.5,R+.55+j*.24,[.42,.23-j*.04,[.5,.85,.4]]);
  // sur le toit : grande vache blanche, veau pie, cactus et bacs vert vif
  {const h=M.V(3.05,0,-.35),C=repere([h[0],h[2]],[M.D[0]*-.8+M.o[0]*-.6,M.D[1]*-.8+M.o[1]*-.6]);vache(C,0,0,1455.04,.95,lin('#ebe9e4'));const v=M.V(1.75,0,-1.5),D=repere([v[0],v[2]],[-M.D[0],-M.D[1]]);vache(D,0,0,1455.04,.5,e=>Math.sin(e[0]*5+1)+Math.sin(e[1]*4+e[2]*3)>.35?[.02,.018,.018]:[.78,.77,.74]);cactus(M,1.0,-.2,1455.03,.85);
   const V='#7fbf1c',bac=(u,k,r,z)=>{tour(M,u,k,1455.03,[[r*.68,0],[r*.92,z*.72],[r,z*.72],[r,z],[r*.9,z],[r*.88,z*.9],[0,z*.9]],CREPI,V,20);neige(M,u-r*.6,r*1.2,k-r*.6,k+r*.6,1455.03+z,.05)};bac(4.32,.72,.36,.52);bac(.95,-1.9,.45,.42);for(let j=0;j<4;j++)X.pots(M,4.22,.2,.72,1455.6+j*.22,[.4,.22-j*.035,[.35,.55,.4]])}
  // arche de pierre au pied du talus
  {const A=chemin(M,[[4.8,1.2],[6.35,1.2]]),no=[{s:.78,w:.78,y:1452.35,h:1.2,r:.42,d:.6,c:'#6d6254'}],yb=()=>1451.8,yt=s=>1454.45-.35*Math.abs(s-.78);lit(A,0,A.L,yb,yt,'#9b9079',no,.75);moellons(A,0,A.L,yb,yt,.26,['#94897a','#a2937a','#82786c','#a58d64'],{no,e:.07,lc:.2});neige(M,4.85,1.45,.5,1.15,1454.3,.1);X.pots(M,5.35,.5,.95,1452.7,[.5,.2,[1.9,.25,.25]]);X.pots(M,5.3,.6,.9,1452.5,[.45,.22,[.7,1.05,.45]])}
  // talus de rocher et de fleurs grimpantes
  falaise(M,6.35,12.5,()=>1451.7,u=>1453.05+.18*Math.sin(u*2.3)+.35*Math.max(0,(u-10)/2.4),1.32,.5,['#85775f','#8f8370','#776a55','#94805c']);
  sol(M,6.3,12.6,-1.4,.75,(u,k)=>1453.2+(.75-k)*.95+Math.max(0,u-9)*.16,'#677238');
  for(let i=0;i<46;i++){const u=6.3+rn()*6.0,f=rn(),k=1.25-f*1.0+(rn()-.5)*.2,y=1452.9+f*2.4+rn()*.4,c=rn();X.pots(M,u,.5,k,y,[.75+.3*rn(),.42,c<.72?[.55+.3*rn(),.9+.25*rn(),.42]:c<.88?[2.1,.22,.2]:[2.0,.35,1.0]])}for(let i=0;i<14;i++)X.pots(M,11.0+rn()*1.6,.4,1.45+rn()*.2,1453.0+i*.19,[.5,.26,i%3?[.6,1,.42]:i%2?[2.1,.2,.2]:[2.0,.35,1.0]]);
  // grand mur de pierres dorées à deux niches, bord gauche incliné ; il passe sous le pan de béton
  const kf=[[12,1.72],[14,2],[20.1,2]],G=chemin(M,kf),hb=s=>li([[0,1454.8],[5.0,1454.8],[5.05,1454.62],[6.1,1454.3],[7.2,1454.05],[8.1,1453.98]],s),yt=s=>s<5.02?li([[0,1452.7],[1.35,1455.62],[3,1455.72],[5.02,1455.76]],s):hb(s),yb=s=>li([[0,1451.95],[8,1452.55]],s);
  {const no=[{s:3.72,w:.72,y:1454.42,h:.2,r:.34,d:.42},{s:1.78,w:.5,y:1453.42,h:.42,r:.25,d:.36}];lit(G,0,G.L,yb,yt,'#a3916f',no,.45);moellons(G,0,G.L,yb,yt,.205,ORS,{no,e:.042,g:.026,cl:['#938977','#a68e66'],lc:.17});roche(K,M,13.45,14.1,1.75,2.22,1453.18,1453.4,PIERRE,lin('#9a968e'),.05,.03);fin(()=>{for(const u of[15.5,15.75])ell(M,u,1.72,1454.5,.09,.08,.09,lin('#c9b48c'),0,8,6)});X.pots(M,16.5,.4,2.1,1454.45,[.45,.24,[.6,1,.42]])}
  X.choc(M,[[.3,1.3],[.3,-.3],[4.9,-.3],[4.9,1.3],[12.2,1.35],[14,2.05],[15.6,2.1],[16,2.45],[20,2.45],[20.05,1.7]],1451,1454.4);X.choc(M,[[12.4,-1.6],[14,-1.35],[17,-1.05],[19.5,-1.3]],1454.5,1458.9);
  // rocher naturel qui affleure sous le béton
  falaise(M,15.55,20.05,u=>1452.45+.05*(u-15),u=>Math.min(1454.5,1453.3+(u-15.5)*1.6)-.14*Math.max(0,u-17.4)+.13*Math.sin(u*4.1),2.42,.75,['#8c7c62','#988a72','#7d6d54','#a08558']);
  // pan de béton blanc cassé : traces de planches, dessus à redans, barbacanes, fissures
  {const D=[[16.98,17.86,1455.95],[17.86,19.7,1456.2],[19.7,20.05,1456.38]];for(const[a,z,t]of D){const n=Math.round((z-a)/.115);for(let j=0;j<n;j++){const u=a+(z-a)*j/n,w=(z-a)/n,e=2.03+rn()*.009,y=hb(u-12)-.12,y2=hb(u+w-12)-.12,k=sc(lin('#d5ccbf'),.93+.11*rn());Q(M.V(u,y,e),M.V(u+w+.001,y2,e),M.V(u+w+.001,t,e),M.V(u,t,e),CREPI,k)}b(a,z-a,1.72,2.03,t-.02,t,CREPI,'#c9c0b2');b(a,z-a,1.72,1.75,1454,t,CREPI,'#bdb4a6');neige(M,a,z-a,1.72,2.03,t,.08)}
   for(const[u,t,l]of[[16.98,1455.95,1454.4],[17.87,1456.2,1455.9],[19.71,1456.38,1456.15],[20.05,1456.38,1453.8]])Q(M.V(u,l,1.72),M.V(u,l,2.035),M.V(u,t,2.035),M.V(u,t,1.72),CREPI,lin('#bfb5a7'));
   fin(()=>{for(const[u,y]of[[17.42,1454.92],[19.45,1454.72]]){const N=10,p=i=>M.V(u+Math.cos(i/N*TAU)*.045,y+Math.sin(i/N*TAU)*.045,2.045);for(let i=0;i<N;i++)Q(M.V(u,y,2.045),p(i),p(i+1),M.V(u,y,2.045),CIMENT,[.012,.011,.01]);b(u-.02,.04,2.042,2.045,y-.4,y-.04,CIMENT,'#a89c8a')}for(const u of[18.55,19.15]){let x=u,y=1456.1;for(let i=0;i<11;i++){const q=x+(rn()-.5)*.1,z=y-.13;Q(M.V(x-.003,y,2.044),M.V(q-.003,z,2.044),M.V(q+.004,z,2.044),M.V(x+.004,y,2.044),CIMENT,lin('#8f8678'));x=q;y=z}}});
   // perche de bois appuyée devant
   tube([M.V(19.72,1452.75,2.55),M.V(19.78,1456.55,2.12)],.045,'#8a6a45',0,6)}
  // talus d'herbe entre les deux murs
  const up=[[12,-1.7],[14,-1.35],[17,-1.05],[19.5,-1.3]],hy=(u,k)=>{const f=li(kf,u)-.35,g=li(up,u),t=Math.min(1,Math.max(0,(f-k)/(f-g))),a=li([[12,1454.9],[13.4,1455.62],[17,1455.72],[17.9,1456.0],[20,1456.15]],u),z=li([[11,1456.2],[14,1456.7],[17,1457.15],[20,1457.35]],u);return a+(z-a)*t};
  sol(M,12.3,20.0,-1.3,1.66,hy,'#6d7a3c');herbes(M,12.6,19.9,-1.1,1.55,hy,620,.3,['#74883f','#8f9a4e','#5e7336','#a39a55']);herbes(M,13,19.8,-1.1,-.6,hy,60,.4,['#c98f2a','#74883f']);
  // mur haut arrondi, ses deux niches, son chaperon et sa palissade de planches inégales
  {const P=[[10.55,-5.4],[10.55,-3.2],[10.68,-2.7],[11.0,-2.3],[11.5,-1.97],[12.2,-1.68],[14,-1.35],[17,-1.05],[19.4,-1.3]],U=chemin(M,P),s0=2.2,y0=s=>li([[0,1455.4],[2.2,1455.8],[5.5,1456.5],[8.5,1456.95],[U.L,1457.2]],s),y1=s=>li([[0,1458.4],[2.2,1458.42],[U.L,1458.5]],s),no=[{s:4.75,w:.6,y:1457.35,h:.36,r:.3,d:.3,c:'#7a6b52'},{s:8.95,w:.42,y:1457.6,h:.38,r:.21,d:.28,c:'#6d6254'}];
   lit(U,0,U.L,y0,y1,'#a2947a',no,.4);moellons(U,0,U.L,y0,y1,.25,['#a08c66','#ab9163','#8f8676','#968a75','#a38558','#857d70'],{no,e:.055,g:.028,lc:.14});chaperon(U,0,U.L,-.42,.07,y1,.09,'#989389');
   const y=s=>y1(s)+.1,n=Math.round((U.L-.1)/.14);for(let j=0;j<n;j++){const s=.06+j*.14,w=.095+rn()*.02,h=1.12+.24*rn()+.06*Math.sin(j*.9),i=(rn()-.5)*.05,k=sc(lin('#4c372e'),.75+.5*rn()),z=y(s)+.02,V=(x,q,e)=>U.V(x+i*q,z+q,e);for(const e of[-.14,-.165])Q(V(s,0,e),V(s+w,0,e),V(s+w,h-.05,e),V(s,h-.05,e),BOIS,k),Q(V(s,h-.05,e),V(s+w,h-.05,e),V(s+w*.6,h,e),V(s+w*.4,h,e),BOIS,k);Q(V(s+w,0,-.165),V(s+w,0,-.14),V(s+w,h-.05,-.14),V(s+w,h-.05,-.165),BOIS,sc(k,.8));Q(V(s,0,-.165),V(s,0,-.14),V(s,h-.05,-.14),V(s,h-.05,-.165),BOIS,sc(k,.8))}
   for(const h of[.25,.9])chaperon(U,.05,U.L-.05,-.23,-.167,s=>y(s)+h,.08,'#45322a',BOIS);for(let s=.1;s<U.L;s+=1.9){chaperon(U,s,s+.1,-.33,-.23,s=>y(s)-.05,1.3,'#3e2c25',BOIS)}
   fin(()=>{for(const s of[2.6,5.4,8.0,10.3]){const c=U.V(s+.05,0,-.28),q=repere([c[0],c[2]],M.D);tour(q,0,0,y(s)+1.28,[[.03,0],[.03,.06],[.075,.08],[.085,.2],[.05,.27],[0,.29]],METAL,'#1d1b1a',10)}});{const c=U.V(6.05,0,-.3),q=repere([c[0],c[2]],M.D);tour(q,0,0,1457.6,[[.07,0],[.06,3.4],[0,3.42]],BOIS,'#57493d',10)}
   for(let s=.1;s<U.L-.5;s+=.8){const c=U.V(s+.4,0,-.17),d=U.V(s,0,0),e=U.V(s+.8,0,0),l=Math.hypot(e[0]-d[0],e[2]-d[2]);neige(repere([c[0],c[2]],[(e[0]-d[0])/l,(e[2]-d[2])/l]),-.4,.8,-.2,.2,y1(s)+.09,.08)}
   // retour de ciment à droite, vers la terrasse de la crêperie
   b(19.4,.32,-2.6,-1.18,1456.9,1458.62,CIMENT,'#99948b')}
  // soutènement gris du jardin, au fond du toit du garage
  {const S=chemin(M,[[4.55,-8.0],[4.55,-5.25],[10.6,-5.3]]),y0=()=>1454.8,y1=()=>1458.1;lit(S,0,S.L,y0,y1,'#8b877f',[],.4);assises(S,0,S.L,y0,y1,12,['#85817a','#918c83','#77736d'],{w:.36,e:.05});chaperon(S,0,S.L,-.42,.05,y1,.07,'#96918a');neige(M,4.7,5.8,-5.7,-5.3,1458.17,.08)}
 };

 return{
 // --- 1400, la maison grise : enduit de ciment brut, volets de bois clair ; porte avec elle les murs du boulevard ---
 grise(){graine(1400);const M=m(2),L=M.L,O=outils(K,M),{b}=O,haut=N=>u=>K.yR(...N.at(u,-.06))-.2,EN='#8f8d88',CL='#8f6242',X0=4.23,D=.16;
  const ho=[{u:7.3-X0,w:2.6,y:1457.15,h:2.05,d:.165,c:'#7d7b76'},{u:5.85-X0,w:1,y:1455.85,h:.95,d:D},{u:10.3-X0,w:.92,y:1455.85,h:.95,d:D}].filter(h=>h.u+h.w<L-.1);
  const mur=(P,l)=>{P.bo(-1,1452,l+2,14,EN);P.use(0,l,1454,1463,'#75736e','#a9a7a1',1.35);for(let i=0;i<l*5;i++)P.tache(rn()*l,1454.6+rn()*8,.4+rn()*1.1,.3+rn()*.8,i%3?'#7d7b77':'#a19d95',.22);P.coul(0,1455.4,l,.9,'#6a665e',.35);for(let i=0;i<4;i++)P.fend(rn()*l,1456+rn()*4,.9,-1.4+rn()*.6,.005,'#5a5752')};
  peau(M,{u0:0,u1:L,y0:1453.9,top:haut(M),ho,s:80,ret:EN,dessin:P=>{mur(P,L);for(const h of ho){P.coul(h.u-.1,h.y-.08,h.w+.2,.9,'#5f5c56',.4);P.bo(h.u-.07,h.y-.02,.07,h.h+.08,'#9d9a93',.7);P.bo(h.u+h.w,h.y-.02,.07,h.h+.08,'#9d9a93',.7);P.bo(h.u-.07,h.y+h.h,h.w+.14,.08,'#9d9a93',.7)}const S=P.bord([[L-.75,1454],[L+.1,1454],[L+.1,1457],[L-.35,1457.1],[L-.6,1455.9]],.05);P.poly(S,'#6c6a66',.75)}});
  // loggia : fond de bois rouge brun, quatre lisses et un montant
  {const h=ho[0],W='#5b2f25';b(h.u,h.w,-.165,-.15,h.y,h.y+h.h,BOIS,'#4a2920');for(let j=0;j<9;j++)b(h.u+.02,h.w-.04,-.15,-.135,h.y+.82+j*.135,h.y+.82+j*.135+.125,BOIS,O.va(W,.2));for(const u of[h.u,h.u+h.w/2-.04,h.u+h.w-.08])b(u,.08,-.1,-.02,h.y,h.y+(u===h.u+h.w/2-.04?.85:h.h),BOIS,'#6b3a2b');for(const y of[.12,.32,.52,.74])b(h.u+.02,h.w-.04,-.06,-.025,h.y+y,h.y+y+.1,BOIS,O.va('#7a4632',.15));O.appui(h.u-.12,h.w+.24,h.y,.13,'#b5b1a7',.1)}
  // fenêtres basses, volets ouverts à écharpe droite ; contrevents fermés de la porte
  for(const h of ho.slice(1)){O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.1,'#4c2f24',{sd:.3});O.appui(h.u-.1,h.w+.2,h.y,.09,'#b0aca2',.07);for(const s of[0,1])O.volet(s?h.u+h.w+.03:h.u-.57,.54,h.y-.02,h.h+.04,.05,CL,{pent:s?-1:1})}
  if(L>5){for(const s of[0,1])O.volet(8.0-X0+s*.53,.52,1455.12,1.62,.045,'#8f6242',{p:.1,pent:s?-1:1});b(7.95-X0,1.16,0,.02,1455.05,1455.12,CIMENT,'#8a867d')}
  // boîtier, parabole, descentes, gouttière
  b(L-.95,.15,0,.06,1456.92,1457.07,CREPI,'#e4e2dc');{const u=L-.45,y=1456.75;fin(()=>{const N=16,R=.3,p=(i,r,k)=>M.V(u+Math.cos(i/N*TAU)*r,y+Math.sin(i/N*TAU)*r*1.05,k);for(let i=0;i<N;i++)for(const[r,s,k,l]of[[.0,.5,.3,.31],[.5,1,.31,.36]])Q(p(i+1,R*r,k),p(i+1,R*s,l),p(i,R*s,l),p(i,R*r,k),METAL,lin('#c9c7c2'))});tube([M.V(u,y-.35,.0),M.V(u,y-.25,.2),M.V(u,y,.3)],.02,'#8d8b87');tube([M.V(u,y-.28,.3),M.V(u-.03,y-.1,.62)],.012,'#6f6d69',0,5)}
  {const g=u=>K.yR(...M.at(u,.45))-.11;tube([M.V(-.42,g(-.38),.6),M.V(L+.42,g(L+.38),.6)],.07,'#6f7376',1);tube([M.V(.12,g(.12)-.05,.55),M.V(.08,g(.12)-.5,.1),M.V(.08,1454.6,.09)],.045,'#8b8f92');fin(()=>{for(const y of[1455.4,1457,1458.6])b(0,.16,0,.14,y,y+.04,METAL,'#6d6f70');for(let u=.4;u<L;u+=1.6)b(u,.14,.0,.5,g(u)-.18,g(u)-.06,BOIS,O.va('#6a4635'))})}
  // cheminée claire, haute et mince, et sa mitre
  {const u=11.6-X0,k0=-1.4,k1=-.85,y=K.yR(...M.at(u+.28,k0))-.5;b(u,.55,k0,k1,Math.min(y,1460.2),1462.95,CREPI,'#b9b4a8');b(u-.04,.63,k0-.04,k1+.04,1462.95,1463.02,CIMENT,'#8c877d');for(const[a,k]of[[u,k0],[u+.45,k0],[u,k1-.1],[u+.45,k1-.1]])b(a,.1,k,k+.1,1463.02,1463.18,CIMENT,'#7d786f');b(u-.06,.67,k0-.06,k1+.06,1463.18,1463.25,METAL,'#4b4744');neige(M,u-.05,.65,k0-.05,k1+.05,1463.25,.08);b(u-.05,.65,k0-.05,k1+.05,Math.min(y,1460.2)+.3,K.yR(...M.at(u+.28,-.8))+.12,METAL,'#7d8184')}
  // pignon est : conduit en saillie, petite fenêtre haute, auvent de bois sur la terrasse
  {const N=m(1),l=N.L,P=outils(K,N),w=[{u:2.45,w:.5,y:1460.05,h:.72,d:D}];peau(N,{u0:0,u1:l,y0:1453.9,top:haut(N),ho:w,s:70,ret:EN,dessin:p=>mur(p,l)});P.vitre(2.47,.46,1460.07,.68,-.13,.4);for(const u of[2.45,2.91])P.b(u,.04,-.13,-.09,1460.05,1460.77,BOIS,'#5a3a2c');P.appui(2.37,.66,1460.05,.07,'#aaa69c',.06);
   P.b(.55,.78,0,.14,1454.4,K.yR(...N.at(.94,-.06))-.2,CREPI,'#96938d');tube([N.V(.3,1459.4,.12),N.V(.3,1458.9,.14),N.V(.32,1457.15,.12)],.045,'#d9d7d0');
   const y=s=>1459.25-.4*s,A=2.5,B=6.2,V='#8a4f2c';P.b(A,B-A,0,1.55,1459.1,1459.18,METAL,'#777b7d');for(let u=A+.1;u<B;u+=.6)P.b(u,.09,0,1.5,1458.98,1459.1,BOIS,P.va(V));P.b(A,B-A,1.4,1.52,1458.86,1459.0,BOIS,V);for(const u of[A+.05,B-.17])P.b(u,.12,1.4,1.52,1457.0,1458.88,BOIS,P.va(V));for(const u of[A+.05,B-.17])tube([N.V(u+.06,1458.3,.0),N.V(u+.06,1458.95,.9)],.045,V,0,6);neige(N,A,B-A,.05,1.5,1459.18,.12);
   P.b(3.3,.95,.0,.05,1457.08,1459.0,BOIS,'#6b412c');P.vitre(3.42,.71,1457.9,.95,.055,.3);pas(N,2.2,4.2,0,2,1457.1)}
  ouest();est();poteaux()}}};
