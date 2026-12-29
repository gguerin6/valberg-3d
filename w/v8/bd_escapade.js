// L'Escapade, hôtel-restaurant du boulevard du Colonel Marcel Pourchier, Beuil (1402) : façade et terrasse,
// d'après les photos de rue (IGN 2026 ; regard seulement) et le laser. Appelé par placebeuil.js (mb=escapade dans le relevé).
// u depuis la gauche vu de dehors, y altitude, k avancée vers la rue. Côté 0 : rue ; 1 : pignon ouest ; 3 : pignon est.
import{outil}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,GL=8,NO='#211e1d',TAU='#8b7468',haut=(K,M,e=.2)=>u=>K.yR(...M.at(u,-.06))-e;
export const RH={hho:[0,0,330,72],hre:[340,0,420,72],hes:[770,0,254,72],hv1:[0,78,64,101],hv2:[70,78,64,101],hto:[140,78,62,101],hlo:[210,78,100,100],hva:[320,78,90,60]};
export const dessineH=(g,Y)=>{const F='#2b2325',B='#e4e0d8',bo=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,Y+y,w,h)},t=(s,x,y,f,k,w)=>{g.font=f;g.fillStyle=k;g.fillText(s,x,Y+y,w)},ligne=(p,l,k)=>{g.strokeStyle=k;g.lineWidth=l;g.lineCap='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,Y+y):g.moveTo(x,Y+y));g.stroke()},ov=(x,y,a,b,k)=>{g.fillStyle=k;g.beginPath();g.ellipse(x,Y+y,a,b,0,0,7);g.fill()};
 g.save();g.textAlign='center';g.textBaseline='middle';
 for(const n of['hho','hre','hes'])bo(...RH[n],F);
 t('HOTEL',116,38,'700 60px Georgia,serif',B,212);t('RESTAURANT',550,38,'700 60px Georgia,serif',B,396);t("L'ESCAPADE",897,38,'700 48px Georgia,serif',B,238);
 // lit, puis cuillère et fourchette croisées
 ligne([[232,22],[232,54]],5,B);ligne([[274,34],[274,54]],5,B);bo(232,40,42,8,B);bo(237,32,12,7,B);bo(251,32,22,7,B);
 ligne([[288,56],[314,24]],5,B);ov(315,21,6,8,B);ligne([[314,56],[293,28]],5,B);for(const d of[-6,0,6])ligne([[293+d*.8,30-d*.5],[287+d*.8,18-d*.5]],2.5,B);
 // enseigne verticale : le nom, coupé en deux moitiés superposées
 for(const[i,n]of['hv1','hv2'].entries()){const[x,y,w,h]=RH[n];g.save();g.beginPath();g.rect(x,Y+y,w,h);g.clip();bo(x,y,w,h,F);g.strokeStyle='#6d5a50';g.lineWidth=3;g.strokeRect(x+3,Y+y+3-i*h,w-6,2*h-6);g.translate(x+w/2,Y+y+h-i*h);g.rotate(Math.PI/2);g.font='700 34px Georgia,serif';g.fillStyle=B;g.fillText("L'ESCAPADE",0,1,186);g.restore()}
 // petite enseigne basse : toque
 {const[x,y,w,h]=RH.hto;bo(x,y,w,h,'#3a2a26');g.strokeStyle='#7a6257';g.lineWidth=2;g.strokeRect(x+3,Y+y+3,w-6,h-6);for(const[a,b,r]of[[20,30,10],[31,24,12],[42,30,10]])ov(x+a,y+b,r,r,B);bo(x+20,y+32,22,18,B);bo(x+20,y+45,22,2,'#3a2a26');ligne([[x+16,y+74],[x+26,y+64],[x+36,y+76],[x+46,y+66]],3,B);bo(x+16,y+84,30,3,B)}
 // logo des bacs : poisson, toit et nom
 {const[x,y,w,h]=RH.hlo;bo(x,y,w,h,'#262627');bo(x+8,y+8,84,84,'#3b3a3c');ov(x+48,y+24,20,8,B);ligne([[x+66,y+24],[x+76,y+16]],4,B);ligne([[x+66,y+24],[x+76,y+32]],4,B);ligne([[x+18,y+54],[x+50,y+40],[x+82,y+54]],3,B);t('ESCAPADE',x+50,y+68,'700 15px Georgia,serif',B,72);bo(x+20,y+80,60,2,B)}
 {const[x,y,w,h]=RH.hva,N='#1d1d1f';bo(x,y,w,h,'#efeee9');bo(x+22,y+22,44,17,N);bo(x+60,y+15,16,11,N);for(const a of[24,31,54,61])bo(x+a,y+36,4,14,N);ligne([[x+22,y+24],[x+17,y+38]],2,N);ligne([[x+64,y+15],[x+61,y+10]],2,N);ligne([[x+72,y+15],[x+75,y+10]],2,N)}
 g.restore()};
