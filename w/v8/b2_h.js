// Beuil : façades et abords manquants relevés au contrôle du 29 décembre (820, 797, 796, 2304, 787, 257/2292, 1397, 2365, 1404, 2320).
// D'après les photos de rue (IGN 2026 ; regard seulement) recalées sur le laser. Fonctions zh_* : s'AJOUTENT à celles de la maison (voir hH_integration.txt).
// u : depuis le coin gauche du mur, vu de dehors ; k : avancée devant le mur ; altitudes en mètres (moins 1400 dans mur()). Outils repris de be_nice.js.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,MOEL,PAS_,graine,rn}=outil;
const Z0=1400,TAU=Math.PI*2;
export const R={zh_mai:[0,0,336,88]},H=96;
export const dessine=(g,Y)=>{g.fillStyle='#38261d';g.fillRect(0,Y,336,88);g.fillStyle='#efece4';g.font='700 74px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('MAIRIE',168,Y+47,316)};
export const maisons=(K,X,m)=>{const{tube,neige,pas,fin,choc,pots}=X,hx=K.hex;
 // côté i ; A : cote u du bord gauche du mur (contour moins retrait)
 const F=(i,A,av=0)=>{const M=m(i),o={...M,A,Z:A+M.L,at:(u,k=0)=>M.at(u-A,k+av),V:(u,y,k=0)=>M.V(u-A,y,k+av),b:(u,w,k0,k1,...s)=>M.b(u-A,w,k0+av,k1+av,...s),r:(u,w,y0,y1,k,...s)=>M.r(u-A,w,y0,y1,k+av,...s)};o.O=outils(K,o);o.t=u=>K.yR(...o.at(Math.min(o.Z-.05,Math.max(A+.05,u)),-.06-av))-.2;o.g=(u,k=0)=>K.hAt(...o.at(u,k));return o};
 const hors=(ho,u,y,g=0)=>ho.some(h=>u>h.u-g&&u<h.u+h.w+g&&y>h.y-g&&y<h.y+h.h+g),fy=v=>typeof v==='function'?v:()=>v;
 // colonnes d'un pan percé de ses ouvertures
 const pan=(M,u0,u1,yb,yt,ho,f)=>{yb=fy(yb);yt=fy(yt);const s=new Set([u0,u1]);for(let u=u0+.7;u<u1-.1;u+=.7)s.add(u);let c=u0;for(let i=0;i<=80;i++){const u=u0+(u1-u0)*i/80;if(yt(u)>yt(c))c=u}s.add(c);for(const h of ho)for(const u of[h.u,h.u+h.w])if(u>u0&&u<u1)s.add(u);const U=[...s].sort((a,b)=>a-b);
  for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i];if(b-a<.004)continue;const q=(a+b)/2;let y=null;for(const h of ho.filter(h=>h.u<q&&h.u+h.w>q&&h.y+h.h>yb(q)&&h.y<yt(q)).sort((p,r)=>p.y-r.y)){const p=y??yb(a),r=y??yb(b);if(h.y>Math.max(p,r)+.01)f(a,b,p,r,h.y,h.y);y=h.y+h.h}const p=y??yb(a),r=y??yb(b);if(yt(q)>(p+r)/2+.02)f(a,b,p,r,Math.max(r,yt(b)),Math.max(p,yt(a)))}};
 // pierre : fond de moellons au mortier, puis pierres saillantes
 const moel=(M,z,ho)=>{const[u0,u1,yb,yt,c,o={}]=z,e=o.k??.014,k=lin(c);pan(M,u0,u1,yb,yt,ho,(a,b,y0,y1,y2,y3)=>Q(M.V(a,y0,e),M.V(b,y1,e),M.V(b,y2,e),M.V(a,y3,e),MOEL,k));
  const B=fy(yb),T=fy(yt),n=Math.round((u1-u0)*Math.max(.5,T((u0+u1)/2)-B((u0+u1)/2))*(o.n??5));for(let i=0;i<n;i++){const u=u0+.15+rn()*(u1-u0-.3),y=B(u)+rn()*(T(u)-B(u)-.25);if(y<B(u)+.05||hors(ho,u,y,.24))continue;const w=.09+.13*rn(),h=.05+.07*rn(),N=6,q=lin(['#8d857a','#a3937a','#7c766e','#96897a','#b0a48c'][rn()*5|0]).map((v,j)=>v*.55+k[j]*.45),P=[...Array(N)].map((_,j)=>{const a=j/N*TAU+.4,r=.8+.3*rn();return[Math.cos(a)*w*r,Math.sin(a)*h*r]}),d=.018+.022*rn(),ta=rn()*.02;
   for(let j=0;j<N;j++){const a=P[j],b=P[(j+1)%N];Q(M.V(u+a[0],y+a[1],e),M.V(u+b[0],y+b[1],e),M.V(u+b[0]*.74,y+b[1]*.74,e+d+ta*b[0]*4),M.V(u+a[0]*.74,y+a[1]*.74,e+d+ta*a[0]*4),PIERRE,sc(q,.86))}for(let j=0;j<N;j+=2){const a=P[j],b=P[(j+1)%N],c=P[(j+2)%N],v=p=>M.V(u+p[0]*.74,y+p[1]*.74,e+d+ta*p[0]*4);if(j<N-2)Q(v(a),v(b),v(c),v(P[N-1]),PIERRE,q)}}
  // chaîne d'angle
  for(const s of o.ch??[])for(let y=B(s),j=0;y<T(s)-.3;j++){const h=.2+.14*rn(),l=j%2?.26:.42,x=Math.abs(s-u0)<.01?s:s-l;M.O.b(x,l,-.02,.035+.02*rn(),y+.01,Math.min(T(s)-.05,y+h),PIERRE,sc(lin('#978b79'),.46+.22*rn()));y+=h}};
 // bardage : v lames debout, h lames couchées
 const lames=(M,z,ho)=>{const[u0,u1,yb,yt,c,o={}]=z,B=fy(yb),T=fy(yt),e=o.e??.035,k0=o.k??.004,p=o.p??.15,C=()=>M.O.va(c,.26);{const kf=k0+e*.55,q0=sc(lin(c),.72);pan(M,u0,u1,yb,u=>T(u)-.015,ho,(a,b,y0,y1,y2,y3)=>Q(M.V(a,y0,kf),M.V(b,y1,kf),M.V(b,y2,kf),M.V(a,y3,kf),BOIS,q0))}if(o.h){for(let y=B(u0),j=0;y<Math.max(...[0,.25,.5,.75,1].map(f=>T(u0+(u1-u0)*f)));y+=p,j++){let S=[],a=null;const N=60;for(let i=0;i<=N+1;i++){const u=u0+(u1-u0)*i/N,v=i<=N&&T(u)>y+p*.5;if(v&&a===null)a=u;if(!v&&a!==null){S.push([a,Math.min(u1,u)]);a=null}}for(const h of ho)if(y+p>h.y+.01&&y<h.y+h.h-.01)S=S.flatMap(([a,b])=>[[a,Math.min(b,h.u)],[Math.max(a,h.u+h.w),b]]).filter(q=>q[1]-q[0]>.03);
   for(const[a,b]of S){let x=a;while(x<b-.02){let g=Math.min(b,x+2.5+2*rn());if(b-g<.7)g=b;M.O.b(x+.002,g-x-.004,k0-.02,k0+e+(j%2)*.006,y+.004,y+p,BOIS,C());x=g}}}}
  else{const n=Math.round((u1-u0)/p),q=(u1-u0)/n;for(let i=0;i<n;i++){const u=u0+i*q,x=u+q/2;let S=[[B(x)-(o.fe?.05*(i%2):0),T(x)-.02]];for(const h of ho)if(x>h.u-q*.45&&x<h.u+h.w+q*.45)S=S.flatMap(([a,b])=>[[a,Math.min(b,h.y)],[Math.max(a,h.y+h.h),b]]).filter(v=>v[1]-v[0]>.04);for(const[a,b]of S)if(b-a>.04)M.O.b(u+.002,q-.004,k0-.02,k0+e+(i%2)*.007,a,b,BOIS,C())}}};
 // tout ce qui ferme une ouverture : t = f fenêtre, v volets clos, p porte, n trou, g rideau de garage ; vo volets ouverts (teinte), li linteau, ap appui, ba barreaux
 const pose=(M,h)=>{const O=M.O,{u,w,y,h:e,c='#5a3a2a'}=h,r=h.r??0;
  if(h.t==='f')O.fen(u,w,y,e,-.095,c,{v:h.v??2,pb:h.pb,sd:h.sd??.12+.7*rn(),bas:h.bas});
  if(h.t==='v'){const n=h.v??(w>.75?2:1);for(let i=0;i<n;i++)O.volet(u+w*i/n+.006,w/n-.012,y+.01,e-.02,-.05,c,{pent:i?1:-1,p:h.p,bar:h.bar})}
  if(h.t==='p'){const v=h.vi??0;O.b(u,.07,-.15,-.05,y,y+e,BOIS,O.va(c,.1));O.b(u+w-.07,.07,-.15,-.05,y,y+e,BOIS,O.va(c,.1));O.b(u,w,-.15,-.05,y+e-.07,y+e,BOIS,O.va(c,.1));const n=h.v??1,W=(w-.14)/n;for(let i=0;i<n;i++){const x=u+.07+W*i;O.ais(x,W-.008,y+.01,(e-.09)*(1-v),-.08,c,.12);if(v){O.vitre(x+.06,W-.12,y+e*(1-v),(e-.09)*v-.05,-.12,.3);for(const s of[x,x+W-.068])O.b(s,.06,-.13,-.08,y+e*(1-v),y+e-.07,BOIS,O.va(c,.1));O.b(x,W-.008,-.13,-.08,y+e-.14,y+e-.07,BOIS,O.va(c,.1));for(let j=1;j<(h.nv??1);j++)O.b(x+.05,W-.1,-.13,-.09,y+e*(1-v)+(e*v-.1)*j/h.nv,y+e*(1-v)+(e*v-.1)*j/h.nv+.03,BOIS,O.va(c,.1))}else for(const f of[.18,.8])O.b(x+.02,W-.05,-.08,-.055,y+e*f-.05,y+e*f+.05,BOIS,O.va(c,.1))}O.b(u+w*(n>1?.5:.82)-.02,.04,-.08,-.03,y+e*.46,y+e*.46+.12,METAL,'#4a4642')}
  if(h.t==='g'){const n=Math.round(e/.1);for(let j=0;j<n;j++)O.b(u,w,-.14,-.1+.014*(j%2),y+e*j/n,y+e*(j+1)/n-.004,METAL,O.va(c,.08))}
  if(h.ba)fin(()=>{const n=Math.max(2,Math.round(w/.13));for(let i=1;i<n;i++)O.b(u+w*i/n-.007,.014,-.05,-.036,y,y+e,METAL,h.ba);for(const f of[.12,.88])O.b(u,w,-.052,-.04,y+e*f,y+e*f+.02,METAL,h.ba)});
  if(h.vo){const n=h.vn??2,W=w/n,k=(h.vk??.03)+.035;for(const s of n===1?[h.vs??0]:[0,1]){const x=s?u+w+.03:u-W-.03;O.volet(x,W,y-.02,e+.03,k,h.vo,{pent:s?-1:1});if(h.z)for(const a of[0])Q(M.V(x+.05,y+e*.2,k+.024),M.V(x+.13,y+e*.2,k+.024),M.V(x+W-.05,y+e*.78,k+.024),M.V(x+W-.13,y+e*.78,k+.024),BOIS,O.va(h.vo,.1))}}
  if(h.li)O.b(u-(h.ld??.2),w+2*(h.ld??.2),-.03,.035+r,y+e,y+e+(h.lh??.15),BOIS,O.va(h.li,.15));
  if(h.ap)O.appui(u-.07,w+.14,y,.06+r,h.ap);
  if(h.cd)for(const[a,l,p,q]of[[u-.2,.2,y-.02,y+e+.12],[u+w,.2,y-.02,y+e+.12],[u,w,y+e,y+e+.12]])O.b(a,l,-.01,.032,p,q,CREPI,h.cd)};
 // mur complet : crépi peint, pans de pierre (st), bardages (bd), ouvertures [t,u,w,y,h,teinte,options]
 const mur=(M,o)=>{const ho=(o.ho??[]).map(([t,u,w,y,h,c,p={}])=>({t,u,w,y:y+Z0,h,c,...p})),y0=(o.y0??0)+Z0,top=o.top??M.t,cr=o.c??'#b9b2a4';peau(M,{u0:M.A,u1:M.Z,y0,top,s:o.s??45,ret:cr,ho:ho.map(h=>({...h,d:.165,c:h.jc??cr,fond:h.t==='f'?null:h.t==='n'?'#1d1a18':'#2c2622'})),dessin:P=>{P.bo(M.A-1,y0-1,M.Z-M.A+2,40,cr);o.dessin?.(P);const Y=Math.max(...[0,.25,.5,.75,1].map(f=>top(M.A+(M.Z-M.A)*f)));P.use(M.A,M.Z,y0,Y,'#'+(o.f??'6f675b'),'#'+(o.cl??'e9e2d2'),o.us??.5);for(const h of ho)if(h.t!=='g'&&h.t!=='p')P.coul(h.u-.05,h.y,h.w+.1,.7,'#6a6156',.14);const g=M.g((M.A+M.Z)/2,.4);P.coul(M.A,g+.5,M.Z-M.A,.6,'#5f574b',.18)}});
  for(const z of o.st??[])moel(M,z,ho);for(const z of o.bd??[])lames(M,z,ho);for(const h of ho)pose(M,h);return ho};
 // chevrons apparents, planche de rive et gouttière sous un égout
 const egout=(M,u0,u1,kd,c,o={})=>{const y=(u,k)=>K.yR(...M.at(u,k))-.17;fin(()=>{for(let u=u0+.15;u<u1;u+=o.p??.65){const a=y(u,0),b=y(u,kd-.06),e=.13,w=.09,q=M.O.va(c,.25);for(const[x,s]of[[u,0],[u+w,1]]){const p=[M.V(x,a-e,-.05),M.V(x,b-e,kd-.05),M.V(x,b,kd-.05),M.V(x,a,-.05)];Q(...(s?p.reverse():p),BOIS,q)}Q(M.V(u,a-e,-.05),M.V(u+w,a-e,-.05),M.V(u+w,b-e,kd-.05),M.V(u,b-e,kd-.05),BOIS,sc(q,.75));Q(M.V(u,b-e,kd-.05),M.V(u+w,b-e,kd-.05),M.V(u+w,b,kd-.05),M.V(u,b,kd-.05),BOIS,q)}});if(o.go!==0)tube([M.V(u0-.1,y(u0+.1,kd-.08)+.02,kd+.04),M.V(u1+.1,y(u1-.1,kd-.08)-.02,kd+.04)],.065,o.go??'#77797a',1)};
 const desc=(M,u,y0,y1,c='#8f9294',k=.09,r=.045)=>{tube([M.V(u,y1+Z0+.25,k+.35),M.V(u,y1+Z0,k),M.V(u,y0+Z0,k)],r,c)};
 // garde-corps : bois (planches debout) ou fer (barreaux droits, ondulés, treillis)
 const garde=(M,u,w,k0,k,y,h,c,o={})=>{const b=M.O.b,l=o.fer?METAL:BOIS,e=o.fer?.04:.07,C=()=>M.O.va(c,.14),ret=k-e-k0<.02?[0,0]:o.ret??[1,1],L=(v,t)=>{b(u,w,k-e,k,y+v,y+v+t,l,C());[u,u+w-e].forEach((x,i)=>{if(ret[i])b(x,e,k0,k-e,y+v,y+v+t,l,C())})};L(h-e,e);L(.1,o.fer?.03:.06);const np=Math.max(1,Math.round(w/(o.po??2.1)));for(let i=0;i<=np;i++)b(u+(w-e*1.3)*i/np,e*1.3,k-e*1.2,k+.01,y-.12,y+h+(o.dep??0),l,C());
  const bar=(x,z,s)=>{if(o.fer){if(o.on)tube([...Array(6)].map((_,j)=>s?M.V(x,y+.12+(h-.18)*j/5,z+(j%2?.03:-.03)):M.V(x+(j%2?.03:-.03),y+.12+(h-.18)*j/5,z)),.008,c,0,4);else s?b(x-.007,.014,z-.007,z+.007,y+.12,y+h-.03,METAL,c):b(x-.007,.014,z-.007,z+.007,y+.12,y+h-.03,METAL,c)}else s?b(x-.012,.024,z-.045,z+.045,y+.14,y+h-.05,BOIS,C()):b(x-(o.la??.09)/2,o.la??.09,z-.014,z+.014,y+.14,y+h-.05,BOIS,C())},p=o.p??(o.fer?.12:.145);
  const tous=()=>{for(let i=1;i<w/p-.3;i++)bar(u+i*p,k-e/2,0);[u+e/2,u+w-e/2].forEach((x,i)=>{if(ret[i])for(let z=k0+p;z<k-p*.6;z+=p)bar(x,z,1)})};o.fer?fin(tous):tous()};
 // balcon : plancher de bois sur solives ou dalle de ciment
 // --- murs et clôtures hors maison : repère absolu, k vers celui qui regarde ---
 const abs={L:0,o:[0,1],D:[1,0],at:(x,z)=>[x,z],V:(x,y,z)=>[x,y,z]},seg=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],M={L:l,A:0,Z:l,o,D:d,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},g:(u,k=0)=>K.hAt(...at(u,k)),b:(u,w,k0,k1,y0,y1,ll,c)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),[-d[0],-d[1]],o,w,k1-k0,y0,y1,ll,typeof c==='string'?hx(c):c)};M.O=outils(K,M);return M};
 // muret : suite de points [x,z,bas,haut] vus de gauche à droite ; ep épaisseur ; l matière
 const muret=(P,ep,l,c,o={})=>{const k=lin(c);for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],M=seg(p,q),n=Math.max(1,Math.round(M.L/1.2)),f=(j,t)=>p[j]+(q[j]-p[j])*t;for(let j=0;j<n;j++){const s=j/n,t=(j+1)/n,a=s*M.L,b=t*M.L,B=[f(2,s),f(2,t)],T=[f(3,s),f(3,t)];Q(M.V(a,B[0]),M.V(b,B[1]),M.V(b,T[1]),M.V(a,T[0]),l,k);Q(M.V(b,B[1],-ep),M.V(a,B[0],-ep),M.V(a,T[0],-ep),M.V(b,T[1],-ep),l,k);K.quad(M.V(a,T[0]),M.V(b,T[1]),M.V(b,T[1],-ep),M.V(a,T[0],-ep),11,sc(k,.95))}
   if(i===1)Q(M.V(0,p[2],-ep),M.V(0,p[2]),M.V(0,p[3]),M.V(0,p[3],-ep),l,k);if(i===P.length-1)Q(M.V(M.L,q[2]),M.V(M.L,q[2],-ep),M.V(M.L,q[3],-ep),M.V(M.L,q[3]),l,k);
   if(o.pi)for(let x=.1;x<M.L-.1;){const w=.24+.3*rn(),t=(x+w/2)/M.L;if(x+w>M.L)break;roche(K,M,x,x+w-.02,-ep-.02,.04,f(3,Math.min(1,t))-.05,f(3,Math.min(1,t))+.1+.1*rn(),PIERRE,sc(lin('#8f887c'),.8+.35*rn()),.05,.03);x+=w}
   if(o.sa!==0&&l===MOEL)moel(M,[0,M.L,u=>f(2,u/M.L)+.05,u=>f(3,u/M.L),c,{k:.004,n:o.n??4}],[]);
   choc(M,[[0,-ep/2],[M.L,-ep/2]],Math.min(p[2],q[2]),Math.max(p[3],q[3]))}};

 // --- outils ajoutés ---
 // garde-corps suivant des points [x,y,z] (pied) : lisse, traverse basse, poteaux, barreaux droits ou ondulés
 const fil=(P,h,c,o={})=>{const r=o.r??.022,H=o.pied??0;tube(P.map(p=>[p[0],p[1]+h,p[2]]),r,c,0,7);if(o.bas!==0)tube(P.map(p=>[p[0],p[1]+H+.1,p[2]]),r*.55,c,0,5);
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(l<.05)continue;const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],np=Math.max(1,Math.round(l/(o.po??1.8)));for(let j=i===1?0:1;j<=np;j++){const p=at(j/np);tube([[p[0],p[1]-.08,p[2]],[p[0],p[1]+h,p[2]]],r*.9,c,0,6)}
   const n=Math.round(l/(o.p??.13)),M=seg([a[0],a[2]],[b[0],b[2]]);if(o.bar!==0)fin(()=>{for(let j=1;j<n;j++){const p=at(j/n);if(o.on)tube([...Array(5)].map((_,q)=>[p[0]+M.D[0]*(q%2?.025:-.025),p[1]+.1+(h-.12)*q/4,p[2]+M.D[1]*(q%2?.025:-.025)]),.007,c,0,3);else M.O.b(l*j/n-.007,.014,-.007,.007,p[1]+H+.1,p[1]+h-.01,METAL,c)}});
   if(o.choc!==0)choc(M,[[0,0],[l,0]],Math.min(a[1],b[1])-.2,Math.max(a[1],b[1])+h)}};
 // tôle nervurée en pente : k1,y1 égout ; k0,y0 haut ; kd : égout à droite
 const tole=(M,u0,u1,k0,y0,k1,y1,c,o={})=>{const C=lin(c),kd=o.kd??k1,p=o.p??.33,e=.035,n=Math.round((u1-u0)/p),q=(u1-u0)/n,E=u=>k1+(kd-k1)*(u-u0)/(u1-u0),f=(a,b,h,g)=>Q(M.V(a,y1+h,E(a)),M.V(b,y1+h,E(b)),M.V(b,y0+h,k0),M.V(a,y0+h,k0),METAL,sc(C,g));
  f(u0,u1,0,1);{const d=-.05,k=lin(o.des??'#6b4630');Q(M.V(u1,y1+d,E(u1)),M.V(u0,y1+d,E(u0)),M.V(u0,y0+d,k0),M.V(u1,y0+d,k0),BOIS,k);Q(M.V(u0,y1+d,E(u0)),M.V(u1,y1+d,E(u1)),M.V(u1,y1,E(u1)),M.V(u0,y1,E(u0)),METAL,sc(C,.8));Q(M.V(u0,y0+d,k0),M.V(u0,y1+d,E(u0)),M.V(u0,y1,E(u0)),M.V(u0,y0,k0),METAL,sc(C,.8));Q(M.V(u1,y1+d,E(u1)),M.V(u1,y0+d,k0),M.V(u1,y0,k0),M.V(u1,y1,E(u1)),METAL,sc(C,.8))}
  fin(()=>{for(let i=0;i<=n;i++){const u=Math.min(u1-.05,u0+q*i),v=u+.05;f(u,v,e,1.08);Q(M.V(u,y1,E(u)),M.V(u,y1+e,E(u)),M.V(u,y0+e,k0),M.V(u,y0,k0),METAL,sc(C,.75));Q(M.V(v,y0,k0),M.V(v,y0+e,k0),M.V(v,y1+e,E(v)),M.V(v,y1,E(v)),METAL,sc(C,.75))}});
  K.quad(M.V(u0+.05,y1+.1,E(u0)-.05),M.V(u1-.05,y1+.1,E(u1)-.05),M.V(u1-.05,y0+.1,k0),M.V(u0+.05,y0+.1,k0),5,[.13,.125,.12])};
 // nappe posée sur le sol entre deux lignes de même nombre de points ; neige l'hiver
 const nappe=(A,B,n,c,e=.05,va=.1)=>{const C=lin(c),mx=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],S=[];for(let i=0;i<A.length-1;i++){const l=Math.max(1,Math.round(Math.hypot(A[i+1][0]-A[i][0],A[i+1][1]-A[i][1])/.7));for(let j=0;j<l;j++)S.push([mx(A[i],A[i+1],j/l),mx(B[i],B[i+1],j/l)])}S.push([A.at(-1),B.at(-1)]);const V=(p,q,t)=>{const m=mx(p,q,t);return[m[0],K.hAt(...m)+e,m[1]]};for(let i=1;i<S.length;i++)for(let j=0;j<n;j++){let q=[V(...S[i-1],j/n),V(...S[i],j/n),V(...S[i],(j+1)/n),V(...S[i-1],(j+1)/n)];const ny=(q[1][2]-q[0][2])*(q[2][0]-q[0][0])-(q[1][0]-q[0][0])*(q[2][2]-q[0][2]);if(ny<0)q=[q[1],q[0],q[3],q[2]];K.quad(...q,11,sc(C,1-va/2+va*rn()))}};
 // terre ramenée au dos d'un muret : du haut du mur (épaisseur ep) au terrain, d mètres derrière
 const remblai=(P,ep,d,c='#6b7a48')=>{const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l,-(b[0]-a[0])/l]}),pt=(i,k)=>[P[i][0]+N[i][0]*k,P[i][1]+N[i][1]*k],C=lin(c);for(let i=1;i<P.length;i++)for(let j=0;j<3;j++){const V=(n,t)=>{const p=pt(n,ep-.03+(d-ep)*t),g=K.hAt(...p)+.05,h=P[n][3]-.06;return[p[0],Math.max(g,h+(g-h)*t),p[1]]};K.quad(V(i-1,j/3),V(i,j/3),V(i,(j+1)/3),V(i-1,(j+1)/3),11,sc(C,.92+.16*rn()))}};
 const h_=(x,z)=>K.hAt(x,z),pil=(x,z,w,h,c,t='#cfc5b6')=>{const y=h_(x,z),M=seg([x-w/2,z],[x+w/2,z]);M.O.b(0,w,-w/2,w/2,y-.4,y+h,CREPI,c);M.O.b(-.05,w+.1,-w/2-.05,w/2+.05,y+h,y+h+.09,CIMENT,t);neige(M,0,w,-w/2,w/2,y+h+.09,.1);choc(M,[[0,0],[w,0]],y,y+h);return y};

 return{
// ------------------------------------------------ 820, mairie : façade sur le parking (côté 1), photo 9140351c recalée à 1 m près
zh_mairie(){graine(820);const E=F(1,0),O=E.O,b=O.b,EN='#dcc69a',GR='#a4a8a8',BR='#4a2f24',FO='#33231b',y_=(u,k=.25)=>E.g(u,k)-Z0,U=[2.16,5.34,8.25,11.25,14.37];
 mur(E,{y0:Math.min(y_(.5),y_(8),y_(16.5))-.6,c:EN,s:42,us:.35,f:'a98f62',cl:'efdcb4',ho:[...U.map(u=>['f',u,.87,67.75,1.9,BR,{vo:GR,vk:.03,pb:[.36,.68],ap:'#cdb98f'}]),
  ['v',2.3,1.0,Math.max(y_(2.8),64.05)+.05,66.3-Math.max(y_(2.8),64.05)-.05,GR,{v:2}],['v',5.35,.98,64.9,.75,GR,{v:2}],['v',11.3,.85,64.75,.8,GR,{v:2}],['v',14.1,.95,Math.max(y_(14.5),64.2)+.05,66.15-Math.max(y_(14.5),64.2)-.05,GR,{v:2}],['p',8.3,1.3,y_(8.95)+.04,2.05,FO,{v:2}]]});
 egout(E,.05,E.Z-.05,.55,'#4b3528',{p:.8,go:'#8b8f90'});for(const u of[.12,E.Z-.12])tube([E.V(u,E.t(u)+.05,.5),E.V(u,E.t(u)-.3,.09),E.V(u,E.g(u,.3)+.1,.09)],.05,u<1?'#d2bd92':'#8b9092');
 // auvent d'entrée : tôle grise à deux pentes sur charpente brune
 {const c=8.95,w=1.65,k1=2.95,yr=1467.8,ye=1467.0,p=.09,TO=lin('#8d9194'),DS=lin('#4a3024');for(const s of[-1,1]){const V=(f,k,d=0)=>E.V(c+s*w*f,yr+(ye-yr)*f+d,k),q=(d,l,k,h)=>{const P=[V(1,0,d),V(1,k1,d),V(0,k1,d),V(0,0,d)];Q(...((s>0)===!h?[P[1],P[0],P[3],P[2]]:P),l,k)};q(0,METAL,TO,0);q(-p,BOIS,DS,1);K.quad(...(s>0?[V(1,k1,.08),V(1,0,.08),V(0,0,.08),V(0,k1,.08)]:[V(1,0,.08),V(1,k1,.08),V(0,k1,.08),V(0,0,.08)]),5,[.13,.125,.12]);
    const a=[V(1,k1,-.17),V(0,k1,-.17),V(0,k1,.01),V(1,k1,.01)];Q(...(s>0?[a[1],a[0],a[3],a[2]]:a),BOIS,lin('#3e2a20'));
    fin(()=>{for(let j=0;j<=9;j++){const k=k1*j/9,x=(k0,d)=>V(1,k0,d),z=(k0,d)=>V(0,k0,d),m=Math.min(k1-.04,k),P=[x(m,.03),x(m+.04,.03),z(m+.04,.03),z(m,.03)];Q(...(s>0?[P[1],P[0],P[3],P[2]]:P),METAL,sc(TO,1.12))}});
    b(c+s*w-.03,.06,0,k1,ye-.16,ye-.02,BOIS,FO);const x=c+s*1.28-.07;b(x,.14,k1-.4,k1-.26,E.g(x,k1-.3)-.2,ye+.1,BOIS,O.va(FO,.12));choc(E,[[x,k1-.33],[x+.14,k1-.33]],E.g(x,k1-.3),1467);b(x,.12,0,k1-.3,ye-.12,ye+.02,BOIS,O.va(FO,.12))}
  b(c-1.4,2.8,k1-.4,k1-.27,ye-.1,ye+.08,BOIS,FO);b(c-.07,.14,k1-.38,k1-.28,ye+.08,yr-.12,BOIS,FO);b(c-.5,1.0,k1-.27,k1-.24,ye+.02,ye+.3,BOIS,'#38261d');E.ens(c-.42,.84,ye+.05,ye+.27,k1-.23,['zh_mai']);
  {const y=E.g(7.9,k1-.3);O.ais(c-1.14,1.0,y+.05,ye-.15-y,k1-.36,'#3c281e',.12);b(c-.85,.5,k1-.34,k1-.325,y+1.25,y+1.62,CREPI,'#dedcd4')}
  // descente vers la porte : marches de ciment entre le parking et le seuil (cachées par les passants sur la photo)
  {const y1=E.g(c,2.3),y0=E.g(c,.3)+.02,n=Math.max(1,Math.round((y1-y0)/.17));b(c-.95,1.9,0,.75,y0-.3,y0,CIMENT,'#98938a');pas(E,c-.95,1.9,0,.75,y0);for(let i=1;i<=n;i++){const k=.75+1.6*(i-1)/n,y=y0+(y1-y0)*i/n;b(c-.95,1.9,k,k+1.6/n+.02,y-.4,y+.01,CIMENT,O.va('#98938a',.08));pas(E,c-.95,1.9,k,k+1.6/n,y+.01)}}
  for(const u of[c-1.02,c+1.02]){tube([E.V(u,ye-.06,k1-.2),E.V(u,ye-.5,k1-.2)],.008,'#cfcac0',0,4);b(u-.13,.26,k1-.33,k1-.07,ye-.72,ye-.5,CREPI,'#e3dfd6');pots(E,u-.15,.3,k1-.2,ye-.52,[.3,.2,[1.5,.45,.55]])}
  // drapeaux au-dessus de l'auvent
  for(const[du,cs]of[[-.12,['#23418f','#23418f','#23418f']],[.12,['#25408f','#e8e6e0','#c0303a']]]){const a=E.V(c+du,yr+.1,k1-.35),t=E.V(c+du*4.2,yr+.95,k1-.05);tube([a,t],.014,'#c9c5b8',0,5);const g=(f,h)=>[a[0]+(t[0]-a[0])*f,a[1]+(t[1]-a[1])*f-h,a[2]+(t[2]-a[2])*f];cs.forEach((k,j)=>{const h0=j*.2,h1=h0+.2,q=[g(.5,h1),g(.97,h1),g(.97,h0),g(.5,h0)];Q(...q,CREPI,lin(k));Q(q[1],q[0],q[3],q[2],CREPI,lin(k))})}}
 // garde-corps brun sur bordure, au bord du parking ; ouvert devant l'entrée
 for(const[u0,u1]of[[-.9,7.25],[10.7,17.2]]){const k=1.6,n=Math.ceil((u1-u0)/1.4),L=[...Array(n+1)].map((_,i)=>{const u=u0+(u1-u0)*i/n,p=E.at(u,k);return[p[0],Math.max(E.g(u,k),E.g(u,k+.35))+.12,p[1]]});fil(L,.98,'#5a4238',{po:2.1,p:.14,r:.026});for(let i=1;i<L.length;i++){const a=L[i-1],c=L[i],M=seg([a[0],a[2]],[c[0],c[2]]);M.O.b(0,M.L+.01,-.1,.1,Math.min(a[1],c[1])-.5,Math.min(a[1],c[1]),CIMENT,'#9b968c',a[1]-.5,a[1])}}
 for(const u of[2.55,6.75,13.3]){const y=E.g(u+.25,1.95)+.2;b(u,.52,1.57,1.63,y,y+.6,METAL,'#4f372c');b(u+.12,.28,1.63,1.645,y+.14,y+.44,METAL,'#6a5044')}},
// ------------------------------------------------ 797 : étage de bois aligné sur le 796, garage en avancée de 3,2 m sous un appentis de tôle (photo 938da98c)
// suppose le contour du 797 ramené à l'alignement du 796 (voir hH_integration.txt)
zh_ginouest(){graine(1797);const E=F(2,0),G=F(2,0,3.2),EN='#c9b98f',MI='#8a5c34',BR='#7a4c2c',yh=1465.15,k1=1.45,kd=.95,ye=1463.55;
 mur(E,{y0:57.6,c:EN,s:34,bd:[[0,E.Z,1464.9,E.t,'#7d5230',{h:1,p:.16}]],ho:[['f',3.7,3.1,65.32,.46,'#4a3024',{v:4,sd:.5}]]});E.O.b(3.4,3.8,0,.4,1465.84,1465.9,METAL,'#4d3a32');egout(E,.05,E.Z+.2,.42,'#6b4630',{p:.9,go:'#8b8f90'});
 for(const u of[E.Z-.3]){const O=E.O;Q(E.V(u,1465.25,.05),E.V(u+.1,1465.25,.05),E.V(u+.1,1465.9,.55),E.V(u,1465.9,.55),BOIS,lin(MI))}
 const O=G.O,b=O.b,a=.35,z=10.3,gy=u=>G.g(u,.3)-Z0,g0=gy(2.4)+.03;
 mur({...G,A:a,Z:z},{y0:59.7,top:()=>1463.93,c:EN,s:42,us:.6,ho:[['p',1.08,2.65,g0,62.98-g0,BR,{v:1}]],bd:[[a,4.6,1463.0,()=>1463.6,MI,{h:1,p:.2,e:.03}]]});
 // panneaux clairs entre poteaux de bois, poutre et abouts de chevrons
 for(const u of[4.55,7.05,9.55])b(u,.17,-.02,.09,gy(u)+Z0-.2,1463.35,BOIS,O.va('#6b4329',.12));b(4.5,z-4.5,-.02,.13,1463.33,1463.58,BOIS,'#5f3a24');for(const[u,w]of[[4.75,2.27],[7.25,2.27]])b(u,w,-.01,.035,gy(u)+Z0-.1,1463.3,CREPI,'#d3cab2');b(4.2,.3,-.02,.05,gy(4.3)+Z0-.2,1463.0,CIMENT,'#a7a298');
 fin(()=>{for(let u=.5;u<z;u+=.95)b(u,.09,0,.85,1463.47,1463.6,BOIS,O.va('#6b4329'))});
 {const y=gy(5)+Z0;fil([[...G.at(4.6,.3)],[...G.at(5.6,.3)]].map(p=>[p[0],y,p[1]]),1.0,'#5a382c',{po:1,p:.11})}
 // retours du garage
 for(const[u,s]of[[a,-1],[z,1]]){const P=[[-3.2,1464.95],[0,1463.93]].map(([k,y])=>[E.V(u,Math.min(G.g(u,k),1460.5)-.8,k+3.2),E.V(u,y,k+3.2)]),q=s<0?[P[0][0],P[1][0],P[1][1],P[0][1]]:[P[1][0],P[0][0],P[0][1],P[1][1]];Q(...q,CREPI,lin(EN));choc(G,[[u,-3.2],[u,0]],1457,1464)}choc(G,[[a,0],[z,0]],1459.5,1464);
 tole(G,-.05,10.75,-3.17,yh,k1,ye,'#83888b',{kd});tube([G.V(-.05,ye-.05,k1+.05),G.V(10.75,ye-.05,kd+.05)],.06,'#8b8f90',1);tube([G.V(.15,ye-.1,k1),G.V(.2,ye-.35,.9),G.V(.42,ye-.55,.08),G.V(.42,gy(.5)+Z0+.05,.08)],.045,'#8b9092');
 {const p=G.at(11.5,-.7),y=K.hAt(...p);X.para.push([p[0],p[1],y,y+1.95,1.2,'#a07a63'])}},
// ------------------------------------------------ 796 : façade sur la route (côté 2), même photo
zh_ginest(){graine(1796);const E=F(2,0),O=E.O,b=O.b,EN='#dcdad3',VE='#3f6b4d',BR='#3d2a21',RO='#b0412f',yp=1463.4;
 mur(E,{y0:59.4,c:EN,s:46,us:.5,f:'a39c8e',cl:'f0eee8',bd:[[0,E.Z,1465.56,E.t,BR,{p:.16}]],ho:[['n',4.85,.95,63.42,2.12,'#1f1a17',{jc:'#d5d2ca'}],['f',7.05,1.05,64.35,1.08,'#7a4a2c',{ap:'#cfcbc2'}],['f',4.4,.32,65.05,.45,'#5a4034',{v:1,ap:'#cfcbc2'}]]});egout(E,.05,E.Z,.42,'#4a352a',{p:.9,go:'#6d7072'});
 // rideau à lanières de la porte
 for(let i=0;i<13;i++)b(4.87+i*.07,.062,-.07,-.05,yp+.05,1465.5,CREPI,i%3===1?'#6d5a4c':'#cfc6b4');
 // volets bruns à cadre et écharpe rouges
 for(const[u,s]of[[6.36,0],[8.14,1]]){const w=.62,y=1464.33,h=1.12,k=.05;O.volet(u,w,y,h,k,'#3b2620',{pent:s?-1:1});for(const v of[.05,h-.17])b(u+.02,w-.04,k+.02,k+.05,y+v,y+v+.12,BOIS,RO);const q=s?[[.04,.17],[.16,.17],[w-.04,h-.17],[w-.16,h-.17]]:[[w-.16,.17],[w-.04,.17],[.16,h-.17],[.04,h-.17]];Q(...q.map(([x,v])=>E.V(u+x,y+v,k+.052)),BOIS,lin(RO))}
 // palier et escalier de ciment, garde-corps de fer vert ondulé
 b(3.87,3.2,0,1.05,yp-.17,yp,CIMENT,'#a9a59b');pas(E,3.87,3.2,0,1.05,yp);neige(E,3.95,3.05,.05,.95,yp,.08);for(const u of[4.2,6.6])b(u,.16,0,.8,yp-.42,yp-.17,CIMENT,'#9c988e');
 const gb=E.g(-1,.6),n=Math.max(8,Math.round((yp-gb)/.2)),ub=-1.05,q=(3.87-ub)/n;for(let i=0;i<n;i++){const u=ub+q*i,y=gb+(yp-gb)*(i+1)/(n+1);b(u,q+.02,.04,1.05,Math.max(y-.42,E.g(u+q/2,.6)-.2),y,CIMENT,O.va('#a5a197',.08));pas(E,u,q,0,1.05,y);neige(E,u+.02,q-.04,.08,1,y,.04)}
 {const P=(u,y,k=1.0)=>{const p=E.at(u,k);return[p[0],y,p[1]]};fil([P(ub,gb+.15),P(3.87,yp),P(7.05,yp),P(7.05,yp,.08)],.98,VE,{on:1,p:.15,po:1.7});}
 b(6.18,.16,0,.12,1465.0,1465.25,METAL,'#2f4a3a')},
// ------------------------------------------------ 2304 : pignon sur la route (côté 0), photo 38540673
zh_creme(){graine(2304);const E=F(0,0),O=E.O,b=O.b,EN='#d9cba6',BR='#4a2c20',yb=1459.22,yp=1457.12,NOI='#2b2826',kc=1.12;const gd=E.g(3.5,.3)-Z0;
 mur(E,{y0:52.2,c:EN,s:46,us:.5,f:'ab9a72',cl:'ece0be',bd:[[0,E.Z,yb,E.t,'#5a3322',{p:.15}]],ho:[['f',5.0,.66,58.35,.72,BR,{v:1,ap:'#cfc4a6'}],['f',6.52,.66,58.35,.72,BR,{v:1,ap:'#cfc4a6'}],['p',8.82,.96,57.14,2.03,BR],['p',3.02,.88,gd+.04,1.95,'#4a231b'],['f',5.1,.65,55.65,.85,BR,{v:1,ap:'#cfc4a6'}],['f',6.62,.63,55.75,.72,BR,{v:1}]]});
 b(2.85,1.25,0,.4,gd+Z0-.4,gd+Z0+.03,CIMENT,'#a39f94');
 // pannes et rives débordantes du pignon
 fin(()=>{for(const[u,w]of[[1.0,.16],[3.6,.18],[7.35,.2],[10.9,.16]]){const y=K.yR(...E.at(u,.3))-.2;b(u,w,0,.62,y-.24,y,BOIS,'#33231c')}});
 // sortie de ventilation et lanterne
 tube([E.V(.55,1457.75,.05),E.V(.55,1457.62,.2),E.V(.55,1456.85,.2)],.1,'#b9bdbf',0,9);b(3.2,.14,0,.14,1456.95,1457.2,METAL,'#d8d5cc');
 // palier, escalier droit, coffre de planches à deux pentures
 b(8.6,1.4,0,kc,yp-.16,yp,CIMENT,'#a7a297');pas(E,8.6,1.4,0,kc,yp);neige(E,8.65,1.3,.05,kc-.1,yp,.08);
 const gb=E.g(4.6,.6),n=Math.max(9,Math.round((yp-gb)/.2)),ub=4.6,q=(8.6-ub)/n,yk=u=>gb+(yp-gb)*(u-ub)/(8.6-ub);for(let i=0;i<n;i++){const u=ub+q*i,y=gb+(yp-gb)*(i+1)/(n+1);b(u,q+.02,.04,kc,y-.3,y,CIMENT,O.va('#a39e93',.08));pas(E,u,q,0,kc,y);neige(E,u+.02,q-.04,.08,kc-.06,y,.04)}
 {const p=.15;let j=0;for(let y=E.g(8,kc)-.1;y<yp-.18;y+=p,j++){const u0=y+p<gb+.3?5.6:Math.min(9.8,ub+(y+p+.34-gb)/(yp-gb)*(8.6-ub));if(9.95-u0>.1)b(Math.max(5.6,u0),9.95-Math.max(5.6,u0),kc-.05,kc-.01+(j%2)*.006,y+.003,y+p,BOIS,O.va('#9a7450',.16))}for(let y=E.g(9.95,.6)-.2;y<yp-.18;y+=p)b(9.92,.04,.05,kc-.04,y,y+p-.004,BOIS,O.va('#9a7450',.16));
  for(const y of[1455.35,1456.25])b(8.3,.8,kc,kc+.025,y,y+.05,METAL,NOI);for(const u of[8.05,9.12])b(u,.012,kc,kc+.012,E.g(8.6,kc)+.1,1456.5,BOIS,'#3a2a1e');b(8.05,1.08,kc,kc+.012,1456.49,1456.505,BOIS,'#3a2a1e')}
 {const P=(u,y,k=kc-.05)=>{const p=E.at(u,k);return[p[0],y,p[1]]};fil([P(ub+.15,gb+.15),P(8.6,yp),P(9.95,yp),P(9.95,yp,.08)],1.0,NOI,{p:.15,po:2.2});}
 // abri de tôle à droite, bouteilles et tôles appuyées
 {const y=E.g(10.9,.5);for(const u of[10.85,11.2])tube([E.V(u,y,.35),E.V(u,y+.62,.35),E.V(u,y+.68,.35)],.14,'#4a5560',0,9);b(10.55,1.0,.02,.72,y+.95,y+.99,METAL,'#6a4233',y+.85,y+.89);for(const u of[10.57,11.48])b(u,.04,.64,.68,y-.1,y+.9,METAL,'#3a302a');Q(E.V(10.02,y-.1,.4),E.V(10.5,y-.1,.34),E.V(10.42,y+1.25,.05),E.V(10.02,y+1.35,.05),METAL,lin('#5b4a3e'))}},
// ------------------------------------------------ 787 : garde-corps brun sur longrine, terrain de pavés roses (photo 18093549)
zh_787(){graine(1787);const W=[[3348.9,-1328.4],[3349.75,-1325.2],[3349.35,-1322.8],[3347.2,-1320.7],[3346,-1318],[3347.2,-1315.5]],B=[[3354.5,-1328.4],[3354.15,-1325.2],[3353.85,-1322.8],[3353.65,-1320.7],[3353.4,-1318],[3353.05,-1315.65]];nappe(W,B,12,'#b0948a',.05,.16);
 const L=[...B,[3351.2,-1315.5],[3349.3,-1315.4],[3347.6,-1315.2]],P=L.map(([x,z],i)=>[x,Math.max(h_(x,z),h_(x-(i<6?.8:0),z-(i<6?0:.5)))+.14,z]);
 fil(P,.96,'#6b4436',{po:1.9,p:.12,r:.03});for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],M=seg([a[0],a[2]],[c[0],c[2]]);M.O.b(0,M.L+.02,-.12,.12,a[1]-.9,Math.min(a[1],c[1]),CIMENT,'#a39d92',a[1]-.9,a[1])}
 {const a=P[2],c=P[3],M=seg([a[0],a[2]],[c[0],c[2]]);M.O.b(.6,.62,-.02,.02,a[1]+.14,a[1]+.86,METAL,'#5a3a30')}},
