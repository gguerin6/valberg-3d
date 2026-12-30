// Valberg, ouest et sud : 560, 539, 704, 724 (chalets), 2121 (résidence), 1933 (maison sous la route), 687 (maison de la rue basse), 685 (Le Garibeuil), 2661 (garages sous un parking).
// D'après les photos de rue de 2021 et 2026 (regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
export const R={uh_gari:[0,0,420,66],uh_loc:[430,0,580,42]},H=66,dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';g.fillStyle='#7a322c';g.font='700 58px Arial,sans-serif';g.fillText('GARIBEUIL',210,Y+35,410);g.font='700 42px Arial,sans-serif';g.fillText('LOCATIONS MEUBLEES',720,Y+23,572);g.restore()};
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
 // ---- outils de ce module
 const SOMN=[.13,.125,.12];
 // neige d'hiver sur un pan à quatre coins (tournant vers le haut)
 const nappe=(p,h=.09)=>{const t=p.map(v=>[v[0],v[1]+h,v[2]]);K.quad(t[0],t[1],t[2],t[3],5,SOMN);for(let i=0;i<4;i++){const j=(i+1)%4;K.quad(p[i],p[j],t[j],t[i],5,SOMN)}};
 // plaque à quatre coins (dessus donné, ordre libre) : dessus, dessous, chants
 const plaque=(p,e,lt,ct,lb,cb,cc=cb,n=0)=>{const s=(a,b,c)=>(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);if(s(p[0],p[1],p[2])<0)p=[...p].reverse();const q=p.map(v=>[v[0],v[1]-e,v[2]]);Q(p[0],p[1],p[2],p[3],lt,lin(ct));Q(q[3],q[2],q[1],q[0],lb,lin(cb));for(let i=0;i<4;i++){const j=(i+1)%4;Q(q[i],q[j],p[j],p[i],lb,lin(cc))}if(n)nappe(p)};
 // garde-corps plein de planches debout, lisse dessus
 const palis=(W,a,b,y0,y1,c,o={})=>{const n=MX(1,Math.round((b-a)/(o.p??.17))),V=W.V;for(let i=0;i<n;i++){const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n-.014,k=va(c,.3),d=i%2?0:.05;Q(V(s,y0-d),V(t,y0-d),V(t,y1),V(s,y1),BOIS,k);Q(V(t,y0-d),V(s,y0-d),V(s,y1),V(t,y1),BOIS,sc(k,.8))}planche(W,a,b,y1-.02,y1+.05,-.06,.06,BOIS,lin(o.li??c));
  fin(()=>{for(let i=1;i<n;i+=2){const s=a+(b-a)*i/n-.007,y=y0+(y1-y0)*.55;Q(V(s-.045,y,.006),V(s,y-.09,.006),V(s+.045,y,.006),V(s,y+.09,.006),BOIS,[.02,.012,.008])}})};
 // volée de marches pleines le long d'un mur, de l'altitude y au sol, vers la droite (1) ou la gauche (-1) ; rend le bas
 const volee=(M,u,sg,k0,k1,y,h,g,c)=>{let i=0;for(;i<28;i++){const t=y-h*(i+1),a=u+sg*g*i,s=sol(M,a+sg*g/2,(k0+k1)/2);if(t<s-.05)break;const l=sg>0?a:a-g;M.b(l,g+.004,k0,k1,mm(s-.25,t-.3),t,CIMENT,va(c,.1));pas(M,l,g,k0,k1,t);neige(M,l+.02,g-.03,k0+.06,k1-.06,t)}return[u+sg*g*i,y-h*i]};
 const rampe=(M,a,b,k,h,c,n=3)=>{tube([M.V(a[0],a[1]+h,k),M.V(b[0],b[1]+h,k)],.028,c,0,6);for(let i=0;i<=n;i++){const t=i/n,u=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;tube([M.V(u,y-.08,k),M.V(u,y+h,k)],.022,c,0,5)}};
 // souche de cheminée enduite, chapeau sur quatre pieds
 const souche=(x,z,y1,w,c)=>{const y=K.yR(x,z),N=repere([x-w/2,z+w/2],[x+w/2,z+w/2]);N.b(0,w,-w,0,y-.7,y1-.35,CREPI,c);N.b(-.06,w+.12,-w-.06,.06,y1-.35,y1-.27,CIMENT,'#8f8a80');for(const u of[0,w-.08])for(const k of[-w,-.08])N.b(u,.08,k,k+.08,y1-.27,y1-.08,METAL,'#3a3a3a');N.b(-.1,w+.2,-w-.1,.1,y1-.08,y1,METAL,'#3d3b3a')};
 // baie à arc surbaissé, à plat
 const arche=(M,u,w,y0,ys,h,k,l,c,n=8)=>{const V=M.V,g=v=>ys+h*Math.sqrt(MX(0,1-(2*v-1)**2));c=lin(c);Q(V(u,y0,k),V(u+w,y0,k),V(u+w,ys,k),V(u,ys,k),l,c);for(let i=0;i<n;i++){const t=i/n,s=(i+1)/n;Q(V(u+w*t,ys,k),V(u+w*s,ys,k),V(u+w*s,g(s),k),V(u+w*t,g(t),k),l,c)}};
 // pannes : bouts de poutre sous l'avant-toit d'un pignon, de l'avancée k0 à k1
 const pannes=(M,U,k0,k1,c,w=.13,h=.18)=>{for(const u of U){const y=toitY(M,u,(k0+k1)/2)-.2-h/2;poutre(M.V(u,y,k0),M.V(u,y,k1),w,h,c)}};
