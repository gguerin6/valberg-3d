// Bas de l'avenue du Comté de Beuil : 2303, 2306, 2305, 1397, 822, 321, avec leurs murs et leurs abords.
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes. Appelé par placebeuil.js (mb=f… dans le relevé).
// Partout : u depuis la gauche vu du dehors, y altitude, k avancée vers le dehors. Côté 0 : façade sud, 1 : gauche, 2 : arrière, 3 : droite.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const PT=9,TAU=Math.PI*2,li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const R={},H=0,dessine=(g,Y)=>{}; // aucune enseigne dans ce secteur
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex;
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
 // repère libre de A vers B (vu du dehors, de gauche à droite)
 const rep=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]);return{...repere(A,[(B[0]-A[0])/L,(B[1]-A[1])/L]),L}},sol_=(M,u,k)=>K.hAt(...M.at(u,k)),loin=f=>{K.dtx(2);f();K.dtx(0)};
 const haut=(M,e=.2)=>u=>K.yR(...M.at(u,-.06))-e,yr=(M,u,k)=>K.yR(...M.at(u,k))-.19;
 // pièce de bois penchée dans le plan k,y (jambe de force, chevron) : p = [[k,y],…]
 const incl=(M,u,w,p,e,c,l=BOIS)=>{const kc=lin(c);for(let i=1;i<p.length;i++){const A=p[i-1],B=p[i],n=Math.hypot(B[0]-A[0],B[1]-A[1]),x=-(B[1]-A[1])/n*e/2,y=(B[0]-A[0])/n*e/2,V=(v,q,s)=>M.V(v,q[1]+s*y,q[0]+s*x);for(const s of[-1,1])Q(V(u,A,s),V(u+w,A,s),V(u+w,B,s),V(u,B,s),l,sc(kc,s<0?.78:1));for(const v of[u,u+w])Q(V(v,A,-1),V(v,A,1),V(v,B,1),V(v,B,-1),l,sc(kc,.9))}};
 // dessous d'avant-toit : planches, chevrons et gouttière demi-ronde
 const avant=(M,u0,u1,D,c,o={})=>{const n=Math.max(2,Math.round(D/.15)),v=O=>sc(lin(c),.85+.3*rn());for(let j=0;j<n;j++){const a=.01+(D-.02)*j/n,z=.01+(D-.02)*(j+1)/n-.006,k=v();Q(M.V(u0,yr(M,u0+.05,a),a),M.V(u1,yr(M,u1-.05,a),a),M.V(u1,yr(M,u1-.05,z),z),M.V(u0,yr(M,u0+.05,z),z),BOIS,k)}
  const p=o.p??.7,m=Math.round((u1-u0)/p),h=o.h??.11;if(o.p!==0)for(let i=0;i<=m;i++){const u=Math.min(u1-.1,u0+(u1-u0)*i/m),x=Math.min(u1-.1,Math.max(u0+.1,u));incl(M,u,o.w??.08,[[.0,yr(M,x,0)-h/2],[D-.05,yr(M,x,D-.05)-h/2]],h,o.cc??c)}
  if(o.g!==0){const u=(u0+u1)/2,y=yr(M,u,D-.03)+.02;tube([M.V(u0,yr(M,u0+.1,D-.03)+.02,D+.05),M.V(u,y,D+.05),M.V(u1,yr(M,u1-.1,D-.03)+.02,D+.05)],.07,o.g??'#8d9294',1,7)}};
 // baies : trous de la peau puis menuiseries ; t : f fenêtre, c volets fermés posés sur le mur, p porte pleine, v vide ; vo : volets ouverts
 const trous=B=>B.filter(e=>e.t!=='c').map(e=>({u:e.u,w:e.w,y:e.y,h:e.h,d:e.d??.165,c:e.tab,fond:e.t==='v'?e.fond??'#141210':undefined}));
 const volz=(M,O,u,w,y,h,k,c,s=1)=>{O.volet(u,w,y,h,k,c,{pent:0});const kc=O.va(c,.1),a=y+h*.19,b=y+h*.79,e=.09,x0=s>0?u+.03:u+w-.03,x1=s>0?u+w-.03:u+.03;const p=[M.V(x0,a,k+.021),M.V(x0+(x1-x0)*.12,a,k+.021),M.V(x1,b,k+.021),M.V(x1-(x1-x0)*.12,b,k+.021)];s>0?Q(p[0],p[1],p[2],p[3],BOIS,kc):Q(p[1],p[0],p[3],p[2],BOIS,kc)};
 const baies=(M,O,B)=>{for(const e of B){const{u,w,y,h}=e,c=e.c??'#6b4a35',V=(a,b,k,s)=>e.lam?O.lames(a,b,y+.02,h-.02,k,e.vc,{g:s<0}):e.z?volz(M,O,a,b,y,h,k,e.vc,s):O.volet(a,b,y,h,k,e.vc,{pent:s});
   if(e.t==='f'||!e.t)O.fen(u+.02,w-.04,y+.02,h-.04,-.09,c,{v:e.v??(w<.62?1:2),pb:e.pb,sd:e.sd??.15+.6*rn()});
   if(e.t==='p'){O.ais(u+.02,w-.04,y+.02,h-.04,-.08,c,e.p??.13);for(const f of e.pl??[])O.b(u+f[0]*w,f[2]*w,-.08,-.055,y+f[1]*h,y+(f[1]+f[3])*h,BOIS,O.va(c,.2));O.b(u+w*.5-.006,.012,-.08,-.072,y+.02,y+h-.03,BOIS,'#1f1712')}
   if(e.t==='c'){const n=e.n??2;for(let i=0;i<n;i++)V(u+w*i/n+.004,w/n-.008,.045,i?-1:1);O.b(u-.05,w+.1,.0,.012,y-.02,y+h+.02,CREPI,'#2b231d')}
   if(e.vo){const z=e.vw??w/2;if(e.vo!==2)V(u-z-.04,z,.055,-1);if(e.vo!==3)V(u+w+.04,z,.055,1)}
   if(e.enc){const g=e.enc,k=.03;for(const x of[u-.11,u+w])O.b(x,.11,.002,k,y,y+h+.11,CREPI,g);O.b(u,w,.002,k,y+h,y+h+.11,CREPI,g)}
   if(e.li)O.b(u-.2,w+.4,-.02,.035,y+h,y+h+.17,BOIS,O.va(e.li,.15));if(e.ap)O.appui(u-.07,w+.14,y,.08,e.ap)}};
 // barreau plat, visible des deux côtés
 const bar=(M,u,w,y0,y1,k,c)=>{const q=H(c),e=.007;K.quad(M.V(u+w,y0,k+e),M.V(u,y0,k+e),M.V(u,y1,k+e),M.V(u+w,y1,k+e),PT,q);K.quad(M.V(u,y0,k-e),M.V(u+w,y0,k-e),M.V(u+w,y1,k-e),M.V(u,y1,k-e),PT,q)};
 // garde-corps de fer : lisses, barreaux et volutes
 const fer=(M,u0,u1,k,y,h,c,o={})=>{const b=(u,w,a,z)=>M.b(u,w,k-.012,k+.012,a,z,PT,c),y0=o.y0??.08;M.b(u0,u1-u0,k-.022,k+.022,y+h-.03,y+h,PT,c);b(u0,u1-u0,y+y0,y+y0+.022);const n=Math.max(1,Math.round((u1-u0)/(o.pp??1.9)));for(let i=0;i<=n;i++)b(u0+(u1-u0-.03)*i/n,.03,y,y+h);if(o.fr)b(u0,u1-u0,y+h-.2,y+h-.182);
  fin(()=>{const s=o.p??.125,N=Math.floor((u1-u0)/s);for(let j=1;j<N;j++)bar(M,u0+(u1-u0)*j/N-.008,.016,y+y0,y+h-(o.fr?.19:.02),k,c);if(o.vo){const q=o.vo,Z=Math.round((u1-u0)/q);for(let j=0;j<Z;j++){const u=u0+(u1-u0)*(j+.5)/Z;for(const s of[-1,1]){X.vol(M,u+s*.03,y+h*.52,.105,k+.01,s,H(c));if(j%2)X.vol(M,u+s*.03,y+h*.25,.08,k+.01,s,H(c))}}}});
  X.choc(M,[[u0,k],[u1,k]],y-.3,y+h)};
 // garde-corps de bois à barreaux droits
 const lisse=(M,O,u0,u1,k,y,h,c,o={})=>{const b=(u,w,a,z,e=.03,f=.03)=>O.b(u,w,k-e,k+f,a,z,BOIS,O.va(c,.18)),L=u1-u0;b(u0,L,y+h-.05,y+h,.05,.05);b(u0,L,y+.09,y+.16,.025,.025);const n=Math.max(1,Math.round(L/(o.pp??2.2)));for(let i=0;i<=n;i++)b(u0+(L-.1)*i/n,.1,y-.02,y+h+.02,.05,.05);const s=o.p??.15,N=Math.round(L/s);fin(()=>{for(let j=1;j<N;j++)b(u0+L*j/N-.022,.044,y+.16,y+h-.05,.014,.014)});loin(()=>M.b(u0,L,k-.01,k+.01,y+.3,y+h-.2,PT,c));neige(M,u0,L,k-.05,k+.05,y+h,.05);X.choc(M,[[u0,k],[u1,k]],y-.3,y+h)};
 // plancher de balcon et ses consoles
 const planch=(M,O,u0,u1,D,y,c,o={})=>{const n=Math.round(D/.16),L=u1-u0;for(let j=0;j<n;j++)O.b(u0,L,D*j/n+.003,D*(j+1)/n-.003,y-.05,y,BOIS,O.va(c,.25));O.b(u0,L,D-.05,D+.015,y-.17,y-.0,BOIS,O.va(o.cr??c,.1));for(let i=0,q=Math.max(2,Math.round(L/(o.pp??2.3)));i<=q;i++){const u=u0+.1+(L-.36)*i/q;O.b(u,.15,-.02,D-.05,y-.2,y-.05,BOIS,O.va(o.cc??c,.15));if(o.j)incl(M,u+.03,.09,[[.02,y-.95],[D*.72,y-.2]],.09,o.cc??c)}neige(M,u0+.02,L-.04,.02,D-.07,y,.08);for(let u=u0;u<u1-.05;u+=1.6)pas(M,u,Math.min(1.6,u1-u),0,D,y)};
 // maçonnerie de moellons peinte dans la peau
 const pierres=(P,L,y0,y1,co,j='#8a7f6e',t=.3)=>{P.bo(-1,y0-1,L+2,y1-y0+2,j);P.grain([[-1,y0-1],[L+1,y0-1],[L+1,y1+1],[-1,y1+1]],.55);let r=0;for(let y=y0;y<y1;r++){const h=t*(.45+.5*rn());for(let u=-rn()*t;u<L;){const w=t*(.6+1.3*rn()),g=.018+.012*rn(),a=u+g,b=u+w-g,c=y+g*.7,d=y+h-g*.7,q=()=>(rn()-.5)*.05,p=[[a+q(),c+q()*.6],[(a+b)/2,c+q()*.4],[b+q(),c+q()*.6],[b+q()*.5,(c+d)/2],[b+q(),d+q()*.6],[(a+b)/2,d+q()*.4],[a+q(),d+q()*.6]],k=co[rn()*co.length|0];
    P.poly(p.map(v=>[v[0]+.008,v[1]-.014]),'#3a3129',.6);P.poly(p,k);P.grain(p,.75);P.trait([p[6],p[5],p[4]],.014,'#d8cbb2',.3);P.tache((a+b)/2,(c+d)/2,w*.4,h*.4,rn()<.5?'#5a5046':'#c6b99f',.22);u+=w}y+=h}P.use(0,L,y0,y1,'#5b5145','#b9ac94',.35)};
 // chaîne d'angle : gros blocs taillés, alternés
 const angle=(M,u,s,y0,y1,c,o={})=>{let j=0;for(let y=y0;y<y1-.1;j++){const h=Math.min(y1-y,(o.h??.34)*(.8+.4*rn())),w=j%2?(o.a??.62):(o.b??.38),e=.018+.02*rn();M.b(s>0?u:u-w,w,-.02,e,y+.008,y+h-.008,PT,sc(H(c),.8+.35*rn()));y+=h}};
 const tuyau=(M,p,c='#8d9294',r=.045)=>tube(p.map(([u,y,k])=>M.V(u,y,k)),r,c,0,8);
 const parab=(M,u,y,k,r,c)=>{const n=12,o=M.V(u,y,k),q=(i,f)=>M.V(u+Math.cos(i/n*TAU)*r*f,y+.1*f+Math.sin(i/n*TAU)*r*f,k+.05+.09*f);fin(()=>{for(let i=0;i<n;i++){Q(q(i+1,.5),q(i,.5),q(i,1),q(i+1,1),METAL,lin(c));Q(o,q(i,.5),q(i+1,.5),q(i+1,.5),METAL,sc(lin(c),.9));Q(q(i,1),q(i,.5),q(i+1,.5),q(i+1,1),METAL,sc(lin(c),.7))}tube([o,M.V(u,y-.1,k-.2)],.018,'#77797a',0,5);tube([M.V(u,y-r*.8,k+.1),M.V(u,y-.05,k+.45)],.01,'#77797a',0,5)})};
 const lampe=(M,u,y)=>fin(()=>{M.b(u-.02,.04,0,.12,y+.24,y+.27,PT,'#1f1f20');M.b(u-.06,.12,.06,.18,y,y+.2,PT,'#d9cfae');for(const x of[u-.065,u+.05])for(const k of[.055,.17])M.b(x,.015,k,k+.015,y-.02,y+.22,PT,'#1f1f20');M.b(u-.08,.16,.04,.2,y+.2,y+.24,PT,'#1f1f20')});
 const poteau=(x,z,h,c='#6d5c4b')=>{const y=K.hAt(x,z);tube([[x,y-.3,z],[x+.03,y+h/2,z],[x+.05,y+h,z]],.12,c,0,8);return y};
 const mur=(M,p,yb,yt,cs,o={})=>{const W=chemin(M,p);lit(W,0,W.L,yb,yt,o.j??'#8f8573',[],o.ep??.4);moellons(W,0,W.L,yb,yt,o.t??.34,cs,{e:o.e??.05,g:o.g??.03});if(o.ch)chaperon(W,0,W.L,-(o.ep??.4)-.03,.05,yt,.07,o.ch);X.choc(M,p,Math.min(yb(0),yb(W.L)),Math.max(yt(0),yt(W.L)));return W};
 const PI=['#8b8172','#9a8d78','#77706a','#a3967e','#6f6b68','#a08a68'],PS=['#7c7166','#8e7c6a','#6b625c','#9a8a76','#85695a'];
 const tour=(M,u,k,y,P,l,c,n=14)=>{const q=typeof c==='string'?lin(c):c,p=(i,j)=>{const a=j/n*TAU;return M.V(u+Math.cos(a)*P[i][0],y+P[i][1],k+Math.sin(a)*P[i][0])};for(let i=1;i<P.length;i++)for(let j=0;j<n;j++)Q(p(i-1,j+1),p(i-1,j),p(i,j),p(i,j+1),l,q)};
 return{
 // ---------------------------------------------------------------- 2306 : enduit rosé, volets sarcelle, balcon de bois
 f2306(){graine(2306);const EN='#cdc2b9',TE='#3f8f86',BO='#8f6240';
  {const M=m(0),L=M.L,O=outils(K,M),{b}=O,D=1.32,S=1455.45,zv={z:1,vo:1,vc:TE};
   const B=[{u:.95,w:.74,y:1459.5,h:.82,...zv,vw:.42,c:BO,ap:'#cfc7bb'},{u:4.18,w:1.0,y:1458.72,h:1.75,...zv,vw:.52,c:BO},{u:1.07,w:.7,y:1456.6,h:1.0,vo:1,vw:.43,z:1,vc:TE,c:'#e6e4de',ap:'#cfc7bb'},{u:2.77,w:.76,y:S+.05,h:1.9,t:'p',c:'#dcdad4',p:.25,pl:[[.15,.1,.7,.3],[.15,.5,.7,.4]]},{u:4.3,w:.82,y:1456.6,h:1.05,...zv,vw:.5,c:'#e6e4de',ap:'#cfc7bb'},{u:2.84,w:1.7,y:1453.5,h:2.0,t:'p',c:'#4a3529',p:.14,v:2},{u:1.77,w:.27,y:1453.3,h:1.8,t:'v'}];
   peau(M,{u0:0,u1:L,y0:1451.2,top:haut(M),ho:trous(B),s:64,ret:EN,dessin:P=>{P.bo(-1,1450,L+2,14,EN);P.use(0,L,1452,1462,'#a5968a','#e4dcd4',.7);for(let i=0;i<5;i++)P.tache(rn()*L,1453.6,1,.5,'#8d8073',.35);const o=P.bord([[1.9,1457.6],[4.0,1457.7],[3.9,1458.2],[2.2,1458.3]],.06);P.poly(o,'#b9ab9f',.6);for(let i=0;i<9;i++)P.coul(rn()*L,1458.5,.08+rn()*.2,.5+rn(),'#8d7c70',.2)}});baies(M,O,B);
   // petits jours vitrés et pentures du garage
   for(const[u,w]of[[3.0,.3],[3.75,.45]])O.vitre(u,w,1454.75,.4,-.072,.1);for(const y of[1453.8,1455.15])for(const u of[2.84,3.7])b(u,.8,-.075,-.055,y,y+.05,METAL,'#2a2320');
   // avancée des toilettes, sur la dalle de béton
   const u0=5.72,u1=L-.02;b(u0,u1-u0,-.02,D-.03,S,1458.22,CREPI,EN);b(u0-.1,u1-u0+.12,0,D+.07,1458.22,1458.34,CIMENT,'#a29b8f');neige(M,u0-.08,u1-u0+.08,.05,D+.04,1458.34,.1);
   b(6.42,.34,D-.035,D-.02,1457.08,1457.5,CREPI,'#b5a99f');O.vitre(6.45,.28,1457.12,.34,D-.015,.4);for(const[p,w,q,h]of[[6.42,.34,1457.08,.05],[6.42,.34,1457.45,.05],[6.42,.05,1457.08,.42],[6.71,.05,1457.08,.42]])b(p,w,D-.02,D,q,q+h,BOIS,TE);b(u0-.045,.04,.5,1.05,1455.75,1457.35,BOIS,O.va(TE,.2));
   // dalle, garde-corps de fer doublé de canisse
   b(1.75,L-1.77,-.02,D,S-.22,S,CIMENT,'#a59c90');for(const u of[2.6,5.4])b(u,.14,0,D-.1,S-.4,S-.22,BOIS,'#5a4133');for(let u=1.8;u<5.6;u+=1.3)pas(M,u,1.3,0,D,S);neige(M,1.8,3.85,.05,D-.1,S,.08);fer(M,1.8,u0,D-.05,S,1.12,'#2f2b29',{p:.14});
   const can=(A,a,z,y,k)=>fin(()=>{for(let u=a;u<z;u+=.05)A.b(u,.04,k-.012,k,y+.08,y+.68+.06*rn(),PT,sc(H('#8d8271'),.75+.5*rn()))});can(M,1.85,u0,S,D-.08);
   tuyau(M,[[6.55,S-.2,.12],[6.55,1453.3,.1]],'#9a958d',.07);
   // balcon de bois et ses deux grosses consoles
   {const a=2.57,z=6.85,y=1458.72;planch(M,O,a,z,1.2,y,'#a1683c',{cc:'#7d4d2c',cr:'#7d4d2c',pp:4});lisse(M,O,a,z,1.15,y,1.02,'#a87c55',{p:.15,pp:2.1});for(const u of[a+.05,z-.05]){const T=rep(M.at(u,0),M.at(u,1.15));lisse(T,outils(K,T),0,1.12,0,y,1.02,'#a87c55',{pp:3})}for(const u of[3.0,5.0])incl(M,u,.18,[[.02,y-.95],[.75,y-.2]],.16,'#7d4d2c')}
   avant(M,-.5,L,.74,'#b06f3e',{cc:'#96582e',p:.62,w:.1,h:.15});tuyau(M,[[.06,yr(M,.1,.7),.75],[.06,yr(M,.1,0)-.4,.1],[.06,1456,.08]],'#8d9294',.045);
   // terrasse du jardin : soutènement, garde-corps et canisse
   {const G=rep([2973.6,-1479.15],[2980.62,-1479.55]),y=1455.5;mur(G,[[0,0],[G.L,0]],s=>sol_(G,s,.4)-.3,()=>y-.02,PS,{t:.32});K.quad(G.V(0,y,0),G.V(G.L,y,0),G.V(G.L,y,-1.1),G.V(0,y,-1.1),11,H('#8d8371'));fer(G,.05,G.L,-.06,y,1.05,'#2f2b29',{p:.14});can(G,.05,G.L,y,-.09);const E_=rep([2980.62,-1479.55],[2980.72,-1481.0]);b(1.3,.5,.02,D,1453.2,S-.02,CREPI,'#b9aca1');fer(E_,0,.12,-.04,y,1.05,'#2f2b29');
    for(const[u,c]of[[1.7,'#dfe3da'],[3.1,'#6cba63']]){const p=G.at(u,-1.3);X.para.push([p[0],p[1],y,y+1.15,.24,c,1.4])}}
  }
  {const M=m(1),L=M.L,O=outils(K,M);peau(M,{u0:0,u1:L,y0:1454.5,top:haut(M),ho:[],s:44,ret:EN,dessin:P=>{P.bo(-1,1450,L+2,16,EN);P.use(0,L,1454,1464,'#a5968a','#e4dcd4',.7)}});avant(M,-.4,L+.7,.52,'#b06f3e',{p:0,g:0})}
  // balcon brun devant l'appentis de gauche
  {const F=rep([2976.45,-1482.24],[2979.05,-1482.19]),O=outils(K,F),y=1458.1;planch(F,O,0,2.55,1.4,y,'#7d5338',{cc:'#5d3c29',pp:2.3});const T={...F,at:(u,k=0)=>F.at(u,k),V:F.V};lisse(T,O,0,2.55,1.36,y,1.05,'#8a6244',{pp:2.4});const G=rep(F.at(0,0),F.at(0,1.36));lisse(G,outils(K,G),0,1.33,0,y,1.05,'#8a6244',{pp:3})}
  // mur de pierres sèches et talus au bord de l'avenue
  {const A=[2966.6,-1477.35],G=rep(A,[2981.7,-1477.0]),t=u=>li([[0,1452.7],[4,1452.75],[8,1453.3],[12,1453.3],[15,1452.85]],u);mur(G,[[0,0],[G.L-.5,0],[G.L,-.5],[G.L+.1,-1.9]],u=>1451.35+li([[0,.35],[6,.1],[15,.85],[18,1.6]],u)-.4,t,PS,{t:.36,e:.07});herbes(G,.3,G.L-.6,-1.5,-.12,u=>Math.max(t(u)-.05,0),240,.3,['#7d8a4a','#8f9553','#6b7a3c']);X.pots(G,1,13,-.35,1453.1,[.5,.34,[.75,.85,.62]])}
 },
 // ---------------------------------------------------------------- 2305 : crépi blanc, volets de planches brunes
 f2305(){graine(2305);const EN='#e3e1db',BR='#6e452d';
  {const M=m(0),L=M.L,O=outils(K,M),{b}=O,V={t:'c',vc:BR,ap:'#d9d6ce'},B=[{u:.9,w:1.15,y:1459.35,h:1.1,...V},{u:3.0,w:1.0,y:1459.0,h:1.1,...V},{u:.95,w:1.1,y:1456.85,h:1.05,...V},{u:3.15,w:.95,y:1456.65,h:1.1,...V},{u:.85,w:.65,y:1454.4,h:.7,...V,ap:0,n:1},{u:1.98,w:1.62,y:sol_(M,2.8,.2)+.06,h:2.28,t:'p',c:'#8a5a37',p:.15}];
   peau(M,{u0:0,u1:L,y0:1451.2,top:haut(M),ho:trous(B),s:64,ret:EN,dessin:P=>{P.bo(-1,1450,L+2,14,EN);P.use(0,L,1452,1462,'#bdb7ab','#f2f0ea',.6);for(let i=0;i<8;i++)P.tache(rn()*L,1453.1,1.1,.45,'#a69c8c',.35);for(let i=0;i<8;i++)P.coul(rn()*L,1459.5,.06+rn()*.15,.4+rn(),'#a9a090',.16)}});baies(M,O,B);
   const yp=B[5].y;b(1.85,1.88,-.08,.07,yp+2.28,yp+2.42,BOIS,'#3a2a22');b(3.0,.32,-.075,-.05,yp+1.15,yp+1.75,BOIS,'#3a2a22');O.vitre(3.04,.24,yp+1.2,.5,-.045,.1);for(let i=1;i<3;i++)b(3.04+i*.08-.006,.012,-.045,-.03,yp+1.2,yp+1.7,METAL,'#1f1f20');for(const y of[.35,1.9])for(const u of[2.0,2.95])b(u,.6,-.078,-.06,yp+y,yp+y+.05,METAL,'#2a2320');b(2.75,.05,-.08,-.02,yp+1.0,yp+1.05,METAL,'#8d8a80');
   lampe(M,2.75,yp+2.55);b(1.35,.42,0,.16,1454.55,1454.88,METAL,'#d8cda9');b(1.33,.46,0,.18,1454.88,1454.91,METAL,'#c9bd98');b(6.65,L-6.65,0,.05,1451.4,1459.9,CREPI,EN);
   for(const u of[.3,2.35,4.4])b(u,.04,0,.05,1457.05,1457.12,METAL,'#4a4a48');avant(M,0,7.4,.74,'#5a4033',{cc:'#4a352a',p:.75,g:'#7d7f80'});avant(M,7.42,L+.3,.74,'#5a4033',{p:0,g:'#6d3f35'});tuyau(M,[[.12,yr(M,.2,.7),.76],[.12,yr(M,.2,0)-.5,.1],[.12,1453.4,.08]],'#a5a29b',.045);
   // large escalier de béton et son muret, à l'est
   {const S=rep([2997.15,-1477.6],[2998.75,-1477.6]),oS=outils(K,S),y0=K.hAt(2997.9,-1477.2),n=8,h=(1455.15-y0)/n,g=.34;for(let i=0;i<n;i++){const y=y0+h*(i+1);roche(K,S,0,S.L,-g*(i+1)-.03,-g*i,y-h-.14,y,CIMENT,sc(lin('#a39c90'),.9+.2*rn()),.02,.012);neige(S,.04,S.L-.08,-g*(i+1),-g*i-.02,y,.05);pas(S,0,S.L,-g*(i+1),-g*i,y)}
    const W=rep([2998.8,-1477.5],[2998.8,-1480.5]);W.b(0,W.L,-.22,0,y0-.4,y0+.6,PT,'#b3a493',y0-.4,1455.95);W.b(-.05,W.L+.05,-.25,.03,y0+.6,y0+.68,PT,'#a39a8c',1455.95,1456.03);X.choc(W,[[0,-.1],[W.L,-.1]],y0-.3,1456)}
   X.pots(M,7.3,3.0,.55,sol_(M,8.5,.6)-.1,[1.35,.62,[.55,.85,.36]]);X.pots(M,7.4,2.8,.85,sol_(M,8.5,.8)+.55,[.6,.34,[1.5,1.35,1.3]]);
   // mur de soutènement de l'avenue, rosiers au-dessus, poteau à lampe
   {const G=rep([2999.05,-1477.35],[3017.5,-1476.35]),t=u=>li([[0,1454.5],[1.5,1455.3],[5,1456.0],[10,1456.65],[18.5,1457.05]],u);mur(G,[[0,0],[6,.08],[12,.02],[G.L,0]],u=>sol_(G,u,.35)-.4,t,PI,{t:.36,e:.06});X.pots(G,4.6,3.2,-.2,1456.0,[.75,.5,[1.6,.45,.95]]);X.pots(G,.5,3.6,-.25,1455.3,[.6,.4,[.6,.85,.4]]);X.pots(G,9,6,-.3,1456.6,[.45,.35,[.6,.8,.4]])}
   {const x=3004.7,z=-1477.75,y=K.hAt(x,-1476.6);poteau(x,z,8.6,'#8d8a84');tube([[x,y+7.6,z],[x+.5,y+8.0,z+.6],[x+.9,y+8.05,z+1.1]],.03,'#a4a7a8',0,6);tube([[x+.85,y+8.05,z+1.05],[x+1.2,y+8.05,z+1.5]],.075,'#c3c5c4',1,8)}}
  {const M=m(3),L=M.L;peau(M,{u0:0,u1:L,y0:1453,top:haut(M),ho:[],s:44,ret:EN,dessin:P=>{P.bo(-1,1450,L+2,14,EN);P.use(0,L,1453,1461,'#bdb7ab','#f2f0ea',.6)}})}
  {const M=m(0);parab(M,6.9,1461.4,.0,.36,'#cfd0ce')}
 },
 // ---------------------------------------------------------------- 2303 : maison de pierre, balcons sur la rue du bas
 f2303(){graine(2303);const NO='#1f1d1d',VI='#4f2a2a',FO='#2f2422',PC=['#857d6c','#90856f','#757067','#9a8f79','#6d6962','#87795f','#66635e'],ch='#aaa396';
  const mc=(M,y0,o)=>peau(M,{u0:0,u1:M.L,y0,top:haut(M),s:o.s??56,ret:'#8a7d68',ho:trous(o.B??[]),dessin:P=>pierres(P,M.L,y0,1461,PC,'#85796a',o.t??.38)});
  {const M=m(0),L=M.L,O=outils(K,M),{b}=O,B=[],LI='#5d4636';for(const c of[3.25,6.25,9.35])B.push({u:c-.5,w:1.0,y:1453.17,h:2.05,vo:1,vw:.5,lam:1,vc:FO,c:'#dcd9d0',enc:'#d9d5ca',pb:[.45]});
   B.push({u:2.5,w:1.1,y:1450.9,h:1.7,t:'c',lam:1,vc:VI,li:LI,ap:'#9a9080'},{u:5.75,w:.65,y:1450.9,h:1.55,vo:1,vw:.55,lam:1,vc:VI,c:'#dcd9d0',li:LI,v:1,ap:'#9a9080'},{u:8.85,w:.95,y:1450.2,h:2.3,t:'c',lam:1,vc:VI,li:LI},{u:11.05,w:.75,y:1450.12,h:2.3,t:'v',li:LI},{u:5.5,w:1.65,y:sol_(M,6.3,.4)+.05,h:1.95,t:'p',c:'#6b4330',p:.15,li:LI},{u:8.6,w:1.0,y:1447.75,h:1.45,vo:1,vw:.7,vc:'#63312c',c:'#4a3a32',ap:'#9a9080'});
   mc(M,1445.6,{B,s:62});baies(M,O,B);angle(M,0,1,1446.4,1455,ch);angle(M,L,-1,1446.4,1455,ch);
   // porte brune ouverte contre le mur
   for(let j=0;j<5;j++)b(11.83,.035,.02+j*.15,.165+j*.15,1450.14,1452.35,BOIS,O.va('#6b4530',.25));
   planch(M,O,.05,12.05,1.12,1453.12,'#4a3a30',{cc:'#33271f',cr:'#33271f',pp:2.4,j:1});fer(M,.08,12.02,1.08,1453.12,1.0,NO,{vo:.42,fr:1,p:.21});for(const u of[.08,12.0])fin(()=>{M.b(u,.025,0,1.08,1454.09,1454.12,PT,NO);for(let k=.12;k<1.05;k+=.14)M.b(u,.012,k,k+.012,1453.12,1454.1,PT,NO)});for(const u of[1.7,5.1,8.3])tuyau(M,[[u,1453.1,1.02],[u,yr(M,u,.8)-.02,.8]],'#8f8c86',.02);
   const y=1450.1;planch(M,O,7.15,11.45,1.0,y,'#6b4636',{cc:'#4a3026',pp:2.0});lisse(M,O,7.15,11.45,.96,y,.95,'#744636',{p:.17,pp:4.4});for(const u of[7.2,11.4]){const T=rep(M.at(u,0),M.at(u,.96));lisse(T,outils(K,T),0,.92,0,y,.95,'#744636',{pp:3})}
   parab(M,5.0,1450.35,.25,.42,'#b8694a');avant(M,-.12,L+.12,.88,'#4a3a30',{cc:'#3a2c24',p:.8,g:'#8d9294'});
   // arbustes grimpants
   for(const[u,k,v,h,r]of[[.9,.7,0,1.7,.85],[2.2,.75,.3,1.9,.9],[3.8,.7,.2,2.2,.85],[4.9,.6,1.4,1.7,.6],[7.7,.75,.5,2.1,.65],[8.3,.8,1.6,1.2,.5]]){const g=sol_(M,u,k);X.pots(M,u-.25,.5,k,g+v,[h,r,[.55,.72,.33]])}tuyau(M,[[8.0,1446.7,.6],[7.8,1447.8,.65],[7.6,1449,.7]],'#6d5c49',.03);}
  {const M=m(2),L=M.L,O=outils(K,M),{b}=O,B=[{u:2.3,w:1.85,y:sol_(M,3.2,.2)+.05,h:2.9,t:'v',fond:'#1b1613'},{u:4.42,w:.38,y:1454.72,h:.5,c:'#4a3a32'}];mc(M,1448.5,{B,s:56,t:.38});baies(M,O,B);b(4.05,.36,-.02,.05,sol_(M,4.2,.2)-.1,1455.2,CIMENT,'#a8a090');angle(M,L,-1,1449.5,1455.1,ch);
   // caisson de planches devant la grange
   const g=sol_(M,1,1);b(-.3,2.7,.05,.95,1452.95,1455.05,BOIS,'#6b4c36');for(let i=0;i<14;i++)b(-.3+i*.193,.185,.95,.975,1452.95,1455.05-rn()*.03,BOIS,O.va('#7d5b41',.35));b(-.25,2.6,.1,.92,g-.2,1452.95,METAL,'#a89b5f');b(-.35,2.8,-.05,1.05,1455.05,1455.12,METAL,'#85898b');neige(M,-.3,2.7,0,1.0,1455.12,.12);X.choc(M,[[-.3,.02],[-.3,.95],[2.4,.95],[2.4,.02]],g-.3,1455);
   for(let i=0;i<6;i++)O.ais(2.32+i*.3,.29,B[0].y,1.4+.5*(i%2),-.1,'#4a382c');avant(M,-.12,L+.12,.38,'#5a4638',{p:0,g:'#8d9294'});
   for(const u of[5.6,7.4,8.6])X.pots(M,u,.7,.6,sol_(M,u,.7)-.05,[1.1+.5*rn(),.5,[.5,.78,.34]]);
   const F=rep([2971.35,-1471.65],[2968.15,-1470.85]);{const y=u=>sol_(F,u,.1);for(let i=0;i<14;i++)F.b(.1+i*.23,.06,-.02,.01,y(i*.23)-.05,y(i*.23)+.95,PT,'#5a4537');for(const v of[.2,.75])F.b(0,3.3,-.04,-.02,y(0)+v,y(0)+v+.05,PT,'#5a4537',y(3.2)+v,y(3.2)+v+.05);X.choc(F,[[0,0],[3.3,0]],y(1)-.3,y(1)+1)}}
  for(const i of[1,3]){const M=m(i),O=outils(K,M);mc(M,1445.6,{s:46});angle(M,i===1?M.L:0,i===1?-1:1,1446.4,1455,ch);if(i===1)angle(M,0,1,1449.8,1455,ch)}
 },
 // ---------------------------------------------------------------- 1397 : enduit blanc cassé, chaînes d'angle grises
 f1397(){graine(1397);const EN='#d5d0c4',VB='#5d2b2a',LI='#7a5639',GP='#8f8a80',
  mu=(M,B,yb,o={})=>peau(M,{u0:0,u1:M.L,y0:1444.6,top:haut(M),ho:trous(B),s:o.s??56,ret:EN,dessin:P=>{P.bo(-1,1440,M.L+2,22,EN);P.use(0,M.L,1446,1459,'#a89e8c','#e8e4da',.8);for(let i=0;i<7;i++)P.coul(rn()*M.L,1456-rn()*3,.1+rn()*.3,.6+rn()*1.4,'#8c8272',.2);if(o.pi){pierres(P,M.L,1444.6,yb,['#8b8172','#97897a','#746d66','#a19480'],'#8f8573',.25);const p=P.bord([[-.2,yb-.25],[M.L*.35,yb+.1],[M.L*.7,yb-.15],[M.L+.2,yb],[M.L+.2,1461],[-.2,1461]],.08);P.poly(p,EN);P.grain(p,1);P.use(0,M.L,yb,1457,'#a89e8c','#e8e4da',.7)}else if(o.oc){P.bo(-1,1440,M.L+2,10.85,'#c3a67c');P.use(0,M.L,1445.6,1450.8,'#94794f','#d6bd94',1.1)}else if(yb){P.bo(-1,1440,M.L+2,yb-1440,'#8d8a83');P.use(0,M.L,1446,yb,'#6b675f','#aba79d',.8)}}});
  {const M=m(1),L=M.L,O=outils(K,M),V={z:1,vc:VB,vw:.7,vo:1,li:LI,ap:'#b9b2a4'},B=[{u:1.18,w:.77,y:1454.5,h:1.25,...V,c:'#dcd9d0'},{u:1.25,w:.75,y:1451.85,h:1.25,...V,c:'#a1683c'},{u:1.2,w:.8,y:1448.5,h:2.0,t:'p',c:'#d9d6cd',p:.2,li:LI},{u:3.2,w:.7,y:1457.15,h:.85,c:'#4a3a32'},{u:5.0,w:.12,y:1451.05,h:.14,t:'v'}];mu(M,B,1450.4,{pi:1,s:62});baies(M,O,B);angle(M,0,1,1448.6,1455.7,GP,{a:.75,b:.45,h:.42});angle(M,L,-1,1448.1,1455.5,GP,{a:.75,b:.45,h:.42});
   roche(K,M,L-1.0,L+.05,-.1,.55,1444.8,1448.1,PIERRE,lin('#8b8172'),.1,.06);neige(M,L-1.0,1.0,0,.5,1448.1,.08);avant(M,-.6,L+.8,.42,'#6b5140',{p:0,g:0})}
  {const M=m(2),L=M.L,O=outils(K,M),B=[{u:.9,w:1.05,y:1452.8,h:1.5,z:1,vo:1,vc:VB,vw:.5,c:'#dcd9d0',ap:'#b9b2a4'},{u:1.6,w:.65,y:1454.85,h:1.0,t:'p',c:'#5d4433'},{u:3.3,w:.16,y:1455.2,h:.5,t:'v'},{u:3.0,w:.16,y:1453.2,h:.5,t:'v'}];mu(M,B,1450.6);baies(M,O,B);angle(M,0,1,1450.6,1455.8,GP,{a:.7,b:.42,h:.42});angle(M,L,-1,1450.3,1455.8,GP,{a:.7,b:.42,h:.42});avant(M,-.4,L+.4,.72,'#6b5140',{cc:'#574033',p:.8,g:'#8d9294'})}
  {const M=m(3),B=[{u:3.4,w:.65,y:1456.6,h:.8,c:'#d9d6cd'}];peau(M,{u0:0,u1:M.L,y0:1444.6,top:haut(M),ho:trous(B),s:48,ret:'#857a69',dessin:P=>pierres(P,M.L,1444.6,1459,['#7d7565','#8d8169','#6b665d','#988a6f'],'#7d7262',.26)});baies(M,outils(K,M),B)}
  {// façade du bas, vue seulement de biais : répartition approchée
   const M=m(0),L=M.L,O=outils(K,M),B=[{u:.7,w:.75,y:1446.9,h:1.0,vo:3,vw:.4,vc:'#7a2f28',c:'#dcd9d0',enc:'#ddd9ce'},{u:2.6,w:.9,y:1445.85,h:2.1,t:'p',c:'#7d5338',enc:'#ddd9ce'},{u:4.7,w:2.1,y:1445.8,h:2.2,t:'p',c:'#6b4632',p:.17},...[1451.08,1453.68].flatMap((y,i)=>[1.0,4.6].map(u=>({u,w:1.0,y,h:i?1.75:2.05,vo:1,vw:.5,vc:VB,c:'#dcd9d0'})))];
   mu(M,B,0,{oc:1});baies(M,O,B);for(const y of[1451.0,1453.6]){planch(M,O,.1,L-.1,.95,y,'#57453a',{cc:'#46362c',cr:'#46362c',pp:2.2});fer(M,.12,L-.12,.91,y,.98,'#2a2828')}avant(M,-.4,L+.4,.95,'#6b5140',{cc:'#574033',p:.8,g:'#8d9294'})}
 },
 // ---------------------------------------------------------------- 822 : enduit crème, volets lie-de-vin et bruns
 f822(){graine(822);const EN='#d6c49c',CR='#e0d3b3';
  {const M=m(0),L=M.L,O=outils(K,M),o=2.15,B=[{u:o-.2,w:1.3,y:1454.2,h:1.0,c:'#5d3f30',ap:CR},{u:o+.2,w:.85,y:1452.25,h:.87,z:1,vo:1,vw:.6,vc:'#5a3a30',c:'#5d3f30',ap:CR,tab:CR},{u:o+.2,w:.9,y:1450.4,h:.87,vo:1,vw:.55,vc:'#6a2a2a',c:'#5d3f30',ap:CR,tab:CR}];
   peau(M,{u0:0,u1:L,y0:1446.6,top:haut(M),ho:trous(B),s:70,ret:EN,dessin:P=>{P.bo(-1,1445,L+2,16,EN);P.use(0,L,1450,1457,'#b39f74','#eadcb9',.8);for(let i=0;i<60;i++){const u=rn()*L,y=1450+rn()*6;P.trait([[u,y],[u+.1+rn()*.25,y+(rn()-.5)*.05]],.008,'#a8956c',.4)}P.bo(-1,1445,L+2,5.02,'#c2ac84');P.use(0,L,1448,1450,'#97845f','#d6c39d',1)}});baies(M,O,B);
   O.b(-.0,L,-.02,.045,1446.6,1449.98,CREPI,'#c2ac84');O.b(0,L,-.02,.075,1449.98,1450.07,CREPI,CR);tuyau(M,[[0,1452.0,.02],[L*.5,1452.12,.02],[L,1452.35,.02]],'#3a3835',.012);avant(M,0,L+.4,.28,'#6b4a38',{p:0,g:'#8d9294'})}
  {const M=m(3),L=M.L;peau(M,{u0:0,u1:L,y0:1447.6,top:haut(M),ho:[],s:46,ret:EN,dessin:P=>{P.bo(-1,1445,L+2,16,EN);P.use(0,L,1448,1459,'#b39f74','#eadcb9',.8)}})}
  // escalier de pierre au bout de l'annexe, poteau à lampe
  {const S=rep([2957.05,-1477.0],[2958.05,-1476.15]),y0=sol_(S,.6,.2),n=8,y1=Math.max(sol_(S,.6,-3.0),y0+1.0),h=(y1-y0)/n,g=.33;for(let i=0;i<n;i++){const y=y0+h*(i+1);roche(K,S,0,S.L,-g*(i+1)-.03,-g*i,y-h-.15,y,CIMENT,sc(lin('#958c7e'),.88+.24*rn()),.025,.015);neige(S,.04,S.L-.08,-g*(i+1),-g*i-.02,y,.05);pas(S,0,S.L,-g*(i+1),-g*i,y)}}
 },
 // ---------------------------------------------------------------- 321 : enduit blanc, étage de bois sombre, balcons
 f321(){graine(321);const EN='#dfddd6',BO='#43332b',VB='#6b4a37',yB=1455.1;
  const bois=(M,B,t)=>{const O=outils(K,M),T=haut(M,.19),L=M.L;for(let u=0;u<L-.02;u+=.18){const c=u+.09,h=B.filter(e=>e.t!=='c'&&e.y+e.h>yB&&c>e.u-.03&&c<e.u+e.w+.03).sort((x,y)=>x.y-y.y),top=T(Math.min(L-.1,Math.max(.1,c)));let y=yB;for(const e of[...h,{y:top,h:0}]){if(Math.min(e.y,top)-y>.05)O.b(u+.003,.174,.004,.036,y,Math.min(e.y,top),BOIS,O.va(BO,.3));y=Math.max(y,e.y+e.h)}}O.b(0,L,.03,.08,yB-.12,yB+.04,BOIS,'#38291f')};
  {const M=m(0),L=M.L,O=outils(K,M),{b}=O,o=2.0,V={vo:1,vc:VB,ap:'#c9c5ba'},B=[{u:12.5-o-.0,w:.72,y:1454.42,h:.95,c:'#5a4236'},{u:11.85-o,w:.65,y:1452.0,h:1.1,...V,vw:.42,c:'#5a4236'},{u:14.25-o-.42,w:.5,y:1452.1,h:1.0,...V,vw:.36,c:'#5a4236'},{u:10.1,w:2.55,y:sol_(M,11.4,.3)+.06,h:2.35,t:'p',c:'#6a4631',p:.16}];
   for(const[u,w]of[[1.95,.9],[3.6,.6],[5.9,.7]])B.push({u,w,y:1453.0,h:2.02,vo:1,vw:.38,vc:'#4a382e',c:'#5a4236'});B.push({u:2.0,w:.75,y:1450.7,h:1.95,c:'#5a4236'},{u:3.4,w:1.7,y:1451.4,h:1.2,c:'#4a3a32',v:3},{u:5.8,w:1.0,y:1450.7,h:1.95,t:'p',c:'#4a3429'},{u:1.75,w:.85,y:1449.1,h:1.3,t:'c',vc:VB},{u:4.1,w:.8,y:1449.0,h:1.3,t:'c',vc:VB},{u:6.5,w:1.1,y:sol_(M,7,.3)+.05,h:2.05,t:'p',c:'#5a2f28',p:.12});
   peau(M,{u0:0,u1:L,y0:1445.4,top:haut(M),ho:trous(B),s:56,ret:EN,dessin:P=>{P.bo(-1,1440,L+2,22,EN);P.use(0,L,1447,1455,'#b3ada1','#f0eee8',.7);for(let i=0;i<9;i++)P.tache(9.2+rn()*3.4,1450.9+rn()*1.2,.15+rn()*.35,.3+rn()*.5,'#a39f97',.5);for(let i=0;i<10;i++)P.tache(rn()*L,1447.6+rn()*.6,.9,.5,'#a89f90',.35);for(let i=0;i<8;i++)P.coul(rn()*L,1455,.08+rn()*.25,.6+rn()*1.6,'#9a9488',.2)}});baies(M,O,B);bois(M,B);
   for(let i=0;i<5;i++)b(3.4+.28*(i+1),.018,-.06,-.04,1451.45,1452.58,METAL,'#1f1f20');b(11.35,.05,-.08,-.03,B[3].y,B[3].y+2.3,METAL,'#1c1613');for(const u of[.3,1.6,3.3,5.0,6.9,8.6,10.3,12.2])b(u,.16,0,.28,yB-.3,yB-.12,BOIS,'#3a2b22');
   // balcons à lisses horizontales, jambes de force
   for(const[u0,u1,y,h]of[[1.1,7.9,1452.95,.95],[2.3,8.1,1450.65,.95]]){planch(M,O,u0,u1,1.05,y,'#4f3f35',{cc:'#38291f',cr:'#38291f',pp:2.2,j:1});for(let j=0;j<4;j++){b(u0,u1-u0,1.0,1.03,y+.14+j*.22,y+.28+j*.22,BOIS,O.va('#57463b',.3));for(const u of[u0,u1-.03])b(u,.03,0,1.0,y+.14+j*.22,y+.28+j*.22,BOIS,O.va('#57463b',.3))}for(let i=0;i<=4;i++)b(u0+(u1-u0-.1)*i/4,.1,.92,1.0,y-.1,y+h+.02,BOIS,O.va('#4a392f',.2));b(u0,u1-u0,.96,1.08,y+h,y+h+.05,BOIS,O.va('#57463b',.2));neige(M,u0,u1-u0,.97,1.07,y+h+.05,.05);X.choc(M,[[u0,0],[u0,1.0],[u1,1.0],[u1,0]],y-.2,y+h)}
   parab(M,8.55,1451.75,.2,.34,'#d5d5d1');b(9.35,.13,0,.09,1451.05,1451.18,METAL,'#e0dfda');tuyau(M,[[L*.55,1452.2,.03],[L,1452.0,.03]],'#3a3835',.012);
   avant(M,-1.5,L,.86,'#6b3b2e',{cc:'#4a3026',p:.85,w:.1,h:.15,g:'#6f6a62'});for(const u of[.05,2.6,5.2,7.8,10.4,12.9])incl(M,u,.11,[[.05,yr(M,u,0)-1.15],[.8,yr(M,u,.8)-.16]],.11,'#3f2e25');
   // bande bétonnée et sa bordure
   for(let i=0;i<10;i++){const a=.2+i*.96,z=a+.95,y=(u,k)=>sol_(M,u,k)+.035;K.quad(M.V(a,y(a,1.7),1.7),M.V(z,y(z,1.7),1.7),M.V(z,y(z,.05),.05),M.V(a,y(a,.05),.05),11,sc(H('#a09a8e'),.92+.14*rn()));M.b(a,.95,1.7,1.86,y(a,1.8)-.4,y(a,1.8)+.13,PT,'#a7a296',y(z,1.8)-.4,y(z,1.8)+.13)}}
  {const M=m(1),L=M.L,B=[];peau(M,{u0:0,u1:L,y0:1445.4,top:haut(M),ho:[],s:46,ret:EN,dessin:P=>{P.bo(-1,1440,L+2,22,EN);pierres(P,L,1445.4,1448.6,['#8b8172','#97897a','#746d66'],'#8f8573',.27);P.use(0,L,1448.6,1456,'#b3ada1','#f0eee8',.7)}});bois(M,B);avant(M,-.4,L+.8,1.5,'#6b3b2e',{p:0,g:0})}
 },
 // ---------------------------------------------------------------- Le Restaurant (265), côté avenue ; le reste est dans be_bas.js
 resto_nord(){const ZN='#8d9294';
  {// façade de l'avenue
   const M=m(0),L=M.L,O=outils(K,M),{b}=O,EN='#c6b490',BE='#b19a72',B=[];for(const c of[1.2,4.6,11.05,14.3])B.push({u:c-.5,w:1,y:1457.7,h:1.55,vo:1,vw:.52,vc:BE,c:'#c9c3b4',ap:'#b9a98c',pb:[.33,.66]});
   B.push({u:7.6,w:.8,y:1457.3,h:2.0,c:'#6b3a2b',pb:[.35,.68],v:2},{u:13.65,w:.95,y:1453.95,h:2.25,t:'c',n:2,vc:BE},{u:10.7,w:.85,y:1454.9,h:1.35,vo:1,vw:.58,vc:BE,c:'#c9c3b4',ap:'#b9a98c',pb:[.5]},{u:7.65,w:1.1,y:sol_(M,8.2,.4)+.08,h:2.3,t:'p',c:'#5a2a24',p:.18,pl:[[.1,.08,.32,.3],[.58,.08,.32,.3]]},{u:4.85,w:1.0,y:1455.0,h:1.45,vo:1,vw:.5,vc:BE,c:'#c9c3b4',ap:'#b9a98c',pb:[.5]});
   peau(M,{u0:0,u1:L,y0:1449.5,top:haut(M),ho:trous(B),s:60,ret:EN,dessin:P=>{P.bo(-1,1448,L+2,16,EN);P.use(0,L,1453,1460,'#a18c67','#dccdab',.9);for(let i=0;i<16;i++)P.coul(rn()*L,1460,.08+rn()*.35,.5+rn()*1.5,'#7c5a3b',.32);for(let i=0;i<10;i++)P.tache(rn()*L,1454+rn()*.8,.8,.5,'#8d7f6c',.3);for(let i=0;i<4;i++)P.fend(rn()*L,1459-rn()*3,1.2,-1.5,.004)}});baies(M,O,B);
   for(const u of[7.45,8.75])b(u,.2,-.1,.02,sol_(M,u,.3)-.1,1456.4,CIMENT,'#a39884');roche(K,M,7.4,9.0,-.1,.04,1456.38,1456.72,CIMENT,lin('#a89c86'),.02,.01);b(9.7,.14,0,.02,1455.9,1456.04,METAL,'#6f6a62');
   avant(M,-.3,L+.3,.83,'#7a4331',{cc:'#6b3a2c',p:0,g:ZN});tuyau(M,[[L-.12,yr(M,L-.12,.8)-.02,.86],[L-.12,yr(M,L-.2,0)-.45,.1],[L-.12,1452.6,.09]],ZN,.05);
   // parvis de briques roses, bordure de béton, garde-corps de fer et mur de blocs du côté ouest
   const A=rep([2990.2,-1472.75],[2987.3,-1469.6]),zr=x=>li([[2990,-1472.8],[2996,-1472.55],[3003.5,-1472.4]],x);for(let i=0;i<16;i++){const a=.1+(L-.3)*i/16,z=.1+(L-.3)*(i+1)/16,e=u=>{const p=M.at(u,0);return Math.max(.3,(p[1]-zr(p[0]))*(p[0]<2990?.25+.75*Math.max(0,(p[0]-2987.3)/2.7):1))},y=(u,k)=>Math.max(sol_(M,u,k)+.03,1453.72);for(let j=0;j<5;j++){const s=e(a)*j/5,t=e(a)*(j+1)/5,p=e(z)*j/5,q=e(z)*(j+1)/5;K.quad(M.V(a,y(a,t),t),M.V(z,y(z,q),q),M.V(z,y(z,p),p),M.V(a,y(a,s),s),11,sc(H('#a8837a'),.9+.2*rn()))}}
   const gA=u=>sol_(A,u,.5);assises(chemin(A,[[0,0],[A.L,0]]),0,A.L,s=>gA(s)-.3,()=>1453.6,7,['#8d8c88','#9a9994','#7f7e7a'],{w:.42,e:.03});lit(chemin(A,[[0,0],[A.L,0]]),0,A.L,s=>gA(s)-.4,()=>1453.6,'#8a8983',[],.35);A.b(0,A.L,-.34,.05,1453.6,1453.78,PT,'#a6a39b');fer(A,.02,A.L-.02,-.12,1453.78,.95,'#3a3835',{p:.13});neige(A,0,A.L,-.3,.03,1453.78,.05);
   {const N=rep([2994.4,-1472.95],[2990.25,-1472.85]),y=u=>Math.max(sol_(N,u,.1)-.02,1453.3);N.b(0,N.L,-.28,.0,1452.4,1453.8,PT,'#a19d94',1452.4,1453.8);fer(N,.02,N.L-.02,-.14,1453.8,.95,'#3a3835',{p:.13})}
   {const p=[2996.5,-1472.6],g=K.hAt(...p),A={V:(a,y,k)=>[p[0]+a,y,p[1]+k]};tour(A,0,0,g,[[.17,-.1],[.17,.42],[.1,.5],[0,.51]],CIMENT,'#d3d0c8',10)}}}}};