// ------------------------------------------------ 257 et 2292 : mur de pierre au bord de la route, clôture à trois larges lisses, pelouse (photo 7bc2e33d)
zh_jardin257(){graine(1257);const N=[[2863,-1536.1,7.95],[2864.9,-1533.2,7.9],[2866.5,-1530.6,7.85],[2867.7,-1528.4,7.85],[2869.5,-1525.8,7.75],[2870.9,-1526.1,7.75],[2872.2,-1527.3,7.75],[2873.9,-1528.6,7.9]],P=N.map(([x,z,y])=>[x,z,h_(x,z)-.5,Math.max(1430+y,h_(x,z)+.25)]);
 nappe([[2863.4,-1536.3],[2865.3,-1533.5],[2866.9,-1530.9],[2868.1,-1528.7],[2869.8,-1526.3]],[[2866,-1537.2],[2870,-1535.4],[2873,-1532.8],[2873.6,-1531],[2873.4,-1529]],7,'#5d7a38',.05,.2);
 muret(P,.42,MOEL,'#8a8274',{n:4});remblai(P,.42,1.6,'#5d7a38');const BR='#2f2420';
 for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],M=seg(a,c),n=Math.max(1,Math.round(M.L/1.9)),Y=u=>a[3]+(c[3]-a[3])*u/M.L;M.O.b(-.02,M.L+.04,-.46,.04,Y(0)-.02,Y(0)+.07,CIMENT,'#aaa598',Y(M.L)-.02,Y(M.L)+.07);
  for(let j=i===1?0:1;j<=n;j++){const u=Math.min(M.L-.08,Math.max(.08,M.L*j/n)),y=Y(u)+.05;M.O.b(u-.08,.16,-.3,-.12,y+.12,y+1.05,BOIS,M.O.va(BR,.12));M.O.b(u-.1,.2,-.32,-.1,y,y+.16,METAL,'#8f9496');M.O.b(u-.1,.2,-.32,-.1,y+1.05,y+1.08,BOIS,BR)}
  for(const v of[.2,.51,.82]){const y0=Y(0)+.05+v,y1=Y(M.L)+.05+v,k=-.1,V=M.V,k0=-.14;Q(V(0,y0,k),V(M.L,y1,k),V(M.L,y1+.2,k),V(0,y0+.2,k),BOIS,M.O.va(BR,.15));Q(V(M.L,y1,k0),V(0,y0,k0),V(0,y0+.2,k0),V(M.L,y1+.2,k0),BOIS,lin(BR));Q(V(0,y0+.2,k),V(M.L,y1+.2,k),V(M.L,y1+.2,k0),V(0,y0+.2,k0),BOIS,lin('#3d302a'));Q(V(0,y0,k0),V(M.L,y1,k0),V(M.L,y1,k),V(0,y0,k),BOIS,sc(lin(BR),.7))}
  choc(M,[[0,-.2],[M.L,-.2]],Math.min(a[3],c[3]),Math.max(a[3],c[3])+1.1)}},
