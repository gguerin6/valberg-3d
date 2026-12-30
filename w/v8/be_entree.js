// Entrée ouest de Beuil, carrefour de la route des Launes : immeuble du Mercantour (2280 et son angle), garages (2281), chalet de l'office de tourisme (1357),
// sa terrasse et le mur aux affiches (255), maison de pierre (2292) et parapet de la route, maison à la passerelle (257), maison aux volets bleus (259).
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u de gauche à droite vu de dehors, k vers l'avant à partir du mur, y altitude. A façade de l'immeuble (u=0 au nord), C chalet, S côté sud de l'immeuble.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,HP=2,ME=4,PT=9,GL=8,TAU=Math.PI*2,NO='#25211f',BRUN='#45302a',ROUGE='#6b352b',ENDUIT='#c4b8a4',haut=(K,M,e=.12)=>u=>K.yR(...M.at(u,-.06))-e;
export const R={wres:[0,0,250,40],wmer:[0,42,300,38],woff:[0,82,420,34],wpri:[430,0,84,120],wto1:[520,0,84,120],wto2:[606,0,84,120],wto3:[692,0,84,120],waf1:[780,0,66,96],waf2:[848,0,66,96],waf3:[916,0,66,96],wsta:[256,0,40,40],winf:[304,0,40,40],wbou:[304,42,40,38],wdoc:[350,0,74,78]};
export const H=120;
export const dessine=(g,Y)=>{const bo=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,Y+y,w,h)},t=(s,x,y,f,k,w)=>{g.font=f;g.fillStyle=k;g.fillText(s,x,Y+y,w)},ci=(x,y,r,k)=>{g.fillStyle=k;g.beginPath();g.arc(x,Y+y,r,0,7);g.fill()},tr=(p,l,k)=>{g.strokeStyle=k;g.lineWidth=l;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,Y+y):g.moveTo(x,Y+y));g.stroke()},po=(p,k)=>{g.fillStyle=k;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,Y+y):g.moveTo(x,Y+y));g.fill()},F='"Segoe UI","Trebuchet MS",Arial,sans-serif';let s=17;const r=()=>(s=s*16807%2147483647)/2147483647;g.save();g.textAlign='center';g.textBaseline='alphabetic';
 bo(0,0,250,40,'#3b2824');t('Restaurant',122,29,'400 30px '+F,'#c9c1b6',170);
 bo(0,42,300,38,'#3b2824');t('le Mercantour',118,69,'400 27px '+F,'#c9c1b6',190);for(const[x,k]of[[238,'#c4672c'],[258,'#b08d7c'],[278,'#b5482c']])bo(x-7,54,14,14,k);
 bo(0,82,420,34,'#e6dfcd');t('OFFICE DE TOURISME',205,108,'700 26px '+F,'#4b4845',330);for(const x of[20,398]){ci(x,99,7,'#c98a92');ci(x+6,95,4,'#d9a9a8')}
 // prix des carburants : marque brune en haut, lignes verte et jaune, chiffres rouges non recopiés
 bo(430,0,84,120,'#e9e8e4');bo(430,0,84,30,'#4a2a2e');ci(446,15,8,'#d8772e');for(let i=0;i<3;i++)bo(460,8+i*6,42-i*8,2,'#d9cfc6');for(const[y,k]of[[36,'#d9b92e'],[57,'#5d9a4a']]){bo(434,y,34,16,k);bo(471,y,39,16,'#1d1a1a');for(let i=0;i<4;i++)bo(474+i*9,y+3,6,10,'#c8322a')}t('24H',472,93,'700 17px '+F,'#3f6fae',40);t('24',472,111,'700 15px '+F,'#3f6fae');
 // totem : trois morceaux l'un sur l'autre, fond prune, craquelures claires, pastilles orange
 for(const[i,x]of[520,606,692].entries()){bo(x,0,84,120,'#6a3b40');bo(x,0,3,120,'#e4e2df');bo(x+81,0,3,120,'#e4e2df');for(let j=0;j<15;j++){let a=x+6+r()*70,b=r()*120;const p=[[a,b]];for(let q=0;q<4;q++){a=Math.max(x+4,Math.min(x+80,a+(r()-.5)*26));b=Math.max(0,Math.min(120,b+(r()-.3)*24));p.push([a,b])}tr(p,.8,'#a98a86')}}
 ci(546,26,12,'#d8712f');t('le',566,60,'400 17px '+F,'#efe6de');t('Mer',572,79,'400 20px '+F,'#efe6de');t('cantour',574,98,'400 17px '+F,'#efe6de',54);
 for(const[y,n]of[[22,'restaurant'],[60,'bar'],[98,'essence']]){ci(622,y,8,'#d8712f');bo(620,y-4,4,8,'#6a3b40');g.textAlign='left';t(n,635,y+5,'400 14px '+F,'#efe6de',50);g.textAlign='center'}ci(734,88,17,'#d8712f');for(let i=0;i<4;i++)bo(724,80+i*5,20,1.5,'#a4501f');
 // trois affiches de montagne : paysages simplifiés, sans texte
 for(const[i,x]of[780,848,916].entries()){bo(x,0,66,96,i===1?'#b9bcbd':'#8fb0cc');for(let j=0;j<5;j++)bo(x+r()*40,6+r()*22,14+r()*16,2+r()*3,'#dfe5e8');po([[x,56],[x+12,34],[x+24,44],[x+38,22],[x+54,40],[x+66,32],[x+66,96],[x,96]],i===1?'#6c7072':'#7d8792');po([[x+38,22],[x+46,31],[x+40,36],[x+32,32]],'#e3e7ea');po([[x,66],[x+20,56],[x+44,64],[x+66,54],[x+66,96],[x,96]],i===1?'#4b4e4f':'#4f6b3e');for(let j=0;j<26;j++){const a=x+r()*62,b=68+r()*22;po([[a,b],[a+2,b-7],[a+4,b]],i===1?'#35383a':'#2f4a30')}bo(x,0,66,2,'#eeeeea');bo(x,94,66,2,'#eeeeea');bo(x,0,2,96,'#eeeeea');bo(x+64,0,2,96,'#eeeeea')}
 bo(256,0,40,40,'#dedad0');ci(276,20,19,'#b3262c');ci(276,20,14,'#2c4f9c');g.save();g.translate(276,Y+20);g.rotate(.785);g.fillStyle='#b3262c';g.fillRect(-15,-2.5,30,5);g.restore();
 bo(304,0,40,40,'#d9d4c8');ci(324,20,19,'#3f9a6a');ci(324,20,14,'#2f6fa8');t('i',324,30,'700 27px Georgia,serif','#f2f2ee');
 bo(304,42,40,38,'#8f8578');ci(324,61,18,'#2a2524');ci(324,61,15,'#4a3a34');for(let i=0;i<3;i++)bo(314,54+i*6,20,2,'#a99c8c');
 bo(350,0,74,78,'#cfc6b4');for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=353+i*24,y=3+j*25;bo(x,y,21,22,['#e6e4dc','#7fa0b8','#d9b56a','#8fae7a'][(i*2+j)%4]);for(let k=0;k<4;k++)bo(x+3,y+4+k*4,8+r()*8,1.4,'#7c7c78')}g.restore()};
