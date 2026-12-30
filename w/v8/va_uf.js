// Valberg, versant est, partie basse : 2061 (et la dalle 2668), 2064 (escalier de métal), 2015 (et la terrasse 2678), 1321 (résidence à auvent), 1156, 1271, 986 (et les garages 2669), 2205, 2200, 1301, 2027, 1199, 1313, 2660 (et le rocher voisin).
// D'après les photos de rue de 2026 et la photo aérienne (regard seulement) pour l'aspect, le laser pour les places et les altitudes.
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
 // antenne parabolique tournée vers le sud : centre c, rayon, bras de fixation
 const parab=(c,r,bras)=>fin(()=>{const n=[.184,.469,.864],h=Math.hypot(n[0],n[2]),e=[n[2]/h,0,-n[0]/h],f=[-n[1]*n[0]/h,h,-n[1]*n[2]/h],P=Array.from({length:8},(_,i)=>{const a=i*.7854+.39;return[0,1,2].map(j=>c[j]+(e[j]*Math.cos(a)+f[j]*Math.sin(a))*r)}),k=lin('#e9e9e6');for(const[a,b,d,g]of[[0,1,2,3],[0,3,4,7],[4,5,6,7]]){Q(P[a],P[b],P[d],P[g],METAL,k);Q(P[g],P[d],P[b],P[a],METAL,sc(k,.8))}tube([...bras,c],.022,'#8a8a88',0,5);tube([c,c.map((v,j)=>v+n[j]*r*.85)],.014,'#8a8a88',0,4)});
 // cadre de bois posé sur une porte-fenêtre
 const cadre=(M,u,w,y,h,c,n=2)=>{for(const[a,b,d,e]of[[u-.04,.1,y,y+h],[u+w-.06,.1,y,y+h],[u-.04,w+.08,y+h-.08,y+h+.03],[u,w,y,y+.12]])M.b(a,b,.02,.1,d,e,BOIS,c);for(let i=1;i<n;i++)M.b(u+w*i/n-.05,.1,.02,.095,y,y+h,BOIS,c)};
