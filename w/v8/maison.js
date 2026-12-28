// 1798 route des Launes : ouverture de notre façade, intérieur importé, portes, collisions
// Réglages et version dans buildings/house-1798-beuil/ ; d/maison.* vient de son integration/alleger.py
import*as T from'three';import{picture}from'./data.js';import{prepare}from'./doux.js';import{sun,SKY}from'./gfx.js';
const AX=1491.05,AZ=-1011,K0=Math.hypot(1,.021),UX=1/K0,UZ=.021/K0,W=9.9,PR=7,DX=.13,Y0=1550.2; // repère de notre façade sud : u le long du mur, d vers la rue
const CR=0,WO=3,IN=9;
/* ---------- façade : vraies ouvertures, baies est et nord recalées, toit redressé ---------- */
const PF=[[1.75,2.83,1553.24,1555.36],[4.72,5.72,1553.24,1555.36],[7.42,8.42,1553.24,1555.36]],WI=[[1.62,2.78,1556.96,1558.08],[4.48,5.64,1556.96,1558.08],[7.30,8.46,1556.96,1558.08]],LU_=[4.80,5.28,1559.88,1560.36];
const EST=[[[5.1,5.9,1557.28,1558.46],[4.4,5.4,1556.98,1558.18]],[[4.35,5.10,1553.06,1555.10],[3.72,4.8,1553.10,1555.15]],[[5.75,6.45,1553.75,1554.95],[5.6,6.3,1554.06,1555.17]]];
const NORD=[[[6.8,8.5,1556.26,1558.40],[7.25+DX,9.05+DX,1556.0,1558.30]],[[4.5,5.3,1557.25,1558.35],[4.8+DX,5.7+DX,1557.06,1558.28]]],PETITE=[4.4+DX,5.2+DX,1554.82,1555.52],OUEST=[3,3.8,1556.8,1557.9];
const TOIT=[],PIGN=[[3.02+DX,3.92+DX,1559.67,1560.62],[6.08+DX,6.98+DX,1559.67,1560.62]],PIGNN=[5.86+DX,6.76+DX,1559.67,1560.62]; // fenêtres de pignon de la 2.0.0 (proposition du modèle), à la place des fenêtres de toit
const dans=(h,a,b,m=0)=>a>h[0]-m&&a<h[1]+m&&b>h[2]-m&&b<h[3]+m,mel=(h,k,a,b)=>[k[0]+(a-h[0])*(k[1]-k[0])/(h[1]-h[0]),k[2]+(b-h[2])*(k[3]-k[2])/(h[3]-h[2])];
const anc=u=>1561.95-.43*Math.abs(u-4.75),neu=u=>1561.95-.43*Math.abs(u-5.13);
export function retouche(P,TU,LU,co,n){
 const Q=[],loc=(x,z)=>[(x-AX)*UX+(z-AZ)*UZ,-(x-AX)*UZ+(z-AZ)*UX],wor=(u,d)=>[AX+u*UX-d*UZ,AZ+u*UZ+d*UX];
 // hors de la maison : inchangé, octet pour octet
 const reste=[];for(let q=0;q<n;q++){let ok=1;const p=[];for(let k=0;k<4;k++){const i=q*12+k*3,[u,d]=loc(P[i],P[i+2]);if(u<-1.6||u>11.3||d<-8.2||d>1.45||P[i+1]<1552.5)ok=0;p.push([u,P[i+1],d])}if(!ok){reste.push(q);continue}
  Q.push({p,t:[0,1,2,3].map(k=>[TU[q*8+k*2],TU[q*8+k*2+1]]),l:[0,1,2,3].map(k=>[LU[q*8+k*2],LU[q*8+k*2+1]]),c:[0,1,2,3].map(k=>[...co.subarray(q*16+k*4,q*16+k*4+3)]),m:co[q*16+3],f:0})}
 const bi=(a,s,t)=>a[0].map((_,i)=>(a[0][i]*(1-s)+a[1][i]*s)*(1-t)+(a[3][i]*(1-s)+a[2][i]*s)*t),bout=(q,s0,s1,t0,t1)=>{const g=a=>[bi(a,s0,t0),bi(a,s1,t0),bi(a,s1,t1),bi(a,s0,t1)];return{...q,p:g(q.p),t:g(q.t),l:g(q.l),c:g(q.c)}};
 // retire d'un quadrilatère un rectangle donné dans le plan (i,j) des coordonnées
 const coupe=(q,i,j,h)=>{const p=q.p,sI=Math.abs(p[1][i]-p[0][i])>=Math.abs(p[1][j]-p[0][j])&&Math.abs(p[3][i]-p[0][i])<=Math.abs(p[3][j]-p[0][j])+1e-6,part=(a,b,h0,h1)=>{if(Math.abs(b-a)<1e-3)return a>h0&&a<h1?[0,1]:null;let s=(h0-a)/(b-a),t=(h1-a)/(b-a);if(s>t)[s,t]=[t,s];s=Math.max(0,s);t=Math.min(1,t);return t-s>1e-3?[s,t]:null};
  const a=sI?part(p[0][i],p[1][i],h[0],h[1]):part(p[0][j],p[1][j],h[2],h[3]),b=sI?part(p[0][j],p[3][j],h[2],h[3]):part(p[0][i],p[3][i],h[0],h[1]);if(!a||!b)return[q];const r=[];if(a[0]>1e-3)r.push(bout(q,0,a[0],0,1));if(a[1]<.999)r.push(bout(q,a[1],1,0,1));if(b[0]>1e-3)r.push(bout(q,a[0],a[1],0,b[0]));if(b[1]<.999)r.push(bout(q,a[0],a[1],b[1],1));return r};
 const cen=q=>[0,1,2].map(i=>(q.p[0][i]+q.p[1][i]+q.p[2][i]+q.p[3][i])/4),plat=(q,i,v,e=.004)=>q.p.every(p=>Math.abs(p[i]-v)<e),bouge=(q,i,h,k)=>{for(const p of q.p)[p[i],p[1]]=mel(h,k,p[i],p[1])},R=[],faceE=[],faceN=[],faceO=[],copies=[];
 // embrasure : quadrilatère posé sur le bord du trou, entre le nu du mur et 20 cm de profondeur
 const bord=(h,a,y)=>Math.min(Math.abs(a-h[0]),Math.abs(a-h[1]))<.006&&y>h[2]-.01&&y<h[3]+.01||Math.min(Math.abs(y-h[2]),Math.abs(y-h[3]))<.006&&a>h[0]-.01&&a<h[1]+.01;
 for(const q of Q){
  {const c0=cen(q),e=c0[1]-anc(c0[0]);if(c0[1]>1559&&e>(c0[2]>.9||c0[2]<-7.8||c0[0]<0||c0[0]>W?-.235:-.2035)&&e<3)for(const p of q.p){const u=p[0],v=u<=-1.25||u>=11?u:u<4.75?-1.25+(u+1.25)*6.38/6:11-(11-u)*5.87/6.25;p[1]+=neu(v)-anc(u);p[0]=v}else if(c0[1]>1559.2)for(const p of q.p){const u=p[0],b=anc(u)-.2-1559.35;if(p[1]>1559.35)p[1]+=(neu(u)-anc(u))*(u<0||u>W||b<.05?1:Math.min(1,(p[1]-1559.35)/b))}}
  const[u,y,d]=cen(q);
  // sous-face du toit au-dessus des pièces : remplacée par les plafonds de l'intérieur
  if((q.m===WO||q.m===IN)&&u>-1.3&&u<11.1&&y>1559.2&&y<neu(u)-.1&&q.p.some(p=>p[2]<-7.5)&&q.p.some(p=>p[2]>.8)){R.push(...coupe(q,0,2,[.02,W-.02,-PR+.02,-.02]));continue}
  if(y>1559.5&&y>neu(u)-.17&&q.m!==WO&&q.m!==IN){let l=[q];for(const h of TOIT)l=l.flatMap(x=>coupe(x,0,2,h));R.push(...l);continue}
  // pignons : percement des fenêtres des combles
  if(y>1559.2&&y<1561.3&&u>1.5&&u<8.6&&(d>-.7&&d<.35||d<-PR+.7&&d>-PR-.35)){const l=d>-.7?PIGN:[PIGNN],xs=q.p.map(p=>p[0]),ys=q.p.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);if(l.some(h=>x1>h[0]&&x0<h[1]&&y1>h[2]&&y0<h[3])){if(l.some(h=>x0>h[0]-.03&&x1<h[1]+.03&&y0>h[2]-.03&&y1<h[3]+.03))continue;if(x1-x0>.03&&y1-y0>.03){R.push(...l.reduce((m,h)=>m.flatMap(x=>coupe(x,0,1,h)),[q]).filter(x=>{const c=cen(x);return!l.some(h=>dans(h,c[0],c[1],-.005))}));continue}
    // chants des planches : seuls les bouts hors de la baie restent
    if(y1-y0>.03){const h=l.find(h=>x1>h[0]&&x0<h[1]);const iB=q.p[1][1]-q.p[0][1],iD=q.p[3][1]-q.p[0][1],s=Math.abs(iB)>Math.abs(iD),a=(h[2]-q.p[0][1])/(s?iB:iD),b=(h[3]-q.p[0][1])/(s?iB:iD),lo=Math.min(a,b),hi=Math.max(a,b);if(lo>.001)R.push(s?bout(q,0,lo,0,1):bout(q,0,1,0,lo));if(hi<.999)R.push(s?bout(q,hi,1,0,1):bout(q,0,1,hi,1));continue}}}
  if(d>-1.3&&d<.2&&u>0&&u<W){let h=null,luc=0;for(const k of[...PF,...WI])if(dans(k,u,y,.02))h=k;if(dans(LU_,u,y+(anc(u)-neu(u))*.4,.03)){h=LU_;luc=1}
   if(h&&!bord(h,u,y)&&d<(luc?-.1:h[2]>1556?-.105:-.02)){q.f=1;R.push(q);continue}
   if(d>0&&y>1553&&y<1555.6&&(u>4.1&&u<4.72||u>5.72&&u<6.34)&&d<.12&&q.p.every(p=>p[1]>1553.2&&p[1]<1555.42))copies.push({...q,p:q.p.map(p=>[p[0]-(u<5?2.97:2.89),p[1],p[2]]),f:2})}
  if(Math.abs(u-W)<.6&&d<-.3&&d>-PR&&y>1553.02){if(plat(q,0,W,.03)&&(q.m===CR||q.m>17)){if(q.m===CR&&plat(q,0,W))faceE.push(q);else R.push(...EST.reduce((l,k)=>l.flatMap(x=>coupe(x,2,1,[-k[1][1],-k[1][0],k[1][2],k[1][3]])),[q]));continue}
   let g=0;for(const[h,k]of EST){const s=-d,e=q.p.map(p=>-p[2]);if(q.m===CR&&bord(h,s,y)&&u<W){for(const p of q.p){const r=mel(h,k,-p[2],p[1]);p[2]=-r[0];p[1]=r[1]}g=1}else if(dans(h,s,y,.02)&&u<W-.02){q.f=1;for(const p of q.p){const r=mel(h,k,-p[2],p[1]);p[2]=-r[0];p[1]=r[1]}g=1}if(g)break}
   if(!g&&u>W&&y>1553.6&&y<1555.1&&d<-5.25&&d>-6.95&&u<W+.16){const s=-d<6?-.13:-.15;for(const p of q.p){p[2]-=s;p[1]+=.22}}R.push(q);continue}
  if(d<-PR+.75&&d>-PR-.06&&u>0&&u<W&&y>1552.8&&y<1559.3){if(plat(q,2,-PR,.03)&&(q.m===CR||q.m>17)){if(q.m===CR&&plat(q,2,-PR))faceN.push(q);else R.push(...[...NORD.map(k=>k[1]),PETITE].reduce((l,k)=>l.flatMap(x=>coupe(x,0,1,k)),[q]));continue}
   let g=0;for(const[h,k]of NORD){if(q.m===CR&&bord(h,u,y)&&d>-PR){bouge(q,0,h,k);g=1}else if(dans(h,u,y,.02)&&d>-PR-.05){bouge(q,0,h,k);q.f=1;g=1}if(g)break}
   if(!g&&y>1558.38&&y<1558.68&&u>6.5&&u<8.9){for(const p of q.p){p[0]=NORD[0][1][0]+(p[0]-6.8)*1.8/1.7;p[1]-=.10}}R.push(q);continue}
  if(u<.6&&u>-.06&&d<-2.9&&d>-3.9&&y>1556.7&&y<1558){if(plat(q,0,0)&&q.m===CR)faceO.push(q);else continue;continue}
  if(plat(q,0,0)&&q.m===CR&&d<0&&y>1552){faceO.push(q);continue}
  R.push(q)}
 // rebouche les anciennes baies en prolongeant le crépi voisin, puis perce les nouvelles
 const mur=(F,i,v,vieux,trous,ombres=[])=>{F=ombres.reduce((l,k)=>l.flatMap(x=>coupe(x,i===2?2:0,1,i===2?[-k[1],-k[0],k[2],k[3]]:k)),F);vieux=[...vieux,...ombres];const L=[...F];for(const h of vieux){let b=null,bd=1e9,c=[(h[0]+h[1])/2,(h[2]+h[3])/2];for(const q of F){const[p0,p1,,p3]=q.p,a=p=>i===2?-p[2]:p[0],S=[a(p0),a(p1)],Y=[p0[1],p3[1]],cx=Math.max(Math.min(...S),Math.min(Math.max(...S),c[0])),cy=Math.max(Math.min(...Y),Math.min(Math.max(...Y),c[1])),e=Math.abs(cx-c[0])+Math.abs(cy-c[1])*3;if(Math.abs(p1[1]-p0[1])<.01&&Math.abs(S[1]-S[0])>.15&&Math.abs(Y[1]-Y[0])>.15&&e<bd){bd=e;b={q,S,Y}}}
   if(!b)continue;const f=(s,y)=>[(s-b.S[0])/(b.S[1]-b.S[0]),(y-b.Y[0])/(b.Y[1]-b.Y[0])],ci=x=>Math.max(.03,Math.min(.97,x)),pts=[[h[0],h[2]],[h[1],h[2]],[h[1],h[3]],[h[0],h[3]]];
   L.push({...b.q,p:pts.map(([s,y])=>i===2?[v,y,-s]:[s,y,v]),t:pts.map(([s,y])=>bi(b.q.t,...f(s,y))),l:pts.map(([s,y])=>bi(b.q.l,...f(s,y).map(ci))),c:pts.map(()=>b.q.c[0])})}
  return trous.reduce((l,k)=>l.flatMap(x=>coupe(x,i===2?2:0,1,i===2?[-k[1],-k[0],k[2],k[3]]:k)),L)};
 R.push(...mur(faceE,2,W,EST.map(k=>k[0]),EST.map(k=>k[1]),[[5.28,5.749,1553.68,1555.05],[6.451,6.92,1553.68,1555.05]]),...mur(faceN,0,-PR,NORD.map(k=>k[0]),[...NORD.map(k=>k[1]),PETITE],[[6.6,8.76,1558.401,1558.68]]),...mur(faceO,2,0,[OUEST],[]),...copies);
 // costières de tôle autour des fenêtres de toit
 {const r=R.find(q=>q.m===10&&q.p.every(p=>p[1]>1560));if(r)for(const[a,b,c,d]of TOIT){const o=.05,A=a-o,B=b+o,C=c-o,D=d+o,y=(u,h)=>neu(u)+h,k=[[92,94,97],[92,94,97],[92,94,97],[92,94,97]],q=(...p)=>R.push({p,t:p.map(v=>[v[0],v[2]+9]),l:p.map(()=>r.l[0]),c:k,m:7,f:0}),v=(u0,d0,u1,d1)=>q([u0,y(u0,-.05),d0],[u1,y(u1,-.05),d1],[u1,y(u1,.17),d1],[u0,y(u0,.17),d0]),h=(u0,u1,d0,d1)=>q([u0,y(u0,.17),d0],[u1,y(u1,.17),d0],[u1,y(u1,.17),d1],[u0,y(u0,.17),d1]);v(A,C,B,C);v(A,D,B,D);v(A,C,A,D);v(B,C,B,D);h(A,B,C,c+.03);h(A,B,d-.03,D);h(A,a+.03,C,D);h(b-.03,B,C,D)}}
 // marche entre la passerelle et le logement 2
 {const m=R.find(q=>q.m!==WO&&q.f===0&&q.p.every(p=>p[2]<-PR-.01&&p[1]>1555.9&&p[1]<1556.4)),l=m?m.l:faceN[0].l,c=[[176,170,158],[176,170,158],[176,170,158],[176,170,158]],[a,b]=NORD[0][1],k=5,q=(...p)=>R.push({p,t:p.map(v=>[v[0],v[1]-1550-v[2]]),l:l.map(()=>l[0]),c,m:k,f:0});
  q([a,1556,-PR+.16],[b,1556,-PR+.16],[b,1556.15,-PR+.16],[a,1556.15,-PR+.16]);q([a,1556.15,-PR+.16],[b,1556.15,-PR+.16],[b,1556.15,-PR],[a,1556.15,-PR]);q([a,1556.15,-PR],[b,1556.15,-PR],[b,1556.31,-PR],[a,1556.31,-PR])}
 const N=reste.length+R.length,p=new Float32Array(N*12),t=new Float32Array(N*8),l=new Float32Array(N*8),c=new Uint8Array(N*16),f=new Uint8Array(N);
 reste.forEach((q,i)=>{p.set(P.subarray(q*12,q*12+12),i*12);t.set(TU.subarray(q*8,q*8+8),i*8);l.set(LU.subarray(q*8,q*8+8),i*8);c.set(co.subarray(q*16,q*16+16),i*16)});
 R.forEach((q,j)=>{const i=reste.length+j;f[i]=q.f;for(let k=0;k<4;k++){const[x,z]=wor(q.p[k][0],q.p[k][2]);p.set([x,q.p[k][1],z],i*12+k*3);t.set(q.t[k],i*8+k*2);l.set(q.l[k],i*8+k*2);c.set([...q.c[k].map(Math.round),q.m],i*16+k*4)}});
 return{P:p,TU:t,LU:l,co:c,n:N,f}}
