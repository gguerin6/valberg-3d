// Valberg, rue Saint-Jean, secteur F : 718, 1640 (gîtes à loggias), 717, 716 et son garage, 2623 et ses garages (2658), 671, 1665.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,PT=9,HP=2,ZINC='#8b8f90';
export const R={};
export const H=0;
export const dessine=(g,Y)=>{};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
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
   for(const n of no)if((n.r??1)<.05){const D=[[n.s-n.w/2-c[0],1,0,n.s-n.w/2],[c[0]-n.s-n.w/2,-1,0,-n.s-n.w/2],[n.y-c[1],0,1,n.y],[c[1]-n.y-n.h,0,-1,-n.y-n.h]].sort((a,b)=>b[0]-a[0])[0];if(D[0]>0)p=coupe(p,D[1],D[2],D[3]-.05)}
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;p=p.flatMap((q,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],m=(z,t)=>[q[0]+(z[0]-q[0])*t,q[1]+(z[1]-q[1])*t],d=(Math.hypot(a[0]-q[0],a[1]-q[1])<.05||Math.hypot(b[0]-q[0],b[1]-q[1])<.05);return d?[q]:[m(a,.24),m(b,.24)]});pierre(W,p,(o.e??.06)*(.45+.4*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
  for(const n of no)claveaux(W,n,o.cl??cols,o.lc??.16,(o.e??.06)+.03)};
 const claveaux=(W,n,cols,l,e)=>{const R=n.w/2,N=Math.max(5,Math.round(Math.PI*(R+n.r)/2/.16)),k=()=>sc(lin(cols[rn()*cols.length|0]),.85+.35*rn()),P=(a,x)=>[n.s-Math.cos(a)*(R+x),n.y+n.h+Math.sin(a)*(n.r+x)];
  for(let i=0;i<N;i++){const a=i/N*Math.PI+.03,b=(i+1)/N*Math.PI-.03,q=l*(.85+.35*rn());pierre(W,[P(b,-.01),P(a,-.01),P(a,q),P(b,q)],e,k())}
  for(const s of[-1,1])for(let y=n.y;y<n.y+n.h-.05;y+=.2){const q=l*(.8+.5*rn()),x=n.s+s*(R-.01),z=x+s*q,h=Math.min(y+.185,n.y+n.h);pierre(W,s>0?[[x,y],[z,y],[z,h],[x,h]]:[[z,y],[x,y],[x,h],[z,h]],e,k())}pierre(W,[[n.s-R-.1,n.y-.1],[n.s+R+.1,n.y-.1],[n.s+R+.1,n.y],[n.s-R-.1,n.y]],e+.04,k())};
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const ferme=(O,h,c,o={})=>{const w=h.w/2;for(const s of[0,1])O.volet(h.u+.01+s*w,w-.015,h.y+.01,h.h-.02,o.k??-.05,c,{p:o.p??.12,pent:s?-1:1,bar:o.bar})};
 const ouvre=(O,h,l,c,o={})=>{const y=h.y-.02,H=h.h+.04;if(o.g!==0)O.volet(h.u-l-.02,l,y,H,.045,c,{p:.13,pent:1});if(o.d!==0)O.volet(h.u+h.w+.02,l,y,H,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,c,o);
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const vieux=(P,u0,u1,y0,y1,f,s,n)=>{P.use(u0,u1,y0,y1,f,s,n);for(let i=0;i<(u1-u0)*1.6;i++)P.coul(u0+rn()*(u1-u0),y1-.05,.15+rn()*.5,.5+rn()*1.8,f,.18)};
 const auvents=(O,us,y,c,D=.55)=>fin(()=>{for(const u of us)O.b(u-.07,.14,-.02,D,y(u)-.32,y(u)-.14,BOIS,O.va(c,.1))}); // bouts de pannes sous l'avant-toit
 const cadreb=(O,h,c,e=.09)=>{O.b(h.u-e,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u+h.w,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u-e,h.w+2*e,-.02,.03,h.y+h.h,h.y+h.h+e,BOIS,c)};
 const mur=(M,o,E,f,s,plus=()=>{})=>peau(M,{u0:0,u1:M.L,y0:o.y0,top:o.top??haut(M,.08),ho:o.ho,s:o.s??70,ret:E,dessin:P=>{P.bo(-1,o.y0-1,M.L+2,30,E);vieux(P,0,M.L,o.y0+1,o.yt,f,s,o.n??.8);for(const h of o.ho)P.coul(h.u-.05,h.y-.05,h.w+.1,.8,f,.25);plus(P)}});
 const garde=(M,O,u,w,k,y,h,c,o={})=>{const e=o.e??.05,p=o.p??.15,l=o.l??.1,{b}=O;b(u,w,k-.07,k+.03,y+h-.06,y+h,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+.08,y+.15,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+h-.2,y+h-.13,BOIS,O.va(c,.1));for(const x of o.po??[])b(x-.05,.1,k-.07,k+.03,y-.02,y+h,BOIS,o.cp??c);
  fin(()=>{for(let x=u+p/2;x<u+w-l/2;x+=p)b(x-l/2,l,k,k+.025,y+.02,y+h-.07,BOIS,O.va(c,.25))});
  if(o.ret)for(const[x,s]of[[u,-1],[u+w,1]].filter((_,i)=>o.ret===1||o.ret===2+i)){b(x-.03,.06,o.k0??0,k,y+h-.06,y+h,BOIS,O.va(c,.1));b(x-.03,.06,o.k0??0,k,y+.08,y+.15,BOIS,O.va(c,.1));fin(()=>{for(let q=(o.k0??0)+p/2;q<k-l/2;q+=p)b(s<0?x-.025:x,.025,q-l/2,q+l/2,y+.02,y+h-.07,BOIS,O.va(c,.25))})}};
 const planche=(O,h,c,o={})=>{const n=o.v??1,w=h.w/n;for(let i=0;i<n;i++){O.ais(h.u+.01+i*w,w-.02,h.y+.02,h.h-.03,o.k??-.06,c,o.p??.14);for(const f of o.bar??[.15,.8])O.b(h.u+.04+i*w,w-.08,(o.k??-.06),(o.k??-.06)+.025,h.y+h.h*f-.05,h.y+h.h*f+.05,BOIS,O.va(c,.1))}};
 const bardage=(M,O,u0,u1,y0,t,c,o={})=>{const p=o.p??.16,k=o.k??.03;for(let u=u0;u<u1-.02;u+=p){const w=Math.min(p-.004,u1-u),a=t(u),b=t(u+w),l=typeof y0==='function'?y0(u+w/2):y0,q=O.va(c,.22);if(Math.min(a,b)<l+.02)continue;Q(M.V(u,l,k),M.V(u+w,l,k),M.V(u+w,b,k),M.V(u,a,k),BOIS,q);fin(()=>{Q(M.V(u,l,0),M.V(u+w,l,0),M.V(u+w,l,k),M.V(u,l,k),BOIS,sc(q,.6))})}};
 const lit=(W,s0,s1,yb,yt,c,no=[],ep=.4)=>{const k=lin(c),U=new Set([s0,s1]);for(let s=s0+.4;s<s1-.05;s+=.4)U.add(s);for(const n of no)for(let i=0;i<=10;i++)U.add(n.s-n.w/2*Math.cos(i/10*Math.PI));const u=[...U].sort((a,b)=>a-b);
  const f=(a,b,y0,y1,y2,y3)=>Q(W.V(a,y0),W.V(b,y1),W.V(b,y2),W.V(a,y3),CIMENT,sc(k,.93+.12*rn()));
  for(let i=1;i<u.length;i++){const a=u[i-1],b=u[i];if(b-a<.003)continue;const c=(a+b)/2,n=no.find(n=>Math.abs(c-n.s)<n.w/2);if(n){f(a,b,yb(a),yb(b),n.y,n.y);f(a,b,vo(n,a),vo(n,b),yt(b),yt(a));const g=sc(lin(n.c??'#5d5348'),.8);Q(W.V(a,n.y,-n.d),W.V(b,n.y,-n.d),W.V(b,vo(n,b),-n.d),W.V(a,vo(n,a),-n.d),PIERRE,g);Q(W.V(a,vo(n,a),-n.d),W.V(b,vo(n,b),-n.d),W.V(b,vo(n,b)),W.V(a,vo(n,a)),PIERRE,sc(g,.75));Q(W.V(a,n.y),W.V(b,n.y),W.V(b,n.y,-n.d),W.V(a,n.y,-n.d),PIERRE,sc(g,1.5))}else f(a,b,yb(a),yb(b),yt(b),yt(a));Q(W.V(a,yt(a)),W.V(b,yt(b)),W.V(b,yt(b),-ep),W.V(a,yt(a),-ep),CIMENT,k)}
  for(const n of no)for(const s of[-1,1]){const x=n.s+s*n.w/2;Q(W.V(x,n.y,-n.d),W.V(x,n.y),W.V(x,n.y+n.h),W.V(x,n.y+n.h,-n.d),PIERRE,sc(lin(n.c??'#5d5348'),.9))}
  for(const s of[s0,s1])Q(W.V(s,yb(s),-ep),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-ep),CIMENT,k)};
 const volee=(M,O,u0,u1,y0,y1,k0,k1,c,o={})=>{const n=Math.max(2,Math.round(Math.abs(y1-y0)/.172)),s=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+s*i,y=y0+(y1-y0)*(i+1)/n,u=Math.min(a,a+s),w=Math.abs(s);O.b(u,w,k0,k1,o.so!=null?Math.min(o.so,y-.3):y-.36,y,o.m??CIMENT,O.va(c,.08));pas(M,u,w,k0,k1,y);neige(M,u+.02,w-.04,k0+.04,k1-.04,y,.04)}};
 // ------- aides propres à ce fichier
 // clins horizontaux entre u0 et u1, de y0 au toit, coupés autour des baies (o.ho) ; o.lim(y) : bords gauche et droit à la hauteur y
 const clins=(M,O,u0,u1,y0,top,k,c,o={})=>{const p=o.p??.17,y1=o.y1??1e9;let yM=-1e9;for(let u=u0;u<=u1+.001;u+=(u1-u0)/40)yM=Math.max(yM,top(u));
  for(let y=y0;y<Math.min(yM,y1)-.03;y+=p){const e=Math.min(p+.004,y1-y),ym=y+e*.6;let[a,b]=o.lim?o.lim(ym):[u0,u1];while(a<b&&top(a)<ym)a+=.04;while(b>a&&top(b)<ym)b-=.04;if(b-a<.06)continue;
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
 // main courante de bois sur poteaux : points [u,k,y du sol]
 const rampeBois=(M,O,p,h,c)=>{const q=p.map(([u,k,y])=>M.V(u,y+h,k));for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],l=Math.hypot(b[0]-a[0],b[2]-a[2])||1,x=[(b[2]-a[2])/l*.035,(a[0]-b[0])/l*.035],k=lin(c),v=(t,s,d)=>[t[0]+x[0]*s,t[1]+d,t[2]+x[1]*s];T2(v(a,1,0),v(b,1,0),v(b,1,-.12),v(a,1,-.12),BOIS,k);T2(v(a,-1,0),v(b,-1,0),v(b,-1,-.12),v(a,-1,-.12),BOIS,k);T2(v(a,1,0),v(b,1,0),v(b,-1,0),v(a,-1,0),BOIS,k)}for(const[u,k,y]of p)O.b(u-.05,.1,k-.05,k+.05,y-.3,y+h-.04,BOIS,c)};
 // console courbe sous l'avant-toit : du mur (y-dy) à la panne (y) avancée de D
 const console_=(M,O,u,y,c,D=.62,dy=1.15,w=.07)=>{const P=[[.03,-dy],[.1,-dy*.62],[.28,-dy*.27],[D,-.06]],k=lin(c),e=.13;for(let i=1;i<P.length;i++){const[a,f]=P[i-1],[b,g]=P[i];for(const s of[-1,1]){const x=u+s*w,q=[M.V(x,y+f,a),M.V(x,y+g,b),M.V(x,y+g-e*.2,b+e),M.V(x,y+f-e*.2,a+e)];T2(...q,BOIS,sc(k,.9))}Q(M.V(u-w,y+f-e*.2,a+e),M.V(u+w,y+f-e*.2,a+e),M.V(u+w,y+g-e*.2,b+e),M.V(u-w,y+g-e*.2,b+e),BOIS,k)}O.b(u-w-.01,2*w+.02,0,D+.12,y-.06,y+.12,BOIS,O.va(c,.1))};
 // garde-corps à lisses de bois et montants de métal
 const lisses=(M,O,p,y,ys,c,cm,o={})=>{const W=chemin(M,p),q=(a,b,v,h)=>{const k=O.va(c,.2);T2(W.V(a,y+v,.02),W.V(b,y+v,.02),W.V(b,y+v+h,.02),W.V(a,y+v+h,.02),BOIS,k)};for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);for(const v of ys){q(s+1e-3,s+l-1e-3,v,o.h??.1)}const n=Math.max(1,Math.round(l/(o.pas??1.7)));for(let j=0;j<=n;j++){const a=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y,-.02);tube([[a[0],y-.08,a[2]],[a[0],y+(o.H??1.04),a[2]]],.022,cm,0,5)}s+=l}};
 // garde-corps à croix de Saint-André
 const croix=(M,O,p,y,h,c,o={})=>{const W=chemin(M,p),k=lin(c),bar=(a,ya,b,yb,e)=>T2(W.V(a,ya-e),W.V(b,yb-e),W.V(b,yb+e),W.V(a,ya+e),BOIS,k);for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),n=Math.max(1,Math.round(l/(o.pas??1)));for(let j=0;j<n;j++){const a=s+l*j/n+1e-3,b=s+l*(j+1)/n-1e-3;bar(a,y+h,b,y+h,.045);bar(a,y+.07,b,y+.07,.035);bar(a,y+.08,b,y+h-.03,.032);bar(a,y+h-.03,b,y+.08,.032)}for(let j=0;j<=n;j++){const a=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y);tube([[a[0],y-.05,a[2]],[a[0],y+h+.05,a[2]]],.05,c,0,4)}s+=l}};
 // parement de pierres plates en lits minces, percé de baies
 const lits=(M,u0,u1,y0,y1,k,cols,ho=[])=>fin(()=>{for(let y=y0;y<y1-.05;){const e=Math.min(y1-y,.085+.07*rn());for(let u=u0-.3*rn();u<u1-.03;){const l=.28+.5*rn(),a=Math.max(u0,u),b=Math.min(u1,u+l-.008);u+=l;if(b-a<.05||ho.some(h=>b>h.u&&a<h.u+h.w&&y+e>h.y&&y<h.y+h.h))continue;const z=k+.012+.03*rn(),q=sc(lin(cols[rn()*cols.length|0]),.82+.36*rn());Q(M.V(a,y,z),M.V(b,y,z),M.V(b,y+e-.008,z),M.V(a,y+e-.008,z),PIERRE,q);Q(M.V(a,y+e-.008,z),M.V(b,y+e-.008,z),M.V(b,y+e-.008,k),M.V(a,y+e-.008,k),PIERRE,sc(q,1.1))}y+=e}});
 const baie=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,o.k??-.07,c,{v:1,bas:1,...o});
 // bardage de bois en avant du pignon, sur corbeaux : sous-face enduite, joues, baies en retrait
 const caisson=(M,O,u0,u1,y0,k,c,o={})=>{const top=u=>K.yR(...M.at(Math.min(Math.max(u,.02),M.L-.02),k))-.17,ho=o.ho??[];clins(M,O,u0,u1,y0,top,k,c,{ho,p:.165});O.b(u0,u1-u0,0,k,y0-.1,y0,CREPI,o.e);O.b(u0,u1-u0,k,k+.035,y0-.13,y0+.03,BOIS,O.va(c,.1));for(const[u,s]of[[u0,-1],[u1,1]]){const t=top(u);if(t<y0+.1)continue;const q=[M.V(u,y0,0),M.V(u,y0,k),M.V(u,t,k),M.V(u,t,0)];if(s>0)q.reverse();T2(...q,BOIS,lin(c));O.b(u-.05,.1,k,k+.03,y0,t-.05,BOIS,O.va(c,.1))}
  troue(M,0,0,0,0,k+.01,ho,BOIS,c,k-.17,1);for(const h of ho){baie(O,h,'#5a3a2c',{k:k-.12,v:h.v??2,sd:.3});O.b(h.u-.06,h.w+.12,k-.02,k+.06,h.y-.05,h.y,METAL,'#b9b6ae')}for(const u of o.co??[]){O.b(u-.08,.16,0,k+.08,y0-.38,y0-.12,BOIS,O.va(c,.1))}};
 // loggia : dalle saillante, garde-corps de bois à barreaux, refend et stores au fond (R : profondeur du creux)
 const loggia=(M,O,u,w,y,c,o={})=>{const k=o.k??.4;O.b(u-.12,w+.3,0,k+.06,y-.17,y,CIMENT,'#ddd6ca');pas(M,u-.1,w+.25,0,k,y);neige(M,u-.05,w+.16,.04,k,y,.05);garde(M,O,u-.08,w+.22,k,y,1.02,c,{p:.19,l:.055,ret:1,k0:.0,po:[u-.03,u+w*.5,u+w+.1]});if(o.ref!=null){O.b(o.ref,.07,-1.1,.02,y,y+(o.hr??2.05),BOIS,O.va(c,.1))}if(o.pou)O.b(u,w,-.16,-.02,y+o.pou,y+o.pou+.3,BOIS,O.va(c,.1));if(o.st)for(const[a,l]of o.st)for(let v=y+.02;v<y+2.0;v+=.09)O.b(a,l,-1.13,-1.11,v,v+.082,BOIS,O.va('#7a4a2c',.12))};
