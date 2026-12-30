import{DALG}from'./place_sol.js';import*as T from'three';import{UNSOL,VIL}from'./sols.js';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{RIDGE}from'./ridge.js';import{CI,LIRE,HM,nuees}from'./ciel.js';
import{TEX}from'./assets.js';
const img=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
export const sun=new T.Vector3(-.30,.42,.94).normalize();
export const ETE={value:0},NR3={value:0},NEI={tr:{value:null},uT:{value:new T.Vector4(1,0,0,0)},cr:{value:0}};const SUNS=[[-.30,.42,.94],[-.42,.95,.72]];export const setSun=e=>sun.set(...SUNS[e?1:0]).normalize();
export const HAZE='#a9c6e6';
export const VEN={value:new T.Vector4(0,.4,.9,.4)},DRI={value:new T.Vector2()},OMN={value:0};export const LUM=new T.Vector3().copy(sun),OMB={value:1},MOU={value:0},NEV={value:0},SAI={value:0},BRU={value:0},BRC={value:new T.Color(HAZE)};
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
 float co=max(dot(n,normalize(vec3(s.x,s.y*2.1,s.z))),-.45),a8=a*a; // le soleil du jeu est 18 degrés plus bas que celui de juillet : le dégradé suit la vraie hauteur, l'éclat suit le disque
 a8*=a8;a8*=a8;
 vec3 c=exp(vec3(-3.316,-2.650,-1.823)+exp(-2.5*t)*(vec3(1.592,1.350,.881)+co*vec3(1.186,1.420,1.863))-exp(-10.*t)*vec3(.390,.455,.546)-co*vec3(.320,.632,1.008)+co*co*vec3(1.118,1.436,1.689)+a8*vec3(.212,.057,.094)+pow(a,40.)*vec3(.791,.579,.537)+pow(a,400.)*vec3(.988,.848,.810));
 c=c*mix(.0,1.,jr)+vec3(.0065,.0105,.023)*(1.-jr)*(1.+exp(-t*6.));
 {float w=smoothstep(.36,.04,el)*smoothstep(-.20,-.02,el),h=exp(-t*5.5),k=pow(max(dot(normalize(vec3(n.x,0.,n.z)+1e-5),normalize(vec3(s.x,0.,s.z)+1e-5))*.5+.5,0.),2.5);c=mix(c,mix(vec3(.62,.36,.40),vec3(1.05,.46,.16),k)*mix(.55,1.05,jr),w*h*(.22+.68*k));}
 c+=vec3(1.,.80,.55)*(pow(a,6.)*.09+pow(a,42.)*.22)*smoothstep(.34,.05,el)*smoothstep(-.12,.10,el)*(1.-cv);
 c=mix(c,vec3(.50,.55,.62)*(.78+.30*t)*mix(.022,1.,jr),smoothstep(0.,.75,cv)*.96);return c;}`;
export async function loadTex(ren){
  const [at,wa,sn,no,ri]=await Promise.all([TEX.atlas,TEX.walls,TEX.snow,TEX.noise,RIDGE].map(img));
  const mk=(i,srgb,rep=true)=>{const t=new T.Texture(i);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;return t};
  const atlas=mk(at,true,false);atlas.anisotropy=4;
  const c=document.createElement('canvas');c.width=512;c.height=2560;const g=c.getContext('2d');g.drawImage(wa,0,0);const d=g.getImageData(0,0,512,2560).data,u=new Uint8Array(512*512*5);for(let i=0;i<u.length;i++)u[i]=d[i*4];
  const walls=new T.DataArrayTexture(u,512,512,5);walls.format=T.RedFormat;walls.type=T.UnsignedByteType;walls.wrapS=walls.wrapT=T.RepeatWrapping;walls.minFilter=T.LinearMipmapLinearFilter;walls.magFilter=T.LinearFilter;walls.generateMipmaps=true;walls.anisotropy=8;walls.needsUpdate=true;
  return{atlas,walls,snow:mk(sn),noise:mk(no),ridge:mk(ri)}}
// brume atmosphérique : absorbe le contraste avec la distance, bleutée puis pâle
export const FOGS=new Float32Array(4); // direction du soleil (x, z), part de l'effet de direction, part de l'effet d'altitude
for(const u of[T.UniformsLib.fog,...Object.values(T.ShaderLib).map(l=>l.uniforms)])if(u&&u.fogColor)u.fogS={value:FOGS};
T.ShaderChunk.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth;varying vec3 vFogV;
#endif`;
T.ShaderChunk.fog_vertex=`#ifdef USE_FOG
 vFogDepth=-mvPosition.z;vFogV=mvPosition.xyz*mat3(viewMatrix);
#endif`;
T.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor;uniform float fogNear,fogFar;uniform vec4 fogS;varying float vFogDepth;varying vec3 vFogV;
#endif`;
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 {float fL=length(vFogV),fd=max(fL-fogNear,0.)/fogFar,fy=clamp(vFogV.y/1500.,-3.,3.);fd*=mix(1.,exp((1700.-cameraPosition.y)/1500.)*(abs(fy)>.002?(1.-exp(-fy))/fy:1.),fogS.w);
 float fc=clamp(dot(vFogV.xz,fogS.xy)/max(fL,1.),-.45,.85);vec3 fT=exp(-fd*mix(vec3(1.55),vec3(1.18,1.29,1.44),fogS.z)),fC=fogColor*exp((vec3(.78,.69,.72)*fc+vec3(1.12,1.44,1.69)*fc*fc)*fogS.z);gl_FragColor.rgb=gl_FragColor.rgb*fT+fC*(1.-fT);}