const li=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0]){const[a,b]=P[i-1],[c,d]=P[i];return b+(d-b)*(v-a)/(c-a||1e-6)}return P[P.length-1][1]};
// même façade, origine et avancée décalées
const dec=(M,a,c=0)=>({...M,at:(u,k=0)=>M.at(u+a,k+c),V:(u,y,k=0)=>M.V(u+a,y,k+c),r:(u,w,y0,y1,k,...s)=>M.r(u+a,w,y0,y1,k+c,...s),b:(u,w,k0,k1,...s)=>M.b(u+a,w,k0+c,k1+c,...s),ens:(u,w,y0,y1,k,n)=>M.ens(u+a,w,y0,y1,k+c,n)});
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?H(c):c,y0,y1)}};
 // chemin d'un mur vu de la rue, de gauche à droite : V(s le long, y, e en avant)
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 // hauteur de voûte d'une niche {s centre, w, y bas, h piédroit, r flèche, d fond}
 const vo=(n,s)=>{const t=(s-n.s)*2/n.w;return n.y+n.h+n.r*Math.sqrt(Math.max(0,1-t*t))},dans=(n,s,y,g=0)=>Math.abs(s-n.s)<n.w/2+g&&y>n.y-g&&y<vo(n,Math.min(n.s+n.w/2,Math.max(n.s-n.w/2,s)))+g;
 // lit de mortier percé de ses niches, dessus et bouts fermés
 const lit=(W,s0,s1,yb,yt,c,no=[],ep=.4)=>{const k=lin(c),U=new Set([s0,s1]);for(let s=s0+.4;s<s1-.05;s+=.4)U.add(s);for(const n of no)for(let i=0;i<=10;i++)U.add(n.s-n.w/2*Math.cos(i/10*Math.PI));const u=[...U].sort((a,b)=>a-b);
  const f=(a,b,y0,y1,y2,y3)=>Q(W.V(a,y0),W.V(b,y1),W.V(b,y2),W.V(a,y3),CIMENT,sc(k,.93+.12*rn()));
  for(let i=1;i<u.length;i++){const a=u[i-1],b=u[i];if(b-a<.003)continue;const c=(a+b)/2,n=no.find(n=>Math.abs(c-n.s)<n.w/2);if(n){f(a,b,yb(a),yb(b),n.y,n.y);f(a,b,vo(n,a),vo(n,b),yt(b),yt(a));const g=sc(lin(n.c??'#5d5348'),.8);Q(W.V(a,n.y,-n.d),W.V(b,n.y,-n.d),W.V(b,vo(n,b),-n.d),W.V(a,vo(n,a),-n.d),PIERRE,g);Q(W.V(a,vo(n,a),-n.d),W.V(b,vo(n,b),-n.d),W.V(b,vo(n,b)),W.V(a,vo(n,a)),PIERRE,sc(g,.75));Q(W.V(a,n.y),W.V(b,n.y),W.V(b,n.y,-n.d),W.V(a,n.y,-n.d),PIERRE,sc(g,1.5))}else f(a,b,yb(a),yb(b),yt(b),yt(a));Q(W.V(a,yt(a)),W.V(b,yt(b)),W.V(b,yt(b),-ep),W.V(a,yt(a),-ep),CIMENT,k)}
  for(const n of no)for(const s of[-1,1]){const x=n.s+s*n.w/2;Q(W.V(x,n.y,-n.d),W.V(x,n.y),W.V(x,n.y+n.h),W.V(x,n.y+n.h,-n.d),PIERRE,sc(lin(n.c??'#5d5348'),.9))}
  for(const s of[s0,s1])Q(W.V(s,yb(s),-ep),W.V(s,yb(s)),W.V(s,yt(s)),W.V(s,yt(s),-ep),CIMENT,k)};
 // une pierre : contour (s,y), biseau puis face bosselée
 const pierre=(W,p,e,k)=>{const n=p.length;let x=0,y=0;for(const q of p){x+=q[0]/n;y+=q[1]/n}const g=p.map(q=>{const f=.14+.22*rn();return[q[0]+(x-q[0])*f,q[1]+(y-q[1])*f,e*(.45+.75*rn())]}),c=W.V(x+(rn()-.5)*.05,y+(rn()-.5)*.04,e*(.85+.6*rn())),v=q=>W.V(q[0],q[1],q[2]??-.01);
  for(let i=0;i<n;i++){const j=(i+1)%n;Q(v(p[i]),v(p[j]),v(g[j]),v(g[i]),PIERRE,sc(k,.8))}for(let i=0;i<n;i+=2){const a=g[i],b=g[(i+1)%n],d=g[Math.min(i+2,n)%n];if(i===n-1)Q(v(a),v(b),c,c,PIERRE,k);else Q(v(a),v(b),v(d),c,PIERRE,sc(k,.94+.12*rn()))}};
 const coupe=(p,a,b,c)=>{const o=[];for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length],d=a*q[0]+b*q[1]-c,e=a*r[0]+b*r[1]-c;if(d<=0)o.push(q);if(d*e<0){const t=d/(d-e);o.push([q[0]+(r[0]-q[0])*t,q[1]+(r[1]-q[1])*t])}}return o};
 // moellons irréguliers : pavage de Voronoï resserré d'un joint ; cp : demi-plans a*s+b*y<=c
 const moellons=(W,s0,s1,yb,yt,t,cols,o={})=>{const no=o.no??[],G=[],ho=t*.82;let y0=1e9,y1=-1e9;for(let s=s0;s<=s1;s+=.3){y0=Math.min(y0,yb(s));y1=Math.max(y1,yt(s))}
  for(let y=y0,j=0;y<y1+ho;y+=ho,j++)for(let s=s0-t/2+(j%2)*t/2;s<s1+t;s+=t){const f=.62;G.push([s+(rn()-.5)*t*f,y+(rn()-.5)*ho*f])}
  const ga=(o.g??.022)/2;for(const c of G){const s=Math.min(s1,Math.max(s0,c[0])),a=yt(s),b=yb(s);if(c[1]>a+t*.3||c[1]<b-t*.3||no.some(n=>dans(n,c[0],c[1],.05)))continue;
   let p=[[c[0]-t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]-t*1.3],[c[0]+t*1.3,c[1]+t*1.3],[c[0]-t*1.3,c[1]+t*1.3]];
   for(const q of G){const x=q[0]-c[0],y=q[1]-c[1],l=Math.hypot(x,y);if(q===c||l>t*2.6)continue;p=coupe(p,x/l,y/l,(x*(q[0]+c[0])+y*(q[1]+c[1]))/2/l-ga);if(p.length<3)break}
   const pe=(f,s)=>(f(Math.min(s1,s+.1))-f(Math.max(s0,s-.1)))/(Math.min(s1,s+.1)-Math.max(s0,s-.1)),ma=Math.abs(pe(yt,s))>1.2?0:pe(yt,s),mb=pe(yb,s);p=coupe(p,-ma,1,a-ma*s-.01);p=coupe(p,mb,-1,-(b-mb*s));p=coupe(p,1,0,s1-.005);p=coupe(p,-1,0,-s0-.005);for(const q of o.cp??[])p=coupe(p,...q);
   if(p.length<3)continue;let S=0;p.forEach((q,i)=>{const r=p[(i+1)%p.length];S+=q[0]*r[1]-r[0]*q[1]});if(S/2<.006)continue;if(no.some(n=>p.every(q=>dans(n,q[0],q[1],0))))continue;pierre(W,p,(o.e??.06)*(.7+.6*rn()),sc(lin(cols[rn()*cols.length|0]),.8+.4*rn()))}
  };
 // blocs équarris par assises, face éclatée
 const assises=(W,s0,s1,yb,yt,n,cols,o={})=>{for(let j=0;j<n;j++){let s=s0+(j%2)*.0;while(s<s1-.02){let w=(o.w??.34)*(.75+.9*rn());if(s1-s-w<.16)w=s1-s;const f=(x,v)=>{const a=yb(x);return a+(yt(x)-a)*v},g=.012,a=s+g,b=s+w-g,v0=j/n,v1=(j+1)/n,r=()=>(rn()-.5)*.02,h=o.trou?.(s+w/2,j);if(yt(s+w/2)-yb(s+w/2)>.05)pierre(W,[[a+r(),f(a,v0)+g],[b+r(),f(b,v0)+g+r()],[b+r(),f(b,v1)-g],[a+r(),f(a,v1)-g+r()]],(o.e??.07)*(.6+.8*rn()),sc(lin(cols[rn()*cols.length|0]),.78+.42*rn()));if(h){const y=f(a,v0),z=f(a,v1),q=a+.09;Q(W.V(a-.01,y,.085),W.V(q,y,.085),W.V(q,z,.085),W.V(a-.01,z,.085),CIMENT,[.012,.011,.01])}s+=w}}};
 // chaperon le long d'un mur
 const chaperon=(W,s0,s1,e0,e1,y,h,c,l=CIMENT)=>{const n=Math.max(1,Math.round((s1-s0)/.8)),k=lin(c);for(let i=0;i<n;i++){const a=s0+(s1-s0)*i/n,b=s0+(s1-s0)*(i+1)/n-.004,A=y(a),B=y(b),q=sc(k,.92+.16*rn());Q(W.V(a,A,e1),W.V(b,B,e1),W.V(b,B+h,e1),W.V(a,A+h,e1),l,q);Q(W.V(a,A+h,e1),W.V(b,B+h,e1),W.V(b,B+h,e0),W.V(a,A+h,e0),l,q);Q(W.V(b,B,e0),W.V(a,A,e0),W.V(a,A+h,e0),W.V(b,B+h,e0),l,q)}for(const s of[s0,s1])Q(W.V(s,y(s),e0),W.V(s,y(s),e1),W.V(s,y(s)+h,e1),W.V(s,y(s)+h,e0),l,k)};
 // solides de révolution et ellipsoïdes (statues, pots)
 const tour=(M,u,k,y,P,l,c,n=14)=>{const q=typeof c==='string'?lin(c):c,p=(i,j)=>{const a=j/n*TAU;return M.V(u+Math.cos(a)*P[i][0],y+P[i][1],k+Math.sin(a)*P[i][0])};for(let i=1;i<P.length;i++)for(let j=0;j<n;j++)Q(p(i-1,j+1),p(i-1,j),p(i,j),p(i,j+1),l,q)};
 const ell=(M,u,k,y,a,b,c,co,p=0,n=14,h=9)=>{const C=Math.cos(p),S=Math.sin(p),e=(i,j)=>{const t=i/h*Math.PI,f=j/n*TAU;return[-Math.cos(t),Math.sin(t)*Math.cos(f),Math.sin(t)*Math.sin(f)]},g=v=>{const x=v[0]*a,z=v[1]*b;return M.V(u+x*C-z*S,y+x*S+z*C,k+v[2]*c)},nn=v=>{const x=v[0]/a,z=v[1]/b,w=v[2]/c,l=Math.hypot(x,z,w),r=(x*C-z*S)/l,s=w/l;return[M.D[0]*r+M.o[0]*s,(x*S+z*C)/l,M.D[1]*r+M.o[1]*s]};
  for(let i=0;i<h;i++)for(let j=0;j<n;j++){const q=[e(i,j),e(i,j+1),e(i+1,j+1),e(i+1,j)];Q(...q.map(g),CREPI,typeof co==='function'?co(e(i+.5,j+.5)):co,null,null,null,q.map(nn))}};
 const vache=(M,u,k,y,s,co)=>{const E=(x,z,h,a,b,c,p=0,q=co,n=16,v=10)=>ell(M,u+x*s,k+z*s,y+h*s,a*s,b*s,c*s,q,p,n,v),B=x=>typeof co==='function'?co([x,.2,.1]):co;
  E(-.05,0,.98,.78,.33,.29);E(-.55,0,1.03,.33,.31,.29);E(.52,0,1.05,.32,.33,.25);E(-.1,0,.76,.45,.2,.22);E(.86,0,1.2,.34,.17,.13,.55);E(1.17,0,1.37,.17,.14,.12,-.35);E(1.33,0,1.27,.13,.085,.085,-.45);E(-.42,0,.68,.14,.1,.12);
  for(const z of[-1,1]){E(1.08,z*.2,1.44,.05,.05,.11);tube([M.V(u+1.1*s,y+1.48*s,k+z*.08*s),M.V(u+1.12*s,y+1.55*s,k+z*.17*s),M.V(u+1.15*s,y+1.64*s,k+z*.17*s)],.018*s,'#d9d6cc',0,6);
   for(const[x,d]of[[.55,.05],[-.68,-.06]]){E(x,z*.15,.68,.12,.3,.09,0,co,10,8);const p=[[x,.55],[x+d*.4,.36],[x-d*.2,.07]];tube(p.map(([a,h])=>M.V(u+a*s,y+h*s,k+z*.15*s)),.05*s,'#dcdad4',0,8);E(x-d*.2+.02,z*.15,.04,.08,.05,.06,0,B(x),10,6)}}
  tube([M.V(u-.84*s,y+1.2*s,k),M.V(u-.93*s,y+.95*s,k),M.V(u-.92*s,y+.6*s,k+.03*s)],.02*s,'#dcdad4',0,6);E(-.92,.03,.52,.03,.1,.03,0,co,8,6)};
 const vit=(M,u,w,y,h,k,t=.3)=>quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,y+h,k),M.V(u+w,y+h,k),GL,[Math.min(1,w/8),Math.min(1,h/4),t],[[0,0],[w,0],[w,h],[0,h]]);
 const para=(M,u,y,k,r,c='#d5d5d2',du=-.35)=>{const n=16,R=[0,.55,1],P=(j,a)=>M.V(u+Math.cos(a)*r*R[j]*.93+du*r*.22*R[j]*R[j]*Math.cos(a),y+Math.sin(a)*r*R[j],k+r*.26*R[j]*R[j]-Math.sin(a)*r*R[j]*.15);for(let j=1;j<3;j++)for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,q=[P(j-1,a),P(j,a),P(j,b),P(j-1,b)];quad(q[1],q[2],q[3],q[0],PT,sc(H(c),j<2?1:.95));quad(q[2],q[1],q[0],q[3],PT,sc(H(c),.72))}tube([M.V(u,y-r*.9,k+r*.5),M.V(u+r*.1,y-r*.1,k+r*1.0)],.014,'#6f7274',0,5);M.b(u+r*.1-.04,.08,k+r*.9,k+r*1.08,y-r*.16,y+.02,PT,'#8a8c8e');tube([M.V(u,y,k),M.V(u,y-.1,k-r*.5)],.02,'#8d9092',0,5)};
 // ---------------------------------------------------------------- aides
 const cadre=(M,u,w,y,h,e,k0,k1,c,l=HP)=>{M.b(u,e,k0,k1,y,y+h,l,c);M.b(u+w-e,e,k0,k1,y,y+h,l,c);M.b(u+e,w-2*e,k0,k1,y+h-e,y+h,l,c);M.b(u+e,w-2*e,k0,k1,y,y+e,l,c)};
 // enduit patiné : coulures sous les appuis, pied sali
 const patine=(P,u0,u1,y0,y1,c,o={})=>{P.bo(u0-1,y0-3,u1-u0+2,y1-y0+9,c);const n=Math.round((u1-u0)*3);for(let i=0;i<n;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.25+rn()*.5,.15+rn()*.4,rn()<.5?(o.s??'#a89c88'):(o.l??'#d6ccba'),.1+.12*rn());for(let i=0;i<n;i++)P.tache(u0+rn()*(u1-u0),(o.p??y0)+rn()*.35,.35,.18,o.b??'#8d8374',.2+.15*rn());for(const h of o.ho??[])for(const x of[h.u-.03,h.u+h.w+.03])P.tache(x,h.y-.35,.05,.4,o.b??'#8d8374',.22)};
 // bardage vertical jusqu'au toit, percé de ses fenêtres
 const planches=(M,O,u0,u1,yb,top,c,ho=[],p=.145,k=.034)=>{const n=Math.round((u1-u0)/p);for(let i=0;i<n;i++){const a=u0+(u1-u0)*i/n+.003,w=(u1-u0)/n-.006,q=O.va(c,.3),e=k-.007*rn(),t0=top(a),t1=top(a+w),h=ho.find(h=>a+w>h.u+.02&&a<h.u+h.w-.02),g=(y0,l,r)=>{if(Math.min(l,r)-y0>.03)M.b(a,w,-.02,e,y0,l,2,q,y0,r)};if(h){g(yb,h.y,h.y);g(h.y+h.h,t0,t1)}else g(yb,t0,t1)}};
 // rideau de fer
 const rideau=(M,u,w,y,h,k,c,p=.13)=>{const n=Math.round(h/p);for(let i=0;i<n;i++)M.b(u,w,k-.03,k-(i%2)*.012,y+h*i/n+.004,y+h*(i+1)/n-.004,ME,sc(lin(c),.86+.28*rn()));M.b(u,w,k-.05,k-.028,y,y+h,PT,sc(lin(c),.5))};
 // dalle de balcon, dessous en pente vers le mur
 const dalle=(M,u0,u1,k,y,e0,e1,c)=>{const q=lin(c),d=sc(q,.72);Q(M.V(u0,y-e0,k),M.V(u1,y-e0,k),M.V(u1,y,k),M.V(u0,y,k),CIMENT,q);Q(M.V(u0,y,k),M.V(u1,y,k),M.V(u1,y,-.02),M.V(u0,y,-.02),CIMENT,sc(q,.9));Q(M.V(u0,y-e1,-.02),M.V(u1,y-e1,-.02),M.V(u1,y-e0,k),M.V(u0,y-e0,k),CIMENT,d);Q(M.V(u0,y-e1,-.02),M.V(u0,y-e0,k),M.V(u0,y,k),M.V(u0,y,-.02),CIMENT,q);Q(M.V(u1,y-e0,k),M.V(u1,y-e1,-.02),M.V(u1,y,-.02),M.V(u1,y,k),CIMENT,q)};
 // garde-corps de bois : le long de la façade (lu) ou en retour (lk) ; pe : planches pleines groupées avec lisses
 const lu=(M,O,u0,u1,k,y,h,c,o={})=>{const L=u1-u0;M.b(u0,L,k-.09,k+.03,y+h-.06,y+h,2,O.va(c,.1));M.b(u0,L,k-.06,k-.01,y+.09,y+.16,2,O.va(c,.1));const n=Math.max(1,Math.round(L/1.9));for(let i=0;i<=n;i++)M.b(Math.min(u1-.09,u0+L*i/n),.09,k-.08,k+.01,y-.12,y+h-.02,2,O.va(c,.15));fin(()=>{const p=o.p??.17,w=o.w??.085,q=Math.round(L/p);for(let i=0;i<q;i++){const x=u0+L*(i+.5)/q-w/2,f=o.lis&&Math.floor((x-u0)/o.lis)%2;if(!f)M.b(x,w,k-.02,k+.004,y+.05,y+h-.05,2,O.va(c,.3))}if(o.lis)for(let a=u0+o.lis;a<u1-.2;a+=2*o.lis)for(let j=0;j<4;j++)M.b(a,Math.min(o.lis,u1-a),k-.015,k+.012,y+.2+j*(h-.32)/4,y+.2+j*(h-.32)/4+.1,2,O.va(c,.25))})};
 const lk=(M,O,u,k0,k1,y,h,c)=>{M.b(u-.03,.12,k0,k1,y+h-.06,y+h,2,O.va(c,.1));M.b(u+.01,.05,k0,k1,y+.09,y+.16,2,O.va(c,.1));fin(()=>{const n=Math.round((k1-k0)/.17);for(let i=0;i<n;i++){const k=k0+(k1-k0)*(i+.5)/n;M.b(u+.015,.025,k-.042,k+.042,y+.05,y+h-.05,2,O.va(c,.3))}})};
 // cloison de lattes entre deux balcons : son dessus monte vers le mur
 const cloison=(M,O,u,k,y,h0,h1,c)=>fin(()=>{for(let i=0;i<9;i++){const a=k*i/9,h=h1+(h0-h1)*(i+.5)/9;M.b(u,.04,a+.01,a+k/9-.012,y+.04,y+h,2,O.va(c,.3))}});
 // paire de volets fermés, et volets ouverts de part et d'autre d'une fenêtre
 const clos=(M,O,u,w,y,h,c,e='#cfc6b5')=>{M.b(u-.06,w+.12,-.01,.012,y-.02,y+h+.06,PT,e);for(const s of[0,1])O.volet(u+s*w/2+.004,w/2-.008,y,h,.055,c,{pent:s?1:-1});if(h<1.6)O.appui(u-.1,w+.2,y,.1,'#bdb3a2')};
 const ouv=(M,O,u,w,y,h,l,r,cv,cf,o={})=>{O.fen(u,w,y,h,-.09,cf,{v:o.v??2,pb:o.pb??[],sd:o.sd??.3});if(l)O.volet(l[0],l[1],y-.03,h+.06,.06,cv,{pent:1});if(r)O.volet(r[0],r[1],y-.03,h+.06,.06,cv,{pent:-1});if(o.ap!==0)O.appui(u-.12,w+.24,y,.09,o.a??'#bdb3a2')};
 const banc=(M,u,k,y,c)=>{M.b(u-.35,.7,k-.35,k+.35,y+.7,y+.74,PT,c);for(const a of[-.3,.26])for(const b of[-.3,.26])M.b(u+a,.04,k+b,k+b+.04,y,y+.7,PT,'#2a2a2b')},siege=(M,u,k,y,s,c)=>{M.b(u-.21,.42,k-.21,k+.21,y+.43,y+.46,PT,c);M.b(u+(s>0?.18:-.21),.03,k-.21,k+.21,y+.46,y+.86,PT,c);for(const a of[-.2,.17])for(const b of[-.2,.17])M.b(u+a,.03,k+b,k+b+.03,y,y+.43,PT,'#29292a')};
 // parasol fermé, pied de béton
 const ferme=(M,u,k,y,c='#46525c')=>{tube([M.V(u,y,k),M.V(u,y+2.75,k)],.026,'#8f9496',0,7);tour(M,u,k,y,[[.3,0],[.3,.08],[.08,.12],[.05,.3],[0,.3]],CIMENT,'#8d8a84',12);const n=12,P=[[.05,2.72],[.1,2.45],[.17,1.9],[.24,1.2],[.2,1.02]],p=(i,j)=>{const a=j/n*TAU,r=P[i][0]*(j%2?.68:1);return M.V(u+Math.cos(a)*r,y+P[i][1],k+Math.sin(a)*r)};for(let i=1;i<P.length;i++)for(let j=0;j<n;j++)Q(p(i,j+1),p(i,j),p(i-1,j),p(i-1,j+1),CREPI,sc(lin(c),j%2?.8:1.1))};
 const pot=(M,u,k,y,c='#a8433f',r=.3,h=.55)=>{tour(M,u,k,y,[[r*.72,0],[r,h],[r*.86,h],[r*.84,h-.08],[0,h-.08]],CREPI,c,18);neige(M,u-r*.6,r*1.2,k-r*.6,k+r*.6,y+h-.06,.05)};
 const rocher=(M,u,k,r,c='#8d857b')=>{const p=M.at(u,k),y=K.hAt(p[0],p[1]);roche(K,M,u-r,u+r,k-r*.75,k+r*.75,y-.15,y+r*1.15,PIERRE,lin(c),r*.45,r*.2);X.choc(M,[[u-r,k],[u+r,k]],y-.3,y+r)};
 const A_=()=>repere([2917.622,-1571.901],[-.16432,.98641]); // façade de l'immeuble, k=0 au mur

 return{
 // --- 2280 : immeuble de quatre niveaux, restaurant et pompes au rez-de-chaussée ---
 kmerc(){graine(2280);const M=dec(m(4),-.15),O=outils(K,M),{b}=O,A=.15,Z=10.1,G=1442.35,tp=haut(K,M),wd=1453.95,V='#6b352b';
  const Fh=[{u:1.9,w:1.4,y:1452.5,h:1.2},{u:6.05,w:1.4,y:1452.5,h:1.15},{u:6.0,w:1.4,y:1449.12,h:1.83},{u:6.2,w:1.4,y:1446.38,h:1.85}],op=[Fh[1],Fh[2],Fh[3]],rz=[{u:4.9,w:4.0,y:1442.4,h:2.68},{u:9.4,w:.7,y:1443.42,h:1.6}];
  const deco=P=>{P.bo(-2,1440,20,5.85,'#45332d');patine(P,A,Z,1445.85,1454,ENDUIT,{ho:Fh,p:1446.0});P.bo(-2,1440,20,5.86,'#45332d');P.bo(-2,1452.42,20,.02,'#b3a893')};
  peau(M,{u0:A,u1:Z,y0:1441.6,top:tp,ho:[...op,...rz].map(f=>({...f,d:.165,c:'#5a4a42'})),s:62,ret:ENDUIT,dessin:deco});
  planches(M,O,A,Z,wd,tp,'#4a332b');b(A,Z-A,0,.05,wd-.07,wd+.02,BOIS,'#3d2a24');
  // étages
  clos(M,O,1.9,1.4,1452.5,1.2,V);ouv(M,O,6.05,1.4,1452.5,1.15,[5.35,.66],[7.47,.64],V,'#8b6a52');
  clos(M,O,1.7,1.7,1449.1,1.85,V);ouv(M,O,6.0,1.4,1449.12,1.83,[5.25,.6],[7.43,.6],V,'#5a4338',{ap:0,sd:.45});clos(M,O,10.1,1.7,1449.1,1.9,V);
  clos(M,O,1.65,1.75,1446.38,1.82,V);ouv(M,O,6.2,1.4,1446.38,1.85,[5.0,.8],[7.65,.95],V,'#a5763f',{ap:0});clos(M,O,10.1,1.8,1446.38,1.87,V);
  for(const s of[0,1])for(let i=0;i<4;i++)M.r(6.29+s*.98+i*.06,.05,1446.55,1448.1,-.125,PT,i%2?'#c9ab4c':'#b89638');
  para(M,8.25,1450.4,.42,.28,'#cfcdc7');b(8.2,.05,0,.42,1450.3,1450.34,PT,'#85898b');
  // balcons : au deuxième, un petit puis un long qui tourne à l'angle ; au premier, d'un bout à l'autre
  const BL='#cdc5b6',BO='#4b362c';
  dalle(M,-.35,3.9,1.1,1449.12,.17,.42,BL);lu(M,O,-.33,3.88,1.08,1449.12,.98,BO);for(const u of[-.33,3.82])lk(M,O,u,0,1.05,1449.12,.98,BO);pas(M,-.35,4.25,0,1.1,1449.12);neige(M,-.3,4.1,.05,1.0,1449.12,.08);
  dalle(M,4.25,15.6,1.1,1449.12,.17,.42,BL);lu(M,O,4.27,15.55,1.08,1449.12,.98,BO);lk(M,O,4.27,0,1.05,1449.12,.98,BO);pas(M,4.25,11.3,0,1.1,1449.12);neige(M,4.3,10.2,.05,1.0,1449.12,.08);
  dalle(M,-1.0,14.5,1.15,1446.35,.2,.36,BL);lu(M,O,-.98,14.45,1.13,1446.35,.97,BO);for(const u of[-.98,14.4])lk(M,O,u,0,1.1,1446.35,.97,BO);pas(M,-1,15.5,0,1.15,1446.35);neige(M,-.9,15.3,.05,1.05,1446.35,.08);for(const u of[-.55,4.0,8.15])cloison(M,O,u,1.1,1446.35,1.0,1.6,BO);
  // rez-de-chaussée brun, enseignes, rideaux baissés, soubassement de pierre
  b(A-.9,14.95,0,.95,1445.82,1446.02,BOIS,'#3a2a25');b(4.85,4.1,0,.09,1445.1,1445.78,HP,'#3b2824');M.ens(4.95,3.9,1445.14,1445.74,.1,['wmer']);b(9.3,3.35,0,.09,1445.02,1445.78,HP,'#3b2824');M.ens(9.4,3.15,1445.08,1445.73,.1,['wres']);
  rideau(M,4.9,4.0,1442.45,2.63,-.06,'#33272a');b(9.0,.3,0,.12,G-.2,1445.1,CIMENT,'#8c8883');b(4.4,.45,0,.12,G-.2,1445.1,CIMENT,'#8c8883');
  {const c=['#7c766f','#8d8577','#6b6662','#9a8b72'];lit({V:M.V},.15,1.05,()=>1441.7,()=>1445.82,'#8b8476',[],.05);moellons(M,.17,1.04,()=>1442.0,()=>1445.8,.34,c,{e:.06})}
  b(1.15,.75,0,.05,1442.5,1445.0,PT,'#cfccc6');b(2.55,.6,0,.05,1442.5,1444.95,PT,'#d6d3cd');b(1.1,.32,.02,.08,1445.2,1445.5,ME,'#6f6a66');tube([M.V(1.72,1445.42,.02),M.V(1.72,1445.42,.1)],.1,'#8e6a52',0,12);
  tube([M.V(-.05,1455.35,.42),M.V(-.05,1454.9,.1),M.V(.05,1454.6,.07),M.V(.05,1446.2,.07),M.V(.05,1442.3,.07)],.05,'#b9b4aa');tube([M.V(-1.1,1455.48,.5),M.V(Z,1455.48,.5)],.065,'#5d5651',1);
  // côté sud, en retrait de l'angle
  {const S=dec(m(1),-5.0),Os=outils(K,S),a=5.0,z=13.06,ts=haut(K,S),f=[{u:5.75,w:1.45,y:1452.6,h:1.25},{u:9.0,w:1.45,y:1452.6,h:1.25}];
   peau(S,{u0:a,u1:z,y0:1442.2,top:ts,ho:f.map(q=>({...q,d:.165,c:'#5a4a42'})),s:62,ret:ENDUIT,dessin:P=>{patine(P,a,z,1444,1454,ENDUIT,{ho:f,p:1444.3});P.bo(-2,1440,20,4.6,'#8f897e')}});planches(S,Os,a,z,wd,ts,'#4a332b');S.b(a,z-a,0,.05,wd-.07,wd+.02,2,'#3d2a24');
   ouv(S,Os,5.75,1.45,1452.6,1.25,[5.0,.72],[7.23,.74],V,'#8b6a52');ouv(S,Os,9.0,1.45,1452.6,1.25,[8.22,.75],[10.48,.75],V,'#8b6a52');clos(S,Os,5.67,1.52,1449.7,1.4,V);clos(S,Os,8.83,1.5,1449.7,1.4,V);clos(S,Os,5.65,1.45,1446.9,1.2,V);
   para(S,12.75,1452.6,.45,.36);S.b(12.72,.05,0,.42,1452.5,1452.55,PT,'#85898b');tube([S.V(5.15,1454.3,.05),S.V(5.15,1449.3,.05),S.V(5.4,1448.9,.05),S.V(5.4,1446,.05)],.04,'#a59d90')}
  // terrasse du restaurant : dalle claire, parasols fermés, tables, bacs rouges, paravents, panneau des prix
  {const T=A_(),Ot=outils(K,T),y=1442.42,g=(u,k)=>K.hAt(...T.at(u,k));T.b(4.4,9.4,0,5.6,1441.7,y,9,'#aaa69e');pas(T,4.4,9.4,0,5.6,y);neige(T,4.5,9.2,.1,5.5,y,.06);
   for(const[u,k]of[[6.5,5.0],[9.4,4.7],[12.0,4.9],[12.7,1.9]])ferme(T,u,k,y);ferme(T,1.4,2.2,g(1.4,2.2));
   fin(()=>{for(const[u,k]of[[7.7,3.9],[10.4,3.6],[8.2,1.9],[10.9,1.7],[2.6,1.7]]){const q=u<4?g(u,k):y;banc(T,u,k,q,'#57504c');for(const s of[-1,1])siege(T,u+s*.66,k,q,s,s>0&&u===10.4?'#a03a36':'#3b3c3e')}});
   for(const[u,k]of[[5.0,5.1],[8.1,5.2],[10.9,5.2]])pot(T,u,k,y);pot(T,13.3,5.2,y,'#4b4c4b',.36,.5);
   for(const[a,w,k]of[[11.4,1.15,5.5],[12.6,1.15,5.5]]){T.b(a,w,k,k+.03,y+.12,y+1.0,PT,'#c4bcb8');for(const x of[a,a+w-.04])T.b(x,.04,k-.01,k+.04,y,y+1.05,PT,'#8f9294')}T.b(13.72,.03,4.0,5.5,y+.12,y+1.0,PT,'#c4bcb8');X.choc(T,[[11.4,5.52],[13.75,5.52],[13.75,4.0]],1441.5,1443.5);
   T.b(12.72,1.32,.72,.8,1443.25,1445.12,PT,'#6d6a68');for(const u of[12.8,13.9])T.b(u,.06,.7,.76,y,1443.3,PT,'#77797a');M.ens(12.74,1.28,1443.28,1445.1,.81,['wpri']);
   // pompes blanches sur leur îlot, bornes, regards
   T.b(1.9,2.0,4.9,5.75,1441.8,1442.2,9,'#9a968f');for(const u of[2.35,3.3]){T.b(u-.34,.68,5.05,5.55,1442.2,1443.35,PT,'#dedddb');T.b(u-.3,.6,5.0,5.6,1443.35,1443.95,PT,'#e6e5e2');T.b(u-.24,.48,5.6,5.612,1443.55,1443.85,PT,'#3a4146');T.b(u-.2,.16,5.612,5.618,1443.4,1443.52,PT,'#5d9a4a');T.b(u+.04,.16,5.612,5.618,1443.4,1443.52,PT,'#d9b92e');T.b(u-.34,.68,5.0,5.6,1443.95,1444.02,PT,'#8e9294');fin(()=>{for(const s of[-1,1]){tube([T.V(u+s*.38,1443.5,5.3),T.V(u+s*.46,1442.9,5.42),T.V(u+s*.44,1442.35,5.5),T.V(u+s*.37,1442.5,5.4),T.V(u+s*.36,1443.1,5.32)],.018,'#1f1e1e',0,6);T.b(u+s*.36-.04,.08,5.26,5.36,1443.1,1443.42,PT,'#262526')}})}X.choc(T,[[1.9,5.3],[3.9,5.3]],1441.5,1444);
   // socle de pierre du totem
   const q={V:(u,y,e=0)=>T.V(1.4+u,y,9.65+e)},c=['#8b8880','#9a8e7c','#7d7b78','#a88a5e','#96918a'];T.b(1.4,3.05,8.0,9.63,1441.6,1442.58,9,'#8f8c86');moellons(q,0,3.05,()=>1441.85,()=>1442.5,.34,c,{e:.05});T.b(1.34,3.17,7.94,9.72,1442.5,1442.6,9,'#a7a39c');neige(T,1.4,3.05,8,9.65,1442.6,.08);X.choc(T,[[1.4,8.1],[4.45,8.1],[4.45,9.6],[1.4,9.6],[1.4,8.1]],1441,1446);
   for(const[u,k]of[[1.1,9.5],[4.75,9.6]]){const h=g(u,k);tour(T,u,k,h,[[.16,0],[.16,.2],[.05,.28],[0,.28]],CIMENT,'#a19d96',10);for(let i=0;i<4;i++)tube([T.V(u,h+.28+i*.2,k),T.V(u,h+.48+i*.2,k)],.028,i%2?'#b5443a':'#d9d7d2',0,6)}}},
 // --- angle de l'immeuble : trois niveaux et la terrasse du dernier étage ---
 kcoin(){graine(2281);const V=ROUGE,BO='#4b362c',M=dec(m(2),-10.1),O=outils(K,M),S=dec(m(1),-.6),Os=outils(K,S),top=()=>1451.92,rz=[{u:10.1,w:2.4,y:1443.42,h:1.6}],bas=[{u:1.8,w:.85,y:1442.4,h:1.95}];
  peau(M,{u0:10.1,u1:14.5,y0:1441.6,top,ho:rz.map(f=>({...f,d:.165,c:'#5a4a42'})),s:62,ret:ENDUIT,dessin:P=>{patine(P,10.1,14.5,1445.9,1452,ENDUIT,{p:1446});P.bo(5,1440,12,5.86,'#45332d');P.bo(12.65,1440,3,5.86,'#8b8476')}});
  peau(S,{u0:.6,u1:5.0,y0:1441.6,top,ho:bas.map(f=>({...f,d:.165,c:'#5a4a42'})),s:62,ret:ENDUIT,dessin:P=>{patine(P,.6,5,1446,1452,ENDUIT,{p:1446.1});P.bo(-1,1440,8,6.0,'#8b8476')}});
  const c=['#7c766f','#8d8577','#6b6662','#9a8b72','#86807a'];
  rideau(M,9.4,3.1,1443.42,1.6,-.05,'#77757a');M.b(9.3,3.35,0,.1,1441.8,1443.42,9,'#7f786c');moellons({V:(u,y,e=0)=>M.V(u,y,.1+e)},9.3,12.65,()=>1442.1,()=>1443.38,.36,c,{e:.05});moellons(M,12.68,14.48,()=>1442.1,()=>1445.8,.4,c,{e:.05});tube([M.V(13.1,1445.55,.02),M.V(13.1,1445.55,.14)],.2,'#2b2525',0,16);M.ens(12.95,.3,1445.42,1445.7,.15,['wbou']);
  moellons(S,.62,4.98,()=>1442.1,()=>1446.0,.4,c,{e:.05,no:[{s:2.225,w:.95,y:1442.1,h:2.3,r:0},{s:2.4,w:1.1,y:1444.95,h:.8,r:0}]});for(let i=0;i<6;i++)S.b(1.82+i*.135,.13,-.1,-.06,1442.42,1444.32,2,O.va('#6a4a34',.25));S.b(1.7,1.05,0,.09,1444.36,1444.5,2,'#5a463a');vit(S,1.9,1.0,1445.0,.7,.02,.3);cadre(S,1.88,1.04,1444.98,.74,.05,.0,.05,'#6a4a34');Os.appui(1.8,1.2,1444.98,.1,'#a39d92');
  // volets, balcon qui tourne, dalle et garde-corps du haut
  clos(S,Os,2.4,1.55,1449.12,1.93,V);clos(S,Os,2.4,1.5,1446.95,1.25,V);dalle(S,-.5,5.6,1.1,1449.12,.17,.42,'#cdc5b6');lu(S,Os,-.45,5.55,1.08,1449.12,.98,BO);lk(S,Os,5.5,0,1.05,1449.12,.98,BO);pas(S,-.5,6.1,0,1.1,1449.12);neige(S,.6,4.9,.05,1.0,1449.12,.08);
  M.b(10.05,4.57,-.05,.12,1451.55,1452.0,9,'#8b857c');S.b(.48,4.57,-.05,.12,1451.55,1452.0,9,'#8b857c');lu(M,O,10.15,14.55,.05,1452.0,.86,BO);lu(S,Os,.6,5.0,.05,1452.0,.86,BO);
  tube([S.V(4.85,1451.5,.06),S.V(4.85,1449.2,.06),S.V(4.6,1448.6,.06),S.V(3.6,1448.45,.06),S.V(1.2,1446.2,.06),S.V(1.05,1445.9,.06),S.V(1.05,1442.4,.06)],.05,'#cfcac0')},
 // --- 2281 : garages sous leur dalle débordante ---
 kgarage(){graine(22810);const M=dec(m(9),-.62),O=outils(K,M),A=.62,Z=16.85,y0=1441.8,hy=1445.3,G=[[2.05,2.25],[4.6,4.0],[11.95,3.25],[15.85,1.0]],g=u=>K.hAt(...M.at(u,.4)),W='#8f8a81';
  peau(M,{u0:A,u1:Z,y0:1440.9,top:()=>1445.95,ho:G.map(([u,w])=>({u,w,y:g(u+w/2)+.02,h:hy-g(u+w/2),d:.165,c:'#55504b'})),s:45,ret:W,dessin:P=>patine(P,A,Z,1441,1446,W,{s:'#77726a',l:'#a39d93',b:'#5f5a53',p:1441.8})});
  for(const[u,w]of G)rideau(M,u,w,g(u+w/2)+.02,hy-g(u+w/2),-.07,'#33282a',.15);
  const c=['#6f6b67','#7f7970','#5f5c5a','#8b8374','#77716a'];for(const[a,z]of[[A,1.95],[8.95,11.85]])moellons(M,a+.02,z-.02,u=>g(u)-.15,()=>1445.5,.33,c,{e:.07,g:.028});
  for(const u of[8.98,9.2,9.45])tube([M.V(u,1445.5,.13),M.V(u,g(u),.13)],.035,'#8d9294',0,7);
  // dalle : nez épais, dessous nervuré ; son avancée se réduit vers l'immeuble
  const f=u=>li([[-.9,1.95],[17.3,.35]],u),q=lin('#7d7972'),n=18,U=i=>-.9+18.1*i/n;for(let i=0;i<n;i++){const a=U(i),z=U(i+1),p=(u,y,k)=>M.V(u,y,k);Q(p(a,1445.78,f(a)),p(z,1445.78,f(z)),p(z,1446.22,f(z)),p(a,1446.22,f(a)),CIMENT,sc(q,.85+.2*rn()));Q(p(a,1446.22,f(a)),p(z,1446.22,f(z)),p(z,1446.22,-.8),p(a,1446.22,-.8),CIMENT,sc(q,.8));Q(p(a,1445.78,-.05),p(z,1445.78,-.05),p(z,1445.78,f(z)),p(a,1445.78,f(a)),CIMENT,sc(q,1.05));neige(M,a+.02,z-a-.04,-.6,Math.min(f(a),f(z))-.06,1446.22,.12)}
  Q(M.V(-.9,1445.78,-2),M.V(-.9,1445.78,f(-.9)),M.V(-.9,1446.22,f(-.9)),M.V(-.9,1446.22,-2),CIMENT,q);M.b(-.9,1.52,-2,0,1445.78,1446.22,9,'#7d7972');fin(()=>{for(let u=-.7;u<17;u+=.62)M.b(u,.1,0,f(u)-.12,1445.66,1445.78,9,'#8d887f')});M.b(4.33,.24,0,.1,g(4.4),1445.5,9,'#9d988e');M.b(8.62,.3,0,.1,g(8.7),1445.5,9,'#9d988e');M.b(15.25,.55,0,.08,g(15.5),1445.5,9,'#8f8a81');M.ens(15.32,.42,1443.6,1444.02,.085,['wsta']);
  // rochers posés devant les portes
  const T=A_();for(const[u,k,r]of[[-5.2,7.4,.42],[-4.72,6.24,.34],[-4.6,5.1,.3],[-4.45,3.8,.3]])rocher(T,u,k,r)},
 // --- 1357 : chalet de l'office de tourisme ---
 koffice(){graine(1357);const M=dec(m(4),-1.23),O=outils(K,M),{b}=O,A=1.23,Z=13.15,tp=haut(K,M),wd=1448.38,BL='#e4e0d6',BZ='#40302a',FE='#b98a52';
  const h2=[[2.6,1.2],[6.55,1.6],[10.6,1.2]].map(([u,w])=>({u,w,y:1449.2,h:1.2})),h1=[[2.5,1.3],[6.2,1.8],[10.55,1.15]].map(([u,w])=>({u,w,y:1445.72,h:2.08})),r0=[{u:1.95,w:2.6,y:1443.0,h:1.85},{u:6.0,w:2.6,y:1442.75,h:2.1},{u:9.9,w:2.15,y:1443.0,h:1.85}];
  peau(M,{u0:A,u1:Z,y0:1441.6,top:tp,ho:[...h2,...h1,...r0].map(f=>({...f,d:.165,c:f.y>1449?'#7a5a3c':'#8d877c'})),s:60,ret:BL,dessin:P=>{patine(P,A,Z,1445.5,1448.5,BL,{s:'#cdc6b8',l:'#efece4',ho:h1,p:1445.6,b:'#bdb5a5'});P.bo(-1,1440,17,5.45,'#8b8172')}});
  planches(M,O,A,Z,wd,tp,'#5b4032',h2,.155);b(A,Z-A,0,.055,wd-.1,wd,PT,'#e9e5da');
  for(const f of h2){O.fen(f.u,f.w,f.y,f.h,-.05,FE,{v:2,sd:.35});cadre(M,f.u-.09,f.w+.18,f.y-.08,f.h+.17,.09,.0,.06,FE);b(f.u-.05,f.w+.1,.05,.24,f.y-.3,f.y-.1,BOIS,O.va('#7a5534'));if(rn()<2)X.pots(M,f.u,f.w,.15,f.y-.12,[.22,.13,[.6,.9,.45]])}
  for(const[i,f]of h1.entries()){O.fen(f.u,f.w,f.y,f.h,-.08,'#4a3a33',{v:i===1?3:2,sd:.5});const[a,c]=[[[1.78,.67],[3.85,.66]],[[5.19,.96],[8.05,1.0]],[[9.86,.67],[11.75,.75]]][i];for(const[s,[x,w]]of[a,c].entries()){O.volet(x,w,f.y+.02,f.h-.02,.055,BZ,{});fin(()=>{const p=s?[[x+.05,f.y+.36],[x+w-.05,f.y+1.68]]:[[x+w-.05,f.y+.36],[x+.05,f.y+1.68]],q=lin('#35261f');Q(M.V(p[0][0],p[0][1]-.05,.079),M.V(p[1][0],p[1][1]-.05,.079),M.V(p[1][0],p[1][1]+.05,.079),M.V(p[0][0],p[0][1]+.05,.079),BOIS,q);Q(M.V(p[1][0],p[1][1]-.05,.079),M.V(p[0][0],p[0][1]-.05,.079),M.V(p[0][0],p[0][1]+.05,.079),M.V(p[1][0],p[1][1]+.05,.079),BOIS,q)})}}
  // balcon, puis store replié et son lambrequin
  dalle(M,1.3,14.3,1.12,1445.65,.2,.3,'#a8a196');b(1.3,13,1.1,1.16,1445.42,1445.66,BOIS,'#4a362c');lu(M,O,1.32,14.25,1.1,1445.65,1.12,'#4c372d',{lis:1.45,p:.15});for(const u of[1.32,14.18])lk(M,O,u,0,1.05,1445.65,1.12,'#4c372d');pas(M,1.3,13,0,1.12,1445.65);neige(M,1.4,12.8,.05,1.0,1445.65,.08);
  b(1.65,11.75,.1,1.18,1445.27,1445.36,METAL,'#d8d2c4');b(1.65,11.75,1.14,1.18,1444.92,1445.3,CREPI,'#e6dfcd');M.ens(4.95,5.5,1444.94,1445.27,1.185,['woff']);
  // rez-de-chaussée : piles de pierre, vitrines, affiches
  const c=['#8d8272','#7d7467','#9c8a6c','#756e66','#a08c6e'];for(const[a,z]of[[A,1.93],[4.57,5.98],[8.62,9.88],[12.07,Z]])moellons(M,a+.02,z-.02,()=>1442.2,()=>1445.35,.34,c,{e:.055});
  for(const f of r0){vit(M,f.u,f.w,f.y,f.h,-.12,.02);cadre(M,f.u,f.w,f.y,f.h,.07,-.13,-.04,'#6d4a32');if(f.w>2.5)b(f.u+f.w/2-.03,.06,-.13,-.05,f.y,f.y+f.h,HP,'#6d4a32')}for(const f of[r0[0],r0[2]])O.appui(f.u-.05,f.w+.1,f.y,.16,'#a49a88');b(7.0,.06,-.13,-.04,1442.75,1444.85,HP,'#6d4a32');M.ens(10.1,1.0,1443.35,1444.4,-.11,['wdoc']);M.ens(2.2,.9,1443.5,1444.45,-.11,['wdoc']);b(4.9,.44,.05,.09,1444.08,1444.52,PT,'#d9d4c8');M.ens(4.92,.4,1444.1,1444.5,.095,['winf']);
  tube([M.V(.35,1449.72,.95),M.V(.95,1449.35,.35),M.V(1.12,1449.0,.07),M.V(1.12,1445.75,.07)],.05,'#6d5a4e');tube([M.V(-.02,1449.68,1.2),M.V(-.02,1449.68,-9)],.065,'#5d4a40',1);
  // petit côté sud sous le toit
  {const S=m(3),Os=outils(K,S);peau(S,{u0:0,u1:S.L,y0:1442.4,top:haut(K,S),ho:[],s:50,ret:BL,dessin:P=>{patine(P,0,S.L,1444,1449,BL,{s:'#cdc6b8',l:'#efece4',b:'#a9a292',p:1444.4});P.bo(-1,1440,6,4.1,'#8b8172')}});planches(S,Os,0,S.L,wd,haut(K,S),'#5b4032')}
  // bacs de bois devant la vitrine
  for(const u of[4.9,9.0,12.6]){const k=2.0,y=K.hAt(...M.at(u,k));for(let j=0;j<3;j++)b(u,1.1,k,k+.45,y+j*.15,y+j*.15+.14,BOIS,O.va('#7a6048',.2));X.pots(M,u+.05,1.0,k+.22,y+.42,[.3,.2,[.6,.95,.45]]);neige(M,u+.03,1.04,k+.03,k+.42,y+.46,.06);X.choc(M,[[u,k+.22],[u+1.1,k+.22]],y-.3,y+.5)}},
 // --- garage et terrasse au nord du chalet ---
 kterrasse(){graine(1358);const M=m(7),O=outils(K,M),{b}=O,L=M.L,BL='#dedad0',ho=[{u:.35,w:2.55,y:1442.4,h:2.45},{u:4.96,w:2.19,y:1443.6,h:1.2}];
  peau(M,{u0:0,u1:L,y0:1441.6,top:()=>1445.5,ho:ho.map(f=>({...f,d:.165,c:'#6a625a'})),s:62,ret:BL,dessin:P=>patine(P,0,L,1442.2,1445.6,BL,{s:'#c4beb1',l:'#ebe8df',b:'#8f897c',ho:[ho[1]]})});
  for(let i=0;i<17;i++)b(.36+i*.15,.145,-.12,-.075,1442.42,1444.85,BOIS,O.va('#4a2f2a',.2));b(-.05,3.1,-.02,.16,1444.84,1445.16,BOIS,'#3a2c25');vit(M,4.96,2.19,1443.6,1.2,-.1,.3);cadre(M,4.96,2.19,1443.6,1.2,.07,-.12,-.02,'#1f1f21');b(6.03,.06,-.11,-.03,1443.6,1444.8,PT,'#1f1f21');O.appui(4.86,2.39,1443.6,.08,'#bdb8ac');b(3.3,.42,.0,.02,1443.95,1444.37,PT,'#d8d4ca');M.ens(3.31,.4,1443.96,1444.36,.025,['wsta']);
  // dalles de pierre débordantes, garde-corps de bois, tantôt lattes, tantôt lisses
  for(let u=0;u<L-.05;){const w=Math.min(L-u,.55+.5*rn()),e=.05*rn();b(u+.008,w-.016,-.35,1.0+e,1445.46+.02*rn(),1445.6+.04*rn(),CIMENT,O.va('#8f877a',.3));u+=w}pas(M,0,L,-.4,1.05,1445.63);neige(M,.05,L-.1,-.3,.95,1445.64,.1);
  lu(M,O,.05,L-.05,.42,1445.62,.98,'#6d6055',{lis:1.5,p:.2,w:.1});X.choc(M,[[0,.42],[L,.42]],1445.3,1446.7);lk(M,O,.05,-2.4,.4,1445.62,.98,'#6d6055')},
 // --- 255 : mur aux affiches de montagne ---
 kpost(){graine(255);const M=m(3),L=M.L,BL='#cfc8bb';peau(M,{u0:0,u1:L,y0:1441.8,top:()=>1446.02,ho:[],s:50,ret:BL,dessin:P=>patine(P,0,L,1442.5,1446,BL,{b:'#8d877a'})});
  M.b(.08,3.6,0,.05,1443.86,1445.84,PT,'#e2e0da');for(const[i,n]of['waf1','waf2','waf3'].entries())M.ens(.14+i*1.18,1.12,1443.92,1445.78,.056,[n]);M.b(-.1,L+.2,-.3,.16,1445.98,1446.18,9,'#8f887c');neige(M,0,L,-.25,.12,1446.18,.08)},
 // --- 2292 : maison de pierre sous la route, et le parapet ---
 kpierre(){graine(2292);const M=dec(m(2),2.9),O=outils(K,M),{b}=O,A=-2.9,Z=9.3,tp=haut(K,M),BR='#5f3527',JO='#b0a48e',c=['#8a7f70','#776f66','#9a8b72','#6d6862','#a3927a','#85796a'];
  const ho=[{u:.65,w:.66,y:1441.0,h:2.2},{u:2.6,w:.56,y:1442.3,h:.9},{u:4.3,w:.9,y:1442.1,h:1.1},{u:7.4,w:.62,y:1441.0,h:2.35}],cl={u:-.75,w:1.1,y:1442.1,h:1.1};
  const no=[{s:.28,w:2.3,y:1441.95,h:1.55,r:0},{s:.98,w:.95,y:1440.9,h:1.3,r:0},{s:2.9,w:1.1,y:1442.1,h:1.4,r:0},{s:4.78,w:2.5,y:1441.95,h:1.55,r:0},{s:7.7,w:1.4,y:1440.9,h:2.7,r:0}];
  peau(M,{u0:A,u1:Z,y0:1437.6,top:tp,ho:ho.map(f=>({...f,d:.165,c:JO})),s:55,ret:JO,dessin:P=>patine(P,A,Z,1438,1444,JO,{s:'#948a78',l:'#c2b7a2'})});
  moellons(M,A+.02,Z-.02,u=>Math.max(1437.9,K.hAt(...M.at(u,.1))-.15),u=>tp(u)-.02,.41,c,{no,e:.042,g:.03});
  // encadrements clairs, linteaux de bois, volets, portes
  const en=(u,w,y,h)=>{for(const x of[u-.13,u+w])b(x,.13,0,.05,y,y+h,CREPI,'#c3b9a6')};for(const f of[cl,...ho])en(f.u,f.w,f.y,f.h);for(const[u,w,y]of[[-.85,2.6,1443.2],[2.4,1.05,1443.2],[3.9,1.8,1443.2],[6.7,1.4,1443.36]])b(u,w,0,.075,y,y+.24,BOIS,O.va('#4d382c',.15));
  for(const s of[0,1])O.volet(cl.u+s*.55+.004,.542,cl.y,cl.h,.05,BR,{});O.appui(-.9,1.4,cl.y,.09,'#b9b09f');for(const f of[ho[0],ho[3]]){for(let i=0;i<5;i++)b(f.u+i*f.w/5,f.w/5-.005,-.1,-.055,f.y,f.y+f.h,BOIS,O.va('#6a4430',.2));b(f.u+.06,.03,-.055,-.03,f.y+1.0,f.y+1.12,METAL,'#a9a49b')}
  O.fen(2.6,.56,1442.3,.9,-.08,'#6a4a36',{v:1,sd:.3});O.appui(2.45,.86,1442.3,.08,'#b9b09f');ouv(M,O,4.3,.9,1442.1,1.1,[3.66,.6],[5.24,.6],BR,'#6a4a36');
  // terrasse au tapis vert, garde-corps à balustres, coffrets
  const te=(a,z,k,y)=>{const g=Math.min(K.hAt(...M.at(a,k)),K.hAt(...M.at(z,k)))-.4;b(a,z-a,0,k,Math.min(g,y-.4),y-.03,CREPI,'#a89d8b');b(a,z-a,0,k,y-.03,y,CREPI,'#4c7a35');lu(M,O,a,z,k-.02,y,1.0,'#6e4a34',{p:.15});pas(M,a,z-a,0,k,y);neige(M,a+.05,z-a-.1,.05,k-.12,y,.09)};te(0,4.3,2.05,1440.95);te(4.32,8.7,1.5,1440.95);lk(M,O,.0,0,2.0,1440.95,1.0,'#6e4a34');lk(M,O,8.62,0,1.45,1440.95,1.0,'#6e4a34');X.choc(M,[[0,0],[0,2.05],[4.3,2.05],[4.3,1.5],[8.7,1.5],[8.7,0]],1440.2,1441.9);
  for(const u of[-1.0,-.52])b(u,.44,0,.2,1440.4,1440.95,PT,'#a9abaa');tube([M.V(-2.2,1442.9,.05),M.V(-2.2,1439.6,.05)],.025,'#dad8d2',0,6);
  // toit nervuré : arrêts de neige, gouttière
  const yt=(u,k)=>K.yR(...M.at(u,k));fin(()=>{for(let r=0;r<4;r++)for(let u=A-.2+(r%2)*.45;u<Z+.3;u+=.9){const k=.35-r*.95;b(u,.3,k,k+.03,yt(u,k)+.01,yt(u,k)+.07,ME,'#4b4f52')}for(let u=A-.45;u<Z+.6;u+=.45){const p=k=>M.V(u,yt(u,k)+.03,k);tube([p(.65),p(-1.6),p(-3.62)],.018,'#54595d',0,4)}});tube([M.V(A-.45,yt(0,.7)-.05,.76),M.V(Z+.55,yt(0,.7)-.07,.76)],.06,'#77604f',1);
  // pignon sud : pierre, planches en haut, une petite fenêtre aux volets rouille
  {const S=m(3),Os=outils(K,S),L=S.L,ts=haut(K,S),wd=1444.2;peau(S,{u0:0,u1:L,y0:1437.4,top:ts,ho:[],s:50,ret:JO,dessin:P=>patine(P,0,L,1438,1444,JO,{s:'#948a78',l:'#c2b7a2'})});moellons(S,.02,L-.02,u=>K.hAt(...S.at(u,.1))-.15,u=>Math.min(wd,ts(u)),.4,c,{no:[{s:4.45,w:1.1,y:1439.5,h:1.5,r:0}],e:.042,g:.03});planches(S,Os,0,L,wd,ts,'#6a4632');for(const s of[0,1])Os.volet(4+s*.45,.445,1439.6,1.3,.05,'#7a4026',{});S.b(3.9,1.1,0,.07,1440.92,1441.06,2,'#4d382c')}
  // parapet de blocs irréguliers le long de la route, entaille du poteau indicateur, vache blanche du jardin
  {const T=repere([0,0],[1,0]),N=[[2892.4,-1534.5],[2891.1,-1535.0],[2889.1,-1536.2],[2887.3,-1538.1],[2885.95,-1539.8]],B=[[2885.6,-1540.3],[2884.5,-1542.2],[2882.1,-1544.7],[2880.2,-1548.0],[2880.0,-1551.2],[2881.0,-1553.6]],w=(u,z)=>[u,z];
   for(const l of[N,B]){const W=chemin(T,l),R_=chemin(T,[...l].reverse()),g=s=>{const p=W.V(s,0,.35);return K.hAt(p[0],p[2])},h=s=>Math.max(1442.66,g(s)+.55),L=W.L,gr=s=>{const p=R_.V(s,0,.75);return Math.min(g(L-s),K.hAt(p[0],p[2]))-.4},dos={V:(s,y,e=0)=>R_.V(s,y,.45+e)},co=['#8f8c86','#9d988e','#807d79','#a89f8e','#8a8278'];lit(W,0,L,s=>g(s)-.3,h,'#8d887e',[],.45);lit(dos,0,L,gr,s=>h(L-s),'#8d887e',[],.02);assises(W,0,L,s=>g(s)-.12,h,3,co,{w:.5,e:.06});assises(dos,0,L,s=>Math.max(gr(s)+.2,h(L-s)-1.3),s=>h(L-s),3,co,{w:.62,e:.06});chaperon(W,0,L,-.47,.05,s=>h(s),.09,'#9b968c',PIERRE);X.choc(T,l.map(p=>w(...p)),1439,1442.9);
    for(let s=.1;s<L-.4;s+=.5){const p=W.V(s+.25,0,-.2);neige(T,p[0]-.2,.4,p[2]-.2,p[2]+.2,h(s+.25)+.09,.08)}}
   const V=repere([2870.3,-1528.8],[.62,-.785]);const y=K.hAt(2870.3,-1528.8);vache(V,0,0,y,.95,lin('#e6e5e1'));X.choc(V,[[-.6,0],[.7,0]],y-.5,y+1.4)}},
 // --- 257 : maison basse sous la route, sa passerelle ---
 kroute(){graine(257);const M=dec(m(1),-.62),O=outils(K,M),{b}=O,A=.62,Z=13.02,tp=haut(K,M),wd=1444.62,EN='#cdbdab',BV='#8a5836',ho=[{u:7.4,w:.45,y:1444.0,h:.5},{u:8.45,w:.75,y:1442.7,h:1.85},{u:9.75,w:.45,y:1444.0,h:.5},{u:11.3,w:.7,y:1443.38,h:.98},{u:9.45,w:.45,y:1441.7,h:.5}];
  peau(M,{u0:A,u1:Z,y0:1438.2,top:tp,ho:ho.map(f=>({...f,d:.165,c:'#b9aa98'})),s:58,ret:EN,dessin:P=>{patine(P,A,Z,1439,1444.7,EN,{s:'#b3a290',l:'#dccfbf',ho,b:'#978a7a'});P.fend(4.6,1443.8,2.6,-1.6)}});
  planches(M,O,A,Z,wd,tp,'#7a4a34',[],.17);{const U=[...Array(125)].map((_,i)=>A+i*.1).filter(u=>tp(u)>wd+.05),a=U[0];b(a,U[U.length-1]-a,0,.05,wd-.05,wd+.03,BOIS,'#5f3a2a')}
  clos(M,O,5.05,1.5,1443.4,.95,BV,'#d6c9b8');for(const f of[ho[0],ho[2],ho[4]]){O.fen(f.u,f.w,f.y,f.h,-.08,'#8d8983',{v:1,sd:.3});O.appui(f.u-.06,f.w+.12,f.y,.07,'#bdb0a0')}
  for(let i=0;i<4;i++)b(8.46+i*.183,.178,-.1,-.05,1442.72,1444.53,BOIS,O.va('#5b4034',.2));fin(()=>{for(let j=0;j<5;j++)b(8.5,.66,-.05,-.02,1442.95+j*.34,1443.05+j*.34,BOIS,O.va('#4d362c'))});
  O.fen(11.3,.7,1443.38,.98,-.08,'#6a4630',{v:2,sd:.25});for(const[u,s]of[[11.3,-1],[12.0,1]]){const w=.38;for(let i=0;i<4;i++)b(u+(s<0?-w:0)+i*w/4,w/4-.004,.03,.06+(s<0?3-i:i)*.03,1443.36,1444.38,BOIS,O.va(BV,.2))}O.appui(11.1,1.1,1443.36,.09,'#bdb0a0');
  b(12.8,.48,0,.2,1440.6,1441.15,PT,'#a7a8a6');b(13.3-.02,.48,-.02,.2,1440.6,1441.15,PT,'#9fa19f');tube([M.V(12.85,1443.3,.03),M.V(12.85,1441.2,.05)],.02,'#5d5a57',0,5);b(12.7,.2,0,.12,1443.3,1443.55,PT,'#d3cec4');
  // passerelle de bois : de la porte à la route
  {const P=[[8.75,.05,1442.68],[8.35,2.0,1442.6],[7.75,4.4,1442.4],[7.05,7.3,1442.1]],n=46,at=t=>{const x=t*3,i=Math.min(2,Math.floor(x)),f=x-i;return P[i].map((v,j)=>v+(P[i+1][j]-v)*f)},c='#6f655b',w=.72;for(let i=0;i<n;i++){const[u,k,y]=at((i+.5)/n);M.b(u-w,2*w,k-.074,k+.074,y-.05,y,2,O.va(c,.3));if(i%3===0){pas(M,u-w,2*w,k-.24,k+.24,y);neige(M,u-w+.05,2*w-.1,k-.22,k+.22,y,.07)}}
   for(const s of[-1,1]){for(const h of[.35,.68,1.0])for(let i=0;i<3;i++){const a=P[i],z=P[i+1];tube([M.V(a[0]+s*w,a[2]+h,a[1]),M.V(z[0]+s*w,z[2]+h,z[1])],.045,c,0,4)}for(let i=0;i<=6;i++){const[u,k,y]=at(i/6);M.b(u+s*w-.05,.1,k-.05,k+.05,y-.25,y+1.05,2,O.va(c,.2))}X.choc(M,P.map(p=>[p[0]+s*w,p[1]]),1441.6,1443.6);const a=P[0],z=P[3];tube([M.V(a[0]+s*.5,a[2]-.16,a[1]),M.V(z[0]+s*.5,z[2]-.16,z[1])],.09,'#5a5048',0,6)}for(const[u,k]of[[8.3,2.4],[7.7,4.8]]){const g=K.hAt(...M.at(u,k));M.b(u-.6,.14,k-.07,k+.07,g-.2,1442.35,2,'#5a5048');M.b(u+.5,.14,k-.07,k+.07,g-.2,1442.35,2,'#5a5048')}}
  // côté du jardin de la maison de pierre : volets, porche vitré
  {const S=dec(m(0),-.62),Os=outils(K,S),L=S.L+.62,ts=haut(K,S),g=u=>K.hAt(...S.at(u,.1));peau(S,{u0:.62,u1:L,y0:1435.4,top:ts,ho:[],s:52,ret:EN,dessin:P=>{patine(P,.62,L,1436,1444,EN,{s:'#b3a290',l:'#dccfbf',b:'#978a7a',p:1439.3});P.bo(-1,1434,15,5.2,'#8d8678')}});
   clos(S,Os,6.95,1.5,1439.65,1.6,BV,'#d6c9b8');for(const f of[0])tube([S.V(.8,1443.5,.5),S.V(.8,1443.2,.08),S.V(.8,g(.8),.08)],.04,'#6d5a4e');
   const y=1440.1,D=1.35,a=9.4,z=L-.05;S.b(a,z-a,0,D,g(10)-.4,y,9,'#a59b8c');pas(S,a,z-a,0,D,y);S.b(a-.12,z-a+.24,-.02,D+.2,1442.62,1442.68,ME,'#a9857c',1442.62,1442.68);for(const u of[a,z-.09])S.b(u,.09,D-.09,D,y,1442.62,HP,'#4a3028');S.b(a,z-a,D-.06,D-.01,y,y+.95,HP,'#4a3028');vit(S,a+.09,z-a-.18,y+.95,1.6,D-.04,.3);S.b((a+z)/2-.03,.06,D-.07,D,y+.95,1442.6,HP,'#4a3028');X.choc(S,[[a,D],[z,D],[z,0]],1438.5,1442.6);
   for(let j=0;j<5;j++){const u=a-(5-j)*.29,h=y-(5-j)*.18;S.b(u,.31,.15,D-.1,h-.5,h,9,Os.va('#c6b89c',.1));pas(S,u,.29,.15,D-.1,h);neige(S,u,.28,.2,D-.15,h,.06)}}},
 // --- 259 et 2286 : maison ocre aux volets bleus ; le totem du carrefour est ici pour son orientation ---
 kbleue(){graine(2286);const E='#b9a07f',BL='#8396ad',LI='#5d3b32',en='#d2cabb',BR='#7d4a2e';
  const ligne=(M,O,A,Z,y0,ho,cl,top)=>peau(M,{u0:A,u1:Z,y0,top,ho:ho.map(f=>({...f,d:.165,c:en})),s:54,ret:E,dessin:P=>{patine(P,A,Z,1439.5,1451,E,{s:'#9c8262',l:'#cdb698',ho:[...ho,...cl],b:'#87755f',p:1440});for(let i=0;i<5;i++)P.fend(A+rn()*(Z-A),1447-rn()*2,.8+rn(),-1.4)}});
  const contour=(M,f,e=.13)=>{for(const x of[f.u-e,f.u+f.w])M.b(x,e,0,.022,f.y,f.y+f.h,CREPI,en);M.b(f.u-e,f.w+2*e,0,.022,f.y+f.h,f.y+f.h+e,CREPI,en)};
  // côté cour : deux balcons de fer sous auvents, porte bleue et son petit toit, lucarne
  {const M=dec(m(1),-.4),O=outils(K,M),{b}=O,ho=[{u:4.05,w:.95,y:1444.12,h:2.35},{u:7.05,w:.8,y:1445.0,h:1.4},{u:9.95,w:1.05,y:1444.12,h:2.3},{u:7.0,w:1.0,y:1441.55,h:2.05},{u:4.1,w:.85,y:1441.85,h:1.65},{u:9.3,w:1.8,y:1440.9,h:2.3}],tp=haut(K,M,.15);ligne(M,O,.4,14.1,1439,ho,[],tp);
   for(const f of[ho[0],ho[2]]){contour(M,f);for(const s of[0,1])O.volet(f.u+s*f.w/2+.003,f.w/2-.006,f.y,f.h,-.05,BL,{});b(f.u-.3,f.w+.6,0,.06,f.y+f.h+.04,f.y+f.h+.28,BOIS,O.va(LI))}contour(M,ho[1]);ouv(M,O,7.05,.8,1445.0,1.4,[6.6,.42],[7.88,.42],BL,'#d5d3cd',{pb:[.38,.68]});b(6.8,1.3,0,.06,1446.45,1446.7,BOIS,O.va(LI));
   for(const[u,w,h]of[[3.4,2.6,1447.0],[8.9,3.3,1446.95]]){dalle(M,u,u+w,1.05,1444.1,.12,.16,'#6a5a50');fin(()=>{const I='#4a3833';for(const y of[1444.2,1445.05])b(u,w,1.0,1.03,y,y+.035,PT,I);for(let i=0;i<=w/.12;i++)b(u+i*.12,.016,1.005,1.022,1444.12,1445.06,PT,I);for(const x of[u,u+w-.03]){for(const y of[1444.2,1445.05])b(x,.03,0,1.0,y,y+.035,PT,I);for(let k=.1;k<1;k+=.12)b(x+.007,.016,k,k+.016,1444.2,1445.06,PT,I);b(x,.035,.98,1.015,1444,h,PT,I)}});
    const n=Math.round((w+.5)/.09);for(let i=0;i<n;i++){const x=u-.25+i*.09,q=sc(lin('#8c8a88'),i%2?1:.8);Q(M.V(x,h,1.2),M.V(x+.09,h,1.2),M.V(x+.09,h+.38,0),M.V(x,h+.38,0),METAL,q);Q(M.V(x+.09,h-.015,1.2),M.V(x,h-.015,1.2),M.V(x,h+.365,0),M.V(x+.09,h+.365,0),METAL,sc(q,.5))}b(u-.25,w+.5,1.14,1.2,h-.1,h-.02,BOIS,LI);pas(M,u,w,0,1.05,1444.1);neige(M,u+.05,w-.1,.05,1.0,1444.1,.07)}
   for(let i=0;i<6;i++)b(7.0+i/6,1/6-.005,-.1,-.05,1441.55,1443.6,BOIS,O.va('#3f5c8c',.2));contour(M,ho[3],.1);for(let i=0;i<14;i++){const x=6.6+i*.165,q=O.va('#9c7468',.3);Q(M.V(x,1443.62,1.0),M.V(x+.155,1443.62,1.0),M.V(x+.155,1444.12,0),M.V(x,1444.12,0),CREPI,q);Q(M.V(x+.155,1443.58,1.0),M.V(x,1443.58,1.0),M.V(x,1444.08,0),M.V(x+.155,1444.08,0),BOIS,sc(q,.5))}for(const x of[6.7,8.7])tube([M.V(x,1443.05,.03),M.V(x,1443.62,.85)],.04,LI,0,4);b(6.8,1.4,0,.8,1441.0,1441.53,CIMENT,'#8f897e');pas(M,6.8,1.4,0,.8,1441.53);
   contour(M,ho[4]);O.fen(4.1,.85,1441.85,1.65,-.08,'#6a5a4c',{v:2,sd:.2});O.fen(9.3,1.8,1440.9,2.3,-.08,'#5a4a40',{v:2,sd:.4});for(const[x,w]of[[8.35,.88],[11.15,.9]])O.volet(x,w,1440.9,2.3,.05,'#4f7d9c',{});b(9.1,2.2,0,.06,1443.22,1443.44,BOIS,LI);
   // lucarne de tôle
   b(7.45,1.7,-1.9,-.42,1447.6,1448.95,ME,'#7e8a94');vit(M,7.75,1.1,1448.25,.55,-.41,.3);cadre(M,7.7,1.2,1448.2,.65,.06,-.42,-.38,'#6d7780');for(let i=0;i<10;i++){const x=7.15+i*.23;Q(M.V(x,1448.95,.05),M.V(x+.22,1448.95,.05),M.V(x+.22,1449.72,-2.1),M.V(x,1449.72,-2.1),METAL,sc(lin('#8d979c'),i%2?1:.85))}Q(M.V(9.45,1448.91,.05),M.V(7.15,1448.91,.05),M.V(7.15,1449.68,-2.1),M.V(9.45,1449.68,-2.1),METAL,lin('#4c5257'));
   tube([M.V(.1,1447.35,.85),M.V(14.4,1447.35,.85)],.06,'#7d7a78',1);
   // clôture de planches sombres sur son muret, devant le bout de la cour
   {const P=[[9.0,2.9],[12.2,3.0],[14.6,2.5],[14.9,.6]];for(let i=0;i<3;i++){const p=M.at(...P[i]),q=M.at(...P[i+1]),l=Math.hypot(q[0]-p[0],q[1]-p[1]),T=repere(p,[(q[0]-p[0])/l,(q[1]-p[1])/l]),W=chemin(T,[[0,0],[l,0]]),g=s=>K.hAt(...T.at(s,.1)),h=s=>g(s)+.45;lit(W,0,l,s=>g(s)-.4,h,'#8b8172',[],.3);moellons(W,0,l,s=>g(s)-.15,h,.3,['#8a7f70','#776f66','#9a8b72'],{e:.05});for(let j=0;j<11;j++)T.b(0,l,-.16,-.12,h(l/2)+.02+j*.14,h(l/2)+.145+j*.14,2,O.va('#3f302a',.3));for(let s=0;s<l;s+=1.8)T.b(s,.09,-.25,-.16,h(s)-.1,h(s)+1.6,2,'#3a2c26');neige(T,.05,l-.1,-.2,-.05,h(l/2)+1.56,.05)}X.choc(M,P,1438.5,1442.4)}}
  // pignon sur le carrefour
  {const M=dec(m(2),-.9),O=outils(K,M),A=.9,Z=8.23,ho=[{u:3.45,w:.6,y:1448.05,h:1.2},{u:6.45,w:.58,y:1448.05,h:1.2},{u:2.62,w:.78,y:1445.3,h:1.4},{u:6.55,w:.75,y:1445.3,h:1.4},{u:4.65,w:.36,y:1450.4,h:.42}];ligne(M,O,A,Z,1438.3,ho,[],haut(K,M,.1));for(const f of ho.slice(0,4)){contour(M,f,.09);ouv(M,O,f.u,f.w,f.y,f.h,[f.u-.47,.45],[f.u+f.w+.02,.45],BL,f.y>1447?'#d5d3cd':'#9a6a48',{pb:[.38,.68]})}
   const c=['#a8977c','#958871','#b3a48a'];for(const[x,s]of[[A,1],[Z,-1]])for(let y=1439;y<1447;y+=.42){const w=.28+.25*rn();O.b(s>0?x:x-w,w,0,.018,y,y+.36,CREPI,O.va(c[rn()*3|0],.2))}}
  // pignon nord-ouest : conduit épais, fenêtre brune entourée de blanc
  {const M=m(0),O=outils(K,M),{b}=O,L=M.L,ho=[{u:2.5,w:.6,y:1448.4,h:1.1},{u:2.75,w:.55,y:1445.0,h:1.6},{u:2.1,w:1.5,y:1441.98,h:1.2},{u:5.65,w:.5,y:1448.05,h:1.05},{u:4.55,w:.36,y:1442.3,h:.6}];ligne(M,O,0,L,1438.4,ho,[],haut(K,M,.1));for(const f of[ho[0],ho[1],ho[3]]){contour(M,f,.08);ouv(M,O,f.u,f.w,f.y,f.h,[f.u-.47,.45],[f.u+f.w+.02,.45],BL,'#d5d3cd',{pb:[.5]})}contour(M,ho[2],.24);O.fen(2.1,1.5,1441.98,1.2,-.08,BR,{v:3,sd:.3});contour(M,ho[4],.07);O.fen(4.55,.36,1442.3,.6,-.08,'#c9c7c0',{v:1,sd:.3});b(3.95,.75,0,.42,1443.3,Math.min(K.yR(...M.at(3.9,-.1)),K.yR(...M.at(4.75,-.1)))+.25,CREPI,'#9c8a72');tube([M.V(4.35,1443.3,.2),M.V(4.35,1443.05,.2),M.V(4.6,1443.0,.2),M.V(4.62,1443.35,.22)],.07,'#a9acac',0,8);tube([M.V(6.6,1444.2,.05),M.V(6.6,1442.3,.05)],.04,'#8f9294',0,6);
   const c=['#a8977c','#958871','#b3a48a'];for(const[x,s]of[[0,1],[L,-1]])for(let y=1440;y<1447.4;y+=.4){const w=.28+.28*rn();b(s>0?x:x-w,w,0,.03,y,y+.34,PIERRE,O.va(c[rn()*3|0],.2))}}
  // totem « le Mercantour », debout sur son socle devant les pompes ; tourné vers le sud-ouest comme le côté jardin d'ici
  {const M=m(3),t=A_().at(2.98,8.75),p=M.at(0,0),d=[t[0]-p[0],t[1]-p[1]],u=d[0]*M.D[0]+d[1]*M.D[1],k=d[0]*M.o[0]+d[1]*M.o[1],y=1442.6,w=1.0,e=.11;M.b(u-w/2,w,k-e,k+e,y,y+3.45,PT,'#dcdad6');M.b(u-w/2-.02,w+.04,k-e*.7,k+e*.7,y+3.45,y+3.5,PT,'#c9c7c3');for(const[i,n]of['wto3','wto2','wto1'].entries()){M.ens(u-w/2+.01,w-.02,y+.02+i*1.14,y+1.16+i*1.14,k+e+.006,[n])}M.r(u-w/2+.03,w-.06,y+.03,y+3.42,k+e+.003,PT,'#6a3b40');Q(M.V(u+w/2-.03,y+.03,k-e-.004),M.V(u-w/2+.03,y+.03,k-e-.004),M.V(u-w/2+.03,y+3.42,k-e-.004),M.V(u+w/2-.03,y+3.42,k-e-.004),METAL,lin('#6a3b40'));neige(M,u-w/2,w,k-e*.6,k+e*.6,y+3.5,.05)}}
 }};
