// Valberg, secteur D : le Dôme (coupole d'inox inclinée, disque blanc, tambour vitré, aile courbe dont le toit est une promenade, place) et la Maison Valbergane (737).
// D'après les photos de rue (IGN 2026 ; regard seulement), dix photos calées ensemble sur les faîtes laser du 737. Le Dôme est posé par vd_valbergane ; altitudes et tracés : dome_sol.js.
// inox(G) : à appeler à la fin de enseignes(G) (placebeuil.js), ajoute la coupole et les vitrages, qui ont leur propre matériau.
import*as T from'three';import{sun,ETE,SKY}from'./gfx.js';import{outil}from'./immeuble.js';
import{li,CX,CZ,plan,rue,xE,xO,AILE,S_,proj,place,pelouse}from'./dome_sol.js';
const{outils,Q,lin,sc,CIMENT,BOIS,METAL,graine,rn}=outil,TAU=Math.PI*2,NEIGE=[.9,.92,.925];
export const R={vd_dome:[0,0,640,78],vd_emod:[640,0,-640,78],vd_porte:[650,0,190,78],vd_fleche:[850,0,170,78],vd_texte:[0,82,420,76],vd_dept:[430,82,250,76],vd_rouille:[690,82,300,76],vd_ellior:[990,82,-300,76]},H=160;
export const dessine=(g,Y)=>{g.clearRect(0,Y,1024,H);g.textBaseline='middle';const t=(s,x,y,f,c,w)=>{g.font=f;g.fillStyle=c;g.fillText(s,x,Y+y,w)},B='#f3f4f3',A='Arial,sans-serif';g.textAlign='center';
 [...'DOME'].forEach((c,i)=>{t(c,50+i*180,43,'500 98px '+A,B,100);t(c,728+i*74,122,'900 92px '+A,'#8a4a2c',68)});
 g.textAlign='left';['Dôme','Médiathèque','Cinéma'].forEach((s,i)=>t(s,654,14+i*25,'700 23px '+A,B,182));t('← DOME',854,40,'700 42px '+A,B,162);
 ["DÔME D’OBSERVATION",'ET MAISON DE','L’ENVIRONNEMENT'].forEach((s,i)=>t(s,2,96+i*25,'700 26px '+A,B,412));t('DÉPARTEMENT',434,96,'700 20px '+A,B,240);t('DES ALPES-MARITIMES',434,116,'700 16px '+A,B,240);t('Valberg',434,143,'italic 600 26px Georgia,serif',B,150);g.textAlign='center'};

// --- coupole et vitrages : maillage à part. g : 0 inox, 1 verre vert du tambour, 2 vitrage sombre, 3 verre clair (transparent)
const mk=()=>({p:[],n:[],q:[],g:[]}),OP=mk(),TR=mk();
const tri=(b,P,N,U,g)=>{for(const i of P.length===3?[0,1,2]:[0,1,2,0,2,3]){b.p.push(...P[i]);b.n.push(...(N[i]||N[0]));b.q.push(...U[i]);b.g.push(g)}};
export const verre=(a,b,c,d,g,w=1,h=1)=>{const u=b.map((v,i)=>v-a[i]),v=(d||c).map((q,i)=>q-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;tri(g===3?TR:OP,d?[a,b,c,d]:[a,b,c],[n.map(q=>q/l)],[[0,0],[w,0],[w,h],[0,h]],g)};
export function inox(G){for(const[b,tr]of[[OP,0],[TR,1]]){if(!b.p.length)continue;const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(b.p,3));ge.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));ge.setAttribute('aq',new T.Float32BufferAttribute(b.q,2));ge.setAttribute('ag',new T.Float32BufferAttribute(b.g,1));
 const mt=new T.MeshLambertMaterial({color:0x4a4d50,side:T.DoubleSide,transparent:!!tr,opacity:tr?.3:1,depthWrite:!tr});
 mt.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.uniforms.eteD=ETE;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aq;attribute float ag;varying vec3 vP;varying vec2 vQ;varying float vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=aq;vG=ag;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP;varying vec2 vQ;varying float vG;uniform vec3 sunD;uniform float eteD;${SKY}
float dH(float a){return fract(sin(a*91.17)*4375.85);}float dN(float a){float i=floor(a),f=a-i;f=f*f*(3.-2.*f);return mix(dH(i),dH(i+1.),f);}
// ce que renvoie l'inox : ciel, lisière sombre des arbres, place claire ; fl : flou vertical du brossage
vec3 dEnv(vec3 r,float fl){float a=atan(r.x,r.z)*9.,j=jrF(sunD),cr=.17+.11*dN(a)+.05*dN(a*3.7);vec3 sk=skyCol(normalize(vec3(r.x,max(r.y,.02),r.z)),sunD),ar=vec3(.09,.10,.085)*j,so=mix(vec3(.62,.66,.72),vec3(.34,.335,.32),eteD)*j;return mix(mix(so,ar,smoothstep(-.10-fl,-.02+fl,r.y)),sk,smoothstep(cr-fl,cr+.03+fl,r.y));}`)
  .replace('#include <opaque_fragment>',`{int G_=int(vG+.5);vec3 V=normalize(cameraPosition-vP),w=normalize((vec4(normal,0.)*viewMatrix).xyz);float li=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g,.02),0.,1.),j=jrF(sunD);vec3 S=normalize(sunD);float dd=length(cameraPosition-vP);
 if(G_==0){float gr=(dH(floor(vQ.y*520.))-.5)*(1.-smoothstep(6.,22.,dd));vec3 R=reflect(-V,normalize(w+vec3(0.,gr*.035,0.)));float F=pow(1.-max(dot(V,w),0.),5.);
  vec3 c=dEnv(R,.15);c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,.36)*mix(vec3(.80,.79,.79),vec3(.96),F);c+=vec3(1.,.93,.82)*(pow(max(dot(R,S),0.),180.)*2.4+pow(max(dot(R,S),0.),18.)*.30)*li;
  // jointures des feuilles, fines et sombres
  float fx=abs(fract(vQ.x)-.5),fy=abs(fract(vQ.y*3.)-.5),ex=fwidth(vQ.x)*1.2+.0016,ey=fwidth(vQ.y*3.)*1.2+.0016;c*=1.-.12*max(1.-smoothstep(ex*.5,ex,.5-fx),(1.-smoothstep(ey*.5,ey,.5-fy))*step(.05,vQ.y));
  float ng=(1.-eteD)*smoothstep(.80,.93,w.y+.10*(dN(vP.x*1.3)+dN(vP.z*1.7)-1.));outgoingLight=mix(c,vec3(.80,.85,.92)*(.42*j+.55*li),ng);}
 else{vec3 R=reflect(-V,w);float F=pow(1.-max(dot(V,w),0.),4.),NU=nuF(sunD);vec3 e=dEnv(R,.02);
  vec3 f=G_==1?mix(vec3(.045,.085,.068),vec3(.10,.155,.125),smoothstep(0.,1.,vQ.y))*(j+.35*li):G_==2?mix(vec3(.030,.033,.034),vec3(.075,.074,.068),smoothstep(.2,1.,vQ.y))*j:vec3(.35,.38,.37)*j;
  outgoingLight=mix(f,e,clamp(.13+.75*F,0.,1.));if(G_==3)diffuseColor.a=clamp(.17+.7*F,0.,.9);}}
 #include <opaque_fragment>`)};
 const o=new T.Mesh(ge,mt);o.castShadow=!tr;o.receiveShadow=true;o.userData.vif=1;o.name=tr?'dome_verre':'dome';if(tr)o.renderOrder=3;G.add(o);b.p=[];b.n=[];b.q=[];b.g=[]}}

