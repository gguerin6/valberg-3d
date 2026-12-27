import*as T from'three';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{RIDGE}from'./ridge.js';
import{TEX}from'./assets.js';
const img=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
export const sun=new T.Vector3(-.66,.43,.62).normalize();
export const HAZE='#a9c6e6';
// ciel : même fonction pour le dôme, les reflets et la brume
export const SKY=`
vec3 skyCol(vec3 n,vec3 s){float t=max(n.y,0.);float a=max(dot(n,s),0.);
 vec3 c=mix(vec3(.40,.60,.88),vec3(.030,.125,.42),1.-exp(-t*3.4));c=mix(c,vec3(.54,.69,.87),exp(-t*13.)*.7);
 c+=vec3(1.,.80,.55)*(pow(a,6.)*.09+pow(a,42.)*.22);return c;}`;
export async function loadTex(ren){
  const [at,wa,sn,no,ri]=await Promise.all([TEX.atlas,TEX.walls,TEX.snow,TEX.noise,RIDGE].map(img));
  const mk=(i,srgb,rep=true)=>{const t=new T.Texture(i);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;return t};
  const atlas=mk(at,true,false);atlas.anisotropy=4;
  const c=document.createElement('canvas');c.width=512;c.height=2560;const g=c.getContext('2d');g.drawImage(wa,0,0);const d=g.getImageData(0,0,512,2560).data,u=new Uint8Array(512*512*5);for(let i=0;i<u.length;i++)u[i]=d[i*4];
  const walls=new T.DataArrayTexture(u,512,512,5);walls.format=T.RedFormat;walls.type=T.UnsignedByteType;walls.wrapS=walls.wrapT=T.RepeatWrapping;walls.minFilter=T.LinearMipmapLinearFilter;walls.magFilter=T.LinearFilter;walls.generateMipmaps=true;walls.anisotropy=8;walls.needsUpdate=true;
  return{atlas,walls,snow:mk(sn),noise:mk(no),ridge:mk(ri)}}
