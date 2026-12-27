import*as T from'three';import{sun}from'./gfx.js';
const NZ=`varying vec3 vP;varying vec4 vR;uniform sampler2D no,sn;uniform vec3 sunD;uniform mat3 normalMatrix;float gWet,gSnow;`;
const head=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aR;varying vec3 vP;varying vec4 vR;varying vec3 vNw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vR=aR;vNw=normal;')};
export function roadMats(tx){
 // chaussée : enrobé, passages de roues, sel, neige tassée qui gagne vers les bords
 const road=new T.MeshLambertMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:-1.5,polygonOffsetUnits:-3});
 road.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;'+NZ).replace('#include <map_fragment>',`
 float dd=length(vViewPosition),W=vR.z,near=1.-smoothstep(45.,190.,dd);
 vec3 n0=texture2D(no,vP.xz/63.).rgb,n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb,n4=texture2D(no,vP.zx/.31).rgb;
 float two=smoothstep(2.15,2.5,W),lot=1.-smoothstep(.2,1.1,W);
 float x=abs(abs(vR.y)-two*W*.5)-.74;float tr=exp(-x*x/.14)*(1.-lot);tr=mix(tr,.55,vR.w);tr=mix(.5,tr,near);
 float bare=mix(mix(.34+.44*tr,.80+.18*tr,two),.52,lot);bare+=.10*vR.w;
 float nm=n0.g*.22+n1.r*.30+n2.g*.28+n3.r*.20;
 float e=1.-smoothstep(.05,.95,vR.x+(n2.r-.5)*1.1+(n3.g-.5)*.5);
 float cov=(1.-bare)*.95+nm*.75+e*.55-.10*n1.b;gSnow=smoothstep(.56,.74,cov);
 float slush=smoothstep(.44,.60,cov)*(1.-gSnow);
 vec3 as=mix(vec3(.050,.053,.058),vec3(.112,.113,.115),clamp(n1.g*.55+n2.b*.45,0.,1.));as*=mix(1.,.62+.76*n4.g,near)*(.86+.28*n3.b);
 as=mix(as,vec3(.185,.187,.19),smoothstep(.50,.72,n0.b*.6+n2.r*.4)*.55); // voile de sel
 as*=1.-.18*tr*two;
 gWet=smoothstep(.42,.62,n0.r*.55+n1.b*.45)*(1.-gSnow);as*=1.-.42*gWet;
 vec3 sc=mix(vec3(.60,.63,.68),vec3(.83,.86,.91),clamp(n2.b*.5+n3.r*.5+e*.35,0.,1.));sc*=1.-.16*tr*(1.-e);sc=mix(sc,vec3(.50,.485,.46),.30*tr*two);
 diffuseColor.rgb=mix(as,vec3(.30,.305,.31)*(.7+.6*n3.g),slush*.75);diffuseColor.rgb=mix(diffuseColor.rgb,sc,gSnow);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 a=(texture2D(sn,vP.xz/2.3).rg-.5)*(.10+.75*gSnow)*(1.-gWet*.8)*(1.-smoothstep(20.,120.,dd));normal=normalize(normalMatrix*normalize(vNw+vec3(-a.x,0.,-a.y)));}`)
  .replace('#include <opaque_fragment>',`
 {vec3 V=normalize(vViewPosition),S=normalize((viewMatrix*vec4(sunD,0.)).xyz),Hh=normalize(V+S);float L=clamp(reflectedLight.directDiffuse.g*6.,0.,1.),F=pow(1.-max(dot(normal,V),0.),5.);
 outgoingLight+=vec3(1.,.92,.80)*pow(max(dot(normal,Hh),0.),mix(22.,140.,gWet))*mix(.05,1.1,gWet)*L*(1.-gSnow)+vec3(.42,.56,.78)*F*mix(.10,.55,gWet)*(1.-gSnow);}
