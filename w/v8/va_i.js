// Valberg, avenue Saint-Bernard, secteur I : chapelle de bois 2010, garage 2055, abri 2058, 1068 et sa rampe, 2062, garage et mur du 1022, immeuble neuf.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude. Murs libres : tracé en x, z, de gauche à droite vu du dehors.
import{outil}from'./immeuble.js';const{outils,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ME=4,SN=5;
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.14+.22*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.78+.24*rn())]}),c=W.V(x+(rn()-.5)*.05,y+(rn()-.5)*.04,e*(.98+.2*rn())),v=q=>W.V(q[0],q[1],q[2]??-.01);
  for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(c,v(a),v(b),v(d),PIERRE,sc(k,.94+.12*rn()))}};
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
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const gout=(M,u0,u1,y,k,c=ZINC)=>tube([M.V(u0,y,k),M.V(u1,y,k)],.07,c,1,7);
 const volee=(M,O,u0,u1,y0,y1,k0,k1,c,o={})=>{const n=Math.max(2,Math.round(Math.abs(y1-y0)/.172)),s=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+s*i,y=y0+(y1-y0)*(i+1)/n,u=Math.min(a,a+s),w=Math.abs(s);O.b(u,w,k0,k1,o.so!=null?Math.min(o.so,y-.3):y-.36,y,o.m??CIMENT,O.va(c,.08));pas(M,u,w,k0,k1,y);neige(M,u+.02,w-.04,k0+.04,k1-.04,y,.04)}};
 // mur de pierres libre : tracé p [u,k], haut yt(s) ; bas : le sol devant, un peu enterré ; fond de joint, pierres, dessus, retours, choc
 const murL=(M,p,yt,t,cols,o={})=>{const W=chemin(M,p),L=W.L,n=Math.max(1,Math.round(L/.8)),yb=o.yb??(s=>{const q=W.V(s,0,.45);return Math.min(yt(s)-.25,K.hAt(q[0],q[2])-.25)}),e=o.ep??.45,j=lin(o.j??'#8b867b');
  for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n,A0=yb(a),B0=yb(b),A1=yt(a),B1=yt(b);Q(W.V(a,A0),W.V(b,B0),W.V(b,B1),W.V(a,A1),CIMENT,sc(j,.9+.15*rn()));Q(W.V(b,B0,-e),W.V(a,A0,-e),W.V(a,A1,-e),W.V(b,B1,-e),CIMENT,j);
   const c=o.cou,h=c?.1:0,g=c?.07:0,k=lin(c??cols[0]);Q(W.V(a,A1+h,g),W.V(b,B1+h,g),W.V(b,B1+h,-e-g),W.V(a,A1+h,-e-g),CIMENT,k);if(c)Q(W.V(a,A1-.02,g),W.V(b,B1-.02,g),W.V(b,B1+h,g),W.V(a,A1+h,g),CIMENT,sc(k,.92));
   quad(W.V(a,A1+h+.05,g),W.V(b,B1+h+.05,g),W.V(b,B1+h+.05,-e-g),W.V(a,A1+h+.05,-e-g),SN,[.86,.89,.93])}
  for(const[s,q]of[[0,1],[L,-1]]){const P=[W.V(s,yb(s),-e),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-e)];Q(...(q>0?P:[P[1],P[0],P[3],P[2]]),CIMENT,j)}
  moellons(W,0,L,yb,yt,t,cols,o);if(o.choc!==0)X.choc(M,p,Math.min(yb(0),yb(L)),Math.max(yt(0),yt(L))+(o.plus??0));return W};
 // poutre suivant des points [u,y] entre k0 et k1, haute de e
 const poutre=(M,p,e,k0,k1,c)=>{const k=lin(c);for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[u,v]=p[i],l=Math.hypot(u-a,v-b)||1,x=-(v-b)/l*e/2,y=(u-a)/l*e/2,s=u<a?-1:1,q=[[a-x*s,b-y*s],[u-x*s,v-y*s],[u+x*s,v+y*s],[a+x*s,b+y*s]];if(s<0)[q[0],q[1],q[2],q[3]]=[q[1],q[0],q[3],q[2]];const f=j=>M.V(q[j][0],q[j][1],k1),g=j=>M.V(q[j][0],q[j][1],k0),z=sc(k,.92+.16*rn());Q(f(0),f(1),f(2),f(3),BOIS,z);Q(g(1),g(0),g(3),g(2),BOIS,z);Q(f(3),f(2),g(2),g(3),BOIS,z);Q(g(0),g(1),f(1),f(0),BOIS,sc(z,.8))}};
 // console courbe perpendiculaire au mur, du mur (yb) à l'avancée D sous yh
 const console_=(M,u,yb,yh,D,c,w=.16)=>{const n=4,P=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI/2;P.push([.05+(D-.05)*(1-Math.cos(a)),yb+(yh-yb)*Math.sin(a)])}const k=lin(c),e=.17;for(let i=1;i<=n;i++){const[a,b]=P[i-1],[d,f]=P[i],q=sc(k,.92+.16*rn());for(const s of[0,1]){const x=u+(s?w/2:-w/2),z=[M.V(x,b-e*.3,a+e),M.V(x,f-e,d+e*.2),M.V(x,f,d),M.V(x,b,a)];Q(...(s?z.reverse():z),BOIS,q)}Q(M.V(u-w/2,b-e*.3,a+e),M.V(u+w/2,b-e*.3,a+e),M.V(u+w/2,f-e,d+e*.2),M.V(u-w/2,f-e,d+e*.2),BOIS,sc(q,.8))}};
 // garde-corps le long d'un tracé [u,k] : g(W,s,y) pose un élément ; lisses et poteaux communs
 const rampe=(M,p,y,h,c,g,o={})=>{const W=chemin(M,p),L=W.L,E=.05,va=(e=.2)=>sc(lin(c),1-e/2+e*rn()),r=(a,b,v0,v1,e0,e1,k)=>{const f=(s,v,e)=>W.V(s,y(s)+v,e);Q(f(a,v0,e1),f(b,v0,e1),f(b,v1,e1),f(a,v1,e1),BOIS,k);Q(f(b,v0,e0),f(a,v0,e0),f(a,v1,e0),f(b,v1,e0),BOIS,k);Q(f(a,v1,e1),f(b,v1,e1),f(b,v1,e0),f(a,v1,e0),BOIS,k)};
  const n=Math.max(1,Math.round(L/1.2));for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n;for(const[v,w,d]of o.li??[[h-.07,.07,.06],[.1,.08,E]])r(a,b,v,v+w,-d,d,o.cl?lin(o.cl):va(.1))}
  const z=Math.max(1,Math.round(L/(o.pot??1.8)));for(let i=0;i<=z;i++){const s=Math.min(L-.05,Math.max(.05,L*i/z));r(s-.05,s+.05,-.1,h+(o.dep??0),-E,E,va(.1));Q(W.V(s-.05,y(s)-.1,-E),W.V(s-.05,y(s)-.1,E),W.V(s-.05,y(s)+h,E),W.V(s-.05,y(s)+h,-E),BOIS,va(.1));Q(W.V(s+.05,y(s)-.1,E),W.V(s+.05,y(s)-.1,-E),W.V(s+.05,y(s)+h,-E),W.V(s+.05,y(s)+h,E),BOIS,va(.1))}
  if(g)fin(()=>{const N=Math.max(1,Math.round(L/(o.p??.15)));for(let i=0;i<N;i++)g((s,v,e=0)=>W.V(s,y(s)+v,e),L*(i+.5)/N,h,va(.25),L/N)});return W};
 const F2=(V,p,k)=>{for(let i=1;i<p.length;i++){const[a,v]=p[i-1],[b,w]=p[i],c=(p[i-1][2]+p[i][2])/2,f=(s,y,e)=>V(c+s,y,e);Q(f(-a,v,.02),f(a,v,.02),f(b,w,.02),f(-b,w,.02),BOIS,k)}};
 const tourne=(V,s,h,k)=>F2(V,[[.03,.17,s],[.06,.3,s],[.025,h*.5,s],[.06,h*.68,s],[.03,h-.07,s]],k),
  sapin=(V,s,h,k,p)=>F2(V,[[p*.46,.16,s],[p*.46,h*.3,s],[p*.2,h*.34,s],[p*.36,h*.52,s],[p*.2,h*.56,s],[p*.42,h*.78,s],[p*.46,h-.07,s]],k),
  plat=(V,s,h,k)=>F2(V,[[.035,.16,s],[.035,h-.07,s]],k),pique=(V,s,h,k)=>F2(V,[[.05,.05,s],[.05,h,s],[.02,h+.09,s]],k),
  plein=(V,s,h,k,p)=>F2(V,[[p*.48,.06,s],[p*.48,h-.07,s]],k);
 const claire=(M,p,y,h,c,o={})=>rampe(M,p,y,h,c,null,{li:o.li??[[h-.12,.1,.05],[h*.58,.1,.04],[h*.2,.1,.04]],pot:o.pot??2,...o});
 const MO=(()=>{const at=(u,k=0)=>[u,k];return{L:0,o:[0,1],D:[1,0],at,V:(u,y,k=0)=>[u,y,k]}})(); // x et z du monde
 const bardage=(M,O,u0,u1,y0,t,c,o={})=>{const p=o.p??.16,k=o.k??.03;for(let u=u0;u<u1-.02;u+=p){const w=Math.min(p-.004,u1-u),a=t(u),b=t(u+w),l=typeof y0==='function'?y0(u+w/2):y0,q=O.va(c,.22);if(Math.min(a,b)<l+.02)continue;Q(M.V(u,l,k),M.V(u+w,l,k),M.V(u+w,b,k),M.V(u,a,k),BOIS,q);fin(()=>{Q(M.V(u,l,0),M.V(u+w,l,0),M.V(u+w,l,k),M.V(u,l,k),BOIS,sc(q,.6))})}};
 // clins horizontaux entre u0 et u1, de y0 au toit, coupés autour des baies (o.ho) ; o.lim(y) : bords gauche et droit à la hauteur y
 const clins=(M,O,u0,u1,y0,top,k,c,o={})=>{const p=o.p??.17,y1=o.y1??1e9;let yM=-1e9;for(let u=u0;u<=u1+.001;u+=(u1-u0)/40)yM=Math.max(yM,top(u));
  for(let y=y0;y<Math.min(yM,y1)-.03;y+=p){const e=Math.min(p-.006,y1-y),ym=y+e*.6;let[a,b]=o.lim?o.lim(ym):[u0,u1];while(a<b&&top(a)<ym)a+=.04;while(b>a&&top(b)<ym)b-=.04;if(b-a<.06)continue;
   let S=[[a,b]];for(const h of o.ho??[])if(y+e>h.y+.02&&y<h.y+h.h-.02)S=S.flatMap(([s,t])=>[[s,Math.min(t,h.u)],[Math.max(s,h.u+h.w),t]]).filter(([s,t])=>t-s>.03);
   for(const[s,t]of S){const n=Math.max(1,Math.round((t-s)/3.4));for(let i=0;i<n;i++){const f=s+(t-s)*i/n,g=s+(t-s)*(i+1)/n,q=O.va(c,.22);Q(M.V(f,y,k+.02),M.V(g,y,k+.02),M.V(g,y+e,k+.006),M.V(f,y+e,k+.006),BOIS,q);fin(()=>Q(M.V(f,y,k-.01),M.V(g,y,k-.01),M.V(g,y,k+.02),M.V(f,y,k+.02),BOIS,sc(q,.45)))}}}};
 // panneau plein en avant du mur, percé de baies rectangulaires, avec leurs tableaux de k0 à k
 const troue=(M,u0,u1,y0,y1,k,ho,l,c,k0=0,nu)=>{const U=[...new Set([u0,u1,...ho.flatMap(h=>[h.u,h.u+h.w])])].sort((a,b)=>a-b),kc=lin(c);if(!nu)for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],m=(a+b)/2;let y=y0;for(const h of ho.filter(h=>h.u<m&&h.u+h.w>m).sort((p,q)=>p.y-q.y)){if(h.y>y)Q(M.V(a,y,k),M.V(b,y,k),M.V(b,h.y,k),M.V(a,h.y,k),l,kc);y=h.y+h.h}if(y1>y)Q(M.V(a,y,k),M.V(b,y,k),M.V(b,y1,k),M.V(a,y1,k),l,kc)}
  for(const h of ho){const a=h.u,b=h.u+h.w,f=h.y,g=h.y+h.h,q=sc(kc,.72);Q(M.V(a,f,k0),M.V(a,f,k),M.V(a,g,k),M.V(a,g,k0),l,q);Q(M.V(b,f,k),M.V(b,f,k0),M.V(b,g,k0),M.V(b,g,k),l,q);Q(M.V(a,g,k),M.V(b,g,k),M.V(b,g,k0),M.V(a,g,k0),l,sc(q,.8));Q(M.V(a,f,k0),M.V(b,f,k0),M.V(b,f,k),M.V(a,f,k),l,kc)}};
 // muret libre : points [u,k,haut], posé à y0(i) ; deux faces, dessus et bouts
 const muret=(M,p,y0,ep,l,c,co)=>{const kc=lin(c),W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const e=ep/2,b=s=>typeof y0==='function'?y0(s):y0,h=s=>li(p.map((q,i)=>[S[i],q[2]]),s),n=Math.max(1,Math.ceil(W.L/1.2)),T=[...new Set([...S,...[...Array(n+1)].map((_,i)=>W.L*i/n)])].sort((a,b)=>a-b).filter((v,i,t)=>!i||v-t[i-1]>.01);
  for(let i=1;i<T.length;i++){const s=T[i-1]+1e-4,t=T[i]-1e-4,f=(a,z,w,k)=>Q(W.V(a,b(a),w),W.V(z,b(z),w),W.V(z,h(z),w),W.V(a,h(a),w),l,k);f(s,t,e,kc);f(t,s,-e,kc);const x=e+(co?.05:0),d=co?.07:0;Q(W.V(s,h(s)+d,x),W.V(t,h(t)+d,x),W.V(t,h(t)+d,-x),W.V(s,h(s)+d,-x),co?CIMENT:l,co?lin(co):kc);if(co)for(const g of[1,-1]){const a=g>0?s:t,z=g>0?t:s;Q(W.V(a,h(a),g*x),W.V(z,h(z),g*x),W.V(z,h(z)+d,g*x),W.V(a,h(a)+d,g*x),CIMENT,lin(co))}}
  for(const[s,g]of[[1e-4,-1],[W.L-1e-4,1]])Q(W.V(s,b(s),g*e),W.V(s,b(s),-g*e),W.V(s,h(s),-g*e),W.V(s,h(s),g*e),l,kc);X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...T.map(b)),Math.max(...p.map(q=>q[2])));return{W,h,b,e}};
 // marches qui s'éloignent du mur (s = 1) ou s'enfoncent dans la pente (s = -1), à partir de k0 et de l'altitude y0
 const volK=(M,O,u,w,k0,y0,n,s,g,dy,c,bas)=>{for(let i=0;i<n;i++){const k=k0+s*g*i,a=Math.min(k,k+s*g),y=y0+dy*i;O.b(u,w,a,a+g,Math.min(bas,y-.3),y,CIMENT,O.va(c,.08));pas(M,u,w,a,a+g,y);neige(M,u+.03,w-.06,a+.03,a+g-.03,y,.04)}};
 // console courbe sous l'avant-toit : du mur (y-dy) à la panne (y) avancée de D
 // garde-corps à lisses de bois et montants de métal
 const lisses=(M,O,p,y,ys,c,cm,o={})=>{const W=chemin(M,p),q=(a,b,v,h)=>{const k=O.va(c,.2);T2(W.V(a,y+v,.02),W.V(b,y+v,.02),W.V(b,y+v+h,.02),W.V(a,y+v+h,.02),BOIS,k)};for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(const v of ys){q(s+1e-3,s+l-1e-3,v,o.h??.1)}const n=Math.max(1,Math.round(l/(o.pas??1.7)));for(let j=0;j<=n;j++){const a=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y,-.02);tube([[a[0],y-.08,a[2]],[a[0],y+(o.H??1.04),a[2]]],.022,cm,0,5)}s+=l}};
 // garde-corps à croix de Saint-André
 const croix=(M,O,p,y,h,c,o={})=>{const W=chemin(M,p),k=lin(c),bar=(a,ya,b,yb,e)=>T2(W.V(a,ya-e),W.V(b,yb-e),W.V(b,yb+e),W.V(a,ya+e),BOIS,k);for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),n=Math.max(1,Math.round(l/(o.pas??1)));for(let j=0;j<n;j++){const a=s+l*j/n+1e-3,b=s+l*(j+1)/n-1e-3;bar(a,y+h,b,y+h,.045);bar(a,y+.07,b,y+.07,.035);bar(a,y+.08,b,y+h-.03,.032);bar(a,y+h-.03,b,y+.08,.032)}for(let j=0;j<=n;j++){const a=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y);tube([[a[0],y-.05,a[2]],[a[0],y+h+.05,a[2]]],.05,c,0,4)}s+=l}};
 // parement de pierres plates en lits minces, percé de baies
 const mince=(p,r,c,n=5)=>tube(p,r,c,0,n);
 // pan de toit ou d'auvent à deux faces, avec sa tranche
 const pan=(a,b,c,d,e,l,k,k2)=>{const q=[a,b,c,d].map(p=>[p[0],p[1]-e,p[2]]);Q(a,b,c,d,l,k);Q(q[1],q[0],q[3],q[2],BOIS,k2);for(const[i,j]of[[0,1],[1,2],[2,3],[3,0]])Q(...[[q,i],[q,j],[0,j],[0,i]].map(([t,n])=>t?t[n]:[a,b,c,d][n]),BOIS,k2)};
