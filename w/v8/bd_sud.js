// Boulevard du Colonel Marcel Pourchier, Beuil, côté vallée : de la véranda du Génépi (1401) au virage du parking.
// D'après les photos de rue (IGN 2026 ; regard seulement) et le laser. Appelé par placebeuil.js à la fin de veranda().
// Repère des lignes : u depuis la gauche vu du dehors, y altitude, k avancée vers le dehors.
const PL=0,ST=1,HP=2,ME=4,SN=5,PT=9;
export const sud17=(K,X,m)=>{const{quad,box,box0}=K,H=K.hex,{tube,neige,fin}=X,c_=c=>typeof c==='string'?H(c):c,h=(x,z)=>K.hAt(x,z),rn=K.rn;
 const loin=f=>{K.dtx(2);f();K.dtx(0)};
 // repère libre entre deux points [x,z] ; bs : boîte à deux altitudes (gauche [bas,haut], droite [bas,haut])
 const fr=(A,B)=>{const L=Math.hypot(B[0]-A[0],B[1]-A[1]),D=[(B[0]-A[0])/L,(B[1]-A[1])/L],o=[-D[1],D[0]],f=[-D[0],-D[1]],at=(u,k=0)=>[A[0]+D[0]*u+o[0]*k,A[1]+D[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},
   bs=(u,w,k0,k1,g,d,l,c)=>(Math.min(w,k1-k0,d[1]-d[0])<.3?box:box0)(at(u+w,k0),f,o,w,k1-k0,d[0],d[1],l,c_(c),g[0],g[1]);
  return{L,D,o,at,V,bs,g:(u,k=0)=>h(...at(u,k)),b:(u,w,k0,k1,y0,y1,l,c)=>bs(u,w,k0,k1,[y0,y1],[y0,y1],l,c),r:(u,w,y0,y1,k,l,c)=>quad(V(u+w,y0,k),V(u,y0,k),V(u,y1,k),V(u+w,y1,k),l,c_(c))}};
 const NO='#2b2e31',GR='#5f6366',FE='#4b3530';
 // tôle découpée : lames penchées comme des herbes, entre deux altitudes
 const herbes=(M,u,w,y0,y1,k,c)=>{const kc=H(c),n=Math.round(w/.062);fin(()=>{for(let j=0;j<n;j++){const x=u+w*(j+.5)/n,a=(rn()-.5)*.17,e=.009+rn()*.012,f=(rn()-.5)*.05,ym=y0+(y1-y0)*(.35+rn()*.3),cl=v=>Math.max(u+.01,Math.min(u+w-.01,v)),q=(x0,ya,x1,yb,e0,e1)=>quad(M.V(cl(x0+e0),ya,k),M.V(cl(x0-e0),ya,k),M.V(cl(x1-e1),yb,k),M.V(cl(x1+e1),yb,k),PT,kc);q(x-a*.5,y0,x+f,ym,e,e*1.5);q(x+f,ym,x+a*.5,y1,e*1.5,e*.7);if(j%3===0)q(x+f,ym,x-a*1.1,y1,e*1.2,e*.5)}});
  loin(()=>{for(let j=0;j<n/4;j++){const x=u+w*(j+.5)/(n/4);M.r(x-.055,.11,y0,y1,k,PT,kc)}})};
 // panneau de clôture : bas plein, haut découpé, lisse
 const pann=(M,u,w,g,c=NO)=>{M.b(u,w,-.02,.02,g+.06,g+.78,PT,c);M.b(u,w,-.03,.03,g+.76,g+.81,PT,c);herbes(M,u,w,g+.81,g+1.3,.0,c);M.b(u,w,-.03,.03,g+1.3,g+1.35,PT,c);neige(M,u,w,-.03,.03,g+1.35,.05)};
 const poteau=(M,u,g,t=1.4,c=NO,w=.09)=>{M.b(u-w/2,w,-w/2,w/2,g-.3,g+t,PT,c);M.b(u-w,w*2,-w,w,g-.05,g+.03,PT,c)};
 // lampe à chapeau sur poteau
 const champ=(M,u,k,y)=>{const p=M.at(u,k),n=10;for(let j=0;j<n;j++){const a=j/n*6.2832,b=(j+1)/n*6.2832,q=(t,r,y)=>[p[0]+Math.cos(t)*r,y,p[1]+Math.sin(t)*r];quad(q(b,.17,y),q(a,.17,y),q(a,.09,y+.09),q(b,.09,y+.09),PT,H(NO));quad(q(b,.09,y+.09),q(a,.09,y+.09),q(a,0,y+.11),q(b,0,y+.11),PT,H(NO));quad(q(a,.17,y),q(b,.17,y),q(b,.02,y-.01),q(a,.02,y-.01),PT,H('#8d8778'))}};

 // --- 1. clôture du Génépi, dans le prolongement du mur de la véranda, côté rue ---
 {const M0=m(0),A=M0.at(M0.L,0),M=fr(A,[A[0]+M0.D[0]*17.6,A[1]+M0.D[1]*17.6]),s=.45,G=u=>M.g(u,.25);
  // muret enduit et petit panneau clair (texte illisible sur la photo : laissé vierge)
  {const g=G(1);M.b(.02,1.98,-.2,0,g-.5,g+.62,PL,GR);M.b(.02,1.98,-.12,-.08,g+.62,g+1.2,PT,NO);neige(M,.02,1.98,-.2,0,g+.62,.05);M.b(1.25,.03,.02,.05,g+.3,g+1.5,PT,'#1f2122');M.b(1.08,.36,.05,.07,g+.95,g+1.5,PT,'#d9d8d2')}
  // piliers et chapeaux, boîte sombre sur chacun
  const pil=(u,w,t)=>{const g=G(u+w/2);M.b(u,w,-w+.02,.02,g-.6,g+t,PL,GR);M.b(u-.05,w+.1,-w-.03,.07,g+t,g+t+.07,PL,'#6d7072');neige(M,u-.05,w+.1,-w-.03,.07,g+t+.07,.08);M.b(u+w-.13,.17,.02,.1,g+t-.62,g+t-.28,PT,'#1d1f21')};
  pil(s+1.6,.36,1.45);pil(s+2.6,.36,1.45);pil(s+6.6,.55,1.85);
  {const g=G(s+2.3);M.b(s+1.96,.64,-.16,-.12,g+.08,g+.5,PT,NO);herbes(M,s+1.96,.64,g+.5,g+1.1,-.14,NO);M.b(s+1.96,.64,-.16,-.12,g+1.1,g+1.25,PT,NO)}
  // portail à deux vantaux, bandeau découpé au milieu
  {const a=s+2.96,w=1.8,g=G(a+w);for(const u of[a+.02,a+w+.02]){const v=w-.04;M.b(u,v,-.18,-.14,g+.07,g+.62,PT,'#33302f');herbes(M,u+.06,v-.12,g+.62,g+.95,-.16,'#33302f');M.b(u,v,-.18,-.14,g+.95,g+1.32,PT,'#33302f');for(const x of[u,u+v-.06])M.b(x,.06,-.19,-.13,g+.05,g+1.34,PT,'#2a2827')}}
  // panneaux, dans l'ordre des poteaux lus sur la photo
  const P=[7.25,9.6,12.2,14.4,16.65].map(v=>v+s);P.forEach((u,i)=>{const g=G(u);poteau(M,u,g,1.42);if(i){const a=P[i-1]+.045,w=u-a-.045;pann(M,a,w,G(a+w/2))}});
  {const u=s+17.1,g=G(u);pann(M,P[4]+.045,u-P[4]-.1,G(u-.25));poteau(M,u,g,2.05,NO,.11);champ(M,u,0,g+2.08)}
  X.choc(M,[[0,-.1],[s+2.9,-.1]],1440,G(1)+1.2);X.choc(M,[[s+6.7,-.05],[17.55,-.05]],1440,G(12)+1.5);
  // drapeau tricolore pendu à sa hampe (sans les dessins de la photo)
  {const u=s+12.3,g=G(u),y=g+2.35,cs=[['#23448f',0,.62],['#e4e3df',.62,1.3],['#b51f2b',1.3,2.1]],p=(f,t)=>M.V(u+.03+f*(.34+.16*t)+t*.06,y-t-f*(.1+.12*t),.13+.05*Math.sin(f*9+t*2.2));tube([M.V(u,g+.2,.1),M.V(u,g+2.62,.1)],.014,'#cfcfca');
   for(const[k,a,b]of cs)for(let i=0;i<4;i++)for(let j=0;j<6;j++){const f=j/6,e=(j+1)/6,t=a+(b-a)*i/4,v=a+(b-a)*(i+1)/4,l=.84+.2*Math.sin(f*9+t*2.2+1),kc=H(k).map(x=>x*l);quad(p(f,v),p(e,v),p(e,t),p(f,t),PT,kc)}}
  // retour vers la vallée, seconde lampe
  {const a=M.at(s+17.1,-.05),R=fr(a,[a[0]-M.o[0]*5.2,a[1]-M.o[1]*5.2]);for(const u of[2.6,5.15]){const g=R.g(u);poteau(R,u,g,u<3?1.95:1.42);if(u<3)champ(R,u,0,g+1.98)}X.choc(R,[[0,0],[5.2,0]],1440,R.g(2)+1.4);pann(R,.06,2.46,R.g(1.3));pann(R,2.66,2.44,R.g(3.9))}
  // barrières galvanisées au bord de la terrasse basse
  {const B=fr([3111,-1413.9],[3104.6,-1413.1]);for(let i=0;i<3;i++){const u=.05+i*2.14,g=Math.max(B.g(u),B.g(u+2))-.02,z='#a9adae';tube([B.V(u,g,0),B.V(u,g+.95,0),B.V(u+.12,g+1.08,0),B.V(u+1.9,g+1.08,0),B.V(u+2.02,g+.95,0),B.V(u+2.02,g,0)],.02,z,0,6);B.b(u,2.02,-.012,.012,g+.18,g+.2,PT,z);fin(()=>{for(let j=1;j<14;j++)B.b(u+j*.145,.014,-.007,.007,g+.2,g+1.07,PT,z)})}}}

 // --- 2. pergola et terrasse derrière la véranda (emprise mesurée au laser, ancien bâtiment 322) ---
 {const M=fr([3109.09,-1402.97],[3113.13,-1400.72]),W=M.L,Z=6.2,yt=1456.05,yd=1453.4,c='#5b5f63',po=[.1,W/2,W-.1];// k négatif : vers la rue
  M.b(0,W,-Z,0,1450.4,yd-.16,PL,'#b9b5aa');M.b(-.06,W+.12,-Z-.06,.06,yd-.16,yd,PL,'#d4d1c8');neige(M,0,W,-Z,0,yd,.05);
  for(const u of po)for(const k of[-.1,-Z/2,-Z+.1])M.b(u-.04,.08,k-.04,k+.04,yd,yt,PT,c);
  for(const k of[-.1,-Z/2,-Z+.1])M.b(-.2,W+.4,k-.03,k+.03,yt,yt+.12,PT,c);for(let j=0;j<=12;j++)M.b(-.2+(W+.35)*j/12,.05,-Z-.25,.25,yt+.12,yt+.17,PT,'#6d7174');
  for(const y of[.5,.98])M.b(0,W,-.03,.0,yd+y,yd+y+.04,PT,c);fin(()=>{for(let j=0;j<=W/.12;j++)M.b(j*.12,.014,-.022,-.008,yd+.05,yd+.98,PT,c)});for(const u of[0,W-.03])for(const y of[.5,.98])M.b(u,.03,-Z,0,yd+y,yd+y+.04,PT,c);
  X.pots(M,.2,W-.4,-.3,yd+.55,[.8,.34,[.4,.58,.24]]);X.pots(M,.3,.5,-Z+.3,yd+.9,[.55,.25,[1.5,.4,1.05]])}

 // --- 3. jardin fleuri derrière ses piquets, entre deux gros frênes ---
 const P0=[3099,-1424.2],J=fr(P0,[P0[0]-.92*22,P0[1]-.392*22]);
 {const c=['#5f3a28','#573426','#68422e'],haie=(M,u,w)=>{X.choc(M,[[u,0],[u+w,0]],1440,M.g(u+w/2)+.95);const n=Math.round(w/.135),gd=x=>M.g(x);for(let i=0;i<n;i++){const x=u+i*w/n,g=gd(x),k=c[i%3];M.b(x,.082,.02,.042,g+.04,g+.78,HP,k);fin(()=>{quad(M.V(x+.082,g+.78,.042),M.V(x,g+.78,.042),M.V(x+.022,g+.85,.042),M.V(x+.06,g+.85,.042),HP,H(k))})}
   for(const y of[.2,.58])M.bs(u,w,-.03,.02,[gd(u)+y,gd(u)+y+.07],[gd(u+w)+y,gd(u+w)+y+.07],HP,c[1]);for(let x=u;x<=u+w+.01;x+=w/Math.round(w/1.8))M.b(x-.035,.07,-.1,-.03,gd(x)-.3,gd(x)+.86,HP,c[1])};
  haie(J,2,4.3);const a=J.at(2,0),b=J.at(2,-2.9),d=J.at(6.3,-2.9),e=J.at(6.3,-1);haie(fr(b,a),0,2.9);haie(fr(e,d),0,1.9);
  // épilobes et vivaces : l'été seulement
  for(let r=0;r<4;r++){const k=-.4-r*.62;for(let i=0;i<9;i++){const u=2.3+i*.44+rn()*.2,g=J.g(u,k),t=.75+rn()*.5;X.pots(J,u,.1,k+rn()*.2,g+.2,[t,.27,[.55,.66,.3]]);if((i+r)%2)X.pots(J,u+.1,.08,k,g+t*.78,[.5,.13,[1.35,.55,1.35]])}}}

 // --- 4. terrasse : parasols fermés, tables, guirlande ---
 {for(const[x,z,c]of[[3088.3,-1424.6,'#b89a62'],[3087.7,-1423.1,'#8d7a68'],[3089.8,-1420.7,'#a88f74']]){const g=h(x,z);X.para.push([x,z,g,g+1.05,.17,c,1.45]);box0([x-.25,z-.25],[1,0],[0,1],.5,.5,g-.05,g+.07,PL,H('#8b8a86'))}
  const T=(x,z,a)=>{const g=h(x,z),c=Math.cos(a),s=Math.sin(a),M=fr([x-c,z-s],[x+c,z+s]);M.b(.65,.7,-.35,.35,g+.71,g+.74,PT,'#d9d8d3');neige(M,.65,.7,-.35,.35,g+.74,.06);M.b(.97,.06,-.03,.03,g,g+.71,PT,'#3a3d40');M.b(.8,.4,-.2,.2,g,g+.025,PT,'#3a3d40');
   for(const i of[-1,1])X.chai.push([x+i*c*.66,z+i*s*.66,g,-a+(i>0?Math.PI:0)])};
  T(3089.6,-1425.2,.5);T(3086.4,-1425.4,1.2);T(3091.4,-1421.6,.4);T(3088.9,-1422,.9);T(3093.2,-1420.6,.3);
  {const a=[3092.8,1455.6,-1427],b=[3086.7,1455.3,-1421.8],n=14,q=[];for(let i=0;i<=n;i++){const t=i/n;q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(t*Math.PI)*.75,a[2]+(b[2]-a[2])*t])}tube(q,.006,'#2a2a2a',0,3);for(let i=1;i<n;i++){const p=q[i];box([p[0]-.03,p[2]-.03],[1,0],[0,1],.06,.06,p[1]-.1,p[1]-.02,PT,H('#e9e6da'))}}}

 // garde-corps de fer entre deux points, socle y0 et y1
 const fer=(M,y0,y1,k=0,t=1)=>{const L=M.L,y=u=>y0+(y1-y0)*u/L;for(const v of[.12,t-.05])M.bs(0,L,k-.018,k+.018,[y0+v,y0+v+.04],[y1+v,y1+v+.04],PT,FE);M.bs(0,L,k-.035,k+.035,[y0+t,y0+t+.045],[y1+t,y1+t+.045],PT,FE);const n=Math.max(1,Math.round(L/1.7));for(let i=0;i<=n;i++){const u=i*(L-.05)/n;M.b(u,.05,k-.025,k+.025,y(u)-.1,y(u)+t,PT,FE)}fin(()=>{for(let i=1;i<L/.125;i++)M.b(i*.125,.014,k-.007,k+.007,y(i*.125)+.14,y(i*.125)+t-.04,PT,FE)})};
 // --- 5. mur de pierre au-dessus du parking, de l'angle du virage à la terrasse, et sa rambarde ---
 {const W=[[3063.4,-1438.6],[3066,-1437.6],[3069.6,-1435.9],[3072.5,-1433.9],[3076.3,-1431.9],[3079.6,-1430.2],[3081.8,-1427.9],[3083.6,-1424.8],[3085.3,-1422.6],[3087.6,-1420.2],[3089.8,-1417.6],[3091.4,-1415.4]];let ya=null;
  for(let i=1;i<W.length;i++){const M=fr(W[i-1],W[i]),L=M.L,a=ya??M.g(0,-1.3)-.08,b=M.g(L,-1.3)-.08,bas=Math.min(M.g(0,1),M.g(L/2,1),M.g(L,1))-.5;M.bs(-.05,L+.1,-.3,.12,[bas,a+.1],[bas,b+.1],ST,'#a39a88');X.choc(M,[[0,0],[L,0]],bas,Math.max(a,b)+1.2);M.bs(-.05,L+.1,-.34,.17,[a+.1,a+.2],[b+.1,b+.2],PL,'#c9c6bc');M.bs(0,L,-.3,.13,[a+.2,a+.27],[b+.2,b+.27],SN,[.13,.125,.12]);fer(M,a+.2,b+.2,-.08,.95);ya=b}
  // extrémité blanche arrondie au virage
  const M=fr(W[0],W[1]),y=M.g(-.3,0);M.b(-.62,.6,-.32,.2,y-.5,y+.62,PL,'#d2cfc6');M.b(-.78,.18,-.24,.12,y-.5,y+.5,PL,'#cbc8bf')}
 // --- 6. bord extérieur du virage : muret blanc et garde-corps ; coupé là où sont les tôles au soleil (mobilier « cte ») ---
 {const W=[[3055.6,-1436.9],[3058,-1435.1],[3060.4,-1433.1],[3062.4,-1431],[3064.4,-1429.2],[3066.2,-1427.4],[3066.4,-1425.4]],O=[[3044.6,-1441.7],[3048,-1440.4],[3050.5,-1439.3]];
  for(const l of[W,O])for(let i=1;i<l.length;i++){const M=fr(l[i-1],l[i]),L=M.L,a=M.g(0,-.5)+.3,b=M.g(L,-.5)+.3;M.bs(-.04,L+.08,-.22,.2,[a-1.6,a],[b-1.6,b],PL,'#cfccc3');X.choc(M,[[0,0],[L,0]],a-3,Math.max(a,b)+1);neige(M,0,L,-.2,.18,Math.max(a,b),.04);fer(M,a,b,0,1)}
  const S=fr([3050.5,-1439.3],[3055.6,-1436.9]),a=S.g(0,-.5)+.12,b=S.g(S.L,-.5)+.12;S.bs(0,S.L,-.22,.2,[a-1.4,a],[b-1.4,b],PL,'#cfccc3')}
 // --- 7. poteau brun à deux lames fléchées, à côté du panneau zone 30 (Mairie, Église) ---
 {const M=fr([3063.6,-1437],[3063.2,-1438]),g=M.g(.5),n='#4b2a1c';M.b(.46,.08,-.04,.04,g-.3,g+2.15,PT,'#3a2a22');for(const y of[1.72,1.94]){M.b(.02,1.0,.04,.07,g+y,g+y+.17,PT,n);fin(()=>{const q=(a,b,c,d)=>quad(M.V(a,g+y+b,.073),M.V(c,g+y+b,.073),M.V(c,g+y+d,.073),M.V(a,g+y+d,.073),PT,H('#e8e4da'));q(.09,.075,.2,.095);quad(M.V(.06,g+y+.085,.073),M.V(.11,g+y+.05,.073),M.V(.11,g+y+.12,.073),M.V(.06,g+y+.085,.073),PT,H('#e8e4da'))})}}
};
