// Valberg, secteur wB : ouest du bourg (x < -1650, z < -1690). Chalet brun 684, chalet miel et garage rose neufs, compléments de façades, clôtures et talus.
// D'après les photos de rue de 2026 (regard seulement) pour l'aspect, le laser et le plan de l'IGN pour les places et les hauteurs.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;
export const R={};export const H=0;export const dessine=()=>{};
const GRIS=['#8f8a80','#a0998b','#7c786f','#989083','#b0a897'],BLOC=['#a09a8c','#b1a996','#8b867b','#bcb4a2','#969080'],
 li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad,W0={at:(x,z)=>[x,z]};
 const va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 const repere=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L,o,D:d,at,V,ens:(u,w,y0,y1,k,[z])=>X.ensV(V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),[z]),b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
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
 const muret=(p,h,o={})=>{const W=chemin(p),f=profil(W,h);corps(W,f,.42,CIMENT,o.jo??'#857f74');fin(()=>appareil(W,f,...(o.ta??[.42,.24]),o.e??.045,o.cs??GRIS));if(o.co){const g={b:s=>f.t(s)-.02,t:s=>f.t(s)+.07};corps(W,g,.48,CIMENT,o.co,.09)}neigeW(W,s=>f.t(s)+(o.co?.07:0),-.44,.04);heurt(p,W,f,o.bar?1:.05);return[W,f]};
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
 // pelouse posée sur le terrain, l'été ; neige l'hiver
 const gazon=(p,e,k='#4b5f2e')=>{const x0=Math.min(...p.map(q=>q[1])),x1=Math.max(...p.map(q=>q[1]));for(let z=x0;z<x1;z+=.7){const c=z+.35,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const n=Math.max(1,Math.round((xs[i+1]-xs[i])/.9));for(let j=0;j<n;j++){const a=xs[i]+(xs[i+1]-xs[i])*j/n,b=xs[i]+(xs[i+1]-xs[i])*(j+1)/n;K.quad(...[[a,z+.7],[b,z+.7],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+e,z]),11,sc(lin(k),.9+.2*rn()))}}}};
 // repère d'une maison : ux,uz vers l'arrière, s de gauche à droite vu de la rue, k vers la rue
 const face0=(x,z,ux,uz)=>{const p=(u,n)=>[x+u*ux-n*uz,z+u*uz+n*ux];return[p,repere(p(0,0),p(0,1))]};
 const T3=(a,b,c,l,k)=>{Q(a,b,c,c,l,k);Q(b,a,c,c,l,k)};
 // mur de pierre entre deux altitudes le long d'un chemin
 const pierres=(p,b,t,ep=.4,ta=[.4,.24],cs=GRIS)=>{const W=chemin(p),f={b:typeof b==='number'?()=>b:b,t:typeof t==='number'?()=>t:t};corps(W,f,ep,CIMENT,'#857f74');fin(()=>appareil(W,f,...ta,.045,cs));heurt(p,W,f,.9);return[W,f]};
