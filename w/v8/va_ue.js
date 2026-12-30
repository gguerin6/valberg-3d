// Valberg, haut du versant est : résidence 2068 et ses voisines, maisons du belvédère (1267, 1268, 1278), 1285, 2013, 1053, 2009, 2199, 1032, 2020, murs des terrasses 2671 à 2676.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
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
 const corps=(W,f,ep,l,c,e=0,p=1.2)=>{const k=lin(c),U=coupes(W,p),q=(a,b,c,d,z=1)=>Q(a,b,c,d,l,sc(k,z*(.95+.1*rn())));for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f.b(a),B=f.b(b),C=f.t(a),D=f.t(b);q(W.V(a,A,e),W.V(b,B,e),W.V(b,D,e),W.V(a,C,e));q(W.V(a,C,e),W.V(b,D,e),W.V(b,D,-ep),W.V(a,C,-ep));q(W.V(b,B,-ep),W.V(a,A,-ep),W.V(a,C,-ep),W.V(b,D,-ep))}
  q(W.V(0,f.b(0),-ep),W.V(0,f.b(0),e),W.V(0,f.t(0),e),W.V(0,f.t(0),-ep));q(W.V(W.L,f.b(W.L),e),W.V(W.L,f.b(W.L),-ep),W.V(W.L,f.t(W.L),-ep),W.V(W.L,f.t(W.L),e))};
 // une pierre en saillie : contour (s,y), biseau, face
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.16+.16*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.6+.6*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01);for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.82))}for(let i=1;i<n-1;i+=2)Q(v(g[0]),v(g[i]),v(g[i+1]),v(g[Math.min(i+2,n-1)]),PIERRE,k)};
 // appareil irrégulier : rangs ondulés, pierres de taille variable
 const appareil=(W,f,w,h,e,cs,s4)=>{const T=s=>f.t(s)-.02;let m=0;for(let s=0;s<=W.L;s+=.5)m=Math.max(m,T(s)-f.b(s));const n=Math.max(1,Math.round(m/h));for(let j=0;j<n;j++){let s=-(j%2)*w*.4*rn();while(s<W.L-.04){let l=w*(.6+.9*rn());if(W.L-s-l<w*.35)l=W.L-s;const a=Math.max(0,s)+.012,b=Math.min(W.L,s+l)-.012;s+=l;if(b-a<.06)continue;const Y=(u,v)=>T(u)-m+m*v/n+.03*Math.sin(u*2.3+j*1.7)*(v>0&&v<n?1:0),lo=(u,v)=>Math.max(f.b(u),Y(u,v)),y0=lo(a,j)+.012,y1=lo(b,j)+.012,y2=Y(b,j+1)-.012,y3=Y(a,j+1)-.012;if(y2-y1<.05||y3-y0<.05)continue;const c=Math.min(b-a,y2-y1,y3-y0)*.22,r=()=>c*(.5+rn());
    pierre(W,s4?[[a+r()*.7,y0+r()*.4],[b-r()*.7,y1+r()*.4],[b-r()*.5,y2-r()*.4],[a+r()*.5,y3-r()*.4]]:[[a+r(),y0],[b-r(),y1],[b,y1+r()],[b-r(),y2],[a+r(),y3],[a,y3-r()]],e*(.7+.6*rn()),sc(lin(cs[rn()*cs.length|0]),.82+.36*rn()))}}};
 const neigeW=(W,f,e0,e1,p=1.2)=>{const U=coupes(W,p),V=(s,y,e)=>W.V(s,y,e);for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],A=f(a),B=f(b),c=[.13,.125,.12];const q=(p,r,s,t)=>K.quad(p,r,s,t,5,c);q(V(a,A+.07,e1),V(b,B+.07,e1),V(b,B+.07,e0),V(a,A+.07,e0));q(V(a,A-.01,e1),V(b,B-.01,e1),V(b,B+.07,e1),V(a,A+.07,e1));q(V(b,B-.01,e0),V(a,A-.01,e0),V(a,A+.07,e0),V(b,B+.07,e0))}};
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
 const roulant=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,p=o.p??.28;O.b(u-.05,w+.1,0,k,y-.02,y+h+.05,METAL,sc(lin(c),.55));const n=Math.round(h/p);for(let i=0;i<n;i++){const a=y+h*i/n+.012,b=y+h*(i+1)/n,V=o.V;V?Q(V(u,a,k+.015),V(u+w,a,k+.015),V(u+w,b,k+.015),V(u,b,k+.015),METAL,O.va(c,.05)):O.b(u,w,k,k+.03,a,b,METAL,O.va(c,.05))}};
 const desc=(M,u,y0,y1,k=.08,c='#7f7a74')=>tube([M.V(u,y0,k),M.V(u,y1,k)],.05,c);
 const cable=(W,a,b,y,h,e,c='#6f7274')=>{const n=Math.max(1,Math.round((b-a)/1.6));planche(W,a,b,y+h-.04,y+h,e-.025,e+.025,METAL,lin(c));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.03,Math.max(a+.03,a+(b-a)*i/n)),y,y+h-.03,.05,e-.02,e+.02,METAL,lin(c));fin(()=>{for(const v of[.62,.78,.93])planche(W,a,b,y+v*h-.01,y+v*h+.01,e-.008,e+.008,METAL,sc(lin(c),.8),1)})};
 const filDe=(...L)=>fil(L.flatMap(([M,a,b],i)=>i?[M.at(b??M.L)]:[M.at(a??0),M.at(b??M.L)]));
 const MX=(...a)=>Math.max(...a);
 const jambe=(M,u,k,d,c,e=.13)=>{const y=toitY(M,u,k)-.32,y0=y-d;poutre(M.V(u,y0,.03),M.V(u,y,k),e,e,c)};
 // balcon de bois : plancher, solives, garde-corps à barreaux
 const balB=(M,u,w,k,y,c,o={})=>{const p=o.d??'#6a4e3a';M.b(u,w,0,k,y-.1,y,BOIS,p);fin(()=>{const n=MX(2,Math.round(w/1.3));for(let i=0;i<=n;i++)M.b(mm(u+w-.12,u+i*w/n),.12,.01,k-.06,y-.27,y-.1,BOIS,va(p,.15))});
  const F=fil([M.at(u+.06,.04),M.at(u+.06,k-.06),M.at(u+w-.06,k-.06),M.at(u+w-.06,.04)]);garde(F,0,F.L,y,{c,p:.14,r:.55,pot:1.9,des:.15,...o});neige(M,u+.12,w-.24,.12,k-.14,y);pas(M,u,w,0,k,y);X.choc(M,[[u,0],[u,k],[u+w,k],[u+w,0]],y-.2,y+1)};
 // socle de pierre à face appareillée, dessus plat à l'altitude yt
 const socle=(p,yt,o={})=>{const W=chemin(p),t=typeof yt==='number'?()=>yt:s=>li(yt,s),f={b:s=>mm(K.hAt(...W.at(s,.15)),K.hAt(...W.at(s,.6)))-.35,t};corps(W,f,o.ep??.3,CIMENT,'#857f74');fin(()=>appareil(W,f,...(o.ta??[.4,.23]),.04,o.cs??GRIS));if(o.co)corps(W,{b:s=>t(s)-.02,t:s=>t(s)+.07},(o.ep??.3)+.06,CIMENT,o.co,.07);if(!o.nn)neigeW(W,s=>t(s)+(o.co?.07:0),-(o.ep??.3)-.02,.04);heurt(p,W,f,o.bar??.05);return[W,f]};
 // terre-plein : terrain ramené au moins à l'altitude y dans un quadrilatère a b c d (a-b devant, de gauche à droite)
 const plein=(a,b,c,d,y,l,k,n=10,q=5)=>{const P=(i,j)=>{const s=i/n,t=j/q,x=(a[0]*(1-s)+b[0]*s)*(1-t)+(d[0]*(1-s)+c[0]*s)*t,z=(a[1]*(1-s)+b[1]*s)*(1-t)+(d[1]*(1-s)+c[1]*s)*t;return[x,MX(y,K.hAt(x,z)+.02),z]};for(let i=0;i<n;i++)for(let j=0;j<q;j++)K.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),l,sc(lin(k),.94+.12*rn()))};
 // avancée de toit dans un repère C : de k0 à k1, dessus à l'altitude y(u), sous-face de bois et chevrons, neige
 const avance=(C,a,b,k0,k1,y,o={})=>{const P=(u,k,e)=>C.V(u,y(u)+e,k),r=lin(o.r??'#5a3a28'),n=o.n??1;for(let i=0;i<n;i++){const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n;Q(P(s,k1,0),P(t,k1,0),P(t,k0,0),P(s,k0,0),METAL,lin(o.t??'#6a635c'));Q(P(s,k0,-.2),P(t,k0,-.2),P(t,k1,-.2),P(s,k1,-.2),BOIS,lin(o.s??'#6e4a34'));Q(P(s,k1,-.24),P(t,k1,-.24),P(t,k1,0),P(s,k1,0),BOIS,r);K.quad(P(s,k1,.07),P(t,k1,.07),P(t,k0,.07),P(s,k0,.07),5,[.13,.125,.12])}
  Q(P(a,k0,-.24),P(a,k1,-.24),P(a,k1,0),P(a,k0,0),BOIS,r);Q(P(b,k1,-.24),P(b,k0,-.24),P(b,k0,0),P(b,k1,0),BOIS,r);if(o.ch!==0)fin(()=>{for(let u=a+.2;u<b-.1;u+=o.ch??.66)poutre(P(u,k0,-.27),P(u,k1-.05,-.27),.09,.14,o.c??'#73503a')})};
 const pente=(C,u0,u1,k)=>{const a=toitY(C,u0,k),b=toitY(C,u1,k);return u=>a+(b-a)*(u-u0)/(u1-u0)};
 const poto=(C,u,k,w,y0,y1,c)=>C.b(u-w/2,w,k-w/2,k+w/2,y0,y1,BOIS,c);
 // boule d'inox au bout d'un conduit, souche de cheminée, chatières ; C : repère au bord du toit, centre (u,k)
 const boule=(p,r,c)=>fin(()=>{const n=8,m=4,P=(i,j)=>{const t=i/m*Math.PI-Math.PI/2,f=j/n*2*Math.PI;return[p[0]+Math.cos(f)*Math.cos(t)*r,p[1]+Math.sin(t)*r,p[2]+Math.sin(f)*Math.cos(t)*r]};for(let i=0;i<m;i++)for(let j=0;j<n;j++){const A=P(i,j+1),B=P(i,j),E=P(i+1,j),F=P(i+1,j+1);i?Q(A,B,E,F,METAL,lin(c)):Q(E,F,A,B,METAL,lin(c))}});
 const souche=(C,u,k,w,d,top,n,o={})=>{const y=toitY(C,u,k),c=o.c??'#5f4c43',e=o.e??.06,T_=lin('#8d8a86');C.b(u-w/2,w,k-d/2,k+d/2,y-.8,top,CREPI,lin(c));C.b(u-w/2-e,w+2*e,k-d/2-e,k+d/2+e,top,top+.06,METAL,T_);C.b(u-w/2-.1,w+.2,k-d/2-.1,k+d/2+.1,y-.3,y+.1,METAL,T_);neige(C,u-w/2-e,w+2*e,k-d/2-e,k+d/2+e,top+.06);
  fin(()=>{const j=sc(lin(c),.68);for(let v=top-.16;v>y+.14;v-=.17)C.b(u-w/2-.006,w+.012,k-d/2-.006,k+d/2+.006,v,v+.022,CREPI,j)});for(let i=0;i<n;i++){const x=u+(i-(n-1)/2)*.42,h=o.h??.8;tube([C.V(x,top,k),C.V(x,top+h,k)],.085,o.f??'#54433a',0,7);boule(C.V(x,top+h+.1,k),.15,'#b9bcbe')}};
 const chatieres=(C,k,us)=>fin(()=>{for(const u of us){const y=toitY(C,u,k);C.b(u-.24,.48,k-.17,k+.17,y-.12,y+.17,METAL,'#8b8680');C.b(u-.16,.32,k+.17,k+.18,y+.0,y+.12,METAL,'#3b3a38')}});
 // parabole : disque de rayon r tourné vers l'azimut a
 const parabole=(p,r,a,c)=>fin(()=>{const t=a*Math.PI/180,e=.55,N=[Math.sin(t)*Math.cos(e),Math.sin(e),-Math.cos(t)*Math.cos(e)],x=[Math.cos(t),0,Math.sin(t)],y=[-Math.sin(t)*Math.sin(e),Math.cos(e),Math.cos(t)*Math.sin(e)],P=(j,s,q=0)=>{const f=j/12*2*Math.PI;return[0,1,2].map(i=>p[i]+(x[i]*Math.cos(f)+y[i]*Math.sin(f))*r*s-N[i]*q)};for(let j=0;j<12;j+=2){Q(P(j,1),P(j+1,1),P(j+2,1),P(0,0,.12),METAL,lin(c));Q(P(j+2,1),P(j+1,1),P(j,1),P(0,0,.14),METAL,sc(lin(c),.7))}});
 // gouttière au bord d'un toit
 const cheneau=(C,a,b,c='#7d7a75')=>{const y=Math.min(toitY(C,a+.3,-.12),toitY(C,b-.3,-.12));C.b(a,b-a,.0,.12,y-.2,y-.07,METAL,c)};
 // tour d'enduit au-dessus du toit : grille de ventilation et couverture en pente
 const tour=(C,u,w,k0,k1,yb,top,o={})=>{const c=o.c??'#c6b999';C.b(u,w,k0,k1,yb,top,CREPI,c);const t=lin('#5f5953'),z=o.z??.35,P=(a,k,y)=>C.V(a,y,k),a=u-.12,b=u+w+.12,m=k0-.12,n=k1+.12;Q(P(a,n,top+.04),P(b,n,top+.04),P(b,m,top+z),P(a,m,top+z),METAL,t);Q(P(a,n,top-.1),P(b,n,top-.1),P(b,n,top+.04),P(a,n,top+.04),METAL,t);Q(P(a,m,top-.1),P(a,n,top-.1),P(a,n,top+.04),P(a,m,top+z),CREPI,lin(c));Q(P(b,n,top-.1),P(b,m,top-.1),P(b,m,top+z),P(b,n,top+.04),CREPI,lin(c));Q(P(b,m,top-.1),P(a,m,top-.1),P(a,m,top+z),P(b,m,top+z),CREPI,lin(c));K.quad(P(a,n,top+.12),P(b,n,top+.12),P(b,m,top+z+.08),P(a,m,top+z+.08),5,[.13,.125,.12]);
  const[gu,gw,gy,gh]=o.g;C.b(gu,gw,k1-.01,k1+.03,gy,gy+gh,METAL,'#3a3835');fin(()=>{const n=Math.round(gh/.13);for(let i=0;i<n;i++)C.b(gu,gw,k1+.03,k1+.07,gy+gh*i/n,gy+gh*(i+.55)/n,METAL,'#8f8b83')})};
 // façades à pans inclinés (2013, 1053, 2009) : lames, rives, retombée sous le pan ; p=[u,h,largeur,hauteur,avancée en bas, en haut]
 const pan=(M,g,[u,h,w,H_,a0,a1],o)=>{const y=g+h,T_=Math.min(y+H_,toitY(M,u+w/2,-.1)-.25),h1=T_-y,A=v=>a0+(a1-a0)*v/H_,c=o.c;fin(()=>{const n=Math.round(h1/.2);for(let i=0;i<n;i++){const v0=h1*i/n,v1=h1*(i+1)/n;Q(M.V(u+.09,y+v0,A(v0)+.045),M.V(u+w-.09,y+v0,A(v0)+.045),M.V(u+w-.09,y+v1,A(v1)+.012),M.V(u+.09,y+v1,A(v1)+.012),BOIS,va(c,.22))}});
  for(const x of[u+.04,u+w-.04])poutre(M.V(x,y,A(0)+.03),M.V(x,T_,A(h1)+.03),.09,.07,sc(lin(c),.72));if(o.ap){const z=y-o.ap,e=.12,b=lin(o.cb),m=lin(o.m);Q(M.V(u,z,e),M.V(u+w,z,e),M.V(u+w,y,a0),M.V(u,y,a0),BOIS,b);Q(M.V(u,z,0),M.V(u,z,e),M.V(u,y,a0),M.V(u,y,0),CREPI,m);Q(M.V(u+w,z,e),M.V(u+w,z,0),M.V(u+w,y,0),M.V(u+w,y,a0),CREPI,m)}};
 const balI=(M,g,[u,h,w,k],o)=>{const y=g+h,E=.18;M.b(u,w,.0,k,y-E,y,CREPI,o.d??'#cbc5b6');{const s=k*.75,z=y-E,P=(a,b,q)=>M.V(a,b,q),m=sc(lin(o.d??'#cbc5b6'),.85);Q(P(u,z-.32,.01),P(u+w,z-.32,.01),P(u+w,z,s),P(u,z,s),CREPI,m);Q(P(u,z-.32,.0),P(u,z-.31,.01),P(u,z,s),P(u,z,0),CREPI,m);Q(P(u+w,z-.31,.01),P(u+w,z-.32,.0),P(u+w,z,0),P(u+w,z,s),CREPI,m)}
  const F=fil([M.at(u+.05,.02),M.at(u+.05,k-.05),M.at(u+w-.05,k-.05),M.at(u+w-.05,.02)]),q={c:o.c,li:[[.95,.08],[.09,.07]],des:.04,pot:1.6};if(o.pl){const e=k-.07+o.pl;garde(F,0,e,y,{...q,p:.24,r:.94});garde(F,e,F.L,y,{...q,p:.15,r:.45})}else garde(F,0,F.L,y,{...q,p:.14,r:.42});neige(M,u+.1,w-.2,.05,k-.12,y)};
 // garde-corps à croisillons
 const croix=(W,a,b,y,h,c,p=1.9)=>{const n=Math.max(1,Math.round((b-a)/p));for(const[v,q]of[[h-.1,.1],[.05,.09]])planche(W,a,b,y+v,y+v+q,-.04,.04,BOIS,va(c,.1));for(let i=0;i<=n;i++)poteauF(W,Math.min(b-.05,Math.max(a+.05,a+(b-a)*i/n)),y-.1,y+h+.04,.1,-.05,.05,BOIS,va(c,.1));fin(()=>{for(let i=0;i<n;i++){const s=a+(b-a)*i/n+.05,t=a+(b-a)*(i+1)/n-.05;poutre(W.V(s,y+.13,0),W.V(t,y+h-.1,0),.05,.08,c);poutre(W.V(s,y+h-.1,.01),W.V(t,y+.13,.01),.05,.08,c)}})};
 // face de pierre des murs de terrasse : gros moellons en saillie, arase irrégulière
 const terrasse=()=>{for(let i=0;i<4;i++){const M=m(i);if(!(M.L>2.4))continue;const W=chemin([M.at(0,0),M.at(M.L,0)]),t=toitY(M,M.L/2,-.5),y=s=>K.hAt(...M.at(s,.3));let h=0;for(let s=.2;s<M.L;s+=1)h=Math.max(h,t-y(s));if(h<.6)continue;fin(()=>appareil(W,{b:s=>Math.min(t-.3,y(s)-.1),t:s=>t+.05+.04*Math.sin(s*1.7+i)},M.L>15?.74:.62,M.L>15?.46:.38,.07,['#827c71','#938c7e','#6f6b62','#8b8376','#7a7468'],1))}};
