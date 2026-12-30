// Valberg, nord et haut
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={},H=0,dessine=(g,Y)=>{};
const GRIS=['#8f8a80','#a0998b','#7c786f','#989083','#b0a897'],BLOC=['#a09a8c','#b1a996','#8b867b','#bcb4a2','#969080'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const W0={at:(x,z)=>[x,z]};
 const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;const LC=[0,9,2,4,1];{const r=m;m=i=>{const M=r(i),b=M.b;return{...M,b:(u,w,k0,k1,y0,y1,l,...q)=>b(u,w,k0,k1,y0,y1,LC[l]??l,...q)}}}
 const va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,ens:(u,w,y0,y1,k,[z])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[z]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,LC[l]??l,typeof c==='string'?H(c):c,y0,y1)}};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 // faces simples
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
 const mm=(...a)=>Math.min(...a);
 // refend ou pilier montant sous un toit qui s'élève vers la rue
 // balcon en porte-à-faux : dalle et garde-corps sur trois côtés
 const balcon=(M,u,w,k,y,e,c,o)=>{M.b(u,w,.02,k,y-e,y,CREPI,c);garde(fil([M.at(u+.05,.03),M.at(u+.05,k-.05),M.at(u+w-.05,k-.05),M.at(u+w-.05,.03)]),0,2*k+w-.26,y,{pot:1.5,des:0,...o});neige(M,u+.1,w-.2,.1,k-.12,y)};
 // chemin le long d'une ligne brisée : V(s, altitude, avancée)
 const chemin=p=>{const S=[0],N=[];for(let i=1;i<p.length;i++)S.push(S[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const D=p.slice(1).map((q,i)=>{const l=S[i+1]-S[i];return[(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]});
  p.forEach((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(D.length-1,i)],x=-(a[1]+b[1])/2,z=(a[0]+b[0])/2,q=x*x+z*z;N.push([x/Math.max(.5,q),z/Math.max(.5,q)])});
  const at=(s,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>p[i-1][j]+(p[i][j]-p[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*e;return[f(0),f(1)]};
  return{L:S[S.length-1],S,at,V:(s,y,e=0)=>{const c=at(s,e);return[c[0],y,c[1]]}}};
 // coupures régulières, en gardant les angles
 const coupes=(W,p)=>{const U=[];for(let i=1;i<W.S.length;i++){const a=W.S[i-1],n=Math.max(1,Math.round((W.S[i]-a)/p));for(let j=0;j<n;j++)U.push(a+(W.S[i]-a)*j/n)}U.push(W.L);return U};
 // sol devant et dessus du mur, lissés
 const profil=(W,h)=>{const n=Math.max(2,Math.ceil(W.L)),g=[],t=[];for(let i=0;i<=n;i++){const s=W.L*i/n,a=K.hAt(...W.at(s,1.6)),b=K.hAt(...W.at(s,-.7));g.push(a);t.push(Math.max(a+(typeof h==='number'?h:li(h,s)),b+.1))}const l=(v,i)=>(v[Math.max(0,i-1)]+v[i]*2+v[Math.min(n,i+1)])/4,G=g.map((_,i)=>[W.L*i/n,Math.min(l(g,i),g[i])-.35]),Y=t.map((_,i)=>[W.L*i/n,l(t,i)]);return{b:s=>li(G,s),t:s=>li(Y,s)}};
 // corps plein : face, dessus, dos, bouts
 const corps=(W,f,ep,l,c,e=0)=>{const k=lin(c),U=coupes(W,1.2),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 // une pierre en saillie : contour (s,y), biseau, face
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
 // appareil irrégulier : rangs ondulés, pierres de taille variable
 const appareil=(W,f,w,h,e,cs)=>{const T=s=>f.t(s)-.02;let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,T(s)-f.b(s));const n=Math.max(1,Math.round(m/h));for(let j=0;j<n;j++){let s=-(j%2)*w*.4*rn();while(s<W.L-.04){let l=w*(.6+.9*rn());if(W.L-s-l<w*.35)l=W.L-s;const a=Math.max(0,s)+.012,b=Math.min(W.L,s+l)-.012;s+=l;if(b-a<.06)continue;const Y=(u,v)=>T(u)-m+m*v/n+.03*Math.sin(u*2.3+j*1.7)*(v>0&&v<n?1:0),lo=(u,v)=>Math.max(f.b(u),Y(u,v)),y0=lo(a,j)+.012,y1=lo(b,j)+.012,y2=Y(b,j+1)-.012,y3=Y(a,j+1)-.012;if(y2-y1<.05||y3-y0<.05)continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
    pierre(W,[[a+r(),y0],[b-r(),y1],[b,y1+r()],[b-r(),y2],[a+r(),y3],[a,y3-r()]],e*(.7+.6*rn()),sc(lin(cs[rn()*cs.length|0]),.82+.36*rn()))}}};
 const neigeW=(W,f,e0,e1)=>{const U=coupes(W,1.2),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
 const heurt=(p,W,f,h)=>{for(let i=1;i<p.length;i++){const a=W.S[i-1],b=W.S[i];X.choc(W0,[p[i-1],p[i]],Math.min(f.b(a),f.b(b)),Math.max(f.t(a),f.t(b))+h)}};
 // mur de pierre à joints : h hauteur, ta [largeur, hauteur] des pierres ; co couronnement
 const mur=(p,h,o={})=>{const W=chemin(p),f=profil(W,h);corps(W,f,.42,CIMENT,o.jo??'#857f74');fin(()=>appareil(W,f,...(o.ta??[.42,.24]),o.e??.045,o.cs??GRIS));if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.07};corps(W,g,.48,CIMENT,o.co,.09)}neigeW(W,s=>f.t(s)+(o.co?.07:0),-.44,.04);heurt(p,W,f,o.bar?1:.05);return[W,f]};
 const enduit=(p,h,c)=>{const W=chemin(p),f=profil(W,h);corps(W,f,.22,CREPI,c);neigeW(W,f.t,-.21,-.01);heurt(p,W,f,.8);return[W,f]};
 // enrochement : gros blocs posés sur deux ou trois rangs, chacun en retrait du précédent
 const blocs=(p,h,cs=BLOC)=>{const W=chemin(p),f=profil(W,h);let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,f.t(s)-f.b(s)-.3);const n=Math.max(1,Math.round(m/.62));for(let j=0;j<n;j++){let s=-.4*rn();while(s<W.L-.2){const l=.65+.75*rn(),c=Math.min(W.L-.2,Math.max(.2,s+l/2)),b=f.b(c)+.22,t=f.t(c),r=(t-b)/n,y=b+r*(j+.5);s+=l*.94;rocher(W,c,y,-.28-j*.22,l*.56,r*.62,.42+.16*rn(),sc(lin(cs[rn()*cs.length|0]),.85+.3*rn()))}}heurt(p,W,f,.05);return[W,f]};
 // un bloc : sphère de 8 par 5, cabossée et à facettes
 const rocher=(W,s,y,e,a,b,c,k)=>{const n=8,m=5,d=Array.from({length:12},()=>.80+.3*rn()),o=rn()*6,P=(i,j)=>{const t=i/m*Math.PI-Math.PI/2,f=(j%n)/n*Math.PI*2+o,q=v=>Math.sign(v)*Math.pow(Math.abs(v),.72),w=i%m?d[(i*5+j%n*3)%12]:.92;return W.V(s+q(Math.cos(f)*Math.cos(t))*a*w,y+q(Math.sin(t))*b*w,e+q(Math.sin(f)*Math.cos(t))*c*w)};
  for(let i=0;i<m;i++)for(let j=0;j<n;j++)Q(P(i,j+1),P(i,j),P(i+1,j),P(i+1,j+1),PIERRE,sc(k,.9+.2*rn()))};
 // clôture : poteaux et lisses rondes ; y(s) bas, hs hauteurs des lisses
 const lisses=(W,s0,s1,y,o={})=>{const{hs=[.5,.92],c='#7d6a55',p=2.4,r=.05,e=0,po=1.05}=o,n=Math.max(1,Math.round((s1-s0)/p)),A=i=>s0+(s1-s0)*i/n;for(let i=0;i<=n;i++){const s=A(i),b=y(s);tube([W.V(s,b-.4,e),W.V(s,b+po,e)],r*1.25,c,0,6)}for(const h of hs)for(let i=0;i<n;i++){const a=A(i),b=A(i+1);tube([W.V(a,y(a)+h,e+r*1.6),W.V(b,y(b)+h,e+r*1.6)],r,c,0,6)}};
 // piquets jointifs ou espacés entre deux lisses
 const piquets=(W,s0,s1,y,o={})=>{const{h=1,l=.08,p=.17,c='#76624f'}=o,B=(s,w,e0,e1,a,b,k)=>{const t=lin(k);for(const[u,v,z]of[[e1,e1,1],[e0,e0,-1]])z>0?Q(W.V(s,a,u),W.V(s+w,a,u),W.V(s+w,b,u),W.V(s,b,u),BOIS,t):Q(W.V(s+w,a,v),W.V(s,a,v),W.V(s,b,v),W.V(s+w,b,v),BOIS,t);Q(W.V(s,b,e1),W.V(s+w,b,e1),W.V(s+w,b,e0),W.V(s,b,e0),BOIS,sc(t,1.1));Q(W.V(s,a,e0),W.V(s,a,e1),W.V(s,b,e1),W.V(s,b,e0),BOIS,t);Q(W.V(s+w,a,e1),W.V(s+w,a,e0),W.V(s+w,b,e0),W.V(s+w,b,e1),BOIS,t)};
  lisses(W,s0,s1,y,{hs:[.25,h-.2],c,po:h+.04,p:2,r:.035});fin(()=>{const n=Math.round((s1-s0)/p);for(let i=0;i<n;i++){const s=s0+(i+.5)*(s1-s0)/n-l/2;B(s,l,.075,.10,y(s)+.08,y(s)+h*(.97+.05*rn()),c)}})};
 const cloture=(p,o={},g=lisses)=>{const W=chemin(p),y=s=>K.hAt(...W.at(s));g(W,.05,W.L-.05,y,o);for(let i=1;i<p.length;i++){const a=y(W.S[i-1]),b=y(W.S[i]);X.choc(W0,[p[i-1],p[i]],Math.min(a,b)-.3,Math.max(a,b)+(o.h??1.05))}return W};
 // pelouse posée sur le terrain, l'été ; neigeW l'hiver
 const gazon=(p,e,k='#4b5f2e')=>{const x0=Math.min(...p.map(q=>q[1])),x1=Math.max(...p.map(q=>q[1]));for(let z=x0;z<x1;z+=.7){const c=z+.35,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[a,z+.7],[b,z+.7],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+e,z]),11,sc(lin(k),.9+.2*rn()))}}}};
 // ---- outils de ce secteur
 const MX=(...a)=>Math.max(...a);
 // jambe de force du mur au dessous de l'avant-toit
 const jambe=(M,u,k,d,c,e=.13)=>{const y=toitY(M,u,k)-.32,y0=y-d;poutre(M.V(u,y0,.03),M.V(u,y,k),e,e,c)};
 // balcon de bois : plancher, solives, garde-corps à barreaux
 const balB=(M,u,w,k,y,c,o={})=>{const p=o.d??'#6a4e3a';M.b(u,w,0,k,y-.1,y,BOIS,p);fin(()=>{const n=MX(2,Math.round(w/1.3));for(let i=0;i<=n;i++)M.b(mm(u+w-.12,u+i*w/n),.12,.01,k-.06,y-.27,y-.1,BOIS,va(p,.15))});
  const F=fil([M.at(u+.06,.04),M.at(u+.06,k-.06),M.at(u+w-.06,k-.06),M.at(u+w-.06,.04)]);garde(F,0,F.L,y,{c,p:.14,r:.55,pot:1.9,des:.15,...o});neige(M,u+.12,w-.24,.12,k-.14,y);pas(M,u,w,0,k,y);X.choc(M,[[u,0],[u,k],[u+w,k],[u+w,0]],y-.2,y+1)};
 // socle de pierre à face appareillée, dessus plat à l'altitude yt
 const socle=(p,yt,o={})=>{const W=chemin(p),t=typeof yt==='number'?()=>yt:s=>li(yt,s),f={b:s=>mm(K.hAt(...W.at(s,.15)),K.hAt(...W.at(s,.6)))-.35,t};corps(W,f,o.ep??.3,CIMENT,'#857f74');fin(()=>appareil(W,f,...(o.ta??[.4,.23]),.04,o.cs??GRIS));if(o.co)corps(W,{b:s=>t(s)-.02,t:s=>t(s)+.07},(o.ep??.3)+.06,CIMENT,o.co,.07);if(!o.nn)neigeW(W,s=>t(s)+(o.co?.07:0),-(o.ep??.3)-.02,.04);heurt(p,W,f,o.bar??.05);return[W,f]};
 // terre-plein : terrain ramené au moins à l'altitude y dans un quadrilatère a b c d (a-b devant, de gauche à droite)
 const plein=(a,b,c,d,y,l,k,n=10,q=5)=>{const P=(i,j)=>{const s=i/n,t=j/q,x=(a[0]*(1-s)+b[0]*s)*(1-t)+(d[0]*(1-s)+c[0]*s)*t,z=(a[1]*(1-s)+b[1]*s)*(1-t)+(d[1]*(1-s)+c[1]*s)*t;return[x,MX(y,K.hAt(x,z)+.02),z]};for(let i=0;i<n;i++)for(let j=0;j<q;j++)K.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),l,sc(lin(k),.94+.12*rn()))};
 // perron à deux volées qui se font face devant une galerie : a = [palier, haut, bas], b = de même par la droite ; k0..k1 : profondeur
 const perron=(M,O,y,g,k0,k1,a,b,c,bl)=>{const n=5,z=g-1.1;for(const[p,q,r]of[a,b]){const s=Math.sign(r-q);M.b(mm(p,q),Math.abs(q-p),k0,k1,z,y,CREPI,bl);pas(M,mm(p,q),Math.abs(q-p),k0,k1,y);neige(M,mm(p,q)+.05,Math.abs(q-p)-.1,k0,k1-.12,y);
   for(let i=0;i<n;i++){const u=q+(r-q)*i/n,v=q+(r-q)*(i+1)/n,h=y-(y-g)*(i+1)/(n+1);M.b(mm(u,v),Math.abs(v-u),k0,k1,z,h,CREPI,bl);pas(M,mm(u,v),Math.abs(v-u),k0,k1,h);neige(M,mm(u,v)+.03,Math.abs(v-u)-.06,k0,k1-.12,h,.04)}
   for(const[t,h]of[[.22,.25],[.55,.25],[.86,.09]]){poutre(M.V(p,y+t,k1+.03),M.V(q,y+t,k1+.03),.05,h,c);poutre(M.V(q,y+t,k1+.03),M.V(r,g+.12+t,k1+.03),.05,h,c)}for(const[u,h]of[[p,y],[q,y],[r,g+.05]])M.b(u-.06,.12,k1,k1+.1,h-.35,h+.98,BOIS,c);X.choc(M,[[p,k0],[p,k1],[r-s*.02,k1]],z,y+.95)}
  M.b(mm(a[2],b[2]),Math.abs(b[2]-a[2]),k0,k1+.25,z,g+.02,CIMENT,'#a59f93');pas(M,mm(a[2],b[2]),Math.abs(b[2]-a[2]),k0,k1+.25,g+.02)};
 // barres à neige : deux rangs sur le pan de la rue
 const barres=(M,a,b)=>fin(()=>{for(const[k,d]of[[1.0,.8],[-1.35,2.4]])for(let u=a+d;u<b-d-.2;u+=2.05){const v=mm(b-d,u+1.95),y=toitY(M,u,k),z=toitY(M,v,k);if(Math.abs(y-z)<.12)poutre(M.V(u,y+.13,k),M.V(v,z+.13,k),.05,.1,'#3b3b3a',METAL)}});
 // repère inverse : (x, z) vers (u, k)
 const inv=F=>{const o=F.at(0,0),e=F.at(1,0),f=F.at(0,1);return(x,q)=>[(x-o[0])*(e[0]-o[0])+(q-o[1])*(e[1]-o[1]),(x-o[0])*(f[0]-o[0])+(q-o[1])*(f[1]-o[1])]};
 // butte d'herbe au pied d'un mur : de l'altitude y au mur jusqu'au terrain, en pente douce
 const butte=(M,u0,u1,k0,k1,y,ta=2.4)=>{const n=Math.ceil((u1-u0)/1.1),q=10,f=t=>t*t*(3-2*t),P=(i,j)=>{const u=u0+(u1-u0)*i/n,k=k0+(k1-k0)*j/q,p=M.at(u,k),g=K.hAt(...p),e=f(mm(1,(u-u0)/ta,(u1-u)/ta))*f(1-j/q);return[p[0],g+.02+MX(0,y(u)-g)*e,p[1]]};for(let i=0;i<n;i++)for(let j=0;j<q;j++)K.quad(P(i,j+1),P(i+1,j+1),P(i+1,j),P(i,j),11,sc(lin('#4c6030'),.94+.12*rn()))};
 // replat d'herbe derrière un mur de soutènement : à l'altitude y jusqu'à rejoindre la pente
 const replat=(p,y,w)=>{const W=chemin(p),n=Math.ceil(W.L/1.1),q=5,P=(i,j)=>{const a=W.at(W.L*i/n,-.15-(w-.15)*j/q),g=K.hAt(...a)+.02;const e=mm(1,W.L*i/n/1.6,W.L*(1-i/n)/1.6);return{p:[a[0],g+MX(0,y-g)*e*(2-e),a[1]],t:g>=y||e<.01}};for(let i=0;i<n;i++)for(let j=0;j<q;j++){const c=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];if(c.some(a=>!a.t))K.quad(...c.map(a=>a.p),11,lin('#4c6030'))}};