// brume atmosphérique : absorbe le contraste avec la distance, bleutée puis pâle
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 float fd=max(vFogDepth-fogNear,0.)/fogFar;float fF=1.-exp(-fd*1.55);vec3 fC=mix(vec3(.23,.40,.72),fogColor,smoothstep(0.,.9,fF));gl_FragColor.rgb=mix(gl_FragColor.rgb,fC,fF);
#endif`;
export function skyDome(noise){
  return new T.Mesh(new T.SphereGeometry(45000,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:sun},n:{value:noise}},
   vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:SKY+`varying vec3 d;uniform vec3 s;uniform sampler2D n;void main(){vec3 v=normalize(d);vec3 c=skyCol(v,s);float a=max(dot(v,s),0.);
    if(v.y>.015){vec2 p=v.xz/(v.y+.16);float k=texture2D(n,p*.045+.2).r*.55+texture2D(n,p*vec2(.13,.09)).r*.3+texture2D(n,p*.37).r*.15;float w=texture2D(n,p*.017).g;float f=smoothstep(.50,.74,k*.72+w*.32)*smoothstep(.015,.16,v.y);c=mix(c,vec3(.93,.95,.98)+vec3(.35,.25,.12)*pow(a,5.),f*.62);}
    c+=vec3(1.,.93,.80)*(smoothstep(.99985,.99994,a)*14.+pow(a,1400.)*1.6);{float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.32),0.)*vec3(1.06,1.,1.04);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}))}
// ---------- terrain ----------
export function groundMat({tex,over,data,shade,tx,U}){
  const m=new T.MeshLambertMaterial({map:tex,vertexColors:true});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{ov:{value:over},dt:{value:data},sh:{value:shade},sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},...U});
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP;varying vec3 vN2;uniform sampler2D ov,dt,sh,sn,no;uniform vec3 sunD;uniform vec4 uC;uniform mat3 normalMatrix;uniform sampler2D mp;uniform vec4 uM;uniform vec3 uMo;float gRock,gGl;`)
   .replace('#include <map_fragment>',`#include <map_fragment>
 float dd=length(vViewPosition);vec4 da=texture2D(dt,vMapUv);vec3 n1=texture2D(no,vP.xz/190.).rgb,n2=texture2D(no,vP.xz/23.).rgb;
 vec3 r0=texture2D(sn,vec2(vP.x+vP.z*.6,vP.y*1.5)/46.).rgb;float rk=mix(r0.b,texture2D(sn,vec2(vP.z-vP.x*.5,vP.y*1.6)/11.).b,.45);
 float st=1.-normalize(vN2).y;gRock=smoothstep(.30,.42,st+(n1.r-.5)*.16+(n2.g-.5)*.12+(rk-.5)*.10)*(1.-da.r);
 vec3 rc=mix(vec3(.15,.145,.14),vec3(.44,.42,.39),smoothstep(.25,.85,rk))*mix(vec3(1.),vec3(1.12,1.,.86),n1.g);
 diffuseColor.rgb*=1.-.12*(n1.b-.5)-.09*(n2.r-.5);
 diffuseColor.rgb=mix(diffuseColor.rgb,rc*vColor,gRock);
 vec4 oc=texture2D(ov,vMapUv);diffuseColor.rgb=mix(diffuseColor.rgb,oc.rgb/max(oc.a,.01),oc.a*.72*smoothstep(220.,1100.,dd));
 float mapA=0.;if(uMo.z>0.){vec2 q=vP.xz-uM.zw;vec2 im=vec2(q.x*uM.x+q.y*uM.y,q.y*uM.x-q.x*uM.y)/dot(uM.xy,uM.xy)/uMo.xy;if(im.x>0.&&im.y>0.&&im.x<1.&&im.y<1.){mapA=uMo.z;diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(mp,vec2(im.x,1.-im.y)).rgb*.95,mapA);}}
 float tS=texture2D(sh,vMapUv).r;float inR=smoothstep(uC.z*.72,uC.z,distance(vP.xz,uC.xy));diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.27,.34,.46),vec3(1.),tS),inR);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 wn=normalize(vN2);float gr=da.r;vec2 a=texture2D(sn,vP.xz/3.1).rg-.5,b=texture2D(sn,vP.zx/17.).rg-.5,c=texture2D(sn,vP.xz/97.).rg-.5;
 vec2 t=(a*.55*(1.-smoothstep(18.,130.,dd))+b.yx*.36*(1.-smoothstep(150.,900.,dd)))*(1.-.86*gr)+c*.55*(1.-.6*gr)*(1.-smoothstep(1500.,9000.,dd));
 // congères de vent, étirées, et traces de skis le long des pistes
 {vec2 w=vec2(vP.x*.82+vP.z*.57,vP.z*.82-vP.x*.57);vec2 d1=texture2D(sn,w/vec2(9.,34.)).rg-.5,d2=texture2D(sn,w/vec2(41.,150.)+.37).rg-.5;vec2 q=d1*.45*(1.-smoothstep(60.,420.,dd))+d2*.58*(1.-smoothstep(500.,3000.,dd));t+=vec2(q.x*.82-q.y*.57,q.x*.57+q.y*.82)*(1.-.9*gr)*(.35+1.1*n1.r);
  if(gr>.2&&dd<420.){vec2 e=normalize(da.gb*2.-1.+1e-4);float an=floor(atan(e.y,e.x)*.5*7.639+.5)/7.639;vec2 dr=vec2(cos(an),sin(an)),pd=vec2(-dr.y,dr.x);float k=texture2D(no,vec2(dot(vP.xz,dr)/70.,dot(vP.xz,pd)/3.4)).g-.5,k2=texture2D(no,vec2(dot(vP.xz,dr)/31.,dot(vP.xz,pd)/1.3)+.3).r-.5;t+=pd*(k*.75+k2*.6*(1.-smoothstep(40.,140.,dd)))*gr*(1.-smoothstep(200.,420.,dd));}}
 t=mix(t,(texture2D(sn,vec2(vP.x+vP.z,vP.y*1.4)/14.).rg-.5)*2.2,gRock);
 if(gr>.3&&dd<60.){vec2 e=da.gb*2.-1.;float an=floor(atan(e.y,e.x)*.5*7.639+.5)/7.639;vec2 pd=vec2(-sin(an),cos(an));float ph=dot(vP.xz,pd)*6.28318/.21;vec2 q0=fract(vP.xz/40.)*40.;float fw=fwidth(dot(vP.xz,pd))/.21;t+=pd*sin(ph)*.34*smoothstep(.45,.8,gr)*(1.-smoothstep(.12,.38,fw))*(.55+.9*n1.b);}
 wn=normalize(wn+vec3(-t.x,0.,-t.y));normal=normalize(normalMatrix*wn);
 // paillettes de neige
 gGl=0.;if(dd<70.){vec2 q=vP.xz*46.;vec2 id=floor(q);float hs=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);vec3 vv=normalize(vViewPosition);float k=fract(hs*7.+dot(vv,vec3(3.1,5.7,4.3))*2.4);gGl=step(.9965,hs)*smoothstep(.86,1.,k)*(1.-smoothstep(25.,70.,dd))*(1.-gRock);}}`)
   .replace('#include <opaque_fragment>',`
 // neige : lumière diffuse sous la surface et reflet rasant
 {vec3 V=normalize(vViewPosition),S=normalize((viewMatrix*vec4(sunD,0.)).xyz),H=normalize(V+S);float sp=pow(max(dot(normal,H),0.),38.)*.20*(1.-gRock);vec3 lit=reflectedLight.directDiffuse;float L=clamp(lit.g*.9,0.,1.);outgoingLight+=vec3(1.,.93,.82)*(sp+gGl*3.2)*L;}
 #include <opaque_fragment>`)};
  return m}
