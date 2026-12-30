// Valberg, centre, secteur XA : porche, toit de bardeaux et escalier de la chapelle (689), rez-de-chaussée du Casino (1046), terrasses du Refuge (2220),
// commerces sous la terrasse courbe du 742, îlots du carrefour et clôtures de rondins.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;const ST=1;
export const R={xa_casino:[0,0,250,82],xa_valberg:[254,0,120,30],xa_edel:[378,0,290,90],xa_alti:[672,0,350,80],xa_valb:[254,34,120,30]};
export const H=92;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';const A='Arial,sans-serif',S='Georgia,serif';
 g.fillStyle='#2e211d';g.fillRect(0,Y,250,82);g.fillStyle='#efebe4';g.font='italic 700 54px '+S;g.fillText('Casino',112,Y+38,190);g.fillStyle='#d79aa2';g.font='italic 400 22px '+S;g.fillText('shop',212,Y+62,60);
 g.fillStyle='#ece8df';g.fillRect(254,Y,120,30);g.fillStyle='#4a3a34';g.font='700 21px '+S;g.fillText('VALBERG',314,Y+16,108);
 g.fillStyle='#e9e8e3';g.fillRect(378,Y,290,90);g.fillStyle='#8a6a4e';g.beginPath();g.moveTo(392,Y+62);g.lineTo(418,Y+22);g.lineTo(432,Y+42);g.lineTo(444,Y+28);g.lineTo(464,Y+62);g.fill();g.fillStyle='#e9e8e3';g.beginPath();g.moveTo(410,Y+34);g.lineTo(418,Y+22);g.lineTo(427,Y+35);g.lineTo(419,Y+40);g.fill();g.fillStyle='#3a322c';g.font='italic 700 36px '+S;g.fillText("L'Edelweiss",564,Y+36,192);g.font='400 15px '+A;g.fillText('Restaurant  -  Pizzeria',564,Y+68,180);
 g.fillStyle='#17191c';g.fillRect(672,Y,350,80);g.fillStyle='#35b3b5';g.font='italic 800 50px '+A;g.fillText('ALTI-SPORT',862,Y+42,270);g.beginPath();g.moveTo(684,Y+62);g.lineTo(702,Y+20);g.lineTo(720,Y+62);g.fill();
 g.fillStyle='#6a4330';g.fillRect(254,Y+34,120,30);g.fillStyle='#eee7da';g.font='700 20px '+S;g.fillText('Valberg',314,Y+50,104);
 g.restore()};