/* ---------- intérieur ---------- */
const SB=[['n1-salle-eau',2.9,5.55],['n2-salle-bain',5.8,8.47],['n1-suite',2.9,5.55],['n1-wc',2.9,5.55],['n2-wc',5.8,8.47],['combles-salle-eau',8.72,11.37]]; // pièces à miroir
export function maison({J,sc,ren,mobile,U,S,murs,ui}){
 const a=J.pl.rotation_y_deg*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),[ox,oy,oz]=J.pl.position,G=new T.Group();G.position.set(ox,oy,oz);G.rotation.y=a;G.updateMatrixWorld(true);
 const monde=(x,y)=>[ox+ca*x+sa*-y,oz-sa*x+ca*-y],local=(x,z)=>{const X=x-ox,Z=z-oz;return[ca*X-sa*Z,-(sa*X+ca*Z)]};
 // collisions et sols, toujours présents : on ne peut ni traverser ni tomber si l'intérieur tarde à arriver
 const quad=(x0,y0,x1,y1,z0,z1)=>[[x0,y0,z1],[x1,y0,z0],[x1,y1,z0],[x0,y1,z1]].flatMap(([x,y,z])=>{const q=monde(x,y);return[q[0],oy+z,q[1]]});
 const boite=(b,t)=>{const c=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>monde(...p)),sol=[2.9,5.8,8.72].reduce((m,z)=>z<=b[4]+.35?z:m,2.9),y1=b[4]<sol+.6?Math.max(b[5],sol+.8):b[5];return c.map((p,i)=>[...p,...c[(i+1)%4],oy+b[4],oy+y1,t])};
 const mz=x=>[x,.55,x+.02,6.5,8.72,10.6],NP=J.portes.length+1; // sous 1,75 m de hauteur libre, on ne passe plus
 const col={sols:J.sols.map(s=>quad(s[0],s[1],s[2],s[3],s[4],s[5])),segs:[...J.obs,mz(2.89),mz(7.09)].flatMap(b=>boite(b,'mur')),portes:J.portes.map(p=>boite(p.b,'porte')),ouvertes:J.portes.map(p=>p.o),toit:oy+8.9,sous:(x,z)=>{const[a,b]=local(x,z);return a>-1.6&&a<11.5&&b>-1.6&&b<8.4}};
 const po=J.portes.map(p=>({...p,k:p.o,v:p.o})),PO=Array.from({length:NP},()=>new T.Vector4()),angles=()=>po.forEach((p,i)=>{const e=p.k*p.k*(3-2*p.k);p.t?PO[i+1].set(p.t[0]*e,-p.t[1]*e,0,1):PO[i+1].set(p.a[0],-p.a[1],p.r*Math.PI/180*e,0)});angles();
 const bloque=()=>{const M=murs();po.forEach((p,i)=>M.porte(i,p.k<p.s))};
 let et=0,O=null,vie=0,prem=null,mir=0,vu=0,proche=null,suj=null;const u={PO:{value:PO},ex:{value:3.5},sunD:{value:sun},...Object.fromEntries(SB.map((_,k)=>['c'+k,{value:null}])),cp:{value:SB.map(()=>new T.Vector3())},b0:{value:SB.map(()=>new T.Vector3())},b1:{value:SB.map(()=>new T.Vector3())}};
 const pile=async(i,n,s,srgb)=>{const d=new Uint8Array(s*s*4*n),c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d',{willReadFrequently:true}),w=i.width/2;g.imageSmoothingQuality='high';for(let k=0;k<n;k++){g.drawImage(i,k%2*w,(k>>1)*w,w,w,0,0,s,s);d.set(g.getImageData(0,0,s,s).data,k*s*s*4);await image()}c.width=c.height=0;return tab(d,s,n,srgb,1)};
 // octets d'une image, par bandes, pour ne jamais bloquer l'affichage
 const image=()=>new Promise(r=>{let f=0;const g=()=>{if(!f){f=1;r()}};requestAnimationFrame(g);setTimeout(g,40)}),octets=async n=>{const i=await picture(n),w=i.width,h=i.height,H=256,c=document.createElement('canvas'),o=new Uint8Array(w*h);c.width=w;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});for(let y=0;y<h;y+=H){const m=Math.min(H,h-y);g.drawImage(i,0,y,w,m,0,0,w,m);const d=g.getImageData(0,0,w,m).data,b=y*w;for(let k=0,e=w*m;k<e;k++)o[b+k]=d[k*4];await image()}c.width=c.height=0;return{d:o}};
 const tab=(d,s,n,srgb,mip)=>{const t=new T.DataArrayTexture(d,s,s,n);t.wrapS=t.wrapT=mip?T.RepeatWrapping:T.ClampToEdgeWrapping;t.minFilter=mip?T.LinearMipmapLinearFilter:T.LinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=!!mip;t.anisotropy=mip?8:1;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};return t};
 const pause=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r()};c.port2.postMessage(0)});
 async function charge(){et=1;const v=++vie,t0=performance.now();try{
  const[g,ig,ip,ir,il]=await Promise.all([octets('maison.png'),picture('maison_g.webp'),picture('maison_p.webp'),picture('maison_r.webp'),picture('maison_l.webp')]);if(v!==vie)return;await pause();
  const D=g.d,n=J.nv,m=J.ni;let b=0;const d16=(o,st,c)=>{let q=0;for(let i=0;i<n;i++){q=q+(D[b+i]|D[b+n+i]<<8)&65535;o[i*st+c]=q}b+=2*n},d8=(o,st,c)=>{let q=0;for(let i=0;i<n;i++){q=q+D[b+i]&255;o[i*st+c]=q}b+=n};
  const pos=new Uint16Array(n*4),uv=new Uint16Array(n*2),l2=new Uint16Array(n*2),nr=new Int8Array(n*4),lu=new Uint8Array(n*4);for(let c=0;c<3;c++){d16(pos,4,c);await image()}for(let c=0;c<2;c++){d16(uv,2,c);await image()}for(let c=0;c<2;c++){d16(l2,2,c);await image()}for(let c=0;c<3;c++)d8(nr,4,c);await image();for(let c=0;c<3;c++)d8(lu,4,c);await image();if(v!==vie)return;
  const ix=new Uint32Array(m);{let q=0;for(let i=0;i<m;i++){const z=D[b+i]|D[b+m+i]<<8|D[b+2*m+i]<<16;q+=z&1?-(z+1>>1):z>>1;ix[i]=q}}
  const fu=new Float32Array(n*2);let i=0;for(const[k,mt,po_,l,us]of J.prims)for(const e=i+k;i<e;i++){pos[i*4+3]=po_;nr[i*4+3]=mt;lu[i*4+3]=l;fu[i*2]=uv[i*2]/65535*us;fu[i*2+1]=uv[i*2+1]/65535*us}await pause();if(v!==vie)return;
  const A={position:new T.BufferAttribute(pos,4),norm:new T.BufferAttribute(nr,4),tu:new T.BufferAttribute(fu,2),l2:new T.BufferAttribute(l2,2,true),lu:new T.BufferAttribute(lu,4)},I=new T.BufferAttribute(ix,1),s=mobile?512:1024,tx=[];
  tx.push(await pile(ig,J.np[0],s,1));await pause();tx.push(await pile(ip,J.np[1],s/2,1));await pause();tx.push(await pile(ir,J.np[2],s/2,0));await pause();
  {const q=mobile?1024:2048,c=document.createElement('canvas'),d=new Uint8Array(q*q*16);c.width=c.height=q;const x=c.getContext('2d',{willReadFrequently:true});for(let k=0;k<4;k++){x.drawImage(il,0,k*2048,2048,2048,0,0,q,q);d.set(x.getImageData(0,0,q,q).data,k*q*q*4);await image()}c.width=c.height=0;tx.push(tab(d,q,4,1,0))}await pause();if(v!==vie){tx.forEach(t=>t.dispose());return}
  const V4=(f)=>J.mats.map(f),un={...u,qe:{value:J.e},ql:{value:new T.Vector3(...J.lo)},ma:{value:V4(k=>new T.Vector4(...k.c,k.ru))},mb:{value:V4(k=>new T.Vector4(k.t,k.r,k.rs,k.n==='miroir'?2:k.me))},me:{value:V4(k=>new T.Vector3(...k.e))},tg:{value:tx[0]},tp:{value:tx[1]},tr:{value:tx[2]},tl:{value:tx[3]}},NM=J.mats.length;
  const vs=`attribute vec4 norm,lu;attribute vec2 tu,l2;uniform float qe;uniform vec3 ql;uniform vec4 PO[${NP}];uniform vec4 ma[${NM}],mb[${NM}];uniform vec3 me[${NM}];varying vec3 vP,vN,vL,vH;varying vec2 vT,vU;flat varying vec4 vA,vB;flat varying vec4 vE;
  void main(){vec3 p=position*qe+ql,n=norm.xyz/127.;int d=int(position4w+.5);if(d>0&&PO[d].w>.5)p.xz+=PO[d].xy;else if(d>0){vec4 o=PO[d];float c=cos(o.z),s=sin(o.z);vec2 q=p.xz-o.xy;p.xz=o.xy+vec2(c*q.x+s*q.y,c*q.y-s*q.x);n.xz=vec2(c*n.x+s*n.z,c*n.z-s*n.x);}
   int m=int(norm.w+.5);vA=ma[m];vB=mb[m];vE=vec4(me[m],lu.w);vH=p;vP=(modelMatrix*vec4(p,1.)).xyz;vN=mat3(modelMatrix)*n;vL=lu.rgb/255.;vT=tu;vU=l2;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`.replace('attribute vec4 norm','attribute float position4w;attribute vec4 norm');
  // le quatrième nombre de la position est le numéro de porte
  const ib=new T.InterleavedBuffer(pos,4);A.position=new T.InterleavedBufferAttribute(ib,3,0);A.position4w=new T.InterleavedBufferAttribute(ib,1,3);
  const tete=`precision highp float;precision highp sampler2DArray;uniform sampler2DArray tg,tp,tr,tl;uniform float ex;uniform vec3 sunD,cp[${SB.length}],b0[${SB.length}],b1[${SB.length}];uniform samplerCube ${SB.map((_,k)=>'c'+k).join()};varying vec3 vP,vN,vL,vH;varying vec2 vT,vU;flat varying vec4 vA,vB,vE;\n#include <common>\n${SKY}
  void hors(){if(vH.x>${(W-DX-.015).toFixed(3)}||vH.z<${(-PR+.012).toFixed(3)})discard;}`;
  const mat=new T.ShaderMaterial({uniforms:un,vertexShader:vs,side:T.DoubleSide,fragmentShader:tete+`
  void main(){hors();vec3 V=normalize(cameraPosition-vP),g=normalize(vN);if(dot(g,V)<0.&&!gl_FrontFacing)g=-g;vec3 n=g,al=vA.rgb;float ro=vA.a,me=vB.w;
   if(vB.x>99.)al*=texture(tp,vec3(vT,vB.x-100.)).rgb;else if(vB.x>-.5)al*=texture(tg,vec3(vT,vB.x)).rgb;
   if(vB.y>-.5){vec3 m=texture(tr,vec3(vT,vB.y)).rgb*2.-1.;m.xy*=vec2(1.,-1.)*vB.z;vec3 a=dFdx(vP),b=dFdy(vP);vec2 s=dFdx(vT),t=dFdy(vT);vec3 x=cross(b,g),y=cross(g,a),tt=x*s.x+y*t.x,bb=x*s.y+y*t.y;float q=max(dot(tt,tt),dot(bb,bb)),k=q<1e-12?0.:inversesqrt(q)*sign(dot(cross(a,b),g));n=normalize(tt*k*m.x+bb*k*m.y+g*m.z);}
   vec3 e=vE.w>.5?texture(tl,vec3(vU,vE.w-1.)).rgb:vL*vL;e*=4.;
   // une joue de fenêtre sur deux est retournée et sans lumière dans le modèle : éclairage voisin
   if(!gl_FrontFacing)e=max(e,vec3(.34,.31,.27));
   // relief : la lumière vient surtout du haut et des fenêtres du sud
   vec3 L=normalize(vec3(.25,.75,.60));e*=clamp(1.+(dot(n,L)-dot(g,L))*1.15,.35,1.8);
   vec3 R=reflect(-V,n);float F=pow(1.-max(dot(n,V),0.),5.),l=dot(e,vec3(.3,.55,.15));vec3 amb=mix(e,vec3(l),.4)*mix(.55,1.45,smoothstep(-.6,.8,R.y))*mix(1.,.55+.9*smoothstep(-.2,.9,dot(R,normalize(vec3(.1,.15,1.)))),1.-ro);
   vec3 c=al*.5;if(me>1.5){${SB.map((_,k)=>`if(all(greaterThan(vP,b0[${k}]-.12))&&all(lessThan(vP,b1[${k}]+.12))){vec3 x=max((b1[${k}]-vP)/R,(b0[${k}]-vP)/R);c=textureCube(c${k},vP+R*min(x.x,min(x.y,x.z))-cp[${k}]).rgb*al;}`).join('else ')}}
   else{vec3 f0=mix(vec3(.04),al,min(me,1.));c=al*e*(1.-min(me,1.))+amb*(f0+(max(vec3(1.-ro),f0)-f0)*F)*(1.-ro*.75)*mix(.8,1.3,min(me,1.))+vE.rgb*.28;// faces extérieures des menuiseries, à l'ombre à l'est et au nord
    c*=ex*(1.-.62*smoothstep(.5,.8,g.x)*step(9.3,vH.x)-.5*smoothstep(.5,.8,-g.z)*step(6.3,-vH.z));}
   {float N=nuF(sunD);c*=mix(vec3(mix(.35,1.,jrF(sunD))),vec3(.25,.175,.115),N);}gl_FragColor=vec4(c,1.);}`});
  const vitre=new T.ShaderMaterial({uniforms:un,vertexShader:vs,side:T.DoubleSide,transparent:true,depthWrite:false,fragmentShader:tete+`
  void main(){hors();vec3 V=normalize(cameraPosition-vP),n=normalize(vN);if(dot(n,V)<0.)n=-n;vec3 R=reflect(-V,n);float F=.04+.96*pow(1.-max(dot(n,V),0.),5.);vec3 q=(inverse(modelM)*vec4(cameraPosition,1.)).xyz;bool ded=q.x>.3&&q.x<9.6&&q.z<-.3&&q.z>-6.8;vec3 c=ded?vec3(.55,.50,.44)*jrF(sunD):(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.62)*jrF(sunD));float a=ded?F*.55+.02:clamp(F*1.3+.10,0.,1.);gl_FragColor=vec4(c*(ded?1.:F*1.3/a),a);}`.replace('void main','uniform mat4 modelM;void main')});un.modelM={value:G.matrixWorld};
  O=[];for(const[s0,k,ve,nv]of J.lots){if(!k)continue;const mt=ve?vitre:mat,r=ve?3:0;const g=new T.BufferGeometry();for(const q in A)g.setAttribute(q,A[q]);g.setIndex(I);g.setDrawRange(s0,k);g.boundingSphere=new T.Sphere(new T.Vector3(5,7,-3.5),9);const e=new T.Mesh(g,mt);e.renderOrder=r;e.userData.nv=nv;e.layers.enable(5);O.push(e);G.add(e)}O.tx=tx;O.mats=[mat,vitre];
  for(const t of tx){ren.initTexture(t);await image();await image()}if(v!==vie){tx.forEach(t=>t.dispose());return}await prepare(G);if(v!==vie)return;sc.add(G);U.vrai(1);et=2;mir=0;M.ms=Math.round(performance.now()-t0);suj?.()}catch(e){console.warn('intérieur du 1798 indisponible',e);et=-1;setTimeout(()=>{if(et<0)et=0},15e3)}}
 function libere(){vie++;et=0;if(!O)return;sc.remove(G);U.vrai(0);for(const e of O){G.remove(e);e.geometry.dispose()}O.mats.forEach(m=>m.dispose());O.tx.forEach(t=>t.dispose());SB.forEach((_,k)=>{u['c'+k].value=null});cubes.forEach(c=>c&&c.dispose());cubes=[];O=null}
 // miroirs : la pièce est photographiée une fois, à l'arrivée
 let cubes=[];
 const miroirs=async()=>{const v=vie;for(const[k,[id,z0,z1]]of SB.entries()){await image();await image();if(v!==vie||et!==2||!O)return;const vis=O.map(q=>q.visible),nv=z0>5?1:0;for(const q of O)q.visible=q.userData.nv===nv;const r=J.pieces.find(p=>p.id===id).rectangles[0],c=[(r[0]+r[2])/2,(r[1]+r[3])/2],t=new T.WebGLCubeRenderTarget(k<2&&!mobile?512:256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),q=new T.CubeCamera(.05,30,t),w=monde(...c);cubes[k]=t;q.position.set(w[0],oy+z0+1.45,w[1]);q.children.forEach(e=>{e.layers.set(5)});q.updateMatrixWorld(true);const sv=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;const fo=sc.background,pa=ren.patient;ren.patient=false;q.update(ren,sc);ren.patient=pa;ren.shadowMap.autoUpdate=sv;sc.background=fo;u['c'+k].value=t.texture;u.cp.value[k].copy(q.position);const a=monde(r[0],r[3]),b=monde(r[2],r[1]);u.b0.value[k].set(Math.min(a[0],b[0]),oy+z0,Math.min(a[1],b[1]));u.b1.value[k].set(Math.max(a[0],b[0]),oy+z1,Math.max(a[1],b[1]));O.forEach((q,i)=>q.visible=vis[i])}};
 const M={col,G,po,u,monde,local,ms:0,get et(){return et},plafond(x,z,y){const[a]=local(x,z),h=y-oy;return oy+(h>8.3?11.37-Math.abs(a-5)*.43:h>5.4?8.47:5.55)},
  bascule(i,v){for(const k of[i,po[i].l])if(k>=0)po[k].v=v??1-po[k].v},
  action(){if(proche!=null){const p=po[proche];if(p.v){const[x,y]=local(S.x,S.z),b=p.b;if(x>b[0]-.3&&x<b[2]+.3&&y>b[1]-.3&&y<b[3]+.3)return ui.say('Écarte-toi de la porte pour la fermer',1800)}M.bascule(proche)}},
  charge:()=>et===2?Promise.resolve():new Promise(r=>{suj=()=>{suj=null;r()};if(!et)charge()}),libere,
  maj(dt,cam){const dx=cam.position.x-1496,dz=cam.position.z+1014.5,d=Math.hypot(dx,dz,(cam.position.y-1555)*.6);if(!et&&d<42)charge();else if(et&&et!==-1&&d>64)libere();
   if(et===2&&!mir&&d<14){mir=1;miroirs()}
   let bg=0;for(const p of po)if(p.k!==p.v){p.k=p.v>p.k?Math.min(p.v,p.k+dt/.45):Math.max(p.v,p.k-dt/.45);bg=1}if(bg){angles();bloque()}
   S.piece=null;S.toit=null;let pr=null;if(S.on&&S.pied){const[x,y]=local(S.x,S.z),z=S.y-oy;if(x>-1.6&&x<12.5&&y>-2&&y<9.6&&z>2.4){let b=1.55;po.forEach((p,i)=>{if(Math.abs(p.c[2]-z)>1)return;const e=Math.hypot(p.c[0]-x,p.c[1]-y),w=monde(p.c[0],p.c[1]),f=((w[0]-S.x)*Math.sin(S.yaw)+(w[1]-S.z)*Math.cos(S.yaw))/(e||1),q=e+(f<0?.5:0)-f*.25;if(q<b){b=q;pr=i}});
     if(x>.1&&x<9.72&&y>.1&&y<6.95&&z>2.7){S.toit=M.plafond;const nv=z>8.2?'combles':z>5.5?'n2':'n1';S.piece='Maison du 1798';for(const p of J.pieces)if((p.niveau===nv||nv==='n2'&&z>5.9&&p.niveau==='combles'&&0)&&p.rectangles.some(r=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])){S.piece=p.nom;break}}}}
   proche=et===2?pr:null;ui.porte(proche==null?null:po[proche].v?'Fermer la porte':'Ouvrir la porte');
   {const[a,b]=local(cam.position.x,cam.position.z),z=cam.position.y-oy,e=a>.2&&a<9.75&&b>.15&&b<6.9&&z>2.9?3.5:1.6;u.ex.value+=(e-u.ex.value)*(vu?Math.min(1,dt*4):1);vu=1;if(O){const h=z>5.65?1:0;for(const q of O)q.visible=e<3||q.userData.nv===h}}
   const ded=!!S.toit;if(ded&&prem==null){prem=!!S.first;if(!S.first)ui.vue(true)}else if(!ded&&prem!=null){if(S.on&&S.first!==prem)ui.vue(prem);prem=null}}};return M}
