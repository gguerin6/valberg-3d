// Valberg, route de l'Adrech, secteur N : 964, 2240, 1099 et son mur de route, 1174 et ses garages (992), 965, 1175, 966, 2173, 1171, 1166, 1191, 2054, 2567, 961, 2568 et un chalet neuf.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser pour les places et les altitudes ; le chalet neuf est placé par recoupement de trois photos.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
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
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const auvents=(O,us,y,c,D=.55)=>fin(()=>{for(const u of us)O.b(u-.07,.14,-.02,D,y(u)-.32,y(u)-.14,BOIS,O.va(c,.1))}); // bouts de pannes sous l'avant-toit
 const cadreb=(O,h,c,e=.09)=>{O.b(h.u-e,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u+h.w,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u-e,h.w+2*e,-.02,.03,h.y+h.h,h.y+h.h+e,BOIS,c)};
 const garde=(M,O,u,w,k,y,h,c,o={})=>{const e=o.e??.05,p=o.p??.15,l=o.l??.1,{b}=O;b(u,w,k-.07,k+.03,y+h-.06,y+h,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+.08,y+.15,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+h-.2,y+h-.13,BOIS,O.va(c,.1));for(const x of o.po??[])b(x-.05,.1,k-.07,k+.03,y-.02,y+h,BOIS,o.cp??c);
  fin(()=>{for(let x=u+p/2;x<u+w-l/2;x+=p)b(x-l/2,l,k,k+.025,y+.02,y+h-.07,BOIS,O.va(c,.25))});
  if(o.ret)for(const[x,s]of[[u,-1],[u+w,1]].filter((_,i)=>o.ret===1||o.ret===2+i)){b(x-.03,.06,o.k0??0,k,y+h-.06,y+h,BOIS,O.va(c,.1));b(x-.03,.06,o.k0??0,k,y+.08,y+.15,BOIS,O.va(c,.1));fin(()=>{for(let q=(o.k0??0)+p/2;q<k-l/2;q+=p)b(s<0?x-.025:x,.025,q-l/2,q+l/2,y+.02,y+h-.07,BOIS,O.va(c,.25))})}};
 const planche=(O,h,c,o={})=>{const n=o.v??1,w=h.w/n;for(let i=0;i<n;i++){O.ais(h.u+.01+i*w,w-.02,h.y+.02,h.h-.03,o.k??-.06,c,o.p??.14);for(const f of o.bar??[.15,.8])O.b(h.u+.04+i*w,w-.08,(o.k??-.06),(o.k??-.06)+.025,h.y+h.h*f-.05,h.y+h.h*f+.05,BOIS,O.va(c,.1))}};
 // ------- aides propres à ce fichier
 // poteau montant jusque sous le toit
 const pot=(M,O,u,w,k0,k1,y0,c,e=.2)=>{const y1=Math.min(K.yR(...M.at(u+.02,(k0+k1)/2)),K.yR(...M.at(u+w-.02,(k0+k1)/2)))-e;if(y1>y0+.2)O.b(u,w,k0,k1,y0,y1,BOIS,O.va(c,.1))};
 // jambe de force : pièce carrée entre deux points [u,y,k]
 const jam=(M,p,q,r,c)=>tube([M.V(p[0],p[1],p[2]),M.V(q[0],q[1],q[2])],r,c,0,4);
 // balcon : dalle (dal : couleur du béton ; 0 : plancher de bois sur solives), garde-corps
 // st : pl planches, to balustres tournés, ba barreaux droits, li lisses
 const balcon=(M,O,o)=>{const{u,w,y,c}=o,k=o.k??1.15,h=o.h??1,st=o.st??'pl',{b}=O;
  if(o.dal!==0)b(u,w,0,k,y-.18,y,CIMENT,o.dal??'#cdc6b8');else{b(u,w,0,k,y-.06,y,BOIS,O.va(c,.1));b(u,w,k-.1,k,y-.24,y-.06,BOIS,O.va(c,.1));fin(()=>{const n=Math.max(2,Math.round(w/1.1));for(let i=0;i<=n;i++)b(u+(w-.12)*i/n,.12,.01,k-.1,y-.22,y-.06,BOIS,O.va(c,.15))})}
  pas(M,u,w,0,k,y);neige(M,u+.08,w-.16,.06,k-.12,y,.05);
  const n=Math.max(1,Math.round(w/(o.pp??2.2))),po=o.po??[...Array(n+1)].map((_,i)=>u+.05+(w-.1)*i/n),z=k-.05,ret=o.ret??1;
  if(st==='li'){for(const x of po)b(x-.06,.12,z-.08,z+.03,y-.1,y+h,BOIS,O.va(c,.1));for(const v of o.ys??[.14,.44,.74]){b(u,w,z+.03,z+.065,y+v,y+v+(o.hl??.16),BOIS,O.va(c,.12));if(ret)for(const x of[u,u+w-.035])b(x,.035,.02,z,y+v,y+v+(o.hl??.16),BOIS,O.va(c,.12))}return}
  garde(M,O,u,w,z,y,h,c,{p:o.p??{pl:.16,to:.19,ba:.13}[st],l:o.l??{pl:.13,to:.05,ba:.035}[st],po,ret,cp:o.cp});
  if(st==='to')fin(()=>{for(let x=u+.095;x<u+w-.03;x+=.19){b(x-.05,.1,z-.012,z+.037,y+.24,y+.5,BOIS,O.va(c,.2));b(x-.04,.08,z-.008,z+.033,y+h-.4,y+h-.28,BOIS,O.va(c,.2))}})};
 // porche à deux pentes en avant du mur : poteaux, sablières, pans, pignon
 const porche=(M,O,u,w,D,y0,ye,yf,c,ct,o={})=>{const{b}=O,x=u+w/2,d=.35,e=(yf-ye)/(w/2),yb=ye-d*e,q=lin(c);for(const a of[u,u+w-.16]){b(a,.16,D-.2,D-.04,y0(a),ye-.02,BOIS,O.va(c,.1));b(a,.16,-.02,D+.15,ye-.18,ye-.02,BOIS,O.va(c,.1));X.choc(M,[[a,D-.12],[a+.16,D-.12]],y0(a),ye)}b(u,w,D-.18,D-.04,ye-.2,ye-.03,BOIS,O.va(c,.1));b(x-.07,.14,-.02,D+.2,yf-.22,yf-.06,BOIS,O.va(c,.1));
  for(const s of[-1,1]){const a=x+s*(w/2+d),A=M.V(a,yb,D+.3),B=M.V(x,yf,D+.3),C=M.V(x,yf,-.05),E=M.V(a,yb,-.05),L=p=>[p[0],p[1]-.1,p[2]];T2(A,B,C,E,ME,H(ct));T2(L(A),L(B),L(C),L(E),HP,q);T2(A,B,L(B),L(A),BOIS,q);T2(A,E,L(E),L(A),BOIS,q);jam(M,[x-s*0,yf-.35,D-.1],[x+s*(w/2-.1),ye-.05,D-.1],.06,c)}
  if(o.pl)Q(M.V(u,ye-.02,D-.1),M.V(u+w,ye-.02,D-.1),M.V(x,yf-.1,D-.1),M.V(x,yf-.1,D-.1),BOIS,q);neige(M,x-.2,.4,.1,D+.2,yf,.05)};
 // mur percé d'arcades surbaissées, entre k0 et k1
 const arcade=(M,ho,u0,u1,y0,y1,k0,k1,c)=>{const q=lin(c),f=h=>u=>{const t=(u-h.u)/h.w*2-1;return h.y+h.r*Math.sqrt(Math.max(0,1-t*t))},P=(a,b,ya,yb,za,zb)=>{Q(M.V(a,ya,k1),M.V(b,yb,k1),M.V(b,zb,k1),M.V(a,za,k1),CREPI,q);Q(M.V(b,yb,k0),M.V(a,ya,k0),M.V(a,za,k0),M.V(b,zb,k0),CREPI,sc(q,.8))};let u=u0;
  for(const h of ho){P(u,h.u,y0,y0,y1,y1);const g=f(h),n=12;for(let i=0;i<n;i++){const a=h.u+h.w*(1-Math.cos(Math.PI*i/n))/2,b=h.u+h.w*(1-Math.cos(Math.PI*(i+1)/n))/2;P(a,b,g(a),g(b),y1,y1);Q(M.V(b,g(b),k1),M.V(a,g(a),k1),M.V(a,g(a),k0),M.V(b,g(b),k0),CREPI,sc(q,.75))}
   Q(M.V(h.u,y0,k1),M.V(h.u,y0,k0),M.V(h.u,h.y,k0),M.V(h.u,h.y,k1),CREPI,sc(q,.85));const z=h.u+h.w;Q(M.V(z,y0,k0),M.V(z,y0,k1),M.V(z,h.y,k1),M.V(z,h.y,k0),CREPI,sc(q,.85));u=z}
  P(u,u1,y0,y0,y1,y1);for(const[a,s]of[[u0,1],[u1,-1]]){const p=[M.V(a,y0,k0),M.V(a,y0,k1),M.V(a,y1,k1),M.V(a,y1,k0)];if(s<0)p.reverse();Q(...p,CREPI,sc(q,.9))}
  let a=u0;for(const h of[...ho,{u:u1,w:0}]){X.choc(M,[[a+.02,(k0+k1)/2],[h.u-.02,(k0+k1)/2]],y0,y1);a=h.u+h.w}};
 // mur de moellons libre, points [u,k,altitude du haut] ; parement vers les k positifs
 const PI=['#a29a8c','#8f887d','#b1a897','#7f796f','#9a8f80','#a8a093'],mpierre=(M,p,cols=PI,o={})=>{const W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const h=s=>li(p.map((q,i)=>[S[i],q[2]]),s),g=s=>{const v=W.V(Math.min(W.L-.01,Math.max(.01,s)),0,.25);return K.hAt(v[0],v[2])-.35},yb=o.yb??g,ep=o.ep??.4,ho=o.no??[];
  // corps du mur, un peu en retrait des pierres, interrompu devant les portes
  const U=[...new Set([0,...S,...ho.flatMap(n=>[n.s-n.w/2,n.s+n.w/2]),...[...Array(Math.ceil(W.L/1.2)+1)].map((_,i,t)=>W.L*i/(t.length-1))])].sort((a,b)=>a-b),q=lin(o.c??'#8d867a');
  for(let i=1;i<U.length;i++){const a=U[i-1]+1e-4,b=U[i]-1e-4;if(b-a<.01)continue;const n=ho.find(n=>Math.abs((a+b)/2-n.s)<n.w/2),y=n?()=>n.y+n.h:yb;Q(W.V(a,y(a),0),W.V(b,y(b),0),W.V(b,h(b),0),W.V(a,h(a),0),PIERRE,q);Q(W.V(b,yb(b),-ep),W.V(a,yb(a),-ep),W.V(a,h(a),-ep),W.V(b,h(b),-ep),PIERRE,q);Q(W.V(a,h(a),.03),W.V(b,h(b),.03),W.V(b,h(b),-ep),W.V(a,h(a),-ep),o.co?CIMENT:PIERRE,lin(o.co??'#9b9486'))}
  for(const[s,t]of[[1e-3,0],[W.L-1e-3,1]]){const r=[W.V(s,yb(s),-ep),W.V(s,yb(s),0),W.V(s,h(s),0),W.V(s,h(s),-ep)];if(t)r.reverse();Q(...r,PIERRE,q)}
  fin(()=>moellons(W,.02,W.L-.02,yb,s=>h(s)-.02,o.t??.36,cols,{no:ho,e:.05}));X.choc(M,p.map(q=>[q[0],q[1]-ep/2]),Math.min(yb(.1),yb(W.L-.1)),Math.max(...p.map(q=>q[2])));return W};
 // parement de pierre du bas de 2568, autour des trois garages
 const mpierreFace=(M,O,g)=>{const W={V:(s,y,e=0)=>M.V(s,y,e+.02)};fin(()=>moellons(W,.02,M.L-.02,()=>g-.2,()=>g+2.28,.36,PI,{no:[[.9,3.2],[5.8,3.3],[10.7,3.2]].map(([u,w])=>({s:u+w/2,w:w+.1,y:g-.3,h:2.17,r:.01})),e:.045,lc:.05}))};
