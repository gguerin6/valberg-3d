// Beuil, versant sud et route de Nice (2390 et sa terrasse 2391, 324, 327, 2434, 2433, 819, 2648, 270 et ses murs).
// D'après les photos de rue (IGN 2026 ; regard seulement), recalées sur le laser. Appelé par placebeuil.js (mb= dans le relevé).
// u : depuis le coin gauche du contour, vu de dehors ; y : altitude ; k : avancée devant le mur.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,MOEL,graine,rn}=outil;
const HP=2,PT=9,Z0=1400,NO='#25211f',TAU=Math.PI*2;
export const R={},H=0,dessine=()=>{};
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
 const balcon=(M,u,w,d,y,o={})=>{y+=Z0;const b=M.O.b,c=o.c??'#4a3428';if(o.dalle){b(u,w,-.05,d,y-(o.e??.16),y,CIMENT,o.dalle)}else{const n=Math.round(d/.16);for(let j=0;j<n;j++)b(u,w,d*j/n+.004,d*(j+1)/n-.006,y-.045,y,BOIS,M.O.va(o.cs??c,.25));const q=Math.max(2,Math.round(w/1.35));for(let i=0;i<=q;i++)b(u+.05+(w-.24)*i/q,.14,-.04,d+.04,y-.23,y-.045,BOIS,M.O.va(o.cj??c,.2));b(u,w,d-.03,d+.025,y-.17,y+.01,BOIS,M.O.va(c,.1))}
  if(o.ga!==0)garde(M,u,w,0,d,y,o.h??1,o.cg??c,o);pas(M,u,w,0,d,y);neige(M,u+.06,w-.12,.05,d-.1,y,.08)};
 const para=(M,u,y,k,r,c='#d3d3cf',du=-.35)=>{y+=Z0;const n=16,Rr=[0,.55,1],P=(j,a)=>M.V(u+Math.cos(a)*r*Rr[j]*.93+du*r*.22*Rr[j]*Rr[j]*Math.cos(a),y+Math.sin(a)*r*Rr[j],k+r*.26*Rr[j]*Rr[j]-Math.sin(a)*r*Rr[j]*.15);for(let j=1;j<3;j++)for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU;Q(P(j,a),P(j,b),P(j-1,b),P(j-1,a),METAL,sc(lin(c),j<2?1:.95))}tube([M.V(u,y-r*.9,k+r*.5),M.V(u+r*.1,y-r*.1,k+r)],.014,'#6f7274',0,5);tube([M.V(u,y,k),M.V(u,y-.1,k-r*.6)],.022,'#8d9092',0,5)};
 const cheminee=(M,u,k,y0,y1,w,c)=>{const b=M.O.b;b(u,w,k-w,k,y0+Z0,y1+Z0,CREPI,c);b(u-.05,w+.1,k-w-.05,k+.05,y1+Z0,y1+Z0+.07,CIMENT,'#8d887e')};
 // --- murs et clôtures hors maison : repère absolu, k vers celui qui regarde ---
 const abs={L:0,o:[0,1],D:[1,0],at:(x,z)=>[x,z],V:(x,y,z)=>[x,y,z]},seg=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],M={L:l,A:0,Z:l,o,D:d,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},g:(u,k=0)=>K.hAt(...at(u,k)),b:(u,w,k0,k1,y0,y1,ll,c)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),[-d[0],-d[1]],o,w,k1-k0,y0,y1,ll,typeof c==='string'?hx(c):c)};M.O=outils(K,M);return M};
 // muret : suite de points [x,z,bas,haut] vus de gauche à droite ; ep épaisseur ; l matière
 const muret=(P,ep,l,c,o={})=>{const k=lin(c);for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],M=seg(p,q),n=Math.max(1,Math.round(M.L/1.2)),f=(j,t)=>p[j]+(q[j]-p[j])*t;for(let j=0;j<n;j++){const s=j/n,t=(j+1)/n,a=s*M.L,b=t*M.L,B=[f(2,s),f(2,t)],T=[f(3,s),f(3,t)];Q(M.V(a,B[0]),M.V(b,B[1]),M.V(b,T[1]),M.V(a,T[0]),l,k);Q(M.V(b,B[1],-ep),M.V(a,B[0],-ep),M.V(a,T[0],-ep),M.V(b,T[1],-ep),l,k);K.quad(M.V(a,T[0]),M.V(b,T[1]),M.V(b,T[1],-ep),M.V(a,T[0],-ep),11,sc(k,.95))}
   if(i===1)Q(M.V(0,p[2],-ep),M.V(0,p[2]),M.V(0,p[3]),M.V(0,p[3],-ep),l,k);if(i===P.length-1)Q(M.V(M.L,q[2]),M.V(M.L,q[2],-ep),M.V(M.L,q[3],-ep),M.V(M.L,q[3]),l,k);
   if(o.pi)for(let x=.1;x<M.L-.1;){const w=.24+.3*rn(),t=(x+w/2)/M.L;if(x+w>M.L)break;roche(K,M,x,x+w-.02,-ep-.02,.04,f(3,Math.min(1,t))-.05,f(3,Math.min(1,t))+.1+.1*rn(),PIERRE,sc(lin('#8f887c'),.8+.35*rn()),.05,.03);x+=w}
   if(o.sa!==0&&l===MOEL)moel(M,[0,M.L,u=>f(2,u/M.L)+.05,u=>f(3,u/M.L),c,{k:.004,n:o.n??4}],[]);
   choc(M,[[0,-ep/2],[M.L,-ep/2]],Math.min(p[2],q[2]),Math.max(p[3],q[3]))}};
 // grille de fer forgé entre deux piliers : cadre, V et volutes
 const ferro=(M,u,w,y0,y1,c,mo=0)=>{const b=M.O.b,k=-.12;for(const y of[y0,y1-.035])b(u,w,k-.02,k+.02,y,y+.035,METAL,c);for(const x of[u,u+w-.03])b(x,.03,k-.02,k+.02,y0,y1,METAL,c);fin(()=>{const n=Math.max(2,Math.round(w/.3)),q=w/n,h=y1-y0;for(let i=0;i<n;i++){const x=u+q*i;tube([M.V(x+.02,y1-.03,k),M.V(x+q/2,y0+.03,k),M.V(x+q-.02,y1-.03,k)],.009,c,0,4);if(!mo)for(const s of[-1,1])tube([...Array(7)].map((_,j)=>{const a=j/6*4.4;return M.V(x+q/2+s*(.02+Math.sin(a)*.055*(1-j*.07)),y1-.1-Math.cos(a)*.05,k)}),.008,c,0,4)}})};
 const touffe=(M,u,k,y,h,r,c=[.45,.8,.32])=>pots(M,u,.3,k,y+Z0,[h,r,c]);

 // toit indépendant du chalet : coins vus de dessus (égout gauche, égout droit, faîte droit, faîte gauche), tôle à nervures
 const tole=(M,a,b,c,d,k,p=.33)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(2,Math.round(L/p)),m=(p,q,t)=>[0,1,2].map(j=>p[j]+(q[j]-p[j])*t),q=lin(k);K.quad(a,b,c,d,11,q);const D_=v=>[v[0],v[1]-.05,v[2]];Q(D_(b),D_(a),D_(d),D_(c),METAL,sc(q,.45));fin(()=>{for(let i=0;i<=n;i++){const t=Math.min(1-.05/L,i/n),s=t+.05/L,e=.035,U=(v)=>[v[0],v[1]+e,v[2]],A=m(a,b,t),B=m(a,b,s),C=m(d,c,s),D=m(d,c,t);Q(U(A),U(B),U(C),U(D),METAL,sc(q,1.12));Q(A,U(A),U(D),D,METAL,sc(q,.6));Q(U(B),B,C,U(C),METAL,sc(q,.8));Q(A,B,U(B),U(A),METAL,sc(q,.7))}})};
 // disque vu de face
 const disque=(M,u,y,r,k,c,n=16)=>{const q=lin(c),o=M.V(u,y,k),v=j=>{const a=j/n*TAU;return M.V(u+Math.cos(a)*r,y+Math.sin(a)*r,k)};for(let j=0;j<n;j++)Q(o,v(j),v(j+1),o,METAL,q)};
 // fer d'ancrage en X
 const ancre=(M,u,y,h=.42)=>{for(const s of[-1,1])tube([M.V(u-s*h*.22,y-h/2,.05),M.V(u,y,.06),M.V(u+s*h*.22,y+h/2,.05)],.022,'#2c2826',0,5)};
 // clôture de perches le long d'un repère : poteaux, lisses
 const perches=(M,a,b,k,y,h,c,o={})=>{const n=Math.max(1,Math.round((b-a)/(o.p??1.8))),Y=u=>typeof y==='function'?y(u):y;for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;M.O.b(u-.045,.09,k-.045,k+.045,Y(u)-.3,Y(u)+h,BOIS,M.O.va(c,.25))}for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n;for(const f of o.f??[.35,.68,.97])tube([M.V(u,Y(u)+h*f,k+.05),M.V(v,Y(v)+h*f,k+.05)],.032,c,0,5)}choc(M,[[a,k],[b,k]],Math.min(Y(a),Y(b))-.2,Math.max(Y(a),Y(b))+h)};
 const cadre=(M,h,c,e=.17)=>{const{u,w,y,h:H}=h;for(const[a,l,p,q]of[[u-e,e,y-e*.7,y+H+e],[u+w,e,y-e*.7,y+H+e],[u,w,y+H,y+H+e],[u,w,y-e*.7,y]])M.O.b(a,l,-.01,.045,p,q,CREPI,M.O.va(c,.06))};

 return{
 // --- 2390 : chalet crème à grand toit de tuiles, haut du pignon en bois sombre ---
 zd_2390(){graine(2390);const V='#6b382a',N='#4b352a',C='#e6dfcf',CC={c:C,s:40,us:.35,f:'8d8270',cl:'f4eee0'};
  // pignon sud, sur la terrasse
  const S=F(2,.75),b=S.O.b;mur(S,{y0:8.2,...CC,bd:[[S.A,S.Z,1415.92,S.t,N,{p:.19}]],ho:[
   ['f',2.05,1.45,12.55,2.3,'#5a3a2c',{vo:V,vn:2,vk:.02,li:N,lh:.13,ld:.3,bas:.8,z:1}],['f',6.2,1.2,12.55,2.3,'#5a3a2c',{vo:V,vn:2,vk:.02,li:N,lh:.13,ld:.3,bas:.8,z:1}],
   ['f',3.8,1.3,16.3,1.25,'#5a3a2c',{vo:'#6d4431',vn:2,vk:.05}]]});
  b(S.A,S.Z-S.A,0,.09,1415.8,1415.95,BOIS,N);
  // pannes qui portent le grand débord du pignon, jambes de force
  for(const u of[.95,3.1,5.5,7.0,8.45]){const y=Math.min(K.yR(...S.at(u,.9)),K.yR(...S.at(u,.2)))-.36;b(u-.08,.16,-.05,1.38,y,y+.18,BOIS,S.O.va(N,.2));if(u!==5.5)tube([S.V(u,y-.75,.03),S.V(u,y+.02,.8)],.05,N,0,4)}
  // long côté est, sur le jardin
  const E=F(1,1.5);mur(E,{y0:9.4,...CC,ho:[['f',2.85,1.1,13.85,1.3,'#4a3026',{vo:V,vn:2,vk:.02,li:N,lh:.1,ld:.35,ap:'#8a8172'}]]});
  egout(E,E.A-1.3,E.Z+.4,1.2,N,{go:'#4c4a48',p:.8});
  {const O=E.O;O.b(2.8,1.2,.06,.26,1413.66,1413.84,BOIS,'#5a3a2a');touffe(E,3.4,.3,13.76,.62,.24,[.95,.16,.14]);
   // jardin : muret de pierre et garde-corps de bois
   const g=u=>E.g(u,2.35),P=[2,4,5.6,7.3].map(u=>{const p=E.at(u,2.35);return[p[0],p[1],Math.min(g(u),E.g(u,3))-.4,g(u)+.32]});muret(P.reverse(),.32,MOEL,'#9d9485',{n:6});
   for(const[u,w]of[[2.05,1.8],[3.9,1.75],[5.7,1.6]])garde(E,u,w,2.1,2.28,Math.max(g(u),g(u+w))+.28,.95,'#6a4a38',{la:.05,p:.16,ret:[0,0],po:9})}
  // façade nord : porte sous un auvent de tuiles, petite fenêtre, abri de planches à l'ouest
  const M=F(0,1.3),B=M.O.b;mur(M,{y0:11.6,...CC,bd:[[M.A,M.Z,1416.25,M.t,N,{p:.19}],[6.55,8.7,1412.3,1415.95,'#4a342a',{p:.2}]],ho:[['p',1.65,1.05,12.42,2.1,'#6a4636',{vi:.5,nv:2}],['f',3.95,.5,14.5,.9,'#4a3026',{v:1,li:N,lh:.13,ld:.18,ap:'#8a8172'}]]});
  {const a=M.V(.75,1415.0,1.0),e=M.V(3.7,1415.0,1.0),c=M.V(3.7,1415.75,.02),d=M.V(.75,1415.75,.02);K.quad(a,e,c,d,11,lin('#8f4a3c'));Q(e,a,d,c,BOIS,lin('#3d2a20'));fin(()=>{for(let i=0;i<13;i++){const u=.8+i*.235;tube([M.V(u,1415.03,1.0),M.V(u,1415.78,.04)],.045,i%2?'#96503f':'#854234',0,5)}});B(.75,2.95,.94,1.0,1414.88,1415.02,BOIS,N);for(const u of[.85,3.5]){B(u,.1,.86,.96,M.g(u,.9)-.1,1414.95,BOIS,N);tube([M.V(u+.05,1414.3,.05),M.V(u+.05,1414.9,.6)],.04,N,0,4)}}
  B(6.3,.2,0,.16,1412.1,1416.1,BOIS,'#6a4632')},
 // --- 2391 : terrasse du chalet, portée par des piliers clairs ---
 zd_2391(){graine(2391);const Y=1412.5,BO='#6b4b3b',PI_='#a7a298',D='#8a8378';
  const S=F(2,.12),W=F(3,.12),k=lin('#231f1b');
  // fond des arcades : creux sombre, mur ocre
  mur(S,{y0:7.2,top:()=>Y-.02,c:'#a8895c',s:30,us:.6,f:'6b5636',cl:'c7a877',st:[[4.45,S.Z,1407.2,Y-.3,'#c9c1b0',{n:9,k:.02}],[S.A,4.45,1407.2,u=>Math.max(1409.55,S.g(u,.4)+.5),'#a59c8c',{n:8,k:.02}]],ho:[['n',.95,2.75,9.72,2.35,'#1d1a18']]});
  mur(W,{y0:7.2,top:()=>Y-.02,c:'#a8895c',s:30,us:.6,f:'6b5636',cl:'c7a877',st:[[W.A,W.Z,1407.2,u=>Math.max(1409.55,W.g(u,.4)+.4),'#a59c8c',{n:8,k:.02}]],ho:[['n',1.8,1.15,9.95,2.1,'#1d1a18']]});
  for(const[M,u,w]of[[S,.12,.62],[S,3.75,.6],[W,1.22,.52],[W,2.97,.46]])M.O.b(u,w,-.05,.14,M.g(u,.3)-.4,Y-.2,CIMENT,M.O.va(PI_,.08));
  for(const M of[S,W])M.O.b(M.A-.1,M.Z-M.A+.2,-.1,.24,Y-.22,Y,CIMENT,D);
  pas(S,S.A,S.Z-S.A,-3.2,.2,Y);neige(S,S.A+.1,S.Z-S.A-.2,-3.2,.1,Y,.12);
  // garde-corps : bois à barreaux, deux panneaux ouvragés au milieu
  const y=Y+.02,g=(M,u,w,o={})=>garde(M,u,w,-.02,.2,y,.98,BO,{la:.045,p:.13,ret:[0,0],po:9,...o});g(S,.0,2.9);g(S,6.2,S.Z-6.2+.1);for(const u of[2.95,4.58]){g(S,u,1.6,{p:9});fin(()=>{for(let i=0;i<4;i++)for(const s of[-1,1])tube([...Array(9)].map((_,j)=>{const a=j/8*4.6;return S.V(u+.22+i*.39+s*(.03+Math.sin(a)*.1*(1-j*.06)),y+.52+s*.18-Math.cos(a)*.1,.12)}),.013,BO,0,4)})}
  g(W,0,1.75);g(W,1.8,W.Z-1.8+.1);const E=F(1,.12);g(E,.1,E.Z-.1);
  // piliers du garde-corps, parasols pliés et chaises l'été
  for(const[u,q]of[[5.55,-1.4],[7.5,-1.75]]){const p=S.at(u,q);X.para?.push([p[0],p[1],Y,Y+1.05,.2,'#ddd9d0',1.35])}
  for(const[u,q,a]of[[2.2,-1.3,.4],[3.3,-1.7,2.8]]){const p=S.at(u,q);X.chai?.push([p[0],p[1],Y,a])}},
 // --- 324 : longue grange de pierre sous une tôle ondulée tachée de rouille ---
 zd_324(){graine(324);const P='#958a76',G='#2f3a48';
  const N=F(0,.62);mur(N,{y0:11.8,c:'#a79c88',s:28,st:[[N.A,N.Z,u=>N.g(u,.25)-.4,N.t,P,{n:8,k:.015,ch:[N.A,N.Z]}]],ho:[['p',2.45,2.5,13.55,2.52,G,{v:2,jc:'#8a806f'}],['v',3.5,.68,17.0,1.0,'#54392c',{v:1,li:'#4a382c',ld:.14,lh:.12}]]});
  N.O.b(2.12,3.2,-.03,.045,1416.07,1416.42,CIMENT,'#9b9384');N.O.b(2.35,2.7,-.02,.12,1413.38,1413.56,CIMENT,'#a39c8f');
  tube([N.V(.95,1416.1,.05),N.V(1.7,1415.2,.06),N.V(2.38,1414.2,.05)],.014,'#2a2725',0,4);
  const E=F(1,.62);mur(E,{y0:9.2,c:'#a19682',s:24,st:[[E.A,E.Z,u=>E.g(u,.25)-.4,E.t,P,{n:4,k:.015}]],ho:[['p',9.55,1.2,E.g(10.1,.4)-1399.95,1415.72-E.g(10.1,.4)-.05,'#3d4a58',{jc:'#8a806f'}]]});
  E.O.b(9.35,1.6,-.03,.04,1415.72,1415.88,BOIS,'#5c4c40');E.O.b(8.9,.22,.0,.03,1414.95,1415.3,METAL,'#b9b8b2');
  egout(E,E.A,E.Z,.58,'#5a4a3e',{go:0,p:1.1});tube([E.V(8.2,1416.02,.66),E.V(13.6,1415.98,.68)],.075,'#8a8884',1);
  // grille à mailles entre la grange et l'allée
  {const a=E.at(12.5,.05),c=E.at(11.4,1.95),T=seg(c,a),y=u=>Math.max(T.g(u),T.g(u,.3));for(const u of[0,T.L-.06])T.O.b(u,.08,-.04,.04,y(u)-.2,y(u)+1.35,METAL,'#8b9092');fin(()=>{for(let i=0;i<=8;i++){const h=.12+i*.135;tube([T.V(.04,y(0)+h,0),T.V(T.L,y(T.L)+h,0)],i===8?.02:.006,'#a4a8a8',0,4)}for(let u=.16;u<T.L-.05;u+=.14){const g=y(0)+(y(T.L)-y(0))*u/T.L;T.O.b(u,.01,-.005,.005,g+.1,g+1.2,METAL,'#a4a8a8')}});choc(T,[[0,0],[T.L,0]],y(0)-.2,y(0)+1.3)}},
 // --- 327 : grange haute sous la route, pignon sud en pierre et planches ---
 zd_327(){graine(327);const S=F(4,.6),W='#6c4330',P='#a59a86',z=S.Z;mur(S,{y0:9.6,c:'#b0a591',s:28,st:[[S.A,z,1409.6,u=>Math.min(1417.35,S.t(u)),P,{n:8,k:.015,ch:[S.A,z]}]],bd:[[S.A,z,1417.35,S.t,'#5a3829',{p:.18}]],ho:[
   ['v',1.55,1.05,15.95,1.4,W,{v:2,bar:[]}],['v',3.8,1.0,15.95,1.4,W,{v:2,bar:[]}],['p',2.65,1.15,13.25,2.1,'#80502f',{v:2,li:'#5f4a3a',lh:.14}]]});
  S.O.b(S.A,z-S.A,-.02,.07,1417.27,1417.42,BOIS,'#5a3f30');for(const u of[S.A+.05,3.2,z-.2])S.O.b(u,.16,-.05,.5,S.t(u+.08)-.2,S.t(u+.08)-.02,BOIS,'#5a4030')},
 // --- 2434 : garage de ciment au ras de la route, dalle à bandeau rouge écaillé ---
 zd_2434(){graine(2434);const M=F(2,.35),b=M.O.b,D='#5e4738',G='#b3aa98';
  mur(M,{y0:19.2,top:()=>1422.42,c:G,s:70,us:1.3,f:'5f5a52',cl:'d0c6b0',dessin:P=>{P.bo(0,1422.0,7,1,'#6f6c67',.75);P.tache(1.0,1421.6,.7,1.0,'#5d5a55',.55);P.tache(4.5,1421.9,.8,.5,'#5d5a55',.5);P.poly(P.bord([[3.85,1419],[5.2,1419],[5.2,1421.5],[3.9,1421.4]],.05),'#c1b195',.7);P.poly(P.bord([[1.0,1419],[1.4,1419],[1.4,1422],[1.1,1421.9]],.05),'#c3b59b',.6);for(let i=0;i<9;i++)P.coul(.4+rn()*5,1422.3,.12+rn()*.25,.8+rn()*1.3,'#4d4a46',.3);P.fend(.75,1422.1,.9,-1.3);P.fend(4.95,1421.7,1.1,-1.4)},
   ho:[['f',.58,.38,21.6,.55,'#4d3c32',{v:1,ap:'#a39c8f'}],['p',1.45,2.36,20.12,2.05,D,{v:2,jc:'#8c8474'}],['f',4.35,.4,21.68,.55,'#54463c',{v:1}]]});
  // traverses blanchies des vantaux, panneau rond d'interdiction de stationner
  for(const[y,e]of[[1422.03,.05],[1421.17,.035],[1420.28,.06]])for(const u of[1.5,2.68])b(u,1.08,-.075,-.035,y,y+e,BOIS,M.O.va('#bdb4a4',.12));
  disque(M,2.27,1421.83,.215,-.02,'#a94a42',20);disque(M,2.27,1421.83,.165,-.014,'#c6c9cc',20);{const c=.7071,r=.17,w=.022,p=(s,t)=>M.V(2.27+(-s*c+t*c),1421.83+(s*c+t*c),-.009);Q(p(-r,-w),p(-r,w),p(r,w),p(r,-w),METAL,lin('#a94a42'));Q(p(-r,w),p(-r,-w),p(r,-w),p(r,w),METAL,lin('#a94a42'))}
  // bandeau rouge, écaillé à droite
  b(0,M.Z+.3,.3,.36,1422.42,1422.58,BOIS,'#8c3436');b(3.4,1.95,.36,.375,1422.34,1422.46,BOIS,'#a2393f');fin(()=>{for(let i=0;i<16;i++){const u=.1+rn()*5.4;const y=1422.43+rn()*.1;b(u,.08+rn()*.3,.36,.364,y,Math.min(1422.575,y+.02+rn()*.05),BOIS,i%3?'#b58f84':'#6d2a2d')}});
  neige(M,.05,M.Z+.2,-5,.28,1422.6,.18);
  // flanc droit : pilier de ciment puis pierre sèche prise dans le talus
  const E=F(1,.35);mur(E,{y0:19.2,top:()=>1422.42,c:'#a8a090',s:30,us:.8,f:'5f5a52',cl:'c6bca8',st:[[.95,E.Z,u=>Math.min(1422.3,E.g(u,.25)-.3),1422.4,'#8f8676',{n:7,k:.02}]]});E.O.b(0,2.9,.3,.35,1422.42,1422.55,BOIS,'#8c3436');
  const O=F(3,.35);mur(O,{y0:19.2,top:()=>1422.42,c:'#a29a8a',s:24,us:.9,f:'5f5a52',cl:'c0b6a2'});
  // mur de béton qui retient le pré, derrière la dalle
  {const Z=u=>Math.max(M.g(u,-6.9),M.g(u,-6.2)),P=[2.6,4.5,6.4,8.2].map(u=>{const p=M.at(u,-6.45);return[p[0],p[1],1421.6,Math.max(1422.95,Math.min(1423.5,Z(u)+.12))]});muret(P,.22,CIMENT,'#aaa598')}
  // pierres tombées au pied du talus
  for(let i=0;i<14;i++){const u=5.9+rn()*2.6,k=.2+rn()*1.5,g=M.g(u,k),r=.08+.14*rn();roche(K,M,u,u+r*2,k-r,k+r,g-.08,g+r*1.1,PIERRE,sc(lin('#a89c8a'),.8+.35*rn()),.05,.03)}},
 // --- 2433 : hangar de bois sombre et son appentis dont la tôle descend au sol ---
 zd_2433(){graine(2433);const N='#3b2c24',T_='#6d6c66';for(const[i,A]of[[3,.9],[0,.45],[2,.45]]){const M=F(i,A);mur(M,{y0:7.8,c:'#35281f',s:14,bd:[[M.A,M.Z,u=>Math.min(M.g(u,.2)-.1,1409.4),M.t,N,{h:1,p:.19,e:.04}]]});for(const u of[M.A,M.Z-.16])M.O.b(u,.16,0,.07,M.g(u,.2)-.3,M.t(u),BOIS,'#4a372c')}
  const W=F(3,.9);egout(W,W.A-.8,W.Z+.6,.42,N,{go:0,p:.9});
  // arrêts de neige sur le pan ouest
  fin(()=>{for(const k of[.12,-.75])for(let u=.5;u<8.4;u+=.6){const y=K.yR(...W.at(u,k));W.O.b(u,.3,k-.02,k+.02,y+.02,y+.09,METAL,T_)}});
  // appentis : même direction que le hangar, un mètre plus au sud
  const t=-.392,c=Math.cos(t),s=Math.sin(t),p=(u,w)=>[u*c-w*s,u*s+w*c],G=(u,w)=>K.hAt(...p(u,w)),U0=3242.15,U1=3245.25,W0=7.25,W1=11.8,v=(u,w,y)=>{const q=p(u,w);return[q[0],y,q[1]]},yb=1409.78,yh=1410.5;
  const S0=seg(p(U0,W0),p(U0,W1));tole(S0,v(U0,W0,yb),v(U0,W1,yb),v(U1,W1,yh),v(U1,W0,yh),'#69675f');
  // vus de dehors, de gauche à droite : joue nord, dos est, joue sud
  for(const[a,b_,h0,h1]of[[[U1-.2,W0+.2],[U0+.15,W0+.2],1,0],[[U1-.2,W1-.2],[U1-.2,W0+.2],1,1],[[U0+.15,W1-.2],[U1-.2,W1-.2],0,1]]){const M=seg(p(...a),p(...b_)),H=f=>f?yh-.12:yb-.06;lames(M,[0,M.L,u=>Math.min(M.g(u,.15)-.15,H(h0)+(H(h1)-H(h0))*u/M.L-.1),u=>H(h0)+(H(h1)-H(h0))*u/M.L,'#6b4b38',{p:.15}],[]);choc(M,[[0,0],[M.L,0]],1408,1410.5)}
  choc(S0,[[0,0],[S0.L,0]],1408.5,1410);
  // bac roulant dans le passage
  {const M=seg(p(3243.9,6.75),p(3244.5,6.75)),g=M.g(.3)-.02;M.O.b(.02,.54,-.55,0,g+.06,g+.92,METAL,'#24483c');M.O.b(-.01,.6,-.6,.04,g+.92,g+1.0,METAL,'#1f3d34')}},
 // --- 819 : ferme de gros moellons, tôle grise, terrasse au-dessus de la pente ---
 zd_819(){graine(819);const P='#a19582',B='#6d4a36',CD='#d8cfbd';
  const pi={n:5.5,k:.018},W=F(3,.62);mur(W,{y0:6.4,c:'#b5aa95',s:26,st:[[W.A,W.Z,u=>W.g(u,.25)-.4,W.t,P,{...pi,ch:[W.A,W.Z]}]],ho:[['v',3.78,.68,12.1,.88,B,{v:1,ap:'#6a4a38',li:'#4d3a30',lh:.13,ld:.2}]]});cadre(W,{u:3.78,w:.68,y:1412.1,h:.88},CD,.14);ancre(W,2.25,1409.3,.5);
  // sous-face de planches claires et chevrons du pignon
  for(const a of[.62,2.5,4.6,6.7,8.4]){const y=K.yR(...W.at(a,.3))-.42;W.O.b(a-.08,.16,-.05,.56,y,y+.2,BOIS,W.O.va('#7c553c',.2))}
  const N=F(0,.62);mur(N,{y0:4.9,c:'#ada28d',s:26,st:[[N.A,N.Z,u=>Math.min(1406.8,N.g(u,.25))-.4,N.t,P,{...pi,n:3.5,ch:[N.A,N.Z]}]],ho:[['n',2.55,1.05,9.7,.88,'#1f1a17'],['f',7.35,.78,9.8,.8,'#4a342a',{v:1}],['v',2.35,.62,7.45,.85,B,{v:1,li:'#5f4a3c',lh:.12}],['n',3.2,1.45,6.95,1.6,'#1f1a17'],['p',6.25,1.02,7.02,1.62,B,{li:'#5f4a3c',lh:.17}]]});N.O.b(3.0,1.9,-.03,.05,1408.55,1408.75,BOIS,'#5f4a3c');for(const[u,w,y,h]of[[2.55,1.05,1409.7,.88],[7.35,.78,1409.8,.8],[6.25,1.02,1407.15,1.35]])cadre(N,{u,w,y,h},CD,.12);
  // vantail ouvert de la grande porte
  N.O.b(4.7,.09,0,1.25,1407.0,1408.5,BOIS,'#54392b');ancre(N,5.7,1408.75);ancre(N,8.75,1408.8);
  egout(N,N.A-.5,N.Z+.5,.58,'#7c553c',{go:'#4a4a4c',p:.9});
  const S=F(2,.62);mur(S,{y0:7.6,c:'#b5aa95',s:26,st:[[S.A,S.Z,u=>S.g(u,.25)-.4,S.t,P,{...pi,n:3.5,ch:[S.A,S.Z]}]],ho:[['p',3.05,1.35,8.85,2.0,'#5a3a2a',{v:2}],['f',6.45,1.65,9.0,1.75,'#6a4636',{v:2,bas:.5}]]});for(const u of[5.65,8.14])S.O.volet(u,.76,1409.0,1.75,.06,'#7a5238',{pent:u<6?1:-1});
  egout(S,S.A-.5,S.Z+.5,.58,'#7c553c',{go:'#4a4a4c',p:.9});
  const E=F(1,.62);mur(E,{y0:6.0,c:'#ada28d',s:20,st:[[E.A,E.Z,u=>E.g(u,.25)-.4,E.t,P,{...pi,n:1.5}]]});
  // fenêtre de toit, arrêts de neige, conduits, parabole
  const R=(M,u,k,d=0)=>{const q=M.at(u,k);return[q[0],K.yR(...q)+d,q[1]]};Q(R(S,3.0,-2.5,.09),R(S,3.75,-2.5,.09),R(S,3.75,-3.25,.09),R(S,3.0,-3.25,.09),METAL,lin('#8d9294'));K.quad(R(S,3.07,-2.58,.1),R(S,3.68,-2.58,.1),R(S,3.68,-3.17,.1),R(S,3.07,-3.17,.1),7,[.06,.08,.1]);
  fin(()=>{for(const M of[S,N])for(const[k,f]of[[.1,0],[-.55,.4],[-1.2,0]])for(let u=.6+f;u<10.6;u+=.85){const p=R(M,u,k);M.O.b(u,.22,k-.02,k+.02,p[1]+.02,p[1]+.08,METAL,'#55575a')}});
  for(const[u,k,w,h]of[[2.0,-1.6,.42,1.05],[4.3,-3.3,.5,.95]]){const y=K.yR(...N.at(u,k-.2))-.4;N.O.b(u,w,k-w,k,y,y+h+.4,CREPI,'#8b857b');fin(()=>{for(let j=0;j<3;j++)N.O.b(u-.05,w+.1,k-w-.05,k+.05,y+h+.44+j*.1,y+h+.49+j*.1,METAL,'#4a4848')})}
  {const q=K.yR(...N.at(5,-3.5))-Z0;para(N,5.1,q+.75,-3.2,.38,'#b9b6ae')}
  // dallage de la cour sud, murets de pierre sèche
  {const y=(u,k)=>S.g(u,k)+.035,k0=lin('#a59f94');for(let u=5.6;u<11.6;u+=1)for(let k=0;k<3;k+=1){const v=(a,b)=>S.V(a,y(a,b),b);K.quad(v(u,k+1),v(u+1,k+1),v(u+1,k),v(u,k),11,sc(k0,.9+.2*rn()))}for(const[a,b]of[[1.4,4.7],[7.7,11.4]]){const n=3,L=[...Array(n+1)].map((_,i)=>{const u=a+(b-a)*i/n,p=S.at(u,4.7+.25*Math.sin(u));return[p[0],p[1],S.g(u,5)-.35,S.g(u,4.7)+.42+.08*rn()]});muret(L,.45,MOEL,'#a89c88',{n:9})}}
  // mur de soutènement au nord et sa clôture de bois
  {const L=[[-1.1,-.9],[-1.0,2.3],[3,3.15],[6.2,4.0],[9.2,5.5],[12.2,7.9]],H=L.map(([u,k])=>Math.min(1407.55,N.g(u,k-1.1)+.12)),q=L.map(([u,k],i)=>{const p=N.at(u,k);return[p[0],p[1],Math.min(N.g(u,k+.4),N.g(u,k+1.1))-.5,Math.max(H[i],i?1406.95:1407.0)]}).reverse();
   const ordre=q.slice().reverse();for(let i=1;i<ordre.length;i++){const a=ordre[i-1],b=ordre[i];muret([a,b],.4,MOEL,'#8f8676',{n:3});const M=seg(a,b);perches(M,.05,M.L-.05,-.2,u=>a[3]+(b[3]-a[3])*u/M.L,.95,'#7b6450')}}
  // rebord de ciment à l'angle nord-ouest
  W.O.b(-.15,1.9,1.05,1.25,W.g(.6,1.2)-.4,W.g(.6,1.2)+.22,CIMENT,'#a7a093');W.O.b(1.6,.2,.02,1.25,W.g(1.7,.6)-.4,W.g(1.7,.6)+.2,CIMENT,'#a7a093')},
 // --- 2648 : cabane de lames rousses, toit de tôle ---
 zd_2648(){graine(2648);const W='#a4693c',S=F(2,.55),O=F(3,.55),b=S.O.b;
  mur(S,{y0:2.0,c:'#6a4228',s:16,bd:[[S.A,S.Z,1402.0,S.t,W,{h:1,p:.14}]],ho:[['f',1.95,.8,6.3,.75,'#5a3422',{v:1}],['f',4.2,.85,6.3,.75,'#5a3422',{v:1}],['p',4.05,.98,3.55,1.98,'#7a4428']]});
  mur(O,{y0:2.0,c:'#4c3524',s:16,bd:[[O.A,O.Z,1402.0,O.t,'#8a5a38',{h:1,p:.14}]],ho:[['f',2.85,.8,4.75,.68,'#4a2e20',{v:1}]]});
  for(const M of[S,O])for(const u of[M.A-.03,M.Z-.09])M.O.b(u,.12,.02,.09,1402.2,M.t(u+.06),BOIS,'#7d4f30');
  // conduit de poêle coudé
  tube([S.V(3.5,1405.3,.16),S.V(3.5,1406.9,.16),S.V(3.75,1407.5,.62),S.V(3.75,1409.3,.68)],.075,'#77736c',0,8);
  // terrasse de bois sur poteaux
  const y=1403.52;for(let j=0;j<16;j++)b(1.6,5.1,.02+j*.155,.165+j*.155,y-.05,y,BOIS,S.O.va('#8d7760',.25));for(const u of[1.65,3.3,5,6.55])for(const k of[.2,2.3])b(u,.11,k,k+.11,S.g(u,k)-.3,y-.05,BOIS,'#6d5642');garde(S,1.6,5.1,.05,2.5,y,.85,'#80664e',{la:.09,p:.75,po:1.7});pas(S,1.6,5.1,.02,2.5,y);neige(S,1.65,5,.1,2.4,y,.1);choc(S,[[1.6,.1],[1.6,2.5],[6.7,2.5],[6.7,.1]],1402.4,y+.8);
  b(3.6,1.5,1.0,1.75,y+.68,y+.73,BOIS,'#8a7058');for(const u of[3.7,4.95])for(const k of[1.1,1.6])b(u,.06,k,k+.06,y,y+.68,BOIS,'#6d5642')},
 // --- 270 : haute maison de pierre, petite annexe crépie ; murs étagés au-dessus du pré ---
 zd_270(){graine(270);const P='#a4957c',CD='#ddd6c6',V='#7a4c38',S=F(2,.45),mk=(M,l)=>l.forEach(([u,w,y,h])=>cadre(M,{u,w,y:y+Z0,h},CD,.14));
  mur(S,{y0:29.6,c:'#ab9d86',s:28,st:[[S.A,S.Z,u=>S.g(u,.25)-.4,S.t,P,{n:6,k:.018,ch:[S.Z]}]],ho:[['v',.72,.75,32.95,.85,V,{v:2,bar:[]}],['p',2.3,.92,32.05,1.72,'#5a3a2c',{vi:.4}],['f',2.35,1.0,35.2,1.0,'#5a4238'],['f',2.5,.88,37.4,1.0,'#5a4238']]});mk(S,[[.72,.75,32.95,.85],[2.3,.92,32.2,1.57],[2.35,1.0,35.2,1.0],[2.5,.88,37.4,1.0]]);desc(S,.62,32.2,38.4,'#c9c8c2');
  const E=F(1,.45);mur(E,{y0:31.4,c:'#ab9d86',s:24,st:[[E.A,E.Z,u=>E.g(u,.25)-.4,E.t,P,{n:3,k:.018,ch:[E.A]}]],ho:[['f',1.5,.62,34.75,.95,'#6a4a38',{v:1}]]});mk(E,[[1.5,.62,34.75,.95]]);
  // annexe crépie contre le mur est, porte pleine au sud
  {const b=E.O.b,k1=2.1,y0=Math.min(E.g(3.9,1),E.g(3.9,2))-.5,yp=E.g(3.7,1.2);b(3.85,2.4,-.05,k1,y0,yp+2.15,CREPI,'#cfc0a0',y0,y0);const a=E.V(3.7,yp+2.22,k1+.15),c=E.V(6.4,yp+2.22,k1+.15),d=E.V(6.4,yp+2.6,-.02),e=E.V(3.7,yp+2.6,-.02);K.quad(a,c,d,e,11,lin('#8a8378'));{const D_=v=>[v[0],v[1]-.05,v[2]];Q(D_(c),D_(a),D_(e),D_(d),BOIS,lin('#4a3a2e'))};for(const u of[3.85,6.25])Q(...(u<4?[E.V(u,yp+2.15,0),E.V(u,yp+2.15,k1),E.V(u,yp+2.2,k1),E.V(u,yp+2.56,0)]:[E.V(u,yp+2.15,k1),E.V(u,yp+2.15,0),E.V(u,yp+2.56,0),E.V(u,yp+2.2,k1)]),CREPI,lin('#cfc0a0'));
   b(3.79,.06,.72,1.6,yp+.05,yp+1.75,BOIS,'#80523c');for(const f of[.35,1.4])b(3.76,.03,.76,1.56,yp+f,yp+f+.09,BOIS,'#6d4532');choc(E,[[3.85,0],[3.85,k1],[6.25,k1],[6.25,0]],y0,yp+2)}
  // grand mur de soutènement, couvertine claire
  {const L=[[-11,2.75],[-9.5,2.72],[-8,2.7],[-6,2.55],[-4,2.25],[-2.4,1.85],[-1,1.25],[-.25,.45]],q=L.map(([u,k])=>{const p=S.at(u,k),h=Math.max(S.g(u,k-1),S.g(u,k-.5));return[p[0],p[1],Math.min(S.g(u,k+.5),S.g(u,k+1))-.5,Math.max(h,1433.4)+.18]});muret(q,.5,MOEL,'#958a78',{n:4});for(let i=1;i<q.length;i++){const a=q[i-1],c=q[i],M=seg(a,c);if(i<6)Q(M.V(0,a[3]+.05,.04),M.V(M.L,c[3]+.05,.04),M.V(M.L,c[3]+.05,-.3),M.V(0,a[3]+.05,-.3),CIMENT,lin('#c9c5bb')),Q(M.V(0,a[3]-.02,.04),M.V(M.L,c[3]-.02,.04),M.V(M.L,c[3]+.05,.04),M.V(0,a[3]+.05,.04),CIMENT,lin('#bdb9ae'))}}
  // muret bas au bord du pré, niche à chien ; décalé de 2 m au bord aval de la ruelle du jeu (la photo le plaçait sur la chaussée)
  {const q=[[3074.9,-1347.45,1430.0],[3077,-1346.95,1430.2],[3079,-1346.35,1430.4],[3081.5,-1345.9,1430.8],[3083.7,-1345.5,1431.1],[3086.7,-1344.6,1431.35],[3089.5,-1343.45,1431.5],[3094,-1341.35,1431.75]].map(([x,z,y])=>[x+.62,z+2.05,y]).map(([x,z,y])=>[x,z,Math.min(K.hAt(x,z),K.hAt(x-.5,z+.9))-.45,Math.max(y,K.hAt(x+.4,z-.7)+.12)]);muret(q,.38,MOEL,'#8b8274',{n:4});
   const M=seg([3076.3,-1344.5],[3077.1,-1344.25]),g=M.g(.4)-.05;M.O.b(0,.8,-.75,0,g,g+.6,BOIS,'#5a4234');for(const s of[0,1])Q(...(s?[M.V(.9,g+.55,.1),M.V(.9,g+.55,-.85),M.V(.4,g+.95,-.85),M.V(.4,g+.95,.1)]:[M.V(-.1,g+.55,-.85),M.V(-.1,g+.55,.1),M.V(.4,g+.95,.1),M.V(.4,g+.95,-.85)]),BOIS,lin('#4a372c'));Q(M.V(0,g+.6),M.V(.8,g+.6),M.V(.4,g+.92),M.V(.4,g+.92),BOIS,lin('#5a4234'));M.O.b(.26,.28,0,.01,g+.08,g+.45,BOIS,'#14100e')}},
 }};
