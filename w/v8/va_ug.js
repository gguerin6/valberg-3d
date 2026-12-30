// Valberg, quartiers nord-est, secteur uG : École départementale de neige et d'altitude (1303), ses annexes (1300, 1290), hameaux et maisons isolées le long de la route des Huerris.
// 1303 : plan et altitudes au laser, façades mesurées sur sept photos de rue de 2026 prises de 60 à 170 m (hauteurs à 30 cm près, largeurs à 50 cm près). Façades nord : jamais vues, laissées sobres.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = bord du toit pour l'école, mur ailleurs), y altitude.
import{outil}from'./immeuble.js';const{outils,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const PL=0,ST=1,HP=2,VP=3,ME=4,SN=5,PT=9,SOM=[.13,.125,.12];
export const R={ug_ecole:[0,0,186,254]};
export const H=256;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.fillStyle='#c8641c';g.fillRect(0,Y,186,254);g.fillStyle='#efe6da';g.textAlign='left';g.textBaseline='alphabetic';
 // panneau d'entrée, texte lu sur la photo de 2026
 g.font='700 19px Arial,sans-serif';['ÉCOLE','DÉPARTEMENTALE','DES NEIGES','ET D\'ALTITUDE'].forEach((t,i)=>g.fillText(t,14,Y+142+i*23,160));g.strokeStyle='#efe6da';g.lineWidth=3.5;for(let i=0;i<4;i++){g.beginPath();g.arc(44+14*Math.cos(i*Math.PI/2),Y+66+14*Math.sin(i*Math.PI/2),14,0,7);g.stroke()}g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}},
  entre=(M,p,q)=>{const a=M.at(...p),b=M.at(...q),L=Math.hypot(b[0]-a[0],b[1]-a[1]),F=repere(a,[(b[0]-a[0])/L,(b[1]-a[1])/L]);F.L=L;return F};
 const toitY=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,H(c));
 // triangle ou quadrilatère tourné vers le haut (s = 1) ou le bas (s = -1)
 const plan=(a,b,c,d,s,l,col,ch)=>{const n=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),p=n*s>0?[a,b,c,d]:c===d?[a,c,b,b]:[a,d,c,b];if(ch)quad(...p,l,typeof col==='string'?H(col):col);else Q(...p,l,typeof col==='string'?lin(col):col)};
 // baie : tableau sombre, verre, menuiserie de face ; n vantaux, m = hauteur de la traverse
 const baie=(F,O,u,w,y,h,o={})=>{const c=lin(o.c??'#33271f'),t=o.t??.07,V=F.V,k=.055,b=(u0,w0,y0,h0)=>Q(V(u0,y0,k),V(u0+w0,y0,k),V(u0+w0,y0+h0,k),V(u0,y0+h0,k),BOIS,c);
  Q(V(u,y,.025),V(u+w,y,.025),V(u+w,y+h,.025),V(u,y+h,.025),CIMENT,sc(c,.6));O.vitre(u+t,w-2*t,y+t,h-2*t,.034,o.sd??.12+.8*rn());b(u,w,y,t);b(u,w,y+h-t,t);b(u,t,y+t,h-2*t);b(u+w-t,t,y+t,h-2*t);
  for(let i=1;i<(o.n??1);i++)b(u+w*i/o.n-t/2,t,y+t,h-2*t);if(o.m)b(u+t,w-2*t,y+o.m-t*.4,t*.8);if(o.store)fin(()=>Q(V(u+t,y+h-t-o.store,.045),V(u+w-t,y+h-t-o.store,.045),V(u+w-t,y+h-t,.045),V(u+t,y+h-t,.045),CIMENT,lin('#d8d6d0')))};
 // balcon cintré à panneaux de lattes croisées
 const bombe=(F,O,u,w,y,p,c)=>{const n=4,P=[...Array(n+1)].map((_,i)=>{const a=Math.PI*(.12+.76*i/n);return[u+w/2-Math.cos(a)/Math.cos(Math.PI*.12)*w/2,.05+p*(Math.sin(a)-Math.sin(Math.PI*.12)*.55)]}),V=F.V,q=lin(c);
  P[0][1]=P[n][1]=.02;P.splice(1,0,[u,p*.42]);P.splice(n+1,0,[u+w,p*.42]);const N=P.length,C=[u+w/2,.02];
  for(let i=1;i<N;i++){const[a,ka]=P[i-1],[b,kb]=P[i];plan(V(a,y,ka),V(b,y,kb),V(C[0],y,C[1]),V(C[0],y,C[1]),1,BOIS,sc(q,1.1));plan(V(a,y-.3,ka),V(b,y-.3,kb),V(C[0],y-.3,C[1]),V(C[0],y-.3,C[1]),-1,BOIS,'#8a5f3e');Q(V(a,y-.3,ka),V(b,y-.3,kb),V(b,y+.06,kb),V(a,y+.06,ka),BOIS,q);
   Q(V(a,y+1.12,ka),V(b,y+1.12,kb),V(b,y+1.25,kb),V(a,y+1.25,ka),BOIS,q);const l=Math.hypot(b-a,kb-ka),m=Math.max(2,Math.round(l/.15)),f=(t,Y)=>V(a+(b-a)*t,Y,ka+(kb-ka)*t);for(let j=0;j<m;j++){const s=i%2?1:-1,g=(j+.15)/m,h=(j+.72)/m,e=s*.16/l;const cl=t=>Math.min(1,Math.max(0,t));Q(f(cl(g-e),y+.12),f(cl(h-e),y+.12),f(cl(h+e),y+1.1),f(cl(g+e),y+1.1),BOIS,sc(q,.85+.4*rn()))}}
  neige(F,u+.1,w-.2,.05,p*.6,y+.01,.05)};
 // lucarne à deux pans posée dans un grand toit : a, b pieds du fronton, f faîte devant, k faîte derrière
 const lucarne=(a,b,k,f,o)=>{const yk=K.yR(...k)+.12,ya=K.yR(...a),yb=K.yR(...b),d=Math.hypot(f[0]-k[0],f[1]-k[1]),e=[(f[0]-k[0])/d,(f[1]-k[1])/d],P=(p,y,g=0)=>[p[0]+e[0]*g,y,p[1]+e[1]*g],g=.28,T=H(o.toit),pr=(p,y)=>P(p,y-.03,g);
  for(const[p,y,s]of[[a,ya,0],[b,yb,1]]){const A=pr(p,y),F=P(f,yk,g),B=P(k,yk);plan(A,F,B,B,1,ME,T,1);plan(...[A,F,B,B].map(v=>[v[0],v[1]+.2,v[2]]),1,SN,SOM,1);const A2=[A[0],A[1]-.2,A[2]],F2=[F[0],F[1]-.22,F[2]];if(s)quad(F2,A2,A,F,ME,H(o.rive));else quad(A2,F2,F,A,ME,H(o.rive))}
  // fronton : bois sombre et baie en triangle tronqué
  const A=P(a,ya-.1),B=P(b,yb-.1),F=P(f,yk-.1);quad(B,A,F,F,VP,H(o.bois));const q=(s,t)=>{const x=A[0]+(B[0]-A[0])*s,z=A[2]+(B[2]-A[2])*s,y=A[1]+(B[1]-A[1])*s,h=F[1]-(A[1]+B[1])/2;return[x+e[0]*.03,y+h*t,z+e[1]*.03]};K.quad(q(.72,.14),q(.28,.14),q(.40,.62),q(.60,.62),8,[.16,.25,.4],[[0,0],[1,0],[1,1],[0,1]])};
  // barre carrée entre deux points
 const bras=(a,b,r,c)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d),h=[-d[2],0,d[0]],L=Math.hypot(...h)||1,n=h.map(t=>t/L*r),P=(p,s,t)=>[p[0]+n[0]*s,p[1]+t*r,p[2]+n[2]*s],C=lin(c);for(const[s,t,s2,t2]of[[-1,-1,-1,1],[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1]])Q(P(a,s,t),P(b,s,t),P(b,s2,t2),P(a,s2,t2),BOIS,C)};
 // plaque posée sur un pan de toit : centre, azimut de la pente vers le bas, largeur, longueur ; n x m modules (panneau solaire) ou fenêtre de toit
 const surToit=(x,z,a,w,l,o={})=>{a*=Math.PI/180;const d=[Math.sin(a),-Math.cos(a)],r=[-d[1],d[0]],P=(s,t,e)=>{const X=x+r[0]*s+d[0]*t,Z=z+r[1]*s+d[1]*t;return[X,K.yR(X,Z)+e,Z]},e=o.e??.1,F=(a,b,c,f,h,k)=>plan(P(a,c,h),P(b,c,h),P(b,f,h),P(a,f,h),1,ME,k,1);
  F(-w/2,w/2,-l/2,l/2,e,o.cadre??'#5a5f62');const n=o.n??1,m=o.m??1,g=n*m>1?.03:.07;for(let i=0;i<n;i++)for(let j=0;j<m;j++)F(-w/2+w*i/n+g,-w/2+w*(i+1)/n-g,-l/2+l*j/m+g,-l/2+l*(j+1)/m-g,e+.012,o.c??'#28323c');
  const c=[[-w/2,-l/2],[w/2,-l/2],[w/2,l/2],[-w/2,l/2]];for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];Q(P(...p,-.02),P(...q,-.02),P(...q,e),P(...p,e),METAL,lin(o.cadre??'#5a5f62'))}
  if(o.neige!==0)plan(P(-w/2,-l/2,e+.1),P(w/2,-l/2,e+.1),P(w/2,l/2,e+.1),P(-w/2,l/2,e+.1),1,SN,SOM,1)};
 // garde-corps : poteaux et lisses le long de u, à l'avancée k
 const lices=(M,u0,u1,k,y,h,c,o={})=>{const n=Math.max(1,Math.round((u1-u0)/(o.p??1.6)));for(let i=0;i<=n;i++)M.b(u0+(u1-u0)*i/n-.04,.08,k-.04,k+.04,y-.05,y+h,o.l??VP,c);for(const t of o.hs??[.35,.65,1])M.b(u0,u1-u0,k+.03,k+.07,y+h*t-.11,y+h*t,o.l??HP,c)};
 // parabole contre un mur
 const parabole=(M,u,y,r,c,k=.38)=>{const n=10,V=M.V,p=a=>V(u+r*.92*Math.cos(a),y+r*Math.sin(a),k+.12*Math.cos(a)),m=V(u,y,k-.12);for(let i=0;i<n;i++)Q(p(i/n*6.2832),p((i+1)/n*6.2832),m,m,METAL,lin(c));M.b(u-.03,.06,0,k-.1,y-.06,y,ME,'#7f8385')};
 // souche de cheminée : y du dessus
 const souche=(x,z,w,top,c,a=[1,0])=>{const G=repere([x,z],a),y=Math.min(K.yR(x-w/2,z-w/2),K.yR(x+w/2,z+w/2),K.yR(x-w/2,z+w/2),K.yR(x+w/2,z-w/2))-.2;G.b(-w/2,w,-w/2,w/2,y,top,PL,c);G.b(-w/2-.06,w+.12,-w/2-.06,w/2+.06,top,top+.07,PT,'#8f8a82');neige(G,-w/2,w,-w/2,w/2,top+.07,.1)};
 return{
 // ================================================ 1303 : école de neige ; deux façades en dents de scie sous un seul pan de toit
 ug_ecole(){graine(1303);
  const OC='#cf9a70',BO='#46322a',MB='#3b2a23',PI='#a29b90',G=[repere([-795.84,-1619.39],[.8179,-.5755]),repere([-828.75,-1666.35],[.5739,.8190])],LO=[56.84,57.34],kv=-3,YB=1650.2;
  for(const s of[0,1]){const M=G[s],U=d=>s?LO[1]-d:d,A=outils(K,M),
    // face entre deux points (d, k) : d depuis la pointe sud
    fr=(p,q)=>{const a=[U(p[0]),p[1]],b=[U(q[0]),q[1]],F=a[0]<b[0]?entre(M,a,b):entre(M,b,a);F.O=outils(K,F);F.t=(t,w)=>s?F.L-t-w:t;return F},
    haut=(F,u,e=.4)=>toitY(F,u,-.04)-e,
    mur=(F,y0,l,c,y1)=>{if(l===PL&&F.y2){mur({...F,y2:0},F.y2,VP,BO);y1=F.y2}const n=F.L>5?3:1;for(let i=0;i<n;i++){const a=F.L*i/n,b=F.L*(i+1)/n;quad(F.V(a,y0),F.V(b,y0),F.V(b,y1??haut(F,b)),F.V(a,y1??haut(F,a)),l,H(c))}},
    // dent : axe d0, demi-largeur a ; F regarde le sud, B lui tourne le dos
    dent=(d0,a,y0,l,c,y2)=>{const e=[d0,kv+a],F=fr([d0-a,kv],e),B=fr(e,[d0+a,kv]);F.y2=B.y2=y2;mur(F,y0,l,c);mur(B,y0,l,c);if(l!==PL){const p=M.V(U(d0-a),y0,kv),q=M.V(U(d0),y0,kv+a),r=M.V(U(d0+a),y0,kv);plan(p,q,r,r,-1,BOIS,'#5b4234')}else X.choc(M,[[U(d0-a),kv],[U(d0),kv+a],[U(d0+a),kv]],1640,1650);return[F,B]},
    B_=(F,t,w,y,h,o)=>baie(F,F.O,F.t(t,w),w,y,h,o),
    g=d=>sol(M,U(d),kv+.4)-.6;
   const grand={m:1.0};
   // tours ocre
   const T3=dent(10.1,2.05,s?1643.2:1643.4,PL,OC,1660.5),T2=dent(18.9,2.05,1643,PL,OC),T1=dent(28,2.05,1642.6,PL,OC),
    // travées de bois en encorbellement
    B2=dent(14.4,2.4,YB,VP,BO),B1=dent(23.4,2.4,YB,VP,BO),P5=dent(32.4,2.3,YB,VP,BO),P6=dent(36.8,2.3,YB,VP,BO);
   { // T3 : fenêtre en losange, parabole côté cour, balcon
    const F=T3[0],O=F.O;B_(F,.5,.95,1651.4,2.05,grand);B_(F,.5,.95,1654.1,2.05,grand);B_(F,1.75,.45,1657.7,1.05);B_(F,.05,1.9,1649.05,1,{n:2});B_(F,s?1.05:1.0,.95,1647.75,1.3,{m:.55});
    const c=F.t(1.05,0),y=1660.3,r=.86,V=F.V;Q(V(c,y-r,.03),V(c+r,y,.03),V(c,y+r,.03),V(c-r,y,.03),BOIS,lin('#33271f'));for(const[i,j]of[[-1,0],[0,0],[0,-1],[-1,-1]]){const e=.05,w=.40,x=c+(i-j)*r/2*.93,z=y+(i+j+1)*r/2*.93;K.quad(V(x+w-e,z,.045),V(x,z-w+e,.045),V(x-w+e,z,.045),V(x,z+w-e,.045),8,[.08,.15,.3],[[0,0],[.5,0],[.5,.5],[0,.5]])}
    B_(F,.35,.95,1656.35,2.05,grand);bombe(F,O,F.t(0,1.7),1.7,1656.25,.95,MB);
    if(!s){const n=10,q=a=>V(F.t(.32,0)+.36*Math.cos(a),1658.95+.34*Math.sin(a),.32);for(let i=0;i<n;i++)Q(q(i/n*6.2832),q((i+1)/n*6.2832),V(F.t(.32,0),1658.95,.2),V(F.t(.32,0),1658.95,.2),METAL,lin('#dcdcd8'));F.b(F.t(.3,.06),.06,0,.2,1658.6,1658.66,ME,'#8a8c8c')}
    // passage couvert à l'angle : baies sombres du rez-de-chaussée
    B_(F,.35,2.0,(s?1644.1:1643.9),2.3,{n:2,sd:.1})}
   {const F=T2[0],O=F.O;B_(F,.15,.95,1651.4,2.05,grand);B_(F,.15,.95,1654.1,2.05,grand);B_(F,1.05,.55,1660,1.1);B_(F,.05,1.95,1648,2.05,{m:1.25,n:s?1:1});B_(F,.3,.95,1656.35,2.05,grand);bombe(F,O,F.t(0,1.75),1.75,1656.25,.95,MB);B_(F,.1,1.95,(s?1644.9:1643.95),s?1.7:2.25,{n:2,sd:.1})}
   {const F=T1[0],O=F.O;B_(F,1.4,.95,1654.1,2.1,grand);B_(F,1.4,.95,1652.3,1.1);B_(F,1.2,.55,1657.6,1);if(!s){B_(F,.95,.9,1656.35,1,{});bombe(F,O,F.t(.8,1.35),1.35,1656.25,.8,MB)}else{B_(F,.3,2,1647.95,2.1,{m:1.25});B_(F,.35,1.9,1644.7,1.9,{n:2,sd:.1})}
    // meurtrière sur la face aveugle
    const B=T1[1];baie(B,B.O,B.t(1.5,.4),.4,1651.3,2.1)}
   {const F=B2[0],O=F.O;B_(F,1.6,1,1659.5,1.1);B_(F,s?1.6:2.1,.5,1660.55,1);B_(F,1.6,1,1654.1,2.05,grand);B_(F,1.6,1,1651.4,2.05,grand);B_(F,.35,.95,1656.35,2.05,grand);bombe(F,O,F.t(.05,1.8),1.8,1656.25,.9,MB)}
   {const F=B1[0];B_(F,.8,.95,1657.4,1);B_(F,.8,.95,1653.95,2.1,grand);B_(F,.8,.95,1652.1,1.05)}
   {const F=P5[0];B_(F,.35,.95,1654.6,1);B_(F,.35,.95,1651.3,2.05,grand)}
   {const F=P6[0];B_(F,s?2.0:1.6,.95,1654.5,1);B_(F,s?2.0:1.6,.95,1651.3,2.05,grand)}
   // mur bas en retrait : fenêtres en T sous les travées
   for(let d=7.95;d<38.9;d+=4.43){const F=fr([d,kv],[Math.min(38.95,d+4.43),kv]);mur(F,g(d+2),PL,OC)}
   const W=repere(M.at(0,kv),M.D),WO=outils(K,W),w=(d,l,y,h,o)=>baie(W,WO,U(d)-(s?l:0),l,y,h,o),T=(d,l,y=1649.1)=>{w(d,l,y,1,{n:2});w(d+l*.27,l*.46,y-1.1,1.12)};
   if(s){T(13.6,2);w(22.6,2.2,1649.15,.95,{n:3});w(22.5,1.25,1644.3,2.3,{sd:.08});w(24,1.25,1644.3,2.3,{sd:.08});w(13.8,2,1644.3,2.3,{n:2,sd:.08})}else{w(12.7,1.95,1648.05,1.9,{n:2,m:.95});w(12.8,1.6,1644.3,2.1,{n:2,sd:.08})}
   T(30.65,1.9);T(35.15,1.8);if(s){w(37.9,1.6,1642.9,2.7,{n:2,sd:.08});A.b(U(41.1),3.4,-1.05,-.85,1641,1644.95,CREPI,OC)}else{w(30.9,1.5,1644.15,2.1,{n:2,sd:.1});w(35.3,1.7,1644,2.25,{n:2,sd:.1})}
   // aile basse : bois, piles de pierre jusqu'au toit
   const E=s?55.56:55.06,kf=-.95,P7=fr([38.95,kv],[40.75,kv+1.8]);mur(P7,YB,VP,BO);B_(P7,.9,.95,1652.3,1);{const p=M.V(U(38.95),YB,kv),q=M.V(U(40.75),YB,kv+1.8),r=M.V(U(40.75),YB,kv);plan(p,q,r,r,-1,BOIS,'#5b4234')}
   for(const[a,b,k]of[[40.6,42.95,-.75],[50.6,53.6,-.8]]){const F=fr([a,k],[b,k]),y0=g((a+b)/2);mur(F,y0,ST,PI);for(const d of[a,b]){const S=fr([d,k],[d-(d===a?1e-3:-1e-3),kv]);mur(S,y0,ST,PI)}X.choc(M,[[U(a),kv],[U(a),k],[U(b),k],[U(b),kv]],1639,1650)}
   {const F=fr([42.95,kf],[50.6,kf]),yb=s?1643.6:1643.9;mur(F,yb,VP,BO);mur(F,yb-3.4,ST,'#8f887c',yb);for(const d of[42.95,46.1,49.55])for(const y of[1648,1644.5])w(d,.8,y,2);
     const f=(d,l,y,h,o)=>baie(F,F.O,s?F.L-(d-42.95)-l:d-42.95,l,y,h,o);for(const[d,l]of[[43,.82],[46.1,.82],[49.6,.82]])f(d,l,1648,2,grand);if(s){f(42.95,.85,1644.5,2,grand);f(45.4,1.9,1644.5,2,{n:2,m:1});f(49.6,.85,1644.5,2,grand);f(43,.8,1651.4,2,{m:1,sd:.5})}else{f(43.6,2.2,1644.4,2,{n:3,m:1});f(47.2,2.2,1644.4,2,{n:3,m:1})}
     const Z=fr([53.6,kf],[E,kf]);mur(Z,1644.4,VP,BO);mur(Z,1639.8,PL,OC,1644.4);const N=fr([E,kf],[s?51.06:50.56,-5.4]);mur(N,1644.4,VP,BO);mur(N,1639.8,PL,OC,1644.4);X.choc(M,[[U(42.95),kf],[U(50.6),kf]],1639,1650);X.choc(M,[[U(53.6),kf],[U(E),kf]],1639,1650)}
   // sous les travées P5 à P7 côté cour : devanture sombre jusqu'au sol
   if(!s){W.b(38.4,2.2,.0,.03,1643.2,YB,VP,H(BO));w(38.5,2,1648,1.9,{n:2,m:1});w(38.5,2,1644,2.6,{n:2,sd:.08})}
   // bouts de pannes clairs sous la rive
   for(const d of[5.7,10.1,14.4,18.9,23.4,28,32.4,36.8,41.8,46.5,52.1]){const u=U(d),y=toitY(M,u,-.6)-.38;A.b(u-.11,.22,-1.7,-.12,y-.34,y,BOIS,'#8f6a45')}
   // rive : planche plus haute que le toit ordinaire
   for(let i=0;i<8;i++){const a=LO[s]*i/8+(i?0:.05),b=LO[s]*(i+1)/8-(i<7?0:.05),y=u=>toitY(M,u,-.05);quad(M.V(a,y(a)-.55,.03),M.V(b,y(b)-.55,.03),M.V(b,y(b)+.02,.03),M.V(a,y(a)+.02,.03),VP,H('#7c7066'))}
   if(!s){ // avancée basse devant B1 : bois, deux baies, petit toit clair
    const F=fr([18.95,-.95],[27.95,-.95]);F.b(0,F.L,-.12,0,1646.55,1650.75,VP,H(BO));F.b(0,F.L,-.2,-.02,1642.8,1646.6,PL,H(OC));const V=F.V,L=F.L;quad(V(-.1,1650.72,.4),V(L+.1,1650.72,.4),V(L+.1,1651.5,-2.1),V(-.1,1651.5,-2.1),ME,H('#c6c1ba'));quad(V(-.1,1650.92,.4),V(L+.1,1650.92,.4),V(L+.1,1651.7,-2.1),V(-.1,1651.7,-2.1),SN,SOM);quad(V(-.1,1650.52,.4),V(L+.1,1650.52,.4),V(L+.1,1650.72,.4),V(-.1,1650.72,.4),ME,H('#8d8a84'));
    baie(F,F.O,2,1.95,1647.9,1.95,{n:1,m:.95});baie(F,F.O,4.5,1.95,1647.9,1.95,{n:1,m:.95});X.choc(M,[[18.95,-.95],[27.95,-.95]],1641,1651)}
   else{ // terrasse : muret clair et parasols blancs
    const a=U(47.3)+20.0,b=U(10);const q=[];for(let i=0;i<=8;i++){const u=30.4+(47.3-30.4)*i/8;q.push([u,5.4])}for(let i=0;i<8;i++){const u=q[i][0],y=Math.max(sol(M,u+1,4.6),1643.7)+.38;M.b(u,q[i+1][0]-u+.005,5.2,5.45,Math.min(sol(M,u+1,5.8),y-.4)-.4,y,PL,H('#c9c4ba'))}X.choc(M,[[30.4,5.3],[47.3,5.3]],1642,1644.4);
    for(const u of[33.1,35.6,38.4,40.9,43.7,46.0]){const p=M.at(u,2.6),t=K.hAt(...p);X.para?.push([p[0],p[1],t,t+2.5,1.35,'#ece9e2',.55])}}}
  // --- pointe sud : travée de bois à trois faces, balcon en étrave, rez-de-chaussée évidé
  {const c=Math.SQRT1_2,ap=[-795.84,-1619.39],ob=[(.5755-.8190)*c,(.8179+.5739)*c],n=Math.hypot(...ob),b_=[ob[0]/n,ob[1]/n],e_=[b_[1],-b_[0]],S=repere([ap[0]-e_[0]*3.6,ap[1]-e_[1]*3.6],e_),O=outils(K,S),V=S.V,E0=3.6,kf=-4.3,hy=(u,k)=>K.yR(...S.at(u,k))-.42;
   quad(V(0,YB,kf),V(7.2,YB,kf),V(7.2,hy(7.2,kf),kf),V(0,hy(0,kf),kf),VP,H(BO));for(const x of[0,7.2]){const F=x?entre(S,[7.2,kf],[7.15,-7.9]):entre(S,[.05,-7.9],[0,kf]);quad(F.V(0,YB),F.V(F.L,YB),F.V(F.L,K.yR(...F.at(F.L,-.04))-.42),F.V(0,K.yR(...F.at(0,-.04))-.42),VP,H(BO))}
   plan(V(0,YB,kf),V(7.2,YB,kf),V(7.2,YB,-7.9),V(0,YB,-7.9),-1,BOIS,'#5b4234');
   const F=repere(S.at(0,kf),S.D),FO=outils(K,F),f=(e,l,y,h,o)=>{baie(F,FO,E0+e,l,y,h,o);baie(F,FO,E0-e-l,l,y,h,o)};f(.26,.88,1651.4,2.05,{m:1});f(.26,.88,1654.1,2.05,{m:1});f(1.24,.88,1656.7,1.95,{m:1});f(.5,1.95,1658.85,2.3,{n:2});f(.9,.88,1662,1.85,{m:1});
   // étage bas ocre, en étrave
   const p=[[.3,-5.5],[3.6,-4.7],[6.9,-5.5]];for(let i=0;i<2;i++){const G=entre(S,p[i],p[i+1]),GO=outils(K,G);quad(G.V(0,1646.3),G.V(G.L,1646.3),G.V(G.L,YB),G.V(0,YB),PL,H(OC));const a=(t,l)=>i?t:G.L-t-l;baie(G,GO,a(.24,1.42),1.42,1649.05,1.05,{n:2});baie(G,GO,a(.24,.72),.72,1648,1.08)}
   for(const[a,b]of[[[.3,-7.9],[.3,-5.5]],[[6.9,-5.5],[6.9,-7.9]]]){const G=entre(S,a,b);quad(G.V(0,1646.3),G.V(G.L,1646.3),G.V(G.L,YB),G.V(0,YB),PL,H(OC))}
   plan(V(.3,1646.3,-5.5),V(3.6,1646.3,-4.7),V(6.9,1646.3,-5.5),V(6.9,1646.3,-5.5),-1,CIMENT,'#b98f6c');plan(V(.3,1646.3,-5.5),V(6.9,1646.3,-5.5),V(6.9,1646.3,-7.9),V(.3,1646.3,-7.9),-1,CIMENT,'#b98f6c');
   // sous l'étrave : fond sombre, pile, mur courbe à lames blanches
   const gy=K.hAt(...S.at(3.6,-5.5));{const G=repere(S.at(0,-7.6),S.D),GO=outils(K,G);G.b(.3,6.6,-.1,0,gy-.5,1646.35,PL,H('#8a7463'));baie(G,GO,.6,2.1,gy+.05,2.3,{n:2,sd:.08});baie(G,GO,5.1,1.6,gy+.05,2.3,{n:2,sd:.08})}
   S.b(1.85,.4,-6.2,-5.7,gy-.4,1646.35,PL,H(OC));for(let i=0;i<9;i++){const a=(i-4)/4*.62,x=4+Math.sin(a)*2.55,k=-7.6+Math.cos(a)*2.1;S.b(x-.11,.22,k-.12,k+.1,gy-.3,1646.32,PL,H('#dfdcd4'))}{const r=[];for(let i=0;i<=8;i++){const a=(i-4)/4*.62;r.push([4+Math.sin(a)*2.55,-7.7+Math.cos(a)*2.1])}for(let i=1;i<r.length;i++)Q(V(r[i-1][0],gy-.3,r[i-1][1]),V(r[i][0],gy-.3,r[i][1]),V(r[i][0],1646.3,r[i][1]),V(r[i-1][0],1646.3,r[i-1][1]),CIMENT,lin('#3a3330'));X.choc(S,r,gy-.5,1646)}
   X.choc(S,[[.3,-7.5],[6.9,-7.5]],gy-.5,1647);
   // balcon de planches en étrave, tenu par deux bras sous la pointe du toit
   const y0=1658.65,q=[[0,kf],[3.6,-1.35],[7.2,kf]];plan(V(...[0,y0,kf]),V(3.6,y0,-1.35),V(7.2,y0,kf),V(7.2,y0,kf),1,BOIS,'#5a4234');plan(V(0,y0-.2,kf),V(3.6,y0-.2,-1.35),V(7.2,y0-.2,kf),V(7.2,y0-.2,kf),-1,BOIS,'#7a5a42');for(let i=0;i<2;i++){const G=entre(S,q[i],q[i+1]),n=9;G.b(0,G.L,-.07,0,y0-.2,y0+1.55,VP,H(MB));G.b(-.05,G.L+.1,-.12,.05,y0+1.5,y0+1.6,VP,H('#5b4234'))}neige(S,1.8,3.6,-4.1,-2.9,y0+.02,.06);
   const yp=K.yR(...S.at(3.6,-1.5))-.45;for(const x of[.75,6.45])bras(V(x,1661.7,kf),V(3.6,yp-.15,-1.5),.12,'#5b4234');bras(V(3.6,1663.3,kf),V(3.6,1663.3,-1.4),.1,'#8f6a45');bras(V(3.6,1663.2,-1.5),V(3.6,yp+.1,-1.5),.12,'#8f6a45')}
  // --- toit : dix lucarnes à deux pans, édicule et trois souches, altitudes au laser
  const o={toit:'#c2b4aa',rive:'#8b7f76',bois:'#4a352c'};for(const[a,b,k,f]of[[[-813.4,-1658.75],[-808,-1658],[-810.75,-1653.5],[-810.35,-1658.6]],[[-806.4,-1661.25],[-797.85,-1660],[-802.6,-1655.15],[-801.8,-1660.5]],[[-796.75,-1659.4],[-789.3,-1658.25],[-792.9,-1653.5],[-792.2,-1658.9]],[[-789.1,-1657.9],[-782.25,-1657],[-786.6,-1652.25],[-785.9,-1657.5]],[[-781,-1656.6],[-772.85,-1655.4],[-777.4,-1650.5],[-776.6,-1656]],[[-772.6,-1651.25],[-767.1,-1650.65],[-770.2,-1645.75],[-769.5,-1651]],[[-794.25,-1650.25],[-786.75,-1649.6],[-791,-1646.1],[-790.4,-1650]],[[-800.75,-1646.9],[-795.5,-1646.4],[-798.4,-1641.25],[-797.75,-1646.7]],[[-788.4,-1644.6],[-782.75,-1644],[-786,-1639.1],[-785.2,-1644.4]],[[-797,-1636.1],[-790.9,-1635.75],[-794.3,-1629.65],[-793.7,-1635.9]]])lucarne(a,b,k,f,o);
  const D=repere([-790.3,-1651.75],[.985,.172]);const bloc=(x,z,w,p,top,l,c)=>{const G=repere([x,z],[.985,.172]),y=Math.min(K.yR(...G.at(-w/2,-p/2)),K.yR(...G.at(w/2,-p/2)))-.2;G.b(-w/2,w,-p/2,p/2,y,top,l,H(c));neige(G,-w/2+.05,w-.1,-p/2+.05,p/2-.05,top,.14)};
  bloc(-790.35,-1651.7,2.5,3.4,1658.75,VP,'#6a5346');{const G=repere([-790.35,-1651.7],[.985,.172]);G.b(-1.45,2.9,-1.9,1.9,1658.75,1658.92,ME,H('#b9aca2'))}
  for(const[x,z,t]of[[-804.6,-1645.4,1659.25],[-781.9,-1641.8,1659.4],[-792.65,-1627.2,1665.9]]){bloc(x,z,1.15,1.15,t-.15,ME,'#a3968c');const G=repere([x,z],[.985,.172]);G.b(-.68,1.36,-.68,.68,t-.15,t,ME,H('#7f746c'))}
 },
 // ---- MAISONS
 // ================================================ 1290 : abords de l'école, placés d'après trois photos de rue et la photo aérienne
 ug_cour(){graine(1290);
  // terrain multisport : résine verte, tracés, panneaux de bois à chevrons aux deux bouts, grillage sur les longs côtés
  const C=repere([-772.1,-1595.9],[.8217,-.5699]),y0=[-6,0,6].flatMap(u=>[-4,4].map(k=>sol(C,u,k))).reduce((a,b)=>a+b)/6,g=(u,k)=>Math.max(y0,sol(C,u,k)),V=(u,k,e)=>C.V(u,g(u,k)+e,k),a=13.1,b=7.1,q=1.6,bo=u=>Math.min(b,b-q+(a-Math.abs(u))),U=[-a,-a+q,-9.2,-6.9,-4.6,-2.3,0,2.3,4.6,6.9,9.2,a-q,a];
  for(let i=1;i<U.length;i++){const u=U[i-1],v=U[i],A=bo(u),B=bo(v);for(let j=0;j<6;j++){const s=j/3-1,t=(j+1)/3-1;plan(V(u,A*s,.31),V(v,B*s,.31),V(v,B*t,.31),V(u,A*t,.31),1,PT,'#71856a',1);plan(V(u,A*s,.43),V(v,B*s,.43),V(v,B*t,.43),V(u,A*t,.43),1,SN,SOM,1)}for(const s of[-1,1])Q(V(u,A*s,-.1),V(v,B*s,-.1),V(v,B*s,.31),V(u,A*s,.31),CIMENT,lin('#8d8c86'))}for(const s of[-1,1])Q(V(s*a,-bo(a),-.1),V(s*a,bo(a),-.1),V(s*a,bo(a),.31),V(s*a,-bo(a),.31),CIMENT,lin('#8d8c86'));
  fin(()=>{const tr=(u0,k0,u1,k1)=>{const l=Math.hypot(u1-u0,k1-k0),n=Math.ceil(l/2.4),x=-(k1-k0)/l*.04,z=(u1-u0)/l*.04;for(let i=0;i<n;i++){const p=t=>[u0+(u1-u0)*t,k0+(k1-k0)*t],m=p(i/n),o=p((i+1)/n);plan(V(m[0]-x,m[1]-z,.325),V(o[0]-x,o[1]-z,.325),V(o[0]+x,o[1]+z,.325),V(m[0]+x,m[1]+z,.325),1,PT,'#d8dad2',1)}};
   for(const s of[-1,1]){tr(-11.9,5.5*s,11.9,5.5*s);tr(-11.9,4.1*s,11.9,4.1*s);tr(11.9*s,-5.5,11.9*s,5.5);tr(6.4*s,-4.1,6.4*s,4.1)}tr(-6.4,0,6.4,0);tr(0,-5.5,0,5.5)});
  for(const s of[-1,1]){for(const j of[-1,1]){const w=4.3,h=x=>3.05-1.1*x/w,P=(x,y,e)=>C.V(s*(a+.25+e),y0+y,j*(1.9+x)),c=lin('#38332f');Q(P(0,.1,0),P(w,.1,0),P(w,h(w),0),P(0,h(0),0),BOIS,c);
     for(let t=-w;t<3;t+=.46){const x0=Math.max(0,-t),x1=Math.min(w,(3.05-t)/(1+1.1/w));if(x1-x0<.15)continue;for(const e of[.05,-.05])Q(P(x0,Math.max(.1,t+x0),e),P(x1,t+x1-.02,e),P(x1,Math.min(h(x1),t+x1+.2),e),P(x0,Math.min(h(x0),t+x0+.2),e),BOIS,lin('#6d645b'))}
     for(const x of[0,w]){const p=C.at(s*(a+.25),j*(1.9+x)),G=repere(p,C.D);G.b(-.08,.16,-.08,.08,y0-.4,y0+h(x)+.12,VP,'#3a342f')}X.choc(C,[[s*(a+.25),j*1.9],[s*(a+.25),j*(1.9+w)]],y0-.5,y0+3)}
    // panneau de basket : planche blanche arrondie sur mât
    const u=s*(a+.5),G=repere(C.at(u,0),C.D);G.b(-.08,.16,-.08,.08,y0-.3,y0+3.3,ME,'#7f8684');const v=(k,y)=>C.V(s*(a-.35),y0+y,k),c=lin('#dfe0da');bras(C.V(u,y0+3.1,0),v(0,3.1),.05,'#7f8684');for(let i=0;i<6;i++){const p=i*Math.PI/6,r=(i+1)*Math.PI/6;Q(v(.62*Math.cos(p),3.05+.62*Math.sin(p)),v(.62*Math.cos(r),3.05+.62*Math.sin(r)),v(0,3.05),v(0,3.05),METAL,c)}Q(v(-.62,2.8),v(.62,2.8),v(.62,3.05),v(-.62,3.05),METAL,c)}
  for(const s of[-1,1]){const k=s*(b+.3),u0=-9,u1=a,n=9,c='#707c77';for(let i=0;i<=n;i++)C.b(u0+(u1-u0)*i/n-.035,.07,k-.035,k+.035,y0-.4,y0+3.2,ME,c);for(const y of[.1,1.6,3.15])C.b(u0,u1-u0,k-.02,k+.02,y0+y,y0+y+.04,ME,c);
   fin(()=>{const L=lin('#8a958f');for(let u=u0;u<u1;u+=.2)Q(C.V(u,y0+.1,k),C.V(u+.012,y0+.1,k),C.V(u+.012,y0+3.15,k),C.V(u,y0+3.15,k),METAL,L);for(let y=.3;y<3.1;y+=.22)Q(C.V(u0,y0+y,k),C.V(u1,y0+y,k),C.V(u1,y0+y+.012,k),C.V(u0,y0+y+.012,k),METAL,L)});X.choc(C,[[u0,k],[u1,k]],y0-.5,y0+3.2)}
  // lisse basse au bord du parking
  {const n=11,k=b+3.4;for(let i=0;i<n;i++){const u=-10+22*i/n,v=-10+22*(i+1)/n,A=sol(C,u,k),B=sol(C,v,k),G=repere(C.at(u,k),C.D);G.b(-.06,.12,-.06,.06,A-.3,A+1,VP,'#463a30');for(const h of[.45,.85])bras(C.V(u,A+h,k+.08),C.V(v,B+h,k+.08),.05,'#4d4035')}X.choc(C,[[-10,k],[12,k]],y0-1,y0+1)}
  // panneau d'entrée : deux poteaux, petit toit de bois à deux pans, plaque orange
  {const S=repere([-790.98,-1575.18],[.875,.485]),y=sol(S,.775,0),V=S.V;for(const u of[0,1.55])S.b(u-.07,.14,-.07,.07,y-.4,y+3.95,VP,'#8a6a50');S.b(.07,1.41,-.03,.03,y+1.45,y+3.35,ME,'#c8641c');X.ensV(V(.1,y+1.47,.045),V(1.45,y+1.47,.045),V(1.45,y+3.33,.045),V(.1,y+3.33,.045),['ug_ecole']);
   for(const[u,v]of[[-.65,.775],[2.2,.775]]){const A=(k,e)=>V(u,y+3.72+e,k),F=(k,e)=>V(v,y+4.32+e,k);plan(A(-.55,.07),F(-.55,.07),F(.55,.07),A(.55,.07),1,BOIS,'#7d634c');plan(A(-.55,0),F(-.55,0),F(.55,0),A(.55,0),-1,BOIS,'#8d6b50');plan(A(-.55,.13),F(-.55,.13),F(.55,.13),A(.55,.13),1,SN,SOM,1);for(const k of[-.55,.55])Q(A(k,-.04),F(k,-.04),F(k,.08),A(k,.08),BOIS,lin('#9a7356'))}
   Q(V(.1,y+3.5,.02),V(1.45,y+3.5,.02),V(1.1,y+3.95,.02),V(.45,y+3.95,.02),BOIS,lin('#c9c4b6'));X.choc(S,[[-.1,0],[1.65,0]],y-.5,y+3)}
  // barrière levée : borne rouge double, bras blanc ; deux potelets rouges et blancs en face
  {const p=[-791.6,-1581],y=K.hAt(...p),B=repere(p,[.9907,.136]);for(const u of[-.42,.06])B.b(u,.36,-.2,.2,y-.2,y+1.02,ME,'#b0202c');B.b(-.46,.92,-.23,.23,y+1.02,y+1.12,ME,'#dcdcd8');const h=[-.9907,-.136],e=78*Math.PI/180,L=6.8,o=[p[0],y+1.0,p[1]];bras(o,[o[0]+h[0]*L*Math.cos(e),o[1]+L*Math.sin(e),o[2]+h[1]*L*Math.cos(e)],.05,'#e6e5e0');X.choc(B,[[-.42,0],[.42,0]],y-.3,y+1.2);
   for(const[x,z,n]of[[-801.8,-1582.4,4],[-802.9,-1583.6,6]]){const G=repere([x,z],[.9907,.136]),t=K.hAt(x,z);for(let i=0;i<n;i++)G.b(-.11,.22,-.11,.11,t+i*.3-(i?0:.2),t+(i+1)*.3,ME,i%2?'#b0202c':'#e3e1dc')}}
  // mât et drapeau bleu, lampadaire à chapeau
  {const x=-789.3,z=-1588.9,y=K.hAt(x,z),G=repere([x,z],[.875,.485]);G.b(-.05,.1,-.05,.05,y-.2,y+9,ME,'#d9dad8');const c=lin('#2b4c94'),P=(i,t)=>G.V(.05+.3*i,y+8.8-.32*i-t,.12*Math.sin(i*1.9+t*1.3));for(let i=0;i<4;i++)for(let j=0;j<3;j++)Q(P(i,(j+1)*.5),P(i+1,(j+1)*.5),P(i+1,j*.5),P(i,j*.5),CIMENT,sc(c,.8+.3*((i+j)%2)))}
  {const x=-795.9,z=-1597,y=K.hAt(x,z),G=repere([x,z],[1,0]);G.b(-.05,.1,-.05,.05,y-.2,y+3.7,ME,'#8f9492');G.b(-.2,.4,-.2,.2,y+3.7,y+3.95,PL,'#dedcd2');G.b(-.36,.72,-.36,.36,y+3.95,y+4.05,ME,'#c9cbc8')}
 },
 // ================================================ 1300 : abri à voitures ouvert, poteaux ocre sur pieds de pierre, fond sombre
 ug_abri(){graine(1300);for(const[a,d,L,p]of[[[-830.35,-1671.65],[.9797,.2008],11.9,[.62,4.1,7.6,11.05]],[[-827.95,-1682.59],[-.2143,.9768],11.2,[.75,5.4]]]){const C=repere(a,d),yh=u=>K.yR(...C.at(u,-.42))-.34;
   for(const u of p){const y=sol(C,u,-.42);C.b(u-.15,.3,-.6,-.3,y-.4,yh(u)-.2,PL,'#c08a60');C.b(u-.25,.5,-.66,-.2,y-.4,y+.95,ST,'#a29b90')}
   bras(C.V(.5,yh(.5)-.08,-.42),C.V(L-.6,yh(L-.6)-.08,-.42),.11,'#5a4436')}},
 // ================================================ 672 : immeuble de quatre étages, façade sur l'avenue
 ug_672(){graine(672);const C=repere([-1391.66,-1842.18],[.5265,-.8502]),F=repere(C.at(0,-.62),C.D),O=outils(K,F),V=F.V,E=i=>1742.01+2.68*i,vert=lin('#33483c'),blanc=lin('#dddbd3');
  // toiles vertes sur les garde-corps
  const toile=(u,w,y,d,r)=>{const k=1.36;Q(V(u,y+.08,k),V(u+w,y+.08,k),V(u+w,y+1,k),V(u,y+1,k),CIMENT,vert);for(const x of r)Q(V(x,y+.08,.06),V(x,y+.08,k),V(x,y+1,k),V(x,y+1,.06),CIMENT,sc(vert,.85))};
  toile(4.22,9.06,E(0),1,[4.22,13.28]);toile(8.9,4.38,E(1),1,[13.28]);toile(4.22,9.06,E(2),1,[4.22,13.28]);
  // séparation entre deux balcons, volets blancs fermés
  for(let i=0;i<4;i++){F.b(8.72,.05,.02,1.28,E(i)+.05,E(i)+1.05,ME,'#4a4642');fin(()=>{const v=(u,w,h=2.0)=>Q(V(u+.05,E(i)+2.0-h+.03,.06),V(u+w-.05,E(i)+2.0-h+.03,.06),V(u+w-.05,E(i)+2.02,.06),V(u+.05,E(i)+2.02,.06),CIMENT,sc(blanc,.94+.08*rn()));const f=(u,w,a,b)=>Q(V(u+w*a+.04,E(i)+.95,.06),V(u+w*b-.04,E(i)+.95,.06),V(u+w*b-.04,E(i)+2.05,.06),V(u+w*a+.04,E(i)+2.05,.06),CIMENT,sc(blanc,.96));
    if(i===3||i===1)v(4.85,1.45);else v(5.55,.75);if(i!==2)v(7.22,.75);if(i>0)v(10.6,.73);f(13.38,1.1,.3,1);if(i===3||i===0)f(16.93,1.12,0,1);else f(16.93,1.12,.42,1);if(i<3)v(20.32,.7)})}
  // petit auvent de bois sur la porte haute de droite
  {const y=E(2)+2.42,c=lin('#5b4336');plan(V(19.1,y+.28,0),V(21.25,y+.28,0),V(21.35,y,.95),V(19,y,.95),1,BOIS,c);plan(V(19.1,y+.2,0),V(21.25,y+.2,0),V(21.35,y-.08,.95),V(19,y-.08,.95),-1,BOIS,'#6e5342');Q(V(19,y-.1,.95),V(21.35,y-.1,.95),V(21.35,y+.02,.95),V(19,y+.02,.95),BOIS,c);for(const u of[19.2,21.1])bras(V(u,y-.55,.03),V(u,y-.02,.85),.035,'#5b4336')}
  parabole(F,12.95,E(1)+1.5,.43,'#41474a',1.45)},
 // ================================================ 2000 : grande maison de bois sur rez-de-chaussée clair, aile basse à trois portes
 ug_2000(){graine(2000);const M=m(2),g=sol(M,M.L/2,1);M.b(-1.6,M.L+3,0,2.1,g-.8,g+.1,PT,'#cfc7ba');neige(M,-1.6,M.L+3,.1,2.05,g+.1,.07);M.b(-.04,M.L+.08,0,.07,g+2.74,g+3.1,HP,'#8a5f42');
  for(const[x,z,a]of[[-865.4,-1817.4,181],[-857.9,-1817.4,181],[-865.4,-1823.2,1],[-862.9,-1823.2,1],[-857.9,-1823.2,1]])surToit(x,z,a,.8,1.2);
  const A=m(6),y=K.yR(...A.at(A.L/2,-1));A.b(0,A.L-.2,-.32,-.1,y-.05,y+.12,PT,'#b5ad9f');lices(A,.1,A.L-.3,-.2,y+.1,.95,'#8b8f8e',{l:ME,p:1.5});for(const u of[-.05,3.0,5.9,A.L-.28])A.b(u,.24,0,.12,sol(A,u,.4)-.3,y-.05,PL,'#dcd8cc')},
 // ================================================ 770 : corps à pignon entre deux ailes basses ; 2190 : maison voisine, panneaux solaires
 ug_770(){graine(770);const C=repere([-924.42,-1842.06],[.943,.332]),M=m(10);surToit(...C.at(11.35,-3.3),109.4,4.8,2.5,{n:4,m:2,c:'#1b2130',cadre:'#6d7276'});parabole(M,10.9,1647.9,.36,'#dcdcd6');
  // terrasse claire au pied du pignon
  const p=[11.4,17.2],g=K.hAt(...C.at(14,2));C.b(p[0],p[1]-p[0],.3,3.3,g-.7,g+.28,PT,'#d6ccbf');neige(C,p[0],p[1]-p[0],.35,3.25,g+.28,.07);
  const B=m(8),y=K.yR(...B.at(B.L/2,-1));B.b(-.1,B.L+.2,-.1,.1,y-.3,y+.05,PL,'#dcd6ca');for(const u of[0,2.9,5.0])if(u<B.L)B.b(u,.28,0,.14,sol(B,u,.5)-.3,y-.3,PL,'#e0dbd0')},
 ug_2190(){graine(2190);const C=repere([-906.47,-1837.69],[.9427,.334]),M=m(2);surToit(...C.at(4.75,-2.62),199.5,8.5,.95,{n:8,c:'#1b2130',cadre:'#6d7276'});surToit(...C.at(4.7,-1.2),199.5,2.4,1.35,{n:2,m:2,c:'#1b2130',cadre:'#6d7276'});for(const u of[2.65,7.05])surToit(...C.at(u,-1.45),199.5,.78,.98);
  const y=sol(M,2,.4),f=C.at(.1,-3.5);M.b(1.6,.16,.25,.41,y-.3,y+2.9,VP,'#6a4a38');souche(...f,.55,K.yR(...f)+.5,'#8b6e5e',C.D)},
 // ================================================ 1302 : longue maison de pierre du hameau
 ug_1302(){graine(1302);const C=repere([-697.26,-1770.01],[.8567,.5158]),M=m(2);souche(...C.at(4.4,-5.15),.62,1646.75,'#d5d0c6',[.8567,.5158]);parabole(M,7.7,1642.5,.4,'#e2e2dd',.5);M.b(7.67,.06,.3,.36,sol(M,7.7,.4)-.3,1642.3,ME,'#d5d6d2')},
 // ================================================ 1236 : chalet de 1972, balcon de bois sur deux côtés
 ug_1236(){graine(1236);const C=repere([-985.73,-2207.91],[.99978,-.0211]),yf=1731.15;for(const u of[.75,4.6,8.6]){const g=sol(C,u,-.4);C.b(u,.17,-.5,-.33,g-.3,yf-.12,VP,'#6e4a36');bras(C.V(u+.09,yf-1.25,-.42),C.V(u+.95,yf-.2,-.42),.055,'#8a5a40')}C.b(.35,9.9,-.55,-.28,yf-.3,yf-.1,HP,'#8f5238');
  surToit(-982.15,-2210.2,269,3.4,1.7,{n:3,c:'#1b2130',cadre:'#6d7276'})},
 // ================================================ 1328 : panneau solaire sur le pan sud
 ug_1328(){graine(1328);surToit(-693.7,-1787.3,212,2.1,1.35,{n:2,c:'#1b2130',cadre:'#6d7276'})},
 // ================================================ 1999 : terrasse sud à garde-corps de bois
 ug_1999(){graine(1999);const y=1666.97,c='#6a5040',S=repere([-935.13,-2043.03],[.9912,.1322]);lices(S,.15,10.5,-.18,y,1,c);const W=repere([-935.0,-2045.1],[-.13,.99]);const E=repere([-924.56,-2041.62],[.139,-.9903]);lices(E,.1,3.9,-.18,y,1,c);const G=repere([-934.95,-2045.1],[-.139,.9903]);lices(G,.05,1.95,-.18,y,1,c)},
 }};