#endif`;
export function skyDome(noise){
  return new T.Mesh(new T.SphereGeometry(45000,48,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{s:{value:sun},n:{value:noise},bu:BRU,bc:BRC,dr:DRI,ca:CI.a,cb:CI.b,oa:CI.oa,ob:CI.ob,ci:CI.ci},
   vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:SKY+`varying vec3 d;uniform vec3 s,bc;uniform float bu;uniform vec2 dr;uniform sampler2D n;
   `+LIRE+`
   float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}void main(){vec3 v=normalize(d);vec3 c=skyCol(v,s);float a=max(dot(v,normalize(s)),0.),cv=nuaF(s),nu=nuF(s),jr=jrF(s),el=s.y/max(length(s),.001);
    if(nu>0.&&v.y>0.){vec3 q=v*170.,i=floor(q);float h=hs(i);if(h>.991){vec3 o=vec3(hs(i+7.),hs(i+13.),hs(i+29.))*.5+.25;float r=length(q-i-o);c+=mix(vec3(.75,.85,1.),vec3(1.,.86,.68),hs(i+3.))*smoothstep(.20,.02,r)*pow(hs(i+51.),3.)*.9*nu*smoothstep(.0,.18,v.y);}
     vec3 M=normalize(vec3(.42,.62,-.66));float m=dot(v,M);c+=vec3(.80,.86,1.)*(smoothstep(.99990,.99993,m)*(.62+.5*texture2D(n,v.xz*9.).r)+pow(max(m,0.),900.)*.05+pow(max(m,0.),40.)*.008)*nu;}
    if(v.y>.015&&cv>.06){vec2 p=v.xz/(v.y+.16)+dr*.00012;float k=texture2D(n,p*.045+.2).r*.55+texture2D(n,p*vec2(.13,.09)).r*.3+texture2D(n,p*.37).r*.15;float w=texture2D(n,p*.017).g;float f=smoothstep(.60-.42*cv,.86-.22*cv,k*.72+w*.32)*smoothstep(.015,.16,v.y);float du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el);vec3 cc=(vec3(.93,.95,.98)+vec3(.35,.25,.12)*pow(a,5.)*(1.-cv))*mix(vec3(1.),vec3(1.15,.62,.46),du*(1.-cv));cc=mix(cc,vec3(.46,.50,.56)*(.72+.75*k),smoothstep(.1,.8,cv));c=mix(c,cc*mix(.014,1.,smoothstep(.05,1.,jr)),f*mix(.62,.85,cv)*smoothstep(.06,.34,cv));}
    float mq=0.;if(v.y>.012&&cv<.97&&ci.y>0.){float al,du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el),fo=(1.-smoothstep(.72,.98,cv))*exp(-.07/max(v.y,.02)),nj=smoothstep(.05,1.,jr);vec4 q=nuaC(v,al);
     vec3 ha=mix(vec3(1.,.965,.91),vec3(1.25,.70,.48),du)*mix(.014,1.,nj)*mix(1.,.45,smoothstep(.25,.80,cv)),om=mix(vec3(.30,.385,.52),vec3(.30,.26,.34),du)*mix(.03,1.,nj);
     float ep=smoothstep(.3,1.,al);al*=fo*(1.-smoothstep(.30,.70,cv));c=mix(c,ha*((1.02-.26*ep*(1.-.5*a))*.72+.5*pow(a,12.)*(1.-ep))+om*.32,al);q*=fo;c=c*(1.-q.a)+ha*q.r+om*q.g;mq=1.-(1.-q.a)*(1.-al);}
    c+=vec3(1.,.93,.80)*mix(vec3(1.),vec3(1.,.55,.22),smoothstep(.30,.02,el))*(smoothstep(.99985,.99994,a)*14.+pow(a,1400.)*1.6)*pow(1.-cv,3.)*step(.0,v.y+.02)*(1.-mq)*(1.-mq);c=mix(c,bc,smoothstep(0.,1.,bu*(1.6-1.1*clamp(v.y*1.6,0.,1.))));{float l=dot(c,vec3(.2126,.7152,.0722));c=mix(max(mix(vec3(l),c,1.10),0.)*vec3(1.06,1.,1.04),c,smoothstep(.2,.9,jr));}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}))}
export const NEIGE=`uniform sampler2D tP;uniform float uUs;float gFo=0.,gIc=0.;uniform vec3 uVi[4];vec2 gO,gP,gE;float gSh,gAo,gDa;vec3 gCav,gW;
vec2 gx1,gx2;vec3 nn(float l,vec2 u,float s){vec3 v=textureGrad(mn,vec3(u/s,l),gx1/s,gx2/s).rgb;return vec3(v.rg*2.-1.,v.b);}
vec3 nr(float l,vec2 a,vec2 b,vec2 p,float s){vec2 u=vec2(dot(p,a),dot(p,b))/s;vec3 v=textureGrad(mn,vec3(u,l),vec2(dot(gx1,a),dot(gx1,b))/s,vec2(dot(gx2,a),dot(gx2,b))/s).rgb;v.rg=v.rg*2.-1.;return vec3(a*v.r+b*v.g,v.b);}
float gLod,gWt;float prof(vec2 p){vec2 t=textureLod(tr,p*uT.x,gLod).rg;return(t.r-t.g)*gWt;}
vec3 cielN(vec3 I,vec3 W_,vec3 S){float l=dot(I,vec3(.2126,.7152,.0722)),j=smoothstep(-.02,.12,S.y);vec2 h=S.xz/max(length(S.xz),.05);vec3 c=mix(I,mix(vec3(l)*vec3(.92,1.,1.13),I,.36),j);return c*(1.+j*(.42+clamp(dot(W_.xz,h)*.45+dot(gO,h)*1.7,-.62,.62)));}
vec3 glaceN(vec3 V,vec3 H,float nv,float L,float j){return gIc<.01?vec3(0.):gIc*(vec3(.42,.54,.74)*j*(.05+.6*pow(1.-nv,4.))+vec3(1.,.93,.82)*L*pow(max(dot(gW,H),0.),180.)*1.8);}
// masque des passages dans les bourgs (neige.js) : r neige tassée, g près d'un mur ; un point tous les mètres, bords cassés par le bruit
float b7(vec2 p){vec2 q=p/2.9;return textureGrad(no,q,gx1/2.9,gx2/2.9).g;}
vec4 passe(vec2 p){vec2 q;if(p.x<-500.){q=p+vec2(2060.,2220.);if(q.x<2.||q.y<2.||q.x>1318.||q.y>1534.)return vec4(0.);}else if(p.x>2200.){q=p+vec2(-2740.,1780.);if(q.x<2.||q.y<2.||q.x>598.||q.y>638.)return vec4(0.);q.x+=1320.;}else{q=p+vec2(-960.,1290.);if(q.x<2.||q.y<2.||q.x>898.||q.y>894.)return vec4(0.);q+=vec2(1320.,640.);}const vec2 k=1./vec2(2304.,1536.);return textureGrad(tP,q*k,gx1*k,gx2*k);}
vec3 h33(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float ecl(vec2 p,float s,vec3 n,vec3 H){vec2 q=p/s,i=floor(q);vec3 r=h33(i+.5);float d=length(fract(q)-.5-(r.xy-.5)*.55);vec3 f=normalize(n+(r.zxy-.5)*1.25);return smoothstep(.40,.12,d)*smoothstep(.9966,.9994,dot(f,H));}
float eclats(vec2 p,float dd,vec3 n,vec3 H){float l=max(0.,log2(max(length(gx1),length(gx2))*.75/.0042)),k=floor(l),s=.0042*exp2(k);return mix(ecl(p,s,n,H),ecl(p+3.7,s*2.,n,H),l-k);}
// velours de la dameuse, orienté selon la piste, usé par les passages
vec3 damee(vec2 p,float an,float use,float dd){vec2 dr=vec2(cos(an),sin(an)),pd=vec2(-dr.y,dr.x);float al=dot(p,dr),pp=max(length(gx1),length(gx2)),b=dot(p,pd)/5.4+.016*sin(al*.31)+.007*sin(al*1.3+an*9.),i=floor(b),f=(fract(b+.5)-.5)*5.4;vec3 r=h33(vec2(i,3.+floor(an*20.))),c=nr(4.,pd,dr,p+pd*r.x*.9+dr*r.y*5.,1.28),k=nr(3.,pd,dr,p,3.3);float j=exp(-f*f/.012)*(.35+.65*smoothstep(-.6,.8,sin(al*2.3+r.x*9.)+sin(al*.9)))*(1.-smoothstep(.03,.14,pp));vec3 v=mix(vec3(c.rg*.56,.35+.65*c.b),vec3(k.rg*.95,.4+.6*k.b),use);v.rg+=pd*(f/.077)*j*.42*(1.-use*.6);v.rg+=pd*(r.z-.5)*.045*(1.-smoothstep(1.2,4.,pp));v.b+=(r.y-.5)*.22*(1.-.6*use)*(1.-smoothstep(1.2,4.,pp));return v;}
void neigeSol(vec2 p,float dd,vec4 da,vec3 n1,vec3 n2,vec3 N){gx1=dFdx(p);gx2=dFdy(p);gSh=1.;gAo=1.;gDa=0.;gO=vec2(0.);float D=0.,dam=smoothstep(.30,.75,da.r+(n2.r-.5)*.25),pou=1.-dam;vec3 T=vec3(0.);
 gWt=uT.w>0.?1.-smoothstep(.41,.485,max(abs(p.x-uT.y),abs(p.y-uT.z))*uT.x):0.;
 if(gWt>0.){vec3 V=normalize(cameraPosition-vP);vec2 v=-V.xz/max(dot(V,N),.14);gLod=clamp(log2(dd*.055),0.,5.);
  if(dd<34.){float z=0.,a=0.;const int NP=PASN;float h=prof(p);if(h>.002){for(int i=1;i<=NP;i++){a=z;float k=float(i)/float(NP);z=.42*k*k*.6+.42*k*.4;h=prof(p+v*z);if(h<=z)break;}for(int i=0;i<4;i++){float m=(a+z)*.5;if(prof(p+v*m)>m)a=m;else z=m;}p+=v*z;D=z;}}
  T=textureLod(tr,p*uT.x,gLod).rgb*vec3(gWt);D=T.r;float e=uT.w/float(textureSize(tr,0).x)*max(1.,exp2(gLod));gO+=vec2(prof(p+vec2(e,0.))-prof(p-vec2(e,0.)),prof(p+vec2(0.,e))-prof(p-vec2(0.,e)))/(2.*e);
  if(T.r>.004&&dd<40.){vec2 sd=sunD.xz/max(dot(sunD,N),.12);float o=0.;for(int i=1;i<=6;i++){float k=float(i)/6.;k*=k*.5+.5;float zz=T.r*(1.-k);o=max(o,(zz-prof(p+sd*(T.r-zz))-.004)/(.012+.05*k));}gSh=1.-clamp(o,0.,1.)*.94;}
  float al=0.;for(int i=0;i<4;i++){float an=float(i)*1.571+.6;al+=max(0.,T.r-prof(p+vec2(cos(an),sin(an))*.11));}gAo=1./(1.+al*3.6);}
 gP=p;float dans=smoothstep(.003,.012,T.r),cav=1.,near=1.-smoothstep(120.,900.,dd);vec2 e=da.gb*2.-1.;float ori=smoothstep(.3,.7,length(e));
 // poudreuse : grain, vagues de vent, croûte soufflée, anciennes traces près des pistes
 if(pou>.01){float px=max(length(gx1),length(gx2));vec3 a=vec3(0.,0.,.35),b=vec3(0.,0.,.5),c=vec3(0.),d=nr(1.,vec2(-.31,.95),vec2(-.95,-.31),p+37.,181.);/* chaque échelle n'est lue que là où elle se voit */if(px<.8)a=mix(nn(6.,p.yx,2.2),a,smoothstep(.45,.8,px));if(px<5.)b=mix(nr(1.,vec2(.93,.37),vec2(-.37,.93),p,13.7),b,smoothstep(3.,5.,px));if(px<17.)c=nr(1.,vec2(.77,.64),vec2(-.64,.77),p,47.)*(1.-smoothstep(10.,17.,px));float wa=smoothstep(.34,.62,n1.r*.45+n2.g*.55);
  vec2 o=a.gr*.55+b.rg*mix(.16,.50,wa)+c.rg*.40+d.rg*.34;cav=mix(cav,.955+.07*(a.b-.35)+.05*(b.b-.5),pou);
  // sous les arbres : neige tombée des branches, trous de gouttes, aiguilles
  if(gFo>.05&&dd<160.){vec3 k=nn(2.,p,2.7);float f=gFo*smoothstep(.36,.60,n2.r*.6+n2.g*.4)*(1.-smoothstep(90.,160.,dd));o+=k.rg*.42*f;cav*=mix(1.,.86+.16*k.b,f*pou);}
  float tk=ori*smoothstep(.40,.60,n1.g*.65+n2.b*.35)*.8;if(tk>.01&&dd<420.){float an=floor(atan(e.y,e.x)*.5*7.639+.5)/7.639;vec2 dr=vec2(cos(an),sin(an));vec3 k=nr(5.,vec2(-dr.y,dr.x),dr,p,10.24);o=o*(1.-.25*tk)+k.rg*tk*.55;cav*=mix(1.,.88+.16*k.b,tk*pou);}
  gO+=o*pou*(1.-dans*.85);}
 if(dam>.01){float u=atan(e.y,e.x)*.5*7.639,i=floor(u),w=smoothstep(.485,.515,u-i+(n2.b-.5)*.5+(n1.b-.5)*.4),us=smoothstep(.70-.42*uUs,.84-.42*uUs,n1.r*.40+n2.g*.35+n1.b*.25)*.94;vec3 v=vec3(0.);if(w<.999)v+=damee(p,i/7.639,us,dd)*(1.-w);if(w>.001)v+=damee(p,(i+1.)/7.639,us,dd)*w;gO+=v.rg*dam*(1.-dans*.9);cav*=mix(1.,.84+.20*v.b,dam*(1.-dans)*near);gDa=dam*(1.-dans)*(.35+.65*us);}
 // bourgs : allées et venues à pied
 if(dd<420.){vec4 M=passe(p);if(M.r+M.g>.02){float t=M.r+(n2.g-.5)*.34+(b7(p)-.5)*.30,k=smoothstep(.36,.60,t)*(1.-dans)*smoothstep(.02,.12,M.r);
  if(k>.004){float s2=smoothstep(.45,.55,n2.r+(b7(p.yx)-.5)*.3);vec3 a=vec3(0.);if(s2<1.)a=nn(7.,p,5.6)*(1.-s2);if(s2>0.)a+=nr(7.,vec2(.6,.8),vec2(-.8,.6),p+2.3,5.6)*s2;float q=1.-smoothstep(60.,150.,dd);
   if(k<.97&&dd<60.){vec2 g=vec2(passe(p+vec2(.7,0.)).r,passe(p+vec2(0.,.7)).r)-M.r;gO+=g/.7*k*(1.-k)*4.*.55*q;}
   float gl=smoothstep(.60,.70,n2.b*.55+n1.g*.25+b7(p+9.)*.22)*k;gO=mix(gO,a.rg*.55*q,k)*(1.-.88*gl);cav*=mix(1.,.80+.17*a.b,k)*(1.-.13*gl);gIc=gl;gDa*=1.-k;}
  // sous les bords de toit : neige tombée, en paquets
  float to=smoothstep(.42,.66,M.g*.85+(n2.b-.5)*.5+(b7(p*1.7)-.5)*.5)*(1.-k)*(1.-dans);if(to>.01){vec3 a=nn(2.,p,1.5),b=nn(2.,p.yx,.55);gO=mix(gO,gO*.5+a.rg*.62+b.rg*.30,to);cav*=mix(1.,.84+.20*a.b,to);}}}
 // neige retournée : bords émiettés et fond raclé
 if(T.b>.01){vec3 k=nn(2.,p,.92),k2=nn(2.,p.yx,.37);gO+=(k.rg*1.0+k2.rg*.45)*T.b*(1.-.55*dans);cav*=mix(1.,.80+.28*k.b,T.b);}
 float cr=smoothstep(.0,.26,D);gCav=vec3(cav)*mix(vec3(1.),vec3(.80,.895,.985),cr*.75);gDa*=1.-T.b;}`;
// ---------- terrain ----------
// prairie d'été : couleur de la photo aérienne, ombres d'arbres de la photo effacées, brins et touffes de près
import{SE,SOLETE,SOLBLOC,SOLNOR}from'./solete.js';export{SOLETE};
// lumière de la neige, commune au terrain, aux congères et aux routes : ombre des creux, bleu diffus, éclats ; k : part de neige
export const LUN=k=>`
 #if NUM_DIR_LIGHTS > 0
 if(ete<.5){float kn=${k};
 #ifdef USE_COLOR
 {vec3 vc=max(vColor,vec3(.05));float vl=dot(vc,vec3(.3,.59,.11));vc=mix(vec3(1.),mix(vec3(vl),vec3(1.),.75)/vc,kn);reflectedLight.directDiffuse*=vc;reflectedLight.indirectDiffuse*=vc;outgoingLight*=vc;}
 #endif
 vec3 d0=reflectedLight.directDiffuse,d1=d0*mix(1.,gSh,kn);outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight+=(cielN(reflectedLight.indirectDiffuse,gW,sunD)*gAo-reflectedLight.indirectDiffuse)*kn;
  vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);
  outgoingLight+=vec3(.25,.29,.35)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh*.34*kn*smoothstep(0.,.12,L+.02);outgoingLight+=glaceN(V,H,nv,L,smoothstep(-.02,.12,sunD.y))*kn;
  float sp=pow(max(dot(gW,H),0.),26.)*.17+pow(1.-nv,5.)*.16*smoothstep(.0,.6,dot(-V.xz,sunD.xz)+.35);outgoingLight+=vec3(1.,.93,.82)*sp*L*kn;
  if(dd<90.&&kn>.2)outgoingLight+=vec3(1.,.93,.82)*eclats(vP.xz,dd,gW,H)*(1.-smoothstep(45.,90.,dd))*5.*L*kn;}
 #endif`;
export function groundMat({tex,over,data,shade,tx,U}){
  const m=new T.MeshLambertMaterial({map:tex,vertexColors:true});m.defines={PASN:(matchMedia('(pointer:coarse)').matches?8:18)};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{ov:{value:over},dt:{value:data},sh:shade,sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},ete:ETE,sai:SAI,mou:MOU,nev:NEV,omb:OMB,tr:NEI.tr,uT:NEI.uT,tP:UNSOL().tP,uVi:VIL,...U});SE.pose(s.uniforms);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vP;varying vec3 vN2;float gCo=0.;uniform sampler2D ov,dt,sh,sn,no;uniform vec3 sunD;uniform vec4 uC;uniform mat3 normalMatrix;uniform sampler2D mp;uniform vec4 uM;uniform vec3 uMo;precision highp sampler2DArray;uniform sampler2DArray mn;uniform sampler2D rl,tr,ph,v0,v1,v2;uniform vec2 uWH;uniform vec4 uT;uniform float uPh;uniform vec4 uV[3];uniform float mou,nev,omb;float gRock,gGl,gNv;vec3 gN,gPh;`+JR+SOLETE+NEIGE+DALG)
   .replace('#include <color_fragment>',`#include <color_fragment>
 ${SOLBLOC}`)
   .replace('#include <map_fragment>',`#include <map_fragment>
 float dd=length(vViewPosition);vec4 da=texture2D(dt,vMapUv);vec3 n1=texture2D(no,vP.xz/190.).rgb,n2=texture2D(no,vP.xz/23.).rgb;
 vec3 r0=texture2D(sn,vec2(vP.x+vP.z*.6,vP.y*1.5)/46.).rgb;float rk=mix(r0.b,texture2D(sn,vec2(vP.z-vP.x*.5,vP.y*1.6)/11.).b,.45);
 // relief laser fin, couverture neigeuse et couleurs réelles du sol (photo aérienne)
 {vec3 RL=texture2D(rl,vMapUv).rgb;vec2 e=RL.rg*2.-1.;e*=abs(e);gN=normalize(mix(vec3(e.x,sqrt(max(.02,1.-dot(e,e))),e.y),normalize(vN2),.25*(1.-smoothstep(40.,260.,dd))));}
 gPh=texture2D(ph,vMapUv).rgb;
 float st=1.-gN.y,flt=1.-smoothstep(.06,.20,st);float cv=texture2D(rl,vMapUv).b,fn=texture2D(no,vP.xz/4.3).g;
 float ed=cv+(n2.g*.5+fn*.5-.5)*mix(.55,.75,flt)+(rk-.5)*.35*(1.-flt);{float vi=0.;for(int i=0;i<4;i++)vi=max(vi,1.-smoothstep(.85,1.25,distance(vP.xz,uVi[i].xy)/uVi[i].z));ed+=vi*mix(.12,1.,flt);}gRock=(1.-smoothstep(.34,.60,ed));
 vec3 rc=mix(gPh*vec3(1.05,1.,.95),mix(vec3(.205,.20,.193),gPh*.42,.28),flt)*(.62+.85*mix(rk,fn,flt));
 diffuseColor.rgb*=1.-.12*(n1.b-.5)-.09*(n2.r-.5);
 diffuseColor.rgb=mix(diffuseColor.rgb,rc*vColor,gRock);gRock*=1.-flt;
 if(ete<.5){gFo=1.-smoothstep(.030,.085,dot(gPh,vec3(.3,.6,.1)));neigeSol(vP.xz,dd,da,n1,n2,normalize(vN2));
  {float t=(da.r-.5+(n2.r-.5)*.25)/.15;if(abs(t)<2.2&&dd<700.){vec2 e=1./vec2(textureSize(dt,0)),g=vec2(texture2D(dt,vMapUv+vec2(e.x,0.)).r-texture2D(dt,vMapUv-vec2(e.x,0.)).r,texture2D(dt,vMapUv-vec2(0.,e.y)).r-texture2D(dt,vMapUv+vec2(0.,e.y)).r)/(2.*uWH*e);gO+=.17*exp(-t*t)*2.*t/.15*g;}}
  vec3 vc=max(vColor,vec3(.05));float vl=dot(vc,vec3(.3,.59,.11));diffuseColor.rgb*=mix(gCav*mix(vec3(vl),vec3(1.),.75)/vc,vec3(1.),gRock);}
 vec4 oc=texture2D(ov,vMapUv);diffuseColor.rgb=mix(diffuseColor.rgb,oc.rgb/max(oc.a,.01),oc.a*.72*smoothstep(220.,1100.,dd));
 float mapA=0.;if(uMo.z>0.){vec2 q=vP.xz-uM.zw;vec2 im=vec2(q.x*uM.x+q.y*uM.y,q.y*uM.x-q.x*uM.y)/dot(uM.xy,uM.xy)/uMo.xy;if(im.x>0.&&im.y>0.&&im.x<1.&&im.y<1.){mapA=uMo.z;diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(mp,vec2(im.x,1.-im.y)).rgb*.95,mapA);}}
 `)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 wn=gN;vec2 t;
 if(ete>.5){${SOLNOR}}
 else t=mix(-gO,(texture2D(sn,vec2(vP.x+vP.z,vP.y*1.4)/14.).rg-.5)*2.2,gRock);
 wn=normalize(wn+vec3(-t.x,0.,-t.y)*(1.-.88*gCo));gW=wn;normal=normalize(normalMatrix*wn);}`)
   .replace('#include <opaque_fragment>',`
 // ombres des arbres et des maisons calculées sur le relief laser, relayées de près par les ombres en direct
 #if NUM_DIR_LIGHTS > 0
 if(ete>.5&&gOm<.999){vec3 d0=reflectedLight.directDiffuse;outgoingLight-=d0*(1.-gOm);reflectedLight.directDiffuse=d0*gOm;}
 {if(ete<.5){vec3 d0=reflectedLight.directDiffuse,d1=d0*gSh;outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight+=mix(cielN(reflectedLight.indirectDiffuse,gW,sunD),reflectedLight.indirectDiffuse,gRock)*gAo-reflectedLight.indirectDiffuse;}
 float tS=mix(1.,smoothstep(.12,.92,texture2D(sh,vMapUv).r),omb),inR=smoothstep(uC.z*.72,uC.z,distance(vP.xz,uC.xy));float un=max(dot(normal,directionalLights[0].direction),0.)*directionalLights[0].color.g*RECIPROCAL_PI*diffuseColor.g;
  float r=clamp(reflectedLight.directDiffuse.g/max(un,1e-4),0.,1.),f=min(r,mix(1.,tS,inR));vec3 d0=reflectedLight.directDiffuse,d1=d0*(f/max(r,1e-3));outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight*=mix(1.,.80+.20*tS,inR);}
 #endif
 // neige : lumière diffuse sous la surface et reflet rasant
 if(ete<.5){vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);vec3 K=vec3(1.,.93,.82);
  // la lumière traverse les arêtes et rebleuit les creux
  float tr_=smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh;outgoingLight+=vec3(.25,.29,.35)*tr_*.34*(1.-gRock)*(1.-uPh)*smoothstep(0.,.12,L+.02);outgoingLight+=glaceN(V,H,nv,L,smoothstep(-.02,.12,sunD.y))*(1.-uPh);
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
 vec3 c=texture2D(fm,vec2(vP.x/${(2*FAR).toFixed(1)}+.5,.5-vP.z/${(2*FAR).toFixed(1)})).rgb;float k=1.-smoothstep(.16,.72,c.g);vec3 n3=texture2D(no,vP.xz/37.).rgb;float tr=smoothstep(-.10,.10,k-.5+(n2.r*.4+n3.g*.4+n1.b*.2-.5)*1.5)*smoothstep(.03,.2,k);diffuseColor.rgb=mix(mix(c,vec3(.80,.85,.93),k*.55),mix(min(c,vec3(.075,.088,.078))*(.5+1.1*n3.r),vec3(.42,.47,.54),smoothstep(.50,.66,texture2D(no,vP.zx/13.).r*.55+n3.b*.45)*.55),tr);if(ete>.5){float l=dot(c,vec3(.3,.6,.1));{float bl=smoothstep(.72,.86,l);c=mix(c,vec3(.20,.20,.17)*(.7+.6*n1.b),bl);l=mix(l,mix(.06,.19,smoothstep(1700.,2300.,vP.y+(n1.r-.5)*900.)),bl);}c=mix(vec3(l),c,.75)*vec3(1.10,1.04,.80)/(1.+4.6*max(l-.05,0.));diffuseColor.rgb=mix(vec3(.030,.040,.020)*(.6+.9*n3.r),c*(.70+.32*n1.b),smoothstep(.045,.135,l+(n3.r-.5)*.04+.10*smoothstep(2050.,2350.,vP.y)));if(sai>.5&&sai<1.5)diffuseColor.rgb*=vec3(1.28,1.,.78);if(sai>1.5){vec3 N=normalize(vN2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),smoothstep(.50,.60,n1.r*.45+n2.g*.35+n3.r*.2+clamp((vP.y-1750.)/900.,-.2,.5)-N.z*.4-.04)*step(.03,l));}}`)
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
 vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;float dd=length(vViewPosition);${FD?'int LL=int(vB.w+.5);float hl=clamp((vF.y-vG.y)/max(fwidth(vF.y),1e-4)+.5,0.,1.);int L=hl>.5?LL/8:LL%8;diffuseColor.rgb=mix(vB.rgb,vColor,hl);':'int L=int(vL+.5);'}vec3 gN=normalize((vec4(vNormal,0.)*viewMatrix).xyz);vec2 hz=normalize(vec2(-gN.z,gN.x)+1e-5);vec2 uv2=abs(fn.y)>.75?vP.xz/3.:vec2(dot(vP.xz,hz),vP.y)/3.;vec3 wn=fn;
 if(L<4&&abs(fn.y)<.75){int K=L==0?0:L==3?1:L==1?3:2;float sc=K==0?2.2:K==1?2.4:1.9;vec2 u=vec2(dot(vP.xz,hz),vP.y)/sc;vec3 c=texture(ma,vec3(u,float(K))).rgb,g=texture(mb,vec3(u,float(K))).rgb;c=c*c*2.4;diffuseColor.rgb*=mix(vec3(1.),c,K==0?.55:.92);if(K>1)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.66)*1.18;
  float a=texture2D(no,u*sc/vec2(7.3,6.1)).r*.6+texture2D(no,u*sc/2.3).g*.4;diffuseColor.rgb*=K==0?.95+.10*a:.86+.28*a;wn=normalize(fn+(vec3(hz.x,0.,hz.y)*(g.r*2.-1.)+vec3(0.,g.g*2.-1.,0.))*(K==0?.8:1.15)*(1.-smoothstep(60.,240.,dd)));}
 else if(L<5){float l=float(L);float h0=hgt(uv2,l);diffuseColor.rgb*=mix(1.,pow(h0/.8,1.5),L==0?.35:L==3?.6:1.);float dirt=texture2D(no,vec2(dot(vP.xz,hz)*.05,vP.y*.018)).r;diffuseColor.rgb*=.78+.42*dirt;if(L!=1&&L!=2)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,.62);
  if(dd<220.&&abs(fn.y)<.75){float e=1./512.;float dx=hgt(uv2+vec2(e*1.5,0.),l)-h0,dy=hgt(uv2+vec2(0.,e*1.5),l)-h0;float k=(l==3.?2.2:1.3)*(1.-smoothstep(60.,220.,dd));wn=normalize(fn-vec3(hz.x,0.,hz.y)*dx*k-vec3(0.,1.,0.)*dy*k);}}
 if(L==7){ // toit : couleur relevée sur la photo aérienne, sous la neige
  float a=texture2D(no,vP.xz/7.3).r,b=texture2D(no,vP.xz/1.9).g,h=texture2D(no,vP.xz/83.).b;float s=smoothstep(.17,.25,a*.22+b*.08+h*.2+.5*fract(sin(dot(vColor,vec3(91.7,47.3,63.1)))*4375.5)-max(0.,.90-fn.y)*.12)*(1.-uPh)*(1.-ete);vec3 rf=mix(vec3(dot(vColor,vec3(.3,.6,.1))),vColor,.85)*vec3(1.06,1.,.86)*(.60+.3*b)*mix(mix(.50,.60,ete),1.35,uPh);if(fn.y<.99&&dd<140.){float jo=fract(dot(vP.xz,hz)/.46);rf*=1.-.30*(1.-smoothstep(.03,.07,min(jo,1.-jo)))*(1.-smoothstep(40.,140.,dd));}rf*=1.-.12*step(.86,fract(vP.y*2.6))*step(fn.y,.985);diffuseColor.rgb=mix(rf,vec3(.86,.90,.96),s)/max(vColor,vec3(.02));if(s>.4)L=6;}
 if(L==6&&ete>.5)diffuseColor.rgb=vec3(.20,.17,.14)*(.8+.4*texture2D(no,vP.xz/1.7).r);else if(L==6){vec2 t=texture2D(sn,vP.xz/5.).rg-.5,b=texture2D(sn,vP.zx/19.).rg-.5;wn=normalize(fn+vec3(-t.x,0.,-t.y)*.5+vec3(-b.y,0.,-b.x)*.6);}`+(FD?`
 {vec2 p=vF.xy,e=max(fwidth(p)*1.1,vec2(.0008));int fl=int(vG.z+.5);float j=floor(p.y/vG.x),id=floor(vF.w+.5),bi=floor(id/64.),h1=ha(vec2(id,j*3.+1.)),hb=ha(vec2(bi,7.));bool vieux=(fl&8)!=0,porte=(fl&4)!=0&&j<.5,pf=(fl&2)!=0&&j>.5;vec3 mur=diffuseColor.rgb;
  // soubassement humide, coulures sous le toit
  {float hu=.18+.75*texture2D(no,vec2(p.x*.11+id*.31,.37)).r,s1=texture2D(no,vec2(p.x*.42+id*.17,p.y*.022)).g,s2=texture2D(no,p*vec2(.07,.05)+id*.13).b,pr_=1.-smoothstep(.02,.10,e.y),ja=abs(fract(p.y/vG.x+.5)-.5)*vG.x;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.63,.58),(1.-smoothstep(hu*.35,hu,p.y))*step(-3.,p.y)*.55);diffuseColor.rgb*=1.-.035*smoothstep(.46,.80,s1);diffuseColor.rgb*=.88+.26*s2;
   if(p.y>1.){diffuseColor.rgb*=1.-.20*bo(vec2(0.,ja-.10),vec2(1.,.012),e)*pr_;diffuseColor.rgb*=1.+.10*(1.-smoothstep(.085,.10,ja))*pr_;}}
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
 outgoingLight+=diffuseColor.rgb*(vec3(.115,.120,.130)+mix(vec3(.34,.37,.42),vec3(.24,.21,.17),ete)*max(-wn.y,0.))*jrF(sunD);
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
  vec3 gN=normalize((vec4(vNormal,0.)*viewMatrix).xyz);vec2 hz=normalize(vec2(-gN.z,gN.x)+1e-5),u=vec2(dot(vP.xz,hz),vP.y);vec3 c0=texture(ma,vec3(u/2.2,0.)).rgb,g0=texture(mb,vec3(u/2.2,0.)).rgb,c2=texture(ma,vec3(u/1.9,2.)).rgb,g2=texture(mb,vec3(u/1.9,2.)).rgb;c0*=c0;c2*=c2;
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
const SNOWT=(dir,amt)=>`{float isL=step(.334,vMapUv.x)*step(vMapUv.x,.666);float lg=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(vec3(lg),diffuseColor.rgb,.18)*vec3(1.04,1.,.95)*1.02,(.40+.95*min(lg,.2)/.12)*(sai<.5?vec3(.050,.070,.027):sai<1.5?vec3(.150,.082,.014):vec3(.060,.072,.026))*(.85+.4*vSd),ete),isL);diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.10,.80),ete*(1.-isL));
 if(vMapUv.x<.667){vec3 f=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(f,${dir})<0.)f=-f;vec2 u=vMapUv*vec2(9.,5.);float nf=texture2D(no,u*3.1+vSd).g,nz=texture2D(no,u*.30+vSd*3.1).g*.40+texture2D(no,u*.95+vSd).r*.32+nf*.28;float sA=smoothstep(.18,.95,max(f.y*.82,abs(f.y)*.70)+(nz-.5)*1.3)*smoothstep(.41,.68,nz+(vSd-.5)*.18+lg*.45)*mix(smoothstep(1.02,.38,abs(vMapUv.x-.167)/.163+(nf-.5)*1.3+(nz-.5)*.7),1.,isL)*${amt}*mix(1.,.42,isL);diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.),vec3(1.25,1.12,1.45),(1.-ete)*(1.-isL)*(1.-uPh)),mix(vec3(.50,.58,.72),vec3(.80,.85,.92),smoothstep(.25,.85,sA+(nf-.5)*.5)),clamp(sA,0.,.90)*(1.-uPh)*(1.-ete));}}`;