// façade en gradins (2120, 2129) : travées blanches à volet roulant et travées de planches, bandeau de bois en haut, garde-corps en bas
 // U,W : coin du toit ; t : angle ; rangs [u0,u1,recul,bas,haut,genre] ; genre 0 bandeau et travées, 1 travées, 2 rang bas à balcons
 const gradins=(U,W,t,rangs)=>{const c=Math.cos(t),s=Math.sin(t),p=(u,w)=>[(U+u)*c-(W+w)*s,(U+u)*s+(W+w)*c],BO=['#7c4324','#8a4c28','#94582f','#6e3c22'],BL='#c4c9ce';
  for(const[u0,u1,w,y0,y1,g]of rangs){const M=repere(p(0,w),p(1,w)),O=outils(K,M),yh=y1-(g?0:.78);
   if(!g){fin(()=>O.ais(u0,u1-u0,yh+.04,y1-yh-.06,.2,'#9a7046',.14,.02));M.b(u0,u1-u0,0,.17,yh,y1-.02,2,'#80552f');M.b(u0,u1-u0,0,.24,yh-.06,yh+.04,CREPI,'#d8d5cd')}
   let u=u0,j=0;while(u<u1-.05){const l=Math.min([1.1,3.2,4.9,3.2,4.2][j%5],u1-u),a=u,b=u+l;u=b;const bl=j%5===1||j%5===3;j++;
    if(bl){M.b(a+.1,l-.2,0,.06,y0+.02,yh-.1,4,BL);fin(()=>{for(let y=y0+.12;y<yh-.14;y+=.11)O.b(a+.12,l-.24,.06,.066,y,y+.012,METAL,'#a9aeb3')})}
    else{M.b(a,l,0,.05,y0+.02,yh-.07,2,BO[0]);fin(()=>{for(let v=a;v<b-.03;v+=.15)O.b(v,Math.min(.145,b-v),.05,.07,y0+.02,yh-.07,BOIS,O.va(BO[rn()*4|0],.2))});
     if(l>4)for(const f of[.55,l-1.45]){const h=Math.min(1.25,yh-y0-.45),y=g===2?yh-h-.35:yh-h-.14;if(h>.5){O.b(a+f-.06,1.02,.05,.1,y-.06,y+h+.06,BOIS,'#5e3420');O.vitre(a+f,.9,y,h,.105,.35);O.b(a+f+.43,.04,.1,.125,y,y+h,BOIS,'#5e3420');O.b(a+f-.12,1.14,.05,.2,y-.1,y-.05,CIMENT,'#cfcabf')}}}
    if(g===2&&bl){const G=fil([M.at(a+.05,.42),M.at(b-.05,.42)]);garde(G,0,G.L,y0+.05,{c:'#5e3a30',p:.15,r:.55,h:1.0,pot:1.6,des:0});M.b(a,l,.0,.5,y0-.08,y0+.03,9,'#c9c5bb')}}}
  return p};