export const maisons=(K,X,m)=>{const{tube,neige,pas,fin,choc,pots}=X,hx=K.hex,BL='#e9eae8',BE='#c3beb4',ROU='#6d3c28',GRI='#9ba09f';
 // repère libre : u de a vers b, k vers celui qui regarde (a à sa gauche)
 const seg=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],M={L:l,o,D:d,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]},b:(u,w,k0,k1,y0,y1,ll,c)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),[-d[0],-d[1]],o,w,k1-k0,y0,y1,ll,typeof c==='string'?hx(c):c)};M.O=outils(K,M);return M};
 const fil=(P,S)=>{const n=P.length,D=[];for(let i=1;i<n;i++){const l=S[i]-S[i-1];D.push([(P[i][0]-P[i-1][0])/l,(P[i][1]-P[i-1][1])/l])}const N=P.map((_,i)=>{const a=D[Math.max(0,i-1)],b=D[Math.min(n-2,i)],x=-(a[1]+b[1]),z=a[0]+b[0],l=Math.hypot(x,z),c=(x*-a[1]+z*a[0])/l;return[x/l/c,z/l/c]});
  const at=(s,k=0)=>{let i=1;while(i<n-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>P[i-1][j]+(P[i][j]-P[i-1][j])*t+(N[i-1][j]+(N[i][j]-N[i-1][j])*t)*k;return[f(0),f(1)]};return{L:S[n-1],S,at,V:(s,y,k=0)=>{const c=at(s,k);return[c[0],y,c[1]]}}};
 const pasS=(W,a,b,p)=>{const o=[a];for(const s of[...W.S.filter(s=>s>a+.05&&s<b-.05),b]){const s0=o[o.length-1],n=Math.max(1,Math.round((s-s0)/p));for(let i=1;i<=n;i++)o.push(s0+(s-s0)*i/n)}return o};
 // nappe au sol : a b c d, vus d'en haut dans un ordre quelconque ; l 11 : enneigée l'hiver
 const sol=(a,b,c,d,k,l=11)=>{const h=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]);h>0?K.quad(a,b,c,d,l,k):K.quad(d,c,b,a,l,k)};
 // muret : P [x,z,bas,haut] de gauche à droite
 const muret=(P,ep,c,l=CIMENT)=>{const k=lin(c);for(let i=1;i<P.length;i++){const p=P[i-1],q=P[i],M=seg(p,q),L=M.L;Q(M.V(0,p[2]),M.V(L,q[2]),M.V(L,q[3]),M.V(0,p[3]),l,k);Q(M.V(L,q[2],-ep),M.V(0,p[2],-ep),M.V(0,p[3],-ep),M.V(L,q[3],-ep),l,k);sol(M.V(0,p[3]),M.V(L,q[3]),M.V(L,q[3],-ep),M.V(0,p[3],-ep),sc(k,1.04));if(i===1)Q(M.V(0,p[2],-ep),M.V(0,p[2]),M.V(0,p[3]),M.V(0,p[3],-ep),l,k);if(i===P.length-1)Q(M.V(L,q[2]),M.V(L,q[2],-ep),M.V(L,q[3],-ep),M.V(L,q[3]),l,k);if(q[3]-q[2]>.45)choc(M,[[0,-ep/2],[L,-ep/2]],Math.min(p[2],q[2]),Math.max(p[3],q[3]))}};
 const borne=(x,z,y)=>{const n=8,k=lin(ROU),r=.095,h=.74;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=(t,Y)=>[x+Math.sin(t)*r,Y,z+Math.cos(t)*r];Q(p(a,y-.1),p(b,y-.1),p(b,y+h),p(a,y+h),METAL,sc(k,.85+.2*rn()));Q(p(a,y+h),p(b,y+h),[x,y+h,z],[x,y+h,z],METAL,sc(k,1.1))}};
 // borne lumineuse carrée, tête biseautée
 const totem=(x,z,y)=>{const M=seg([x-.09,z+.09],[x+.09,z+.09]),k=lin(ROU),h=1.12;M.b(0,.18,-.18,0,y-.1,y+h-.16,4,ROU);Q(M.V(0,y+h-.16),M.V(.18,y+h-.16),M.V(.18,y+h,-.18),M.V(0,y+h,-.18),METAL,sc(k,1.1));Q(M.V(.18,y+h-.16),M.V(.18,y+h-.16,-.18),M.V(.18,y+h,-.18),M.V(.18,y+h,-.18),METAL,k);Q(M.V(0,y+h-.16,-.18),M.V(0,y+h-.16),M.V(0,y+h,-.18),M.V(0,y+h,-.18),METAL,k);Q(M.V(.18,y+h-.16,-.18),M.V(0,y+h-.16,-.18),M.V(0,y+h,-.18),M.V(.18,y+h,-.18),METAL,k)};

 const coupole=()=>{const N=72,cc=(a,r)=>[CX+Math.sin(a)*r,CZ+Math.cos(a)*r],v=(a,r,e=0)=>{const[x,z]=cc(a,r);return[x,plan(x,z)+e,z]},k=lin(BL),kb=lin(BE);// a = 0 au sud, π/2 à l'est
  // coupole : demi-ellipsoïde sur le plan incliné
  const A=9.39,B=7.92,U=56,J=16,P=(i,j)=>{const a=i/U*TAU,f=j/J*Math.PI/2,r=A*Math.cos(f),[x,z]=cc(a,r),h=B*Math.sin(f);const nx=Math.sin(a)*Math.cos(f)/A,nz=Math.cos(a)*Math.cos(f)/A,ny=Math.sin(f)/B,X_=nx+.066*ny,Z_=nz+.066*ny,l=Math.hypot(X_,ny,Z_);return{p:[x,plan(x,z)+.1+h,z],n:[X_/l,ny/l,Z_/l],q:[i/U*14,j/J]}};
  for(let j=0;j<J;j++)for(let i=0;i<U;i++){const q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];if(j===J-1)q.pop();tri(OP,q.map(o=>o.p),q.map(o=>o.n),q.map(o=>o.q),0)}
  for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU,m=(a+b)/2,be=m>1.95&&m<4.1,c=be?kb:k,l=be?CIMENT:METAL,j=.97+.05*rn();
   Q(v(a,9.55,-.02),v(b,9.55,-.02),v(b,9.55,.14),v(a,9.55,.14),CIMENT,kb);Q(v(a,9.55,.14),v(b,9.55,.14),v(b,9.3,.14),v(a,9.3,.14),CIMENT,kb);
   Q(v(a,11.6,-.06),v(b,11.6,-.06),v(b,9.5,0),v(a,9.5,0),l,sc(c,j));Q(v(a,11.45,-.30),v(b,11.45,-.30),v(b,11.6,-.06),v(a,11.6,-.06),l,sc(c,j));Q(v(b,11.45,-.30),v(a,11.45,-.30),v(a,8.7,-.36),v(b,8.7,-.36),l,sc(c,.92));
   K.quad(v(a,11.45,.0),v(b,11.45,.0),v(b,9.6,.1),v(a,9.6,.1),5,NEIGE)}
  // tambour : verre vert penché vers l'intérieur au pied, panneaux bruns et porte à l'est, enterré au nord
  const y0=1675.75,D=Math.PI/180;for(let g=-112;g<112;g+=8){const a=g*D,b=(g+8)*D,t=(q,Y)=>{const[x,z]=cc(q,Y?9.4:8.8);return[x,Y?plan(x,z)-.33:y0,z]};if(g<72)verre(t(a,0),t(b,0),t(b,1),t(a,1),1);else Q(t(a,0),t(b,0),t(b,1),t(a,1),METAL,lin(g<88?'#6b5444':'#77604e'));
   if((g+112)%16===0){const e=.0045,p=(q,Y,h)=>{const r=(Y?9.4:8.8)+h,[x,z]=cc(q,r);return[x,Y?plan(x,z)-.33:y0,z]};Q(p(a-e,0,.05),p(a+e,0,.05),p(a+e,1,.05),p(a-e,1,.05),METAL,lin('#c3c7c5'));Q(p(a+e,0,.05),p(a+e,0,0),p(a+e,1,0),p(a+e,1,.05),METAL,lin('#a3a7a5'));Q(p(a-e,0,0),p(a-e,0,.05),p(a-e,1,.05),p(a-e,1,0),METAL,lin('#a3a7a5'))}}
  const M={at:(x,z)=>[x,z]},ro=(r,g0,g1,y,Y)=>{const p=[];for(let g=g0;g<=g1;g+=15)p.push(cc(g*D,r));choc(M,p,y,Y)};ro(9.1,-105,105,1675,1679);ro(11.5,105,255,1677,1688)};

 // --- aile : façade, bandeau à deux niveaux, promenade sur le toit ---
 const aile=()=>{const W=fil(AILE,S_),L=W.L,k=lin(BL),
  To=[[0,1677.2],[2,1677.55],[6.6,1678.23],[11.5,1679.06],[17.7,1680],[25.4,1680.9],[30,1681.05],[36,1680.85],[41.6,1680.45],[47,1680.25],[60,1680.15]],So=[[0,1675.55],[1.2,1675.6],[6.6,1676.7],[11.5,1677.4],[17.7,1678.3],[25.4,1679.3],[30,1679.6],[36,1679.4],[41.6,1679],[47,1678.8],[60,1678.75]],Fo=[[0,1675.72],[6.6,1677.3],[11.5,1678.15],[17.7,1679.1],[25.4,1680],[30,1680.2],[36,1680.05],[60,1679.6]],t=s=>li(To,s),u=s=>li(So,s),f=s=>li(Fo,s),
  g=s=>place(...W.at(s,.3)),S=pasS(W,0,L,1.1),bd=(a,b,ka,kb,l,c,fn=Q)=>{const q=lin(c);for(let i=1;i<S.length;i++){const s=S[i-1],r=S[i];fn(W.V(s,a(s),ka),W.V(r,a(r),ka),W.V(r,b(r),kb),W.V(s,b(s),kb),l,q)}},
  mi=s=>u(s)+(t(s)-u(s))*.6,B0=s=>Math.max(u(s),g(s)-.1);
  // sens : la façade regarde k > 0, s va du sud au nord ; vu de la place, le nord est à droite
  bd(B0,mi,.38,.62,METAL,BL);bd(mi,s=>mi(s)+.02,.62,.42,METAL,BL);bd(s=>mi(s)+.02,t,.42,.42,METAL,'#d3d5d3');bd(t,t,.42,.1,METAL,BL);bd(u,u,0,.38,METAL,'#c9cbc9');bd(t,s=>f(s)-.1,.1,.1,METAL,'#dfe0de');
  bd(s=>f(s)-.1,t,-3.7,-3.7,METAL,'#dfe0de');bd(t,t,-3.7,-4,METAL,BL);bd(t,s=>Math.min(t(s),pelouse(...W.at(s,-4)))-.6,-4,-4,METAL,BL);
  for(let i=1;i<S.length;i++){const s=S[i-1],r=S[i];for(let j=0;j<3;j++){const a=.1-3.8*j/3,b=.1-3.8*(j+1)/3;sol(W.V(s,f(s),a),W.V(r,f(r),a),W.V(r,f(r),b),W.V(s,f(s),b),sc(lin('#b59a78'),.93+.14*rn()))}}
  for(const s of[2.2,11,19.5,28,36.5,44])fin(()=>Q(W.V(s-.02,u(s)+.02,.4),W.V(s+.02,u(s)+.02,.4),W.V(s+.02,mi(s),.63),W.V(s-.02,mi(s),.63),METAL,lin('#8f9290')));
  // bouts des deux garde-corps au départ de la promenade
  Q(W.V(0,1675.4,.1),W.V(0,1675.4,.42),W.V(0,t(0),.42),W.V(0,t(0),.1),METAL,k);
  // pas de marche sur la promenade
  for(let s=.3;s<L-1;s+=.6){const a=W.at(s-.3,0),b=W.at(s+.3,0),M=seg(a,b);pas(M,-.03,M.L+.06,-3.7,.1,f(s))}
  {const P=[],V=[];for(const s of S){P.push(W.at(s,.26));V.push(W.at(s,-3.85))}const M={at:(x,z)=>[x,z]};for(let i=1;i<S.length;i++){choc(M,[P[i-1],P[i]],B0(S[i]),t(S[i]));choc(M,[V[i-1],V[i]],1675,t(S[i]));choc(M,[W.at(S[i-1],.02),W.at(S[i],.02)],1675,u(S[i]))}}
  // mur ouest prolongé au sud du départ
  {const a=[-1682.6,-1578.6],b=W.at(0,-3.7),M=seg(b,a),y=[1677.2,1676.35],n=6;for(let i=0;i<n;i++){const p=M.L*i/n,q=M.L*(i+1)/n,Y=u=>y[0]+(y[1]-y[0])*u/M.L;Q(M.V(p,1675.2),M.V(q,1675.2),M.V(q,Y(q)),M.V(p,Y(p)),METAL,k);Q(M.V(q,1675.2,-.3),M.V(p,1675.2,-.3),M.V(p,Y(p),-.3),M.V(q,Y(q),-.3),METAL,k);Q(M.V(p,Y(p)),M.V(q,Y(q)),M.V(q,Y(q),-.3),M.V(p,Y(p),-.3),METAL,k)}Q(M.V(M.L,1675.2),M.V(M.L,1675.2,-.3),M.V(M.L,y[1],-.3),M.V(M.L,y[1]),METAL,k);choc(M,[[0,-.15],[M.L,-.15]],1675,1677)}
  // façade : panneaux de verre gris jusqu'à la première porte, puis vitrage à montants clairs
  const V0=25.5,mon=(s,h0,h1,w=.05,kk=.05)=>{const a=W.at(s-w/2),b=W.at(s+w/2),M=seg(a,b);M.b(0,M.L,-.02,kk,h0,h1,4,'#c9ccca')},po=(s,r,c,y)=>{Q(W.V(s,g(s)-.1,.02),W.V(r,g(r)-.1,.02),W.V(r,Math.max(g(r)-.05,u(r)),.02),W.V(s,Math.max(g(s)-.05,u(s)),.02),METAL,c)};
  for(const[a,b]of pasS(W,2,V0,1.25).map((s,i,A)=>[s,A[i+1]]).filter(q=>q[1]))po(a+.012,b-.012,sc(lin(GRI),.93+.12*rn()));
  const P1=[V0+.1,V0+2.2],P2=[S_[6]+3.1,S_[6]+5.1];
  for(const[a,b]of pasS(W,V0,L,1.32).map((s,i,A)=>[s,A[i+1]]).filter(q=>q[1])){verre(W.V(a,g(a)-.1,.01),W.V(b,g(b)-.1,.01),W.V(b,u(b),.01),W.V(a,u(a),.01),2);mon(a,g(a)-.1,u(a));const M=seg(W.at(a),W.at(b));fin(()=>M.b(0,M.L,0,.05,g(a)+2.25,g(a)+2.31,4,'#c9ccca'));M.b(0,M.L,0,.05,g(a)-.1,g(a)+.12,4,'#b4b7b5')}
  for(const[a,b]of[P1,P2])fin(()=>{const M=seg(W.at(a),W.at(b)),y=g(a),w=M.L/2;for(const i of[0,1]){for(const x of[i*w,i*w+w-.09])M.b(x,.09,.02,.085,y,y+2.25,4,'#dcdedc');M.b(i*w,w,.02,.085,y+2.16,y+2.25,4,'#dcdedc');M.b(i*w,w,.02,.085,y,y+.14,4,'#dcdedc')}for(const x of[w-.16,w+.12])M.b(x,.04,.085,.14,y+.8,y+1.5,4,'#8d918f')});
  {const M=seg(W.at(16.6),W.at(23.4));X.ensV(M.V(0,1677.42,.1),M.V(M.L,1677.42,.1),M.V(M.L,1678.24,.1),M.V(0,1678.24,.1),['vd_dome'])}
  {const M=seg(W.at(P2[1]+.15),W.at(P2[1]+1.35)),y=g(P2[1])+1.15;X.ensV(M.V(0,y,.05),M.V(M.L,y,.05),M.V(M.L,y+.49,.05),M.V(0,y+.49,.05),['vd_porte'])}
  // deux souches blanches sur le toit, vues depuis la place
  for(const s of[37,40]){const[x,z]=W.at(s,-4.7),M=seg([x-.2,z+.2],[x+.2,z+.2]);M.b(0,.4,-.4,0,1680.2,1681.35,9,BL);neige(M,0,.4,-.4,0,1681.35,.06)}
  // pelouse derrière le mur ouest : raccord avec le terrain
  for(let i=1;i<S.length;i++){const s=S[i-1],r=S[i];for(let j=0;j<3;j++){const a=-4-j*1.3,b=a-1.3,y=(s,q)=>{const c=W.at(s,q);return Math.min(pelouse(...c)+.03,t(s)+.1)};sol(W.V(s,y(s,a),a),W.V(r,y(r,a),a),W.V(r,y(r,b),b),W.V(s,y(s,b),b),sc([.07,.14,.03],.9+.2*rn()))}}};

 // --- place, trottoir, mobilier ---
 const dalles=()=>{const DA=['#c4c1b9','#bdbab2','#cbc8c0','#b8b4ab','#c9c3b7'];
  for(let z=-1578,j=0;z>-1634;z-=1,j++){const za=z,zb=z-1,zm=z-.5,ou=q=>q>-1586.5?xO(q):(()=>{let a=-1696,b=-1682;for(let i=0;i<18;i++){const c=(a+b)/2;proj(c,q)[1]>.05?b=c:a=c}return b})(),es=q=>q<-1627.5?-1667-(-1627.5-q)*2.5:xE(q);
   const n=Math.max(1,Math.round((es(zm)-ou(zm))/2.1));for(let i=0;i<n;i++){const f=(q,h)=>{const a=ou(q),b=es(q);return a+(b-a)*h},h0=i/n,h1=(i+1)/n,p=(q,h)=>{const x=f(q,h);return[x,place(x,q),q]},c=p(zm,(h0+h1)/2);sol(p(za,h0),p(za,h1),p(zb,h1),p(zb,h0),sc(lin(DA[(rn()*5)|0]),.95+.08*rn()));const w=(f(zm,h1)-f(zm,h0));pas(seg([c[0]-w/2,zm],[c[0]+w/2,zm]),0,w,-.5,.5,c[1])}}
  {const a=xO(-1578),b=xE(-1578),n=5;for(let i=0;i<n;i++){const p=a+(b-a)*i/n,q=a+(b-a)*(i+1)/n;Q([p,place(p,-1578)-.6,-1578],[q,place(q,-1578)-.6,-1578],[q,place(q,-1578),-1578],[p,place(p,-1578),-1578],CIMENT,lin('#b9b6ae'))}}
  // caniveaux gris : un arc autour du tambour, une longue courbe le long de l'aile
  const can=(P,w=.13)=>{for(let i=1;i<P.length;i++){const M=seg(P[i-1],P[i]),v=(u,k)=>{const c=M.at(u,k);return[c[0],place(...c)+.012,c[1]]},n=Math.max(1,Math.round(M.L/1.2));for(let j=0;j<n;j++)sol(v(M.L*j/n,-w/2),v(M.L*(j+1)/n,-w/2),v(M.L*(j+1)/n,w/2),v(M.L*j/n,w/2),lin('#6f706e'))}};
  can([[-1688.7,-1626],[-1688.6,-1618],[-1688,-1609],[-1687,-1604.5],[-1684.5,-1600],[-1681,-1596.6],[-1677,-1594.2]]);can([...Array(13)].map((_,i)=>{const a=(-58+i*10.5)*Math.PI/180;return[CX+Math.sin(a)*12.4,CZ+Math.cos(a)*12.4]}));
  // trottoir rouge élargi : de la bande de 1,6 m du jeu jusqu'aux dalles, bordure béton entre les deux
  const ax=z=>li([[-1653.7,-1659.8],[-1646.3,-1660.5],[-1638.9,-1661.2],[-1631.5,-1661.9],[-1624.2,-1662.5],[-1615.8,-1663.3],[-1611.8,-1663.7],[-1604.7,-1664.4],[-1596.9,-1665.2],[-1588.9,-1666],[-1581,-1666.9],[-1573.7,-1667.6]],z)-1.7; // bord ouest de la chaussée resserrée
  for(let z=-1578;z>-1646;z-=2){const q=z-2,a=ax(z)-.7,b=ax(q)-.7,c=xE(z),d=xE(q),e=(z>-1628?rue(z)+.24:rue(z)+.24),f=rue(q)+.24;if(a-c>.05||b-d>.05)sol([Math.max(a,c+.02),rue(z)+.15,z],[c,e,z],[d,f,q],[Math.max(b,d+.02),rue(q)+.15,q],sc([.123,.074,.075],.95+.08*rn()));sol([c,e+.012,z],[c+.16,e+.012,z],[d+.16,f+.012,q],[d,f+.012,q],lin('#b9b6ae'))}
  // bordure et caniveau au carrefour, où le trottoir du jeu s'interrompt
  {const M=seg([-1668.12,-1608.3],[-1667.02,-1619.8]);for(let i=0;i<Math.floor(M.L);i++){const y=rue(M.at(i+.5)[1]);M.b(i,.992,-.17,0,y-.2,y+.26,9,sc(lin('#b3b0a8'),.93+.14*rn()));sol(M.V(i,y+.255,-1.3),M.V(i+1,y+.255,-1.3),M.V(i+1,y+.255,-.17),M.V(i,y+.255,-.17),[.165,.075,.066])}}
  // jardin au pied de la tour : pelouse jusqu'au trottoir rouge
  {const p=[[-1657.5,-1589],[-1657.5,-1602.4],[-1655,-1604.2],[-1652.3,-1603.2],[-1639.5,-1591.5],[-1641,-1588.5]],k=lin('#4b5f2e');for(let z=-1605;z<-1588;z+=.3){const c=z+.15,xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>c!==b[1]>c)xs.push(a[0]+(b[0]-a[0])*(c-a[1])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);if(xs.length<2)continue;const n=Math.max(1,Math.round((xs[1]-xs[0])/.9));for(let j=0;j<n;j++){const a=xs[0]+(xs[1]-xs[0])*j/n,b=xs[0]+(xs[1]-xs[0])*(j+1)/n;K.quad(...[[a,z+.3],[b,z+.3],[b,z],[a,z]].map(([x,z])=>[x,K.hAt(x,z)+.09,z]),11,sc(k,.9+.2*rn()))}}}
  fin(()=>{for(let z=-1579;z>-1647;z-=2.2)borne(ax(z)-.32,z,rue(z)+.13);for(const[x,z]of[[-1657.4,-1606.9],[-1656.3,-1608.4],[-1654,-1608.6],[-1652.2,-1607.7],[-1656.6,-1639],[-1656.6,-1636.6],[-1656.6,-1634.2],[-1656.6,-1631.6],[-1656.5,-1629],[-1655.2,-1626.2],[-1651,-1621.4],[-1649,-1619.3],[-1646.6,-1617.6],[-1643.4,-1616],[-1640.2,-1613.6]])borne(x,z,K.hAt(x,z));const N=[[-1669,-1652.6,1678.85],[-1671.2,-1654.3,1678.95],[-1673.6,-1655.5,1679.02],[-1676,-1656.1,1679.08],[-1678.4,-1656.7,1679.13],[-1680.8,-1657.2,1679.2],[-1683.2,-1657.8,1679.25],[-1685.6,-1658.4,1679.3],[-1688,-1659.1,1679.37],[-1690.4,-1659.9,1679.42]];for(const[x,z,y]of N)borne(x,z,y)});
  for(const[x,z]of[[-1690.1,-1608.5],[-1689.3,-1603.6],[-1686.2,-1600.3],[-1684.9,-1597.9],[-1681.9,-1594.4],[-1677.8,-1592.2],[-1670.5,-1591],[-1669.8,-1601.8],[-1667.75,-1612.9],[-1667.1,-1628.2]])totem(x,z,x>-1667.3?rue(z)+.24:place(x,z));
  // socle aux lettres rouille et bancs à lames
  {const M=seg([-1681.2,-1611.9],[-1680.3,-1615.3]);const y=place(-1680.5,-1613.5);M.b(0,M.L,-.55,0,y-.2,y+1.45,9,'#c9c8c3');X.ensV(M.V(.35,y+1.44,-.2),M.V(M.L-.35,y+1.44,-.2),M.V(M.L-.35,y+2.0,-.2),M.V(.35,y+2.0,-.2),['vd_rouille']);const F=seg(M.at(M.L,-.2),M.at(0,-.2));X.ensV(F.V(.35,y+1.44,.01),F.V(F.L-.35,y+1.44,.01),F.V(F.L-.35,y+2.0,.01),F.V(.35,y+2.0,.01),['vd_ellior']);choc(M,[[0,0],[M.L,0],[M.L,-.55],[0,-.55],[0,0]],y,y+1.45);neige(M,0,M.L,-.55,0,y+1.45);
   const E=seg(M.at(M.L+.1,-.6),M.at(-.6,-.6)),b=(S,u,w,k0,k1)=>{const h=.46;for(let j=0;j<5;j++)S.b(u,w,k0,k1-.01*(j%2),y+.02+j*.085,y+.075+j*.085,4,'#8f9395');S.b(u+.05,w-.1,k0+.05,k1-.06,y-.1,y+.42,4,'#4b4e50');S.b(u,w,k0,k1,y+h-.03,y+h,4,'#b7bab9');neige(S,u,w,k0,k1,y+h);choc(S,[[u,k1],[u+w,k1],[u+w,k0],[u,k0],[u,k1]],y,y+h)};b(E,0,E.L,0,.95);
   const F2=seg([-1686.4,-1609.6],[-1683.9,-1611]);b(F2,0,F2.L,-.6,0)}
  // socle blanc et figure de bronze (silhouette approchée)
  {const M=seg([-1688.1,-1618.5],[-1688.1,-1615.7]),y=place(-1688.4,-1617);M.b(0,2.8,-.95,0,y-.1,y+.14,9,BL);for(const u of[.35,2.3])M.b(u,.16,-.55,-.4,y+.14,y+.72,4,'#5a3524');M.b(.2,2.4,-.56,-.38,y+.72,y+.8,4,'#5a3524');tube([M.V(.5,y+.86,-.47),M.V(.95,y+1.0,-.47),M.V(1.45,y+1.03,-.47),M.V(1.8,y+1.12,-.47)],.1,'#4a3224',0,7);tube([M.V(1.8,y+1.1,-.47),M.V(1.98,y+1.22,-.47)],.095,'#4a3224',0,7);tube([M.V(1.6,y+1.02,-.42),M.V(2.1,y+.9,-.3),M.V(2.4,y+.86,-.47)],.04,'#4a3224',0,6);tube([M.V(.5,y+.88,-.4),M.V(.25,y+.95,-.35)],.05,'#4a3224',0,6);choc(M,[[0,0],[2.8,0],[2.8,-.95],[0,-.95],[0,0]],y,y+1)}
  edicule()};
 // bouche d'accès vitrée : soubassement à lames par gradins, vitrages, dalle de toit
 const edicule=()=>{const C=[[-1670.75,-1614],[-1667.45,-1613.75],[-1667.1,-1616.9],[-1669.8,-1618.1]],yt=1678.3,k=lin('#c3c6c5'),bas=[[1676.95,1677.35,1677.35],[1677.35,1677.35,1677.35],[1677.35,1677.15,1676.95],[1676.95,1676.95,1676.95]];
  C.forEach((p,i)=>{const M=seg(p,C[(i+1)%4]),n=i===1||i===2?3:3,w=M.L/n;for(let j=0;j<n;j++){const u=w*j,B=bas[i][j],y=Math.min(place(...M.at(u,.05)),place(...M.at(u+w,.05)));M.b(u,w,-.12,-.03,y-.15,B,4,'#5d6163');fin(()=>{for(let v=B-.05;v>y;v-=.085)M.b(u,w,-.04,.0,v-.05,v,4,'#a9adae')});M.b(u,w,-.13,.02,B-.02,B+.03,4,'#b9bdbc');verre(M.V(u,B+.03,-.03),M.V(u+w,B+.03,-.03),M.V(u+w,yt,-.03),M.V(u,yt,-.03),3)}
   for(const u of[0,M.L-.07])M.b(u,.07,-.1,-.03,1676.6,yt,4,'#b4b8b7');M.b(-.12,M.L+.24,-.2,.12,yt,yt+.13,4,'#b9bcbb');choc(M,[[0,-.05],[M.L,-.05]],1675.5,yt)});
  const v=(p,y)=>[p[0],y,p[1]];Q(v(C[0],yt+.1),v(C[1],yt+.1),v(C[2],yt+.1),v(C[3],yt+.1),METAL,sc(k,.75));Q(v(C[3],yt),v(C[2],yt),v(C[1],yt),v(C[0],yt),METAL,sc(k,.6));K.quad(v(C[0],yt+.17),v(C[1],yt+.17),v(C[2],yt+.17),v(C[3],yt+.17),5,NEIGE);Q(v(C[0],1676.62),v(C[1],1676.72),v(C[2],1676.92),v(C[3],1676.72),CIMENT,lin('#2e3132'));
  const E=(i,n,u,w,y,h)=>{const M=seg(C[i],C[(i+1)%4]);X.ensV(M.V(u,y,.0),M.V(u+w,y,.0),M.V(u+w,y+h,.0),M.V(u,y+h,.0),[n])};E(1,'vd_dome',.35,2,1677.94,.25);E(1,'vd_texte',.35,1.45,1677.58,.26);E(1,'vd_dept',2.1,.8,1677.62,.24);E(2,'vd_dome',.5,1.9,1677.9,.24);E(0,'vd_fleche',.2,.95,1677.35,.4)};

 // --- rampe à barreaux, pelouse, arbustes, muret, allée du 737 ---
 const jardin=()=>{const G_=[[-1666.95,-1627.6],[-1669.6,-1628.8],[-1672.4,-1630.6],[-1673.2,-1632.2]],y0=[1677.05,1676.95,1676.9,1676.9];
  // muret bas et garde-corps blanc, le long de la descente vers la porte du tambour
  muret(G_.map((p,i)=>[...p,1676,y0[i]]),.28,'#dcdbd5');for(let i=1;i<G_.length;i++){const M=seg(G_[i-1],G_[i]),y=u=>y0[i-1]+(y0[i]-y0[i-1])*u/M.L,W='#e4e6e4',h=1.02;fin(()=>{const n=Math.round(M.L/.125);for(let j=0;j<=n;j++){const u=(M.L-.02)*j/n,Y=y(u);M.b(u,.018,-.17,-.12,Y,Y+h,4,W)}for(const[v,e]of[[h,.05],[.08,.04]]){const c=lin(W);Q(M.V(0,y(0)+v,-.11),M.V(M.L,y(M.L)+v,-.11),M.V(M.L,y(M.L)+v+e,-.11),M.V(0,y(0)+v+e,-.11),METAL,c);Q(M.V(M.L,y(M.L)+v,-.18),M.V(0,y(0)+v,-.18),M.V(0,y(0)+v+e,-.18),M.V(M.L,y(M.L)+v+e,-.18),METAL,c);Q(M.V(0,y(0)+v+e,-.11),M.V(M.L,y(M.L)+v+e,-.11),M.V(M.L,y(M.L)+v+e,-.18),M.V(0,y(0)+v+e,-.18),METAL,c)}});choc(M,[[0,-.15],[M.L,-.15]],1676,1678)}
  // massif de terre entre la rampe et le trottoir
  {const xr=z=>z>-1632.2?li([[-1632.2,-1673],[-1630.6,-1672.2],[-1628.8,-1669.4],[-1627.7,-1667]],z):CX+Math.sqrt(Math.max(0,81-(z-CZ)**2)),y=(x,z)=>Math.min(pelouse(x,z)+.02,1676.97+.09*(x-xr(z))+.12*Math.max(0,-1628-z)),n=8;for(let i=0;i<n;i++)for(let j=0;j<4;j++){const z=-1627.8-i*8.6/n,q=z-8.6/n,p=(z,t)=>{const a=xr(z),x=a+(xE(z)-a)*t;return[x,y(x,z),z]};sol(p(z,j/4),p(z,(j+1)/4),p(q,(j+1)/4),p(q,j/4),sc(lin('#7d6a4e'),.9+.2*rn()))}}
  // anneau d'herbe entre le bord du disque et le terrain
  const n=30,A=i=>(88+i*(262-88)/n)*Math.PI/180;for(let i=0;i<n;i++)for(let j=0;j<3;j++){const p=(a,r)=>{const x=CX+Math.sin(a)*r,z=CZ+Math.cos(a)*r;return[x,Math.min(pelouse(x,z)+.03,plan(x,z)-.12+(r-11.3)*.25),z]},r=11.3+j*1.25,q=r+1.25;if(p(A(i),q)[0]>xE(p(A(i),q)[2])||proj(CX+Math.sin(A(i+1))*q,CZ+Math.cos(A(i+1))*q)[1]>-4&&proj(CX+Math.sin(A(i))*r,CZ+Math.cos(A(i))*r)[0]<49)continue;sol(p(A(i),r),p(A(i+1),r),p(A(i+1),q),p(A(i),q),sc([.07,.14,.03],.9+.2*rn()))}
  // arbustes en rang autour du disque, de l'est au nord-ouest
  for(let i=0;i<24;i++){const a=(84+i*6.6)*Math.PI/180,r=12.7+.5*rn(),x=CX+Math.sin(a)*r,z=CZ+Math.cos(a)*r;pots(seg([x-.15,z],[x+.15,z]),0,.3,0,pelouse(x,z)-.05,[.85+.5*rn(),.42+.14*rn(),[.32,.52,.26]])}
  for(let i=0;i<7;i++){const t=i/6,x=-1667.7-5*t,z=-1628.7-2.4*t;pots(seg([x-.15,z-.4],[x+.15,z-.4]),0,.3,0,1676.95,[1+.3*rn(),.45,[.26,.44,.2]])}
  // bordure béton, puis muret blanc le long du trottoir nord et son retour sur l'allée
  const bo=[[-1666.9,-1627.7,1677.15],[-1666.8,-1633.5,1677.48],[-1666.8,-1640,1677.84],[-1667.4,-1645.5,1678.14],[-1669.5,-1649.5,1678.6],[-1673.5,-1651.8,1678.98],[-1677.8,-1653.2,1679.2]];muret(bo.map(([x,z,y])=>[x,z,y-.3,y+.1]).reverse().reverse(),.16,'#b9b6ae');
  const mu=[[-1677.8,-1653.2,1678.9,1679.98],[-1684,-1654.8,1679.05,1680.1],[-1690.5,-1656.3,1679.25,1680.3]];muret(mu,.25,'#dcdcd8');muret([[-1690.5,-1656.3,1679.4,1680.3],[-1692.4,-1651.5,1680,1680.75],[-1694,-1647.5,1680.3,1681.1]],.25,'#dcdcd8');
  // allée claire : du trottoir au pied de la façade
  const al=[[[-1690.8,-1657],[-1696.9,-1658.4]],[[-1692.8,-1652],[-1696.4,-1653.4]],[[-1694.4,-1648],[-1698,-1649.4]],[[-1698.8,-1637.4],[-1702.2,-1638.7]],[[-1702.4,-1628.3],[-1705.8,-1629.6]]];for(let i=1;i<al.length;i++){const[a,b]=al[i-1],[c,d]=al[i],n=Math.round(Math.hypot(c[0]-a[0],c[1]-a[1])/1.1);for(let j=0;j<n;j++)for(let h=0;h<3;h++){const p=(t,e)=>{const x=(a[0]*(1-t)+c[0]*t)*(1-e)+(b[0]*(1-t)+d[0]*t)*e,z=(a[1]*(1-t)+c[1]*t)*(1-e)+(b[1]*(1-t)+d[1]*t)*e;return[x,pelouse(x,z)+.045,z]};sol(p(j/n,h/3),p((j+1)/n,h/3),p((j+1)/n,(h+1)/3),p(j/n,(h+1)/3),sc(lin('#bfbbb2'),.94+.1*rn()))}}};

 return{vd_dome(){graine(737);coupole();aile();dalles();jardin()},
 // --- Maison Valbergane : pignons vitrés à l'est, charpente de bois clair au nu du toit ---
 vd_valbergane(){graine(1970);const t=.36756,c=Math.cos(t),s=Math.sin(t),LW=(u,w)=>[(u-2196.919)*c-(w-931.364)*s,(u-2196.919)*s+(w-931.364)*c],
  M=seg(LW(16.3,32),LW(16.3,-4.5)),u=w=>32-w,V=(w,y,k=0)=>M.V(u(w),y,k),y0=1681,BB='#b98d5c',GR='#4a4f50',b=(w1,w0,k0,k1,a,z,l,q)=>M.b(u(w1),w1-w0,k0,k1,a,z,l,q),FA=[[8.07,1688.45],[15.66,1688.45],[23.18,1688.45]];
  // rez vitré, bandeau blanc laissé au mur ordinaire, triangles vitrés
  const vit=(w1,w0,a,z,n)=>{for(let i=0;i<n;i++){const p=w1-(w1-w0)*i/n,q=w1-(w1-w0)*(i+1)/n;verre(V(p,a,.06),V(q,a,.06),V(q,z,.06),V(p,z,.06),2);b(p+.03,p-.03,.05,.11,a,z,METAL,GR)}b(w0+.06,w0,.05,.11,a,z,METAL,GR);b(w1,w0,.05,.11,z-.07,z,METAL,GR);b(w1,w0,.05,.11,a,a+.09,METAL,GR)};
  vit(18.5,5,y0+.05,1683.3,10);vit(24,21,y0+.05,1683.3,2);
  const tr=(f,g)=>{const[w,y]=f,h=y-.62-1685.1,d=g*h,a=w+g*.16,p=[V(a,1685.1,.06),V(a+d,1685.1,.06),V(a,1685.1+h,.06)];g>0?verre(p[1],p[0],p[2],null,2):verre(p[0],p[1],p[2],null,2);const x0=Math.min(a,a+d),x1=Math.max(a,a+d);b(x1,x0,.05,.12,1685.03,1685.12,METAL,GR);const m=a+d*.45;b(m+.03,m-.03,.05,.12,1685.1,1685.1+h*.55,METAL,GR)};
  tr(FA[0],1);tr(FA[0],-1);tr(FA[1],-1);tr(FA[2],1);tr(FA[2],-1);
  // pièce de charpente inclinée dans le plan du pignon ; (w,y) des deux bouts, e hauteur vue
  const K0=1.44,K1=1.68,inc=(wa,ya,wb,yb,e=.26,ka=K0,kb=K1)=>{if(wa<wb)[wa,ya,wb,yb]=[wb,yb,wa,ya];const l=Math.hypot(wb-wa,yb-ya),nx=(yb-ya)/l*e/2,ny=(wa-wb)/l*e/2,q=M.O.va(BB,.16),A=[wa+nx,ya-ny],B=[wb+nx,yb-ny],C=[wb-nx,yb+ny],D=[wa-nx,ya+ny],v=(p,k)=>V(p[0],p[1],k);Q(v(A,kb),v(B,kb),v(C,kb),v(D,kb),BOIS,q);Q(v(B,ka),v(A,ka),v(D,ka),v(C,ka),BOIS,sc(q,.8));Q(v(D,kb),v(C,kb),v(C,ka),v(D,ka),BOIS,q);Q(v(A,ka),v(B,ka),v(B,kb),v(A,kb),BOIS,sc(q,.75))};
  for(const[w,y]of FA){const Y=y-.36;for(const g of[1,-1]){const d=g<0&&w<9?7.05:7.25;inc(w,Y,w+g*d,Y-d)}}
  inc(-.36,1685.17,-4.3,1681.23);inc(-.36,1685.17,2.35,1682.46);
  const po=(w,y,e=.24)=>b(w+e/2,w-e/2,K0+.02,K1-.03,y0-.1,y,BOIS,M.O.va(BB,.14));for(const[w,y]of FA)po(w,y-.45);po(11.87,1684.2);po(19.42,1684.2);po(4.3,1684.1);po(27.2,1684.0);
  // contour de porte dans le petit pignon blanc du nord
  fin(()=>{for(const w of[-.2,-1.3])b(w+.02,w-.02,0,.015,1680.8,1682.95,METAL,'#b9bab6');b(-.2,-1.3,0,.015,1682.93,1682.97,METAL,'#b9bab6')});
  // porte de service enfoncée dans le versant nord
  {const N=seg(LW(18,-4.5),LW(1.5,-4.5)),a=18-11.4;N.b(a-.12,1.44,-2.2,.02,1679.7,1682.35,9,'#a7a8a4');N.b(a,1.2,.0,.03,1679.72,1682.22,4,'#55585a');N.b(a-.12,.12,.02,.3,1679.7,1682.35,9,'#a7a8a4');N.b(a+1.2,.12,.02,.3,1679.7,1682.35,9,'#a7a8a4');N.b(a-.12,1.44,.02,.3,1682.22,1682.38,9,'#a7a8a4');N.b(a+.08,1.04,.03,.06,1679.75,1682,4,'#9a9c99');N.b(a+.98,.04,.06,.1,1680.7,1680.85,4,'#77797a');neige(N,a-.12,1.44,-2.2,.02,1682.35,.1)}
  // sortie de conduit sur le versant sud du deuxième toit
  {const p=LW(9,17.4),S=seg([p[0]-.16,p[1]+.16],[p[0]+.16,p[1]+.16]);S.b(0,.32,-.32,0,1686.4,1687.75,4,'#54585a')}
  // versant sud du troisième toit : bac métallique gris à nervures (blanc l'hiver, comme les autres toits)
  {const n=33,v=(x,w,e)=>{const[a,b]=LW(x,w);return[a,1688.45-(w-23.18)+e,b]},Z=lin('#7e868a');for(let i=0;i<n;i++){const p=1.45+16.6*i/n,q=1.45+16.6*(i+1)/n;sol(v(p,23.25,.1),v(q,23.25,.1),v(q,32.05,.1),v(p,32.05,.1),sc(Z,i%2?.9:1.06))}}
  this.vd_dome()}}};
