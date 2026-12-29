// Haut de l'avenue du Comté de Beuil, derrière la mairie : immeuble 818 (aile, annexe, tour), maison 317 et sa rampe,
// préau 1398, salle des fêtes 2415, garages 272. D'après les photos de rue (IGN 2026 ; regard seulement), calées sur le laser. Appelé par placebeuil.js (mb= du relevé).
// Repère commun E : u vers le sud-est le long des façades, k vers l'avenue, y altitude. Un pignon se lit avec coupe() : u depuis la gauche vu de dehors.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const PL=0,HP=2,ME=4,SN=5,GL=8,PT=9,TO='#4b4e50',CR='#cbb68a',NE=[.13,.125,.12],BR='#5b4030',ROU='#6b3b2c';
export const H=120;
export const R={esal:[0,0,330,48],edi1:[340,0,340,119],edi2:[684,0,340,119]};
export const dessine=(g,Y)=>{const bo=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,Y+y,w,h)},B='#ece7dc',F='#4a3229';g.save();g.textBaseline='middle';
 bo(...R.esal,'#3b2a26');g.textAlign='center';g.font='700 34px Arial,sans-serif';g.fillStyle=B;g.fillText('Salle des Fêtes',165,Y+25,300);
 // panneau de directions du talus, coupé en deux moitiés : six lattes, flèches telles que sur place
 const L=[['Salle des Fêtes',0],["Jeux d'Enfants",0],['Tables de Pique-Nique',0],['Point de Vue',0],['Tous Commerces',1],['Défibrillateur à 100 m',1,'#a8242a']];
 L.forEach(([t,d,c],i)=>{const x=i<3?340:684,y=(i%3)*39.7;bo(x,y,340,39.7,'#2a1d18');bo(x+2,y+2,336,35.7,c??F);g.font='600 24px Arial,sans-serif';g.fillStyle=B;g.textAlign=d?'left':'right';g.fillText(t,d?x+20:x+322,Y+y+20,250);const a=d?x+326:x+14,s=d?-1:1,m=Y+y+20;g.strokeStyle=B;g.lineWidth=4;g.beginPath();g.moveTo(a+s*30,m);g.lineTo(a+s*3,m);g.moveTo(a+s*13,m-9);g.lineTo(a+s*2,m);g.lineTo(a+s*13,m+9);g.stroke()});g.restore()};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,HX=K.hex,quad=K.quad;
 const repere=(a,d)=>{const l=Math.hypot(...d);d=[d[0]/l,d[1]/l];const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?HX(c):c,y0,y1)}};
 const E=repere([3201.54,-1431.76],[.697,.717]);
 const av=k=>repere(E.at(0,k),E.D),// façade tournée vers l'avenue, au plan k
  se=u=>repere(E.at(u,0),[-E.o[0],-E.o[1]]),// pignon sud-est au plan u : abscisse = -k
  no=u=>repere(E.at(u,0),E.o),// pignon nord-ouest : abscisse = k
  seg=(M,a,b)=>{const A=M.at(...a),B=M.at(...b),S=repere(A,[B[0]-A[0],B[1]-A[1]]);S.L=Math.hypot(B[0]-A[0],B[1]-A[1]);return S},
  haut=(M,e=.2)=>u=>K.yR(...M.at(u,-.06))-e,
  // enseigne : posée par le côté i de la maison, parallèle au repère M
  ens=(M,i,u,w,y0,y1,k,n)=>{const s=m(i),p=M.at(u,k),z=s.at(0,0),x=p[0]-z[0],y=p[1]-z[1];s.ens(x*s.D[0]+y*s.D[1],w,y0,y1,x*s.o[0]+y*s.o[1],[n])};
 const vit=(M,u,w,y,h,k,t=.3)=>quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,y+h,k),M.V(u+w,y+h,k),GL,[Math.min(1,w/8),Math.min(1,h/4),t],[[0,0],[w,0],[w,h],[0,h]]),
  cadre=(M,u,w,y,h,e,k0,k1,c,l=PT)=>{M.b(u,e,k0,k1,y,y+h,l,c);M.b(u+w-e,e,k0,k1,y,y+h,l,c);M.b(u+e,w-2*e,k0,k1,y+h-e,y+h,l,c);M.b(u+e,w-2*e,k0,k1,y,y+e,l,c)},
  poly=(M,p,l,c)=>{const q=p.map(a=>M.V(...a)),k=typeof c==='string'?HX(c):c;quad(q[0],q[1],q[2],q[3],l,k);quad(q[1],q[0],q[3],q[2],l,k)},
  // pan de toit en tôle nervurée : a b en bas, c d en haut (u,y,k) ; neige dessus l'hiver
  pan=(M,a,b,c,d,o={})=>{const e=o.e??.09,f=o.c??TO,s=p=>[p[0],p[1]-e,p[2]];poly(M,[a,b,c,d],ME,f);poly(M,[s(a),s(b),s(c),s(d)],HP,o.des??'#5a4132');const n=o.n??Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/.33),mi=(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t);for(const[p,q]of[[a,b],[b,c],[d,a]])poly(M,[s(p),s(q),q,p],HP,o.riv??'#3c322d');
   fin(()=>{for(let i=0;i<=n;i++){const p=mi(a,b,i/n),q=mi(d,c,i/n),z=mi(a,b,Math.min(1,(i+.12)/n)),y=mi(d,c,Math.min(1,(i+.12)/n)),h=v=>[v[0],v[1]+.035,v[2]];poly(M,[h(p),h(z),h(y),h(q)],ME,f)}});if(o.sn!==0){const h=v=>M.V(v[0],v[1]+.1,v[2]);quad(h(a),h(b),h(c),h(d),SN,NE)}},
  sol=(M,u0,u1,k0,k1,y,c,l=11,p=.8)=>{const a=Math.ceil((u1-u0)/p),b=Math.ceil((k1-k0)/p),k=lin(c),A=i=>u0+(u1-u0)*i/a,B=j=>k0+(k1-k0)*j/b;for(let i=0;i<a;i++)for(let j=0;j<b;j++){const u=A(i),v=A(i+1),s=B(j),t=B(j+1);quad(M.V(u,y(u,t),t),M.V(v,y(v,t),t),M.V(v,y(v,s),s),M.V(u,y(u,s),s),l,sc(k,.94+.12*rn()))}},
  para=(M,u,y,k,r,c='#d5d5d2',du=-.35)=>{const n=14,Z=[0,.55,1],P=(j,a)=>M.V(u+Math.cos(a)*r*Z[j]*.93+du*r*.22*Z[j]*Z[j]*Math.cos(a),y+Math.sin(a)*r*Z[j],k+r*.26*Z[j]*Z[j]-Math.sin(a)*r*Z[j]*.15);for(let j=1;j<3;j++)for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,q=[P(j,a),P(j,b),P(j-1,b),P(j-1,a)];quad(...q,PT,HX(c));quad(q[1],q[0],q[3],q[2],PT,sc(HX(c),.72))}tube([M.V(u,y-r*.9,k+r*.5),M.V(u+r*.1,y-r*.1,k+r)],.014,'#6f7274',0,5);tube([M.V(u,y,k),M.V(u,y-.1,k-r*.5)],.02,'#8d9092',0,5)},
  // garde-corps : deux lisses, montants d'angle, barreaux ; filet vert derrière si o.f
  garde=(M,u,w,k0,k,y,h,c,o={})=>{for(const[v,e]of[[h-.045,.045],[.08,.03]]){M.b(u,w,k-.035,k,y+v,y+v+e,PT,c);if(k-k0>.05)for(const x of[u,u+w-.035])M.b(x,.035,k0,k,y+v,y+v+e,PT,c)}for(const x of[u,u+w-.035])M.b(x,.035,k-.035,k,y,y+h,PT,c);
   if(o.f){M.b(u+.03,w-.06,k-.05,k-.038,y+.11,y+h-.06,PT,o.f);if(k-k0>.05)for(const x of[u+.04,u+w-.05])M.b(x,.01,k0,k-.05,y+.11,y+h-.06,PT,o.f)}
   fin(()=>{const p=o.p??.115,n=Math.max(2,Math.round(w/p));for(let i=1;i<n;i++)M.b(u+w*i/n-.007,.014,k-.027,k-.01,y+.1,y+h-.04,PT,c);const q=Math.round((k-k0)/p);for(const x of[u+.01,u+w-.024])for(let i=1;i<q;i++)M.b(x,.014,k0+(k-k0)*i/q,k0+(k-k0)*i/q+.014,y+.1,y+h-.04,PT,c)})},
  descente=(M,u,k,ya,yb,c='#cdbf9d',r=.055)=>tube([M.V(u,ya,k),M.V(u,(ya+yb)/2,k),M.V(u,yb,k)],r,c,0,9),
  globe=(M,u,y,k,r)=>{const n=12,h=7,p=(i,j)=>{const a=i/h*Math.PI,b=j/n*Math.PI*2;return M.V(u+Math.sin(a)*Math.cos(b)*r,y+Math.cos(a)*r,k+Math.sin(a)*Math.sin(b)*r)};for(let i=0;i<h;i++)for(let j=0;j<n;j++){const q=[p(i+1,j+1),p(i+1,j),p(i,j),p(i,j+1)];if(!i)q.push(q.shift());quad(...q,PT,sc(HX('#d9dbdc'),1-.1*i/h))}M.b(u-.04,.08,k-r-.22,k-r+.05,y-.04,y+.04,PT,'#55585a')},
  // crépi crème projeté, taché au pied et sous le toit
  crepi=(P,u0,u1,y0,y1,pied)=>{P.bo(u0-1,y0-1,u1-u0+2,y1-y0+3,CR);P.use(u0,u1,y0,y1,'#a08a5e','#ddcda3',.9);for(let u=u0;u<u1;u+=.35){const y=pied(u);P.tache(u+rn()*.3,y+.12+rn()*.2,.3+rn()*.4,.22+rn()*.35,'#6f6552',.28);if(rn()<.3)P.coul(u,y+.5+rn()*.4,.1+rn()*.15,.6,'#5f5748',.22)}},
  // porte-fenêtre blanche au coffre de volet roulant, garde-corps brun-rouge
  pf=(M,O,h,o={})=>{const c=o.cof??.3;M.b(h.u+.01,h.w-.02,-.15,-.05,h.y+h.h-c,h.y+h.h-.005,PT,'#e4e3dd');O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-c-.01,-.08,'#e2e1db',{v:o.v??1,sd:o.sd??.2+.5*rn()});O.appui(h.u-.06,h.w+.12,h.y,.06,'#b9ab8d',.06);if(o.g){const y=h.y+.05;for(const v of[.1,.92])M.b(h.u-.03,h.w+.06,.03,.055,y+v,y+v+.025,PT,ROU);fin(()=>{for(let i=0;i<=7;i++)M.b(h.u+.01+(h.w-.035)*i/7,.014,.034,.05,y+.1,y+.93,PT,ROU)})}},
  chaine=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
   const t=s=>{let i=1;while(i<S.length-1&&s>S[i])i++;return[i,(s-S[i-1])/(S[i]-S[i-1])]};return{S,L:S[S.length-1],uk:s=>{const[i,f]=t(s);return[0,1].map(j=>p[i-1][j]+(p[i][j]-p[i-1][j])*f)},V:(s,y,e=0)=>{const[i,f]=t(s),g=(A,j)=>A[i-1][j]+(A[i][j]-A[i-1][j])*f;return[g(q,0)+g(N,0)*e,y,g(q,1)+g(N,1)*e]}}},
  pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.12+.2*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.45+.75*rn())]}),v=q=>W.V(q[0],q[1],q[2]??-.01),c=W.V(x,y,e*(.9+.5*rn()));for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(v(a),v(b),v(d),c,PIERRE,sc(k,.94+.12*rn()))}},
  // mur de moellons grossièrement lités : rangs de hauteur t, pierres à cinq ou six pans
  litee=(W,s0,s1,yb,yt,t,cols,e)=>{const n=Math.ceil((Math.max(...[0,.25,.5,.75,1].map(f=>yt(s0+(s1-s0)*f)-yb(s0+(s1-s0)*f))))/t);for(let j=0;j<n;j++){let s=s0-rn()*.2;while(s<s1){const w=t*(.8+1.1*rn()),a=Math.max(s0,s)+.012,b=Math.min(s1,s+w)-.012,c=(a+b)/2,y0=yt(c)-(j+1)*t+.012,y1=yt(c)-j*t-.012;s+=w;if(b-a<.07||y1<yb(c)+.03)continue;const z=Math.max(y0,yb(c)),r=()=>(rn()-.5)*.05,g=.18*(b-a);pierre(W,[[a+r(),z],[b-g*rn(),z-r()*.5],[b,z+(y1-z)*(.3+.4*rn())],[b-g*rn(),y1],[a+g*rn(),y1-Math.abs(r())]],e*(.6+.8*rn()),sc(lin(cols[rn()*cols.length|0]),.78+.42*rn()))}}},
  // main courante de bois sur garde-corps de fer, le long d'une chaîne
  rampe=(W,s0,s1,y,h,cs='#7a5636')=>{const n=Math.max(1,Math.round((s1-s0)/1.5)),P=s=>W.V(s,y(s),-.15);const pl=[];for(let i=0;i<=n;i++){const s=s0+(s1-s0)*i/n;pl.push(s);tube([W.V(s,y(s)-.05,-.15),W.V(s,y(s)+h*.5,-.15),W.V(s,y(s)+h-.05,-.15)],.022,cs,0,6)}tube(pl.map(s=>W.V(s,y(s)+h+.02,-.12)),.095,'#453a33',0,8);for(const v of[.1,h-.13])tube(pl.map(s=>W.V(s,y(s)+v,-.15)),.013,cs,0,4);
   fin(()=>{const q=Math.round((s1-s0)/.125);for(let i=1;i<q;i++){const s=s0+(s1-s0)*i/q,a=W.V(s,y(s)+.1,-.15),b=W.V(s,y(s)+h-.13,-.15),x=W.V(s+.012,y(s)+.1,-.15),z=W.V(s+.012,y(s)+h-.13,-.15);quad(a,x,z,b,PT,HX(cs));quad(x,a,b,z,PT,HX(cs))}})},
  banc=(M,u,w,k,y,c='#6b4a35')=>{for(const x of[u+.12,u+w-.2])M.b(x,.08,k-.2,k+.2,y,y+.42,HP,'#4a3529');for(const e of[-.2,-.05,.1])M.b(u,w,k+e,k+e+.12,y+.42,y+.46,HP,c);M.b(u,w,k-.26,k-.22,y+.62,y+.82,HP,c)};
 // chevron en pente : yb,yh au bout (k1), za,zh au mur (k0)
 const chev=(M,u,w,k0,k1,yb,yh,l,c,za,zh)=>{const q=(a,b,d,e)=>quad(M.V(...a),M.V(...b),M.V(...d),M.V(...e),l,typeof c==='string'?HX(c):c),x=u+w;q([u,yb,k1],[x,yb,k1],[x,yh,k1],[u,yh,k1]);q([u,za,k0],[u,yb,k1],[u,yh,k1],[u,zh,k0]);q([x,yb,k1],[x,za,k0],[x,zh,k0],[x,yh,k1]);q([x,za,k0],[x,yb,k1],[u,yb,k1],[u,za,k0])};
 const boisP=(M,u,k,y0,y1,c,e=.14)=>M.b(u-e/2,e,k-e/2,k+e/2,y0,y1,HP,c);
 return{
 // --- 818, corps principal : trois niveaux, deux loggias, garage, balcon couvert ; pignon sud-est ---
 e818(){graine(818);const M=av(-.2),O=outils(K,M),{b}=O,pied=u=>li([[0,1467.5],[8,1467.5],[11,1467.35],[14,1467.05],[16.6,1466.75]],u);
  const A1={u:1.92,w:.83,y:1473.42,h:2.1},A2={u:1.9,w:.83,y:1470.8,h:1.95},A0={u:2,w:.8,y:1468.2,h:1.5},S1={u:4.25,w:.72,y:1474.35,h:1.1},S2={u:4.25,w:.7,y:1471.6,h:1.13},L1={u:5.55,w:3.47,y:1473.7,h:2.1},L2={u:5.55,w:3.47,y:1470.98,h:2.05},G={u:6.05,w:2.4,y:1467.5,h:2.15},FA={u:10.6,w:.8,y:1470.72,h:2.05},FB={u:12.95,w:.85,y:1470.7,h:2.1},FC={u:13.08,w:.95,y:1467.98,h:1.72},FD={u:11.6,w:1.5,y:1473.2,h:2.05};
  peau(M,{u0:0,u1:16.6,y0:1466.2,top:u=>u>5.4&&u<9.2?1476.62:haut(M,.18)(u),ho:[A1,A2,A0,S1,S2,L1,L2,G,FA,FB,FC,FD].map(h=>({...h,d:.165,c:'#bda87c'})),s:76,ret:CR,dessin:P=>{crepi(P,0,16.6,1466.2,1477,pied);for(const u of[4.2,4.9,5.3,9.2])P.coul(u,1476.6,.3+rn()*.3,1.1,'#6d5a41',.4);P.tache(4.8,1476.2,.7,.5,'#7a664a',.35);for(const h of[A1,A2,S1,S2,FA,FB])for(const s of[0,h.w])P.coul(h.u+s,h.y,.1,.7,'#7f6e50',.25);P.coul(9.1,1476.4,.25,3,'#8b7752',.2)}});
  // loggias : pleins entre les niveaux, dalles, porte-fenêtre du fond, garde-corps
  for(const[y0,y1]of[[1466.4,1470.98],[1473.03,1473.7],[1475.8,1476.55]])b(5.56,3.45,-1.34,-.17,y0,y1,CREPI,'#bda87c');b(5.5,3.57,-.2,.02,1476.55,1476.62,CIMENT,'#9b8b6c');
  for(const[h,f,c]of[[L1,0,BR],[L2,'#23553f','#3a332c']]){const y=h.y;M.b(6.5,1.5,-1.32,-1.28,y,y+1.95,PT,'#e2e1db');vit(M,6.56,.66,y+.1,1.78,-1.27,.25);vit(M,7.28,.66,y+.1,1.78,-1.27,.55);garde(M,h.u+.01,h.w-.02,.02,.03,y-.02,1.0,c,{f,p:.12});neige(M,h.u+.05,h.w-.1,-.5,-.02,y,.05)}
  X.pots(M,5.75,.4,.12,1472.35,1);X.pots(M,8.2,.5,.12,1472.35,1);para(M,5.35,1472.3,.42,.3);
  for(const h of[A1,A2])pf(M,O,h,{g:1});O.fen(A0.u+.01,A0.w-.02,A0.y+.01,A0.h-.02,-.08,'#dddcd6',{v:1,sd:.3});O.appui(A0.u-.05,A0.w+.1,A0.y,.06,'#b9ab8d');
  for(const h of[S1,S2]){O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,'#e2e1db',{v:1,sd:.4});O.appui(h.u-.05,h.w+.1,h.y,.05,'#b9ab8d')}
  pf(M,O,FA,{g:1,cof:.4});pf(M,O,FB,{g:1,cof:.4});
  // vitrage bas fixe, cadre blanc
  vit(M,FC.u,FC.w,FC.y,FC.h,-.1,.3);cadre(M,FC.u,FC.w,FC.y,FC.h,.06,-.12,-.03,'#e6e5e0');O.appui(FC.u-.05,FC.w+.1,FC.y,.07,'#cfc8b8',.07);
  // porte de garage basculante, nervures verticales
  {const n=24;for(let i=0;i<n;i++)M.b(G.u+.03+(G.w-.06)*i/n,(G.w-.06)/n-.004,-.13,i%2?-.105:-.09,G.y+.02,G.y+G.h-.04,PT,i%2?'#d3d3cf':'#e9e9e6');cadre(M,G.u,G.w,G.y,G.h,.035,-.14,-.07,'#dcdcd8');M.b(G.u+G.w/2-.03,.06,-.09,-.06,G.y+.86,G.y+.92,PT,'#2d2d2d')}
  // coffret et sa plaque, regards au sol
  M.b(10.95,.32,0,.13,1468.35,1468.72,PT,'#dedcd3');M.b(10.92,.38,0,.05,1467.98,1468.32,PT,'#8d9191');
  // descente crème, pied de fonte rouillé et plante, branches de PVC
  descente(M,9.15,.09,1475.6,1468.6);descente(M,9.15,.09,1468.7,1467.3,'#7c3f2a',.065);for(const[u,y]of[[7.1,1470.68],[7.4,1473.42]])tube([M.V(u,y,.09),M.V(8.2,y-.02,.09),M.V(9.12,y-.05,.09)],.045,'#d6cba9',0,8);X.pots(M,8.85,.5,.18,1467.75,[.8,.3,[.55,.85,.4]]);
  descente(M,.12,.12,1475.9,1468.7);descente(M,.12,.12,1468.8,1467.45,'#7c3f2a',.065);
  // balcon couvert de droite : caisson crépi, filet vert, poteaux de bois, avancée du toit
  b(10.35,4.35,0,1.2,1472.8,1473.17,CREPI,'#c3ad80');garde(M,10.37,4.31,0,1.2,1473.17,1.0,BR,{f:'#23553f',p:.12});pas(M,10.35,4.35,0,1.15,1473.17);neige(M,10.5,4.0,.6,1.1,1473.17,.05);
  for(const u of[10.42,14.62])M.b(u-.07,.14,1.06,1.2,1473.0,1475.85,HP,'#6d5646');M.b(10.2,4.7,1.05,1.2,1475.72,1475.88,HP,'#4a3a30');
  pan(M,[10.1,1475.98,1.42],[15.0,1475.98,1.42],[15.0,1476.42,.42],[10.1,1476.42,.42],{des:'#7a6248'});vit(M,FD.u+.05,FD.w-.1,FD.y+.05,FD.h-.1,-.12,.4);cadre(M,FD.u,FD.w,FD.y,FD.h,.06,-.13,-.04,'#e2e1db');M.b(FD.u+FD.w/2-.04,.08,-.13,-.03,FD.y,FD.y+FD.h,PT,'#e2e1db');
  // chevrons, gouttière
  const yt=(u,k)=>K.yR(...M.at(u,k));fin(()=>{for(let u=.15;u<16.5;u+=.95)if((u<5.4||u>9.1))chev(M,u,.1,0,.42,yt(u,.4)-.26,yt(u,.4)-.12,BOIS,'#4b382c',yt(u,0)-.26,yt(u,0)-.12)});
  globe(M,16.5,1475.6,.5,.2);
  // vantail de portail remisé contre le mur
  {const y=1467.5;for(const v of[.08,1.02])M.b(3.35,1.85,.1,.16,y+v,y+v+.09,HP,BR);for(let i=0;i<13;i++)M.b(3.35+i*.146,.075,.12,.15,y+.02,y+1.18,HP,O.va(BR,.15))}
  // --- pignon sud-est : deux balcons empilés entre le nu et la tour ---
  const N=se(16.6),P=outils(K,N),B1={u:4.75,w:1.35,y:1477.25,h:2.05},B2={u:4.75,w:1.35,y:1473.9,h:2.05},B3={u:4.5,w:2,y:1471.2,h:1.25};
  peau(N,{u0:.2,u1:6.75,y0:1466.2,top:haut(N,.18),ho:[B1,B2,B3].map(h=>({...h,d:.165,c:'#bda87c'})),s:76,ret:CR,dessin:Z=>{crepi(Z,.2,6.75,1466.2,1482,()=>1466.8);Z.coul(6.5,1480,.3,3,'#8b7752',.2)}});
  for(const h of[B1,B2]){pf(N,P,h,{v:2,cof:.25});P.b(4.05,2.68,0,1.15,h.y-.22,h.y-.04,CREPI,'#c3ad80');garde(N,4.07,2.64,0,1.15,h.y-.04,1.08,BR,{p:.12});pas(N,4.05,2.68,0,1.1,h.y-.04);neige(N,4.2,2.4,.3,1.1,h.y-.04,.06);para(N,6.45,h.y+1.35,.6,.3)}X.pots(N,4.3,.8,1.2,1475.05,1);
  P.fen(B3.u+.01,B3.w-.02,B3.y+.01,B3.h-.02,-.09,'#dddcd6',{v:2,sd:.3});
  for(const k of[1.0,3.0])N.b(k,.12,0,.42,K.yR(...N.at(k,-.1))-.34,K.yR(...N.at(k,-.1))-.16,HP,'#4b382c')},
 // --- 818, aile nord-ouest : deux fenêtres et un balcon couvert sortant du toit ---
 e818g(){graine(8181);const M=av(-3.4),O=outils(K,M),{b}=O,F1={u:-8.25,w:.8,y:1474.25,h:.95},F2={u:-1.55,w:.83,y:1474.2,h:1.05},D={u:-5.3,w:1.7,y:1473.6,h:2.0};
  peau(M,{u0:-10,u1:0,y0:1473,top:haut(M,.18),ho:[F1,F2,D].map(h=>({...h,d:.165,c:'#bda87c'})),s:70,ret:CR,dessin:P=>crepi(P,-10,0,1473,1477,()=>1473.7)});
  for(const h of[F1,F2]){O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,'#d9d8d2',{v:1,sd:.3});O.appui(h.u-.05,h.w+.1,h.y,.05,'#b9ab8d')}O.fen(D.u+.01,D.w-.02,D.y+.01,D.h-.02,-.09,'#d9d8d2',{v:2,sd:.4});
  b(-5.95,3.05,0,1.05,1473.2,1473.55,CREPI,'#b9a47a');M.b(-5.95,3.05,1.0,1.05,1473.5,1474.5,PT,'#dcdad2');for(const u of[-5.95,-2.95])M.b(u,.05,0,1.05,1473.5,1474.5,PT,'#d2d0c8');M.b(-5.98,3.11,.97,1.08,1474.5,1474.56,HP,'#5b4335');neige(M,-5.85,2.85,.1,.95,1473.55,.06);
  for(const u of[-5.88,-2.97])M.b(u-.06,.12,.93,1.05,1474.5,1476.1,HP,'#5b4335');M.b(-6.6,4.2,.92,1.05,1476.08,1476.24,HP,'#4a382d');
  pan(M,[-6.75,1476.38,1.15],[-2.3,1476.38,1.15],[-2.3,1477.13,-.52],[-6.75,1477.13,-.52]);for(const u of[-5.7,-4.1])poly(M,[[u,1476.62,.75],[u+.65,1476.62,.75],[u+.65,1476.98,-.05],[u,1476.98,-.05]],PT,[.10,.13,.17])},
 // --- 818, annexe basse : porte brune, grille, coffrets, plaque illisible sur les photos (laissée blanche) ---
 e818a(){graine(8182);const M=av(-.7),O=outils(K,M),{b}=O,A=16.6,Z=21.4,Dr={u:18.2,w:1.25,y:1466.55,h:2.28},G={u:16.8,w:1.15,y:1468.6,h:.56};
  peau(M,{u0:A,u1:Z,y0:1466,top:haut(M,.16),ho:[Dr,G].map(h=>({...h,d:.13,c:'#a8956e'})),s:80,ret:CR,dessin:P=>crepi(P,A,Z,1466,1470,()=>1466.7)});
  O.ais(Dr.u+.05,Dr.w-.1,Dr.y+.02,Dr.h-.06,-.07,'#6b4636',.14);cadre(M,Dr.u,Dr.w,Dr.y,Dr.h,.055,-.11,-.02,'#5a3a2d',HP);M.b(Dr.u+.32,.3,-.07,-.062,Dr.y+1.2,Dr.y+1.75,PT,'#dedcd4');M.b(Dr.u+.1,.04,-.07,0,Dr.y+1.0,Dr.y+1.12,PT,'#2c2a28');
  M.b(G.u,G.w,-.12,-.1,G.y,G.y+G.h,HP,'#241c18');fin(()=>{for(let i=0;i<7;i++)M.b(G.u+.03,G.w-.06,-.1,-.04,G.y+.04+i*.073,G.y+.08+i*.073,HP,'#5d4032')});cadre(M,G.u,G.w,G.y,G.h,.04,-.1,-.01,'#4f362a',HP);
  M.b(17.1,.95,0,.2,1467.27,1468.4,PT,'#dfddd3');M.b(17.12,.91,.2,.21,1467.29,1468.38,PT,'#e8e6dd');M.b(20.65,.64,0,.02,1469.16,1469.58,PT,'#d8d5cb');tube([M.V(18.05,1469.35,0),M.V(18.05,1469.4,.18),M.V(18.05,1469.22,.24)],.018,'#3b3937',0,5);
  const N=se(Z);N.b(5.4,.42,0,.2,1468.4,1469.42,PT,'#dfddd3');X.pots(M,21.1,.5,.3,1466.75,[.6,.28,[.6,.8,.42]])},
 // --- 317, corps est : long mur sur la rampe, porche au sud-est sous la croupe, petit pignon au faîte ; porte aussi la rampe et la cour ---
 e317(){graine(317);const M=av(9.95),O=outils(K,M),{b}=O,ra=u=>li([[-32,1467.65],[-27,1467.65],[-24,1467.55],[-20,1467.4],[-18,1467.2],[-16,1467.0],[-14,1466.7],[-12,1466.4],[-10,1466.1],[-8,1465.9],[-6,1465.6],[-4,1465.35],[4,1465.5]],u);
  const F1={u:-13.9,w:.7,y:1468.2,h:2.0};
  peau(M,{u0:-21.4,u1:-9,y0:1465.4,top:haut(M,.18),ho:[{...F1,d:.165,c:'#8d7d5d'}],s:76,ret:CR,dessin:P=>{crepi(P,-21.4,-9,1465.4,1472,ra);for(let u=-21;u<-9;u+=.4)P.tache(u,ra(u)+.45,.4,.45,'#756b5a',.3)}});
  vit(M,F1.u,F1.w,F1.y,F1.h,-.14,.6);cadre(M,F1.u,F1.w,F1.y,F1.h,.05,-.15,-.06,'#4a382c',HP);O.appui(F1.u-.08,F1.w+.16,F1.y,.07,'#c2ae83',.09);for(const u of[-16.9,-16.45])M.b(u,.09,0,.12,1470.95,1471.03,PT,'#3a332c');
  const yt=(u,k)=>K.yR(...M.at(u,k));fin(()=>{for(let u=-21.2;u<-9;u+=1.05)chev(M,u,.12,0,.46,yt(u,.45)-.28,yt(u,.45)-.12,BOIS,'#4b382c',yt(u,0)-.28,yt(u,0)-.12)});
  // façade sud-est sous le porche
  const N=se(-9),R2=outils(K,N),W1={u:-9.4,w:2.2,y:1467.95,h:1.85},D1={u:-6.55,w:1.05,y:1467.55,h:2.15};
  peau(N,{u0:-9.95,u1:1.1,y0:1465.3,top:()=>1471.4,ho:[W1,D1].map(h=>({...h,d:.165,c:'#bda87c'})),s:70,ret:CR,dessin:P=>{crepi(P,-9.95,1.1,1466.8,1471.5,()=>1467.5);P.bo(-10,1470.4,12,1.2,'#a08c66',.35)}});
  N.b(W1.u+.05,W1.w-.1,-.13,-.1,W1.y+.05,W1.y+W1.h-.1,PT,'#6d1a24');cadre(N,W1.u,W1.w,W1.y,W1.h,.05,-.13,-.04,'#cfcabd');
  vit(N,D1.u+.1,D1.w-.2,D1.y+.1,D1.h-.2,-.1,.4);cadre(N,D1.u,D1.w,D1.y,D1.h,.1,-.13,-.03,'#e2e1db');N.b(D1.u+.1,D1.w-.2,-.11,-.05,D1.y+.85,D1.y+.95,PT,'#e2e1db');fin(()=>{for(const[u,y,w,h]of[[.3,1.3,.3,.42],[.62,1.32,.2,.28],[.34,.45,.3,.22]])N.b(D1.u+u,w,-.095,-.09,D1.y+y,D1.y+y+h,PT,'#dfe0dc')});
  // souche sculptée et banc sous le porche
  tube([N.V(-4.3,1467.5,.45),N.V(-4.32,1467.9,.45),N.V(-4.25,1468.15,.5),N.V(-4.4,1468.4,.48)],.17,'#7a5336',0,9);tube([N.V(-4.6,1468.38,.48),N.V(-4.3,1468.5,.48),N.V(-4.0,1468.42,.48)],.09,'#87603f',0,8);banc(N,-3.7,2.1,.4,1467.5);
  for(const[k,c]of[[9.85,'#4a3226'],[7.63,'#4a3226'],[3.84,'#6e4531'],[1.76,'#7a4a30']])boisP(N,-k,1.7,1467.4,1469.72,c);N.b(-10.2,12,1.62,1.78,1469.66,1469.82,HP,'#4a382c');fin(()=>{for(let k=-10;k<1.5;k+=.8)chev(N,k,.09,0,2.2,1469.72,1469.84,HP,'#54402f',1471.4,1471.52)});
  // petit pignon crème au bout du faîte
  {const y0=1475.92,p=.83,a=-14.25,h=2.6;poly(E,[[a,y0-.35,2.3-h],[a,y0-.35,2.3+h],[a,1477.98,2.3],[a,1477.98,2.3]],PL,'#d3c6a4');for(const s of[-1,1]){const q=[[a+.35,1475.75,2.3+s*(h+.22)],[a+.35,1478.02,2.3],[-17.2,1478.02,2.3],[-17.2,1475.75,2.3+s*(h+.22)]];poly(E,q,ME,TO);const w=q.map(v=>E.V(v[0],v[1]+.1,v[2]));s>0?quad(w[3],w[0],w[1],w[2],SN,NE):quad(w[0],w[3],w[2],w[1],SN,NE);poly(E,[[a+.35,1475.55,2.3+s*(h+.22)],[a+.35,1477.82,2.3],[a+.35,1478.04,2.3],[a+.35,1475.77,2.3+s*(h+.22)]],HP,'#3c322d')}}
  // trois fenêtres de toit sur la croupe, la dernière entrouverte
  for(const[k,o]of[[6.58,0],[4.1,0],[2.02,.22]]){const f=u=>1469.75-.83*(u+6.8)+.07,a=-9.75,c=-10.35,w=.36;poly(E,[[a,f(a)+o,k+w],[a,f(a)+o,k-w],[c,f(c),k-w],[c,f(c),k+w]],PT,[.16,.2,.25]);for(const s of[-w-.05,w])E.b(c-.03,a-c+.06,k+s,k+s+.05,f(c)-.06,f(c)+.05,PT,'#33363a',f(a)-.06,f(a)+.05)}
  // --- rampe : mur de moellons au-dessus de l'avenue, chaperon de ciment, garde-corps à main courante de bois ---
  const W=chaine(E,[[-31.4,10.25],[-29.6,12.3],[-28.1,14.2],[-26.6,15.9],[-24,15.8],[-22,15.6],[-20,15],[-17,14.3],[-15,13.7],[-13,13.4],[-11,13.2],[-9,13],[-7.5,12.6],[-5.6,12.2]]),u_=s=>W.uk(s)[0],top=s=>ra(u_(s))+.1,ru=s=>{const u=u_(s);return u<-26.6?li([[-31.4,1467],[-29.6,1465.9],[-28.1,1464.6],[-26.6,1463.6]],u):li([[-26.6,1463.6],[-25,1463.55],[-20,1463.9],[-15,1464.2],[-10,1464.6],[-6,1464.95],[-5,1465.1]],u)},bas=s=>ru(s)-.4;
  {const n=Math.ceil(W.L/.7),k=lin('#8f8779');for(let i=0;i<n;i++){const a=W.L*i/n,c=W.L*(i+1)/n;Q(W.V(a,bas(a)),W.V(c,bas(c)),W.V(c,top(c)-.1),W.V(a,top(a)-.1),CIMENT,sc(k,.9+.15*rn()));for(const[e0,e1,y]of[[-.36,.07,0]]){const z=sc(lin('#a39c8e'),.9+.18*rn());Q(W.V(a,top(a)-.12,e1),W.V(c,top(c)-.12,e1),W.V(c,top(c),e1),W.V(a,top(a),e1),CIMENT,z);Q(W.V(a,top(a),e1),W.V(c,top(c),e1),W.V(c,top(c),e0),W.V(a,top(a),e0),CIMENT,z);const h=.08;quad(W.V(a,top(a)+h,e1),W.V(c,top(c)+h,e1),W.V(c,top(c)+h,e0),W.V(a,top(a)+h,e0),SN,NE)}}
   litee(W,0,W.L,bas,s=>top(s)-.12,.36,['#7f786d','#8b8374','#6f6a63','#94866f','#857a68','#9a917f'],.05);rampe(W,.15,W.L-.1,top,1.0)}
  X.choc(E,[...[[-31.4,10.25],[-28.1,14.2],[-26.6,15.9],[-22,15.6],[-20,15],[-17,14.3],[-13,13.4],[-9,13],[-5.6,12.2]]],1462,1468.7);
  // bande d'enrobé jusqu'au mur
  {const n=Math.ceil(W.L/.7);for(let i=0;i<n;i++){const a=W.L*i/n,c=W.L*(i+1)/n,y=s=>ra(u_(s))+.03;const q=[W.V(a,y(a),-.3),W.V(c,y(c),-.3),W.V(c,y(c),-2.4),W.V(a,y(a),-2.4)];quad(...q,11,sc(lin('#7b7871'),.94+.1*rn()));if(u_(a)>-26.6){const[u0,k0]=W.uk(a),[u1,k1]=W.uk(c);pas(E,u0,Math.max(.1,u1-u0),(k0+k1)/2-2.4,(k0+k1)/2-.25,(y(a)+y(c))/2)}}}
  // dallage de la cour, jusqu'au mur
  sol(E,-8.95,1.6,6.6,8.98,()=>1467.47,'#7b7871');pas(E,-8.95,10.5,6.6,8.98,1467.47);for(let i=0;i<4;i++){const u=1.6+i*.38,z=8.95-i*.8;sol(E,u,u+.38,4.6,z-.45,()=>1467.47,'#7b7871',11,1.5)}
  // --- cour : mur crépi au-dessus de la rampe, reprise de ciment, coulures ; retour vers le portail ---
  const C=av(9.25),yc=1467.52,mur=(S,L,y0,des)=>{peau(S,{u0:S===C?-7.6:0,u1:S===C?1.75:L,y0,dr:.24,top:()=>yc,s:72,ret:CR,dessin:des});};
  const taches=(P,a,z)=>{P.bo(a-1,1463,z-a+2,6,CR);P.use(a,z,1465,1467.6,'#a08a5e','#ddcda3',.9);for(let u=a;u<z;u+=.22){P.coul(u,yc,.06+rn()*.16,.5+rn()*1.3,'#4d463a',.28);P.tache(u,yc-.05,.2,.12,'#5a5143',.3)}};
  mur(C,0,1465.0,P=>{taches(P,-7.6,1.75);P.chute([[-7.35,yc],[-6.55,yc],[-6.5,1467.0],[-6.8,1466.75],[-7.0,1466.35],[-7.15,1466.8],[-7.35,1467.1]],'#a3a099',.04);P.fend(1.1,yc,1.9,-1.45,.012)});C.b(-7.6,9.35,-.26,-.02,1465,yc,CREPI,'#bda87c');C.b(-7.62,9.4,-.27,.02,yc,yc+.03,CIMENT,'#a79c86');
  const Rt=seg(E,[1.75,9.25],[3.2,6.3]);mur(Rt,Rt.L,1465.3,P=>taches(P,0,Rt.L));Rt.b(0,Rt.L,-.26,-.02,1465.3,yc,CREPI,'#bda87c');Rt.b(0,Rt.L,-.27,.02,yc,yc+.03,CIMENT,'#a79c86');
  {const w=chaine(E,[[-7.55,9.25],[1.7,9.25]]),z=chaine(E,[[1.75,9.25],[3.15,6.4]]);rampe(w,.05,w.L,()=>yc+.03,1.12);rampe(z,.05,z.L-.05,()=>yc+.03,1.12);neige(C,-7.55,9.2,-.24,0,yc+.03,.07)}
  // bout de mur contre la maison, plus haut
  {const S=av(9.5);S.b(-9,1.45,-.26,0,1465.2,1468.02,CREPI,CR);S.b(-9,1.47,-.28,.02,1468.02,1468.06,CIMENT,'#a79c86');garde(S,-8.95,1.35,-.15,-.12,1468.06,.95,'#7a5636',{p:.125})}
  X.choc(E,[[-9,9.4],[1.75,9.25],[3.2,6.3]],1464.5,1468.8);
  // portail de fer brun à deux vantaux, fermé, du mur de la cour au pied du 818
  {const S=seg(E,[3.2,6.3],[3.1,.3]),c='#69493a',y=u=>1467.02+.055*u,n=2;for(const u of[0,S.L-.12])S.b(u,.12,-.06,.06,1466.4,1468.55,ME,c);const l=(S.L-.3)/n;for(let j=0;j<n;j++){const a=.14+j*(l+.02);for(const[u,w]of[[a,.07],[a+l-.07,.07]])S.b(u,w,-.03,.03,y(u)+.05,y(u)+1.28,ME,c);for(const v of[.05,1.21])S.b(a,l,-.03,.03,y(a)+v,y(a)+v+.07,ME,c,y(a+l)+v,y(a+l)+v+.07);for(let i=1;i<18;i++){const u=a+l*i/18;S.b(u-.02,.04,-.018,.018,y(u)+.1,y(u)+1.22,ME,c)}}X.choc(E,[[3.2,6.3],[3.1,.3]],1466,1468.6)}},
 // --- 317, corps ouest : garage, balcon couvert, fenêtres fleuries ---
 e317o(){graine(3171);const M=av(10),O=outils(K,M),{b}=O,A=-31.6,Z=-20.9,F1={u:-30.15,w:.8,y:1471.55,h:1.28},F2={u:-26.85,w:.7,y:1471.55,h:1.25},F3={u:-22.25,w:.68,y:1468.3,h:1.87},G={u:-25.6,w:1.8,y:1467.65,h:2.4},D={u:-24.6,w:1.5,y:1471.1,h:2.05};
  peau(M,{u0:A,u1:Z,y0:1465.8,top:haut(M,.18),ho:[F1,F2,F3,G,D].map(h=>({...h,d:.165,c:'#b5a077'})),s:76,ret:CR,dessin:P=>{crepi(P,A,Z,1465.8,1475,()=>1467.7);const o=[];let u=-29.3,y=1471.5;o.push([u,y]);for(let i=0;i<14;i++){u+=.2;y-=.02+.035*rn();o.push([u,y])}P.trait(o,.02,'#6b5b43',.6);P.bo(-26.3,1471,5.4,4,'#a9a59b',.55);P.bo(-26.95,1468.5,.35,.6,'#ddd8c8')}});
  for(const h of[F1,F2]){M.b(h.u+.04,h.w-.08,-.12,-.08,h.y+.35,h.y+h.h-.04,PT,'#dfe0dd');O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.1,'#e2e1db',{v:1,sd:.3});O.appui(h.u-.07,h.w+.14,h.y,.09,'#c2b28d',.07);X.pots(M,h.u+.08,h.w-.16,.04,h.y+.14,1)}
  O.fen(F3.u+.01,F3.w-.02,F3.y+.01,F3.h-.02,-.1,'#dddcd6',{v:1,sd:.3});O.appui(F3.u-.07,F3.w+.14,F3.y,.06,'#c2b28d',.07);
  for(let i=0;i<18;i++)M.b(G.u+.02+(G.w-.04)*i/18,(G.w-.04)/18-.004,-.13,i%2?-.11:-.095,G.y+.02,G.y+G.h-.03,PT,i%2?'#cfd1cf':'#e4e5e3');cadre(M,G.u,G.w,G.y,G.h,.04,-.14,-.06,'#d8d8d3');
  O.fen(D.u+.01,D.w-.02,D.y+.01,D.h-.02,-.1,'#8a7a68',{v:2,sd:.4});
  // balcon : dalle, garde-corps noir et filet, fleurs, parabole ; le toit avance au-dessus
  b(-26.1,4.3,0,1.0,1470.88,1471.06,CREPI,'#b7a179');garde(M,-26.08,4.26,0,1.0,1471.06,1.05,'#26241f',{f:'#1f4a3a'});pas(M,-26.1,4.3,0,1,1471.06);neige(M,-26,4.1,.5,.95,1471.06,.05);for(const u of[-25.8,-24.6,-23.2])X.pots(M,u,.5,1.02,1472.15,1);para(M,-21.95,1472.9,.75,.34);
  const yt=(u,k)=>K.yR(...M.at(u,k));pan(M,[-26.5,yt(-24,.5)-.78*1.2,1.7],[-21.0,yt(-24,.5)-.78*1.2,1.7],[-21.0,yt(-24,.5)+.02,.5],[-26.5,yt(-24,.5)+.02,.5]);for(const u of[-26.2,-21.4])chev(M,u,.12,0,1.5,yt(-24,1.5)-.34,yt(-24,1.5)-.2,BOIS,'#4b382c',yt(-24,0)-.34,yt(-24,0)-.2);
  fin(()=>{for(let u=-31.3;u<-26.6;u+=1.1)chev(M,u,.14,0,.46,yt(u,.45)-.3,yt(u,.45)-.12,BOIS,'#4b382c',yt(u,0)-.3,yt(u,0)-.12)});globe(M,-30.6,1473.65,.5,.28);
  // pignon ouest : grille d'aération noire
  const N=no(A);peau(N,{u0:1.6,u1:10,y0:1465.8,top:haut(N,.18),ho:[{u:8.8,w:.5,y:1469.5,h:.63,d:.12,c:'#6d614b',fond:'#1c1a18'}],s:60,ret:CR,dessin:P=>crepi(P,1.6,10,1465.8,1475,u=>li([[1,1470],[6,1468.6],[10,1466.8]],u))});fin(()=>{for(let i=0;i<6;i++)N.b(8.82,.46,-.1,-.05,1469.55+i*.095,1469.59+i*.095,PT,'#2b2826')})},
 // --- 1398 : préau entre les deux maisons, portes vitrées sous l'avant-toit ---
 e1398(){graine(1398);const M=av(-1.1),O=outils(K,M),{b}=O,Y=1467.5,D1={u:-7.65,w:1.05,y:Y,h:2.45},W1={u:-5.5,w:1.2,y:1468.55,h:1.45},D2={u:-4.3,w:1.56,y:Y,h:2.5},D3={u:-2.25,w:1.37,y:Y,h:2.8};
  peau(M,{u0:-9,u1:0,y0:1467.1,top:haut(M,.18),ho:[D1,W1,D2,D3].map(h=>({...h,d:.165,c:'#b5a077'})),s:76,ret:CR,dessin:P=>{crepi(P,-9,0,1467.1,1472,()=>Y);P.bo(-9.5,1470.6,10,1.6,'#a08c66',.3)}});
  const pv=(h,c,n)=>{const w=h.w/n;for(let i=0;i<n;i++){vit(M,h.u+w*i+.08,w-.16,h.y+.1,h.h-.2,-.1,.35);cadre(M,h.u+w*i,w,h.y,h.h,.085,-.13,-.03,c);M.b(h.u+w*i+.08,w-.16,-.12,-.04,h.y+.88,h.y+.98,PT,c)}};
  pv(D1,'#3f3a38',1);pv(D2,'#e2e1db',2);pv(D3,'#4a3029',1);M.b(W1.u+.05,W1.w-.1,-.12,-.09,W1.y+.55,W1.y+W1.h-.05,PT,'#8e1f2a');vit(M,W1.u+.05,W1.w-.1,W1.y+.05,.5,-.1,.3);cadre(M,W1.u,W1.w,W1.y,W1.h,.05,-.13,-.04,'#c9c4b8');
  fin(()=>{for(const[u,y,w,h,c]of[[D1.u+.35,Y+1.35,.32,.42,'#e3e4e0'],[D1.u+.4,Y+.6,.3,.25,'#cfd6da'],[D2.u+1.0,Y+1.4,.3,.4,'#e3e4e0']])M.b(u,w,-.09,-.085,y,y+h,PT,c)});
  M.b(-6.35,.4,0,.14,1469.0,1469.42,PT,'#d9d8d2');M.b(-5.88,.22,0,.02,1469.02,1469.35,PT,'#b8683a');banc(M,-6.4,1.45,.4,Y);
  // poteaux de bois rouge, sablière, chevrons, lame de rive
  for(const u of[-7.0,-4.7,.2])boisP(M,u,2.3,Y-.1,1469.72,'#7b4630',.15);M.b(-7.3,7.75,2.2,2.36,1469.66,1469.83,HP,'#5b4030');const yt=(u,k)=>K.yR(...M.at(u,k));fin(()=>{for(let u=-6.8;u<.6;u+=.85)chev(M,u,.09,0,2.45,yt(u,2.4)-.24,yt(u,2.4)-.12,BOIS,'#5a4231',yt(u,0)-.24,yt(u,0)-.12)});
  tube([M.V(-1.15,Y,1.9),M.V(-1.15,Y+.25,1.9),M.V(-1.15,Y+.45,1.9)],.24,'#8d8a80',0,12);X.pots(M,-1.35,.4,1.9,Y+.75,[.7,.32,[.6,.85,.45]]);
  M.b(-7.3,7.3,-.05,2.5,Y-.3,Y+.02,CIMENT,'#8d8676');pas(M,-7.3,7.3,0,2.5,Y+.02);
  // fenêtre de toit à droite
  {const a=1.1,c=.45,u=-1.6;poly(M,[[u,yt(u,a)+.06,a],[u+.7,yt(u,a)+.06,a],[u+.7,yt(u,c)+.06,c],[u,yt(u,c)+.06,c]],PT,[.15,.19,.24])}},
 // --- 2415 : salle des fêtes, deux pyramides de panneaux clairs aux pointes tombantes, entrée au sud-est ---
 e2415(){graine(2415);const S=repere([3099.62,-1470.31],[.821,-.571]),O=outils(K,S),Y=1464.65,P=.62,BL='#d3d5d2',MA='#6d636b',BE='#b9b5a8';
  // pan : dans le repère d'un sommet (a,b), face i tournée de i quarts de tour ; hors tout h, pointe abaissée à gauche
  const pyr=(a,b,ya,faces)=>{for(const i of faces){const c=[1,0,-1,0][i],s=[0,1,0,-1][i],T=(x,z,e=0)=>S.V(a+x*c+z*s,ya-P*z+e,b-x*s+z*c),pts=[[0,0],[-5.1,5.1],[-3,7.4],[.1,5.1],[5.1,5.1]],f=lin(BL);
    const t=(p,q,r,l,k,e)=>{const A=T(...p,e),B=T(...q,e),C=T(...r,e),M_=C.map((v,j)=>(v+A[j])/2);quad(A,B,C,M_,l,k)};
    for(const[e,l,k]of[[0,ME,HX(BL)],[.1,SN,NE]]){t(pts[0],pts[1],pts[2],l,k,e);t(pts[0],pts[2],pts[3],l,k,e);t(pts[0],pts[3],pts[4],l,k,e)}
    // sous-face et rives
    for(const[p,q]of[[2,1],[3,2],[4,3]])t(pts[0],pts[p],pts[q],HP,HX('#8b8678'),-.14);for(let j=1;j<4;j++){const A=pts[j],B=pts[j+1];quad(T(...A,-.2),T(...B,-.2),T(...B,.01),T(...A,.01),PT,HX('#c4c6c4'));quad(T(...B,-.2),T(...A,-.2),T(...A,.01),T(...B,.01),PT,HX('#a9aaa6'))}
    // joints des panneaux : lignes de niveau et joints biais
    fin(()=>{const L=(x0,z0,x1,z1,w,k,h=.014)=>{const dx=x1-x0,dz=z1-z0,n=Math.hypot(dx,dz)||1,q=-dz/n*w,r=dx/n*w;quad(T(x0+q,z0+r,h),T(x1+q,z1+r,h),T(x1-q,z1-r,h),T(x0-q,z0-r,h),PT,k);quad(T(x1+q,z1+r,h),T(x0+q,z0+r,h),T(x0-q,z0-r,h),T(x1-q,z1-r,h),PT,k)},k=HX('#a3a6a4');for(let z=.6;z<7.3;z+=.62){let x0=-z,x1=z;if(z>5.1){x0=-5.1+(z-5.1)*2.1/2.3;x1=.1-(z-5.1)*3.1/2.3}if(x1-x0>.1)L(x0,z,x1,z,.012,k)}for(let j=0;j<11;j++){const x=-4.7+j*.92;for(let z=Math.max(.7,Math.abs(x)+.1),n=0;z<5.0;z+=.62,n++)L(x+.2,z,x-.2,Math.min(5.1,z+.62),.009,k)}});
    // arêtier mauve
    {const w=.09,q=(x,z,d)=>T(x+d,z-d*0,.03);quad(q(5.1,5.1,-w*1.4),q(5.1,5.1,w*.2),q(0,.02,w*.2),q(0,.02,-w*1.4),PT,HX(MA));quad(q(5.1,5.1,w*.2),q(5.1,5.1,-w*1.4),q(0,.02,-w*1.4),q(0,.02,w*.2),PT,HX(MA));const v=(x,z,d)=>T(-x-d,z,.03);quad(v(5.1,5.1,w*.2),v(5.1,5.1,-w*1.4),v(0,.02,-w*1.4),v(0,.02,w*.2),PT,HX(MA));quad(v(5.1,5.1,-w*1.4),v(5.1,5.1,w*.2),v(0,.02,w*.2),v(0,.02,-w*1.4),PT,HX(MA))}}};
  pyr(4.6,-5.3,1470.45,[0,1,2,3]);pyr(-.1,-10.2,1470.6,[0,1,2,3]);
  // murs clairs reculés sous le toit
  const k0=-.75,X0=4.5,X1=9.4;S.b(X0,X1-X0,-2.4,k0,1464.2,1467.05,CREPI,'#8d887b');S.b(X1-.02,.12,-6.0,k0,1464.2,1467.1,CREPI,BE);S.b(1.55,2.95,-2.3,-2.12,1464.2,1467.9,CREPI,'#c9c6bc');S.b(X0-.1,.1,-2.3,k0,1464.2,1467.1,HP,'#2d2623');
  // recoin sombre de gauche : persienne brune, coffret, panneau blanc
  for(let i=0;i<14;i++)S.b(3.5,.75,-2.12,-2.06+(i%2)*.02,Y+.05+i*.165,Y+.18+i*.165,HP,O.va('#5a4032'));S.b(2.7,.75,-2.12,-2.07,Y+.05,Y+2.2,PT,'#c3c1b9');S.b(2.95,.3,-2.07,-1.9,Y+1.05,Y+1.45,PT,'#2b2a2a');S.b(2.98,.24,-2.07,-1.9,Y,Y+1.0,PT,'#77736a');
  // entrée : double porte brune, bâti d'acier, vitrages étroits, tableau d'affichage, persiennes
  {const u=X0,w=2.2;S.b(u,X1-u,k0-.05,k0+.02,Y-.2,1467.0,PT,'#3a322d');for(const[a,c]of[[.3,.8],[1.12,.8]]){S.b(u+a,c,k0,k0+.06,Y+.03,Y+2.1,HP,O.va('#7a4a30',.08));fin(()=>{for(const v of[.03,1.02,2.05])S.b(u+a,c,k0+.06,k0+.066,Y+v,Y+v+.03,PT,'#5d3a28')})}for(const x of[0,.24,1.09,1.93,2.14])S.b(u+x,.06,k0,k0+.09,Y,Y+2.2,PT,'#8f9492');S.b(u,w,k0,k0+.09,Y+2.12,Y+2.2,PT,'#8f9492');for(const x of[.07,1.99])vit(S,u+x,.16,Y+.9,1.2,k0+.05,.5);S.b(u+1.75,.05,k0+.06,k0+.13,Y+.95,Y+1.1,PT,'#33302e');
   S.b(u+2.3,1.6,k0,k0+.07,Y+.05,Y+1.92,PT,'#d5d3ca');S.b(u+2.3,1.6,k0,k0+.1,Y+1.95,Y+2.2,HP,'#3b2a26');ens(S,4,u+2.34,1.52,Y+1.97,Y+2.18,k0+.106,'esal');fin(()=>{for(const[x,y,a,h,c]of[[2.4,1.4,.28,.36,'#a83a34'],[2.42,.95,.26,.38,'#cfd2c4'],[2.72,.92,.3,.44,'#c5cbe0'],[3.05,.9,.34,.42,'#3f9fae'],[3.08,1.42,.22,.32,'#d9dcdc']])S.b(u+x,a,k0+.07,k0+.075,Y+y,Y+y+h,PT,c)});
   for(let i=0;i<17;i++)S.b(u+4.0,.76,k0,k0+.05+(i%2)*.025,Y+.05+i*.126,Y+.15+i*.126,HP,O.va('#6a5242'));S.b(X1-.16,.18,k0-.02,k0+.12,Y-.1,1467.0,HP,'#54423a');S.b(X0-.1,X1-X0+.4,k0+.05,k0+.62,1466.92,1467.02,HP,'#4b3e37')}
  // rampe de ciment devant la porte, banc de rondins, jardinières de planches
  {const z=k0+.1;poly(S,[[4.3,Y+.0,z+1.5],[7.0,Y+.0,z+1.5],[6.8,Y+.14,z],[4.5,Y+.14,z]],CIMENT,'#aba597')}
  S.b(1.3,2.2,2.1,2.55,Y+.42,Y+.52,HP,'#8b735a');for(const u of[1.7,2.9])tube([S.V(u,Y+.21,2.0),S.V(u,Y+.21,2.33),S.V(u,Y+.21,2.65)],.2,'#7a6450',0,10);neige(S,1.35,2.1,2.12,2.53,Y+.52,.07);
  // conduit de tôle au-dessus de la porte latérale, tôle brunie par la fumée
  tube([S.V(9.75,1467.1,-5.6),S.V(9.75,1468.2,-5.6),S.V(9.75,1469.1,-5.6)],.09,'#8e9293',0,9);S.b(9.6,.3,-5.75,-5.45,1469.12,1469.16,PT,'#8e9293');poly(S,[[10.3,1466.98,-4.9],[10.3,1466.98,-6.1],[8.9,1467.85,-6.1],[8.9,1467.85,-4.9]],PT,'#5b4a3f');
  // muret bas du talus et mât blanc
  {const A=seg(S,[10.8,5.5],[19.5,8.6]);for(let u=0;u<A.L;u+=1.2){const w=Math.min(1.18,A.L-u),g=K.hAt(...A.at(u+w/2,.2));roche(K,A,u,u+w,-.12,.1,g-.3,g+.17,CIMENT,sc(lin('#a59c89'),.85+.25*rn()),.03,.015)}}
  {const p=[11.6,3.2],g=K.hAt(...S.at(...p));tube([S.V(p[0],g-.2,p[1]),S.V(p[0],g+3,p[1]),S.V(p[0],g+6.2,p[1])],.055,'#d6d8d6',0,8)}
  X.choc(S,[[X0,k0],[X1,k0],[X1,-6]],1464,1467);X.choc(S,[[1.55,-2.2],[X0,-2.2],[X0,k0]],1464,1467)},
 // --- 272 : deux garages roses au bord de l'avenue, pignon de bois de la voisine, haie, portillon ; panneau de directions du talus en face ---
 e272(){graine(272);const S=repere([3135.79,-1448.03],[-11.18,-4.05]),O=outils(K,S),{b}=O,RO='#c9ab98',Y=1461.75,g=(u,k)=>K.hAt(...S.at(u,k));
  // S : vu de l'avenue, u de gauche (est) à droite, k vers l'avenue ; garage est de 0 à 6, garage ouest en retrait
  const porte=(u,w,y,h,k,d)=>{const n=16;for(let i=0;i<n;i++)S.b(u+.05+(w-.1)*i/n,(w-.1)/n-.005,k-.05,k+(i%2?.0:.012),y+.02,y+h-.05,PT,i%2?'#d6d3c8':'#e2dfd5');cadre(S,u,w,y,h,.06,k-.05,k+.05,'#cfcabd');S.b(u+w*.5-.05,.1,k,k+.05,y+.8,y+.86,PT,'#33302d');if(d){const c=u+w*.45,z=y+1.35,D=(r,e,q)=>{for(let j=0;j<16;j++){const a=j/16*Math.PI*2,f=(j+1)/16*Math.PI*2,V=(t,x)=>S.V(c+Math.cos(t)*x,z+Math.sin(t)*x,k+e);quad(V(a,r),V(f,r),V(f,0),V(f,0),PT,HX(q));quad(V(f,r),V(a,r),V(a,0),V(a,0),PT,HX(q))}};D(.2,.03,'#a8262b');D(.155,.036,'#2a4a86');fin(()=>poly(S,[[c-.13,z+.09,k+.042],[c-.09,z+.13,k+.042],[c+.13,z-.09,k+.042],[c+.09,z-.13,k+.042]],PT,'#a8262b'))}};
  const h1=1464.45;b(.35,.95,-1.75,-.05,Y-.5,h1,CREPI,RO);b(3.35,2.4,-1.75,-.05,Y-.5,h1,CREPI,RO);b(.35,5.4,-1.75,-.05,Y+2.2,h1,CREPI,RO);S.b(1.3,2.05,-.52,-.4,Y,Y+2.2,PT,'#39332f');porte(1.3,2.05,Y,2.2,-.24,1);b(1.2,4.7,-.4,.55,g(3,.8)-.4,Y+.03,CIMENT,'#9b958a');pas(S,1.2,4.7,-.4,.55,Y+.03);
  S.b(0,6.1,.0,.09,1464.62,1464.8,HP,'#7a4a38');tube([S.V(-.1,1464.72,.16),S.V(6.1,1464.68,.16)],.06,'#8b8f91',1);tube([S.V(.2,1464.7,.16),S.V(.25,1464.4,.05),S.V(.25,1463.9,.03),S.V(.25,1461.8,.03)],.04,'#8b8f91',0,8);
  b(5.75,.7,-1.75,-1.15,Y-.5,1464.1,CREPI,RO);b(8.65,2.3,-1.75,-1.15,Y-.5,1464.1,CREPI,RO);b(6.0,4.95,-1.75,-1.15,Y+2.05,1464.1,CREPI,RO);S.b(6.45,2.2,-1.62,-1.5,Y,Y+2.05,PT,'#39332f');porte(6.45,2.2,Y,2.05,-1.34,0);X.pots(S,8.9,1.7,-.8,Y+1.1,[2.3,.55,[.45,.6,.35]]);
  // --- façade nord de la maison voisine (Sidéral) : bardage brun en pignon, enduit rosé, fenêtre grillagée, lucarne ---
  {const N=repere([3144.61,-1438.64],[-15.83,-5.82]),P=outils(K,N),yb=1465.65,L=16.8,u0=1.1,ap=8.75,yt=u=>1467.95-.27*Math.abs(u-ap);
   for(let u=u0;u<L-.05;u+=.16){const y1=yt(u+.08)-.12;if(y1>yb)N.b(u+.003,.154,.02,.05+rn()*.006,yb,y1,HP,P.va('#5a3a2c',.25))}N.b(u0,L-u0,.02,.075,yb-.06,yb+.02,HP,'#4a3026');
   N.b(8.75,.8,.05,.075,1466.05,1466.6,PT,[.05,.06,.07]);cadre(N,8.7,.9,1466.0,.65,.06,.05,.11,'#3f2c24',HP);const w={u:4.7,w:.85,y:1464.8,h:.88};vit(N,w.u,w.w,w.y,w.h,.03,.4);cadre(N,w.u,w.w,w.y,w.h,.06,.0,.06,'#5a4335',HP);P.appui(w.u-.08,w.w+.16,w.y,.1,'#c9b5a4',.06);fin(()=>{for(let i=0;i<7;i++)tube([N.V(w.u-.05+i*.158,w.y+.95,.08),N.V(w.u-.05+i*.158,w.y+.3,.12),N.V(w.u-.05+i*.158,w.y+.05,.2),N.V(w.u-.05+i*.158,w.y-.02,.1)],.009,'#2a2725',0,4);for(const y of[.12,.9])N.b(w.u-.07,1.0,.09,.115,w.y+y,w.y+y+.02,PT,'#2a2725')});tube([N.V(7.0,1465.5,.05),N.V(7.0,1464.6,.05),N.V(7.0,1463.6,.05)],.014,'#8d7a6c',0,4)}
  // jardin : haies taillées, pilier rose, portillon et barrière bruns, filet vert
  {const N=repere(S.at(0,0),[-S.D[0],-S.D[1]]),k0=.35,F=(u,k)=>[u,-k];// N : u vers l'est le long de l'avenue ; k compté vers le jardin par -k
   const G=(u,w,e0,e1,y0,y1,l,c)=>S.b(-u-w,w,e0,e1,y0,y1,l,c),y=u=>g(-u,-.2);G(5.6,.42,-.2,.22,y(5.8)-.2,y(5.8)+1.35,CREPI,RO);G(5.54,.54,-.26,.28,y(5.8)+1.35,y(5.8)+1.44,CIMENT,'#cdc4b4');G(5.7,.26,.22,.36,y(5.8)+.75,y(5.8)+1.15,PT,'#26272a');
   for(const[a,w]of[[6.1,.95],[2.75,2.8]]){const q=y(a+w/2);for(const v of[.35,.85])G(a,w,-.03,.03,q+v,q+v+.1,HP,'#4a3329');const n=Math.round(w/.2);for(let i=0;i<n;i++)G(a+w*i/n+.03,.11,.0,.05,q+.08,q+1.0,HP,O.va('#4f372b'))}G(2.75,2.8,-.1,-.07,y(4)+.2,y(4)+1.2,PT,'#2e8a63')}
  X.choc(S,[[-7.1,0],[-.1,0]],1460,1463);
  // panneau de directions, en face, sur le talus
  {const p=[-6.4,9.3],D=repere(S.at(...p),[-S.D[0],-S.D[1]]),y=K.hAt(...D.at(0,0)),w=1.36,z=y+.55;for(const s of[-w/2-.1,w/2])D.b(s,.1,-.05,.05,y-.3,z+1.15,HP,'#4a332a');for(const s of[-1,1])D.b(-w/2,w,-.02,.02,z+(s<0?0:.48),z+(s<0?.47:.95),PT,'#4a3229');ens(D,2,-w/2+.01,w-.02,z+.485,z+.945,.026,'edi1');ens(D,2,-w/2+.01,w-.02,z+.005,z+.465,.026,'edi2');neige(D,-w/2-.1,w+.2,-.05,.05,z+1.15,.05)}}
 }};
