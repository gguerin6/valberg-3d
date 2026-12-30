import*as T from'three';import{sun,NEI,JR}from'./gfx.js';import{ESC}from'./rues_data.js';import{P as GPS}from'./data.js';
// Neige vivante : carte de déformation autour du joueur (creux et bourrelets) et projections éclairées
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeNeige({ren,sc,mobile,planche,surf}){
 /* ---------- traces creusées ---------- */
 const N=mobile?1024:2048,S=mobile?28:40,px=S/N,rt=new T.WebGLRenderTarget(N,N,{type:T.HalfFloatType,depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,anisotropy:mobile?2:8});
 const MQ=160,pos=new Float32Array(MQ*12),uv=new Float32Array(MQ*8),da=new Float32Array(MQ*16),ix=[];for(let i=0;i<MQ;i++)ix.push(i*4,i*4+1,i*4+2,i*4+2,i*4+1,i*4+3);const g=new T.BufferGeometry();for(const[k,a,n]of[['position',pos,3],['uv',uv,2],['da',da,4]])g.setAttribute(k,new T.BufferAttribute(a,n).setUsage(T.DynamicDrawUsage));g.setIndex(ix);
 // u : travers de -1 à 1 (2,6 fois la demi-largeur du creux) ; da : profondeur, bourrelet gauche, bourrelet droit, neige retournée
 const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,side:T.DoubleSide,vertexShader:'attribute vec4 da;varying vec2 v;varying vec4 d;varying vec2 w;void main(){v=uv;d=da;w=position.xy;gl_Position=vec4(position.xy*2.-1.,0.,1.);}',
  fragmentShader:`varying vec2 v;varying vec4 d;varying vec2 w;float h(vec2 p){p=mod(p,512.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){float u=v.x*2.6,q=n(w*512.)*.6+n(w*230.)*.4;float a=abs(u)+(q-.5)*.34*d.w;float c=pow(max(0.,1.-pow(min(a,1.),2.6)),.55)*d.x;float s=u<0.?d.y:d.z;float b=exp(-pow((a-1.42)/.40,2.))*s*(.55+.9*q);float ch=smoothstep(1.,1.35,a)*smoothstep(2.6,1.7,a)*min(1.,s*9.)+.35*step(a,1.)*d.w;gl_FragColor=vec4(c,b,ch,1.);}`});
 const me=new T.Mesh(g,m);me.frustumCulled=false;const s2=new T.Scene(),cam=new T.Camera();s2.add(me);const der=new Map();let n=0,cx=null,cz=null,vide=true;
 const mod=(a,b)=>((a%b)+b)%b,black=new T.Color(0),oc=new T.Color();
 const nett=f=>{const au=ren.autoClear,a=ren.getClearAlpha(),t=ren.getRenderTarget();ren.getClearColor(oc);ren.setClearColor(black,0);ren.setRenderTarget(rt);f();rt.scissorTest=false;rt.scissor.set(0,0,N,N);ren.setRenderTarget(t);ren.setClearColor(oc,a);ren.autoClear=au};
 const bande=(x,z,w,h)=>{if(w<=0||h<=0)return;rt.scissorTest=true;rt.scissor.set(x,z,w,h);ren.setRenderTarget(rt);ren.clear(true,false,false)};
 const O={size:S,vide(){nett(()=>{rt.scissorTest=false;ren.setRenderTarget(rt);ren.clear(true,false,false)});cx=null;n=0;vide=true},
  // segment creusé de A à B, demi-largeur w ; prof en m ; bg/bd bourrelets en m ; ret : neige retournée 0..1
  // id : ruban continu, chaque segment repart exactement des bords du précédent
  creuse(ax,az,bx,bz,w,prof,bg,bd,ret,id){let dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<(id?.06:1e-4))return false;dx/=l;dz/=l;const W=w*2.6,sx=dz*W,sz=-dx*W,D1=[prof,bg,bd,ret],L=id&&der.get(id),ok=L&&Math.hypot(L.x-ax,L.z-az)<.02,e=ok?0:.012;bx+=dx*.004;bz+=dz*.004;const A=ok?L.P:[[ax-dx*e-sx,az-dz*e-sz],[ax-dx*e+sx,az-dz*e+sz]],D0=ok?L.D:D1,F=[[bx-sx,bz-sz],[bx+sx,bz+sz]];if(id)der.set(id,{x:bx-dx*.004,z:bz-dz*.004,P:F,D:D1});const ox=Math.floor(ax/S),oz=Math.floor(az/S),P=[...A,...F].map(p=>[p[0]/S-ox,p[1]/S-oz]);let x0=9,x1=-9,z0=9,z1=-9;for(const p of P){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])}
   for(const i of[-1,0,1])for(const j of[-1,0,1]){if(x1+i<0||x0+i>1||z1+j<0||z0+j>1||n>=MQ)continue;for(let k=0;k<4;k++){const q=n*4+k;pos[q*3]=P[k][0]+i;pos[q*3+1]=P[k][1]+j;uv[q*2]=k%2?1:-1;uv[q*2+1]=0;da.set(k<2?D0:D1,q*4)}n++}return true},
  // empreinte de chaussure ; sg : côté
  pied(x,z,ya,sg,pr){const s=Math.sin(ya),c=Math.cos(ya),X=x+c*.10*sg,Z=z-s*.10*sg;O.creuse(X-s*.125,Z-c*.125,X-s*.055,Z-c*.055,.034,pr,pr*.2,pr*.2,.2);O.creuse(X-s*.06,Z-c*.06,X+s*.02,Z+c*.02,.027,pr*.7,pr*.16,pr*.16,.2);O.creuse(X+s*.0,Z+c*.0,X+s*.115,Z+c*.115,.044,pr,pr*.25,pr*.25,.3)},
  trou(x,z,r,prof,b){for(let k=0;k<3;k++){const a=k*1.05;O.creuse(x-Math.sin(a)*r*.35,z-Math.cos(a)*r*.35,x+Math.sin(a)*r*.35,z+Math.cos(a)*r*.35,r,prof,b,b,1)}},
  suit(x,z){const a=Math.round(x/px),b=Math.round(z/px),H=N/2;NEI.uT.value.set(1/S,x,z,NEI.uT.value.w);if(cx===null||Math.abs(a-cx)>=N||Math.abs(b-cz)>=N){O.vide();cx=a;cz=b;return}if(a===cx&&b===cz)return;if(!vide)nett(()=>{const f=(d,c,o)=>{if(!d)return;let p=d>0?c+H:c-H+d,l=Math.abs(d);p=mod(p,N);const l1=Math.min(l,N-p);o(p,l1);o(0,l-l1)};f(a-cx,cx,(p,l)=>bande(p,0,l,N));f(b-cz,cz,(p,l)=>bande(0,p,N,l))});cx=a;cz=b},
  rend(){if(!n)return;vide=false;for(const k of['position','uv','da']){const A=g.attributes[k];A.clearUpdateRanges();A.addUpdateRange(0,n*4*A.itemSize);A.needsUpdate=true}g.setDrawRange(0,n*6);const au=ren.autoClear,t=ren.getRenderTarget(),sh=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.autoClear=false;ren.setRenderTarget(rt);ren.render(s2,cam);ren.setRenderTarget(t);ren.autoClear=au;ren.shadowMap.autoUpdate=sh;n=0},on(v){NEI.uT.value.w=v?S:0}};
 NEI.tr.value=rt.texture;NEI.uT.value.set(1/S,0,0,0);O.vide();
 /* ---------- projections ---------- */
 const M=mobile?800:2600,A=new Float32Array(M*4),B=new Float32Array(M*4),C=new Float32Array(M*4),st=[];for(let i=0;i<M;i++)st.push({v:0});
 const q=new T.InstancedBufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3));q.setIndex([0,1,2,2,1,3]);for(const[k,a]of[['iA',A],['iB',B],['iC',C]])q.setAttribute(k,new T.InstancedBufferAttribute(a,4).setUsage(T.DynamicDrawUsage));q.instanceCount=0;
 const tx=new T.Texture(planche);tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.flipY=false;tx.needsUpdate=true;
 const pm=new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,uniforms:{t:{value:tx},s:{value:sun},lum:{value:1},te:{value:0},px:{value:.0012}},
  // iA : position, taille ; iB : vitesse à l'écran (étirement), type ; iC : transparence, image, hauteur du sol, hasard
  vertexShader:`attribute vec4 iA,iB,iC;varying vec2 u;varying vec4 d;varying vec3 wp;varying vec2 ax;varying float ty;uniform float px;void main(){ty=iB.w;vec4 c=viewMatrix*vec4(iA.xyz,1.);float z=max(.1,-c.z),r=iA.w;float al=iC.x;if(ty>.5&&ty<1.5){float m=px*z;al*=min(1.,r*r/(m*m)*2.);r=max(r,m);}vec2 v=(viewMatrix*vec4(iB.xyz,0.)).xy;float l=length(v);vec2 e=l>.001?v/l:vec2(0.,1.);vec2 p=position.xy;float an=iC.w*6.2831;
   vec2 q;if(ty<.5){q=p*r*vec2(iC.w>.5?-1.:1.,1.);}else if(ty<1.5){float k=min(l*.020,r*7.);q=e*(p.y*(r+k))+vec2(e.y,-e.x)*p.x*r;}else if(ty<2.5){float k=1.+min(l*.10,1.2);q=e*p.x*r*k+vec2(-e.y,e.x)*p.y*r;}else q=mat2(cos(an),sin(an),-sin(an),cos(an))*p*r;
   c.xy+=q;c.z+=min(.25,r*.4);u=p*.5+.5;float im=iC.y;u=(vec2(mod(im,4.),floor(im*.25+.001))+vec2(u.x,1.-u.y))/4.;d=vec4(al,iC.zw,z);wp=iA.xyz+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*q.y+vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*q.x;vec3 S=(viewMatrix*vec4(vec3(0.),0.)).xyz;ax=p;gl_Position=projectionMatrix*c;}`,
  fragmentShader:JR+`uniform sampler2D t;uniform vec3 s;uniform float lum,te;varying vec2 u;varying vec4 d;varying vec3 wp;varying vec2 ax;varying float ty;void main(){vec3 V=normalize(wp-cameraPosition);float f=max(dot(V,s),0.);vec3 R=normalize(cross(V,vec3(0.,1.,0.)));float sl=dot(s,R);vec3 S=vec3(1.45,1.24,1.02)*lum*soC(s),K=vec3(.36,.48,.70)*jrF(s);vec3 c;float a;
   if(ty>.5&&ty<1.5){a=smoothstep(1.,.35,length(ax))*d.x;c=K*.9+S*(.55+2.2*pow(f,5.))*(.6+1.6*step(.86,fract(d.z*91.7+wp.y*9.+wp.x*7.)));}
   else{vec4 q=texture2D(t,u);a=q.r*d.x;float L=mix(q.g,sl>0.?1.-q.b*.6:q.b,.40);L=smoothstep(.12,.95,L);c=K*(.42+.45*q.g)+S*(.06+.50*L)+S*(pow(f,6.)*.7+pow(f,40.)*1.2)*(1.-q.r*.7);}
   if(ty<.5||ty>1.5&&ty<2.5)a*=smoothstep(-.02,.22,wp.y-d.y);a*=ty<.5?smoothstep(.9,3.4,d.w):smoothstep(.35,1.4,d.w);if(a<.004)discard;c=mix(c,c*vec3(.50,.37,.25)*(ty>2.5?.42:.80),te);if(te>.0&&ty>.5&&ty<1.5)c=mix(c,vec3(.20,.13,.08)*(.6+lum*.8),te);gl_FragColor=vec4(c*a,a);}`});
 const pmh=new T.Mesh(q,pm);pmh.frustumCulled=false;pmh.renderOrder=20;pmh.visible=false;sc.add(pmh);let hd=0;const R=Math.random;
 // type 0 nuage, 1 cristal, 2 gerbe, 3 motte
 const jet=(ty,x,y,z,vx,vy,vz,r,vie,al)=>{const p=st[hd];hd=(hd+1)%M;Object.assign(p,{v:vie,V:vie,ty,x,y,z,vx,vy,vz,r,al,im:ty===0?(R()*2|0)*4:ty===2?8+(R()*4|0):ty===3?12+Math.min(3,R()*3.4|0):0,h:R(),g:y-.05,nt:0})};
 const pas=(dt,vent=[.5,.25])=>{let k=0;for(const p of st){if(p.v<=0)continue;p.v-=dt;if(p.v<=0)continue;const a=1-p.v/p.V,dr=[2.3,.9,2.6,.25][p.ty],gr=[.35,8.2,4.4,9.6][p.ty],e=Math.exp(-dr*dt);p.vx=(p.vx-vent[0])*e+vent[0]*(p.ty===3?0:1);p.vz=(p.vz-vent[1])*e+vent[1]*(p.ty===3?0:1);p.vy=p.vy*e-gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if((p.nt=(p.nt+1)%(p.ty===0?5:3))===0)p.g=surf(p.x,p.z);if(p.y<p.g+.01&&p.ty!==0){if(p.ty===3&&p.vy<-.8){p.vy*=-.22;p.vx*=.5;p.vz*=.5;p.y=p.g+.01}else if(p.ty===1){p.v=0;continue}else{p.y=p.g+.01;p.vy=0;p.vx*=.8;p.vz*=.8}}
   const r=p.ty===0?p.r*(.35+1.9*Math.sqrt(a)):p.ty===2?p.r*(.5+1.3*a):p.r,al=p.al*(p.ty===0?Math.min(1,a*9)*(1-a)**1.5:p.ty===2?Math.min(1,a*12)*(1-a)**1.2:p.ty===1?1-a*a:Math.min(1,p.v*3)),i=k*4;A[i]=p.x;A[i+1]=p.y+(p.ty===0?r*.25:0);A[i+2]=p.z;A[i+3]=r;B[i]=p.vx;B[i+1]=p.vy;B[i+2]=p.vz;B[i+3]=p.ty;C[i]=al;C[i+1]=p.ty===0?p.im+Math.min(3,a*4|0):p.im;C[i+2]=p.g;C[i+3]=p.h;k++}
  q.instanceCount=k;pmh.visible=k>0;for(const n of['iA','iB','iC']){const a=q.attributes[n];a.clearUpdateRanges();a.addUpdateRange(0,k*4);a.needsUpdate=true}};
 return Object.assign(O,{jet,pas,teinte(v){pm.uniforms.te.value=v},lum(v){pm.uniforms.lum.value+=(v-pm.uniforms.lum.value)*.08},efface(){for(const p of st)p.v=0;q.instanceCount=0;pmh.visible=false},pm,k:mobile?.42:1})}
