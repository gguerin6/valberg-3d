import*as T from'three';import{UNSOL,VIL}from'./sols.js';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{RIDGE}from'./ridge.js';
import{TEX}from'./assets.js';
const img=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
export const sun=new T.Vector3(-.30,.42,.94).normalize();
export const ETE={value:0},NR3={value:0},NEI={tr:{value:null},uT:{value:new T.Vector4(1,0,0,0)},cr:{value:0}};const SUNS=[[-.30,.42,.94],[-.42,.95,.72]];export const setSun=e=>sun.set(...SUNS[e?1:0]).normalize();
export const HAZE='#a9c6e6';
export const LUM=new T.Vector3().copy(sun),OMB={value:1},MOU={value:0},NEV={value:0},SAI={value:0},BRU={value:0},BRC={value:new T.Color(HAZE)};
// jour : part de lumière du ciel ; soC : couleur et force du soleil ; nuF : nuit ; omF : validité des ombres précalculées
export const JR=`
float jrF(vec3 s){float l=max(length(s),.001);return mix(.05,1.,smoothstep(-.17,.22,s.y/l));}
float nuF(vec3 s){return 1.-smoothstep(-.10,.10,s.y/max(length(s),.001));}
float nuaF(vec3 s){return clamp((1.-length(s))*1.09-.002,0.,1.);}
vec3 soC(vec3 s){float e=s.y/max(length(s),.001),k=1.-smoothstep(.02,.32,e);return mix(vec3(1.),vec3(1.,.62,.32),k)*smoothstep(-.02,.05,e)*(1.-nuaF(s));}
float omF(vec3 s,float e){return pow(clamp(dot(normalize(s),e>.5?vec3(-.33218,.75136,.56945):vec3(-.27969,.39156,.87635))*.5+.5,0.,1.),60.);}`;
// ciel : même fonction pour le dôme, les reflets et la brume
export const SKY=JR+`
vec3 skyCol(vec3 n,vec3 s){float t=max(n.y,0.),cv=nuaF(s),el=s.y/max(length(s),.001),jr=smoothstep(-.17,.22,el);float a=max(dot(n,normalize(s)),0.);
 vec3 c=mix(vec3(.215,.42,.80),vec3(.036,.125,.36),1.-exp(-t*2.4));c=mix(c,vec3(.48,.64,.84),exp(-t*13.)*.7);
 c=c*mix(.0,1.,jr)+vec3(.0065,.0105,.023)*(1.-jr)*(1.+exp(-t*6.));
 {float w=smoothstep(.36,.04,el)*smoothstep(-.20,-.02,el),h=exp(-t*5.5),k=pow(max(dot(normalize(vec3(n.x,0.,n.z)+1e-5),normalize(vec3(s.x,0.,s.z)+1e-5))*.5+.5,0.),2.5);c=mix(c,mix(vec3(.62,.36,.40),vec3(1.05,.46,.16),k)*mix(.55,1.05,jr),w*h*(.22+.68*k));}
 c+=vec3(1.,.80,.55)*(pow(a,6.)*.09+pow(a,42.)*.22)*smoothstep(-.12,.10,el)*(1.-cv);
 c=mix(c,vec3(.50,.55,.62)*(.78+.30*t)*mix(.022,1.,jr),smoothstep(0.,.75,cv)*.96);return c;}`;
export async function loadTex(ren){
  const [at,wa,sn,no,ri]=await Promise.all([TEX.atlas,TEX.walls,TEX.snow,TEX.noise,RIDGE].map(img));
  const mk=(i,srgb,rep=true)=>{const t=new T.Texture(i);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;return t};
  const atlas=mk(at,true,false);atlas.anisotropy=4;
  const c=document.createElement('canvas');c.width=512;c.height=2560;const g=c.getContext('2d');g.drawImage(wa,0,0);const d=g.getImageData(0,0,512,2560).data,u=new Uint8Array(512*512*5);for(let i=0;i<u.length;i++)u[i]=d[i*4];
  const walls=new T.DataArrayTexture(u,512,512,5);walls.format=T.RedFormat;walls.type=T.UnsignedByteType;walls.wrapS=walls.wrapT=T.RepeatWrapping;walls.minFilter=T.LinearMipmapLinearFilter;walls.magFilter=T.LinearFilter;walls.generateMipmaps=true;walls.anisotropy=8;walls.needsUpdate=true;
  return{atlas,walls,snow:mk(sn),noise:mk(no),ridge:mk(ri)}}