#include <opaque_fragment>`)};
 // congères
 const bank=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide});
 bank.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;'+NZ).replace('#include <map_fragment>',`
 float dd=length(vViewPosition);vec3 n2=texture2D(no,vP.xz/5.1).rgb,n3=texture2D(no,vP.xz/.9+vP.y*.7).rgb;
 float d=vR.x*smoothstep(.25,.75,n2.r*.5+n3.g*.5+vR.x*.35);diffuseColor.rgb=mix(vec3(.875,.905,.955),vec3(.40,.385,.36),d*.8)*(.93+.12*n3.r);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 N=normalize(vNw);vec2 a=(texture2D(sn,vP.xz/1.9+vP.y*.3).rg-.5)*1.5+(texture2D(sn,vP.zx/6.1).rg-.5)*1.1;a*=1.-smoothstep(25.,160.,dd);normal=normalize(normalMatrix*normalize(N+vec3(-a.x,0.,-a.y)));}`)};
 // peinture usée
 const paint=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-8});
 paint.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;'+NZ).replace('#include <map_fragment>',`
 float dd=length(vViewPosition);vec3 n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb,n4=texture2D(no,vP.zx/.31).rgb;
 diffuseColor.rgb=vec3(.62,.625,.62)*(.8+.35*n3.b);diffuseColor.a=smoothstep(.70,.40,n1.r*.3+n2.g*.35+n3.r*.35)*(.55+.5*n4.g)*(1.-smoothstep(170.,420.,dd))*.9;`)};
 return{road,bank,paint}}

export function buildRoads({RF,O,sc,G,tx,hAt,P,inside,rnd,mobile,dummy,paintG,mergeGeometries,parkSpots,W,H,RN,litAt,shade}){
 const M=roadMats(tx),ST=mobile?2:1.5,q=RF.q;
 const vil=[[...O.places[0].p,1150],[...O.places[1].p,520],[...O.places[2].p,560]],inV=(x,z)=>vil.some(v=>Math.hypot(x-v[0],z-v[1])<v[2]);
 // bâtiments proches, par cases
 const bm=new Map(),BS=30;for(const b of O.builds){const xs=b.r.map(p=>p[0]),zs=b.r.map(p=>p[1]);for(let i=Math.floor((Math.min(...xs)-8)/BS);i<=Math.floor((Math.max(...xs)+8)/BS);i++)for(let j=Math.floor((Math.min(...zs)-8)/BS);j<=Math.floor((Math.max(...zs)+8)/BS);j++){const k=i*9999+j;let l=bm.get(k);if(!l)bm.set(k,l=[]);l.push(b.r)}}
 const bd=(x,z)=>{const l=bm.get(Math.floor(x/BS)*9999+Math.floor(z/BS));let d=8;if(l)for(const r of l){if(RF.inP(x,z,r))return-1;for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));d=Math.min(d,Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t))}}return d};
 const walk=(c,step,f,o=0)=>{let acc=o;for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;for(let d=step-acc;d<=L;d+=step){const t=d/L;f(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/L,(b[1]-a[1])/L,a[3]+(b[3]-a[3])*t)}acc=(acc+L)%step}};
 /* voitures garées le long des rues, hors chaussée */
 const pk=new Map(),pkey=(x,z)=>Math.floor(x/8)*9999+Math.floor(z/8);
 for(const c of RF.CH)for(const s of[-1,1])walk(c,6.2,(x,z,ux,uz,h)=>{if(!inV(x,z)||rnd()>.055)return;const o=h+1.12,X=x-uz*o*s,Z=z+ux*o*s,r=q(X,Z);if(r.sd<.85||r.sd>1.5||r.j>0||bd(X,Z)<1.5||bd(X+ux*2,Z+uz*2)<1.1||bd(X-ux*2,Z-uz*2)<1.1)return;const p=[X,Z];parkSpots.push([p,Math.atan2(ux,uz)+(s>0?0:Math.PI)]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=pkey(X+a*8,Z+b*8);let l=pk.get(k);if(!l)pk.set(k,l=[]);l.push(p)}},s*1.5+1.5);
 /* surface d'un seul tenant : découpe exacte du bord sur une grille fine */
 const HS=24,N=Math.round(HS/ST),st=HS/N,F=N+3,val=new Float64Array(F*F*6),edges=new Map(),tiles=new Map();let nTri=0;
 for(const key of new Set([...RF.map.keys()])){const ci=key%512,cj=Math.floor(key/512),x0=ci*HS-W/2,z0=cj*HS-H/2;if(!inside(x0+12,z0+12,16)||q(x0+12,z0+12).sd>17.5)continue;
  let any=false;for(let j=0;j<F;j++)for(let i=0;i<F;i++){const r=q(x0+(i-1)*st,z0+(j-1)*st),o=(j*F+i)*6;val[o]=r.sd;val[o+1]=r.y;val[o+2]=r.c;val[o+3]=r.w;val[o+4]=r.j;if(r.sd<0)any=true}if(!any)continue;
  const tk=(cj/16|0)*99+(ci/16|0);let t=tiles.get(tk);if(!t)tiles.set(tk,t={pos:[],nor:[],col:[],aR:[],idx:[]});const id=new Map();
  const base=(i,j)=>(j+1)*F+i+1,nrm=(i,j)=>{const g=(a,b)=>val[base(a,b)*6+1],gx=(g(i-1,j)-g(i+1,j))/(2*st),gz=(g(i,j-1)-g(i,j+1))/(2*st),l=Math.hypot(gx,1,gz);return[gx/l,1/l,gz/l]};
  const push=(x,y,z,n,a)=>{t.pos.push(x,y,z);t.nor.push(...n);t.col.push(...shade(litAt(x,z)));t.aR.push(...a);return t.pos.length/3-1};
  const vtx=(i,j)=>{const k=j*1000+i;let v=id.get(k);if(v===undefined){const o=base(i,j)*6;v=push(x0+i*st,val[o+1],z0+j*st,nrm(i,j),[-val[o],val[o+2],val[o+3],val[o+4]]);id.set(k,v)}return v};
  const cut=(i,j,e)=>{ // e=0 : arête vers +x ; e=1 : vers +z
   const k=1e6+e*1e6+j*1000+i;let v=id.get(k);if(v!==undefined)return v;const i2=i+(e?0:1),j2=j+(e?1:0),a=base(i,j)*6,b=base(i2,j2)*6,f=val[a]/(val[a]-val[b]),m=n=>val[a+n]+(val[b+n]-val[a+n])*f,n1=nrm(i,j),n2=nrm(i2,j2),x=x0+(i+(e?0:f))*st,z=z0+(j+(e?f:0))*st;
   v=push(x,m(1),z,n1.map((u,q)=>u+(n2[q]-u)*f),[0,val[a]<0?val[a+2]:val[b+2],val[a]<0?val[a+3]:val[b+3],m(4)]);id.set(k,v);return v};
  const gk=(i,j,e)=>((cj*N+j)*20000+ci*N+i)*2+e,GP=(i,j,e)=>{const v=cut(i,j,e),p=t.pos;return[p[v*3],p[v*3+1],p[v*3+2]]},seg=(A,B)=>{for(const[u,w]of[[A,B],[B,A]]){const k=gk(...u);let l=edges.get(k);if(!l)edges.set(k,l={p:GP(...u),n:[]});l.n.push(gk(...w))}};
  const tri=(a,b,c)=>{t.idx.push(a,b,c);nTri++};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=(a,b)=>val[base(i+a,j+b)*6]<0?1:0,A=s(0,0),B=s(1,0),C=s(1,1),D=s(0,1),m=A|B<<1|C<<2|D<<3;if(!m)continue;
   if(m===15){const a=vtx(i,j),b=vtx(i+1,j),c=vtx(i+1,j+1),d=vtx(i,j+1);tri(a,d,b);tri(b,d,c);continue}
   // parcours du tour de la case, sommets intérieurs et points de coupe
   const cor=[[A,()=>vtx(i,j)],[B,()=>vtx(i+1,j)],[C,()=>vtx(i+1,j+1)],[D,()=>vtx(i,j+1)]],eg=[[i,j,0],[i+1,j,1],[i,j+1,0],[i,j,1]],ring=[],cr=[];
   if(m===5||m===10){for(let k=0;k<4;k++)if(cor[k][0]){const p=eg[(k+3)%4],n=eg[k];const a=cut(...p),b=cor[k][1](),c=cut(...n);tri(c,b,a);seg(p,n)}continue}
   for(let k=0;k<4;k++){if(cor[k][0])ring.push(cor[k][1]());if(cor[k][0]!==cor[(k+1)%4][0]){ring.push(cut(...eg[k]));cr.push(eg[k])}}
   for(let k=1;k<ring.length-1;k++)tri(ring[0],ring[k+1],ring[k]);if(cr.length===2)seg(cr[0],cr[1])}}
 const mesh=(t,m,sh)=>{const g=new T.BufferGeometry();for(const[k,a,n]of[['position',t.pos,3],['normal',t.nor,3],['color',t.col,3],['aR',t.aR,4]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));g.setIndex(t.idx);const o=new T.Mesh(g,m);o.receiveShadow=true;if(sh)o.castShadow=false;sc.add(o);return o};
 M.road.vertexColors=M.bank.vertexColors=M.paint.vertexColors=true;
 // la teinte d'ombre du relief est appliquée après la couleur
 for(const t of tiles.values())mesh(t,M.road);
 /* congères le long du bord extérieur, interrompues devant les façades, les voitures et les entrées */
 const vn=(x,z,s)=>{const h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+s)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
 const done=new Set(),bt=new Map(),SP=mobile?3.6:2.4;let bankKm=0;
 const grad=(x,z)=>{const e=.7,gx=q(x+e,z).sd-q(x-e,z).sd,gz=q(x,z+e).sd-q(x,z-e).sd,l=Math.hypot(gx,gz)||1;return[gx/l,gz/l]};
 const chain=(s0)=>{const l=[s0];done.add(s0);for(const dir of[0,1]){let c=s0;for(;;){const n=edges.get(c).n.find(k=>!done.has(k));if(n===undefined)break;done.add(n);dir?l.unshift(n):l.push(n);c=n}}const cl=l.length>3&&edges.get(l[0]).n.includes(l.at(-1));if(cl)l.push(l[0]);return l};
 const starts=[...edges.keys()].filter(k=>edges.get(k).n.length===1).concat([...edges.keys()]);
 for(const s0 of starts){if(done.has(s0))continue;const p=chain(s0).map(k=>edges.get(k).p),L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][2]-p[i-1][2]));const len=L.at(-1);if(len<3)continue;bankKm+=len/1000;const n=Math.max(2,Math.round(len/SP));let k=0,pr=null;
  for(let i=0;i<=n;i++){const d=len*i/n;while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]),A=p[k],B=p[k+1],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f,g=grad(x,z),r=q(x,z),w=r.w,lot=w<1,v=inV(x,z);
   let h=(lot?.75:w>2.4?.62:.40)*(.45+.9*vn(x/6.5,z/6.5,1)+.35*vn(x/1.9,z/1.9,2))*(v?.85:1.1);const D=bd(x+g[0]*1.3,z+g[1]*1.3),dG=bd(x+g[0]*4,z+g[1]*4);let wd=1;
   if(D<1.7){const u=Math.max(0,(D-.3)/1.4);h*=u;wd=.25+.75*u}else if(dG<4.5&&vn(x/5,z/5,7)>.56)h*=.12;
   const pl=pk.get(pkey(x,z));if(pl&&pl.some(c=>Math.hypot(c[0]-x-g[0]*1.1,c[1]-z-g[1]*1.1)<3.2))h=.03;
   const O5=[[-.34,.015,.9],[.02,h*.55+.02,.75],[.42*wd,h*.98,.22],[1.0*wd,h*.92,0],[1.75*wd,h*.42,0],[2.7*wd,-1,0]];
   const st5=O5.map(([o,u,dirt])=>{const X=x+g[0]*o,Z=z+g[1]*o;return[X,u<-.5?hAt(X,Z)-.22:o>1.2?Math.max(hAt(X,Z)+.13,y-.10+u*.9):y+u,Z,dirt*(w>1.9||lot?1:.55)]});
   const tk=(Math.floor((z+H/2)/384))*99+Math.floor((x+W/2)/384);if(pr&&pr.tk!==tk)pr=null===pr?null:{tk,b:add(tk,pr.s,pr.nn)};
   // normales le long du profil
   const nn=st5.map((c,m)=>{const a=st5[Math.max(0,m-1)],b=st5[Math.min(5,m+1)],du=Math.hypot(b[0]-a[0],b[2]-a[2])||.1,sl=(b[1]-a[1])/du,l=Math.hypot(sl,1);return[-g[0]*sl/l,1/l,-g[1]*sl/l]});
   const b=add(tk,st5,nn);if(pr){const t=bt.get(tk);for(let m=0;m<5;m++){const a=pr.b+m,c=b+m;t.idx.push(a,c,a+1,a+1,c,c+1)}}pr={tk,b,s:st5,nn}}}
 function add(tk,s,nn){let t=bt.get(tk);if(!t)bt.set(tk,t={pos:[],nor:[],col:[],aR:[],idx:[]});const b=t.pos.length/3;s.forEach((c,m)=>{t.pos.push(c[0],c[1],c[2]);t.nor.push(...nn[m]);t.col.push(...shade(litAt(c[0],c[2])));t.aR.push(c[3],0,0,0)});return b}
 for(const t of bt.values())mesh(t,M.bank);
 /* marquage */
 const pt={pos:[],nor:[],col:[],aR:[],idx:[]},strip=(pts,w)=>{let b0=-1;pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,k=pt.pos.length/3;for(const s of[-1,1]){const X=p[0]+nx*w*s/2,Z=p[1]+nz*w*s/2;pt.pos.push(X,q(X,Z).y+.018,Z);pt.nor.push(0,1,0);pt.col.push(...shade(litAt(X,Z)));pt.aR.push(0,0,0,0)}if(i)pt.idx.push(k-2,k-1,k,k,k-1,k+1)})};
 const cross=[];
 for(const c of RF.CH){let d=0;const S=[];walk(c,1.5,(x,z,ux,uz,h)=>S.push([x,z,ux,uz,h]));const ok=S.map(s=>s[4]>2.35&&q(s[0],s[1]).j<=0),E=S.map(s=>s[4]>2.85);
  for(let i=0;i+2<S.length;i++){const m=i%9;if(m===0&&ok[i]&&ok[i+2])strip([S[i],S[i+1],S[i+2]],.13);if(i%4===0&&ok[i]&&ok[i+2]&&E[i]&&E[i+2])for(const s of[-1,1])strip([0,1,2].map(k=>{const v=S[i+k];return[v[0]-v[3]*(v[4]-.42)*s,v[1]+v[2]*(v[4]-.42)*s]}),.15)}
  // passages piétons dans les bourgs
  for(let i=4;i<S.length-4;i++){const s=S[i],near=q(s[0],s[1]);if(!ok[i]||ok[i-1]&&ok[i+1]||!inV(s[0],s[1]))continue;const v=ok[i-1]?S[i-1]:S[i+1],[x,z,ux,uz,h]=v;if(bd(x-uz*7,z+ux*7)>7&&bd(x+uz*7,z-ux*7)>7)continue;if(cross.some(p=>Math.hypot(p[0]-x,p[1]-z)<55))continue;cross.push([x,z]);
   for(let o=-h+.55;o<=h-.5;o+=1.0){const X=x-uz*o,Z=z+ux*o;strip([[X-ux*1.4,Z-uz*1.4],[X,Z],[X+ux*1.4,Z+uz*1.4]],.5)}}
  // cédez-le-passage au débouché sur une voie plus importante
  for(const e of[0,1]){if(!c.e[e])continue;const l=e?c.p.slice().reverse():c.p;let acc=0;for(let i=1;i<l.length&&acc<14;i++){const a=l[i-1],b=l[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let hit=false;for(let t=0;t<L;t+=.4){const x=a[0]+(b[0]-a[0])*t/L,z=a[1]+(b[1]-a[1])*t/L;let on=false;for(const o of RF.CH){if(o===c||o.w<4.9)continue;for(let k=1;k<o.p.length;k++){const A=o.p[k-1],B=o.p[k];if(Math.abs(A[0]-x)>14||Math.abs(A[1]-z)>14)continue;const ex=B[0]-A[0],ez=B[1]-A[1],u=Math.max(0,Math.min(1,((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez)));if(Math.hypot(x-A[0]-ex*u,z-A[1]-ez*u)<A[3]+.75)on=true}}
     if(!on){if(acc+t<1.2||a[3]<1.9){hit=true;break}const ux=-(b[0]-a[0])/L,uz=-(b[1]-a[1])/L,h=a[3];for(let o=.25;o<h-.3;o+=1){const X=x-uz*o,Z=z+ux*o,X2=x-uz*(o+.5),Z2=z+ux*(o+.5);strip([[X,Z],[X2,Z2]],.45)}hit=true;break}}if(hit)break;acc+=L}}}
 if(pt.idx.length)mesh(pt,M.paint);
 /* glissières côté vide, jalons à neige, éclairage public */
 const rail={pos:[],nor:[],idx:[]},posts=[],sticks=[],lamps=[];
 for(const c of RF.CH){if(c.w<4.6)continue;for(const s of[-1,1]){let run=[];const flush=()=>{if(run.length>=5){const b=rail.pos.length/3;run.forEach((r,i)=>{const pf=[[0,.42],[.07,.50],[.01,.57],[.07,.64],[0,.72]];pf.forEach(([o,y])=>{rail.pos.push(r.x+r.nx*o,r.y+y+.12,r.z+r.nz*o);rail.nor.push(r.nx*.9,.3,r.nz*.9)});if(i){for(let k=0;k<4;k++){const a=b+(i-1)*5+k,d=a+5;rail.idx.push(a,d,a+1,a+1,d,d+1)}}if(!(i%2))posts.push([r.x-r.nx*.10,r.y,r.z-r.nz*.10])})}run=[]};
   walk(c,2.5,(x,z,ux,uz,h)=>{if(h<2.2)return flush();const nx=-uz*s,nz=ux*s,X=x+nx*(h+.62),Z=z+nz*(h+.62),r=q(X,Z);if(r.sd<.3||r.j>0||!inside(X,Z,20)||bd(X,Z)<2)return flush();const y=r.y,dp=y-Math.min(hAt(x+nx*(h+9),z+nz*(h+9)),hAt(x+nx*(h+12),z+nz*(h+12)));if(dp>(inV(x,z)?3.4:2.3))run.push({x:X,z:Z,y,nx:-nx,nz:-nz});else flush()});flush()}
  walk(c,24,(x,z,ux,uz,h)=>{if(inV(x,z))return;for(const s of[-1,1]){const X=x-uz*(h+1.05)*s,Z=z+ux*(h+1.05)*s,r=q(X,Z);if(r.sd>.6&&r.j<=0&&inside(X,Z,16))sticks.push([X,r.y,Z])}})}
 for(const c of RF.CH){let sd=1;walk(c,27,(x,z,ux,uz,h)=>{if(!inV(x,z)||h<1.9)return;for(const s of[sd,-sd]){const X=x-uz*(h+.75)*s,Z=z+ux*(h+.75)*s,r=q(X,Z);if(r.sd<.45||r.j>0||bd(X,Z)<.5||lamps.some(l=>Math.hypot(l[0]-X,l[2]-Z)<19)||parkSpots.some(p=>Math.hypot(p[0][0]-X,p[0][1]-Z)<2.7))continue;if(bd(X,Z)>7.9&&rnd()<.5)break;lamps.push([X,r.y,Z,Math.atan2(uz*s,-ux*s)]);break}},9)}
 if(rail.idx.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(rail.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(rail.nor,3));g.setIndex(rail.idx);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:'#a9b0b6',metalness:.55,roughness:.42,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;G.deco.add(m)}
 const inst=(g,l,mat,f)=>{if(!l.length)return;const m=new T.InstancedMesh(g,mat,l.length);l.forEach((p,i)=>{dummy.position.set(p[0],p[1],p[2]);dummy.rotation.set(0,p[3]||0,0);dummy.scale.setScalar(1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=true;m.computeBoundingSphere();G.deco.add(m);return m};
 const vm=new T.MeshLambertMaterial({vertexColors:true});
 inst(paintG(new T.BoxGeometry(.09,1.5,.09).translate(0,.1,0),'#8d959b'),posts,vm);
 inst(mergeGeometries([paintG(new T.CylinderGeometry(.035,.045,2.5,6).translate(0,1.0,0),'#6a4a31'),paintG(new T.CylinderGeometry(.042,.042,.35,6).translate(0,2.05,0),'#c5402a')]),sticks,vm);
 inst(mergeGeometries([paintG(new T.CylinderGeometry(.055,.09,5.4,8).translate(0,2.5,0),'#2f3a38'),paintG(new T.CylinderGeometry(.03,.03,1.1,6).rotateX(Math.PI/2).translate(0,5.1,.5),'#2f3a38'),paintG(new T.CylinderGeometry(.09,.24,.34,10).translate(0,4.92,1.0),'#2f3a38'),paintG(new T.SphereGeometry(.15,8,6).translate(0,4.78,1.0),'#fff3d6'),paintG(new T.CylinderGeometry(.16,.24,.07,10).translate(0,5.12,1.0),'#f2f6fb')]),lamps,vm);
 console.log('routes',JSON.stringify({tri:nTri,congeresKm:+bankKm.toFixed(1),rail:rail.idx.length/24*2.5|0,jalons:sticks.length,lamp:lamps.length,gare:parkSpots.length,passages:cross.length}));
 return{cross,lamps}}
