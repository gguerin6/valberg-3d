// Valberg, avenue de Valberg (D28), secteur V : grands immeubles à balcons, hôtel, garages, chalets et murs de l'avenue.
// D'après les photos de rue de novembre 2024 (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
// Repères : u depuis la gauche du contour vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,PT=9,HP=2;
export const R={vv_adrech:[0,0,400,56],vv_hotel:[404,0,40,150],vv_aiglon:[0,60,380,40],vv_rental:[0,104,240,46],vv_loc:[246,104,60,46],vv_anem:[312,104,88,46],vv_peau:[450,0,130,144]};
export const H=152;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textAlign='center';g.textBaseline='middle';const T=(s,x,y,f,c,w)=>{g.font=f;g.fillStyle=c;g.fillText(s,x,Y+y,w)};
 g.fillStyle='#8c8375';g.fillRect(0,Y,400,56);T("L'ADRECH DE LAGAS",200,29,'700 38px Georgia,serif','#ebe6da',384);
 g.fillStyle='#d9641e';g.fillRect(404,Y,40,150);[...'HOTEL'].forEach((l,i)=>T(l,424,19+i*28,'800 26px Arial,sans-serif','#f6efe4'));
 g.fillStyle='#b5231f';g.fillRect(0,Y+60,380,40);T('AIGLON SPORTS',190,81,'800 30px Arial,sans-serif','#f4eee6',360);
 g.fillStyle='#a9743f';g.fillRect(0,Y+104,240,46);T("L'AIGLON SPORTS",120,118,'700 20px Georgia,serif','#3a1f12',226);T('Ski rental',120,139,'italic 600 17px Georgia,serif','#3a1f12');
 g.fillStyle='#1d1c1b';g.fillRect(246,Y+104,60,46);T('LOCATION',276,118,'700 12px Arial,sans-serif','#ece8e0',54);T('SKI',276,137,'800 18px Arial,sans-serif','#ece8e0');
 g.fillStyle='#8b5a34';g.fillRect(312,Y+104,88,46);T('LES',356,117,'600 13px Georgia,serif','#f0e2c8');T('ANEMONES',356,136,'600 15px Georgia,serif','#f0e2c8',80);g.fillStyle='#ddd6c4';g.fillRect(450,Y,130,144);T("L'ADRECH",515,40,'800 24px Georgia,serif','#4a2c1c',122);T('DE LAGAS',515,72,'600 17px Georgia,serif','#4a2c1c',110);T('MOTEL',515,106,'800 27px Georgia,serif','#4a2c1c',116);g.restore()};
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
 const baie=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,o.k??-.07,c,{v:1,bas:1,...o}); const A=1600,PG=['#8f8d88','#7f7f7d','#a19d94','#6f7174','#98938a'],PC=['#d9cfb8','#cabda2','#e2d9c5','#b9ab90','#d2c6ae'],PB=['#b0a48e','#9c8f79','#c0b49c','#8d826f','#a99b83'];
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
 const roches=(M,p,cols,o={})=>fin(()=>{const W=chemin(M,p.map(q=>[q[0],q[1]])),S=[0];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=s=>li(p.map((q,i)=>[S[i],q[2]]),s),t=o.t??.8;for(let s=.1,j=0;s<W.L-.2;j++){const w=t*(.8+.5*rn()),m=Math.min(W.L-.01,s+w/2),c=W.V(m,0,0),g=K.hAt(...(q=>[q[0],q[2]])(W.V(m,0,.5)))-.2;for(let y=g,i=0;y<T(m)-.15;i++){const h=Math.min(T(m)-y+.1,t*(.55+.35*rn())),a=Math.max(.005,s-.03),b=Math.min(W.L-.005,s+w+.03),d=-.12*i+.08*rn(),k=sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()),f=(u,v,e)=>W.V(Math.min(W.L-.003,Math.max(.003,u)),v,d+e),x=()=>.09*rn(),P=[f(a+x(),y,.1),f(b-x(),y,.12),f(b-.12-x(),y+h*.95,.0),f(a+.1+x(),y+h,.02)],G=[f(a+.16+x(),y+.12,.34),f(b-.16-x(),y+.1+x(),.36),f(b-.22-x(),y+h*.72,.26),f(a+.2+x(),y+h*.78,.24)];Q(...G,PIERRE,k);for(let n=0;n<4;n++){const z=(n+1)%4;Q(P[n],P[z],G[z],G[n],PIERRE,sc(k,[.62,.85,1.1,.85][n]))}Q(P[3],P[2],f(b-.1,y+h*.95,-.7),f(a+.1,y+h,-.7),PIERRE,sc(k,1.05));y+=h*.93}s+=w}X.choc(M,p.map(q=>[q[0],q[1]]),Math.min(...p.map(q=>sol(M,q[0],q[1])))-.2,Math.max(...p.map(q=>q[2])))});
 const boiteChalet=(M,O,u,k,c='#7a4a30')=>fin(()=>{const g=sol(M,u,k);poteau(O,u,k,g-.2,g+.95,c,.09);O.b(u-.2,.4,k-.14,k+.14,g+.95,g+1.25,BOIS,c);for(const s of[-1,1]){const a=u+s*.3;T2(M.V(a,g+1.22,-.2+k),M.V(a,g+1.22,.2+k),M.V(u,g+1.48,.2+k),M.V(u,g+1.48,k-.2),BOIS,lin('#5a3a28'))}});

 // ------- aides du secteur V
 const cp=(M,p)=>chemin(M,p),ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 // garde-corps de métal : barreaux fins ou verre, points [u,k]
 const grille=(M,p,y,h,c,o={})=>fin(()=>{const W=chemin(M,p),k=lin(c),z=s=>Math.min(W.L-.002,Math.max(.002,s)),bar=(a,b,v,e)=>{T2(W.V(z(a),y+v),W.V(z(b),y+v),W.V(z(b),y+v+e),W.V(z(a),y+v+e),METAL,k);Q(W.V(z(a),y+v+e,.02),W.V(z(b),y+v+e,.02),W.V(z(b),y+v+e,-.02),W.V(z(a),y+v+e,-.02),METAL,k)};
  let s=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);bar(s,s+l,h-.05,.05);bar(s,s+l,.08,.035);const n=Math.max(1,Math.round(l/(o.po??2)));for(let j=0;j<=n;j++){const a=W.V(z(s+l*j/n),y-.02),b=W.V(z(s+l*j/n),y+h);tube([a,b],.022,c,0,4)}for(let q=s+(o.p??.15);q<s+l-.05;q+=o.p??.15)T2(W.V(z(q-.011),y+.1),W.V(z(q+.011),y+.1),W.V(z(q+.011),y+h-.04),W.V(z(q-.011),y+h-.04),METAL,k);s+=l}});
 // bandeau débordant le long de points [u,k]
 const bandeau=(M,p,y0,y1,e,l,c)=>{const W=chemin(M,p),k=lin(c);let s=0;for(let i=1;i<p.length;i++){const n=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),a=s+.001,b=s+n-.001;Q(W.V(a,y0,e),W.V(b,y0,e),W.V(b,y1,e),W.V(a,y1,e),l,k);Q(W.V(a,y1,e),W.V(b,y1,e),W.V(b,y1,-.25),W.V(a,y1,-.25),l,k);Q(W.V(a,y0,-.02),W.V(b,y0,-.02),W.V(b,y0,e),W.V(a,y0,e),l,sc(k,.6));s+=n}};
 // dalle de balcon en béton
 const dal=(M,O,u,w,k,y,c='#dcd8ce',e=.22,k0=0)=>{O.b(u,w,k0,k,y-e,y,CIMENT,c);pas(M,u,w,k0,k,y);neige(M,u+.05,w-.1,Math.max(k0+.05,k-.6),k-.1,y,.05)};
 // garde-corps de bois à planches larges ajourées
 const bois=(M,O,u,w,k,y,c,o={})=>garde(M,O,u,w,k,y,o.h??1,c,{p:o.p??.3,l:o.l??.2,ret:o.ret??0,k0:o.k0??0,po:o.po,...o});
 // store de toile rayée
 const store=(M,O,u,w,k,y,d,a,b)=>fin(()=>{const n=Math.round(w/.24);for(let i=0;i<n;i++){const s=u+w*i/n,t=u+w*(i+1)/n,c=lin(i%2?a:b);T2(M.V(s,y-d*.45,k+d),M.V(t,y-d*.45,k+d),M.V(t,y,k),M.V(s,y,k),PT,c);T2(M.V(s,y-d*.45-.18,k+d),M.V(t,y-d*.45-.18,k+d),M.V(t,y-d*.45,k+d),M.V(s,y-d*.45,k+d),PT,c)}});
 const sou=(M,u,w,k0,k1,y,c,l=BOIS)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y,k1),M.V(u,y,k1),l,lin(c));
 const PV=['#9a917f','#8b8272','#aaa08c','#7f786a','#b3a890'],PM=['#b5a78a','#a4977d','#c2b598','#958a73','#aba08a'];
 const RV=()=>repere([-1067.32,-1007.2],[.843,.538]);