// brume atmosphérique : absorbe le contraste avec la distance, bleutée puis pâle
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 float fd=max(vFogDepth-fogNear,0.)/fogFar;float fF=1.-exp(-fd*1.55);vec3 fC=mix(mix(vec3(.23,.40,.72)/vec3(.3968,.5647,.7913)*fogColor,fogColor,smoothstep(60000.,20000.,fogFar)),fogColor,smoothstep(0.,.9,fF));gl_FragColor.rgb=mix(gl_FragColor.rgb,fC,fF);
#endif`;
export function skyDome(noise){
  return new T.Mesh(new T.SphereGeometry(45000,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:sun},n:{value:noise},bu:BRU,bc:BRC},
   vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:SKY+`varying vec3 d;uniform vec3 s,bc;uniform float bu;uniform sampler2D n;float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}void main(){vec3 v=normalize(d);vec3 c=skyCol(v,s);float a=max(dot(v,normalize(s)),0.),cv=nuaF(s),nu=nuF(s),jr=jrF(s),el=s.y/max(length(s),.001);
    if(nu>0.&&v.y>0.){vec3 q=v*170.,i=floor(q);float h=hs(i);if(h>.991){vec3 o=vec3(hs(i+7.),hs(i+13.),hs(i+29.))*.5+.25;float r=length(q-i-o);c+=mix(vec3(.75,.85,1.),vec3(1.,.86,.68),hs(i+3.))*smoothstep(.20,.02,r)*pow(hs(i+51.),3.)*.9*nu*smoothstep(.0,.18,v.y);}
     vec3 M=normalize(vec3(.42,.62,-.66));float m=dot(v,M);c+=vec3(.80,.86,1.)*(smoothstep(.99990,.99993,m)*(.62+.5*texture2D(n,v.xz*9.).r)+pow(max(m,0.),900.)*.05+pow(max(m,0.),40.)*.008)*nu;}
    if(v.y>.015){vec2 p=v.xz/(v.y+.16);float k=texture2D(n,p*.045+.2).r*.55+texture2D(n,p*vec2(.13,.09)).r*.3+texture2D(n,p*.37).r*.15;float w=texture2D(n,p*.017).g;float f=smoothstep(.60-.42*cv,.86-.22*cv,k*.72+w*.32)*smoothstep(.015,.16,v.y);float du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el);vec3 cc=(vec3(.93,.95,.98)+vec3(.35,.25,.12)*pow(a,5.)*(1.-cv))*mix(vec3(1.),vec3(1.15,.62,.46),du*(1.-cv));cc=mix(cc,vec3(.46,.50,.56)*(.72+.75*k),smoothstep(.1,.8,cv));c=mix(c,cc*mix(.014,1.,smoothstep(.05,1.,jr)),f*mix(.62,.85,cv));}
    c+=vec3(1.,.93,.80)*mix(vec3(1.),vec3(1.,.55,.22),smoothstep(.30,.02,el))*(smoothstep(.99985,.99994,a)*14.+pow(a,1400.)*1.6)*pow(1.-cv,3.)*step(.0,v.y+.02);c=mix(c,bc,smoothstep(0.,1.,bu*(1.6-1.1*clamp(v.y*1.6,0.,1.))));{float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,1.10),0.)*vec3(1.06,1.,1.04);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}))}
export const NEIGE=`uniform sampler2D tP;uniform vec3 uVi[4];vec2 gO,gP,gE;float gSh,gAo,gDa;vec3 gCav,gW;
vec2 gx1,gx2;vec3 nn(float l,vec2 u,float s){vec3 v=textureGrad(mn,vec3(u/s,l),gx1/s,gx2/s).rgb;return vec3(v.rg*2.-1.,v.b);}
vec3 nr(float l,vec2 a,vec2 b,vec2 p,float s){vec2 u=vec2(dot(p,a),dot(p,b))/s;vec3 v=textureGrad(mn,vec3(u,l),vec2(dot(gx1,a),dot(gx1,b))/s,vec2(dot(gx2,a),dot(gx2,b))/s).rgb;v.rg=v.rg*2.-1.;return vec3(a*v.r+b*v.g,v.b);}
float gLod,gWt;float prof(vec2 p){vec2 t=textureLod(tr,p*uT.x,gLod).rg;return(t.r-t.g)*gWt;}
vec3 h33(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float ecl(vec2 p,float s,vec3 n,vec3 H){vec2 q=p/s,i=floor(q);vec3 r=h33(i+.5);float d=length(fract(q)-.5-(r.xy-.5)*.55);vec3 f=normalize(n+(r.zxy-.5)*1.25);return smoothstep(.40,.12,d)*smoothstep(.9966,.9994,dot(f,H));}
float eclats(vec2 p,float dd,vec3 n,vec3 H){float l=max(0.,log2(max(length(gx1),length(gx2))*.75/.0042)),k=floor(l),s=.0042*exp2(k);return mix(ecl(p,s,n,H),ecl(p+3.7,s*2.,n,H),l-k);}
// velours de la dameuse, orienté selon la piste, usé par les passages
vec3 damee(vec2 p,float an,float use,float dd){vec2 dr=vec2(cos(an),sin(an)),pd=vec2(-dr.y,dr.x);vec3 c=nr(4.,pd,dr,p,1.28),k=nr(3.,pd,dr,p,3.3);float b=dot(p,pd)/5.4,f=fract(b)-.5,j=exp(-pow(f*5.4/.12,2.))*(1.-smoothstep(.03,.14,max(length(gx1),length(gx2))));vec3 v=mix(vec3(c.rg*.60,c.b),vec3(k.rg*1.25,.4+.6*k.b),use);v.rg+=pd*(-f*5.4/.10)*j*.55*(1.-use*.6);v.rg+=pd*(h33(vec2(floor(b),3.)).x-.5)*.016;return v;}
void neigeSol(vec2 p,float dd,vec4 da,vec3 n1,vec3 n2,vec3 N){gx1=dFdx(p);gx2=dFdy(p);gSh=1.;gAo=1.;gDa=0.;gO=vec2(0.);float D=0.,dam=smoothstep(.30,.75,da.r+(n2.r-.5)*.25),pou=1.-dam;vec3 T=vec3(0.);
 gWt=uT.w>0.?1.-smoothstep(.41,.485,max(abs(p.x-uT.y),abs(p.y-uT.z))*uT.x):0.;
 if(gWt>0.){vec3 V=normalize(cameraPosition-vP);vec2 v=-V.xz/max(dot(V,N),.14);gLod=clamp(log2(dd*.055),0.,5.);
  if(dd<34.){float z=0.,a=0.;const int NP=PASN;float h=prof(p);if(h>.002){for(int i=1;i<=NP;i++){a=z;float k=float(i)/float(NP);z=.42*k*k*.6+.42*k*.4;h=prof(p+v*z);if(h<=z)break;}for(int i=0;i<4;i++){float m=(a+z)*.5;if(prof(p+v*m)>m)a=m;else z=m;}p+=v*z;D=z;}}
  T=textureLod(tr,p*uT.x,gLod).rgb*vec3(gWt);D=T.r;float e=uT.w/float(textureSize(tr,0).x)*max(1.,exp2(gLod));gO+=vec2(prof(p+vec2(e,0.))-prof(p-vec2(e,0.)),prof(p+vec2(0.,e))-prof(p-vec2(0.,e)))/(2.*e);
  if(T.r>.004&&dd<40.){vec2 sd=sunD.xz/max(dot(sunD,N),.12);float o=0.;for(int i=1;i<=6;i++){float k=float(i)/6.;k*=k*.5+.5;float zz=T.r*(1.-k);o=max(o,(zz-prof(p+sd*(T.r-zz))-.004)/(.012+.05*k));}gSh=1.-clamp(o,0.,1.)*.94;}
  float al=0.;for(int i=0;i<4;i++){float an=float(i)*1.571+.6;al+=max(0.,T.r-prof(p+vec2(cos(an),sin(an))*.11));}gAo=1./(1.+al*3.6);}
 gP=p;float dans=smoothstep(.003,.012,T.r),cav=1.,near=1.-smoothstep(120.,900.,dd);vec2 e=da.gb*2.-1.;float ori=smoothstep(.3,.7,length(e));
 // poudreuse : grain, vagues de vent, croûte soufflée, anciennes traces près des pistes
 if(pou>.01){vec3 a=nn(0.,p,2.3),b=nn(0.,p.yx+vec2(3.1,1.7),9.1),c=nn(1.,p,17.),d=nn(1.,vec2(p.x*.82+p.y*.57,p.y*.82-p.x*.57),71.);vec2 o=a.rg*.80+b.gr*.62+c.rg*(.35+1.1*n1.r)+vec2(d.r*.82-d.g*.57,d.r*.57+d.g*.82)*1.05;cav=mix(cav,.90+.13*a.b,pou);
  float tk=ori*smoothstep(.40,.60,n1.g*.65+n2.b*.35)*.8;if(tk>.01&&dd<420.){float an=floor(atan(e.y,e.x)*.5*7.639+.5)/7.639;vec2 dr=vec2(cos(an),sin(an));vec3 k=nr(5.,vec2(-dr.y,dr.x),dr,p,10.24);o=o*(1.-.25*tk)+k.rg*tk*.95;cav*=mix(1.,.78+.30*k.b,tk*pou);}
  gO+=o*pou*(1.-dans*.85);}
 if(dam>.01){float u=atan(e.y,e.x)*.5*7.639,i=floor(u),w=smoothstep(.32,.68,u-i),us=smoothstep(.36,.66,n1.r*.45+n2.g*.30+n1.b*.25)*.92;vec3 v=vec3(0.);if(w<.999)v+=damee(p,i/7.639,us,dd)*(1.-w);if(w>.001)v+=damee(p,(i+1.)/7.639,us,dd)*w;gO+=v.rg*dam*(1.-dans*.9);cav*=mix(1.,.84+.20*v.b,dam*(1.-dans)*near);gDa=dam*(1.-dans)*(.35+.65*us);}
 // bourgs : allées et venues à pied
 if(pou>.01&&dd<120.){float vi=0.;for(int i=0;i<4;i++)vi=max(vi,1.-smoothstep(.75,1.,distance(p,uVi[i].xy)/uVi[i].z));vi*=smoothstep(.47,.60,n1.r*.45+n2.g*.55)*(1.-dans)*pou;if(vi>.01){vec4 a=textureGrad(tP,p/6.,gx1/6.,gx2/6.);vec2 p2=mat2(.6,.8,-.8,.6)*p/6.7+.31;vec4 b=textureGrad(tP,p2,gx1/6.7,gx2/6.7);b.rg=mat2(.6,-.8,.8,.6)*(b.rg-.5)+.5;float s2=smoothstep(.45,.60,n2.r);b=mix(vec4(.5,.5,.62,0.),b,s2);float q=(1.-smoothstep(60.,120.,dd))*vi;gO+=((a.rg-.5)+(b.rg-.5))*2.6*q;cav*=1.-.30*max(a.a,b.a)*q;gO*=1.-.4*max(a.a,b.a)*q;}}
 // neige retournée : bords émiettés et fond raclé
 if(T.b>.01){vec3 k=nn(2.,p,.92),k2=nn(2.,p.yx,.37);gO+=(k.rg*1.0+k2.rg*.45)*T.b*(1.-.55*dans);cav*=mix(1.,.80+.28*k.b,T.b);}
 float cr=smoothstep(.0,.26,D);gCav=vec3(cav)*mix(vec3(1.),vec3(.80,.895,.985),cr*.75);gDa*=1.-T.b;}`;
// ---------- terrain ----------
// prairie d'été : couleur de la photo aérienne, ombres d'arbres de la photo effacées, brins et touffes de près
export const SOLETE=`uniform float ete,sai;vec3 solEte(vec3 ph,vec2 p,float dd,sampler2D no){float l=dot(ph,vec3(.3,.6,.1));float mxp=max(ph.r,max(ph.g,ph.b)),mnp=min(ph.r,min(ph.g,ph.b)),mi=smoothstep(.33,.52,l)*(1.-smoothstep(.26,.42,(mxp-mnp)/max(mxp,.01)));mi*=smoothstep(.30,.52,texture2D(no,p/9.7).r*.45+texture2D(no,p/2.3).g*.35+.5*mi);vec3 a=ph*vec3(1.10,1.14,.80);vec3 k1=texture2D(no,p/23.).rgb,k2=texture2D(no,p/3.7).rgb;
 vec3 fl=mix(vec3(.104,.080,.047),vec3(.082,.104,.038),smoothstep(.44,.62,k1.r*.5+k2.g*.5));a=mix(fl,a,smoothstep(.028,.095,l));float gr=smoothstep(-.02,.06,min(a.g-a.b*1.12,a.g*1.25-a.r));
 float m=dot(a,vec3(.3,.6,.1));a=mix(vec3(m),a,1.12)*.92/(1.+2.4*max(m-.10,0.));float nr=1.-smoothstep(14.,90.,dd);vec3 g1=texture2D(no,p/.83).rgb,g2=texture2D(no,p.yx/.19).rgb;a*=mix(1.,.52+.62*g1.g+.42*g2.r-.0*k2.b,nr*mix(.45,1.,gr));a*=.86+.28*k2.b;
 {vec2 pa=mat2(.80,.60,-.60,.80)*p,pb=mat2(.36,.93,-.93,.36)*p;vec3 t1=texture2D(no,pa/11.3).rgb,t2=texture2D(no,pb/37.).rgb,t3=texture2D(no,pa/83.).rgb,t4=texture2D(no,pb/211.).rgb;float md=smoothstep(8.,40.,dd)*gr,lo=1.-smoothstep(240.,900.,dd);
  // touffes : creux sombres et têtes claires, à deux tailles
  a*=1.+md*((t1.g-.5)*.75+(t2.r-.5)*.70*lo+(k2.g-.5)*.22);
  // herbe rase et sèche sur les bombés, plus verte et plus haute dans les plis
  float se=smoothstep(.40,.66,mix(.5,t3.r,.35+.65*lo)*.45+t4.g*.40+mix(.5,t2.b,lo)*.15);a=mix(a*vec3(.95,1.,.84),a*vec3(1.16,1.05,.90),mix(.5,se,gr));
  // genévriers et myrtilles : taches basses, sombres, en groupes
  float bu=smoothstep(.61,.70,t2.g*.45+t1.r*.20+t3.b*.30+t4.r*.17)*gr*smoothstep(6.,26.,dd);a=mix(a,vec3(.030,.043,.020)*(.7+.8*t1.b),bu*.60*(.25+.75*lo));}
 a=mix(a,a*vec3(1.30,1.10,.82),smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr);if(sai>.5)a=mix(a,a*(sai<1.5?vec3(1.24,1.,.76):vec3(1.22,1.02,.78)),gr*(sai<1.5?.85:.7));if(mi>.01){vec3 h1=texture2D(no,p/.31).rgb;vec3 go=mix(vec3(.150,.146,.140),vec3(.262,.250,.232),clamp(smoothstep(.35,.95,l)*.6+k1.g*.5-.05,0.,1.))*(.80+.22*g1.g+.24*h1.r*nr)*(.88+.24*k2.b);go*=1.-.22*smoothstep(.56,.66,k1.r*.5+k2.g*.5);{vec3 s1=texture2D(no,p.yx/7.7).rgb,s2=texture2D(no,mat2(.6,.8,-.8,.6)*p/27.).rgb;go*=.55+.55*s1.g+.38*s2.r;go=mix(go,go*vec3(1.10,1.,.86),s2.b);mi*=1.-.75*smoothstep(.54,.68,s2.g*.6+s1.r*.4);}a=mix(a,go,mi);}return max(a,vec3(.004));}
// fonte de printemps : névés dans les creux froids et en altitude
float neve(vec3 p,vec3 n,sampler2D no){float a=texture2D(no,p.xz/190.).r*.5+texture2D(no,p.xz/23.).g*.33+texture2D(no,p.xz/4.3).r*.17;return smoothstep(.50,.60,a+clamp((p.y-1660.)/900.,-.16,.42)-n.z*.42-(1.-n.y)*.20-.05);}`;
// lumière de la neige, commune au terrain, aux congères et aux routes : ombre des creux, bleu diffus, éclats ; k : part de neige
export const LUN=k=>`
 #if NUM_DIR_LIGHTS > 0
 if(ete<.5){float kn=${k};vec3 d0=reflectedLight.directDiffuse,d1=d0*mix(1.,gSh,kn);outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo)*kn;
  vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);
  outgoingLight+=vec3(.16,.27,.44)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh*.34*kn*smoothstep(0.,.12,L+.02);
  float sp=pow(max(dot(gW,H),0.),26.)*.17+pow(1.-nv,5.)*.16*smoothstep(.0,.6,dot(-V.xz,sunD.xz)+.35);outgoingLight+=vec3(1.,.93,.82)*sp*L*kn;
  if(dd<90.&&kn>.2)outgoingLight+=vec3(1.,.93,.82)*eclats(vP.xz,dd,gW,H)*(1.-smoothstep(45.,90.,dd))*5.*L*kn;}
 #endif`;
