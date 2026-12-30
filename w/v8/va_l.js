// Valberg, rue de l'Entasse, secteur L : 1276, 2021, 1275, 1297, 1269, 1260, 1252, 1145, 1060, 1272 et la plate-forme du 1054.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,SN=5,PT=9,HP=2,ZINC='#8b8f90';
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
 const bardage=(M,O,u0,u1,y0,t,c,o={})=>{const p=o.p??.16,k=o.k??.03;for(let u=u0;u<u1-.02;u+=p){const w=Math.min(p-.004,u1-u),a=t(u),b=t(u+w),l=typeof y0==='function'?y0(u+w/2):y0,q=O.va(c,.22);if(Math.min(a,b)<l+.02)continue;Q(M.V(u,l,k),M.V(u+w,l,k),M.V(u+w,b,k),M.V(u,a,k),BOIS,q);fin(()=>{Q(M.V(u,l,0),M.V(u+w,l,0),M.V(u+w,l,k),M.V(u,l,k),BOIS,sc(q,.6))})}};
 const clins=(M,O,u0,u1,y0,top,k,c,o={})=>{const p=o.p??.17,y1=o.y1??1e9;let yM=-1e9;for(let u=u0;u<=u1+.001;u+=(u1-u0)/40)yM=Math.max(yM,top(u));
  for(let y=y0;y<Math.min(yM,y1)-.03;y+=p){const e=Math.min(p+.004,y1-y),ym=y+e*.6;let[a,b]=o.lim?o.lim(ym):[u0,u1];while(a<b&&top(a)<ym)a+=.04;while(b>a&&top(b)<ym)b-=.04;if(b-a<.06)continue;
   let S=[[a,b]];for(const h of o.ho??[])if(y+e>h.y+.02&&y<h.y+h.h-.02)S=S.flatMap(([s,t])=>[[s,Math.min(t,h.u)],[Math.max(s,h.u+h.w),t]]).filter(([s,t])=>t-s>.03);
   for(const[s,t]of S){const n=Math.max(1,Math.round((t-s)/3.4));for(let i=0;i<n;i++){const f=s+(t-s)*i/n,g=s+(t-s)*(i+1)/n,q=O.va(c,.22);Q(M.V(f,y,k+.02),M.V(g,y,k+.02),M.V(g,y+e,k+.006),M.V(f,y+e,k+.006),BOIS,q);fin(()=>Q(M.V(f,y,k-.01),M.V(g,y,k-.01),M.V(g,y,k+.02),M.V(f,y,k+.02),BOIS,sc(q,.45)))}}}};
 const console_=(M,O,u,y,c,D=.62,dy=1.15,w=.07)=>{const P=[[.03,-dy],[.1,-dy*.62],[.28,-dy*.27],[D,-.06]],k=lin(c),e=.13;for(let i=1;i<P.length;i++){const[a,f]=P[i-1],[b,g]=P[i];for(const s of[-1,1]){const x=u+s*w,q=[M.V(x,y+f,a),M.V(x,y+g,b),M.V(x,y+g-e*.2,b+e),M.V(x,y+f-e*.2,a+e)];T2(...q,BOIS,sc(k,.9))}Q(M.V(u-w,y+f-e*.2,a+e),M.V(u+w,y+f-e*.2,a+e),M.V(u+w,y+g-e*.2,b+e),M.V(u-w,y+g-e*.2,b+e),BOIS,k)}O.b(u-w-.01,2*w+.02,0,D+.12,y-.06,y+.12,BOIS,O.va(c,.1))};
 const entre=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),M=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]);M.L=l;return M},MO=repere([0,0],[1,0]);
 const murL=(M,p,yt,t,cols,o={})=>{const W=chemin(M,p),L=W.L,n=Math.max(1,Math.round(L/.8)),yb=o.yb??(s=>{const q=W.V(s,0,.45);return Math.min(yt(s)-.25,K.hAt(q[0],q[2])-.25)}),e=o.ep??.45,j=lin(o.j??'#8b867b');
  for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n,A0=yb(a),B0=yb(b),A1=yt(a),B1=yt(b);Q(W.V(a,A0),W.V(b,B0),W.V(b,B1),W.V(a,A1),CIMENT,sc(j,.9+.15*rn()));Q(W.V(b,B0,-e),W.V(a,A0,-e),W.V(a,A1,-e),W.V(b,B1,-e),CIMENT,j);
   const c=o.cou,h=c?.1:0,g=c?.07:0,k=lin(c??cols[0]);Q(W.V(a,A1+h,g),W.V(b,B1+h,g),W.V(b,B1+h,-e-g),W.V(a,A1+h,-e-g),CIMENT,k);if(c)Q(W.V(a,A1-.02,g),W.V(b,B1-.02,g),W.V(b,B1+h,g),W.V(a,A1+h,g),CIMENT,sc(k,.92));
   quad(W.V(a,A1+h+.05,g),W.V(b,B1+h+.05,g),W.V(b,B1+h+.05,-e-g),W.V(a,A1+h+.05,-e-g),SN,[.86,.89,.93])}
  for(const[s,q]of[[0,1],[L,-1]]){const P=[W.V(s,yb(s),-e),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-e)];Q(...(q>0?P:[P[1],P[0],P[3],P[2]]),CIMENT,j)}
  moellons(W,0,L,yb,yt,t,cols,o);if(o.choc!==0)X.choc(M,p,Math.min(yb(0),yb(L)),Math.max(yt(0),yt(L))+(o.plus??0));return W};
 const poutre=(M,p,e,k0,k1,c)=>{const k=lin(c);for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[u,v]=p[i],l=Math.hypot(u-a,v-b)||1,x=-(v-b)/l*e/2,y=(u-a)/l*e/2,s=u<a?-1:1,q=[[a-x*s,b-y*s],[u-x*s,v-y*s],[u+x*s,v+y*s],[a+x*s,b+y*s]];if(s<0)[q[0],q[1],q[2],q[3]]=[q[1],q[0],q[3],q[2]];const f=j=>M.V(q[j][0],q[j][1],k1),g=j=>M.V(q[j][0],q[j][1],k0),z=sc(k,.92+.16*rn());Q(f(0),f(1),f(2),f(3),BOIS,z);Q(g(1),g(0),g(3),g(2),BOIS,z);Q(f(3),f(2),g(2),g(3),BOIS,z);Q(g(0),g(1),f(1),f(0),BOIS,sc(z,.8))}};
 const muret=(M,p,y0,ep,l,c,co)=>{const kc=lin(c),W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const e=ep/2,b=s=>typeof y0==='function'?y0(s):y0,h=s=>li(p.map((q,i)=>[S[i],q[2]]),s),n=Math.max(1,Math.ceil(W.L/1.2)),T=[...new Set([...S,...[...Array(n+1)].map((_,i)=>W.L*i/n)])].sort((a,b)=>a-b).filter((v,i,t)=>!i||v-t[i-1]>.01);
  for(let i=1;i<T.length;i++){const s=T[i-1]+1e-4,t=T[i]-1e-4,f=(a,z,w,k)=>Q(W.V(a,b(a),w),W.V(z,b(z),w),W.V(z,h(z),w),W.V(a,h(a),w),l,k);f(s,t,e,kc);f(t,s,-e,kc);const x=e+(co?.05:0),d=co?.07:0;Q(W.V(s,h(s)+d,x),W.V(t,h(t)+d,x),W.V(t,h(t)+d,-x),W.V(s,h(s)+d,-x),co?CIMENT:l,co?lin(co):kc);if(co)for(const g of[1,-1]){const a=g>0?s:t,z=g>0?t:s;Q(W.V(a,h(a),g*x),W.V(z,h(z),g*x),W.V(z,h(z)+d,g*x),W.V(a,h(a)+d,g*x),CIMENT,lin(co))}}
  for(const[s,g]of[[1e-4,-1],[W.L-1e-4,1]])Q(W.V(s,b(s),g*e),W.V(s,b(s),-g*e),W.V(s,h(s),-g*e),W.V(s,h(s),g*e),l,kc);X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...T.map(b)),Math.max(...p.map(q=>q[2])));return{W,h,b,e}};
 // ------- aides propres à ce fichier
 const up=(p,l,k)=>{const n=(p[1][2]-p[0][2])*(p[3][0]-p[0][0])-(p[1][0]-p[0][0])*(p[3][2]-p[0][2]);quad(...(n>0?p:[p[0],p[3],p[2],p[1]]),l,k)};
 // cour posée au-dessus du terrain : quatre coins [u,k], altitude y, jupe de béton
 const cour=(M,p,y,c='#5b5a58',j='#9b978f')=>{up(p.map(([u,k])=>M.V(u,y,k)),11,lin(c));p.forEach(([u,k],i)=>{const[v,l]=p[(i+1)%p.length],a=M.at(u,k),b=M.at(v,l),f=q=>Math.min(y-.05,K.hAt(...q)-.35);Q([a[0],f(a),a[1]],[b[0],f(b),b[1]],[b[0],y,b[1]],[a[0],y,a[1]],CIMENT,lin(j));Q([b[0],f(b),b[1]],[a[0],f(a),a[1]],[a[0],y,a[1]],[b[0],y,b[1]],CIMENT,lin(j))})};
 // petit toit à deux pans, faîtage perpendiculaire au mur
 const toitet=(M,O,u0,um,u1,y0,yf,k0,k1,c,cb,e=.06)=>{for(const[a,b,ya,yb]of[[u0,um,y0,yf],[um,u1,yf,y0]]){const p=d=>[M.V(a,ya+d,k1),M.V(b,yb+d,k1),M.V(b,yb+d,k0),M.V(a,ya+d,k0)];up(p(e),ME,lin(c));up(p(e+.05),SN,[.86,.89,.93]);const q=p(0);Q(q[3],q[2],q[1],q[0],BOIS,sc(lin(cb),.7));const f=(d,h)=>Q(M.V(a,ya+d,k1+.01),M.V(b,yb+d,k1+.01),M.V(b,yb+h,k1+.01),M.V(a,ya+h,k1+.01),BOIS,lin(cb));f(-.12,e)}
  for(const[u,s]of[[u0,-1],[u1,1]])O.b(s<0?u-.03:u,.03,k0,k1,y0-.08,y0+e,BOIS,cb)};
 const incl=(M,O,u,w,k0,k1,ym,yb,c,cb)=>{const p=d=>[M.V(u,yb+d,k1),M.V(u+w,yb+d,k1),M.V(u+w,ym+d,k0),M.V(u,ym+d,k0)];up(p(.05),ME,lin(c));up(p(.1),SN,[.86,.89,.93]);const q=p(0);Q(q[3],q[2],q[1],q[0],BOIS,lin(cb));O.b(u,w,k1-.02,k1+.02,yb-.08,yb+.06,BOIS,cb);for(const x of[u,u+w-.04]){for(const g of[0,.04]){const a=M.V(x+g,ym-.1,k0),b=M.V(x+g,yb-.08,k1),c1=M.V(x+g,yb+.05,k1),d=M.V(x+g,ym+.05,k0);Q(...(g?[b,a,d,c1]:[a,b,c1,d]),BOIS,lin(cb))}}};
 // porte pleine dans une ouverture de la peau
 const porte=(O,h,c,o={})=>{O.ais(h.u+.03,h.w-.06,h.y+.02,h.h-.05,-.08,c,o.p??.14);for(const f of o.pan??[.12,.5]){O.b(h.u+.12,h.w-.24,-.08,-.06,h.y+h.h*f,h.y+h.h*(f+.3),BOIS,O.va(c,.1))}O.b(h.u+h.w-.14,.04,-.08,-.02,h.y+.95,h.y+1.08,METAL,'#8b8f90')};
 // porte de garage à lames
 const garage=(O,h,c,o={})=>{const n=Math.round(h.h/(o.e??.12));for(let i=0;i<n;i++)O.b(h.u+.01,h.w-.02,-.1,-.075-(i%2?.006:0),h.y+.01+(h.h-.02)*i/n,h.y+(h.h-.02)*(i+1)/n-.008,o.m??BOIS,O.va(c,.08))};
 const poteau=(M,O,u,k,e,y0,y1,c)=>O.b(u-e/2,e,k-e/2,k+e/2,y0,y1,BOIS,O.va(c,.1));
 // clôture de piquets libre : tracé [u,k], sol lu sur le terrain
 const piquets=(M,O,p,h,c,o={})=>{const W=chemin(M,p),y=s=>{const q=W.V(s,0);return o.y?o.y(s):K.hAt(q[0],q[2])},g=(s,e,y0,y1,a,k)=>{Q(W.V(s,y0,a),W.V(s+e,y0,a),W.V(s+e,y1,a),W.V(s,y1,a),BOIS,k);Q(W.V(s+e,y0,-a),W.V(s,y0,-a),W.V(s,y1,-a),W.V(s+e,y1,-a),BOIS,k)};const n=Math.max(1,Math.round(W.L/1.6));
  for(let i=0;i<n;i++){const a=W.L*i/n,b=W.L*(i+1)/n-1e-3;for(const v of o.li??[.25,h-.25]){const k=O.va(c,.15);for(const s of[1,-1]){const q=[W.V(a,y(a)+v,s*.02),W.V(b,y(b)+v,s*.02),W.V(b,y(b)+v+.08,s*.02),W.V(a,y(a)+v+.08,s*.02)];Q(...(s>0?q:[q[1],q[0],q[3],q[2]]),BOIS,k)}}g(a,.09,y(a)-.3,y(a)+h,.045,O.va(c,.1))}
  fin(()=>{const e=o.p??.14;for(let s=.02;s<W.L-e;s+=e)g(s,e-(o.j??.045),y(s)+(o.b??.06),y(s)+h-.04+(rn()-.5)*(o.ir??.05),.034,O.va(c,.3))});if(o.choc!==0)X.choc(M,p,Math.min(y(0),y(W.L))-.3,Math.max(y(0),y(W.L))+h);return W};
 // garde-corps à croix entre deux points, à l'altitude y
 const croix2=(M,O,p,y,h,c,pas=2.4)=>{const W=chemin(M,p);for(let i=1,s=0;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),n=Math.max(1,Math.round(l/pas)),bar=(a,ya,b,yb,e,d)=>{const k=O.va(c,.15);for(const g of[1,-1]){const q=[W.V(a,ya-e,g*d),W.V(b,yb-e,g*d),W.V(b,yb+e,g*d),W.V(a,ya+e,g*d)];Q(...(g>0?q:[q[1],q[0],q[3],q[2]]),BOIS,k)}Q(W.V(a,ya+e,d),W.V(b,yb+e,d),W.V(b,yb+e,-d),W.V(a,ya+e,-d),BOIS,sc(k,1.08))};
   for(let j=0;j<n;j++){const a=s+l*j/n+.002,b=s+l*(j+1)/n-.002;bar(a,y+h,b,y+h,.045,.06);bar(a,y+h-.22,b,y+h-.22,.035,.025);bar(a,y+.12,b,y+.12,.035,.025);fin(()=>{bar(a+.06,y+.17,b-.06,y+h-.27,.03,.02);bar(a+.06,y+h-.27,b-.06,y+.17,.03,.015)})}
   for(let j=0;j<=n;j++){const q=W.V(Math.min(W.L-1e-3,Math.max(1e-3,s+l*j/n)),y),u=(q[0]-M.at(0)[0])*M.D[0]+(q[2]-M.at(0)[1])*M.D[1],k=(q[0]-M.at(0)[0])*M.o[0]+(q[2]-M.at(0)[1])*M.o[1];O.b(u-.07,.14,k-.07,k+.07,y-.1,y+h+.03,BOIS,O.va(c,.1))}s+=l}X.choc(M,p,y-.3,y+h)};
 const pose=(M,g)=>{const O=outils(K,M);graine(g);return O};
 // planches verticales, coupées autour des baies
 const bardage2=(M,O,u0,u1,y0,t,c,ho)=>{const U=[u0,u1,...ho.flatMap(h=>[h.u,h.u+h.w])].sort((a,b)=>a-b);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],g=(a+b)/2;if(b-a<.03)continue;let y=y0;for(const h of ho.filter(h=>h.u<g&&h.u+h.w>g).sort((p,q)=>p.y-q.y)){bardage(M,O,a,b,y,()=>h.y,c);y=h.y+h.h}bardage(M,O,a,b,y,t,c)}};
 const rep=(A,p)=>{const o=A.at(0),x=p[0]-o[0],z=p[1]-o[1];return[x*A.D[0]+z*A.D[1],x*A.o[0]+z*A.o[1]]};
 const BL='#e6e2da',bas=(M,...us)=>Math.min(...us.map(u=>K.hAt(...M.at(u,.4))))-.4;
 return{
  // 1276 : chalet miel à clins, poteaux apparents, porche au nord-ouest
  vl_chalet7(){const C='#a98a64',Cp='#9b7c58',Cv='#b3966e',Cr='#8a6c4c';
   {const M=m(4),O=pose(M,41),L=M.L,t=haut(M,.1),ho=[{u:2.45,w:.85,y:1729.72,h:.74},{u:4.35,w:.85,y:1729.75,h:.72},{u:3.35,w:.85,y:1732.38,h:.74},{u:5.25,w:.85,y:1732.45,h:.72}].map(h=>({...h,d:.12,c:C})),y0=bas(M,0,L/2,L);
    mur(M,{y0,yt:1734,ho},C,'#6f573c','#c2a47c');clins(M,O,0,L,1728.15,t,.035,C,{ho,p:.13});for(const h of ho)ferme(O,h,Cv,{k:.03,p:.14});
    O.b(-.02,L+.04,-.02,.06,y0,1728.15,PIERRE,'#8b877f');
    for(const u of[.1,2.05,4.18,6.3,L-.1])O.b(u-.09,.18,.02,.075,1728.1,Math.min(t(u-.09),t(u+.09))-.05,BOIS,O.va(Cp,.08));
    O.b(0,L,.02,.08,1730.62,1730.8,BOIS,Cp);O.b(2.3,3.95,.05,.13,1730.48,1730.66,BOIS,Cv);O.b(2.1,4.15,.04,.12,1733.14,1733.32,BOIS,Cv);
    O.b(.28,.26,.05,.08,1729.9,1730.16,BOIS,'#a57a4c');O.b(6.3,.42,.08,.4,1728.05,1729.75,METAL,'#3c3a38');O.b(6.27,.5,.06,.44,1729.6,1729.9,METAL,'#2e2c2b');
    fin(()=>{for(const u of[2.05,6.3,L-.35])console_(M,O,u,t(u)-.22,Cr,.78,1.05,.07);console_(M,O,4.18,t(4.18)-.3,Cr,.8,1.1,.07)});
    // muret de pierre à l'angle du porche
    const y=1728.5;murL(M,[[-1258.9,-1666.0],[-1260.7,-1664.9],[-1259.6,-1663.8]].map(p=>rep(M,p)),()=>y,.3,['#8d8a84','#7d7a75','#9a968e','#86807a'],{ep:.4,cou:'#a39f97'})}
   {const M=m(5),O=pose(M,42),W=m(1),L=M.L,ho=[],y0=bas(M,0,L);mur(M,{y0,yt:1732,ho,top:haut(M,.1)},C,'#6f573c','#c2a47c');clins(M,O,0,L,1728.05,haut(M,.1),.035,C,{p:.13});O.b(0,L,-.02,.05,y0,1728.05,PIERRE,'#8b877f');
    {const O1=pose(W,43),h1=[],b0=bas(W,0,W.L/2,W.L);mur(W,{y0:b0,yt:1732,ho:h1},C,'#6f573c','#c2a47c');clins(W,O1,0,W.L,1728.2,haut(W,.1),.035,C,{p:.13});O1.b(0,W.L,-.02,.05,b0,1728.2,PIERRE,'#8b877f')}
    // plancher du porche, poteaux, poutre, garde-corps
    const u0=-1.0,u1=2.75,k1=2.45,f=1728.02;O.b(u0,u1-u0,.05,k1,f-.2,f,BOIS,Cr);pas(M,u0,u1-u0,.05,k1,f);O.b(u0+.05,u1-u0-.1,k1-.3,k1-.05,Math.min(K.hAt(...M.at(u0,k1)),K.hAt(...M.at(u1,k1)))-.4,f-.2,PIERRE,'#8b877f');for(const[u,g]of[[u0+.05,1]])O.b(u,.25,.1,k1-.3,K.hAt(...M.at(u0,1))-.5,f-.2,PIERRE,'#8b877f');
    for(const u of[.5,3.0]){poteau(M,O,u,2.3,.24,f-.4,1730.2,Cr);for(const s of[-1,1]){const x=u+s*.75;if(x>3.3)continue;poutre(M,[[u+s*.08,1729.35],[u+s*.35,1729.75],[x,1730.1]],.14,2.24,2.36,Cr)}}
    O.b(-.9,4.3,2.18,2.42,1730.08,1730.32,BOIS,O.va(Cp,.1));O.b(2.9,.2,0,2.4,1730.32,1730.5,BOIS,O.va(Cp,.1));
    garde(M,O,-.97,3.6,2.4,f,1.05,Cr,{p:.17,l:.09,po:[-.95,.5,1.75,2.6],ret:1,k0:.05});X.choc(M,[[-1,.05],[-1,2.42],[2.65,2.42],[2.65,.05]],f-.3,f+1.05)}},
  // 2021 : enduit blanc, haut brun, auvent d'entrée sur deux poteaux
  vl_auvent(){const B='#43312c',Bv='#8a4a2e',cb='#5b3a30';
   {const M=m(3),O=pose(M,51),L=M.L,t=haut(M,.1),ho=[{u:4.0,w:.5,y:1728.9,h:1.98},{u:5.2,w:.5,y:1728.9,h:1.98},{u:3.58,w:.46,y:1731.68,h:.6},{u:5.18,w:.46,y:1731.68,h:.6}].map((h,i)=>({...h,d:i<2?.1:.14,c:'#f0eee8'})),y0=bas(M,0,L/2,L);
    // le mur blanc s'arrête à 1731,2 ; planches verticales au-dessus
    ho[0].h=ho[1].h=.98+.05;mur(M,{y0,yt:1731.2,ho},BL,'#a9a59b','#f3f0ea',P=>P.bo(-1,1731.18,L+2,6,B));bardage2(M,O,0,L,1731.2,t,B,ho.slice(2));
    for(const h of ho.slice(0,2)){O.ais(h.u+.01,h.w-.02,h.y+.02,h.h-.03,-.05,cb,.13);O.b(h.u+h.w-.1,.03,-.05,.0,h.y+.5,h.y+.6,METAL,'#8b8f90')}
    for(const h of ho.slice(2)){fenetre(O,h,'#e9e7e2',{v:1});cadreb(O,h,'#e6e4de',.05);O.b(h.u-.1,h.w+.2,-.02,.1,h.y-.08,h.y,CIMENT,'#e6e4de');fin(()=>{for(const x of[.12,.23,.34])O.b(h.u+x-.008,.016,.02,.036,h.y+.03,h.y+h.h-.03,METAL,'#2b2a29');})}
    fin(()=>{const c=M.V(4.5,1732.72,.42),n=18,k=lin('#d9d7d1'),e=[M.o[0]*.3,M.o[1]*.3];const p=a=>[c[0]+M.D[0]*Math.cos(a)*.48,c[1]+Math.sin(a)*.48,c[2]+M.D[1]*Math.cos(a)*.48];const z=M.V(4.5,1732.72,.3);for(let i=0;i<n;i++){const a=p(i/n*6.283),b=p((i+1)/n*6.283);Q(z,z,a,b,METAL,k);Q(z,z,b,a,METAL,sc(k,.7))}tube([M.V(4.5,1732.5,0),M.V(4.5,1732.6,.3)],.025,'#8b8f90',0,5);tube([M.V(4.5,1732.3,.32),M.V(4.5,1732.6,.75)],.014,'#8b8f90',0,5)});
    auvents(O,[.6,2.5,L/2,6.1,L-.6],u=>t(u),B,.75);
    // auvent
    const um=4.2,a=2.5,b=6.0;toitet(M,O,a,um,b,1730.38,1731.22,-.01,2.6,'#8f8b86',cb);for(const u of[3.06,5.5]){poteau(M,O,u,2.0,.3,1728.2,1730.2,cb);}O.b(a+.1,b-a-.2,1.88,2.12,1730.16,1730.34,BOIS,cb);for(const u of[3.06,5.5])O.b(u-.08,.16,0,2.5,1730.2,1730.36,BOIS,cb);
    // avant-cour d'enrobé, bordures blanches
    const Yc=(u,k)=>1728.62-Math.max(0,1728.56-K.hAt(...M.at(u,4.4)))*Math.max(0,(k-1.4)/3);{const U=[...Array(9)].map((_,i)=>-.6+(L+1.9)*i/8),J=[.02,1.4,2.15,2.9,3.65,4.4],c=lin('#565450'),b=lin('#cfccc4');for(let j=1;j<6;j++){const p=J[j-1],q=J[j];for(let i=1;i<9;i++)up([M.V(U[i-1],Yc(U[i-1],p),p),M.V(U[i],Yc(U[i],p),p),M.V(U[i],Yc(U[i],q),q),M.V(U[i-1],Yc(U[i-1],q),q)],11,c);pas(M,-.6,L+1.9,p,q,(Yc(L/2,p)+Yc(L/2,q))/2);for(const u of[-.6,L+1.3]){const f=k=>Math.min(Yc(u,k)-.05,K.hAt(...M.at(u,k))-.3),w=[M.V(u,f(p),p),M.V(u,f(q),q),M.V(u,Yc(u,q),q),M.V(u,Yc(u,p),p)];Q(...w,CIMENT,b);Q(w[1],w[0],w[3],w[2],CIMENT,b)}}}{const G=entre([-1237.4,-1649.5],[-1236.2,-1652.6]),g=pose(G,53);for(const u of[.05,G.L/2,G.L-.05])g.b(u-.06,.12,-.06,.06,K.hAt(...G.at(u))-.3,1729.6,BOIS,'#7a5436');garde(G,g,0,G.L,.03,1728.6,1.0,'#7a5436',{p:.17,l:.09});X.choc(G,[[0,0],[G.L,0]],1728.3,1729.6)}for(const[p,q]of[[2.4,3.05],[3.05,3.7],[3.7,4.35]])O.b(3.1,.16,p,q,Yc(3.1,q)-.15,Yc(3.1,p)+.14,CIMENT,'#dcd9d2');O.b(L+.02,1.3,.02,.18,1728.6,1728.72,CIMENT,'#dcd9d2')}
   {const M=m(2),O=pose(M,52),L=M.L,t=haut(M,.1),ho=[{u:1.12,w:.56,y:1729.3,h:.62,d:.14},{u:3.0,w:.98,y:1728.88,h:1.02,d:.06},{u:5.2,w:.98,y:1728.88,h:1.02,d:.06}].map(h=>({...h,c:'#f0eee8'})),y0=bas(M,0,L/2,L);
    mur(M,{y0,yt:1731.2,ho},BL,'#a9a59b','#f3f0ea',P=>P.bo(-1,1731.18,L+2,6,B));bardage2(M,O,0,L,1731.2,t,B,[]);
    fenetre(O,ho[0],'#e9e7e2',{v:1});fin(()=>{for(const x of[.1,.22,.34,.46])O.b(ho[0].u+x-.008,.016,.02,.036,ho[0].y+.03,ho[0].y+.6,METAL,'#d9d7d1')});for(const h of ho.slice(1))ferme(O,h,'#97603c',{k:-.01,p:.16});for(const h of ho)O.b(h.u-.08,h.w+.16,-.02,.1,h.y-.1,h.y-.01,CIMENT,'#dcd9d2');
    fin(()=>{for(const[u,y]of[[.5,1730.3],[7.1,1727.7]]){O.b(u-.03,.06,0,.12,y,y+.05,METAL,'#d9d7d1');O.b(u-.09,.18,.06,.24,y+.05,y+.12,METAL,'#d9d7d1')}});
    // rampe de béton qui descend le long du mur, garde-corps de fer noir
    const f=u=>1728.6-Math.max(0,u-.4)*.158,n=7;for(let i=0;i<n;i++){const a=i*L/n,b=(i+1)*L/n,p=[[a,.02],[b,.02],[b,1.35],[a,1.35]],g=([u,k])=>M.V(u,f(u),k);up(p.map(g),11,lin('#5b5a58'));const h=u=>Math.min(f(u)-.1,K.hAt(...M.at(u,1.4))-.3);Q(M.V(a,h(a),1.35),M.V(b,h(b),1.35),M.V(b,f(b)+.08,1.35),M.V(a,f(a)+.08,1.35),CIMENT,lin('#d2cec6'));Q(M.V(b,f(b)+.08,1.2),M.V(a,f(a)+.08,1.2),M.V(a,f(a)+.08,1.35),M.V(b,f(b)+.08,1.35),CIMENT,lin('#d2cec6'));pas(M,a,b-a,.02,1.35,f((a+b)/2))}
    fin(()=>{const u0=1.4,u1=L,N=26;for(const v of[.92,.12])tube([M.V(u0,f(u0)+v,1.28),M.V(u1,f(u1)+v,1.28)],v>.5?.022:.014,'#2b2a29',0,5);for(let i=0;i<=N;i++){const u=u0+(u1-u0)*i/N;tube([M.V(u,f(u)+(i%9?.12:0),1.28),M.V(u,f(u)+.92,1.28)],i%9?.009:.018,'#2b2a29',0,4)}});X.choc(M,[[1.4,1.28],[L,1.28]],1727,1729.6)}},
  // 1275 : chalet de rondins et planches presque noirs, pignon sur la rue
  vl_sombre(){const C='#3f281e';const M=m(3),O=pose(M,61),L=M.L,t=haut(M,.1),ho=[{u:2.62,w:.92,y:1730.78,h:.68},{u:4.78,w:.52,y:1730.86,h:.58},{u:1.25,w:.62,y:1728.95,h:.85},{u:3.05,w:.86,y:1727.75,h:1.95}].map(h=>({...h,d:.1,c:C})),y0=bas(M,0,L/2,L);
   mur(M,{y0,yt:1732,ho},C,'#24160f','#5a3d2c');clins(M,O,0,L,1727.5,t,.045,C,{ho,p:.19});O.b(0,L,-.02,.06,y0,1727.5,CIMENT,'#8f8a82');
   for(const h of ho.slice(0,2)){ferme(O,h,'#7c4a26',{k:.02,p:.15});cadreb(O,h,'#5b3722',.07)}ferme(O,ho[2],'#4a3022',{k:.0,p:.15});cadreb(O,ho[2],'#32201a',.07);porte(O,ho[3],'#4c4a44');cadreb(O,ho[3],'#32201a',.08);
   incl(M,O,2.75,1.45,.05,.8,1729.98,1729.72,'#8f9090','#3a2a22');for(const u of[1.9,3.2,4.95,6.7])O.b(u-.07,.14,.02,.12,1727.5,Math.min(t(u-.07),t(u+.07))-.05,BOIS,O.va(C,.12));
   auvents(O,[.5,2.6,L/2,6.3,L-.5],u=>t(u),C,.6);O.b(2.9,1.15,.05,.75,Math.min(1727.5,K.hAt(...M.at(3.4,.6))-.2),1727.72,CIMENT,'#8f8a82');pas(M,2.9,1.15,.05,.75,1727.72);
   piquets(M,O,[[-3.6,.4],[-.15,.4]],1.05,'#3a2a22',{p:.13,j:.02});
   // sur la vallée : dalle du balcon, balustres sombres
   {const V=m(1),A=pose(V,62),l=V.L;A.b(-.05,l*.79,.0,1.35,1727.45,1727.7,CIMENT,'#c9c2b2');garde(V,A,-.05,l*.79,1.32,1727.7,1.02,C,{p:.2,l:.12,ret:1,k0:.05});neige(V,.05,l*.75,.1,1.2,1727.7);
    fin(()=>{const Y=V.at(0,2.6),n=6;for(let j=0;j<n;j++)A.b(-.4,l+.2,2.55+(j%2)*.05,2.62+(j%2)*.05,1723.7+j*.2,1723.84+j*.2,BOIS,A.va('#8a7a66',.3));for(let i=0;i<=8;i++)A.b(-.4+i*l/8.2,.1,2.5,2.72,1723.3,1725.05,BOIS,'#6f604f')});X.choc(V,[[-.4,2.6],[l-.2,2.6]],1723.3,1725)}},
  // 1297 : pierre au rez-de-chaussée, bois miel, balcon et pignon vitré
  vl_miel(){const C='#94602f',Cc='#8a5a2e',G='#33363a',PI=['#a3927a','#97876f','#b0a088','#8d7f6c','#aa9a86'];
   {const M=m(2),O=pose(M,71),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:.62,w:L-.9,y:1730.18,h:.76,d:.16}],f=1731.62,um=4.35,pg=(u)=>1735.05-Math.abs(u-um)*.5;
    ho[0].c='#33363a';mur(M,{y0,yt:1731,ho},'#8f836f','#7d705c','#a3967f',P=>P.bo(-1,1730.98,L+2,8,C));
    moellons(M,0,L,()=>Math.max(y0,1727.6),()=>1730.1,.5,PI,{e:.05});for(const[a,b]of[[0,.55],[L-.26,L]])moellons(M,a,b,()=>1730.1,()=>1731,.3,PI,{e:.05});
    // bandeau vitré
    {const h=ho[0],n=6,w=h.w/n;O.b(h.u,h.w,-.15,-.03,h.y,h.y+.05,METAL,G);O.b(h.u,h.w,-.15,-.03,h.y+h.h-.05,h.y+h.h,METAL,G);for(let i=0;i<n;i++){const x=h.u+w*i;O.b(x,.05,-.15,-.03,h.y,h.y+h.h,METAL,G);if(i===2||i===3)O.b(x+.05,w-.05,-.1,-.06,h.y+.05,h.y+h.h-.05,METAL,'#3b3e42');else O.vitre(x+.05,w-.05,h.y+.05,h.h-.1,-.1,.3)}}
    // bois au-dessus, coupé par les deux vitrages du pignon
    const V0=1.5,V1=7.2,vy=f+.05,cp=(u)=>u>V0&&u<V1&&Math.abs(u-um)>.12;const n=44;for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n,k=O.va(C,.16),mi=(a+b)/2;const q=(x0,x1,z0,z1)=>Q(M.V(a,x0,.05),M.V(b,x1,.05),M.V(b,z1,.05),M.V(a,z0,.05),BOIS,k);if(cp(mi)){q(1731,1731,vy,vy);if(t(a)>pg(a)||t(b)>pg(b))q(pg(a),pg(b),Math.max(t(a),pg(a)),Math.max(t(b),pg(b)))}else q(1731,1731,t(a),t(b))}
    for(const[a,b]of[[V0,um-.12],[um+.12,V1]]){const s=3;for(let i=0;i<s;i++){const x=a+(b-a)*i/s,z=a+(b-a)*(i+1)/s;Q(M.V(x,vy,.02),M.V(z,vy,.02),M.V(z,pg(z),.02),M.V(x,pg(x),.02),METAL,lin('#2c3138'));K.K0.quad(M.V(z-.03,vy+.05,.03),M.V(x+.03,vy+.05,.03),M.V(x+.03,pg(x+.03)-.06,.03),M.V(z-.03,pg(z-.03)-.06,.03),8,[Math.min(1,(z-x)/8),.4,.3],[[0,0],[z-x,0],[z-x,1.6],[0,1.6]]);O.b(x-.03,.06,.02,.07,vy,pg(x)-.02,METAL,G)}poutre(M,[[a,pg(a)],[b,pg(b)]],.1,.02,.09,G)}
    O.b(um-.12,.24,.02,.14,1731.6,pg(um)-.02,BOIS,Cc);poutre(M,[[.2,pg(.2)+.16],[um,pg(um)+.16]],.26,.03,.16,Cc);poutre(M,[[um,pg(um)+.16],[L-.2,pg(L-.2)+.16]],.26,.03,.16,Cc);
    // balcon
    const u0=-.05,w=L+1.0,k1=1.2;O.b(u0,w,.05,k1,f-.16,f,BOIS,Cc);O.b(u0,w,k1-.02,k1+.06,f-.34,f+.02,BOIS,C);for(const u of[.1,2,4,6,8,L+.8])O.b(u-.08,.16,0,k1,f-.36,f-.16,BOIS,Cc);
    garde(M,O,u0,w,k1+.06,f+.05,1.12,C,{p:.155,l:.13,});for(const x of[.05,1.62,3.24,4.86,6.48,8.1,L+.88])O.b(x-.07,.14,k1-.02,k1+.13,f-.3,f+1.2,BOIS,O.va(C,.1));garde(M,O,u0,.2,k1+.06,f+.05,1.12,C,{ret:2,k0:.05});garde(M,O,L+.75,.2,k1+.06,f+.05,1.12,C,{ret:3,k0:.05});neige(M,.1,w-.3,.15,k1-.1,f);
    fin(()=>{for(const u of[.25,2.3,um,6.4,L-.25])O.b(u-.11,.22,0,1.45,t(u)-.42,t(u)-.14,BOIS,O.va(Cc,.1))});
    // portillon et muret de pierre à gauche
    murL(M,[[-5.0,1.4],[-4.4,-2.1],[-1.35,-2.2]],()=>1728.75,.42,['#8a8780','#7c7973','#98948c'],{ep:.35,cou:'#a39f97'});O.b(-1.35,1.33,-2.5,-1.7,Math.min(K.hAt(...M.at(-.7,-1.6)),1727.8)-.3,1727.95,CIMENT,'#a39f97');pas(M,-1.35,1.33,-2.5,-1.7,1727.95);piquets(M,O,[[-1.33,-2.2],[-.02,-2.2]],1.25,'#94602f',{p:.13,j:.004,ir:0,y:()=>1727.95});O.b(-1.75,.4,-2.35,-2.1,1728.8,1729.15,METAL,'#2f3e52')}
   {const M=m(1),O=pose(M,72),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:.12,w:.92,y:1729.15,h:2.15,d:.12,c:G},{u:1.15,w:2.85,y:1730.72,h:.58,d:.14,c:G}];mur(M,{y0,yt:1733,ho},C,'#5f3a1c','#b17a44');clins(M,O,0,L,1729.1,t,.035,C,{ho,p:.14});O.b(0,L,-.02,.06,y0,1729.1,PIERRE,'#a3927a');
    porte(O,ho[0],'#3d4a55');{const h=ho[1];for(let i=0;i<2;i++)O.fen(h.u+i*h.w/2,h.w/2,h.y,h.h,-.06,G,{v:1})}O.b(0,L,.03,.09,1731.55,1731.72,BOIS,Cc);for(const u of[4.12,L-.1])O.b(u-.08,.16,.03,.1,1729.1,1733.6,BOIS,Cc);descente(M,L-.28,1726,1733.4,'#5b4a3c');
    cour(M,[[-.4,.05],[4.6,.05],[4.6,2.6],[-.4,2.6]],1728.72,'#8b8780');pas(M,-.4,5,.05,2.6,1728.72);O.b(.02,1.1,.05,.6,1728.72,1728.95,CIMENT,'#a39f97');pas(M,.02,1.1,.05,.6,1728.95);O.b(2.55,.75,1.0,1.55,1728.72,1729.15,BOIS,'#7a5a3a');X.pots(M,2.65,.55,1.28,1729.1,[.35,.2,[1,1,1]])}},
  // 1269 : enduit crème, pignon brun, porche à deux pans
  vl_porche(){const C='#54443a',E='#ddd6c8';const M=m(3),O=pose(M,81),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:4.75,w:.95,y:1731.2,h:1.1,d:.12,c:C},{u:1.45,w:.95,y:1727.7,h:2.05,d:.14},{u:7.55,w:.95,y:1728.6,h:.95,d:.14}];
   mur(M,{y0,yt:1730.85,ho},E,'#a59c88','#ece6da',P=>P.bo(-1,1730.86,L+2,6,C));bardage2(M,O,0,L,1730.88,t,C,ho.slice(0,1));ferme(O,ho[0],C,{k:.02,p:.15});porte(O,ho[1],'#4a3528');fenetre(O,ho[2],'#5f4a3f');ouvre(O,ho[2],.45,'#4a3a30');
   // porche
   toitet(M,O,-.1,1.65,3.4,1729.65,1730.72,-.01,1.75,'#8b8a86',C);for(const u of[.25,3.05]){poteau(M,O,u,1.5,.16,Math.min(1727.5,K.hAt(...M.at(u,1.5))-.2),1729.6,C)}O.b(-.05,3.4,1.42,1.6,1729.5,1729.66,BOIS,C);for(const u of[.25,3.05])O.b(u-.07,.14,0,1.6,1729.5,1729.66,BOIS,C);
   cour(M,[[.1,.05],[3.4,.05],[3.4,1.9],[.1,1.9]],1727.68,'#8b8780');pas(M,.1,3.3,.05,1.9,1727.68);
   {const q=[[-1192.7,-1608.9],[-1188.3,-1612.5],[-1186.7,-1610.7]].map(p=>rep(M,p)),B='#d9d4ca';muret(M,q.map((p,i)=>[...p,[1728.95,1728.9,1728.85][i]]),Math.min(...q.map(p=>K.hAt(...M.at(...p))))-.4,.22,CREPI,B,B);const G=entre([-1193.55,-1607.6],[-1192.65,-1608.05]),g=pose(G,82),y=K.hAt(...G.at(.45,.2));g.b(0,G.L,-.45,0,y-.4,1729.85,CREPI,B);g.b(-.04,G.L+.08,-.5,.05,1729.85,1729.93,CIMENT,'#c4beb2');for(const[a,b]of[[1729.35,1729.7],[1728.95,1729.28]])g.b(.12,.42,-.02,.02,a,b,METAL,'#6f6a62');X.choc(G,[[0,-.2],[G.L,-.2]],y-.3,1729.9)}O.b(7.0,1.35,.02,.07,1730.0,1730.28,BOIS,'#4a3022');auvents(O,[.5,2.4,L/2,6.6,L-.5],u=>t(u),C,.55)},
  // 1260 : pignon de planches presque noir, enduit blanc à droite
  vl_noir(){const C='#33231e',E='#dedbd4';
   {const M=m(3),O=pose(M,91),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),e=u=>u<4.95?1730.8:1731,ho=[{u:2.4,w:1.85,y:1728.72,h:2.08,d:.1,c:C}];
    mur(M,{y0,yt:1731,ho},E,'#a8a49a','#efece6',P=>{P.bo(-1,1728.6,5.35,9,C);P.bo(4,1731,8,9,C)});bardage(M,O,0,2.4,1728.72,t,C);bardage(M,O,2.4,4.35,1730.8,t,C);bardage(M,O,4.35,L,u=>e(u),t,C);
    {const h=ho[0];O.ais(h.u+.02,h.w-.04,h.y+.02,h.h-.04,-.05,C,.18);O.b(h.u+h.w/2-.01,.02,-.05,-.04,h.y,h.y+h.h,BOIS,'#150e0b')}O.b(4.25,.8,.03,.05,1732.45,1732.52,BOIS,'#241813');O.b(4.25,.8,.03,.05,1733.05,1733.1,BOIS,'#241813');
    O.b(4.55,.62,.02,.07,1730.42,1730.68,BOIS,'#4a3022');auvents(O,[.5,2.4,L/2,6.2,L-.5],u=>t(u),C,.55);
    // dalle, jardinières en rondins creusés
    cour(M,[[-.4,.02],[L+.1,.02],[L+.1,1.9],[-.4,1.9]],1728.6,'#a29c92');pas(M,-.4,L+.5,.02,1.9,1728.6);for(const[a,b]of[[-1.7,.95],[4.3,8.8]]){const yb=Math.max(1728.35,K.hAt(...M.at((a+b)/2,2.35)));tube([M.V(a,yb+.2,2.35),M.V(b,yb+.2,2.35)],.24,'#857a6c',0,10);O.b(a+.25,b-a-.5,2.2,2.5,yb+.38,yb+.46,BOIS,'#4b3f33');for(const u of[a,b]){O.b(u-.02,.04,2.19,2.51,yb+.04,yb+.36,BOIS,'#a08f79')}X.choc(M,[[a,2.35],[b,2.35]],yb,yb+.45)}
    // appentis à gauche
    incl(M,O,-2.5,2.75,-3.2,.35,1731.35,1731.0,'#6a5a52',C);poteau(M,O,-2.2,.1,.24,1727,1730.95,C);O.b(-2.6,2.5,-.05,.2,Math.min(1727.6,K.hAt(...M.at(-2,.2))-.3),1729.0,CREPI,E);X.choc(M,[[-2.6,.08],[-.1,.08]],1727.5,1729)}
   {const M=m(2),O=pose(M,92),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:1.12,w:1.16,y:1729.55,h:1.25},{u:4.1,w:.88,y:1729.55,h:1.25},{u:6.05,w:.86,y:1729.55,h:1.25}].map(h=>({...h,d:.08}));mur(M,{y0,yt:1730.9,ho},E,'#a8a49a','#efece6',P=>P.bo(-1,1730.9,L+2,6,C));bardage(M,O,0,L,1730.9,t,C);for(const h of ho)ferme(O,h,C,{k:.0,p:.14});
    // abri de planches contre le mur
    const g=Math.min(K.hAt(...M.at(.4,1)),K.hAt(...M.at(3.8,1)));O.b(.1,3.7,.9,1.0,g-.2,1728.6,PIERRE,'#97907f');incl(M,O,0,4.0,.02,1.35,1729.45,1729.05,'#5b5550','#4a3a30');for(const u of[.15,2,3.8])poteau(M,O,u,1.2,.1,Math.max(g-.2,1727),1729,'#4a3a30');O.ais(.1,3.7,1728.6,.45,1.0,'#4a3a30',.16)}},
  // 1252 : bas d'enduit, haut de planches ; sans l'échafaudage du chantier
  vl_chantier(){const C='#4f3f34',E='#d6cfc2',N='#9c8563';const M=m(3),O=pose(M,101),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:1.25,w:1.0,y:1728.3,h:2.2,d:.14},{u:2.25,w:.85,y:1729.6,h:.9,d:.14},{u:6.95,w:1.2,y:1729.45,h:1.1,d:.14}];
   mur(M,{y0,yt:1730.88,ho},E,'#a59c88','#e8e2d5',P=>P.bo(-1,1730.9,L+2,6,C));bardage(M,O,0,L,1730.9,t,C);porte(O,ho[0],'#3a2a22');fenetre(O,ho[1],'#3a2a22',{v:1});fenetre(O,ho[2],'#3a2a22');
   // arc au-dessus de la porte et de la fenêtre
   {const c=2.18,r=1.02,k=lin('#3a2a22');for(let i=0;i<12;i++){const a=-r+2*r*i/12,b=a+2*r/12,f=x=>1730.5+.22*(1-(x/r)**2);Q(M.V(c+a,1730.5,.012),M.V(c+b,1730.5,.012),M.V(c+b,f(b),.012),M.V(c+a,f(a),.012),BOIS,k)}}
   O.b(1.15,1.2,.05,.7,Math.min(1728,K.hAt(...M.at(1.7,.6))-.2),1728.25,CIMENT,'#a39f97');pas(M,1.15,1.2,.05,.7,1728.25);
   auvents(O,[.5,2.5,L/2,6.6,L-.5],u=>t(u),C,.55);
   // panneau occultant et piquets à l'angle droit
   piquets(M,O,[[6.8,1.5],[10.3,1.5]],1.65,'#6b4a34',{p:.16,j:.004,ir:0,li:[.3,1.2]});piquets(M,O,[[6.8,1.95],[10.6,1.95]],1.0,'#5b4334',{p:.17,j:.07,choc:0})},
  // 1145 : enduit clair, haut brun, clôture sur piles de pierre
  vl_bleu(){const C='#4f3126',E='#ddd8cd';const M=m(3),O=pose(M,111),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:4.42,w:.86,y:1730.85,h:1.12,d:.14,c:C},{u:5.75,w:.62,y:1731.0,h:.66,d:.12,c:C},{u:4.65,w:.42,y:1732.68,h:.42,d:.1,c:C},{u:2.25,w:1.35,y:1728.55,h:.62,d:.14}];
   mur(M,{y0,yt:1729.7,ho},E,'#a59c88','#eeeae0',P=>P.bo(-1,1729.7,L+2,6,C));bardage2(M,O,0,L,1729.7,t,C,ho.slice(0,3));for(const h of ho)fenetre(O,h,'#4a3528',{v:h.w>.8?2:1});cadreb(O,ho[0],C,.07);ouvre(O,ho[0],.42,'#5f3a2c');
   incl(M,O,3.85,2.3,.02,1.15,1729.66,1729.3,'#8b8f94','#5b4030');for(const u of[4.0,6.0])console_(M,O,u,1729.36,C,.85,.7,.05);
   // clôture au bord de la rue : piquets entre des piles de pierre, sur un pied de pierre
   {const F=entre([-1158.9,-1573.9],[-1153.6,-1564.7]),z0=6.02,OF=pose(F,112),pi=['#a39d92','#8f897f','#b0aa9f','#99938a'],pied=1727.85;murL(F,[[0,0],[F.L,0]],()=>pied,.3,pi,{ep:.35});const S=[[-6,-5.25],[-3.5,-2.4],[-.55,.52],[2.1,3.0]].map(q=>q.map(v=>v+z0));for(const[a,b]of S)murL(F,[[a,.06],[b,.06]],()=>1728.85,.27,pi,{ep:.45,yb:()=>pied-.1,cou:'#a9a49a'});for(let i=0;i<S.length;i++){const a=S[i][1],b=i<3?S[i+1][0]:F.L-.02;piquets(F,OF,[[a+.02,-.12],[b-.02,-.12]],1.0,C,{p:.15,j:.05,y:()=>pied,choc:0})}X.choc(F,[[0,0],[F.L,0]],1727.2,1728.9)}
   auvents(O,[.5,2.4,L/2,6.3,L-.5],u=>t(u),C,.55)},
  // 1060 : bas de rue à garages, bandeau rouge sombre
  vl_garages(){const E='#ddd2be',R='#6e2f26',D='#4a3026';const M=m(1),O=pose(M,121),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),s=u=>K.hAt(...M.at(u,.6)),ho=[{u:4.75,w:.85,y:Math.min(1732.5,s(5.2)+.04),h:2.03,d:.14},{u:6.85,w:2.2,y:Math.min(1732.4,s(8)+.05),h:0,d:.15},{u:9.25,w:3.85,y:Math.min(1732.4,s(11)+.05),h:0,d:.15}];for(const h of ho.slice(1))h.h=1734.45-h.y;
   mur(M,{y0,yt:1734.9,ho,n:.3},E,'#bfb39c','#e9e1d0');O.b(0,L,-.02,.05,1734.9,1735.36,BOIS,R);O.b(-1.4,L+1.7,-.02,.5,1735.36,Math.max(1735.42,t(L/2)),BOIS,'#3a302c');porte(O,ho[0],'#7b8486',{pan:[]});for(const h of ho.slice(1))garage(O,h,D,{e:.11});
   O.b(3.45,.6,.02,.2,1732.85,1733.4,METAL,'#b9b2a2');fin(()=>{O.b(5.75,.14,.02,.08,1733.6,1733.95,METAL,'#3a3a3a')});descente(M,L-.12,1732,1735.3,'#2f2c2a')},
  // 1272 : pavés de verre, grilles hautes, porte de bois, grand garage blanc
  vl_verre(){const E='#ddd6c8',V='#9aa3a0';const M=m(1),O=pose(M,131),L=M.L,t=haut(M,.1),y0=bas(M,0,L/2,L),ho=[{u:.05,w:.75,y:1733.88,h:.5},{u:1.75,w:1.32,y:1733.68,h:.7},{u:4.65,w:.8,y:1733.68,h:.7},{u:7.3,w:.85,y:1733.35,h:1.95},{u:8.8,w:3.75,y:1733.4,h:1.8}].map(h=>({...h,d:.14}));for(const h of ho.slice(3)){const g=K.hAt(...M.at(h.u+h.w/2,.6));if(g<h.y-.05){h.h+=h.y-g-.03;h.y=g+.03}}
   mur(M,{y0,yt:1736,ho},E,'#a59c88','#ece6da');O.b(-.2,L+.4,-.02,.5,1736.12,Math.max(1736.2,t(L/2)),BOIS,'#2f2c2a');
   for(const h of ho.slice(0,3)){O.b(h.u,h.w,-.12,-.09,h.y,h.y+h.h,CIMENT,'#c9c6bd');const a=Math.round(h.w/.19),b=Math.round(h.h/.19);fin(()=>{for(let i=0;i<a;i++)for(let j=0;j<b;j++)O.b(h.u+h.w*i/a+.012,h.w/a-.024,-.09,-.07,h.y+h.h*j/b+.012,h.y+h.h*(j+1)/b-.012,METAL,O.va(V,.25))})}
   for(const[u,w]of[[.15,1.15],[3.55,1.15]]){O.b(u,w,.0,.012,1735.25,1735.62,METAL,'#4a4540');fin(()=>{for(let i=0;i<6;i++)O.b(u+.03,w-.06,.012,.03,1735.27+i*.058,1735.3+i*.058,METAL,'#6f6860')})}
   {const h=ho[3],q={...h,h:h.h-.42};porte(O,q,'#8a4e26',{pan:[.08,.38,.68]});O.b(h.u+.03,h.w-.06,-.1,-.05,h.y+h.h-.42,h.y+h.h-.36,BOIS,'#8a4e26');O.vitre(h.u+.05,h.w-.1,h.y+h.h-.35,.32,-.09,.2)}garage(O,ho[4],'#d9d7d0',{e:.45,m:METAL});
   O.b(0,7.2,.0,.05,y0,1733.4,PIERRE,'#97928a');O.b(-.3,.95,.05,1.5,y0,1733.55,CREPI,E);O.b(.65,2.6,1.35,1.5,y0,1733.05,CREPI,E);O.b(13.1,.7,.02,.2,1734.3,1735,METAL,'#b9b2a2');descente(M,.0,1733,1736.1,'#2f2c2a');descente(M,L-.1,1733,1736.1,'#2f2c2a')},
  // 1054 : plate-forme de stationnement au bord de la rue, garde-corps à croix, portail gris bleu
  vl_plate(){const M=m(3),O=pose(M,141),y=1728.22,A=entre([-1180.3,-1592.8],[-1175.8,-1596.6]),B='#a9814d',P=[[-1180.3,-1592.8],[-1175.8,-1596.6],[-1170.5,-1590.7],[-1174.6,-1586.6]],a=P.map(p=>rep(A,p));
   cour(A,a,y,'#4c4b4a');{const n=6,g=(s,t)=>[0,1].map(j=>(a[0][j]*(1-s)+a[1][j]*s)*(1-t)+(a[3][j]*(1-s)+a[2][j]*s)*t),v=(s,t)=>{const p=g(s,t);return A.V(p[0],Math.max(y,Math.min(y+.5,K.hAt(...A.at(...p))+.05)),p[1])};for(let i=0;i<n;i++)for(let j=0;j<n;j++)up([v(i/n,j/n),v((i+1)/n,j/n),v((i+1)/n,(j+1)/n),v(i/n,(j+1)/n)],11,lin('#4c4b4a'))}const OA=pose(A,142),q=a.reduce((s,p)=>[s[0]+p[0]/4,s[1]+p[1]/4],[0,0]),r=a.map(p=>[p[0]+(q[0]-p[0])*.04,p[1]+(q[1]-p[1])*.04]);croix2(A,OA,r,y+.1,.98,B,1.55);OA.b(0,.01,0,.01,y,y+.01,CIMENT,'#9b978f');
   for(let i=0;i<2;i++){const c=entre(P[i],P[i+1]);pose(c,143+i).b(0,c.L,-.18,0,y-.05,y+.14,CIMENT,'#a7a39b')}
   // portail et panneau, boîte aux lettres
   const G=entre([-1174.4,-1586.4],[-1171.6,-1583.2]),g=pose(G,145),f=Math.min(K.hAt(...G.at(0)),K.hAt(...G.at(G.L)))-.2,h=1730.08,gc='#4b5966';g.b(0,G.L*.62,-.03,.03,f+.25,h-.15,METAL,gc);g.b(G.L*.62,.22,-.11,.11,f,h,METAL,gc);g.b(G.L*.62+.22,G.L*.38-.22,-.03,.03,f+.25,h-.1,METAL,gc);g.b(-.1,.14,-.07,.07,f,h,METAL,gc);g.b(G.L*.8,.42,.03,.2,1729.05,1729.45,METAL,'#2f343a');X.choc(G,[[0,0],[G.L,0]],f,h)},
 }};
