// Réseau routier : champ de distance commun à toutes les voies, terrain terrassé, surface d'un seul tenant
import{W,H,RD,RN}from'./data.js';
const HS=24,HN=512;
export function field({PARK,PLACE,hRaw}){
 const CH=RD.map((a,k)=>{const p=[];for(let i=2;i<a.length;i+=4)p.push([a[i]/10,a[i+1]/10,a[i+2]/100,a[i+3]/100]);return{p,e:[a[0],a[1]],w:2*p.map(q=>q[3]).sort((x,y)=>x-y)[p.length>>1]}});
 let n=0;for(const c of CH)n+=c.p.length-1;
 const S=new Float64Array(n*10),SC=new Int32Array(n),SE=new Uint8Array(n),map=new Map(),put=(m,x0,x1,z0,z1,id)=>{for(let i=Math.floor((x0+W/2)/HS);i<=Math.floor((x1+W/2)/HS);i++)for(let j=Math.floor((z0+H/2)/HS);j<=Math.floor((z1+H/2)/HS);j++){const k=j*HN+i;let l=m.get(k);if(!l)m.set(k,l=[]);l.push(id)}};
 let k=0;CH.forEach((c,ci)=>{for(let i=1;i<c.p.length;i++,k++){const a=c.p[i-1],b=c.p[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||.01;S.set([a[0],a[1],dx,dz,1/(L*L),L,a[2],b[2]-a[2],a[3],b[3]-a[3]],k*10);SC[k]=ci;SE[k]=(i===1&&c.e[0]?1:0)|(i===c.p.length-1&&c.e[1]?2:0);
   put(map,Math.min(a[0],b[0])-27,Math.max(a[0],b[0])+27,Math.min(a[1],b[1])-27,Math.max(a[1],b[1])+27,k)}});
 // carrefours
 const nm=new Map();RN.forEach((p,i)=>put(nm,p[0]-12,p[0]+12,p[1]-12,p[1]+12,i));
 // places et parkings : même surface que la rue, posée sur le plan moyen du terrain
 const inP=(x,z,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>z!==r[j][1]>z&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k};
 const lots=[...PARK.map(r=>({r})),...PLACE.filter(([c,R])=>CH.some(h=>h.p.some(p=>Math.hypot(p[0]-c[0],p[1]-c[1])<R+2))).map(([c,R])=>({c,R}))],lm=new Map();lots.forEach((l,i)=>{const xs=l.r?l.r.map(p=>p[0]):[l.c[0]-l.R,l.c[0]+l.R],zs=l.r?l.r.map(p=>p[1]):[l.c[1]-l.R,l.c[1]+l.R],x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
  let s=[0,0,0,0,0,0,0,0,0],m=0;const ox=(x0+x1)/2,oz=(z0+z1)/2;for(let a=0;a<=14;a++)for(let b=0;b<=14;b++){const x=x0+(x1-x0)*a/14,z=z0+(z1-z0)*b/14;if(l.r?!inP(x,z,l.r):Math.hypot(x-ox,z-oz)>l.R)continue;const u=x-ox,v=z-oz,y=hRaw(x,z);m++;s[0]+=u;s[1]+=v;s[2]+=y;s[3]+=u*u;s[4]+=v*v;s[5]+=u*v;s[6]+=u*y;s[7]+=v*y}
  const uu=s[3]-s[0]*s[0]/m,vv=s[4]-s[1]*s[1]/m,uv=s[5]-s[0]*s[1]/m,uy=s[6]-s[0]*s[2]/m,vy=s[7]-s[1]*s[2]/m,D=uu*vv-uv*uv||1,A=(uy*vv-vy*uv)/D,B=(vy*uu-uy*uv)/D;l.f=(x,z)=>(s[2]-A*s[0]-B*s[1])/m+A*(x-ox)+B*(z-oz);put(lm,x0-27,x1+27,z0-27,z1+27,i)});
 const lsd=(l,x,z)=>{if(l.R)return Math.hypot(x-l.c[0],z-l.c[1])-l.R;const r=l.r;let d=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],b=r[i],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));d=Math.min(d,Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t))}return inP(x,z,r)?-d:d};
 const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
 // sd : distance au bord (négative sur la chaussée), y : altitude, c : écart signé à l'axe, w : demi-largeur, j : carrefour
 const Q={sd:1e3,y:0,c:0,w:0,j:0,dx:1,dz:0,ch:-1};
 const q=(x,z)=>{const key=Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS),l=map.get(key),m=lm.get(key);Q.sd=1e3;Q.w=0;Q.c=9;Q.j=0;Q.ch=-1;if(!l&&!m)return Q;
  let sw=0,sy=0,b1=1e9,b2=1e9,cb=1e9,bd=1e9,tot=1e3,cs=1e3,cur=-1;
  if(l)for(const s of l){const o=s*10,ax=x-S[o],az=z-S[o+1],dx=S[o+2],dz=S[o+3],t0=(ax*dx+az*dz)*S[o+4],t=t0<0?0:t0>1?1:t0,ex=ax-dx*t,ez=az-dz*t,d2=ex*ex+ez*ez,d=Math.sqrt(d2),h=S[o+8]+S[o+9]*t;let v=d-h;const L=S[o+5];
   if(t0<0&&SE[s]&1)v+=1.6*-t0*L;else if(t0>1&&SE[s]&2)v+=1.6*(t0-1)*L;
   if(SC[s]!==cur){if(cur>=0)tot=tot>900?cs:smin(tot,cs,3.4);if(cur>=0){if(cb<b2){b2=cb}if(b2<b1){const t=b1;b1=b2;b2=t}}cur=SC[s];cs=1e3;cb=1e9}if(v<cs)cs=v;if(d<cb&&v<1.5)cb=d;
   const w=L*(Math.exp(-d2/9)+1e-6/(1+d2*d2));sw+=w;sy+=w*(S[o+6]+S[o+7]*t);
   if(d<bd){bd=d;Q.c=(ax*dz-az*dx)/L>0?-d:d;Q.w=h;Q.dx=dx/L;Q.dz=dz/L;Q.ch=SC[s]}}
  if(cur>=0)tot=tot>900?cs:smin(tot,cs,3.4);if(cb<b2){b2=cb}if(b2<b1){const t=b1;b1=b2;b2=t}const amb=b2<1e8?Math.max(0,Math.min(1,1.6-(b2-b1)/1.6)):0;
  if(m)for(const i of m){const v=lsd(lots[i],x,z),g=Math.max(0,v+1),w=3*(Math.exp(-g*g/14)+1e-6/(1+g**4));tot=tot>900?v:smin(tot,v,2.5);sw+=w;sy+=w*lots[i].f(x,z);if(v<0&&bd>Q.w)Q.w=Math.max(0,Q.w*(1-(bd-Q.w)/1.2))}
  Q.sd=tot;Q.y=sy/sw;const nl=nm.get(key);if(nl)for(const i of nl){const d=Math.hypot(x-RN[i][0],z-RN[i][1]);Q.j=Math.max(Q.j,1-Math.max(0,Math.min(1,(d-3)/6)))}Q.j=Math.max(Q.j,amb);return Q};
 // terrassement : plat sous la route et ses accotements, talus au-delà
 const grade=(x,z,h)=>{const r=q(x,z);if(r.sd>14)return h;const t0=2.9,B=Math.max(3,Math.min(10.4,Math.abs(r.y-h)*2.3+2.4)),t=Math.max(0,Math.min(1,(r.sd-t0)/B)),k=t*t*(3-2*t);return(r.y-.24)*(1-k)+h*k};
 return{q,grade,CH,map,lots,inP}}