export function groundMat({tex,over,data,shade,tx,U}){
  const m=new T.MeshLambertMaterial({map:tex,vertexColors:true});m.defines={PASN:(matchMedia('(pointer:coarse)').matches?8:18)};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{ov:{value:over},dt:{value:data},sh:shade,sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},ete:ETE,sai:SAI,mou:MOU,nev:NEV,omb:OMB,tr:NEI.tr,uT:NEI.uT,tP:UNSOL().tP,uVi:VIL,...U});
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP;varying vec3 vN2;uniform sampler2D ov,dt,sh,sn,no;uniform vec3 sunD;uniform vec4 uC;uniform mat3 normalMatrix;uniform sampler2D mp;uniform vec4 uM;uniform vec3 uMo;precision highp sampler2DArray;uniform sampler2DArray mn;uniform sampler2D rl,tr,ph,v0,v1,v2;uniform vec4 uT;uniform float uPh;uniform vec4 uV[3];uniform float mou,nev,omb;float gRock,gGl,gNv;vec3 gN,gPh;`+JR+SOLETE+NEIGE)
   .replace('#include <color_fragment>',`#include <color_fragment>
 if(ete>.5){vec3 c=gPh;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;c=i==0?texture2D(v0,q).rgb:i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;}}
  c=solEte(c,vP.xz,dd,no);{float gv=smoothstep(.0,.05,c.g*1.05-c.r*.72-c.b*.4),ss=1.-gN.y,pt=smoothstep(.035,.09,ss)*(1.-smoothstep(.20,.34,ss));if(pt*gv>.01){float yy=vP.y/1.35+n2.r*3.2+fn*.9,w=fwidth(yy),li=smoothstep(.62,.95,abs(fract(yy)-.5)*2.)*(1.-smoothstep(.25,.8,w));c*=1.-.30*li*pt*gv*smoothstep(.35,.6,n1.g*.6+n2.b*.5);}
   vec3 Vg=normalize(cameraPosition-vP);c*=1.+gv*(.22*pow(1.-max(dot(Vg,gN),0.),3.)+.20*pow(max(dot(-Vg.xz,normalize(sunD.xz+1e-5)),0.),3.)*(1.-Vg.y));}gE=vec2(0.);if(uT.w>0.&&dd<60.){float w=1.-smoothstep(.41,.485,max(abs(vP.x-uT.y),abs(vP.z-uT.z))*uT.x),lo=clamp(log2(dd*.055),0.,5.),ee=.03*exp2(lo);vec3 T_=textureLod(tr,vP.xz*uT.x,lo).rgb*w;c=mix(c,vec3(.150,.098,.058)*(.55+.9*texture2D(no,vP.xz/.31).g),smoothstep(.004,.022,T_.r+T_.b*.012)*.85);gE=(vec2(textureLod(tr,(vP.xz+vec2(ee,0.))*uT.x,lo).r-textureLod(tr,(vP.xz-vec2(ee,0.))*uT.x,lo).r,textureLod(tr,(vP.xz+vec2(0.,ee))*uT.x,lo).r-textureLod(tr,(vP.xz-vec2(0.,ee))*uT.x,lo).r))/(2.*ee)*w;}c=mix(c,oc.rgb/max(oc.a,.01),oc.a*.62*smoothstep(260.,1200.,dd));if(mapA>0.)c=mix(c,diffuseColor.rgb,mapA);if(sai>1.5){gNv=neve(vP,gN,no);c=mix(c,vec3(.80,.83,.87)*(.86+.2*n2.r),gNv);}else gNv=0.;c*=1.-.34*mou*(1.-gNv);diffuseColor.rgb=c*mix(vec3(1.),vColor,.25);gRock=1.;}`)
   .replace('#include <map_fragment>',`#include <map_fragment>
 float dd=length(vViewPosition);vec4 da=texture2D(dt,vMapUv);vec3 n1=texture2D(no,vP.xz/190.).rgb,n2=texture2D(no,vP.xz/23.).rgb;
 vec3 r0=texture2D(sn,vec2(vP.x+vP.z*.6,vP.y*1.5)/46.).rgb;float rk=mix(r0.b,texture2D(sn,vec2(vP.z-vP.x*.5,vP.y*1.6)/11.).b,.45);
 // relief laser fin, couverture neigeuse et couleurs réelles du sol (photo aérienne)
 {vec3 RL=texture2D(rl,vMapUv).rgb;vec2 e=RL.rg*2.-1.;e*=abs(e);gN=normalize(mix(vec3(e.x,sqrt(max(.02,1.-dot(e,e))),e.y),normalize(vN2),.25*(1.-smoothstep(40.,260.,dd))));}
 gPh=texture2D(ph,vMapUv).rgb;
 float st=1.-gN.y,flt=1.-smoothstep(.06,.20,st);float cv=texture2D(rl,vMapUv).b,fn=texture2D(no,vP.xz/4.3).g;
 float ed=cv+(n2.g*.5+fn*.5-.5)*mix(.55,.75,flt)+(rk-.5)*.35*(1.-flt);{float vi=0.;for(int i=0;i<4;i++)vi=max(vi,1.-smoothstep(.85,1.25,distance(vP.xz,uVi[i].xy)/uVi[i].z));ed+=vi*mix(.12,.62,flt);}gRock=(1.-smoothstep(.34,.60,ed));
 vec3 rc=mix(gPh*vec3(1.05,1.,.95),mix(vec3(.205,.20,.193),gPh*.42,.28),flt)*(.62+.85*mix(rk,fn,flt));
 diffuseColor.rgb*=1.-.12*(n1.b-.5)-.09*(n2.r-.5);
 diffuseColor.rgb=mix(diffuseColor.rgb,rc*vColor,gRock);gRock*=1.-flt;
 if(ete<.5){neigeSol(vP.xz,dd,da,n1,n2,normalize(vN2));diffuseColor.rgb*=mix(gCav,vec3(1.),gRock);}
 vec4 oc=texture2D(ov,vMapUv);diffuseColor.rgb=mix(diffuseColor.rgb,oc.rgb/max(oc.a,.01),oc.a*.72*smoothstep(220.,1100.,dd));
 float mapA=0.;if(uMo.z>0.){vec2 q=vP.xz-uM.zw;vec2 im=vec2(q.x*uM.x+q.y*uM.y,q.y*uM.x-q.x*uM.y)/dot(uM.xy,uM.xy)/uMo.xy;if(im.x>0.&&im.y>0.&&im.x<1.&&im.y<1.){mapA=uMo.z;diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(mp,vec2(im.x,1.-im.y)).rgb*.95,mapA);}}
 `)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 wn=gN;vec2 t;
 if(ete>.5){vec2 h1=texture2D(sn,vP.xz/1.3).rg-.5,h2=texture2D(sn,vP.zx/6.1).rg-.5,c=texture2D(sn,vP.xz/97.).rg-.5;t=h1*.75*(1.-smoothstep(10.,60.,dd))+h2.yx*.75*(1.-smoothstep(90.,700.,dd))+(texture2D(sn,vP.xz/23.).rg-.5)*.38+c*.25-gE;}
 else t=mix(-gO,(texture2D(sn,vec2(vP.x+vP.z,vP.y*1.4)/14.).rg-.5)*2.2,gRock);
 wn=normalize(wn+vec3(-t.x,0.,-t.y));gW=wn;normal=normalize(normalMatrix*wn);}`)
   .replace('#include <opaque_fragment>',`
 // ombres des arbres et des maisons calculées sur le relief laser, relayées de près par les ombres en direct
 #if NUM_DIR_LIGHTS > 0
 {if(ete<.5){vec3 d0=reflectedLight.directDiffuse,d1=d0*gSh;outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo);}
 float tS=mix(1.,smoothstep(.12,.92,texture2D(sh,vMapUv).r),omb),inR=smoothstep(uC.z*.72,uC.z,distance(vP.xz,uC.xy));float un=max(dot(normal,directionalLights[0].direction),0.)*directionalLights[0].color.g*RECIPROCAL_PI*diffuseColor.g;
  float r=clamp(reflectedLight.directDiffuse.g/max(un,1e-4),0.,1.),f=min(r,mix(1.,tS,inR));vec3 d0=reflectedLight.directDiffuse,d1=d0*(f/max(r,1e-3));outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight*=mix(1.,.80+.20*tS,inR);}
 #endif
 // neige : lumière diffuse sous la surface et reflet rasant
 if(ete<.5){vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);vec3 K=vec3(1.,.93,.82);
  // la lumière traverse les arêtes et rebleuit les creux
  float tr_=smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh;outgoingLight+=vec3(.16,.27,.44)*tr_*.34*(1.-gRock)*(1.-uPh)*smoothstep(0.,.12,L+.02);
  float sp=pow(max(dot(gW,H),0.),26.)*.17+pow(max(dot(gW,H),0.),110.)*.22*gDa+pow(1.-nv,5.)*.16*smoothstep(.0,.6,dot(-V.xz,sunD.xz)+.35);outgoingLight+=K*sp*L*(1.-gRock)*(1.-uPh);
  gGl=(dd<90.)?eclats(gP,dd,gW,H)*(1.-smoothstep(45.,90.,dd))*(1.-gRock):0.;outgoingLight+=K*gGl*5.5*L*(1.-uPh);}
 if(uPh>.5){vec3 c=gPh;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;c=i==0?texture2D(v0,q).rgb:i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;}}
  vec4 o2=texture2D(ov,vMapUv);c=mix(c,o2.rgb/max(o2.a,.01)*1.6,o2.a*.6*smoothstep(220.,1100.,length(vViewPosition)));c*=jrF(sunD);if(uMo.z>0.)c=mix(c,diffuseColor.rgb*1.8,mapA);outgoingLight=c*.44;}
 #include <opaque_fragment>`)};
  return m}
