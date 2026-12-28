import*as T from'three';
// Gestes du personnage : marche, course, saut, chute, relevé, montée en selle, et fondu d'un geste à l'autre.
// Repère du personnage : x à sa gauche, y en haut, z devant ; côté 0 = +x, côté 1 = -x. Une pose est lue par personnage.js
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,sm=v=>{const t=cl(v,0,1);return t*t*(3-2*t)},v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),E=[1,-1];
export const foulee=v=>.76+.36*v; // longueur de deux pas, en mètres
const plein=o=>({f:o.f,p:o.p,c:o.c,h:o.h,kn:o.kn||[v3(.12,0,1),v3(-.12,0,1)],el:o.el||[v3(.8,-.3,-.6),v3(-.8,-.3,-.6)],mg:o.mg||[v3(-.30,.15,1),v3(.30,.15,1)],fr:[0,1].map(i=>o.fr?.[i]||[0,0,0]),po:[0,1].map(i=>o.po?.[i]||[.6,0,0]),pr:o.pr??(o.mg?1:.35),dg:o.dg??.42,nod:o.nod||0,til:o.til||0,reg:o.reg||0,tw:o.tw||0,tp:o.tp||0,ba:o.ba||0});
const mel=(a,b,t)=>{if(t<=0)return a;if(t>=1)return b;const V=(p,q)=>p.clone().lerp(q,t),r={p:V(a.p,b.p),c:V(a.c,b.c)};for(const k of['f','h','kn','el','mg'])r[k]=[0,1].map(i=>V(a[k][i],b[k][i]));for(const k of['fr','po'])r[k]=[0,1].map(i=>a[k][i].map((v,j)=>mix(v,b[k][i][j],t)));for(const k of['pr','dg','nod','til','reg','tw','tp','ba'])r[k]=mix(a[k],b[k],t);return r};
const suite=(u,K)=>{let i=1;while(i<K.length-1&&u>K[i][0])i++;const[a,A]=K[i-1],[b,B]=K[i];return mel(A,B,sm((u-a)/(b-a)))};
// postures de passage
const DOS=plein({p:v3(0,.17,0),c:v3(.02,.20,-.50),f:[v3(.17,.05,.70),v3(-.20,.10,.52)],h:[v3(.55,.10,-.30),v3(-.52,.12,-.10)],kn:[v3(.3,1,.2),v3(-.3,1,.2)],el:[v3(.4,-.2,-1),v3(-.4,-.2,-1)],fr:[[-.75,.3,0],[-.5,-.3,0]],nod:-1.05,til:.12,po:[[1.35,0,.9],[1.35,0,-.9]]}),
 ASSIS=plein({p:v3(0,.17,-.02),c:v3(0,.64,-.17),f:[v3(.16,.03,.62),v3(-.16,.03,.50)],h:[v3(.34,.07,-.34),v3(-.34,.07,-.34)],kn:[v3(.2,1,.2),v3(-.2,1,.2)],el:[v3(.6,.2,-1),v3(-.6,.2,-1)],fr:[[-.35,.15,0],[-.30,-.15,0]],nod:.05,po:[[1.2,0,.4],[1.2,0,-.4]]}),
 VENTRE=plein({p:v3(0,.16,-.05),c:v3(.02,.19,.45),f:[v3(.16,.10,-.86),v3(-.18,.10,-.80)],h:[v3(.36,.07,.86),v3(-.40,.07,.70)],kn:[v3(.2,-1,.1),v3(-.2,-1,.1)],el:[v3(1,.1,-.2),v3(-1,.1,-.2)],fr:[[1.35,.15,0],[1.35,-.15,0]],nod:.55,til:.2,dg:.15,po:[[1.45,0,.7],[1.45,0,-.7]]}),
 PATTES=plein({p:v3(0,.50,-.22),c:v3(0,.56,.28),f:[v3(.12,.09,-.60),v3(-.12,.09,-.60)],h:[v3(.21,.06,.40),v3(-.21,.06,.40)],kn:[v3(.1,-.8,1),v3(-.1,-.8,1)],el:[v3(.5,.1,-1),v3(-.5,.1,-1)],fr:[[1.25,0,0],[1.25,0,0]],nod:.10,dg:.1,po:[[1.45,0,.3],[1.45,0,-.3]]}),
 GENOU=plein({p:v3(0,.50,-.10),c:v3(0,.94,.12),f:[v3(.12,0,.24),v3(-.13,.08,-.44)],h:[v3(.13,.56,.30),v3(-.25,.52,.12)],kn:[v3(.1,.3,1),v3(-.1,-.7,1)],el:[v3(.7,0,-1),v3(-.7,0,-1)],fr:[[0,.05,0],[1.0,0,0]],nod:.15,po:[[1.2,0,.2],[1.2,0,-.2]]});