return{
 // ------------------------------------------------ 964 : cinq arcades blanches, deux galeries derrière des poteaux de bois sous le grand toit
 vn_arcades(){graine(964);const g=1622.51,y=h=>g+h,B='#33261f',M=m(5),O=outils(K,M),{b}=O,F=1.72;
  arcade(M,[[1.75,2.9],[5.1,2.55],[8.45,2.65],[11.75,2.75],[15.2,2.7]].map(([u,w])=>({u,w,y:y(1.95),r:.38})),.6,18.95,y(-.2),y(2.52),F-.27,F,'#ebe8e1');
  b(.6,18.35,F-.01,F+.012,y(-.2),y(.28),CREPI,'#c9b594');for(const[u,w]of[[1.76,2.88],[5.11,2.53],[8.46,2.63],[11.76,2.73],[15.21,2.68]])b(u,w,F-.02,F+.02,y(-.3),y(.29),CIMENT,'#8c8780');
  balcon(M,O,{u:.45,w:18.5,y:y(2.7),k:F+.08,h:1.15,c:B,st:'ba',dal:'#4a3d34',pp:3.1});
  balcon(M,O,{u:2.1,w:14.9,y:y(5.62),k:F+.02,h:1.1,c:B,st:'ba',dal:'#4a3d34',pp:3});
  for(const u of[1.95,4.8,8.2,11.5,14.75,17.5])pot(M,O,u,.27,F-.27,F,y(2.7),B,.16);
  for(const u of[4.93,8.33,11.63,14.88]){const t=K.yR(...M.at(u,.9))-.35;b(u-.09,.18,0,F-.2,Math.min(y(5.4),t)-.22,Math.min(y(5.4),t),BOIS,O.va(B,.1))}
  // pièces claires inclinées sous le toit
  for(const[u,s]of[[4.93,1],[11.63,-1],[14.88,-1]]){const t=K.yR(...M.at(u,F-.3))-.45;jam(M,[u,t-.15,F-.35],[u+s*.9,t-.75,.05],.075,'#a08258')}
  auvents(O,[.2,4.9,9.1,13.4,17.9],u=>K.yR(...M.at(u,F)),B,F+.25)},
 // ------------------------------------------------ 2240 : grand chalet, deux balcons, comble encadré de blanc
 vn_grand(){graine(2240);const g=1642.79,s=1.88,y=h=>g+h,B='#4a2c22',C='#f0eee8',M=m(2),O=outils(K,M),{b}=O,L=M.L;
  balcon(M,O,{u:.8-s,w:15.6,y:y(3.42),k:1.5,h:1.03,c:B,st:'ba',l:.055,dal:'#d8d2c4'});
  balcon(M,O,{u:4.7-s,w:7.7,y:y(6.2),k:1.3,h:1.02,c:B,st:'pl',l:.115,p:.135,dal:'#d8d2c4'});
  const cad=(u,w,v,h,e=.17)=>{b(u-e,w+2*e,0,.045,v-e,v,BOIS,C);b(u-e,w+2*e,0,.045,v+h,v+h+e,BOIS,C);for(const x of[u-e,u+w])b(x,e,0,.045,v,v+h,BOIS,C)};
  cad(3.35-s,1.4,y(7),1.2);cad(12.95-s,1.4,y(6.95),1.25);cad(6.75-s,4.4,y(9.65),1.3,.14);
  for(const u of[6.2,9.6]){const w=u<7?1.75:1.85;b(u-s-.15,w+.3,0,.045,y(8.2),y(8.35),BOIS,C);for(const x of[u-s-.15,u-s+w])b(x,.15,0,.045,y(6.25),y(8.2),BOIS,C)}
  b(8.15-s,1.5,0,.04,y(9.65),y(10.95),BOIS,'#e9e7df'); // panneau clair entre les fenêtres du comble (son emblème n'est pas repris)
  for(const[u,w,c]of[[6.2,.75,'#6a2f24'],[9.6+1.85,.7,'#54291f']])O.volet(u-s+(u>8?.16:0),w,y(6.3),1.85,.07,c,{p:.13});
  for(const u of[2.55,5.75,8.95,11.75,14.7]){O.volet(u-s,.55,y(3.5),1.95,.05,'#6a2f24',{p:.13})}
  // jambes de force des pannes, à droite et à gauche
  for(const[u,d]of[[0,-1],[L,1]])for(const k of[-.4,-3,-5.6]){const x=u+d*1.75,t=K.yR(...M.at(x,k))-.3;jam(M,[u+d*.05,t-2.5,k],[x,t,k],.09,B);b(Math.min(u,x),1.75,k-.08,k+.08,t-.02,t+.14,BOIS,O.va(B,.1))}
  auvents(O,[.1,L*.25,L*.5,L*.75,L-.25],u=>K.yR(...M.at(u,1)),B,1.35);
  descente(M,L-.1,y(.2),y(9.3),'#6b5a50');
  // terrasse devant le bas, clôture à quatre lisses grises le long du mur de la route
  const p=[-3,1.5,6,10.5,15].map(u=>[u,5.6,K.hAt(...M.at(u,5.6))+.02]);for(let i=1;i<p.length;i++){const a=p[i-1],z=p[i];for(const v of[.28,.52,.76,1])for(const e of[.02])T2(M.V(a[0],a[2]+v,a[1]+e),M.V(z[0],z[2]+v,z[1]+e),M.V(z[0],z[2]+v+.1,z[1]+e),M.V(a[0],a[2]+v+.1,a[1]+e),BOIS,O.va('#8f877b',.15));for(let j=0;j<3;j++){const t=j/3,u=a[0]+(z[0]-a[0])*t,h=a[2]+(z[2]-a[2])*t;b(u-.05,.1,a[1]-.09,a[1]+.01,h-.3,h+1.14,BOIS,O.va('#8f877b',.15))}}
  X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...p.map(q=>q[2])),Math.max(...p.map(q=>q[2]))+1.1)},
 // ------------------------------------------------ 1099 : pignon ocre à deux balcons de balustres, garage et mur de pierre au bord de la route
 vn_ocre(){graine(1099);const g=1638.85,s=.63,y=h=>g+h,B='#5a453a',M=m(2),O=outils(K,M),{b}=O,L=M.L;
  balcon(M,O,{u:1.75-s,w:10.2,y:y(6.33),k:1.25,h:1.1,c:B,st:'to',dal:0});balcon(M,O,{u:1.5-s,w:10.4,y:y(3.5),k:1.25,h:1.1,c:B,st:'to',dal:0});
  for(const[u,l]of[[2.65,1.2],[6,.8],[8.9,1.1]])b(u-s-.08,l+.16,0,.03,y(5.36),y(5.44),BOIS,'#5a2a24');
  auvents(O,[.1,L*.27,L*.5,L*.74,L-.25],u=>K.yR(...M.at(u,1)),'#3a2220',1.25);
  // route : mur à garage. R1 regarde la chaussée, u vers le sud ; hauteurs au laser (dalle à 1635,6)
  {const d=(a,z)=>{const l=Math.hypot(z[0]-a[0],z[1]-a[1]);return[(z[0]-a[0])/l,(z[1]-a[1])/l]},T=1635.62,A=[-654.1,-726.4],Z=[-653.4,-719.5],R=repere(A,d(A,Z)),P=outils(K,R),l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),pu=3.3,pw=2.95,yp=K.hAt(...R.at(pu+pw/2,.35))+.03;
   mpierre(R,[[0,0,T-.3],[l,0,T-.3]],['#8d8069','#7d7365','#9a8b72','#6f675b','#877c6c'],{no:[{s:pu+pw/2,w:pw,y:yp-.4,h:1635.05-yp+.4,r:.01}],t:.34,c:'#7d7466'});
   P.b(-.15,l+.2,-.45,.1,T-.3,T+.02,CIMENT,'#8b857b');P.b(pu-.2,pw+.4,-.3,.09,1635.05,T-.3,CIMENT,'#8f897e');P.b(l-.55,.6,-.45,.12,yp-.5,T+.42,CIMENT,'#8a8275');
   planche(P,{u:pu,w:pw,y:yp,h:1635.05-yp},'#7f9184',{v:2,p:.37,k:-.2,bar:[]});P.b(pu-.05,pw+.1,-.2,.12,yp-.2,yp,CIMENT,'#8f897e');
   // retour vers la montagne, dessus en pente
   const N=[-651.6,-730.2],S=repere(N,d(N,A)),n=Math.hypot(N[0]-A[0],N[1]-A[1]);mpierre(S,[[0,0,T+.1],[n,0,T-.3]],['#8d8069','#7d7365','#9a8b72'],{t:.38,co:'#8b857b'});
   // abri incliné de panneaux ondulés translucides
   {const V=(u,h,k)=>R.V(u,T+h,-k),c='#a7b1b0';for(let i=0;i<12;i++){const a=3.6+i*.28,e=a+.27;T2(V(a,.05,1.1),V(e,.05,1.1),V(e-.7,1.35,2.3),V(a-.7,1.35,2.3),PT,sc(lin(c),i%2?1:.82))}}
   // mur de pierre vers le sud, puis local enduit
   const E=[-653.05,-712.1],W=[-654.5,-708.3],U=repere(Z,d(Z,E)),r=Math.hypot(E[0]-Z[0],E[1]-Z[1]);mpierre(U,[[0,0,1635.2],[r*.5,0,1635.2],[r,0,1635.1]],['#93877a','#81776a','#a0937f','#736b60','#8b8070'],{t:.34,c:'#7d7466'});
   const J=repere(E,d(E,W)),O2=outils(K,J),q=Math.hypot(E[0]-W[0],E[1]-W[1]),bs=Math.min(K.hAt(...J.at(.3,.4)),K.hAt(...J.at(q-.3,.4)))-.4,H1=1635.15,ys=K.hAt(...J.at(1.7,.4))+.05;
   O2.b(0,q,-2.2,0,bs,H1,CREPI,'#d6cdb9');O2.b(-.05,q+.15,-2.25,.1,H1,H1+.13,CIMENT,'#a7a092');planche(O2,{u:1.1,w:1.1,y:ys,h:1.85},'#4a372b',{p:.18,k:.035,bar:[.5]});for(const x of[1.02,2.2])O2.b(x,.08,0,.05,ys,ys+1.93,BOIS,'#54402f');O2.b(1.02,1.26,0,.05,ys+1.85,ys+1.93,BOIS,'#54402f');
   O2.b(2.85,.85,0,.1,ys+.65,ys+1.65,METAL,'#a3927f');O2.b(3.27,.012,.1,.106,ys+.7,ys+1.6,METAL,'#5c5247');X.choc(J,[[0,-.05],[q,-.05],[q,-2.2]],bs,H1)}},
 // ------------------------------------------------ 1174 : façade jaune, deux coursives à barreaux, refend de bois
 vn_jaune(){graine(1174);const g=1632.81,s=.68,y=h=>g+h,B='#382a25',M=m(3),O=outils(K,M),{b}=O,L=M.L;
  balcon(M,O,{u:-.3-s,w:14.4,y:y(2.62),k:1.3,h:1,c:B,st:'ba',l:.05,p:.15,dal:'#cfc6b0'});balcon(M,O,{u:-.4-s,w:14.5,y:y(5.67),k:1.3,h:1,c:B,st:'ba',l:.05,p:.15,dal:'#cfc6b0'});
  b(7-s,.8,0,1.25,y(2.62),y(5.49),BOIS,B);pot(M,O,7-s,.8,0,1.25,y(5.67),B,.2);
  for(const u of[-.3,3.6,10.6,L+.1]){const t=K.yR(...M.at(Math.min(L-.1,Math.max(.1,u)),1.2))-.35;jam(M,[u,t-1.1,.03],[u,t,1.2],.07,B)}
  auvents(O,[.1,2.3,4.6,9.3,11.4,L-.25],u=>K.yR(...M.at(u,1)),B,1.2);descente(M,L-.12,y(.1),y(8.4),'#8b8577')},
 // ------------------------------------------------ 992 : rangée de garages sous l'herbe, bandeau crème, escalier de bois
 vn_boxes(){graine(992);const g=1626.76,y=h=>g+h,B='#40271f',M=m(3),O=outils(K,M),{b}=O,L=M.L;
  const y0=u=>K.hAt(...M.at(u,.4))+.02;b(.05,L-.1,0,.1,y(2.38),y(2.82),CREPI,'#ded2ae');b(-.05,L+.1,-.1,.22,y(2.82),y(3.08),BOIS,'#5a4030');
  for(let i=0;i<4;i++){const w=(L-.5)/4,u=.25+i*w,a=y0(u+w/2);planche(O,{u:u+.05,w:w-.14,y:a,h:y(2.36)-a},O.va(B,.15),{v:2,p:.2,k:.07,bar:[]});b(u-.06,.12,0,.12,a-.3,y(2.38),BOIS,'#33211b')}b(L-.25,.12,0,.12,y0(L-.3)-.3,y(2.38),BOIS,'#33211b');
  {const n=15,u=-1.15,w=.95,a=y0(u);for(let i=0;i<n;i++){const k=.75-i*.29,h=a+.12+i*.2;b(u,w,k-.27,k,h-.05,h,BOIS,O.va('#6b5d50',.2));pas(M,u,w,k-.29,k,h);neige(M,u+.03,w-.06,k-.24,k-.03,h,.04)}for(const x of[u-.05,u+w])jam(M,[x+.02,a-.02,.85],[x+.02,a+n*.2-.05,.85-n*.29],.07,'#5d5046');for(const x of[u-.03,u+w+.03])jam(M,[x,a+1,.75],[x,a+n*.2+.95,.8-n*.29],.03,'#6c6c68')}},
 // ------------------------------------------------ 965 : deux balcons de planches qui débordent, chaîne d'angle
 vn_dalles(){graine(965);const g=1651.61,s=1.68,y=h=>g+h,B='#6e3f30',M=m(2),O=outils(K,M),{b}=O,L=M.L;
  balcon(M,O,{u:5.6-s,w:6.6,y:y(6.35),k:1.35,h:1.1,c:B,st:'pl',l:.15,p:.158,dal:'#ddd6c8'});balcon(M,O,{u:3.2-s,w:9.6,y:y(3.62),k:1.35,h:1.15,c:B,st:'pl',l:.15,p:.158,dal:'#ddd6c8'});
  for(const u of[5.7,9,12.1])b(u-s,.22,0,1.1,y(6.17)-.3,y(6.17),CREPI,'#d4cbbb');for(const u of[3.3,7.6,12])b(u-s,.22,0,1.1,y(3.44)-.3,y(3.44),CREPI,'#d4cbbb');
  auvents(O,[.1,L*.3,L*.58,L-.3],u=>K.yR(...M.at(u,1)),'#3e2b22',1.25);
  const p=[3.5,5.4,7.3,9.2,11].map(u=>[u,3.1]);for(let i=0;i<p.length;i++){const[u,k]=p[i],h=K.hAt(...M.at(u,k));b(u-.06,.12,k-.1,k,h-.3,h+1.15,BOIS,O.va(B,.1));if(i){const v=p[i-1][0],a=K.hAt(...M.at(v,k));for(const e of[.2,.55,.9])T2(M.V(v,a+e,k+.02),M.V(u,h+e,k+.02),M.V(u,h+e+.2,k+.02),M.V(v,a+e+.2,k+.02),BOIS,O.va(B,.15))}}X.choc(M,[[3.5,3.1],[11,3.1]],g-.6,g+1.2)},
 // ------------------------------------------------ 1175 : chalet blanc et brun, terrasse sur mur de pierre à corbeaux
 vn_terrasse(){graine(1175);const g=1662.27,s=1.38,y=h=>g+h,B='#5a3d2c',M=m(3),O=outils(K,M),{b}=O,L=M.L,k=2.15,a=-2-s,z=10.1-s,t=y(1.62);
  b(a,z-a,0,k,t-.2,t,CIMENT,'#a39d92');pas(M,a,z-a,0,k,t);neige(M,a+.1,z-a-.2,.1,k-.2,t,.06);
  const e=5-s,f=u=>Math.min(K.hAt(...M.at(u,k+.3)),t-.4)-.3;mpierre(M,[[a,k-.05,t-.55],[e,k-.05,t-.55]],['#a9a294','#98917f','#b9b1a0','#8a8376'],{t:.27,ep:.45});b(a,e-a,k-.5,k-.05,t-.56,t-.2,CIMENT,'#8f887b');
  fin(()=>{for(let u=a+.1;u<e-.15;u+=.36)roche(K,M,u,u+.17,k-.08,k+.12,t-.56,t-.21,PIERRE,lin('#9a9384'),.06,.01)});
  for(const u of[a+.05,1.05-s,3.2-s,5.4-s,7.65-s,z-.35])b(u,.3,k-.32,k-.04,t-.05,t+1.2,BOIS,O.va(B,.1));
  for(const v of[.18,.5,.84]){b(a,z-a,k-.04,k+.03,t+v,t+v+.17,BOIS,O.va(B,.1));b(a,.06,.1,k,t+v,t+v+.17,BOIS,O.va(B,.1))}X.choc(M,[[a,.1],[a,k-.1],[z,k-.1]],t-.2,t+1.1);
  fin(()=>{b(5.55-s,.17,0,.14,y(4.35),y(4.6),METAL,'#4a4a48')});
  {const N=m(4),W=N.L;for(const u of[.25,W/2,W-.35]){const h=K.yR(...N.at(u,1.1))-.3;jam(N,[u,h-1.75,.03],[u,h,1.25],.085,'#4a3225');outils(K,N).b(u-.09,.18,0,1.35,h-.02,h+.16,BOIS,'#4a3225')}}
  auvents(O,[.1,L*.45,L-.25],u=>K.yR(...M.at(u,.8)),'#5a3a28',1.1)},
 // ------------------------------------------------ 966 : parapet de pierre au pied du chalet brun
 vn_brun(){graine(966);const M=m(11),O=outils(K,M),h=u=>K.hAt(...M.at(u,2.1)),L=M.L;mpierre(M,[[-.6,2.1,h(-.4)+1.15],[L*.5,2.1,h(L*.5)+1.1],[L-.6,2.1,h(L-.6)+1.0]],['#a39b8b','#b3aa98','#918a7c','#c0b7a4'],{t:.32,ep:.45,co:'#aaa394'});
  auvents(O,[.15,2.8,5.4,L-.3],u=>K.yR(...M.at(u,.3)),'#e4e0d6',.55);const N=m(5),P=outils(K,N);auvents(P,[.3,2.9,5.4,N.L-.3],u=>K.yR(...N.at(u,.3)),'#e4e0d6',.55)},
 // ------------------------------------------------ 2173 : soubassement de pierre avancé, deux balcons prune
 vn_prune(){graine(2173);const g=1670.87,y=h=>g+h,B='#3a2425',M=m(3),O=outils(K,M),{b}=O,L=M.L;
  mpierre(M,[[.3,1.2,y(3.82)],[L-.02,1.2,y(3.82)]],['#8f8878','#a0988a','#7f796c','#b0a795','#968c7a'],{t:.34,ep:.3});{const N=m(2),q=outils(K,N);mpierre(N,[[-1.2,.04,y(3.82)],[.75,.04,y(3.82)]],['#a89f8e','#bcb29f','#978e7f'],{t:.34,ep:.05})}
  balcon(M,O,{u:.3,w:L+.05-.3,y:y(4),k:1.3,h:1.25,c:B,st:'pl',l:.12,p:.15,dal:'#9d968a'});
  balcon(M,O,{u:2.3,w:L+1.2-2.3,y:y(6.37),k:1.3,h:1.08,c:B,st:'to',dal:'#bdb6a8',ret:3-1});
  {const N=m(2),q=outils(K,N);balcon(N,q,{u:-.02,w:2.9,y:y(6.37),k:1.2,h:1.08,c:B,st:'to',dal:'#bdb6a8',ret:3})}
  fin(()=>{for(let i=0;i<9;i++)for(const s of[-1,1]){const u=9.1+i*.17;jam(M,[Math.min(10.6,Math.max(9.1,s>0?u:u)),y(.6)+.0,1.29],[Math.min(10.6,Math.max(9.1,u+s*.85)),y(2.2),1.29],.012,'#9b9384')}});
  auvents(O,[.3,3.4,7.6,L-.3],u=>K.yR(...M.at(u,1)),'#e2ddd2',1.15);{const N=m(0),q=outils(K,N);fin(()=>q.b(3.98,.16,0,.16,1676.5,1676.78,METAL,'#23211f'));q.b(3.45,1.2,0,.35,1674,1674.1,CIMENT,'#a49d92')}},
 // ------------------------------------------------ 1171 : trois loges à lisses rose brun dans le grand pan gris, terrasse couverte dessous
 vn_loges(){graine(1171);const g=1630.87,y=h=>g+h,B='#8a5148',M=m(3),O=outils(K,M),{b}=O,L=M.L;
  b(0,L,0,.32,y(4.75),y(5.72),CREPI,'#d9d0bd');for(const v of[.12,.42,.72])b(.35,L-.6,.04,.09,y(2.6+v),y(2.78+v),BOIS,O.va(B,.12));for(const u of[.4,2.8,5.2,7.6,L-.45])b(u,.12,-.05,.05,y(2.45),y(3.62),BOIS,O.va(B,.1));
  const yt=(u,k)=>K.yR(...M.at(u,k))+.05;for(let i=0;i<3;i++){const u=.35+i*3.25,w=2.95,k0=-.1,k1=-1.35;Q(M.V(u,yt(u,k0),k0),M.V(u+w,yt(u+w,k0),k0),M.V(u+w,yt(u+w,k1),k1),M.V(u,yt(u,k1),k1),BOIS,lin('#241f1e'));
   for(const x of[u-.12,u+w])T2(M.V(x,yt(x,k0)-.2,.42),M.V(x,yt(x,k1),k1),M.V(x,yt(x,k1)+.12,k1+.05),M.V(x,yt(x,k0)+.85,.42),CREPI,lin('#d9d4c8'));O.vitre(u+.1,w-.2,yt(u,-.55)-.2,1.3,-.5,.3)}
  for(const v of[0,.24,.48])b(.05,L-.1,.42,.47,y(6.02+v),y(6.16+v),BOIS,O.va(B,.12));for(const u of[.05,3.4,6.7,L-.17])b(u,.12,.36,.43,y(5.75),y(6.7),BOIS,O.va(B,.1))},
 // ------------------------------------------------ 1166 : balcon sur le bas de pierre, clôture de l'allée
 vn_pierres(){graine(1166);const g=1652.61,y=h=>g+h,B='#3d2d25',M=m(7),O=outils(K,M),{b}=O,L=M.L;balcon(M,O,{u:-.25,w:L+.5,y:y(3.12),k:1.15,h:1.15,c:B,st:'ba',l:.075,p:.17,dal:'#b5ac9d'});auvents(O,[.1,L*.5,L-.25],u=>K.yR(...M.at(u,.7)),B,.9);
  const p=[[-.3,2.2],[-.5,4.2],[-.8,6.2]];for(let i=0;i<p.length;i++){const[u,k]=p[i],h=K.hAt(...M.at(u,k));b(u-.05,.1,k-.05,k+.05,h-.3,h+1,BOIS,'#6d5a49');if(i){const[v,q]=p[i-1],a=K.hAt(...M.at(v,q));for(const e of[.25,.55,.85])jam(M,[v,a+e,q],[u,h+e,k],.05,'#75614f')}}X.choc(M,p,g-.6,g+1.6)},
 // ------------------------------------------------ 1191 : auvent d'entrée à deux pentes
 vn_auvent(){graine(1191);const M=m(0),O=outils(K,M),h=u=>K.hAt(...M.at(u,1.7))-.1,g=1651.03;porche(M,O,.35,3.2,1.8,h,g+2.75,g+4.1,'#33261f','#6f6966')},
 // ------------------------------------------------ 2054 : auvent de tôle gris-bleu
 vn_tole(){graine(2054);const M=m(0),O=outils(K,M),g=1633.8,c=lin('#7d8b92');for(let i=0;i<14;i++){const u=1.2+i*.31,v=u+.3;T2(M.V(u,g+6.0,.85),M.V(v,g+6.0,.85),M.V(v,g+6.75,.02),M.V(u,g+6.75,.02),ME,sc(c,i%2?1:.86))}O.b(1.2,4.34,.78,.84,g+5.88,g+6,BOIS,'#4a2f25');for(const u of[1.4,3.4,5.35])jam(M,[u,g+5.1,.03],[u,g+5.95,.78],.05,'#4a2f25')},
 // ------------------------------------------------ 1158 (même maison que 2567) : trois vitrages sous le rampant du pignon