export function farMat(tx,map,FAR){const m=new T.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{sn:{value:tx.snow},no:{value:tx.noise},rg:{value:tx.ridge},fm:map,ete:ETE,sai:SAI});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;uniform sampler2D sn,no,rg,fm;uniform float ete,sai;uniform mat3 normalMatrix;').replace('#include <map_fragment>',`
 vec3 g1=texture2D(rg,vP.xz/1700.+.31).rgb,n1=texture2D(no,vP.xz/310.).rgb,n2=texture2D(no,vP.xz/95.).rgb;vec2 gt=(g1.gb-.5)*.55;
 vec3 c=texture2D(fm,vec2(vP.x/${(2*FAR).toFixed(1)}+.5,.5-vP.z/${(2*FAR).toFixed(1)})).rgb;float k=1.-smoothstep(.16,.72,c.g);vec3 n3=texture2D(no,vP.xz/37.).rgb;float tr=smoothstep(-.10,.10,k-.5+(n2.r*.4+n3.g*.4+n1.b*.2-.5)*1.5)*smoothstep(.03,.2,k);diffuseColor.rgb=mix(mix(c,vec3(.80,.85,.93),k*.55),mix(min(c,vec3(.075,.088,.078))*(.5+1.1*n3.r),vec3(.42,.47,.54),smoothstep(.50,.66,texture2D(no,vP.zx/13.).r*.55+n3.b*.45)*.55),tr);if(ete>.5){float l=dot(c,vec3(.3,.6,.1));c*=vec3(1.12,1.10,.82);diffuseColor.rgb=mix(vec3(.030,.040,.020)*(.6+.9*n3.r),c*(.8+.4*n1.b),smoothstep(.02,.07,l+(n3.r-.5)*.03));if(sai>.5&&sai<1.5)diffuseColor.rgb*=vec3(1.28,1.,.78);if(sai>1.5){vec3 N=normalize(vN2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),smoothstep(.50,.60,n1.r*.45+n2.g*.35+n3.r*.2+clamp((vP.y-1750.)/900.,-.2,.5)-N.z*.4-.04)*step(.03,l));}}`)
  .replace('#include <normal_fragment_maps>',`{vec3 wn=normalize(vN2);vec2 t=gt+(texture2D(sn,vP.zx/420.).gr-.5)*.35;wn=normalize(wn+vec3(-t.x,0.,-t.y)*.6);normal=normalize(normalMatrix*wn);}`)};return m}
// ---------- torrents et glace ----------
const wv=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=uv;')};
export function waterMat(tx,L){const m=new T.MeshLambertMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE});wv(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec2 vQ;uniform sampler2D no,sn;uniform vec3 sunD;uniform float ete;uniform mat3 normalMatrix;float gI;'+SKY).replace('#include <map_fragment>',`
 vec3 a=texture2D(no,vP.xz/3.1).rgb,b=texture2D(no,vP.xz/.8).rgb,c=texture2D(no,vP.xz/29.).rgb;float e=abs(vQ.x)+(a.r-.5)*.9+(b.g-.5)*.35;if(e>.98)discard;
 gI=smoothstep(.55,.85,e+(c.r-.5)*1.3)*(1.-ete);float fo=smoothstep(.60,.80,texture2D(no,vec2(vQ.x*.4,vQ.y*.12)).g*.6+b.r*.4);diffuseColor.rgb=mix(mix(vec3(.035,.055,.055),vec3(.13,.13,.105),a.g),vec3(.60,.66,.68),fo*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.82,.88),gI);`)
  .replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vP);vec2 t=texture2D(sn,vec2(vP.x,vP.z)/1.7).rg-.5;vec3 n=normalize(vec3(-t.x*.5,1.,-t.y*.5));float f=.04+.8*pow(1.-max(dot(V,n),0.),4.);outgoingLight=mix(outgoingLight,skyCol(reflect(-V,n),sunD)*.8,f*(1.-gI*.7));}
 #include <opaque_fragment>`)};return m}
export function iceMat(tx){const m=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE});wv(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec2 vQ;uniform sampler2D no,sn;uniform vec3 sunD;uniform float ete;float gI;'+SKY).replace('#include <map_fragment>',`
 vec3 a=texture2D(no,vP.xz/9.).rgb,b=texture2D(no,vP.xz/61.).rgb,c=texture2D(no,vP.xz/vec2(2.4,17.)).rgb;gI=smoothstep(.42,.60,a.r*.35+b.g*.45+c.r*.2);diffuseColor.rgb=mix(vec3(.36,.52,.60)*(.8+.4*a.g),vec3(.90,.93,.97),gI);if(ete>.5){gI=0.;diffuseColor.rgb=mix(vec3(.020,.055,.048),vec3(.045,.085,.060),b.g);}`)
  .replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vP);float f=.05+.7*pow(1.-max(V.y,0.),4.);vec2 t=(texture2D(sn,vP.xz/3.1).rg-.5+texture2D(sn,vP.zx/.9).gr-.5)*ete*.10;vec3 n=normalize(vec3(t.x,1.,t.y));outgoingLight=mix(outgoingLight,skyCol(reflect(-V,n),sunD)*.8,f*(1.-gI));}
 #include <opaque_fragment>`)};return m}