export function farMat(tx){const m=new T.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{sn:{value:tx.snow},no:{value:tx.noise},rg:{value:tx.ridge}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;uniform sampler2D sn,no,rg;uniform mat3 normalMatrix;').replace('#include <map_fragment>',`
 vec3 g1=texture2D(rg,vP.xz/6100.).rgb,g2=texture2D(rg,vP.zx/1700.+.31).rgb;float hi=smoothstep(1500.,2500.,vP.y),amp=.55+.75*hi;vec2 gt=(g1.bg-.5)*1.5*amp+(g2.gb-.5)*1.1*amp;
 vec3 n0=texture2D(no,vP.xz/2900.).rgb,n1=texture2D(no,vP.xz/610.).rgb,n2=texture2D(no,vP.xz/95.).rgb;vec3 wn=normalize(vN2);wn=normalize(wn+vec3(-gt.x,0.,-gt.y)*.75);float st=1.-wn.y;
 float rk=texture2D(sn,vec2(vP.x+vP.z*.6,vP.y*1.6)/420.).b*.6+texture2D(sn,vec2(vP.z-vP.x*.4,vP.y*1.7)/110.).b*.4;
 float fo=smoothstep(.40,.56,n0.g*.35+n1.g*.45+n2.g*.2+wn.z*-.32-max(0.,(vP.y-1780.)/900.)+.05);
 vec3 c=vec3(.94,.96,1.);float R=smoothstep(.20,.36,st+(n1.r-.5)*.16+(rk-.5)*.24+max(0.,(vP.y-2300.)/6000.));
 c=mix(c,mix(vec3(.20,.18,.17),vec3(.50,.46,.42),smoothstep(.3,.8,rk)),R*.9);c=mix(c,mix(vec3(.055,.085,.07),vec3(.20,.20,.18),n2.b*.6),fo*(.62+.38*n2.r));diffuseColor.rgb=c;`)
  .replace('#include <normal_fragment_maps>',`{vec3 wn=normalize(vN2);vec2 t=gt+(texture2D(sn,vP.zx/420.).gr-.5)*.55;wn=normalize(wn+vec3(-t.x,0.,-t.y));normal=normalize(normalMatrix*wn);}`)};return m}
// ---------- façades ----------
export function wallMat(tx){const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{wt:{value:tx.walls},sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lay;varying float vL;varying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;vL=lay;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;varying float vL;varying vec3 vP;varying vec3 vN2;uniform sampler2DArray wt;uniform sampler2D sn,no;uniform vec3 sunD;uniform mat3 normalMatrix;${SKY}
float hgt(vec2 u,float l){return texture(wt,vec3(u,l)).r;}`).replace('#include <map_fragment>',`
 vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;float dd=length(vViewPosition);int L=int(vL+.5);vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5);vec2 uv2=abs(fn.y)>.75?vP.xz/3.:vec2(dot(vP.xz,hz),vP.y)/3.;vec3 wn=fn;
 if(L<5){float l=float(L);float h0=hgt(uv2,l);diffuseColor.rgb*=pow(h0/.8,1.5);float dirt=texture2D(no,vec2(dot(vP.xz,hz)*.05,vP.y*.018)).r;diffuseColor.rgb*=.78+.42*dirt;if(L!=1&&L!=2)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.62);
  if(dd<220.&&abs(fn.y)<.75){float e=1./512.;float dx=hgt(uv2+vec2(e*1.5,0.),l)-h0,dy=hgt(uv2+vec2(0.,e*1.5),l)-h0;float k=(l==3.?2.2:1.3)*(1.-smoothstep(60.,220.,dd));wn=normalize(fn-vec3(hz.x,0.,hz.y)*dx*k-vec3(0.,1.,0.)*dy*k);}}
 if(L==6){vec2 t=texture2D(sn,vP.xz/5.).rg-.5,b=texture2D(sn,vP.zx/19.).rg-.5;wn=normalize(fn+vec3(-t.x,0.,-t.y)*.5+vec3(-b.y,0.,-b.x)*.6);}`)
  .replace('#include <normal_fragment_maps>','normal=normalize(normalMatrix*wn);')
  .replace('#include <opaque_fragment>',`if(L==5){vec3 V=normalize(cameraPosition-vP);vec3 r=reflect(-V,fn);float f=.10+.9*pow(1.-max(dot(V,fn),0.),4.);float room=fract(sin(dot(floor(vP*.45),vec3(12.99,78.2,37.7)))*43758.5);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.30,.34,.40);
   vec3 ins=mix(vec3(.020,.022,.026),vec3(.10,.085,.07),room*room);if(room>.955)ins=vec3(.50,.32,.15)*.6;outgoingLight=mix(ins,sk*.85,clamp(f+.16,0.,1.));}
 #include <opaque_fragment>`)};return m}
