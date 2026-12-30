// Réseau routier : champ de distance commun à toutes les voies, terrain terrassé, surface d'un seul tenant
import{W,H,RD,RN,IMG}from'./data.js';import{bourg}from'./rues.js';import{pave}from'./ruelles.js';import{devant}from'./devant.js';import{solDome}from'./dome_sol.js';import{zone,ignore,sol as solRampe}from'./rampe.js';import{PARVIS}from'./parvis.js';import{degage,DEG}from'./degage.js';export{DEG};
import{bord}from'./bords.js';
const HS=24,HN=512;
// côté d'un mur relevé (et la coupure de 20 m entre les deux murs de la route de l'ouest)
// [voie, côté, début, fin, recul du mur] ; poids 0 à 1, adouci sur 3 m aux deux bouts
const plate=r=>r.ch===27&&r.c<0&&r.sd>0&&r.sd<14&&r.s>1698&&r.s<1721?Math.min(1,(r.s-1698)/3,(1721-r.s)/3):0;
const derriereMur=r=>(r.ch===70||r.ch===92)&&r.sd>0&&r.sd<14&&(r.ch===70&&r.c>0&&r.s>1507&&r.s<1531?2:bord(r.ch,r.s,r.c>0?1:-1)==='w'?1:0);
export function field({PARK,PLACE,hRaw}){
 const CH=RD.map((a,k)=>{const p=[];for(let i=2;i<a.length;i+=4)p.push([a[i]/10,a[i+1]/10,a[i+2]/100,a[i+3]/100]);{const n=p.length,q=IMG.pi.h[k];let s=0;p.forEach((c,i)=>{if(i)s+=Math.hypot(c[0]-p[i-1][0],c[1]-p[i-1][1]);c[4]=s;c[5]=q?Math.min(c[3],q[i]/100):c[3]});
  // sinuosité lissée : 1 dans les virages où la ligne d'axe devient continue
  const K=p.map((c,i)=>{let a=i,b=i;while(a>0&&c[4]-p[a][4]<14)a--;while(b<n-1&&p[b][4]-c[4]<14)b++;const u=Math.atan2(c[1]-p[a][1],c[0]-p[a][0]),v=Math.atan2(p[b][1]-c[1],p[b][0]-c[0]);return a===i||b===i?0:Math.abs(Math.atan2(Math.sin(v-u),Math.cos(v-u)))/Math.max(8,(p[b][4]-p[a][4])/2)});p.forEach((c,i)=>{let m=0;for(let j=i;j>=0&&c[4]-p[j][4]<22;j--)m=Math.max(m,K[j]);for(let j=i;j<n&&p[j][4]-c[4]<22;j++)m=Math.max(m,K[j]);c[6]=m>1/75?1:0})}
  degage(p,IMG.la,k);return{p,e:[a[0],a[1]],w:2*p.map(q=>q[3]).sort((x,y)=>x-y)[p.length>>1]}});
 let n=0;for(const c of CH)n+=c.p.length-1;
 const S=new Float64Array(n*15),SC=new Int32Array(n),SE=new Uint8Array(n),map=new Map(),put=(m,x0,x1,z0,z1,id)=>{for(let i=Math.floor((x0+W/2)/HS);i<=Math.floor((x1+W/2)/HS);i++)for(let j=Math.floor((z0+H/2)/HS);j<=Math.floor((z1+H/2)/HS);j++){const k=j*HN+i;let l=m.get(k);if(!l)m.set(k,l=[]);l.push(id)}};
 let k=0;CH.forEach((c,ci)=>{for(let i=1;i<c.p.length;i++,k++){const a=c.p[i-1],b=c.p[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||.01;S.set([a[0],a[1],dx,dz,1/(L*L),L,a[2],b[2]-a[2],a[3],b[3]-a[3],a[4],a[5],b[5]-a[5],a[6],b[6]-a[6]],k*15);SC[k]=ci;SE[k]=(i===1&&c.e[0]?1:0)|(i===c.p.length-1&&c.e[1]?2:0);
   put(map,Math.min(a[0],b[0])-27,Math.max(a[0],b[0])+27,Math.min(a[1],b[1])-27,Math.max(a[1],b[1])+27,k)}});
 // carrefours
 const nm=new Map();RN.forEach((p,i)=>put(nm,p[0]-12,p[0]+12,p[1]-12,p[1]+12,i));
 // places et parkings : même surface que la rue, posée sur le plan moyen du terrain
 const inP=(x,z,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>z!==r[j][1]>z&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k};
 const lots=[...PARK.map(r=>({r})),...PARVIS.map(r=>({r,pv:1})),...PLACE.filter(([c,R])=>CH.some(h=>h.p.some(p=>Math.hypot(p[0]-c[0],p[1]-c[1])<R+2))).map(([c,R])=>({c,R}))],lm=new Map();lots.forEach((l,i)=>{const xs=l.r?l.r.map(p=>p[0]):[l.c[0]-l.R,l.c[0]+l.R],zs=l.r?l.r.map(p=>p[1]):[l.c[1]-l.R,l.c[1]+l.R],x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
  let s=[0,0,0,0,0,0,0,0,0],m=0;const ox=(x0+x1)/2,oz=(z0+z1)/2;for(let a=0;a<=14;a++)for(let b=0;b<=14;b++){const x=x0+(x1-x0)*a/14,z=z0+(z1-z0)*b/14;if(l.r?!inP(x,z,l.r):Math.hypot(x-ox,z-oz)>l.R)continue;const u=x-ox,v=z-oz,y=l.pv?devant(x,z,hRaw(x,z)):hRaw(x,z);m++;s[0]+=u;s[1]+=v;s[2]+=y;s[3]+=u*u;s[4]+=v*v;s[5]+=u*v;s[6]+=u*y;s[7]+=v*y}
  const uu=s[3]-s[0]*s[0]/m,vv=s[4]-s[1]*s[1]/m,uv=s[5]-s[0]*s[1]/m,uy=s[6]-s[0]*s[2]/m,vy=s[7]-s[1]*s[2]/m,D=uu*vv-uv*uv||1,A=(uy*vv-vy*uv)/D,B=(vy*uu-uy*uv)/D;l.f=(x,z)=>(s[2]-A*s[0]-B*s[1])/m+A*(x-ox)+B*(z-oz);if(l.r&&l.r[0].length>2){const[a,,b]=l.r,ux=b[0]-a[0],uz=b[1]-a[1],n=ux*ux+uz*uz;l.f=(x,z)=>a[2]+(b[2]-a[2])*((x-a[0])*ux+(z-a[1])*uz)/n}put(lm,x0-27,x1+27,z0-27,z1+27,i)});
 const lsd=(l,x,z)=>{if(l.R)return Math.hypot(x-l.c[0],z-l.c[1])-l.R;const r=l.r;let d=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],b=r[i],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));d=Math.min(d,Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t))}return inP(x,z,r)?-d:d};
 const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
 // sd : distance au bord (négative sur la chaussée), y : altitude, c : écart signé à l'axe, w : demi-largeur, j : carrefour
 const Q={sr:1e3,sd:1e3,y:0,c:0,w:0,j:0,dx:1,dz:0,ch:-1,s:0,hr:0,k:0};
 // cases en tableaux simples ; l'exponentielle est sautée quand elle est sous la précision du calcul
 const cases=m=>{const a=new Array(HN*HN).fill(null);for(const[k,l]of m)a[k]=l;return a},aM=cases(map),aL=cases(lm),aN=cases(nm);
 const q=(x,z)=>{const key=Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS),l=aM[key],m=aL[key];Q.sd=Q.sr=1e3;Q.w=0;Q.c=9;Q.j=0;Q.ch=-1;Q.s=0;Q.hr=0;Q.k=0;if(!l&&!m)return Q;const ZR=zone(x,z);if(ZR&&ZR.c>1&&ZR.sd>=0){Q.sd=Q.sr=ZR.c===3?1e3:ZR.sd;Q.y=ZR.y;return Q}
  let sw=0,sy=0,b1=1e9,b2=1e9,cb=1e9,bd=1e9,tot=1e3,cs=1e3,cur=-1,B=-1,Bt=0,Bh=0;
  if(l)for(let i=0,n=l.length;i<n;i++){const s=l[i];if(ZR&&ignore(ZR,SC[s]))continue;const o=s*15,ax=x-S[o],az=z-S[o+1],dx=S[o+2],dz=S[o+3],t0=(ax*dx+az*dz)*S[o+4],t=t0<0?0:t0>1?1:t0,ex=ax-dx*t,ez=az-dz*t,d2=ex*ex+ez*ez,d=Math.sqrt(d2),h=S[o+8]+S[o+9]*t,L=S[o+5],e=SE[s],c=SC[s];let v=d-h;
   if(t0<0&&e&1)v+=1.6*-t0*L;else if(t0>1&&e&2)v+=1.6*(t0-1)*L;
   if(c!==cur){if(cur>=0){tot=tot>900?cs:smin(tot,cs,3.4);if(cb<b2)b2=cb;if(b2<b1){const t=b1;b1=b2;b2=t}}cur=c;cs=1e3;cb=1e9}if(v<cs)cs=v;if(d<cb&&v<1.5)cb=d;
   const w=L*((d2>700?0:Math.exp(-d2/9))+1e-6/(1+d2*d2));sw+=w;sy+=w*(S[o+6]+S[o+7]*t);
   if(d<bd){bd=d;B=s;Bt=t;Bh=h}}
  if(B>=0){const o=B*15,L=S[o+5],dx=S[o+2],dz=S[o+3];Q.c=((x-S[o])*dz-(z-S[o+1])*dx)/L>0?-bd:bd;Q.w=Bh;Q.dx=dx/L;Q.dz=dz/L;Q.ch=SC[B];Q.s=S[o+10]+L*Bt;Q.hr=S[o+11]+S[o+12]*Bt;Q.k=S[o+13]+S[o+14]*Bt}
  if(cur>=0)tot=tot>900?cs:smin(tot,cs,3.4);if(cb<b2){b2=cb}if(b2<b1){const t=b1;b1=b2;b2=t}const amb=b2<1e8?Math.max(0,Math.min(1,1.6-(b2-b1)/1.6)):0;
  let sr=tot;if(m)for(const i of m){const pv=lots[i].pv,v=lsd(lots[i],x,z)-(pv?2*Math.max(0,Math.min(1,1-(bd-Bh)/2.5)):0),g=Math.max(0,v+1),w=3*(Math.exp(-g*g/14)+1e-6/(1+g**4));tot=tot>900?v:smin(tot,v,2.5);if(!pv)sr=sr>900?v:smin(sr,v,2.5);sw+=w;sy+=w*lots[i].f(x,z);if(!pv&&v<0&&bd>Q.w)Q.w=Math.max(0,Q.w*(1-(bd-Q.w)/1.2))}
  if(ZR)tot=Math.max(tot,.66-Math.abs(ZR.k));Q.sd=tot;Q.sr=sr;Q.y=sw?sy/sw:ZR?ZR.y:0;const nl=aN[key];if(nl)for(const i of nl){const d=Math.hypot(x-RN[i][0],z-RN[i][1]);Q.j=Math.max(Q.j,1-Math.max(0,Math.min(1,(d-3)/6)))}Q.j=Math.max(Q.j,amb);return Q};
 // altitude de l'avenue au pied du mur de la rampe
 const avenue=(x,z)=>{let b=1e9,y=0;for(const p of CH[17].p){const d=(p[0]-x)**2+(p[1]-z)**2;if(d<b){b=d;y=p[2]}}{let d1=1e9;const p=CH[17].p;for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],ex=c[0]-a[0],ez=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1))),d=Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t);if(d<d1){d1=d;y=a[2]+(c[2]-a[2])*t}}}return y-.12};
 // terrassement : plat sous la route et ses accotements, talus au-delà
 const grade=(x,z,h,fin)=>{const DO=solDome(x,z,h);if(DO!==null)return DO;const ZR=zone(x,z);if(ZR){const c=ZR.c,d=ZR.k;if(c>1||d<.9){const u=c===1||d>-.85?avenue(x,z):0;return solRampe(x,z,h,u)}}return grade0(x,z,h,fin)};
 const grade0=(x,z,h,fin)=>{h=devant(x,z,h);const r=q(x,z);if(r.sd>14)return h;const pa_=fin&&r.ch===119&&pave(x,z),bg=bourg(x,z)*Math.max(0,Math.min(1,(r.w-2.2)/.5)),mu=!fin&&derriereMur(r),pl=fin?0:plate(r),t0=mu?mu>1?1.6:3.6:(fin?.7:2.9)+(fin?1.6:0)*bg,ty=pa_?r.y+.02:r.y-.24+(pl?pl*Math.min(1,r.sd/2.2)*Math.min(Math.max(0,h-r.y+.24),.6+.7*Math.max(0,Math.min(1,(1709-r.s)/8))):0)+.30*bg*(fin?Math.max(0,Math.min(1,(r.sd-.75)/.9)):0),B=mu?mu>1?1.5:2.2:fin?Math.max(1,Math.min(3,Math.abs(r.y-h)*.7+.8)):Math.max(3,Math.min(10.4-6.4*(x>2700?bourg(x,z):0),Math.abs(r.y-h)*2.3+2.4)),t=Math.max(0,Math.min(1,(r.sd-t0-(3.2-t0)*pl)/(B+(1.1-B)*pl))),k=t*t*(3-2*t);return ty*(1-k)+h*k};
 const pv=(x,z)=>{const m=lm.get(Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS));return!!m&&m.some(i=>lots[i].pv&&lsd(lots[i],x,z)<3)};
 const near=(x,z)=>{const k=Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS);return map.has(k)||lm.has(k)};
 return{q,pv,grade,CH,map,lots,inP,near}}