// ---------- tuiles de neige calculées au démarrage par la carte graphique ----------
// pente (x, z) × gain codée dans rg, hauteur dans b, masque dans a. 6 grain et croûte (2,2 m), 1 ondes du vent (13,7 m), 4 velours de dameuse (1,28 m, 28 sillons), 7 neige piétinée (5,6 m)
export const TUIN=[[6,2.2,2.,-.006,.012],[1,13.7,3.,-.10,.10],[4,1.28,1.15,-.002,.013],[7,5.6,1.6,-.045,.02]];
/** lance la compilation (la carte graphique y travaille pendant le reste du démarrage) ; rend la fonction qui calcule les tuiles de N points et les donne à pose(couche, octets) */
export function tuilesNeige(gl){
 const B=`#version 300 es
precision highp float;precision highp int;in vec2 v;out vec4 o;
float h1(ivec2 c,int s){uint x=uint(c.x)*0x8da6b343u^uint(c.y)*0xd8163841u^uint(s)*0xcb1ab31fu;x^=x>>13;x*=0x5bd1e995u;x^=x>>15;x*=0x27d4eb2du;x^=x>>13;return float(x&0xffffffu)/16777216.;}
ivec2 md(ivec2 c,ivec2 n){return((c%n)+n)%n;}
float gr(ivec2 c,ivec2 n,int s,vec2 f){float a=h1(md(c,n),s)*6.28318;return dot(vec2(cos(a),sin(a)),f);}
float pq(vec2 p,ivec2 n,int s){p*=vec2(n);vec2 i=floor(p),f=p-i;ivec2 c=ivec2(i);vec2 u=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(gr(c,n,s,f),gr(c+ivec2(1,0),n,s,f-vec2(1.,0.)),u.x),mix(gr(c+ivec2(0,1),n,s,f-vec2(0.,1.)),gr(c+1,n,s,f-1.),u.x),u.y);}
float pn(vec2 p,int n,int s){return pq(p,ivec2(n),s);}
// boulettes : demi-sphères posées sur une part des cellules, hauteur en cellules
float bou(vec2 p,int n,float part,int s){p*=float(n);vec2 i=floor(p),f=p-i;float h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 c=md(ivec2(i)+ivec2(x,y),ivec2(n));if(h1(c,s)>part)continue;vec2 q=vec2(x,y)+.2+.6*vec2(h1(c,s+1),h1(c,s+2))-f;float r=.14+.26*h1(c,s+3)*h1(c,s+4),a=h1(c,s+5)*6.28,d=dot(q,q)/(r*r)*(1.+.9*pow(abs(cos(a)*q.x+sin(a)*q.y)/r,2.));if(d<1.)h=max(h,r*pow(1.-d,.7)*(.6+.4*h1(c,s+6)));}return h;}
`,F=[`void main(){float k=smoothstep(.02,.30,pn(v,4,41)+.4*pn(v,9,42)),h=.0042*pn(v,22,1)+.0017*pn(v,55,2)+.00080*pn(v,130,3)+.00036*pn(v,300,4);
 float e=pn(v,7,51)+.42*pn(v,17,52)+.16*pn(v,43,53);h+=.0020*smoothstep(-.03,.03,e)*smoothstep(-.05,.25,pn(v,5,54));
 h+=bou(v,52,.09*k,61)*.0423*.5+bou(v,140,.04+.16*k,71)*.0157*.6;o=vec4(h,k,0.,1.);}`,
`void main(){float w=pn(v,3,11)*1.9+pn(v,8,12)*.62+pn(v,19,13)*.20,ph=v.y*17.+w,s=fract(ph),i=floor(ph);
 float c=smoothstep(0.,.70,s)*(1.-smoothstep(.70,1.,s)),en=smoothstep(-.06,.30,pn(v,3,21)+.55*pn(v,7,22));
 float lo=smoothstep(-.30,.22,pq(v+vec2(0.,w/17.),ivec2(9,17),23));
 float h=.17*pn(v,3,31)+.070*pn(v,7,32)+.026*pn(v,15,33)+.0066*pn(v,37,34)+.0024*pn(v,83,35)+.0010*pn(v,190,36)+.026*c*en*lo;o=vec4(h,en*lo*c,0.,1.);}`,
`void main(){float x=v.x*28.+.16*pq(v,ivec2(3,2),5)+.05*pq(v,ivec2(14,9),6),s=fract(x),r=smoothstep(0.,.36,s)*(1.-smoothstep(.64,1.,s)),ca=smoothstep(.27,.50,pq(v,ivec2(28,13),7)+.35*pn(v,61,8));
 float h=.0088*r*(1.-.62*ca)*(.9+.35*pn(v,11,9))+.0011*pn(v,64,2)+.00065*pn(v,150,3)+.0003*pn(v,320,4)+bou(v,58,.10+.10*ca,81)*.022*.5;o=vec4(h,ca,0.,1.);}`,
`void main(){vec2 w=v+.0045*vec2(pn(v,31,21),pn(v,31,22));float h=.012*pn(v,6,1)+.008*pn(v,15,2)+.0045*pn(v,38,3)+.0016*pn(v,100,4)+.0006*pn(v,260,5),m=.25;
 for(int k=0;k<3;k++){int n=k==0?11:k==1?13:15;vec2 p=w*float(n),i=floor(p),f=p-i;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ivec2 c=md(ivec2(i)+ivec2(x,y),ivec2(n));int g=100+k*10;
  vec2 q=(f-vec2(x,y)-.12-.76*vec2(h1(c,g+1),h1(c,g+2)))*5.6/float(n);float a=h1(c,g+3)*6.28318,co=cos(a),si=sin(a);vec2 u=vec2(co*q.x+si*q.y,-si*q.x+co*q.y);if(dot(u,u)>.075)continue;
  float ne=step(k<2?1.75:2.35,float(k)+h1(c,g+4)),t=.92+.3*h1(c,g+5),e=min(length((u-vec2(0.,.050))/vec2(.056,.096))/t,length((u+vec2(.004,.078))/vec2(.046,.064))/t),z=1.-smoothstep(mix(.30,.78,ne),mix(1.55,1.16,ne),e),d=.010+.020*h1(c,g+6);
  h=mix(h,h*.35-d,z);h+=ne*z*.0013*smoothstep(-.2,.6,sin(u.y*6.28318/.021))+.0040*exp(-pow((e-1.45)/.30,2.))*(1.-z);m=mix(m,.35+.65*h1(c,g+7),z);}}
 h+=bou(v,120,.10,91)*.0467*.35;o=vec4(h,m,0.,1.);}`];
 const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);return q},pr=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(v*2.-1.,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
 const p2=pr(`#version 300 es
precision highp float;uniform sampler2D t;uniform vec4 g;out vec4 o;void main(){ivec2 c=ivec2(gl_FragCoord.xy),n=textureSize(t,0);
#define H(a,b) texelFetch(t,(c+ivec2(a,b)+n)%n,0).r
 vec4 q=texelFetch(t,c,0);vec2 s=vec2(H(-1,0)-H(1,0),H(0,-1)-H(0,1))*g.x;float d=fract(sin(dot(vec2(c),vec2(12.9898,78.233)))*43758.5453)-.5;o=vec4(clamp(.5+.5*s+d/255.,0.,1.),clamp((q.r-g.y)/(g.z-g.y),0.,1.),q.g);}`);
 const P=F.map(f=>pr(B+f));P.push(p2);
 return(N,pose)=>{for(const p of P)if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error('tuiles de neige',gl.getProgramInfoLog(p),...gl.getAttachedShaders(p).map(q=>gl.getShaderInfoLog(q)));
 const tx=f=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,f,N,N);for(const[k,w]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST]])gl.texParameteri(gl.TEXTURE_2D,k,w);return t};
 gl.activeTexture(gl.TEXTURE0);const va=gl.createVertexArray(),fb=gl.createFramebuffer(),A=tx(gl.RGBA32F),C=tx(gl.RGBA8),tire=(p,t)=>{gl.useProgram(p);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.drawArrays(gl.TRIANGLES,0,3)};
 gl.bindVertexArray(va);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,N,N);for(const k of[gl.BLEND,gl.DEPTH_TEST,gl.SCISSOR_TEST,gl.CULL_FACE,gl.STENCIL_TEST])gl.disable(k);gl.colorMask(true,true,true,true);gl.pixelStorei(gl.PACK_ALIGNMENT,4);
 TUIN.forEach(([l,m,g,a,b],i)=>{const p=P[i];gl.bindTexture(gl.TEXTURE_2D,null);tire(p,A);gl.useProgram(p2);gl.uniform4f(gl.getUniformLocation(p2,'g'),g*N/(2*m),a,b,0);gl.bindTexture(gl.TEXTURE_2D,A);tire(p2,C);const d=new Uint8Array(N*N*4);gl.readPixels(0,0,N,N,gl.RGBA,gl.UNSIGNED_BYTE,d);pose(l,d)});
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindVertexArray(null);gl.bindTexture(gl.TEXTURE_2D,null);for(const p of P)gl.deleteProgram(p);gl.deleteTexture(A);gl.deleteTexture(C);gl.deleteFramebuffer(fb);gl.deleteVertexArray(va)}}
/** usure des pistes selon l'heure : damées la nuit, tracées l'après-midi */
export const usure=h=>h==null?.5:h<8.7?0:h<16.8?(h-8.7)/8.1:h<19?1:Math.max(0,1-(h-19)/2.5);
// ---------- passages à pied dans les bourgs ----------
// masque d'un point par mètre : r neige tassée (de chaque porte à la rue, places, chemins de l'IGN, bas des remontées), g sous les bords de toit. [x0,z0,u,v,largeur,hauteur], mêmes cadres que passe() dans patch63.py
const ZP=[[-2060,-2220,0,0,1320,1536],[2740,-1780,1320,0,600,640],[960,-1290,1320,640,900,896]];
export function passages(){const W=2304,H=1536,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]},tex=new T.CanvasTexture(mk(2,2)[0]);Object.assign(tex,{flipY:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,anisotropy:4});
 return{tex,dessine({LA,sd,O,chem,places=[]}){const[c,g]=mk(W,H),[m,h]=mk(W,H);for(const q of[g,h]){q.fillStyle='#000';q.fillRect(0,0,W,H)}
  const zones=(G,f)=>{for(const[x,z,u,v,w,t]of ZP){G.save();G.beginPath();G.rect(u,v,w,t);G.clip();G.translate(u-x,v-z);f(x,z,w,t);G.restore()}},bats=Object.values(LA).filter(b=>b&&b.r&&!b.ru),contour=(G,r)=>{G.beginPath();for(let i=0;i<r.length;i+=2)G.lineTo(r[i],r[i+1]);G.closePath()},pres=(r,x,z,w,t)=>r[0]>x-60&&r[0]<x+w+60&&r[1]>z-60&&r[1]<z+t+60;
  zones(h,(x,z,w,t)=>{h.fillStyle='#fff';for(const b of bats)if(pres(b.r,x,z,w,t)){contour(h,b.r);h.fill()}});const M=h.getImageData(0,0,W,H).data;
  const dans=(x,z)=>{for(const[a,b,u,v,w,t]of ZP)if(x>=a&&x<a+w&&z>=b&&z<b+t)return M[((z-b+v|0)*W+(x-a+u|0))*4]>150;return false};
  // de la porte à la rue : on descend vers la chaussée la plus proche en contournant les maisons
  const L=[],fins=[],rue=[];let gr=7;const al=()=>(gr=gr*16807%2147483647)/2147483647;
  const va=(x,z,nx,nz,l,a)=>{const P=[[x-nx*.3,z-nz*.3],[x+nx*1.1,z+nz*1.1]];let[px,pz]=P[1],dx=nx,dz=nz;if(dans(px+nx*.6,pz+nz*.6))return;for(let i=0;i<30;i++){const s=sd(px,pz);if(s<-.3)break;const gx=sd(px+1,pz)-sd(px-1,pz),gz=sd(px,pz+1)-sd(px,pz-1),k=Math.hypot(gx,gz)||1;dx=dx*.55-gx/k*.45+(al()-.5)*.25;dz=dz*.55-gz/k*.45+(al()-.5)*.25;let n=Math.hypot(dx,dz)||1;dx/=n;dz/=n;let ok=0;for(const t of[0,.6,-.6,1.2,-1.2,1.8,-1.8]){const c_=Math.cos(t),s_=Math.sin(t),ex=dx*c_-dz*s_,ez=dx*s_+dz*c_;if(!dans(px+ex*1.4,pz+ez*1.4)){dx=ex;dz=ez;ok=1;break}}if(!ok)break;px+=dx*1.2;pz+=dz*1.2;P.push([px,pz])}L.push([P,l,a]);P.forEach((q,i)=>{if(i<2||sd(q[0],q[1])<5.5)fins.push([q[0],q[1],l+.5])})};
  for(const b of bats){const r=b.r,n=r.length/2;if(!ZP.some(q=>pres(r,q[0],q[1],q[4],q[5])))continue;let cx=0,cz=0;for(let i=0;i<r.length;i+=2){cx+=r[i]/n;cz+=r[i+1]/n}rue.push([r,Math.max(0,1-Math.max(0,sd(cx,cz)-14)/22)]);(b.w||[]).forEach((s,i)=>{let np=0;for(const e of s){if(!'dgv'.includes(e[0])||np++>3)continue;const x0=r[i*2],z0=r[i*2+1],j=(i+1)%n,ex=r[j*2]-x0,ez=r[j*2+1]-z0,l=Math.hypot(ex,ez)||1,u=(e[1]+e[3]/2)/l;va(x0+ex*u,z0+ez*u,ez/l,-ex/l,e[0]==='g'?e[3]+.4:e[0]==='v'?2.2:1.1+al()*.9,1)}})}
  for(const c of chem||[])for(const p of[c.l[0],c.l.at(-1)])if(sd(p[0],p[1])<5)fins.push([p[0],p[1],c.w+2.4]);const esc=ESC.map(e=>e[1].map(p=>GPS(p[0],p[1])));for(const l of esc)for(const p of[l[0],l.at(-1)])if(sd(p[0],p[1])<4)fins.push([p[0],p[1],3.4]);
  g.lineCap=g.lineJoin='round';const trait=(P,l,a)=>{g.strokeStyle=`rgba(255,0,0,${a})`;g.lineWidth=l;g.beginPath();for(const p of P)g.lineTo(p[0],p[1]);g.stroke()};
  zones(g,(x,z,w,t)=>{const ici=p=>p[0]>x-90&&p[0]<x+w+90&&p[1]>z-90&&p[1]<z+t+90;
   for(const[r,k]of rue)if(k>.05&&pres(r,x,z,w,t)){contour(g,r);for(const[l,a]of[[17,.20],[9,.22]]){g.lineWidth=l;g.strokeStyle=`rgba(255,0,0,${a*k})`;g.stroke()}}
   for(const p of places){g.fillStyle='rgba(255,0,0,.66)';g.beginPath();for(const q of p)g.lineTo(q[0],q[1]);g.fill()}
   for(const l of O.lifts||[])for(const p of l.l?[l.l[0],l.l[l.l.length-1]]:[])if(ici(p)){const d=g.createRadialGradient(p[0],p[1],3,p[0],p[1],24);d.addColorStop(0,'rgba(255,0,0,.85)');d.addColorStop(.5,'rgba(255,0,0,.62)');d.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=d;g.fillRect(p[0]-25,p[1]-25,50,50)}
   for(const q of chem||[])if(q.l.some(ici))trait(q.l,Math.min(2.4,Math.max(1.1,q.w)),.8);
   for(const l of esc)if(l.some(ici))trait(l,2.2,.9);
   for(const[P,l,a]of L)if(ici(P[0]))trait(P,l,a);
   // bords de toit : neige tombée, à 0,5–2 m des murs
   g.globalCompositeOperation='lighter';g.strokeStyle='rgb(0,255,0)';g.lineWidth=3.4;for(const b of bats)if(!b.te&&pres(b.r,x,z,w,t)){contour(g,b.r);g.stroke()}g.globalCompositeOperation='source-over'});
  h.filter='blur(.8px)';h.drawImage(c,0,0);c.width=c.height=0;tex.dispose();tex.image=m;tex.needsUpdate=true;tex.onUpdate=()=>{m.width=m.height=1;tex.onUpdate=null};return{portes:L.length,dans,fins}}}}