return{
 // 2061 : chalet au-dessus des garages ; volets clairs, linteaux de bois, garde-corps de la terrasse (dalle 2668)
 uf_2061(){graine(2061);const M=m(2),B=outils(K,M),L=M.L,v='#b08a5c',o='#9a5c34',b='#4e3a30';
  for(const u of[3.42,4.4])B.volet(u,.55,1667.52,1.04,.05,v,{});M.b(2.3,3.95,.02,.1,1667.4,1667.48,BOIS,'#6a4632');for(const[u,w]of[[1.38,1.64],[5.33,1.79]])M.b(u,w,.01,.09,1665.92,1666.14,BOIS,o);cadre(M,1.5,1.4,1663.87,2.04,'#7d4a2c',3);cadre(M,5.45,1.55,1663.87,2.04,'#7d4a2c',3);
  for(const u of[.14,L-.14])jambe(M,u,1.25,1.15,'#7a4a30',.14);
  const N=repere([-1248.77,-1250.91],[-1240.36,-1247.04]),y=1663.87,G={h:1.13,c:b,p:.15,r:.3,des:.28,li:[[1.05,.08],[.9,.05],[.12,.07]]},f=fil([N.at(.05,-.07),N.at(N.L-.05,-.07)]);garde(f,0,f.L,y,{...G,pot:2.2});
  for(const u of[.09,N.L-.09]){const g=fil(u<1?[N.at(u,-1.9),N.at(u,-.1)]:[N.at(u,-.1),N.at(u,-1.9)]);garde(g,0,g.L,y,{...G,pot:1.8})}X.choc(N,[[0,-1.9],[0,0],[N.L,0],[N.L,-1.9]],y-.2,y+1.1);
  for(const u of[.67,5.17])N.b(u,3.1,-.12,-.03,1662.97,1663.3,BOIS,'#4e362a');
  // parabole au coin droit, gros blocs au pied du talus
  parab(N.V(N.L+.34,1664.5,-.5),.39,[N.V(N.L-.05,1664.1,-.5),N.V(N.L+.3,1664.2,-.5)]);
  blocs([[-1239.75,-1248.1],[-1238.35,-1247.3]],.75)},
 // 2064 : volets de bois clair, balcon à barreaux sur toute la largeur, ferme décorative, lanternes ; escalier de métal vers la route
 uf_2064(){graine(2064);const M=m(2),L=M.L,O=outils(K,M),v='#a98c66',b='#4e3226',k=1.05,y=1667.75;
  // rez-de-chaussée avancé sous le balcon, dalle de bois, poteaux jusqu'au toit
  const g=mm(sol(M,.1,k),sol(M,L/2,k),sol(M,L-.1,k))-.4;M.b(0,L,-.05,k,g,1667.2,CREPI,'#e6dfd0');M.b(-.04,L+.08,-.02,k+.05,1667.2,y,BOIS,b);
  const F={at:(u,q=0)=>M.at(u,q+k),V:(u,h,q=0)=>M.V(u,h,q+k),D:M.D,o:M.o,L},B=outils(K,F);for(const[u,w]of[[1.8,1.0],[4.62,1.62]])baie(B,u,w,1665.24,1.96,'#d9cdb4',{n:2});for(const[u,w]of[[1.28,.48],[2.84,.48],[4.0,.58],[6.3,.7]])B.volet(u,w,1665.26,1.92,.05,v,{});
  fin(()=>{for(const u of[.76,7.72]){B.b(u-.02,.04,.02,.17,1667.05,1667.09,METAL,'#2a2624');B.b(u-.07,.14,.1,.24,1666.76,1667.03,METAL,'#38322c')}});
  for(const[u,w]of[[1.5,.5],[3.2,.6],[4.6,.58],[6.42,.6]])O.volet(u,w,y+.05,2.12,.05,v,{});
  const f=fil([M.at(.1,.02),M.at(.1,k-.06),M.at(L-.1,k-.06),M.at(L-.1,.02)]);garde(f,0,f.L,y,{h:1,c:b,p:.14,r:.42,pot:2.05,des:0});for(const u of[.1,L-.1])M.b(u-.09,.18,k-.15,k+.03,y,toitY(M,u,k)-.32,BOIS,b);
  neige(M,.2,L-.4,.15,k-.15,y);pas(M,0,L,0,k,y);X.choc(M,[[0,0],[0,k],[L,k],[L,0]],y-.2,y+1);
  {const q=k+.42,T=u=>toitY(M,u,q)-.42,c=L/2;for(const s of[-1,1]){poutre(M.V(c+s*(c-.05),T(c+s*(c-.05)),q),M.V(c,T(c),q),.12,.16,b);const u=c+s*c*.52;poutre(M.V(u,T(u)-1.0,.03),M.V(u,T(u)-.1,1.1),.12,.13,b)}}
  // escalier de métal à claire-voie, du bord de la route à l'angle de la maison ; main courante côté ouest
  const N=repere([-1238.9,-1243.95],[-1231.05,-1254.75]),y0=1660,n=28,h=(1665.12-y0)/n,p=N.L/n,c='#4b4745',r='#3c3836',Y=u=>y0+h*u/p;for(let i=0;i<n;i++){const y=y0+h*(i+1),e=i<14?.75:.55;N.b(p*i,p*.86,-.55,e,y-.045,y,METAL,va('#5b5652',.14));pas(N,p*i,p,-.55,e,y)}
  for(const[a,z,s]of[[0,p*14,-.57],[0,p*14,.77],[p*14,N.L,-.57],[p*14,N.L,.57]])poutre(N.V(a,Y(a)+.05,s),N.V(z,Y(z)+.05,s),.05,.2,c,METAL);
  tube([N.V(-.1,Y(0)+1.05,-.6),N.V(N.L,Y(N.L)+1.05,-.6),N.V(N.L+.45,Y(N.L)+1.05,-.6)],.027,r,0,6);tube([N.V(0,Y(0)+.6,-.6),N.V(N.L,Y(N.L)+.6,-.6)],.017,r,0,5);for(let i=0;i<=7;i++){const u=N.L*i/7;tube([N.V(u,mm(Y(u)-.05,sol(N,u,-.6)-.2),-.6),N.V(u,Y(u)+1.05,-.6)],.026,r,0,6);if(i%2&&i<7)tube([N.V(u,mm(Y(u)-.1,sol(N,u,.6)-.2),.62),N.V(u,Y(u),.62)],.03,r,0,6)}X.choc(N,[[0,-.62],[N.L,-.62]],y0,Y(N.L)+1)},
 // 2015 : chalet de rondins ; vitrages en biais, sous-face claire, arrêts de neige ; palissade de planches autour de la terrasse (2678)
 uf_2015(){graine(2015);const M=m(2),L=M.L,b='#6a4030',s=mm(sol(M,.1,.2),sol(M,L-.1,.2));
  fin(()=>{for(const u of[-.02,L+.02]){const t=toitY(M,u,.1)-.42;for(let y=s;y<t;y+=.24)tube([M.V(u,y,-.02),M.V(u,y,.26)],.105,va('#7c4e30',.25),0,7)}});
  for(const[a,c]of[[-.4,L/2],[L/2,L+.4]]){const y=(u,k)=>toitY(M,u,k)-.235;Q(M.V(a,y(a+.02,.02),.02),M.V(c,y(c,.02),.02),M.V(c,y(c,.8),.8),M.V(a,y(a+.02,.8),.8),BOIS,lin('#a0622f'))}
  for(const u of[.16,L-.16])jambe(M,u,.72,.85,b,.13);M.b(1.4,5.6,.02,.09,1665.3,1665.4,BOIS,'#5a3826');
  {const W=m(3);fin(()=>{for(const k of[.25,-.35,-.95])for(let u=.3+(k<0&&k>-.5?.28:0);u<W.L-.1;u+=.56){const y=toitY(W,u,k);W.b(u,.17,k-.03,k+.03,y-.02,y+.08,METAL,'#4c4846')}})}
  {const W=m(1);W.b(.55,2.5,.02,.09,mm(sol(W,.6,.2),sol(W,3,.2))-.2,1662.7,BOIS,'#b98750');W.b(.3,2.95,.02,.32,1662.7,1662.95,BOIS,'#a5602c');parab(W.V(.05,1663.35,.42),.36,[W.V(.1,1663,.05),W.V(.05,1663.05,.38)])}
  // palissade de planches horizontales sur le muret de la terrasse (contour lu sur la photo aérienne)
  const p=[[-1222.95,-1241.7],[-1225.0,-1236.55],[-1219.52,-1233.2],[-1216.7,-1236.8],[-1216.05,-1239.1]],F=fil(p),y=1662.35;for(let i=0;i<5;i++)planche(F,0,F.L,y+.02+i*.205,y+.21+i*.205,0,.035,BOIS,va('#4f463e',.35),1);planche(F,0,F.L,y+1.045,y+1.08,-.07,.07,BOIS,lin('#8d8478'));for(let i=0;i<=8;i++)poteauF(F,.06+(F.L-.12)*i/8,y-.05,y+1.05,.09,-.09,0,BOIS,lin('#4a4038'));neigeW(F,()=>y+1.08,-.06,.06);for(let i=1;i<p.length;i++)X.choc(W0,[p[i-1],p[i]],y-.2,y+1.05)},
 // 1321 : résidence ; auvent sur poteaux de bois (photo aérienne et photos de rue), balcons, chalet du dernier niveau en retrait (s le long de la façade depuis l'angle ouest, k vers la rue)
 uf_1321(){graine(1321);const N=repere([-1209.84,-1237.71],[-1185.43,-1220.24]),V=N.V,po='#5d4a40',la='#4c3b32',or='#8c5e3e',cr='#d9cfbe',E=[1660.95,1663.7,1666.45,1669.2];
  for(const[s,y]of[[.32,1670.35],[4.8,1671.5],[10.1,1671.5],[15.6,1671.5],[21.1,1671.5],[23.36,1671.5]])N.b(s-.19,.38,-.2,.18,mm(sol(N,s,0),sol(N,s,.3))-.3,y,BOIS,va(po,.08));
  const box=(a,b,y)=>{N.b(a,b-a,-1.98,.02,y-.24,y,CREPI,cr);N.b(a-.05,b-a+.05,.02,.08,y-.5,y+.06,BOIS,va(or,.12));for(const u of[a-.06,b])N.b(u,.06,-1.96,.08,y-.5,y+.06,BOIS,va(or,.12));const F=fil([N.at(a+.02,-1.92),N.at(a+.02,.05),N.at(b-.02,.05),N.at(b-.02,-1.92)]);garde(F,0,F.L,y,{h:1.08,c:la,p:.24,r:.88,pot:1.75,des:0,li:[[1,.09],[.52,.05]]});pas(N,a,b-a,-1.98,0,y)};
  box(.3,23.35,E[3]);
  for(const y of E.slice(0,3))for(const[a,b]of[[1.4,4.62],[6.5,9.92],[11.8,15.42],[17.3,20.92]])box(a,b,y);
  for(const[a,w]of[[4.62,5.6],[15.5,8.05]]){N.b(a,w,-.12,.12,1671.28,1671.55,BOIS,po);tube([V(a-.5*(a<9),1671.7,.47),V(a+w+.15,1671.7,.47)],.07,'#8f8a84',1,6)}
  for(const s of[5.1,23.62])tube([V(s,1671.6,.4),V(s,1671.25,.26),V(s,sol(N,s,.26)-.1,.26)],.05,'#e4e2dc',0,7);
  {const k=.16,y=1671.45,f=13.1;poutre(V(10.2,y,k),V(16,y,k),.2,.27,po);poutre(V(f,y,k),V(f,1673.05,k),.18,.2,po);for(const s of[-1,1]){poutre(V(f+s*2.55,1671.62,k),V(f,1673.12,k),.16,.2,po);poutre(V(f,1671.72,k),V(f+s*1.15,1672.35,k),.14,.15,po);poutre(V(f+s*2.45,1670.7,k-.05),V(f+s*1.75,1671.4,k-.05),.14,.15,po)}}
  // toiture débordante du chalet haut
  const Y=s=>1677.6-.4*Math.abs(s-6.2),T=(a,b,k0,k1,av)=>{const t='#857d76',u='#8a5a38',r='#5a4636',e=.26;Q(V(a,Y(a)+.02,k1),V(b,Y(b)+.02,k1),V(b,Y(b)+.02,k0),V(a,Y(a)+.02,k0),METAL,lin(t));Q(V(a,Y(a)-e,k0),V(b,Y(b)-e,k0),V(b,Y(b)-e,k1),V(a,Y(a)-e,k1),BOIS,lin(u));Q(V(a,Y(a)-e,k1),V(b,Y(b)-e,k1),V(b,Y(b)+.02,k1),V(a,Y(a)+.02,k1),BOIS,lin(r));if(av){Q(V(a,Y(a)-e,k0),V(a,Y(a)-e,k1),V(a,Y(a)+.02,k1),V(a,Y(a)+.02,k0),BOIS,lin(r));Q(V(b,Y(b)-e,k0),V(a,Y(a)-e,k0),V(a,Y(a)+.02,k0),V(b,Y(b)+.02,k0),BOIS,lin(r))}};
  T(-2.05,0,-17.6,-8.5,1);T(0,6.2,-10,-8.5);T(6.2,12.1,-10,-8.5);
  {const A=repere(N.at(0,-10),N.at(12,-10)),O=outils(K,A);baie(O,1.1,.95,1671.85,2.1,'#e4e2dc');baie(O,3.7,2.1,1672.9,2.1,'#3a302a',{n:2});baie(O,7.6,1.8,1671.85,2.1,'#e4e2dc',{n:2});for(const s of[.05,6.1,11.85])A.b(s-.08,.18,.01,.12,1671.75,Y(s)-.26,BOIS,'#6a4630')}
  const F=fil([N.at(.06,-10),N.at(.06,-2.32),N.at(4.05,-2.32)]);garde(F,0,F.L,1672.05,{h:.95,c:'#5f4536',p:.15,r:.55,pot:1.9});{const M=m(7);M.b(0,M.L,-.12,.04,1671.2,1672.05,CREPI,'#aaa194');balB(M,.9,6.4,.9,1672.1,'#4c392e',{p:.13,r:.8})}N.b(0,4.1,-2.42,-2.26,1671.2,1672.05,CREPI,'#aaa194')},
 // 1156 : fenêtres en équerre à panneaux bruns, bandeaux orangés et garde-corps sombres des loges, rive blanche haute
 uf_1156(){graine(1156);const M=m(2),B=outils(K,M),L=M.L,o='#a8642e',d='#2f2b2a',p='#5f3d28';
  // baies en équerre, volets roulants bruns baissés
  const rou=(u,w,y,h)=>{M.b(u-.04,w+.08,0,.03,y-.03,y+h+.04,METAL,'#3a2c24');const n=Math.round(h/.11);for(let i=0;i<n;i++)M.b(u,w,.03,.05,y+h*i/n+.012,y+h*(i+1)/n,BOIS,va(p,.14))};for(const y of[1706.95,1704.1])for(const u of[4.55,7.75]){rou(u,2.25,y+.8,1.25);rou(u,.68,y,.8);M.b(u-.05,.78,.01,.09,y-.09,y-.02,CIMENT,'#cfcac0')}
  for(const[u,w,y,h,a,b]of[[.25,2.85,1706.8,3.95,-.05,.3],[10.72,2.65,1706.6,4.1,-.2,.4],[.25,2.85,1704,2.4,-.05,.3],[10.72,2.65,1703.9,2.4,-.2,.4]]){const t=mm(y+h,toitY(M,u+w/2,-.7)-.3),q='#2c2421';for(const v of[u+.005,u+w-.035])M.b(v,.03,-1.46,-.04,y,t,BOIS,q);M.b(u,w,-1.46,-.04,t-.05,t-.01,BOIS,q);
   M.b(u-.05,w+.1,-.05,.06,y+a,y+b,BOIS,va(o,.08));fin(()=>{for(let h=b+.1;h<1.3;h+=.16)M.b(u-.02,w+.04,-.02,.02,y+h,y+h+.045,METAL,d);for(let i=0;i<4;i++)M.b(u-.02+(w-.01)*i/3,.05,-.02,.03,y+b,y+1.33,METAL,d)});M.b(u-.05,w+.1,-.03,.05,y+1.3,y+1.36,METAL,d)}
  {const t=u=>toitY(M,mm(L+.05,MX(-.3,u)),.9),a=-.35,b=L+.08,q=(u0,u1,y0,y1,k,l,c)=>Q(M.V(u0,t(u0)+y0,k),M.V(u1,t(u1)+y0,k),M.V(u1,t(u1)+y1,k),M.V(u0,t(u0)+y1,k),l,lin(c));q(a,b,-.5,.03,1.03,CREPI,'#e6e4df');q(a,b,.03,.1,1.05,METAL,'#4a3a30');Q(M.V(a,t(a)-.5,.02),M.V(b,t(b)-.5,.02),M.V(b,t(b)-.5,1.03),M.V(a,t(a)-.5,1.03),BOIS,lin('#3a2a22'))}},
 // 1271 : garde-corps vitrés, cadre blanc saillant
 uf_1271(){graine(1271);const M=m(3),g='#5d7580',n='#2f3338',G=(u,w,y,h,c)=>{fin(()=>{const N=MX(1,Math.round(w/1.2));for(let i=0;i<N;i++)M.b(u+w*i/N+.03,w/N-.06,.0,.025,y+.08,y+h-.03,METAL,va(c,.1));for(let i=0;i<=N;i++)M.b(u+(w-.05)*i/N,.05,-.03,.03,y-.02,y+h,METAL,'#3a3a3c')});M.b(u-.02,w+.04,-.03,.05,y+h,y+h+.05,METAL,'#3a3a3c')};
  G(.1,3.3,1712.9,.72,g);G(.1,3.3,1710.1,.8,n);G(4.5,1.9,1713,.68,g);G(7.25,1.85,1713,.68,g);G(4.5,1.9,1710.2,.78,n);G(7.25,1.85,1710.2,.78,n);G(10.05,4,1713,.7,g);G(10.05,4,1710.1,.8,n);
  const a=3.72,b=9.98,y0=1712.42,y1=1715.62,t=.2,c='#eceae4';M.b(a,b-a,.02,.28,y0,y0+t,CREPI,c);M.b(a,b-a,.02,.28,y1-t,y1,CREPI,c);for(const u of[a,b-t])M.b(u,t,.02,.28,y0+t,y1-t,CREPI,c);neige(M,a,b-a,.02,.28,y1,.06)},
 // 986 : deux balcons à lisses, descente d'eau, lanterne ; garages (2669) : piles et garde-corps de la terrasse
 uf_986(){graine(986);const M=m(4),L=M.L,b='#4a2e22',li=[[.92,.09],[.7,.08],[.48,.08],[.26,.08],[.05,.08]];balB(M,.02,9.05,1.25,1652.5,b,{d:'#54382a',p:0,li});balB(M,2.6,4.4,1,1655,b,{d:'#54382a',p:0,li});
  tube([M.V(L-.1,toitY(M,L-.1,.6)-.25,.62),M.V(L-.1,toitY(M,L-.1,.1)-.75,.1),M.V(L-.1,sol(M,L-.1,.2),.1)],.045,'#d5d2cb',0,7);fin(()=>{M.b(7.05,.13,.05,.18,1654.75,1655.05,METAL,'#2c2826')});
  const N=repere([-1117.71,-1045.59],[-1110.63,-1039.36]),y=1649.9,l=N.L,p='#8a8276';for(const[u,w,h]of[[.02,.42,1],[3.14,.38,1],[6.14,.38,1],[l-.62,.6,1.25]]){N.b(u,w,-.42,-.0,sol(N,mm(l-.1,u+.2),.1)-.3,y+h,PIERRE,va(p,.1));N.b(u-.04,w+.08,-.46,.04,y+h,y+h+.07,CIMENT,'#b5ada0')}
  for(const[a,c]of[[.44,3.14],[3.52,6.14],[6.52,l-.62]]){const F=fil([N.at(a,-.2),N.at(c,-.2)]);garde(F,0,F.L,y,{h:1,c:'#5a4032',pot:1.4,des:0,li:[[.88,.1],[.52,.09],[.18,.09]]});N.b(a,c-a,-.3,.03,y-.24,y+.02,BOIS,'#54402f')}X.choc(N,[[0,-.2],[l,-.2]],y-.2,y+1.1)},
 // 2205 : volets clairs, balcon à barreaux sur la moitié droite, poutre
 uf_2205(){graine(2205);const M=m(4),B=outils(K,M),b='#6a4632';for(const u of[4.94,6.4])B.volet(u,.43,1674.16,2.12,.05,'#b09468',{});balB(M,5.3,mm(4.9,M.L-5.25),1.1,1674,b,{p:.14});M.b(5.4,mm(4.7,M.L-5.4),.02,.2,1673.42,1673.72,BOIS,'#96582f');for(const u of[5.75,M.L-.4])poutre(M.V(u,1672.9,.03),M.V(u,1673.75,.9),.13,.14,b)},
 // 2200 : volets bruns, petit garde-corps
 uf_2200(){graine(2200);const M=m(2),B=outils(K,M),v='#54342a',L=M.L;for(const u of[.72,2.22])B.volet(u,.46,1670.95,1.45,.05,v,{});for(const[u,w]of[[5.1,.48],[6.62,mm(.46,L-6.64)]])if(w>.2)B.volet(u,w,1670.4,1.9,.05,v,{});
  const F=fil([M.at(1,.04),M.at(1,.42),M.at(3,.42),M.at(3,.04)]);M.b(.98,2.04,.02,.45,1670.82,1670.92,BOIS,'#6a4a38');garde(F,0,F.L,1670.92,{h:.93,c:'#6a4a38',p:.14,r:.5,pot:2,des:0})},
 // 1301 : porte à deux vantaux, coffret, conduit
 uf_1301(){graine(1301);const M=m(0),B=outils(K,M);porte(B,.95,1.5,1683.08,1.95,'#8a5a38',2);M.b(.85,1.7,.01,.1,1685.05,1685.2,BOIS,'#4a3226');M.b(.8,1.8,.02,.6,1682.8,1683.06,CIMENT,'#a39c90');M.b(7,.46,.02,.16,1683.7,1684.35,METAL,'#9a9c9a')},
 // 2027 : balcon à barreaux du pignon
 uf_2027(){graine(2027);const M=m(2),L=M.L;balB(M,.25,L-.5,1.1,1685.3,'#5a3222',{d:'#6a4030',p:.14});for(const u of[.6,L-.6])poutre(M.V(u,1684.2,.03),M.V(u,1685,.9),.13,.14,'#5a3222')},
 // 1199 : volets ouverts d'équerre, lisse sur le mur et main courante le long du passage, poteau d'angle
 uf_1199(){graine(1199);const M=m(0),L=M.L,b='#5a3a28',v='#3a2c24';for(const u of[3.17,4.33])M.b(u,.04,.02,.56,1656.22,1657.06,BOIS,v);poutre(M.V(1.95,1655.3,.07),M.V(mm(L-.1,7.1),1653.3,.07),.06,.13,b);
  const u0=mm(L-.2,7.45),u1=3.1,n=15,y0=mm(sol(M,u0,.5),sol(M,u0,1.1)),h=(1653.5-y0)/n,p=(u0-u1)/n;for(let i=0;i<n;i++){const u=u0-p*(i+1),y=y0+h*(i+1);M.b(u,p+.01,.01,1.05,y0-.3,y,CIMENT,va('#97928a',.1));pas(M,u,p,0,1.05,y);neige(M,u,p,.02,1.0,y,.05)}
  const Y=u=>y0+h+(u0-u)/p*h;for(const u of[u0-.1,5.9,4.5,u1+.12])M.b(u-.05,.1,.92,1.02,Y(u)-.25,Y(u)+.86,BOIS,va(b,.15));for(const q of[.8,.42])poutre(M.V(u0,Y(u0)+q,.97),M.V(u1,Y(u1)+q,.97),.06,q>.6?.11:.08,b);X.choc(M,[[u0,1],[u1,1]],y0-.2,1654.3);M.b(L-.1,.16,.02,.18,sol(M,L-.1,.1)-.2,toitY(M,L-.1,.1)-.3,BOIS,b)},
 // 1313 : loges à lattes de bois, sur le petit toit bas
 uf_1313(){graine(1313);const P='#ece5d6',V='#9a6d3f',V2='#7b5d43',A='#8c8f90';
  // loggias tournées vers la route (photo 971bc4) : balcons au premier et au dernier étage, dalle de toit, joue à droite, porche d'entrée
  {const M=m(4),L=M.L,{b}=outils(K,M),k=2.4,g=sol(M,3,3);for(const y of[1686,1691.3]){balB(M,.5,L-.7,k,y,'#8a6748',{p:.13,r:.7,pot:1.6,des:0});b(0,L,0,k+.04,y-.3,y-.01,CIMENT,P)}
   b(-.02,L+.04,0,k+.12,1693.5,1693.8,CIMENT,P);b(L-.2,.2,.02,k,1685.7,1693.5,CIMENT,P);for(const u of[2.9,4.5])b(u,.28,k-.28,k,g-.3,1685.7,CIMENT,P);b(2.9,1.88,k-.26,k-.02,1685.25,1685.7,CIMENT,P)}
  // aile de bois : boîte en surplomb au dernier étage, volets à lames sous leur rail, garde-corps d'acier autour de la terrasse
  {const M=m(6),L=M.L,O=outils(K,M),{b}=O,y0=1690.6,y1=1694.3,D=1.2;b(-.02,L+.04,0,D,y0,y1,BOIS,V);
   fin(()=>{const n=Math.round(L/.15);for(let i=0;i<n;i++)b(L*i/n+.006,L/n-.012,D,D+.012,y0,y1,BOIS,va(V,.28));for(let i=0;i<8;i++)b(L+.02,.012,D*i/8+.006,D/8-.012+D*i/8+.006,y0,y1,BOIS,va(V2,.25))});
   for(const[y,k]of[[1686,.01],[1688.65,.01],[1691.35,D+.012]]){O.lames(.2,.95,y+.05,2,k,'#80603e');b(.1,2.1,k,k+.06,y+2.1,y+2.2,METAL,A)}
   // pied de l'aile : muret de gravillons, passage couvert sombre au-dessus
   {const g=sol(M,L/2,.6)-.4;b(-.05,L+.05,0,.02,g,1684.95,CIMENT,'#3b3834');b(-.05,L+.05,.02,.26,g,1683.9,CIMENT,'#aaa396');b(L*.45,.2,.02,.2,1683.9,1684.95,BOIS,V2)}
   const Z=m(5);{const{b}=outils(K,Z);b(0,2.53,0,.03,1684.95,y1,BOIS,V2);fin(()=>{for(let i=0;i<17;i++)b(2.53*i/17+.006,.137,.03,.042,1684.97,y1,BOIS,va(V2,.28))})}
   const F=fil([M.at(0,D-.06),M.at(L-.04,D-.06),Z.at(Z.L-.1,-.06)]);garde(F,0,F.L,y1,{h:.95,c:A,l:METAL,li:[[.9,.05],[.66,.05],[.42,.05],[.18,.05]],pot:1.4,des:0})}
  // local technique bas à toit plat : béton à gravillons strié, portes et grilles gris bleu
  {const a=[-1312.92,-1376.65],q=[-1310.85,-1375.25],c=[-1308.02,-1379.44],S='#aaa396',Y=1685,F=repere(a,q),G=repere(q,c),f=outils(K,F),h=outils(K,G),g=Math.min(sol(F,1,.6),sol(G,2,.6))-.4;
   f.b(0,F.L,-5,0,g,Y,CIMENT,S);f.b(-.03,F.L+.06,-5.03,.03,Y,Y+.07,CIMENT,'#a19b8f');neige(F,.1,F.L-.2,-4.9,-.1,Y+.07,.14);
   fin(()=>{for(const[W,O]of[[F,f],[G,h]])for(let u=.05;u<W.L-.06;u+=.13)O.b(u,.045,0,.018,g+.3,Y-.02,CIMENT,va(S,.22))});
   const y=1682.1;for(const u of[.3,1.32])f.b(u,1,0,.045,y,1684.2,METAL,'#3f4653');f.b(.62,1.25,0,.03,1684.28,1684.8,METAL,'#7d8080');f.lames(.66,1.17,1684.3,.48,.03,'#85898a');f.b(.72,.2,.045,.05,1683.3,1683.58,METAL,'#dcdcd6');
   for(const[u,w,y0]of[[.39,1.28,1683.45],[3.88,.87,1683.6]]){h.b(u,w,0,.03,y0,1684.2,METAL,'#5f6566');h.lames(u+.04,w-.08,y0+.03,1684.14-y0,.03,'#6f7576')}
   h.b(2.56,1.04,0,.045,y,1684.2,METAL,'#5d646b');h.b(2.95,.26,.045,.05,1683.15,1683.42,METAL,'#dcdcd6');X.choc(W0,[a,q,c],1681.5,Y)}},
 // 2660 : garde-corps à trois lisses de la terrasse du 1318 ; éperon rocheux au bord de la route
 uf_2660(){graine(2660);const p=[[-1199.3,-1378.6],[-1202.35,-1374.93],[-1196.93,-1370.48],[-1193.95,-1374.1]],F=fil(p),y=1707.9;garde(F,0,F.L,y,{h:.95,c:'#4b4d50',l:METAL,li:[[.9,.05],[.6,.035],[.3,.035]],pot:1.5,des:0});planche(F,0,F.L,y-.22,y+.03,-.16,.1,CIMENT,'#c9c5bc');for(let i=1;i<4;i++)X.choc(W0,[p[i-1],p[i]],y-.2,y+.95);
  /* éperon rocheux : sf_roche, dans va_sf.js */}
}};