// ---------- arbres ----------
const foliage=(tx,o={})=>{const m=new T.MeshLambertMaterial({map:tx,alphaTest:.42,side:T.DoubleSide,vertexColors:true,...o});return m};
// neige posée sur le dessus des branches ; mélèzes d'hiver brun-gris
const SNOWT=(dir,amt)=>`{float isL=step(.334,vMapUv.x)*step(vMapUv.x,.666);float lg=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(lg),diffuseColor.rgb,.45)*vec3(1.12,1.02,.90)*1.15,isL);
 if(vMapUv.x<.667){vec3 f=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(f,${dir})<0.)f=-f;vec2 u=vMapUv*vec2(9.,5.);float nz=texture2D(no,u*.6+vSd*3.1).g*.6+texture2D(no,u*2.3+vSd).r*.4;float sA=smoothstep(.18,.95,f.y+(nz-.5)*1.3)*smoothstep(.47,.64,nz+(vSd-.5)*.22+lg*.25)*${amt}*mix(1.,.42,isL);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),clamp(sA,0.,.93));}}`;
const snowV=(s,inst)=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;').replace('#include <begin_vertex>',`#include <begin_vertex>\n${inst?'vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vSd=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);':'vW=(modelMatrix*vec4(position,1.)).xyz;vSd=.6;'}`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;uniform sampler2D no;')};
const flatN=s=>s.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
function build(kind){ // arbre de hauteur 1 : tronc + rameaux photographiés
  const P=[],N=[],U=[],C=[],I=[];let q=7+kind*31;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  const vert=(p,n,u,c)=>{P.push(...p);N.push(...n);U.push(...u);C.push(c,c,c)};
  const tr=kind?.0115:.0135,S=7;for(let k=0;k<=6;k++)for(let i=0;i<=S;i++){const a=i/S*6.283,t=k/6,r=tr*(1-t*.93)*(k?1:1.5);vert([Math.cos(a)*r,t*.99,Math.sin(a)*r],[Math.cos(a),0,Math.sin(a)],[.69+.29*(i/S),(t*7)%1],.75);if(k&&i){const b=k*(S+1)+i;I.push(b,b-1,b-S-1,b-S-1,b-1,b-S-2)}}
  const card=(t,az,pitch,L,wd,roll,sh)=>{const d=[Math.cos(az)*Math.cos(pitch),Math.sin(pitch),Math.sin(az)*Math.cos(pitch)],s0=[-Math.sin(az),0,Math.cos(az)],u0=[d[1]*s0[2]-d[2]*s0[1],d[2]*s0[0]-d[0]*s0[2],d[0]*s0[1]-d[1]*s0[0]],s=s0.map((v,i)=>v*Math.cos(roll)+u0[i]*Math.sin(roll)),b=P.length/3,u=kind?[.335,.665]:[.004,.33];
   for(let k=0;k<3;k++){const f=k/2,dr=-L*(kind?.05:.16)*f*f;for(const e of[0,1]){const w=(e-.5)*wd,p=[d[0]*L*f+s[0]*w,t+d[1]*L*f+s[1]*w+dr,d[2]*L*f+s[2]*w];const n=[p[0]*3.2,.42+ (p[1]-t)*1.5,p[2]*3.2],l=Math.hypot(...n);vert(p,n.map(v=>v/l),[u[0]+(u[1]-u[0])*e,f*.985+.005],sh*(.5+.5*f))}}
   I.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4,b+4,b+3,b+5)};
  if(!kind){const W=19;for(let w=0;w<W;w++){const f=w/(W-1),t=.07+.86*Math.pow(f,.92),L=(.205*Math.pow(1-f,.82)+.028),n=Math.round(7-f*3),o=rn()*6;for(let i=0;i<n;i++){const az=o+i/n*6.283+(rn()-.5)*.5,k=L*(.8+rn()*.4),p=-.30+f*.95+(rn()-.5)*.16;card(t+(rn()-.5)*.02,az,p,k,k*.98,(rn()-.5)*.5,.95);if(i%2===w%2)card(t-.008,az+.25,p-.14,k*.92,k*.8,1.1*(rn()<.5?-1:1),.78)}}
   card(.86,0,1.5,.145,.075,0,1);card(.86,1.57,1.5,.145,.075,0,1)}
  else{const W=25;for(let w=0;w<W;w++){const f=w/(W-1),t=.16+.77*f,L=(.175*Math.pow(1-f,.75)+.03),n=4,o=w*2.1;for(let i=0;i<n;i++){const k=L*(.7+rn()*.6);card(t,o+i/n*6.283+(rn()-.5)*.7,-.08+f*.7+(rn()-.5)*.3,k,k*.74,(rn()-.5)*2.2,1)}}card(.88,0,1.5,.12,.06,0,1);card(.88,1.57,1.5,.12,.06,0,1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g}
export function makeTrees(ren,tx,U){
  const geo=[build(0),build(1)],nearM=foliage(tx.atlas);nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};snowV(s,true);s.fragmentShader=flatN(s.fragmentShader).replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+SNOWT('cameraPosition-vW','1.'))};
  // silhouettes lointaines : photos du modèle détaillé prises au démarrage
  const RT=new T.WebGLRenderTarget(1024,1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,samples:4}),sc=new T.Scene(),cam=new T.OrthographicCamera(-.5,.5,1.02,-.02,-5,5),bm=new T.MeshBasicMaterial({map:tx.atlas,alphaTest:.4,side:T.DoubleSide,vertexColors:true});bm.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};snowV(s,false);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+SNOWT('vec3(0.,0.,1.)','.62'))};
  const oc=ren.getClearColor(new T.Color()),oa=ren.getClearAlpha(),ot=ren.toneMapping;ren.toneMapping=T.NoToneMapping;ren.setRenderTarget(RT);ren.autoClear=false;ren.setClearColor('#000000',0);ren.clear();
  const shot=(ms,vx,vy,l,r)=>{ms.forEach(m=>sc.add(m));cam.left=l;cam.right=r;cam.updateProjectionMatrix();RT.viewport.set(vx,vy,512,512);ren.setRenderTarget(RT);ren.render(sc,cam);ms.forEach(m=>sc.remove(m))};
  const M=(k,x,z,h,ry)=>{const m=new T.Mesh(geo[k],bm);const o=new T.Group();m.rotation.y=ry;m.scale.setScalar(h);o.add(m);o.rotation.x=.34;o.scale.set(1,.99,1);o.position.set(x,.045,z);return o};
  shot([M(0,0,0,1,.4)],0,0,-.52,.52);shot([M(1,0,0,1,.9)],512,0,-.52,.52);
  let q=3;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  RT.viewport.set(0,0,1024,1024);ren.setRenderTarget(null);ren.toneMapping=ot;ren.autoClear=true;ren.setClearColor(oc,oa);
  const bill=k=>{ // 0 épicéa, 1 mélèze, 2-3 petits groupes d'arbres séparés
   const P=[],N=[],UV=[],C=[],I=[];const one=(sp,ox,oz,h,ro,n)=>{for(let i=0;i<n;i++){const a=ro+i/n*Math.PI,x=Math.cos(a),z=Math.sin(a),b=P.length/3;for(const[e,y]of[[-1,-.02],[1,-.02],[-1,1.02],[1,1.02]]){P.push(ox+x*e*.52*h,y*h,oz+z*e*.52*h);const nn=[x*e*.75,.35+y*.35,z*e*.75],l=Math.hypot(...nn);N.push(...nn.map(v=>v/l));UV.push(sp*.5+.002+.496*(e+1)/2,.002+.496*(y+.02)/1.04);C.push(1,1,1)}I.push(b,b+1,b+2,b+2,b+1,b+3)}};
   if(k<2)one(k,0,0,1,0,3);else for(let i=0;i<8;i++){const a=i*2.4,r=.42+Math.sqrt(i)*.36;one(k===3?(rn()<.6?1:0):(rn()<.2?1:0),Math.cos(a)*r,Math.sin(a)*r,.62+rn()*.42,rn()*3,2)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g};
  const farMk=hide=>{const m=foliage(RT.texture,{alphaTest:.4});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 uC;varying float vH;').replace('#include <project_vertex>',`#include <project_vertex>\nvH=position.y;${hide?'if(distance(instanceMatrix[3].xz,uC.xy)<uC.w)gl_Position=vec4(2.,2.,2.,0.);':''}`);
    s.fragmentShader=flatN(s.fragmentShader).replace('#include <common>','#include <common>\nvarying float vH;').replace('#include <alphatest_fragment>','diffuseColor.rgb/=max(diffuseColor.a,.15);{vec2 tc=vMapUv*1024.;float ml=max(0.,.5*log2(max(dot(dFdx(tc),dFdx(tc)),dot(dFdy(tc),dFdy(tc)))));diffuseColor.a*=1.+ml*.34;}diffuseColor.rgb*=(.34+.52*clamp(vH,0.,1.));\n#include <alphatest_fragment>')};m.customProgramCacheKey=()=>'far'+hide;return m};
  return{geo,nearM,bill:[0,1,2,3].map(bill),farM:farMk(true),clumpM:farMk(false)}}
