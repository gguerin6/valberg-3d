// Beuil, seconde vague, secteur B : bas de la rue de la Condamine et versant ouest (313, 312, 2393, 2275, 2429, 2436 et sa ruine, 1393).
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
 // --- murs et clôtures hors maison : repère absolu, k vers celui qui regarde ---
 const abs={L:0,o:[0,1],D:[1,0],at:(x,z)=>[x,z],V:(x,y,z)=>[x,y,z]},seg=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],M={L:l,A:0,Z:l,o,D:d,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},g:(u,k=0)=>K.hAt(...at(u,k)),b:(u,w,k0,k1,y0,y1,ll,c)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),[-d[0],-d[1]],o,w,k1-k0,y0,y1,ll,typeof c==='string'?hx(c):c)};M.O=outils(K,M);return M};
 // muret : suite de points [x,z,bas,haut] vus de gauche à droite ; ep épaisseur ; l matière
 const muret=(P,ep,l,c,o={})=>{const k=lin(c);for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],M=seg(p,q),n=Math.max(1,Math.round(M.L/1.2)),f=(j,t)=>p[j]+(q[j]-p[j])*t;for(let j=0;j<n;j++){const s=j/n,t=(j+1)/n,a=s*M.L,b=t*M.L,B=[f(2,s),f(2,t)],T=[f(3,s),f(3,t)];Q(M.V(a,B[0]),M.V(b,B[1]),M.V(b,T[1]),M.V(a,T[0]),l,k);Q(M.V(b,B[1],-ep),M.V(a,B[0],-ep),M.V(a,T[0],-ep),M.V(b,T[1],-ep),l,k);K.quad(M.V(a,T[0]),M.V(b,T[1]),M.V(b,T[1],-ep),M.V(a,T[0],-ep),11,sc(k,.95))}
   if(i===1)Q(M.V(0,p[2],-ep),M.V(0,p[2]),M.V(0,p[3]),M.V(0,p[3],-ep),l,k);if(i===P.length-1)Q(M.V(M.L,q[2]),M.V(M.L,q[2],-ep),M.V(M.L,q[3],-ep),M.V(M.L,q[3]),l,k);
   if(o.pi)for(let x=.1;x<M.L-.1;){const w=.24+.3*rn(),t=(x+w/2)/M.L;if(x+w>M.L)break;roche(K,M,x,x+w-.02,-ep-.02,.04,f(3,Math.min(1,t))-.05,f(3,Math.min(1,t))+.1+.1*rn(),PIERRE,sc(lin('#8f887c'),.8+.35*rn()),.05,.03);x+=w}
   if(o.sa!==0&&l===MOEL)moel(M,[0,M.L,u=>f(2,u/M.L)+.05,u=>f(3,u/M.L),c,{k:.004,n:o.n??4}],[]);
   choc(M,[[0,-ep/2],[M.L,-ep/2]],Math.min(p[2],q[2]),Math.max(p[3],q[3]))}};
 const touffe=(M,u,k,y,h,r,c=[.45,.8,.32])=>pots(M,u,.3,k,y+Z0,[h,r,c]);
 // planches chantournées entre deux lisses, gros poteaux à chapeau en pointe (clôture et terrasse de 2393)
 const BR='#6a4632',chant=(M,u,w,k,y,h,o={})=>{const b=M.O.b,Y=typeof y==='function'?y:()=>y,C=()=>M.O.va(BR,.16),n=Math.max(1,Math.round(w/1.75));for(let i=0;i<n;i++){const a=u+w*i/n,z=u+w*(i+1)/n,q=Y((a+z)/2);for(const[v,t]of[[.1,.07],[h-.2,.06],[h-.05,.07]])b(a,z-a,k-.03,k+.04,q+v,q+v+t,BOIS,C());fin(()=>{for(let x=a+.17;x<z-.12;x+=.235)[.14,.08,.15,.085].forEach((l,j)=>{const e=(h-.37)/4;b(x-l/2,l,k-.012,k+.018,q+.17+e*j,q+.17+e*(j+1),BOIS,M.O.va(BR,.05))})})}for(let i=0;i<=n;i++){const x=u+w*i/n,q=Y(x),l=(i===0||i===n)&&o.gros!==0?.17:.09;if(i===0&&o.g0===0||i===n&&o.g1===0)continue;b(x-l/2,l,k-l/2,k+l/2,q-.15,q+h+(l>.1?.12:0),BOIS,C());if(l>.1){const t=q+h+.12,s=l/2+.02,p=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([a,c])=>M.V(x+a*s,t,k+c*s)),f=M.V(x,t+.09,k);p.forEach((v,j)=>Q(v,p[(j+1)%4],f,f,BOIS,lin(BR)))}}choc(M,[[u,k],[u+w,k]],Math.min(Y(u),Y(u+w))-.2,Math.max(Y(u),Y(u+w))+h)};
 // sol plaqué sur le terrain ou calé à une altitude
 const nappe=(M,u0,u1,k0,k1,f,c,nu,nk)=>{const kc=lin(c);for(let i=0;i<nu;i++)for(let j=0;j<nk;j++){const a=u0+(u1-u0)*i/nu,b=u0+(u1-u0)*(i+1)/nu,p=k0+(k1-k0)*j/nk,q=k0+(k1-k0)*(j+1)/nk;K.quad(M.V(a,f(a,q),q),M.V(b,f(b,q),q),M.V(b,f(b,p),p),M.V(a,f(a,p),p),11,sc(kc,.95+.1*rn()))}};

 return{
 // --- 313 : longue maison de pierre au bord de la route, deux couvertures ---
 zb_313(){graine(313);const V='#3f6a52',R='#54302a',P='#a0927a',M=F(2,.62),E=F(3,.62),W=F(1,.62),b=M.O.b;
  const vo=(u,c)=>['v',u-.5,1.0,32.35,1.38,c,{p:.13}];
  mur(M,{y0:26.6,c:'#a5987f',s:34,us:.7,f:'6d6250',cl:'c4b698',st:[[M.A,M.Z,u=>M.g(u,.2)-.2,M.t,'#a59679',{n:1.1,ch:[M.A,M.Z]}]],ho:[vo(2.7,V),vo(5.3,V),vo(7.75,V),vo(11.9,R),vo(14.3,R),vo(16.9,R),
   ['f',2.3,.9,29.8,1.25,'#d9d6cd',{vo:V}],['p',4.6,1.0,29.0,2.25,'#5a3c2c'],['f',7.35,.9,29.05,2.3,'#d9d6cd',{vo:V,bas:4}],['f',11.4,.9,30.1,1.15,'#d9d6cd',{vo:V}],['p',13.65,1.1,29.0,2.0,'#3a2c26',{cd:'#b9ad97'}],['p',16.15,1.2,29.0,2.05,'#7f9a80',{v:2,li:'#5d4938',lh:.14}]]});
  // lanterne à potence
  {const u=9.85;tube([M.V(u,1433.95,0),M.V(u,1434.0,.35),M.V(u,1433.85,.42)],.016,NO,0,6);b(u-.02,.04,0,.03,1433.7,1434.1,METAL,NO);b(u-.1,.2,.32,.52,1433.4,1433.72,METAL,'#4a4a46');b(u-.13,.26,.29,.55,1433.72,1433.77,METAL,NO);b(u-.06,.12,.36,.48,1433.77,1433.84,METAL,NO)}
  desc(M,15.6,29.0,34.1,'#6d655c');egout(M,.1,19.2,.55,'#4d3a2e',{go:'#74777a',p:.9});tube([M.V(.7,1434.0,.05),M.V(8,1433.95,.05),M.V(15.4,1434.0,.05),M.V(18.7,1433.9,.05)],.014,'#2f2b28',0,4);
  // parc à voitures : enrobé de plain-pied entre la route et la maison
  const y=(u,k)=>Math.max(M.g(u,k)+.035,1428.93-.02*k);nappe(M,.4,18.6,0,2.8,y,'#77736c',13,3);for(const[u,d]of[[.4,-1],[18.6,1]]){const x=d<0?u-.16:u;b(x,.16,0,2.6,Math.min(M.g(x,.2),M.g(x,2.4))-.4,1428.92,CIMENT,'#8d877c')}pas(M,.4,18.2,0,2.8,1428.93);
  // arrêts de neige de la moitié est
  fin(()=>{for(const k of[-1.0,-3.0,-4.6])for(let u=.7;u<9;u+=1.15)b(u,.3,k-.04,k+.03,K.yR(...M.at(u+.15,k))-.02,K.yR(...M.at(u+.15,k))+.11,METAL,'#6f756f')});
  // pignon est
  mur(E,{y0:22.6,c:'#8f887b',s:30,us:.6,f:'5f594e',cl:'b3ab9b',st:[[E.A,E.Z,u=>E.g(u,.2)-.3,E.t,'#928a7c',{n:.7,ch:[E.A,E.Z]}]],ho:[['n',4.87,.33,36.94,.32,'#1d1a18'],['n',4.9,.7,34.69,1.7,'#1d1a18',{li:'#5d4c3e',lh:.12,ld:.12}],['v',5.62,.74,33.17,.55,'#5d4a3c',{v:1}],['f',5.19,.75,30.39,.56,'#dcdad2',{v:1}],['n',2.8,.26,35.0,.26,'#1d1a18'],['n',7.02,.26,35.4,.26,'#1d1a18'],['n',2.95,.65,28.0,.6,'#1d1a18',{ba:'#5a4c42'}]]});
  E.O.b(4.95,.6,-.13,-.1,1434.72,1435.5,BOIS,E.O.va('#6b5644',.2));
  // pignon ouest : trace d'un ancien toit, conduit extérieur
  mur(W,{y0:25,c:'#8d867a',s:30,us:.6,f:'5f594e',cl:'b3ab9b',st:[[W.A,W.Z,u=>Math.max(1428.6,W.g(u,.2)-.2),W.t,'#90887a',{n:1,ch:[W.A]}]],ho:[['n',4.35,.9,35.2,.85,'#1d1a18'],['n',4.3,.24,36.9,.25,'#1d1a18']]});
  {const p=[[.9,33.4],[2.8,32.0],[5.0,30.2]];for(let i=1;i<3;i++){const[a,y0]=p[i-1],[z,y1]=p[i];Q(W.V(a,y0+Z0-.09,.05),W.V(z,y1+Z0-.09,.05),W.V(z,y1+Z0+.09,.05),W.V(a,y0+Z0+.09,.05),CIMENT,lin('#a39d90'))}}
  tube([W.V(7.55,1430.4,.05),W.V(7.6,1430.6,.2),W.V(7.6,1437.3,.2)],.075,'#a9acad',0,9);tube([W.V(7.6,1437.42,.2),W.V(7.6,1437.47,.2)],.16,'#8d9091',0,9)},
 // --- 312 : haut pignon crépi gris clair, deux balcons de fer ---
 zb_312(){graine(312);const M=F(1,.62),B='#5a4033',FE='#4a4743',b=M.O.b;
  mur(M,{y0:30.8,c:'#c6c2b6',s:52,us:.6,f:'7d776b',cl:'e4e0d5',dessin:P=>{P.grain([[0,1430],[9,1430],[9,1446],[0,1446]],.7);P.poly(P.bord([[.4,1430],[8.6,1430],[8.6,1436.4],[.4,1436.3]],.05),'#a39d91');P.chute([[3.85,1440.75],[4.4,1440.68],[4.85,1440.9],[4.7,1441.3],[4.0,1441.28]],'#9a8f80');P.poly(P.bord([[2.57,1437.2],[3.73,1437.25],[3.7,1438.72],[2.6,1438.75]],.03),'#8d8a83');for(const u of[3.4,5.8])P.coul(u,1441.3,.5,1.5,'#6d5c4a',.3);for(const u of[3.7,7])P.coul(u,1438.6,.4,1.5,'#6d5c4a',.3);P.fend(2.2,1440.5,2.2,-1.7)},
   ho:[['v',3.06,.73,42.48,.89,B,{v:1,li:'#5a4636',lh:.09,ld:.08}],['p',4.05,.7,41.42,1.9,B,{vi:.6}],['p',6.13,.85,38.86,2.3,B,{vi:.6,li:'#5a4636',lh:.13,ld:.15}]]});
  balcon(M,3.25,2.75,.9,41.4,{dalle:'#a09a8e',e:.15,fer:1,cg:FE,h:1.05,p:.13});balcon(M,3.5,3.85,.9,38.82,{dalle:'#a09a8e',e:.15,fer:1,cg:FE,h:1.05,p:.13});
  for(const[u,y]of[[3.5,1441.25],[5.7,1441.25],[3.75,1438.67],[7.05,1438.67]])tube([M.V(u,y-.02,.8),M.V(u,y-.55,.03)],.022,FE,0,5);
  // petit auvent de bois
  {const y=1443.72;for(const s of[0,1]){const q=[M.V(2.92,y-s*.05,.7),M.V(4.97,y-s*.05,.7),M.V(4.97,y+.2-s*.05,0),M.V(2.92,y+.2-s*.05,0)];Q(...(s?q.reverse():q),s?BOIS:METAL,lin(s?'#4d3a2e':'#7d7c78'))}b(2.92,2.05,.66,.71,y-.09,y+.01,BOIS,'#4d3a2e');for(const u of[3.0,4.82])b(u,.08,0,.66,y-.07,y-.0,BOIS,'#4d3a2e')}
  for(const u of[5.1,5.62]){const p=M.at(u,-1.7),q=K.yR(...p);tube([M.V(u,q-.1,-1.7),M.V(u,Math.min(q+1.1,1445.3),-1.7)],.085,'#a3a6a7',0,9);tube([M.V(u,Math.min(q+1.1,1445.3)+.06,-1.7),M.V(u,Math.min(q+1.1,1445.3)+.12,-1.7)],.15,'#8b8e8f',0,9)}
  // pannes en bout de pignon
  for(const u of[1.0,4.45,8.0])b(u-.09,.18,0,.5,M.t(u)-.18,M.t(u)+.02,BOIS,M.O.va('#4f3d31',.15))},
 // --- 2393 : pignon de pierre, balcon tourné, volets orangés ; jardin, clôture chantournée, murs ---
 zb_2393(){graine(2393);const M=F(3,.62),b=M.O.b,B='#4a2f2d',OR='#9a6238',LI='#6b4a36';
  mur(M,{y0:28.6,c:'#8f8b83',s:40,us:.5,f:'605b53',cl:'bdb8ad',st:[[M.A,M.Z,u=>M.g(u,.2)-.2,M.t,'#989185',{n:1.7,ch:[M.A,M.Z]}]],ho:[['n',3.5,.55,37.87,1.03,'#2a2420',{li:LI,lh:.12,ld:.12}],['v',5.07,1.01,35.55,1.11,B,{li:LI,lh:.15,ap:'#d2cec4'}],['v',1.26,1.04,34.42,2.5,B,{li:LI,lh:.15,ld:.22}],['p',1.8,1.1,31.55,2.4,'#4d3328',{li:LI,lh:.16,ld:.25,vi:.45,v:2}],['f',5.07,.93,32.72,1.11,'#6b4630',{vo:OR,z:1,li:LI,lh:.15,ap:'#dad7ce'}],['n',3.86,.21,34.63,.21,'#1d1a18']]});
  // balcon de bois, balustres tournés
  {const y=1434.4;for(let j=0;j<6;j++)b(.8,2.7,j*.15+.004,j*.15+.144,y-.045,y,BOIS,M.O.va('#7a4a36',.2));for(const u of[.95,2.1,3.2])b(u,.14,-.05,.88,y-.22,y-.045,BOIS,M.O.va(LI,.15));b(.8,2.7,.86,.92,y-.18,y+.02,BOIS,'#5d3f30');for(const v of[.08,.97])b(.8,2.7,.82,.9,y+v,y+v+.07,BOIS,'#5d3f30');for(const u of[.8,3.42]){b(u,.08,.82,.9,y,y+1.1,BOIS,'#5d3f30');for(const v of[.08,.97])b(u,.08,0,.82,y+v,y+v+.07,BOIS,'#5d3f30')}
   fin(()=>{const p=(u,k)=>{for(const[r,a,z]of[[.022,.15,.32],[.036,.32,.6],[.022,.6,.97]])tube([M.V(u,y+a,k),M.V(u,y+z,k)],r,'#62402f',0,5)};for(let u=1.0;u<3.4;u+=.17)p(u,.86);for(const u of[.84,3.46])for(let k=.17;k<.8;k+=.17)p(u,k)});pas(M,.8,2.7,0,.9,y);neige(M,.9,2.5,.05,.8,y,.08)}
  desc(M,7.6,31.5,36.3,'#8f9294');b(7.53,.14,.02,.16,1431.45,1432.3,METAL,'#8a4a3a');for(const u of[1.0,3.96,7.2])b(u-.08,.16,0,.5,M.t(u)-.17,M.t(u)+.02,BOIS,M.O.va('#57443a',.15));
  // terrasse dallée devant la porte et la fenêtre, tenue par un mur de pierre
  const Y=1431.5,yt=(u,k)=>Math.max(Y,M.g(u,k)+.03);nappe(M,.3,3.7,0,2.3,yt,'#a39c90',4,3);pas(M,.3,3.7,0,2.3,Y);
  b(3.7,4.25,0,1.8,Y-.16,Y,CIMENT,'#9f998d');pas(M,3.7,4.25,0,1.8,Y);neige(M,3.8,4.0,.1,1.7,Y,.09);const A=(u,k,t,m=.5)=>{const p=M.at(u,k);return[p[0],p[1],Math.min(M.g(u,k),M.g(u,k+.4))-m,t]};
  muret([A(3.7,1.8,Y-.02),A(7.95,1.8,Y-.02)],.3,MOEL,'#958e82',{n:3});muret([A(7.95,1.8,Y-.02),A(7.95,.05,Y-.02)],.3,MOEL,'#958e82',{n:4});
  chant(M,4.4,3.45,1.62,Y,.95);{const S=seg(M.at(7.85,1.62),M.at(7.85,.1));chant(S,.1,1.35,0,Y,.95,{g0:0,gros:0})}
  // rampe de ciment, de la route à la terrasse
  nappe(M,3.5,7.6,2.2,4.4,(u,k)=>M.g(u,k)+.04,'#aba69b',6,4);
  // jardin : muret de la route, sedum, clôture et retour
  const G0=[2925.73,-1426.96],G1=[2927.32,-1423.9],h=p=>K.hAt(...p),S=seg(G0,G1),T0=1430.9,T1=1430.76,yb=u=>T0+(T1-T0)*u/S.L;
  muret([[...S.at(-.3,.12),Math.min(h(G0),h(S.at(0,.7)))-.5,T0],[...S.at(S.L+.3,.12),Math.min(h(G1),h(S.at(S.L,.7)))-.5,T1]],.42,CIMENT,'#a39c8f');for(let i=0;i<11;i++)touffe(S,.15+i*.31,-.02,yb(i*.31)-1400-.02,.13,.2,i%3?[.75,.85,.3]:[1.1,.55,.5]);
  chant(S,.05,S.L-.1,-.18,u=>yb(u)+.02,1.0);
  {const a=S.at(0,-.18),e=[2931.3,-1429.7],R=seg(e,a),f=u=>K.hAt(...R.at(u,0))+.05;chant(R,.05,R.L-.15,0,f,1.0,{g1:0})}
  // mur de la terrasse haute, rondins et jardinières
  {const L=[[2931.7,-1431.1],[2934.35,-1427.35]],W=seg(...L),t=1434.35;muret(L.map(p=>[...p,Math.min(h(p),h([p[0]-.6,p[1]+.4]))-.5,t]),.45,MOEL,'#8f887c',{n:2.5});for(let i=0;i<4;i++){const u=.12+i*(W.L-.24)/3;W.O.b(u-.06,.12,-.3,-.18,t-.1,t+1.0,BOIS,W.O.va('#5a4334',.15))}for(const v of[.45,.88])tube([W.V(0,t+v,-.16),W.V(W.L,t+v,-.16)],.055,'#644a39',0,7);choc(W,[[0,-.2],[W.L,-.2]],t-3,t+1);for(const u of[.9,2.5]){W.O.b(u,.85,.02,.24,t-.3,t-.08,BOIS,'#6b4a34');for(let j=0;j<3;j++)pots(W,u+.05+j*.27,.25,.12,t-.1,[.26,.2,j%2?[1.4,.35,.4]:[.5,.85,.35]])}tube([W.V(.2,1433.05,.08),W.V(3.6,1433.0,.08)],.1,'#8b8277',0,8)}
  // table et chaises sur la terrasse, l'été : mobilier signalé à l'intégration
  },
 // --- 2275 : chalet crépi blanc sous un comble de planches sombres, balcon et terrasse à gauche ---
 zb_2275(){graine(2275);const M=F(3,.62),b=M.O.b,D='#43312b',VI='#4a2f38',CL='#94694a',CR='#cfc8b6';
  mur(M,{y0:50.3,c:'#dcdad2',s:38,us:.25,f:'a9a499',cl:'f2f0e9',dessin:P=>P.grain([[0,1450],[12,1450],[12,1462],[0,1462]],.6),bd:[[M.A,6.5,1455.5,M.t,D,{h:1,p:.16}],[6.5,M.Z,1458.1,M.t,D,{h:1,p:.16}]],
   ho:[['f',7.75,1.55,56.68,.9,'#5a3c34',{vo:VI,vk:.04}],['f',8.1,1.55,54.0,.95,'#5a3c34',{vo:CL,vk:.04}],['f',1.4,1.6,55.62,1.95,'#4a3028',{bas:2,vk:.05}],['f',.95,2.6,52.62,1.75,'#4a3028',{v:3,bas:2}],['f',3.95,1.5,52.62,1.6,'#4a3028',{bas:2}]]});
  // balcon du haut, terrasse du bas
  balcon(M,.1,6.35,1.0,55.6,{dalle:CR,e:.3,c:'#5a3a2e',h:1.05,p:.15,la:.085});
  b(.1,6.2,0,1.5,1452.28,1452.56,CIMENT,CR);pas(M,.1,6.2,0,1.5,1452.56);neige(M,.2,6.0,.1,1.4,1452.56,.1);garde(M,.1,6.2,0,1.48,1452.56,.98,'#5a3a2e',{p:.15,la:.085});for(const u of[.2,3.1,6.0])b(u,.24,1.2,1.44,M.g(u,1.3)-.4,1452.28,CREPI,'#cbc7bb');choc(M,[[.1,0],[.1,1.48],[6.3,1.48],[6.3,0]],1450,1453.5);
  for(const u of[.75,3.4,6.17,7.98,10.6])b(u-.09,.18,0,.52,M.t(u)-.2,M.t(u)+.02,BOIS,M.O.va('#b09a7c',.12));
  para(M,5.45,55.05,1.15,.33);desc(M,10.95,51.6,58.3,'#7d7672');
  // cabane d'enfants
  {const u=7.05,k=3.6,g=Math.max(M.g(u,k),M.g(u+1.2,k+1)),y=g+.15,O='#b0703c';for(const x of[u,u+1.12])for(const z of[k,k+1.0])b(x,.08,z,z+.08,M.g(x,z)-.2,y,BOIS,O);b(u,1.2,k,k+1.08,y-.03,y,BOIS,O);for(let i=0;i<8;i++){const v=y+i*.13;b(u,1.2,k,k+.03,v,v+.122,BOIS,M.O.va(O,.15));for(const x of[u,u+1.17])b(x,.03,k+.03,k+1.05,v,v+.122,BOIS,M.O.va(O,.15));if(i<3||i>6)b(u,1.2,k+1.05,k+1.08,v,v+.122,BOIS,M.O.va(O,.15));else for(const x of[u,u+.95])b(x,.25,k+1.05,k+1.08,v,v+.122,BOIS,M.O.va(O,.15))}b(u+.25,.7,k+.95,k+1.0,y+.39,y+.91,CIMENT,'#2a2320');b(u-.12,1.44,k-.1,k+1.2,y+1.04,y+1.1,CIMENT,'#dedcd4');neige(M,u-.1,1.4,k-.08,k+1.18,y+1.1,.12);choc(M,[[u,k],[u+1.2,k],[u+1.2,k+1.08],[u,k+1.08],[u,k]],g-.2,y+1.1)}},
 // --- 2429 : haute maison de crépi beige sur socle de pierre, au bord de la route ---
 zb_2429(){graine(2429);const N=F(0,.62),E=F(3,.62),S=F(2,.62),B='#4d322a',c='#bfb39b',dessin=P=>{P.grain([[-1,1430],[12,1430],[12,1444],[-1,1444]],1)},u0={c,s:36,us:.55,f:'857a66',cl:'ddd2ba',dessin};
  mur(E,{...u0,y0:30.6,st:[[E.A,E.Z,1430.6,1434.0,'#938a7b',{n:4,ch:[E.A,E.Z]}]],ho:[['v',3.6,.95,37.3,1.2,B],['n',5.85,.4,37.75,.55,'#1d1a18'],['v',7.65,.95,37.25,1.25,B],['f',3.9,.8,34.6,1.9,B,{pb:[.35,.68]}],['f',8.2,.8,34.55,1.9,B,{pb:[.35,.68]}],['p',6.0,1.45,31.55,1.85,'#40302a',{v:2,li:'#a39b8b',lh:.2,ld:.15}]]});
  E.O.b(E.A,E.Z-E.A,0,.05,1433.98,1434.08,CIMENT,'#a59c8a');para(E,2.6,36.9,.75,.5,'#d9d9d4');egout(E,.2,10.4,.5,'#3d302b',{go:'#4f4d4c',p:.8});
  mur(N,{...u0,y0:31.2,c:'#b7ae9c',ho:[['n',1.2,.8,33.7+Math.max(0,N.g(1.6,.2)-1434.6),1.0,'#1d1a18']]});for(const u of[.8,3.9,7.0])N.O.b(u-.08,.16,0,.5,N.t(u)-.18,N.t(u)+.02,BOIS,N.O.va('#43352e',.1));
  // banc
  {const u=3.3,y=Math.max(N.g(3.3,.6),N.g(4.6,.6));for(const x of[u,u+1.2])N.O.b(x,.08,.35,.75,y-.3,y+.42,BOIS,'#4f5a5c');for(const k of[.36,.57])N.O.b(u-.05,1.38,k,k+.18,y+.42,y+.46,BOIS,'#5a686b');N.O.b(u-.05,1.38,.33,.37,y+.62,y+.8,BOIS,'#5a686b');for(const x of[u,u+1.2])N.O.b(x,.08,.33,.38,y+.42,y+.8,BOIS,'#4f5a5c')}
  // petit appentis de pierre contre l'angle, dalle de ciment
  {const u=6.3,w=1.35,k=1.45,t=1433.85,y=Math.min(N.g(u,k),N.g(u+w,k),N.g(u+w,.2))-.4;outil.PAS_.v=.35;roche(K,N,u,u+w,-.02,k,y,t,MOEL,lin('#938a7b'),.03,.02);outil.PAS_.v=.09;N.O.b(u-.12,w+.24,0,k+.14,t,t+.1,CIMENT,'#a7a196');neige(N,u-.1,w+.2,.02,k+.1,t+.1,.1);const g=N.g(u+.6,k);if(t-g>1.5){for(let i=0;i<6;i++)N.O.b(u+.28+i*.13,.125,k+.02,k+.05,g,Math.min(t-.12,g+1.8),BOIS,N.O.va('#6b3b2e',.2))}choc(N,[[u,0],[u,k],[u+w,k],[u+w,0]],y,t)}
  // pignon sud-est
  mur(S,{...u0,y0:30.6,c:'#c9bda3',st:[[S.A,S.A+.42,1430.6,S.t,'#8f887b',{n:7,ch:[S.A]}]]});for(const u of[.8,3.6,7.0])S.O.b(u-.08,.16,0,.5,S.t(u)-.18,S.t(u)+.02,BOIS,S.O.va('#43352e',.1))},
 // --- 2436 : abri de pierres sèches sous un toit de tôle ; ruine voisine au bord de la route ---
 zb_2436(){graine(2436);const E=F(1,.15),M=F(2,.15),P='#94897a';
  mur(E,{y0:27.9,c:'#877d6f',s:30,us:.6,f:'5b5348',cl:'b0a591',st:[[E.A,E.Z,1427.9,u=>Math.min(E.t(u),u<1.9?1440:1432.9+.35*Math.sin(u*2.3)),P,{n:5,ch:[E.A,E.Z]}]],ho:[['n',.38,1.4,31.0,1.0,'#1d1a18']]});
  // bâche grise, sans son texte
  Q(E.V(.42,1431.08,-.08),E.V(1.3,1431.05,-.02),E.V(1.27,1431.92,-.05),E.V(.45,1431.94,-.1),CIMENT,lin('#77787b'));
  mur(M,{y0:27.9,c:'#877d6f',s:30,us:.6,f:'5b5348',cl:'b0a591',st:[[M.A,M.Z,1427.9,1430.95,P,{n:5,ch:[M.A,M.Z]}]],ho:[['n',.45,.85,28.75,1.7,'#1d1a18',{li:'#6b5a4a',lh:.14,ld:.2}],['n',.45,5.3,31.0,.75,'#1d1a18']]});
  for(const u of[.3,3.1,5.85])M.O.b(u-.09,.18,-.1,.03,1430.95,M.t(u)+.05,BOIS,M.O.va('#6d5b4a',.2));M.O.b(.2,5.9,-.1,.05,1431.75,1431.9,BOIS,M.O.va('#6d5b4a',.2));for(let i=0;i<5;i++)M.O.b(.5+i*.15,.13,-.12,-.1,1428.78,1430.4,BOIS,M.O.va('#5f4d3f',.3));
  // ruine sans toit : mur percé sur la route, gros blocs d'angle, murs de côté écroulés
  const a=[2961.7,-1413.08],z=[2971.43,-1411.77],S=seg(a,z),L=S.L,b=S.O.b,g=u=>S.g(u,.3),bas=Math.min(...[0,2,4,6,8,L].map(g))-.5,top=u=>1431.0+.28*Math.sin(u*1.9)+.18*Math.sin(u*4.3),ho=[{u:2.6,w:1.05,y:1428.75,h:1.85},{u:5.6,w:.95,y:1429.85,h:.8}],C='#968c7d',e=.5;
  pan(S,0,L,()=>bas,top,ho,(u,v,y0,y1,y2,y3)=>{Q(S.V(u,y0),S.V(v,y1),S.V(v,y2),S.V(u,y3),MOEL,lin(C));Q(S.V(v,y1,-e),S.V(u,y0,-e),S.V(u,y3,-e),S.V(v,y2,-e),MOEL,lin(C))});
  for(let i=0;i<16;i++){const u=L*i/16,v=L*(i+1)/16;K.quad(S.V(u,top(u)),S.V(v,top(v)),S.V(v,top(v),-e),S.V(u,top(u),-e),11,lin('#8d8474'))}
  for(const h of ho){const c=sc(lin(C),.8),l=h.u,r=h.u+h.w,t=h.y+h.h;Q(S.V(l,h.y,-e),S.V(l,h.y),S.V(l,t),S.V(l,t,-e),MOEL,c);Q(S.V(r,h.y),S.V(r,h.y,-e),S.V(r,t,-e),S.V(r,t),MOEL,c);Q(S.V(l,t,-e),S.V(l,t),S.V(r,t),S.V(r,t,-e),CIMENT,c);Q(S.V(l,h.y),S.V(l,h.y,-e),S.V(r,h.y,-e),S.V(r,h.y),CIMENT,c)}
  b(2.2,1.9,-e+.02,.04,1430.6,1430.8,CIMENT,'#a19b90');b(5.2,1.8,-e+.02,.04,1430.65,1430.85,CIMENT,'#a19b90');for(let i=0;i<4;i++)b(2.66+i*.2,.17,-.3,-.27,1428.8,1430.3-.2*(i%2),BOIS,S.O.va('#6b5a4a',.3));
  moel(S,[0,L-1.1,()=>bas+.4,u=>top(u)-.05,C,{k:.004,n:4}],ho);
  outil.PAS_.v=.34;for(let y=bas,j=0;y<1430.9;j++){const h=.42+.14*rn(),w=j%2?1.15:.75;roche(K,S,L-w,L+.03,-e-.02,.06,y,Math.min(1431.15,y+h-.02),PIERRE,sc(lin('#a59d90'),.85+.25*rn()),.05,.04);y+=h}outil.PAS_.v=.09;choc(S,[[0,-e/2],[L,-e/2]],bas,1431);
  for(const[p,q]of[[[...S.at(L,-.1)],[...S.at(L,-6.6)]],[[...S.at(0,-6.6)],[...S.at(0,-.1)]]]){const n=4,Z=[...Array(n+1)].map((_,i)=>{const x=p[0]+(q[0]-p[0])*i/n,y=p[1]+(q[1]-p[1])*i/n,s=K.hAt(x,y);return[x,y,s-.5,Math.max(s+.35,1431.0-.25*(i%2)-.1*i)]});muret(Z,.5,MOEL,C,{n:1.5})}},
 // --- 1393 : chalet en A, loge creusée dans le pan sud-ouest (toit repris dans ajouts.py) ---
 zb_1393(){graine(1393);const M=F(2,.62),b=M.O.b,W='#8a5a38',D='#6b4630',Y=1413.95,k0=-1.75,U0=1.65,U1=6.15;
  // fond de la loge : planches, trois baies vitrées
  const k=k0+.05,H=1416.0;for(const[u,w]of[[U0,1.15],[4.15,.6],[6.0,.15]])for(let x=u;x<u+w-.02;x+=.13)b(x,.125,k-.03,k,Y,H,BOIS,M.O.va(W,.2));b(U0,U1-U0,k-.03,k+.02,H,H+.16,BOIS,D);
  for(const[u,w]of[[2.85,1.25],[4.8,1.15]]){M.O.vitre(u,w,Y+.08,H-Y-.12,k-.02,.3);for(const x of[u,u+w/2-.03,u+w-.06])b(x,.06,k-.03,k+.02,Y,H,BOIS,D);for(const y of[Y,Y+.75,H-.07])b(u,w,k-.03,k+.02,y,y+.07,BOIS,D)}
  // joues de la loge
  for(const[u,s]of[[U0,1],[U1,-1]]){const x=u+s*.04,t=q=>K.yR(...M.at(u-s*.45,q))-.03,n=6;for(let i=0;i<n;i++){const p=k0+(.1-k0)*i/n,q=k0+(.1-k0)*(i+1)/n,v=[M.V(x,Y-.05,q),M.V(x,Y-.05,p),M.V(x,Math.max(Y,t(p)),p),M.V(x,Math.max(Y,t(q)),q)];Q(...(s<0?v:v.reverse()),BOIS,M.O.va(W,.15))}}
  // plancher, garde-corps, escalier
  for(let j=0;j<12;j++)b(U0,U1-U0,k0+j*.18,k0+j*.18+.173,Y-.03,Y+.02,BOIS,M.O.va('#7a6350',.2));pas(M,U0,U1-U0,k0,.4,Y+.02);neige(M,1.8,4.2,-.5,.3,Y+.02,.12);b(U0,U1-U0,.3,.42,Y-.2,Y+.02,BOIS,D);for(const[x,w]of[[U0,1.6],[4.6,U1-4.6]])garde(M,x,w,0,.4,Y,.95,D,{p:.4,la:.07,ret:[0,0]});
  {const n=6,u=3.3,w=1.25,g=Math.min(M.g(u,1.8),M.g(u+w,1.8)),r=(Y-g)/n;for(let i=1;i<n;i++){const y=Y-r*i;b(u,w,.42+(i-1)*.27,.42+i*.27,y-.05,y,BOIS,M.O.va('#7a5a42',.2));pas(M,u,w,.42+(i-1)*.27,.42+i*.27,y)}const k1=.42+(n-1)*.27;for(const x of[u-.03,u+w]){tube([M.V(x,Y-.1,.4),M.V(x,g+.05,k1)],.06,D,0,6);tube([M.V(x,Y+.9,.4),M.V(x,g+.95,k1)],.04,D,0,6);for(const[q,y]of[[.4,Y],[k1,g]])b(x-.04,.08,q-.04,q+.04,y-.1,y+.95,BOIS,D)}}
  para(M,7.35,14.75,.35,.4);
  // arrêts de neige, conduit
  fin(()=>{for(const z of[-3.0,-3.8,-4.7])for(let u=.6;u<7.2;u+=.8){const y=K.yR(...M.at(u+.15,z));b(u,.3,z-.03,z+.03,y-.05,y+.12,METAL,'#5f6365')}});{const q=K.yR(...M.at(4.4,-6.4));tube([M.V(4.4,q-.2,-6.4),M.V(4.4,q+.75,-6.4)],.09,'#5a5c5d',0,9);tube([M.V(4.4,q+.82,-6.4),M.V(4.4,q+.88,-6.4)],.17,'#4a4c4d',0,9)}}
 }};
