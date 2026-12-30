// Valberg, secteur Z : maison de bois neuve sous l'avenue (2733, photos 0a69f762 et bb9cd181) et parking-terrasse du 1289 (photos e94bb1d3 et 2f2de3ba).
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,roche}=outil;
export const R={};export const H=0;export const dessine=()=>{};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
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
return{
 // maison à bardage sombre : pignon est fermé par une claire-voie de bois, auvent bas côté rue
 vz_neuve(){graine(2733);const E=m(0),N=m(3),L=E.L,h='#b0713a',O=outils(K,E),t=u=>toitY(E,Math.max(.2,mm(L-.2,u)),-.1)-.32,a=L-8.6;
  for(let u=a;u<=L+.01;u+=1.7)E.b(mm(u,L-.16),.16,.12,.42,1678.2,t(u)-.02,2,O.va(h,.12));
  for(let y=1682.1;y<1687;y+=.31){let b0=a,b1=L;while(t(b1)<y+.2&&b1>a)b1-=.1;while(t(b0)<y+.2&&b0<L)b0+=.1;if(b1-b0>.4)E.b(b0,b1-b0,.42,.47,y,y+.15,2,O.va(h,.2))}
  E.b(a,8.6,.02,.10,1681.6,1682.0,2,O.va(h,.1));
  // auvent sur poteaux
  const y=1683.3,p=2.3,u0=2.2,u1=N.L+.4;Q(N.V(u0,y-.55,p),N.V(u1,y-.55,p),N.V(u1,y,.02),N.V(u0,y,.02),METAL,lin('#7a7068'));Q(N.V(u1,y-.7,p),N.V(u0,y-.7,p),N.V(u0,y-.15,.02),N.V(u1,y-.15,.02),BOIS,lin('#7a4e2c'));N.b(u0,u1-u0,p-.05,p+.02,y-.72,y-.52,2,'#6b4426');
  for(let u=u0+.15;u<u1;u+=(u1-u0-.4)/3)N.b(u,.16,p-.3,p-.14,K.hAt(...N.at(u,p-.2))-.4,y-.62,2,O.va('#8a562e',.12));neige(N,u0,u1-u0,.1,p-.1,y-.2)},
 // parking-terrasse au niveau de la rue : mur de soutènement et parapets blancs
 vz_parking(){graine(1289);const B='#dedbd2',z=1721.7,W=(P,g,h,e=.22)=>{for(let i=1;i<P.length;i++){const M=repere(P[i-1],P[i]);M.b(-e/2,M.L+e,-e/2,e/2,g,z+h,CREPI,B);M.b(-e/2-.03,M.L+e+.06,-e/2-.03,e/2+.03,z+h,z+h+.05,9,'#c9c5ba');X.choc(M,[[0,0],[M.L,0]],g,z+h);neige(M,0,M.L,-.1,.1,z+h+.05)}};
  W([[-1366.45,-1578.7],[-1365.25,-1592.1],[-1366.9,-1593],[-1369.9,-1594]],1714.6,.95);W([[-1369.9,-1594.4],[-1359.9,-1593.3]],1716,.95);
  W([[-1359.9,-1593.3],[-1359.2,-1590.6]],1720.5,.8);W([[-1366.3,-1586.3],[-1363.2,-1586.0]],1721,.9);}}};
