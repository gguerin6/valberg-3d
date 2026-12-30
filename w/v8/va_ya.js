// Valberg, secteur nord-centre : 2226 (chalet, terrasse, escalier, barrière de l'allée), 2014, 2059 (grand chalet, terrasse et garage), 1655, 2063, 1647, 1049 (appentis et clôture), 2214 (loges), 2208 (murette).
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude ; murs et clôtures : de gauche à droite pour qui regarde.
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
return{
 // 2226 : balcon du pignon, jambes, rosace ; terrasse sur socle de pierre et escalier à l'ouest ; barrière de l'allée
 ya_2226(){graine(2226);const M=m(2),A=m(5),B=m(4),C=m(3),E=m(1),br='#7d5f49',cl='#967a5e',L=M.L;
  balB(M,0,L,1.2,1683.8,cl,{d:'#7a5d47',tete:.05});for(const u of[.35,L*.27,L/2,L*.73,L-.35])jambe(M,u,1,.95,br);for(const u of[.06,L/2,L-.06])M.b(u-.08,.16,.01,.13,1681.4,toitY(M,u,.1)-.35,BOIS,br);
  {const y=toitY(M,L/2,.1)-1.25,n=10,c=lin('#b08e68');for(let i=0;i<n;i+=1){const a=i/n*6.2832,b=(i+1)/n*6.2832,r=.34,p=(t,q,k)=>M.V(L/2+Math.cos(t)*q,y+Math.sin(t)*q,k);Q(p(a,.08,.2),p(a,r,.15),p(b,r,.15),p(b,.08,.2),BOIS,sc(c,i%2?.7:1.05))}}
  for(const u of[.5,L/2,L-.5])poutre(M.V(u,1682.75,.03),M.V(u,1683.55,1),.13,.13,br);
  for(const u of[.35,A.L/2,A.L-.35])jambe(A,u,.95,.8,br);for(const u of[.5,B.L-.4])jambe(B,u,.55,.6,br);
  for(const[N,u,w,y,h]of[[M,2.75,1.6,1683.9,1.9],[M,5.15,1.6,1683.9,1.9],[A,.7,1.3,1680.65,1.8],[E,3.5,2.4,1680.6,2.1]]){for(const[a,b,c,d]of[[u-.11,.11,y,y+h],[u+w,.11,y,y+h],[u-.11,w+.22,y+h,y+h+.12]])N.b(a,b,.01,.05,c,d,BOIS,'#9a7a5c')}
  {const x=-1643.4,z=-1678.9,y=K.yR(x,z);const N=repere([x-.22,z],[x+.22,z]);N.b(0,.44,-.22,.22,y-.3,y+1.5,METAL,'#2b2b2c');N.b(-.07,.58,-.29,.29,y+1.68,y+1.76,METAL,'#2b2b2c');for(const u of[0,.38])for(const k of[-.22,.16])N.b(u,.06,k,k+.06,y+1.5,y+1.68,METAL,'#2b2b2c')}
  C.b(.05,.17,.01,.17,1680.3,1683.6,BOIS,br);
  // terrasse et socle
  const T=1680.6,k=1.7,x=A.L+.7,p=[[0,0],[0,k],[x,k],[x,.05]].map(q=>A.at(...q));A.b(0,x,-.02,k,T-.12,T,CIMENT,'#a39d92');pas(A,0,x,0,k,T);socle(p,T,{ep:.25,nn:1});neige(A,0,x,.1,k-.1,T);
  const F=fil([A.at(.06,.05),A.at(.06,k-.08),A.at(x-.06,k-.08)]);garde(F,0,F.L,T,{c:cl,p:.15,r:.45,pot:1.5,des:0});X.choc(A,[[0,0],[0,k],[x,k]],T-2.5,T+1);
  let x1=x;for(let i=0;i<17;i++){const y=T-.17*(i+1),u=x+.28*i,g=sol(A,u+.14,.8);if(y<g-.05)break;A.b(u,.29,.35,1.45,g-.3,y,CIMENT,va('#9c958a',.12));pas(A,u,.29,.35,1.45,y);x1=u}
  {const u1=x1+.2,y1=T-.17*((x1-x)/.28+1);tube([A.V(x,T+.95,1.4),A.V(u1,y1+.95,1.4)],.045,'#967a5e',0,6);for(const t of[0,.5,1])tube([A.V(x+(u1-x)*t,T+(y1-T)*t-.05,1.4),A.V(x+(u1-x)*t,T+(y1-T)*t+.95,1.4)],.04,'#967a5e',0,6)}
  // rocaille au nord-ouest de la terrasse, barrière à une lisse le long de l'allée
  blocs([[-1657.2,-1683.2],[-1658.3,-1680.4],[-1658.9,-1677.6]],.45);
  cloture([[-1641.5,-1664.1],[-1640.7,-1668],[-1639.8,-1671.6],[-1638.9,-1675.6],[-1637.8,-1679.8]].reverse(),{hs:[.6],c:'#8a7058',p:2.3,r:.06,po:.72,h:.75})},
 // 2014 : trois balcons à barreaux, jambes, planche penchée, moellons au coin
 ya_2014(){graine(2014);const M=m(2),O=outils(K,M),L=M.L,y0=1683.1,c='#7a5236';balB(M,4.1,5.1,1.25,y0+5.7,c,{d:'#6a4a34'});balB(M,1.9,2.2,1.1,y0+3.1,c,{d:'#6a4a34'});balB(M,8.8,mm(3.5,L-8.8),1.1,y0+3.1,c,{d:'#6a4a34'});
  for(const u of[.4,L*.28,L/2,L*.72,L-.4])jambe(M,u,1,.8,'#6b4830');for(const u of[.06,L-.16])M.b(u,.1,.02,.12,y0,toitY(M,u,.1)-.4,METAL,'#9a9994');
  poutre(M.V(6,y0+3.3,.05),M.V(6.7,y0+2.95,.05),.05,.24,'#8a5a34');
  fin(()=>{for(let y=y0+.1,i=0;y<y0+2.7;y+=.34,i++){const w=i%2?.55:.36;O.b(L-w-.01,w,.0,.05,y,y+.32,PIERRE,O.va('#b5ad9f',.2))}})},
 // 2059 : balcons, jambes ; terrasse sur murs de pierre avec garage dessous ; mur de la pelouse et mur de la cour
 ya_2059(){graine(2059);const M=m(1),S=m(2),P=m(4),G=m(6),c='#8d7258',d='#6f563f';
  balB(M,.1,M.L-.1,1.3,1689.35,c,{d});for(const u of[.25,M.L/2,M.L-.25])M.b(u-.08,.16,1.1,1.26,sol(M,u,1.2)-.2,1689.1,BOIS,d);for(const u of[.4,M.L/2,M.L-.4])jambe(M,u,.55,.7,d);
  balB(S,2.1,3.95,1.15,1692.45,c,{d});balB(S,0,1.9,1,1689.65,c,{d});for(const N of[S,P,G])for(const u of[.35,N.L/2,N.L-.35])jambe(N,u,.95,.85,d);
  // avant-toits des deux grands pignons au-dessus du petit : débord et planche de rive
  {const t=.43608,cs=Math.cos(t),sn=Math.sin(t),p=(u,w,y)=>[(u-2221.63)*cs-(w-859.96)*sn,y,(u-2221.63)*sn+(w-859.96)*cs],y1=u=>1697.85-.45*Math.abs(u-9.05),y2=u=>1698.25-.45*Math.abs(u-18.1),tuile=lin('#6b4f45'),riv=lin('#c0a684');
   for(const[a,b,w,y]of[[9.05,13.6,11.58,y1],[13.6,16.4,10.9,y2]]){const h=w+.62,A=y(a)+.02,B=y(b)+.02,e=.2;Q(p(a,h,A),p(b,h,B),p(b,w-.05,B),p(a,w-.05,A),BOIS,tuile);Q(p(a,w,A-e),p(b,w,B-e),p(b,h,B-e),p(a,h,A-e),BOIS,sc(riv,.6));Q(p(a,h,A-e-.05),p(b,h,B-e-.05),p(b,h,B),p(a,h,A),BOIS,riv);Q(p(b,h,B),p(a,h,A),p(a,h,A-e-.05),p(b,h,B-e-.05),BOIS,riv)}}
  // terrasse : dalle claire, mur de pierre couronné, ouverture du garage à droite
  const T=1687,a=[-1645.8,-1698.2],b=[-1635.4,-1693.35],e=[-1633.35,-1697.75],W=repere(a,b),L=W.L,g0=6.1,g1=10.7,V=W.V,pl='#a8968a';
  {const h=[-1647.3,-1700.6];Q([a[0],T,a[1]],[b[0],T,b[1]],[e[0],T,e[1]],[-1640.5,T,-1701.1],CIMENT,lin(pl));Q([a[0],T,a[1]],[-1640.5,T,-1701.1],[-1641.8,T,-1698.6],[h[0],T,h[1]],CIMENT,lin(pl));pas(W,0,L,-3.6,0,T);
   socle([h,a,W.at(g0)],T,{co:'#d2ccc0',bar:.1,ta:[.55,.3]});socle([W.at(g1),b,e],T,{co:'#d2ccc0',bar:.1,ta:[.55,.3]})}
  {const y0=1684.15,y1=1686.55;W.b(g0-.1,g1-g0+.2,-.3,.06,y1,y1+.3,BOIS,'#8a6a4a');W.b(g0,g1-g0,-.3,.02,y1+.3,T,CIMENT,'#d2ccc0');for(const u of[g0-.02,g1-.18])W.b(u,.2,-.28,.05,y0-.3,y1,BOIS,'#8a6a4a');
   const n=-2.5,q=lin('#5c5852');Q(V(g0,y0-.3,n),V(g1,y0-.3,n),V(g1,y1,n),V(g0,y1,n),CIMENT,sc(q,.5));Q(V(g0,y0-.3,0),V(g0,y0-.3,n),V(g0,y1,n),V(g0,y1,0),CIMENT,sc(q,.7));Q(V(g1,y0-.3,n),V(g1,y0-.3,0),V(g1,y1,0),V(g1,y1,n),CIMENT,sc(q,.7));Q(V(g0,y1,n),V(g1,y1,n),V(g1,y1,0),V(g0,y1,0),CIMENT,sc(q,.45));X.choc(W,[[g0,0],[g0,n],[g1,n],[g1,0]],y0,y1)}
  neige(W,.2,L-.4,-3.4,-.3,T);{const F=fil([W.at(.1,-.12),W.at(L-.12,-.12),[e[0]-.1,e[1]+.1]]);garde(F,0,F.L,T+.07,{c:d,p:.16,r:.4,pot:1.8,des:0,h:.95});X.choc(W,[[0,0],[L,0]],T,T+1)}
  // mur couronné de la pelouse, le long de l'allée
  {const y=1686.7,p=[[-1661.6,-1706.6],[-1662.6,-1702.4],[-1658,-1700.3],[-1654,-1698.4],[-1650.4,-1696.8],[-1649.1,-1699.6],[-1648.8,-1702.2]],W=chemin(p),f={b:s=>K.hAt(...W.at(s,.3))-.35,t:()=>y};corps(W,f,.24,CREPI,'#d9d3c7');corps(W,{b:()=>y-.02,t:()=>y+.06},.3,CIMENT,'#c7c0b4',.06);neigeW(W,()=>y+.06,-.28,.04);heurt(p,W,f,.1);
   plein([-1660,-1708.9],[-1648,-1703],[-1650.4,-1697.2],[-1662.4,-1702.7],y-.12,11,'#7d8a4c',12,8)}
  // mur de soutènement de la cour et clôture verte
  {const p=[[-1633.1,-1697.55],[-1628,-1695],[-1624,-1693]],[W,f]=mur(p,1.35,{co:'#cfc8bb',bar:1});lisses(W,.1,W.L-.1,s=>f.t(s)+.05,{hs:[.15,.55,.95],c:'#3f6a4c',p:2,r:.02,e:-.2,po:1})}},
 // 1655 : deux balcons de rue, store, panneaux, balcon et loge des côtés, bandeau de bois
 ya_1655(){graine(1655);const M=m(6),A=m(5),B=m(4),O=outils(K,M),y0=1680.3,c='#5a4030',L=M.L,on=(M,u,w,k,y)=>{M.b(u,w,0,k,y-.2,y,CREPI,'#d8d1c5');const F=fil([M.at(u+.05,.04),M.at(u+.05,k-.06),M.at(u+w-.05,k-.06),M.at(u+w-.05,.04)]);garde(F,0,F.L,y,{c,li:[[.18,.12],[.4,.12],[.62,.12],[.92,.09]],pot:1.6,des:.1});neige(M,u+.12,w-.24,.12,k-.14,y);pas(M,u,w,0,k,y);X.choc(M,[[u,0],[u,k],[u+w,k],[u+w,0]],y-.2,y+1)};
  on(M,0,8.9,1.35,y0+7.6);on(M,0,8.8,1.35,y0+4.4);on(A,4.5,3.2,1.1,y0+4.1);for(const u of[.4,L*.3,L/2,L*.7,L-.4])jambe(M,u,1.05,.9,c);for(const u of[.4,A.L-.4])jambe(A,u,.55,.6,c);
  {const p=[M.V(2.2,y0+4.05,.06),M.V(8.4,y0+4.05,.06),M.V(8.4,y0+3.55,1.7),M.V(2.2,y0+3.55,1.7)];Q(p[3],p[2],p[1],p[0],CREPI,lin('#e9e6dd'));Q(p[0],p[1],p[2],p[3],CREPI,lin('#cfcbc2'));M.b(2.2,6.2,1.67,1.71,y0+3.33,y0+3.58,CREPI,'#e9e6dd')}
  baie(O,4.9,3.4,y0+.9,2.6,'#5a4030',{n:4,sd:.3});M.b(8.75,mm(1.55,L-8.85),.03,.1,y0+5.8,y0+7,BOIS,'#8a6238');
  {const u=4.4,y=y0+8.95;M.b(u,.9,.03,.07,y,y+.9,CREPI,'#e6e4dc')}
  // côté cour : bandeau de planches sous l'égout, poteaux ronds de la loge, baies sous linteaux
  {const N=outils(K,B),y=1680.48,h=u=>toitY(B,u,.05)-.25;for(let i=0;i<3;i++){const a=u=>h(u)-.32*(i+1),k=va('#7a5836',.14);Q(B.V(.05,a(.1),.09),B.V(B.L-.05,a(B.L-.1),.09),B.V(B.L-.05,a(B.L-.1)+.3,.09),B.V(.05,a(.1)+.3,.09),BOIS,k)}
   for(const u of[4.55,7.1])tube([B.V(u,y+3.9,.1),B.V(u,y+6.6,.1)],.1,'#8a6440',0,8);garde(fil([B.at(4.6,.02),B.at(7.1,.02)]),0,2.5,y+4,{c:'#7a5a3c',li:[[.2,.1],[.5,.1],[.85,.1]],pot:2.5,des:0});
   for(const[u,w]of[[.1,2.6],[4.6,2.3]]){baie(N,u+.1,w-.2,y+.9,2.3,'#6a4a30',{n:3,sd:.15});B.b(u-.05,w+.1,.01,.14,y+3.22,y+3.5,BOIS,'#b98a4e')}}},
 // 2063 : corniche et dalle entre les deux bétons
 ya_2063(){graine(2063);const M=m(4),L=M.L,y=toitY(M,L/2,-.3);M.b(0,L,.01,.4,1683.85,1683.98,CIMENT,'#c9c4ba');M.b(17.15,1.4,.02,.7,1683.45,1683.53,CIMENT,'#c9c4ba')},
 // 1647 : balcon de bois sombre, contrefort clair, roue, vieille palissade dans le passage
 ya_1647(){graine(1647);const M=m(2),L=M.L,y0=1684,c='#4a382c';balB(M,0,L,1.15,1686.2,c,{d:'#43332a',p:.12,r:.75});for(const u of[.12,L-.12])M.b(u-.08,.16,.95,1.1,sol(M,u,1)-.2,1685.95,BOIS,c);
  poutre(M.V(L-.25,y0-.2,.95),M.V(L-.25,y0+2,.1),.35,.3,'#c4bdb0',CIMENT);
  {const u=.75,y=1684.85,k=.5,r=.55,p=t=>M.V(u+Math.cos(t)*r,y+Math.sin(t)*r,k);tube(Array.from({length:17},(_,i)=>p(i/16*6.2832)),.04,'#6a4a34',1,5);for(let i=0;i<4;i++)tube([p(i*.7854),p(i*.7854+3.1416)],.025,'#6a4a34',0,5);tube([M.V(u,y,k-.1),M.V(u,y,k+.12)],.09,'#5a3e2c',0,8);M.b(u-.05,.1,.02,k-.04,y-.06,y+.06,BOIS,c)}
  const N=repere([-1576.75,-1680.6],[-1575.3,-1680.9]),g=mm(sol(N,.1,.3),sol(N,N.L,.3));N.b(0,N.L,-.15,.15,g-.4,g+.5,PIERRE,'#8f887c');fin(()=>{for(let u=0,i=0;u<N.L-.05;u+=.17,i++)N.b(u,mm(.155,N.L-u),-.03,.02,g+.5,g+3+.12*Math.sin(i*2.4),BOIS,va('#7f7263',.3))});X.choc(N,[[0,0],[N.L,0]],g,g+3)},
 // 1049 : pignon ouvert de l'appentis, clôture de piquets sur muret de pierre le long du trottoir
 ya_1049(){graine(1049);const M=m(0),L=M.L,c='#6f5138';for(const u of[.1,L*.38,L*.66,L-.1])M.b(u-.07,.14,.02,.16,sol(M,u,.1)-.2,toitY(M,u,.1)-.3,BOIS,c);{const y=toitY(M,.2,.1)-.25;M.b(0,L,.02,.15,y-.1,y+.06,BOIS,c)}
  const p=[[-1648.3,-1645.1],[-1652.6,-1644.2],[-1654.6,-1642.4],[-1655.2,-1639.5],[-1655.1,-1635],[-1654.6,-1631.2]],[W,f]=mur(p,.5,{bar:1.1});piquets(W,.1,W.L-.1,s=>f.t(s)-.04,{h:1.1,l:.085,p:.17,c:'#84766a',e:-.2})},
 // 2214 : allèges brunes et lisses blanches des loges, bandeau sombre de la toiture
 ya_2214(){graine(2214);const M=m(11);for(const y of[1681.4,1678.6,1675.8]){M.b(.65,9.9,-.06,.03,y+.12,y+.74,BOIS,'#6a4a38');M.b(.65,9.9,-.07,.05,y+.9,y+.97,METAL,'#e8e6e0');M.b(.65,9.9,-.1,.06,y-.18,y+.03,CREPI,'#eeebe3');for(const u of[.68,3.95,7.2,10.48])M.b(u,.05,-.05,.02,y,y+.95,METAL,'#e8e6e0');for(const u of[3.85,7.15])M.b(u,.2,-1.35,-.02,y,y+(y>1681?1.9:2.35),CREPI,'#e4e0d6')}},
 // 2208 : murette de la petite terrasse au sud-ouest (vue aérienne)
 ya_2208(){graine(2208);const p=[[-1565.4,-1695],[-1562.3,-1697.5],[-1561.9,-1699.5]],W=chemin(p),y=1690.2;socle(p,y+.05,{ep:.3});plein([-1565.2,-1695.4],[-1562.6,-1697.6],[-1562.2,-1699.6],[-1565.8,-1700.2],y,CIMENT,'#b8b0a2',4,4)}
}};