vn_vitrages(){graine(2567);const M=m(3),O=outils(K,M),g=1649.2,B='#33261f',k=-1.9,t=u=>K.yR(...M.at(u,-2.2))-.34; // le pignon est en retrait de 1,95 m, au-dessus du corps bas
  for(const u of[6.6,8.55,10.55])O.b(u,.2,k,k+.09,g+4.7,t(u+.1)+.1,BOIS,B);O.b(6.6,4.9,k,k+.1,g+4.55,g+4.75,BOIS,B);
  for(const[u,w]of[[6.8,1.75],[8.75,1.8],[10.75,1.1]]){const y0=g+4.75,yl=t(u),yr=Math.max(y0+.05,t(u+w));if(yl<y0+.2)continue;K.K0.quad(M.V(u+w,y0,k+.045),M.V(u,y0,k+.045),M.V(u,yl,k+.045),M.V(u+w,yr,k+.045),8,[w/8,(yl-y0)/4,.3],[[0,0],[w,0],[w,yl-y0],[0,yr-y0]]);T2(M.V(u,yl-.09,k+.06),M.V(u+w,yr-.09,k+.06),M.V(u+w,yr,k+.06),M.V(u,yl,k+.06),BOIS,lin(B))}},
 // ------------------------------------------------ 961 : balustres gris, mur de béton et clôture de rondins au-dessus de la route
 vn_beton(){graine(961);const g=1630.07,s=.68,y=h=>g+h,G='#857a6f',M=m(2),O=outils(K,M),L=M.L;
  balcon(M,O,{u:1.2-s,w:14.3,y:y(6.62),k:1.35,h:1.08,c:G,st:'to',dal:'#d9cfb6'});balcon(M,O,{u:2.2-s,w:13,y:y(9.22),k:1.35,h:1.1,c:G,st:'to',dal:'#d9cfb6'});auvents(O,[.15,2.6,5.4,L*.5,L*.76,L-.4],u=>K.yR(...M.at(u,1.1)),'#cfc9bd',1.35);
  {const N=m(3),q=outils(K,N);for(const u of[N.L-.3,N.L-2.6,N.L-5]){const h=K.yR(...N.at(u,.4))-.3;jam(N,[u,h-1.6,.03],[u,h,.62],.08,'#3a2821')}}
  const W=repere([0,0],[1,0]),A=[[-707.9,-747.3],[-706.7,-742.7],[-704.4,-739.7],[-701.4,-737.5],[-699.7,-736.6]].map(([x,z])=>[x,z]),T=1634.15,P=outils(K,W),sol=s=>0;
  // béton banché : base suivie sur le talus
  const h=([x,z])=>{let v=1e9;for(const[a,e]of[[-.5,.4],[-.2,.8],[0,0],[-.8,0]])v=Math.min(v,K.hAt(x+a,z+e));return v-.4};
  for(let i=1;i<A.length;i++){const a=A[i-1],z=A[i],l=Math.hypot(z[0]-a[0],z[1]-a[1]),R=repere(a,[(z[0]-a[0])/l,(z[1]-a[1])/l]),q=outils(K,R),y0=Math.min(h(a),h(z));q.b(-.02,l+.04,-.28,0,y0,T,CIMENT,O.va('#9c968a',.06));fin(()=>{for(let v=T-.35;v>y0+.1;v-=.36)q.b(0,l,0,.012,v,v+.02,CIMENT,'#827c71')});q.b(-.02,l+.04,-.3,.03,T-1.3,T-1.24,CIMENT,'#b9b3a7');
   const n=Math.max(2,Math.round(l/(i<3?1.5:.62)));for(let j=0;j<n;j++){const u=l*(j+.5)/n;q.b(u-.07,.14,-.22,-.08,T-.02,T+(i<3?.55:.95),BOIS,O.va('#8a7d6c',.25));if(i>2)fin(()=>q.b(u-.05,.1,-.2,-.1,T+.95,T+1.12,BOIS,O.va('#7d7060',.2),T+1.02,T+1.02))}q.b(-.05,l+.1,-.08,0,T+(i<3?.32:.42),T+(i<3?.47:.57),BOIS,O.va('#8a7d6c',.15));X.choc(R,[[0,-.14],[l,-.14]],y0,T+.6)}},
 // ------------------------------------------------ 2568 : cadre de tôle gris-bleu, lattes brutes, grand vitrage
 vn_cadre(){graine(2568);const g=1634.37,y=h=>g+h,B='#46525a',M=m(2),O=outils(K,M),{b}=O,L=M.L,t=u=>K.yR(...M.at(Math.min(L-.05,Math.max(.05,u)),.3))-.2,D=.55;
  for(const[a,e]of[[-.12,.72],[L-.6,.72]]){const v=Math.min(t(a+.1),t(a+e-.1));b(a,e,0,D,y(2.3),v,METAL,B)}b(.6,L-1.2,0,D,y(2.3),y(3.0),METAL,B);
  {const c=lin(B),n=10,E=.55;for(let i=0;i<n;i++){const a=L*i/n,z=L*(i+1)/n,p=t(a),q=t(z);Q(M.V(a,p-E,D),M.V(z,q-E,D),M.V(z,q,D),M.V(a,p,D),METAL,c);Q(M.V(z,q-E,D),M.V(a,p-E,D),M.V(a,p-E,0),M.V(z,q-E,0),METAL,sc(c,.7))}}
  // creux : vitrages du fond
  const k=-1.05;for(const[u,w]of[[1.3,2.2],[9.95,2.4]])O.fen(u,w,y(3.1),1.85,k,'#30302f',{v:2,bas:1});O.fen(5.4-.0,2.3,y(3.1),1.85,k,'#30302f',{v:2,bas:1});O.fen(7.7,2.3,y(3.1),1.85,k,'#30302f',{v:2,bas:1});
  for(const[u,w]of[[1.3,2.2],[9.95,2.4]])O.fen(u,w,y(5.4),2,k,'#30302f',{v:2,bas:1});for(const u of[5.4,6.93,8.47])O.fen(u,1.5,y(5.4),3.45,k,'#30302f',{v:1,bas:1,pb:[.36,.66]});
  b(4.6,.8,k,-.9,y(5.32),y(8.9),BOIS,'#5a3e2b');b(10-.02,.12,k,-.95,y(5.32),y(8.9),BOIS,'#5a3e2b');
  b(.8,12.4,k,.42,y(5.14),y(5.3),METAL,B);pas(M,.8,12.4,-1,.4,y(5.3));fin(()=>{for(let u=.9;u<13.05;u+=.115)b(u,.09,.42,.46,y(5.18),y(6.85)+.08*rn(),BOIS,O.va('#a58a62',.35))});b(.85,12.3,.38,.42,y(6.55),y(6.65),METAL,'#4a4d50');
  for(const v of[3.98])b(.8,12.4,.38,.42,y(v),y(v)+.05,METAL,'#6f777b');for(let i=0;i<=8;i++)b(.8+i*1.53,.04,.38,.42,y(3),y(4),METAL,'#6f777b');
  mpierreFace(M,O,g)},
 // ------------------------------------------------ chalet neuf : bois miel sur soubassement de pierre
