// Trottoirs des bourgs : là où les photos de rue en montrent (bords_data.js), sur le vrai bord de chaussée (contour IGN) ; enrobé ou pavé rouge, abaissés aux passages piétons
import{PAS}from'./placebeuil.js';
import*as T from'three';import{ETE,MOU,NEV,LUN,NEI,sun}from'./gfx.js';import{UNSOL,VIL}from'./sols.js';import{inQ}from'./zoneq.js';import{MOB}from'./mobilier.js';import{ESC,PAN}from'./rues_data.js';import{P as GPS}from'./data.js';import{bord,TROT}from'./bords.js';import{enRuelle}from'./ruelles.js';import{PANN}from'./panneaux_data.js';
const B=[[-1470,-1480,470],[3135,-1390,235],[-3261,-3938,90]],cl=(v,a,b)=>v<a?a:v>b?b:v;
// 1 dans un bourg à trottoirs, 0 dehors
export const bourg=(x,z)=>{let m=0;for(const b of B)m=Math.max(m,cl((b[2]-Math.hypot(x-b[0],z-b[1]))/25,0,1));return m};
export function rues({q,O,hAt,bd,inP,shade,litAt,tx,LYR,W,H,mobile,NB,NZ,head,mesh}){
 const PAS=mobile?1.6:.8,SA=[],GR=new Map(),C=4,cle=(x,z)=>Math.floor(x/C)*65536+Math.floor(z/C),TU=new Map(),ds=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)};
 let km=0;
 // une chaîne du bord de chaussée ; p : points [x,y,z], L : distances
 const chaine=(p,L,len)=>{if(len<9||!p.some((c,i)=>{if(i%4)return false;const r=q(c[0],c[2]);return TROT.includes(bord(r.ch,r.s,r.c>0?1:-1)||'-')}))return;const n=Math.max(4,Math.round(len/PAS)),bo=Math.hypot(p[0][0]-p.at(-1)[0],p[0][2]-p.at(-1)[2])<.1,S=[];let k=0;
  for(let i=0;i<=n;i++){const d=len*i/n;while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]);S.push([p[k][0]+(p[k+1][0]-p[k][0])*f,p[k][2]+(p[k+1][2]-p[k][2])*f])}
  for(let g=0;g<3;g++){const o=S.map(c=>c.slice());for(let i=0;i<=n;i++){let a=i-1,b=i+1;if(a<0){if(!bo)continue;a=n-1}if(b>n){if(!bo)continue;b=1}for(const m of[0,1])S[i][m]=(o[a][m]+o[b][m]+2*o[i][m])/4}}
  const E=S.map(([x,z],i)=>{const o={x,z,s:len*i/n,ok:0,W:1.6,cx:99};const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let gx=-(b[1]-a[1])/l,gz=(b[0]-a[0])/l;if(q(x+gx*.6,z+gz*.6).sd<q(x-gx*.6,z-gz*.6).sd){gx=-gx;gz=-gz}o.gx=gx;o.gz=gz;const r=q(x,z);o.y=r.y;const w=r.w,j=r.j,rx=r.dx,rz=r.dz,cd=bord(r.ch,r.s,r.c>0?1:-1);if(!cd||!TROT.includes(cd))return o;o.r='rRBq'.includes(cd)?1:0;
   if(w<1||inQ(x,z,1.6))return o;if(q(x+gx*1.75,z+gz*1.75).sd<1.05||q(x+gx*.9,z+gz*.9).sd<.55)return o;
   let D=bd(x+gx*.05,z+gz*.05);if(D<.95||bd(x+gx*.8,z+gz*.8)<.1)return o;o.W=D<2.5?D+.03:1.6;const h=hAt(x+gx*1.9,z+gz*1.9)-o.y;if(D>2.5&&(h>.9||h<-1.3))return o;o.ok=1;
   for(const[a,b]of MOB.pa){const u=x-a,v=z-b;if(u*u+v*v<90&&Math.abs(u*rz-v*rx)<w+2.2){const c=u*rx+v*rz;if(Math.abs(c)<Math.abs(o.cx))o.cx=c}}return o});
  for(let i=0;i<=n;){let j=i;while(j<=n&&!E[j].ok===!E[i].ok)j++;if(E[i].ok&&(j-i)*PAS>=8)pose(E.slice(i,j),i===0&&j===n+1&&bo);else for(let k=i;k<j;k++)E[k].ok=0;i=j}
  return E};
 const OFF=[-.30,-.012,-.010,.018,.05,.16];
 const pose=(E,ferme)=>{const n=E.length,L0=E[0].s,L1=E[n-1].s;
  {const w=E.map(o=>o.W);for(let i=0;i<n;i++){let a=0,c=0,m=9;for(let k=Math.max(0,i-2);k<=Math.min(n-1,i+2);k++){a+=w[k];c++;m=Math.min(m,w[k])}E[i].W=Math.min(w[i],a/c,m+.35)}const y=E.map(o=>o.y);for(let i=1;i<n-1;i++)E[i].y=(y[i-1]+2*y[i]+y[i+1])/4}
  let pr=null;E.forEach((o,i)=>{const fin=ferme?1:ds(.1,1.5,Math.min(o.s-L0,L1-o.s)),ab=ds(1.7,2.9,Math.abs(o.cx)),K=.018+.127*Math.min(fin,ab),A=.03+.135*fin;o.K=K;o.A=A;
   const u=[...OFF,o.W,o.W,o.W+.05],y=[.012,.008,.008,K*.88,K,K+.003,A,A,-.75],t0=Math.floor((o.z+H/2)/384)*99+Math.floor((o.x+W/2)/384),N=[0,0,-1,-1,0,0,0,1,1];
   const ec=k=>{let t=TU.get(k);if(!t)TU.set(k,t={pos:[],nor:[],col:[],aR:[],idx:[]});const b=t.pos.length/3;u.forEach((v,m)=>{const X=o.x+o.gx*v,Z=o.z+o.gz*v;t.pos.push(X,o.y+y[m],Z);const s=N[m];t.nor.push(o.gx*s*.95,s?.31:1,o.gz*s*.95);t.col.push(...shade(litAt(X,Z)));t.aR.push(v,o.s,o.W,cl(o.cx,-9,9)+40*o.r)});return[t,b]};
   if(pr&&pr.k!==t0){const c=pr.ec(t0);pr={...pr,k:t0,b:c[1]}}const[t,b]=ec(t0);
   if(pr){const s=(o.x-pr.o.x)*o.gz-(o.z-pr.o.z)*o.gx;for(const m of[0,2,3,4,5,7]){const a=pr.b+m,c=b+m;s>0?t.idx.push(a,c,a+1,a+1,c,c+1):t.idx.push(a,a+1,c,a+1,c+1,c)}km+=PAS/1000}pr={k:t0,b,o,ec};
   const g=cle(o.x+o.gx*.8,o.z+o.gz*.8);let l=GR.get(g);if(!l)GR.set(g,l=[]);l.push(o)})};
 // hauteur du trottoir sous un point, ou null ; m : marge
 const rue=(x,z,m=0)=>{if(!GR.size)return null;let b=null,bd=(PAS*.75+m)**2;const I=Math.floor(x/C),J=Math.floor(z/C);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const l=GR.get((I+a)*65536+J+c);if(l)for(const o of l){const u=x-o.x,v=z-o.z,la=u*o.gx+v*o.gz;if(la<-m||la>o.W+.04+m)continue;const t=u*o.gz-v*o.gx,d=t*t;if(d<bd){bd=d;b=o;b.la=la}}}return b&&b.y+(b.la<.16?b.K:b.K+(b.A-b.K)*cl((b.la-.16)/(b.W-.16),0,1))};
 const fini=()=>{const M=new T.MeshLambertMaterial({color:'#fff',vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:T.DoubleSide});M.customProgramCacheKey=()=>'trottoir';
  M.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL,no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV});head(s);
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;uniform sampler2D tG;float gNe;vec2 gGr;float hs(float a){return fract(sin(a*127.1)*43758.5453);}'+NZ+NB).replace('#include <map_fragment>',`
 float dd=length(vViewPosition),u=vR.x,S=vR.y,Wt=vR.z,px=max(dd*.0012,.002),pr=1.-smoothstep(22.,80.,dd);
 vec3 n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb,n4=texture2D(no,vP.zx/.31).rgb;vec4 gt=texture2D(tG,vP.xz/1.5);vec3 c;gGr=(gt.rg-.5)*1.2;
 float jo=abs(fract(S+.5)-.5),id=floor(S+.5),rg=step(20.,vR.w);
 if(u<-.011){ // caniveau en béton, fil d'eau sali, grilles d'avaloir
  c=mix(vec3(.235,.230,.218),vec3(.36,.35,.33),rg*.8)*(.86+.22*n3.g)*mix(1.,.80+.36*gt.a,pr);c*=1.-.45*(1.-smoothstep(.005,.005+px,jo))*pr;c*=1.-.42*smoothstep(-.20,-.01,u+(n2.r-.5)*.14);c*=.72+.28*smoothstep(.0,.05,u+.30+(n3.r-.5)*.03);
  float g=mod(S,29.)-9.;if(abs(g)<.31&&u>-.285&&u<-.02){float b=step(.40,fract(g/.052)),e=max(step(.27,abs(g)),max(step(u,-.262),step(-.045,u)));c=mix(vec3(.012),vec3(.075,.070,.066)*(.8+.4*n4.g),max(mix(.6,b,pr),e));}
 }else if(u<.165){ // bordure : blocs d'un mètre, joints, arête usée, face salie par les roues
  c=vec3(.345,.338,.318)*(.84+.24*hs(id))*mix(1.,.78+.40*gt.a,pr)*(.9+.2*n2.g);c*=1.-.55*(1.-smoothstep(.005,.005+px,jo))*pr;c*=1.-.38*(1.-smoothstep(-.01,.05,u))*(.5+n3.r);c*=1.-.35*(1.-smoothstep(.004,.004+px*1.5,abs(u-.16)))*pr;
 }else{ // enrobé clair, reprises de tranchée, tampons, bordurette arrière
  float v=(u-.16)/(Wt-.16);c=vec3(.245,.236,.221)*(.84+.20*n1.g+.14*n3.b)*mix(1.,.66+.68*gt.a,pr)*mix(1.,mix(.74,1.,smoothstep(.22,.5,gt.b)),pr);
  float ce=floor(S/21.),t0=S-ce*21.-4.-9.*hs(ce),lg=.7+3.2*hs(ce+7.);if(hs(ce+3.)>.52){float d=abs(t0)-lg;c*=mix(1.,.80,1.-smoothstep(0.,px,d));c*=1.-.45*(1.-smoothstep(.012,.012+px,abs(d)))*pr;}
  float cf=floor(S/17.),t1=S-cf*17.-3.-10.*hs(cf+11.),l1=u-(.5+.55*hs(cf+5.));if(hs(cf+2.)>.45){float m=max(abs(t1),abs(l1));if(m<.24){float gr=step(.5,fract((t1+l1)/.05))*.25+step(.5,fract((t1-l1)/.05))*.25;c=mix(vec3(.105,.100,.094)*(.8+gr*pr),vec3(.02),(1.-smoothstep(.006,.006+px,abs(m-.215)))*pr);}else if(m<.33)c*=.90;}
  c*=1.-.30*smoothstep(.80,1.,v+(n3.g-.5)*.25);if(Wt>1.35&&Wt<1.75)c=mix(c,vec3(.31,.305,.29)*(.82+.28*n3.g)*(1.-.5*(1.-smoothstep(.005,.005+px,jo))*pr),smoothstep(Wt-.062-px,Wt-.062,u));
  c=mix(c,vec3(.060,.075,.026)*(.6+.8*n4.g),ete*smoothstep(.72,.80,n2.b*.45+n4.r*.35+v*.22)*smoothstep(.93,.99,v));
  // enrobé rouge du centre de Valberg, passé par endroits, bande de rive en béton
  if(rg>.5){float q=smoothstep(.35,.7,n1.g*.6+n2.r*.4);vec3 b=mix(vec3(.178,.098,.080),vec3(.232,.150,.128),q)*(.84+.20*n3.b)*mix(1.,.62+.76*gt.a,pr);b=mix(b,vec3(.20,.16,.14),.35*smoothstep(.55,.8,n2.g*.5+n3.r*.5));if(hs(ce+3.)>.52)b*=mix(1.,.80,1.-smoothstep(0.,px,abs(t0)-lg));c=mix(b,vec3(.36,.35,.33)*(.84+.2*n3.g),1.-smoothstep(.30,.30+px,u));}
  // bande d'éveil au passage piéton
  float a=abs(vR.w-40.*rg);if(a<1.5&&u>.36&&u<.80){vec2 k=vec2(S,u-.36)/.0735,f=fract(k)-.5;float r=length(f);c=vec3(.345,.338,.315)*(.80+.30*n3.g)*(.82+.30*gt.a)*mix(.90,1.25-.75*smoothstep(.24,.36,r)*(1.-smoothstep(.36,.47,r))-.28*smoothstep(.4,.5,r),1.-smoothstep(5.,16.,dd));gGr+=f*1.6*step(r,.34)*(1.-smoothstep(4.,12.,dd));}
 }
 c*=1.-.36*mou;gWet=mou*.5;
 // hiver : passage déneigé et tassé au milieu, neige repoussée contre le mur et dans le caniveau
 vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;vec3 Nb=normalize(vNw);if(Nb.y<0.)Nb=-Nb;gO=vec2(0.);gSh=gAo=1.;gCav=vec3(1.);gDa=0.;gNe=0.;
 if(ete<.5){float v=(u-.16)/(Wt-.16),bo=max(smoothstep(.62,.95,v+(n3.g-.5)*.30),(1.-smoothstep(-.02,.30,u+(n3.r-.5)*.2))*.62),co=bo*.62+n2.g*.42+n1.r*.30+(n3.b-.5)*.22+nev*.25;gNe=smoothstep(.56,.72,co);float sl=smoothstep(.44,.58,co);
  c=mix(c,vec3(.33,.33,.33)*(.7+.5*n3.g),sl*.75);neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,Nb);vec3 nc=mix(vec3(.60,.62,.66),vec3(.85,.88,.93),clamp(bo*.8+n3.r*.35,0.,1.));c=mix(c,nc*gCav*(.92+.14*n3.g),gNe);}
 diffuseColor.rgb=c;`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 a=gGr*.55*(1.-smoothstep(8.,45.,dd))*(1.-gNe);gW=normalize(Nb+vec3(gO.x*.9*gNe-a.x,0.,gO.y*.9*gNe-a.y));normal=normalize(normalMatrix*gW);}`).replace('#include <opaque_fragment>',`${LUN('gNe')}
#include <opaque_fragment>`)};
  for(const t of TU.values())if(t.idx.length)mesh(t,M);O.rue=rue;O.rueKm=+km.toFixed(2);return km};
 return{chaine,rue,fini}}
