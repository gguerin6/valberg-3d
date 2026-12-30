// Valberg, petites rues (Guillaumes, Rouya, Huerris) : chalets, caserne, « Le Lagopède », locaux de service. Relevés sur photos Panoramax 2026.
export const R={vq_lago:[0,0,430,92],vq_sp:[440,0,220,152],vq_eau:[670,0,120,152]},H=156;
export const dessine=(g,Y)=>{g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';const t=(s,x,y,f,c,w)=>{g.font=f;g.fillStyle=c;g.fillText(s,x,Y+y,w)},A='Arial,sans-serif';g.fillStyle='#eceae4';g.fillRect(0,Y,430,92);t('Le Lagopède',215,48,'italic 400 50px "Segoe Script","Brush Script MT",cursive','#5b5a58',330);g.fillStyle='#b3261e';g.fillRect(440,Y,220,152);g.fillStyle='#f3efe8';g.fillRect(446,Y+48,208,98);t('SAPEURS-POMPIERS',550,16,'700 19px '+A,'#fff',200);t('18 | 112',550,36,'700 17px '+A,'#fff',190);t("CENTRE D'INCENDIE",550,68,'700 17px '+A,'#8d1d18',196);t('ET DE SECOURS',550,92,'700 17px '+A,'#8d1d18',196);t('PEONE VALBERG',550,122,'700 20px '+A,'#22324a',196);g.fillStyle='#a89a93';g.fillRect(670,Y,120,152);g.fillStyle='rgba(70,60,56,.35)';for(let i=0;i<11;i++)g.fillRect(684,Y+22+i*10,60+((i*37)%32),2)};
import{outil}from'./immeuble.js';const{outils,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
const ME=4,SN=5,PT=9,HP=2,A=1700,ZINC='#7f8588',GRIS=['#8d8a84','#a09c94','#79766f','#97928a','#6f6d68'],OCRE=['#9a9282','#aaa190','#857e70','#b0a896','#7c766a'];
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
 // ------- aides propres à ce fichier
 const toitA=(M,k=.3,e=.2)=>u=>K.yR(...M.at(Math.min(Math.max(u,.05),M.L-.05),k))-e;
 const ligne=(y)=>()=>y,WM=M=>({V:(s,y,e=0)=>M.V(s,y,e)});
 const barres=(M,p,y,h,c,o={})=>{const W=chemin(M,p),r=o.r??.022,P=o.pas??.13,k=lin(c),S=[0],f=typeof y==='function'?y:()=>y;for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const v=(s,q)=>{const t=Math.min(W.L-1e-3,Math.max(1e-3,s));return W.V(t,f(t)+q)};
  for(const q of[h,.1])for(let i=1;i<S.length;i++)tube([v(S[i-1]+1e-3,q),v(S[i]-1e-3,q)],r,c,0,4);for(const s of S)tube([v(s,-.05),v(s,h)],r,c,0,4);
  fin(()=>{for(let i=1;i<S.length;i++){const n=Math.max(1,Math.round((S[i]-S[i-1])/P));for(let j=1;j<n;j++){const s=S[i-1]+(S[i]-S[i-1])*j/n;T2(v(s-.009,.1),v(s+.009,.1),v(s+.009,h),v(s-.009,h),METAL,k)}}})};
 // volets ouverts, plaqués de part et d'autre
 const ouverts=(O,u,w,y,h,c,g=1,d=1,o={})=>{if(g)O.volet(u-w*g-.03,w*g,y,h,.035,c,o);if(d)O.volet(u+o.W+.03,w*d,y,h,.035,c,o)};
 // plaque creuse d'aspect vitré
 const verre=(M,u,w,y,h,k,sd=.5)=>K.K0.quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,y+h,k),M.V(u+w,y+h,k),8,[Math.min(1,w/8),Math.min(1,h/4),sd],[[0,0],[w,0],[w,h],[0,h]]);
 const pan=(M,p,l,c,e=.12)=>{const k=lin(c),n=p.length;for(let i=1;i<n;i++){const[a,A0,A1]=p[i-1],[b,B0,B1]=p[i];Q(M.V(a,A0,0),M.V(b,B0,0),M.V(b,B1,0),M.V(a,A1,0),l,k);Q(M.V(b,B0,-e),M.V(a,A0,-e),M.V(a,A1,-e),M.V(b,B1,-e),l,k);Q(M.V(a,A1,0),M.V(b,B1,0),M.V(b,B1,-e),M.V(a,A1,-e),l,sc(k,1.05))}
  {const[a,b,c2]=p[0],[d,e2,f]=p[n-1];Q(M.V(a,b,-e),M.V(a,b,0),M.V(a,c2,0),M.V(a,c2,-e),l,k);Q(M.V(d,e2,0),M.V(d,e2,-e),M.V(d,f,-e),M.V(d,f,0),l,k)}};
 const dk=(M,d)=>({...M,at:(u,k=0)=>M.at(u,k+d),V:(u,y,k=0)=>M.V(u,y,k+d),b:(u,w,k0,k1,...a)=>M.b(u,w,k0+d,k1+d,...a)});