// ---------- façades ----------
export function wallMat(tx,LY,FD){const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});m.customProgramCacheKey=()=>FD?'facade':'mur';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{wt:{value:tx.walls},sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},uPh:LY.uPh,ete:ETE,ma:{value:LY.MA.A},mb:{value:LY.MA.N}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lay;varying float vL;varying vec3 vP;varying vec3 vN2;'+(FD?'attribute vec4 aB,aF,aG;varying vec4 vB,vF,vG;':'')).replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;vL='+(FD?'0.;vB=aB;vF=aF;vG=aG;':'lay;'));
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;varying float vL;varying vec3 vP;varying vec3 vN2;uniform sampler2DArray wt,ma,mb;uniform sampler2D sn,no;uniform vec3 sunD;uniform float uPh,ete;uniform mat3 normalMatrix;${SKY}
float hgt(vec2 u,float l){return texture(wt,vec3(u,l)).r;}`+(FD?`
varying vec4 vB,vF,vG;float vt=0.,ride=0.,piece=0.;
float ha(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
float bo(vec2 p,vec2 h,vec2 e){vec2 q=clamp((h-abs(p))/e+.5,0.,1.);return q.x*q.y;}`:'')).replace('#include <map_fragment>',`
 vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;float dd=length(vViewPosition);${FD?'int LL=int(vB.w+.5);float hl=clamp((vF.y-vG.y)/max(fwidth(vF.y),1e-4)+.5,0.,1.);int L=hl>.5?LL/8:LL%8;diffuseColor.rgb=mix(vB.rgb,vColor,hl);':'int L=int(vL+.5);'}vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5);vec2 uv2=abs(fn.y)>.75?vP.xz/3.:vec2(dot(vP.xz,hz),vP.y)/3.;vec3 wn=fn;
 if(L<4&&abs(fn.y)<.75){int K=L==0?0:L==3?1:L==1?3:2;float sc=K==0?2.2:K==1?2.4:1.9;vec2 u=vec2(dot(vP.xz,hz),vP.y)/sc;vec3 c=texture(ma,vec3(u,float(K))).rgb,g=texture(mb,vec3(u,float(K))).rgb;c=c*c*2.4;diffuseColor.rgb*=mix(vec3(1.),c,K==0?.55:.92);if(K>1)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.66)*1.18;
  float a=texture2D(no,u*sc/vec2(9.,5.)).r*.6+texture2D(no,u*sc/vec2(1.7,6.)).g*.4;diffuseColor.rgb*=.80+.40*a;wn=normalize(fn+(vec3(hz.x,0.,hz.y)*(g.r*2.-1.)+vec3(0.,g.g*2.-1.,0.))*(K==0?.8:1.15)*(1.-smoothstep(60.,240.,dd)));}
 else if(L<5){float l=float(L);float h0=hgt(uv2,l);diffuseColor.rgb*=mix(1.,pow(h0/.8,1.5),L==0?.35:L==3?.6:1.);float dirt=texture2D(no,vec2(dot(vP.xz,hz)*.05,vP.y*.018)).r;diffuseColor.rgb*=.78+.42*dirt;if(L!=1&&L!=2)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.62);
  if(dd<220.&&abs(fn.y)<.75){float e=1./512.;float dx=hgt(uv2+vec2(e*1.5,0.),l)-h0,dy=hgt(uv2+vec2(0.,e*1.5),l)-h0;float k=(l==3.?2.2:1.3)*(1.-smoothstep(60.,220.,dd));wn=normalize(fn-vec3(hz.x,0.,hz.y)*dx*k-vec3(0.,1.,0.)*dy*k);}}
 if(L==7){ // toit : couleur relevée sur la photo aérienne, sous la neige
  float a=texture2D(no,vP.xz/7.3).r,b=texture2D(no,vP.xz/1.9).g,h=texture2D(no,vP.xz/83.).b;float s=smoothstep(.17,.25,a*.22+b*.08+h*.2+.5*fract(sin(dot(vColor,vec3(91.7,47.3,63.1)))*4375.5)-max(0.,.90-fn.y)*.12)*(1.-uPh)*(1.-ete);vec3 rf=mix(vec3(dot(vColor,vec3(.3,.6,.1))),vColor,.85)*vec3(1.06,1.,.86)*(.60+.3*b)*mix(mix(.50,.60,ete),1.35,uPh);if(fn.y<.99&&dd<140.){float jo=fract(dot(vP.xz,hz)/.46);rf*=1.-.30*(1.-smoothstep(.03,.07,min(jo,1.-jo)))*(1.-smoothstep(40.,140.,dd));}rf*=1.-.12*step(.86,fract(vP.y*2.6))*step(fn.y,.985);diffuseColor.rgb=mix(rf,vec3(.86,.90,.96),s)/max(vColor,vec3(.02));if(s>.4)L=6;}
 if(L==6&&ete>.5)diffuseColor.rgb=vec3(.20,.17,.14)*(.8+.4*texture2D(no,vP.xz/1.7).r);else if(L==6){vec2 t=texture2D(sn,vP.xz/5.).rg-.5,b=texture2D(sn,vP.zx/19.).rg-.5;wn=normalize(fn+vec3(-t.x,0.,-t.y)*.5+vec3(-b.y,0.,-b.x)*.6);}`+(FD?`
 {vec2 p=vF.xy,e=max(fwidth(p)*1.1,vec2(.0008));int fl=int(vG.z+.5);float j=floor(p.y/vG.x),id=floor(vF.w+.5),bi=floor(id/64.),h1=ha(vec2(id,j*3.+1.)),hb=ha(vec2(bi,7.));bool vieux=(fl&8)!=0,porte=(fl&4)!=0&&j<.5,pf=(fl&2)!=0&&j>.5;vec3 mur=diffuseColor.rgb;
  // soubassement humide, coulures sous le toit
  diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.7,p.y))*step(-3.,p.y);
  if(p.y>0.&&j<vF.z&&(h1>.06||porte)){float hw=vieux?.42:.54,y0=.95,y1=vieux?2.02:2.15;if(pf){y0=.08;hw=.68;}if(porte){y0=0.;y1=2.06;hw=.47;}
   vec2 hh=vec2(hw,(y1-y0)*.5),q=p-vec2(0.,j*vG.x+(y0+y1)*.5);vec3 tg=vec3(hz.x,0.,hz.y),V=normalize(cameraPosition-vP);float pro=vieux?.24:.13;vec2 r=q-vec2(dot(V,tg),V.y)/max(dot(V,fn),.16)*pro;
   float ou=bo(q,hh,e),fo=bo(r,hh,e),sn_=dot(sunD,fn);vec2 os=r+vec2(dot(sunD,tg),sunD.y)/max(sn_,.12)*pro;float lum=sn_>0.?bo(os,hh,e+.03):0.;
   vec3 enc=vieux?mur*1.12:mix(mur*1.1,vec3(.70,.66,.58),step(.5,hb));diffuseColor.rgb=mix(diffuseColor.rgb,enc,bo(q,hh+.11,e)*(1.-ou)*.8);
   vec3 vo=hb<.22?vec3(.13,.062,.032):hb<.40?vec3(.065,.10,.075):hb<.52?vec3(.115,.034,.027):hb<.84?vec3(.085,.048,.028):vec3(.085,.11,.14);bool ferme=(fl&1)==1&&h1>.87&&!pf;
   float lt=abs(fract(p.x/.105)-.5);vec3 vb=vo*(.80+.45*texture2D(no,p*vec2(.9,.11)+id*.37).g)*(1.-.45*smoothstep(.44,.49,lt)*(1.-smoothstep(.01,.05,e.x)));
   if((fl&1)==1&&!porte&&!pf&&!ferme&&vG.w*.5>hw*1.9){vec2 qs=vec2(abs(q.x)-hw*1.5-.09,q.y);float w=bo(qs,vec2(hw*.5,hh.y),e),om=bo(qs-vec2(.05,-.05),vec2(hw*.5,hh.y),e+.03);diffuseColor.rgb*=1.-.45*om;float tr=bo(vec2(qs.x,abs(qs.y)-hh.y*.62),vec2(hw*.46,.045),e);diffuseColor.rgb=mix(diffuseColor.rgb,vb*(1.+.25*tr),w);if(w>.5)wn=fn;}
   if(!porte&&!pf){float ap=bo(q+vec2(0.,hh.y+.05),vec2(hw+.13,.045),e),oa=bo(q+vec2(0.,hh.y+.15),vec2(hw+.11,.06),e+.02);diffuseColor.rgb*=1.-.4*oa;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.44),ap);}
   if(ou>0.){vec3 c;float g=0.;if(porte){vec3 pc=vo*1.15*(.8+.4*texture2D(no,p*vec2(.9,.11)).g);vec2 a=vec2(abs(r.x)-.21,r.y);float mo=bo(a-vec2(0.,.5),vec2(.15,.36),e)-bo(a-vec2(0.,.5),vec2(.13,.34),e)+bo(a+vec2(0.,.42),vec2(.15,.45),e)-bo(a+vec2(0.,.42),vec2(.13,.43),e);c=pc*(1.-.5*mo);}
    else if(ferme)c=vb;else{vec3 cad=hb>.5?vec3(.62,.60,.55):vec3(.16,.085,.045);float vi=bo(vec2(abs(r.x)-hw*.5,r.y),vec2(hw*.5-.055,hh.y-.065),e);if(vieux)vi*=1.-bo(vec2(r.x,abs(r.y)-hh.y*.33),vec2(hw,.016),e);c=cad;g=vi;ride=step(.45,ha(vec2(id,j+9.)))*smoothstep(hw*.42,hw*.5,abs(r.x))*(.75+.25*sin(r.x*95.));piece=ha(vec2(id,j+31.));}
    c*=mix(.42,1.,lum);vec3 tab=mur*mix(.42,.8,lum);c=mix(tab,c,fo);diffuseColor.rgb=mix(diffuseColor.rgb,c,ou);vt=g*fo*ou;if(ou>.5)wn=fn;}
  }}`:''))
  .replace('#include <normal_fragment_maps>','normal=normalize(normalMatrix*wn);')
  .replace('#include <color_fragment>',FD?'':'#include <color_fragment>').replace('#include <opaque_fragment>',(FD?`if(vt>0.){vec3 V=normalize(cameraPosition-vP),r=reflect(-V,fn);float f=.07+.93*pow(1.-max(dot(V,fn),0.),4.);float NU=nuF(sunD);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.24,.27,.26)*jrF(sunD);vec3 ins=mix(vec3(.018,.02,.023),vec3(.075,.062,.05),piece*piece);ins*=mix(1.,jrF(sunD),1.);ins=mix(ins,vec3(.42,.39,.34)*(.35+.4*max(dot(fn,sunD),0.))*jrF(sunD),ride);if(NU>0.&&fract(piece*7.31)>.52)ins+=NU*mix(vec3(.62,.32,.10),vec3(.50,.36,.20),fract(piece*3.7))*(.35+.65*fract(piece*17.3))*mix(1.,.62,ride);outgoingLight=mix(outgoingLight,mix(ins,sk*.85,clamp(f+.12,0.,1.)),vt);}`:'')+`if(L==5){vec3 V=normalize(cameraPosition-vP);vec3 r=reflect(-V,fn);float f=.10+.9*pow(1.-max(dot(V,fn),0.),4.);float room=fract(sin(dot(floor(vP*.45),vec3(12.99,78.2,37.7)))*43758.5);float NU=nuF(sunD);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.30,.34,.40)*jrF(sunD);
   vec3 ins=mix(vec3(.020,.022,.026),vec3(.10,.085,.07),room*room);ins*=jrF(sunD);if(room>mix(.985,.56,NU))ins=vec3(.50,.32,.15)*(.35+.4*fract(room*13.));outgoingLight=mix(ins,sk*.85,clamp(f+.16,0.,1.));}
 outgoingLight+=diffuseColor.rgb*vec3(.115,.120,.130)*jrF(sunD);
 #include <opaque_fragment>`)};return m}