// ---------- image finale : la même sur téléphone et ordinateur ----------
export function makePost(ren,sc,cam,mobile){
  if(!ren.extensions.has('EXT_color_buffer_float')&&!ren.extensions.has('EXT_color_buffer_half_float')){ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.5;return{render:()=>ren.render(sc,cam),size(){}}}
  const H=T.HalfFloatType,rt=new T.WebGLRenderTarget(4,4,{type:H,samples:4});rt.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
  const ao=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),b1=new T.WebGLRenderTarget(4,4,{type:H,depthBuffer:false}),b2=b1.clone();
  const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',q=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.Camera();q.frustumCulled=false;qs.add(q);
  const mk=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false,toneMapped:false});
  const LD='uniform sampler2D dp;uniform vec4 cp;float lin(vec2 u){float z=texture2D(dp,u).r;return cp.x*cp.y/(cp.y-z*(cp.y-cp.x));}',cp={value:new T.Vector4(1,1,1,1)};
  const mA=mk({dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()}},LD+`uniform vec2 px;
   vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*cp.zw*z,-z);}
   void main(){float z=lin(v);if(z>9000.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v,z);
    vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);vec3 r=vp(v+a,lin(v+a))-p,l=p-vp(v-a,lin(v-a)),t=vp(v+b,lin(v+b))-p,d=p-vp(v-b,lin(v-b));vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d));
    float R=clamp(z*.055,1.6,26.),pr=min(R/(z*cp.w)*.5,.16);float asp=px.x/px.y;ivec2 g=ivec2(gl_FragCoord.xy)&3;float rnd=(float((g.x*5+g.y*7+(g.x^g.y)*3)&15)+.5)/16.,s=0.;
    const int N=${mobile?9:14};for(int i=0;i<N;i++){float k=(float(i)+rnd)/float(N),an=(k*7.+rnd)*6.28318;vec2 u=v+vec2(cos(an)*asp,sin(an))*k*pr;vec3 e=vp(u,lin(u))-p;float vv=dot(e,e),vn=dot(e,n)-.012*z*.08-.02;float f=max(1.-vv/(R*R),0.);s+=f*f*max(vn/sqrt(vv+.01),0.);}
    gl_FragColor=vec4(vec3(clamp(1.-s*2.3/float(N),0.,1.)),1.);}`);
  const mB=mk({t:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*px*4.;c+=min(texture2D(t,v+o).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85,1.9,l),1.);}`);
  const mG=mk({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.16;float w=.16;for(int i=1;i<9;i++){float k=exp(-float(i*i)/26.)*.15;c+=(texture2D(t,v+d*float(i)*1.5).rgb+texture2D(t,v-d*float(i)*1.5).rgb)*k;w+=2.*k;}gl_FragColor=vec4(c/w,1.);}`);
  const mF=mk({t:{value:rt.texture},a:{value:ao.texture},b:{value:b1.texture},dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},pa:{value:new T.Vector2()},k:{value:0}},LD+`uniform sampler2D t,a,b;uniform vec2 px,pa;uniform float k;
   vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec3 c=texture2D(t,v).rgb;float z=lin(v),s=0.,w=1e-4;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 u=v+(vec2(float(i),float(j))-1.5)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);s+=texture2D(a,u).r*q;w+=q;}s/=w;
    vec3 m=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp(c-m,-.10,.10)*.16,0.);
    float l0=dot(c,vec3(.2126,.7152,.0722));s=mix(s,1.,smoothstep(.45,1.3,l0)*.45);c*=mix(vec3(.10,.13,.19),vec3(1.),s);
    c+=texture2D(b,v).rgb*.16;c=film(c*.98);c=pow(c,vec3(1./2.2));
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(vec3(.97,.99,1.03),vec3(.982,1.,1.022),smoothstep(.25,.9,l));
    vec2 q=v-.5;c*=1.-dot(q,q)*.20;c+=(fract(sin(dot(gl_FragCoord.xy+k,vec2(12.9898,78.233)))*43758.5453)-.5)*.018*(1.-.5*l);gl_FragColor=vec4(c,1.);}`);
  const run=(m,o)=>{q.material=m;ren.setRenderTarget(o);ren.render(qs,qc)};
  return{render(){const au=ren.shadowMap.autoUpdate;ren.setRenderTarget(rt);ren.render(sc,cam);ren.shadowMap.autoUpdate=false;const th=Math.tan(cam.fov*Math.PI/360);cp.value.set(cam.near,cam.far,th*cam.aspect,th);
     run(mA,ao);mB.uniforms.t.value=rt.texture;run(mB,b1);for(const r of[1,2.4]){mG.uniforms.t.value=b1.texture;mG.uniforms.d.value.set(r/b1.width,0);run(mG,b2);mG.uniforms.t.value=b2.texture;mG.uniforms.d.value.set(0,r/b1.height);run(mG,b1)}
     mF.uniforms.k.value=(mF.uniforms.k.value+7.3)%97;run(mF,null);ren.shadowMap.autoUpdate=au},
   size(w,h,p){const W=Math.floor(w*p),Hh=Math.floor(h*p),a=[W>>1,Hh>>1],c=[Math.max(1,W>>3),Math.max(1,Hh>>3)];rt.setSize(W,Hh);ao.setSize(...a);b1.setSize(...c);b2.setSize(...c);mA.uniforms.px.value.set(1/a[0],1/a[1]);mB.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.pa.value.set(1/a[0],1/a[1])}}}