const snowV=(s,inst)=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;').replace('#include <begin_vertex>',`#include <begin_vertex>\n${inst?'vW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vSd=fract(instanceMatrix[3].x*.37+instanceMatrix[3].z*.71);':'vW=(modelMatrix*vec4(position,1.)).xyz;vSd=.6;'}`);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vSd;uniform sampler2D no;uniform float uPh,ete,sai;'+(inst?'uniform sampler2D mel;varying vec2 vHy;varying float vNr;varying float vTh;':''))};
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
function rameauMel(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let q=77;const r=()=>{q=q*16807%2147483647;return q/2147483647};g.fillStyle='rgba(84,98,46,.004)';g.fillRect(0,0,512,512);g.lineCap='round';const ax=t=>[256+14*Math.sin(t*3.1),508-t*470],T=[];
 const tige=(x,y,a,L,w,d)=>{const n=Math.max(3,L/7|0);let u=x,v=y;for(let i=0;i<n;i++){const t=i/n;a+=(r()-.5)*.34;const X=u+Math.cos(a)*L/n,Y=v+Math.sin(a)*L/n;g.strokeStyle='#4d4030';g.lineWidth=w*(1-.7*t)+.5;g.beginPath();g.moveTo(u,v);g.lineTo(X,Y);g.stroke();u=X;v=Y;T.push([u,v]);if(d&&r()<.62)tige(u,v,a+(r()<.5?-1:1)*(.5+r()*.6),L*(.20+.22*r()),w*.5,0)}};
 for(let i=0;i<30;i++){const t=.05+.93*i/30,[x,y]=ax(t),e=i%2?1:-1,L=(205*Math.pow(1-t,.62)+26)*(.45+.75*r())*(t<.16?t/.16*.6+.4:1);tige(x,y,e>0?-.42-t*.55+(r()-.5)*.4:Math.PI+.42+t*.55+(r()-.5)*.4,L,2.6,1)}
 g.strokeStyle='#53442f';for(let i=0;i<24;i++){const[a,b]=ax(i/24),[x,y]=ax((i+1)/24);g.lineWidth=7*(1-i/26)+1;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}
 for(const[x,y]of T){const l=.62+.75*r(),n=4+r()*4|0;g.strokeStyle=`rgb(${92*l|0},${116*l|0},${50*l|0})`;g.lineWidth=1.5;for(let i=0;i<n;i++){const a=r()*6.283,k=3+r()*5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k+1.5);g.stroke()}}
 const t=new T_.CanvasTexture(c);t.colorSpace=T_.SRGBColorSpace;t.anisotropy=4;return t}
