// Valberg, avenue Tanguy de Poulpiquet, secteur M : chalets, garages et murs de l'avenue, grande barre 1230/2572, 1295 sur la route de Valberg.
// D'après les photos de rue de novembre 2024 (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche du contour vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,PT=9,HP=2;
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
 const vieux=(P,u0,u1,y0,y1,f,s,n)=>{P.use(u0,u1,y0,y1,f,s,n);for(let i=0;i<(u1-u0)*1.6;i++)P.coul(u0+rn()*(u1-u0),y1-.05,.15+rn()*.5,.5+rn()*1.8,f,.18)};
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
 // parement de pierres plates en lits minces, percé de baies
 const lits=(M,u0,u1,y0,y1,k,cols,ho=[])=>fin(()=>{for(let y=y0;y<y1-.05;){const e=Math.min(y1-y,.085+.07*rn());for(let u=u0-.3*rn();u<u1-.03;){const l=.28+.5*rn(),a=Math.max(u0,u),b=Math.min(u1,u+l-.008);u+=l;if(b-a<.05||ho.some(h=>b>h.u&&a<h.u+h.w&&y+e>h.y&&y<h.y+h.h))continue;const z=k+.012+.03*rn(),q=sc(lin(cols[rn()*cols.length|0]),.82+.36*rn());Q(M.V(a,y,z),M.V(b,y,z),M.V(b,y+e-.008,z),M.V(a,y+e-.008,z),PIERRE,q);Q(M.V(a,y+e-.008,z),M.V(b,y+e-.008,z),M.V(b,y+e-.008,k),M.V(a,y+e-.008,k),PIERRE,sc(q,1.1))}y+=e}});
 // ------- aides propres à ce fichier
 const A=1600,PG=['#8f8d88','#7f7f7d','#a19d94','#6f7174','#98938a'],PC=['#d9cfb8','#cabda2','#e2d9c5','#b9ab90','#d2c6ae'],PB=['#b0a48e','#9c8f79','#c0b49c','#8d826f','#a99b83'];
 const dec=(M,d)=>({...M,L:M.L+d,g:d,at:(u,k)=>M.at(u-d,k),V:(u,y,k)=>M.V(u-d,y,k),b:(u,...r)=>M.b(u-d,...r)});
 const entre=(M,a,b)=>{const p=M.at(...a),q=M.at(...b),l=Math.hypot(q[0]-p[0],q[1]-p[1]),R=repere(p,[(q[0]-p[0])/l,(q[1]-p[1])/l]);R.L=l;return R};
 const sol=(M,u,k)=>K.hAt(...M.at(u,k)),rive=(M,u,k)=>K.yR(...M.at(u,k));
 const jamb=(M,u,y0,k0,y1,k1,c,r=.065)=>tube([M.V(u,y0,k0),M.V(u,y1,k1)],r,c,0,4);
 // consoles et abouts de pannes sous l'avant-toit de façade
 const consoles=(M,O,us,D,c,dy=1.1)=>fin(()=>{for(const u of us)console_(M,O,u,rive(M,u,D*.8)-.34,c,D,dy)});
 const pannes=(M,O,us,D,c)=>fin(()=>{for(const u of us){const y=rive(M,u,D*.8)-.3;O.b(u-.08,.16,0,D,y-.16,y+.02,BOIS,O.va(c,.1))}});
 // balcon : plancher et garde-corps ; g : 'bar' barreaux, 'plein' planches jointives, 'fer' barreaux fins
 const balcon=(M,O,u0,u1,y,k,c,o={})=>{const w=u1-u0,e=o.e??.2,k0=o.k0??0;O.b(u0,w,k0,k,y-e,y,o.l??BOIS,o.cd??c);if(o.l===CIMENT)fin(()=>O.b(u0-.01,w+.02,k,k+.03,y-e,y-.02,BOIS,O.va(c,.1)));pas(M,u0,w,k0,k,y);if(o.n!==0)neige(M,u0+.05,w-.1,k0+.05,k-.12,y,.05);
  const h=o.h??1.02,po=[];for(let i=0,n=Math.max(1,Math.round(w/(o.pas??2.2)));i<=n;i++)po.push(u0+.06+(w-.12)*i/n);const q={bar:{p:.15,l:.07},plein:{p:.15,l:.142},fer:{p:.13,l:.022}}[o.g??'bar'];garde(M,O,u0,w,k-.04,y,h,o.cg??c,{...q,ret:o.ret??1,k0:o.kr??k0,po})};
 const poteau=(O,u,k,y0,y1,c,e=.15,l=BOIS)=>O.b(u-e/2,e,k-e/2,k+e/2,y0,y1,l,c);
 // garage en avant de la maison ou au bord de la rue : façade percée, joues, dalle, portes
 const garage=(M,O,u0,u1,kb,k,y0,yt,ho,o={})=>{const l=o.l??CREPI,c=o.c??'#ece8de',r=o.r??.28,kc=sc(lin(c),.92);troue(M,u0,u1,y0,yt,k,ho,l,c,k-r);
  Q(M.V(u0,y0,k),M.V(u0,y0,kb),M.V(u0,yt,kb),M.V(u0,yt,k),l,kc);Q(M.V(u1,y0,kb),M.V(u1,y0,k),M.V(u1,yt,k),M.V(u1,yt,kb),l,kc);
  const e=o.ed??.2,d=o.d??.12;O.b(u0-d,u1-u0+2*d,kb,k+d,yt,yt+e,CIMENT,o.cd??'#a9a59b');neige(M,u0-d+.03,u1-u0+2*d-.06,kb+.05,k+d-.04,yt+e,.09);
  for(const h of ho){Q(M.V(h.u,h.y,k-r-.03),M.V(h.u+h.w,h.y,k-r-.03),M.V(h.u+h.w,h.y+h.h,k-r-.03),M.V(h.u,h.y+h.h,k-r-.03),BOIS,sc(lin(h.c??'#5a3c2c'),.35));if(h.nu)continue;const cp=h.c??'#5a3c2c';if(h.hz){const n=Math.round(h.h/.2);for(let i=0;i<n;i++)O.b(h.u+.05,h.w-.1,k-r-.02,k-r+.03+.006*(i%2),h.y+h.h*i/n+.004,h.y+h.h*(i+1)/n-.006,BOIS,O.va(cp,.1))}else O.ais(h.u+.05,h.w-.1,h.y+.02,h.h-.05,k-r+.03,cp,h.p??.13);
   for(const[u,w,a,b]of[[h.u,.07,0,h.h],[h.u+h.w-.07,.07,0,h.h],[h.u,h.w,h.h-.07,h.h]])O.b(u,w,k-r,k-r+.07,h.y+a,h.y+b,BOIS,o.ca??cp)}
  X.choc(M,[[u0,kb],[u0,k],[u1,k],[u1,kb]],y0,yt+e)};
 // habillage de moellons d'une façade de garage
 const habil=(M,s0,s1,y0,y1,k,t,cols,ho=[],o={})=>fin(()=>moellons({V:(s,y,q=0)=>M.V(s,y,k+q)},s0,s1,()=>y0,()=>y1,t,cols,{e:.045,g:.03,no:ho.map(h=>({s:h.u+h.w/2,w:h.w+.14,y:h.y-.1,h:h.h+.17,r:.01})),lc:.1,...o}));
 // mur de rue en pierre ou enduit : points [u,k,dessus], pied pris au terrain
 const murRue=(M,p,o={})=>{let s=0;const S=p.map((q,i)=>s+=i?Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]):0),de=o.de??.45,B=p.map(q=>Math.min(sol(M,q[0],q[1]+de),sol(M,q[0],q[1]))-.35),y0=s=>li(S.map((v,i)=>[v,B[i]]),s),{W,h,e}=muret(M,p,y0,o.ep??.4,o.l??PIERRE,o.c??'#a39c8f',o.co);
  if(o.cols)fin(()=>moellons({V:(s,y,q=0)=>W.V(Math.min(W.L-.001,Math.max(.001,s)),y,e+q)},.02,W.L-.02,s=>y0(s)+.2,s=>h(s)-.01,o.t??.5,o.cols,{e:o.e??.06,g:.03}));return{W,h,S}};
 // clôture : poteaux et deux lisses de bois, ou palis, au-dessus d'une ligne [u,k,pied]
 const cloture=(M,O,p,c,o={})=>fin(()=>{const W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const y=s=>li(p.map((q,i)=>[S[i],q[2]]),s),H=o.h??.85,cl=s=>Math.min(W.L-.002,Math.max(.002,s)),n=Math.max(1,Math.round(W.L/(o.pas??1.9)));
  for(let i=0;i<=n;i++){const s=cl(W.L*i/n),a=W.V(s,y(s)-.15),b=W.V(s,y(s)+H+.06);tube([a,b],.055,c,0,5)}
  for(let i=0;i<n;i++){const a=cl(W.L*i/n),b=cl(W.L*(i+1)/n);if(o.palis){for(let s=a;s<b-.05;s+=.15)T2(W.V(s,y(s)+.02,.05),W.V(cl(s+.1),y(s)+.02,.05),W.V(cl(s+.1),y(s)+H,.05),W.V(s,y(s)+H,.05),BOIS,O.va(c,.25))}else for(const v of o.v??[.35,.78])T2(W.V(a,y(a)+v,.05),W.V(b,y(b)+v,.05),W.V(b,y(b)+v+.13,.05),W.V(a,y(a)+v+.13,.05),BOIS,O.va(c,.2))}});
 // enrochement : gros blocs empilés le long d'une ligne
 const roches=(M,p,cols,o={})=>fin(()=>{const W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=s=>li(p.map((q,i)=>[S[i],q[2]]),s),t=o.t??.8;for(let s=.1,j=0;s<W.L-.2;j++){const w=t*(.8+.5*rn()),m=Math.min(W.L-.01,s+w/2),c=W.V(m,0,0),g=K.hAt(...(q=>[q[0],q[2]])(W.V(m,0,.5)))-.2;for(let y=g,i=0;y<T(m)-.15;i++){const h=Math.min(T(m)-y+.1,t*(.55+.35*rn())),a=Math.max(.005,s-.10),b=Math.min(W.L-.005,s+w+.10),d=-.12*i+.08*rn(),k=sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()),f=(u,v,e)=>W.V(Math.min(W.L-.003,Math.max(.003,u)),v,d+e),x=()=>.09*rn(),P=[f(a+x(),y,.1),f(b-x(),y,.12),f(b-.12-x(),y+h*.95,.0),f(a+.1+x(),y+h,.02)],G=[f(a+.13+x(),y+.09,.27),f(b-.13-x(),y+.07+x(),.28),f(b-.16-x(),y+h*.80,.21),f(a+.15+x(),y+h*.84,.20)];Q(...G,PIERRE,k);for(let n=0;n<4;n++){const z=(n+1)%4;Q(P[n],P[z],G[z],G[n],PIERRE,sc(k,[.62,.85,1.1,.85][n]))}Q(P[3],P[2],f(b-.1,y+h*.95,-.7),f(a+.1,y+h,-.7),PIERRE,sc(k,1.05));y+=h*.84}{const u0=Math.max(.004,s),u1=Math.min(W.L-.004,s+w);Q(W.V(u0,g,-.12),W.V(u1,g,-.12),W.V(u1,T(m)-.12,-.12),W.V(u0,T(m)-.12,-.12),PIERRE,sc(lin(cols[0]),.42))}s+=w}X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...p.map(q=>sol(M,q[0],q[1])))-.2,Math.max(...p.map(q=>q[2])))});
 const boiteChalet=(M,O,u,k,c='#7a4a30')=>fin(()=>{const g=sol(M,u,k);poteau(O,u,k,g-.2,g+.95,c,.09);O.b(u-.2,.4,k-.14,k+.14,g+.95,g+1.25,BOIS,c);for(const s of[-1,1]){const a=u+s*.3;T2(M.V(a,g+1.22,-.2+k),M.V(a,g+1.22,.2+k),M.V(u,g+1.48,.2+k),M.V(u,g+1.48,k-.2),BOIS,lin('#5a3a28'))}});
