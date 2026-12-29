// Remontées : files d'attente, embarquement, montée (sièges et perches), débarquement, et liaisons pistes / remontées
// Chaque personne garde sa tenue : elle descend, rejoint la file, avance, monte et repart sur une vraie piste.
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>((a+Math.PI)%TAU+TAU)%TAU-Math.PI,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)},RD=Math.random;
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export function makeRemontees({O,F,NE,surf,arbre,murs,dh,trace,mobile,surRoute}){
 const LI=O.lifts.filter(L=>L.len>60&&L.k!=='magic_carpet'&&L.cab&&L.cab.length),MD=mobile?10:22,MA=mobile?44:150,LOIN=300;
 // tenue tirée au sort : 0 débutant, 1 et 2 skieurs, 3 snowboard
 const gens=r=>{const sf=(r??RD())<.16,l=sf?F.LK.surf:F.LK.ski;return{k:sf?3:1+(RD()*2|0),lk:l[Math.floor(RD()*l.length)],ta:.93+RD()*.13,h:RD()}};
 for(const L of LI){const c=L.cab[0];L.ch=c.off>2;L.nb=L.ch?Math.max(2,Math.round(c.sx*2.1/.52)):1;L.dB=L.ch?7.2:6;L.dA=L.len-(L.ch?7.2:7.5);L.b=L.ch?0:2.7;L.q=[];L.pr=[];L.bas=L.l[0];L.haut=L.l.at(-1);L.on=0;for(const c of L.cab){c.oc=null;c.dp=null}}
 const pt=(L,d,lat)=>{const p=O.ligne(L.cab[0],d);return[p[0]+L.cab[0].nx*lat,p[2]+L.cab[0].nz*lat]};
 /* ---------- la file : un vrai couloir qui se range du côté dégagé puis passe devant le portillon ---------- */
 const couloir=L=>{const[x0,z0]=L.bas,q=L.l[1],n_=Math.hypot(q[0]-x0,q[1]-z0)||1,dx=(q[0]-x0)/n_,dz=(q[1]-z0)/n_,M=murs();let bn=-1,Q;
  for(const an of[0,.7,-.7,1.4,-1.4])for(const la of[3.2,-3.2,0]){const cx=dx*Math.cos(an)-dz*Math.sin(an),cz=dz*Math.cos(an)+dx*Math.sin(an);let n=0;for(let i=0;i<13;i++){const e=(i+1)*1.25+7,X=x0-cx*e+cz*la,Z=z0-cz*e-cx*la,q=M.libre(X,Z,surf,.7);if(q[0]!==X||q[1]!==Z||arbre&&arbre(X,Z,1.2)||[...O.pylons,...(O.canons||[])].some(p=>Math.hypot(p[0]-X,p[1]-Z)<1.6)||surRoute(X,Z))break;n++}if(n>bn+1){bn=n;Q={la,cx,cz,n}}}
  const o=L.cab[0].off,o2=o+(L.ch?Math.min(1.75,L.nb*.26+1.05):.95),P=[];const e=7+Math.max(4,Q.n)*1.25+3;
  P.push([x0-Q.cx*e+Q.cz*Q.la,z0-Q.cz*e-Q.cx*Q.la],[x0-Q.cx*7.6+Q.cz*Q.la,z0-Q.cz*7.6-Q.cx*Q.la],pt(L,-3.4,o2),pt(L,L.dB-1.2,o2));
  // arrondi, puis abscisse
  let R=P;for(let k=0;k<3;k++){const N=[R[0]];for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i];if(i>1)N.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25]);if(i<R.length-1)N.push([a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}N.push(R.at(-1));R=N}
  const s=[0];for(let i=1;i<R.length;i++)s.push(s[i-1]+Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]));
  L.fi={R,s,L:s.at(-1),max:Math.min(MD,Math.max(4,Math.floor(Q.n*(L.ch?1.7:.85))))}};
 const sur=(f,u)=>{let k=1;while(k<f.R.length-1&&f.s[k]<u)k++;const a=f.R[k-1],b=f.R[k],l=f.s[k]-f.s[k-1]||1,t=(u-f.s[k-1])/l,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l;return[a[0]+dx*l*t,a[1]+dz*l*t,dx,dz]};
 const place=(L,i)=>L.ch?[L.fi.L-.5-Math.floor(i/2)*1.75,(i&1?-.46:.46)]:[L.fi.L-.4-i*1.85,0];
 const queue=L=>{const[u,l]=place(L,L.q.length),p=sur(L.fi,Math.max(0,u));return[p[0]+p[3]*l,p[1]-p[2]*l]};
 // une personne qui arrive prend la dernière place ; faux si la file est pleine
 const rejoint=(L,g,x,z,ya)=>{if(O.damOn||!L.on||L.q.length>=L.fi.max)return false;L.q.push({...g,x,z,ya,v:.8,u:null,t:RD()*9,ph:0});return true};
 // vers la cible à petits pas glissés
 const avance=(g,tx,tz,yv,dt,vm)=>{const dx=tx-g.x,dz=tz-g.z,d=Math.hypot(dx,dz),vt=d<.06?0:Math.min(vm,d*1.6);g.v+=cl(vt-g.v,-dt*4,dt*1.8);if(d>.01){const s=Math.min(d,g.v*dt);g.x+=dx/d*s;g.z+=dz/d*s}const y=d>.5&&g.v>.35?Math.atan2(dx,dz):yv;g.ya+=wrap(y-g.ya)*Math.min(1,dt*(g.v>.3?5:2.2));if(g.v>.12)g.ph+=dt*(.35+g.v*.42)};
 const pose=(g,x,y,z,pi=0,ro=0)=>{const m=g.v>.16;F.met(x,y,z,g.ya,pi,ro,g.ta,g.k===3?'surfd':m?'pousse':'skid',g.k===3?g.t*.12+g.h:m?g.ph:g.t*.12+g.h,g.lk)};
 /* ---------- montée : une pose par personne, du sol au siège puis du siège au sol ---------- */
 let na=0;const assis=(L,c,p,dt,J)=>{const X=Math.cos(c.ya),Z=-Math.sin(c.ya);for(let j=0;j<c.oc.length;j++){const g=c.oc[j];if(!g||na>=MA)continue;na++;g.t+=dt;
   if(L.ch){const l=(j-(L.nb-1)/2)*.52,x=c.x+X*l,z=c.z+Z*l;g.m=Math.min(1,(g.m??1)+dt*1.5);const y=c.y-2.61;if(g.m>=1){F.met(x,y,z,c.ya,0,0,.98,'siege',g.t*.11+g.h*7,g.lk);continue}const s=surf(x,z);F.met(x,s+(y-.52-s)*sm(g.m),z,c.ya,0,0,.98,'assoit',sm(g.m),g.lk)}
   else{const q=O.ligne(c,c.d-L.b),x=q[0]+c.nx*c.off,z=q[2]+c.nz*c.off,y=surf(x,z),e=1.2,pi=-Math.atan((surf(x+Math.sin(c.a)*e,z+Math.cos(c.a)*e)-surf(x-Math.sin(c.a)*e,z-Math.cos(c.a)*e))/(2*e));
    if(NE&&J.cr&&g.tx!=null&&Math.hypot(x-J.x,z-J.z)<NE.size*.46&&Math.hypot(x-g.tx,z-g.tz)<1.5)for(const k of g.k===3?[0]:[-.11,.11])NE.creuse(g.tx+c.nx*k,g.tz+c.nz*k,x+c.nx*k,z+c.nz*k,g.k===3?.10:.045,.012,.004,.004,.2);g.tx=x;g.tz=z;g.ya=c.ya;
    F.met(x,y,z,c.ya,pi,0,g.ta,g.k===3?'surfd':'tire',g.t*.13+g.h,g.lk)}}};
 let tP=null;
 /* ---------- marche d'ensemble ; quitte(L,g,x,z,ya) remet la personne sur les pistes ---------- */
 const maj=(t,J,quitte,amene)=>{const dt=tP==null?0:cl(t-tP,0,.1);tP=t;F.debut(1);na=0;
  for(const L of LI){const d=Math.hypot(L.bas[0]-J.x,L.bas[1]-J.z),dh_=Math.hypot(L.haut[0]-J.x,L.haut[1]-J.z);if(!L.on&&d<LOIN){if(!L.fi)couloir(L);L.on=1;L.q=[];L.pr=[];const n=O.damOn?0:Math.min(L.fi.max-2,(L.ch?5:2)+Math.floor(RD()*(L.ch?9:5)));for(let i=0;i<n;i++){const[u,l]=place(L,i),p=sur(L.fi,u);L.q.push({...gens(),x:p[0]+p[3]*l,z:p[1]-p[2]*l,ya:Math.atan2(p[2],p[3]),v:0,u,t:RD()*9,ph:0})}}else if(L.on&&d>LOIN+60){L.on=0;L.q=[];L.pr=[]}
   // passage des sièges et des perches
   let best=1e9;for(const c of L.cab){const a=c.dp,n=c.d;c.dp=n;if(a==null||n<a-3||Math.abs(n-a)>8){if(a==null||Math.abs(n-a)>8&&!(n<a-3&&a>L.len-9)){c.oc=!O.damOn&&n>L.dB+L.b&&n<L.dA?Array.from({length:L.nb},(_,j)=>RD()<(L.ch?.60:.72)?{...gens(),t:RD()*9,m:1}:null):null}else c.oc=null}
     const B=L.dB+L.b;let r=(B-n+L.len)%L.len;if(r<best)best=r;if(a==null)continue;
     if(a<B&&n>=B&&n-a<8){if(L.on){const oc=Array(L.nb).fill(null);let k=0;L.pr=L.pr.filter(g=>{const p=pt(L,L.dB,c.off+(L.ch?(g.j-(L.nb-1)/2)*.52:0));if(Math.hypot(g.x-p[0],g.z-p[1])>.75)return true;oc[g.j]={k:g.k,lk:g.lk,ta:g.ta,h:g.h,t:g.t,m:0};k++;return false});c.oc=k?oc:null}else c.oc=O.damOn?null:Array.from({length:L.nb},()=>RD()<(L.ch?.60:.72)?{...gens(),t:RD()*9,m:1}:null)}
     if(a<L.dA&&n>=L.dA&&c.oc){if(dh_<430)c.oc.forEach((g,j)=>{if(!g)return;const q=O.ligne(c,L.dA-L.b),l=c.off+(L.ch?(j-(L.nb-1)/2)*.52:0);quitte(L,g,q[0]+c.nx*l,q[2]+c.nz*l,c.a,j)});c.oc=null}
     if(c.oc&&Math.hypot(c.x-J.x,c.z-J.z)<(mobile?300:460))assis(L,c,0,dt,J)}
   if(!L.on)continue;const v=L.cab[0].v,tt=best/v,cad=L.len/L.cab.length/v;
   // portillon : le groupe suivant s'avance quand le siège précédent est passé
   if(tt>(L.tt??0)+1)L.go=RD()<.25+L.q.length/(L.ch?5:6);L.tt=tt;
   // la file se nourrit des pistes qui descendent vraiment ici
   L.am=(L.am||0)-dt;if(L.am<0){L.am=1.2+RD()*2;if(L.q.length<(L.ch?9:6))amene(L)}
   if(L.go&&!L.pr.length&&L.q.length&&tt<cad-(L.ch?1.1:.9)&&tt>(L.ch?3.2:2.4)){const m=Math.min(L.nb,L.ch?Math.max(1,Math.ceil(L.q.length*.3)):1),g=L.q.filter((q,i)=>i<m&&q.u!=null&&q.u>L.fi.L-4.6);if(g.length){const d0=Math.floor((L.nb-g.length)/2);g.forEach((q,i)=>{q.j=d0+i;L.pr.push(q)});L.q=L.q.filter(q=>!g.includes(q))}}
   const a0=L.cab[0].a;for(const g of L.pr){g.t+=dt;const p=pt(L,L.dB,L.cab[0].off+(L.ch?(g.j-(L.nb-1)/2)*.52:0));avance(g,p[0],p[1],a0,dt,1.5);if(Math.hypot(g.x-J.x,g.z-J.z)>.9)pose(g,g.x,surf(g.x,g.z)+.01,g.z)}
   L.q.forEach((g,i)=>{g.t+=dt;const[u,l]=place(L,i);if(g.u==null){const e=Math.max(0,u),p=sur(L.fi,e),X=p[0]+p[3]*l,Z=p[1]-p[2]*l;avance(g,X,Z,Math.atan2(p[2],p[3]),dt,2.2);if(Math.hypot(X-g.x,Z-g.z)<.4)g.u=e}
     else{const du=u-g.u,w=du>.05?Math.min(1.15,du*1.3+.12):0;g.w=(g.w||0)+cl(w-(g.w||0),-dt*3,dt*1.2);if(du<.02)g.w=0;const st=Math.min(Math.max(du,0),g.w*dt);g.u+=st;g.l=(g.l??l)+cl(l-(g.l??l),-dt*.6,dt*.6);const p=sur(L.fi,g.u),jx=(h2(g.h*91,3)-.5)*.22;g.x=p[0]+p[3]*(g.l+jx);g.z=p[1]-p[2]*(g.l+jx);g.v=g.w;if(g.w>.12)g.ph+=dt*(.35+g.w*.42);const y=Math.atan2(p[2],p[3])+(g.w>.12?0:.42*Math.sin(g.t*.23+g.h*40)*(g.h>.45?1:.25));g.ya+=wrap(y-g.ya)*Math.min(1,dt*2.6)}
     if(Math.hypot(g.x-J.x,g.z-J.z)>.9)pose(g,g.x,surf(g.x,g.z)+.01,g.z)})}};
 /* ---------- liaisons : où mène le bas d'une piste, où repart-on en haut d'une remontée ---------- */
 const TR=dh.filter(r=>r.len>=220);let CS=null;const proche=(C,x,z)=>{let b=1e9,s=0;for(let u=0;u<C.L;u+=6){const p=C.at(u),d=Math.hypot(p.x-x,p.z-z);if(d<b){b=d;s=u}}return[b,s]},cs=()=>CS??=TR.map(trace);
 const apres=C=>{if(C.ap!==undefined)return C.ap;const p=C.at(C.L-3),y=surf(p.x,p.z),A=[];for(const L of LI){const d=Math.hypot(L.bas[0]-p.x,L.bas[1]-p.z);if(d<170&&surf(...L.bas)<y+5)A.push([d,{L}])}if(!A.length)for(const D of cs()){if(D===C)continue;const[d,s]=proche(D,p.x,p.z);if(d<75&&D.L-s>110){const q=D.at(s+12);if(surf(q.x,q.z)<y+3)A.push([d+60,{C:D,s:s+10}])}}A.sort((a,b)=>a[0]-b[0]);return C.ap=A.length?A.slice(0,3).map(a=>a[1]):null};
 const depuis=L=>{if(L.dep)return L.dep;const A=[],y=surf(...L.haut);for(const C of cs()){const[d,s]=proche(C,...L.haut);if(d<190&&C.L-s>150){const q=C.at(s+16);if(surf(q.x,q.z)<y+4)A.push([d,{C,s:s+14}])}}A.sort((a,b)=>a[0]-b[0]);const m=A.length?A[0][0]:0;return L.dep=A.filter(a=>a[0]<m+90).slice(0,5).map(a=>a[1])};
 const vide=()=>{F.vide(1)};
 /** pistes fermées : plus personne dans les files ni sur les câbles */
 const ferme=()=>{for(const L of LI){L.on=0;L.q=[];L.pr=[];for(const c of L.cab){c.oc=null;c.dp=null}}F.vide(1)};
 return{LI,maj,rejoint,queue,apres,depuis,vide,ferme,gens}}