// le bassin est aussi haut que le permet la jambe d'appui, tendue : pendule inversé
const haut=(f,fr)=>{let m=9;for(const i of[0,1]){const t=fr[i][0],y=f[i].y+.075*Math.cos(t)+.02*Math.sin(t),z=f[i].z+.075*Math.sin(t)-.02*Math.cos(t);m=Math.min(m,y+Math.sqrt(Math.max(.4,.858*.858-z*z)))}const h=m+.03,c=.948,k=.02;return Math.min(h,c)-Math.max(0,k-Math.abs(h-c))**2/(4*k)};
export function gestes(C){let der=null,dep=null,cle='',tb=1;const M={w:0,ja:0,im:0,fy:[0,0],rg:0};
 // k nomme le geste : quand il change, on fond depuis la dernière pose affichée
 const poser=(o,dt,k,T_=.30)=>{let p=plein(o);if(k!==cle){if(der&&cle){dep=der;tb=0}cle=k}if(tb<1){tb=Math.min(1,tb+dt/T_);p=mel(dep,p,sm(tb))}der=p;C.pose(p);return p};
 const neuf=()=>{der=dep=null;cle='';tb=1;Object.assign(M,{w:0,ja:0,im:0,fy:[0,0],rg:0})};
 const debout=t=>{const s=Math.sin(t*.42)*.020,b=Math.sin(t*1.7)*.004;return plein({p:v3(s,.966,-.005),c:v3(s*.4,1.463+b,-.004),f:[v3(.112,0,.05),v3(-.108,0,-.03)],h:[v3(.226+s*.4,.852+b,.060),v3(-.224+s*.4,.850+b,.045)],el:[v3(.30,-.1,-1),v3(-.30,-.1,-1)],kn:[v3(.25,0,1),v3(-.25,0,1)],fr:[[0,.20,0],[0,-.20,0]],reg:.40*Math.sin(t*.31)*Math.sin(t*.17+1),nod:.03*Math.sin(t*.23),ba:-s*1.4})};
 /* v vitesse, ph phase (2 PI = deux pas), lx,lz direction du déplacement, pe pente, air/vy saut, vir virage, h(x,z) hauteur du sol sous un pied */
 const marche=({v,ph,lx=0,lz=1,pe=0,air=0,vy=0,t=0,vir=0,h},dt)=>{const r=sm((v-2.4)/1.7),d=mix(.60,.36,sm((v-1.1)/3)),a=Math.min(.42,foulee(v)*d/2),f=[],fr=[],A=Math.min(1,v/1.3),ph0=((ph/TAU)%1+1)%1;
  for(const i of[0,1]){const q=(ph0+i*.5)%1;let z,y,th;if(q<d){const s=q/d;z=mix(a,-a,s);if(s<.18){th=-.32*(1-s/.18);z+=.07*(Math.cos(th)-1);y=-.07*Math.sin(th)}else{th=.80*Math.max(0,(s-.55)/.45)**1.6;z+=.10*(1-Math.cos(th));y=.10*Math.sin(th)}}else{const u=(q-d)/(1-d),y0=.10*Math.sin(.80),z0=-a+.10*(1-Math.cos(.80));z=mix(z0,a,cl(u-Math.sin(TAU*u)/TAU*.55,0,1));y=mix(y0,0,sm(u))+mix(.055,.30,r)*Math.sin(Math.PI*u**mix(.9,.75,r));th=mix(.80,-.32,sm(u*1.1))+r*.75*Math.sin(Math.PI*u)}
   th*=A;const x=mix(.085,.055,r)*E[i];f.push(v3(x+z*lx,y*A,z*lz));fr.push([th*lz,mix(.10,.03,r)*E[i],-th*lx])}
  const mi=TAU*(ph0-d/2),bob=Math.cos(2*mi),k0=Math.cos(TAU*ph0),px=Math.cos(mi)*.020*(1-r),py=mix(haut(f,fr),.900-.034*bob,r)-Math.abs(pe)*.05,le=.025+.085*r+Math.max(0,pe)*.18,p=v3(px,py,-.015),c=v3(px*.4-vir*.05*r,py+.497-le*.05,-.015+le*(lz<0?-.4:1)),hh=[];
  for(const i of[0,1]){const s=-Math.cos(TAU*(ph0+i*.5))*lz,al=mix(.40,.80,r)*s-.10*r,be=mix(.28,1.45,r)+mix(.16,.30,r)*s,sy=py+.435,sz=p.z+le*.88;hh.push(v3(E[i]*mix(.238,.215,r)+px*.5-E[i]*r*.07*Math.max(0,s),sy-.285*Math.cos(al)-.29*Math.cos(al+be),sz+.285*Math.sin(al)+.29*Math.sin(al+be)))}
  M.rg+=(cl(-vir*.5,-.5,.5)-M.rg)*Math.min(1,dt*6);
  let P=plein({p,c,f,fr,h:hh,el:[v3(.22,-.15,-1),v3(-.22,-.15,-1)],tp:-.13*k0*lz,tw:mix(.09,.20,r)*k0*lz,ba:Math.cos(mi)*.05,nod:pe*-.25-.04*r,reg:M.rg,dg:mix(.42,.95,r)});
  M.w+=(sm(v/.7)-M.w)*Math.min(1,dt*10);P=mel(debout(t),P,M.w);
  // chaque pied se pose à la hauteur du sol sous lui : marches, bordures, talus
  if(h){for(const i of[0,1]){const q=cl(h(P.f[i].x,P.f[i].z),-.30,.42);M.fy[i]+=(q-M.fy[i])*Math.min(1,dt*16)}const b=Math.min(0,...M.fy);if(!air){for(const i of[0,1])P.f[i].y+=M.fy[i];P.p.y+=b*.85;P.c.y+=b*.85;for(const q of P.h)q.y+=b*.85}}else for(const q of P.f)q.y+=pe*q.z;
  M.ja+=((air?1:0)-M.ja)*Math.min(1,dt*(air?13:11));if(M.ja>.01){const k=sm(cl(vy/3.4,-1,1)*.5+.5),R=plein({p:v3(0,.96,0),c:v3(0,1.45,.07+.05*k),f:[v3(.10,mix(.03,.30,k),mix(.10,.24,k)),v3(-.10,mix(.05,.12,k),mix(-.06,-.30,k))],fr:[[mix(.15,.25,k),0,0],[mix(.25,.95,k),0,0]],h:[v3(.44,mix(1.12,1.22,k),mix(.05,-.10,k)),v3(-.44,mix(1.10,1.28,k),mix(.05,.28,k))],el:[v3(.6,-.5,-.8),v3(-.6,-.5,-.8)],dg:.3,nod:.10});P=mel(P,R,M.ja)}
  M.im*=Math.exp(-dt*5.5);if(M.im>.01){const q=sm(M.im);P.p.y-=.19*q;P.p.z-=.07*q;P.c.y-=.23*q;P.c.z+=.13*q;for(const s of P.h)s.y-=.12*q}return P};
 const impact=v=>{M.im=Math.max(M.im,cl(v,0,1))};
 // chute : u de 0 (choc) à 1 (debout) ; av=1 projeté vers l'avant, sinon sur le dos
 const chute=(u,av,fin)=>{fin=plein(fin);return suite(u,av?[[0,mel(fin,VENTRE,.45)],[.14,VENTRE],[.46,VENTRE],[.64,PATTES],[.80,GENOU],[1,fin]]:[[0,mel(fin,DOS,.45)],[.14,DOS],[.46,DOS],[.64,ASSIS],[.82,GENOU],[1,fin]])};
 // en selle : debout à gauche de la moto, mains au guidon, une jambe passe par-dessus la selle
 const monter=(u,s)=>{s=plein(s);const X=.60,a=plein({p:v3(X,.94,-.18),c:v3(X-.07,1.42,-.08),f:[v3(X+.10,0,-.20),v3(X-.08,0,-.10)],h:s.h.map(h=>h.clone()),mg:s.mg,el:s.el,dg:.8,nod:.15,reg:-.25}),b=plein({p:v3(.30,1.02,-.24),c:v3(.17,1.46,.0),f:[v3(.36,0,-.20),v3(-.02,1.02,-.55)],h:s.h.map(h=>h.clone()),mg:s.mg,el:s.el,kn:[v3(.3,0,1),v3(-.5,.6,.6)],fr:[[0,.2,0],[.7,-.5,0]],dg:.9,nod:.2}),c=plein({p:v3(.02,s.p.y+.03,s.p.z),c:s.c.clone().add(v3(0,.05,-.02)),f:[v3(.34,.02,-.12),v3(-.34,.05,-.16)],h:s.h.map(h=>h.clone()),mg:s.mg,el:s.el,kn:[v3(.5,.2,1),v3(-.5,.2,1)],fr:[[0,.25,0],[0,-.25,0]],dg:1});return suite(u,[[0,a],[.18,a],[.48,b],[.74,c],[1,s]])};
 return{poser,neuf,marche,impact,chute,monter,debout,plein,mel}}
