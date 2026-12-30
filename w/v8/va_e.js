// Valberg, rue Saint-Jean, secteur E : 1636, 2136 et sa plate-forme, garage blanc sous le 1959, 1959, 677, 1642, 1635, 682, garages et mur du 673.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude. Murs libres : tracé en x, z, de gauche à droite vu du dehors.
import{outil}from'./immeuble.js';const{outils,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,SN=5,PT=9,HP=2,A=1700,ZINC='#7f8588',GRIS=['#8d8a84','#a09c94','#79766f','#97928a','#6f6d68'],OCRE=['#9a9282','#aaa190','#857e70','#b0a896','#7c766a'];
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
 const dec=(M,c)=>({...M,at:(u,k=0)=>M.at(u-c,k),V:(u,y,k=0)=>M.V(u-c,y,k),r:(u,...a)=>M.r(u-c,...a),b:(u,...a)=>M.b(u-c,...a),ens:(u,...a)=>M.ens(u-c,...a)});
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const ferme=(O,h,c,o={})=>{const w=h.w/2;for(const s of[0,1])O.volet(h.u+.01+s*w,w-.015,h.y+.01,h.h-.02,o.k??-.05,c,{p:o.p??.12,pent:s?-1:1,bar:o.bar})};
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const gout=(M,u0,u1,y,k,c=ZINC)=>tube([M.V(u0,y,k),M.V(u1,y,k)],.07,c,1,7);
 const planche=(O,h,c,o={})=>{const n=o.v??1,w=h.w/n;for(let i=0;i<n;i++){O.ais(h.u+.01+i*w,w-.02,h.y+.02,h.h-.03,o.k??-.06,c,o.p??.14);for(const f of o.bar??[.15,.8])O.b(h.u+.04+i*w,w-.08,(o.k??-.06),(o.k??-.06)+.025,h.y+h.h*f-.05,h.y+h.h*f+.05,BOIS,O.va(c,.1))}};
 const auvents=(O,us,y,c,D=.55)=>fin(()=>{for(const u of us)O.b(u-.07,.14,-.02,D,y(u)-.32,y(u)-.14,BOIS,O.va(c,.1))}); // bouts de pannes sous l'avant-toit
 const volee=(M,O,u0,u1,y0,y1,k0,k1,c,o={})=>{const n=Math.max(2,Math.round(Math.abs(y1-y0)/.172)),s=(u1-u0)/n;for(let i=0;i<n;i++){const a=u0+s*i,y=y0+(y1-y0)*(i+1)/n,u=Math.min(a,a+s),w=Math.abs(s);O.b(u,w,k0,k1,o.so!=null?Math.min(o.so,y-.3):y-.36,y,o.m??CIMENT,O.va(c,.08));pas(M,u,w,k0,k1,y);neige(M,u+.02,w-.04,k0+.04,k1-.04,y,.04)}};
 const lanterne=(M,u,y,k=.22)=>{tube([M.V(u,y-.35,.02),M.V(u,y-.3,k*.7),M.V(u,y-.12,k)],.014,'#23211f',0,5);M.b(u-.075,.15,k-.075,k+.075,y-.12,y+.12,ME,'#2a2826');M.b(u-.06,.12,k-.08,k+.08,y-.08,y+.08,ME,'#cfc7a8');M.b(u-.09,.18,k-.09,k+.09,y+.12,y+.16,ME,'#23211f')};
 // ------- aides propres à ce fichier
 // repère libre entre deux points du plan, gauche et droite vus du dehors ; MO : x et z du monde
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 const entre=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),M=repere(a,[(b[0]-a[0])/l,(b[1]-a[1])/l]);M.L=l;return M},MO=repere([0,0],[1,0]);
 const sol=(M,u,k)=>K.hAt(...M.at(u,k));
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
 // balustre tourné, planche à jour de sapin, barreau plat, piquet pointu
 const tourne=(V,s,h,k)=>F2(V,[[.03,.17,s],[.06,.3,s],[.025,h*.5,s],[.06,h*.68,s],[.03,h-.07,s]],k),
  sapin=(V,s,h,k,p)=>F2(V,[[p*.46,.16,s],[p*.46,h*.3,s],[p*.2,h*.34,s],[p*.36,h*.52,s],[p*.2,h*.56,s],[p*.42,h*.78,s],[p*.46,h-.07,s]],k),
  plat=(V,s,h,k)=>F2(V,[[.035,.16,s],[.035,h-.07,s]],k),pique=(V,s,h,k)=>F2(V,[[.05,.05,s],[.05,h,s],[.02,h+.09,s]],k),
  plein=(V,s,h,k,p)=>F2(V,[[p*.48,.06,s],[p*.48,h-.07,s]],k);
 const claire=(M,p,y,h,c,o={})=>rampe(M,p,y,h,c,null,{li:o.li??[[h-.12,.1,.05],[h*.58,.1,.04],[h*.2,.1,.04]],pot:o.pot??2,...o});
 // dalle de béton à dessous en biais
 const dalle=(M,u,w,D,y,e,c)=>{const k=lin(c),a=y-e,b=y-.13,V=M.V;Q(V(u,b,D),V(u+w,b,D),V(u+w,y,D),V(u,y,D),CIMENT,k);Q(V(u,y,D),V(u+w,y,D),V(u+w,y,0),V(u,y,0),CIMENT,k);Q(V(u,a,0),V(u+w,a,0),V(u+w,b,D),V(u,b,D),CIMENT,sc(k,.8));Q(V(u,a,0),V(u,b,D),V(u,y,D),V(u,y,0),CIMENT,sc(k,.92));Q(V(u+w,b,D),V(u+w,a,0),V(u+w,y,0),V(u+w,y,D),CIMENT,sc(k,.92));pas(M,u,w,0,D,y);neige(M,u+.05,w-.1,.04,D-.1,y,.05)};
 // pans de bois verticaux sur un mur, jusque sous le toit
 const montants=(M,O,us,y0,c,w=.16)=>{for(const u of us)O.b(u-w/2,w,0,.05,typeof y0==='function'?y0(u):y0,haut(M,.22)(u),BOIS,O.va(c,.12))};
 const store=(O,u,w,y0,y1,k,c)=>{const n=Math.round((y1-y0)/.075);O.b(u,w,k-.05,k-.02,y0,y1,METAL,sc(lin(c),.55));fin(()=>{for(let j=0;j<n;j++)O.b(u+.02,w-.04,k-.03,k,y0+(y1-y0)*j/n+.006,y0+(y1-y0)*(j+1)/n,METAL,O.va(c,.1))})};
 // panneau rond (stationnement interdit) posé sur un mur
 const disque=(M,u,y,k,r=.24)=>fin(()=>{const f=(R,e,c)=>{for(let i=0;i<12;i+=2){const p=j=>M.V(u+Math.cos(j*Math.PI/6)*R,y+Math.sin(j*Math.PI/6)*R,e);Q(M.V(u,y,e),p(i),p(i+1),p(i+2),METAL,lin(c))}};f(r,k,'#b3201f');f(r*.78,k+.006,'#1f4a9a');const a=r*.55,w=.03;Q(M.V(u-a-w,y+a-w,k+.012),M.V(u+a-w,y-a-w,k+.012),M.V(u+a+w,y-a+w,k+.012),M.V(u-a+w,y+a+w,k+.012),METAL,lin('#b3201f'))});