return{
 // ------------------------------------------------ 1668 : route de Guillaumes, enduit crème, balcon tourné, porche d'escalier
 vq_escalier(){graine(1668);const M=m(3),O=outils(K,M),L=M.L,g=1667.19,B='#523a2e',E='#d9c9a4';
  moellons(WM(M),0,6.7,ligne(g-.25),u=>g+1.1,.36,OCRE,{e:.055});
  dalle(M,-.1,5.9,.9,g+3.3,.24,'#cfc3a6');rampe(M,[[-.06,.05],[-.06,.85],[5.76,.85],[5.76,.05]],ligne(g+3.3),1,B,tourne,{p:.17});
  fin(()=>{ouverts(O,2.1,.46,g+1.2,.9,B,1,0,{W:.48});ouverts(O,4.15,.5,g+1.2,.9,B,1,0,{W:.6});ouverts(O,1.45,.5,g+3.35,1.9,B,1,1,{W:.95});ouverts(O,3.65,.5,g+4.1,1.2,B,1,1,{W:1});
   O.b(.85,2.15,0,.09,g+5.29,g+5.45,BOIS,O.va(B,.1));O.b(3.05,2.2,0,.09,g+5.33,g+5.49,BOIS,O.va(B,.1))});
  O.b(0,6.75,0,.07,g+5.78,g+5.92,BOIS,O.va(B,.1));
  for(const u of[.25,1.75,4.35,6.35]){const t=toitA(M,.8,.3)(u);console_(M,u,t-1.35,t,.85,B,.12)}
  // porche : volée droite qui monte vers l'aile, palier, porte du haut sous son linteau
  const S=dk(M,0),y0=g+.12,y1=g+1.95,yp=g+2.55;volee(M,O,7.55,9.35,y0,y1,-1.0,-.12,'#b7ad98',{so:g-.2});
  O.b(6.8,1.15,-1.48,-.15,yp-.18,yp,CIMENT,'#c9bfa6');pas(M,6.8,1.15,-1.48,-.15,yp);O.b(6.82,1.13,-.24,-.1,yp-.2,yp+.95,CREPI,lin(E));
  pan(M,[[7.5,g+.75,g+1.2],[7.8,g+.4,g+1.5],[8.3,g+.6,g+1.95],[8.9,g+1.0,g+2.45],[9.4,g+1.3,g+2.75]],CREPI,E,.14);
  moellons({V:(s,y,e=0)=>M.V(s,y,e+.02)},7.75,10.2,ligne(g-.2),u=>u<8.1?g+.45:u<8.6?g+.75:u<9.15?g+1.05:g+1.35,.3,OCRE,{e:.05});
  O.ais(6.86,.6,g+.1,2.05,-1.4,'#33261f');O.ais(7.75,.85,yp,1.95,-1.42,'#4a3a30',.14);O.b(7.6,1.15,-1.45,-1.33,yp+1.97,yp+2.14,BOIS,O.va(B));
  for(let i=0;i<9;i++)O.b(10.62+i*.252,.24,0,.03,g+.12,g+1.98,BOIS,O.va('#5f564c',.3));O.b(10.5,2.55,0,.05,g+1.98,g+2.1,BOIS,'#4a3d32');
  descente(M,6.62,g+.2,g+5.6,'#8d8778');
  // sud : linteaux, volets clos déjà posés, garde-corps de bois sur le muret
  {const N=m(4),P=outils(K,N),h=1666.71;for(const[u,w,y]of[[2.2,1.2,5.97],[5.9,1.15,5.97],[2.3,1.55,2.92]])P.b(u,w,0,.07,h+y,h+y+.14,BOIS,P.va(B,.1));
   for(const u of[.1,7.45])moellons(WM(N),u,Math.min(N.L-.02,u+.5),ligne(h-.1),ligne(h+3.3),.3,OCRE,{e:.05});}
 },
 // ------------------------------------------------ 1671 : chalet gris blanc à sapins découpés
 vq_blanc(){graine(1671);const M=m(3),O=outils(K,M),L=M.L,g=1667.05,C='#cfcec6',D='#bdbcb3';
  const bal=(u,w,y,k=.95)=>{O.b(u,w,0,k,y-.14,y,BOIS,O.va(C,.06));pas(M,u,w,0,k,y);neige(M,u+.05,w-.1,.05,k-.08,y,.05);for(const x of[u+.25,u+w-.25])console_(M,x,y-.95,y-.14,k-.12,C,.13)};
  bal(.35,2.35,g+4.2);bal(6.2,3.25,g+4.15);
  fin(()=>{for(const u of[3.05,4.5,5.35,6.05])O.b(u,.1,0,.04,g+5.05,g+5.9,BOIS,O.va(C,.08))});
  for(const u of[.02,3.0,4.42,6.12,L-.16])O.b(u,.14,0,.09,g+.15,toitA(M,-.05,.25)(u),BOIS,O.va(C,.08));
  for(const u of[.35,1.9,3.45,5.03,6.6,8.15,L-.35]){const t=toitA(M,.4,.24)(u);console_(M,u,t-.85,t,.62,C,.14)}
  // treillage du pignon
  fin(()=>{const t=toitA(M,-.05,.45),b=g+7.3,k=lin(D);for(let s=-4;s<=4.01;s+=.26)for(const d of[-1,1]){let q=[];for(let v=0;v<=2.6;v+=.1){const u=5.03+s+d*v,y=b+v;if(u>1.2&&u<L-1.2&&y<t(u))q.push([u,y])}if(q.length>2){const[a,e]=[q[0],q[q.length-1]];Q(M.V(a[0]-.025,a[1],.03),M.V(a[0]+.025,a[1],.03),M.V(e[0]+.025,e[1],.03),M.V(e[0]-.025,e[1],.03),BOIS,k)}}O.b(1.1,L-2.2,0,.06,b-.12,b,BOIS,O.va(C,.08))});
  // aile basse : porte et garage de planches, poteau, bois empilé
  {const N=m(1),P=outils(K,N),h=1665.84;fin(()=>{P.volet(.92,.82,h+1.8,2,.07,'#c6c3b6',{p:.12});P.volet(1.76,.82,h+1.8,2,.07,'#c6c3b6',{p:.12});});
   for(const u of[.05,2.95,N.L-.2])P.b(u,.15,0,.09,h+1.3,toitA(N,-.05,.25)(u),BOIS,P.va(C,.08));descente(N,N.L-.32,h+.2,toitA(N,.1,.3)(N.L-.3),'#4a4a4c');
   for(const u of[1.5,3.4,5.4,7.5,9.6]){const t=toitA(N,.35,.22)(u);console_(N,u,t-.6,t,.55,C,.12)}}
  {const x=-.05,k=.75,y=sol(M,L+.6,k);O.b(L-.1,1.5,.25,1.05,y-.3,y+.75,CIMENT,'#a5a29a');fin(()=>{for(let j=0;j<4;j++)for(let i=0;i<8;i++){const q=M.V(L+.02+i*.18+(j%2)*.05,y+.84+j*.16,1.0),r=M.V(L+.02+i*.18+(j%2)*.05,y+.84+j*.16,.35);tube([r,q],.082,O.va('#6d655b',.35),0,6)}})}
 },
 // ------------------------------------------------ 2219 : abri de planches, poteaux et chevrons, banc blanc
 vq_abri(){graine(2219);const M=m(2),O=outils(K,M),g=1670.44,B='#5a4636';for(const u of[.08,2.55,M.L-.1])O.b(u-.08,.16,-.12,.04,g-.1,toitA(M,-.05,.3)(u),BOIS,O.va(B,.1));O.b(0,M.L,-.1,.06,toitA(M,-.05,.36)(1),toitA(M,-.05,.16)(1),BOIS,O.va(B,.1));
  {const N=m(3),P=outils(K,N);for(const u of[.05,3.6,N.L-.15])P.b(u,.12,0,.05,g-.1,toitA(N,-.05,.2)(u),BOIS,P.va('#4e3626',.1))}
  // banc à lattes devant l'abri
  fin(()=>{const u=2.7,k=1.3,y=sol(M,u+1,k);for(let i=0;i<4;i++)O.b(u,2.2,k-.42+i*.11,k-.33+i*.11,y+.42,y+.46,BOIS,O.va('#e6e4dc',.06));for(let i=0;i<3;i++)O.b(u,2.2,k-.5,k-.47,y+.55+i*.12,y+.64+i*.12,BOIS,O.va('#e6e4dc',.06));for(const x of[.2,1.95])O.b(u+x,.07,k-.5,k,y-.05,y+.43,BOIS,'#dddbd3')})},
 // ------------------------------------------------ 953 : « Le Lagopède »
 vq_lagopede(){graine(953);const N='#26262a',M=m(2),O=outils(K,M),g=1699.16,L=M.L;
  // cadres noirs en saillie des fenêtres, enseigne, entrée vitrée en creux
  const cad=(P,u,w,y,h,n)=>fin(()=>{const e=.06;P.b(u-e,w+2*e,0,.07,y-e,y,METAL,N);P.b(u-e,w+2*e,0,.07,y+h,y+h+e,METAL,N);P.b(u-e,e,0,.07,y,y+h,METAL,N);P.b(u+w,e,0,.07,y,y+h,METAL,N);for(let i=1;i<n;i++)P.b(u+w*i/n-.03,.06,-.09,.0,y,y+h,METAL,N)});
  for(const[u,w]of[[2.7,1.9],[5.5,1.9],[8.2,2],[11,1],[13,2]])cad(O,u,w,g+7.3,1.75,w>1?2:1);for(const[u,w]of[[8.1,2],[10.7,1],[12.8,2]])cad(O,u,w,g+4.2,1.75,w>1?2:1);
  O.b(12,2.85,.02,.07,g+2.42,g+3.03,METAL,'#e8e6e0');M.ens(12.02,2.81,g+2.43,g+3.02,.078,['vq_lago']);
  O.b(12.25,2.4,-1.5,-1.44,g+.05,g+2.2,METAL,N);for(let i=0;i<3;i++)verre(M,12.33+i*.78,.7,g+.15,1.95,-1.42,.6);
  O.b(0,L,0,.05,g+2.44,g+2.52,METAL,'#2e3032');
  // est : consoles noires en croix sous le grand débord
  {const E=m(1),P=outils(K,E),h=1698.94,D=1.65;for(const[y,H_]of[[6.8,2.05],[3.9,2.05],[.9,1.6]])cad(P,8.15,1.65,h+y,H_,2);cad(P,1.8,1.5,h+.65,1.75,2);fin(()=>{for(const y of[6.8,3.9])for(let i=0;i<8;i++)P.b(8.1,1.75,.08,.11,h+y+.08+i*.12,h+y+.13+i*.12,METAL,N)});
   for(let i=0;i<7;i++){const u=.9+i*2.66;if(u>E.L)break;const t=toitA(E,.8,.3)(u),r=.035,b=t-2.3,a=(k0,q0,k1,q1)=>tube([E.V(u,q0,k0),E.V(u,q1,k1)],r,N,0,5);a(.05,b,.05,t);a(.05,t,D,t);a(.05,b,D,t);a(.55,b+.75,.55,t);a(1.1,b+1.5,1.1,t);a(.05,b+.75,.55,t);a(.05,t,.55,b+.75);a(.55,t,1.1,b+1.5);a(.55,b+.75,1.1,t)}
   P.b(0,E.L,0,.05,h+2.66,h+2.74,METAL,'#2e3032')}
 },
 // ------------------------------------------------ 988 : trois portes sectionnelles, travée ouverte
 vq_garages(){graine(988);const M=m(1),O=outils(K,M),g=1707.04,B='#e9e7e1';
  for(const[u,w]of[[3.88,3.08],[7.43,3.25],[11.23,3.17]]){fin(()=>{for(let i=0;i<6;i++)O.b(u+.04,w-.08,-.02,.02,g+.08+i*.62,g+.67+i*.62,METAL,O.va(B,.04));for(let i=0;i<3;i++){const c=u+w*(i+.5)/3,p=[];for(let a=0;a<8;a++){const t=a/8*Math.PI*2;p.push(M.V(c+.3*Math.cos(t),g+2.84+.13*Math.sin(t),.026))}for(let a=1;a<7;a+=2)Q(p[0],p[a],p[a+1],p[Math.min(7,a+2)],METAL,lin('#1d2226'))}});
   O.b(u-.07,.07,0,.04,g+.02,g+3.86,METAL,'#d8cdbf');O.b(u+w,.07,0,.04,g+.02,g+3.86,METAL,'#d8cdbf')}
  gout(M,-.2,M.L+.2,toitA(M,.55,.08)(3),.62,'#8b7f74');for(const u of[3.55,M.L-.12])descente(M,u,g+.1,toitA(M,.1,.3)(u),'#8b7f74');
  fin(()=>{for(const u of[3.0,11.0]){O.b(u,.26,.04,.22,g+4.45,g+4.63,METAL,'#33363a');O.b(u+.1,.06,0,.06,g+4.5,g+4.7,METAL,'#33363a')}})},
 // ------------------------------------------------ 990 : remise adossée, poteau d'angle et poutre
 vq_remise(){graine(990);const M=m(0),O=outils(K,M),t=toitA(M,1.1,.28),g=1707.15,B='#5a4030';for(const u of[.15,M.L/2,M.L-.15])O.b(u-.08,.16,.98,1.14,sol(M,u,1.05)-.1,t(u),BOIS,O.va(B,.1));O.b(0,M.L,.97,1.15,t(1)-.18,t(1),BOIS,O.va(B,.08))},
 // ------------------------------------------------ 1223 : logis de la caserne, panneau, porche de tuiles sur poteaux
 vq_caserne(){graine(1223);const B='#5b3826',g=1706.95;
  {const M=m(5),O=outils(K,M);O.b(.3,1.3,0,.04,g+2.78,g+4.22,METAL,'#e8e4dc');M.ens(.32,1.26,g+2.8,g+4.2,.05,['vq_sp']);O.b(.35+2.95-.5,.5,0,.03,g+2.5,g+2.95,METAL,'#9aa0a3')}
  {const M=m(7),O=outils(K,M);fin(()=>{const y=toitA(M,.2,-.6)(4.5);tube([M.V(4.55,g+6.3,.12),M.V(4.55,y,.12)],.025,'#8d9294',0,5);for(const[v,s]of[[.35,.36],[.95,.3]]){const c=[4.55,g+6.4+v,.3],p=[];for(let a=0;a<8;a++){const t=a/8*Math.PI*2;p.push(M.V(c[0]+s*Math.cos(t),c[1]+s*Math.sin(t),c[2]+.05*Math.sin(t)))}for(let a=1;a<7;a+=2)T2(p[0],p[a],p[a+1],p[Math.min(7,a+2)],METAL,lin('#c8cbca'))}})}
  for(const i of[8,7,5,3]){const M=m(i),O=outils(K,M);for(const u of i===8?[.2,3.2,6.2,9.2,12.2]:[.2,M.L-.2]){const t=toitA(M,.3,.12)(u);O.b(u-.06,.12,-.02,.5,t-.16,t,BOIS,O.va(B,.1))}}
  // porche entre logis et garages : x -1111,6 à -1108,9, z -1530,7 à -1523,9
  {const X0=-1111.62,X1=-1108.85,Z0=-1530.75,Z1=-1523.95,yA=1710.75,yB=1709.95,k=lin('#a5593c'),V=(x,y,z)=>[x,y,z],n=10,s=lin('#6a4630');
   for(let j=0;j<n;j++){const a=Z0+(Z1-Z0)*j/n,b=Z0+(Z1-Z0)*(j+1)/n,q=sc(k,.9+.2*rn());Q(V(X0,yA,b),V(X1,yB,b),V(X1,yB,a),V(X0,yA,a),PT,q);Q(V(X0,yA-.1,a),V(X1,yB-.1,a),V(X1,yB-.1,b),V(X0,yA-.1,b),BOIS,s)}
   quad(V(X0,yA+.05,Z1),V(X1,yB+.05,Z1),V(X1,yB+.05,Z0),V(X0,yA+.05,Z0),SN,[.86,.89,.93]);
   fin(()=>{for(let j=0;j<=26;j++){const z=Z0+(Z1-Z0)*j/26;tube([V(X0,yA+.02,z),V(X1,yB+.02,z)],.05,sc(k,.85+.25*rn()),0,5)}});
   MO.b(X1-.06,.06,Z0,Z1,yB-.18,yB+.02,2,B);for(const z of[Z0,Z1]){const e=z===Z0?-.04:0;Q(...(z===Z0?[V(X1,yB-.2,z),V(X0,yA-.2,z),V(X0,yA+.03,z),V(X1,yB+.03,z)]:[V(X0,yA-.2,z),V(X1,yB-.2,z),V(X1,yB+.03,z),V(X0,yA+.03,z)]),BOIS,lin(B))}
   MO.b(X1-.42,.16,Z0+.1,Z1-.1,yB-.26,yB-.08,2,B);for(const z of[Z0+.2,Z0+3.4,Z1-.3])MO.b(X1-.42,.15,z-.07,z+.08,K.hAt(X1-.35,z)-.1,yB-.2,2,B)}
  // clôture sur la route : muret crème, poteaux et grillage verts, portail coulissant ouvert (tracé lu sur la photo aérienne)
  {const V2='#2f6b4a',MC='#cbc6ba',sol2=(M,u)=>K.hAt(...M.at(u,0));
   const bout=(a,b,h,g=1)=>{const M=entre(a,b),n=Math.max(1,Math.round(M.L/2.4)),y=u=>sol2(M,u)+h;
    for(let i=0;i<n;i++){const u=M.L*i/n,v=M.L*(i+1)/n,O=outils(K,M),t=(y(u)+y(v))/2;M.b(u,v-u+.01,-.1,.1,Math.min(sol2(M,u),sol2(M,v))-.4,t,9,O.va(MC,.05));neige(M,u,v-u,-.1,.1,t,.06);
     if(g){tube([M.V(u+.03,t-.1),M.V(u+.03,t+1.5)],.03,V2,0,6);fin(()=>{for(const q of[.06,.75,1.44])tube([M.V(u,t+q),M.V(v,t+q)],.006,V2,0,3);for(let w=u-1.4;w<v;w+=.2)for(const s of[0,1]){const x0=Math.max(u,w),x1=Math.min(v,w+1.4);if(x1-x0<.05)continue;const f=x=>s?t+1.45-(x-w):t+.05+(x-w);tube([M.V(x0,f(x0)),M.V(x1,f(x1))],.0035,V2,0,3)}})}}
    X.choc(M,[[0,0],[M.L,0]],sol2(M,0)-.3,Math.max(y(0),y(M.L))+1.4)};
   bout([-1098.3,-1565.7],[-1098.7,-1556.7],.55);bout([-1098.7,-1556.7],[-1100.3,-1542],.55);
   bout([-1102.7,-1531.2],[-1104,-1514],.3);bout([-1104,-1514],[-1107.1,-1509.4],.45);bout([-1107.1,-1509.4],[-1111.7,-1509.5],.45);bout([-1111.7,-1509.5],[-1114,-1504.3],.45);
   {const M=entre([-1101.6,-1536.9],[-1103,-1531.4]),y=sol2(M,M.L/2)+.12;for(const u of[0,M.L])tube([M.V(u,y-.3),M.V(u,y+1.65)],.05,V2,0,6);for(const h of[.05,1.5])tube([M.V(0,y+h),M.V(M.L,y+h)],.03,V2,0,5);fin(()=>{for(let u=.12;u<M.L;u+=.13)tube([M.V(u,y+.05),M.V(u,y+1.5)],.012,V2,0,4)});X.choc(M,[[0,0],[M.L,0]],y-.3,y+1.6)}}
 },
 // ------------------------------------------------ 2639 : local de moellons, bandeau de béton, vitrage à cadres de métal
 vq_eau(){graine(2639);const M=m(0),O=outils(K,M),L=M.L,g=1702.18,F='#9aa3a8',ST=['#7b746a','#6d665d','#8a8378','#645e57','#91897c'];
  const top=toitA(M,-.06,.12)(L/2),W=WM(M),yb=u=>Math.min(sol(M,u,.3),sol(M,u,.05))-.2;
  moellons(W,0,3.35,yb,ligne(top-.72),.4,ST,{e:.06});moellons(W,6.2,L,yb,ligne(top-.72),.4,ST,{e:.06});
  O.b(0,L,0,.14,top-.72,top,CIMENT,'#8f8a81');O.b(3.3,2.95,0,.07,g+2.85,g+3.4,CIMENT,'#857f76');O.b(3.36,2.84,0,.03,g+3.4,top-.72,CREPI,'#3a4148');
  for(const[u,w,y,h]of[[3.42,.5,3.45,1.6],[3.98,1.6,3.45,.72],[3.98,1.6,4.22,.8,1],[3.98,1.6,5.08,.82],[5.64,.5,3.45,1.6],[3.42,.5,5.12,1.55],[5.64,.5,5.12,1.55],[3.98,1.6,5.95,.72]]){const T=g+y+h<top-.75?h:top-.76-g-y;if(T<.1)continue;if(y===4.22)O.b(u,w,.03,.05,g+y,g+y+T,METAL,'#9d9a80');else verre(M,u,w,g+y,T,.045,.4)}
  fin(()=>{for(const u of[3.36,3.92,5.58,6.14])O.b(u,.06,.03,.09,g+3.4,top-.72,METAL,F);for(const y of[3.4,4.17,5.05,5.9])O.b(3.36,2.84,.03,.08,g+y,g+y+.05,METAL,F)});
  O.b(3.36,2.84,0,.03,g-.1,g+2.85,CREPI,'#3a4148');for(const u of[3.42,5.72])verre(M,u,.48,g+.9,1.85,.045,.4);verre(M,3.98,1.66,g+2.15,.62,.045,.4);
  for(const u of[3.98,4.82])O.b(u,.82,.03,.08,g-.02,g+2.05,METAL,'#8f999f');for(const u of[3.36,3.92,5.64,6.14])O.b(u,.06,.03,.1,g-.1,g+2.85,METAL,F);O.b(3.36,2.84,.03,.1,g+2.05,g+2.13,METAL,F);fin(()=>O.b(4.9,.12,.08,.13,g+1.0,g+1.04,METAL,'#4a4d50'));
  O.b(8.3,1,.09,.13,g+3.0,g+4.55,METAL,'#a89a93');M.ens(8.32,.96,g+3.02,g+4.53,.136,['vq_eau']);
  tube([M.V(.18,g+.2,.13),M.V(.18,g+6.3,.13),M.V(-.2,g+7.0,.1)],.022,'#1e1e20',0,5);O.b(.06,.26,.08,.2,g-.1,g+1.8,METAL,'#b9bcbc')},
 // ------------------------------------------------ 2171 : immeuble blanc, balcons à dalle blanche et verre
 vq_blanc2(){graine(2171);const M=m(4),O=outils(K,M),g=1686.07,W='#edece8',N='#4b4f54';
  for(const[u,w,y,k]of[[7.6,3.1,11.2,1.25],[7.8,2.9,8.6,1.05],[15,3.3,8.35,1.25],[15.1,3.1,5.5,1.05]]){dalle(M,u,w,k,g+y,.42,W);barres(M,[[u+.06,.05],[u+.06,k-.06],[u+w-.06,k-.06],[u+w-.06,.05]],g+y,1,N,{pas:.15});}
  fin(()=>{for(const[u,w,y]of[[4.6,.85,12.2],[11.3,.8,9.4],[12.2,.7,9.4],[13.3,.85,6.5]])O.b(u-.08,w+.16,0,.09,g+y-.08,g+y,CIMENT,'#d8d6cf')});
  {const E=m(3),P=outils(K,E),h=1686.02;for(const y of[5.25,2.6]){dalle(E,.2,E.L-.4,1.55,h+y,.36,W);barres(E,[[.26,.05],[.26,1.48],[E.L-.26,1.48],[E.L-.26,.05]],h+y,1,N,{pas:.15});P.b(E.L/2-.05,.1,.02,1.45,h+y,h+y+2.2,CREPI,W)}}},
 // ------------------------------------------------ 1147 : planche au mur, volets ouverts, rives vertes
 vq_planche(){graine(1147);const M=m(2),O=outils(K,M),g=1676.2,B='#5e2f20';fin(()=>{O.volet(4.85,.85,g+6.45,1.2,.035,B);O.b(3.05,2.75,.03,.08,g+7.95,g+8.3,BOIS,O.va('#4a2c1e',.1));tube([M.V(3.2,g+8.3,.05),M.V(4.42,g+8.62,.03),M.V(5.65,g+8.3,.05)],.008,'#2a2826',0,4);for(const u of[.2,1.9,3.6,5.3,7,8.7]){const t=toitA(M,.3,.12)(u);O.b(u,.13,-.02,.5,t-.15,t,BOIS,O.va(B,.1))}});
  {const N=m(3),P=outils(K,N);for(const u of[.3,3,5.2,7.6,N.L-.3]){const t=toitA(N,.3,.12)(u);P.b(u-.07,.14,-.02,.5,t-.17,t,BOIS,P.va('#33463f',.1))}P.b(0,N.L,0,.06,1683.45,1683.58,BOIS,'#33241c')}},
 // ------------------------------------------------ 1148 : auvent de la porte, palier et garde-corps de fer
 vq_tole(){graine(1148);const M=m(3),O=outils(K,M),g=1676.62,B='#4a382c',y=g+1.68;
  O.b(1.95,2.0,0,1.05,sol(M,2.4,1)-.2,y,CIMENT,'#a39e92');pas(M,1.95,2.0,0,1.05,y);volee(M,O,5.6,3.95,sol(M,5.6,.6),y,.05,1.05,'#a39e92');
  barres(M,[[2,.98],[3.95,.98]],y,.95,'#2f2b28');{const a=sol(M,5.6,.6);barres(M,[[3.95,.98],[5.6,.98]],s=>y+(a-y)*s/1.65,.95,'#2f2b28')}
  const t=g+3.72;for(const s of[-1,1]){const u=2.55,p=[M.V(u,t+.02,0),M.V(u,t+.02,.9),M.V(u+s*.85,t-.32,.9),M.V(u+s*.85,t-.32,0)];T2(...(s<0?p.reverse():p),BOIS,lin('#5a4a3e'))}
  for(const u of[1.85,3.2])console_(M,u,t-.95,t-.3,.75,B,.08);
  for(const u of[.3,1.6,3.4,4.8,6.2]){const h=toitA(M,.3,.1)(u);O.b(u,.12,-.02,.5,h-.15,h,BOIS,O.va(B,.1))}},
 // ------------------------------------------------ 2191 : poste au bord de la route
 vq_poste(){graine(2191);const M=m(1),O=outils(K,M),g=1726.71,C='#d8cbb8';
  fin(()=>{O.b(1.72,1.26,0,.04,g+2.05,g+2.1,METAL,'#b9bcbc');O.b(2.78,.05,.02,.07,g+.95,g+1.08,METAL,'#4a4d50');O.b(3.45,.95,0,.03,g+1.42,g+2.12,CIMENT,'#8f8a80');for(let i=0;i<5;i++)for(let j=0;j<4;j++)O.b(3.48+i*.18,.165,.03,.045,g+1.45+j*.162,g+1.6+j*.162,METAL,O.va('#a9b7b4',.12));O.b(3.45,.62,0,.05,g+.78,g+1.3,METAL,'#b8b9b6');
   for(let i=0;i<9;i++){const u=.1+i*.6,t=toitA(M,.4,.12)(u);O.b(u-.05,.1,0,.72,t-.14,t,BOIS,O.va('#3d332c',.1))}});
  // murs en aile dans le talus
  const mur=(u,p,h)=>{for(let i=1;i<p.length;i++){const[k0,a]=p[i-1],[k1,b]=p[i],V=(d,y,k)=>M.V(u+d,y,k),c=lin(C),z=Math.min(sol(M,u,k0),sol(M,u,k1),sol(M,u,k1)-.0)-.4;const q=(d,s)=>{const r=[V(d,z,k0),V(d,z,k1),V(d,b,k1),V(d,a,k0)];Q(...(s?r.reverse():r),CREPI,c)};q(.1,1);q(-.1,0);Q(V(-.1,b,k1),V(.1,b,k1),V(.1,a,k0),V(-.1,a,k0),CIMENT,sc(c,1.05));if(i===p.length-1)Q(V(-.1,z,k1),V(.1,z,k1),V(.1,b,k1),V(-.1,b,k1),CREPI,c)}
   X.choc(M,p.map(q=>[u,q[0]]),g-1,Math.max(...p.map(q=>q[1])))};
  mur(M.L+.12,[[-4.2,g+2.75],[.1,g+1.95],[1.1,g+1.35]]);mur(-1.5,[[-4.2,g+3.3],[-1.2,g+2.95],[.6,g+1.9]]);
  barres({...M,at:(u,k=0)=>M.at(u,k)},[[-1.5,-4.1],[-1.5,-1.25]],s=>g+3.3-.35*s/2.85,.95,'#e4e2dc',{pas:.15,r:.03})}
}};
