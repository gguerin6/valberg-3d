// Beuil, dernière passe : rampe piétonne de l'entrée de l'avenue du Comté (tracé dans rampe.js), 2276, 2293, clôture de la route et hangar ouvert 2283.
// D'après les photos de rue (IGN 2026 ; regard seulement) et le laser. Appelé par placebeuil.js (mb= dans le relevé).
// u : depuis le coin gauche du contour, vu de dehors ; y : altitude ; k : avancée devant le mur.
import{outil}from'./immeuble.js';import{M1,M2,haut,tete,li}from'./rampe.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,MOEL,graine,rn}=outil;
const HP=2,PT=9,Z0=1400,NO='#25211f',TAU=Math.PI*2;
export const R={zi_parc:[0,0,336,150],zi_bien:[344,0,240,150]},H=158;
export const dessine=(g,Y)=>{const t=(s,x,y,f,c,w)=>{g.font=f;g.fillStyle=c;g.fillText(s,x,Y+y,w)};g.textAlign='center';g.textBaseline='middle';g.fillStyle='#efeae0';g.fillRect(0,Y,336,150);g.fillStyle='#6b3a26';g.fillRect(6,Y+6,324,138);g.fillStyle='#efeae0';g.fillRect(16,Y+22,78,106);g.strokeStyle='#6b3a26';g.lineWidth=7;g.beginPath();for(let i=0;i<60;i++){const a=i*.21,r=4+i*.45;g.lineTo(55+Math.cos(a)*r,Y+75+Math.sin(a)*r)}g.stroke();t('Commune du Parc',212,50,'600 27px Arial,sans-serif','#efeae0',220);t('national du Mercantour',212,94,'600 27px Arial,sans-serif','#efeae0',220);
 g.fillStyle='#e9e7df';g.fillRect(344,Y,240,150);g.strokeStyle='#8f8b80';g.lineWidth=4;g.strokeRect(356,Y+34,44,72);t('Bienvenue',490,75,'italic 600 34px Georgia,serif','#5d5a52',160)};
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
 // sol plaqué sur le terrain ou calé à une altitude
 const nappe=(M,u0,u1,k0,k1,f,c,nu,nk)=>{const kc=lin(c);for(let i=0;i<nu;i++)for(let j=0;j<nk;j++){const a=u0+(u1-u0)*i/nu,b=u0+(u1-u0)*(i+1)/nu,p=k0+(k1-k0)*j/nk,q=k0+(k1-k0)*(j+1)/nk;K.quad(M.V(a,f(a,q),q),M.V(b,f(b,q),q),M.V(b,f(b,p),p),M.V(a,f(a,p),p),11,sc(kc,.95+.1*rn()))}};

 // ligne brisée C (rampe.js) : V(s, y, k), k vers celui qui regarde
 const fil=C=>{const n=C.P.length,D=[];for(let i=1;i<n;i++){const l=C.S[i]-C.S[i-1];D.push([(C.P[i][0]-C.P[i-1][0])/l,(C.P[i][1]-C.P[i-1][1])/l])}const N=C.P.map((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(n-2,i)],x=-(a[1]+b[1]),z=a[0]+b[0],l=Math.hypot(x,z),c=(x*-a[1]+z*a[0])/l;return[x/l/Math.max(.6,c),z/l/Math.max(.6,c)]});
  const at=(s,k=0)=>{let i=1;while(i<n-1&&s>C.S[i])i++;const t=(s-C.S[i-1])/(C.S[i]-C.S[i-1]),f=j=>C.P[i-1][j]+(C.P[i][j]-C.P[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*k;return[f(0),f(1)]};return{L:C.L,S:C.S,at,V:(s,y,k=0)=>{const c=at(s,k);return[c[0],y,c[1]]}}};
 // coupe régulière qui passe par les angles
 const pasS=(W,a,b,p)=>{const o=[a];for(const s of[...W.S.filter(s=>s>a+.05&&s<b-.05),b]){const s0=o[o.length-1],n=Math.max(1,Math.round((s-s0)/p));for(let i=1;i<=n;i++)o.push(s0+(s-s0)*i/n)}return o};
 // blocs éclatés posés par assises, comptées depuis le haut ; T, B : altitudes haute et basse
 const assises=(W,s0,s1,B,T,h,cols,w0,re=1)=>{RE=re;let hm=0;for(let s=s0;s<s1;s+=.5)hm=Math.max(hm,T(s)-B(s));for(let j=0;j*h<hm;j++){let s=s0-(j%2)*w0*.4,ec=(rn()-.5)*.02;while(s<s1){const w=w0*(.5+1.2*rn()),a=Math.max(s0,s)+.009,b=Math.min(s1,s+w)-.009,c=(a+b)/2;s+=w;if(b-a<.06||W.S.some(v=>v>a+.03&&v<b-.03))  {for(const v of W.S)if(v>a+.03&&v<b-.03){bloc(W,a,v-.006,j,h,B,T,cols);bloc(W,v+.006,b,j,h,B,T,cols)}continue}if(rn()<.14&&b-a>.25){bloc(W,a,b,j,h,B,s=>T(s),cols,.5);continue}bloc(W,a,b,j,h,B,T,cols)}}};
 let RE=1;const bloc=(W,a,b,j,h,B,T,cols,co=0)=>{const g=.011,r=()=>(rn()-.5)*.036,y=(s,f)=>T(s)-(j+f)*h;if(y((a+b)/2,0)<B((a+b)/2)+.03||b-a<.05)return;const k=sc(lin(cols[rn()*cols.length|0]),.74+.5*rn());
  for(const[f0,f1]of co?[[0,.5],[.5,1]]:[[0,1]]){const e=(.035+.05*rn())*RE,m=Math.min(.05,(b-a)*.2),p=[[a+r(),Math.max(B(a),y(a,f1)+g+r())],[b+r(),Math.max(B(b),y(b,f1)+g+r())],[b+r(),y(b,f0)-g+r()],[a+r(),y(a,f0)-g+r()]],q=[[a+m,p[0][1]+m*.8],[b-m,p[1][1]+m*.8],[b-m,p[2][1]-m*.8],[a+m,p[3][1]-m*.8]].map(([s,y])=>[s+r(),y,e*(.55+.8*rn())]),v=c=>W.V(c[0],c[1],c[2]??-.005);
   Q(...q.map(v),PIERRE,k);for(let i=0;i<4;i++){const n=(i+1)%4;Q(v(p[i]),v(p[n]),v(q[n]),v(q[i]),PIERRE,sc(k,i===0?.6:i===2?1.05:.82))}}};
 // une bande le long de W entre deux profils [k, y(s)]
 const bande=(W,S,a,b,l,c,f=Q)=>{const k=lin(c);for(let i=1;i<S.length;i++){const s=S[i-1],t=S[i];f(W.V(s,a[1](s),a[0]),W.V(t,a[1](t),a[0]),W.V(t,b[1](t),b[0]),W.V(s,b[1](s),b[0]),l,sc(k,.94+.12*rn()))}};

 return{
 // --- 2276 : bas crépi crème, haut de planches sombres, terrasse de bois côté route ---
 zi_2276(){graine(2276);const M=F(0,.5),W=F(3,.5),b=M.O.b,D='#3b2820',C='#ddd6c4';
  mur(M,{y0:32.4,c:C,s:30,ho:[['f',2.1,1.3,35.6,.9,'#4a3328',{vo:D,ap:'#b9b2a4'}],['p',7.6,1.2,34.68,2.0,'#4a3226',{vi:.45}]],bd:[[M.A,M.Z,1437.5,M.t,D,{p:.17}]]});
  mur(W,{y0:32.6,c:C,s:30,ho:[['f',.72,.45,36.15,.85,'#4a3328',{v:1,ap:'#b9b2a4'}]],bd:[[W.A,W.Z,1437.5,W.t,D,{p:.17}]]});
  for(const N of[M,W])N.O.b(N.A,N.Z-N.A,-.02,.06,1437.42,1437.56,BOIS,D);
  // terrasse : plancher, rive, garde-corps à balustres, piles de béton clair, palier maçonné devant la porte
  const y=1434.64,u0=-2.6,u1=9.3,d=2.35;for(let j=0;j<15;j++)b(u0,7.0-u0,d*j/15+.004,d*(j+1)/15-.006,y-.045,y,BOIS,M.O.va('#6b5140',.25));b(u0,7.0-u0,d-.05,d+.02,y-.24,y+.01,BOIS,D);b(u0-.03,.06,0,d,y-.24,y+.01,BOIS,D);
  b(7.0,u1-7.0,0,d,1432.6,y,CIMENT,'#a9a397');for(const u of[-2.4,.1,2.5,4.8])b(u,.28,d-.42,d-.12,1432.3,y-.24,CIMENT,'#b7b1a5');
  garde(M,u0,u1-u0-1.3,0,d,y,1,D,{la:.06,p:.13,ret:[1,0]});pas(M,u0,u1-u0,0,d,y);neige(M,u0+.06,u1-u0-.12,.05,d-.1,y,.08);
  desc(M,10.25,33.2,38.2,'#e4e2dc');egout(M,.1,10.8,.45,D,{go:'#8d9092'})},
 // --- 2293 : chalet de bois rougi, soubassement de pierre, balcon continu, deux fenêtres en trapèze ---
 zi_2293(){graine(2293);const M=F(0,.5,0),S=F(3,.5,0),b=M.O.b,BO='#744331',PI='#8f877a',F_='#5a3324',m0=1444.75;
  const st=N=>[N.A,N.Z,1442.1,u=>Math.min(m0,N.t(u)),PI,{n:7,ch:[N.A,N.Z]}],bo=N=>[N.A,N.Z,m0,N.t,BO,{h:1,p:.17}];
  mur(M,{y0:41.9,c:'#8f877a',s:40,st:[st(M)],bd:[bo(M)],ho:[['p',.75,1.7,42.5,2.05,F_,{v:2}],['f',4.2,1.0,43.3,1.05,F_,{vo:F_,ap:'#8d867a'}],['g',7.7,4.6,42.5,2.1,'#7a5a45'],['p',3.4,1.9,45.45,2.05,F_,{v:2,vi:.75}],['f',6.6,.9,46.3,1.1,F_,{vo:F_}]]});
  // fenêtres du pignon : le haut suit la pente du toit
  mur(S,{y0:41.9,c:'#8f877a',s:40,st:[st(S)],bd:[bo(S)],ho:[]});
  for(const[a,w,s]of[[3.8,1.3,1],[6.1,1.3,-1]]){const g=S.O.va(F_,.05),P=(e,k)=>{const h0=1448.3+e,l=1449.0-e,h=1449.45-e,L=s>0?l:h,R=s>0?h:l;return[S.V(a+e,h0,k),S.V(a+w-e,h0,k),S.V(a+w-e,R,k),S.V(a+e,L,k)]},o=P(0,.06),i=P(.09,.06);for(let j=0;j<4;j++){const n=(j+1)%4;Q(o[j],o[n],i[n],i[j],BOIS,g)}Q(...P(0,.052),BOIS,sc(g,.8));K.quad(...P(.09,.056),8,[.16,.26,.5])}
  // balcon : plancher et garde-corps de planches couchées
  const y=1445.42,B1=M.Z-.1,w=B1-.4,d=.95;for(let j=0;j<6;j++)b(.4,w,d*j/6+.004,d*(j+1)/6-.006,y-.05,y,BOIS,M.O.va('#6a4030',.2));for(let u=.5;u<B1;u+=1.5)b(u,.14,-.05,d+.05,y-.28,y-.05,BOIS,M.O.va(F_,.2));
  for(let i=0;i<=7;i++)b(.4+(w-.1)*i/7,.1,d-.11,d,y-.3,y+1.02,BOIS,M.O.va(F_,.15));for(let j=0;j<5;j++)b(.4,w,d,d+.03,y+.08+j*.18,y+.22+j*.18,BOIS,M.O.va(BO,.2));b(.36,w+.08,d-.13,d+.06,y+1.0,y+1.06,BOIS,F_);for(const u of[.4,B1-.03])for(let j=0;j<5;j++)b(u,.03,0,d,y+.08+j*.18,y+.22+j*.18,BOIS,M.O.va(BO,.2));
  pas(M,.4,w,0,d,y);neige(M,.46,w-.12,.04,d-.14,y,.08);desc(M,.62,42.5,48.4,'#e2e0da');desc(M,9.35,42.5,48.4,'#e2e0da');
  // clôture à deux planches au bord de la route : places lues sur la photo, prolongée vers le nord le long du talus
  {const P=[[2944,-1632.6],[2943.5,-1636.3],[2944.9,-1639.9],[2945.6,-1643.5],[2946.4,-1647.1],[2947,-1650.7],[2947.4,-1654.3],[2947.6,-1657.9]],c='#6b4a36';P.forEach((p,i)=>{const g=K.hAt(...p),q=P[i+1],N=seg(p,q??[p[0],p[1]-1]);N.O.b(-.065,.13,-.065,.065,g-.4,g+1.05,BOIS,N.O.va(c,.15));if(!q)return;const e=K.hAt(...q);for(const[v,h]of[[.42,.15],[.84,.15]])N.O.b(0,N.L,.065,.1,g+v,g+v+h,BOIS,N.O.va(c,.15),e+v,e+v+h);choc(N,[[0,0],[N.L,0]],Math.min(g,e)-.3,Math.max(g,e)+1.05)})}
  // hangar 2283 : tôle à une pente sur poteaux de fer, aucun mur, gros bloc de béton au nord
  {const N=seg([2937.14,-1701.0],[2928.71,-1679.13]),h=k=>1441.45-(k+.2)*.3,L=N.L,G='#8a8c8a',V='#4d4a46';for(const[dy,o]of[[0,0],[-.03,1]]){const n=24;for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n,p=[N.V(a,h(.25)+dy,.25),N.V(b,h(.25)+dy,.25),N.V(b,h(-5.6)+dy,-5.6),N.V(a,h(-5.6)+dy,-5.6)];o?Q(...p.reverse(),METAL,lin('#6d6660')):K.quad(...p,9,sc(hx(G),.9+.2*rn()))}}
   fin(()=>{for(let s=.1;s<L;s+=.3)N.O.b(s,.05,.2,.25,h(.25)-.03,h(.25)+.035,METAL,G)});for(const k of[-.35,-2.7,-5.1])N.O.b(.1,L-.2,k-.05,k+.05,h(k)-.2,h(k)-.04,BOIS,V);for(let s=.35;s<L;s+=(L-.7)/5-.001){for(const k of[-.35,-5.1])tube([N.V(s,N.g(s,k)-.3,k),N.V(s,h(k)-.12,k)],.05,'#5b5a58');Q(N.V(s,h(-.35)-.24,-.35),N.V(s,h(-5.1)-.24,-5.1),N.V(s,h(-5.1)-.04,-5.1),N.V(s,h(-.35)-.04,-.35),METAL,lin(V));Q(N.V(s+.05,h(-5.1)-.24,-5.1),N.V(s+.05,h(-.35)-.24,-.35),N.V(s+.05,h(-.35)-.04,-.35),N.V(s+.05,h(-5.1)-.04,-5.1),METAL,lin(V))}
   {const g=N.g(.6,-.3);roche(K,N,-.5,1.3,-1.1,.5,g-.9,g+.75,PIERRE,lin('#a6a298'),.12,.05);choc(N,[[-.4,-.3],[1.2,-.3]],g-1,g+.75)}}},
 // --- entrée de l'avenue du Comté : mur bas à couronnement de ciment, garde-corps, rampe, haut mur de pierre ---
 zi_rampe(){graine(88);const A=fil(M1),B=fil(M2),bas=s=>K.hAt(...A.at(s,.75)),e1=M1.L,cy=s=>Math.max(bas(s)+.05,haut(s)+.06),TA=['#8d8475','#9c8f78','#7b756b','#a89a80','#86796a','#949086'],TB=['#6c6157','#7c6c5e','#857668','#5f5953','#86705f','#94836f'];
  // enrobé de la rampe
  const S=pasS(A,0,41.3,1.1),larg=s=>Math.min(3.05,.9+s*.7)+Math.max(0,s-37)*.35;for(let i=1;i<S.length;i++)for(let j=0;j<2;j++){const s=S[i-1],t=S[i],p=(v,f)=>A.V(v,haut(v)+.03,-.12-larg(v)*f);K.quad(p(s,j/2),p(t,j/2),p(t,(j+1)/2),p(s,(j+1)/2),11,sc(lin('#77736d'),.985+.03*rn()))}
  // mur bas
  const S1=pasS(A,0,e1,.8);bande(A,S1,[0,s=>bas(s)-.5],[0,cy],MOEL,'#857d70');bande(A,[...S1].reverse(),[-.3,s=>haut(s)-.6],[-.3,cy],CIMENT,'#8f8b82');fin(()=>assises(A,.1,e1,s=>bas(s)-.12,cy,.205,TA,.36));
  const ch=S1,cc='#bdb8ac',h1=s=>cy(s)+.15;bande(A,ch,[.13,cy],[.13,h1],CIMENT,cc);bande(A,ch,[.13,h1],[-.34,h1],11,cc,(...q)=>K.quad(...q));bande(A,[...ch].reverse(),[-.34,cy],[-.34,h1],CIMENT,cc);bande(A,[...ch].reverse(),[.13,cy],[0,cy],CIMENT,'#8d897f');
  for(const s of[0,e1])Q(...(s?[A.V(s,bas(s)-.5,0),A.V(s,bas(s)-.5,-.3),A.V(s,h1(s),-.3),A.V(s,h1(s),0)]:[A.V(s,bas(s)-.5,-.3),A.V(s,bas(s)-.5,0),A.V(s,h1(s),0),A.V(s,h1(s),-.3)]),CIMENT,lin(cc));
  // garde-corps de fer brun, panneaux pleins au soleil gravé
  {const FE='#4b332a',PL='#5e3a2b',T=pasS(A,.5,e1-.3,2.25),k=-.1;for(let i=0;i<T.length;i++){const s=T[i],y=h1(s);tube([A.V(s,y-.05,k),A.V(s,y+.98,k)],.024,FE,0,6)}tube(T.map(s=>A.V(s,h1(s)+1.0,k)),.034,PL,0,8);
   for(const[v,r]of[[.1,.012],[.88,.012]])tube(T.map(s=>A.V(s,h1(s)+v,k)),r,FE,0,4);
   for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],pl=i%3===1,c=(a+b)/2;if(pl){const w=.3,p=(s,y,q)=>A.V(s,h1(s)+y,q);for(const q of[k+.012,k-.012]){const v=[p(c-w,.12,q),p(c+w,.12,q),p(c+w,.87,q),p(c-w,.87,q)];Q(...(q>k?v:v.reverse()),METAL,lin(PL))}
     fin(()=>{for(let j=0;j<12;j++){const t=j/12*TAU,l=j%2?.13:.17,f=(r,g)=>p(c+Math.cos(t)*r-Math.sin(t)*g,.52+Math.sin(t)*r+Math.cos(t)*g,k+.016);Q(f(.055,-.012),f(l,-.004),f(l,.004),f(.055,.012),METAL,lin('#8d6a55'))}})}
    fin(()=>{const n=Math.round((b-a)/.135);for(let j=1;j<n;j++){const s=a+(b-a)*j/n;if(pl&&Math.abs(s-c)<.34)continue;const y=h1(s),e=.007,q=(x,z,v)=>A.V(s+x,y+v,k+z);Q(q(-e,e,.1),q(e,e,.1),q(e,e,.88),q(-e,e,.88),METAL,lin(FE));Q(q(e,-e,.1),q(-e,-e,.1),q(-e,-e,.88),q(e,-e,.88),METAL,lin(FE))}})}}
  // haut mur : pied sur la rampe, pierres foncées, herbe au sommet
  {const pied=s=>K.hAt(...B.at(s,.9)),S2=pasS(B,0,M2.L,.8),t2=s=>Math.max(pied(s)+.1,tete(s)+.02);bande(B,S2,[0,s=>pied(s)-.5],[0,t2],MOEL,'#6f655a');fin(()=>assises(B,.05,M2.L,s=>pied(s)-.12,s=>Math.max(pied(s)+.1,tete(s)),.215,TB,.36,.55));
   bande(B,S2,[.04,t2],[-.45,s=>t2(s)+.02],PIERRE,'#8a7f70');bande(B,S2,[-.45,s=>t2(s)+.02],[-1.7,s=>Math.max(t2(s)-.1,K.hAt(...B.at(s,-1.7))+.02)],11,'#6d7446',(...q)=>K.quad(...q));Q(B.V(0,pied(0)-.5,-1.2),B.V(0,pied(0)-.5,0),B.V(0,t2(0),0),B.V(0,t2(0),-1.2),PIERRE,lin('#7a6f62'));
   fin(()=>{for(let i=0;i<330;i++){const s=rn()*M2.L,k=-.15-rn()*.9,y=t2(s)-.02,q=lin(['#7c8a45','#93934f','#66783c','#a59a5e'][rn()*4|0]);for(let j=0;j<3;j++){const a=rn()*TAU,l=.16+.26*rn(),x=Math.cos(a),z=Math.sin(a),e=.012;Q(B.V(s+z*e,y,k-x*e),B.V(s-z*e,y,k+x*e),B.V(s+x*l*.4,y+l,k+z*l*.4),B.V(s+x*l*.4,y+l,k+z*l*.4),CREPI,sc(q,.7+.6*rn()))}}})
   for(let i=1;i<S2.length;i+=2){const a=S2[i-1],b=S2[Math.min(i+1,S2.length-1)];choc({at:B.at},[[a,-.1],[b,-.1]],pied(a)-.6,t2(a)+.1)}}
  for(let i=1;i<S1.length;i+=2){const a=S1[i-1],b=S1[Math.min(i+1,S1.length-1)];choc({at:A.at},[[a,-.1],[b,-.1]],bas(a)-.6,h1(a)+1.02)}},
 // --- panneaux au bord du pré, avant le vieux village (place à 2 m près) ---
 zi_parc(){const c=[3075.8,-1326.6],d=[.94,-.34],N=seg([c[0]-d[0]*.4,c[1]-d[1]*.4],[c[0]+d[0]*.4,c[1]+d[1]*.4]),g=N.g(.4),e=(u,w,a,b,n)=>{N.O.b(u,w,-.02,.01,a,b,METAL,'#8b8d8c');X.ensV(N.V(u,a,.016),N.V(u+w,a,.016),N.V(u+w,b,.016),N.V(u,b,.016),[n])};for(const u of[.12,.68])tube([N.V(u,g-.3,-.05),N.V(u,g+1.62,-.05)],.022,'#8b8d8c',0,6);e(.03,.74,g+1.28,g+1.61,'zi_parc');e(.13,.54,g+.92,g+1.26,'zi_bien')}
}};