// tracé adouci des escaliers relevés, un point tous les 25 cm
let TE_=null;const trEsc=()=>TE_??=ESC.map(([,g])=>{let l=g.map(c=>GPS(...c));for(let k=0;k<2;k++){const o=[l[0]];for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],f=Math.min(.25,.8/(Math.hypot(b[0]-a[0],b[1]-a[1])||1)),p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(i>1)o.push(p(f));if(i<l.length-1)o.push(p(1-f))}o.push(l.at(-1));l=o}
 const R=[];let r=0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],D=Math.hypot(b[0]-a[0],b[1]-a[1]);let s=r;for(;s<D;s+=.25)R.push([a[0]+(b[0]-a[0])*s/D,a[1]+(b[1]-a[1])*s/D]);r=s-D}return R});
export const presEscalier=(x,z,m)=>trEsc().some(l=>{const a=l[0],b=l.at(-1);if(!a||Math.min(a[0],b[0])-60>x||Math.max(a[0],b[0])+60<x||Math.min(a[1],b[1])-60>z||Math.max(a[1],b[1])+60<z)return false;return l.some(p=>Math.abs(p[0]-x)<m&&Math.abs(p[1]-z)<m&&Math.hypot(p[0]-x,p[1]-z)<m)});
// escaliers relevés : marches posées sur le terrain, garde-corps ; panneaux stop et cédez-le-passage relevés
export function rampes({O,surf,hAt,q,dedans,paintG,merge,G,GH,mC,mobile}){
 const A=[],N=[],MA=[],bx=(w,h,d,x,y,z,a,c)=>paintG(new T.BoxGeometry(w,h,d).rotateY(a).translate(x,y,z),c),h1=v=>{const f=Math.sin(v*91.7)*4375.5;return f-Math.floor(f)};let nb=0;
 // tracé adouci, recentré entre les murs ; des marches seulement là où le sol monte vraiment, toutes de la même hauteur
 const hx=(x,z)=>hAt(x,z);
 ESC.forEach(([metal],e)=>{const l=trEsc()[e],n=l.length;if(n<6)return;
  const T_=l.map((c,i)=>{const a=l[Math.max(0,i-2)],b=l[Math.min(n-1,i+2)],D=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/D,(b[1]-a[1])/D]}),K=l.map(([x,z],i)=>{const[dx,dz]=T_[i],lib=f=>{let k=0;while(k<2.2&&!dedans(x-dz*f*k,z+dx*f*k))k+=.1;return k};let a=lib(1),b=lib(-1);
   if(a===0){// le tracé du plan mord dans une maison : on cherche la sortie la plus proche
    for(let k=.1;k<1.4;k+=.1)for(const f of[1,-1]){const X=x-dz*f*k,Z=z+dx*f*k;if(!dedans(X,Z)){let m=0;while(m<2.2&&!dedans(X-dz*f*m,Z+dx*f*m))m+=.1;return m<.8?{no:1,s:0,w:1.3}:{s:f*(k+Math.min(m,1.6)/2),w:Math.min(m,1.6)-.06}}}return{no:1,s:0,w:1.3}}
   if(a+b<2.6)return a+b<.8?{no:1,s:0,w:1}:{s:(a-b)/2,w:a+b-.06};if(a<.85)return{s:a-.8,w:1.54};if(b<.85)return{s:.8-b,w:1.54};return{s:0,w:1.6}});
  const C=l.map(([x,z],i)=>{let s=0,w=9,k=0;for(let j=Math.max(0,i-3);j<=Math.min(n-1,i+3);j++){s+=K[j].s;w=Math.min(w,K[j].w);k++}s/=k;const[dx,dz]=T_[i];return{x:x-dz*s,z:z+dx*s,w,no:K[i].no}});
  C.forEach((c,i)=>{const[dx,dz]=T_[i],r=q(c.x,c.z);c.h=[-.42,0,.42].map(f=>hx(c.x-dz*f*c.w,c.z+dx*f*c.w));c.g=Math.max(...c.h);c.no=c.no||r.sd<.35||O.rue(c.x,c.z,.2)!=null||dedans(c.x,c.z)||PAS.some(p=>Math.hypot(p.x-c.x,p.z-c.z)<1&&Math.abs(p.y-c.g)<1.5)});
  const Gm=C.map((c,i)=>{let s=0,k=0;for(let j=Math.max(0,i-2);j<=Math.min(n-1,i+2);j++){s+=C[j].g;k++}return s/k}),R=C.map((c,i)=>{const a=Math.max(0,i-3),b=Math.min(n-1,i+3);return c.no?0:Math.abs(Gm[b]-Gm[a])/((b-a)*.25)>.19?Math.sign(Gm[b]-Gm[a]):0});
  for(let i=1;i<n-1;i++)if(!R[i]&&!C[i].no&&R[i-1]){let j=i;while(j<n&&!R[j]&&!C[j].no)j++;if(j<n&&j-i<=14&&R[j]===R[i-1])for(let k=i;k<j;k++)R[k]=R[i-1]}
  for(let i=0;i<n;){if(!R[i]){i++;continue}let j=i;while(j<n&&R[j]===R[i])j++;const m=j-i;if(m>=5&&Math.abs(Gm[j-1]-Gm[i])>.42){let S=C.slice(i,j).map((c,k)=>({...c,y:Gm[i+k],s:k*.25}));if(R[i]<0){S.reverse();S.forEach((c,k)=>c.s=k*.25)}volee(S,metal,e)}i=j}});
 function volee(S,metal,e){
  // quelques marches au milieu d'une place pavée en pente : le sol pavé suffit
  if(S.at(-1).y-S[0].y<1.5){const i=S.length>>1,a=S[i],b=S[i-1],D=Math.hypot(a.x-b.x,a.z-b.z)||1,g=f=>{const k=f*(a.w/2+.8),x=a.x-(a.z-b.z)/D*k,z=a.z+(a.x-b.x)/D*k;return!dedans(x,z)&&enRuelle(x,z,0)};if(g(1)&&g(-1))return}
let mx=-1e9;for(const c of S)c.y=mx=Math.max(mx,c.y);const y0=S[0].y,H=S.at(-1).y-y0,L=S.at(-1).s,ns=Math.max(2,Math.min(Math.round(H/.165),Math.floor(L/.22))),r=H/ns,at=s=>{s=cl(s,0,L);const i=Math.min(S.length-2,Math.floor(s/.25)),t=s/.25-i,a=S[i],b=S[i+1],D=Math.hypot(b.x-a.x,b.z-a.z)||1;return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,dx:(b.x-a.x)/D,dz:(b.z-a.z)/D,w:Math.min(a.w,b.w),b:Math.min(...a.h,...b.h)}},B=[0];
  for(let k=1,i=1;k<ns;k++){const v=y0+k*r;while(i<S.length-1&&S[i].y<v)i++;const a=S[i-1],b=S[i];B.push(Math.min(L-(ns-k)*.2,Math.max(B[k-1]+.2,a.s+.25*cl((v-a.y)/(b.y-a.y||1),0,1))))}B.push(L);
  let pp=null,dp=9;for(let k=0;k<ns;k++){const y=y0+(k+1)*r+.03,s0=B[k],s1=B[k+1],np=Math.max(1,Math.ceil((s1-s0)/.55));for(let j=0;j<np;j++){const tr=(s1-s0)/np,c=at(s0+tr*(j+.5)),{x,z,dx,dz,w}=c,u=at(s0+tr*(j+1)),tu=Math.abs(dx*u.dz-dz*u.dx),l=tr+.03+Math.min(.2,tu*w),a=Math.atan2(dx,dz),t=.86+.22*h1(nb+e*7),c1=new T.Color(metal?'#7b8286':'#a29b8d').multiplyScalar(t),c2=new T.Color(metal?'#5a6064':'#7d776b').multiplyScalar(t),ba=Math.max(.3,y-.16-c.b+.3),vi=!metal&&location.hash!=='#s10'&&x>2900&&x<3520&&z>-1600&&z<-1050;
    if(vi){const np2=w>1.75?2:1;for(let f=0;f<np2;f++){const o=np2>1?(f?.25:-.25)*w:0;(O.BE??={r:[],q:[],m:[],p:[]}).m.push({m:new T.Matrix4().makeRotationY(a+(h1(nb+3+f)<.5?Math.PI:0)).scale(new T.Vector3(w/np2/1.2,1,l/.4)).setPosition(x-dz*o,y-.16,z+dx*o)})}A.push(bx(w-.05,ba,l-.03,x,y-.155-ba/2,z,a,c2))}else A.push(bx(w,.07,l,x,y-.035,z,a,c1),bx(w-.05,ba,l-.03,x,y-.065-ba/2,z,a,c2));
    N.push(bx(w-.30,.035,l*.8,x-dx*.02+dz*.10,y+.012,z-dz*.02-dx*.10,a,'#e9eef5'));MA.push({x,z,dx,dz,y,l:l/2+.01,w:w/2+.02});nb++;
    // main courante d'un côté
    if(ns<5)continue;dp+=tr;const fin=k===ns-1&&j===np-1;if(dp<1.5&&!fin)continue;dp=0;const X=x-dz*(w/2-.06),Z=z+dx*(w/2-.06);A.push(paintG(new T.CylinderGeometry(.018,.018,1,6).translate(X,y+.42,Z),'#33373a'));if(pp){const d=Math.hypot(X-pp[0],y-pp[1],Z-pp[2]),m=new T.CylinderGeometry(.021,.021,d+.03,6).rotateX(Math.PI/2);m.applyMatrix4(new T.Matrix4().lookAt(new T.Vector3(X,y,Z),new T.Vector3(...pp),new T.Vector3(0,1,0)));A.push(paintG(m.translate((X+pp[0])/2,(y+pp[1])/2+.92,(Z+pp[2])/2),'#33373a'))}pp=[X,y,Z]}}}
 const cv=document.createElement('canvas');cv.width=512;cv.height=256;const g=cv.getContext('2d'),poly=(n,x,y,r,a,c)=>{g.beginPath();for(let i=0;i<n;i++)g.lineTo(x+Math.cos(a+i*2*Math.PI/n)*r,y+Math.sin(a+i*2*Math.PI/n)*r);g.closePath();g.fillStyle=c;g.fill()};
 poly(8,128,128,126,Math.PI/8,'#f1f1ee');poly(8,128,128,114,Math.PI/8,'#b3161c');g.fillStyle='#f4f4f0';g.font='bold 82px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',128,134);poly(3,384,98,148,Math.PI/2,'#b3161c');poly(3,384,98,94,Math.PI/2,'#f1f1ee');
 const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const mp=new T.MeshLambertMaterial({map:tx,alphaTest:.5}),F=[],ps=[];
 for(const[st,lo,la,u,v]of PAN){const[x,z]=GPS(lo,la);if(PANN.some(p=>Math.hypot(p[0]-x,p[1]-z)<30&&p[4].some(c=>c.startsWith(st?'AB4':'AB3a'))))continue;const b=GPS(lo+u,la+v),l=Math.hypot(b[0]-x,b[1]-z)||1,dx=(b[0]-x)/l,dz=(b[1]-z)/l;let X=x,Z=z,ok=0;for(let k=1;k<7;k+=.2){X=x-dz*k;Z=z+dx*k;if(q(X,Z).sd>.55&&!dedans(X,Z)){ok=1;break}}if(!ok)continue;const y=surf(X,Z),a=Math.atan2(-dx,-dz),n=[Math.sin(a),Math.cos(a)],p=new T.PlaneGeometry(.84,.84),uv=p.attributes.uv;for(let i=0;i<4;i++)uv.setX(i,uv.getX(i)*.5+(st?0:.5));F.push(p.rotateY(a).translate(X+n[0]*.045,y+2.45,Z+n[1]*.045));
  A.push(bx(.06,2.95,.04,X,y+1.38,Z,a,'#8d949a'));A.push(paintG((st?new T.CylinderGeometry(.40,.40,.02,8).rotateY(Math.PI/8).rotateX(Math.PI/2):new T.CylinderGeometry(.46,.46,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI/3*0).translate(0,.10,0)).rotateY(a).translate(X+n[0]*.028,y+2.45,Z+n[1]*.028),'#868c90'));ps.push([X,Z,.05,a])}
 const f=l=>merge(l.map(o=>{for(const k of Object.keys(o.attributes))if(!['position','normal','color'].includes(k))o.deleteAttribute(k);return o.index?o.toNonIndexed():o}));
 for(const[g,c]of O.RU?.gc||[])A.push(paintG(g,c)); // garde-corps des ruelles
 if(A.length){const m=new T.Mesh(f(A),mC);m.castShadow=m.receiveShadow=true;G.add(m);if(N.length){const n=new T.Mesh(f(N),mC);n.receiveShadow=true;GH.add(n)}}
 if(F.length)G.add(new T.Mesh(merge(F),mp));
 MA.push(...PAS);const cel=new Map();for(const o of MA){const k=Math.floor(o.x/6)*65536+Math.floor(o.z/6);cel.has(k)?cel.get(k).push(o):cel.set(k,[o])}
 O.marche=(x,z)=>{const I=Math.floor(x/6),J=Math.floor(z/6);let b=null;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const l=cel.get((I+a)*65536+J+c);if(l)for(const o of l){const u=x-o.x,v=z-o.z;if(Math.abs(u*o.dx+v*o.dz)<=o.l&&Math.abs(u*o.dz-v*o.dx)<=o.w&&(b==null||o.y>b))b=o.y}}return b};
 O.marches=MA;(O.panneaux??=[]).push(...ps);return nb}