const T_=T;
export function makeTrees(ren,tx,U,LY,PH){
  const geo=[build(0),build(1)],nearM=foliage(tx.atlas);const melE={value:rameauMel()};nearM.onBeforeCompile=s=>{s.uniforms.mel=melE;s.uniforms.no={value:tx.noise};s.uniforms.uPh=LY.uPh;s.uniforms.ete=ETE;s.uniforms.sai=SAI;snowV(s,true);s.uniforms.nr=NR3;s.uniforms.ven=VEN;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 ven;uniform float nr,ete;varying vec2 vHy;varying float vNr;varying float vTh;').replace('#include <project_vertex>','{float hW=length(instanceMatrix[1].xyz),ph=instanceMatrix[3].x*.031+instanceMatrix[3].z*.023,sW=ven.y*(.55+.45*sin(ven.x*.37+ph*1.7))*position.y;float rW=length(position.xz)*hW;vec3 oW=vec3(ven.z,0.,ven.w)*position.y*hW*.011*(1.+.8*sin(ven.x*1.15+ph*9.))+vec3(sin(ven.x*3.1+position.y*23.+ph*40.),.7*sin(ven.x*3.9+position.x*31.+position.y*17.),cos(ven.x*2.7+position.z*29.))*.030*min(rW,2.5);transformed+=transpose(mat3(instanceMatrix))*(oW*sW)/(hW*hW);}\n#include <project_vertex>\nfloat dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);vNr=(dNr-nr+.8)/.8;vTh=position.y*length(instanceMatrix[1].xyz)/2.;vHy=vec2(position.y,.40*smoothstep(18.,30.,length(instanceMatrix[1].xyz))*step(.334,uv.x));if(ete<.5)vHy.y=max(vHy.y,step(.334,uv.x)*min(.42,3.4/length(instanceMatrix[1].xyz)));if(dNr>nr)gl_Position=vec4(2.,2.,2.,1.);');s.fragmentShader=flatN(s.fragmentShader).replace('#include <alphatest_fragment>','if(vMapUv.x<.667&&vHy.x<vHy.y)discard;if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))<vNr)discard;{vec2 um=vec2((vMapUv.x-.33333)*3.,vMapUv.y);vec4 tm=texture2D(mel,um);if(ete>.5&&vMapUv.x>.334&&vMapUv.x<.666){tm.a*=1.+.15*smoothstep(8.,40.,length(vViewPosition));diffuseColor=vec4(tm.rgb*vColor,tm.a);}}if(ete>.5&&vMapUv.x<.334){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),gr=clamp((texture2D(no,vMapUv*vec2(7.3,1.9)).b-.5)*2.2+.5,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb*min(1.,.062/max(l,.01)),vec3(.033,.058,.020)*(.45+1.1*gr)*(.8+.4*vSd),smoothstep(.05,.15,l))*vec3(1.30,1.17,1.40);}{if(ete>.5&&vMapUv.x>.334&&vMapUv.x<.667&&(sai<.5||sai>1.5))diffuseColor.rgb*=vec3(.66,.52,.52);float tr=step(.68,vMapUv.x),cd=length(vViewPosition),lr=mix(2.2,4.6,ete);diffuseColor.a=max(diffuseColor.a,tr);{vec2 te=vec2(vMapUv.x,vTh),tx=dFdx(te),ty=dFdy(te);if(tr>.5){vec3 ec=textureGrad(map,vec2(te.x,.02+.96*fract(te.y)),tx,ty).rgb;diffuseColor.rgb=ec*vColor*mix(1.05,1.25,ete)*(.55+.45*smoothstep(0.,.35,vTh));}}diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,.55)*vec3(.60,.57,.53),tr*ete);if(tr<.5&&cd<lr&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>smoothstep(lr*.45,lr,cd))discard;}\n#include <alphatest_fragment>\n'+SNOWT('cameraPosition-vW','.80')).replace('#include <opaque_fragment>','if(ete<.5&&vMapUv.x>.334&&vMapUv.x<.667){vec3 a=reflectedLight.indirectDiffuse;outgoingLight+=(vec3(dot(a,vec3(.25,.6,.15)))*vec3(1.06,1.,.96)-a)*.72;}\n#include <opaque_fragment>')};
  // silhouettes lointaines : photos du modèle détaillé prises au démarrage
  const RT=new T.WebGLRenderTarget(1024,1024,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,samples:4}),sc=new T.Scene(),cam=new T.OrthographicCamera(-.5,.5,1.02,-.02,-5,5),bm=new T.MeshBasicMaterial({map:tx.atlas,alphaTest:.4,side:T.DoubleSide,vertexColors:true});bm.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.uniforms.uPh={value:0};s.uniforms.ete={value:0};snowV(s,false);s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n'+SNOWT('vec3(0.,0.,1.)','.62'))};
  const oc=ren.getClearColor(new T.Color()),oa=ren.getClearAlpha(),ot=ren.toneMapping;ren.toneMapping=T.NoToneMapping;ren.setRenderTarget(RT);ren.autoClear=false;ren.setClearColor('#000000',0);ren.clear();
  const shot=(ms,vx,vy,l,r)=>{ms.forEach(m=>sc.add(m));cam.left=l;cam.right=r;cam.updateProjectionMatrix();RT.viewport.set(vx,vy,512,512);ren.setRenderTarget(RT);ren.render(sc,cam);ms.forEach(m=>sc.remove(m))};
  const M=(k,x,z,h,ry)=>{const m=new T.Mesh(geo[k],bm);const o=new T.Group();m.rotation.y=ry;m.scale.setScalar(h);o.add(m);o.rotation.x=.34;o.scale.set(1,.99,1);o.position.set(x,.045,z);return o};
  shot([M(0,0,0,1,.4)],0,0,-.52,.52);shot([M(1,0,0,1,.9)],512,0,-.52,.52);
  let q=3;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647};
  RT.viewport.set(0,0,1024,1024);ren.setRenderTarget(null);ren.toneMapping=ot;ren.autoClear=true;ren.setClearColor(oc,oa);
  // arbres : vraies photos détourées (épicéas et mélèzes de Valberg en hiver), toujours face à la vue
  const c=document.createElement('canvas');c.width=PH[0].width;c.height=PH[0].height;const cx=c.getContext('2d',{willReadFrequently:true}),lit_=i=>{if(i.px)return i.px;cx.drawImage(i,0,0);return cx.getImageData(0,0,c.width,c.height).data},im={data:lit_(PH[0])},al=lit_(PH[1]);for(let i=0;i<al.length;i+=4)im.data[i+3]=al[i];
  const pt=new T.DataTexture(new Uint8Array(im.data.buffer),c.width,c.height);pt.colorSpace=T.SRGBColorSpace;pt.generateMipmaps=true;pt.minFilter=T.LinearMipmapLinearFilter;pt.magFilter=T.LinearFilter;pt.anisotropy=8;pt.needsUpdate=true;pt.onUpdate=()=>{pt.image.data=null;pt.onUpdate=null};c.width=c.height=0;
  const bill=k=>{const P=[],B=[],I=[];const one=(sp,ox,oz,h,v)=>{const b=P.length/3;for(const[e,y]of[[-1,0],[1,0],[-1,1],[1,1]]){P.push(e,y,sp);B.push(ox,oz,h,v)}I.push(b,b+1,b+2,b+2,b+1,b+3)};
   if(k<2)one(k,0,0,1,0);else for(let i=0;i<8;i++){const a=i*2.4,r=.42+Math.sqrt(i)*.36;one(k===3?(rn()<.6?1:0):(rn()<.2?1:0),Math.cos(a)*r,Math.sin(a)*r,.62+rn()*.42,i*.37)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('bs',new T.Float32BufferAttribute(B,4));g.setIndex(I);g.boundingSphere=new T.Sphere(new T.Vector3(0,.5,0),k<2?1:2);return g};
  // deux essences dans un même modèle : l'instance dit laquelle (esp)
  const deux=[0,1].map(k=>{const a=bill(k*2),b=bill(k*2+1),P=b.attributes.position.array,Q=b.attributes.bs.array,n=P.length/3,d=new Float32Array(n*2);for(let i=0;i<n;i++){d[i*2]=P[i*3+2];d[i*2+1]=Q[i*4+2]}a.setAttribute('b2',new T.BufferAttribute(d,2));return a}),duo=(k,n0,n)=>{const g=new T.BufferGeometry(),e=new Uint8Array(n);e.fill(1,n0);for(const c in deux[k].attributes)g.setAttribute(c,deux[k].attributes[c]);g.setIndex(deux[k].index);g.boundingSphere=deux[k].boundingSphere;g.setAttribute('esp',new T.InstancedBufferAttribute(e,1));return g};
  const farMk=n0=>{const m=new T.MeshBasicMaterial({map:pt,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide});m.defines={USE_UV:''};m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.uniforms.ete=ETE;s.uniforms.sai=SAI;s.uniforms.nr=n0;s.uniforms.ven=VEN;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float nr;uniform vec4 ven;attribute vec4 bs;attribute vec2 b2;attribute float esp;varying float vDen;uniform vec3 sunD;varying float vNr;varying float vHm;varying float vH;varying float vS;varying vec2 vK;').replace('#include <uv_vertex>',`float es=mod(esp,2.),pz=mix(position.z,b2.x,es),bz=mix(bs.z,b2.y,es);vDen=(esp-es)/200.*(1.-smoothstep(110.,240.,distance(cameraPosition,instanceMatrix[3].xyz)));float vr=floor(fract(sin(instanceMatrix[3].x*12.98+instanceMatrix[3].z*78.2+bs.w*9.1)*437.5)*4.),fl=step(.5,fract(instanceMatrix[3].x*3.7+bs.w));if(distance(cameraPosition,instanceMatrix[3].xyz)<4.)vr=vr;float ux=position.x*.5+.5;ux=mix(ux,1.-ux,fl);vMapUv=vec2((vr+.004+ux*.992)/4.,(pz+.004+(1.-position.y)*.992)/2.);vH=position.y;vK=vec2(pz,fract(instanceMatrix[3].x*.73+instanceMatrix[3].z*.31+bs.w));`)
     .replace('#include <begin_vertex>',`vec3 bp=(modelMatrix*instanceMatrix*vec4(bs.x,0.,bs.y,1.)).xyz;float hh=length(instanceMatrix[1].xyz)*bz,ww=length(instanceMatrix[0].xyz)*bz*.667*(pz>.5?.88:.92);vec3 tc=cameraPosition-bp;vec2 hz=normalize(tc.xz+1e-5);vec3 rt=vec3(hz.y,0.,-hz.x);float dn=clamp(tc.y/max(length(tc),.01),0.,1.);vec3 up=normalize(vec3(-hz.x*dn*.55,1.,-hz.y*dn*.55));vec3 transformed=bp+rt*position.x*.5*ww+up*(position.y*1.055-.055)*hh+rt*(position.y*position.y*hh*.010*ven.y*sin(ven.x*1.15+bp.x*.28+bp.z*.21));vec3 nn=normalize(rt*position.x*.95+vec3(hz.x,.35,hz.y)*.75);vS=max(dot(nn,sunD/max(length(sunD),.001)),0.);`)
     .replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;float dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);if(pz<9.)dNr=distance(cameraPosition.xz,bp.xz);vNr=(dNr-nr+.8)/.8;vHm=position.y*hh;if(vNr<=0.)gl_Position=vec4(2.,2.,2.,1.);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vNr;varying float vHm;varying float vDen;varying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;uniform vec3 sunD;'+JR).replace('#include <map_fragment>',`if(fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=vNr)discard;{vec2 uT=vMapUv;float tK=0.,tX=0.;if(vK.x>.5){float vr=floor(uT.x*4.);vec4 A=vr<.5?vec4(.463,-.02,0.,0.):vr<1.5?vec4(.525,.078,0.,0.):vr<2.5?vec4(.463,.038,0.,0.):vec4(.527,.115,0.,0.);float uc=A.x+A.y*vH,d=fract(uT.x*4.)-uc;uT.x=(vr+clamp(uc+d*(1.+1.1*exp(-d*d/.0049)),.004,.996))*.25;tK=1.-smoothstep(.17,.235,vH);tX=max(tK,.75*(1.-smoothstep(.014,.030,abs(d)))*(1.-smoothstep(.35,.75,vH)));}vec4 t=texture2D(map,uT);vec2 tc=vMapUv*2048.;float ml=max(0.,.5*log2(max(dot(dFdx(tc),dFdx(tc)),dot(dFdy(tc),dFdy(tc)))));t.a*=1.+ml*.22;if(ete>.5&&vK.x>.5){float sf=textureLod(map,vMapUv,3.7).a,gz=fract(sin(dot(floor(vMapUv*vec2(1900.,1300.)),vec2(12.9,78.2)))*437.5),gm=mix(gz,.5,clamp(ml*.6,0.,1.)),fe=smoothstep(.15,.42,sf+(gm-.5)*.34)*(1.-tK);if(t.a<.5)t.rgb=vec3((sai>.5&&sai<1.5?.17:.05)+.20*gm);t.a=max(t.a,fe);}if(ete>.5){float l=dot(t.rgb,vec3(.3,.6,.1)),q=max(t.r,max(t.g,t.b))-min(t.r,min(t.g,t.b));float w=smoothstep(.10,.34,l);vec3 vert=mix(mix(vec3(.009,.012,.006),vec3(.060,.066,.029),smoothstep(0.,.30,l)),mix(vec3(.018,.023,.009),sai>.5&&sai<1.5?vec3(.230,.135,.026):vec3(.116,.123,.047),smoothstep(0.,.34,l)),vK.x);t.rgb=mix(mix(t.rgb*vec3(.9,1.05,.75),vert,max(w,vK.x)),vert,.55)*(.82+.40*vK.y)*1.35;t.rgb=mix(t.rgb,vec3(.132,.090,.058)*(.50+1.6*l),tX);t.a*=mix(1.,1.45,vK.x);}else{float lw=dot(t.rgb,vec3(.3,.6,.1));t.rgb=mix(t.rgb,mix(vec3(lw),t.rgb,.6)*vec3(1.22,1.03,.83)*(.92+.28*vK.y),vK.x);}diffuseColor=vec4(t.rgb*(vec3(.40,.46,.58)*jrF(sunD)+vec3(1.02,.95,.82)*vS*soC(sunD)+vec3(.30,.32,.34)*nuaF(sunD)*jrF(sunD))*mix(mix(.62,.30,vDen),1.,smoothstep(0.,mix(.4,.95,vDen),vH)),t.a);float sb=fract(sin(floor(vMapUv.x*170.)*12.9)*43.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.50,.66)*jrF(sunD)+vec3(.45,.40,.28)*vS*soC(sunD),smoothstep(.62,.38,vHm+(sb-.5)*.16)*(1.-ete));}`)};return m};
  return{geo,nearM,duo,mel:melE,farM:farMk(NR3)}}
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
  const mF=mk({t:{value:rt.texture},a:{value:ao.texture},b:{value:b1.texture},dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},pa:{value:new T.Vector2()},k:{value:0}},LD+`uniform sampler2D t,a,b,le,nb;uniform vec3 po;uniform mat4 cm;uniform vec3 sl;uniform vec2 dr;uniform float on;uniform vec2 px,pa;uniform vec3 am;uniform float k,ex,nt;
   vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec3 c=texture2D(t,v).rgb;float z=lin(v),s=0.,w=1e-4;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 u=v+(vec2(float(i),float(j))-1.5)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);s+=texture2D(a,u).r*q;w+=q;}s/=w;if(nt>0.&&z<240.){vec3 li=vec3(0.);float W=1e-4;for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec2 u=v+(vec2(float(i),float(j))-1.)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);li+=texture2D(le,u).rgb*q;W+=q;}c+=min(c/am,vec3(.95))*li/W;}
    vec3 m=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp(c-m,-.10,.10)*.16,0.);
    float l0=dot(c,vec3(.2126,.7152,.0722));s=mix(s,1.,smoothstep(.45,1.3,l0)*.45);c*=mix(vec3(.10,.13,.19),vec3(1.),s);
    if(on>.01&&z<26000.){vec3 w=(cm*vec4((v*2.-1.)*cp.zw*z,-z,1.)).xyz;vec2 p=(w.xz+sl.xz/max(sl.y,.25)*(${HM}.-w.y)+dr-po.xy)/po.z+.5;float q=texture2D(nb,p).r;float lc=dot(c,vec3(.3,.6,.1));c*=mix(vec3(1.),vec3(.24,.30,.41),on*(.35+.65*smoothstep(.02,.20,lc))*q*(1.-.35*smoothstep(9000.,26000.,z)));}
    c+=texture2D(b,v).rgb*.16;c*=ex;{float L=dot(c,vec3(.2126,.7152,.0722));c*=1.06+.30*(1.-nt)*exp(-L*9.);vec3 f1=film(c);float L2=dot(c,vec3(.2126,.7152,.0722)),fl=film(vec3(L2)).r;c=mix(f1,min(c*fl/max(L2,1e-4),1.),.22);}if(nt>0.){float g=dot(c,vec3(.2126,.7152,.0722));c=mix(c,g*vec3(.72,.92,1.38),nt*.55*(1.-smoothstep(.02,.16,g)));}c=pow(c,vec3(1./2.2));
    float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.97);c=mix(c,c*c*(3.-2.*c),mix(.20,.22,nt));c*=mix(vec3(.97,.99,1.03),vec3(.982,1.,1.022),smoothstep(.25,.9,l));
    vec2 q=v-.5;c*=1.-dot(q,q)*.20;c+=(fract(sin(dot(gl_FragCoord.xy+k,vec2(12.9898,78.233)))*43758.5453)-.5)*.018*(1.-.5*l);gl_FragColor=vec4(c,1.);}`);
  const NL=mobile?8:16,VL=()=>Array.from({length:NL},()=>new T.Vector4()),rl=new T.WebGLRenderTarget(4,4,{type:H,depthBuffer:false}),mL=mk({dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},n:{value:0},P:{value:VL()},C:{value:VL()},D:{value:VL()}},LD+`uniform vec2 px;uniform int n;uniform vec4 P[${NL}],C[${NL}],D[${NL}];
   vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*cp.zw*z,-z);}
   void main(){float z=lin(v);gl_FragColor=vec4(0.,0.,0.,1.);if(z>240.)return;vec3 p=vp(v,z);vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);vec3 r=vp(v+a,lin(v+a))-p,l=p-vp(v-a,lin(v-a)),t=vp(v+b,lin(v+b))-p,d=p-vp(v-b,lin(v-b));vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d)),o=vec3(0.);
    for(int i=0;i<${NL};i++){if(i>=n)break;vec3 L=P[i].xyz-p;float e=length(L),w=1.-e/P[i].w;if(w<=0.)continue;L/=e;float g=pow(smoothstep(D[i].w-.04,mix(D[i].w,1.,.92),dot(-L,D[i].xyz)),1.6);o+=C[i].rgb*(g*min(1.,w*2.)*w/(1.+e*e*C[i].w)*(.18+.82*max(dot(N,L),0.)));}gl_FragColor=vec4(o,1.);}`);
  let Ln=0;const vm3=new T.Vector3(),am={value:new T.Vector3(1,1,1)};Object.assign(mF.uniforms,{le:{value:rl.texture},am,ex:{value:1},nt:{value:0},nb:CI.om,po:CI.po,cm:{value:cam.matrixWorld},sl:{value:sun},dr:DRI,on:OMN});
  const run=(m,o)=>{q.material=m;ren.setRenderTarget(o);ren.render(qs,qc)};
  let aoV=1,aoN=0,pasO=1,tO=0;const OMT=n=>sc.userData.ombre&&sc.userData.ombre(n);const cb=new T.Color();
  return{NL,pr:1,nuages(){this.ciel=nuees(ren);this.ciel.mF=mF},expo(v,n){mF.uniforms.ex.value=v;mF.uniforms.nt.value=n<.02?0:n;mB.uniforms.sb.value=1-.72*n;mB.uniforms.nb.value=n},
   lampes(l,amb,n,ca){Ln=l.length;mL.uniforms.n.value=Ln;if(!Ln)return;am.value.set(Math.max(.002,amb.r),Math.max(.002,amb.g),Math.max(.002,amb.b));ca.updateMatrixWorld();const V=ca.matrixWorldInverse;l.forEach((o,i)=>{vm3.set(o.x,o.y,o.z).applyMatrix4(V);mL.uniforms.P.value[i].set(vm3.x,vm3.y,vm3.z,o.R);mL.uniforms.C.value[i].set(o.co[0]*o.k*n,o.co[1]*o.k*n,o.co[2]*o.k*n,o.r??.05);vm3.set(...o.d).normalize().transformDirection(V);mL.uniforms.D.value[i].set(vm3.x,vm3.y,vm3.z,o.an)})},
   chauffe(){const o=ren.getRenderTarget();for(const m of[mA,mB,mG,mL,mF]){q.material=m;ren.setRenderTarget(m===mF?null:b1);ren.compile(qs,qc)}ren.setRenderTarget(o)},
   eco(n){pasO=n>1?2:1;OMT(n?2048:0);const s=n>1?2:4;if(rt.samples!==s){rt.samples=s;rt.dispose()}},
   ao(v){aoV=v;aoN=0},render(){const au=ren.shadowMap.autoUpdate;if(pasO>1&&++tO%pasO)ren.shadowMap.autoUpdate=false;ren.setRenderTarget(rt);ren.render(sc,cam);ren.shadowMap.autoUpdate=false;const th=Math.tan(cam.fov*Math.PI/360);cp.value.set(cam.near,cam.far,th*cam.aspect,th);
     if(aoV)run(mA,ao);else if(!aoN){aoN=1;ren.getClearColor(cb);const a=ren.getClearAlpha();ren.setRenderTarget(ao);ren.setClearColor('#fff',1);ren.clear();ren.setClearColor(cb,a)}if(mF.uniforms.nt.value>0)run(mL,rl);mB.uniforms.t.value=rt.texture;run(mB,b1);for(const r of[1,2.4]){mG.uniforms.t.value=b1.texture;mG.uniforms.d.value.set(r/b1.width,0);run(mG,b2);mG.uniforms.t.value=b2.texture;mG.uniforms.d.value.set(0,r/b1.height);run(mG,b1)}
     mF.uniforms.k.value=(mF.uniforms.k.value+7.3)%97;run(mF,null);ren.shadowMap.autoUpdate=au},
   size(w,h,p){aoN=0;this.pr=p;const W=Math.floor(w*p),Hh=Math.floor(h*p),a=[W>>1,Hh>>1],c=[Math.max(1,W>>3),Math.max(1,Hh>>3)];rt.setSize(W,Hh);ao.setSize(...a);rl.setSize(...a);mL.uniforms.px.value.set(1/a[0],1/a[1]);b1.setSize(...c);b2.setSize(...c);mA.uniforms.px.value.set(1/a[0],1/a[1]);mB.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.px.value.set(1/W,1/Hh);mF.uniforms.pa.value.set(1/a[0],1/a[1])}}}