// ------------------------------------------------ 1397 : mur de moellons au bord de la rue, escalier et rampe de fer derrière (photo 4266683a)
zh_1397(){graine(2397);const v0=PAS_.v;PAS_.v=.22;const N=[[2956.2,-1463.2,7.0],[2958,-1462.4,7.5],[2960,-1461.7,7.85],[2962,-1461.2,8.3],[2964,-1460.85,8.65],[2966,-1460.65,8.6],[2967.6,-1460.55,8.3],[2969.2,-1460.5,7.5]],P=N.map(([x,z,y])=>[x,z+.55,h_(x,z+.55)-.5,Math.max(h_(x,z)+.3,1440+y)]);muret(P,.45,MOEL,'#8b8477',{pi:1,n:5});remblai(P,.45,1.9);PAS_.v=v0;
 const A=[2969.9,-1461.15],Bp=[2965.6,-1462.55],M=seg(Bp,A),ya=h_(...A)+.05,yb=Math.max(ya+.9,h_(...Bp)+.06),n=Math.max(5,Math.round((yb-ya)/.18)),q=M.L/n;for(let i=0;i<n;i++){const u=M.L-q*(i+1),y=Math.max(ya+(yb-ya)*(i+1)/n,M.g(u+q/2,-.5)+.04);M.O.b(u,q+.02,-1.0,0,y-.5,y,CIMENT,M.O.va('#98938a',.1));pas(M,u,q,-1,0,y);neige(M,u+.02,q-.04,-.95,-.05,y,.04)}
 const f=[[2970.1,-1460.95],[2965.6,-1462.4],[2963,-1463.1],[2960.6,-1463.9]].map(([x,z],i)=>[x,i?i===1?yb:Math.max(h_(x,z)+.08,yb-.05*i):ya,z]);fil(f,.98,'#4a4a48',{p:.13,po:1.9});
 {const M=seg([2970.15,-1460.95],[2971.15,-1460.95]),y=h_(2970.6,-1460.9);for(const u of[0,.95])M.O.b(u,.05,-.03,.03,y-.2,y+1.25,METAL,'#3d3d3b');for(const v of[.12,1.05])M.O.b(.05,.9,-.015,.015,y+v,y+v+.035,METAL,'#3d3d3b');fin(()=>{for(let j=1;j<9;j++)M.O.b(.05+j*.1,.014,-.007,.007,y+.12,y+1.06,METAL,'#3d3d3b')})}},