export function facadeMat(t,tx,MA){const m=new T.MeshLambertMaterial({map:t,side:T.DoubleSide,shadowSide:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},ma:{value:MA.A},mb:{value:MA.N},sunD:{value:sun}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <map_pars_fragment>','').replace('#include <common>',`#include <common>
#include <map_pars_fragment>
precision highp sampler2DArray;varying vec3 vP;uniform sampler2D no;uniform sampler2DArray ma,mb;uniform vec3 sunD;uniform mat3 normalMatrix;${SKY}
vec3 cubi(vec2 u,vec2 S){vec2 p=u*S-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,c=(1.+3.*f+3.*f2-3.*f3)/6.,d=f3/6.,g0=a+b,g1=c+d,h0=(p-.5+b/g0)/S,h1=(p+1.5+d/g1)/S;return(textureLod(map,vec2(h0.x,h0.y),0.).rgb*g0.x+textureLod(map,vec2(h1.x,h0.y),0.).rgb*g1.x)*g0.y+(textureLod(map,vec2(h0.x,h1.y),0.).rgb*g0.x+textureLod(map,vec2(h1.x,h1.y),0.).rgb*g1.x)*g1.y;}`)
 .replace('#include <map_fragment>',`vec4 fc=texture2D(map,vMapUv,-.6);vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 wn=fn;float vit=0.,vNu=0.;
 {vec2 S=vec2(textureSize(map,0)),e=fwidth(vMapUv*S);float gros=1.-smoothstep(.16,.75,max(e.x,e.y));if(gros>0.){
  vec3 b=cubi(vMapUv,S),m=textureLod(map,vMapUv,2.6).rgb;vec3 n=max(b+(b-m)*.38,b*.7);const vec3 Y=vec3(.3,.59,.11);float lb=dot(b,Y),ln=dot(n,Y);
  // vitre : sombre et peu colorée ; bois : chaud et saturé ; sinon enduit
  float sat=(max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b)))/max(.02,max(b.r,max(b.g,b.b)));vit=(1.-smoothstep(.035,.085,ln))*(1.-smoothstep(.38,.62,sat));float bois=smoothstep(.42,.60,sat)*step(b.b,b.r)*(1.-smoothstep(.30,.45,lb));
  vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5),u=vec2(dot(vP.xz,hz),vP.y);vec3 c0=texture(ma,vec3(u/2.2,0.)).rgb,g0=texture(mb,vec3(u/2.2,0.)).rgb,c2=texture(ma,vec3(u/1.9,2.)).rgb,g2=texture(mb,vec3(u/1.9,2.)).rgb;c0*=c0;c2*=c2;
  vec3 a0=textureLod(ma,vec3(.5,.5,0.),9.).rgb,a2=textureLod(ma,vec3(.5,.5,2.),9.).rgb;float d0=dot(c0,Y)/max(.02,dot(a0*a0,Y)),d2=dot(c2,Y)/max(.02,dot(a2*a2,Y));
  float det=mix(mix(1.,d0,.75),mix(1.,d2,.85),bois);n*=mix(clamp(det,.45,1.7),1.,vit);n*=.90+.20*texture2D(no,u/vec2(1.7,6.)).g;
  vec2 g=mix(g0.rg,g2.rg,bois)*2.-1.;wn=normalize(fn+(vec3(hz.x,0.,hz.y)*g.x+vec3(0.,g.y,0.))*gros*(1.-vit)*.95);fc.rgb=mix(fc.rgb,n,gros);vNu=vit*gros;vit*=gros*.0;}}
 float gr=texture2D(no,vec2(vP.x+vP.z,vP.y)/.9).r-.5;diffuseColor.rgb=fc.rgb*(1.+gr*.16)*1.12;`)
 .replace('#include <normal_fragment_maps>','normal=normalize(normalMatrix*wn);')
 .replace('#include <opaque_fragment>',`outgoingLight=mix(outgoingLight,fc.rgb*vec3(.72,.76,.86)*jrF(sunD),.22);{float NU=nuF(sunD);if(NU>0.){vec2 q=vec2(dot(vP.xz,normalize(vec2(-fn.z,fn.x)+1e-5)),vP.y);float r=fract(sin(dot(floor(q/vec2(2.6,2.8)),vec2(12.99,78.2)))*43758.5);if(r>.62)outgoingLight+=vec3(.60,.33,.12)*(.1+.4*r)*NU*smoothstep(.45,.95,vNu);}}if(vit>0.){vec3 V=normalize(cameraPosition-vP),r=reflect(-V,fn);float f=.10+.9*pow(1.-max(dot(V,fn),0.),4.);outgoingLight=mix(outgoingLight,r.y>0.?skyCol(r,sunD)*.85:vec3(.26,.30,.33),f*vit);}
#include <opaque_fragment>`)};return m}
// ---------- arbres ----------
const foliage=(tx,o={})=>{const m=new T.MeshLambertMaterial({map:tx,alphaTest:.42,side:T.DoubleSide,vertexColors:true,...o});return m};
// neige posée sur le dessus des branches ; mélèzes d'hiver brun-gris
const SNOWT=(dir,amt)=>`{float isL=step(.334,vMapUv.x)*step(vMapUv.x,.666);float lg=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(vec3(lg),diffuseColor.rgb,.18)*vec3(1.04,1.,.95)*1.02,(.35+1.25*lg/.12)*(sai<.5?vec3(.058,.074,.025):sai<1.5?vec3(.150,.082,.014):vec3(.060,.072,.026))*(.85+.4*vSd),ete),isL);diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.10,.80),ete*(1.-isL));
 if(vMapUv.x<.667){vec3 f=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(f,${dir})<0.)f=-f;vec2 u=vMapUv*vec2(9.,5.);float nz=texture2D(no,u*.30+vSd*3.1).g*.6+texture2D(no,u*.95+vSd).r*.4;float sA=smoothstep(.18,.95,max(f.y*.82,abs(f.y)*.70)+(nz-.5)*1.3)*smoothstep(.47,.64,nz+(vSd-.5)*.22+lg*.25)*${amt}*mix(1.,.42,isL);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),clamp(sA,0.,.93)*(1.-uPh)*(1.-ete));}}`;