export function carMat(ro){const m=new T.MeshLambertMaterial({vertexColors:true});if(ro)m.customProgramCacheKey=()=>'carN';m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};if(ro){s.uniforms.ete=ETE;s.uniforms.mou=MOU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec4 vCn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCn=vec4(position,0.);\n#ifdef USE_INSTANCING_COLOR\nvCn.w=fract(dot(instanceColor,vec3(17.3,41.7,29.1)));\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vCn;uniform float ete,mou;').replace('#include <color_fragment>','#include <color_fragment>\nif(ete<.5){vec3 nw=inverseTransformDirection(normalize(vNormal),viewMatrix);float bo=sin(vCn.x*9.+vCn.w*40.)*.5+sin(vCn.z*7.+vCn.x*5.+vCn.w*17.)*.5,q=(vCn.w*1.25-.15+bo*.16-abs(vCn.x)*.12)*(1.-.8*mou);float sn=smoothstep(.80,.93,nw.y)*step(1.25,vCn.y)*smoothstep(.12,.30,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.93),sn);}')}s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 sunD;'+SKY).replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,n);float F=.05+.75*pow(1.-max(dot(V,n),0.),4.5);outgoingLight=mix(outgoingLight,(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)*jrF(sunD)),F)+vec3(1.,.95,.85)*soC(sunD)*pow(max(dot(R,sunD),0.),220.)*2.5;}\n#include <opaque_fragment>`)};return m}