return{
 // ------------------------------------------------ 2010 : chapelle de madriers, clocheton à croix, grille, perron de pierre
 vi_chapelle(){graine(2010);const B='#4b3a2d',F='#3d2f25',P='#5a4838',S='#968e80',M=m(2),O=outils(K,M),{b}=O,L=M.L,ys=1683.4,D=1.12;
  // madriers horizontaux sur les quatre murs, bouts croisés aux angles
  const PO={u:.95,w:2.32,y:ys,h:2.05};
  for(const i of[0,1,2,3]){const N=m(i),T=outils(K,N);clins(N,T,.02,N.L-.02,i===2?ys:1682.9,haut(N,.06),.03,B,{p:.27,ho:i===2?[PO]:[]})}
  fin(()=>{for(let j=0;j<9;j++)for(const u of[-.13,L-.02]){const y=ys+.05+j*.27;if(y>K.yR(...M.at(Math.min(L-.05,Math.max(.05,u)),.3))-.4)continue;b(u,.15,j%2?-.02:.02,j%2?.2:.12,y,y+.2,BOIS,O.va(F,.3))}});
  // poteaux et linteau de l'entrée ; vantail plein à gauche, grille de fer à droite devant l'intérieur sombre
  b(PO.u,PO.w,.0,.025,ys,ys+PO.h,BOIS,'#0f0c0a');for(const u of[PO.u-.32,PO.u+PO.w])roche(K,M,u,u+.32,.0,.17,ys-.02,ys+PO.h+.02,BOIS,lin(P),.03,.02);roche(K,M,.36,L-.36,.0,.15,ys+PO.h,ys+PO.h+.34,BOIS,lin(P),.03,.02);
  O.ais(PO.u+.03,1.1,ys+.05,PO.h-.08,.09,'#55402f',.2,.045);for(const v of[.35,1.6]){b(PO.u+.03,1.02,.09,.115,ys+v,ys+v+.09,BOIS,O.va('#453326',.1));b(PO.u+.0,.72,.115,.124,ys+v+.03,ys+v+.06,METAL,'#1c1816')}
  for(let i=0;i<9;i++){const u=PO.u+1.22+i*.13;mince([M.V(u,ys+.04,.07),M.V(u,ys+PO.h,.07)],.009,'#1a1716',4)}for(const v of[.08,.7,1.35,1.95])b(PO.u+1.17,1.12,.062,.078,ys+v,ys+v+.03,METAL,'#1a1716');b(PO.u+1.13,.07,.03,.12,ys,ys+PO.h,BOIS,P);
  // statue de saint sur sa console, sous le poinçon
  b(L/2-.13,.26,.0,.3,1685.9,1686.0,BOIS,P);{const f=(y0,y1,r,c)=>mince([M.V(L/2,y0,.17),M.V(L/2,y1,.17)],r,c,7),c='#b3a07f';f(1686.0,1686.12,.085,'#8f7c60');f(1686.1,1686.36,.075,c);f(1686.33,1686.42,.05,c);f(1686.42,1686.53,.048,'#c2ae8c');mince([M.V(L/2+.05,1686.32,.2),M.V(L/2+.1,1686.44,.24)],.022,c)}
  // charpente de l'avant-toit : poinçon, arbalétriers, pannes, jambes de force
  const y=u=>K.yR(...M.at(u,.5))-.2,cp=lin(F);b(L/2-.08,.16,.02,.18,1686.55,y(L/2)-.02,BOIS,P);
  for(const[k,e]of[[D-.05,.2],[.3,.15]]){const g=[];for(let i=0;i<=6;i++){const u=-.55+(L+1.1)*i/6;g.push([u,y(Math.min(L+.5,Math.max(-.5,u)))-.02])}const i=[g[0],[L/2,y(L/2)],g[6]];poutre(M,i,e,k-.1,k,F)}
  for(const u of[-.36,.75,L/2,L-.75,L+.32]){const h=y(u)-.16;mince([M.V(u,h,-.1),M.V(u,h,D+.12+.1*rn())],.085,O.va(F,.2),7)}
  for(const u of[-.02,L-.02]){const h=y(u)-.3;mince([M.V(u,ys+.95,.08),M.V(u+(u<1?-.3:.3),h,D-.1)],.07,F,6)}
  fin(()=>{for(let i=0;i<9;i++){const u=-.5+(L+1)*(i+.5)/9,w=(L+1)/9-.01,h=y(u);Q(M.V(u-w/2,y(u-w/2)+.06,.03),M.V(u+w/2,y(u+w/2)+.06,.03),M.V(u+w/2,y(u+w/2)+.06,D),M.V(u-w/2,y(u-w/2)+.06,D),BOIS,O.va(['#6a3322','#4a3527','#5a4433'][i%3],.25))}});
  // clocheton : quatre poteaux, petit toit de bardeaux, croix
  {const u=L/2,k=-1.55,y0=K.yR(...M.at(u,k))-.25;for(const s of[-1,1])for(const t of[-1,1])b(u+s*.24-.045,.09,k+t*.24-.045,k+t*.24+.045,y0,1688.62,BOIS,F);for(const v of[0,.42])for(const t of[-1,1]){b(u-.29,.58,k+t*.24-.03,k+t*.24+.03,1688.12+v,1688.2+v,BOIS,F);b(u+t*.24-.03,.06,k-.29,k+.29,1688.12+v,1688.2+v,BOIS,F)}
   const A=k-.48,Z=k+.55,r=1689.02,e=1688.42,c=lin('#6d675f');for(const s of[-1,1]){const a=M.V(u,r,Z),d=M.V(u,r,A),f=M.V(u+s*.6,e,Z),g=M.V(u+s*.6,e,A);s>0?pan(a,f,g,d,.06,BOIS,c,cp):pan(f,a,d,g,.06,BOIS,c,cp);neige(M,s>0?u+.05:u-.45,.4,A+.05,Z-.05,1688.72,.05)}
   b(u-.04,.08,Z-.12,Z-.04,1688.85,1689.98,BOIS,'#4a3b2e');b(u-.3,.6,Z-.115,Z-.045,1689.55,1689.63,BOIS,'#4a3b2e')}
  // perron de pierre, marches à droite, garde-corps de fer
  const a=-.3,z=3.75,k1=1.62;b(a,z-a,.0,k1,1681.9,ys,PIERRE,'#8f877a');b(a-.04,z-a+.08,.0,k1+.05,ys-.09,ys+.0,CIMENT,'#aaa293');pas(M,a,z-a,0,k1,ys);neige(M,a+.05,z-a-.1,.1,k1,ys,.05);
  fin(()=>moellons({V:(s,y,e=0)=>M.V(a+s,y,k1+e)},.02,z-a-.02,s=>K.hAt(...M.at(a+s,k1+.2))-.2,()=>ys-.09,.36,['#a39a89','#8d8576','#b5ab98','#7f776a'],{e:.06,g:.035}));
  fin(()=>moellons({V:(s,y,e=0)=>M.V(a-e,y,s)},.02,k1-.02,()=>1682.3,()=>ys-.09,.36,['#a39a89','#8d8576'],{e:.05,g:.035}));
  volee(M,O,z+.93,z,1682.75,ys-.02,.35,k1,'#9b9384',{so:1682.0});
  const fer='#23211f',g=(p,q)=>{const n=Math.max(2,Math.round(Math.hypot(q[0]-p[0],q[2]-p[2])/.13));for(const v of[.1,.88])mince([[p[0],p[1]+v,p[2]],[q[0],q[1]+v,q[2]]],.014,fer,4);fin(()=>{for(let i=0;i<=n;i++){const t=i/n,x=p[0]+(q[0]-p[0])*t,w=p[2]+(q[2]-p[2])*t,y=p[1]+(q[1]-p[1])*t;mince([[x,y+(i%n?.1:0),w],[x,y+.88,w]],i%n?.008:.016,fer,4)}})};
  g(M.V(a+.05,ys,.1),M.V(a+.05,ys,k1-.05));g(M.V(a+.05,ys,k1-.05),M.V(z-.02,ys,k1-.05));g(M.V(z-.02,ys,k1-.05),M.V(z+.95,1682.72,k1-.05));X.choc(M,[[a,.1],[a,k1],[z,k1],[z+.95,k1]],1682,ys+.9)},
 // ------------------------------------------------ 2055 : garage-atelier de demi-rondins, porte à enroulement grise, porte de bois miel
 vi_garage(){graine(2055);const B='#64372a',P='#5a3226',F='#a4682f',Y=1686.36,M=m(0),O=outils(K,M),{b}=O,L=M.L,G={u:.72,w:3.3,y:1686.2,h:2.18},E={u:6.62,w:1.12,y:Y+.05,h:1.95};
  const rond=(N,T,y0,ho)=>{const p=.17,t=haut(N,.08);for(let y=y0;;y+=p){let a=.02,z=N.L-.02;while(a<z&&t(a)<y+p*.6)a+=.05;while(z>a&&t(z)<y+p*.6)z-=.05;if(z-a<.1)break;let S=[[a,z]];for(const h of ho)if(y+p>h.y+.02&&y<h.y+h.h-.02)S=S.flatMap(([s,e])=>[[s,Math.min(e,h.u-.1)],[Math.max(s,h.u+h.w+.1),e]]).filter(([s,e])=>e-s>.05);
    for(const[s,e]of S){const c=T.va(B,.2),q=[[0,.012],[.045,.05],[.125,.05],[p-.004,.012]];for(let i=1;i<4;i++)Q(N.V(s,y+q[i-1][0],q[i-1][1]),N.V(e,y+q[i-1][0],q[i-1][1]),N.V(e,y+q[i][0],q[i][1]),N.V(s,y+q[i][0],q[i][1]),BOIS,sc(c,[.72,1,1.06][i-1]))}}};
  for(const i of[0,1,2,3])rond(m(i),outils(K,m(i)),i===0?1685.3:i===3?1686.1:1682.6,i?[]:[G,E]);
  // porte à enroulement
  b(G.u,G.w,.0,.012,G.y,G.y+G.h,METAL,'#2f383f');fin(()=>{for(let v=0;v<G.h-.03;v+=.09)b(G.u+.03,G.w-.06,.012,.024,G.y+v+.006,G.y+Math.min(G.h,v+.084),METAL,O.va('#46525b',.08))});for(const u of[G.u-.1,G.u+G.w])b(u,.1,.0,.075,G.y-.4,G.y+G.h,BOIS,P);
  // porte de bois : dormant large, panneaux, ovale vitré
  for(const u of[E.u-.16,E.u+E.w])b(u,.16,.0,.1,E.y,E.y+E.h,BOIS,F);b(E.u-.22,E.w+.44,.0,.13,E.y+E.h,E.y+E.h+.15,BOIS,F);b(E.u,E.w,.0,.05,E.y,E.y+E.h,BOIS,'#9a5f2a');for(const[u,w,v,h]of[[.12,.38,.14,.62],[.62,.38,.14,.62],[.12,.88,.9,.9]])b(E.u+u,w,.05,.068,E.y+v,E.y+v+h,BOIS,O.va('#ab6e34',.1));
  {const c=[E.u+E.w/2,E.y+1.36],p=j=>M.V(c[0]+Math.cos(j*Math.PI/6)*.13,c[1]+Math.sin(j*Math.PI/6)*.22,.075);for(let i=0;i<12;i+=2)Q(M.V(...c,.075),p(i),p(i+1),p(i+2),METAL,lin('#8d7a58'))}b(E.u+.05,.03,.068,.12,E.y+.95,E.y+1.08,METAL,'#8a8478');b(E.u-.2,E.w+.4,.0,.4,Y-.3,E.y,CIMENT,'#a7a39a');
  // ossature : poteaux d'angle, poinçon, sablière, pannes et contrefiches courbes de l'avant-toit
  for(const u of[-.02,L-.18])b(u,.2,.0,.1,u<1?1684.6:1686,haut(M,.2)(u+.1),BOIS,P);b(L/2-.11,.22,.0,.1,1688.62,haut(M,.25)(L/2),BOIS,P);b(0,L,.0,.09,1688.48,1688.64,BOIS,P);
  for(const u of[.1,2.2,L/2,6.25,L-.1]){const h=K.yR(...M.at(u,.3))-.2;b(u-.1,.2,.0,.82,h-.24,h-.02,BOIS,O.va(P,.1));console_(M,u,h-1.05,h-.22,.6,P,.13)}
  for(const i of[1,3]){const N=m(i);gout(N,-.8,N.L+.35,K.yR(...N.at(N.L/2,.3))-.12,.5,'#5a3a30')}descente(m(3),.12,1686.4,1689.1,'#5a3a30');
  // dalle devant le passage, pilier de pierre à boîte aux lettres, garde-corps gris à croix
  const s=(u,k)=>K.hAt(...M.at(u,k));b(L,1.9,-2.2,.6,Y-.5,Y,CIMENT,'#b9b5aa');pas(M,L,1.9,-2.2,.6,Y);neige(M,L+.05,1.8,-2.1,.5,Y,.05);
  {const u=10.15,k=.95,y=Math.min(Y,s(u,k));b(u-.27,.54,k-.27,k+.27,y-.4,y+1.0,PIERRE,'#8f877a');fin(()=>{for(const W of[{V:(a,y,e=0)=>M.V(u-.27+a,y,k+.27+e)},{V:(a,y,e=0)=>M.V(u-.27-e,y,k-.27+a)},{V:(a,y,e=0)=>M.V(u+.27+e,y,k+.27-a)}])moellons(W,.01,.53,()=>y-.1,()=>y+1,.24,['#a0978a','#837b6e','#b3a995'],{e:.04,g:.025})});b(u-.32,.64,k-.32,k+.32,y+1,y+1.05,CIMENT,'#9d978b');
   b(u-.2,.4,k-.16,k+.16,y+1.05,y+1.32,BOIS,'#8a5a2c');const r=y+1.52,e=y+1.3;for(const g of[-1,1]){const A=M.V(u,r,k+.25),D=M.V(u,r,k-.25),f=M.V(u+g*.29,e,k+.25),h=M.V(u+g*.29,e,k-.25);g>0?pan(A,f,h,D,.03,BOIS,lin('#9a6630'),lin('#7a4d24')):pan(f,A,D,h,.03,BOIS,lin('#9a6630'),lin('#7a4d24'))}
   const g='#5b626a',X2=(p,h)=>{const n=p.map(q=>s(...q)),y0=Math.max(Y-.25,Math.min(...n));croix(M,O,p,y0,h,g,{pas:1.25});X.choc(M,p,y0-.5,y0+h)};X2([[L+.1,-2.1],[L+1.85,-2.1]],.95);X2([[L+1.85,-2.1],[L+1.85,.55]],.95);X2([[u+.3,k+.05],[u+1.55,k+.75]],.95);X2([[u+1.55,k+.75],[u+2.6,k+2.1]],.95)}
  },
 // ------------------------------------------------ 2058 : abri à voitures ouvert sur la rue, bardage clair, toit de bac acier
 vi_carport(){graine(2058);const C='#8a6238',P='#7a5432',M=m(0),O=outils(K,M),{b}=O,L=M.L,Y=1687.42,D=5.0,y=u=>K.yR(...M.at(u,2.5))-.16;
  // dalle à hauteur de rue, soubassement de pierre
  b(0,L,.0,D,Y-.32,Y,CIMENT,'#8d8a85');pas(M,0,L,0,D,Y);for(const u of[0,L-.3])b(u,.3,.0,D-.05,1680.6,Y-.32,PIERRE,'#8f897c');b(0,L,D-.35,D-.05,1683.5,Y-.32,PIERRE,'#8f897c');
  // sous-face du toit, chevrons
  const n=6;for(let i=0;i<n;i++){const a=-.45+(L+.9)*i/n,z=-.45+(L+.9)*(i+1)/n,r=u=>K.yR(...M.at(Math.min(L+.4,Math.max(-.4,u)),2.5))-.1;Q(M.V(z,r(z),0),M.V(a,r(a),0),M.V(a,r(a),D+.1),M.V(z,r(z),D+.1),BOIS,lin('#6d4c2e'))}
  for(const k of[.15,1.65,3.2,D-.12]){const e=k>4?.24:.2;poutre(M,[[-.4,y(-.35)-.02],[L/2,y(L/2)-.02],[L+.4,y(L+.35)-.02]],e,k-.08,k+.08,P)}
  for(const u of[0,3.6,L/2,7.9,L])mince([M.V(u,y(u)-.22,0),M.V(u,y(u)-.22,D+.1)],.08,P,4);
  // poteaux, entrait et poinçon du pignon ouvert
  const yt=1690.08;for(const u of[.12,3.75,7.75,L-.12])b(u-.1,.2,D-.25,D-.05,Y,yt,BOIS,O.va(P,.12));for(const u of[.12,L-.12])for(const k of[1.7,3.3])b(u-.09,.18,k-.09,k+.09,Y,y(u)-.2,BOIS,O.va(P,.12));b(-.1,L+.2,D-.27,D-.03,yt,yt+.24,BOIS,P);b(L/2-.1,.2,D-.22,D-.06,yt+.24,y(L/2)-.1,BOIS,P);
  for(const s of[-1,1])poutre(M,[[L/2+s*.1,yt+.3],[L/2+s*2.7,y(L/2+s*2.7)-.18]],.16,D-.22,D-.08,P);
  bardage({...M,V:(u,h,k=0)=>M.V(u,h,k+D-.3)},O,.1,L-.1,yt+.2,u=>y(u)-.05,C,{p:.18});
  // lisses de garde-corps sur les côtés, au-dessus du vide
  for(const u of[.05,L-.05])for(const v of[.35,.7,1.05])b(u-.03,.06,.05,D-.15,Y+v,Y+v+.12,BOIS,O.va(C,.2));X.choc(M,[[0,0],[0,D]],Y-1,Y+1.1);X.choc(M,[[L,0],[L,D]],Y-1,Y+1.1);
  // bardage horizontal du mur du fond et du côté ouest
  clins(M,O,.02,L-.02,Y+.02,haut(M,.12),.012,C,{p:.15});{const N=m(3),T=outils(K,N),ho=[{u:1.2,w:.5,y:1687.8,h:1.5},{u:2.3,w:1.05,y:1688.05,h:1.05}];clins(N,T,.02,N.L-.02,1684.4,haut(N,.1),.012,C,{p:.15,ho});for(const h of ho){for(const u of[h.u-.09,h.u+h.w])T.b(u,.09,.0,.05,h.y-.06,h.y+h.h+.06,BOIS,P);T.b(h.u-.09,h.w+.18,.0,.05,h.y+h.h,h.y+h.h+.09,BOIS,P);T.b(h.u-.09,h.w+.18,.0,.07,h.y-.08,h.y,BOIS,P)}for(const u of[.02,4.6,9.2,N.L-.16])T.b(u,.14,.0,.06,1684.4,haut(N,.2)(u+.07),BOIS,P)}},
 // ------------------------------------------------ 1068 : lanterneau, auvent de l'entrée, rampe courbe de béton blanc, garde-corps de bois
 vi_rampe(){graine(1068);const M=m(0),O=outils(K,M),{b}=O,BL='#dedbd3',BE='#cdcac1',GB='#8c6d4e',Y=1688.3;
  // clins des deux teintes : rouge brun, pignon gris brun
  const D=[[3.75,0,.85,2.05],[5.85,.95,1.05,1.15],[9.6,.95,1.05,1.15],[13.1,0,.85,2.05],[16.3,.95,1.1,1.15],[22.5,0,1.1,2.1],[23.95,0,1.35,2.15],[26.75,.95,1.05,1.15],[29.9,.95,1.1,1.15],[32.95,.95,1.1,1.15],[35.5,0,.9,2.05],[39.3,.95,1.2,1.15]].map(([u,y,w,h])=>({u:u-.05,w:w+.1,y:Y+y-.05,h:h+.1})),t=haut(M,.06);
  clins(M,O,.02,18.0,Y-.1,t,.01,'#7c4428',{ho:D,p:.21});clins(M,O,18.0,25.9,Y-.1,t,.02,'#6f5545',{ho:D,p:.21});clins(M,O,25.9,M.L-.02,Y-.1,t,.01,'#7c4428',{ho:D,p:.21});b(.02,M.L-.04,.0,.05,1687.4,Y-.1,CREPI,'#d6d0c4');
  for(const u of[17.9,25.8])descente(M,u,Y-.1,1691.1,'#6b5a4c');for(const h of D)if(h.h<1.3)b(h.u,h.w,.02,.09,h.y-.05,h.y,METAL,'#b9b4a8');
  // auvent de tôle sur l'entrée
  {const a=22.0,z=25.75,k=1.15,c=lin('#a5a097');pan(M.V(a,1690.72,k),M.V(z,1690.72,k),M.V(z,1691.12,.03),M.V(a,1691.12,.03),.07,METAL,c,lin('#5f4a3b'));neige(M,a+.05,z-a-.1,.15,k-.1,1690.95,.06);for(const u of[a+.15,z-.15])mince([M.V(u,1689.95,.05),M.V(u,1690.66,k-.15)],.05,'#5f4a3b',4)}
  // lanterneau blanc à trois grilles
  {const u=20.4,k=-7.1,y0=1693.0,y1=1695.6;b(u-2.5,5,k-.8,k+.8,y0,y1,CREPI,BL);b(u-2.6,5.2,k-.9,k+.9,y1,y1+.1,METAL,'#b9b6ae');neige(M,u-2.5,5,k-.8,k+.8,y1+.1,.08);for(let i=0;i<3;i++){const a=u-2.2+i*1.5;b(a,1.35,k+.8,k+.83,1693.95,1695.35,METAL,'#3d4346');fin(()=>{for(let j=0;j<11;j++)b(a+.04,1.27,k+.83,k+.85,1693.99+j*.123,1694.07+j*.123,METAL,'#5a6063')})}}
  // rampe : axe [x, z, demi-largeur], sol de béton posé sur le relief
  const R=[[-1171.4,-1312.2,5.6],[-1171,-1309.6,4.1],[-1169.6,-1307.2,2.7],[-1167.2,-1305.9,2.1],[-1164.6,-1306.1,2],[-1161.6,-1307.6,2],[-1158.4,-1308.4,2],[-1155.3,-1307.7,2],[-1153,-1306,2],[-1151.9,-1304.2,1.9]],YR=[1689.1,1688.6,1688.1,1687.75,1687.4,1686.95,1686.55,1686.2,1685.9,1685.72],W=chemin(MO,R),S=[0];for(let i=1;i<R.length;i++)S.push(S[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));const l=W.L,wd=s=>li(R.map((r,i)=>[S[i],r[2]]),s),yr=(s,e)=>{const p=W.V(s,0,e);let h=-1e9;for(const[a,b]of[[0,0],[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])h=Math.max(h,K.hAt(p[0]+a,p[2]+b));return Math.max(li(YR.map((y,i)=>[S[i],y]),s)-.05,h+.05)};
  const N=64;for(let i=0;i<N;i++)for(let j=0;j<6;j++){const v=(i,j)=>{const s=l*i/N,e=wd(s)*(j/3-1),p=W.V(s,0,e);return[p[0],yr(s,e),p[2]]},a=v(i,j),c=v(i+1,j),d=v(i+1,j+1),f=v(i,j+1);const h=(c[0]-a[0])*(f[2]-a[2])-(c[2]-a[2])*(f[0]-a[0])<0;quad(...(h?[a,c,d,f]:[a,f,d,c]),11,sc(H(BE),.94+.1*rn()))}
  // mur extérieur bas, mur côté parking surmonté de barreaux ; bout ouvert sous la dalle
  const cote=(g,s0,s1,n)=>[...Array(n+1)].map((_,i)=>{const s=s0+(s1-s0)*i/n,p=W.V(s,0,g*(wd(s)+.12));return[p[0],p[2],s]}),bois=(p,y,h=1)=>rampe(MO,p,y,h,GB,plat,{p:.16,pot:1.6});
  {const q=cote(-1,S[3],l,16),T=q.map(p=>[p[0],p[1],Math.min(1688.05,li(YR.map((y,i)=>[S[i],y]),p[2])+.95)]),e=muret(MO,T,1684.6,.2,CREPI,BL)}
  {const q=cote(1,S[2],l,18),T=q.map(p=>[p[0],p[1],1688.3]);muret(MO,T,1684.6,.2,CREPI,BL);bois(q.map(p=>[p[0],p[1]]),()=>1688.3)}
  // accès : mur blanc le long du bord ouest, retour côté rue et son garde-corps
  muret(MO,[[-1179.3,-1311.9,1689.75],[-1176.2,-1309.3,1689.75],[-1172.7,-1305.9,1689.3]],1686.5,.22,CREPI,BL);bois([[-1172.7,-1305.9],[-1171.3,-1304.4]],()=>1688.25);
  bois([[-1165.5,-1312.7],[-1168.1,-1309.7],[-1167.2,-1308.1],[-1165.6,-1308.3]],s=>Math.max(1688.0,1689.0-s*.12));
  X.choc(MO,[[-1165.5,-1312.7],[-1168.1,-1309.7],[-1167.2,-1308.1]],1686.5,1689.9)},
 // ------------------------------------------------ 2062 : terrasse de planches au-dessus de la rue, enrochement, entrée du garage
 vi_residence(){graine(2062);const M=m(6),O=outils(K,M),{b}=O,L=M.L,C='#7a3f29',G='#8a5038',k=2.3,Y=1682.62,s=(u,k)=>K.hAt(...M.at(u,k)),PA={u:.45,w:2.7,y:1676.75,h:2.2};
  // corps de la terrasse et platelage
  b(-1,24.6,.0,k-.06,1676.2,Y-.05,CIMENT,'#6f665c');b(-1,24.6,.0,k+.06,Y-.05,Y,BOIS,'#8d7a66');pas(M,-1,24.6,0,k,Y);neige(M,-.95,24.5,.1,k-.1,Y,.06);
  // planches verticales, couvre-joints, porte de garage claire
  const bas=u=>Math.max(1676.3,s(u,k+.4)-.3);{let u=-1;while(u<23.58){const w=.19,h=u+w>PA.u&&u<PA.u+PA.w,y=h?PA.y+PA.h:bas(u);b(u+.004,w-.008,k-.05,k-.012*rn(),y,Y-.06,BOIS,O.va(u>13?'#6b4a36':C,.32));u+=w}}
  b(-1,24.6,k-.03,k+.03,Y-.16,Y-.04,BOIS,O.va(G,.1));b(PA.u,PA.w,k-.3,k-.25,PA.y,PA.y+PA.h,METAL,'#dedcd6');fin(()=>{for(let i=0;i<13;i++)b(PA.u+.03+i*.206,.012,k-.25,k-.24,PA.y+.05,PA.y+PA.h-.05,METAL,'#aaa79f')});for(const u of[PA.u-.12,PA.u+PA.w])b(u,.12,k-.3,k+.03,PA.y-.3,PA.y+PA.h+.12,CREPI,'#d5cfc2');b(PA.u-.12,PA.w+.24,k-.3,k+.03,PA.y+PA.h,PA.y+PA.h+.12,CREPI,'#d5cfc2');
  // grilles d'aération
  for(const[u,w]of[[9.0,1.7],[20.9,1.8]]){b(u,w,k-.02,k+.015,1681.75,1682.05,BOIS,'#2b211b');fin(()=>{for(let i=0;i<4;i++)b(u,w,k+.015,k+.03,1681.78+i*.07,1681.81+i*.07,BOIS,'#7a5a44')})}
  // garde-corps à lisses, puis mur de béton clair jusqu'au 2069
  lisses(M,O,[[-.95,.1],[-.95,k-.06],[23.55,k-.06]],Y,[.1,.34,.58,.92],G,'#6e4030',{h:.13,H:1.04,pas:1.75});
  {const p=[[23.6,2.2],[28,1.6],[32.2,.95]];muret(M,p.map(q=>[...q,1682.75]),1678.2,.24,CREPI,'#dcd7cb','#c9c3b6');claire(M,p,()=>1682.8,1.0,'#7a4e36',{li:[[.9,.1,.04],[.62,.1,.03],[.34,.1,.03]]})}
  X.choc(M,[[-1,.1],[-1,k],[23.6,k]],1676,Y+1.05);
  // enrochement : gros blocs gris en arc, terre et herbes dessus
  const p=[[8.6,2.75],[10.2,3.35],[13,3.7],[17,4.0],[22,4.35],[27,4.3],[31.5,3.9],[34,3.3]],h=t=>li([[0,1678.1],[1.6,1678.9],[4.5,1679.9],[8.5,1680.6],[13.5,1680.95],[18.5,1680.7],[23,1680.2],[25.8,1679.5]],t);
  murL(M,p,h,.82,['#8f8f8c','#a3a19a','#7d7f80','#b0a894','#6f7376','#989286'],{e:.3,g:.07,j:'#4f4a42',ep:.5});
  const W=chemin(M,p),n=26;for(let i=0;i<n;i++){const v=(t,e)=>{const s0=W.L*t/n,a=W.V(s0,0,-.3),u=p[0][0]+(p[7][0]-p[0][0])*t/n,B=M.V(u,0,u<23.6?k-.02:li([[23.6,2.2],[28,1.6],[32.2,.95],[34,.7]],u)+.1),q=e?B:a;return[q[0],h(s0)+(e?.45:.02),q[2]]};quad(v(i,0),v(i+1,0),v(i+1,1),v(i,1),11,sc(H(i%3?'#75735a':'#7f8558'),.9+.2*rn()))}},
 // ------------------------------------------------ garage crépi devant le 1022, son escalier et le long mur de pierre couvert de lierre
 vi_mur(){graine(1022);const M=m(2),O=outils(K,M),{b}=O,L=M.L,E='#c4ae8c',S=['#8a857c','#757168','#9a9488','#6a665e','#a39a8a'],G={u:2.35,w:2.05,y:1683.2,h:2.25};
  // façade avancée jusqu'à la cour, percée de la porte ; partie droite brute
  b(0,G.u,.0,.3,1682.6,1686.35,CREPI,E);b(G.u+G.w,L-G.u-G.w,.0,.3,1682.6,1686.35,CREPI,'#a58474');b(G.u,G.w,.0,.3,G.y+G.h,1686.35,CREPI,E);b(-.03,L+.06,.0,.33,1686.35,1686.72,CREPI,E);neige(M,0,L,.02,.3,1686.72,.05);X.choc(M,[[0,.3],[G.u,.3]],1682.6,1686.7);X.choc(M,[[G.u+G.w,.3],[L,.3]],1682.6,1686.7);
  for(let j=0;j<5;j++)b(G.u+.02,G.w-.04,.02,.07,G.y+.01+j*.448,G.y+.444+j*.448,METAL,O.va('#4b4845',.08));b(G.u-.02,.1,.07,.34,G.y,G.y+G.h,CIMENT,'#9f988c');b(G.u+G.w-.08,.1,.07,.34,G.y,G.y+G.h,CIMENT,'#9f988c');b(G.u,G.w,-.02,.55,1682.7,G.y,CIMENT,'#8f8b84');
  fin(()=>{for(const[a,z]of[[G.u-.3,G.u-.04],[G.u+G.w+.04,G.u+G.w+.36]])moellons({V:(s,y,e=0)=>M.V(s,y,.3+e)},a,z,()=>1683.3,()=>1685.2,.2,['#a58f70','#8a765c','#b8a588'],{e:.03,g:.025})});
  // marches claires à gauche
  volK(M,O,-1.75,1.4,.6,1683.35,13,-1,.33,.172,'#cfccc3',1682.6);mince([M.V(-1.85,1684.1,.6),M.V(-1.85,1686.3,-3.6)],.022,'#6d6a64');for(const i of[0,1,2,3])mince([M.V(-1.85,1683.3+i*.7,.5-i*1.33),M.V(-1.85,1684.15+i*.7,.5-i*1.33)],.02,'#6d6a64');
  // mur de soutènement de pierre jusqu'au petit chalet
  const p=[[L-.05,.55],[8.7,1.7],[11.3,2.55],[14.4,3.2],[18.25,3.9]],h=t=>li([[0,1686.2],[2.6,1685.75],[6,1685.35],[12.4,1685.25]],t),W=murL(M,p,h,.44,S,{e:.08,g:.035,j:'#5d5850',ep:.5});
  // tiges de lierre qui pendent
  fin(()=>{for(let i=0;i<46;i++){const s=1.2+rn()*(W.L-2.4),y=h(s)+.05,l=.5+rn()*1.3;mince([W.V(s,y,.02),W.V(s+(rn()-.5)*.3,y-l*.5,.12),W.V(s+(rn()-.5)*.5,y-l,.1)],.012,O.va('#5a4a3c',.3),3)}})},
 // ------------------------------------------------ immeuble neuf à droite de la chapelle : fermes de bois sous les deux pignons
 vi_neuf(){graine(1313);const C='#a86f3c';for(const[i,D]of[[4,1.3],[2,1.4]]){const M=m(i),O=outils(K,M),{b}=O,L=M.L,y=u=>K.yR(...M.at(Math.min(L-.02,Math.max(.02,u)),.4))-.14,c=i===4?L/2:7.9,a=Math.max(0,c-7.8),z=Math.min(L,c+7.8),e=.24,yb=Math.max(y(a),y(z))-.42;
   for(const[k0,k1]of[[D-.3,D-.12]]){poutre(M,[[a,y(a)-.05],[c,y(c)-.05]],e,k0,k1,C);poutre(M,[[c,y(c)-.05],[z,y(z)-.05]],e,k0,k1,C);poutre(M,[[a,yb],[z,yb]],e,k0,k1,C);b(c-.1,.2,k0,k1,yb,y(c)-.1,BOIS,C);for(const s of[-1,1]){const q=(s<0?c-a:z-c)*.5;poutre(M,[[c+s*.1,yb+.15],[c+s*q,y(c+s*q)-.15]],.18,k0,k1,C);poutre(M,[[c+s*q,yb],[c+s*q,y(c+s*q)-.12]],.16,k0,k1,C)}}
   for(const u of[a+.12,z-.12])b(u-.11,.22,D-.32,D-.1,i===4?1688.65:1694.45,yb,BOIS,C);for(const u of[a+.1,(a+c)/2,c,(z+c)/2,z-.1])b(u-.08,.16,.0,D,y(u)-.36,y(u)-.16,BOIS,O.va(C,.1));
   bardage(M,O,.05,L-.05,yb+.1,y,'#96683c',{p:.18,k:.03})}
  // cage arrondie de béton à joints horizontaux devant le soubassement, garde-corps de fer dessus
  {const M=m(2),R=2.35,c=6.0,k0=3.15,n=14,y0=1682.6,y1=1688.75,p=(a,y,r=R)=>M.V(c-Math.cos(a)*r,y,k0+Math.sin(a)*r),k=lin('#a5a298');for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n;for(let y=y0;y<y1-.05;y+=.44){const z=Math.min(y1,y+.44),q=sc(k,.92+.16*rn());Q(p(a,y+.03),p(b,y+.03),p(b,z),p(a,z),CIMENT,q);Q(p(a,y,R-.02),p(b,y,R-.02),p(b,y+.03),p(a,y+.03),CIMENT,sc(k,.5))}Q(M.V(c,y1,k0),p(a,y1),p((a+b)/2,y1),p(b,y1),CIMENT,k);quad(M.V(c,y1+.05,k0),p(a,y1+.05),p((a+b)/2,y1+.05),p(b,y1+.05),SN,[.86,.89,.93])}
   for(const v of[.35,.7,1.02])mince([...Array(n+1)].map((_,i)=>p(Math.PI*i/n,y1+v,R-.08)),.018,'#8b8f92',4);for(let i=0;i<=n;i+=2)mince([p(Math.PI*i/n,y1,R-.08),p(Math.PI*i/n,y1+1.02,R-.08)],.018,'#8b8f92',4);X.choc(M,[...Array(8)].map((_,i)=>[c-Math.cos(Math.PI*i/7)*R,k0+Math.sin(Math.PI*i/7)*R]),y0,y1+1)}}};
};
