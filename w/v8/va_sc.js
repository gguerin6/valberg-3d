// Valberg, secteur SC : rue Saint-Jean, centre et est (chapelle, jardin du 687, îlots, bout du 1025, Val' Fit, 1210, 975, caisse du parc).
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, la photo aérienne et le laser pour les places.
// Boîte à outils reprise de va_xa.js.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;const ST=1;
export const R={sc_fit:[0,0,300,36]};export const H=38;
export const dessine=(g,Y)=>{g.save();g.fillStyle='#4b2e24';g.fillRect(0,Y,300,36);g.fillStyle='#e6e0d6';g.textAlign='center';g.textBaseline='middle';g.font='700 25px Arial,sans-serif';g.fillText("V A L '  F I T",118,Y+19,210);g.lineWidth=4;g.strokeStyle='#e6e0d6';g.beginPath();g.moveTo(244,Y+18);g.lineTo(284,Y+18);g.moveTo(272,Y+9);g.lineTo(285,Y+18);g.lineTo(272,Y+27);g.stroke();g.restore()};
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
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,5)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,5)}};
 const cloture=(p,o={},g=lisses)=>{const W=chemin(p),y=s=>K.hAt(...W.at(s));g(W,.05,W.L-.05,y,o);for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+(o.h??1.05))}return W};
 const gazon=(p,e,k='#4b5f2e')=>{const x0=Math.min(...p.map(q=>q[1])),x1=Math.max(...p.map(q=>q[1]));for(let z=x0;z<x1;z+=.7){const c=z+.35,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[a,z+.7],[b,z+.7],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+e,z]),11,sc(lin(k),.9+.2*rn()))}}}};
 const rocher=(W,s,y,e,a,b,c,k)=>{const R=[[-.9,-.34],[-.5,-.9],[.24,-.98],[.88,-.55],[1,.2],[.44,.86],[-.36,.9],[-1,.36]],H=[.36,.6,.44,.26,.32,.48,.6,.5],C=[[-.66,-.14,.84],[-.24,-.36,1],[.3,-.32,.72],[.54,.04,.5],[.14,.36,.64],[-.34,.28,.93]],q=[0,1,2,3,3,4,5,0],o=rn()*.5-.25,j=()=>.94+.12*rn(),at=(u,w,h)=>W.V(s+(u*Math.cos(o)-w*Math.sin(o))*a,y-b+2*b*h,e+(u*Math.sin(o)+w*Math.cos(o))*c),
   B=R.map(p=>at(p[0]*.96,p[1]*.96,-.12)),M=R.map((p,i)=>at(p[0]*.93*j(),p[1]*.93*j(),H[i]*j())),T=C.map(p=>at(p[0]*j(),p[1]*j(),p[2])),m=at(0,0,.35),f=(x,y,z)=>vers(Q,[x,y,z,z],[0,1,2].map(i=>(x[i]+y[i]+z[i])/3-m[i]),PIERRE,sc(k,.8+.34*rn()));
  for(let i=0;i<8;i++){const n=(i+1)%8;f(B[i],B[n],M[n]);f(B[i],M[n],M[i]);f(M[i],M[n],T[q[i]]);if(q[n]!==q[i])f(M[n],T[q[n]],T[q[i]])}f(T[0],T[1],T[5]);f(T[1],T[4],T[5]);f(T[1],T[2],T[4]);f(T[2],T[3],T[4])};
 const arcade=(M,O,u0,u1,k,y0,y1,L,c,p=.4)=>{const V=M.V;let x=u0;const N=10;for(const[u,w,yn,fl]of L){if(u>x)face(M,x,u-x,y0,y1,k,ST,c);const a=t=>yn+fl*Math.sqrt(Math.max(0,1-(2*t-1)**2));joue(M,u,k-p,k,y0,yn,-1,ST,c);joue(M,u+w,k-p,k,y0,yn,1,ST,c);
   for(let j=0;j<N;j++){const s=j/N,t=(j+1)/N,A=u+w*s,B=u+w*t,ya=a(s),yb=a(t);quad(V(A,ya,k),V(B,yb,k),V(B,y1,k),V(A,y1,k),ST,H(c));Q(V(B,yb,k-p),V(B,yb,k),V(A,ya,k),V(A,ya,k-p),CIMENT,sc(lin(c),.75));if(fl>.1){const e=(X,Y)=>[u+w/2+(X-u-w/2)*1.12,yn+(Y-yn)*1.24+.02],q=e(A,ya),r=e(B,yb);Q(V(A,ya,k+.02),V(B,yb,k+.02),V(r[0],r[1],k+.02),V(q[0],q[1],k+.02),PIERRE,sc(lin(c),.85+.3*rn()))}}x=u+w}if(u1>x)face(M,x,u1-x,y0,y1,k,ST,c)};
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
 const corps=(W,f,ep,l,c,e=0)=>{const k=lin(c),U=coupes(W,2.4),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 const pierre=(W,p,e,k,h)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=1;i<n;i++){if(i===2&&!h)continue;const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
 const appareil=(W,f,w,h,e,cs)=>{w*=1.25;h*=1.12;const T=s=>f.t(s)-.02;let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,T(s)-f.b(s));const n=Math.max(1,Math.round(m/h));for(let j=0;j<n;j++){let s=-(j%2)*w*.4*rn();while(s<W.L-.04){let l=w*(.6+.9*rn());if(W.L-s-l<w*.35)l=W.L-s;const a=Math.max(0,s)+.012,b=Math.min(W.L,s+l)-.012;s+=l;if(b-a<.06)continue;const Y=(u,v)=>T(u)-m+m*v/n+.03*Math.sin(u*2.3+j*1.7)*(v>0&&v<n?1:0),lo=(u,v)=>Math.max(f.b(u),Y(u,v)),y0=lo(a,j)+.012,y1=lo(b,j)+.012,y2=Y(b,j+1)-.012,y3=Y(a,j+1)-.012;if(y2-y1<.05||y3-y0<.05||Math.max(y2,y3)<K.hAt(...W.at((a+b)/2,.3)))continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
    pierre(W,[[a+.7*r(),y0+.3*r()],[b-.7*r(),y1+.3*r()],[b-.4*r(),y2-.6*r()],[a+.6*r(),y3-.4*r()]],e*(.7+.6*rn()),sc(lin(cs[rn()*cs.length|0]),.82+.36*rn()),j>n-2)}}};
 const neigeW=(W,f,e0,e1)=>{const U=coupes(W,1.2),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
 const heurt=(p,W,f,h)=>{for(let i=1;i<p.length;i++){const a=W.S[i-1],b=W.S[i];X.choc(W0,[p[i-1],p[i]],Math.min(f.b(a),f.b(b)),Math.max(f.t(a),f.t(b))+h)}};
 // mur en pierre du jeu (couche 1), dessus maçonné
 const maconne=(W,f,ep,c)=>{const k=lin(c),h=lin('#575249'),U=coupes(W,2.4),q=(...p)=>K.quad(...p,1,k);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A),W.V(b,B),W.V(b,D),W.V(a,C));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep));Q(W.V(a,C),W.V(b,D),W.V(b,D,-ep),W.V(a,C,-ep),CIMENT,h)}
  const L=W.L;q(W.V(0,f.b(0),-ep),W.V(0,f.b(0)),W.V(0,f.t(0)),W.V(0,f.t(0),-ep));q(W.V(L,f.b(L)),W.V(L,f.b(L),-ep),W.V(L,f.t(L),-ep),W.V(L,f.t(L)))};
 const murP=(p,h,o={})=>{const W=chemin(p),f=profil(W,h);if(o.T)f.t=()=>o.T;maconne(W,f,.42,o.ps??'#9a8f80');if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.07};corps(W,g,.48,CIMENT,o.co,.09)}neigeW(W,s=>f.t(s)+(o.co?.07:0),-.44,.04);heurt(p,W,f,o.bar?1:.05);return[W,f]};
 const joue=(M,u,k0,k1,y0,y1,s,l,c,t1=y1)=>{const p=[M.V(u,y0,k0),M.V(u,y0,k1),M.V(u,t1,k1),M.V(u,y1,k0)];if(s<0)p.reverse();quad(...p,l,H(c))};
 // quadrilatère tourné du bon côté : n = direction vers laquelle il regarde
 const vers=(f,p,n,...r)=>{const e=[0,1,2].map(i=>p[2][i]-p[0][i]),h=[0,1,2].map(i=>p[3][i]-p[1][i]),v=[e[1]*h[2]-e[2]*h[1],e[2]*h[0]-e[0]*h[2],e[0]*h[1]-e[1]*h[0]];f(...(v[0]*n[0]+v[1]*n[1]+v[2]*n[2]<0?[p[1],p[0],p[3],p[2]]:p),...r)};
 // ---- outils propres à ce secteur
 // nappe tendue entre deux lignes : A devant, B derrière, altitudes fa et fb
 const nappe=(A,B,fa,fb,l,c)=>{const a=chemin(A),b=chemin(B),N=Math.max(1,Math.round(a.L/1.6)),P=(W,t,f)=>{const q=W.at(W.L*t);return[q[0],f(...q),q[1]]};for(let i=0;i<N;i++)vers(K.quad,[P(a,i/N,fa),P(a,(i+1)/N,fa),P(b,(i+1)/N,fb),P(b,i/N,fb)],[0,1,0],l,sc(lin(c),.9+.2*rn()))};
 // grillage vert à piquets fins
 const grillage=(p,h0,h1,c='#33573f')=>{const W=chemin(p),y=s=>K.hAt(...W.at(s)),n=Math.max(1,Math.round(W.L/2.2)),k=lin(c);for(let i=0;i<=n;i++){const s=.05+(W.L-.1)*i/n;tube([W.V(s,y(s)+h0-.3),W.V(s,y(s)+h1+.04)],.022,c,0,5)}
  fin(()=>{for(let i=0;i<n;i++){const a=W.L*i/n,b=W.L*(i+1)/n,A=y(a),B=y(b),e=.006;for(let j=0;j<4;j++){const h=h0+(h1-h0)*j/3;T2(W.V(a,A+h-e),W.V(b,B+h-e),W.V(b,B+h+e),W.V(a,A+h+e),METAL,k)}for(let j=1;j<5;j++){const s=a+(b-a)*j/5,Y=A+(B-A)*j/5;T2(W.V(s-e,Y+h0),W.V(s+e,Y+h0),W.V(s+e,Y+h1),W.V(s-e,Y+h1),METAL,k)}}});
  for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+h1)}};
 // disque vertical tourné vers le dehors du repère (s=1) ou vers l'arrière (s=-1)
 const disque=(M,u,y,k,r,c,s=1)=>{const n=12,p=i=>{const a=i/n*6.2832;return M.V(u+Math.sin(a)*r,y+Math.cos(a)*r,k)},d=[M.o[0]*s,0,M.o[1]*s];for(let i=0;i<n;i+=2)vers(Q,[M.V(u,y,k),p(i),p(i+1),p(i+2)],d,METAL,lin(c))};
 // mur plan entre deux points : base et dessus aux deux bouts
 const voileL=(a,b,e,ya,yb,ta,tb,l,c)=>{const M=repere(a,b),L=M.L,V=M.V,k=lin(c),q=(p,n)=>vers(Q,p,n,l,k),o=[M.o[0],0,M.o[1]],d=[M.D[0],0,M.D[1]];q([V(0,ya,e/2),V(L,yb,e/2),V(L,tb,e/2),V(0,ta,e/2)],o);q([V(0,ya,-e/2),V(L,yb,-e/2),V(L,tb,-e/2),V(0,ta,-e/2)],o.map(v=>-v));q([V(0,ta,e/2),V(L,tb,e/2),V(L,tb,-e/2),V(0,ta,-e/2)],[0,1,0]);q([V(L,yb,e/2),V(L,yb,-e/2),V(L,tb,-e/2),V(L,tb,e/2)],d);q([V(0,ya,e/2),V(0,ya,-e/2),V(0,ta,-e/2),V(0,ta,e/2)],d.map(v=>-v));X.choc(M,[[0,0],[L,0]],Math.min(ya,yb),Math.max(ta,tb));return M};
 const droit={V:(x,y,z)=>[x,y,z]};
 return{
 // ================================================ îlot de la chapelle : rocher, stèle, panneaux, panneau à lames brunes, muret du parking
 sc_ilot(){graine(68801);
  murP([[-1477.2,-1456.4],[-1481.2,-1457],[-1487.6,-1459],[-1494.8,-1461],[-1500.4,-1461.4],[-1503.6,-1460.6],[-1506,-1458.6],[-1506.4,-1455.8],[-1504.4,-1453.4],[-1498,-1448.6],[-1490.4,-1441.8]],[[0,.45],[20,.5],[27,.72],[32,.82],[56,.82]],{ta:[.55,.3],cs:GRIS,co:'#5f5a50'});
  murP([[-1478.2,-1451.3],[-1484.2,-1452.6],[-1489.2,-1453.2],[-1491.8,-1452.5],[-1492.8,-1451],[-1492.2,-1449.2],[-1490.4,-1447.2],[-1488.2,-1446]],[[0,.55],[8,.68],[20,.68]],{ta:[.5,.26],cs:GRIS,co:'#625d52'});
  gazon([[-1484.2,-1452.3],[-1489.2,-1452.9],[-1491.5,-1452.2],[-1492.4,-1451],[-1491.9,-1449.5],[-1490.1,-1447.5],[-1488.6,-1448.6],[-1486.6,-1450.6]],.46,'#4c6a2c');
  rocher(droit,-1496.4,K.hAt(-1496.4,-1454.4)+.6,-1454.4,.92,.6,.64,lin('#463f37'));
  // stèle de pierre dans le massif
  {const M=repere([-1482.07,-1449.32],[-1481.53,-1448.68]),O=outils(K,M),y=K.hAt(-1481.8,-1449)+.15;O.b(0,.84,-.3,0,y-.3,y+1.22,PIERRE,'#978d7b');O.b(.07,.7,-.26,-.04,y+1.22,y+1.34,PIERRE,'#a0967f');O.b(.2,.44,0,.02,y+.66,y+1.0,METAL,'#cfcabb');X.choc(M,[[0,-.15],[.84,-.15]],y-.3,y+1.3)}
  // panneau blanc entre deux montants rouges, borne rouge
  {const M=repere([-1486.86,-1457.24],[-1486.53,-1456.56]),y=K.hAt(-1486.7,-1456.9)+.3;for(const u of[0,.68])M.b(u,.08,-.06,.06,y-.4,y+2.02,METAL,'#a3262c');M.b(.08,.6,-.035,.035,y+.12,y+1.98,METAL,'#d9d8d2');fin(()=>{for(const s of[-1,1])for(const[a,b,c]of[[.35,.75,'#7d8288'],[.95,1.35,'#8f9398'],[1.6,1.85,'#a3262c']])M.b(.16,.44,Math.min(s*.036,s*.042),Math.max(s*.036,s*.042),y+a,y+b,METAL,c)});X.choc(M,[[0,0],[.76,0]],y-.4,y+2)}
  {const M=repere([-1483.1,-1456.7],[-1482.9,-1456.5]),y=K.hAt(-1483,-1456.6)+.25;M.b(0,.2,-.1,.1,y-.4,y+.24,METAL,'#d9d8d2');M.b(0,.2,-.1,.1,y+.24,y+1.95,METAL,'#a3262c')}
  // panneau directionnel : lames brunes entre deux poteaux carrés
  {const M=repere([-1481.7,-1436.72],[-1482.3,-1435.68]),y=K.hAt(-1482,-1436.2)+.24,B='#43291f';for(const u of[-.09,1.2])M.b(u,.09,-.05,.05,y-.4,y+3.35,METAL,'#4a2d25');for(let i=0;i<14;i++)M.b(0,1.2,-.022,.022,y+1.2+i*.142,y+1.2+i*.142+.126,METAL,va(B,.12));X.choc(M,[[0,0],[1.2,0]],y-.4,y+3)}
  // muret de pierre bas entre les places et la pelouse de la chapelle
  const p=[[-1479.6,-1437],[-1475,-1433.4],[-1470,-1429.8],[-1460.4,-1422.7]],[W,f]=murP(p,.68,{ta:[.62,.28],cs:GRIS});
  nappe(p,[[-1479.6,-1438.3],[-1475.5,-1436.9],[-1470,-1435],[-1469.3,-1432.7],[-1460.3,-1429.5]],(x,z)=>K.hAt(x,z)+.6,(x,z)=>K.hAt(x,z)+.64,11,'#4d6630')},
 // ================================================ jardin du 687 : allée fermée par une barrière, muret, grillage, lisse au bord des places
 sc_jardin(){graine(68702);
  murP([[-1459.3,-1422.1],[-1455.4,-1424.1],[-1450.8,-1425.9],[-1449.1,-1427.1],[-1448.4,-1428.9],[-1447.9,-1430.6]],[[0,.55],[9,.62],[14,.7]],{ta:[.58,.26],cs:GRIS});
  grillage([[-1459.4,-1422.35],[-1455.5,-1424.35],[-1450.9,-1426.15],[-1449.35,-1427.25],[-1448.65,-1428.95],[-1448.15,-1430.6]],.5,1.45);
  // barrière rouge et blanche, deux disques
  {const M=repere([-1459.85,-1422.35],[-1456.65,-1419.25]),L=M.L,y=K.hAt(-1458.2,-1420.8)+.24,R_='#a02a2c',B='#d8d5cd';for(const u of[0,L-.12])for(let i=0;i<5;i++)M.b(u,.12,-.06,.06,i?y+.27*i:y-.4,y+.27*(i+1),METAL,i%2?B:R_);for(let i=0;i<6;i++)M.b(.12+(L-.24)*i/6,(L-.24)/6,-.03,.03,y+.95,y+1.03,METAL,i%2?B:R_);M.b(.12,L-.24,-.025,.025,y+.45,y+.5,METAL,'#6d7470');for(let i=1;i<6;i++)M.b(.12+(L-.24)*i/6-.02,.04,-.02,.02,y+.5,y+.95,METAL,'#6d7470');
   for(const[u,c]of[[1.45,0],[2.65,1]]){M.b(u-.02,.04,-.02,.02,y+.5,y+1,METAL,'#6d7470');if(c){disque(M,u,y+.78,.05,.21,R_);M.b(u-.13,.26,.052,.056,y+.75,y+.81,METAL,B)}else{disque(M,u,y+.78,.05,.21,R_);disque(M,u,y+.78,.054,.16,'#274a8c');fin(()=>Q(M.V(u-.13,y+.88,.057),M.V(u-.1,y+.91,.057),M.V(u+.13,y+.68,.057),M.V(u+.1,y+.65,.057),METAL,lin(R_)))}disque(M,u,y+.78,.045,.21,'#8f9492',-1)}
   X.choc(M,[[0,0],[L,0]],y-.4,y+1.1)}
  // lisse de rondin, grillage bas derrière, clôture brune du pré
  cloture([[-1456.5,-1418.9],[-1446,-1411.2],[-1433.4,-1401.8],[-1424.9,-1394.3]],{c:'#84745f',hs:[1.16],po:1.34,p:2.5,r:.07,h:1.3});
  grillage([[-1456.3,-1419.4],[-1445.8,-1411.75],[-1433.1,-1402.3],[-1424.8,-1394.95]],.12,1.0);
  cloture([[-1424.7,-1394.4],[-1419,-1400.9],[-1415.8,-1409],[-1414.8,-1413]],{c:'#5a4839',hs:[.5,.95],po:1.12,p:2.3,r:.055})},
 // ================================================ devant de Sport 2000 : montants des deux stores, vasque de terre cuite ; grand panneau de planches au bord du pré
 sc_sport(){graine(72601);for(const[x,z]of[[-1445.9,-1388.6],[-1448.75,-1389.55],[-1449.05,-1389.75],[-1451.1,-1391.43]]){const y=K.hAt(x,z)+.24;tube([[x,y-.1,z],[x,y+1.72,z]],.028,'#b9b8b1',0,6)}
  {const x=-1442.8,z=-1387.7,y=K.hAt(x,z)+.24;tube([[x,y,z],[x,y+.18,z]],.24,'#8f5136',0,10);tube([[x,y+.18,z],[x,y+.5,z]],.36,'#9b5a3c',0,10);X.pots(repere([x-.25,z],[x+.25,z]),0,.5,0,y+.5,[.35,.25,[1,1.25,.7]])}},
 sc_carrefour(){graine(22202);
  // barrière levante de l'allée de la tour (photo e36af70d)
  {const M=repere([-1425.15,-1365.72],[-1429.3,-1366.22]),y=K.hAt(-1425.3,-1365.7)+.02;M.b(0,.32,-.16,.16,y-.3,y+1.12,METAL,'#3a3a3c');M.b(-.55,.09,-.05,.05,y-.3,y+1.0,METAL,'#d9d6cf');M.b(-.56,.11,-.06,.06,y+.82,y+.92,METAL,'#a83230');M.b(.3,3.7,-.05,.05,y+.94,y+1.03,METAL,'#eceae6');M.b(3.92,.09,-.05,.05,y-.3,y+.98,METAL,'#d9d6cf');X.choc(M,[[0,0],[4,0]],y-.3,y+1.1)}
  
  // grand panneau sombre de planches entre deux poteaux, derrière les voitures
  {const M=repere([-1410.75,-1386.3],[-1410.45,-1383.7]),L=M.L,y=1671.9,D_='#352b25';for(const u of[.5,1.86]){M.b(u,.13,.03,.16,K.hAt(...M.at(u,.1))-.4,y+4.2,BOIS,'#2a211d');M.b(u,.13,-.16,-.03,y+1.4,y+3.8,BOIS,'#2a211d')}for(let i=0;i<11;i++)M.b(0,L,-.03,.03,y+1.55+i*.19,y+1.55+i*.19+.18,BOIS,va(D_,.22));X.choc(M,[[.5,.1],[2,.1]],y-.6,y+4)}
  // rondins couchés au pied du talus, îlot planté devant le débouché de la rue
  {const W=chemin([[-1418.2,-1389.2],[-1409.6,-1383.9],[-1401.2,-1378.7],[-1393.4,-1373.9]]),n=9;for(let i=0;i<n;i++){const a=W.L*i/n+.06,b=W.L*(i+1)/n-.06,h=s=>K.hAt(...W.at(s))+.36;tube([W.V(a,h(a)),W.V(b,h(b))],.12,va('#7f6c56',.2),0,7)}}
  const z=[[-1382.4,-1347],[-1380,-1346.3],[-1377.7,-1344.8],[-1375,-1342.4],[-1372.5,-1339.9],[-1375.9,-1338.8],[-1378.4,-1339.5],[-1380.6,-1340.8],[-1382.2,-1342.6],[-1383,-1344.6]];gazon(z,.33,'#56602f');cloture([...z,z[0]],{c:'#8a7b66',hs:[.12,.55],po:.62,p:2.1,r:.08,h:.6})},
 // ================================================ 1025, bout est : rampe des garages, grand mur blanc, portillon, mur de pierre sous la haie
 sc_genhome(){graine(10252);const M=repere([-1352.565,-1354.574],[-1352.565+.7558,-1354.574+.6548]),A=M.at(73.3,2),B=[-1302.35,-1298.75],W='#dedbd2';
  const N=voileL(B,A,.28,1663.2,1662.7,1667.55,1668.7,CREPI,W);// du trottoir vers la maison ; pied évasé du côté de la rue
  {const V=N.V,k=lin(W);for(const e of[-.14,.14])vers(Q,[V(-.55,1663.3,e),V(0,1663.3,e),V(0,1667.55,e),V(-.02,1667.55,e)],[N.o[0]*e,0,N.o[1]*e],CREPI,k);vers(Q,[V(-.55,1663.3,-.14),V(-.55,1663.3,.14),V(-.02,1667.55,.14),V(-.02,1667.55,-.14)],[-N.D[0],.2,-N.D[1]],CREPI,k)}
  for(const s of[2.3,4.5])N.b(s,.2,-.2,.2,1667.5,1668.6,BOIS,'#2e2320');
  // sol de béton de la rampe
  {const a0=M.at(70.5,2.03),a1=M.at(73.05,2.05),b0=M.at(70.95,8.75),b1=[-1302.6,-1299.2],p=(i,j)=>{const u=i/3,v=j/6,x=(a0[0]*(1-u)+a1[0]*u)*(1-v)+(b0[0]*(1-u)+b1[0]*u)*v,z=(a0[1]*(1-u)+a1[1]*u)*(1-v)+(b0[1]*(1-u)+b1[1]*u)*v;return[x,K.hAt(x,z)+.3,z]};for(let i=0;i<3;i++)for(let j=0;j<6;j++)vers(K.quad,[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],[0,1,0],9,sc(lin('#8f8c85'),.93+.12*rn()))}
  // deux portes au fond de la rampe
  for(const[u,w,y0,H,c]of[[69.05,1.15,1663.5,2.1,'#3b2a22'],[71.0,1.5,1663.3,2.2,'#5c2a20']]){M.b(u-.08,w+.16,1.95,2.0,y0,y0+H+.08,BOIS,'#2c201b');const n=Math.round(w/.3);for(let i=0;i<n;i++)M.b(u+w*i/n+.01,w/n-.02,2.0,2.03,y0+.03,y0+H,BOIS,va(c,.14))}
  // banquette basse à chaperon gris au pied du mur, murets de la rampe
  {const a=M.at(73.0,2.1),b=[-1302.55,-1299.35];voileL(a,b,.4,1662.8,1663.3,1665.25,1664.72,CREPI,W);voileL([a[0],a[1]],b,.46,1665.25,1664.72,1665.33,1664.8,CIMENT,'#8f8b82')}
  {const a=M.at(70.35,2.0),b=M.at(70.75,8.7);voileL(a,b,.42,1663,1663.4,1664.95,1664.5,CREPI,'#c9c5bb');voileL(a,b,.5,1664.95,1664.5,1665.03,1664.58,CIMENT,'#8f8b82')}
  voileL(M.at(66.2,8.3),M.at(70.5,8.5),.3,1663.4,1663.4,1664.62,1664.55,CIMENT,'#a9a59b');
  // portillon de lames claires
  {const G=repere([-1302.2,-1298.35],[-1301.75,-1297.3]),y=K.hAt(-1302,-1297.8)+.1;for(let i=0;i<8;i++)G.b(.06+i*.128,.1,-.02,.02,y+.08,y+1.3+.05*Math.sin(i),BOIS,va('#a5743f',.14));for(const h of[.3,1.0])G.b(.02,1.1,-.05,-.02,y+h,y+h+.09,BOIS,'#8f6334');X.choc(G,[[0,0],[1.1,0]],y-.2,y+1.3)}
  murP([[-1301.65,-1297.25],[-1301.4,-1296],[-1300.75,-1295.45],[-1297.4,-1294.35],[-1294.4,-1292.95]],[[0,1.9],[3,1.9],[5.5,1.45],[8.5,1.15]],{ta:[.6,.3],cs:['#7f796c','#6d685d','#8f8878','#5f5b51']});
  fin(()=>{for(const[x,z]of[[-1300.05,-1294.75],[-1300.5,-1292.75]]){const y=K.hAt(x,z)+.2;tube([[x,y,z],[x,y+.55,z]],.05,'#d9d6cf',0,6);tube([[x,y+.55,z],[x,y+.72,z]],.055,'#a02a2c',0,6);tube([[x,y+.72,z],[x,y+.86,z]],.053,'#d9d6cf',0,6)}});rocher(droit,-1302.6,K.hAt(-1302.6,-1293.6)+.36,-1293.6,.26,.24,.2,lin('#8b867b'))},
 // ================================================ chemin d'herbe à l'est de la tour : deux ornières, talus, terre-plein de la haie taillée (photo b1925e77, altitudes calées sur elle)
 sc_levee(){graine(22001);
  const W=chemin([[-1301.6,-1294.4],[-1298,-1293.2],[-1294.9,-1291.8],[-1291.2,-1290],[-1286.5,-1288.4],[-1281.3,-1287],[-1276.8,-1285.6],[-1272.6,-1284.4]]),
   yc=[1664.44,1664.85,1665.2,1665.75,1666.4,1667,1667.3,1667.55],yh=[1666,1666.2,1666.45,1666.8,1667.25,1667.65,1667.9,1668],S=W.S,
   en=(T,s)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]);return T[i-1]+(T[i]-T[i-1])*t},
   pt=(s,e)=>{const a=W.at(Math.max(0,s-1.2)),b=W.at(Math.min(W.L,s+1.2)),l=Math.hypot(b[0]-a[0],b[1]-a[1]),p=W.at(s);return[p[0]+(b[1]-a[1])/l*e,p[1]-(b[0]-a[0])/l*e]},
   sol=(s,e)=>K.hAt(...pt(s,e)),
   // pied d'un talus : il descend d'un bord jusqu'au terrain du jeu
   pied=(s,e,y,g,q)=>{let d=0;while(d<7&&y-d*q>sol(s,e+g*d)+.03)d+=.15;return[1/3,2/3,1].map(t=>[e+g*d*t,t<1?Math.max(sol(s,e+g*d*t)+.04,y-d*q*t):sol(s,e+g*d)-.03])},
   coupe=s=>{const y=en(yc,s),h=en(yh,s),m=li([[.5,1665.97],[4,1665.47],[7.7,1665.2],[10.5,y+.45*(h-y)]],s),A=pied(s,-1.2,y,-1,.95).reverse(),B=pied(s,3.7,h,1,.75);
    return[...A,[-1.2,y],[-.88,y+.03],[-.5,y-.01],[.5,y+.05],[.88,y-.01],[1.2,y+.03],[1.52,m],[2.35,h],[3.7,h],...B].map(([e,v])=>{const p=pt(s,e);return[p[0],Math.max(v,s>W.L-2?K.hAt(...p)+.04:-9e9),p[1]]})},
   T=['#56682f','#5a6b31','#5f6d36','#5a6a33','#4a4531','#5d6c34','#4a4531','#5a6a33','#4f612c','#52652d','#4b5c2a','#566a30','#586b32','#5a6c33'],n=26;
  let a=coupe(0);for(let i=1;i<=n;i++){const b=coupe(W.L*i/n);for(let j=0;j<a.length-1;j++){const p=[a[j],b[j],b[j+1],a[j+1]];if(j===8&&W.L*i/n<7.8)continue;const u=[0,1,2].map(k=>p[2][k]-p[0][k]),v=[0,1,2].map(k=>p[3][k]-p[1][k]);if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])<.02)continue;vers(K.quad,p,[0,1,0],j===4||j===6?9:11,va(T[j],.14))}a=b}
  for(let i=0;i<20;i++){const s=W.L*i/20,l=W.L/20,p=W.at(s),q=W.at(s+l*.99);X.pas(repere(p,q),0,l,-1.2,1.2,en(yc,s+l/2))}
  // la haie arrête le promeneur, le talus aussi là où il est haut
  for(let i=0;i<16;i++){const s=1.6*i,t=s+1.6;if(t>W.L)break;const y=en(yh,s);X.choc(W0,[pt(s,2.5),pt(t,2.5)],y-1.6,y+1.2);const d=pied(s,-1.2,en(yc,s),-1,.95)[2][0],f=pied(t,-1.2,en(yc,t),-1,.95)[2][0];if(d<-1.9&&f<-1.9)X.choc(W0,[pt(s,d+.3),pt(t,f+.3)],sol(s,d)-.3,sol(s,d)+1.2)}},
 // ================================================ poteaux électriques (photo bb9cd181 : béton puis bois), drapeaux blancs au bord du mur du bowling (photos 6e6093e2 et dad44638)
 sc_poteaux(){graine(22002);
  const A=[-1271.7,-1267.3],B=[-1262.2,-1262.3],C=[-1231.22,-1240.7],a=K.hAt(...A),b=K.hAt(...B),c=K.hAt(-1231.1,-1240.7);
  {const n=9,p=(i,y,r)=>[A[0]+Math.cos(i/n*6.2832)*r,y,A[1]+Math.sin(i/n*6.2832)*r];for(let i=0;i<n;i++){const w=(i+.5)/n*6.2832;vers(Q,[p(i,a-.4,.17),p(i+1,a-.4,.17),p(i+1,a+8.9,.1),p(i,a+8.9,.1)],[Math.cos(w),0,Math.sin(w)],CIMENT,lin('#5c574e'))}}tube([[B[0],b-.4,B[1]],[B[0]+.08,b+7.6,B[1]]],.12,'#4a3b31',0,8);
  for(const p of[A,B])X.choc(W0,[[p[0]-.13,p[1]],[p[0]+.13,p[1]]],K.hAt(...p)-.3,K.hAt(...p)+3);
  fin(()=>{const M=repere([B[0]+.1,B[1]+.12],[B[0]-.1,B[1]+.12]);const R=repere([-1262.35,-1262.17],[-1262.13,-1262.13]);R.b(0,.22,0,.02,b+1.5,b+1.85,METAL,'#d3d1c9');
   for(const d of[-.12,.12])for(const[p,y,q,z,g]of[[A,a+8.75,B,b+7.45,.25],[B,b+7.45,C,c+8.7,1.0]]){const w=t=>[p[0]+(q[0]-p[0])*t+d*.5,y+(z-y)*t-4*g*t*(1-t),p[1]+(q[1]-p[1])*t+d];const n=g>.5?5:2;for(let i=0;i<n;i++)tube([w(i/n),w((i+1)/n)],.011,'#2c2b2a',0,3)}
   for(const[x,z,t]of[[-1185.4,-1108,.9],[-1177.3,-1089.1,1.1],[-1174,-1080.1,1],[-1167.7,-1070.7,1.2]]){const y=K.hAt(x,z)+5.15,o=[Math.cos(t),Math.sin(t)],F=(u,v,w)=>[x+o[0]*u-o[1]*w,y+v,z+o[1]*u+o[0]*w];tube([[x,y-5.6,z],[x,y+.1,z]],.045,'#2d5847',0,7);
    T2(F(.05,-1.5,0),F(.19,-1.55,.09),F(.13,-.2,.05),F(.05,0,0),CREPI,lin('#cfd0d2'));T2(F(.19,-1.55,.09),F(.3,-1.45,-.02),F(.17,-.35,-.02),F(.13,-.2,.05),CREPI,lin('#bfc1c4'))}})},
 // ================================================ second tronc creusé devant la tour (le premier est posé avec le mobilier)
 sc_tronc(){graine(22203);const a=[-1373.8,-1354.9],b=[-1375.4,-1352.9],M=repere(a,b),y=K.hAt(-1374.6,-1353.9)+.24,w=t=>M.at(M.L*t);
  {const p=w(0),q=w(1);tube([[p[0],y+.43,p[1]],[q[0],y+.43,q[1]]],.2,'#6b5a47',0,9);for(const t of[.18,.82]){const e=M.at(M.L*t,-.3),f=M.at(M.L*t,.3);tube([[e[0],y+.12,e[1]],[f[0],y+.12,f[1]]],.12,'#5d4d3d',0,8)}for(const u of[-.02,M.L])M.b(u,.02,-.14,.14,y+.29,y+.57,BOIS,'#9a8566');M.b(.25,M.L-.5,-.1,.1,y+.55,y+.645,PIERRE,'#3f3328');X.choc(M,[[0,0],[M.L,0]],y-.2,y+.65)}},
 // ================================================ Val' Fit : allée dallée, murets, pelouse, totem de tôle rouillée, pylône à treillis
 sc_fit(){graine(21672);
  // poteau électrique de bois au bord du talus (photo 36252c83), poteau de béton près de la palissade du 986 (photo dad44638)
  {const x=-1231.1,z=-1240.7,y=K.hAt(x,z);tube([[x,y-.4,z],[x-.12,y+8.9,z]],.13,'#4a3b31',0,8);tube([[x+.05,y,z+.15],[x-.02,y+3.4,z+.14]],.055,'#cfcfca',0,6);const M=repere([x-.75,z+.25],[x+.5,z-.35]);M.b(0,1.4,-.05,.05,y+8.45,y+8.56,METAL,'#6d6f70');fin(()=>{for(const u of[.08,.7,1.32])tube([M.V(u,y+8.56,0),M.V(u,y+8.76,0)],.035,'#5d4a40',0,6);M.b(.5,.42,.12,.4,y+7.5,y+8.05,METAL,'#8b8f90')});X.choc(W0,[[x-.15,z],[x+.15,z]],y-.3,y+3)}
  {const x=-1176,z=-1134.2,y=K.hAt(x,z);tube([[x,y-.4,z],[x,y+7.8,z]],.115,'#8b8780',0,9);X.choc(W0,[[x-.12,z],[x+.12,z]],y-.3,y+3)}
  const G=[[-1186.9,-1178.3],[-1182.3,-1179.2],[-1176.6,-1181.6]],R1=[[-1186,-1175.7],[-1181.4,-1176.6],[-1175.7,-1179]],a=chemin(G),b=chemin(R1),h=(x,z)=>Math.max(1655.79+.036*(x+1187),K.hAt(x,z)+(x<-1181.6?.275:.05)),n=13,m=4,P=(i,j)=>{const p=a.at(a.L*i/n),q=b.at(b.L*i/n),t=j/m,x=p[0]+(q[0]-p[0])*t,z=p[1]+(q[1]-p[1])*t;return[x,h(x,z),z]};
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)vers(K.quad,[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],[0,1,0],11,sc(lin('#878480'),.84+.32*rn()));
  {const q=[[-1187,-1178.7],[-1184.8,-1179.1],[-1182.6,-1179.6]].map(([x,z])=>[x,z,K.hAt(x,z)]);for(let i=1;i<3;i++){const[a,b]=[q[i-1],q[i]];voileL(a,b,.32,a[2]-.4,b[2]-.4,a[2]+.62,b[2]+.62,CIMENT,'#a7a297')}}
  // pelouse entre l'allée et le pylône, bordure de béton
  const z=[[-1185.9,-1175.6],[-1185.6,-1172.4],[-1185.4,-1169],[-1181.7,-1168.7],[-1179.6,-1173],[-1178,-1177.8],[-1181.4,-1176.5]],e=x=>x<-1182.4?.36:x>-1181?.07:.36-.29*(x+1182.4)/1.4;
  for(let z0=-1178;z0<-1168.6;z0+=.7){const c=z0+.35,xs=[];for(let i=0,j=z.length-1;i<z.length;j=i++){const p=z[i],q=z[j];if(p[1]>c!==q[1]>c)xs.push(p[0]+(q[0]-p[0])*(c-p[1])/(q[1]-p[1]))}xs.sort((p,q)=>p-q);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const p=xs[i]+(xs[i+1]-xs[i])*j/n,q=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[p,z0+.7],[q,z0+.7],[q,z0],[p,z0]].map(([x,z])=>[x,K.hAt(x,z)+e(x),z]),11,sc(lin('#4d6630'),.9+.2*rn()))}}}
  {const W=chemin([[-1185.95,-1175.6],[-1185.65,-1172.4],[-1185.45,-1169]]);for(let i=0;i<4;i++){const s=W.L*i/4,t=W.L*(i+1)/4,y=u=>K.hAt(...W.at(u))+.37;poutre(W.V(s,y(s)-.06),W.V(t,y(t)-.06),.14,.2,'#a5a196',CIMENT)}}
  {const T=repere([-1184.78,-1175.32],[-1184.62,-1174.95]),y=K.hAt(-1184.7,-1175.1)+.3;T.b(0,.4,-.05,.05,y-.4,y+3.95,METAL,'#4b2e24');for(const s of[1,-1]){const k=s*.056,u=s>0?[.36,.04]:[.04,.36],p=(v,h)=>T.V(v,y+h,k);X.ensV(p(u[0],1.25),p(u[0],3.75),p(u[1],3.75),p(u[1],1.25),['sc_fit'])}X.choc(T,[[0,0],[.4,0]],y-.4,y+3.9)}
  // pylône : quatre montants qui se resserrent, croisillons ; hauteur approchée
  {const x=-1184.1,z0=-1170.7,g=K.hAt(x,z0)+.3,H_=14.5,r=t=>.62-.3*t,C='#6e6a62',co=[[-1,-1],[1,-1],[1,1],[-1,1]],p=(i,t)=>[x+co[i%4][0]*r(t),g+.25+H_*t,z0+co[i%4][1]*r(t)],nb=11;const S=repere([x-.85,z0],[x+.85,z0]);S.b(0,1.7,-.85,.85,g-.6,g+.28,CIMENT,'#8f8b82');for(let i=0;i<4;i++)poutre(p(i,0),p(i,1),.1,.1,C,METAL);
   for(let j=0;j<nb;j++)for(let i=0;i<4;i++){const a=j/nb,b=(j+1)/nb,s=(i+j)%2;poutre(p(i+s,a),p(i+1-s,b),.05,.05,C,METAL);if(i%2===j%2)poutre(p(i,b),p(i+1,b),.045,.045,C,METAL)}
   X.choc(S,[[0,0],[1.7,0]],g-.6,g+3);X.choc(S,[[.85,-.85],[.85,.85]],g-.6,g+3)}},
 // ================================================ cour du 1266 : piliers de pierre à chaperon, murets, planches et portail (photos b1925e77, bb9cd181 ; places : photo aérienne)
 sc_cour(){graine(12661);const h=(x,z)=>K.hAt(x,z)+.18,PI='#8b867a',CH='#b7b2a6';
  const N=[[-1332.85,-1275.2],[-1338.3,-1273.4],[-1341.4,-1272.3],[-1344.8,-1271.4],[-1350,-1270.3]],E=[[-1332.85,-1275.2],[-1328.7,-1270.9],[-1325.7,-1266.5],[-1322.7,-1263.1],[-1320.4,-1260.1]],S1=[[-1320.4,-1260.1],[-1323.4,-1258.8],[-1327.3,-1258],[-1331.2,-1257.3],[-1335.1,-1256.5]],S2=[[-1315.8,-1253.9],[-1318.8,-1253.3],[-1322.4,-1252.9],[-1326.3,-1252.3],[-1330,-1251.8],[-1334.5,-1251.2]],P=new Map;
  for(const l of[N,E,S1,S2,[[-1318.6,-1259.7]]])for(const p of l)P.set(p.join(),p);
  for(const[x,z]of P.values()){const M=repere([x-.29,z+.05],[x+.27,z-.05]),y=h(x,z);M.b(0,.56,-.28,.28,y-.6,y+1.86,PIERRE,va(PI,.12));M.b(-.07,.7,-.35,.35,y+1.86,y+1.96,CIMENT,CH);X.choc(M,[[0,-.28],[.56,-.28],[.56,.28],[0,.28]],y-.4,y+1.9)}
  const pan=(a,b,m=.55)=>{const D=Math.hypot(b[0]-a[0],b[1]-a[1]),t=.29/D,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],q=[b[0]-(b[0]-a[0])*t,b[1]-(b[1]-a[1])*t],u=h(...p),v=h(...q);voileL(p,q,.32,u-.5,v-.5,u+m,v+m,PIERRE,['#8b867a','#928c80','#847f73'][rn()*3|0]);if(m<.8)for(const[c,e]of[[.64,.94],[1.06,1.34],[1.5,1.62]])voileL(p,q,.07,u+c,v+c,u+e,v+e,BOIS,['#4b3a30','#55433a','#42332b'][rn()*3|0])};
  for(const l of[N,S1,S2])for(let i=1;i<l.length;i++)pan(l[i-1],l[i]);pan(E[0],E[1]);pan(E[2],E[3]);pan(E[3],E[4]);pan([-1335.1,-1256.5],[-1334.5,-1251.2]);pan([-1318.6,-1259.7],[-1315.8,-1253.9],1.0);
  // portail plein à deux vantaux
  {const a=E[1],b=E[2],M=repere(b,a),L=M.L,y=mm(h(...a),h(...b))+.06;for(let i=0;i<2;i++){const u=.32+i*(L/2-.3),w=L/2-.34;for(let j=0;j<8;j++)M.b(u,w,-.03,.03,y+.06+j*.2,y+.25+j*.2,BOIS,va('#5b4337',.16));for(const v of[u,u+w/2-.03,u+w-.07])M.b(v,.07,-.055,.055,y,y+1.68,METAL,'#8a8178')}X.choc(M,[[0,0],[L,0]],y-.3,y+1.7)}},
 // ================================================ toit de pelouse des garages 1043, au niveau de la rue : même herbe que le talus voisin
 sc_toit(){graine(10431);const z=[[-1230.6,-1145.3],[-1226.9,-1147],[-1229.7,-1153.7],[-1208.9,-1162.7],[-1203,-1148.8],[-1228,-1138.4]],y=1654.6;
  for(let z0=-1163;z0<-1138;z0+=1.6){const c=z0+.8,xs=[];for(let i=0,j=z.length-1;i<z.length;j=i++){const p=z[i],q=z[j];if(p[1]>c!==q[1]>c)xs.push(p[0]+(q[0]-p[0])*(c-p[1])/(q[1]-p[1]))}xs.sort((p,q)=>p-q);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/3));for(let j=0;j<n;j++){const p=xs[i]+(xs[i+1]-xs[i])*j/n,q=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad([p,y,z0+1.6],[q,y,z0+1.6],[q,y,z0],[p,y,z0],11,sc(lin('#4d6630'),.88+.24*rn()))}}}},
 // ================================================ devant du 1210 et de ses garages : murs de terrasses, porte verte, mur de pierre du trottoir
 sc_1210(){graine(12101);
  // arrêt de bus : poteau et boîtier bleus
  {const M=repere([-1160.25,-1089.75],[-1159.95,-1089.05]),y=K.hAt(-1160.1,-1089.4)+.2,B='#23479a';M.b(.33,.1,-.05,.05,y-.3,y+2.75,METAL,B);M.b(0,.76,-.05,.05,y+2.4,y+2.78,METAL,B);fin(()=>{M.b(.08,.6,.05,.056,y+2.52,y+2.66,METAL,'#d9dde2');M.b(.16,.44,.05,.075,y+.95,y+1.75,METAL,'#c9cdd2')});X.choc(M,[[.2,0],[.55,0]],y-.3,y+2.7)}
  const F=repere([-1153.41,-1115.17],[-1146.92,-1102.94]),cs=['#7d7464','#8b8170','#6d665a','#978c79','#5f5a50'];
  murP([[-1.2,2.2],[1,3.4],[7,3.7],[12.6,3.4],[14.8,2]].map(p=>F.at(...p)),.9,{T:1656.85,ta:[.74,.36],cs});
  murP([[-1161.05,-1107.6],[-1157.55,-1101.2]],.6,{T:1654.5,ta:[.74,.36],cs});
  murP([[-1158.25,-1099.7],[-1158.7,-1096.2],[-1158.95,-1092.3]],[[0,2.2],[3.4,1.6],[7.4,.55]],{ta:[.52,.3],cs});
  {const M=repere([-1158.46,-1100.62],[-1158.26,-1099.72]),y=K.hAt(-1159,-1100.2)+.2;M.b(0,.92,-.08,0,y-.3,y+1.95,BOIS,'#1f2b25');M.b(-.05,1.02,-.12,.03,y+1.95,y+2.2,CIMENT,'#8e8a80')}
  cloture([[-1158.4,-1091.6],[-1154.4,-1090],[-1149.8,-1090.2]],{c:'#6d5a47',hs:[.5,.95],po:1.12,p:2.2,r:.055})},
 // ================================================ 975 : muret de pierre le long du trottoir ; caisse du parc : voiles d'ombrage, clôture de rondins, portique
 sc_bowling(){graine(9751);
  // coin de la terrasse des garages : mur de pierre qui monte le long de l'allée, rampes brunes de l'escalier, coffret et poteau (photo 37fe9539)
  {const p=[[-1113.9,-1052],[-1116.3,-1049.2],[-1118.6,-1046.5]],q=[1651.5,1650.6,1649.8].map((t,i)=>t-K.hAt(...p[i])),L1=Math.hypot(2.4,2.8),L2=Math.hypot(2.3,2.7),cs=['#5f5a52','#6b665d','#77716a','#554f49'];
   murP(p,[[0,q[0]],[L1,q[1]],[L1+L2,q[2]]],{ta:[.52,.3],cs});murP([[-1118.6,-1046.5],[-1117.65,-1045.65]],1649.8-K.hAt(-1118.1,-1046.1),{ta:[.52,.3],cs});
   const M=repere([-1118.75,-1047.05],[-1118.1,-1046.4]);M.b(0,.85,-.42,-.04,1649.8,1651,METAL,'#d8d7d0');M.b(.05,.75,-.04,-.02,1649.88,1650.92,METAL,'#c9c8c0');
   const x=-1117.75,z=-1046.5;tube([[x,1649,z],[x,1657.6,z]],.09,'#b9b8b2',0,8);
   const a=[-1116.9,1649.9,-1047.4],b=[-1113.2,1651.9,-1051.7];for(const h of[.45,.95])poutre([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.07,.13,'#5d4335',BOIS);for(let i=0;i<4;i++){const t=i/3,c=[0,1,2].map(k=>a[k]+(b[k]-a[k])*t);poutre([c[0],c[1]-.5,c[2]],[c[0],c[1]+1.02,c[2]],.09,.09,'#5d4335',BOIS)}}
  murP([[-1135.6,-1060.7],[-1131.5,-1056.7],[-1129.4,-1055],[-1126,-1052],[-1124.9,-1051.8],[-1123.8,-1052.4],[-1123.1,-1053.6]],[[0,.45],[5.6,.62],[10,.85],[14,.85],[16,.6]],{ta:[.5,.27],cs:GRIS})},
 sc_caisse(){graine(13321);const y=(x,z)=>K.hAt(x,z)+.24;
  cloture([[-1136.9,-1041.8],[-1138.7,-1045.9],[-1140.3,-1049.3],[-1145.6,-1051.6]],{c:'#94887a',hs:[.12,.52,.92],po:1.02,p:2.1,r:.07});
  const T=[[-1136.6,-1041.9],[-1139.2,-1048.2]];for(const[x,z]of T){const S=repere([x-.25,z],[x+.25,z]),g=y(x,z);S.b(0,.5,-.25,.25,g-.2,g+.42,CIMENT,'#b9b2a2');tube([[x,g+.4,z],[x,g+3.15,z]],.035,'#2b2826',0,6)}
  X.ete(()=>{const p=(x,z,h)=>[x,1648.6+h,z],t=(a,b,d)=>{vers(Q,[a,b,d,d],[0,1,0],CREPI,lin('#86624c'));vers(Q,[a,b,d,d],[0,-1,0],CREPI,lin('#ffdcb8'))};t(p(-1136.6,-1041.9,2.95),p(-1139.2,-1048.2,3.05),p(-1142.6,-1041.5,3.0));t(p(-1139.2,-1048.2,3.05),p(-1147,-1048.6,2.7),p(-1143.6,-1043.2,3.1))});
  // portique d'escalade : deux grands mâts, traverses, plateaux ronds, haubans
  {const A=[-1149.7,-1043.8],B=[-1149.3,-1047.1],g=1648.9,H_=11.2,C='#a3a8aa',p=(P,h)=>[P[0]+.09*h*.5,g+h,P[1]-.02*h],m=(h)=>[p(A,h),p(B,h)];for(const P of[A,B]){tube([p(P,-.4),p(P,H_)],.13,C,0,8);X.choc(W0,[[P[0]-.15,P[1]],[P[0]+.15,P[1]]],g-.4,g+3);const c=p(P,4.7),n=8;for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,q=(t,r,h)=>[c[0]+Math.cos(t)*r,c[1]+h,c[2]+Math.sin(t)*r];vers(Q,[q(a,.1,.06),q(b,.1,.06),q(b,.75,.06),q(a,.75,.06)],[0,1,0],BOIS,va('#7d6a55'));vers(Q,[q(a,.1,-.06),q(b,.1,-.06),q(b,.75,-.06),q(a,.75,-.06)],[0,-1,0],BOIS,lin('#4a3d31'));Q(q(b,.75,-.06),q(a,.75,-.06),q(a,.75,.06),q(b,.75,.06),BOIS,lin('#6d5b48'))}}
   for(const h of[2.6,5.9,10.4])tube(m(h),.055,C,0,6);fin(()=>{for(const[P,q]of[[A,[-1153.2,-1040.4]],[B,[-1152.6,-1050.4]]])tube([p(P,H_-.4),[q[0],K.hAt(...q),q[1]]],.012,'#8a8d8e',0,3)})}}
}};