return{
 // 684 : chalet brun, pignon en retrait sous l'avant-toit, balcon haut, terrasse de pierre (photo f0f7738f)
 wb_brun(){graine(684);const[p,M]=face0(-1707,-1958.5,.923,.385),O=outils(K,M),B='#80583f',F='#5f3c2b',yT=1724.35,sy=s=>s<0?1730.8+1.03*s:1730.8-.92*s;
  const P=[p(-3.8,-4.5),p(-6.6,-4.5),p(-5.7,3.6),p(-3.8,3.6)],[W]=pierres(P,s=>1720.6,yT-.02);
  Q(...[P[1],P[2],P[3],P[0]].map(q=>[q[0],yT,q[1]]),CIMENT,lin('#a39d91'));neige(M,-4.4,7.9,3.9,5.6,yT);
  const g={c:B,p:.145,r:.8,tete:.22,pot:2.6,h:1.0,des:.05,e:-.12};garde(W,.15,W.L-.1,yT,g);
  // balcon haut : solives, plancher, garde-corps, poteaux
  const k0=3.82,k1=4.85,yb=1726.42;M.b(-3,6.2,k0,k1,yb-.06,yb,2,F);M.b(-3.05,6.35,k1-.2,k1,yb-.34,yb-.06,2,F);for(let s=-2.7;s<3.1;s+=.62)M.b(s,.12,k0,k1+.12,yb-.2,yb-.06,2,O.va(F,.15));
  garde(fil([M.at(-3.0,k0),M.at(-3.0,k1),M.at(3.2,k1),M.at(3.2,k0)]),0,2*(k1-k0)+6.2,yb,{...g,e:0,pot:2.05});neige(M,-2.9,6,k0+.05,k1-.12,yb);
  for(const s of[-3.05,3.1]){M.b(s,.17,k1-.17,k1,yT,yb-.34,2,F);M.b(s,.17,k1-.17,k1,yb-.06,sy(s+.08)-.28,2,O.va(B,.1))}
  // entrait clair devant le pignon, fermes de rive
  M.b(-1.45,2.75,4.72,4.86,1729.12,1729.3,2,'#a08a72');
  poutre(M.V(-3.2,sy(-3.2)-.3,4.8),M.V(0,1730.5,4.8),.12,.2,F);poutre(M.V(3.6,sy(3.6)-.3,4.8),M.V(0,1730.5,4.8),.12,.2,F)},
 // chalet miel : deux balcons à panneaux découpés, pannes apparentes (photo f0f7738f)
 wb_miel(){graine(2734);const[p,M]=face0(-1721.7,-1946.1,.8833,.4688),O=outils(K,M),C='#d3b184',C2='#c39c6a',N='#8f5a2e',yr=s=>1727.4-.35*Math.abs(s-3.5);
  const rail=(W,y,L0)=>{for(const[a,b]of[[.93,1.02],[.06,.14]])planche(W,0,W.L,y+a,y+b,-.04,.05,BOIS,O.va(C,.08));
   fin(()=>{let s=.02,j=0;while(s<W.L-.05){const pan=j%2===0,l=Math.min(pan?.78:1.02,W.L-.02-s),a=s,b=s+l;s=b;j++;
    if(pan){planche(W,a,b,y+.14,y+.93,-.015,.02,BOIS,O.va(C,.1));const n=l>.6?2:1;for(let i=0;i<n;i++){const c=a+l*(i+.5)/n;for(const[h,w,t]of[[.3,.13,.24],[.42,.105,.22],[.55,.075,.2]])for(const e of[.024,-.019]){const q=[W.V(c-w,y+h,e),W.V(c+w,y+h,e),W.V(c,y+h+t,e)];T3(...q,BOIS,lin('#4a3524'))}}}
    else{const n=Math.max(1,Math.round(l/.125));for(let i=0;i<n;i++)poteauF(W,a+l*(i+.5)/n,y+.14,y+.93,.035,-.018,.018,BOIS,O.va('#5b4636',.15))}}});
   for(let i=0;i<=5;i++)poteauF(W,.05+(W.L-.1)*i/5,y-.12,y+1.04,.09,-.05,.055,BOIS,O.va(C,.06))};
  // terrasse du premier étage : dalle sur consoles ; balcon du second
  M.b(-.35,8.85,-1.09,.05,1720.72,1720.95,9,'#aaa396');rail(fil([M.at(-.35,-1.05),M.at(-.35,.02),M.at(8.5,.02),M.at(8.5,-1.05)]),1720.95);neige(M,-.3,8.7,-1,-.05,1720.95);
  M.b(-.5,8.2,-1.09,-.35,1723.17,1723.25,2,C2);M.b(-.5,8.2,-.45,-.33,1723.0,1723.2,2,C2);for(const s of[-.4,1.3,3.25,5.2,7.5])M.b(s,.16,-1.09,-.4,1722.95,1723.17,2,N);rail(fil([M.at(-.5,-1.05),M.at(-.5,-.4),M.at(7.7,-.4),M.at(7.7,-1.05)]),1723.25);neige(M,-.4,8,-1,-.45,1723.25);
  // pannes et sous-face miel de l'avant-toit
  for(const s of[-1.15,1.0,3.5,6.0,8.75])M.b(s-.09,.18,-1.12,.18,yr(s)-.46,yr(s)-.2,2,O.va('#c98a4c',.1));
  for(const s of[1.0,6.0])poutre(M.V(s,yr(s)-1.1,-1.08),M.V(s,yr(s)-.46,-.2),.12,.14,'#c98a4c');
  // encadrements des baies en biais, volets roulants à demi baissés
  for(const[s,y,w]of[[.4,1720.98,1.9],[4.2,1720.98,1.9]]){M.b(s,w,-1.07,-1.02,y+1.1,y+1.95,4,'#4c3a30');M.b(s-.08,.08,-1.09,-1.0,y,y+2.05,2,N);M.b(s+w,.08,-1.09,-1.0,y,y+2.05,2,N);M.b(s-.08,w+.16,-1.09,-1.0,y+1.95,y+2.07,2,N)}
  // boîte aux lettres verte
  M.b(5.35,.3,-1.08,-.93,1718.75,1719.1,4,'#4f7a4c');
  // auvents des entrées de côté
  for(const[A,s0,s1,y,jb]of[[repere(p(8.4,-.65),p(1.1,-.65)),2.0,5.4,1724.05,[2.3,5.1]],[repere(p(1.1,8.5),p(8.4,8.5)),3.35,5.9,1723.95,[3.6,5.65]]]){const d=.95;Q(A.V(s0,y,d),A.V(s1,y,d),A.V(s1,y+.35,.02),A.V(s0,y+.35,.02),METAL,lin('#55565a'));Q(A.V(s1,y-.06,d),A.V(s0,y-.06,d),A.V(s0,y+.27,.02),A.V(s1,y+.27,.02),BOIS,lin(C2));A.b(s0,s1-s0,d-.05,d,y-.1,y+.02,2,N);for(const s of jb)poutre(A.V(s,y-.95,.06),A.V(s,y-.05,d-.12),.1,.12,'#c98a4c');neige(A,s0,s1-s0,.1,d-.1,y+.17)}
  // mur de pierre derrière l'angle sud
  pierres([p(8.5,7.4),p(12.3,7.4)],1721.5,1725.2,.35);
  // dalle de béton devant le garage
  {const q=[p(1.1,1.6),p(1.1,8.5),p(-.35,9.4),p(-1.1,4.7),p(-1.7,1.6)],y=1717.47;quad([q[0][0],y,q[0][1]],[q[4][0],y-.02,q[4][1]],[q[3][0],y-.02,q[3][1]],[q[1][0],y,q[1][1]],11,lin('#b3ada0'));quad([q[1][0],y,q[1][1]],[q[3][0],y-.02,q[3][1]],[q[2][0],y-.02,q[2][1]],[q[2][0],y-.02,q[2][1]],11,lin('#b3ada0'))}
  // escalier de pierre du côté nord, main courante de bois à deux lisses
  {const n=17,a=p(-1.55,-1.15),b=p(3.6,-1.55),E=repere(a,b),h=3.45/n,l=E.L/n;for(let i=0;i<n;i++)E.b(i*l,l+.03,-.55,.55,1717.2+Math.max(0,h*i-.5),1717.47+h*(i+1),9,O.va('#9d978b',.14));
   const r=(u0,u1)=>{const y=u=>1717.47+3.45*Math.max(0,u)/E.L;for(let i=0,k=Math.round((u1-u0)/1.25);i<=k;i++){const u=u0+(u1-u0)*i/k;E.b(u-.05,.1,-.72,-.62,y(u)-.5,y(u)+1.05,2,O.va('#a98455',.12))}for(const z of[.52,.98])poutre(E.V(u0,y(u0)+z,-.6),E.V(u1,y(u1)+z,-.6),.05,.11,'#a98455')};r(.1,E.L);X.choc(E,[[.2,-.67],[E.L,-.67]],1717,1722)}
  // gros blocs du talus nord, jardinière et escalier au sud
  blocs([[-1720.4,-1950.6],[-1722.1,-1951.75],[-1722.95,-1951.35],[-1723.5,-1950.4],[-1723.75,-1949.35]],[[0,.35],[1.9,.9],[2.9,1.55],[6,1.6]]);
  // palier de l'entrée haute, au nord
  {const A=repere(p(8.4,-.65),p(1.1,-.65));A.b(2.2,3.3,.02,1.45,1717.4,1720.9,9,'#9d978b');pierres([p(6.25,-2.2),p(2.9,-2.2)],1717.6,1720.86,.12);neige(A,2.2,3.3,.1,1.4,1720.9);pas(A,2.2,3.3,0,1.45,1720.9)}
  pierres([p(.2,9.9),p(2.4,10.2)],1717.0,1718.5,.3);
  {const a=p(.6,11),b=p(5.2,10.6),E=repere(a,b),n=12,g0=K.hAt(...a),g1=Math.max(g0+1.5,K.hAt(...b)),h=(g1-g0)/n;for(let i=0;i<n;i++)E.b(i*E.L/n,E.L/n+.02,-.5,.5,g0+h*i-.3,g0+h*(i+1),2,O.va('#a98455',.15));for(const k of[-.52])for(const z of[.5,.95])poutre(E.V(0,g0+z,k),E.V(E.L,g1+z,k),.05,.1,'#a98455');for(let i=0;i<4;i++){const u=E.L*i/3;E.b(u-.05,.1,-.58,-.48,g0+(g1-g0)*i/3-.3,g0+(g1-g0)*i/3+1,2,'#a98455')}}
 },
 // garage rose, escalier à deux volées, murs crépis (photo f0f7738f)
 wb_garage(){graine(2735);const[p,M]=face0(-1721.2,-1956.4,.923,.385),O=outils(K,M),R_='#cdb9a6',y0=1716.0,yt=1719.2;
  // encadrement saillant et rideau à lames
  M.b(-3.72,.52,-.12,.05,y0,yt-.06,CREPI,R_);M.b(-.45,.45,-.12,.05,y0,yt-.06,CREPI,R_);M.b(-3.2,2.75,-.12,.05,1718.3,yt-.06,CREPI,R_);
  fin(()=>{for(let y=1716.38;y<1718.3;y+=.096){const c=va('#a3a39c',.08);Q(M.V(-3.2,y,-.1),M.V(-.45,y,-.1),M.V(-.45,y+.05,-.065),M.V(-3.2,y+.05,-.065),METAL,c);Q(M.V(-3.2,y+.05,-.065),M.V(-.45,y+.05,-.065),M.V(-.45,y+.096,-.1),M.V(-3.2,y+.096,-.1),METAL,sc(c,.8))}});
  M.b(-3.8,3.86,-4.95,.1,yt-.06,yt,9,'#8e8c86');neige(M,-3.7,3.7,-4.8,0,yt);
  // mur crépi en biais : face, dos, dessus ; liste [s ou recul, altitude]
  const pan=(V,L,yb,e,c)=>{for(let i=1;i<L.length;i++){const[a,h]=L[i-1],[b,t]=L[i],q=lin(c);if(b-a<.02)continue;Q(V(a,yb(a),e),V(b,yb(b),e),V(b,t,e),V(a,h,e),CREPI,q);Q(V(b,yb(b),0),V(a,yb(a),0),V(a,h,0),V(b,t,0),CREPI,q);Q(V(a,h,e),V(b,t,e),V(b,t,0),V(a,h,0),CIMENT,lin('#beb0a2'))}
   const a=L[0],b=L[L.length-1];Q(V(a[0],yb(a[0]),0),V(a[0],yb(a[0]),e),V(a[0],a[1],e),V(a[0],a[1],0),CREPI,lin(c));Q(V(b[0],yb(b[0]),e),V(b[0],yb(b[0]),0),V(b[0],b[1],0),V(b[0],b[1],e),CREPI,lin(c))};
  const S=repere(p(5.95,1.2),p(-.15,1.2)),yS=u=>u<.6?1717.95:1717.95+(1721.7-1717.95)*(u-.6)/5.3,pts=[5.9,.75,-.15].map(u=>[5.95-u,yS(u)]);
  pan((s,y,e)=>S.V(s,y,-e),pts,s=>Math.min(1716.1+Math.max(0,5.2-s)*.55,1719),.16,R_);X.choc(S,[[0,0],[S.L,0]],1715,1720);
  const F=repere(p(5.9,-3.1),p(5.9,1.36));pan((s,y,e)=>F.V(s,y,-e),[[0,1721.7],[F.L,1721.7]],()=>1718.6,.18,R_);X.choc(F,[[0,0],[F.L,0]],1718,1721.7);
  // parapet triangulaire derrière le garage
  const G=repere(p(4.85,-5.4),p(4.85,-3.1));pan((s,y,e)=>G.V(s,y,-e),[[0,1720.2],[1.4,1722.0],[2.3,1721.4]],()=>1718.9,.18,R_);{const g2=repere(p(4.85,-3.1),p(4.85,.1));pan((s,y,e)=>g2.V(s,y,-e),[[0,1720.35],[.9,1720.0],[1.5,1719.5],[2.2,1719.25]],()=>1718.9,.14,R_)}X.choc(G,[[0,0],[5.5,0]],1719,1720.6);
  // marches : première volée au sud, palier, seconde volée vers la maison
  const n=16,l=5.0/n,h=(1719.3-1716.4)/n,k=()=>va('#c2b09c',.12);for(let i=0;i<n;i++){const a=-(i*l)-l;M.b(.02,1.18,a-.02,-(i*l),1716.0+Math.max(0,h*i-.4),1716.4+h*(i+1),9,k());pas(M,.02,1.18,a,-(i*l),1716.4+h*(i+1))}
  M.b(0,1.2,-5.9,-5,1718.6,1719.3,9,k());pas(M,0,1.2,-5.9,-5,1719.3);const n2=11,l2=3.6/n2,h2=(1721.35-1719.3)/n2;for(let i=0;i<n2;i++){const b=-i*l2;M.b(b-l2,l2+.02,-5.9,-5.02,1718.6+Math.max(0,h2*i-.3),1719.3+h2*(i+1),9,k());pas(M,b-l2,l2,-5.9,-5.02,1719.3+h2*(i+1))}
  // main courante brune : le long du mur sud puis au-dessus du mur du fond
  tube([M.V(1.12,1717.4,-.1),M.V(1.12,1720.2,-5.1)],.022,'#6a4a3a',0,6);tube([M.V(.9,1720.9,-5.75),M.V(-3.3,1722.7,-5.75)],.022,'#6a4a3a',0,6);for(const s of[.7,-1.2,-3.1])tube([M.V(s,1721.6,-5.8),M.V(s,1720.9+(.9-s)*.43,-5.75)],.018,'#6a4a3a',0,5);
  // blocs du talus au sud du garage
  blocs([[-1721.85,-1954.9],[-1722.6,-1952.9],[-1723.3,-1951.9]],1.15);
  // poteau de bois et son coffret
  {const x=-1720.3,z=-1961.9,g=K.hAt(x,z);tube([[x,g-.4,z],[x+.12,g+5.6,z]],.11,'#8d8272',0,8);tube([[x-.14,g-.3,z],[x-.1,g+2.4,z]],.04,'#c9c9c4',0,6);const P=repere([x-.2,z-.15],[x-.2,z+.15]);P.b(0,.3,0,.14,g+1.5,g+1.85,4,'#cfcfca');X.choc(P,[[0,-.2],[.3,-.2]],g,g+3)}}
 ,
 wb_grad20(){graine(2120);gradins(-2483.834,-216.734,.69896,[[.1,14.2,16.45,1691.95,1693.4,0],[.1,14.2,18.0,1689.2,1691.1,1],[.1,17.1,20.9,1685.0,1687.75,2],[16.4,31.2,21.35,1691.4,1693.5,0],[16.4,31.2,22.95,1689.0,1690.6,1],[25.4,31.1,25.6,1685.0,1687.6,2]])},
 // 2129 : avant-corps bas à toit de tôle au-dessus du rez-de-chaussée
 wb_grad29(){graine(2129);const p=gradins(-2368.884,-858.804,.45124,[[.1,16.6,16.85,1697.95,1699.6,0],[.1,16.6,18.25,1695.1,1697.3,1],[.7,16.5,21.28,1691.25,1693.65,2],[16.7,31.1,21.65,1697.95,1699.7,0],[16.7,31.1,23.1,1695.15,1697.3,1],[17.2,29.6,25.98,1691.25,1693.7,2]]);
  for(const[a,b,w]of[[.3,17,21.28],[16.8,30,25.98]]){const M=repere(p(0,w),p(1,w)),k=1.15;Q(M.V(a,1690.6,k),M.V(b,1690.6,k),M.V(b,1691.1,0),M.V(a,1691.1,0),METAL,lin('#9b9a94'));Q(M.V(b,1690.45,k),M.V(a,1690.45,k),M.V(a,1690.9,0),M.V(b,1690.9,0),BOIS,lin('#8a857c'));M.b(a,b-a,k-.05,k,1690.4,1690.62,2,'#6a5a4c');neige(M,a,b-a,.1,k-.1,1690.85)}},
 // 2006 et 681 : terrasse de pierre sous l'avant-toit, balcon bas à gauche (photo 251a0087)
 wb_2006(){graine(2006);const t=-.7227,c=Math.cos(t),s=Math.sin(t),p=(u,w)=>[u*c-w*s,u*s+w*c],M=repere(p(49.3,-2725.1),p(49.3,-2724.1)),O=outils(K,M),B='#7a3a28',y=1721.35;
  const P=[M.at(4.3,.02),M.at(4.3,1.1),M.at(10.0,1.1),M.at(10.0,-4.6)],[W]=pierres(P,s=>{const q=s<1.08?M.at(4.3,.02+s):s<6.78?M.at(3.22+s,1.1):M.at(10,7.88-s);return Math.min(y-.4,K.hAt(...q)-.45)},y-.03,.35);Q(M.V(4.3,y,1.1),M.V(10,y,1.1),M.V(10,y,-7.9),M.V(4.3,y,-7.9),CIMENT,lin('#a7a195'));neige(M,8,1.9,-4.4,1,y);
  {const[F]=pierres([M.at(4.3,1.1),M.at(8.1,1.1)],y-.1,y+1.0,.28);neige(M,4.3,3.8,.85,1.05,y+1)}
  const g={c:B,li:[[.18,.13],[.48,.13],[.8,.14]],pot:1.9,des:.05,h:.98},R_=fil([M.at(8.1,1.0),M.at(9.9,1.0),M.at(9.9,-4.5)]);garde(R_,0,R_.L,y,g);for(const[a,k]of[[9.9,1.0],[9.9,-1.8],[9.9,-4.5]])M.b(a-.14,.28,k-.14,k+.14,y-.05,y+1.12,CREPI,'#e4e1d8');
  for(const k of[-1.8,-4.5]){poutre(M.V(9.9,y+1.1,k),M.V(9.5,toitY(M,9.5,k)-.25,k),.14,.14,B)}
  // balcon de gauche et porte de planches dessous
  const z=1720.9;M.b(.3,3.9,.02,1.05,z-.16,z,2,B);garde(fil([M.at(.35,.04),M.at(.35,1.0),M.at(4.2,1.0)]),0,4.8,z,g);neige(M,.4,3.7,.1,.95,z);fin(()=>O.ais(.8,2.6,1718.6,z-1718.8,.06,'#6b6258',.13,.03))},
 // 574 et 575 : balcon du pignon et longue galerie sur poteaux (photos a707e17f et dfdbbcca)
 wb_574(){graine(574);const M=m(2),O=outils(K,M),L=M.L,B='#6a3328',g={c:B,p:.15,r:.78,h:1.02,pot:1.7,des:.05};
  const sol_=(s,k)=>K.hAt(...M.at(s,k))-.3,y1=1689.0,y2=1691.75;
  M.b(-.35,4.6,.02,1.3,y1-.2,y1,2,B);M.b(4.25,7.4,.02,2.4,y1-.2,y1,2,B);garde(fil([M.at(-.3,.04),M.at(-.3,1.25),M.at(4.3,1.25)]),0,5.8,y1,g);garde(fil([M.at(4.3,1.25),M.at(4.3,2.35),M.at(11.6,2.35),M.at(11.6,.04)]),0,10.7,y1,g);neige(M,-.2,4.4,.1,1.15,y1);neige(M,4.4,7.1,.1,2.25,y1);
  for(const[s,k]of[[-.25,1.15],[4.3,2.2],[7.9,2.2],[11.45,2.2]])M.b(s,.18,k-.16,k+.02,sol_(s,k),y1-.2,2,O.va(B,.1));M.b(L-.3,.16,.4,.56,y1,1692.75,2,B);
  M.b(2.7,5.6,.02,1.15,y2-.2,y2,2,B);garde(fil([M.at(2.75,.04),M.at(2.75,1.1),M.at(8.25,1.1),M.at(8.25,.04)]),0,7.6,y2,g);neige(M,2.8,5.4,.1,1,y2);
  // auvent de la porte, côté nord-ouest
  {const N=m(3),y=1689.0;for(const[a,b]of[[6.3,7.08],[7.86,7.08]]){const q=[N.V(a,y-.35,.02),N.V(a,y-.35,1),N.V(b,y+.1,1),N.V(b,y+.1,.02)];Q(...(a<b?q:[q[3],q[2],q[1],q[0]]),METAL,lin('#c9c2b8'));const v=q.map(e=>[e[0],e[1]-.05,e[2]]);Q(...(a<b?[v[3],v[2],v[1],v[0]]:v),BOIS,lin(B))}for(const a of[6.4,7.76])poutre(N.V(a,y-1.1,.05),N.V(a,y-.4,.9),.08,.1,B)}},
 // clôtures et petites pièces de la route haute (photos 251a0087 et 3d5e2f3d), appelées après vf_garages
 wb_clotures(){graine(251);const G={c:'#8f7c64',hs:[.42,.86],r:.06,po:1.0,p:2.2};cloture([[-1761.4,-2037.9],[-1759.4,-2034.2],[-1756.3,-2030.8]],G);cloture([[-1756.4,-2031.1],[-1753.6,-2035.7],[-1746.8,-2043.3]],G);
  cloture([[-1770.3,-2044.7],[-1773.6,-2048.5]],G);cloture([[-1777.3,-2053.6],[-1780.4,-2057.2]],G);cloture([[-1773.4,-2056.7],[-1764.2,-2059.6]],G);
  // coffre à poubelles gris au bord de l'allée
  {const M=repere([-1770.9,-2045.6],[-1769.9,-2044.8]),y=K.hAt(-1770.2,-2045.6);M.b(0,1.28,-.8,0,y-.2,y+1.05,2,'#6c6a66');M.b(-.05,1.38,-.86,.06,y+1.05,y+1.13,4,'#55555a');X.choc(M,[[0,0],[1.28,0]],y,y+1.1)}
  // 767 : clôture rustique à une lisse et boîte aux lettres
  cloture([[-1728.0,-2004.6],[-1728.7,-2002.5],[-1727.0,-2000.4],[-1725.6,-1998.4],[-1724.5,-1996.6]],{c:'#aea493',hs:[.72],r:.045,po:.85,p:2.6});
  {const M=repere([-1730.7,-2003.1],[-1730.45,-2002.75]),y=K.hAt(-1730.5,-2002.9);M.b(.18,.06,-.12,-.06,y-.3,y+.85,4,'#7d7f80');M.b(0,.42,-.26,.06,y+.85,y+1.13,4,'#8b8d8e');M.b(.05,.32,.06,.075,y+1.03,y+1.05,4,'#3a3b3c')}}}};