// chant clair et mince de la rive d'un pignon, à l'avancée k
const chant=(M,a,b,k,c)=>{let m=a,h=-1e9;for(let i=0;i<=60;i++){const u=a+(b-a)*i/60,y=toitY(M,u,k-.12);if(y>h){h=y;m=u}}for(const[p,q]of[[a,m],[m,b]])if(q-p>.3)poutre(M.V(p,toitY(M,p+.05,k-.12)-.06,k),M.V(q,toitY(M,q-.05*(q>m),k-.12)-.06,k),.04,.15,c,METAL)};
return{
 // 560 : chalet verni ; petit pan du pignon de devant, balcon plein sur deux côtés, loge, croisements de rondins
 uh_560(){graine(560);const P=(s,w)=>[-1898.36-.431*s+.902*w,-1683.3-.902*s-.431*w],V=(s,w,y)=>{const p=P(s,w);return[p[0],y,p[1]]},B='#a85a38',C='#b5713f',y0=1660.42;
  const F=repere(P(11.2,2.35),P(1.75,2.35)),E=repere(P(11.2,3.76),P(6.2,3.76)),S=repere(P(1.75,2.35),P(1.75,10.74)),O=outils(K,F);
  plaque([V(4.4,1.2,1667.47),V(8,1.2,1665.72),V(8,3.72,1665.72),V(4.4,3.72,1667.47)],.17,METAL,'#9e978b',BOIS,'#6e3d28','#a9a49a',1);
  for(const s of[1.1,2.75,4.4,6.1,7.75]){const y=(s>4.4?1667.47-.486*(s-4.4):K.yR(...P(s,1.6)))-.3;poutre(V(s,s>6.2?3.74:2.36,y),V(s,1.27,y),.13,.18,'#7a4029')}
  for(const s of[6.35,8.7,11]){const y=K.yR(...P(s,2.3))-.32;poutre(V(s,3.74,y),V(s,1.85,y),.13,.18,'#7a4029')}
  for(const[a,b,w]of[[.6,4.4,1.18],[4.4,11.7,1.74]])poutre(V(a,w,K.yR(...P(a+.1,w+.15))-.06),V(b,w,K.yR(...P(b-.1,w+.15))-.06),.04,.15,'#b5b0a6',METAL);
  // fenêtre à trois vantaux, volets clairs ouverts ; volets fermés au bas
  baie(O,6.1,1.8,1663.98,.98,'#a5633a',{n:3,sd:.62});O.volet(5.25,.8,1663.95,1.22,.03,C);O.volet(7.95,.7,1663.95,1.22,.03,C);O.volet(6.4,.7,1661,1.5,.03,C);O.volet(7.11,.7,1661,1.5,.03,C);
  // rondins croisés aux angles et aux refends
  const bout=(M,u,w,y1)=>{M.b(u,w,0,.17,y0+.1,y1,BOIS,va(B,.12));fin(()=>{for(let y=y0+.3;y<y1-.05;y+=.225)Q(M.V(u,y,.173),M.V(u+w,y,.173),M.V(u+w,y+.03,.173),M.V(u,y+.03,.173),BOIS,sc(lin(B),.55))})};
  for(const u of[9.02,9.25])bout(F,u,.17,toitY(F,u,.1)-.36);for(const u of[.02,1.66,5.26,8.2])bout(S,u,.18,toitY(S,u+.1,.1)-.36);
  // balcon du bas : plancher, planches découpées, bandeau
  F.b(-1.5,12.7,0,.7,y0-.12,y0,BOIS,'#6b3c26');E.b(-1.5,6.5,0,1.42,y0-.12,y0,BOIS,'#6b3c26');S.b(0,6.1,0,1.75,y0-.12,y0,BOIS,'#6b3c26');for(const q of[[F,-1.5,12.7,0,.7],[E,-1.5,6.5,0,1.42],[S,0,6.1,0,1.75]])pas(...q,y0);
  const W=fil([P(12.7,3.7),P(12.7,1.65),P(0,1.65),P(0,8.2)]);palis(W,0,W.L,y0+.02,y0+1.1,B,{li:C});planche(W,0,W.L,y0-.36,y0+.03,-.02,.045,BOIS,lin(B));fin(()=>{const n=Math.round(W.L/.3);for(let i=0;i<n;i++){const s=W.L*i/n,d=W.L/n;Q(W.V(s+d*.3,y0-.46,.045),W.V(s+d*.7,y0-.46,.045),W.V(s+d,y0-.36,.045),W.V(s,y0-.36,.045),BOIS,va(B,.2))}});
  neige(F,-1.4,12.5,.06,.6,y0);neige(S,.1,5.4,.7,1.65,y0);X.choc(W0,[P(12.7,3.7),P(12.7,1.65),P(0,1.65),P(0,8.2)],1657.5,y0+1.1);
  // loge : balcon du haut, poutre, poteau
  E.b(.15,4.85,0,1.52,1662.88,1663,BOIS,'#6b3c26');E.b(.15,4.85,1.36,1.5,1662.62,1662.88,BOIS,B);E.b(.27,.17,1.33,1.5,y0,toitY(E,.35,1.4)-.3,BOIS,B);const U=fil([P(11.05,3.7),P(11.05,2.24),P(6.22,2.24)]);palis(U,0,U.L,1663.06,1664.16,B,{li:C})},
 // 2121 : résidence ; balcons filants à lattes blanches, cloisons vitrées à bord incliné, descente d'eau
 uh_2121(){graine(2121);const M=m(5),S=m(4),L=M.L,r='#7a4038',li='#b9988a';
  [[0,L,1667.8],[0,L,1670.9],[0,L,1674],[5.7,20.6,1677]].forEach(([a,w,y],i)=>{M.b(a,w,0,1.76,y-.2,y,CREPI,'#d8d2c4');M.b(a,w,1.66,1.73,y+.08,y+.14,METAL,li);M.b(a,w,1.65,1.74,y+.98,y+1.05,METAL,li);
   const n=Math.round(w/.24);for(let j=0;j<n;j++){const u=a+w*(j+.5)/n-.06,e=.15,c=j%3===2?va('#d8c8bb',.08):va('#8f5445',.16);Q(M.V(u,y+.14,1.7),M.V(u+e,y+.14,1.7),M.V(u+e,y+.98,1.7),M.V(u,y+.98,1.7),METAL,c);fin(()=>Q(M.V(u+e,y+.14,1.7),M.V(u,y+.14,1.7),M.V(u,y+.98,1.7),M.V(u+e,y+.98,1.7),METAL,c))}
   for(const u of[3.45,7.3,11.15,15,18.85,22.7,26.5])if(u>a+.3&&u<a+w-.3){const p=[[0,0],[1.62,0],[1.62,1.3],[0,2.2]],f=(e,d,c,l)=>{const v=p.map(([k,h])=>M.V(u+d,y+(h?h-e:e),k===0?e:k-e));Q(v[0],v[1],v[2],v[3],l,c)},g=(e,d,c,l)=>{const v=p.map(([k,h])=>M.V(u+d,y+(h?h-e:e),k===0?e:k-e));Q(v[1],v[0],v[3],v[2],l,c)};f(0,-.02,lin('#e9e5dc'),CREPI);g(0,.02,lin('#e9e5dc'),CREPI);f(.09,-.026,[.22,.26,.27],METAL);g(.09,.026,[.22,.26,.27],METAL)}
   for(const u of i<3?[0,L-.07]:[a,a+w-.07]){M.b(u,.06,0,1.68,y+.98,y+1.05,METAL,li);for(let k=.1;k<1.66;k+=.24)M.b(u+.02,.02,k,k+.15,y+.05,y+.98,METAL,va('#8f5445',.16))}neige(M,a+.12,w-.24,.12,1.6,y)});
  S.b(2.35,.1,.02,.12,1664.8,toitY(S,2.4,.1)-.4,METAL,'#e4e1d8')},
 // 539 : terrasse à garde-corps, marches, jardinière, linteau, bouts de solives, pannes ; mât en treillis derrière
 uh_539(){graine(539);const M=m(3),y=1668.15,B=1670.6,r='#7a4030',L=M.L;
  M.b(-1.6,6.9,0,1.8,y-.15,y,CIMENT,'#aaa499');pas(M,-1.6,6.9,0,1.8,y);neige(M,-1.5,6.7,.1,1.6,y);for(const u of[-1.3,1.8,4.9])M.b(u,.22,1.5,1.72,sol(M,u,1.6)-.3,y-.15,CIMENT,'#9b9589');
  const F=fil([M.at(-1.55,.05),M.at(-1.55,1.74),M.at(5.25,1.74)]);garde(F,0,F.L,y,{c:r,li:[[.3,.08],[.58,.08],[.88,.09]],pot:1.6,des:.12});X.choc(M,[[-1.6,0],[-1.6,1.8],[5.3,1.8]],1664.5,y+1);
  const q=volee(M,5.3,1,.3,1.3,y,.19,.25,'#b0aa9e');for(const h of[.45,.88])tube([M.V(5.3,y+h,1.24),M.V(q[0],q[1]+h,1.24)],.035,r,0,6);for(const t of[.33,.66,1])tube([M.V(5.3+(q[0]-5.3)*t,y+(q[1]-y)*t-.1,1.24),M.V(5.3+(q[0]-5.3)*t,y+(q[1]-y)*t+.9,1.24)],.035,r,0,6);
  M.b(3.4,1.6,0,.42,1671.18,1671.25,BOIS,'#7d4a2b');M.b(3.4,1.6,.38,.43,1671.2,1671.68,BOIS,'#7d4a2b');for(const u of[3.4,4.95])M.b(u,.05,0,.4,1671.2,1671.68,BOIS,'#7d4a2b');M.b(3.7,1.45,0,.13,1672.74,1672.9,CREPI,'#f0ece3');
  for(let u=.12;u<L-.1;u+=1.09)M.b(u,.16,0,.17,B-.1,B+.08,BOIS,'#6f3526');pannes(M,[0,1,2,3,4,5,6,7,8].map(i=>.1+(L-.2)*i/8),.02,1.88,'#6a3224');chant(M,-.8,L+.8,2.01,'#c9c4b8');
  // mât blanc en treillis, visible au-dessus du toit
  {const x=-1836.1,z=-1660.6,b=K.hAt(x,z)-.3,t=1680.4,c='#d8dad6',R=y=>.27-.1*(y-b)/(t-b),p=(i,y)=>{const e=R(y);return[x+(i===1||i===2?e:-e),y,z+(i>1?e:-e)]};for(let i=0;i<4;i++)poutre(p(i,b),p(i,t),.06,.06,c,METAL);
   const n=22,k=lin(c);fin(()=>{for(let j=0;j<n;j++)for(let i=0;i<4;i++){const a=b+(t-b)*j/n,d=b+(t-b)*(j+1)/n,o=(i+j)%2,u=p(o?i:(i+1)%4,a),v=p(o?(i+1)%4:i,d),f=(q,h)=>[q[0],q[1]+h,q[2]];Q(f(u,-.022),f(v,-.022),f(v,.022),f(u,.022),METAL,k);Q(f(v,-.022),f(u,-.022),f(u,.022),f(v,.022),METAL,k)}});X.choc(W0,[[x-.3,z],[x+.3,z]],b,b+3)}},
 // 1933 : sas d'entrée en pierre à pignon de planches, passerelle à claire-voie depuis la route, lucarne basse, troisième souche
 uh_1933(){graine(1933);const A=m(0),f=1653.82,k=1.5,a=4.75,b=8.6,c=(a+b)/2,bo='#6f5140',pi='#7d766c',br='#46342a';
  A.b(a,b-a,0,k,sol(A,c,1)-1.6,1656.35,PIERRE,pi);{const t=A.V(c,1657.87,k);Q(A.V(a,1656.35,k),A.V(b,1656.35,k),t,t,BOIS,lin(bo))}
  for(const s of[-1,1]){const e=c+s*(b-a+.8)/2;plaque([A.V(e,1656.37,2),A.V(c,1658.11,2),A.V(c,1658.11,-.7),A.V(e,1656.37,-.02)],.14,METAL,'#8b867c',BOIS,'#54392c','#5d4132',1)}
  arche(A,c-1.12,2.24,f,f+1.5,.64,k+.015,PIERRE,'#94897b');arche(A,c-.95,1.9,f,f+1.5,.48,k+.03,BOIS,'#4f2a21');A.b(c-.02,.04,k,k+.05,f,f+1.96,BOIS,'#2c1812');
  fin(()=>{for(const s of[-.86,-.44,.08,.5])for(let j=0;j<4;j++)A.b(c+s,.34,k+.03,k+.05,f+.14+j*.42,f+.46+j*.42,BOIS,va('#874a3c',.2))});X.choc(A,[[a,0],[a,k],[b,k],[b,0]],1649,1656);
  // passerelle maçonnée, garde-corps de lattes
  {const p=A.at(5.3,k),q=A.at(4.3,8.9),L=Math.hypot(q[0]-p[0],q[1]-p[1]),x=[(q[0]-p[0])/L,(q[1]-p[1])/L],N=repere(p,[p[0]+2.9*x[1],p[1]-2.9*x[0]]),y=f+.02;N.b(0,2.9,-.3,L,1649.6,f-.1,PIERRE,pi);N.b(-.06,3.02,-.02,L,f-.1,y,CIMENT,'#8f897e');pas(N,0,2.9,-.4,L,y);neige(N,.15,2.6,.1,L-.1,y);
   const g=u=>mm(y,sol(N,u,L+1.3)+.03);Q(N.V(0,g(0),L+1.3),N.V(2.9,g(2.9),L+1.3),N.V(2.9,y,L),N.V(0,y,L),CIMENT,lin('#8f897e'));
   for(const[u,l]of[[.05,L],[2.85,L-.9]]){garde(fil([N.at(u,.12),N.at(u,l)]),0,l-.12,y,{c:br,p:.15,r:.55,pot:1.75,des:.12});X.choc(N,[[u,.1],[u,l]],f-2.5,y+1.05)}}
  cloture([A.at(8.4,7),A.at(10.6,7),A.at(12.8,7)],{hs:[.72],c:'#5f4a3a',p:2.2,r:.075,po:.86,h:.85});
  // lucarne rampante sous le faîtage, bandeau vitré
  {const p=(s,w)=>[-1918.72+.88*s-.475*w,-1651.68+.475*s+.88*w],N=repere(p(9.2,-6.2),p(6,-6.2)),O=outils(K,N),y=toitY(N,1.6,0),t=y+.78,v=(s,w,h)=>{const q=p(s,w);return[q[0],h,q[1]]},e=K.yR(...p(7.6,-3.8))+.04;N.b(0,3.2,-.1,0,y-.25,t,BOIS,'#54392c');baie(O,.15,2.9,y+.16,.5,'#4a3128',{n:4,sd:.3});
   plaque([v(5.8,-6.45,t+.1),v(9.4,-6.45,t+.1),v(9.4,-3.8,e+.08),v(5.8,-3.8,e+.08)],.12,METAL,'#8b867c',BOIS,'#54392c','#5d4132',1);for(const s of[6,9.2]){const q=[v(s,-6.2,y-.2),v(s,-6.2,t),v(s,-3.8,e),v(s,-5,K.yR(...p(s,-5))-.3)];Q(...q,BOIS,lin('#5d4132'));Q(q[3],q[2],q[1],q[0],BOIS,lin('#5d4132'))}}
  souche(-1905,-1651.1,1661.9,.75,'#dcd8ce')},
 // 687 : palier et marches du midi, auvents de bardeaux, lucarnes de toit, volets de bois clair, descentes d'eau
 uh_687(){graine(687);const S=m(4),W=m(5),E=m(3),O=outils(K,S),y=1677,fe='#4a4642',ci='#a59e92',bd='#5a4a40';
  S.b(9.65,4.05,0,1.2,y-.16,y,CIMENT,ci);pas(S,9.65,4.05,0,1.2,y);S.b(8.75,.9,0,1.2,y-.4,y-.17,CIMENT,ci);pas(S,8.75,.9,0,1.2,y-.17);neige(S,9.75,3.85,.1,1.08,y);const q=volee(S,8.75,-1,0,1.2,y-.17,.17,.25,'#9d968a');
  const G=fil([S.at(9.7,1.14),S.at(13.64,1.14),S.at(13.64,.05)]);garde(G,0,G.L,y,{c:fe,l:METAL,li:[[.9,.03],[.08,.025]],h:.94,p:.14,r:.15,des:0});for(const u of[9.7,11.02,12.33,13.64])tube([S.V(u,y,1.14),S.V(u,y+.92,1.14)],.022,fe,0,5);rampe(S,[9.6,y],[q[0],q[1]],1.14,.92,fe,4);X.choc(S,[[9.7,1.2],[13.7,1.2],[13.7,0]],1674.5,y+.95);
  // bois rangé et vieille claie sous le palier
  S.b(9.85,3.7,.15,.95,1674.7,1676.5,BOIS,'#4d3a2e');for(const u of[9.75,11.7,13.5])S.b(u,.12,1,1.12,1674.7,y-.16,BOIS,bd);fin(()=>{for(let u=9.9;u<13.5;u+=.155)S.b(u,.115,.96,1,1674.75,1676.1+.45*rn(),BOIS,va('#75594a',.45))});
  for(const[a,b,h,d,e]of[[8.3,10,1679,.85,.6],[11.8,13.35,1679.02,.55,.22]])plaque([S.V(a,h,d),S.V(b,h,d),S.V(b,h+e,0),S.V(a,h+e,0)],.09,BOIS,bd,BOIS,'#46382f','#46382f',1);for(const u of[8.42,9.82])poutre(S.V(u,1678.55,.03),S.V(u,1678.98,.72),.09,.09,'#5a4434');
  plaque([W.V(-.9,1680.08,1.3),W.V(2,1680.08,1.3),W.V(2,1680.88,0),W.V(-.9,1680.88,0)],.09,BOIS,bd,BOIS,'#46382f','#46382f',1);for(const u of[.15,1.88])poutre(W.V(u,1679.3,.03),W.V(u,1680.05,1.1),.1,.1,'#5a4434');
  O.volet(8,.78,1677.15,1.65,.03,'#9a5643');O.volet(12.8,.6,1677.15,1.8,.03,'#9a5643');O.volet(15.28,.56,1679.33,1.92,.03,'#c08f55');O.volet(16.78,.56,1679.33,1.92,.03,'#c08f55');
  for(const[M,u]of[[W,W.L-.16],[E,8.15]])M.b(u,.1,.02,.12,sol(M,u,.2)-.1,toitY(M,u,.1)-.3,METAL,'#77726a');
  for(const u of[6.6,11.7]){const v=(a,k)=>S.V(u+a,toitY(S,u+a,k)+.07,k);plaque([v(0,-1.75),v(.8,-1.75),v(.8,-2.75),v(0,-2.75)],.09,METAL,'#5b5f61',METAL,'#5b5f61');const w=(a,k)=>S.V(u+a,toitY(S,u+a,k)+.085,k);Q(w(.09,-1.85),w(.71,-1.85),w(.71,-2.65),w(.09,-2.65),METAL,[.03,.055,.07])}
  E.b(2.3,.95,0,.02,1681.22,1681.78,CREPI,'#a39d93');E.b(4.85,1,0,.02,1681.42,1681.94,CREPI,'#a39d93')},
 // 685 : Le Garibeuil ; balcons et poteaux de bois, bandeaux à enseigne, terrasse sur garages, corps bas de l'est
 uh_685(){graine(685);const G=m(4),D=m(3),O=outils(K,G),bo='#8a5a42',bl='#ece6da',pi='#a3947a',t=1707.2;
  for(const[u,w,y]of[[14.1,13.1,1718.15],[5.4,3.1,1715.5],[11.5,2.7,1715.5],[17.3,7.1,1715.5],[27,3.4,1715.5],[5.2,6.3,1712.7],[13.7,3.1,1712.7],[20.9,6.1,1712.7]])balB(G,u,w,1.3,y,bo,{d:'#74453a',p:.24,r:.36,pot:3.3,des:.12});
  for(const u of[5.45,8.45,11.55,14.15,17.35,21,24.4,27.05,30.35])G.b(u-.07,.14,1.15,1.29,u<20.5?1710.3:1709.75,toitY(G,u,1.2)-.32,BOIS,'#7a5140');
  O.volet(5.05,.5,1707.1,2,.03,'#8a4a34');
  // premier : dalle, bandeaux blancs, lettres
  G.b(4.75,16.15,0,2.05,1710.05,1710.3,CREPI,bl);G.b(4.75,16.15,1.95,2.07,1709.5,1710.55,CREPI,bl);G.b(20.9,9.75,0,2.05,1709.5,1709.75,CREPI,bl);G.b(21.2,9.45,1.95,2.07,1709.05,1709.95,CREPI,bl);
  G.ens(5.5,4.3,1709.68,1710.36,2.085,['uh_gari']);G.ens(21.8,8,1709.2,1709.76,2.085,['uh_loc']);for(const[u,w,y]of[[4.8,16.05,1710.3],[21,9.6,1709.75]]){const F=fil([G.at(u,.05),G.at(u,1.86),G.at(u+w,1.86),G.at(u+w,.05)]);garde(F,0,F.L,y,{c:bo,p:.24,r:.36,pot:3.3,des:0})}
  for(const u of[4.95,11.1,16.85])G.b(u-.16,.32,1.74,2.05,t,1709.55,CREPI,bl);for(const u of[20.75,25.7,30.45])G.b(u-.16,.32,1.74,2.05,1704,1709.1,CREPI,bl);
  G.b(23,7.65,0,2.05,1706.7,1706.95,CREPI,bl);{const F=fil([G.at(23.05,1.9),G.at(30.6,1.9),G.at(30.6,.05)]);garde(F,0,F.L,1706.95,{c:'#6b4a38',p:.24,r:.4,pot:2.5,des:0})}
  // terrasse : dalle, piliers de pierre, portes de garage vitrées en haut
  for(const[u,w,k]of[[-.6,20.6,9.9],[20,2.9,8.6]]){G.b(u,w,0,k,t-.26,t,CIMENT,'#7d776c');pas(G,u,w,0,k,t);neige(G,u+.1,w-.2,2.15,k-.12,t)}
  G.b(-.6,.4,0,9.8,1703.6,t-.26,PIERRE,pi);G.b(22.5,.4,0,8.5,1703.6,t-.26,PIERRE,pi);G.b(20,2.9,8.1,8.5,1703.6,t-.26,PIERRE,pi);G.b(19.9,.3,8.3,9.8,1703.6,t-.26,PIERRE,pi);
  const U=[-.75,1.1,4.45,7.8,11.25,14.75,18.7];for(const u of U.slice(1))G.b(u-.4,.8,9.2,9.8,1703.6,t-.26,PIERRE,va(pi,.14));
  for(let i=0;i<6;i++){const u=U[i]+.4,w=U[i+1]-U[i]-.8;G.b(u,w,9.2,9.42,1703.6,1705.7,METAL,va('#ad5642',.1));O.b(u,w,9.2,9.36,1705.7,t-.26,METAL,'#6d7072');const n=MX(3,Math.round(w/.42));for(let j=0;j<2;j++)O.vitre(u+.05,w-.1,1705.76+j*.6,.5,9.375,.2+.5*rn());fin(()=>{for(let j=1;j<n;j++)O.b(u+w*j/n-.025,.05,9.37,9.4,1705.7,t-.26,METAL,'#7d8082')})}
  G.b(19.1,.8,9.3,9.5,1703.8,1706.5,BOIS,'#8f6f50');X.choc(G,[[-.6,0],[-.6,9.9],[20,9.9],[20,8.6],[22.9,8.6],[22.9,0]],1703.5,t);
  // corps bas de l'est, terrasse dessus
  D.b(-2.4,5.5,0,3.9,1704.4,1709.15,CREPI,bl);D.b(-2.6,5.9,0,4.1,1709.15,1709.4,CREPI,bl);{const F=fil([D.at(-2.5,0),D.at(-2.5,4),D.at(3.2,4)]);garde(F,0,F.L,1709.4,{c:'#8a6a60',l:METAL,li:[[.45,.025],[.88,.035]],h:.92,p:9,pot:1.9,des:0})}neige(D,-2.4,5.5,.1,3.9,1709.4);X.choc(D,[[-2.4,0],[-2.4,3.9],[3.1,3.9],[3.1,0]],1704,1709);
  {const N=repere(D.at(-2.4,0),D.at(-2.4,3.9)),o=outils(K,N);baie(o,1.1,1.5,1707,1.95,'#e8e4da',{n:2,sd:.25});o.volet(.35,.72,1707,1.95,.03,'#6b4434');o.volet(2.63,.72,1707,1.95,.03,'#6b4434');N.b(0,3.9,0,1.15,1706.7,1706.88,CIMENT,'#8f897e');pas(N,0,3.9,0,1.15,1706.88);N.b(3.6,.16,.95,1.11,sol(N,3.7,1)-.3,1706.7,BOIS,'#6b4a38');const F=fil([N.at(.05,1.1),N.at(3.85,1.1),N.at(3.85,.05)]);garde(F,0,F.L,1706.88,{c:'#3f3a36',l:METAL,p:.13,r:.16,li:[[.92,.035]],des:0});X.choc(N,[[0,1.15],[3.9,1.15],[3.9,0]],1704.5,1707.8)}},
 // 704 : balcon de planches au nord, marches, poteaux et pannes
 uh_704(){graine(704);const N=m(0),A=m(3),c='#5f3d28';balB(N,2.9,6.4,1,1676.4,c,{d:'#553624',p:.2,r:.84,pot:2.1});const q=volee(N,9.3,1,0,1,1676.4,.18,.26,'#9a9488');rampe(N,[9.3,1676.4],q,.94,.95,'#55524e');
  N.b(5.1,.14,0,.05,1675,toitY(N,5.17,.1)-.3,BOIS,'#6a4630');pannes(N,[.12,2.7,5.35,7.6,N.L-.12],.02,.58,'#6a4630',.16,.2);for(const u of[.05,4.9,A.L-.2])A.b(u,.16,0,.07,sol(A,u,.2)-.2,toitY(A,u,.1)-.3,BOIS,'#5a3a26')},
 // 724 : terrasse de bois gris sur soubassement de pierre, porte cintrée, bûches, poutre du pignon, clôture
 uh_724(){graine(724);const M=m(2),T_=1712.3,k=1.4,g='#968c80';M.b(-.9,11.8,0,k,mm(sol(M,-.5,k),sol(M,5,k+.5),sol(M,10.5,k))-.5,T_-.12,PIERRE,'#ab9e86');M.b(-.95,11.9,0,k+.06,T_-.12,T_,BOIS,'#877e73');pas(M,-.95,11.9,0,k,T_);neige(M,-.85,11.7,.1,k-.05,T_);
  const F=fil([M.at(-.88,.05),M.at(-.88,k),M.at(10.88,k),M.at(10.88,.05)]);garde(F,0,F.L,T_,{c:g,li:[[.3,.08],[.62,.08],[.93,.09]],pot:1.95,des:.15});X.choc(M,[[-.9,0],[-.9,k],[10.9,k],[10.9,0]],1709,T_+1);
  {const b=sol(M,6,k+.2)-.1;arche(M,5.02,2.06,b,1711.38,.56,k+.075,PIERRE,'#8b8272');arche(M,5.15,1.8,b,1711.38,.46,k+.09,BOIS,'#b5713f');fin(()=>{for(let i=1;i<9;i++)M.b(5.15+.2*i-.01,.02,k+.09,k+.1,b,1711.4,BOIS,'#5e3a22')})}
  M.b(3.3,7.4,0,.22,1715.12,1715.34,BOIS,'#8d8a83');pannes(M,[.15,3.2,6.15,9,M.L-.15],.02,.58,'#8a6238',.15,.2);
  {const y=sol(M,12,.4)-.1;M.b(11.05,1.8,.05,.55,y,y+1.35,BOIS,'#5c4632');fin(()=>{for(let j=0;j<8;j++)for(let i=0;i<10;i++){const u=11.14+i*.178+(j%2)*.08,h=y+.12+j*.158,r=.07+.018*rn(),p=t=>M.V(u+r*Math.cos(t),h+r*Math.sin(t),.56),c=va('#c8a578',.35),e=Math.PI/3;Q(p(0),p(e),p(2*e),p(3*e),BOIS,c);Q(p(0),p(3*e),p(4*e),p(5*e),BOIS,c)}});X.choc(M,[[11.05,.55],[12.85,.55]],y,y+1.3)}
  cloture([M.at(-1.5,4.3),M.at(5,4.3),M.at(12,4.3)],{hs:[.45,.85],c:'#7a6a58',p:2.3})},
 // 2661 : garages sous un parking ; bandeau blanc en surplomb arrondi au coin, garde-corps brun
 uh_2661(){graine(2661);const M=m(1),P=m(2),b=1678.42,c=M.at(0,0),d=[P.o[0]+M.o[0],P.o[1]+M.o[1]],l=Math.hypot(...d),W=fil([P.at(0,.9),P.at(P.L-.1,.92),[c[0]+d[0]/l*1.12,c[1]+d[1]/l*1.12],M.at(.1,.95),M.at(M.L,.95)]);planche(W,0,W.L,1677.12,b,-.97,0,CREPI,lin('#e6e3da'));garde(W,.1,W.L-.1,b,{c:'#6b3b2b',l:METAL,e:-.45,h:1,li:[[.42,.06],[.94,.06]],pot:2.4,des:.05})}
}};