return{
 // ------------------------------------------------ 718 : gîte à deux loggias, pignon de clins rouge-brun en saillie
 vf_gite(){graine(718);const B='#6e3f30',E='#e8dccb',G='#a4623a',M=m(2),O=outils(K,M),{b}=O,L=M.L;
  caisson(M,O,-.12,L+.1,1711.55,.38,B,{e:E,ho:[{u:3.6,w:1.25,y:1713.05,h:1.4},{u:5.38,w:1.25,y:1713.0,h:1.4}],co:[.15,2.68,7.45,L-.15]});
  loggia(M,O,2.8,4.4,1706.0,G,{ref:4.62,st:[[2.95,1.6],[4.85,1.6]]});loggia(M,O,2.8,4.25,1708.95,G,{ref:4.95,hr:1.95});
  // soupirail à lames, emplacement du panneau blanc laissé nu, porche cintré : seuil et marches qui descendent vers la route
  O.lames(4.12,1.86,1704.82,.66,.05,'#8a4a2c');b(4.06,1.98,0,.05,1705.48,1705.54,BOIS,'#6e3420');fin(()=>{b(7.92,.86,0,.02,1706.28,1706.8,METAL,'#eceae5')});
  volK(M,O,8.68,1.45,0,1704.62,1,1,1.0,0,'#b5b0a6',1703.2);volK(M,O,8.68,1.45,1.0,1704.45,6,1,.31,-.17,'#b5b0a6',1702.9);
  rampeBois(M,O,[[8.76,.35,1704.62],[8.76,1.0,1704.62],[8.76,2.8,1703.5]],.98,G);X.choc(M,[[8.76,.35],[8.76,2.8]],1702.9,1705.4);
  descente(M,.1,1704.2,1711.2,'#dcd8d0',.06);
  // rondins couchés au bord du massif
  for(const[a,z]of[[[-.3,1.5],[1.1,2.5]],[[1.3,2.0],[5.4,3.2]],[[5.4,3.1],[7.2,3.3]],[[7.3,3.1],[8.5,3.4]]]){const y=p=>K.hAt(...M.at(...p))+.07;tube([M.V(a[0],y(a),a[1]),M.V(z[0],y(z),z[1])],.075,'#a08a68',0,6)}
  for(const i of[0,3]){const N=m(i),P=outils(K,N);auvents(P,[.2,N.L/2,N.L-.2],u=>K.yR(...N.at(u,.3)),B,.5)}},
 // ------------------------------------------------ 1640 : même gîte, trois pignons décalés
 vf_gites3(){graine(1640);const B='#5f3a2a',E='#e8dccb',G='#a4623a',b1=m(1),b9=m(9);
  {const M=b1,O=outils(K,M);
   caisson(M,O,-.1,9.0,1711.3,.38,B,{e:E,ho:[{u:3.3,w:.8,y:1712.45,h:.95,v:1}],co:[.1,1.35,5.9,8.6]});
   loggia(M,O,1.2,4.3,1706.2,G,{ref:3.35,pou:1.95});loggia(M,O,1.2,4.3,1708.85,G,{ref:3.35,hr:1.95});
   caisson(M,O,11.5,20.1,1710.8,.38,B,{e:E,co:[11.7,12.6,17.2,19.9]});fin(()=>O.b(15.2,.55,.38,.42,1712.3,1712.85,BOIS,'#4b2c20'));
   loggia(M,O,12,5,1705.2,G,{ref:14.5,pou:1.95});loggia(M,O,12,5,1708.0,G,{ref:14.5,pou:1.95})}
  {const M=b9,O=outils(K,M),L=M.L;
   caisson(M,O,-.05,L+.05,1709.1,.38,B,{e:E,co:[.12,1.2,6.3,L-.15]});fin(()=>O.b(3.25,.58,.38,.42,1710.45,1710.98,BOIS,'#54321f'));
   loggia(M,O,1.5,4.65,1703.75,G,{pou:2.0});loggia(M,O,1.5,4.65,1706.5,G,{pou:2.05})}
  for(const i of[0,3,8]){const N=m(i),P=outils(K,N);auvents(P,[.2,N.L/2,N.L-.2],u=>K.yR(...N.at(u,.3)),B,.5)}},
 // ------------------------------------------------ 717 : chalet brun à grand pignon, palier maçonné, terrasse derrière une clôture de palis
 vf_brun(){graine(717);const E='#ddd3c4',F='#9c9182',S='#ebe4d8',B='#6b4a2a',BR='#643726',M=m(1),O=outils(K,M),{b}=O,L=M.L;
  const W1={u:3.36,w:.76,y:1704.76,h:.54},A={u:3.18,w:1.1,y:1701.95,h:1.05},D1={u:4.9,w:.78,y:1703.45,h:1.95,d:.14},D2={u:5.72,w:.7,y:1703.45,h:1.95},W2={u:7.98,w:.62,y:1704.86,h:.5},P1={u:5.5,w:.82,y:1700.75,h:2.05,d:.14};
  mur(M,{y0:1698.4,yt:1703.7,ho:[W1,A,D1,D2,W2,P1]},E,F,S,P=>{P.use(0,8.5,1699,1703.7,F,S,.5);P.bo(-1,1698,12,1.6,'#8f8577',.3);P.bo(-1,1703.72,9.35,6,'#4a321d');P.bo(8.35,1698,9,12,'#4a2a1e')});
  const ho=[W1,D1,D2,{u:6.5,w:.92,y:1703.4,h:2.05},W2],lam=(a,z,y0,t,c)=>{let u=a;const c1=ho.filter(h=>h.u+h.w>a&&h.u<z).sort((p,q)=>p.u-q.u);for(const h of c1){if(h.u>u)bardage(M,O,u,h.u,y0,t,c);bardage(M,O,h.u,h.u+h.w,h.y+h.h,t,c);if(h.y>y0+.05)bardage(M,O,h.u,h.u+h.w,y0,()=>h.y,c);u=h.u+h.w}bardage(M,O,u,z,y0,t,c)},t=haut(M,.08);
  lam(.02,8.35,1703.75,t,B);bardage(M,O,8.35,L-.02,1703.2,t,BR);b(.0,8.35,0,.06,1703.68,1703.78,BOIS,'#54381f');
  for(const h of[W1,W2]){fenetre(O,h,'#5a3a22',{sd:.35});cadreb(O,h,'#4c3420',.07);b(h.u-.09,h.w+.18,0,.06,h.y-.07,h.y,BOIS,'#4c3420')}
  // fenêtre basse au large cadre brun, volet blanc baissé
  b(A.u,A.w,-.08,-.05,A.y,A.y+A.h,METAL,'#d9d5cb');b(A.u+.08,A.w-.16,-.05,-.035,A.y+.72,A.y+.92,METAL,'#b3aea3');cadreb(O,A,'#5a3222',.11);b(A.u-.11,A.w+.22,0,.03,A.y-.11,A.y,BOIS,'#5a3222');
  planche(O,D1,'#6e2f22');baie(O,D2,'#5a3a24',{sd:.3,bas:9});planche(O,P1,'#5d625f',{bar:[]});b(6.5,.92,0,.03,1703.4,1705.45,CREPI,'#e6decf');fin(()=>b(4.42,.24,0,.02,1703.5,1703.63,METAL,'#6b6b69'));
  // auvent de tuiles brunes au-dessus des portes
  {const a=4.72,z=8.3,k=.95,c='#4c4746';T2(M.V(a,1705.55,k),M.V(z,1705.55,k),M.V(z,1706.1,.03),M.V(a,1706.1,.03),ME,H(c));T2(M.V(a,1705.49,k),M.V(z,1705.49,k),M.V(z,1706.03,.03),M.V(a,1706.03,.03),HP,H('#5a3c26'));b(a,z-a,k-.03,k+.02,1705.44,1705.57,BOIS,'#4a2f1d');neige(M,a+.05,z-a-.1,k-.25,k-.02,1705.6,.05);for(const u of[a+.1,z-.2])tube([M.V(u,1704.95,.04),M.V(u,1705.5,k-.12)],.045,'#4a2f1d',0,4)}
  // palier : dalle, parapet crème au créneau, retour à gauche, portillon bas sous la dalle laissé ouvert
  b(4.62,1.75,.02,1.2,1703.1,1703.45,CIMENT,E);pas(M,4.62,1.75,0,1.2,1703.45);neige(M,4.7,1.55,.05,1.0,1703.45,.05);
  for(const[a,z,y]of[[4.5,5.24,1704.5],[5.24,5.62,1704.02],[5.62,6.3,1704.48]])b(a,z-a,1.18,1.38,1702.95,y,CREPI,S);b(4.5,.18,.02,1.2,1702.95,1704.5,CREPI,S);b(4.5,.12,1.2,1.32,1699.0,1702.95,CREPI,E);
  volee(M,O,8.1,6.36,1701.75,1703.28,.12,1.12,'#b7ae9f',{so:1699.4});
  // mur d'échiffre blanc, creusé entre deux piliers, et ses trois rondins
  {const p=[[6.3,1704.42],[6.55,1703.75],[6.85,1703.05],[7.1,1702.85],[7.25,1703.35],[7.42,1703.95],[8.12,1703.95]];for(let i=1;i<p.length;i++){const[a,f]=p[i-1],[z,g]=p[i],bs=1699.2,k0=1.16,k1=1.36,c=lin(S);Q(M.V(a,bs,k1),M.V(z,bs,k1),M.V(z,g,k1),M.V(a,f,k1),CREPI,c);Q(M.V(z,bs,k0),M.V(a,bs,k0),M.V(a,f,k0),M.V(z,g,k0),CREPI,c);Q(M.V(a,f,k1),M.V(z,g,k1),M.V(z,g,k0),M.V(a,f,k0),CREPI,c)}b(8.02,.12,.95,1.36,1699.2,1703.95,CREPI,S);for(const[a,f,z,g]of[[6.25,1704.38,7.5,1703.98],[6.4,1704.02,7.38,1703.45],[6.55,1703.55,7.2,1702.95]])tube([M.V(a,f,1.26),M.V(z,g,1.26)],.06,'#b6a68c',0,6)}
  X.choc(M,[[4.5,.05],[4.5,1.38],[8.12,1.38]],1699.2,1704.4);
  // pignon : lucarne en demi-lune, flocon de bois clair, épi de faîtage
  {const c=[6.08,1706.12],n=8,k=.075;for(let i=0;i<n;i++){const a=Math.PI*i/n,z=Math.PI*(i+1)/n;Q(M.V(c[0],c[1],k),M.V(c[0]+Math.cos(a)*.25,c[1]+Math.sin(a)*.32,k),M.V(c[0]+Math.cos(z)*.25,c[1]+Math.sin(z)*.32,k),M.V(c[0]+Math.cos(z)*.25,c[1]+Math.sin(z)*.32,k),BOIS,lin('#cdbf9f'))}
   fin(()=>{const o=[6.27,1706.68];for(let i=0;i<3;i++){const a=i*Math.PI/3+Math.PI/2,x=Math.cos(a)*.18,y=Math.sin(a)*.18;tube([M.V(o[0]-x,o[1]-y,.08),M.V(o[0]+x,o[1]+y,.08)],.022,'#c9a45c',0,4);for(const s of[-1,1])for(const d of[-1,1]){const e=a+d*.7;tube([M.V(o[0]+s*x*.55,o[1]+s*y*.55,.08),M.V(o[0]+s*(x*.55+Math.cos(e)*.08),o[1]+s*(y*.55+Math.sin(e)*.08),.08)],.014,'#c9a45c',0,4)}}});
   {const p=M.at(6.3,.6),y=K.yR(...p);tube([[p[0],y-.05,p[1]],[p[0],y+.3,p[1]]],.022,'#7a4630',0,5);tube([[p[0],y+.08,p[1]],[p[0],y+.14,p[1]]],.06,'#7a4630',0,6)}}
  auvents(O,[.15,2.2,4.2,6.27,8.4,10.5,L-.15],u=>K.yR(...M.at(u,.3)),'#4a3020',.55);
  // terrasse dallée, à niveau de la rue, clôture de palis, murets bas au bord de la chaussée
  b(8.35,4.4,.03,3.95,1700.2,1703.4,CIMENT,'#c3b8a4');pas(M,8.35,4.4,.03,3.95,1703.4);neige(M,8.4,4.3,.1,3.85,1703.4,.06);
  {const g=u=>Math.max(1703.36,K.hAt(...M.at(u,4.1))),c='#8a5f3c',a=6.65,z=12.9;for(const u of[a+.05,8.6,10.6,z-.05])b(u-.06,.12,4.02,4.14,g(u)-.3,g(u)+1.0,BOIS,c);for(const v of[.2,.72])for(let u=a;u<z;u+=1.25){const e=Math.min(z,u+1.25);b(u,e-u,4.05,4.09,g(u)+v,g(u)+v+.08,BOIS,O.va(c,.1),g(e)+v,g(e)+v+.08)}
   for(let u=a+.08;u<z-.08;u+=.21){const y=g(u);b(u,.105,4.09,4.115,y+.05,y+.88,BOIS,O.va(c,.2));fin(()=>b(u+.02,.065,4.09,4.115,y+.88,y+.93,BOIS,O.va(c,.2)))}X.choc(M,[[a,4.1],[z,4.1]],1703,1704.5)}
  for(const[a,z]of[[-.4,2.4],[3.55,6.55]])muret(M,[[a,5.6,1703.3],[z,5.6,1703.38]],s=>K.hAt(...M.at(a+s,5.3))-.4,.42,PIERRE,'#a89c88')},
 // ------------------------------------------------ 716 : pignon crème et bois noir, avancée de moellons à deux arches
 vf_arches(){graine(716);const E='#d9d0bf',F='#93897a',S='#e9e2d4',N='#3a332f',PI=['#a39c8f','#8f897d','#b3a793','#9a8f7e','#87837b'],M=m(3),O=outils(K,M),{b}=O,L=M.L;
  const V1={u:3.4,w:.88,y:1717.9,h:1.35},V2={u:5.66,w:1.78,y:1717.7,h:1.4},V3={u:8.49,w:.84,y:1717.7,h:1.35},NI={u:1.48,w:.62,y:1718.35,h:.85,d:.16,fond:'#cfc6b5'};
  mur(M,{y0:1713.4,yt:1721.6,ho:[V1,V2,V3,NI]},E,F,S,P=>{P.poly([[3.4,1720.15],[9.3,1720.15],[8.9,1719.4],[6.9,1719.45],[4.1,1719.5]],'#e6ddcb',.75);for(let s=0;s<2;s++)for(let i=0;i<5;i++){const o=[],c=4.3+s*2.9+i*.42,y=1719.82,g=i%2?1:-1;for(let j=0;j<=16;j++){const a=j/16*5.2,r=.17*(1-j/20);o.push([c+Math.cos(a)*r*g,y+Math.sin(a)*r])}P.trait(o,.03,'#c9bda6',.8)}});
  ferme(O,V1,N);O.volet(V2.u+.01,V2.w/2-.015,V2.y+.01,V2.h-.02,-.05,N,{p:.15,pent:1});O.volet(V2.u+V2.w/2,V2.w/2-.015,V2.y+.01,V2.h-.02,-.05,N,{p:.15,pent:-1});ferme(O,V3,N);
  tube([M.V(1.79,1718.36,-.06),M.V(1.79,1718.62,-.06)],.075,'#e6e1d6',0,7);tube([M.V(1.79,1718.6,-.06),M.V(1.79,1718.74,-.06)],.05,'#e6e1d6',0,7);tube([M.V(1.79,1718.74,-.06),M.V(1.79,1718.86,-.06)],.042,'#e6e1d6',0,7);b(1.4,.78,0,.1,1718.27,1718.35,CIMENT,'#cfc6b6');
  // pignon de clins sombres qui s'évase, bandeau clair, double volet découpé
  clins(M,O,.05,L-.05,1720.6,haut(M,.05),.02,N,{lim:y=>[Math.max(.05,3.03-(y-1720.6)*.5),Math.min(L-.05,9.65+(y-1720.6)*1.2)]});
  for(let i=0;i<4;i++){const y=1720.18+i*.1;b(3.0,6.7,0,.16-i*.03,y,y+.1,CREPI,S)}
  {const D=[[4.92,1720.68],[4.92,1721.55],[5.15,1721.9],[5.75,1721.85],[6.15,1722.1],[6.42,1722.32],[6.7,1722.1],[7.1,1721.85],[7.7,1721.9],[7.92,1721.55],[7.92,1720.68]],c=[6.42,1721.2];for(let i=0;i<D.length;i++){const a=D[(i+1)%D.length],z=D[i];Q(M.V(c[0],c[1],.07),M.V(a[0],a[1],.07),M.V(z[0],z[1],.07),M.V(z[0],z[1],.07),BOIS,O.va('#4a423d',.1))}for(const u of[5.08,6.62])for(const s of[0,1])O.volet(u+s*.59,.57,1720.78,1.05,.11,'#4a423d',{p:.19,pent:s?-1:1});b(6.3,.26,.07,.14,1720.55,1722.0,BOIS,'#443c37')}
  for(const u of[.35,L/2,L-.35])b(u-.1,.2,0,.62,K.yR(...M.at(u,.3))-.42,K.yR(...M.at(u,.3))-.18,BOIS,O.va(N,.1));
  // avancée : mur de moellons, piles montant jusqu'au garde-corps, balcon à dalle grise
  {const k=1.92,a=2.46,z=10.7,yb=1713.3,yd=1717.15,no=[{s:4.97,w:2.33,y:1714.75,h:.45,r:1.16,d:.3,c:'#7d7468'},{s:8.55,w:2.33,y:1714.75,h:.45,r:1.16,d:.3,c:'#7d7468'}],W={V:(s,y,e=0)=>M.V(s,y,k+e)},yt=()=>yd-.25;
   lit(W,a,z,()=>yb,yt,'#8f887c',no,.3);fin(()=>moellons(W,a,z,()=>1714.0,yt,.42,PI,{no,e:.05,g:.035,lc:.2}));
   for(const n of no){O.vitre(n.s-n.w/2,n.w,n.y,n.h+n.r,k-.32,.62);for(const x of[-.3,.3])b(n.s+x-.045,.09,k-.32,k-.24,n.y,vo(n,n.s+x)+.02,BOIS,'#5a4a3e')}
   b(a+1,z-a-2,0,k+.12,yd-.27,yd,CIMENT,'#9b9c9b');pas(M,a+1,z-a-2,0,k,yd);neige(M,a+1.05,z-a-2.1,.05,k-.02,yd,.06);
   for(const[u,w,y]of[[a,1.1,1718.2],[z-1,1.0,1718.1]]){b(u,w,k-.45,k,yd-.3,y,PIERRE,'#958e82');fin(()=>moellons(W,u,u+w,()=>yd-.27,()=>y,.36,PI,{e:.045,g:.03}));b(u-.04,w+.08,k-.5,k+.06,y,y+.06,CIMENT,'#a8a49b');neige(M,u,w,k-.45,k,y+.06,.06)}
   for(const[u,s]of[[a,-1],[z,1]]){const q=[M.V(u,yb,0),M.V(u,yb,k),M.V(u,yd-.02,k),M.V(u,yd-.02,0)];if(s>0)q.reverse();Q(...q,PIERRE,lin('#8f887c'));b(s<0?u:u-.98,.98,0,k-.45,yd-.27,yd,CIMENT,'#9b9c9b')}
   for(const v of[.28,.58,.92])b(a+1.1,z-a-2.1,k-.12,k-.06,yd+v,yd+v+.09,BOIS,O.va(N,.1));for(const u of[a+2.7,z-3.4,z-1.15])b(u,.09,k-.17,k-.12,yd-.1,yd+.98,BOIS,N);X.choc(M,[[a,0],[a,k],[z,k],[z,0]],yb,1718.2);
   fin(()=>{for(const u of[6.76,10.1]){b(u-.06,.12,k+.05,k+.17,1715.95,1716.35,METAL,'#4a4845')}})}
  // mur de moellons qui descend du garage vers la route, à deux faces, chaperon clair
  {const p=[[-1797.3,-2070.42,1712.9],[-1794.5,-2070.1,1712.98],[-1792.72,-2069.78,1713.95]],d=[1,0],R0=repere([-1797.3,-2070.42],d),G=p.map(([x,z,y])=>[x+1797.3,z+2070.42,y]),{W,h,e}=muret(R0,G,1710.4,.36,PIERRE,'#8f887c','#b8b0a2');fin(()=>moellons({V:(s,y,q=0)=>W.V(Math.min(W.L-.001,Math.max(.001,s)),y,e+q)},.02,W.L-.02,()=>1710.75,h,.34,PI,{e:.045,g:.03}))}},
 // ------------------------------------------------ garage de pierre du 716 (terrasse N1) ; façade sur la route = côté dont u commence à l'angle sud-est
 vf_garage(){graine(7161);const M=repere([-1792.66,-2069.69],[.638,.77]),O=outils(K,M),{b}=O,PI=['#a39c8f','#8f897d','#b3a793','#9a8f7e'],W={V:(s,y,e=0)=>M.V(s,y,.03+e)};
  const h={u:.72,w:2.05,y:1711.0,h:2.2};b(0,3.59,0,.1,1713.2,1713.42,CIMENT,'#b9b0a0');b(-.05,3.7,-.1,.14,1713.98,1714.06,CIMENT,'#a9a398');neige(M,0,3.6,-.08,.12,1714.06,.05);
  fin(()=>{moellons(W,.02,3.57,()=>1713.43,()=>1713.98,.3,PI,{e:.045,g:.03});for(const[a,z]of[[.02,h.u],[h.u+h.w,3.57]])moellons(W,a,z,()=>1710.8,()=>1713.2,.34,PI,{e:.04,g:.035})});
  // porte de planches en chevron, deux vantaux
  for(const s of[0,1]){const u=h.u+.02+s*(h.w/2),w=h.w/2-.03;O.ais(u,w,h.y,h.h*.5,.05,'#4a3126',.15);O.ais(u,w,h.y+h.h*.5,h.h*.5,.05,'#40291f',.15);fin(()=>{for(let i=0;i<7;i++){const v=h.y+.95+i*.17,x=s?u+w:u,z=s?u:u+w;T2(M.V(x,v,.062),M.V(z,Math.min(h.y+h.h,v+.55),.062),M.V(z,Math.min(h.y+h.h,v+.66),.062),M.V(x,v+.11,.062),BOIS,O.va('#4a3126',.2))}});b(u,w,.05,.075,h.y+.9,h.y+1.0,BOIS,'#3a261d')}},
 // ------------------------------------------------ 2623 : chalet de clins couleur miel, balcon à lisses
 vf_miel(){graine(2623);const B='#b07a3c',BF='#a36c33',GR='#3c4144',M=m(3),O=outils(K,M),{b}=O,L=M.L,t=haut(M,.05);
  const H1={u:1.6,w:1.2,y:1718.6,h:1.95},H2={u:4.42,w:1.1,y:1718.4,h:2.15},H3={u:7.25,w:1.1,y:1718.4,h:2.15},B1={u:1.32,w:1.32,y:1715.62,h:1.95},B2={u:4.15,w:1.35,y:1715.62,h:1.95},B3={u:7.15,w:1.05,y:1715.62,h:1.95},ho=[H1,H2,H3,B1,B2,B3];
  mur(M,{y0:1714.3,yt:1721,ho},B,'#7c5226','#c08e52',P=>{});clins(M,O,.02,L-.02,1715.6,t,.015,B,{ho,p:.15});
  for(const h of ho){cadreb(O,h,BF,.1);if(h.y>1718)b(h.u-.12,h.w+.24,0,.08,h.y-.08,h.y,BOIS,BF)}
  baie(O,H1,GR,{sd:.5});baie(O,B1,GR,{sd:.45});for(const h of[H2,H3])fenetre(O,h,GR,{sd:.35});for(const h of[B2,B3])fenetre(O,h,GR,{sd:.2});
  // poteaux, lisse et ceinture de l'ossature
  for(const u of[.0,L-.16])b(u,.16,0,.07,1715.6,t(u+.08)-.05,BOIS,BF);for(const u of[3.55,6.35])b(u,.16,0,.055,1718.45,1720.85,BOIS,BF);b(5.0,.14,0,.055,1721.0,t(5.07)-.05,BOIS,BF);b(0,L,0,.06,1720.82,1720.92,BOIS,BF);b(0,L,0,.075,1718.18,1718.36,BOIS,BF);
  for(const u of[.08,2.4,L/2,7.0,L-.08])console_(M,O,u,K.yR(...M.at(u,.45))-.36,BF,.6,1.1);
  fin(()=>{for(const u of[2.2,5.0,7.75])b(u-.04,.08,.02,.12,1720.98,1721.18,METAL,'#2c2a29');b(2.0,.08,.02,.12,1717.75,1718.0,METAL,'#2c2a29')});
  // balcon : solives, platelage, lisses
  {const u=3.3,w=L-u-.05,k=1.15,y=1718.36;for(let x=u+.05;x<u+w;x+=.62)b(x,.1,0,k-.02,y-.24,y-.05,BOIS,O.va(BF,.12));O.ais(u,w,y-.045,.045,k,'#8f8272',.14,k);b(u,w,k-.02,k+.04,y-.26,y,BOIS,'#a07a50');pas(M,u,w,0,k,y);neige(M,u+.05,w-.1,.05,k-.05,y,.05);lisses(M,O,[[u+.03,.05],[u+.03,k],[u+w-.03,k],[u+w-.03,.05]],y,[.08,.3,.52,.95],'#a2906f','#4e5254')}
  const p=M.at(3.5,1.9);X.para?.push([p[0],p[1],1715.55,1717.95,1.65,'#8f8a92'])},
 // ------------------------------------------------ 2658 : deux garages de pierre plate sous la terrasse du 2623
 vf_garages(){graine(2658);const M=m(2),O=outils(K,M),{b}=O,L=M.L,PB='#6f6d70',CO=['#74727a','#66646a','#7f7b7c','#5d5c62','#7a7470'],BO='#5a3524',OR='#9a4a22';
  const G1={u:.05,w:3.15,y:1712.3,h:2.42,d:.165,c:'#77797a'},G2={u:5.65,w:3.1,y:1712.3,h:2.42,d:.165,c:'#77797a'},V={u:3.62,w:1.62,y:1713.33,h:1.34};
  peau(M,{u0:0,u1:L,y0:1711.4,top:()=>1715.46,ho:[G1,G2,V],s:50,ret:PB,dessin:P=>{P.bo(-1,1711,12,6,'#59575a')}});lits(M,0,L,1712.1,1715.45,0,CO,[{...G1,h:2.62},{...G2,h:2.62},{u:V.u-.08,w:V.w+.16,y:V.y-.08,h:V.h+.16}]);
  for(const h of[G1,G2]){for(let x=h.u;x<h.u+h.w-.05;x+=.52)b(x+.006,.508,-.02,.045,h.y+h.h,h.y+h.h+.2,PIERRE,O.va('#77757a',.2));for(let j=0;j<12;j++)b(h.u+.02,h.w-.04,-.16,-.13,h.y+.02+j*.2,h.y+.212+j*.2,BOIS,O.va(BO,.14))}
  // panneau de bois orangé vitré de part et d'autre
  b(V.u-.06,V.w+.12,-.02,.1,V.y-.09,V.y,BOIS,OR);b(V.u,V.w,-.1,-.02,V.y+V.h-.07,V.y+V.h,BOIS,OR);for(const u of[V.u,V.u+V.w-.07])b(u,.07,-.1,-.01,V.y,V.y+V.h,BOIS,OR);b(V.u+.53,.56,-.12,-.03,V.y,V.y+V.h-.05,BOIS,OR);for(const u of[V.u+.07,V.u+1.09])O.vitre(u,.46,V.y+.02,V.h-.09,-.1,.12);
  fin(()=>{for(let i=0;i<9;i++)b(V.u+.72+.05*Math.sin(i*2.1),.14+.05*(i%2),-.03,-.015,V.y+.3+i*.08,V.y+.36+i*.08,BOIS,'#4a2412')});
  // dalle claire et garde-corps à lisses, retours vers la maison
  b(-.25,L+.32,-.35,.08,1715.45,1715.58,CIMENT,'#c9c3b7');neige(M,-.2,L+.2,-.3,.05,1715.58,.05);lisses(M,O,[[.05,-4.2],[.05,-.05],[L-.05,-.05],[L-.05,-3.4]],1715.58,[.08,.28,.5,.72,.98],'#a08f77','#565a5b',{pas:1.85,h:.09,H:1.05});
  // escalier de pierre à droite, son mur d'échiffre
  volK(M,O,L+.02,1.0,.05,1712.45,15,-1,.29,.176,'#8a8782',1711.6);muret(M,[[L+1.14,.35,1712.9],[L+1.14,.0,1713.0],[L+1.14,-4.3,1715.4]],s=>1711.9+Math.max(0,s-.35)*.5,.2,CIMENT,'#8f8c86');muret(M,[[L+1.05,-3.4,1715.62],[L+2.2,-3.4,1715.62]],1714.2,.3,PIERRE,PB,'#9a968e');
  // mur bas en biais à gauche et deux pots
  muret(M,[[-2.9,1.4,1713.45],[-.05,.0,1714.0]],1711.9,.22,CIMENT,'#8b8985');for(const u of[3.1,5.3]){const p=M.at(u,.55),y=K.hAt(...p);tube([[p[0],y-.02,p[1]],[p[0],y+.52,p[1]]],.29,'#54575a',0,10);tube([[p[0],y+.5,p[1]],[p[0],y+.53,p[1]]],.25,'#3a3028',0,10);tube([[p[0],y+.5,p[1]],[p[0],y+.95,p[1]]],.03,'#6a5138',0,5);X.pots(M,u-.18,.36,.55,y+.86,[.42,.3,[.16,.24,.05]])}
  // cour pavée claire, posée sur le relief
  for(let i=0;i<10;i++)for(let j=0;j<5;j++){const v=(a,c)=>{const u=a*.92,k=.02+c*.84,q=M.at(u,k);return[q[0],k<1.8?1712.45:K.hAt(...q)+.035,q[1]]};quad(v(i,j+1),v(i+1,j+1),v(i+1,j),v(i,j),11,sc(H('#b5b0a6'),.94+.1*rn()))}},
 // ------------------------------------------------ 671 : villa de clins gris à grandes baies, toit à une pente, garages de pierre dessous
 vf_villa(){graine(671);const G='#a2978e',GF='#8f857d',GV='#6f6a66',ST='#a9a79f',CO=['#b1afa6','#9c9b95','#c0bdb2','#8d8e8b','#a8a297'],N='#46525a',M=m(7),O=outils(K,M),{b}=O,L=M.L,t=haut(M,.12);
  const T_=[[1.0,2.3],[3.55,2.33],[6.22,2.3]],ho=[],E1=[],E2=[],P3=[];for(const[u,w]of T_){E2.push({u:u+.02,w,y:1719.7,h:2.05});E1.push({u:u+.08,w:w-.08,y:1717.05,h:2.1});P3.push({u:u+.06,w:w-.2,y:1714.12,h:1.7})}
  E2[2].h=1.35;const TR={u:1.02,w:2.3,y:1722.05,h:.42};ho.push(...E1,...E2,...P3,TR);
  mur(M,{y0:1709.4,yt:1722,ho},G,'#7d746d','#b8aea5');clins(M,O,.02,L-.02,1713.95,t,.012,G,{ho,p:.24});
  for(const h of[...E1,...E2])baie(O,h,GV,{v:2,sd:.55,bas:1});baie(O,TR,GV,{v:1,sd:.5});for(const h of P3)O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.07,GV,{v:4,pb:[.33,.66],sd:.3});
  // vitrages en biais sous le rampant : triangle au-dessus de TR et de la travée droite
  {const f=(a,z,y0,k)=>{const n=4;for(let i=0;i<n;i++){const u=a+(z-a)*i/n,w=(z-a)/n,h=Math.max(.02,(t(u+w/2)-.42)-y0);if(h>.05)O.vitre(u,w,y0,h,k,.5)}b(a,z-a,k,k+.05,y0-.05,y0,BOIS,GV)};f(1.02,3.3,1722.5,.05);f(6.24,8.5,1721.1,.05)}
  for(const u of[.02,3.32,5.95,L-.2])b(u,.18,0,.09,1713.95,t(u+.09)-.03,BOIS,GF);for(const[y,e]of[[1719.3,.3],[1716.75,.22],[1715.95,.12]])b(0,L,0,.06,y,y+e,BOIS,GF);
  // quatre jambes de force sous l'avant-toit
  for(const u of[.11,3.41,6.04,L-.11]){const y=K.yR(...M.at(u,1.1))-.4;for(const s of[-.07,.07])T2(M.V(u+s,y-1.75,.05),M.V(u+s,y-1.5,.05),M.V(u+s,y+.05,1.12),M.V(u+s,y-.16,1.12),BOIS,lin(GF));Q(M.V(u-.07,y-1.75,.05),M.V(u+.07,y-1.75,.05),M.V(u+.07,y-.16,1.12),M.V(u-.07,y-.16,1.12),BOIS,lin(GF))}
  fin(()=>{for(const u of[.5,3.41,6.04,8.0])for(const y of[1718.4,1720.6,1715.2])b(u-.05,.1,.1,.18,y,y+.28,METAL,'#3a3836')});
  // socle de pierre à trois baies, terrasse et garde-corps à croix
  {const k=.55,a=-3.0,z=L+2.6,yh=1713.95,D=[{u:.48,w:2.05,y:1709.55,h:2.8},{u:3.2,w:2.4,y:1709.55,h:2.8},{u:5.85,w:2.4,y:1709.55,h:2.8}],W={V:(s,y,e=0)=>M.V(s,y,k+e)};
   troue(M,0,L,1708.7,yh,k,D,PIERRE,ST,.02);for(const[u,v]of[[a,0],[L,z]])Q(M.V(u,1709.8,k),M.V(v,1709.8,k),M.V(v,yh,k),M.V(u,yh,k),PIERRE,lin(ST));
   const dal=(u0,u1,y0,y1)=>fin(()=>moellons(W,u0,u1,()=>y0,()=>y1,.74,CO,{e:.022,g:.022,no:D.map(h=>({s:h.u+h.w/2,w:h.w,y:h.y,h:h.h-.01,r:.01})).map(n=>n),cl:CO,lc:.05}));dal(a,z,1711.2,yh);dal(a+3,z-2.6,1709.4,1711.2);
   b(a,z-a,-.02,k+.06,yh,yh+.08,CIMENT,'#bdb8ad');pas(M,a,z-a,0,k,yh+.08);neige(M,a+.05,z-a-.1,.05,k,yh+.08,.05);croix(M,O,[[-.1,k-.06],[L+.1,k-.06]],yh+.08,.62,GF);
   // entrée au fond de la première baie, portes de garage gris-bleu dans les autres
   b(D[0].u,D[0].w,-.02,.03,D[0].y,D[0].y+D[0].h,CREPI,'#57504a');O.b(D[0].u+.75,1.2,.03,.09,D[0].y+.05,D[0].y+2.3,BOIS,'#3b3532');for(const u of[.83,1.42])O.vitre(D[0].u+u,.45,D[0].y+.3,1.85,.1,.15);
   for(const h of D.slice(1)){for(let j=0;j<7;j++)b(h.u+.02,h.w-.04,.03,.08,h.y+j*.4+.005,h.y+j*.4+.392,METAL,O.va(N,.05))}
   fin(()=>{for(const u of[.18,2.86,5.72,L-.18])b(u-.06,.12,k+.03,k+.15,1711.55,1711.9,METAL,'#35322f')});X.choc(M,[[a,k],[D[0].u,k]],1709,yh);X.choc(M,[[L-.3,k],[z,k]],1709,yh);
   // murs en aile, qui baissent vers la route
   for(const p of[[[-4.9,6.6,1710.15],[-2.4,4.7,1711.0],[.1,.62,1712.35]],[[L-.1,.62,1712.35],[L+2.2,5.3,1711.3],[L+4.2,7.1,1710.9]]]){const{W,h,e}=muret(M,p,s=>1707.6+(p[0][0]<0?Math.min(1.1,s*.13):Math.max(0,1.1-s*.13)),.36,PIERRE,ST,'#bdb8ad'),bs=s=>(p[0][0]<0?1708+Math.min(.9,s*.11):Math.max(1708.1,1709-s*.11));fin(()=>moellons({V:(s,y,q=0)=>W.V(Math.min(W.L-.001,Math.max(.001,s)),y,e+q)},.02,W.L-.02,bs,h,.74,CO,{e:.022,g:.022}))}
   // cour pavée beige sur le relief
   for(let i=0;i<8;i++)for(let j=0;j<6;j++){const v=(a,c)=>{const k0=.6+c,g=c*.33,u=-g+a*(L+2*g)/8,q=M.at(u,k0);return[q[0],K.hAt(...q)+.04,q[1]]};quad(v(i,j+1),v(i+1,j+1),v(i+1,j),v(i,j),11,sc(H('#c2b7a3'),.94+.1*rn()))}}
  // terrasse de bois à gauche, abri dessous
  {const y=1715.85;b(-3.0,3.0,-3.2,.35,y-.3,y,BOIS,GF);pas(M,-3,3,-3.2,.35,y);neige(M,-2.95,2.9,-3.1,.3,y,.05);croix(M,O,[[-2.97,-3.2],[-2.97,.3],[-.02,.3]],y,.92,GF);for(const u of[-2.95,-1.5,-.2])b(u,.14,.1,.24,1714.0,y-.3,BOIS,GF);b(-2.9,2.7,-.35,-.3,1714.0,y-.3,BOIS,'#6b625b')}},
 // ------------------------------------------------ 1665 : volume enduit et coffre de planches grises en saillie, étage de bois en retrait
 vf_cubes(){graine(1665);const E='#dcd3c8',GR='#a59d95',PG='#7d7870',BR='#6b4a30',N='#33383c',M=m(3),O=outils(K,M),{b}=O,L=M.L,k=1.3;
  {const a=-.2,z=7.65,y0=1709.7,y1=1713.05,LO={u:.65,w:3.4,y:1710.35,h:1.88},F={u:6.42,w:.96,y:1711.15,h:1.38};troue(M,a,z,y0,y1,k,[LO,F],CREPI,E,.02);
   for(const[u,s]of[[a,-1],[z,1]]){const q=[M.V(u,y0,0),M.V(u,y0,k),M.V(u,y1,k),M.V(u,y1,0)];if(s>0)q.reverse();Q(...q,CREPI,lin(E))}Q(M.V(a,y0,0),M.V(z,y0,0),M.V(z,y0,k),M.V(a,y0,k),CREPI,sc(lin(E),.7));b(a,z-a,0,k,y1-.12,y1,CIMENT,'#cfc9be');pas(M,a,z-a,0,k,y1);neige(M,a+.05,z-a-.1,.05,k-.05,y1,.06);
   b(a-.03,z-a+.06,k,k+.03,y0-.02,y0+.04,METAL,'#d8d4cc');
   // loggia : fond vitré, garde-corps à câbles ; fenêtre et son coffre de bois
   O.vitre(LO.u,LO.w,LO.y,LO.h,.04,.25);for(const u of[LO.u,LO.u+LO.w/2-.03,LO.u+LO.w-.06])b(u,.06,.03,.09,LO.y,LO.y+LO.h,BOIS,N);const cab=(p,y,h)=>{for(let i=1;i<p.length;i++)for(const v of[.18,.36,.54,.72,h])tube([M.V(p[i-1][0],y+v,p[i-1][1]),M.V(p[i][0],y+v,p[i][1])],v===h?.022:.008,'#77797a',0,4)};
   cab([[LO.u+.03,k-.08],[LO.u+LO.w-.03,k-.08]],LO.y,.95);baie(O,F,N,{k:k-.08,sd:.45});b(F.u+.01,F.w-.02,k-.1,k+.02,F.y+F.h-.3,F.y+F.h,BOIS,'#a88a5c');
   cab([[a+.05,.1],[a+.05,k-.06],[z-.05,k-.06],[z-.05,.1]],y1,1.0);for(const u of[a+.05,1.4,2.95,4.5,6.1,z-.05])tube([M.V(u,y1-.05,k-.06),M.V(u,y1+1.0,k-.06)],.022,'#77797a',0,5);X.choc(M,[[a,k],[z,k]],y1,y1+1)}
  // coffre de planches horizontales
  {const a=9.35,z=13.3,y0=1709.7,y1=1713.05,FO={u:9.95,w:2.85,y:1711.2,h:1.02};clins(M,O,a,z,y0,()=>y1,k,PG,{ho:[FO],p:.105});troue(M,a,z,y0,y1,k-.02,[FO],BOIS,PG,k-.2);for(const[u,s]of[[a,-1],[z,1]]){const n=Math.round((y1-y0)/.21);for(let j=0;j<n;j++){const y=y0+(y1-y0)*j/n,q=[M.V(u,y,0),M.V(u,y,k),M.V(u,y+(y1-y0)/n-.012,k),M.V(u,y+(y1-y0)/n-.012,0)];if(s>0)q.reverse();Q(...q,BOIS,O.va(PG,.2))}}
   b(a,z-a,0,k,y0-.12,y0-.01,BOIS,'#6a645c');pas(M,a,z-a,0,k-.1,y0);b(a-.08,z-a+.2,.0,k+.08,y1,y1+.06,METAL,'#c9c6be');neige(M,a,z-a,.05,k,y1+.06,.06);X.choc(M,[[a,0],[a,k],[z,k]],y0,y1)}
  // bande enduite et store entre les deux
  b(8.1,.92,.0,.05,1712.05,1712.35,BOIS,'#a88a5c');for(let j=0;j<10;j++)b(8.12,.88,.0,.03,1711.02+j*.103,1711.115+j*.103,METAL,'#7d8082');planche(O,{u:6.3,w:.78,y:1707.55,h:.85},'#6a4c32',{k:.04,bar:[]});
  for(const u of[.12,3.1,L/2,9.8,L-.12])console_(M,O,u,K.yR(...M.at(u,.45))-.36,'#8a6a48',.55,.7)}
}};