return{
 // ------------------------------------------------ 982 : trois étages de balcons, comble de bois miel, grand pan incliné à gauche
 vv_oculus(){graine(982);const B='#6b4a34',J='#b0703c',M=dec(m(4),.3),O=outils(K,M),{b}=O,D=1.6,L=M.L,g=y=>li([[A+50,-2.6],[A+56,-1.3],[A+61.2,.25]],y),US=[4.6,7.8,11,14.1,17.3,20.4,23.5,27],d=1.3/6;
  for(const y of[A+52.55,A+55.15,A+57.75]){const a=g(y);dal(M,O,a+.05,L-a-.05,D,y,'#e9e6df',.24);bois(M,O,a+.1,L-a-.15,D-.05,y,B,{p:.34,l:.23});fin(()=>{for(let k=.2;k<D-.1;k+=.34)b(L-.05,.03,k,k+.23,y+.05,y+.93,BOIS,O.va(B,.25))});
   for(const u of US){b(u-.03,.06,.02,D-.16,y,y+2.2,BOIS,O.va('#8a5a38',.12));poteau(O,u,D-.12,y,y+2.36,'#8a4f2c',.15)}}
  for(const u of US)poteau(O,u,D-.12,A+50.03,A+52.32,'#8a4f2c',.15);
  // comble : planches verticales au nu des balcons, bas presque droit, coin droit en facette
  const y0=u=>u<27.8?A+60.1+.6*u/27.8:A+60.7+(u-27.8)/1.35*5.7,yt=u=>rive(M,u,D-.1)-.12;bardage(M,O,.35,L-.02,y0,yt,J,{p:.21,k:D-.04});
  Q(M.V(.35,A+60.1,0),M.V(27.8,A+60.7,0),M.V(27.8,A+60.7,D-.04),M.V(.35,A+60.1,D-.04),BOIS,lin('#a86c3c'));T2(M.V(27.8,A+60.7,0),M.V(L,A+66.2,0),M.V(L,A+66.2,D-.04),M.V(27.8,A+60.7,D-.04),BOIS,lin(J));
  for(const[u,w]of[[18.1,2.1],[21.1,2.1],[24.3,2.3]]){O.fen(u,w,A+62.2,1.05,D+.07,'#4a3a2e',{v:3});cadreb({...O,b:(u,w,k0,k1,...r)=>b(u,w,D-.04,D+.09,...r)},{u,w,y:A+62.2,h:1.05},'#7a4a2a',.07)}
  {const p=[[14.5,A+62.0],[16.9,A+61.95],[16.9,A+62.9],[14.8,A+63.0]].map(([u,y])=>M.V(u,y,D+.01));Q(...p,BOIS,lin('#1d1714'));b(22.4,.35,D-.04,D+.02,A+64.1,A+64.35,BOIS,'#241c18')}
  {const c=[13.2,A+62.9],n=14,P=(i,r,k)=>M.V(c[0]+Math.cos(i/n*6.2832)*r,c[1]+Math.sin(i/n*6.2832)*r,k);for(let i=0;i<n;i++){Q(P(i,.38,D+.05),P(i,.48,D+.05),P(i+1,.48,D+.05),P(i+1,.38,D+.05),BOIS,lin('#5d3a22'));Q(P(i,.48,D-.03),P(i+1,.48,D-.03),P(i+1,.48,D+.05),P(i,.48,D+.05),BOIS,lin('#5d3a22'));if(i%2===0)Q(P(i,.38,D+.02),P(i+1,.38,D+.02),P(i+2,.38,D+.02),M.V(c[0],c[1],D+.02),BOIS,lin('#2a3138'))}}
  // grand pan incliné de gauche, jusqu'à la terrasse
  const F=A+48.9,yy=[F,A+52,A+54,A+56,A+58.6,A+61.2];for(let i=1;i<yy.length;i++){const p=yy[i-1],q=yy[i],e=(k0,k1)=>Q(M.V(g(p),p,k0),M.V(g(p),p,k1),M.V(g(q),q,k1),M.V(g(q),q,k0),BOIS,O.va('#6a4030',.12));for(let k=-9.2;k<D+.1;k+=1.8)e(k,Math.min(k+1.8,D+.12));T2(M.V(g(p),p,D+.12),M.V(g(p)+.32,p,D+.12),M.V(g(q)+.32,q,D+.12),M.V(g(q),q,D+.12),BOIS,lin('#8a5236'));Q(M.V(g(p)+.32,p,D+.1),M.V(g(p)+.32,p,-.02),M.V(g(q)+.32,q,-.02),M.V(g(q)+.32,q,D+.1),CREPI,lin('#dedbd3'));
   Q(M.V(g(p),p,0),M.V(.3,p,0),M.V(.3,q,0),M.V(g(q),q,0),CREPI,lin('#dedbd3'));Q(M.V(.3,p,-9.2),M.V(g(p),p,-9.2),M.V(g(q),q,-9.2),M.V(.3,q,-9.2),CREPI,lin('#dedbd3'))}
  X.choc(M,[[.3,-9.2],[-2.75,-9.2],[-2.75,D]],A+48,A+53)},
 // ------------------------------------------------ 2666 : terrasse haute, pilastres et volets blancs
 vv_socle(){graine(2666);const W='#e4e2dc',M=dec(m(2),.12),O=outils(K,M),{b}=O,L=M.L+.12;
  bandeau(M,[[-.3,.1],[L+.1,.1]],A+49.62,A+50.02,.3,CIMENT,'#e2dfd7');grille(M,[[.0,-3],[0,.28],[L-.1,.28],[L-.1,-3]],A+50,1.02,'#cdd0d0',{p:.16});
  for(const n of[1.2,4.3,7.7,11.3,14.3,17.7,21.2,24.8])b(n+2.25,.5,0,.16,A+46.95,A+49.62,CREPI,W);
  store(M,O,10.8,2.4,.05,A+49.45,.6,'#8a5a34','#e6d9bd');store(M,O,20.4,2.7,.05,A+49.45,.7,'#8a5a34','#e6d9bd');store(M,O,23.9,2.6,.05,A+49.45,.7,'#8a5a34','#e6d9bd')},
 // ------------------------------------------------ 2732 : terrasse basse, bandeau gris, socle de moellons, escalier
 vv_terrasse(){graine(2732);const M=RV(),O=outils(K,M),{b}=O,P=[[-.2,0],[-.2,3.1],[5,3.5],[5.1,5.2],[13.3,5.2],[14,3.9],[26.3,3.5],[28.6,2.6],[29.6,.9],[29.6,0]];
  bandeau(M,P,A+46.66,A+47.02,.22,CIMENT,'#77756f');grille(M,P,A+47,1.05,'#d5d7d6',{p:.16});
  const N=m(5),h=[{u:1.4,w:1.25,y:A+44.95,h:1.1},{u:4.4,w:1.4,y:A+44.9,h:1.15}];habil(N,.05,N.L-.05,A+44.3,A+46.64,0,.5,PM,h);
  for(const i of[1,2]){const q=m(i);habil(q,.02,q.L-.02,A+44.2,A+46.64,0,.45,PM,i===2?[{u:.9,w:.7,y:A+45.6,h:.7}]:[])}
  const n=m(6);habil(n,.03,n.L-.03,A+44.4,A+46.6,0,.5,PM);
  for(let i=0;i<3;i++)tube([M.V(6.5+2.4*i,A+46.45,5.0),M.V(6.5+2.4*i,A+46.45,5.24)],.05,'#d8d5cc',0,6);
  volee(M,O,3.3,.3,A+44.75,A+46.25,3.6,4.7,'#8b7a72',{so:A+44.2});volK(M,O,-1.75,1.4,3.4,A+46.2,6,-1,.42,.16,'#a9a59b',A+45.6);
  fin(()=>{tube([M.V(3.5,A+45.7,4.75),M.V(.2,A+47.2,4.75),M.V(-1.7,A+47.25,4.75),M.V(-1.8,A+48.1,1)],.03,'#e2e2df',0,6);for(const[u,k,y]of[[3.5,4.75,45.7],[.2,4.75,47.2],[-1.75,2.6,47.7]])tube([M.V(u,A+y-1.05,k),M.V(u,A+y,k)],.026,'#e2e2df',0,5)})},
 // ------------------------------------------------ 983 : ferme de moellons ; garage et murs de moellons au bord de l'avenue
 vv_moellons(){graine(983);const M=RV(),O=outils(K,M),{b}=O,V='#4a2f27';
  // garage enterré : encadrement clair, porte à deux vantaux, petit rebord
  const ho=[{u:-11.2,w:3.1,y:A+44.98,h:2.15,c:V}];garage(M,O,-12.2,-7.2,.6,3.4,A+44.5,A+47.4,ho,{c:'#c9c4b9',ed:.1,d:.1,cd:'#7f7d78',p:.14});b(-9.68,.05,3.1,3.2,A+45,A+47.1,BOIS,'#33201a');
  // mur de parpaings et briques au-dessus, retour de béton à droite, lisses de bois
  b(-12.0,4.3,1.9,2.2,A+47.5,A+50.1,PT,'#b98f78');fin(()=>{for(let r=0;r<12;r++)for(let i=0;i<14;i++)if(rn()<.8)b(-12+i*.307+.01,.29,2.2,2.215+.02*rn(),A+47.55+r*.21,A+47.745+r*.21,PT,O.va('#c39a82',.3))});
  b(-7.7,.42,1.8,2.3,A+47.4,A+50.35,CIMENT,'#a8a59e');murRue(M,[[-7.4,1.9,A+50.05],[-7.0,-3.4,A+50.0]],{l:CREPI,c:'#b7b3aa',ep:.25});
  cloture(M,O,[[-12,2.05,A+50.1],[-7.45,2.05,A+50.15],[-7.0,-3.4,A+50.05]],'#5a3a2c',{h:.95,v:[.3,.75]});
  X.choc(M,[[-12,2.1],[-7.5,2.1]],A+47,A+50.3);
  murRue(M,[[-31,1.6,A+47.3],[-26,1.75,A+47.2],[-20,2.2,A+47.2],[-15.5,2.7,A+47.5],[-12.25,3.2,A+47.7]],{cols:PV,t:.5,c:'#9b968b'});murRue(M,[[-7.15,3.55,A+46.1],[-3.5,3.95,A+46.0],[-.4,4.3,A+45.85]],{cols:PV,t:.5,c:'#9b968b'});
  tube([M.V(-7.05,A+44.9,3.3),M.V(-7.05,A+50,2.45)],.045,'#c4c6c5');
  // la ferme : porche de bois et linteaux
  const N=dec(m(6),.3),P=outils(K,N);fin(()=>{for(const[u,w,y]of[[2.0,1.3,54.1],[7.1,1.5,54.1],[1.9,1.4,52.4],[4.5,1.4,52.4],[6.9,1.7,52.4]])P.b(u,w,0,.05,A+y,A+y+.16,BOIS,P.va('#5a3526',.15))});
  if(N.L>12){const y=A+53.75;for(const u of[9.8,12.2])poteau(P,u,1.55,sol(N,u,1.5)-.2,y-.3,'#5a3526',.14);T2(N.V(9.4,y-.35,1.85),N.V(12.6,y-.35,1.85),N.V(12.6,y+.3,.02),N.V(9.4,y+.3,.02),ME,lin('#6b6f68'));P.b(9.5,3,1.45,1.6,y-.45,y-.3,BOIS,'#5a3526')}},
 // ------------------------------------------------ 1180 : L'Adrech de Lagas, balcons, pignon de bois, terrasse sur mur de moellons
 vv_hotel(){graine(1180);const M=dec(m(4),1.9),O=outils(K,M),{b}=O,D=1.5,B='#5f3a28',N='#2f2a28',L=M.L+.0;
  for(const[y,a,z]of[[39.1,2.9,21.4],[41.75,2.9,21.4],[44.3,2.9,17.7],[46.5,10.4,21.4]]){dal(M,O,a,z-a,D-.05,A+y,'#d8d2c4',.26);bois(M,O,a+.05,z-a-.1,D-.1,A+y,'#4a3228',{p:.24,l:.15})}
  for(const u of[6.5,10.2,14.1,17.8]){poteau(O,u,D-.12,A+36.2,Math.min(rive(M,u,D-.2)-.2,A+49.8),N,.16,METAL);for(const[y,t]of[[39.1,2.4],[41.75,2.3],[44.3,2]])if(u<17.7||y<44)b(u-.03,.06,.02,D-.2,A+y,A+y+t,BOIS,O.va(B,.1))}
  const st=(u,w,y0,y1)=>{b(u,w,0,D,y0,y1,PIERRE,'#948b7d');habil(M,u+.02,u+w-.02,y0,y1,D,.72,PV)};st(1.9,.9,A+35.8,A+47.2);st(21.4,4.1,A+32.4,A+43.9);
  // bois : pignon, bande du troisième, joue oblique de droite
  const yt=u=>rive(M,u,D-.1)-.12;bardage(M,O,10.3,21.4,A+49.8,yt,B,{p:.2,k:D-.03});bardage(M,O,21.4,25.83,A+43.9,yt,B,{p:.2,k:D-.03});bardage(M,O,17.8,21.4,A+43.9,()=>A+46.1,B,{p:.2,k:D-.03});
  sou(M,10.3,11.1,0,D-.03,A+49.8,'#b87c44');b(17.8,3.6,0,D-.06,A+43.9,A+44.1,BOIS,'#b87c44');T2(M.V(21.4,A+43.9,0),M.V(21.4,A+43.9,D-.03),M.V(21.4,A+49.8,D-.03),M.V(21.4,A+49.8,0),BOIS,lin(B));T2(M.V(10.3,A+49.8,0),M.V(10.3,yt(10.3),0),M.V(10.3,yt(10.3),D-.03),M.V(10.3,A+49.8,D-.03),BOIS,lin(B));
  for(const u of[3.1,6.75,10.5])store(M,O,u,3.3,D-.5,A+38.8,.5,'#a52b27','#9a2521');
  // terrasse : mur de pierre, petit garage sous un linteau de béton blanc, garde-corps de verre fumé sur poteaux noirs qui descendent sur le mur
  const k=D+1.3,mp=lin('#d2bc9a'),mq=(a,b,c,d)=>K.quad(a,b,c,d,1,mp),F='#24211f';
  for(const[a,z,h]of[[0,.6,35.95],[2.4,15.5,35.97]])mq(M.V(a,A+31.8,k),M.V(z,A+31.8,k),M.V(z,A+h,k),M.V(a,A+h,k));mq(M.V(0,A+31.8,-1),M.V(0,A+31.8,k),M.V(0,A+35.95,k),M.V(0,A+35.95,-1));mq(M.V(15.5,A+31.8,k),M.V(15.5,A+31.8,0),M.V(15.5,A+35.97,0),M.V(15.5,A+35.97,k));
  for(const[a,d]of[[.6,1],[2.4,-1]])T2(M.V(a,A+33.4,k),M.V(a,A+33.4,k-.3),M.V(a,A+35.95,k-.3),M.V(a,A+35.95,k),CIMENT,lin('#8d8577'));O.ais(.6,1.8,A+33.75,2.2,k-.28,'#3d2820',.15);fin(()=>{b(1.47,.06,k-.28,k-.25,A+34.8,A+34.95,METAL,'#8b8882')});
  b(-.08,3.4,-1.05,k+.14,A+35.95,A+36.3,CIMENT,'#bdb6a6');b(3.3,12.2,-.1,k+.02,A+35.95,A+36.12,CIMENT,'#b3aa9b');b(3.32,12.2,k,k+.05,A+36.1,A+36.17,CREPI,'#b06f4b');pas(M,0,15.5,0,k,A+36.16);neige(M,2.9,12.4,D,k-.1,A+36.16,.06);X.choc(M,[[0,0],[0,k],[15.5,k],[15.5,0]],A+32,A+37.1);
  for(const u of[3.36,4.9,6.45,8,9.55,11.1,12.7,14.25,15.4])b(u-.045,.09,k+.02,k+.11,A+35.5,A+37,METAL,F);b(3.3,12.2,k-.04,k+.13,A+36.98,A+37.05,METAL,F);b(3.3,12.2,k+.03,k+.08,A+36.24,A+36.29,METAL,F);
  for(let i=0;i<8;i++){const u=3.42+1.5*i;T2(M.V(u,A+36.29,k+.05),M.V(u+1.44,A+36.29,k+.05),M.V(u+1.44,A+36.96,k+.05),M.V(u,A+36.96,k+.05),PT,sc(lin('#8b8e88'),.9+.2*rn()))}
  for(const[u,c]of[[3.3,'#b5a78e'],[15.42,F]]){b(u,.07,.1,k,A+36.98,A+37.05,BOIS,c);b(u,.07,.1,k,A+36.55,A+36.61,BOIS,c);for(const q of[.15,1.45])b(u,.07,q,q+.07,A+36.16,A+37,BOIS,c)}
  // lettres claires sur le mur, enseigne en drapeau au bout de la terrasse
  ens(M,9.7,3.9,A+34.95,A+35.4,k+.02,'vv_adrech');b(15.28,.09,k+.05,k+.82,A+35.2,A+37.95,METAL,'#c9551f');X.ensV(M.V(15.27,A+35.22,k+.06),M.V(15.27,A+35.22,k+.81),M.V(15.27,A+37.93,k+.81),M.V(15.27,A+37.93,k+.06),['vv_hotel']);X.ensV(M.V(15.38,A+35.22,k+.81),M.V(15.38,A+35.22,k+.06),M.V(15.38,A+37.93,k+.06),M.V(15.38,A+37.93,k+.81),['vv_hotel']);
  // balcon blanc du rez à droite de la terrasse
  dal(M,O,15.55,5.85,D+.1,A+36.2,'#e6e3db',.24);grille(M,[[15.6,D+.05],[21.4,D+.05]],A+36.2,1,'#3a3836',{p:.6});for(const u of[15.4,18.2,21])poteau(O,u,D-.05,sol(M,u,D)-.2,A+35.96,'#4a5f8a',.12,METAL);
  // pignon est
  const E=dec(m(3),1.5),P=outils(K,E),e=.35;bardage(E,P,.05,7.8,u=>u<5.7?A+42.6:A+42.6+(u-5.7)/2.1*7.1,u=>rive(E,u,.1)-.1,'#6d3a28',{p:.2,k:e});sou(E,1.5,4.2,0,e,A+42.6,'#4a2a1e');T2(E.V(5.7,A+42.6,0),E.V(7.8,A+49.7,0),E.V(7.8,A+49.7,e),E.V(5.7,A+42.6,e),BOIS,lin('#6d3a28'));
  Q(E.V(.95,A+44.5,e+.02),E.V(2.75,A+44.5,e+.02),E.V(2.2,A+48.6,e+.02),E.V(1.7,A+49.5,e+.02),BOIS,lin('#221a17'));habil(E,.05,6.3,A+33.2,A+42.55,0,.8,PV);
  {const p=[[2,41],[2.35,41.15],[2.9,40.85],[3.4,41.2],[3.95,40.95],[3.75,40.1],[4.05,39.3],[3.7,38.4],[2.95,38.55],[2.3,38.3],[1.95,38.7],[2.15,39.6]].map(([u,y])=>E.V(u,A+y,.13)),c=E.V(2.98,A+39.75,.14);for(let i=0;i<12;i++)Q(p[(i+1)%12],p[i],c,c,CREPI,lin('#ddd6c4'));ens(E,2.3,1.35,A+39.05,A+40.55,.16,'vv_peau')}
  for(const y of[39.1,41.75,44.3]){dal(E,P,6.1,4.8,1.1,A+y,'#e6e3db',.22);P.b(6.1,4.8,1.03,1.1,A+y,A+y+.95,CREPI,'#e6e3db');for(const u of[6.1,10.83])P.b(u,.07,0,1.1,A+y,A+y+.95,CREPI,'#e6e3db')}
  {const q=[[25.5,-2.9],[31.2,-3.1],[34,-4.6],[38,-4.7],[42.6,-5.4]],y=A+37.25;for(let i=1;i<q.length;i++){const[a,c]=q[i-1],[z,d]=q[i];mq(M.V(a,A+31.9,c),M.V(z,A+31.9,d),M.V(z,y,d),M.V(a,y,c));mq(M.V(z,A+34,d-.45),M.V(a,A+34,c-.45),M.V(a,y,c-.45),M.V(z,y,d-.45));Q(M.V(a,y,c+.02),M.V(z,y,d+.02),M.V(z,y,d-.47),M.V(a,y,c-.47),CIMENT,lin('#a69e90'))}mq(M.V(33.6,A+31.9,-4.2),M.V(34.2,A+31.9,-4.35),M.V(34.2,y,-4.35),M.V(33.6,y,-4.2));X.choc(M,q,A+31.9,y)}},
 // ------------------------------------------------ 1213 : L'Aiglon, caisson de bois brun en haut, balcons à barreaux, rez de commerces
 vv_aiglon(){graine(1213);const M=dec(m(6),.3),O=outils(K,M),{b}=O,D=1.4,B='#4e3428',L=M.L,yt=u=>rive(M,u,D-.1)-.12;
  for(const y of[37.15,40]){dal(M,O,.45,17.75,D,A+y,'#e2ddd2',.4);bois(M,O,.5,17.65,D-.06,A+y,'#54382b',{p:.2,l:.09,ret:1})}
  const w=[1.3,4.4,7.5,10.9,14.2,16.7].map(u=>({u,w:1.5,y:A+45.85,h:1}));bardage(M,O,0,L,A+42.1,()=>A+43.35,B,{p:.19,k:D});bardage(M,O,0,L,A+44.9,yt,B,{p:.19,k:D});for(const h of w){O.fen(h.u,h.w,h.y,h.h,D+.07,'#3a261d',{v:2})}
  sou(M,0,L,0,D,A+42.1,'#7a5238');sou(M,0,L,0,D,A+44.9,'#7a5238');b(0,L,0,D-.02,A+42.12,A+42.32,CIMENT,'#cfc9bc');for(const u of[0,L])T2(M.V(u,A+42.1,0),M.V(u,A+42.1,D),M.V(u,A+43.35,D),M.V(u,A+43.35,0),BOIS,lin(B)),T2(M.V(u,A+44.9,0),M.V(u,A+44.9,D),M.V(u,yt(Math.min(L-.1,u+.05)),D),M.V(u,yt(Math.min(L-.1,u+.05)),0),BOIS,lin(B));
  for(const u of[3.5,7,10.4,13.9]){const g=sol(M,u,D);poteau(O,u,D-.1,g-.2,A+44.9,'#26211f',.12,METAL);b(u-.27,.54,D-.4,D+.14,g-.3,g+.82,PIERRE,O.va('#968d7e',.1));b(u-.3,.6,D-.43,D+.17,g+.82,g+.9,CIMENT,'#aaa293');X.choc(M,[[u-.27,D+.14],[u+.27,D+.14]],g-.2,g+.9);for(const y of[37.15,40])b(u-.03,.06,.02,D-.2,A+y,A+y+1.95,BOIS,O.va('#5a3c2c',.1))}
  // store rouge du magasin de sport, son lambrequin porte le nom
  {const c=lin('#b01e30');T2(M.V(1.7,A+36.5,.12),M.V(7.2,A+36.5,.12),M.V(7.2,A+35.24,2.4),M.V(1.7,A+35.24,2.4),PT,c);T2(M.V(1.7,A+34.78,2.4),M.V(7.2,A+34.78,2.4),M.V(7.2,A+35.24,2.4),M.V(1.7,A+35.24,2.4),PT,c);ens(M,1.95,5,A+34.8,A+35.22,2.42,'vv_aiglon');for(const u of[1.85,7.05])tube([M.V(u,A+35.1,.1),M.V(u,A+35.3,1.3),M.V(u,A+35.2,2.36)],.02,'#d8d6d0',0,4)}
  b(1.2,2.4,0,.08,A+34.35,A+34.95,BOIS,'#8a5a30');ens(M,1.22,2.36,A+34.37,A+34.93,.09,'vv_rental');b(3.14,.72,D,D+.05,A+33.3,A+33.95,METAL,'#1d1c1b');ens(M,3.16,.68,A+33.32,A+33.93,D+.06,'vv_loc');
  // côté est : bois en haut, loggia, piles de pierre
  const E=dec(m(5),1.4),P=outils(K,E);bardage(E,P,1.4,8.2,u=>u>1.6?A+45.3:A+42.3,u=>rive(E,u,.1)-.1,B,{p:.2,k:.08});bardage(E,P,1.6,8.2,A+42.3,()=>A+43,B,{p:.2,k:.08});b;Q(E.V(1.6,A+43,.02),E.V(8.2,A+43,.02),E.V(8.2,A+45.3,.02),E.V(1.6,A+45.3,.02),BOIS,lin('#1f1815'));poteau(P,4.9,.05,A+43,A+45.3,'#5a3c2c',.12);habil(E,8.35,E.L-.05,A+33.5,A+45.4,0,.6,PV)},
 // ------------------------------------------------ 957 : Les Anémones, balcons filants à balustres, garages au rez
 vv_filants(){graine(957);const M=dec(m(6),.3),O=outils(K,M),{b}=O,D=1.3,B='#5a3a2c',L=M.L;
  for(const y of[29.5,32.4,35.3])for(const[a,z]of[[.4,14.65],[14.95,L-.05]]){dal(M,O,a,z-a,D,A+y,'#d2ccbf',.24);bois(M,O,a+.03,z-a-.06,D-.05,A+y,B,{p:.19,l:.1,ret:1})}
  dal(M,O,4.4,10.2,D,A+38.2,'#d2ccbf',.24);bois(M,O,4.43,10.1,D-.05,A+38.2,B,{p:.19,l:.1,ret:1});
  for(const u of[6.5,14.8])poteau(O,u,D-.1,A+26.8,Math.min(A+41,rive(M,u,D-.2)-.15),'#6d3527',.17);consoles(M,O,[1.2,4.4,10.4,17.6,L-.9],1.1,B,1);
  st(16.7,1.6);function st(u,w){b(u,w,0,.35,A+26,A+29.26,PIERRE,'#94897a');habil(M,u+.02,u+w-.02,A+26.1,A+29.2,.35,.4,PV)}b(16.85,1.3,.4,.46,A+27.7,A+28.4,BOIS,'#7a4c2a');ens(M,16.87,1.26,A+27.72,A+28.38,.47,'vv_anem');
  // garage avancé à gauche, terrasse dessus
  const g=sol(M,-2,D+.6);garage(M,O,-4,.15,-3.4,.9,g-.3,A+29.15,[{u:-3.4,w:2.8,y:g+.03,h:2.05,c:'#5e3c2e'}],{c:'#dedacf',ed:.25,d:.15,r:.2});fin(()=>{for(let i=0;i<4;i++)O.vitre(-3.25+i*.67,.5,g+1.5,.38,.78)});lisses(M,O,[[-4,-3.2],[-4,.95],[.1,.95]],A+29.4,[.25,.55,.85],'#6b4532','#5a3a2c',{h:.13,pas:1.5});descente(M,.12,A+27,A+37.6,'#5b3a2c')},
 // ------------------------------------------------ 1131 : quatre garages, deux étages de balcons de fer, hangar de tôle à droite, auvent à gauche
 vv_garages(){graine(1131);const M=dec(m(11),.3),O=outils(K,M),{b}=O,D=1.1,F='#26221f';
  for(const y of[23.4,26]){dal(M,O,.3,17.9,D,A+y,'#d6d0c3',.24);grille(M,[[.35,.02],[.35,D-.05],[18.15,D-.05],[18.15,.02]],A+y,1,F,{p:.14})}
  for(const u of[.45,5,9.35,13.7,18.05])b(u-.28,.56,0,.35,A+18.2,A+23.16,CREPI,'#e6e1d5');
  fin(()=>{for(const u of[.7,4.7,8.6,12.4,17.1]){const y=A+29.3;for(const s of[-.09,.09])T2(M.V(u+s,y-.75,0),M.V(u+s,y-.1,D-.15),M.V(u+s,y+.1,D-.15),M.V(u+s,y+.1,0),CREPI,lin('#e4dfd3'));Q(M.V(u-.09,y-.75,0),M.V(u+.09,y-.75,0),M.V(u+.09,y-.1,D-.15),M.V(u-.09,y-.1,D-.15),CREPI,lin('#d4cfc3'))}});
  // hangar : poteaux d'acier, bandeau, tôle, rideau
  b(18.7,12.4,0,.12,A+21.0,A+21.45,ME===4?METAL:METAL,'#c9bfa8');for(const u of[18.8,20.45,24.65,28.2,31.0])b(u-.08,.16,0,.16,A+17.7,A+21.0,METAL,'#74808a');fin(()=>{for(let u=24.8;u<30.9;u+=.3)b(u,.15,0,.045,sol(M,u,.3)-.1,A+21,METAL,O.va('#54382c',.12));for(let i=0;i<13;i++)b(20.6,3.95,0,.03+.012*(i%2),A+17.9+i*.24,A+18.13+i*.24,METAL,O.va('#4d342a',.08))});
  // auvent d'acier à gauche
  {const y=A+23.1;T2(M.V(-4,y-.15,1),M.V(-.05,y+.15,1),M.V(-.05,y+.15,-4.5),M.V(-4,y-.15,-4.5),ME,lin('#7a4a3a'));for(const k of[.9,-4.4])for(const u of[-3.9])poteau(O,u,k,sol(M,u,k)-.2,y-.15,'#74808a',.12,METAL);for(const k of[.9,-4.4])b(-4,3.95,k-.06,k+.06,y-.33,y-.15,METAL,'#74808a');murRue(M,[[-4.1,-4.4,A+20.5],[-4.1,.2,A+20.3]],{l:CREPI,c:'#dcd7cb',ep:.2})}},
 // ------------------------------------------------ 1179 : grand pignon en gradins, parapets blancs à lisse rosée
 vv_gradins(){graine(1179);const M=dec(m(14),.3),O=outils(K,M),{b}=O,D=1.3,W='#e8e6e0',pr=(a,z,y)=>{dal(M,O,a,z-a,D,A+y,W,.24);b(a,z-a,D-.1,D,A+y,A+y+.82,CREPI,W);fin(()=>{const n=Math.max(1,Math.round((z-a)/4.2)),p=(z-a)/n;for(let i=0;i<n;i++)for(const v of[.3,.52,.74])b(a+p*i+p*.2,p*.6,D,D+.03,A+y+v,A+y+v+.13,BOIS,O.va('#c27a6c',.1))});for(const u of[a,z-.1])b(u,.1,0,D-.1,A+y,A+y+.82,CREPI,W);b(a-.02,z-a+.04,D-.14,D+.03,A+y+.88,A+y+1,BOIS,'#b5806c');fin(()=>{for(let i=0,n=Math.round((z-a)/2);i<=n;i++)b(a+.05+(z-a-.16)*i/n,.06,D-.09,D-.03,A+y+.82,A+y+.88,METAL,'#6a5a50')})};
  for(const[a,z,y]of[[8.5,29.7,47],[8.5,29.7,49.4],[8.5,29.5,51.8],[11,27,54.2],[16.4,22,56.7],[31,35,52.9],[31,35,47.6],[2.5,7.3,52]])pr(a,z,y);
  for(const u of[8.6,12.8,17,21.2,25.4,29.5])b(u-.07,.14,0,D-.1,A+45.2,Math.min(A+(u<11||u>27?54:56.5),rive(M,u,D-.2)-.2),CREPI,W);
  {const n=12;for(const[u,y]of[[15.2,56.4],[22.9,57.6],[28.1,56.6]]){if(rive(M,u,.1)-A<y+.8)continue;const P=(i,r,k)=>M.V(u+Math.cos(i/n*6.2832)*r,A+y+Math.sin(i/n*6.2832)*r,k);for(let i=0;i<n;i++){Q(P(i,.4,.07),P(i,.56,.07),P(i+1,.56,.07),P(i+1,.4,.07),CREPI,lin('#eceae4'));Q(P(i,.56,0),P(i+1,.56,0),P(i+1,.56,.07),P(i,.56,.07),CREPI,lin('#d8d5cd'));if(i%2===0)Q(P(i,.4,.05),P(i+1,.4,.05),P(i+2,.4,.05),M.V(u,A+y,.05),BOIS,lin('#262b30'))}}}
  store(M,O,13,3.6,.05,A+51.5,.8,'#b0563c','#eadfce');consoles(M,O,[2,6,11.5,24.5,30.5,34],D-.1,'#5a3a30',.9);
  for(const[p,e]of[[[[-3,10,A+43.1],[2,11.1,A+43.1],[10,11.8,A+43.15],[18,12.1,A+43.1],[23,12.2,A+43]],1],[[[23.2,11.4,A+43],[29,11.2,A+43],[34,11,A+43],[37.5,9.8,A+42.9]],0]]){murRue(M,p,{cols:e?PG:PV,t:.95,c:'#8f8a80',ep:.5});cloture(M,O,p,'#c39a68',{palis:1,h:1.15,pas:2.2})}murRue(M,[[23,12.2,A+43],[23.2,11.4,A+43]],{c:'#8f8a80',ep:.5})},
 // ------------------------------------------------ 952 : côté cour, bandes saumon, tour de pierre, consoles blanches
 vv_pans(){graine(952);const M=dec(m(0),.62),O=outils(K,M),{b}=O;
  for(const[y,h]of[[95.2,1.2],[98,1.15],[100.7,1.1],[103.4,1]])for(const[a,z]of[[5.2,9.5],[11.9,14.6],[15.3,17.15]]){if(rive(M,z,.1)-A<y+h+.25)continue;b(a,z-a,0,.03,A+y,A+y+h,CREPI,'#bd8470')}
  fin(()=>{for(const u of[1,4,7,10,13,16,19,22]){const y=rive(M,u,.45)-.25;T2(M.V(u,y-.6,0),M.V(u,y-.1,.5),M.V(u,y,.5),M.V(u,y,0),BOIS,lin('#6e2c24'))}const G=m(5);for(const u of[.5,3,5.6,8.2,G.L-.4]){const y=rive(G,u,.45)-.2;T2(G.V(u,y-.7,0),G.V(u,y-.12,.55),G.V(u,y,.55),G.V(u,y,0),BOIS,lin('#6e2c24'))}})},
 // ------------------------------------------------ 1322 : chalet de bois clair à deux pignons, porche de charpente
 vv_clins(){graine(1322);const M=dec(m(1),.62),O=outils(K,M),{b}=O,B='#c08a50',C='#8a5a34',mi=8.05,D=1.05;
  const y=A+52.3,yt=u=>rive(M,u,D)-.3,a=3.7,z=13.0;b(a,z-a,D-.12,D+.1,y-.16,y+.16,BOIS,B);poteau(O,mi,D,y+.16,yt(mi),B,.2);
  for(const s of[-1,1]){const e=s<0?a+.25:z-.25;tube([M.V(e,y+.2,D),M.V(mi+s*.1,yt(mi)-.25,D)],.13,B,0,4);tube([M.V(mi+s*.1,y+.35,D),M.V(mi+s*1.15,y+1.25,D)],.08,B,0,4);const f=s<0?5.4:11.0;tube([M.V(f,y-1.25,.05),M.V(f-(s<0?.95:-.95),y-.15,D-.05)],.1,B,0,4);b(e-.12,.24,0,D-.1,y-.13,y+.13,BOIS,B);b(e-.12,.24,0,D+.3,y+.18,y+.4,BOIS,B)}
  consoles(M,O,[1.2],D,B,.7);habil(M,5.5,11,A+49.7,A+52.12,0,.5,PV);habil(M,.1,5.45,A+49.9,A+50.75,0,.4,PV);muret(M,[[-1.8,2.6,A+50.8],[2.0,2.7,A+50.7]],A+49.2,.4,PIERRE,'#958c7e');
  const N=dec(m(9),.62),P=outils(K,N);consoles(N,P,[1,N.L*.5,N.L-.6],.5,B,.8);habil(N,.1,N.L-.1,A+48.9,A+51.3,0,.5,PV,[{u:2.6,w:.9,y:A+49.9,h:1}]);cloture(M,O,[[3,3.8],[7,3.8],[12,3.8]].map(([u,k])=>[u,k,sol(M,u,k)]),'#a97a4c',{h:.75,v:[.55]})},
 // ------------------------------------------------ 1291 : chalet de rondins, grande terrasse au sud
 vv_rondins(){graine(1291);const C='#7f4e2b',rd=(M,ho,u0,u1,y1)=>fin(()=>{const g=Math.min(sol(M,.5,.3),sol(M,M.L-.5,.3));for(let y=g+.1;y<y1(M.L/2);y+=.27){let a=u0,z=u1;while(a<z&&y1(a)<y+.1)a+=.1;while(z>a&&y1(z)<y+.1)z-=.1;let S=[[a,z]];for(const h of ho)if(y+.12>h.y&&y-.12<h.y+h.h)S=S.flatMap(([s,t])=>[[s,Math.min(t,h.u-.06)],[Math.max(s,h.u+h.w+.06),t]]).filter(([s,t])=>t-s>.1);for(const[s,t]of S)tube([M.V(s,y,.03),M.V(t,y,.03)],.13,sc(lin(C),.85+.3*rn()),0,6)}});
  const M=m(2),O=outils(K,M),{b}=O,yt=u=>rive(M,Math.min(M.L-.05,Math.max(.05,u)),.05)-.2,ho=[[.7,1.7,33.1,2.5],[4.1,3.5,33.1,2.5],[10.8,.9,33.1,2.4],[2.6,2.2,36.7,2],[5.2,2.4,36.7,2.1],[8,2.2,36.7,2]].map(([u,w,y,h])=>({u,w,y:A+y,h}));rd(M,ho,-.2,M.L+.2,yt);
  const W=m(3),h3=[{u:7.8,w:1.6,y:A+32.8,h:2.2},{u:3.7,w:1.2,y:A+33.6,h:1.2}];rd(W,h3,-.2,W.L+.2,yt3);function yt3(u){return rive(W,Math.min(W.L-.05,Math.max(.05,u)),.05)-.15}const E=m(1);rd(E,[{u:3,w:1.2,y:A+33.4,h:1.2},{u:8,w:1.2,y:A+33.4,h:1.2}],-.2,E.L+.2,u=>Math.min(A+36,rive(E,Math.min(E.L-.05,Math.max(.05,u)),.05)-.15));
  // balcon et terrasse
  const D=1.7;b(1.6,9.6,0,D,A+36.4,A+36.62,BOIS,C);pas(M,1.6,9.6,0,D,A+36.62);for(const u of[1.8,4.9,7.9,11]){tube([M.V(u,A+32.8,D-.1),M.V(u,A+37.7,D-.1)],.11,C,0,7);tube([M.V(u,A+35.5,D-.1),M.V(u+(u<6?.9:-.9),A+36.4,D-.1)],.07,C,0,6)}for(const v of[.35,.7,1.05])tube([M.V(1.7,A+36.62+v,D-.1),M.V(11.1,A+36.62+v,D-.1)],.055,C,0,6);
  fin(()=>{for(let u=1.95;u<11;u+=.3)tube([M.V(u,A+36.65,D-.1),M.V(u,A+37.65,D-.1)],.03,C,0,4)});const y=A+33,k=3.2;b(-.6,M.L+1,0.1,k,y-.2,y,BOIS,'#8a5a38');pas(M,-.6,M.L+1,0,k,y);neige(M,-.5,M.L+.8,D,k-.1,y,.08);for(let i=0;i<=5;i++){const u=-.5+(M.L+.8)*i/5;tube([M.V(u,Math.min(sol(M,u,k),y-.3)-.2,k-.1),M.V(u,y+1,k-.1)],.09,C,0,6)}for(const v of[.4,.95])tube([M.V(-.5,y+v,k-.1),M.V(M.L+.3,y+v,k-.1)],.06,C,0,6);X.choc(M,[[-.6,k],[M.L+.4,k]],y-.5,y+1)},
 // ------------------------------------------------ 2662 : garage à grande porte brune vitrée
 vv_garage(){graine(2662);const M=m(2),O=outils(K,M),{b}=O,y=Math.max(A+56.2,sol(M,3.4,.4)),h=A+59.3-y,B='#4c3226';
  b(.3,M.L-.6,0,.06,A+59.3,A+59.6,BOIS,'#6a4632');const u0=.42,w=5.9;b(u0-.08,w+.16,-.02,.03,y,y+h,BOIS,'#3b271f');for(let i=0;i<7;i++){const u=u0+w*i/7;for(let j=0;j<4;j++){const p=y+.03+j*h/4,q=h/4-.05;if(j>=2)fin(()=>{b(u+.05,w/7-.1,.03,.045,p,p+q,BOIS,B);O.vitre(u+.12,w/7-.24,p+.09,q-.18,.12)});else b(u+.04,w/7-.08,.03,.055,p,p+q,BOIS,O.va(B,.12))}}
  descente(M,.2,y,A+59.7,'#4a342a');murRue(M,[[M.L+.1,-.4,A+59.4],[M.L+2.2,1.6,A+58.3]],{l:CREPI,c:'#b9b4a9',ep:.25});cloture(M,O,[[M.L+.1,-.4,A+59.4],[M.L+2.2,1.6,A+58.3]],'#6a4632',{h:.8})},
 // ------------------------------------------------ 2731 : deux garages sous un pavillon ouvert à toit sombre
 vv_pavillon(){graine(2731);const M=m(2),O=outils(K,M),{b}=O,L=M.L,y=A+59.2,B='#54382b',ho=[{u:1.6,w:2.35,y:A+56.1,h:2.5},{u:5.1,w:2.35,y:A+56.1,h:2.5}];habil(M,.03,L-.03,A+55.6,A+58.95,0,.5,PV,ho);
  b(-.1,L+.2,0,.12,A+58.95,y+.02,BOIS,B);grille(M,[[.05,-4.5],[.05,-.08],[L-.05,-.08],[L-.05,-5]],y,1,'#4a3228',{p:.14});
  // poteaux et liens, toit à une pente qui monte vers l'arrière
  const K0=.55,K1=-6.6,ya=A+61.7,yb=A+63.8,R=k=>ya+(yb-ya)*(K0-k)/(K0-K1);for(const k of[-.25,-5.9])for(const u of[.35,L*.36,L*.68,L-.35])poteau(O,u,k,y-(k<-3?.6:0),R(k)-.16,B,.17);for(const k of[-.25,-5.9])b(-.3,L+.6,k-.09,k+.09,R(k)-.34,R(k)-.14,BOIS,B);
  fin(()=>{for(const u of[.35,L*.36,L*.68,L-.35])for(const s of[-1,1])if(u+s*.8>0&&u+s*.8<L)tube([M.V(u,R(-.25)-1.1,-.25),M.V(u+s*.8,R(-.25)-.3,-.25)],.055,B,0,4);for(let u=-.2;u<L+.3;u+=.9)T2(M.V(u,R(K0)-.2,K0-.05),M.V(u,R(K1)-.2,K1),M.V(u,R(K1)-.02,K1),M.V(u,R(K0)-.02,K0-.05),BOIS,lin(B))});
  Q(M.V(-.5,R(K0),K0),M.V(L+.5,R(K0),K0),M.V(L+.5,R(K1),K1),M.V(-.5,R(K1),K1),ME,lin('#4b3c37'));Q(M.V(L+.5,R(K0)-.05,K0),M.V(-.5,R(K0)-.05,K0),M.V(-.5,R(K1)-.05,K1),M.V(L+.5,R(K1)-.05,K1),BOIS,lin('#6b4836'));b(-.5,L+1,K0-.02,K0+.02,R(K0)-.2,R(K0)+.01,BOIS,B);for(const u of[-.5,L+.5])T2(M.V(u,R(K0)-.2,K0),M.V(u,R(K1)-.2,K1),M.V(u,R(K1)+.01,K1),M.V(u,R(K0)+.01,K0),BOIS,lin(B));
  neigeT();function neigeT(){for(let i=0;i<6;i++){const k0=K0-(K0-K1)*(i+1)/6,k1=K0-(K0-K1)*i/6;neige(M,-.45,L+.9,k0,k1-.02,R(k0)+.02,.08)}}
  // bout ouest : parapet arrondi à pavés de verre
  const P=[];for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;P.push([.1-.9*Math.sin(a),-.1-.9*(1-Math.cos(a))])}P.reverse();const W=chemin(M,[[-.8,-3.4],...P.slice(0,-1),[.1,-.1]]);fin(()=>{const n=Math.floor(W.L/.24);for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=.01+i*.24,q=y+.05+j*.24;T2(W.V(a,q),W.V(a+.22,q),W.V(a+.22,q+.22),W.V(a,q+.22),PT,sc(lin('#8fb0ba'),.8+.4*rn()))}})},
 // ------------------------------------------------ 975 : grand garage enduit, claustras, bandeau de béton
 vv_claustra(){graine(975);const M=dec(m(6),.12),O=outils(K,M),{b}=O,L=M.L;
  bandeau(M,[[-.1,.02],[L+.1,.02]],A+54.62,A+55.42,.16,CIMENT,'#aba596');
  fin(()=>{const cl=(u,w,y,h)=>{b(u,w,0,.012,y,y+h,CIMENT,'#23201d');for(let i=1;i<4;i++)b(u,w,.01,.03,y+h*i/4-.02,y+h*i/4+.02,CIMENT,'#c4b9a4');for(let i=0;i<=5;i++)for(let j=0;j<4;j++)if((i+j)%2||i===0||i===5)b(u+(w-.04)*i/5,.04,.01,.03,y+h*j/4,y+h*(j+1)/4,CIMENT,'#c4b9a4')};for(const u of[1,4.8,9,13.8,16.4,19,21.6])cl(u,1,A+54,.42);for(const u of[6,9.6,13.4,16.3])cl(u,1.15,A+51.2,.5);
   for(let i=0;i<7;i++)b(18.2,1,0,.05,A+51.32+i*.07,A+51.37+i*.07,METAL,'#b9b5aa')});
  // entrée voûtée de béton, porte basculante au fond, coffret
  b(21.35,3.15,-.02,.02,A+49.1,A+51.9,CIMENT,'#3a3631');b(21.55,2.5,.02,.05,A+49.1,A+51.6,BOIS,'#5e4438');b(19.7,1.25,0,.06,A+50.6,A+51.75,METAL,'#dcdad3');b(19.7,1.25,0,.05,A+49.45,A+50.5,METAL,'#7c4a38');descente(M,21.15,A+49.2,A+54.6,'#cfcabd')}
}};