return{
 // ------------------------------------------------ 1636 : long chalet bas, pignon sur la rue sous un avant-toit profond
 ve_porche(){graine(1636);const M=dec(m(0),.62),O=outils(K,M),{b}=O,B='#33211a',C='#5a3222',D=2.4,y=u=>K.yR(...M.at(u,.3));
  b(2.4,11.4,0,2.35,A+22.7,A+23.43,CIMENT,'#6d6b68');pas(M,2.4,11.4,0,2.35,A+23.43);
  // porte sombre et son bâti, boîtes aux lettres, ouverture à panneau clair, plaque de bois sous le faîte, lampe
  b(4.1,.12,0,.06,A+23.4,A+25.62,BOIS,B);b(5.4,.12,0,.06,A+23.4,A+25.62,BOIS,B);b(4.1,1.42,0,.07,A+25.5,A+25.66,BOIS,B);O.ais(4.22,1.18,A+23.45,2.05,.045,'#4a2a1c',.14);b(5.24,.04,.045,.09,A+24.4,A+24.55,METAL,'#8d8a82');
  for(const[u,h]of[[5.85,24.62],[5.85,24.3],[6.28,24.62],[6.28,24.3]])b(u,.38,0,.13,A+h,A+h+.27,METAL,O.va('#5f5a52',.2));
  b(9.7,1.75,0,.03,A+23.8,A+25.15,BOIS,B);b(9.82,.62,.03,.05,A+23.9,A+25.05,BOIS,'#1d1613');b(10.5,.85,.03,.06,A+23.9,A+25.05,BOIS,'#c9b48a');
  roche(K,M,7.5,8.5,.02,.1,A+25.72,A+26.12,BOIS,lin('#7a5434'),.04,.012);lanterne(M,8.0,A+25.4,.2);
  // pannes qui portent l'avant-toit, chevron de rive, bandeau de gouttière gris vert
  for(const u of[.95,4.4,8.0,11.6,15.1])b(u-.1,.2,-.02,D,y(u)-.42,y(u)-.18,BOIS,O.va('#3a261c',.1));
  for(const u of[4.4,11.6])poutre({...M,V:(k,v,e)=>M.V(u+e,v,k)},[[.05,y(u)-1.25],[1.2,y(u)-.5]],.14,-.07,.07,'#3a261c');
  // balustrade à balustres tournés au bord gauche de l'avant-cour
  {const k=2.35,p=[[.35,k-1.6],[.35,k],[2.3,k]],W=chemin(M,p),f=s=>{const q=W.V(s,0);return Math.max(A+22.7,K.hAt(q[0],q[2]))};rampe(M,p,f,1.0,'#4a3226',tourne,{p:.2,cl:'#a79f92'});X.choc(M,p,A+22.3,A+24)}},
 // ------------------------------------------------ 2136 : grand chalet à deux galeries sur sa plate-forme de gros blocs
 ve_galeries(){graine(2136);const W='#5d402d',P='#473023',G='#4f3224';
  {const M=dec(m(3),.9),O=outils(K,M),L=M.L;montants(M,O,[6.0,8.4,11.0,13.7,16.5],A+28.5,P);O.b(6.0,L-5.2,0,.06,A+32.0,A+32.16,BOIS,P);O.b(6.0,L-5.2,0,.06,A+28.5,A+28.68,BOIS,P);auvents(O,[1.4,4.5,8,11.5,15],u=>K.yR(...M.at(u,.3)),P,.6)}
  // pignon aval : deux galeries, poteaux jusqu'au toit, pannes et chevrons apparents
  {const M=dec(m(2),.7),O=outils(K,M),{b}=O,D=1.75,u0=.3,w=11.8,y=u=>K.yR(...M.at(u,1.2));
   for(const f of[29.2,32.0]){O.ais(u0,w,A+f-.06,.06,D,W,.18,D);b(u0,w,D-.12,D+.02,A+f-.3,A+f-.05,BOIS,O.va(P,.1));for(const u of[.5,3.0,5.4,6.6,9.1,11.8])b(u-.08,.16,0,D-.1,A+f-.28,A+f-.06,BOIS,O.va(P,.1));rampe(M,[[u0+.05,.05],[u0+.05,D-.05],[u0+w-.05,D-.05],[u0+w-.05,.05]],()=>A+f,1.0,G,plat,{p:.14,pot:2.4});pas(M,u0,w,0,D,A+f);neige(M,u0+.1,w-.2,.9,D-.15,A+f,.04)}
   for(const u of[.45,5.15,5.95,11.9]){const a=Math.max(A+26,sol(M,u,D-.05)-.2);b(u-.09,.18,D-.16,D+.02,a,y(u)-.3,BOIS,O.va(P,.1))}
   for(const[u,s]of[[.45,1],[5.15,-1],[5.95,1],[11.9,-1]])for(const h of[31.75,y(u)-.35-A])poutre(M,[[u,A+h-.8],[u+s*.75,A+h-.05]],.12,D-.13,D-.01,P);
   for(const u of[.5,3.2,5.55,8.4,11.7])b(u-.09,.18,-.02,2.1,y(u)-.36,y(u)-.16,BOIS,O.va(P,.1));fin(()=>{for(let u=.9;u<12;u+=.62){const v=y(u);b(u-.04,.08,.05,2.15,v-.16,v-.06,BOIS,O.va('#8a5f3c',.15))}})}
  // plate-forme : gros blocs à sec, treillis clair sur le bord
  {const p=[[-1660.35,-1834.9],[-1665.0,-1823.95],[-1664.3,-1823.1],[-1648.2,-1816.45]],mW=murL(MO,p,()=>A+26.05,.95,GRIS,{e:.17,g:.05,j:'#5d594f',ep:.6,plus:1}),C='#a98560',y=()=>A+26.05,V=(s,v)=>mW.V(s,A+26.05+v,-.25);
   rampe(MO,[[-1660.1,-1834.9],[-1664.7,-1824.05],[-1664.15,-1823.35],[-1648.3,-1816.75]],y,1.02,C,null,{pot:2});
   fin(()=>{const L=mW.L;for(let s=.05;s<L-.8;s+=.2)for(const d of[0,1]){const a=s+(d?.8:0),z=s+(d?0:.8),q=.017,k=sc(lin(C),.85+.3*rn()),Z=[V(a-q,.14),V(a+q,.14),V(z+q,.95),V(z-q,.95)];Q(...Z,BOIS,k);Q(Z[1],Z[0],Z[3],Z[2],BOIS,k)}})}
  // vers l'est : mur à sec sous la terrasse au store, mur maçonné, garage crème, escalier rouge
  {const M=entre([-1646.5,-1814.5],[-1636,-1810.2]),O=outils(K,M),{b}=O,T='#6b4a35',R_='#6e3428';
   murL(M,[[0,0],[5.3,0]],()=>A+25.5,.45,GRIS,{e:.09,g:.035,j:'#69645a',plus:1});murL(M,[[5.3,.02],[9.05,.02]],u=>A+li([[0,25.7],[3.7,26.15]],u),.42,OCRE,{e:.05,cou:'#b5ad9c'});
   claire(M,[[.15,-.3],[5.2,-.3]],()=>A+25.55,1.0,T);for(const u of[.35,2.7,5.0])for(const k of[-.45,-3.2])b(u-.07,.14,k-.07,k+.07,Math.min(A+25.4,sol(M,u,k)),A+27.95,BOIS,O.va(T,.1));for(const k of[-.45,-3.2])b(.1,5.2,k-.06,k+.06,A+27.9,A+28.08,BOIS,O.va(T,.1));
   {const a=[M.V(.3,A+28.0,-.4),M.V(5.05,A+27.75,-.4),M.V(5.05,A+28.1,-3.2),M.V(.3,A+27.85,-3.2)];T2(...a,HP,H('#c9b48c'))}
   // garage : porte crème nervurée, dalle débordante
   const g=9.1,z=13.25,s=Math.min(sol(M,g+.5,.6),sol(M,z-.5,.6));b(g,z-g,-.1,.06,s-.4,A+25.95,CREPI,'#ddd2b8');b(g-.1,z-g+.2,-.2,.3,A+25.9,A+26.1,CIMENT,'#c9c1b0');neige(M,g,z-g,-.15,.25,A+26.1,.05);b(9.85,2.4,.06,.075,s,A+25.62,CIMENT,'#b9ae96');b(9.95,2.2,.075,.095,s,A+25.55,METAL,'#d5c8a6');fin(()=>{for(let u=10.05;u<12.1;u+=.16)b(u,.05,.095,.105,s+.03,A+25.52,METAL,'#c4b792')});X.choc(M,[[g,.06],[z,.06]],s,A+26);
   // escalier ouvert de bois et métal le long du garage, vers le mur crème
   {const E=repere(M.at(z+.08,1.15),[-M.o[0],-M.o[1]]),y0=K.hAt(...E.at(0,.5)),n=Math.max(4,Math.round((A+26.05-y0)/.18)),l=3.3/n,h=(A+26.05-y0)/n,N=outils(K,E);for(let i=0;i<n;i++){N.b(i*l,l+.04,.05,1.0,y0+h*(i+1)-.05,y0+h*(i+1),BOIS,N.va('#7a4a36',.12));pas(E,i*l,l,0,1.05,y0+h*(i+1));neige(E,i*l+.02,l-.05,.1,.95,y0+h*(i+1),.03)}for(const k of[.03,1.03]){poutre(E,[[0,y0+.05],[3.3,A+25.95]],.2,k-.03,k+.03,R_);rampe(E,[[0,k],[3.3,k]],q=>y0+(A+26.05-y0)*q/3.3,.95,R_,null,{pot:1.1,li:[[.88,.06,.03],[.45,.05,.02]]})}}}},
 // ------------------------------------------------ garage blanc sous la pelouse du 1959
 ve_blanc(){graine(65);const M=entre([-1684.5,-1838.5],[-1671,-1829]),O=outils(K,M),{b}=O,E='#efede6',L=16.4,u0=-.4,g=u=>A+li([[0,21.45],[4,21.7],[11,21.95],[16,22.3]],u),a=3.8,z=11,yt=A+25.8,yl=A+24.3,k0=-.12;
  const bas=A+21.0,f=(u,w,y0,y1)=>b(u,w,k0,.06,y0,y1,CREPI,E);f(u0,a-u0,bas,yt);f(z,L-z,bas,yt);f(a,z-a,yl,yt);b(u0-.05,L-u0+.1,k0-.1,.13,yt-.02,yt+.1,CIMENT,'#c5c2b8');b(u0,L-u0,.05,.085,A+25.05,A+25.12,CIMENT,'#bdbab0');neige(M,u0,L-u0,k0-.05,.1,yt+.1,.06);X.choc(M,[[u0,.06],[L,.06]],bas,yt);
  // baie : fond sombre, linteau de métal, poteaux, vantail galvanisé à gauche
  const s=g(7.5);b(a,z-a,k0-.02,k0,s-.2,yl,CIMENT,'#15120f');b(a-.1,z-a+.2,.04,.1,yl,yl+.22,METAL,'#8b8d8c');for(const u of[7.3,9.2])b(u,.2,-.1,.02,s-.2,yl,CIMENT,'#8d8a83');b(a,2.0,-.08,.0,s,yl,METAL,'#8f9697');fin(()=>{for(let u=a+.1;u<a+1.95;u+=.18)b(u,.06,0,.014,s+.04,yl-.03,METAL,'#a4aaab')});
  // gargouilles, coffret, bloc de boîtes aux lettres sous son petit toit
  for(const u of[.5,2.2,4.3,6.3,8.4,10.4,13.4,16.0])tube([M.V(u,A+25.0,.03),M.V(u,A+24.97,.24)],.04,'#7c7f80',0,6);{const y=g(2.9);b(2.4,1.0,.06,.1,y+.25,y+1.95,METAL,'#d3d0c6');b(2.46,.88,.1,.108,y+.32,y+1.88,METAL,'#c4c1b7')}
  {const y=g(11.8);b(11.1,1.4,.06,.42,y+.55,y+1.75,METAL,'#d8cfb6');b(11.0,1.6,.0,.6,y+1.8,y+1.88,METAL,'#73777a');for(const u of[11.15,12.35])b(u,.08,.15,.25,y-.1,y+.6,METAL,'#8d8f8c');fin(()=>{for(let i=0;i<5;i++)for(let j=0;j<2;j++)b(11.14+i*.265,.25,.42,.432,y+.6+j*.57,y+1.12+j*.57,METAL,O.va('#cdc3a8',.1))})}},
 // ------------------------------------------------ 1959 : façade blanche à six balcons
 ve_balcons(){graine(1959);const M=dec(m(4),.62),O=outils(K,M),B='#4a2f22',D=1.2;for(const f of[34.0,37.0])for(const[u,w]of[[.75,2.75],[3.75,3.15],[7.15,3.35]]){dalle(M,u,w,D,A+f,.5,'#d9d6cd');rampe(M,[[u+.06,.04],[u+.06,D-.07],[u+w-.06,D-.07],[u+w-.06,.04]],()=>A+f,1.02,B,tourne,{p:.19,pot:3})}
  for(const u of[3.62,7.02])O.b(u-.07,.14,0,D-.1,A+33.5,A+38.2,CREPI,'#dfdcd3');const y=u=>K.yR(...M.at(u,.4));auvents(O,[.4,3.2,6,8.9,11],y,'#5a3a28',.6);for(const u of[.5,10.5])poutre({...M,V:(k,v,e)=>M.V(u+e,v,k)},[[.05,y(u)-1.0],[.6,y(u)-.35]],.13,-.06,.06,'#5a3a28')},
 // ------------------------------------------------ 677 : chalet de bois clair, piliers de pierre grise, grande ferme courbe
 ve_piliers(){graine(677);const W='#7d5639',C='#8a6445',O_='#a9582a',PG=['#84868a','#96989a','#707376','#a3a4a4'],E='#ddd6c8';
  {const M=dec(m(2),.9),O=outils(K,M),{b}=O,y=u=>K.yR(...M.at(u,1.1)),kp=1.05,kb=1.28,f=31.4;
   // angle sous la galerie : deux piliers, volet roulant, retour côté ouest
   const pil=(u,w,k0,k1,y0,y1)=>{b(u,w,k0,k1,y0,y1,CIMENT,'#83878a');fin(()=>{const W1={V:(s,v,e=0)=>M.V(u+s,v,k1+e)};moellons(W1,0,w,()=>y0,()=>y1,.24,PG,{e:.035,g:.02})})};
   pil(.55,.85,.1,kp,A+28.65,A+31.1);pil(3.45,.8,.1,kp,A+28.65,A+31.1);b(1.4,2.05,.1,kp-.2,A+28.65,A+31.1,CREPI,E);store(O,1.42,2.01,A+28.72,A+30.95,kp-.12,O_);
   // bandeau de pierre à couronnement et mur de soutènement en contrebas
   b(-.3,4.9,kp-.1,1.55,A+28.05,A+28.45,CIMENT,'#85878a');b(-.36,5.02,kp-.1,1.62,A+28.45,A+28.62,CIMENT,'#a9aaa8');b(-.3,.5,-.3,1.1,A+27.6,A+28.45,CIMENT,'#85878a');neige(M,-.3,4.9,kp,1.55,A+28.62,.05);fin(()=>moellons({V:(s,v,e=0)=>M.V(-.3+s,v,1.55+e)},0,4.9,()=>A+28.06,()=>A+28.43,.3,PG,{e:.03,g:.025}));
   murL(M,[[-.3,1.5],[4.6,1.5],[13.4,1.5]],s=>A+li([[0,28.05],[4.9,28.05],[5.1,28.35],[13.7,28.55]],s),.55,OCRE,{e:.07,g:.03,j:'#8d867a'});
   // loggia basse : plancher, planches à jours, portes à volets clos
   O.ais(4.25,5.5,A+28.64,.07,kb,W,.18,kb);b(4.25,5.5,kb-.12,kb,A+28.4,A+28.65,BOIS,O.va(W,.1));pas(M,4.25,5.5,0,kb,A+28.71);rampe(M,[[4.3,kb-.06],[9.68,kb-.06],[9.68,.05]],()=>A+28.7,1.0,W,plein,{p:.24,pot:1.85,dep:.08,cl:C});
   fin(()=>{for(const u of[4.75,5.2,6.6,7.05,8.5,8.95]){const h=A+29.25,q=kb-.03;Q(M.V(u-.05,h,q),M.V(u,h-.07,q),M.V(u+.05,h,q),M.V(u,h+.07,q),BOIS,lin('#3a2a1e'))}});
   for(const h of[{u:5.75,w:.85,y:A+28.72,h:2.05},{u:7.2,w:1.5,y:A+28.72,h:2.05}])ferme(O,h,'#9a7650',{k:.05,p:.14});
   b(9.55,.2,kb-.2,kb,A+28.4,A+31.1,BOIS,O.va(C,.1));poutre(M,[[8.55,A+31.05],[8.95,A+30.7],[9.3,A+30.2],[9.55,A+29.75]],.2,kb-.18,kb-.02,C);
   // galerie haute : poutre festonnée, balustres plats
   O.ais(.5,9.75,A+f-.07,.07,kb,W,.18,kb);b(.35,10.2,kb-.16,kb+.04,A+f-.42,A+f-.05,BOIS,O.va(C,.08));for(const u of[.8,4.0,6.7,9.6])b(u-.1,.2,0,kb+.25,A+f-.4,A+f-.08,BOIS,O.va(C,.1));
   fin(()=>{for(let u=.4;u<10.4;u+=.2)Q(M.V(u,A+f-.42,kb+.045),M.V(u+.1,A+f-.5,kb+.045),M.V(u+.2,A+f-.42,kb+.045),M.V(u+.1,A+f-.36,kb+.045),BOIS,O.va(C,.1))});
   rampe(M,[[.6,.05],[.6,kb-.06],[10.1,kb-.06],[10.1,.05]],()=>A+f,1.05,C,plat,{p:.17,pot:1.9,dep:.1,li:[[.98,.08,.08],[.06,.22,.04]]});pas(M,.5,9.75,0,kb,A+f);neige(M,.7,9.3,.7,kb-.15,A+f,.04);
   // ferme courbe sous le grand avant-toit
   const k0=kb-.2,k1=kb,yh=u=>y(u)-.3;poutre(M,[[.75,yh(.75)-.05],[6.2,yh(6.2)-.05]],.26,k0,k1,C);poutre(M,[[6.2,yh(6.2)-.05],[11.6,yh(11.6)-.05]],.26,k0,k1,C);
   poutre(M,[[3.5,A+34.35],[4.8,A+34.6],[6.2,A+34.68],[7.6,A+34.6],[8.9,A+34.35]],.28,k0,k1,C);b(6.08,.24,k0,k1,A+34.6,yh(6.2)-.1,BOIS,O.va(C,.1));poutre(M,[[5.0,A+34.65],[6.05,yh(6.2)-.6]],.16,k0,k1,C);poutre(M,[[7.4,A+34.65],[6.35,yh(6.2)-.6]],.16,k0,k1,C);
   for(const s of[-1,1]){const x=6.2+s*4.0;b(x-.11,.22,k0,k1,A+f-.4,yh(x)-.05,BOIS,O.va(C,.1));poutre(M,[[x,A+32.5],[x-s*.2,A+33.2],[x-s*.65,A+33.9],[x-s*1.4,A+34.4]],.2,k0,k1,C)}
   auvents(O,[.95,3.5,6.2,8.9,11.4],y,C,1.95)}
  {const M=dec(m(3),.62),O=outils(K,M),{b}=O,y=u=>K.yR(...M.at(u,.4));
   // porche : petit toit à deux pans, poteaux et liens courbes
   const ax=5.4,ya=A+33.35,g=1.35,s=.55,pan=(e,a)=>{const yp=ya-s*a,kr=-.9,P=[M.V(ax+e*a,yp,g),M.V(ax+e*a,yp,-.05),M.V(ax,ya,kr),M.V(ax,ya,g)],d=(p,v)=>p.map(q=>[q[0],q[1]+v,q[2]]);T2(...P,ME,H('#6f5148'));T2(...d(P,-.08),HP,H(W));T2(...d(P,.06),SN,[.86,.89,.93]);T2(M.V(ax+e*a,yp-.22,g),M.V(ax,ya-.22,g),M.V(ax,ya+.02,g),M.V(ax+e*a,yp+.02,g),HP,H(C))};pan(-1,1.9);pan(1,4.1);
   const fp=A+29.6,yy=u=>ya-s*Math.abs(u-ax)-.2;b(3.4,3.95,0,1.3,Math.min(sol(M,3.6,1),sol(M,7,1))-.3,fp,CIMENT,'#9a958a');pas(M,3.4,3.95,0,1.3,fp);for(const u of[3.75,7.25]){b(u-.1,.2,g-.35,g-.15,fp,yy(u),BOIS,O.va(C,.1));const q=u<ax?1:-1;poutre(M,[[u,fp+1.7],[u+q*.15,fp+2.1],[u+q*.55,yy(u+q*.55)-.12]],.16,g-.33,g-.17,C)}b(3.75,3.5,g-.34,g-.18,A+31.95,A+32.12,BOIS,O.va(C,.1));
   planche(O,{u:4.55,w:1.05,y:fp+.02,h:2.1},O_,{k:.06,v:1,p:.13});b(6.15,.95,0,.05,fp,fp+2.05,BOIS,O.va('#8a6a48',.1));
   // petite fenêtre à barreaux, volet roulant d'angle, pilier, bandeau de bois, consoles courbes
   b(8.35,.95,0,.03,A+29.98,A+31.05,BOIS,'#7a5434');O.vitre(8.43,.79,A+30.06,.9,.036,.3);fin(()=>{for(let u=8.6;u<9.2;u+=.16)b(u,.02,.05,.07,A+30.05,A+30.98,METAL,'#2f2c2a')});b(10.1,2.45,0,.03,A+28.72,A+31.05,CREPI,E);store(O,10.2,2.25,A+28.75,A+30.95,.08,O_);
   for(const u of[8.7,10.9,12.7])console_(M,u,A+31.5,y(u)-.18,.75,C);auvents(O,[8.7,10.9,12.7],y,C,.75);
   // mur de grosses pierres de la rampe, piquets gris au-dessus
   const p=[[-2.6,1.75],[8.6,1.75]],h=t=>A+li([[0,31.3],[7,30.1],[11.2,29.2]],t);murL(M,p,h,.6,OCRE,{e:.1,g:.035,j:'#857d70',plus:.9});rampe(M,[[-2.6,1.45],[5.2,1.45]],h,1.05,'#8f8b84',pique,{p:.17,li:[[.85,.08,.05],[.25,.08,.05]]})}
  // talus vers l'ouest : muret à couronnement, second muret, clôture de rondins
  {const M=entre([-1636,-1810.2],[-1626,-1806.5]);murL(M,[[1,.9],[9.6,.9]],s=>A+li([[0,24.2],[4,25.25],[8.6,26.3]],s),.4,OCRE,{e:.05,cou:'#b9b3a4'});murL(M,[[3,-1.5],[7.2,-1.5]],s=>Math.max(...[-1.5].map(k=>sol(M,3+s,k)))+.55,.36,OCRE,{e:.05});claire(M,[[.5,-2.3],[9.4,-2.3]],s=>sol(M,.5+s,-2.3),.95,'#6e5138',{li:[[.8,.12,.06],[.4,.12,.06]],pot:2})}},
 // ------------------------------------------------ 1642 : garage sous terrasse, porte brune, garde-corps de bois
 ve_garage(){graine(1642);const M=dec(m(2),.15),O=outils(K,M),{b}=O,E='#cdc1a6',s=Math.min(sol(M,.5,.6),sol(M,2.6,.6)),B='#4a3426';
  b(-1.0,1.35,-.3,.16,s-.4,A+27.3,CREPI,'#a89f8c');b(2.62,1.9,-.3,.16,s-.4,A+27.3,CREPI,E);b(-.05,2.95,-.05,.2,A+27.0,A+27.32,CIMENT,'#d2c8b2');b(.35,2.27,0,.02,s-.2,A+27.0,BOIS,'#1c1512');for(const u of[.37,1.49])O.ais(u,1.1,s+.03,A+26.97-s,.05,B,.15);b(1.45,.05,.05,.08,s+.03,A+26.98,BOIS,'#35241a');
  fin(()=>{const W1={V:(q,v,e=0)=>M.V(2.64+q,v,.16+e)};for(let j=0;j<3;j++)for(let i=0;i<4;i++){const y0=s+j*.29,u=i*.47-(j%2)*.2;if(u+.45>0)pierre(W1,[[Math.max(0,u),y0],[Math.min(1.86,u+.45),y0],[Math.min(1.86,u+.45),y0+.27],[Math.max(0,u),y0+.27]],.05,sc(lin('#c2b08a'),.85+.25*rn()))}});
  b(-1.05,5.0,-4.0,.22,A+27.33,A+27.6,CIMENT,'#e0ddd4');neige(M,-1,4.9,-3.9,.15,A+27.6,.06);pas(M,-1.05,5.0,-4,.2,A+27.6);rampe(M,[[-1,-3.6],[-1,.12],[3.9,.12],[3.9,-3.6]],()=>A+27.62,1.0,'#5a4030',plat,{p:.16,pot:1.25});X.choc(M,[[-1,.12],[3.9,.12]],A+25,A+28.6);
  murL(M,[[-4.2,.1],[-1.0,.1]],q=>A+li([[0,26.6],[3.2,27.2]],q),.42,OCRE,{e:.06,g:.03});
  // mur et portillon à droite du garage : wa_portillon (va_wa.js)
  },
 // ------------------------------------------------ 1635 : balcon de béton à planches découpées, grand mur de rue et son escalier
 ve_sapins(){graine(1635);const G='#7d7265',BE='#c4bba8';
  {const M=dec(m(4),.62),O=outils(K,M),{b}=O,D=1.75,f=A+34.2,u=-.15,w=9.1;dalle(M,u,w,D,f,.42,BE);rampe(M,[[u+.07,.05],[u+.07,D-.08],[u+w-.07,D-.08],[u+w-.07,.05]],()=>f,1.05,G,sapin,{p:.17,pot:1.6});
   for(const x of[.6,4.4,8.4]){const k=lin(BE),a=x-.13,z=x+.13,P=[[.02,f-1.35],[.02,f-.4],[D-.15,f-.17]],v=(e,i)=>M.V(e,P[i][1],P[i][0]);Q(v(a,0),v(a,2),v(a,1),v(a,1),CIMENT,k);Q(v(z,2),v(z,0),v(z,1),v(z,1),CIMENT,k);Q(v(a,0),v(z,0),v(z,2),v(a,2),CIMENT,sc(k,.8))}
   // volets fermés usés du pignon, à cheval sur les deux pans de mur ; pilier de pierre au bas du mur
   ferme(O,{u:6.65,w:1.4,y:A+36.35,h:1.25},'#6f6355',{k:.12,p:.14});b(6.55,1.6,0,.09,A+36.25,A+37.68,BOIS,'#5f5548');
   {const y0=sol(M,1,.5)-.2;roche(K,M,.65,1.35,.02,.5,y0,f-.42,PIERRE,lin('#8f887a'),.05,.03)}auvents(O,[.5,4,8.6],q=>K.yR(...M.at(q,.3)),'#6a4634',.7)}
  {const M=entre([-1590.5,-1795.3],[-1570.5,-1792.6]),O=outils(K,M),{b}=O,L=M.L,yt=s=>A+li([[0,26.0],[.42,26.03],[3.7,27.9],[L-1.5,28.15]],s);
   murL(M,[[.42,0],[L,0]],s=>yt(s+.42),.34,['#746c61','#82796c','#655f56','#8b8274','#5c564e'],{e:.05,g:.025,j:'#7d766a',plus:1});murL(M,[[7,-1.6],[16.5,-1.6]],()=>A+30.3,.55,OCRE,{e:.06,g:.035});
   // escalier derrière le mur, garde-corps à sapins jusqu'au bout
   volee(M,O,.65,3.9,A+25.62,A+28.1,-1.5,-.45,'#a39b8d');b(3.9,L-4,-1.6,-.4,A+27.6,A+28.1,CIMENT,'#8f897c');pas(M,3.9,L-4,-1.6,-.4,A+28.1);
   rampe(M,[[.5,-.25],[3.75,-.25]],s=>A+26.12+1.98*s/3.25,1.0,G,sapin,{p:.18,pot:1.7});rampe(M,[[3.75,-.25],[L-.1,-.25]],()=>A+28.15,1.0,G,sapin,{p:.18,pot:1.9});
   for(const u of[7.7,12.2,17.0])disque(M,u,A+26.95,.1);b(13.15,.4,.02,.1,A+26.1,A+27.05,METAL,'#e2e0d8');b(14.05,.6,.03,.075,A+26.4,A+27.15,CIMENT,'#1d1a17');b(13.98,.74,.02,.12,A+26.3,A+26.4,CIMENT,'#b0a898');b(13.98,.74,.02,.11,A+27.15,A+27.24,CIMENT,'#b0a898')}},
 // ------------------------------------------------ 682 : chalet de planches brun miel au bord de son esplanade
 ve_rustique(){graine(682);const W='#77502f',P='#553722';
  {const M=dec(m(2),.62),O=outils(K,M),{b}=O,y=u=>K.yR(...M.at(u,.4));montants(M,O,[.9,2.4,3.9,5.35],A+27.1,P,.17);planche(O,{u:5.5,w:.95,y:A+26.6,h:2.2},'#a8823f',{k:.06,p:.14});b(5.4,.1,0,.07,A+26.55,A+28.85,BOIS,P);b(6.45,.1,0,.07,A+26.55,A+28.85,BOIS,P);b(5.4,1.15,0,.08,A+28.8,A+28.93,BOIS,P);lanterne(M,5.0,A+29.55,.2);auvents(O,[.9,3.4,6.2],y,P,.65)}
  {const M=dec(m(0),-.62),O=outils(K,M),{b}=O,y=u=>K.yR(...M.at(u,.4)),F={u:.9,w:.85,y:A+27.75,h:1.3};montants(M,O,[.35,2.12,3.7],A+27.1,P,.17);b(.82,1.01,0,.03,F.y-.08,F.y+F.h+.08,BOIS,P);ferme(O,F,'#7d4c26',{k:.07,p:.14});planche(O,{u:2.35,w:.85,y:A+26.6,h:2.05},'#a8823f',{k:.06,p:.14});lanterne(M,2.25,A+29.4,.2);auvents(O,[1.6,4.3],y,P,.65);
   // coin abrité à droite : poteau et lien sous l'avant-toit
   const g=sol(M,5.0,.6);b(4.95,.16,.5,.66,g-.1,y(5)-.2,BOIS,O.va(P,.1));poutre(M,[[5.0,y(5)-.95],[4.4,y(4.4)-.35]],.13,.52,.64,P)}},
 // ------------------------------------------------ 673 : mur arrondi de la terrasse, garages au bord de la route
 ve_miel(){} // murs, garages et escalier du 673 : wa_garages (va_wa.js)
}};