const GRIS=['#8f8a80','#a0998b','#7c786f','#989083','#b0a897'],BLOC=['#a09a8c','#b1a996','#8b867b','#bcb4a2','#969080'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,ens:(u,w,y0,y1,k,[z])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[z]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // faces simples
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c));
 // ligne brisée P (points x,z, de gauche à droite vue du dehors) : V(s,y,e), e vers le dehors ; onglets aux coins
 const fil=P=>{const S=[0],n=P.length;for(let i=1;i<n;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const N=P.map((_,i)=>{const f=i=>{const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},a=f(Math.max(1,i)),b=f(Math.min(n-1,i+1)),x=a[0]+b[0],z=a[1]+b[1],q=2/(x*x+z*z);return[x*q,z*q]});
  return{L:S[n-1],S,V:(s,y,e=0)=>{let i=1;while(i<n-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),g=(A,j)=>A[i-1][j]+(A[i][j]-A[i-1][j])*t;return[g(P,0)+g(N,0)*e,y,g(P,1)+g(N,1)*e]}}};
 // coupures d'un tronçon [a,b] aux coins du fil
 const bouts=(W,a,b)=>[a,...W.S.filter(s=>s>a+.02&&s<b-.02),b];
 // planche courante : face, dos, dessus, dessous
 const planche=(W,a,b,y0,y1,e0,e1,l,c,o)=>{const q=bouts(W,a,b);for(let i=1;i<q.length;i++){const s=q[i-1],t=q[i],V=W.V;Q(V(s,y0,e1),V(t,y0,e1),V(t,y1,e1),V(s,y1,e1),l,c);if(!o){Q(V(t,y0,e0),V(s,y0,e0),V(s,y1,e0),V(t,y1,e0),l,c)}Q(V(s,y1,e1),V(t,y1,e1),V(t,y1,e0),V(s,y1,e0),l,c);if(o!==2)Q(V(s,y0,e0),V(t,y0,e0),V(t,y0,e1),V(s,y0,e1),l,sc(c,.75))}};
 const poteauF=(W,s,y0,y1,w,e0,e1,l,c)=>{const V=W.V,a=s-w/2,b=s+w/2;Q(V(a,y0,e1),V(b,y0,e1),V(b,y1,e1),V(a,y1,e1),l,c);Q(V(b,y0,e0),V(a,y0,e0),V(a,y1,e0),V(b,y1,e0),l,c);Q(V(a,y0,e0),V(a,y0,e1),V(a,y1,e1),V(a,y1,e0),l,c);Q(V(b,y0,e1),V(b,y0,e0),V(b,y1,e0),V(b,y1,e1),l,c)};
 // poutre d'un point à un autre (x,y,z), section w x h
 const poutre=(a,b,w,h,c,l=BOIS)=>{const d=[b[0]-a[0]+(Math.hypot(b[0]-a[0],b[2]-a[2])<1e-3?.002:0),b[1]-a[1],b[2]-a[2]],q=Math.hypot(d[0],d[2]),L=Math.hypot(...d),s=[-d[2]/q*w/2,0,d[0]/q*w/2],t=[-d[0]*d[1]/q/L*h/2,q/L*h/2,-d[2]*d[1]/q/L*h/2],p=(P,i,j)=>[P[0]+s[0]*i+t[0]*j,P[1]+t[1]*j,P[2]+s[2]*i+t[2]*j],k=typeof c==='string'?lin(c):c;
  for(const[i,j,x,y]of[[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1]])Q(p(a,i,j),p(b,i,j),p(b,x,y),p(a,x,y),l,sc(k,j+y<-1?.75:.92+.16*rn()))};
 // baie vitrée : cadre et vitrage devant le mur
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.03,t=o.t??.06;O.b(u-.02,w+.04,0,k,y-.02,y+h+.02,METAL,'#1f2426');O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??(.12+.8*rn()));O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c)};
 const porte=(O,u,w,y,h,c,n=1)=>{O.b(u-.05,w+.1,0,.03,y,y+h+.05,METAL,sc(lin(c),.7));for(let i=0;i<n;i++)O.b(u+w*i/n+.01,w/n-.02,.03,.055,y+.02,y+h,BOIS,O.va(c,.06));O.b(u+w*(n>1?.5:.85)-.02,.05,.055,.09,y+1,y+1.05,METAL,'#b9bbb9')};
 // garde-corps le long d'un fil : montants et mains courantes, barreaux ou planches
 const garde=(W,a,b,y,o)=>{const h=o.h??1.02,c=o.c,e=o.e??0,l=o.l??BOIS;for(const[v,q]of o.li??[[h-.08,.08],[.08,.07]])planche(W,a,b,y+v,y+v+q,e-.035,e+.035,l,va(c,.1));const n=Math.max(1,Math.round((b-a)/(o.pot??2)));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.05,Math.max(a+.05,a+(b-a)*i/n)),y-(o.des??.1),y+h+(o.tete??0),.09,e-.045,e+.045,l,va(c,.1));
  if(o.p)fin(()=>{const N=Math.round((b-a)/o.p),r=o.r??.6;for(let i=0;i<N;i++){const s=a+(b-a)*(i+.5)/N,z=o.p*r/2,k=va(o.cb??c,.22);Q(W.V(s-z,y+.1,e),W.V(s+z,y+.1,e),W.V(s+z,y+h-.06,e),W.V(s-z,y+h-.06,e),l,k);Q(W.V(s+z,y+.1,e),W.V(s-z,y+.1,e),W.V(s-z,y+h-.06,e),W.V(s+z,y+h-.06,e),l,k)}})};
 // dalle le long d'un fil : dessus, dessous, chant
 const dalleF=(W,a,b,y0,y1,e0,e1,c,cs=c,mat=CIMENT)=>{const q=bouts(W,a,b),V=W.V;for(let i=1;i<q.length;i++){const s=q[i-1],t=q[i];Q(V(s,y1,e1),V(t,y1,e1),V(t,y1,e0),V(s,y1,e0),mat,lin(c));Q(V(s,y0,e0),V(t,y0,e0),V(t,y0,e1),V(s,y0,e1),mat,lin(cs));Q(V(s,y0,e1),V(t,y0,e1),V(t,y1,e1),V(s,y1,e1),mat,lin(c))}
  for(const[s,g]of[[a,1],[b,-1]]){const p=[V(s,y0,e0),V(s,y0,e1),V(s,y1,e1),V(s,y1,e0)];if(g<0)p.reverse();Q(...p,mat,lin(c))}};
 const filDe=(...L)=>fil(L.flatMap(([M,a,b],i)=>i?[M.at(b??M.L)]:[M.at(a??0),M.at(b??M.L)]));
 const mm=(...a)=>Math.min(...a);
 // refend ou pilier montant sous un toit qui s'élève vers la rue
 const voile=(M,u,w,k0,k1,yb,l,c)=>{const q=typeof c==='string'?lin(c):c,h=k=>toitY(M,Math.max(.1,mm(M.L-.1,u+w/2)),k)-.3,V=M.V,a=h(k0),b=h(k1);
  Q(V(u,yb,k1),V(u+w,yb,k1),V(u+w,b,k1),V(u,b,k1),l,q);Q(V(u,yb,k0),V(u,yb,k1),V(u,b,k1),V(u,a,k0),l,q);Q(V(u+w,yb,k1),V(u+w,yb,k0),V(u+w,a,k0),V(u+w,b,k1),l,q)};
 // balcon en porte-à-faux : dalle et garde-corps sur trois côtés
 const balcon=(M,u,w,k,y,e,c,o)=>{M.b(u,w,.02,k,y-e,y,CREPI,c);garde(fil([M.at(u+.05,.03),M.at(u+.05,k-.05),M.at(u+w-.05,k-.05),M.at(u+w-.05,.03)]),0,2*k+w-.26,y,{pot:1.5,des:0,...o});neige(M,u+.1,w-.2,.1,k-.12,y)};
 const mur=(M,a,b,e,ya,yb,ga,gb,l,c)=>{const N=repere(M.at(...a),M.at(...b));N.b(0,N.L,-e/2,e/2,gb,yb,l,c,ga,ya);X.choc(M,[a,b],mm(ga,gb),mm(ya,yb));return N};
 // enseigne debout à deux poteaux
 const T2=(a,b,c,d,l,k)=>{Q(a,b,c,d,l,k);Q(b,a,d,c,l,k)};
 // ---- murs, clôtures et pelouses libres (outils de va_wd.js)
 const W0={at:(x,z)=>[x,z]};
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,6)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,6)}};
 const cloture=(p,o={},g=lisses)=>{const W=chemin(p),y=s=>K.hAt(...W.at(s));g(W,.05,W.L-.05,y,o);for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+(o.h??1.05))}return W};
 const gazon=(p,e,k='#4b5f2e')=>{const x0=Math.min(...p.map(q=>q[1])),x1=Math.max(...p.map(q=>q[1]));for(let z=x0;z<x1;z+=.7){const c=z+.35,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[a,z+.7],[b,z+.7],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+e,z]),11,sc(lin(k),.9+.2*rn()))}}}};
 const rocher=(W,s,y,e,a,b,c,k)=>{const n=8,m=5,d=Array.from({length:12},()=>.80+.3*rn()),o=rn()*6,P=(i,j)=>{const t=i/m*Math.PI-Math.PI/2,f=(j%n)/n*Math.PI*2+o,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.72),w=i%m?d[(i*5+j%n*3)%12]:.92;return W.V(s+q(Math.cos(f)*Math.cos(t))*a*w,y+q(Math.sin(t))*b*w,e+q(Math.sin(f)*Math.cos(t))*c*w)};
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)Q(P(i,j+1),P(i,j),P(i+1,j),P(i+1,j+1),PIERRE,sc(k,.9+.2*rn()))};
 const arcade=(M,O,u0,u1,k,y0,y1,L,c,p=.4)=>{const V=M.V;let x=u0;const N=10;for(const[u,w,yn,fl]of L){if(u>x)face(M,x,u-x,y0,y1,k,ST,c);const a=t=>yn+fl*Math.sqrt(Math.max(0,1-(2*t-1)**2));joue(M,u,k-p,k,y0,yn,-1,ST,c);joue(M,u+w,k-p,k,y0,yn,1,ST,c);
   for(let j=0;j<N;j++){const s=j/N,t=(j+1)/N,A=u+w*s,B=u+w*t,ya=a(s),yb=a(t);quad(V(A,ya,k),V(B,yb,k),V(B,y1,k),V(A,y1,k),ST,H(c));Q(V(B,yb,k-p),V(B,yb,k),V(A,ya,k),V(A,ya,k-p),CIMENT,sc(lin(c),.75));if(fl>.1){const e=(X,Y)=>[u+w/2+(X-u-w/2)*1.12,yn+(Y-yn)*1.24+.02],q=e(A,ya),r=e(B,yb);Q(V(A,ya,k+.02),V(B,yb,k+.02),V(r[0],r[1],k+.02),V(q[0],q[1],k+.02),PIERRE,sc(lin(c),.85+.3*rn()))}}x=u+w}if(u1>x)face(M,x,u1-x,y0,y1,k,ST,c)};
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
 const corps=(W,f,ep,l,c,e=0)=>{const k=lin(c),U=coupes(W,1.2),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
 const appareil=(W,f,w,h,e,cs)=>{const T=s=>f.t(s)-.02;let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,T(s)-f.b(s));const n=Math.max(1,Math.round(m/h));for(let j=0;j<n;j++){let s=-(j%2)*w*.4*rn();while(s<W.L-.04){let l=w*(.6+.9*rn());if(W.L-s-l<w*.35)l=W.L-s;const a=Math.max(0,s)+.012,b=Math.min(W.L,s+l)-.012;s+=l;if(b-a<.06)continue;const Y=(u,v)=>T(u)-m+m*v/n+.03*Math.sin(u*2.3+j*1.7)*(v>0&&v<n?1:0),lo=(u,v)=>Math.max(f.b(u),Y(u,v)),y0=lo(a,j)+.012,y1=lo(b,j)+.012,y2=Y(b,j+1)-.012,y3=Y(a,j+1)-.012;if(y2-y1<.05||y3-y0<.05)continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
    pierre(W,[[a+r(),y0],[b-r(),y1],[b,y1+r()],[b-r(),y2],[a+r(),y3],[a,y3-r()]],e*(.7+.6*rn()),sc(lin(cs[rn()*cs.length|0]),.82+.36*rn()))}}};
 const neigeW=(W,f,e0,e1)=>{const U=coupes(W,1.2),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
 const heurt=(p,W,f,h)=>{for(let i=1;i<p.length;i++){const a=W.S[i-1],b=W.S[i];X.choc(W0,[p[i-1],p[i]],Math.min(f.b(a),f.b(b)),Math.max(f.t(a),f.t(b))+h)}};
 const murP=(p,h,o={})=>{const W=chemin(p),f=profil(W,h);if(o.T)f.t=()=>o.T;corps(W,f,.42,CIMENT,o.jo??'#857f74');fin(()=>appareil(W,f,...(o.ta??[.42,.24]),o.e??.045,o.cs??GRIS));if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.07};corps(W,g,.48,CIMENT,o.co,.09)}neigeW(W,s=>f.t(s)+(o.co?.07:0),-.44,.04);heurt(p,W,f,o.bar?1:.05);return[W,f]};
 const joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))};
 // quadrilatère tourné du bon côté : n = direction vers laquelle il regarde
 const vers=(f,p,n,...r)=>{const e=[0,1,2].map(i=>p[2][i]-p[0][i]),h=[0,1,2].map(i=>p[3][i]-p[1][i]),v=[e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]];f(...(v[0]*n[0]+v[1]*n[1]+v[2]*n[2]<0?[p[1],p[0],p[3],p[2]]:p),...r)};
 return{
 // ================================================ 689 : la chapelle. a : vers l'est le long du faîte, b : vers le nord, depuis l'angle sud-ouest
 xa_chapelle(){graine(68901);const S=(a,b)=>[-1481.88+.9463*a+.3232*b,-1439.41+.3232*a-.9463*b],P=(a,b,y)=>{const c=S(a,b);return[c[0],y,c[1]]},M=repere(S(0,0),S(10,0)),O=outils(K,M),
   B=(a0,a1,b0,b1,y0,y1,l,c)=>M.b(a0,a1-a0,-b1,-b0,y0,y1,l,c),Ouest=[-.9463,0,-.3232],Est=[.9463,0,.3232],Sud=[-.3232,0,.9463],Nord=[.3232,0,-.9463],HAUT=[0,1,0],BAS=[0,-1,0];
  const F=5.1,yB=b=>K.yR(...S(8,b)),yS=(a,b)=>K.yR(...S(a,b));
  // --- avant du toit : le faîte avance plus que les égouts ; l'égout remonte au-dessus du porche
  const av=b=>-.5+.8*Math.abs(b-F)/4.65,A1=2.9,e0=.45,e1=9.8,ep=.2,BR='#3a2a22',RG='#6e2a22',y=b=>b<F?yB(Math.min(b,F-.02))+(b>F-.02?.02*.95:0):yB(Math.max(b,F+.02));
  for(const s of[-1,1]){const E=s<0?e0:e1,n=6,b=i=>E+(F-E)*i/n,N=[0,.7,0].map((v,i)=>v+(s<0?Sud:Nord)[i]*.7);
   for(let i=0;i<n;i++){const p=b(i),q=b(i+1);vers(quad,[P(av(p),p,y(p)),P(A1,p,y(p)),P(A1,q,y(q)),P(av(q),q,y(q))],N,14,sc(lin('#a3a5a6'),1));
    vers(Q,[P(av(p),p,y(p)-ep),P(A1,p,y(p)-ep),P(A1,q,y(q)-ep),P(av(q),q,y(q)-ep)],N.map(v=>-v),BOIS,sc(lin(BR),.8+.3*rn()));
    // planche de rive, en biais sur l'avant
    const r=.34;vers(Q,[P(av(p)-.03,p,y(p)+.04),P(av(q)-.03,q,y(q)+.04),P(av(q)-.03,q,y(q)-r),P(av(p)-.03,p,y(p)-r)],Ouest,BOIS,sc(lin(BR),.9+.2*rn()));vers(Q,[P(av(p)+.02,p,y(p)-ep),P(av(q)+.02,q,y(q)-ep),P(av(q)+.02,q,y(q)-r),P(av(p)+.02,p,y(p)-r)],Est,BOIS,lin(BR));vers(Q,[P(av(p)-.03,p,y(p)-r),P(av(q)-.03,q,y(q)-r),P(av(q)+.02,q,y(q)-r),P(av(p)+.02,p,y(p)-r)],BAS,BOIS,lin(BR))}
   // rive rouge de l'égout haut, puis planche sombre qui descend jusqu'à l'égout bas
   const o=s<0?-1:1;B(av(E)-.02,A1,Math.min(E,E+o*.05),Math.max(E,E+o*.05),y(E)-.3,y(E)+.01,BOIS,RG);
   const G=s<0?-.06:10.75,yg=yS(A1+.4,s<0?.02:10.55);vers(Q,[P(A1-.06,E-o*.1,y(E)+.05),P(A1-.06,G,yg+.06),P(A1-.06,G,yg-.3),P(A1-.06,E-o*.1,y(E)-.3)],Ouest,BOIS,lin('#2b211d'));vers(Q,[P(A1-.06,E,y(E)+.05),P(A1-.06,G,yg+.06),P(A1+.06,G,yg+.06),P(A1+.06,E,y(E)+.05)],HAUT,BOIS,lin('#2b211d'));vers(Q,[P(A1-.06,E,y(E)-.3),P(A1-.06,G,yg-.3),P(A1+.06,G,yg-.3),P(A1+.06,E,y(E)-.3)],BAS,BOIS,lin('#2b211d'));
   // bouts de chevrons sous l'égout haut
   for(const a of[.75,1.5,2.25])B(a,a+.12,Math.min(E,E-o*.5),Math.max(E,E-o*.5),y(E)-.36,y(E)-.2,BOIS,BR)}
  // --- bardeaux : rangs en relief ; chaque planche est relevée du bas
  const GR=['#8f8c86','#9a958c','#85827c','#a19c93','#7b7873','#948f87'];
  const pan=(a0,a1,E,o,f,pas,ga)=>{const n=Math.round((F-E)*-o/pas),D=(F-E)/n,N=[0,.7,0].map((v,i)=>v+(o<0?Sud:Nord)[i]*.7),lo=o<0?Sud:Nord;for(let j=0;j<n;j++){const b0=E+D*j-(j?0:-o*-.10),b1=E+D*(j+1)+D*.12*(j<n-1?1:0),g0=ga?ga(b0):a0,L=a1-g0,m=Math.max(1,Math.round(L/.185)),Y0=f(b0),Y1=f(b1);if(L<.2)continue;
    for(let i=0;i<m;i++){const a=g0+L*i/m,c=g0+L*(i+1)/m-.012,h=.055+.02*rn(),d=.05*rn()*o;vers(Q,[P(a,b0+d,Y0+h),P(c,b0+d,Y0+h),P(c,b1,Y1+.016),P(a,b1,Y1+.016)],N,BOIS,sc(lin(GR[rn()*6|0]),.68+.34*rn()))}
    const w=Math.max(1,Math.round(L/2.4));for(let i=0;i<w;i++){const a=g0+L*i/w,c=g0+L*(i+1)/w;vers(Q,[P(a,b0,Y0-.02),P(c,b0,Y0-.02),P(c,b0,Y0+.058),P(a,b0,Y0+.058)],lo,BOIS,lin('#2c2926'))}}};
  fin(()=>{for(const o of[-1,1]){const E=o<0?e0:e1;
    pan(A1,13.95,o<0?.02:10.56,o,b=>yS(6,b),.52);
    pan(0,A1,E,o,y,.52,av);
    pan(14.2,24.1,o<0?-2.5:13.1,o,b=>yS(19,b),.6);pan(24.35,30.9,o<0?.02:10.56,o,b=>yS(28,b),.52)}
   // faîtage : planches croisées
   for(const[a0,a1,Yf]of[[-.5,14,yB(F)],[14.1,24.2,yS(19,F)],[24.3,30.9,yS(28,F)]])for(const o of[-1,1])vers(Q,[P(a0,F+o*.17,Yf-.08),P(a1,F+o*.17,Yf-.08),P(a1,F,Yf+.1),P(a0,F,Yf+.1)],[0,1,0].map((v,i)=>v+(o<0?Sud:Nord)[i]),BOIS,lin('#6f6b65'))});
  // neige de l'hiver sur l'avant et sur les rangs
  {const kn=[.2,.185,.165],T=(a0,a1,p,q,f)=>vers(K.quad,[P(a0,p,f(p)+.14),P(a1,p,f(p)+.14),P(a1,q,f(q)+.14),P(a0,q,f(q)+.14)],HAUT,12,kn);
   T(.35,A1,e0,F-.02,y);T(.35,A1,F+.02,e1,y);T(A1,13.95,.02,F-.02,b=>yS(6,b));T(A1,13.95,F+.02,10.56,b=>yS(6,b));T(14.2,24.1,-2.5,F-.02,b=>yS(19,b));T(14.2,24.1,F+.02,13.1,b=>yS(19,b));T(24.35,30.9,.02,F-.02,b=>yS(28,b));T(24.35,30.9,F+.02,10.56,b=>yS(28,b))}
  // épi de fer au faîte
  {const t=yB(F);tube([P(-.42,F,t-.1),P(-.42,F,t+1)],.022,'#1f1c1b');tube([P(-.42,F-.13,t+.55),P(-.42,F,t+.42),P(-.42,F+.13,t+.55)],.014,'#1f1c1b');tube([P(-.55,F,t+.62),P(-.42,F,t+.5),P(-.29,F,t+.62)],.014,'#1f1c1b')}
  // --- porche : dalle, piliers de pierre, parapets, bancs et lisses de bois
  const p0=1674.95,g=1672.9,PI='#978b7a',bs=1.62,bn=8.65,af=3.47;
  B(1.22,af,bs,bn,g,p0,PIERRE,'#8c8272');pas(M,1.2,af-1.2,-bn,-bs,p0);
  for(const[b0,b1]of[[bs,bs+.62],[bn-.62,bn]]){const m=(b0+b1)/2;B(1.2,1.82,b0,b1,p0-.02,1677.62,PIERRE,PI);B(3.0,af+.02,b0,b1,p0-.02,Math.min(1678.6,y(m)-.25),PIERRE,PI);B(1.82,3.0,b0,b0+.3,p0-.02,1675.45,PIERRE,PI);B(1.78,3.04,b0-.03,b0+.33,1675.45,1675.52,PIERRE,'#a59b8a');for(const h of[1675.62,1675.84])B(1.82,3.0,b0+.1,b0+.16,h,h+.12,BOIS,'#4a3026');
   neige(M,1.85,1.1,-b0-.3,-b0,1675.52,.06);
   for(const yy of[1677.62])B(1.1,3.2,b0+.06,b1-.06,yy,yy+.18,BOIS,BR)}
  for(const[b0,b1]of[[bs+.62,2.82],[7.4,bn-.62]]){B(1.2,1.5,b0,b1,p0-.02,1675.2,PIERRE,PI);for(const h of[1675.4,1675.7])B(1.3,1.36,b0,b1,h,h+.13,BOIS,'#4a3026');}
  // piliers bas au départ des murs d'échiffre, bancs du fond
  for(const[b0,b1]of[[bs+.65,4.1],[6.5,bn-.65]]){B(3.02,3.42,b0+.1,b1,p0+.4,p0+.46,BOIS,'#5a3a2a');for(const b of[b0+.2,b1-.2])B(3.06,3.38,b,b+.08,p0,p0+.4,BOIS,'#3f2a20')}
  // charpente : entrait, poinçon, arbalétriers et liens
  B(1.36,1.62,.75,9.5,1677.62,1677.92,BOIS,BR);poutre(P(1.49,F,1677.8),P(1.49,F,y(F)-.3),.2,.2,BR);for(const o of[-1,1]){const E=o<0?.7:9.55;poutre(P(1.49,E,y(E)-.34),P(1.49,F,y(F)-.36),.2,.24,BR);poutre(P(1.49,F+o*.1,1678.2),P(1.49,F+o*2.1,y(F+o*2.1)-.4),.14,.16,BR);poutre(P(1.4,F+o*3.15,1676.8),P(.45,F+o*3.3,y(F+o*3.3)-.45),.14,.16,BR)}
  for(const b of[F,3.1,7.1,1.2,9.0])poutre(P(av(b)+.15,b,y(b)-.33),P(3.4,b,y(b)-.33),.16,.18,BR);
  // --- mur du fond : aplats de couleur (figures non reproduites), œil rond à couronne dorée, porte
  {const f=repere(S(af,10),S(af,0)),U=b=>10-b,k0=.035,face_=(b0,b1,y0,y1,k,c)=>{Q(f.V(U(b1),y0,k),f.V(U(b0),y0,k),f.V(U(b0),y1,k),f.V(U(b1),y1,k),CREPI,lin(c))};
   const cx=F,cy=1678.95,n=20,co=['#4f5f86','#a98d4c','#7e5148','#64807e','#c7b48d'],cer=(r0,r1,k,c)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(r,t)=>f.V(U(cx)+Math.cos(t)*r,cy+Math.sin(t)*r,k);vers(Q,[p(r0,a),p(r1,a),p(r1,b),p(r0,b)],Ouest,CREPI,lin(typeof c==='string'?c:c[i%c.length]))}};
   {const fo=['#5b4636','#6a5038','#4d3f38','#735a3c','#564a4c','#7d6646'],w=.44;for(let b=.6,i=0;b<9.6;b+=w,i++){const A=y(b)-.3,B=y(b+w)-.3,H=Math.max(A,B),k=k0-.014,at=(q,v)=>f.V(U(q),Math.min(v,q===b?A:B),k);for(let v=p0,j=0;v<H-.01;v+=.56,j++)Q(at(b+w,v),at(b,v),at(b,v+.56),at(b+w,v+.56),CREPI,lin(fo[Math.abs((i*7+j*5+((i*j)%4)*3)%6)]))}}
   for(let i=0;i<9;i++){const b=1.9+i*.8,h=Math.min(y(b)-.5,1680.6);if(Math.abs(b-F)<1.1)continue;face_(b,b+.42,1675.9+.15*(i%2),Math.min(h,1677.2+.1*(i%3)),k0,co[i%5])}
   cer(1.22,1.62,k0,['#54648a','#5d4a62','#4f5f86','#6d6076']);cer(1.0,1.24,k0+.01,'#b08a3c');cer(0,1.0,k0+.005,'#23262b');for(const t of[-.5,0,.5])O.b(af-.09,.03,-cx-t-.02,-cx-t+.02,cy-Math.sqrt(1-t*t),cy+Math.sqrt(1-t*t),METAL,'#4a4038');
   const Of=outils(K,f);Of.b(U(6.2),1.7,0,.1,p0,1677.22,BOIS,'#2e2420');for(const b of[6.08,5.32])Of.volet(U(b),.73,p0+.03,2.12,.15,'#3f2c23',{p:.18});Of.b(U(6.35),2.0,0,.14,1677.2,1677.4,BOIS,BR)}
  for(const[b0,b1]of[[.6,bs+.05],[bn-.05,9.45]])B(af-.05,af+.02,b0,b1,1672.9,1675.68,PIERRE,PI);
  // --- escalier : huit marches entre deux mains courantes de bois
  {const n=8,h=(p0-1673.65)/n,d=.31;for(let i=0;i<n;i++){const yy=p0-h*(i+1),a=1.22-d*(i+1);if(yy<1673.62)break;B(a,a+d+.02,2.6-.02*i,7.6+.02*i,g,yy,PIERRE,O.va('#8f8574',.12));pas(M,a,d,-7.6,-2.6,yy);neige(M,a,d,-7.4,-2.8,yy,.05)}
   for(const b of[2.72,7.48]){poutre(P(1.25,b,p0+.95),P(-1.0,b,1673.85+.92),.07,.1,'#4a3026');poutre(P(1.25,b,p0+.5),P(-1.0,b,1673.85+.45),.05,.09,'#4a3026');for(const a of[1.15,.1,-.95]){const yy=1673.85+(a+1)*.49;B(a-.05,a+.05,b-.05,b+.05,yy-.4,yy+.98,BOIS,'#4a3026')}X.choc(M,[[1.2,-b],[-1,-b]],1673.4,p0+.9)}}
  // --- parvis : dalles de pierre irrégulières posées sur le terrain
  {const pts=[[-6.9,.3],[1.1,-.9],[1.1,1.5],[-1.4,2.5],[-1.4,7.7],[1.1,8.8],[-.6,9.4],[-4,8],[-7.4,3.6]],W=pts.map(([a,b])=>S(a,b)),dd=(a,b)=>{let r=0;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const p=pts[i],q=pts[j];if(p[1]>b!==q[1]>b&&a<(q[0]-p[0])*(b-p[1])/(q[1]-p[1])+p[0])r^=1}return r};
   const t=.72,N=(i,j)=>{const z=Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1,w=Math.abs(Math.sin(i*39.346+j*11.135)*24634.6345)%1;return[-7.6+i*t+(z-.5)*.34+(j%2)*.3,-1.2+j*t+(w-.5)*.34]},cs=['#a39c8e','#b0a898','#968f82','#a8a08f','#8f897e'],ok=(i,j)=>{const c=[0,1,2,3].map(n=>N(i+(n==1||n==2),j+(n>1)));return c.every(p=>dd(...p))};
   for(let i=0;i<13;i++)for(let j=0;j<16;j++){const c=[N(i,j),N(i+1,j),N(i+1,j+1),N(i,j+1)];if(!ok(i,j))continue;const m=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2],v=(p,f,e)=>{const a=m[0]+(p[0]-m[0])*f,b=m[1]+(p[1]-m[1])*f,q=S(a,b);return[q[0],K.hAt(...q)+e,q[1]]};
     vers(K.quad,c.map(p=>v(p,1,.035)),HAUT,11,lin('#8d877b'));vers(K.quad,c.map(p=>v(p,.93,.05)),HAUT,11,sc(lin(cs[(i*7+j*3)%5]),.85+.3*rn()))}}
  // --- murs : fentes du haut du pignon, sur le côté ouest de la haute nef
  {const f=repere(S(14.06,13),S(14.06,-2)),q=outils(K,f);for(const b of[.04,.91,1.83,2.71,3.59,4.5,5.4,6.38,7.44,8.48,9.54,10.61]){const t=b<4.7?Math.min(1682.95,1682.16-.873*(3.59-b)):Math.min(1682.95,1679.03+.8*(10.61-b));q.b(13-b-.1,.2,-.02,.03,t-.95,t,METAL,'#24262a');q.b(13-b-.14,.28,-.02,.05,t-1,t-.95,CIMENT,'#cfc8b8')}}
  // piliers de pierre entre les fenêtres basses du sud, grilles, consoles sous les égouts
  {const w=.62,k=-w;for(const[a0,a1]of[[7.87,8.15],[10.59,11.02]])M.b(a0,a1-a0,k,k+.05,1675.68,1677,PIERRE,PI);
   fin(()=>{for(const[a0,a1]of[[5.49,6.29],[6.62,7.52],[8.21,9.09],[9.43,10.42],[11.11,11.97],[12.13,13.18]]){for(const yy of[1676.42,1676.58,1676.74])M.b(a0-.05,a1-a0+.1,k+.07,k+.09,yy,yy+.02,METAL,'#5d5f58');for(let a=a0+.08;a<a1;a+=.19)M.b(a,.016,k+.06,k+.08,1676.3,1676.92,METAL,'#5d5f58')}});
   for(const a of[4.4,6.45,8.4,10.4,12.9])O.b(a,.16,k,k+.42,yB(.4)-.52,yB(.4)-.34,BOIS,'#33251e');B(3.5,13.8,-.05,0,yB(.02)-.26,yB(.02)-.02,BOIS,RG);
   for(const a of[15.2,16.9,18.6,20.3,22,23.6])O.b(a,.18,1.93,2.4,yS(19,-2.2)-.55,yS(19,-2.2)-.33,BOIS,'#33251e');O.b(18.3,.42,1.93,1.96,1676.25,1676.65,CIMENT,'#cdc8bc')}
  X.choc(M,[[1.2,-1.62],[3.5,-1.62]],1673,1676);X.choc(M,[[1.2,-8.65],[3.5,-8.65]],1673,1676);X.choc(M,[[1.2,-1.62],[1.2,-2.7]],1673,1676);X.choc(M,[[1.2,-7.5],[1.2,-8.65]],1673,1676)},
 // ================================================ 1046 : rez-de-chaussée de pierre à trois arcs, bandeau et enseignes, passage blanc
 xa_casino(){graine(10461);const M=m(0),O=outils(K,M),L=M.L,h0=1672.13,C='#8f897d',k=.25,h=v=>h0+v,yb=h0-.5;
  arcade(M,O,0,14.95,k,yb,h(3.46),[[.8,2.7,h(1.25),1.3],[5.8,2.4,h(1.35),1.15],[10.4,2.5,h(1.35),1.15]],C,.24);joue(M,0,-1.5,k,yb,h(3.46),1,ST,C);
  // arc de gauche : vitrine sombre et porte grise ; arc du milieu : double porte claire ; arc de droite : entrée du magasin
  O.b(.8,2.7,.0,.02,yb,h(2.6),METAL,'#15171a');baie(O,.84,1.84,h(.35),2.1,'#23262a',{k:.02,n:2,sd:.02});porte(O,2.72,.74,h(0)-.05,2.05,'#8f9493');for(const[u,v,c]of[[1.1,1.5,'#d9c23a'],[1.55,1.3,'#d8d9d6'],[2.1,1.55,'#c9d2d8']])O.b(u,.3,.09,.095,h(v),h(v)+.22,METAL,c);
  O.b(5.8,2.4,0,.02,yb,h(2.55),METAL,'#4b4d4b');for(const u of[5.88,7.02])O.volet(u,1.1,h(.02),2.0,.08,'#c9c8c0',{p:.28,bar:0});face(M,5.88,2.24,h(2.05),h(2.3),.05,0,'#bdbcb4');
  O.b(10.4,2.5,0,.02,yb,h(2.55),METAL,'#0f1012');baie(O,10.5,.55,h(.05),2.0,'#1c1e20',{k:.02,sd:.03});baie(O,12.25,.55,h(.05),2.0,'#1c1e20',{k:.02,sd:.03});O.b(10.45,2.4,.02,.09,h(2.05),h(2.13),METAL,'#1c1e20');
  O.b(8.75,.5,k,k+.02,h(1.5),h(2.0),METAL,'#d9dcdc');O.b(8.85,.3,k+.02,k+.025,h(1.6),h(1.9),METAL,'#2d6fa8');
  // passage blanc : encadrement, fond clair, portail de fer
  const w='#e9e6de';face(M,14.95,.12,yb,h(3.46),k,0,w);face(M,17.85,L-17.85,yb,h(3.46),k,0,w);face(M,15.07,2.78,h(2.7),h(3.46),k,0,w);joue(M,15.07,0,k,yb,h(2.7),-1,0,w);joue(M,17.85,0,k,yb,h(2.7),1,0,w);face(M,15.07,2.78,yb,h(2.7),.012,0,'#cfccc3');joue(M,L,-1.5,k,yb,h(3.46),-1,0,w);
  {const F='#e4e3dd';for(const u of[15.12,15.88,16.64])O.b(u,.05,.14,.19,h(0),h(2.15),METAL,F);for(const v of[.12,1.05,2.1])O.b(15.12,1.57,.15,.18,h(v),h(v)+.04,METAL,F);fin(()=>{for(let i=1;i<14;i++)O.b(15.12+i*.112,.016,.155,.171,h(.12),h(2.12),METAL,F)});porte(O,16.85,.85,h(0),2.05,'#d8d5cb')}
  // bandeau crème, moulure, store replié
  O.b(0,L,-.02,.3,h(3.46),h(4.28),CREPI,'#e6e1d4');O.b(-.03,L+.06,-.02,.36,h(4.2),h(4.3),CIMENT,'#cbc4b4');neige(M,0,L,.02,.3,h(4.3),.06);
  O.b(.4,13.3,.27,.5,h(3.2),h(3.4),METAL,'#23272b');O.b(.4,13.3,.5,.56,h(3.1),h(3.24),METAL,'#34393d');for(const u of[.5,4.9,9.3,13.5])O.b(u,.06,.27,.5,h(3.1),h(3.22),METAL,'#1b1e21');
  O.b(10.6,2.45,.3,.38,h(3.48),h(4.28),METAL,'#2e211d');X.ensV(M.V(10.62,h(3.5),.386),M.V(13.03,h(3.5),.386),M.V(13.03,h(4.26),.386),M.V(10.62,h(4.26),.386),['xa_casino']);
  X.ensV(M.V(1.6,h(3.5),.306),M.V(2.85,h(3.5),.306),M.V(2.85,h(3.81),.306),M.V(1.6,h(3.81),.306),['xa_valberg'])},
 // ================================================ 2220 : dalles blanches, garde-corps bruns, bandeau de toit ; terrasse du restaurant
 xa_refuge(){graine(22201);const M=m(6),O=outils(K,M),L=M.L,B='#4a2c28',b0=1667.07,W=filDe([M,0,L]);
  for(const h of[5.95,8.85,11.85]){const y=b0+h;O.b(0,L,0,1.45,y,y+.28,CREPI,'#e4e0d6');neige(M,.1,L-.2,.1,1.3,y+.28,.06);
   const G=fil([M.at(.05,.03),M.at(.05,1.4),M.at(L-.05,1.4),M.at(L-.05,.03)]);garde(G,0,G.L,y+.28,{c:B,cb:'#5a342e',p:.165,r:.62,pot:2.2,des:.1})}
  // séparations claires entre les logements
  for(const h of[6.23,9.13,12.13])for(const u of[8.9,17.2,25.4,33.6])O.b(u,.07,.02,1.25,b0+h,b0+h+1.75,CREPI,'#d9d4c8');
  // sous-face et bandeau du toit
  O.b(-.4,L+.8,.0,1.5,b0+14.1,b0+14.28,CREPI,'#e6e2d8');O.b(-.4,L+.8,1.42,1.52,b0+14.12,b0+15.42,CREPI,'#dedad0');
  // terrasse : muret blanc, piliers, lisses de bois, jardinières fleuries, panneau du restaurant
  {const k=5,g=u=>Math.min(sol(M,u,k-.3),1670.12),T=1670.75;for(const[a,z]of[[5,8],[8,13]]){O.b(a,z-a,k-.12,k+.08,Math.min(g(a),g(z))-.4,T,CREPI,'#e6e3db');neige(M,a,z-a,k-.12,k+.08,T,.07);X.pots(M,a+.4,z-a-.8,k-.02,T+.02,[.26,.17,[.62,.55,.3]])}for(const u of[5,8,13])O.b(u-.14,.28,k-.17,k+.13,g(u)-.4,T+.35,CREPI,'#efece5');
   for(const[a,z]of[[13.2,17]])for(const v of[.45,.9])O.b(a,z-a,k-.05,k+.02,g(a)+v,g(a)+v+.09,BOIS,'#8a5a38');for(const u of[15.1,16.95])O.b(u,.09,k-.06,k+.03,g(u)-.3,g(u)+1.05,BOIS,'#8a5a38');
   X.ensV(M.V(8.6,1670.18,k+.09),M.V(11.6,1670.18,k+.09),M.V(11.6,1670.72,k+.09),M.V(8.6,1670.72,k+.09),['vy_ital']);X.choc(M,[[5,k],[17,k]],1669.4,1671)}},
 // ================================================ 742 / 2728 : commerces sous la terrasse courbe
 xa_commerces(){graine(7421);const P=[[-1424.9,-1364.4],[-1416.9,-1357.5],[-1413.1,-1354.4],[-1410,-1349.4],[-1408.4,-1343.1],[-1408.75,-1336.9]],BL='#eceae4',GB='#6a4a3c';
  for(let i=5;i>0;i--){const M=repere(P[i],P[i-1]),l=M.L,O=outils(K,M),y=mm(sol(M,l/2,1),sol(M,.4,1),sol(M,l-.4,1))+.06,en=(u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
   O.b(-.05,l+.1,-.3,.55,1674.62,1676.1,CREPI,BL);neige(M,0,l,-.2,.45,1676.1,.06);for(const h of[.36,.74])tube([M.V(-.05,1676.1+h,.2),M.V(l+.05,1676.1+h,.2)],.028,GB,0,6);for(let j=0;j<=Math.round(l/1.6);j++)O.b(Math.min(l-.04,j*1.6),.04,.18,.22,1676.1,1676.86,METAL,GB);
   if(i===5){O.b(-.05,l+.1,-.2,.5,1671,1674.64,CREPI,BL);continue}
   const CA={4:'#6b4a34',3:'#1d2024',2:'#1d2024',1:'#7a5238'}[i],n=Math.max(1,Math.round(l/2.1));
   for(let j=0;j<n;j++){O.b(l*j/n-.1,.2,.02,.2,y-.6,1674.62,i===4?BOIS:CIMENT,i===4?CA:'#d6d3ca');baie(O,l*j/n+.12,l/n-.24,y+.25,2.15,CA,{k:.03,n:2,sd:.03});O.b(l*j/n+.1,l/n-.2,.02,.12,y-.6,y+.25,i===4?BOIS:CIMENT,i===4?'#7a5840':'#8d8880')}
   if(i===4){// L'Edelweiss : panneau clair, store rayé du comptoir de bois, banc
    O.b(1.1,2.8,.55,.63,1674.75,1675.62,METAL,'#e4e2dc');en(1.12,2.76,1674.77,1675.6,.636,'xa_edel');
    const g=mm(sol(M,.8,1.6),sol(M,3,1.6));O.b(.3,2.9,.35,1.25,g-.4,g+1.05,BOIS,'#8a6444');O.b(.2,3.1,.3,1.42,g+1.05,g+1.12,BOIS,'#a27a54');O.ais(.32,2.86,g+.05,.95,1.28,'#94694a',.13,.03);
    for(let j=0;j<10;j++){const a=.15+j*.32;T2(M.V(a,g+2.0,1.75),M.V(a+.32,g+2.0,1.75),M.V(a+.32,g+2.42,.5),M.V(a,g+2.42,.5),CREPI,lin(j%2?'#e8e4da':'#b9ab96'));T2(M.V(a,g+1.84,1.75),M.V(a+.32,g+1.84,1.75),M.V(a+.32,g+2.0,1.75),M.V(a,g+2.0,1.75),CREPI,lin(j%2?'#e8e4da':'#b9ab96'))}for(const u of[.22,3.26])O.b(u,.07,1.62,1.69,g-.3,g+2.02,BOIS,'#8a6444');X.choc(M,[[.2,.4],[.2,1.4],[3.3,1.4],[3.3,.4]],g-.3,g+1.1);
    const q=sol(M,4.6,1.5);O.b(3.8,1.7,1.0,1.4,q+.42,q+.48,BOIS,'#9a7350');O.b(3.8,1.7,.94,1.0,q+.55,q+.9,BOIS,'#9a7350');for(const u of[3.95,5.25])O.b(u,.1,1.0,1.36,q-.2,q+.42,BOIS,'#6d4c34')}
   if(i===3){O.b(.3,l-.6,.55,.63,1674.72,1675.72,METAL,'#17191c');en(.32,l-.64,1674.76,1675.7,.636,'xa_alti')}
   if(i===2){O.b(.15,4.1,.55,.64,1674.72,1675.6,METAL,'#202228');en(.2,4.0,1674.76,1675.56,.646,'vs_precision')}
   if(i===1){O.b(1.6,5.5,.55,.62,1674.78,1675.45,METAL,'#8a4f3a');en(1.6,5.5,1674.78,1675.45,.64,'vs_crep');
    const g=y+.2,BO='#b07a40';O.b(3.2,6.6,.6,3.4,g-.9,g+.1,BOIS,'#8a6a4c');pas(M,3.2,6.6,.6,3.4,g+.1);const G=fil([M.at(3.25,3.36),M.at(9.76,3.36),M.at(9.76,.7)]);garde(G,0,G.L,g+.1,{c:BO,h:.95,p:.24,r:.7,pot:1.7,des:.05});X.choc(M,[[3.2,3.4],[9.8,3.4],[9.8,.6]],g-.5,g+1)}}
  // mur blanc qui file au sud en longeant la rue ; son dessus rejoint le terrain
  {const M=repere([-1411.5,-1324],[-1408.9,-1336.9]),O=outils(K,M),n=9,l=M.L,t=u=>Math.max(1674.6+1.5*Math.min(1,u/l*1.5),sol(M,u,-.6)+.12),T=u=>u>l-.01?1676.1:t(u);for(let i=0;i<n;i++){const a=l*i/n,b=l*(i+1)/n,g=mm(sol(M,a,.4),sol(M,b,.4))-.4;O.b(a,b-a,-.3,0,g,T(a),CREPI,BL,g,T(b));O.b(a,b-a,-.34,.05,T(a)-.02,T(a)+.07,CIMENT,'#d5d2c8',T(b)-.02,T(b)+.07)}neige(M,.1,l-.2,-.3,0,T(l/2)+.07,.06);
   const w=l*.62,g=sol(M,w,.3);if(T(w)-g>1.7){O.b(w-.06,.82,0,.03,g+.94,g+1.66,CIMENT,'#cfccc2');O.fen(w,.7,g+1,.6,.07,'#5a4a40',{v:1})}X.choc(M,[[0,0],[l,0]],sol(M,l/2,.4)-1,1676.2)}},
 // ================================================ carrefour devant la tour : îlots de pierre fleuris, cycliste jaune, clôture du triangle d'herbe
 xa_carrefour(){graine(7301);
  const bac=(p,h,k)=>{const c=[p.reduce((a,b)=>a+b[0],0)/p.length,p.reduce((a,b)=>a+b[1],0)/p.length],T=K.hAt(...c)+h,q=[...p,p[0]],s=q.reduce((a,[x,z],i)=>i?a+q[i-1][0]*z-x*q[i-1][1]:0,0);murP(s>0?q.slice().reverse():q,h,{jo:'#b4aea1',ta:[.36,.2],cs:['#8f8b83','#a39e94','#7c7871','#99938a'],e:.05,T});const y=T-.07;for(let i=1;i<q.length;i++)vers(Q,[[c[0],y,c[1]],[q[i-1][0],y,q[i-1][1]],[q[i][0],y,q[i][1]],[c[0],y,c[1]]].slice(0,3).concat([[c[0],y,c[1]]]),[0,1,0],CIMENT,lin('#4d4234'));
   for(const[f,z]of[[.72,14],[.35,7]])for(let i=0;i<z;i++){const t=i/z*p.length,a=p[Math.floor(t)],b=p[(Math.floor(t)+1)%p.length],u=t%1,x=c[0]+(a[0]+(b[0]-a[0])*u-c[0])*f,w=c[1]+(a[1]+(b[1]-a[1])*u-c[1])*f;X.pots({V:(s,y,e)=>[x+s,y,w+e],at:(s,e=0)=>[x+s,w+e]},-.1,.2,0,y,[.3+.2*rn(),.22,k[i%k.length]])}return[c,y]};
  const[c,y]=bac([[-1401.75,-1353.3],[-1401.2,-1354.55],[-1399.8,-1354.7],[-1398.85,-1353.8],[-1399.2,-1352.7],[-1400.7,-1352.45]],.72,[[1.5,1.3,.25],[.34,.5,.2],[.8,.7,1.3],[.4,.56,.22]]);
  bac([[-1399,-1356.65],[-1398.35,-1357.3],[-1397.25,-1356.95],[-1397.05,-1356],[-1397.95,-1355.45],[-1398.85,-1355.75]],.7,[[.36,.55,.22],[.9,1,.75],[.42,.6,.25]]);
  // cycliste jaune en silhouette, vu de profil depuis la voie 27
  {const J='#e3b21c',d=[.15,.989],p=(a,h)=>[c[0]+d[0]*a,y+h,c[1]+d[1]*a],R=(a,h,rx,ry,e)=>{const n=14;tube([...Array(n+1)].map((_,i)=>p(a+Math.cos(i/n*6.2832)*rx,h+Math.sin(i/n*6.2832)*ry)),e,J,0,5)};
   R(.05,.42,.24,.42,.035);tube([p(.05,-.25),p(.05,.42)],.03,J,0,5);tube([p(.12,.5),p(.2,.85),p(-.02,1.12)],.06,J,0,6);tube([p(0,.42),p(-.1,.8),p(-.08,1.15)],.065,J,0,6);tube([p(-.05,1.1),p(-.1,1.35),p(-.02,1.62)],.105,J,0,7);tube([p(-.02,1.58),p(.2,1.3),p(.33,1.02)],.042,J,0,6);tube([p(.02,1.66),p(.05,1.76)],.05,J,0,6);tube([p(.0,1.74),p(.1,1.96)],.09,J,0,7)}
  // clôture de rondins du triangle et petit panneau de bois à deux poteaux
  cloture([[-1391.9,-1350.6],[-1393.8,-1350.1],[-1395.4,-1348.7],[-1396.4,-1346.8],[-1397.3,-1344.6]],{c:'#7d6f60',hs:[.4,.78],po:.95,p:1.9,r:.06,h:.95});
  {const M=repere([-1395.3,-1347.3],[-1394.1,-1348.3]),g=mm(sol(M,0),sol(M,M.L));for(const u of[0,M.L-.12])M.b(u,.12,-.06,.06,g-.4,g+2.3,BOIS,'#5a3d30');M.b(.1,M.L-.2,-.03,.03,g+1.72,g+2.12,BOIS,'#6a4330');M.ens(.12,M.L-.24,g+1.74,g+2.1,.036,['xa_valb']);X.choc(M,[[0,0],[M.L,0]],g-.3,g+2.2)}},
 }};