export const escapade=(K,X,m)=>{const{tube,neige,pas,fin}=X;
 // volume de révolution : profil [rayon, hauteur] du bas vers le haut
 const tour=(M,u,k,y,p,l,c,n=12)=>{const kc=typeof c==='string'?lin(c):c;for(let i=1;i<p.length;i++)for(let j=0;j<n;j++){const A=j/n*6.2832,B=(j+1)/n*6.2832,P=([r,h],a)=>M.V(u+Math.cos(a)*r,y+h,k+Math.sin(a)*r);Q(P(p[i-1],B),P(p[i-1],A),P(p[i],A),P(p[i],B),l,kc)}};
 // ellipsoïde lissé, col(a,b,c) : couleur selon la position sur la sphère ; inc : inclinaison dans le plan u,y
 const ell=(M,u,k,y,ru,rk,ry,col,inc=0,nu=14,nv=8)=>{const c=Math.cos(inc),s=Math.sin(inc),S=(i,j)=>{const a=i/nu*6.2832,b=(j/nv-.5)*3.1416;return[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)]},
   P=q=>M.V(u+q[0]*ru*c-q[1]*ry*s,y+q[0]*ru*s+q[1]*ry*c,k+q[2]*rk),N=q=>{const a=q[0]/ru,b=q[1]/ry,d=q[2]/rk,l=Math.hypot(a,b,d),x=(a*c-b*s)/l,h=(a*s+b*c)/l,z=d/l;return[M.D[0]*x+M.o[0]*z,h,M.D[1]*x+M.o[1]*z]};
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const q=[S(i+1,j),S(i,j),S(i,j+1),S(i+1,j+1)],e=S(i+.5,j+.5);Q(...q.map(P),CREPI,typeof col==='function'?col(e):col,null,null,null,q.map(N))}};
 return{escapade(){graine(1402);const M=m(0),L=M.L,O=outils(K,M),{b}=O,EN='#d9c8aa',SO='#3a302b',DO='#2d2725',W='#b97a42',WF='#8a5a34',G='#6b4b3c',N1=1454.85,N2=1457.9,YB=1460.3,g=(u,k)=>K.hAt(...M.at(u,k));
  // --- murs : enduit beige, étage de bois ---
  const PF=[2.2,7.4,12.0],lp=u=>u===12.0?1.3:1.45,FE=[2.35,7.1,11.3],ho=[];
  for(const u of PF){ho.push({u,w:lp(u),y:N1,h:2.05,d:.165,c:SO},{u,w:lp(u),y:N2,h:2.05,d:.165,c:SO})}for(const y of[1456.5,1459.55])ho.push({u:10.1,w:.55,y,h:.38,d:.165,c:SO});for(const u of FE)ho.push({u,w:1.2,y:1461.4,h:1.45,d:.165,c:WF});
  const RZ=[[2.0,3.6],[6.4,3.6],[10.8,3.4]];for(const[u,w]of RZ)ho.push({u,w,y:1451.75,h:2.25,d:.165,c:'#3b3430'});
  const enduit=(P,L,n)=>{P.bo(-1,1450,L+2,16,EN);P.use(0,L,1452,1460.4,'#bfa98a','#ebdfc8',.7);for(let i=0;i<n;i++)P.tache(rn()*L,1453+rn()*7,1.4,1.8,i%2?'#e6d8bd':'#c7b190',.22);P.bo(-1,YB-.07,L+2,.1,'#8f7a5f',.5);for(let i=0;i<L*1.6;i++)P.coul(rn()*L,YB-.05,.03+rn()*.12,.3+rn()*1.1,'#a08a6c',.16)};
  peau(M,{u0:0,u1:L,y0:1450.9,top:haut(K,M),ho,s:80,ret:EN,dessin:P=>{enduit(P,L,9);for(const y of[N1,N2]){P.coul(1.4,y+.35,13.2,.35,'#9b8a72',.3);P.bo(1.35,y,13.25,.1,'#a29079',.45)}for(const u of[1.35,5.6,10.3,14.6])P.coul(u-.05,N2-.18,.14,1.6,'#94805f',.25)}});
  for(const i of[1,3]){const S=m(i);peau(S,{u0:0,u1:S.L,y0:1450.9,top:haut(K,S),ho:[],s:60,ret:EN,dessin:P=>enduit(P,S.L,5)})}
  // lames horizontales : rang par rang, coupées aux fenêtres et par la pente du toit
  const lame=(S,F,top)=>{const o=outils(K,S),l=S.L;for(let y=YB,j=0;y<1463.7;j++){const p=y<1461.35?.135:.115,e=y<1461.35?.055+(j%2)*.006:.045,ok=[];let a=null;for(let u=0;u<=l+.001;u+=l/60){const v=top(u)>y+p*.5;if(v&&a===null)a=u;if((!v||u>l-.01)&&a!==null){ok.push([a,v?l:u]);a=null}}
   for(const[s0,s1]of ok){let c=[[s0-(s0<.01?.055:0),s1+(s1>l-.01?.055:0)]];for(const f of F)if(y+p>1461.38&&y<1462.87)c=c.flatMap(([x,z])=>f+1.2<x||f>z?[[x,z]]:[[x,f-.02],[f+1.22,z]]);for(const[x,z]of c){let t=x;while(t<z-.02){const n=Math.min(z,t+2.6+rn()*1.8),q=z-n<.7?z:n;o.b(t+.002,q-t-.004,.004,e,y+.005,y+p,BOIS,o.va(y<1461.35?W:'#a86d3c',.3));t=q}}}
   y+=p}for(const x of[-.07,l-.05])o.b(x,.12,.004,.075,YB-.02,top(Math.max(.05,Math.min(l-.05,x)))-.02,BOIS,o.va(WF,.15))};
  lame(M,FE,haut(K,M,.16));for(const i of[1,3]){const S=m(i);lame(S,[],haut(K,S,.16))}
  // liseré chantourné au bas du bois
  const feston=(u0,u1,y,h,k,c,p=.24)=>{const n=Math.round((u1-u0)/p)*6,kc=lin(c),f=j=>y-h*(.62+.38*Math.abs(Math.sin(j/6*Math.PI)));for(let j=0;j<n;j++){const a=u0+(u1-u0)*j/n,z=u0+(u1-u0)*(j+1)/n;Q(M.V(a,f(j),k),M.V(z,f(j+1),k),M.V(z,y,k),M.V(a,y,k),BOIS,kc)}};
  b(-.07,L+.14,.05,.09,YB-.03,YB+.06,BOIS,WF);
  // fenêtres hautes : encadrement de bois découpé
  for(const u of FE){O.fen(u+.02,1.16,1461.42,1.41,-.09,DO,{sd:.25+.4*rn()});b(u-.13,.13,.04,.085,1461.3,1462.98,BOIS,O.va(WF,.1));b(u+1.2,.13,.04,.085,1461.3,1462.98,BOIS,O.va(WF,.1));b(u,1.2,.04,.085,1462.85,1462.98,BOIS,O.va(WF,.1));b(u-.18,1.56,-.02,.13,1461.32,1461.4,BOIS,O.va(WF,.1));fin(()=>feston(u-.18,u+1.38,1461.33,.11,.09,WF,.26))}
  // consoles sculptées : du mur au dessous du toit, tasseaux empilés au pied
  const yr=k=>K.yR(...M.at(L/2,k))-.2,incl=(u,w,p,e,c)=>{const kc=lin(c);for(let i=1;i<p.length;i++){const[A,B]=[p[i-1],p[i]],V=(v,q,s)=>M.V(v,q[1]-s*e*.35,q[0]+s*e);for(const s of[-1,1])Q(V(u,A,s),V(u+w,A,s),V(u+w,B,s),V(u,B,s),BOIS,sc(kc,s<0?.75:1));for(const v of[u,u+w])Q(V(v,A,-1),V(v,A,1),V(v,B,1),V(v,B,-1),BOIS,sc(kc,.9))}};
  for(const u of[.62,4.35,6.55,8.8,10.85,14.3]){const C='#7a4c2c';incl(u,.1,[[.12,1460.95],[.2,1461.7],[.42,1462.7],[.8,yr(.8)]],.055,C);b(u-.03,.16,.03,.2,1460.62,1460.98,BOIS,O.va(C,.15));fin(()=>{for(const[y,k,h]of[[1460.55,.15,.07],[1460.98,.24,.05],[1461.1,.21,.05],[1461.22,.24,.05],[1461.95,.33,.045],[1462.07,.36,.045],[1462.19,.36,.045]])b(u-.015,.13,Math.max(.04,k-.16),k,y,y+h,BOIS,O.va('#6a4026',.2))})}
  // dessous de l'avant-toit lambrissé, rive et gouttière de métal gris
  for(let j=0;j<8;j++){const a=.03+j*.142,z=a+.137,kc=O.va('#a3683a',.22);Q(M.V(-.45,yr(a),a),M.V(L+.4,yr(a),a),M.V(L+.4,yr(z),z),M.V(-.45,yr(z),z),BOIS,kc)}
  b(-.48,L+.91,1.14,1.18,yr(1.12)-.03,yr(1.12)+.2,BOIS,WF);b(-.5,L+.95,1.18,1.23,yr(1.12)+.04,yr(1.12)+.24,METAL,'#858b92');
  for(const i of[1,3]){const S=m(i),t=u=>K.yR(...S.at(u,.3))-.17;for(let j=0;j<3;j++){const a=.03+j*.145,z=a+.14;Q(S.V(0,t(.05),a),S.V(S.L,t(S.L-.05),a),S.V(S.L,t(S.L-.05),z),S.V(0,t(.05),z),BOIS,O.va('#a3683a',.22))}}
  // --- portes-fenêtres et lucarnes des deux étages ---
  for(const y of[N1,N2]){for(const u of PF){const w=lp(u);O.fen(u+.02,w-.04,y+.02,2.02,-.09,DO,{pb:[.36],sd:.1+.7*rn()});for(const x of[u-.02,u+w-.05])b(x,.07,-.08,.03,y,y+2.05,BOIS,O.va('#3d2f29',.15));b(u-.02,w+.04,-.14,.05,y-.02,y+.03,CIMENT,'#9c9284')}b(10.12,.51,-.14,-.11,y===N1?1456.52:1459.57,y===N1?1456.86:1459.91,METAL,'#1d1b1b')}
  // --- balcons : dalle, garde-corps, séparations ---
  const A0=1.35,A1=14.6,D=1.1;
  for(const y of[N1,N2]){b(A0,A1-A0,0,D,y-.18,y,CIMENT,'#cfc3ae');b(A0-.02,A1-A0+.04,D-.03,D+.02,y-.06,y+.01,CIMENT,'#b9ad99');b(A0+.08,A1-A0-.16,.03,D-.08,y,y+.012,CREPI,'#4d6236');neige(M,A0+.05,A1-A0-.1,.03,D-.06,y+.012,.07);
   for(const[p,q]of[[A0+.03,5.5],[5.74,10.2],[10.44,A1-.03]]){b(p,q-p,D-.09,D-.02,y+.97,y+1.03,BOIS,O.va(G,.12));b(p,q-p,D-.07,D-.04,y+.1,y+.125,METAL,'#5b4a42');b(p,q-p,D-.07,D-.04,y+.86,y+.885,METAL,'#5b4a42');for(const x of[p,q-.03])b(x,.03,D-.07,D-.04,y,y+.97,METAL,'#5b4a42');
    const s0=p+.5,s1=q-.4;for(let x=s0;x<s1-.06;x+=.135)b(x,.075,D-.045,D-.018,y+.13,y+.93,BOIS,O.va(G,.3));
    fin(()=>{for(let x=p+.12;x<q-.05;x+=.12)if(x<s0-.03||x>s1+.02)b(x,.014,D-.062,D-.048,y+.1,y+.88,METAL,'#5b4a42')})}
   // le garde-corps s'arrondit autour de chaque séparation
   fin(()=>{for(const u of[5.62,10.32])for(const v of[.12,.45,.88])tube([M.V(u-.13,y+v,D-.055),M.V(u-.09,y+v-.03,D+.04),M.V(u,y+v-.05,D+.1),M.V(u+.09,y+v-.03,D+.04),M.V(u+.13,y+v,D-.055)],.01,'#5b4a42',0,5)});
   for(const u of[A0+.03,A1-.06]){b(u,.05,0,D-.04,y+.97,y+1.03,BOIS,O.va(G,.12));b(u+.01,.025,0,D-.05,y+.1,y+.125,METAL,'#5b4a42');fin(()=>{for(let k=.1;k<D-.1;k+=.12)b(u+.015,.014,k,k+.014,y+.1,y+.97,METAL,'#5b4a42')})}
   for(const u of[5.59,10.29]){const kc=lin('#b9a68d'),h=[[0,1.75],[.35,1.74],[.62,1.66],[.82,1.48],[.95,1.2],[1.0,.9],[1.0,0]];for(const x of[u,u+.06])for(let i=1;i<h.length-1;i++)Q(M.V(x,y,h[i-1][0]),M.V(x,y,h[i][0]),M.V(x,y+h[i][1],h[i][0]),M.V(x,y+h[i-1][1],h[i-1][0]),CREPI,kc);for(let i=1;i<h.length;i++)Q(M.V(u,y+h[i-1][1],h[i-1][0]),M.V(u+.06,y+h[i-1][1],h[i-1][0]),M.V(u+.06,y+h[i][1],h[i][0]),M.V(u,y+h[i][1],h[i][0]),CREPI,sc(kc,1.05))}}
  // fauteuils d'aluminium des balcons
  const chaise=(u,k,y,s)=>fin(()=>{const c='#c3c7cb',p=(a,e,h)=>M.V(u+a*s,y+h,k+e);for(const e of[-.23,.23]){tube([p(.22,e,0),p(.2,e,.62),p(.1,e,.66),p(-.2,e,.66)],.012,c,0,5);tube([p(-.28,e,0),p(-.18,e,.42),p(-.27,e,.84)],.012,c,0,5)}tube([p(-.27,-.23,.84),p(-.3,0,.87),p(-.27,.23,.84)],.012,c,0,5);for(let i=0;i<5;i++)b(u-.17+i*.08,.055,k-.22,k+.22,y+.42,y+.435,METAL,c);for(const h of[.55,.65,.75])tube([p(-.21,-.22,h),p(-.24,0,h),p(-.21,.22,h)],.014,c,0,4)});
  for(const[u,y,s]of[[1.85,N1,1],[4.9,N1,-1],[6.2,N1,1],[9.55,N1,-1],[10.9,N1,1],[4.85,N2,-1],[6.15,N2,1],[9.75,N2,-1],[10.85,N2,1]])chaise(u,.55,y+.012,s);
  // --- store replié sous la dalle haute, ses équerres, et les trois enseignes ---
  b(1.5,12.95,.62,1.0,N2-.32,N2-.2,BOIS,'#8a5230');feston(1.5,14.45,N2-.2,.24,1.03,'#a8683c',.32);for(const u of[1.5,14.35])incl(u,.1,[[.06,N2-.95],[.92,N2-.3]],.05,'#94582f');
  for(const[u,w,n,h]of[[2.05,2.6,'hho',.52],[6.15,3.1,'hre',.52],[11.35,2.2,'hes',.5]]){const y=1456.72,k=.98,c='#2b2325';b(u,w,k,k+.045,y,y+h,BOIS,c);for(const s of[-1,1]){const x=s<0?u-.07:u+w;b(x,.07,k,k+.045,y+.05,y+h-.05,BOIS,c);b(s<0?x-.05:x+.07,.05,k,k+.045,y+.15,y+h-.15,BOIS,c)}M.ens(u,w,y,y+h,k+.05,[n]);fin(()=>{for(const x of[u+.25,u+w-.25])b(x,.02,k+.01,k+.03,y+h,N2-.2,METAL,'#1d1b1b')})}
  // enseignes en drapeau près de l'angle gauche : le nom à l'étage de bois, la toque plus bas
  {const u=.3,k=.16,w=.6,y=1460.72;b(u-.06,.12,k,k+w,y,y+1.9,BOIS,'#4a3630');for(const s of[-.066,.066]){M.croix(u+s,k+.01,y+.95,y+1.89,w-.02,['hv1']);M.croix(u+s,k+.01,y+.01,y+.95,w-.02,['hv2'])}for(const v of[.3,1.55])b(u-.02,.04,.04,k,y+v,y+v+.04,METAL,NO)}
  {const u=.14,k=.14,w=.62,y=1455.5;b(u-.05,.1,k,k+w,y,y+1.4*.72,BOIS,'#5d443a');for(const s of[-.056,.056])M.croix(u+s,k+.01,y+.01,y+1.0,w-.02,['hto']);for(const v of[.15,.8])b(u-.02,.04,0,k,y+v,y+v+.035,METAL,NO)}
  // --- rez-de-chaussée sous la pergola : vitrages sombres, pierre à gauche ---
  for(const[u,w]of RZ){const n=3,z=w/n;for(let i=0;i<n;i++){O.vitre(u+i*z+.05,z-.1,1451.95,1.98,-.12,.02);b(u+i*z,.05,-.13,-.07,1451.75,1454.0,METAL,DO)}b(u+w-.05,.05,-.13,-.07,1451.75,1454.0,METAL,DO);for(const[p,q]of[[1451.75,1451.95],[1453.93,1454.0]])b(u,w,-.13,-.07,p,q,METAL,DO)}
  M.b(0,1.55,0,.07,1451,1454.4,ST,'#a89c88');
  // murs de pierre qui ferment la terrasse : côté haie, et sous la terrasse haute à droite
  M.b(-.5,.3,-.02,4.35,1450.8,1453.9,ST,'#9c9280');M.b(L,3.35,.2,.55,1451,1455.0,ST,'#a0957f');
  b(L+.02,3.3,-1.5,.62,1454.95,1455.12,CIMENT,'#8f877a');neige(M,L+.1,3.1,-1.4,.5,1455.12,.1);pas(M,L+.02,3.3,-1.5,.62,1455.12);
  // --- pergola : cinq travées, poteaux et poutres taupe, toile tendue jusqu'au balcon ---
  const PX=[-.25,3,6.5,10.2,13.7,18.15],KF=4.75,YF=1454.1,yt=k=>YF+(KF-k)/(KF-D)*.52;
  for(let i=1;i<PX.length;i++){const a=PX[i-1]+(i>1?.03:0),z=PX[i]-(i<5?.03:0),kb=i<5?D:.62;b(a,z-a,KF-.14,KF,YF-.3,YF,METAL,TAU);b(a,z-a,KF,KF+.02,YF-.03,YF+.015,METAL,sc(lin(TAU),.8));
   for(const x of[a,z-.16]){b(x,.16,KF-.16,KF-.005,g(x,KF)-.4,YF-.3,METAL,O.va(TAU,.06));for(let j=0;j<6;j++){const p=KF-.14-(KF-.14-kb)*j/6,q=KF-.14-(KF-.14-kb)*(j+1)/6,h=yt((p+q)/2);b(x+.03,.1,q,p,h-.26,h-.08,METAL,sc(lin(TAU),.75))}}
   const T0=(e,c)=>Q(M.V(a,yt(KF)-e,KF),M.V(z,yt(KF)-e,KF),M.V(z,yt(kb)-e,kb),M.V(a,yt(kb)-e,kb),CREPI,lin(c));T0(0,'#8f8379');T0(.035,'#2c2725');
   for(let j=0;j<7;j++){const p=KF-j*(KF-kb)/7,q=p-(KF-kb)/7;neige(M,a+.04,z-a-.08,q,p-(j?0:.05),yt(p)+.015,.1)}
   // petites lampes blanches en coupelle
   fin(()=>{const n=Math.round((z-a)/.68);for(let j=0;j<n;j++){const u=a+(z-a)*(j+.5)/n,k=KF-.75,y=YF-.42;b(u-.004,.008,k-.004,k+.004,y+.05,yt(k)-.04,METAL,NO);tour(M,u,k,y,[[.03,-.02],[.17,.035],[.175,.05],[.03,.055],[.018,.1]],CREPI,'#ece8df',10)}})}
  // salle : tables et chaises sombres, disposition approchée
  fin(()=>{for(const[u,k]of[[1.3,3],[4.1,2.3],[7.6,3.2],[9.2,1.9],[11.2,3.1],[15.4,2.4],[17,3.3]]){const y=g(u,k);b(u-.38,.76,k-.38,k+.38,y+.72,y+.755,BOIS,'#4b3a30');b(u-.03,.06,k-.03,k+.03,y,y+.72,METAL,NO);b(u-.22,.44,k-.22,k+.22,y,y+.025,METAL,NO);for(const s of[-1,1]){const x=u+s*.62;b(x-.2,.4,k-.2,k+.2,y+.43,y+.47,BOIS,'#2f2826');b(x+(s>0?.17:-.2),.03,k-.2,k+.2,y+.47,y+.86,BOIS,'#2f2826');for(const p of[-.19,.16])for(const q of[-.19,.16])b(x+p,.03,k+q,k+q+.03,y,y+.43,METAL,NO)}}
   const y=g(5.6,4.2);b(4.7,1.5,3.95,4.4,y+1.05,y+1.1,BOIS,'#3a2d27');for(const x of[4.8,6.05])b(x,.05,4.15,4.2,y,y+1.05,METAL,NO);for(const x of[5.0,5.3,5.75])tour(M,x,4.2,y+1.1,[[.035,0],[.045,.08],[.04,.13]],CREPI,'#dfe2e4',8);
   // lampadaire blanc d'intérieur, dans la quatrième travée
   {const v=g(11.4,3.9);tour(M,11.4,3.9,v,[[.17,0],[.06,.35],[.05,1.1]],CREPI,'#e6e3dc');tour(M,11.4,3.9,v+1.1,[[.24,0],[.17,.42],[0,.42]],CREPI,'#efece5')}});
  // --- jardinières de planches, couvertes de verdure ---
  const jard=(u,w,k0,k1,h=1.0)=>{const G0=g(u,k1)-.03,G1=g(u+w,k1)-.03,at=(x,v)=>(x-u)/w*(G1-G0)+G0+v,bs=(x,l,a,c,v0,v1,k)=>b(x,l,a,c,at(x,v0),at(x,v1),BOIS,k,at(x+l,v0),at(x+l,v1)),C='#6d5240';
    bs(u+.03,w-.06,k0+.03,k1-.03,-.3,h-.05,'#2f241d');const r=7,p=(h-.04)/r;for(let j=0;j<r;j++){bs(u,w,k1-.03,k1-.002*(j%2),j*p-(j?0:.3),(j+1)*p-.014,O.va(C,.3));for(const x of[u,u+w-.03])bs(x,.03,k0,k1,j*p-(j?0:.3),(j+1)*p-.014,O.va(C,.3))}
    const n=Math.max(1,Math.round(w/1.9));for(let i=0;i<=n;i++)bs(u+(w-.09)*i/n,.09,k1,k1+.028,-.3,h-.02,O.va('#5f4636',.15));bs(u-.04,w+.08,k1-.1,k1+.05,h-.04,h+.01,O.va('#7b5f4b',.12));bs(u-.04,w+.08,k0-.02,k0+.08,h-.04,h+.01,O.va('#7b5f4b',.12));bs(u+.02,w-.04,k0+.08,k1-.1,h-.12,h-.05,'#33291f');
    fin(()=>{for(let i=0;i<w/.95;i++){const x=u+.4+i*.95;if(x<u+w-.1)tour(M,x,k1+.004,at(x,h-.13),[[.022,-.02],[.03,0],[.022,.02]],METAL,'#8d8880',6)}});
    for(let i=0,q=Math.max(1,Math.round(w/1.2));i<q;i++){const x=u+w*i/q,l=w/q,y=at(x+l/2,h);neige(M,x,l,k0,k1,y+.01,.14);X.pots(M,x,l,k0+.16,y+.12,[.62,.3,[.5,.95,.4]]);X.pots(M,x+.12,l-.12,k1-.14,y+.02,[.56,.27,[.62,1.1,.42]]);X.pots(M,x+.05,l*.8,k1-.02,y-.03,[.34,.15,[1.55,1.5,.4]]);X.pots(M,x+.2,l*.7,(k0+k1)/2,y+.2,[.4,.2,[.55,.6,.75]])}};
  jard(-.1,4.5,4.85,5.4);jard(6.2,5.35,4.85,5.4);jard(14.65,3.05,4.85,5.35,.9);jard(13.12,.45,4.9,5.3,.85);
  // piliers de verdure à l'entrée
  for(const u of[12.05,14.15]){const y=g(u,4.95);b(u-.14,.28,4.8,5.08,y,y+2.35,BOIS,'#27351d');for(let j=0;j<6;j++)X.pots(M,u-.22,.44,j%2?4.88:5.05,y+.75+j*.32,[.52,.27,j%3?[.55,1.05,.4]:[1.2,1.35,.4]])}
  // --- bac d'herbe : vache couchée, bidon à lait, arbre à fleurs blanches ---
  {const u0=4.45,w=1.72,y=g(5.3,5.4),h=y+.24;b(u0,w,4.85,5.6,y-.3,h-.03,BOIS,'#5f4838');b(u0-.03,w+.06,5.54,5.63,h-.09,h,BOIS,'#7d624d');b(u0+.03,w-.06,4.85,5.54,h-.04,h-.01,CREPI,'#4f7a2c');neige(M,u0+.04,w-.1,4.9,5.5,h-.01,.06);
   const BL=[.80,.79,.75],NR=[.014,.013,.014],P=[[-.3,.75,.6],[.55,.5,.7],[-.85,.1,.5],[.1,.95,-.3],[.35,-.1,.93]],pie=s=>e=>P.some(([a,c,d],i)=>e[0]*a+e[1]*c+e[2]*d+.10*Math.sin(e[0]*9+i*2)+.08*Math.sin(e[2]*11+i)>s)?NR:BL,c=5.55,k=5.22,z=h;
   ell(M,c-.12,k,z+.21,.47,.23,.21,pie(.94),.05,26,14);ell(M,c-.42,k,z+.2,.2,.23,.19,pie(.93),0,16,10);ell(M,c+.24,k,z+.3,.21,.16,.2,pie(.95),.75);ell(M,c+.38,k+.03,z+.47,.1,.095,.2,pie(.93),-.45,12,8);
   ell(M,c+.47,k+.06,z+.66,.14,.085,.095,e=>Math.abs(e[2])>.34?NR:BL,-.35,16,10);ell(M,c+.585,k+.075,z+.605,.062,.06,.055,lin('#d9a79a'),-.3,10,7);for(const s of[-1,1]){ell(M,c+.40,k+.06+s*.125,z+.715,.035,.075,.03,NR,0,8,6);ell(M,c+.51,k+.06+s*.074,z+.695,.015,.012,.016,[.004,.004,.004],0,6,5);ell(M,c+.625,k+.075+s*.025,z+.62,.012,.01,.01,[.08,.03,.03],0,6,4)}
   for(const[a,d,l,i]of[[.22,.22,.2,.05],[.38,.14,.19,-.08],[-.36,.24,.19,.03]]){ell(M,c+a,k+d,z+.06,l,.052,.055,BL,i,12,7);ell(M,c+a+l*.95,k+d,z+.05,.055,.045,.04,lin('#6c5a4c'),0,8,6)}ell(M,c-.34,k+.2,z+.14,.17,.09,.12,pie(.95),.4,12,8);tube([M.V(c-.62,z+.28,k),M.V(c-.68,z+.12,k+.06),M.V(c-.6,z+.04,k+.18)],.014,'#d8d5cc',0,5);
   tour(M,4.62,5.42,h-.02,[[.13,0],[.145,.03],[.145,.36],[.12,.44],[.085,.5],[.085,.56],[.115,.6],[.115,.64],[.04,.67],[.03,.71],[0,.71]],METAL,'#6d6e6c',16);fin(()=>{for(const s of[-1,1])tube([M.V(4.62+s*.13,h+.38,5.42),M.V(4.62+s*.2,h+.46,5.42),M.V(4.62+s*.1,h+.54,5.42)],.012,'#6d6e6c',0,5)});
   // arbre : tronc, branches, bouquets de fleurs
   const a=4.98,q=5.08,B=[],br=(p,d,l,r,n)=>{const e=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l],f=[(p[0]+e[0])/2+(rn()-.5)*l*.16,(p[1]+e[1])/2,(p[2]+e[2])/2+(rn()-.5)*l*.16],V=t=>M.V(...t);tube([V(p),V(f),V(e)],r,'#4a3d35',0,n>1?7:4);if(n<3)B.push(f,e);if(n)for(let i=0;i<(n>2?5:3);i++){const t=i*2.4+rn()*1.3,s=.75+.35*rn(),x=[d[0]*.45+Math.cos(t)*s,d[1]*.7+.4*rn(),d[2]*.45+Math.sin(t)*s*.75],L_=Math.hypot(...x);br(e,x.map(v=>v/L_),l*(.62+.16*rn()),r*.58,n-1)}};
   br([a,h-.05,q],[.05,.998,0],1.2,.055,3);for(const p of B)for(let i=0;i<15;i++){const s=.012+.014*rn(),x=p[0]+(rn()-.5)*.38,y=p[1]+(rn()-.5)*.34,o=p[2]+(rn()-.5)*.38,t=rn()*6.28,cu=Math.cos(t)*s,ck=Math.sin(t)*s,v=.68+.2*rn(),kc=[v,v*.98,v*.92],e=(rn()-.5)*s*1.4;Q(M.V(x-cu,y-s,o-ck),M.V(x+cu,y-s+e,o+ck),M.V(x+cu+e,y+s,o+ck),M.V(x-cu+e,y+s-e,o-ck),CREPI,kc);Q(M.V(x-s,y+e,o-s),M.V(x+s,y-e,o-s),M.V(x+s,y+e,o+s),M.V(x-s,y-e,o+s),CREPI,sc(kc,.92))}}
  // --- grand lampadaire blanc au bout de la haie, sur son socle de pierre ---
  {const u=-.5,k=4.85,y=g(u,k);roche(K,M,u-.32,u+.32,k-.32,k+.32,y-.4,y+.42,PIERRE,lin('#8f887c'),.05,.03);b(u-.24,.48,k-.24,k+.24,y+.42,y+.47,BOIS,'#3a3230');tour(M,u,k,y+.47,[[.19,0],[.18,.03],[.1,.35],[.065,.8],[.075,1.2]],CREPI,'#eae8e2',18);tour(M,u,k,y+1.67,[[.06,0],[.2,.01],[.215,.04],[.215,.4],[.2,.43],[0,.43]],CREPI,'#f2f0ea',20)}
  // --- bacs noirs à logo, boules blanches et conifères ---
  for(const u of[11.65,13.72]){const w=.78,k0=5.5,k1=6.1,y=g(u+w/2,k1),h=y+.98;b(u,w,k0,k1,y-.2,h,METAL,'#232324');b(u+.05,w-.1,k0+.05,k1-.05,h,h+.012,CREPI,'#2b221b');b(u-.012,w+.024,k0-.012,k1+.012,h-.05,h,METAL,'#2c2c2e');M.ens(u+.2,.38,h-.56,h-.18,k1+.018,['hlo']);
   tour(M,u+w-.2,k1-.18,h,[[0,0],...[...Array(9)].map((_,i)=>{const t=(i+1)/10*Math.PI;return[Math.sin(t)*.17,.165-Math.cos(t)*.17]}),[0,.335]],CREPI,'#f1efe9',16);X.pots(M,u+.02,.42,k1-.2,h+.18,[.5,.24,[.42,.68,.4]]);for(let j=0;j<4;j++)X.pots(M,u+.36,.12,k0+.14,h+.15+j*.24,[.42,.2-j*.035,[.35,.6,.42]]);neige(M,u+.03,w-.42,k0+.03,k1-.03,h,.08)}
  // panneau triangulaire à la vache, posé sur la petite jardinière
  {const c=13.35,y=g(c,5.3)+.9,k=5.33,tri=(s,e,kc)=>Q(M.V(c-s,y+.22-s*.577,k+e),M.V(c+s,y+.22-s*.577,k+e),M.V(c,y+.22+s*1.155,k+e),M.V(c,y+.22+s*1.155,k+e),METAL,lin(kc));tri(.3,0,'#b5302c');tri(.21,.006,'#efeee9');M.ens(c-.095,.19,y+.115,y+.24,k+.011,['hva'])}
  X.choc(M,[[-.5,0],[-.5,5.15],[-.1,5.4],[4.42,5.4],[4.42,5.62],[6.18,5.62],[6.18,5.4],[11.55,5.4],[11.65,6.1],[12.43,6.1],[12.43,5.5]],1450,1452.7);X.choc(M,[[13.12,4.9],[13.12,5.3],[13.6,5.3],[13.72,6.1],[14.5,6.1],[14.65,5.35],[17.7,5.35],[17.9,.62],[L,.62]],1450,1452.9);
  // --- potelets d'inox et sangle rouge ---
  for(const f of[[.3,2.2,4.2],[6.9,7.25,9.0,11.05],[15.0,16.4,17.6]]){const k=5.85,P=f.map(u=>[u,g(u,k)]);for(const[u,y]of P){tour(M,u,k,y,[[.17,0],[.17,.018],[.05,.045],[.026,.06],[.026,.93],[.034,.935],[.034,1.0],[0,1.005]],METAL,'#b4b6b6',12);b(u-.036,.072,k-.036,k+.036,y+.9,y+.97,METAL,'#222224')}
   for(let i=1;i<P.length;i++){const[A,B]=[P[i-1],P[i]],n=6,s=Math.min(.05,(B[0]-A[0])*.022),q=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t+.96-s*4*t*(1-t)];for(let j=0;j<n;j++){const p=q(j/n),r=q((j+1)/n);Q(M.V(p[0],p[1]-.05,k),M.V(r[0],r[1]-.05,k),M.V(r[0],r[1],k),M.V(p[0],p[1],k),CREPI,lin('#b81f38'))}}}
  // --- terrasse haute à droite : cactus vert vif dans son bac noir, garde-corps de bois ---
  {const y=1455.12,V='#9ad32a',u=L+.42;b(u-.24,.48,.08,.56,y,y+.32,METAL,'#232324');const cy=(p,r)=>tube(p.map(([a,h])=>M.V(u+a,y+.3+h,.32)),r,V,0,10);cy([[0,0],[0,.5],[0,1.0]],.1);cy([[0,.38],[.17,.4],[.22,.5],[.22,.72]],.06);cy([[0,.52],[-.16,.54],[-.2,.63],[-.2,.82]],.055);for(const[a,h,r]of[[0,1.3,.1],[.22,1.02,.06],[-.2,1.12,.055]])ell(M,u+a,.32,y+h,r,r,r,lin(V),0,10,6);
   const p=L+.85,q=L+3.25;b(p,q-p,.44,.52,y+.92,y+.98,BOIS,O.va(G,.12));b(p,q-p,.46,.5,y+.12,y+.17,BOIS,O.va(G,.12));for(const x of[p,(p+q)/2,q-.08])b(x,.08,.44,.52,y,y+.95,BOIS,O.va(G,.12));fin(()=>{for(let x=p+.12;x<q-.1;x+=.13)b(x,.075,.5,.525,y+.08,y+.92,BOIS,O.va('#7d543f',.25))})}
 }}};