const snowV=(s,inst)=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;').replace('#include <begin_vertex>',`#include <begin_vertex>\n${inst?'vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vSd=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);':'vW=(modelMatrix*vec4(position,1.)).xyz;vSd=.6;'}`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;uniform sampler2D no;uniform float uPh,ete,sai;'+(inst?'varying vec2 vHy;varying float vNr;varying float vTh;':''))};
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
export function makeTrees(ren,tx,U,LY,PH){
  const geo=[build(0),build(1)],nearM=foliage(tx.atlas);nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.uniforms.uPh=LY.uPh;s.uniforms.ete=ETE;s.uniforms.sai=SAI;snowV(s,true);s.uniforms.nr=NR3;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float nr,ete;varying vec2 vHy;varying float vNr;varying float vTh;').replace('#include <project_vertex>','#include <project_vertex>\nfloat dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);vNr=(dNr-nr+.8)/.8;vTh=position.y*length(instanceMatrix[1].xyz)/2.;vHy=vec2(position.y,.40*smoothstep(18.,30.,length(instanceMatrix[1].xyz))*step(.334,uv.x));if(ete<.5)vHy.y=max(vHy.y,step(.334,uv.x)*min(.42,3.4/length(instanceMatrix[1].xyz)));if(dNr>nr)gl_Position=vec4(2.,2.,2.,1.);');s.fragmentShader=flatN(s.fragmentShader).replace('#include <alphatest_fragment>','if(vMapUv.x<.667&&vHy.x<vHy.y)discard;if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<vNr)discard;diffuseColor.a*=1.+.75*ete*step(.334,vMapUv.x)*step(vMapUv.x,.666);if(ete>.5&&vMapUv.x<.334){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),q=smoothstep(.10,.26,l);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.044,.018)*(.7+.6*vSd),q);}{float tr=step(.68,vMapUv.x),cd=length(vViewPosition),lr=mix(2.2,4.6,ete);diffuseColor.a=max(diffuseColor.a,tr);{vec2 te=vec2(vMapUv.x,vTh),tx=dFdx(te),ty=dFdy(te);if(tr>.5){vec3 ec=textureGrad(map,vec2(te.x,.02+.96*fract(te.y)),tx,ty).rgb;diffuseColor.rgb=ec*vColor*mix(1.05,1.25,ete)*(.55+.45*smoothstep(0.,.35,vTh));}}diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.06,1.,.92),tr*ete);if(tr<.5&&cd<lr&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>smoothstep(lr*.45,lr,cd))discard;}\n#include <alphatest_fragment>\n'+SNOWT('cameraPosition-vW','.80'))};
  // silhouettes lointaines : photos du modèle détaillé prises au démarrage
  const RT=new T.WebGLRenderTarget(1024,1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,samples:4}),sc=new T.Scene(),cam=new T.OrthographicCamera(-.5,.5,1.02,-.02,-5,5),bm=new T.MeshBasicMaterial({map:tx.atlas,alphaTest:.4,side:T.DoubleSide,vertexColors:true});bm.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.uniforms.uPh={value:0};s.uniforms.ete={value:0};snowV(s,false);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+SNOWT('vec3(0.,0.,1.)','.62'))};
  const oc=ren.getClearColor(new T.Color()),oa=ren.getClearAlpha(),ot=ren.toneMapping;ren.toneMapping=T.NoToneMapping;ren.setRenderTarget(RT);ren.autoClear=false;ren.setClearColor('#000000',0);ren.clear();
  const shot=(ms,vx,vy,l,r)=>{ms.forEach(m=>sc.add(m));cam.left=l;cam.right=r;cam.updateProjectionMatrix();RT.viewport.set(vx,vy,512,512);ren.setRenderTarget(RT);ren.render(sc,cam);ms.forEach(m=>sc.remove(m))};
  const M=(k,x,z,h,ry)=>{const m=new T.Mesh(geo[k],bm);const o=new T.Group();m.rotation.y=ry;m.scale.setScalar(h);o.add(m);o.rotation.x=.34;o.scale.set(1,.99,1);o.position.set(x,.045,z);return o};
  shot([M(0,0,0,1,.4)],0,0,-.52,.52);shot([M(1,0,0,1,.9)],512,0,-.52,.52);
  let q=3;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  RT.viewport.set(0,0,1024,1024);ren.setRenderTarget(null);ren.toneMapping=ot;ren.autoClear=true;ren.setClearColor(oc,oa);
  // arbres : vraies photos détourées (épicéas et mélèzes de Valberg en hiver), toujours face à la vue
  const c=document.createElement('canvas');c.width=PH[0].width;c.height=PH[0].height;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(PH[0],0,0);const im=cx.getImageData(0,0,c.width,c.height);cx.drawImage(PH[1],0,0);const al=cx.getImageData(0,0,c.width,c.height).data;for(let i=0;i<al.length;i+=4)im.data[i+3]=al[i];
  const pt=new T.DataTexture(new Uint8Array(im.data.buffer),c.width,c.height);pt.colorSpace=T.SRGBColorSpace;pt.generateMipmaps=true;pt.minFilter=T.LinearMipmapLinearFilter;pt.magFilter=T.LinearFilter;pt.anisotropy=8;pt.needsUpdate=true;pt.onUpdate=()=>{pt.image.data=null;pt.onUpdate=null};c.width=c.height=0;
  const bill=k=>{const P=[],B=[],I=[];const one=(sp,ox,oz,h,v)=>{const b=P.length/3;for(const[e,y]of[[-1,0],[1,0],[-1,1],[1,1]]){P.push(e,y,sp);B.push(ox,oz,h,v)}I.push(b,b+1,b+2,b+2,b+1,b+3)};
   if(k<2)one(k,0,0,1,0);else for(let i=0;i<8;i++){const a=i*2.4,r=.42+Math.sqrt(i)*.36;one(k===3?(rn()<.6?1:0):(rn()<.2?1:0),Math.cos(a)*r,Math.sin(a)*r,.62+rn()*.42,i*.37)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('bs',new T.Float32BufferAttribute(B,4));g.setIndex(I);g.boundingSphere=new T.Sphere(new T.Vector3(0,.5,0),k<2?1:2);return g};
  const farMk=n0=>{const m=new T.MeshBasicMaterial({map:pt,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide});m.defines={USE_UV:''};m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.uniforms.ete=ETE;s.uniforms.sai=SAI;s.uniforms.nr=n0;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float nr;attribute vec4 bs;uniform vec3 sunD;varying float vNr;varying float vHm;varying float vH;varying float vS;varying vec2 vK;').replace('#include <uv_vertex>',`float vr=floor(fract(sin(instanceMatrix[3].x*12.98+instanceMatrix[3].z*78.2+bs.w*9.1)*437.5)*4.),fl=step(.5,fract(instanceMatrix[3].x*3.7+bs.w));if(distance(cameraPosition,instanceMatrix[3].xyz)<4.)vr=vr;float ux=position.x*.5+.5;ux=mix(ux,1.-ux,fl);vMapUv=vec2((vr+.004+ux*.992)/4.,(position.z+.004+(1.-position.y)*.992)/2.);vH=position.y;vK=vec2(position.z,fract(instanceMatrix[3].x*.73+instanceMatrix[3].z*.31+bs.w));`)
     .replace('#include <begin_vertex>',`vec3 bp=(modelMatrix*instanceMatrix*vec4(bs.x,0.,bs.y,1.)).xyz;float hh=length(instanceMatrix[1].xyz)*bs.z,ww=length(instanceMatrix[0].xyz)*bs.z*.667*(position.z>.5?.88:.92);vec3 tc=cameraPosition-bp;vec2 hz=normalize(tc.xz+1e-5);vec3 rt=vec3(hz.y,0.,-hz.x);float dn=clamp(tc.y/max(length(tc),.01),0.,1.);vec3 up=normalize(vec3(-hz.x*dn*.55,1.,-hz.y*dn*.55));vec3 transformed=bp+rt*position.x*.5*ww+up*(position.y*1.02-.02)*hh;vec3 nn=normalize(rt*position.x*.95+vec3(hz.x,.35,hz.y)*.75);vS=max(dot(nn,sunD/max(length(sunD),.001)),0.);`)
     .replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;float dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);if(position.z<9.)dNr=distance(cameraPosition.xz,bp.xz);vNr=(dNr-nr+.8)/.8;vHm=position.y*hh;if(vNr<=0.)gl_Position=vec4(2.,2.,2.,1.);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vNr;varying float vHm;varying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;uniform vec3 sunD;'+JR).replace('#include <map_fragment>',`if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=vNr)discard;{vec4 t=texture2D(map,vMapUv);vec2 tc=vMapUv*2048.;float ml=max(0.,.5*log2(max(dot(dFdx(tc),dFdx(tc)),dot(dFdy(tc),dFdy(tc)))));t.a*=1.+ml*.22;if(ete>.5){float l=dot(t.rgb,vec3(.3,.6,.1)),q=max(t.r,max(t.g,t.b))-min(t.r,min(t.g,t.b));float w=smoothstep(.10,.34,l);vec3 vert=mix(mix(vec3(.006,.012,.005),vec3(.050,.068,.026),smoothstep(0.,.30,l)),mix(vec3(.013,.023,.007),sai>.5&&sai<1.5?vec3(.230,.135,.026):vec3(.100,.126,.042),smoothstep(0.,.34,l)),vK.x);t.rgb=mix(mix(t.rgb*vec3(.9,1.05,.75),vert,max(w,vK.x)),vert,.55)*(.82+.40*vK.y)*1.35;t.a*=mix(1.,1.45,vK.x);}diffuseColor=vec4(t.rgb*(vec3(.40,.46,.58)*jrF(sunD)+vec3(1.02,.95,.82)*vS*soC(sunD)+vec3(.30,.32,.34)*nuaF(sunD)*jrF(sunD))*mix(.62,1.,smoothstep(0.,.4,vH)),t.a);float sb=fract(sin(floor(vMapUv.x*170.)*12.9)*43.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.50,.66)*jrF(sunD)+vec3(.45,.40,.28)*vS*soC(sunD),smoothstep(.62,.38,vHm+(sb-.5)*.16)*(1.-ete));}`)};return m};
  return{geo,nearM,bill:[0,1,2,3].map(bill),farM:farMk(NR3),clumpM:farMk(NR3)}}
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
  const mB=mk({t:{value:null},px:{value:new T.Vector2()},sb:{value:1},nb:{value:0}},`uniform sampler2D t;uniform vec2 px;uniform float sb,nb;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*px*4.;c+=min(texture2D(t,v+o).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85*sb,1.9*sb,l)*mix(1.,2.2,nb),1.);}`);
  const mG=mk({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.16;float w=.16;for(int i=1;i<9;i++){float k=exp(-float(i*i)/26.)*.15;c+=(texture2D(t,v+d*float(i)*1.5).rgb+texture2D(t,v-d*float(i)*1.5).rgb)*k;w+=2.*k;}gl_FragColor=vec4(c/w,1.);}`);
  const mF=mk({t:{value:rt.texture},a:{value:ao.texture},b:{value:b1.texture},dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},pa:{value:new T.Vector2()},k:{value:0}},LD+`uniform sampler2D t,a,b,le;uniform vec2 px,pa;uniform vec3 am;uniform float k,ex,nt;
   vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec3 c=texture2D(t,v).rgb;float z=lin(v),s=0.,w=1e-4;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 u=v+(vec2(float(i),float(j))-1.5)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);s+=texture2D(a,u).r*q;w+=q;}s/=w;if(nt>0.&&z<240.){vec3 li=vec3(0.);float W=1e-4;for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec2 u=v+(vec2(float(i),float(j))-1.)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);li+=texture2D(le,u).rgb*q;W+=q;}c+=min(c/am,vec3(.95))*li/W;}
    vec3 m=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp(c-m,-.10,.10)*.16,0.);
    float l0=dot(c,vec3(.2126,.7152,.0722));s=mix(s,1.,smoothstep(.45,1.3,l0)*.45);c*=mix(vec3(.10,.13,.19),vec3(1.),s);
    c+=texture2D(b,v).rgb*.16;c*=ex;{float L=dot(c,vec3(.2126,.7152,.0722));c*=1.06+.30*(1.-nt)*exp(-L*9.);vec3 f1=film(c);float L2=dot(c,vec3(.2126,.7152,.0722)),fl=film(vec3(L2)).r;c=mix(f1,min(c*fl/max(L2,1e-4),1.),.22);}if(nt>0.){float g=dot(c,vec3(.2126,.7152,.0722));c=mix(c,g*vec3(.72,.92,1.38),nt*.55*(1.-smoothstep(.02,.16,g)));}c=pow(c,vec3(1./2.2));
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.97);c=mix(c,c*c*(3.-2.*c),mix(.20,.22,nt));c*=mix(vec3(.97,.99,1.03),vec3(.982,1.,1.022),smoothstep(.25,.9,l));
    vec2 q=v-.5;c*=1.-dot(q,q)*.20;c+=(fract(sin(dot(gl_FragCoord.xy+k,vec2(12.9898,78.233)))*43758.5453)-.5)*.018*(1.-.5*l);gl_FragColor=vec4(c,1.);}`);
  const NL=mobile?8:16,VL=()=>Array.from({length:NL},()=>new T.Vector4()),rl=new T.WebGLRenderTarget(4,4,{type:H,depthBuffer:false}),mL=mk({dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},n:{value:0},P:{value:VL()},C:{value:VL()},D:{value:VL()}},LD+`uniform vec2 px;uniform int n;uniform vec4 P[${NL}],C[${NL}],D[${NL}];
   vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*cp.zw*z,-z);}
   void main(){float z=lin(v);gl_FragColor=vec4(0.,0.,0.,1.);if(z>240.)return;vec3 p=vp(v,z);vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);vec3 r=vp(v+a,lin(v+a))-p,l=p-vp(v-a,lin(v-a)),t=vp(v+b,lin(v+b))-p,d=p-vp(v-b,lin(v-b));vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d)),o=vec3(0.);
    for(int i=0;i<${NL};i++){if(i>=n)break;vec3 L=P[i].xyz-p;float e=length(L),w=1.-e/P[i].w;if(w<=0.)continue;L/=e;float g=pow(smoothstep(D[i].w-.04,mix(D[i].w,1.,.92),dot(-L,D[i].xyz)),1.6);o+=C[i].rgb*(g*min(1.,w*2.)*w/(1.+e*e*C[i].w)*(.18+.82*max(dot(N,L),0.)));}gl_FragColor=vec4(o,1.);}`);
  let Ln=0;const vm3=new T.Vector3(),am={value:new T.Vector3(1,1,1)};Object.assign(mF.uniforms,{le:{value:rl.texture},am,ex:{value:1},nt:{value:0}});
  const run=(m,o)=>{q.material=m;ren.setRenderTarget(o);ren.render(qs,qc)};
  let aoV=1,aoN=0;const cb=new T.Color();
  return{NL,pr:1,expo(v,n){mF.uniforms.ex.value=v;mF.uniforms.nt.value=n<.02?0:n;mB.uniforms.sb.value=1-.72*n;mB.uniforms.nb.value=n},
   lampes(l,amb,n,ca){Ln=l.length;mL.uniforms.n.value=Ln;if(!Ln)return;am.value.set(Math.max(.002,amb.r),Math.max(.002,amb.g),Math.max(.002,amb.b));ca.updateMatrixWorld();const V=ca.matrixWorldInverse;l.forEach((o,i)=>{vm3.set(o.x,o.y,o.z).applyMatrix4(V);mL.uniforms.P.value[i].set(vm3.x,vm3.y,vm3.z,o.R);mL.uniforms.C.value[i].set(o.co[0]*o.k*n,o.co[1]*o.k*n,o.co[2]*o.k*n,o.r??.05);vm3.set(...o.d).normalize().transformDirection(V);mL.uniforms.D.value[i].set(vm3.x,vm3.y,vm3.z,o.an)})},
   ao(v){aoV=v;aoN=0},render(){const au=ren.shadowMap.autoUpdate;ren.setRenderTarget(rt);ren.render(sc,cam);ren.shadowMap.autoUpdate=false;const th=Math.tan(cam.fov*Math.PI/360);cp.value.set(cam.near,cam.far,th*cam.aspect,th);
     if(aoV)run(mA,ao);else if(!aoN){aoN=1;ren.getClearColor(cb);const a=ren.getClearAlpha();ren.setRenderTarget(ao);ren.setClearColor('#fff',1);ren.clear();ren.setClearColor(cb,a)}if(mF.uniforms.nt.value>0)run(mL,rl);mB.uniforms.t.value=rt.texture;run(mB,b1);for(const r of[1,2.4]){mG.uniforms.t.value=b1.texture;mG.uniforms.d.value.set(r/b1.width,0);run(mG,b2);mG.uniforms.t.value=b2.texture;mG.uniforms.d.value.set(0,r/b1.height);run(mG,b1)}
     mF.uniforms.k.value=(mF.uniforms.k.value+7.3)%97;run(mF,null);ren.shadowMap.autoUpdate=au},
   size(w,h,p){aoN=0;this.pr=p;const W=Math.floor(w*p),Hh=Math.floor(h*p),a=[W>>1,Hh>>1],c=[Math.max(1,W>>3),Math.max(1,Hh>>3)];rt.setSize(W,Hh);ao.setSize(...a);rl.setSize(...a);mL.uniforms.px.value.set(1/a[0],1/a[1]);b1.setSize(...c);b2.setSize(...c);mA.uniforms.px.value.set(1/a[0],1/a[1]);mB.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.pa.value.set(1/a[0],1/a[1])}}}

export function carMat(ro){const m=new T.MeshLambertMaterial({vertexColors:true});if(ro)m.customProgramCacheKey=()=>'carN';m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};if(ro){s.uniforms.ete=ETE;s.uniforms.mou=MOU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec4 vCn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCn=vec4(position,0.);\n#ifdef USE_INSTANCING_COLOR\nvCn.w=fract(dot(instanceColor,vec3(17.3,41.7,29.1)));\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vCn;uniform float ete,mou;').replace('#include <color_fragment>','#include <color_fragment>\nif(ete<.5){vec3 nw=inverseTransformDirection(normalize(vNormal),viewMatrix);float bo=sin(vCn.x*9.+vCn.w*40.)*.5+sin(vCn.z*7.+vCn.x*5.+vCn.w*17.)*.5,q=(vCn.w*1.25-.15+bo*.16-abs(vCn.x)*.12)*(1.-.8*mou);float sn=smoothstep(.80,.93,nw.y)*step(1.25,vCn.y)*smoothstep(.12,.30,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.93),sn);}')}s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 sunD;'+SKY).replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,n);float F=.05+.75*pow(1.-max(dot(V,n),0.),4.5);outgoingLight=mix(outgoingLight,(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)*jrF(sunD)),F)+vec3(1.,.95,.85)*soC(sunD)*pow(max(dot(R,sunD),0.),220.)*2.5;}\n#include <opaque_fragment>`)};return m}