return{
 // 2068 : trois tours de balcons sur poteaux de bois sous des avancées de toit, volets roulants, terrasse à garde-corps de bois sur mur crème, enrochement du parking
 ue_2068(){const C=repere([-1370.66,-1418.31],[-1346.2,-1403.83]),M=m(8),O=outils(K,M),W=fil([C.at(0,0),C.at(28.4,0)]),w0=-.65,BR='#9a6a4b',PO='#80573e',N=[1682.75,1685.4,1688.2,1691],lv=[[.97,.07],[.1,.07]],lh=[[.96,.07],[.7,.14],[.42,.14],[.14,.14]];
  const balc=(a,b,k,y,t)=>{dalleF(W,a,b,y-.2,y,w0+.01,k,'#c3c5c2','#d2d1cb');const F=fil([C.at(a+.05,w0+.02),C.at(a+.05,k-.06),C.at(b-.05,k-.06),C.at(b-.05,w0+.02)]),d=k-.08-w0,L=F.L,g={c:BR,pot:1.95,des:.16,li:lv};
   if(t)garde(F,0,L,y,{...g,p:.2,r:t});else{garde(F,0,d,y,{...g,p:.2,r:.88});garde(F,d,L-d,y,{...g,li:lh,pot:1.35});garde(F,L-d,L,y,{...g,p:.34,r:.62})}neige(C,a+.12,b-a-.24,w0+.1,k-.14,y)};
  // toits avancés, à la suite des pans du relevé laser
  const ya=pente(C,1,5.5,-.25),yb=pente(C,7.5,11.5,-.25),yb2=pente(C,13.2,15.5,-.25),yc=pente(C,19.4,22.4,-.25),yd=pente(C,25,27.4,-.25),fa=11.95;
  avance(C,.35,5.5,-.12,.95,ya);avance(C,6.95,fa,-.12,1.4,yb);avance(C,fa,13.95,-.12,1.4,yb2);avance(C,19.35,23.6,-.12,1.5,yc);avance(C,23.0,27.9,-.12,1.5,yd);
  for(const y of N.slice(1)){balc(1,5.05,.45,y,.84);balc(8.1,13.9,.82,y,0)}balc(20.1,27.05,.85,N[1],.6);balc(20.1,27.05,.85,N[2],.6);balc(20.1,23,.85,N[3],.6);
  // poteaux et pannes qui les relient
  for(const[u,k,y]of[[1.35,.22,ya],[4.75,.22,ya],[8.3,.3,yb],[10.9,.1,yb],[13.55,.62,yb2],[20.3,.3,yc],[22.75,.1,yc],[26.75,.62,yd]])poto(C,u,k,.2,1682.4,y(u)-.36,PO);
  for(const[a,b,k,y]of[[.6,5.3,.22,ya],[7.1,fa,.62,yb],[fa,13.8,.62,yb2],[19.5,23.4,.62,yc],[23.2,27.7,.62,yd]])poutre(C.V(a,y(a)-.36,k),C.V(b,y(b)-.36,k),.14,.2,'#70492f');
  // séparations entre balcons et entre jardins
  for(const y of N.slice(1))C.b(10.87,.06,w0,.0,y,y+1.9,BOIS,'#7d4a2e');for(const y of N.slice(0,3))C.b(22.72,.06,w0,.0,y,y+1.9,BOIS,'#7d4a2e');for(const u of[6.2,14.35,22.72])C.b(u,.06,u>20?0:w0,.95,N[0],N[0]+1.75,BOIS,'#a4603a');
  // volets roulants baissés, tels que sur la photo
  const VR='#dcdad2',v=(u,y,w,h)=>roulant(O,u,w,y,h,VR,{k:.03,p:.42,V:M.V});for(const y of[1686.35,1689.1,1692.1])v(14.03,y,1.1,1.42-(y>1692?.15:0));v(16.88,1683.75,1.15,1.4);v(16.88,1686.3,1.15,1.45);v(16.88,1692,1.05,1.35);v(20.08,N[1]+.03,1.2,2.1);v(23.4,N[2]+.03,2,2.1);v(20.3,N[3]+.03,1.5,2);v(23.8,N[0]+.03,1.6,2.05);
  // descentes de zinc
  desc(m(6),.95,1683.9,1692,.12,'#a9adae');desc(m(3),.06,1683.4,1691.4,.1,'#a9adae');
  // tour de balcons à l'est
  {const E=m(3),F=fil([E.at(0),E.at(4.4)]),y=u=>toitY(E,u,1.1);for(const z of[N[1],N[2]]){dalleF(F,.1,4.2,z-.2,z,.01,1.4,'#c3c5c2','#d2d1cb');const G=fil([E.at(.15,.03),E.at(.15,1.33),E.at(4.15,1.33),E.at(4.15,.03)]);garde(G,0,G.L,z,{c:BR,pot:2,des:.16,li:lv,p:.2,r:.7});neige(E,.2,3.8,.1,1.25,z)}for(const u of[.3,4])poto(E,u,1.2,.2,sol(E,u,1.2)-.2,y(u)-.3,PO)}
  // terrasse : sol, mur crème, garde-corps de bois
  {const p=[C.at(-9.3,-1.35),C.at(-9.3,.8),C.at(15,1.35),C.at(31.5,1.75),C.at(31.5,-4.6)],F=chemin(p),f={b:s=>K.hAt(...F.at(s,.35))-.5,t:()=>1682.86};corps(F,f,.22,CREPI,'#d6cfc0',0,2.4);plein(C.at(-9.2,.7),C.at(31.3,1.6),C.at(31.3,-.55),C.at(-9.2,-1.3),1682.74,9,'#a8a294',12,2);plein(C.at(28.6,1.6),C.at(31.3,1.6),C.at(31.3,-4.6),C.at(28.6,-4.6),1682.74,9,'#a8a294',3,6);
   const li=[[.94,.08],[.72,.08],[.5,.08],[.05,.36]],a=F.S[1]+8.9,b=F.S[2]+4.7;garde(F,.1,a,1682.86,{c:BR,li,pot:2,des:0});garde(F,a,b,1682.86,{c:BR,li:[[.95,.08],[.1,.08]],p:.2,r:.72,pot:1.9,des:0});garde(F,b,F.L-.05,1682.86,{c:BR,li,pot:2.1,des:0});neigeW(F,f.t,-.21,-.01,2.4);heurt(p,F,f,1);
   const q=[C.at(31.5,-4.6),C.at(31.5,-9.2)],D=chemin(q),g={b:s=>K.hAt(...D.at(s,-.5))-.4,t:()=>1683.8};corps(D,g,.2,CREPI,'#d6cfc0');neigeW(D,g.t,-.19,-.01);heurt(q,D,g,.1)}
  plein(C.at(.8,3.1),C.at(33.6,3.8),C.at(33.6,1.7),C.at(.8,.9),1682.04,11,'#59683a',16,3);
  mur([C.at(.6,3.15),C.at(15,3.5),C.at(24,3.85),C.at(33.8,3.9)],1.15,{ta:[.85,.52],e:.17,cs:BLOC,jo:'#5d584e'})},
 // 1268 et 1267 : longs toits de tôle vus de la route, souches de brique à conduits d'inox, paraboles, tours d'enduit à grille
 ue_1268(){const C=repere([-1359.24,-1637.67],[-1356.28,-1655.85]),L=C.L;cheneau(C,.1,L);{const W=fil([C.at(-.1,0),C.at(2.3,0)]),y=toitY(C,1,-.2)-.24;for(let v=1720.75;v<y;v+=.24)planche(W,0,W.L,v,Math.min(y,v+.235),-.63,-.565,BOIS,va('#98795c',.12))}souche(C,5.53,-8.2,.8,1.05,1725.75,2);souche(C,12.5,-6.4,.8,1.05,1726.1,2);chatieres(C,-6.6,[1.6,8.9,15.6]);tour(C,10.1,3,-3.0,.42,1721.4,1724.68,{g:[10.75,1.7,1723.72,.62]});
  const p=C.V(11.6,1726.1,-6.1);tube([C.V(11.6,1724.2,-6.1),p],.03,'#8d8f90',0,6);parabole([p[0]+.25,p[1]-.1,p[2]+.1],.46,165,'#e4e3df');parabole([p[0]-.1,p[1]-.25,p[2]+.75],.4,165,'#dddcd8')},
 ue_1267(){const C=repere([-1361.08,-1628.65],[-1359.46,-1638.36]);cheneau(C,.1,C.L);souche(C,7.12,-7.25,.8,1.05,1726.4,2);souche(C,-.34,-7.4,.8,1.05,1726.4,2);chatieres(C,-6.2,[2.2,4.9]);tour(C,-3.65,2.6,-2.75,1.2,1721,1725.18,{g:[-3.2,1.6,1724.15,.6]})},
 // 1278 : claire-voie de planches grisées sous le toit, souches de brique rouge à chapeau, tour d'enduit, porte et volets de la façade sur la route
 ue_1278(){const C=repere([-1334.1,-1490.75],[-1340.79,-1500.87]),M=m(3),O=outils(K,M),W=fil([C.at(-.1,0),C.at(C.L+.05,0)]),y=toitY(C,6,-.1);cheneau(C,0,C.L+.1);for(let i=0;i<5;i++)planche(W,0,W.L,y-.44-i*.235,y-.44-i*.235+.215,-.09,-.05,BOIS,va('#6f6055',.26));for(let i=0;i<=5;i++)poteauF(W,.1+(W.L-.2)*i/5,y-1.45,y-.2,.09,-.18,-.095,BOIS,lin('#4d4038'));
  souche(C,.29,-6.2,1.25,.85,1720.55,1,{c:'#64302a',e:.13,h:.5});souche(C,8.13,-6.45,1.25,.85,1720.35,1,{c:'#64302a',e:.13,h:.5});chatieres(C,-6.3,[3.2,6,10.6]);tour(C,-5.4,3.55,-1.4,1.9,1710.6,1719.35,{c:'#bcb19b',z:.28,g:[-5.1,2.2,1718.35,.8]});
  porte(O,11.0,.8,1714.25,2.1,'#6a4a34');for(const u of[5.2,5.75])O.b(u,.52,.02,.06,1715.85,1717,BOIS,va('#6a4632',.1));desc(M,8.6,1712.2,y-.4,.1,'#8f8d88')},
 // 1285 (en chantier en 2026) : auvent de bois de l'entrée, garde-corps de rondins de la rampe ; l'extension en travaux n'est pas dessinée
 ue_1285(){const E=repere([-1259.4,-1416.68],[-1270.54,-1427.2]),C=repere([-1270.54,-1427.2],[-1277.92,-1419.4]),O=outils(K,m(0));cheneau(E,0,E.L);
  {const a=11.2,b=13.5,k0=-.62,k1=.75,y=1712.75,P=(u,k,e)=>E.V(u,y-(k-k0)*.3+e,k),c=lin('#6d4631');Q(P(a,k1,0),P(b,k1,0),P(b,k0,0),P(a,k0,0),METAL,lin('#5f5a55'));Q(P(a,k0,-.1),P(b,k0,-.1),P(b,k1,-.1),P(a,k1,-.1),BOIS,c);Q(P(a,k1,-.2),P(b,k1,-.2),P(b,k1,0),P(a,k1,0),BOIS,c);Q(P(a,k0,-.2),P(a,k1,-.2),P(a,k1,0),P(a,k0,0),BOIS,c);Q(P(b,k1,-.2),P(b,k0,-.2),P(b,k0,0),P(b,k1,0),BOIS,c);K.quad(P(a,k1,.07),P(b,k1,.07),P(b,k0,.07),P(a,k0,.07),5,[.13,.125,.12]);for(const u of[a+.15,b-.15])poutre(E.V(u,1711.3,-.58),E.V(u,1712.3,.6),.1,.1,'#6d4631')}
  cloture([C.at(-2.6,3.3),C.at(3.5,3.5),C.at(9.6,3.6),C.at(17,4.6),C.at(25,6)],{hs:[.4,.72,1.0],c:'#6b4f3d',p:2.1,r:.055,po:1.08})},
 // 2013, 1053, 2009 : pans inclinés à lames, retombées, balcons à barreaux de bois sur dalle claire
 ue_2013(){const M=m(7),g=1720.55,o={c:'#50302d',ap:1.0,cb:'#6e3a2e',m:'#ddd5c0'};for(const p of[[2.9,3,2.9,3.4,1,.1],[8.6,3,2.9,3.4,1,.1],[2.9,7.6,2.9,3,1.1,.1],[8.6,7.6,2.9,3,1.1,.1]])pan(M,g,p,o);
  // pan contre le mur de la résidence voisine (photo 2f2de3ba) : même façade, prolongée jusqu'à elle
  {const u=-2.34,w=2.44,T_=toitY(M,-1.1,-.5)-.3,c=lin('#ddd5c0');M.b(u,-u+.01,-1.3,0,g-.7,T_,CREPI,'#ddd5c0');X.choc(M,[[u,0],[0,0]],g-.7,T_);for(const p of[[u,3,w,3.4,1,.1],[u,7.6,w,3,1.1,.1]]){const y=g+p[1],t=Math.min(y+p[3],toitY(M,u+w/2,-.1)-.25),k=p[4]+(p[5]-p[4])*(t-y)/p[3],e=u+w;Q(M.V(u,y,p[4]),M.V(e,y,p[4]),M.V(e,t,k),M.V(u,t,k),BOIS,sc(lin(o.c),.6));Q(M.V(e,y,p[4]),M.V(e,y,0),M.V(e,t,0),M.V(e,t,k),CREPI,c);pan(M,g,p,o)}}
  for(const h of[2.3,7.1])for(const u of[.3,6,11.7])balI(M,g,[u,h,2.6,1.1],{c:'#5a2c28'})},
 ue_1053(){const M=m(3),g=1719.22,o={c:'#4c2d26',ap:.8,cb:'#643628',m:'#dcd5c4'};for(const p of[[1.6,8.5,2.9,2.8,1.05,.1],[6.2,8.5,2.9,2.8,1.05,.1],[1.6,4.1,2.9,3.4,1.05,.1],[6.2,4.1,2.9,3.4,1.05,.1]])pan(M,g,p,o);for(const h of[3,8.2])for(const[u,w]of[[-.4,2],[4.5,1.7],[9.1,2.7]])balI(M,g,[u,h,w,1.1],{c:'#4a2a24'})},
 ue_2009(){const M=m(4),g=1710.62,o={c:'#54443a',ap:.7,cb:'#4a3a30',m:'#dcd3c2'};for(const h of[9.3,4.9])for(const u of[.9,5.3,9.7])pan(M,g,[u,h,2.2,h>5?3:3.1,1.15,.1],o);for(const h of[8.1,3.7])for(const[u,w]of[[.9,3.9],[5.3,3.9],[9.7,3.3]])balI(M,g,[u,h,w,1.2],{c:'#54443a',pl:2.2,d:'#8d7f70'})},
 // 2020 : terrasse couverte ; dalle blanche, garde-corps à croisillons, grand toit de bois qui prolonge celui de la maison (laser)
 ue_2020(){const C=repere([-1156.71,-1600.78],[-1162.53,-1607.7]),q=[[-1160.32,-1597.74],[-1156.71,-1600.78],[-1162.53,-1607.7],[-1166.42,-1604.42]],F=fil(q),B='#9a6f49',y=1725.42,o={t:'#6a635c',s:'#a0714a',r:'#7b5438',c:'#8a5f3f',ch:.8};planche(F,0,F.L,1725.02,y,-.12,.07,CREPI,lin('#e9e6de'));croix(F,.08,F.L-.08,y,1.0,B);X.choc(W0,q.slice(0,3),y-.4,y+1);X.choc(W0,q.slice(2),y-.4,y+1);
  const a=u=>1729.55-.345*(4.2-u),b=u=>1729.55-.33*(u-4.2);avance(C,-.9,4.2,-4.5,-2.3,a,o);avance(C,4.2,9.6,-4.5,-2.3,b,o);for(const[u,f]of[[.2,a],[4.2,a],[8.6,b]])poutre(C.V(u,f(u)-.42,-4.6),C.V(u,f(u)-.42,-2.4),.16,.24,'#8a5f3f');for(const[u,f]of[[.2,a],[8.6,b]])poto(C,u,-2.6,.18,y,f(u)-.5,B)},
 // murs de terrasse 2671 à 2676
 ue_ter(){terrasse()},
};};