// ------------------------------------------------ 2365 : parterre de gravier bordé, au pied du gros arbre (photo 18093549)
zh_2365(){graine(3365);const C=[[3345.6,-1326.4],[3347.6,-1326.35],[3349.0,-1325.8],[3349.55,-1324.5],[3349.15,-1323],[3348.1,-1321.9],[3346.7,-1321.3],[3345.2,-1321.1]],m=[3345.4,-1323.8];nappe(C,C.map(()=>m),4,'#8f8d88',.06,.14);
 for(let i=1;i<C.length;i++){const M=seg(C[i-1],C[i]),a=h_(...C[i-1]),c=h_(...C[i]);M.O.b(-.02,M.L+.04,-.07,.07,a-.25,a+.14,CIMENT,'#aaa59b',c-.25,c+.14)}
 for(const[x,z,h,r,k]of[[3348.6,-1325.2,.55,.4,[1.5,.8,.25]],[3348.9,-1324.1,.6,.4,[.55,.85,.35]],[3347.6,-1325.7,.6,.45,[.6,.9,.35]],[3346.5,-1325.8,.5,.4,[1.3,.6,.7]],[3348.0,-1323.0,.5,.35,[1.5,.75,.25]]])pots(seg([x-.3,z],[x+.3,z]),0,.6,0,h_(x,z)+.02,[h,r,k])},