vn_miel(){graine(4242);const B='#9a6a3a',BF='#865a30',CT='#77746f',Z=1660,M=m(2),O=outils(K,M),g=1666.85;
  // côté route : porche, trois petites baies encadrées, poteaux d'angle
  porche(M,O,1.15,4.2,1.6,()=>g-.1,Z+9.05,Z+10.25,B,CT);
  for(const i of[0,1,2,3]){const N=m(i),q=outils(K,N);for(const u of[-.02,N.L-.24])pot(N,q,u,.26,0,.07,Z+(i?6.75:4.1),BF,.18);if(i)q.b(0,N.L,0,.06,Z+6.6,Z+6.77,BOIS,BF);if(!(i%2))auvents(q,[.1,N.L*.3,N.L*.62,N.L-.25],u=>K.yR(...N.at(u,.4)),B,.75)}
  for(const[u,w,v,h]of[[1.5,.5,10.4,.95],[2.5,.5,10.4,.95],[3.45,.5,10.4,.95],[1,.6,7.9,1]])cadreb(O,{u,w,y:Z+v,h},'#b0672f',.1);
  // côté vallée : long balcon devant le séjour, second pignon porté par des poteaux
  const S=m(0),P=outils(K,S);balcon(S,P,{u:3.4,w:S.L-3.2,y:Z+6.9,k:1.7,h:1.05,c:B,st:'to',dal:0});
  porche(S,P,3.4,5.4,1.7,()=>Z+6.9,Z+10.0,Z+11.45,B,CT);for(const u of[3.5,6.1,8.6,S.L-.05]){const a=K.hAt(...S.at(u,1.6));P.b(u,.18,1.45,1.63,a-.3,Z+6.7,BOIS,O.va(B,.1));X.choc(S,[[u,1.54],[u+.18,1.54]],a-.3,Z+6.7)}
  // muret bas de l'allée, au bord du remblai
  for(const[a,z]of[[[-569.3,-830.0],[-565.3,-825.9]],[[-565.3,-825.9],[-560.2,-822.4]]]){const l=Math.hypot(z[0]-a[0],z[1]-a[1]),r=repere(a,[(z[0]-a[0])/l,(z[1]-a[1])/l]),q=outils(K,r);q.b(0,l,-.25,0,Math.min(K.hAt(...a),K.hAt(...z))-.6,1667.2,CREPI,'#cfcac0');q.b(-.02,l+.04,-.28,.03,1667.2,1667.27,CIMENT,'#b7b1a6');X.choc(r,[[0,-.12],[l,-.12]],1663,1667.25)}}
}};
