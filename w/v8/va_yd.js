// Valberg, secteur est (yD) : dépôt de béton (1020), remise à pignon (2577), chalet de la caisse (1332), garde-corps en soleil du 967.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;const ST=1;
export const R={yd_caisse:[0,0,190,56]};
export const H=60;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.fillStyle='#e9e6df';g.fillRect(0,Y,190,56);g.fillStyle='#8f2a22';g.textBaseline='middle';g.textAlign='center';g.font='700 38px Arial,sans-serif';g.fillText('CAISSE',95,Y+30,170);g.restore()};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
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
 // garde-corps le long d'un fil : montants et mains courantes, barreaux ou planches
 // dalle le long d'un fil : dessus, dessous, chant
 const filDe=(...L)=>fil(L.flatMap(([M,a,b],i)=>i?[M.at(b??M.L)]:[M.at(a??0),M.at(b??M.L)]));
 const mm=(...a)=>Math.min(...a);
 // refend ou pilier montant sous un toit qui s'élève vers la rue
 // balcon en porte-à-faux : dalle et garde-corps sur trois côtés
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
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
 const corps=(W,f,ep,l,c,e=0)=>{const k=lin(c),U=coupes(W,1.2),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 const neigeW=(W,f,e0,e1)=>{const U=coupes(W,1.2),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
 const heurt=(p,W,f,h)=>{for(let i=1;i<p.length;i++){const a=W.S[i-1],b=W.S[i];X.choc(W0,[p[i-1],p[i]],Math.min(f.b(a),f.b(b)),Math.max(f.t(a),f.t(b))+h)}};
 return{
 // ---------------------------------------- 1020 : mur de béton, deux blocs, glissières stockées, éléments en L, gravier, lames de chasse-neige
 yd_beton(){graine(1020);const M=repere([-1353.87,-1782.6],[-1357.97,-1775.37]),O=outils(K,M),L=M.L,B='#a49f93',T=1724.05,V=M.V,y=(u,k)=>sol(M,u,k);
  let b0=T;for(let u=0;u<=L;u+=1)b0=mm(b0,y(u,.1));O.b(0,L,-.3,0,b0-.6,T-.02,CIMENT,B);O.b(0,L,-2.5,-.3,b0-.6,T-.04,CIMENT,'#969185');O.b(-.05,L+.1,-.32,.09,T-.17,T,CIMENT,'#b1aca0');
  O.b(0,1.35,-1.15,-.02,T,T+1.12,CIMENT,'#a29d91');O.b(L-1.15,1.15,-1.05,-.02,T,T+.98,CIMENT,'#aaa599');
  // tôle de couverture brune au-dessus du stock, reprise sur la dalle
  O.b(1.35,L-3.4,-2.5,-1.9,T+1.02,T+1.1,BOIS,'#5d463a');for(const u of[1.5,3.6,5.6])O.b(u,.1,-2.35,-2.25,T,T+1.02,METAL,'#6d6a66');
  // palettes et longueurs de glissières
  for(const u of[1.7,3.1,4.6])O.b(u,.9,-1.9,-.35,T,T+.13,BOIS,'#8a6f55');
  fin(()=>{for(let j=0;j<7;j++)for(let i=0;i<4;i++){const a=1.5+.35*rn(),l=4+.7*rn(),k=-1.85+i*.37+.05*rn(),h=T+.14+j*.085;if(j>5&&i>1)continue;O.b(a,l,k,k+.3,h,h+.06,METAL,O.va('#a9adb0',.22))}});
  O.b(1.5,4.4,-1.8,-.5,T+.13,T+.66,METAL,'#7f8386');
  // bouts empilés et poteaux
  for(let j=0;j<6;j++){O.b(5.95,.75,-1.5,-.45,T+.03+j*.16,T+.15+j*.16,METAL,O.va('#9da1a4',.2));fin(()=>{for(let i=0;i<4;i++)O.b(5.99+i*.18,.1,-.45,-.43,T+.05+j*.16,T+.13+j*.16,METAL,'#4b4e50')})}
  neige(M,.1,1.1,-1.05,-.1,T+1.12);neige(M,L-1.05,.95,-.95,-.1,T+.98);
  X.choc(M,[[0,-2.5],[0,0],[L,0],[L,-2.5]],b0-.5,T+1.1);
  // gravier et sable au pied du mur
  {const n=12,m=8,P=(i,j)=>{const u=.1+(L+1.6)*i/n,k=.03+4.3*j/m,h=.3*Math.exp(-((u-2.6)**2)/3.2-((k-1)**2)/1.6)+.5*Math.exp(-((u-7.6)**2)/3.4-((k-1.1)**2)/1.5);return V(u,y(u,k)+.05+h*(j<m?1:0),k)};for(let i=0;i<n;i++)for(let j=0;j<m;j++)Q(P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j),CIMENT,sc(lin(i>6?'#84796c':'#8b8882'),.86+.24*rn()))}
  // éléments de béton en L : semelle et voile penché
  for(const[u,k,s]of[[-.1,3.5,1],[4.6,4,.95],[8.2,3.3,.9]]){const g=y(u+.5,k),l=.95;O.b(u,l,k-.75,k+.1,g-.2,g+.12,CIMENT,'#b7b1a3');const p=(a,h,e)=>V(u+a,g+h,k+e),t=1.12*s,c=lin('#bdb7aa');Q(p(0,.1,.1),p(l,.1,.1),p(l,t,-.12),p(0,t,-.12),CIMENT,c);Q(p(l,.1,-.12),p(0,.1,-.12),p(0,t,-.24),p(l,t,-.24),CIMENT,sc(c,.8));Q(p(0,t,-.12),p(l,t,-.12),p(l,t,-.24),p(0,t,-.24),CIMENT,c);Q(p(0,.1,-.12),p(0,.1,.1),p(0,t,-.12),p(0,t,-.24),CIMENT,sc(c,.85));Q(p(l,.1,.1),p(l,.1,-.12),p(l,t,-.24),p(l,t,-.12),CIMENT,sc(c,.85));X.choc(M,[[u,k+.1],[u+l,k+.1],[u+l,k-.7],[u,k-.7],[u,k+.1]],g-.2,g+1.1)}
  // deux lames de chasse-neige posées au sol
  for(const[u,k,w]of[[10,1.9,2],[12.1,1.5,2.2]]){const g=y(u+1,k),J=lin('#b9c52f'),n=6,p=(a,i)=>{const t=i/n*1.9-.35;return V(u+a,g+.05+.62*(1-Math.cos(t))+(i?.04*i:0),k-.42*Math.sin(t)+.1*a/w)};for(let i=0;i<n;i++){const q=[p(0,i),p(w,i),p(w,i+1),p(0,i+1)];Q(...q,METAL,sc(J,.9+.15*rn()));Q(q[1],q[0],q[3],q[2],METAL,sc(J,.6))}
   for(const a of[.25,w/2,w-.35])O.b(u+a,.08,k-.75,k-.38,g,g+.62,METAL,'#a3ad2a');O.b(u+w/2-.4,.8,k-1.05,k-.7,g,g+.42,METAL,'#4a4d3a');X.choc(M,[[u,k+.1],[u+w,k+.1],[u+w,k-1],[u,k-1],[u,k+.1]],g-.2,g+.9)}
 },
 // ---------------------------------------- 2577 : remise à pignon : chaînes d'angle, baie cintrée, porte à deux vantaux
 yd_remise(){graine(2577);const C='#ddd3bf';for(const i of[2,3]){const M=m(i),O=outils(K,M),L=M.L,yb=1637,H_=u=>toitY(M,u,-.1)-.12;
   O.b(0,L,0,.035,yb-.02,yb+.1,CREPI,C);
   // chaînes d'angle en harpe
   for(let j=0;yb+.12+j*.27<H_(.1)-.2;j++){const w=j%2?.24:.4,a=yb+.12+j*.27;O.b(0,w,0,.03,a,a+.25,CREPI,O.va(C,.08));O.b(L-w,w,0,.03,a,a+.25,CREPI,O.va(C,.08))}
   if(i===2){const g=mm(sol(M,.4,.4),sol(M,L-.4,.4)),c=L/2-.05,V=M.V;
    // baie : encadrement cintré, volet plein brun
    const y0=1637.75,w=.92,h=.82,f=.2,n=6,a=t=>y0+h+f*(1-(2*t-1)**2);O.b(c-w/2-.17,w+.34,0,.09,y0-.14,y0,CREPI,C);for(const s of[-w/2-.16,w/2])O.b(c+s,.16,0,.05,y0,y0+h,CREPI,C);
    for(let j=0;j<n;j++){const s=j/n,t=(j+1)/n,A=c-w/2+w*s,B=c-w/2+w*t,e=(x,y)=>[c+(x-c)*1.35,y0+h+(y-y0-h)*1.1+.16],q=e(A,a(s)),r=e(B,a(t));Q(V(A,a(s),.05),V(B,a(t),.05),V(r[0],r[1],.05),V(q[0],q[1],.05),CREPI,lin(C));Q(V(A,y0,.012),V(B,y0,.012),V(B,a(t),.012),V(A,a(s),.012),BOIS,lin('#33241e'))}
    fin(()=>{for(let j=1;j<6;j++)O.b(c-w/2+w*j/6-.006,.012,.012,.02,y0,y0+h,BOIS,'#1d1512');O.b(c-w/2+.05,w-.1,.012,.035,y0+.15,y0+.23,BOIS,'#3d2c24');O.b(c-w/2+.05,w-.1,.012,.035,y0+h-.2,y0+h-.12,BOIS,'#3d2c24')});
    // porte de bois à deux vantaux entre deux piédroits clairs
    const u=.42,W=L-.95,t=g+2.1;O.b(u-.06,W+.12,.0,.025,g-.2,t+.06,BOIS,'#241a16');for(const s of[0,W/2]){for(let j=0;j<6;j++)O.b(u+s+.01+j*(W/2-.02)/6,(W/2-.02)/6-.012,.025,.05,g+.04,t,BOIS,O.va('#3d2d26',.2));for(const q of[.3,1.7])O.b(u+s+.04,W/2-.1,.05,.075,g+q,g+q+.13,BOIS,'#463329')}
    fin(()=>O.b(u+W/2-.03,.06,.075,.1,g+.95,g+1.15,METAL,'#8a8880'))}}
  // avant-toit du pignon : planches de rive brunes
  {const M=m(2),k=.42,n=2,L=M.L,c=L/2-.03;for(const[a,b]of[[-.28,c],[c,L+.28]]){const p=(u,h)=>M.V(u,toitY(M,Math.max(-.25,Math.min(L+.25,u)),.3)+h,k),q=[p(a,-.2),p(b,-.2),p(b,-.02),p(a,-.02)];Q(...q,BOIS,lin('#5b4537'));Q(q[1],q[0],q[3],q[2],BOIS,lin('#4a382d'))}}
 },
 // ---------------------------------------- 1332 : chalet de la caisse : bouts de rondins, passage couvert, panneau, voile d'ombre
 yd_caisse(){graine(1332);const M=m(0),S=m(1),O=outils(K,M),P=outils(K,S),L=M.L,g=u=>sol(M,u,.3),B='#8a4a2e',G=mm(g(.3),g(L-.3));
  fin(()=>{for(const u of[.1,L-.1])for(let y=G+.12;y<toitY(M,u,-.1)-.2;y+=.42)tube([M.V(u,y,-.05),M.V(u,y,.3)],.1,O.va(B,.2),0,7);for(let y=G+.33;y<toitY(M,.2,-.1)-.2;y+=.42)tube([M.V(L-.05,y,-.12),M.V(L+.28,y,-.12)],.1,O.va(B,.2),0,7);
   // joints des rondins
   for(let y=G+.23;y<G+3.1;y+=.21)for(const[a,b]of[[.02,1.05],[2.85,4.8],[6.85,L-.02]])if(y<mm(toitY(M,a+.05,-.1),toitY(M,b-.05,-.1))-.2)O.b(a,b-a,0,.012,y,y+.022,BOIS,'#4a2417')});
  O.b(1.0,1.95,0,.42,G+1.08,G+1.16,BOIS,'#9a5a38');X.ensV(M.V(2.95,G+2.62,.06),M.V(3.9,G+2.62,.06),M.V(3.9,G+2.9,.06),M.V(2.95,G+2.9,.06),['yd_caisse']);O.b(2.95,.95,0,.05,G+2.62,G+2.9,METAL,'#d9d5cc');
  O.b(3.75,.72,0,.03,G+1.15,G+2.2,METAL,'#e2dfd7');fin(()=>{O.b(3.8,.62,.03,.034,G+1.62,G+2.14,METAL,'#9db0a6');O.b(3.8,.62,.03,.034,G+1.2,G+1.56,METAL,'#c9c4b6')});
  // passage couvert : poteaux, sablière et jambes de force
  {const L3=S.L,k=1.3,y=u=>toitY(S,u,k)-.2;for(const u of[.25,L3/2,L3-.25]){const b=sol(S,u,k);P.b(u-.08,.16,k-.08,k+.08,b-.3,y(u),BOIS,B);X.choc(S,[[u-.1,k-.1],[u+.1,k+.1]],b-.3,b+2.3)}poutre(S.V(.02,y(.1)+.02,k),S.V(L3-.02,y(L3-.1)+.02,k),.16,.18,B)}
  // voile d'ombre brune, l'été
  X.ete(()=>{const a=[4.1,L+.9],k0=.35,k1=2.5,T_=G+2.78,V=(i,j)=>{const u=a[0]+(a[1]-a[0])*i/6,t=j/4;return M.V(u,T_-.28*t-.16*Math.sin(Math.PI*i/6)*Math.sin(Math.PI*t),k0+(k1-k0)*t)},c=lin('#7b5c45');for(let i=0;i<6;i++)for(let j=0;j<4;j++){const q=[V(i,j+1),V(i+1,j+1),V(i+1,j),V(i,j)];Q(...q,METAL,c);Q(q[3],q[2],q[1],q[0],METAL,sc(c,.8))}
   for(const u of a){const b=sol(M,u,k1);O.b(u-.28,.56,k1-.28,k1+.28,b-.2,b+.35,CIMENT,'#aaa598');tube([M.V(u,b+.3,k1),M.V(u,G+2.75,k1)],.04,'#25272a',0,7);X.choc(M,[[u-.3,k1-.3],[u+.3,k1+.3]],b-.2,b+2)}});
 },
 // ---------------------------------------- 967 : terrasse du bas, garde-corps de bois en rayons de soleil
 yd_soleil(){graine(967);const M=m(4),O=outils(K,M),L=M.L,a=.4,b=L-.9,k=2.5,B='#5c4436';let y=-1e9,z=1e9;for(let u=a;u<=b;u+=.8)for(const e of[.4,1.5,k]){const s=sol(M,u,e);y=Math.max(y,s);z=mm(z,s)}y=mm(y+.06,sol(M,L/2,.3)+.12);
  O.b(a-.05,b-a+.1,.02,k+.05,z-.4,y,BOIS,'#6b5444');neige(M,a,b-a,.1,k-.1,y);
  const n=4,w=(b-a)/n;for(let i=0;i<=n;i++)O.b(a+i*w-.06,.12,k-.06,k+.06,y-.2,y+1.12,BOIS,O.va(B,.15));O.b(a,b-a,k-.04,k+.04,y+.95,y+1.03,BOIS,B);O.b(a,b-a,k-.035,k+.035,y+.08,y+.15,BOIS,B);
  fin(()=>{for(let i=0;i<n;i++){const s=i%2,u=a+i*w+(s?.08:w-.08),d=s?1:-1;for(let j=0;j<=6;j++){const t=j/6*Math.PI/2,x=Math.min((w-.16),.8/Math.max(.02,Math.tan(t))),h=Math.min(.8,(w-.16)*Math.tan(t));poutre(M.V(u,y+.15,k),M.V(u+d*x,y+.15+h,k),.03,.06,O.va(B,.2))}}});
  X.choc(M,[[a,.1],[a,k],[b,k],[b,.1]],z-.3,y+1)}
 }};