// ------------------------------------------------ 1404 : mur de pierre du chemin, haut de 2 m à l'ouest, qui meurt vers la cour (photos b23d8cd7 et 3a8e91c1, laser)
zh_1404(){graine(3404);const v0=PAS_.v;PAS_.v=.22;const N=[[2970.2,-1355.7,5.7],[2971.9,-1354.3,6.0],[2973.9,-1353.45,6.05],[2976,-1353.95,6.1],[2978,-1354.45,6.05],[2980,-1354.7,6.15],[2982.5,-1354.85,6.0],[2985,-1355.0,5.85],[2987.5,-1355.3,5.7],[2989.8,-1355.6,5.4]],P=N.map(([x,z,y])=>[x,z+.45,h_(x,z+.45)-.5,Math.max(1410+y,h_(x,z)+.2)]);muret(P,.45,MOEL,'#837d72',{pi:1,n:5});remblai(P,.45,1.8);PAS_.v=v0},
// ------------------------------------------------ 2320 : clôture verte et portillon entre piliers roses, au bord de la cour goudronnée (photo 4795773f)
zh_2320(){graine(3320);const VE='#23483a',RS='#d9bfae',y1=pil(3143.9,-1440.7,.5,1.35,RS),y2=pil(3142.5,-1441.25,.5,1.35,RS);
 {const M=seg([3142.75,-1441.15],[3143.65,-1440.8]),y=Math.max(y1,y2)+.08;for(let i=0;i<7;i++)M.O.b(i*M.L/7+.008,M.L/7-.016,-.02,.015,y,y+1.12,BOIS,M.O.va('#4a2f25',.15));for(const v of[.2,.85])M.O.b(0,M.L,-.05,-.02,y+v,y+v+.08,BOIS,'#4a2f25')}
 // poteaux verts de 2 m et grillage
 const L=[[3144.3,-1440.75],[3145.4,-1439.9],[3145.3,-1437.6],[3145.1,-1435.3],[3144.6,-1433.1],[3143.8,-1431.1]].map(([x,z])=>[x,Math.max(h_(x,z),h_(x+.5,z))+.05,z]);
 for(const p of L)tube([[p[0],p[1]-.3,p[2]],[p[0],p[1]+2.0,p[2]]],.035,VE,0,7);for(let i=1;i<L.length;i++){const a=L[i-1],c=L[i],M=seg([a[0],a[2]],[c[0],c[2]]);for(const v of[.08,.75,1.45])tube([[a[0],a[1]+v,a[2]],[c[0],c[1]+v,c[2]]],.008,VE,0,4);fin(()=>{const n=Math.round(M.L/.16);for(let j=1;j<n;j++){const u=M.L*j/n,y=a[1]+(c[1]-a[1])*j/n;M.O.b(u-.004,.008,-.004,.004,y+.06,y+1.46,METAL,VE)}});M.O.b(0,M.L,-.08,.08,a[1]-.5,a[1]+.06,CIMENT,'#99948a',c[1]-.5,c[1]+.06);choc(M,[[0,0],[M.L,0]],Math.min(a[1],c[1])-.2,Math.max(a[1],c[1])+1.6)}}
}};