return{
 // ------------------------------------------------ 1061 : clins roux, balcon plein, garage ouvert sous la maison, murs de moellons
 vm_coeurs(){graine(1061);const B='#9a552f',M=dec(m(4),1.5),O=outils(K,M),{b}=O,L=M.L;
  habil(M,1.55,4.95,A+60.2,A+63.35,0,.5,PG);habil(M,9.85,L-.03,A+60.2,A+63.35,0,.5,PG);
  O.ais(5.45,.7,A+60.65,2.1,-2.1,'#c07a3e',.14);for(let i=0;i<5;i++)b(8.05,1.6,-2.14,-2.08+.006*(i%2),A+60.7+i*.34,A+61.03+i*.34,BOIS,O.va('#c07a3e',.1));
  balcon(M,O,2.6,12.4,A+63.4,1.45,B,{g:'plein',h:1.45,e:.32,pas:2.2,ret:2});for(const u of[5.6,9.4])b(u,.5,0,1.35,A+62.95,A+63.1,BOIS,O.va(B,.1));
  fin(()=>{for(const u of[4.6,8.9,11.3])for(const[x,y]of[[-.05,.06],[.05,.06],[0,0]])b(u+x-.05,.1,1.45,1.462,A+64.1+y-.05,A+64.1+y+.05,BOIS,'#3a1f12')});
  balcon(M,O,2.7,7.1,A+66.9,.95,B,{g:'plein',h:1.15,pas:2.2});fin(()=>{for(const u of[4.3,6.6])console_(M,O,u,A+66.68,B,.85,.9)});consoles(M,O,[3.6,6.2,8.2,10.5],1.05,B);
  murRue(M,[[-7.6,2.0,A+62.6],[-4,2.8,A+63.2],[0,2.4,A+63.2],[1.75,.25,A+63.1]],{cols:PG,t:.6,c:'#b3afa6'});murRue(M,[[9.85,1.15,A+63.08],[12.35,1.2,A+63.08]],{cols:PG,t:.6,c:'#b3afa6'});murRue(M,[[12.45,.9,A+63.9],[13.6,2.6,A+63.9],[15.5,3.4,A+63.7],[18,3.4,A+63.1],[20.5,3.5,A+62.2]],{cols:PC,t:.6,c:'#b3afa6'})},
 // ------------------------------------------------ 1091 : clins blonds, deux balcons à lisses, garage de pierre claire en avant
 vm_lisses(){graine(1091);const B='#a8683f',M=dec(m(2),1.3),O=outils(K,M),{b}=O,kf=3.0+1.5-.0,k=kf-.0;
  // le mur est à 3 m en retrait de l'ancien contour : garage de 0 à k
  const ho=[{u:2.1,w:8.0,y:A+45.75,h:2.85,nu:1}];garage(M,O,1.35,11.0,0,k,A+45.2,A+48.95,ho,{l:PIERRE,c:'#d6cab2',cd:'#cfc6b2',ed:.08,d:.03,r:.5});lits(M,1.35,11.0,A+45.4,A+48.95,k,PC,ho);
  Q(M.V(2.1,A+45.75,k-.5),M.V(10.1,A+45.75,k-.5),M.V(10.1,A+48.6,k-.5),M.V(2.1,A+48.6,k-.5),PIERRE,lin('#c9bda5'));for(let i=0;i<11;i++)b(2.15,5.35,k-.5,k-.44+.006*(i%2),A+45.78+i*.2,A+45.975+i*.2,BOIS,O.va('#c98a58',.1));b(7.52,.13,k-.5,k-.4,A+45.75,A+48.1,BOIS,'#b8703e');b(2.1,5.5,k-.5,k-.4,A+47.98,A+48.1,BOIS,'#b8703e');b(8.25,1.05,k-.5,k-.45,A+45.75,A+48.1,BOIS,'#b8703e');O.ais(8.36,.66,A+45.78,2.2,k-.42,'#c98a58',.66);
  neige(M,1.4,9.5,1.3,k,A+49.03,.09);
  // grand balcon sur poteaux, balcon haut
  b(1.0,10.6,0,2.1,A+52.32,A+52.6,BOIS,B);pas(M,1,10.6,0,2.1,A+52.6);neige(M,1.05,10.5,.1,1.95,A+52.6,.06);
  const gc=(u0,u1,y,k,n)=>{b(u0,u1-u0,k-.03,k+.03,y+.08,y+.52,BOIS,O.va(B,.1));for(const v of[.66,.86])b(u0,u1-u0,k-.03,k+.02,y+v,y+v+.1,BOIS,O.va(B,.15));b(u0,u1-u0,k-.07,k+.06,y+1.02,y+1.09,BOIS,B);for(let i=0;i<=n;i++)poteau(O,u0+.06+(u1-u0-.12)*i/n,k-.02,y-.1,y+1.05,B,.12);for(const u of[u0,u1-.06])for(const[v,h]of[[.08,.44],[.66,.1],[.86,.1],[1.02,.07]])b(u,.06,0,k-.03,y+v,y+v+h,BOIS,O.va(B,.12))};
  gc(1.0,11.6,A+52.6,2.05,5);b(1.05,10.5,.02,2.0,A+52.1,A+52.32,CREPI,'#e4d9c2');
  b(3.3,6.0,0,1.05,A+54.9,A+55.12,BOIS,B);pas(M,3.3,6,0,1.05,A+55.12);gc(3.3,9.3,A+55.12,1.0,3);for(const u of[3.6,6.3,9])jamb(M,u,A+54.2,.02,A+54.9,.8,B);
  consoles(M,O,[2.6,5.65,8.7],.75,B,1.2);
  roches(M,[[-4,k+7.6,A+46.4],[-2.2,k+6.2,A+47.3],[-.3,k+3.6,A+48.4],[.2,k+1.6,A+48.8],[1.2,k-.3,A+48.9]],PC,{t:.95});roches(M,[[11.2,k-.2,A+48.6],[11.6,k+2.5,A+48.1],[11.5,k+5.4,A+47],[12.6,k+7.6,A+46.1]],PC,{t:.95})},
 // ------------------------------------------------ 2581 : façade claire à deux balcons différents, garages de pierre sur l'avenue
 vm_grilles(){graine(2581);const B='#5d4132',M=dec(m(2),1.1),O=outils(K,M),{b}=O,k0=1.7+.8;
  balcon(M,O,.9,6.6,A+61.1,1.35,'#6a4836',{l:CIMENT,cd:'#cfc8ba',g:'bar',pas:2.8});b(6.75,5.9,0,1.35,A+60.9,A+61.1,CIMENT,'#cfc8ba');pas(M,6.75,5.9,0,1.35,A+61.1);lisses(M,O,[[6.75,.05],[6.75,1.3],[12.65,1.3],[12.65,.05]],A+61.1,[.2,.45,.7,.94],'#d9d4c8','#cfcac0',{h:.07,pas:1.5});
  for(const u of[1.3,4,6.8,9.4,12.2])b(u-.1,.2,0,1.2,A+60.62,A+60.9,CIMENT,'#c4bcab');
  fin(()=>{for(const[u,w]of[[2,4.6],[7,5]])b(u,w,.02,.28,A+63.1,A+63.35,BOIS,'#e6e2d8');b(1.12,11.9,0,.07,A+63.9,A+64.05,BOIS,'#6a4836');for(const u of[2.5,10.8])for(let i=0;i<6;i++)b(u+.06+i*.12,.018,.02,.05,A+61.95,A+62.85,METAL,'#2e2a27')});
  pannes(M,O,[1.4,4,6.9,9.9,12.4],1.0,B);habil(M,1.15,4.4,A+57.3,A+60.5,0,.55,PB);habil(M,5.6,8.0,A+57.3,A+60.5,0,.55,PB);habil(M,9.3,M.L-.05,A+57.3,A+60.5,0,.55,PB);
  // garages au bord de l'avenue, mur de pierre et escalier à droite
  const k=5.4+k0,ho=[{u:3.9,w:2.05,y:A+54.1,h:2.05,c:'#54392d'},{u:7.15,w:2.45,y:A+54.05,h:2.1,c:'#54392d'}];garage(M,O,3.0,10.4,k0+2.6,k,A+53.5,A+56.25,ho,{l:PIERRE,c:'#b5aa95',ed:.22,d:.1,cd:'#a7a196',r:.3});habil(M,3.05,10.35,A+53.6,A+56.23,k,.58,PB,ho);murRue(M,[[10.45,k-.1,A+56.1],[12.45,k-.1,A+56.1]],{cols:PB,t:.6});
  murRue(M,[[-3.5,k+1.6,A+55.2],[-1.2,k+.4,A+55.9],[2.9,k-.1,A+56.1]],{cols:PB,t:.6});volK(M,O,12.6,1.3,k+1.6,A+53.55,14,-1,.36,.175,'#a59d8f',A+53);murRue(M,[[14.1,k-1.8,A+56.3],[14.5,k+1.6,A+55.4],[16.4,k+3,A+54.9]],{cols:PB,t:.6})},
 // ------------------------------------------------ 1228 : clins orangés, terrasse sur garages de pierre claire
 vm_orange(){graine(1228);const B='#a9623c',M=dec(m(2),1.15),O=outils(K,M),{b}=O,k=2.2+.15,ho=[{u:.85,w:2.45,y:A+62.95,h:2.3,c:'#bd6a43',hz:1},{u:5.15,w:2.5,y:A+62.95,h:2.3,c:'#bd6a43',hz:1}];
  garage(M,O,-.5,10.3,0,k,A+62.5,A+66.2,ho,{l:PIERRE,c:'#d8cfbb',ed:.18,d:.08,cd:'#cfc7b6',r:.25});habil(M,-.45,10.25,A+62.7,A+66.15,k,.55,PC,ho,{e:.035});
  O.ais(9.3,.6,A+64.7,.65,k+.05,'#7a4530',.15);pas(M,-.5,10.8,0,k,A+66.38);
  // panneaux de bois entre montants clairs
  fin(()=>{for(let u=-.48;u<10.2;u+=.56){b(u,.04,k-.03,k+.03,A+66.38,A+67.42,METAL,'#c9c7c0');for(let i=0;i<3;i++)b(u+.08+i*.155,.14,k-.01,k+.01,A+66.48,A+67.28,BOIS,O.va('#a04f30',.2))}for(const u of[-.5,10.3])for(let q=.1;q<k-.1;q+=.17)b(u-.01,.02,q,q+.14,A+66.48,A+67.28,BOIS,O.va('#a04f30',.2))});b(-.52,10.86,k-.05,k+.05,A+67.4,A+67.46,METAL,'#d2d0ca');for(const u of[-.52,10.3])b(u,.05,0,k,A+67.4,A+67.46,METAL,'#d2d0ca');
  balcon(M,O,2.0,10.0,A+68.9,.72,B,{pas:2});pannes(M,O,[1.6,4.3,6.4,8.6,11.3],.95,B);
  roches(M,[[-7.5,k+1.6,A+64.9],[-4.5,k+1.0,A+65.4],[-2.2,k+.5,A+65.6],[-.7,k-.2,A+65.9]],PC,{t:.9});volK(M,O,10.9,1.3,k+3.4,A+63.1,17,-1,.33,.175,'#b3aa99',A+62.5);boiteChalet(M,O,8.4,k+3.2,'#a04f30')},
 // ------------------------------------------------ 1196 : clins bruns, avant-corps, double garage blanc sur l'avenue
 vm_loggia(){graine(1196);const B='#6a402b',M=dec(m(2),1.2),O=outils(K,M),{b}=O,L=M.L;
  balcon(M,O,1.2,L+.1,A+59,1.45,B,{e:.28,pas:1.7,l:CIMENT,cd:'#cfc6b5'});O.ais(1.2,L-1.1,A+58.05,.68,1.42,B,.16);for(const u of[1.3,4.6,7.9,L-.05])poteau(O,u,1.3,A+55.6,A+58.75,'#d9d2c2',.24,CREPI);
  balcon(M,O,1.2,5.35,A+61.6,1.2,B,{pas:2});jamb(M,5.25,A+60.6,.03,A+61.45,1.05,B);
  // avant-corps de clins au milieu
  const ho=[];b(5.4,2.35,0,.42,A+61.6,A+61.72,BOIS,O.va(B,.1));clins(M,O,5.4,7.75,A+61.7,u=>rive(M,u,.42)-.2,.42,B,{});for(const[u,s]of[[5.4,0],[7.75,1]]){const t=rive(M,u,.42)-.2,q=[M.V(u,A+61.7,0),M.V(u,A+61.7,.42),M.V(u,t,.42),M.V(u,t,0)];T2(...q,BOIS,lin(B))}
  consoles(M,O,[1.5,3.4,9.3,L-.25],1.25,B);
  const E=entre(M,[1.0,10.4],[8.7,11.95]),P=outils(K,E),y0=A+51.6,ho2=[{u:1.0,w:2.45,y:A+52.15,h:2.2,c:'#e4e2dc',p:.1},{u:4.4,w:2.65,y:A+52.0,h:2.35,c:'#e4e2dc',p:.1}];garage(E,P,.05,E.L,-4,0,y0,A+54.62,ho2,{c:'#efede7',r:.22,ed:.6,d:.12,cd:'#b5a78f',ca:'#6f675c'});
  murRue(M,[[-6.5,8.8,A+54.4],[-3.2,9.6,A+55.0],[.95,10.5,A+55.1]],{cols:PG,t:.5});murRue(M,[[8.62,12.05,A+54.4],[11.5,13.5,A+53.8],[14.5,15.1,A+53.2],[18.5,16.2,A+52.7]],{cols:PB,t:.5});cloture(M,O,[[8.8,11.6,A+54.7],[11.5,12.9,A+54.4],[14.5,14.4,A+54.1],[18.5,15.5,A+53.9]],'#5a3a28',{palis:1,h:.95})},
 // ------------------------------------------------ 2053 : clins miel, terrasse à arcades côté vallée, porche côté avenue
 vm_arcades(){graine(2053);const B='#8f5029';{const M=dec(m(2),1.95),O=outils(K,M),{b}=O,k=1.5+2.3,ho=[{u:-1.45,w:3.45},{u:2.45,w:3.5},{u:6.35,w:3.5},{u:10.25,w:2.4}].map(h=>({s:h.u+h.w/2,w:h.w,y:A+40.75,h:1.55,r:.5,d:1.6,c:'#4a4037'})),W={V:(s,y,q=0)=>M.V(s,y,k+q)};
  lit(W,-2,12.95,()=>A+40.3,()=>A+43.4,'#b9ad96',ho,.5);fin(()=>moellons(W,-2,12.95,()=>A+40.5,()=>A+43.38,.42,PB,{e:.045,g:.03,no:ho,lc:.2}));X.choc(M,[[-2,0],[-2,k],[12.95,k],[12.95,0]],A+40.3,A+43.5);b(-2.05,15.05,k-.5,k+.06,A+43.4,A+43.5,CIMENT,'#b7ab95');
  K.quad(M.V(-2,A+43.45,0),M.V(-2,A+43.45,k-.5),M.V(12.95,A+43.45,k-.5),M.V(12.95,A+43.45,0),11,lin('#a9a396'));pas(M,-2,14.95,0,k,A+43.47);
  for(const u of[-1.75,2.22,6.1,10.05])b(u-.17,.34,k-.4,k-.02,A+43.5,A+44.55,PIERRE,'#cfc3a8');for(const[a,z]of[[-1.55,2.03],[2.41,5.91],[6.29,9.86],[10.24,12.9]])fin(()=>{for(const v of[.12,.95])b(a,z-a,k-.23,k-.19,A+43.5+v,A+43.54+v,METAL,'#3a3633');for(let u=a+.1;u<z;u+=.14)b(u,.018,k-.22,k-.2,A+43.55,A+44.45,METAL,'#3a3633')});
  balcon(M,O,1.95,10.6,A+47.8,1.4,B,{pas:2.2});for(const u of[2.1,6.2,10.45]){poteau(O,u,1.25,A+43.4,A+47.6,'#7a4526',.16);jamb(M,u,A+46.8,.02,A+47.55,.95,B)}for(const[u,w]of[[3.9,1.3],[7.5,1.25]])O.volet(u,w,A+44.9,.95,.04,'#c08a50',{});consoles(M,O,[2.4,6.2,10],1.3,B)}
  {const M=dec(m(0),.6),O=outils(K,M),{b}=O,k=1.25,q=[M.V(.4,A+49.5,k),M.V(5.2,A+49.5,k),M.V(5.2,A+50.3,.02),M.V(.4,A+50.3,.02)];
  // auvent d'entrée à une pente, sur jambes de force ; perron
  quad(...q,HP,lin('#6a4a3a'));{const p=q.map(v=>[v[0],v[1]-.09,v[2]]);Q(p[3],p[2],p[1],p[0],BOIS,lin(B))}b(.4,4.8,k-.05,k+.02,A+49.34,A+49.52,BOIS,B);for(const u of[.75,2.8,4.85]){jamb(M,u,A+48.6,.02,A+49.45,k-.12,B);b(u-.06,.12,0,k,A+49.32,A+49.44,BOIS,B)}
  b(1.6,2.6,0,1.2,A+46.2,A+46.95,CIMENT,'#b5ab98');pas(M,1.6,2.6,0,1.5,A+46.95);b(2.25,1.25,0,.06,A+49.1,A+49.25,BOIS,'#6a3a20');pannes(M,O,[1,4.6,8.4],.9,B);
  // piles crème au bord de l'avenue
  for(const u of[-1.6,6.8,13.2]){const kk=3.9+u*.2,g=sol(M,u,kk);b(u-.2,.4,kk-.2,kk+.2,g-.3,g+1.25,CREPI,'#e4dcc6');b(u-.25,.5,kk-.25,kk+.25,g+1.25,g+1.33,CIMENT,'#c9bfa9')}for(const[a,z]of[[6.8,13.2]])murRue(M,[[a+.2,3.9+a*.2,A+47.0],[z-.2,3.9+z*.2,A+47.25]],{l:CREPI,c:'#e4dcc6',ep:.24,co:'#c9bfa9'})}},
 // ------------------------------------------------ 2579 : bardage roux, skis croisés au-dessus de la porte, auvent à bois
 vm_skis(){graine(2579);const B='#84512f',M=dec(m(0),1.4),O=outils(K,M),{b}=O,L=M.L;
  bardage(M,O,1.42,L-.02,A+53.4,u=>rive(M,u,.05)-.14,'#8d5a38',{k:.03});for(const[u,y,w]of[[7.2,54.6,.4],[10.35,54.6,.4],[6.8,57.1,.4]]){b(u-.09,w+.18,.02,.06,A+y-.09,A+y+.79,BOIS,'#6a3f26');O.volet(u,w,A+y,.7,.085,'#6a4b37',{bar:0})}
  b(4,5.7,0,.75,A+56.8,A+57,BOIS,B);for(const u of[4.1,6.85,9.6])jamb(M,u,A+56,.02,A+56.85,.65,B);pannes(M,O,[1.9,4.4,9.4,12.1],1.1,B);
  lits(M,9.2,9.52,A+50.5,A+52.8,.0,PC);lits(M,10.38,10.8,A+50.5,A+52.8,.0,PC);b(9.1,1.8,0,.12,A+52.8,A+53.02,BOIS,'#6a3f26');b(9.4,1.1,0,.6,A+50.2,A+50.6,CIMENT,'#aaa396');
  fin(()=>{for(const s of[-1,1]){const p=[M.V(9.95-s*.62,A+53.25,.1),M.V(9.95+s*.5,A+54.75,.1)];tube(p,.035,s>0?'#b9b3a6':'#7a3428',0,4);tube([p[1],M.V(9.95+s*.6,A+54.9,.17)],.03,'#b9b3a6',0,4)}});
  // auvent bas et bois empilé
  {const y=A+52.7;Q(M.V(1,y-.35,1.15),M.V(7.6,y-.35,1.15),M.V(7.6,y,.02),M.V(1,y,.02),HP,lin('#5e5148'));Q(M.V(1,y-.05,.02),M.V(7.6,y-.05,.02),M.V(7.6,y-.42,1.12),M.V(1,y-.42,1.12),BOIS,lin(B));b(1,6.6,1.1,1.18,y-.48,y-.33,BOIS,B);for(const u of[1.15,4.3,7.45])poteau(O,u,1.02,sol(M,u,1)-.3,y-.4,B,.12);fin(()=>{for(let v=sol(M,4,.4)+.1,j=0;v<A+51.95;v+=.17,j++)for(let u=1.4+(j%2)*.09;u<7.3;u+=.18){const r=.06+.025*rn(),q=sc(lin(['#b08a5c','#9a744a','#c19a6a','#7d5f42'][rn()*4|0]),.8+.4*rn());b(u,r*2,.05,.75+.06*rn(),v,v+r*2,BOIS,q)}})}
  for(const u of[.3,12.6]){const p=[[u,.3],[u,3],[u,5.2]];rampeBois(M,O,p.map(([a,k])=>[a,k,Math.max(sol(M,a,k),A+50.3)]),1.0,'#7a4a30');rampeBois(M,O,p.map(([a,k])=>[a,k,Math.max(sol(M,a,k),A+50.3)]),.55,'#7a4a30');X.choc(M,p.slice(0,3),A+49.6,A+51.3)}boiteChalet(M,O,5.8,4.2)},
 // ------------------------------------------------ 1207 : pignon brun, refend et deux étages de balcons côté vallée
 vm_refends(){graine(1207);const B='#573a2c';{const M=dec(m(2),1.6),O=outils(K,M),{b}=O,L=M.L;b(7.35,.28,0,1.25,A+43.2,A+52.9,CREPI,'#e6e1d6');
  for(const y of[46.9,49.9])for(const[a,z]of[[1.6,7.3],[7.65,L+.15]])balcon(M,O,a,z,A+y,1.2,B,{l:CIMENT,cd:'#d9d4c8',pas:1.9,ret:0});for(const u of[1.7,L])for(const y of[46.9,49.9])b(u-.05,.1,0,1.15,A+y+.95,A+y+1.02,BOIS,B);b(1.6,L-1.5,0,.08,A+51.95,A+52.1,BOIS,B);pannes(M,O,[1.9,4.6,10.4,13.1],1.15,B);murRue(M,[[1.2,3.4,A+43.75],[L+.4,3.4,A+43.75]],{cols:PG,t:.45,de:.6})}
  {const M=dec(m(0),1.0),O=outils(K,M),{b}=O;planche(O,{u:6.55,w:.6,y:A+50.1,h:1.95},'#5a3626',{k:-1.0});fenetre(O,{u:7.35,w:.42,y:A+50.9,h:1.1},'#5a3626',{v:1});b(1.2,11.4,0,.07,A+52.55,A+52.68,BOIS,B);b(5.9,2.1,0,.7,A+49.2,A+50.08,CIMENT,'#b0a99c');pas(M,5.9,2.1,0,1,A+50.1);for(const p of[[[1.05,.1],[1.05,6.6]],[[12.6,8.9],[12.6,.1]]])murRue(M,p.map(q=>[...q,A+49.75]),{l:CIMENT,c:'#bdb7a9',ep:.28,co:'#c9c4b8'});for(const u of[1.4,12.4])jamb(M,u,A+51.8,.02,rive(M,u,.8)-.3,.8,B);pannes(M,O,[1.5,4.2,9.8,12.3],.9,B)}},
 // ------------------------------------------------ 1296 : trois niveaux côté vallée, passerelle d'entrée côté avenue
 vm_passerelle(){graine(1296);const B='#5d4030';{const M=dec(m(2),1.5),O=outils(K,M),{b}=O,L=M.L;b(6.5,.25,0,1.3,A+39,A+48.6,CREPI,'#e6e0d2');for(const y of[42.95,45.85])for(const[a,z]of[[1.5,6.46],[6.8,L+.05]])balcon(M,O,a,z,A+y,1.25,'#4a3228',{l:CIMENT,cd:'#d9d4c8',g:'fer',pas:2.4,ret:0});lisses(M,O,[[1.5,1.3],[6.5,1.3]],A+40,[.3,.6,.9],'#5a5a58','#5a5a58',{h:.04});lisses(M,O,[[8.1,1.3],[L,1.3]],A+40,[.3,.6,.9],'#5a5a58','#5a5a58',{h:.04});b(1.5,L-1.5,0,.07,A+48.03,A+48.16,BOIS,B);pannes(M,O,[1.8,4.2,9,11.5],1.2,B)}
  {const M=dec(m(0),1.5),O=outils(K,M),{b}=O;O.volet(4.02,.83,A+46.58,1.14,.05,'#7d5238',{pent:1});b(6.2,5.6,0,3.2,A+45.05,A+45.35,CIMENT,'#aaa497');pas(M,6.2,5.6,0,3.2,A+45.35);neige(M,6.25,5.5,.05,3.15,A+45.35,.08);
  for(const p of[[[6.2,.1],[6.2,3.2],[4.2,4.6]],[[11.8,.1],[11.8,3.2],[12.2,5.4]]]){lisses(M,O,p,A+45.35,[.35,.68,.98],'#b9bab8','#b9bab8',{h:.035,pas:1.2});X.choc(M,p,A+44.5,A+46.4)}
  b(9.1,.9,.02,.2,A+46.5,A+47.1,METAL,'#a8322a');b(9.53,.03,.2,.21,A+46.5,A+47.1,METAL,'#6a1f1a');b(1.6,10.1,0,.07,A+47.95,A+48.08,BOIS,B);pannes(M,O,[1.9,4.2,9.2,11.5],.9,B)}},
 // ------------------------------------------------ 1184 : grand pignon sombre, balcons à balustres
 vm_balustres(){graine(1184);const B='#50372b';{const M=dec(m(4),1.15),O=outils(K,M);for(const[a,z]of[[1.9,6.2],[6.7,11.3]])balcon(M,O,a,z,A+51.05,.95,'#6a4632',{l:CIMENT,cd:'#ddd8cc',pas:2.2,h:1.1});ouvre(O,{u:5.2,w:.7,y:A+55,h:.9},.36,'#6e4630');O.b(1.2,M.L-1.25,0,.08,A+53.55,A+53.7,BOIS,B);pannes(M,O,[1.6,4,9.2,11.3],.95,B)}
  {const M=dec(m(0),3.0),O=outils(K,M);for(const u of[2.2,14.2]){for(const k of[-.3,-4.5]){poteau(O,u,k,sol(M,u,k)-.3,rive(M,u,k)-.22,B,.17);jamb(M,u,A+53.4,k,rive(M,u,k)-.3,k+.8,B,.05)}}O.b(3.05,M.L-3.1,0,.08,A+53.65,A+53.8,BOIS,B);pannes(M,O,[3.6,6,11.4,13.2],.95,B)}},
 // ------------------------------------------------ 2183 : quatre fenêtres sous le toit, balcon de fer, garage au bord de l'avenue
 vm_quatre(){graine(2183);const B='#674331',M=dec(m(2),.9),O=outils(K,M),{b}=O,L=M.L,k=6.6;
  bardage(M,O,.95,L-.03,A+63.4,u=>rive(M,u,.05)-.14,B,{});for(const[u,w]of[[2.2,.75],[4,1.4],[6.4,1.3],[8.7,.8]]){const h={u,w,y:A+64.7,h:1};O.b(u,w,.031,.035,h.y,h.y+1,BOIS,'#1f1a17');fenetre(O,h,'#5a3c2c',{v:w>1?2:1,k:0});O.fen(u+.02,w-.04,h.y+.02,.96,.1,'#5a3c2c',{v:w>1?2:1});b(u-.08,w+.16,.02,.14,h.y-.08,h.y,CIMENT,'#e6e2d8')}
  balcon(M,O,1.9,L+.05,A+61.2,1.05,'#4a3a32',{l:CIMENT,cd:'#cfc7b6',g:'fer',pas:2.2});for(const[a,z]of[[.95,1.9],[L-.7,L]])habil(M,a,z,A+58.6,A+63.3,0,.4,PG);b(1.9,L-1.9,0,.1,A+60.7,A+60.95,CIMENT,'#cfc7b6');pannes(M,O,[1.5,4.6,7.6,10],.95,B);
  const ho=[{u:7.3,w:4.3,y:A+54.8,h:1.85,c:'#3f2c24',hz:1}],kk=k+.8;garage(M,O,6.4,12.5,3.6,kk,A+54.2,A+56.85,ho,{c:'#efece4',ed:.6,d:.1,cd:'#e9e5db',r:.3});murRue(M,[[-6,9.3,A+55.9],[-3,10.6,A+55.9],[0,11.4,A+55.8],[3,11.1,A+55.7],[5,9.8,A+55.7],[6.3,kk+.1,A+56.2]],{cols:PG,t:.52})},
 // ------------------------------------------------ 2576 : bois brun sur enduit taché, porte miel
 vm_miel(){graine(2576);const B='#4a3228',M=dec(m(0),.3),O=outils(K,M),{b}=O,L=M.L;
  bardage(M,O,.32,L-.02,A+55.2,u=>rive(M,u,.05)-.14,B,{});for(const[u,w,h]of[[1.75,.85,.8],[4.2,1.3,.55]])b(u-.07,w+.14,.02,.05,A+56-.07,A+56,BOIS,'#6a4a38');O.fen(1.77,.81,A+56.02,.76,.09,'#6a4a38',{v:2});b(4.2,1.3,.031,.06,A+56.05,A+56.6,BOIS,'#5a3c2e');
  ouvre(O,{u:1.5,w:1.2,y:A+53.6,h:1},.6,'#5a3c2e');b(4.1,1.5,0,.12,A+54.78,A+55.08,BOIS,'#6a4a38');fin(()=>{for(let i=0;i<5;i++)b(6.52+i*.11,.016,.01,.03,A+53.72,A+54.58,METAL,'#2c2724')});b(4.2,1.2,0,.9,A+51.8,A+52.42,CIMENT,'#a8a094');pas(M,4.2,1.2,0,.9,A+52.42);pannes(M,O,[1.2,3.8,8.6,11.6],.55,B);
  // palier et garde-corps au coin gauche, contre la pente
  b(-1.5,1.8,-1.7,-.2,A+52.1,A+52.4,CIMENT,'#a8a094');pas(M,-1.5,1.8,-1.7,-.2,A+52.4);{const y=A+52.4;b(-1.5,1.75,-.26,-.2,y+.92,y+1,BOIS,B);b(-1.5,.06,-1.7,-.2,y+.92,y+1,BOIS,B);fin(()=>{for(let u=-1.48;u<.2;u+=.14)b(u,.05,-.25,-.21,y,y+.93,BOIS,B);for(let q=-1.6;q<-.3;q+=.14)b(-1.49,.04,q,q+.05,y,y+.93,BOIS,B)});X.choc(M,[[-1.5,-1.7],[-1.5,-.22],[.3,-.22]],y-.5,y+1)}
  // 973 : abri à voitures ouvert, deux pans sur poteaux et ferme de bois
  {const C='#7a4c30',P=[[-888.15, -914.52], [-879.35, -912.69], [-880.1, -909.05], [-888.91, -910.88]],R=(()=>{const l=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]);const W=repere(P[1],[(P[0][0]-P[1][0])/l,(P[0][1]-P[1][1])/l]);W.L=l;return W})(),N=outils(K,R),l=R.L,d=3.72,ym=A+56.62,yb=A+55.6,f=u=>yb+(ym-yb)*(1-Math.abs(u-l/2)*2/l);
   for(const s of[0,1]){const a=s?l/2:0,z=s?l:l/2,q=[R.V(a,f(a),0),R.V(z,f(z),0),R.V(z,f(z),-d),R.V(a,f(a),-d)];quad(...q,HP,lin('#6a5a4e'));const p=q.map(v=>[v[0],v[1]-.1,v[2]]);Q(p[3],p[2],p[1],p[0],BOIS,lin(C));for(const k of[0,-d]){const t=[R.V(a,f(a)-.2,k),R.V(z,f(z)-.2,k),R.V(z,f(z)+.02,k),R.V(a,f(a)+.02,k)];T2(...t,BOIS,lin(C))}}
   for(const k of[-.35,-d+.35]){N.b(.5,l-1,k-.08,k+.08,yb-.02,yb+.18,BOIS,C);N.b(l/2-.08,.16,k-.07,k+.07,yb+.1,ym-.12,BOIS,C);for(const s of[-1,1])tube([R.V(l/2+s*.1,yb+.2,k),R.V(l/2+s*l*.24,f(l/2+s*l*.24)-.16,k)],.07,C,0,4);for(const u of[.75,l-.75]){N.b(u-.1,.2,k-.1,k+.1,sol(R,u,k)-.3,yb,BOIS,C);tube([R.V(u,yb-.9,k),R.V(u+(u<l/2?.8:-.8),yb,k)],.06,C,0,4);X.choc(R,[[u-.1,k],[u+.1,k]],sol(R,u,k)-.3,yb)}}boiteChalet(R,N,.75,.35)}},
 // ------------------------------------------------ 2566 : pignon brun, fenêtres blanches, jambes de force du débord
 vm_brun(){graine(2566);const B='#3d2a23',M=dec(m(0),0),O=outils(K,M),{b}=O,L=M.L;bardage(M,O,.02,L-.02,A+41.2,u=>rive(M,u,.05)-.14,B,{});for(const[u,w,y,v]of[[.06,1.86,45.1,2],[.45,1.2,42.5,2],[2.32,.75,42.5,1]]){b(u-.06,w+.12,.031,.05,A+y-.06,A+y+1.16,BOIS,'#e9e6de');O.fen(u,w,A+y,1.1,.11,'#f0ede6',{v})}
  for(const k of[-.4,-4.4,-8.4]){const u=L+1.75,y=rive(M,u,k)-.25;tube([M.V(L,y-1.35,k),M.V(u,y,k)],.075,B,0,4)}},
 vm_brun2(){graine(1167);const B='#3d2a23',M=dec(m(0),2),O=outils(K,M),{b}=O,L=M.L;bardage(M,O,2.02,L-.02,A+41.2,u=>rive(M,u,.05)-.14,B,{});b(5.21,.87,.031,.05,A+42.44,A+43.66,BOIS,'#e9e6de');O.fen(5.27,.75,A+42.5,1.1,.11,'#f0ede6',{v:1});
  for(const k of[-.4,-4.4,-8.4]){const y=rive(M,.3,k)-.25;tube([M.V(2,y-1.35,k),M.V(.3,y,k)],.075,B,0,4)}},
 // ------------------------------------------------ 1330 : balcons vitrés, pan de pierre, garage gris au bord de l'avenue
 vm_verre(){graine(1330);const B='#7d6654',M=dec(m(2),1.8),O=outils(K,M),{b}=O,L=M.L,G='#a3a8aa';
  for(const y of[56,59.2]){b(1.6,L-1.6,0,1.1,A+y-.24,A+y,CIMENT,'#c9c4ba');pas(M,1.6,L-1.6,0,1.1,A+y);b(1.6,L-1.6,1.05,1.065,A+y+.08,A+y+1,METAL,'#aebdc0');b(1.6,L-1.6,1.03,1.09,A+y+1,A+y+1.04,METAL,'#8d8f90');for(let u=1.65;u<L;u+=1.65)b(u-.02,.04,1.02,1.05,A+y-.2,A+y+1,METAL,'#8d8f90')}
  b(L-.05,.75,-2.5,.6,sol(M,L,.4)-.5,Math.min(A+62.6,rive(M,L+.3,.4)-.2),PIERRE,'#aaa294');habil(M,L-.03,L+.68,sol(M,L,.7)-.1,Math.min(A+62.5,rive(M,L+.3,.5)-.25),.6,.42,PB);habil(M,1.85,2.2,A+52.6,A+55.6,0,.4,PB);habil(M,3,L-.1,A+52.6,A+55.6,0,.42,PB);pannes(M,O,[2.2,5.6,8.8],1.0,B);
  const k=11+1.2,ho=[{u:6.85,w:3.65,y:A+46.95,h:2.1,c:'#8f9698',p:.09}];garage(M,O,5.6,11,k-4,k,A+46.3,A+49.6,ho,{l:CIMENT,c:G,ed:.12,d:.02,cd:G,r:.25});murRue(M,[[-6,14.2,A+48.6],[-2.3,14.2,A+48.6],[.5,15,A+48.45],[3.2,14.5,A+48.8],[4.8,13.4,A+49.2],[5.6,k,A+49.7]],{l:CIMENT,c:G,ep:.3});murRue(M,[[11,k,A+49.7],[11.8,k+1.6,A+49.6],[12.7,k+4.2,A+49]],{l:CIMENT,c:G,ep:.3})},
 // ------------------------------------------------ 1187 : petit chalet clair, garage blanc et mur à haie sur l'avenue
 vm_petit(){graine(1187);const B='#77523f',M=dec(m(2),.9),O=outils(K,M),{b}=O,L=M.L,a=.9;
  balcon(M,O,.9,L+.05,A+58.05,1.25,B,{pas:2.5});for(const u of[1.0,4.3,L-.05]){poteau(O,u,1.15,A+59,rive(M,u,1)-.2,B,.13);jamb(M,u,A+57.1,.02,A+57.85,.9,B)}pannes(M,O,[1.2,4.3,7.6],1.0,B);
  const k=9.2+a,ho=[{u:-3.7,w:2.8,y:A+49.75,h:2.35,c:'#b08a62',p:.12}];garage(M,O,-6.2,1.7,k-3,k,A+49.2,A+52.15,ho,{c:'#f0eee8',ed:.16,d:.05,cd:'#d9d5cb',r:.25});for(const u of[-5.1,0])O.ais(u,.55,A+50.75,.5,k+.05,'#7a5238',.14);
  const E=entre(M,[1.75,k],[2.6,11.6]),P=outils(K,E);P.ais(.05,E.L-.1,A+49.5,1.45,.03,'#7a5a44',.14);X.choc(E,[[0,0],[E.L,0]],A+49,A+51);murRue(M,[[2.6,11.6,A+51.6],[3.6,13.6,A+51.3],[5.4,14.8,A+51.1]],{l:CREPI,c:'#e8e3d6',ep:.24,co:'#d6d0c3'});murRue(M,[[5.4,14.8,A+51.0],[10,15.8,A+50.65],[16.5,17.0,A+50.25]],{cols:['#a9a598','#96938a','#b8b3a4','#8a8881'],t:.42,c:'#cfcabd'})},
 // ------------------------------------------------ 2176 : mur de moellons et palis sur l'avenue
 vm_palis(){graine(2176);const M=dec(m(6),.62),O=outils(K,M),B='#a86a3c';bardage(M,O,.64,M.L-.02,A+60.05,u=>rive(M,u,.05)-.14,B,{});for(const[u,w]of[[1.8,.8],[4.5,1]])O.volet(u,w,A+60.7,1,.075,'#a86a3c',{});for(const[u,w]of[[1.1,1.7],[4.3,1.7]]){O.b(u-.14,w+.28,0,.03,A+58.26,A+59.54,CREPI,'#d9c9a8');for(const j of[0,1])O.volet(u+j*w/2+.01,w/2-.02,A+58.4,1,.06,'#a86a3c',{})}
  fin(()=>{for(const u of[.9,3,5.4,7.6]){const y=rive(M,u,.7)-.3;O.b(u-.09,.18,0,.85,y-.18,y+.02,BOIS,'#e9e4d8')}});
  murRue(M,[[-6.5,12.9,A+52.7],[0,13.2,A+52.7],[3.6,12.5,A+52.7],[5.0,10.6,A+53.6],[9.9,10.8,A+53.9],[10.9,13.2,A+52.8],[15,15.2,A+52.0]],{cols:PG,t:.52});cloture(M,O,[[-6.4,12.75,A+52.7],[0,13.05,A+52.7],[3.5,12.35,A+52.7],[4.95,10.5,A+53.6],[9.85,10.65,A+53.9]],'#5e4030',{palis:1,h:.95})},
 // ------------------------------------------------ 1295 : madriers sombres, terrasse, garages de moellons sur la route de Valberg
 vm_madriers(){graine(1295);const B='#38291f',M=dec(m(5),.6),O=outils(K,M),{b}=O,a=.8;
  balcon(M,O,6.0,9.0,A+61.1,.75,B,{cg:'#4d3a2d',g:'plein',h:1.1,pas:1.5});balcon(M,O,5.9,M.L+.3,A+58.6,2.9,B,{cg:'#4d3a2d',g:'plein',h:1.1,pas:1.8,e:.22});for(const u of[6.1,8,10,M.L])for(const k of[2.7]){const g=sol(M,u,k)-.4;b(u-.3,.6,k-.25,k+.2,g,A+58.4,CIMENT,'#aeaba3')}
  pannes(M,O,[6.4,8.6,11],.7,B);clins(M,O,.65,M.L-.03,A+57.9,u=>rive(M,u,.05)-.16,.0,B,{p:.22,ho:[{u:6.1,w:.85,y:A+61.2,h:2},{u:7.4,w:1,y:A+61.2,h:2},{u:6.1,w:.9,y:A+58.65,h:1.9},{u:8.1,w:1.7,y:A+58.65,h:1.9}]});
  const k=15.6+a,ho=[{u:2.95,w:2.25,y:A+50.75,h:2.05,c:'#2f2622',p:.16},{u:6.2,w:2.1,y:A+50.7,h:2.05,c:'#2f2622',p:.16}];garage(M,O,2.5,8.9,k-4.5,k,A+50.2,A+53.25,ho,{l:PIERRE,c:'#8d949a',ed:.42,d:.1,cd:'#b5b5b2',r:.25});habil(M,2.55,8.85,A+50.4,A+53.22,k,.42,['#7d8890','#6d7982','#8f979c','#99a0a4'],ho);
  // escalier de bois dans la pente
  const kd=17.4,n=26;for(let i=0;i<n;i++){const q=kd-.38*i,y=Math.max(A+50.95+.175*i,sol(M,.9,q-.2)+.03);b(.3,1.3,q-.38,q,y-.14,y,BOIS,O.va('#5a4a3e',.15));pas(M,.3,1.3,q-.38,q,y)}for(const u of[.25,1.65])rampeBois(M,O,[0,8,16,25].map(i=>[u,kd-.38*i,Math.max(A+50.95+.175*i,sol(M,.9,kd-.38*i-.2))]),.95,'#4a3a30')},
 // ------------------------------------------------ 977 : mur de moellons clairs et clôture sur l'avenue
 vm_mur(){graine(977);const M=dec(m(4),1.5),O=outils(K,M),B='#b06f42',a=.8,p=[[-8.5,12.6+a,A+61.0],[0,13.4+a,A+61.1],[6,14.2+a,A+61.15],[10.5,14.7+a,A+61.4],[14.5,15.4+a,A+61.7]];murRue(M,p,{cols:PC,t:.57,c:'#cdc3ad'});cloture(M,O,p.map(q=>[q[0],q[1]-.05,q[2]]),'#8a6a4a',{});O.volet(2.4,1.6,A+71.3,1.1,.05,'#e8e4dc',{});ouvre(O,{u:2.5,w:1,y:A+68.4,h:.9},.5,'#f0ece4',{d:0});pannes(M,O,[1.9,5,8.6],.7,B)},
 // ------------------------------------------------ 1063 : trois étages de balcons sur poteaux blancs
 vm_poteaux(){graine(1063);const B='#52392c',M=dec(m(2),.5),O=outils(K,M),{b}=O,L=M.L;for(const y of[66.35,69.5])balcon(M,O,.5,L+.05,A+y,1.3,B,{l:CIMENT,cd:'#e2ddd0',pas:2.15});balcon(M,O,3.5,8.7,A+72.4,1.2,B,{pas:2.6});for(let u=.65;u<L+.1;u+=(L-.7)/5)b(u-.11,.22,1.08,1.3,sol(M,u,1.2)-.3,A+69.3,CREPI,'#ece8e0');pannes(M,O,[1.1,3.9,8,10.8],1.2,B);const G=['#b59a72','#a08a68','#c6ae88','#8f8069'];murRue(M,[[-8,13.2,A+60.5],[-5,13.5,A+60.5],[-1.5,13.9,A+60.5]],{cols:G,t:.45,c:'#d8d1c0'});murRue(M,[[-2.8,15.4,A+57.9],[1,15.8,A+58.7]],{cols:G,t:.45,c:'#d8d1c0'});
  // escalier de pierre entre les deux murs
  for(let i=0;i<13;i++){const u=-2.6+.42*i,y=A+57.0+.18*i;b(u,.42,14.15,15.4,y-.7,y,CIMENT,O.va('#a99c84',.1));pas(M,u,.42,14.15,15.4,y)}},
 // ------------------------------------------------ 1230 : grande barre, trois galeries au sud
 vm_barre(){graine(1230);const B='#46332a',M=dec(m(6),1.3),O=outils(K,M),{b}=O,L=M.L,k=1.42;b(1.35,.95,0,k+.02,A+50.5,A+62.55,CREPI,'#e9e7e1');
  for(const y of[54,56.8,59.6]){b(2.3,L-2.2,0,k,A+y-.38,A+y,CREPI,'#e9e7e1');pas(M,2.3,L-2.2,0,k,A+y);for(const v of[.2,.45,.7,.95])for(let u=2.35;u<L;u+=6)b(u,Math.min(6,L+.05-u),k+.02,k+.06,A+y+v,A+y+v+.11,BOIS,O.va(B,.15))}
  for(let u=2.4;u<L+.1;u+=2.02){b(u-.05,.1,k-.0,k+.1,A+53.4,Math.min(A+62.5,rive(M,Math.min(u,L-.1),k)-.1),BOIS,B);fin(()=>jamb(M,u,A+61.2,.03,A+62.35,k,B,.05))}
  for(let u=8.3;u<L-1;u+=5.98)for(const y of[54,56.8,59.6])T2(M.V(u,A+y,.02),M.V(u,A+y,k-.1),M.V(u,A+y+1.05,k-.1),M.V(u,A+y+1.95,.02),BOIS,lin('#6a4130'));fin(()=>{for(let u=1.4;u<L-.1;u+=.32)b(u,.3,.012,.03,A+61.25,A+62.55,BOIS,O.va('#5a3a2a',.15))});
  // jambes de force du bout est
  for(const k_ of[.4,-1])tube([M.V(L,A+60.8,k_),M.V(L+1.2,A+62.4,k_)],.07,B,0,4)},
 // ------------------------------------------------ 2572 : même barre, coursives d'entrée côté avenue
 vm_coursives(){graine(2572);const B='#4f3a2f',M=dec(m(0),.62),O=outils(K,M),{b}=O,L=M.L,k=1.1;
  for(const y of[53.95,56.85,59.7]){b(.7,L-.8,0,k,A+y-(y>55?.38:.6),A+y,CREPI,'#e6e3db');pas(M,.7,L-.8,0,k,A+y);for(const v of[.2,.5,.8])for(let u=.75;u<L-.2;u+=6)b(u,Math.min(6,L-.15-u),k+.02,k+.06,A+y+v,A+y+v+.12,BOIS,O.va(B,.15))}
  for(let u=1.5;u<L-.1;u+=2.05){b(u-.07,.14,k-.03,k+.11,A+53.3,A+60.9,BOIS,B);tube([M.V(u,A+60.6,k+.04),M.V(u,A+62.0,1.55)],.075,B,0,4)}
  fin(()=>{for(const y of[54,56.95,59.8])for(let j=0;j<8;j++)for(const e of[1.65,3.35]){const u=3+5.15*j+e;if(u<39.6)b(u-.06,.92,0,.07,A+y+1.33,A+y+1.4,CIMENT,'#f0ede6')}})},
 // ------------------------------------------------ 1201 : trois étages de balcons rouge-brun
 vm_rouge(){graine(1201);const B='#7a3426',M=dec(m(3),.62),O=outils(K,M);for(const y of[69.5,72.45,75.4])balcon(M,O,1.2,M.L-.6,A+y,1.15,B,{l:CIMENT,cd:'#ddd6c8',g:'plein',pas:4})}
}};