return{
 // 767 : chalet blanc au grand pignon brun ; terrasse sur socle de pierre, barrière à quatre planches, appentis au sud, clôture du pré
 ub_767(){graine(767);const M=m(3),A=m(0),B=m(2),y=1721.25,BR='#643a29',MI='#bd8b4c',CR='#ebe7e0';
  socle([A.at(5.9,.1),A.at(5.9,1.4),M.at(-1.4,1.5),M.at(12.1,1.5),M.at(12.1,.1)],y-.2,{nn:1,cs:GRIS,ta:[.62,.38]});
  M.b(-1.55,13.75,0,1.66,y-.2,y,CIMENT,'#9d978a');A.b(5.8,1.62,0,1.55,y-.2,y,CIMENT,'#9d978a');pas(M,-1.55,13.75,0,1.6,y);pas(A,5.8,1.62,0,1.5,y);neige(M,-1.4,13.4,.1,1.4,y);
  M.b(3.2,1.05,1.46,1.58,1718.4,1721.04,CIMENT,'#8f897d');M.b(3.3,.85,1.5,1.6,1718.4,1720.95,BOIS,'#1d1a18');const FP=[[-1719.6,-2006.6],[-1722.6,-2002.6],[-1722.3,-1998.6],[-1720.2,-1994.4],[-1719.6,-1991.6],[-1717,-1985]],iF=inv(M);butte(M,-7.5,18.5,.2,MX(3.4,mm(9,...FP.map(q=>iF(...q)).filter(q=>q[0]>-7&&q[0]<17).map(q=>q[1]-.25))),u=>1719.7+MX(0,u-4)*.11,4);
  const F=fil([A.at(5.9,1.46),M.at(-1.46,1.56),M.at(12.1,1.56),M.at(12.1,.35)]),li=[[.16,.13],[.4,.13],[.64,.13],[.88,.13]],c=F.S[1]+11.3;
  garde(F,0,c,y,{c:BR,li,pot:1.55,h:1.02});garde(F,c,F.L,y,{c:MI,li,pot:1.4,h:1.02});X.choc(M,[[-1.5,1.6],[12.1,1.6],[12.1,.35]],1718.2,y+1);X.choc(A,[[5.9,1.5],[8.9,1.5]],1718.6,y+1);
  // escalier au nord
  for(let i=0;i<4;i++){const h=y-.2*(i+1);A.b(5.8-.31*(i+1),.32,.12,1.42,h-.9,h,CIMENT,'#a29c90');pas(A,5.8-.31*(i+1),.32,.1,1.42,h)}
  for(const v of[.3,.58,.9])poutre(A.V(5.88,y+v,1.46),A.V(4.58,y-.8+v,1.46),.05,.12,BR);A.b(4.55,.09,1.42,1.51,y-1.3,y+.16,BOIS,BR);
  // appentis blanc au sud
  const u0=2.75,u1=6.95,k1=1.45,ya=1723.62,yb=1723.22,V=B.V,T=[[u0-.15,k1+.28],[u1+.15,k1+.28],[u1+.15,0],[u0-.15,0]],yk=k=>ya+(yb-ya)*k/k1;
  B.b(u0,u1-u0,k1-.16,k1,1720.2,yb-.03,CREPI,CR);for(const u of[u0,u1-.16])B.b(u,.16,0,k1,1720.2,yb-.03,CREPI,CR);for(const[u,s]of[[u0,1],[u1,-1]]){const p=s>0?[V(u,yb-.05,0),V(u,yb-.05,k1),V(u,ya-.03,0)]:[V(u,yb-.05,k1),V(u,yb-.05,0),V(u,ya-.03,0)];Q(...p,p[2],CREPI,lin(CR))}
  Q(...T.map(([u,k])=>V(u,yk(k)+.06,k)),METAL,lin('#c9bfa8'));Q(...[...T].reverse().map(([u,k])=>V(u,yk(k)-.03,k)),BOIS,lin('#6a4a36'));B.b(u0-.15,u1-u0+.3,k1+.26,k1+.3,yk(k1+.28)-.07,yk(k1+.28)+.07,BOIS,'#8a7358');B.b(u0-.17,.04,0,k1+.28,yb-.02,yb+.06,BOIS,'#8a7358');
  quad(...T.map(([u,k])=>V(u,yk(k)+.14,k)),5,[.13,.125,.12]);
  // corbeaux de l'avant-toit
  for(const[N,l]of[[A,[.5,3.7,6.9]],[B,[.45,3.6,6.9]]])for(const u of l){const h=toitY(N,u,.55)-.2;N.b(u-.09,.18,0,.75,h-.24,h,BOIS,BR);N.b(u-.09,.18,0,.4,h-.44,h-.24,BOIS,BR)}
  for(const u of[.4,4.87,9.3]){const h=toitY(M,u,.2)-.16;M.b(u-.1,.2,0,.36,h-.24,h,BOIS,BR)}
  cloture(FP,{hs:[.36,.8],c:'#8f8677',p:2.5,po:.92,r:.055})},
 // 683 : long balcon de planches sous le pignon, clôture brune du pré, mur de grosses pierres au bord de la route
 ub_683(){graine(683);const M=m(2),B='#5c3024',y=1738.2;balB(M,-.35,10.1,1.6,y,B,{d:'#4a2a20',p:.17,r:.74,pot:1.7});
  for(const u of[.35,2.8,5.25,7.6,9.75]){const h=toitY(M,Math.min(9.9,Math.max(.1,u)),.4)-.17;M.b(u-.1,.2,0,.85,h-.24,h,BOIS,'#6a3a2a')}
  for(const u of[.3,4.9,9.6])poutre(M.V(u,y-1.15,.05),M.V(u,y-.14,1.1),.13,.13,'#5a3224');
  cloture([[-1641,-1827.6],[-1636,-1828],[-1631.9,-1827.7],[-1626.7,-1826.3],[-1624.4,-1825.3]],{hs:[.3,.65,1.0],c:'#6e3b2c',p:2.4,po:1.12,r:.055});
  const q=[[-1631.4,-1815.6],[-1630.2,-1814.7],[-1628.9,-1813.7],[-1627.5,-1812.9],[-1625.2,-1811.5],[-1623.6,-1810.5]];socle(q,1728.78,{ep:.42,ta:[.56,.4],cs:['#a39d92','#8f8a80','#b3a994','#9a9484','#857f76']});replat(q,1728.71,3.6);for(let i=1;i<q.length;i++)X.choc(W0,[q[i-1],q[i]],1726,1729);
  cloture([[-1617.6,-1831.8],[-1619.2,-1824],[-1621.1,-1814.5]],{h:1.05,l:.1,p:.14,c:'#8f8b82'},piquets)},
 // 561 : terrasse blanche en angle, garde-corps de fer
 ub_561(){graine(561);const M=m(3),B=m(2),y=1726.05,W_='#eae6dc';M.b(4.08,5.1,0,1.86,1722.6,y-.13,CREPI,W_);B.b(0,4.3,0,1.3,1722.6,y-.13,CREPI,W_);
  M.b(4.0,5.27,0,1.95,y-.13,y,CIMENT,'#cbc6ba');B.b(0,4.38,0,1.38,y-.13,y,CIMENT,'#cbc6ba');pas(M,4,5.27,0,1.9,y);pas(B,0,4.38,0,1.35,y);neige(M,4.1,5.0,.1,1.8,y);
  const F=fil([M.at(4.06,.05),M.at(4.06,1.88),M.at(M.L+1.31,1.88),B.at(4.32,1.31),B.at(4.32,.05)]);garde(F,0,F.L,y,{c:'#2d2b2b',l:METAL,p:.125,r:.2,pot:1.35,h:1,li:[[.94,.05],[.07,.04]],des:.05});X.choc(M,[[4,0],[4,1.9],[M.L+1.35,1.9]],1722.8,y+1);X.choc(B,[[-1.9,1.35],[4.35,1.35],[4.35,0]],1722.8,y+1);
  for(const u of[.3,M.L/2,M.L-.3]){const h=toitY(M,u,.3)-.17;M.b(u-.1,.2,0,.7,h-.24,h,BOIS,'#5a3020')}
  butte(M,-6.5,16.5,-.3,9.5,()=>1725.6,5)},
 // 674 et 713 : jumelles du 676 ; galerie sous l'avant-toit, perron, barres à neige
 ub_674(){graine(674);const M=m(1),O=outils(K,M),y=1693.9,OR='#b0682f',OF='#8f5226',BL='#dedacd',CR='#ddd8ca',k=1.8;
  // avant-corps au sud, fenêtre et soupiraux
  {const ta=toitY(M,.05,1.2)-.16,tb=toitY(M,3.35,1.2)-.16;for(let i=0;i<8;i++){const a=3.4*i/8,b=3.4*(i+1)/8;M.b(a,b-a+.002,0,1.3,1691.6,mm(toitY(M,a+.02,1.25),toitY(M,a+.02,.1))-.14,CREPI,CR)}
   for(const[u,w,h,q]of[[1.1,.72,1695.05,1.0],[2.75,.34,1695.3,.62]]){O.b(u-.06,w+.12,1.3,1.33,h-.06,h+q+.06,CIMENT,'#cfc9ba');O.vitre(u,w,h,q,1.345,.3);O.b(u+w/2-.03,.06,1.35,1.37,h,h+q,BOIS,'#5a4030')}O.ais(1.86,.72,1695.05,1.0,1.33,OF,.15);
   for(const u of[1.75,2.8])O.vitre(u,.34,1692.95,.42,1.32,.2)}
  M.b(3.4,11.9,0,k,y-.16,y,CIMENT,'#b4aea1');pas(M,3.4,11.9,0,k,y);M.b(4.4,10.9,k-.16,k-.01,1691.8,y-.16,CREPI,BL);M.b(3.45,.95,k-.5,k-.4,1691.8,y-.16,CREPI,'#3a3632');M.b(3.4,.12,.0,k,1691.8,y-.16,CREPI,BL);
  const yt=u=>toitY(M,u,k-.1)-.14;for(const[u,b]of[[3.45,1691.8],[6.1,y],[9.95,y],[12.85,y]])M.b(u-.15,.3,k-.32,k-.02,b,yt(u)-.05,BOIS,OR);{const h=yt(8);M.b(3.3,9.75,k-.34,k-.02,h-.26,h,BOIS,OF)}
  const L3=[[.1,.27],[.44,.27],[.84,.08]];garde(fil([M.at(0,0),M.at(15.5,0)]),3.6,5.05,y,{c:OR,li:L3,e:k-.03,pot:1.5,h:.92});garde(fil([M.at(0,0),M.at(15.5,0)]),6.4,10.1,y,{c:OF,li:L3,e:k-.03,pot:1.85,h:.92});garde(fil([M.at(0,0),M.at(15.5,0)]),11.3,12.8,y,{c:OF,li:L3,e:k-.03,pot:1.5,h:.92});
  perron(M,O,y,1692.82,k,k+1.12,[5.0,6.4,7.8],[11.3,10.1,8.8],OR,BL);
  // pignon de planches au nord
  for(let u=12.9;u<15.5;u+=.26){const h=mm(yt(u),yt(u+.26));if(h>1692.6)M.b(u,.255,k-.24,k-.16,1691.9,h,BOIS,va('#6b3527',.2))}
  barres(M,1.0,15.6);barres(m(2),1.2,m(2).L-1.2)},
 ub_713(){graine(713);const M=m(1),O=outils(K,M),y=1695.4,B='#6d4632',BL='#d9d4c5',CR='#d6ceb8',k=1.8;
  M.b(2.3,10.1,0,k,y-.16,y,CIMENT,'#aea89b');pas(M,2.3,10.1,0,k,y);M.b(2.3,10.1,k-.16,k-.01,1693.4,y-.16,CREPI,BL);M.b(2.3,.12,0,k,1693.4,y-.16,CREPI,BL);
  const yt=u=>toitY(M,u,k-.1)-.14;for(const u of[2.7,6.35])M.b(u-.28,.56,k-.5,k-.02,1693.4,yt(u)-.05,CREPI,CR);for(const u of[9.6,12.2])M.b(u-.12,.24,k-.28,k-.03,y-.2,yt(u)-.05,BOIS,B);{const h=yt(7);M.b(2.3,10.1,k-.34,k-.02,h-.26,h,BOIS,'#5a3828')}
  const L3=[[.1,.27],[.44,.27],[.84,.08]],W=fil([M.at(0,0),M.at(15.5,0)]);for(const[a,b]of[[3,6.05],[6.65,9.5],[9.7,10.9]])garde(W,a,b,y,{c:B,li:L3,e:k-.05,pot:1.6,h:.92});
  // quelques marches vers la route, au nord
  for(let i=0;i<3;i++){const h=y-.16*(i+1);M.b(10.95,1.3,k+.3*i,k+.3*(i+1),1693.6,h,CIMENT,'#a8a295');pas(M,10.95,1.3,k+.3*i,k+.3*(i+1),h)}for(const u of[10.9,12.28]){O.b(u-.05,.1,k+.8,k+.9,y-1.1,y+.45,BOIS,B);for(const v of[.45,.88])poutre(M.V(u,y+v,k),M.V(u,y-.48+v,k+.85),.05,.16,B)}
  for(let u=12.45;u<14.2;u+=.26){const h=mm(yt(u),yt(u+.26));if(h>1694.8)M.b(u,.255,k-.24,k-.16,1693.6,h,BOIS,va('#5e3a2b',.2))}
  barres(M,.8,14);barres(m(2),1,m(2).L-1)},
 // 1689 : chalet de bois sur soubassement de pierre, deux balcons au sud, celui du bas tournant à l'est
 ub_1689(){graine(1689);const M=m(6),E=m(5),L=M.L,B='#a8875e',D='#8a6c4a',y1=1741.7,y2=1744.3;
  {const w=L-3.2+1.3;M.b(3.2,w,0,1.3,y1-.12,y1,BOIS,D);E.b(0,6.2,0,1.3,y1-.12,y1,BOIS,D);const F=fil([M.at(3.26,.05),M.at(3.26,1.24),M.at(L+1.24,1.24),E.at(6.14,1.24),E.at(6.14,.05)]);garde(F,0,F.L,y1,{c:B,p:.15,r:.62,pot:1.7});pas(M,3.2,w,0,1.3,y1);pas(E,0,6.2,0,1.3,y1);neige(M,3.3,w-.2,.1,1.15,y1);X.choc(M,[[3.2,0],[3.2,1.3],[L+1.3,1.3]],y1-.3,y1+1);X.choc(E,[[-1.3,1.3],[6.2,1.3],[6.2,0]],y1-.3,y1+1);
   for(const u of[3.5,5.6,7.5,L-.2])poutre(M.V(u,y1-1,.04),M.V(u,y1-.14,1.0),.16,.16,D);for(const u of[2.2,4.4,6])poutre(E.V(u,y1-1,.04),E.V(u,y1-.14,1.0),.16,.16,D)}
  balB(M,L-4.1,3.6,1.15,y2,B,{d:D,p:.15,r:.62});for(const u of[L-3.9,L-.75])poutre(M.V(u,y2-.95,.04),M.V(u,y2-.14,.9),.16,.16,D);
  // pannes et jambes du grand débord
  for(const f of[.02,.27,.5,.73,.98]){const u=L*f,h=toitY(M,u,1)-.22;M.b(u-.12,.24,-.05,1.45,h-.26,h,BOIS,D);if(f<.1||f>.9||f===.5)poutre(M.V(u,h-1.25,.05),M.V(u,h-.2,1.15),.17,.17,D)}},
 // 1962 : garage sous dalle, cadre blanc, deux vantaux ; mur de moellons le long de la route
 ub_1962(){graine(1962);const M=m(3),O=outils(K,M),L=M.L,g=1719.3,W_='#e9e6de';M.b(0,.5,0,.14,g,1722.45,CREPI,W_);M.b(L-.78,.78,0,.14,g,1722.45,CREPI,W_);M.b(.5,L-1.28,0,.14,1721.85,1722.45,CREPI,W_);
  porte(O,.52,L-1.32,1719.72,2.12,'#6b3b2b',2);for(const f of[.25,.5,.75])O.b(.6,L-1.48,.056,.07,1719.72+2.12*f,1719.76+2.12*f,BOIS,'#54301f');M.b(-.2,L+.4,-.4,.34,1722.45,1722.74,CIMENT,'#c9c5bb');neige(M,-.1,L+.2,-.3,.25,1722.74);
  mur([M.at(L+0.15,0.1),M.at(L+4,0.1),M.at(L+8,0.3),M.at(L+12.5,0.1)],1.55,{ta:[.4,.22],cs:['#a89c88','#b5a78f','#978d7c','#8a8375','#beb29c']})},
 // 1952 : ouvertures du pignon sur rue sous linteaux de bois ; clôture de rondins au bord de la chaussée
 ub_1952(){graine(1952);const M=m(0),O=outils(K,M),V='#4b3732',T='#6d5a47';for(const[u,w,a,b,n]of[[4.9,.52,1720.33,1721.13,3],[7.27,.8,1719.95,1721.12,5]]){O.b(u-.03,w+.06,0,.02,a-.03,b+.02,BOIS,'#2c211d');for(let i=0;i<n;i++)O.b(u+w*i/n+.006,w/n-.012,.02,.05,a,b,BOIS,O.va(V,.1))}
  O.b(4.68,1.12,0,.075,1721.12,1721.27,BOIS,T);O.b(7.08,1.14,0,.075,1721.12,1721.29,BOIS,T);O.b(5.86,.25,0,.03,1720.7,1721.08,METAL,'#c9c5ba');O.b(5.89,.19,.03,.036,1720.74,1721.04,METAL,'#4b4d4d');O.b(7.6,.16,0,.02,1721.4,1721.52,METAL,'#8d8b84');O.b(0,M.L,0,.035,1718.9,1719.42,CIMENT,'#b9b4a8');
  cloture([M.at(-3.5,3.3),M.at(3,3.3),M.at(M.L+3,3.3)],{hs:[.45,.95],c:'#978d7e',p:3.1,po:1.08,r:.075})},
 // 680 : au bord de la route, garage de béton à demi enterré, escalier et muret de pierre sèche (le chalet lui-même est dans le relevé)
 ub_680(){graine(680);const l=[-1829.1,-2116.2],r=[-1829.5,-2113.4],M=repere(l,r),L=M.L,C='#d5cfbd',N='#1d1b1a',D=1.05,g=MX(K.hAt(...M.at(.3,.4)),K.hAt(...M.at(L-.3,.3)))+.03,z=g-.9,yh=g+3;
  for(const u of[0,L-.42])M.b(u,.42,-5,0,z,yh,CREPI,C);M.b(.42,L-.84,-.3,0,g+2.12,yh,CREPI,C);M.b(.42,L-.84,-5,-D,z,yh,CREPI,N);M.b(.42,L-.84,-D,-.3,g+2.12,yh,CREPI,N);for(const u of[.42,L-.45])M.b(u,.03,-D,-.32,z,g+2.12,CREPI,'#45413b');M.b(.42,L-.84,-D-.1,.05,z,g+.1,CIMENT,'#77726a');
  M.b(-.12,L+.24,-5.1,.16,yh,yh+.12,CIMENT,'#c4bead');M.b(-.04,L+.08,-5.02,.04,yh+.12,yh+.95,CREPI,'#cbc5b2');M.b(-.1,L+.2,-5.1,.1,yh+.95,yh+1.05,CIMENT,'#bdb7a7');neige(M,-.05,L+.1,-5,.02,yh+1.05);
  for(const u of[.42,L-.5])M.b(u,.08,-.28,-.2,g,g+2.12,BOIS,'#5a3a2a');M.b(.42,L-.84,-.28,-.2,g+2.02,g+2.14,BOIS,'#5a3a2a');X.choc(M,[[0,-5],[0,0],[.42,0]],z,yh);X.choc(M,[[L-.42,0],[L,0],[L,-5]],z,yh);X.choc(M,[[.42,-D],[L-.42,-D]],z,yh);
  // escalier de béton à droite, qui monte le long de la route
  const a0=M.at(L+.75,-1.5),E=repere(a0,[a0[0]+2.1,a0[1]+3.637]);for(let i=0;i<14;i++){const h=g+.2*(i+1);E.b(.3*i,.3,-1.1,0,h-1.5,h,CIMENT,va('#a8a294',.12));pas(E,.3*i,.3,-1.1,0,h);neige(E,.3*i+.02,.26,-1.05,-.05,h,.05)}
  E.b(4.2,.8,-1.1,0,g+2.2,g+2.8,CIMENT,'#a8a294');pas(E,4.2,.8,-1.1,0,g+2.8);
  // muret de pierre sèche, dans le prolongement du soutènement voisin, et son coffret
  const p=[[-1836.05,-2125.4],[-1834.9,-2123.1],[-1833.6,-2120.7],[-1832.2,-2118.3],[-1830.7,-2116.1]],hm=[[0,1.15],[5.9,1.1],[8.6,.85],[10.7,.35]];mur(p,hm,{ta:[.42,.17],cs:['#b9ab90','#a99c84','#c7b99d','#978c78','#aca28e'],jo:'#7d7565',e:.05});
  {const W=chemin(p),s=W.L*.36,a=W.at(s,.02),b=W.at(s+.42,.02),N=repere(a,b),y=K.hAt(...a);N.b(0,.42,-.1,.1,y-.2,y+.95,METAL,'#dcd8c8');N.b(.02,.38,.1,.115,y+.02,y+.9,METAL,'#d2cebd')}
  // talus d'herbe : du haut du muret et du toit du garage jusqu'au terrain
  const A=p[0],iM=inv(M),iE=inv(E),
   wh=s=>{if(s>=10.7)return MX(0,.35-(s-10.7)*.7);s=MX(0,s);for(let i=1;i<hm.length;i++)if(s<=hm[i][0]){const[a,b]=hm[i-1],[c,d]=hm[i];return b+(d-b)*(s-a)/(c-a)}return 0},
   P=(x,q)=>{const s=(x-A[0])*.508+(q-A[1])*.861,n0=s<11?.2:-.6;let n=(x-A[0])*.861-(q-A[1])*.508,ho=0;if(n<n0){x+=(n0-n)*.861;q-=(n0-n)*.508;n=n0;ho=1}
    let[u,k]=iM(x,q);if(u>.02&&u<L&&k>-5.04&&k<.2){[x,q]=M.at(L,k);u=L;ho=1}
    const T=K.hAt(x,q)+.02,yr=K.hAt(A[0]+s*.508-.17,A[1]+s*.861+.1),[a,c]=iE(x,q),st=g+2.8*mm(1,MX(0,a/4.2)),w=s<11?yr+wh(s)-.07:-1e9,
     li=u<.02?g+1.7*Math.hypot(MX(0,-u),MX(0,-k)):u<L-.02||k<-5.5?1e9:c<-1.1?st+.05+(-1.1-c)*1.1:c<=0?st-(a>5?.03:.25):st-.1-c*1.5,d=Math.hypot(MX(0,-u,u-L-6),MX(0,k+.3,-7-k)),
     h=MX(T,mm((s<11?yr+wh(s)-.07:yr)+(n-n0)*(s<11?.8:1.6),li,MX(g+2.78-.5*MX(0,d-1),w)));return{p:[x,h,q],t:h-T<.01,ho}},
   nappe=(F,U,V,sa)=>{for(let i=0;i+1<U.length;i++)for(let j=0;j+1<V.length;j++){if(sa?.(U[i],V[j]))continue;const q=[[i,j+1],[i+1,j+1],[i+1,j],[i,j]].map(([a,b])=>P(...F.at(U[a],V[b])));if(q.every(a=>a.t)||q.every(a=>a.ho))continue;K.quad(...q.map(a=>a.p),11,lin('#4c6030'))}},U=[0,L/2,L],V=[];
  for(let i=1;i<19;i++)U.unshift(-.75*i);for(let i=-7;i<20;i++)V.push(i<=0?-5.05+.75*i:i<8?-5.05+.7214*i:.75*(i-7));
  nappe(M,U,V,(u,k)=>u>-.01&&k>-5.06);nappe(E,[-1.6,-.8,0,.6,1.2,1.8,2.4,3,3.6,4.2,4.95,5.05,6.3,7.2,8.2,9.4],[-9.1,-8.1,-7.1,-6.1,-5.1,-4.1,-3.1,-2.1,-1.5,-1.1,-.55,0,.4,.8,1.2])},
}};
