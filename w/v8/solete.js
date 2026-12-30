// Sols d'été : herbe, grave, pierraille, sous-bois, pied des murs, accotements.
// Tuiles (vraies formes dessinées à plat par la carte graphique) et cartes de matière calculées au passage à l'été ; elles prennent la place de textures qui ne servent que l'hiver.
import*as T from'three';import{ETE,SAI}from'./gfx.js';import{W,H,TREES}from'./data.js';
export const SE={ren:null,no:null,mob:false,tu:null,gs:null,z:[null,null,null],zc:[],
 // terrain : seize textures au plus, les emplacements d'hiver (normales de neige, données de neige) servent aux tuiles et aux cartes d'été
 pose(u){const sw=(k,f)=>{const a=u[k];if(a)u[k]={get value(){return ETE.value>.5&&!(u.uPh&&u.uPh.value>.5)&&f()||a.value}}};sw('mn',()=>SE.tu);sw('dt',()=>SE.gs);for(let i=0;i<3;i++)sw('v'+i,()=>SE.z[i])},
 un:()=>({se:{get value(){return SE.tu}},gs:{get value(){return SE.gs}},WH:{value:new T.Vector2(W,H)},sai:SAI}),
 // matière lue au sol d'un bourg : [minéral (0 herbe, .5 grave, 1 enrobé), distance au mur (m, 4 au plus), vigueur, pelouse]
 sol(x,z){for(const v of SE.zc){const a=(x-v.x)*v.ax|0,b=(z-v.z)*v.az|0;if(x<v.x||z<v.z||a>=v.W||b>=v.H)continue;const i=(b*v.W+a)*4;return[v.q[i]/255,v.q[i+1]/51-1,v.q[i+2]/255,v.p[(b>>3)*v.pw+(a>>3)]]}return null}};

/* ---------- shaders ---------- */
// S : x vigueur (0 paille, 1 vert), y clarté de la photo, z couvert des arbres, w minéral
export const SOLFN=`precision highp sampler2DArray;
float gVil=0.,gPn=0.,gMu=9.,gMn=0.,gTy=0.;vec2 gT=vec2(0.);vec3 gX=vec3(0.),gY=vec3(0.);const mat2 RTE=mat2(.80,.60,-.60,.80);
vec4 tuE(sampler2DArray se,float l,vec2 p,float P,float k){vec4 a=texture(se,vec3(p/P,l)),b=texture(se,vec3(RTE*p/(P*1.37)+.37,l));a.rg=a.rg*2.-1.;b.rg=(b.rg*2.-1.)*RTE;return mix(a,b,k);}
vec3 ton(float t){t=clamp(t,0.,1.);return t<.5?mix(vec3(.192,.178,.090),vec3(.127,.134,.055),t*2.):mix(vec3(.127,.134,.055),vec3(.083,.112,.040),t*2.-1.);}
vec4 semP(vec3 ph){float mx=max(ph.r,max(ph.g,ph.b)),mi=min(ph.r,min(ph.g,ph.b)),l=dot(ph,vec3(.3,.6,.1)),bl=smoothstep(-.02,.16,(ph.b-ph.r)/max(mx,.01)),s=(mx-mi)/max(mx,.01);
 float v=mix(smoothstep(-.03,.13,(ph.g-ph.r)/(ph.g+ph.r+.001)),.62,bl),y=clamp(pow(max(l,.01)/.17,.45),.55,1.6);y=mix(y,max(y,.92),bl*.8);
 return vec4(v,(y-.5)/1.2,0.,smoothstep(.33,.52,l)*(1.-smoothstep(.26,.42,s))*.5);}
vec4 semG(vec4 g){return vec4(g.r,g.g,max(0.,1.-g.b*2.),max(0.,g.b*2.-1.));}
float vigE(vec4 S,float st,float su,vec3 n1,vec3 n2,float fn){float t=S.x*.70+.10+(n1.r-.5)*.8+(n2.g-.5)*.9+(fn-.5)*.55-su*.30-smoothstep(.03,.18,st)*.16;if(sai>.5)t=sai<1.5?t*.30-.04:t*.45+.02;return t;}
float cla(vec4 S){return mix(1.,.5+1.2*S.y,.65);}
// herbe : touffes (tuile de 11 m), brins de près (1,9 m) ; ras : herbe rase
vec3 herbE(vec2 p,float dd,vec4 S,float t,float ras,vec3 n2,float fn,sampler2DArray se,out vec2 g,out float hb){
 vec4 b=tuE(se,1.,p,11.3,smoothstep(.40,.60,n2.b*.5+fn*.5));hb=b.b;float y=cla(S),q=1.-.55*ras;
 vec3 c=ton(t-(b.a-.5)*.62)*y*(1.+(b.b-.5)*1.15*q);g=b.rg*.85*q;c*=mix(1.,.76,smoothstep(10.,90.,dd));float nr=1.-smoothstep(14.,40.,dd);
 if(nr>.01){vec4 a=tuE(se,0.,p,1.9,smoothstep(.42,.58,fn));vec3 d=ton(t-(a.a-.5)*1.05)*y*(.42+1.16*a.b)*(1.+(b.b-.5)*.7*q);d=mix(d,vec3(.085,.066,.045)*(.6+.8*a.b),smoothstep(.34,.16,a.b)*.6);c=mix(c,d,nr*.85);g+=a.rg*.75*nr;}
 return c;}
// grave compactée, cailloux visibles de près
vec3 gravE(vec2 p,float dd,float y,vec3 n2,float fn,sampler2DArray se,sampler2D no,out vec2 g,out float h){
 vec4 a=tuE(se,2.,p,2.6,smoothstep(.42,.58,fn));vec3 m=texture2D(no,p.yx/8.3).rgb;
 float f=smoothstep(.40,.62,m.g*.6+n2.g*.4+(fn-.5)*.3)*.75;a.a=mix(a.a,.42,f*.8);a.rg*=1.-.6*f;a.b=mix(a.b,.5,f*.6); // plages de fines, plages caillouteuses
 vec3 c=mix(vec3(.118,.115,.108),vec3(.180,.169,.149),clamp((m.r-.5)*1.7+(n2.r-.5)*1.5+.40+f*.25,0.,1.));
 c*=mix(.66,1.42,a.a)*(.50+1.*a.b)*mix(1.,.5+1.2*y,.25);h=a.b;g=a.rg*1.1;return c;}
// pierraille calcaire et terre : plaquée sur le plan le plus proche de la pente (à plat, ou huit orientations à deux inclinaisons), choisi par taches pour ne pas montrer de limite
vec3 rocE(vec3 P,vec3 N,float dd,float br,vec3 n2,sampler2DArray se,sampler2D no,out vec3 g,out vec4 r){float th=acos(clamp(N.y,0.,1.));vec3 u=vec3(1.,0.,0.),w=vec3(0.,0.,1.);
 if(th+br*.16>.32){float a=floor(atan(N.z,N.x)/.7854+.5+br*.8)*.7854,e=th+br*.2<.98?.62:1.25;vec3 h=vec3(cos(a),0.,sin(a));u=vec3(-h.z,0.,h.x);w=vec3(h.x*cos(e),-sin(e),h.z*cos(e));}
 vec2 q=vec2(dot(P,u),dot(P,w)),x=vec2(dot(gX,u),dot(gX,w)),y=vec2(dot(gY,u),dot(gY,w));vec4 a=textureGrad(se,vec3(q/4.7,3.),x/4.7,y/4.7),b=textureGrad(se,vec3(RTE*q/6.44+.37,3.),RTE*x/6.44,RTE*y/6.44);a.rg=a.rg*2.-1.;b.rg=(b.rg*2.-1.)*RTE;r=mix(a,b,smoothstep(-.08,.08,br));
 float lo=1.-.85*smoothstep(22.,85.,dd),z=texture2D(no,q/9.).r;r.b=mix(.5,r.b,lo);r.a=mix(.36,r.a,lo);
 vec3 c=mix(vec3(.108,.083,.055),mix(vec3(.112,.099,.078),vec3(.205,.186,.155),clamp((r.a-.3)*1.5+(n2.g-.5)*.5,0.,1.)),smoothstep(.16,.30,r.a))*(.36+1.28*r.b)*(.70+.60*z);g=(r.x*u+r.y*w)*lo;return c;}
// passages de roues dans une cour : bandes jumelles qui suivent une courbe
float ornE(vec2 p,sampler2D no){float f=textureLod(no,p/53.,3.).g;vec2 r=vec2(textureLod(no,(p+vec2(1.,0.))/53.,3.).g,textureLod(no,(p+vec2(0.,1.))/53.,3.).g)-f;float l=max(length(r),.004),q=1e3;for(int i=0;i<4;i++)q=min(q,abs(abs(f-.36-.09*float(i))/l-.74));return 1.-smoothstep(.08,.20,q);}
`;
export const SOLETE='uniform float ete,sai;'+SOLFN+`
// version sans tuiles (piste de cross)
vec3 solEte(vec3 ph,vec2 p,float dd,sampler2D no){vec3 n1=texture2D(no,p/190.).rgb,n2=texture2D(no,p/23.).rgb,g1=texture2D(no,p/.83).rgb,g2=texture2D(no,p.yx/.19).rgb;vec4 S=semP(ph);float t=vigE(S,0.,0.,n1,n2,texture2D(no,p/4.3).g);return ton(t-(g1.g-.5)*.5)*cla(S)*(.45+.6*g1.g+.5*g2.r);}
// fonte de printemps : névés dans les creux froids et en altitude
float neve(vec3 p,vec3 n,sampler2D no){float a=texture2D(no,p.xz/190.).r*.5+texture2D(no,p.xz/23.).g*.33+texture2D(no,p.xz/4.3).r*.17;return smoothstep(.50,.60,a+clamp((p.y-1660.)/900.,-.16,.42)-n.z*.42-(1.-n.y)*.20-.05);}`;
// terrain, l'été
export const SOLBLOC=`if(ete>.5){gX=dFdx(vP);gY=dFdy(vP);vec2 p=vP.xz,g;float vz=0.,hb;for(int i=0;i<4;i++){float r=distance(p,uVi[i].xy)/uVi[i].z;gVil=max(gVil,1.-smoothstep(.85,1.15,r));vz=max(vz,1.-smoothstep(1.6,2.6,r));}
  vec4 S=mix(semP(gPh),semG(da),smoothstep(.35,.80,da.a));S.z=max(0.,1.-da.b*2.);
  for(int i=0;i<3;i++){vec2 q=(p-uV[i].xy)/uV[i].zw,b=min(q,1.-q)*uV[i].zw;float w=smoothstep(2.,30.,min(b.x,b.y));if(w>0.){vec4 z=i==0?texture2D(v0,q):i==1?texture2D(v1,q):texture2D(v2,q);S=mix(S,vec4(z.b,z.a,S.z,z.r),w);gMu=mix(gMu,z.g*5.-1.,step(.5,w));}}
  vec3 w1=texture2D(no,p/1.3).rgb;float t=vigE(S,st,clamp(gN.z*2.2,-.4,1.),n1,n2,fn),mi=S.w*(1.-smoothstep(.035,.085,st)),em=mi+((fn-.5)*.34+(w1.g-.5)*.26+(n2.r-.5)*.10)*smoothstep(0.,.16,mi),ke=smoothstep(.70,.80,mi+(w1.g-.5)*.16+(n2.b-.5)*.06);
  float ras=smoothstep(.03,.22,em);vec3 c=herbE(p,dd,S,t-ras*.35,ras,n2,fn,mn,g,hb);gT=g;c*=mix(.80,1.,smoothstep(8.,27.,dd));// entre les touffes, près de la caméra, le sol est à l'ombre de l'herbe
  // teinte propre à la photo : terres rouges, herbes sèches
  {float l=dot(gPh,vec3(.3,.6,.1));vec3 h=gPh/max(l,.02)/vec3(.99,1.03,.88);c*=mix(vec3(1.),clamp(h,vec3(.80,.85,.6),vec3(1.35,1.15,1.05)),.45*(1.-smoothstep(.35,.80,da.a))*(1.-smoothstep(0.,.10,(gPh.b-gPh.r)/max(l,.02))));}
  // sous-bois : aiguilles, herbe clairsemée
  float ai=smoothstep(.12,.56,S.z*1.05+(fn-.5)*.9+(n2.r-.5)*.8)*smoothstep(.04,.24,S.z);if(ai>.01){vec4 a=tuE(mn,5.,p,1.4,smoothstep(.42,.58,fn));vec3 d=mix(vec3(.072,.050,.031),vec3(.186,.136,.084),clamp(a.b*.80+(a.a-.5)*.55+.06,0.,1.))*(1.+.7*(n2.g-.5)+.6*(w1.r-.5));float he=smoothstep(.40,.72,(hb-.5)*.4+w1.g*.55+fn*.45+(n2.b-.5)*.6);c=mix(c*(1.-.14*ai),d,ai*(1.-.50*he));gT=mix(gT,a.rg*.8,ai*(1.-.4*he));}
  // talus : pierraille et herbe maigre
  float rs=smoothstep(.085,.20,st+(n2.r-.5)*.17+(fn-.5)*.11)*max(vz,smoothstep(.02,.25,da.a));rs=max(rs,smoothstep(.16,.34,S.w)*smoothstep(.035,.11,st));
  if(rs>.01){vec3 g1;vec4 r;vec3 ro=rocE(vP,normalize(gN+normalize(vN2)),dd,(fn-.5)*.9+(w1.r-.5)*.7,n2,mn,no,g1,r);float he=smoothstep(-.10,.10,(hb-.5)*.55+(n2.b-.5)*1.1+(fn-.5)*.8+(w1.g-.5)*.5+.06-(st-.16)*1.1-(r.b-.5)*.35),k=rs*(1.-he*.92);c=mix(c*mix(vec3(1.),vec3(.78,.79,.85),rs),ro,k);gT=mix(gT,g1.xz,k);gTy=g1.y*k;}
  // cours et abords en grave : traces de roues, herbes folles
  float kg=smoothstep(.17,.29,em-(hb-.5)*.12)*step(.005,mi);
  if(kg>.01&&ke<.99){vec2 g1;float h;vec3 go=gravE(p,dd,S.y,n2,fn,mn,no,g1,h);if(dd<90.){float o=ornE(p,no)*(1.-smoothstep(60.,90.,dd));go=mix(go,go*vec3(1.12,1.10,1.05),o*.8);g1*=1.-.45*o;}
   float hf=smoothstep(.60,.68,texture2D(no,p/5.1).b*.45+w1.r*.30+fn*.25+.10*(1.-smoothstep(.25,.42,mi)));c=mix(c,go,kg*(1.-hf*.75));gT=mix(gT,g1,kg);gMn=kg;}
  // vieil enrobé des cours
  if(ke>.01){vec3 g0=texture2D(no,p/6.3).rgb,g1=texture2D(no,p.yx/37.).rgb,g2=texture2D(no,p/.17).rgb,g3=texture2D(no,p.yx/.061).rgb;float pr=1.-smoothstep(5.,30.,dd);vec3 as=mix(vec3(.140,.138,.134),vec3(.196,.191,.182),clamp(g1.g*.8+g0.r*.4-.12,0.,1.))*(1.+pr*((g2.g-.5)*.34+(g3.r-.5)*.30))*(.90+.20*g0.b);as*=1.-.10*smoothstep(.56,.76,g0.g*.6+g1.r*.4);
   as*=vec3(1.04,1.,.95);{vec4 r=tuE(mn,4.,p,7.,smoothstep(.42,.58,fn));as*=(.88+.24*r.a)*(1.-.58*smoothstep(.72,.92,r.b)*(.25+.75*smoothstep(.38,.56,g1.b*.6+g0.r*.4)));}c=mix(c,as,ke);gT*=1.-ke;gMn=max(gMn,ke);}
  // pied des murs : poussière et gravillons
  float pf=(1.-smoothstep(.12,.46,gMu+(w1.g-.5)*.55+(fn-.5)*.3))*step(-.9,gMu)*(1.-ke)*(1.-smoothstep(.10,.25,st));if(pf>.01){vec2 g1;float h;c=mix(c,gravE(p,dd,.42,n2,fn,mn,no,g1,h)*vec3(1.06,1.,.92),pf*.88);gT=mix(gT,g1,pf);}
  gVil*=1.-smoothstep(.05,.13,st);gPn=vz*smoothstep(.022,.060,st);
  // herbe rasante et contre-jour
  {float gv=(1.-gMn)*(1.-rs)*(1.-ai);vec3 V=normalize(cameraPosition-vP);c*=1.+gv*(.12*pow(1.-max(dot(V,gN),0.),3.)+.14*pow(max(dot(-V.xz,normalize(sunD.xz+1e-5)),0.),3.)*(1.-V.y));}
  dalles(c,p,dd,n2);gE=vec2(0.);if(uT.w>0.&&dd<60.){float w=1.-smoothstep(.41,.485,max(abs(vP.x-uT.y),abs(vP.z-uT.z))*uT.x),lo=clamp(log2(dd*.055),0.,5.),ee=.03*exp2(lo);vec3 T_=textureLod(tr,p*uT.x,lo).rgb*w;c=mix(c,vec3(.150,.098,.058)*(.55+.9*texture2D(no,p/.31).g),smoothstep(.004,.022,T_.r+T_.b*.012)*.85);gE=(vec2(textureLod(tr,(p+vec2(ee,0.))*uT.x,lo).r-textureLod(tr,(p-vec2(ee,0.))*uT.x,lo).r,textureLod(tr,(p+vec2(0.,ee))*uT.x,lo).r-textureLod(tr,(p-vec2(0.,ee))*uT.x,lo).r))/(2.*ee)*w;}
  c=mix(c,oc.rgb/max(oc.a,.01),oc.a*.62*smoothstep(260.,1200.,dd));if(mapA>0.)c=mix(c,diffuseColor.rgb,mapA);if(sai>1.5){gNv=neve(vP,gN,no);c=mix(c,vec3(.80,.83,.87)*(.86+.2*n2.r),gNv);}else gNv=0.;c*=1.-.34*mou*(1.-gNv);diffuseColor.rgb=max(c,vec3(.004))*mix(vec3(1.),vColor,.25);gRock=1.;}`;
// pente du grain, puis bosses de l'herbe
export const SOLNOR=`vec2 h2=texture2D(sn,vP.zx/6.1).rg-.5,c=texture2D(sn,vP.xz/97.).rg-.5;float q=1.-.8*gMn;wn.y-=gTy;t=gT+h2.yx*.42*q*(1.-smoothstep(90.,700.,dd))+(texture2D(sn,vP.xz/23.).rg-.5)*.34*q+c*.25*q-gE;`;
// bord de route : d = distance au revêtement (m) ; 20 à 40 cm de gravillons, herbe rase et sèche, puis le terrain
export const SOLVO='uniform float sai;uniform sampler2DArray se;uniform sampler2D gs;uniform vec2 WH;'+SOLFN+`
vec3 accoE(vec2 p,float dd,float d,float ny,vec3 n3,sampler2D no,out vec2 g){vec3 n1=texture2D(no,p/190.).rgb,n2=texture2D(no,p/23.).rgb;float fn=texture2D(no,p/4.3).g,f=texture2D(no,p/.37).r,hb;vec4 S=semG(texture2D(gs,vec2(p.x/WH.x+.5,.5-p.y/WH.y)));
 float e=d+(n3.g-.5)*.55+(fn-.5)*.45+(f-.5)*.18,ras=1.-smoothstep(.35,1.05,e);vec3 c=herbE(p,dd,S,vigE(S,1.-ny,0.,n1,n2,fn)-ras*.45,ras,n2,fn,se,g,hb);
 float pu=max(1.-smoothstep(.14,.40,e-(hb-.5)*.25),smoothstep(.17,.29,S.w+(fn-.5)*.34+(n3.g-.5)*.26));if(pu>.01){vec2 g1;float h;c=mix(c,gravE(p,dd,S.y,n2,fn,se,no,g1,h)*vec3(1.05,1.,.92),pu);g=mix(g,g1,pu);}return c;}
`;

/* ---------- tuiles : brins, touffes, grave, pierraille ---------- */
const alea=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
// brins : rubans courbes ; f(k) → [x, y, angle, longueur, demi-largeur, courbure, hauteur au pied, hauteur en tête, teinte]
const rubans=(N,f)=>{const P=new Float32Array(N*24),A=new Float32Array(N*8),I=new Uint32Array(N*18);let v=0,q=0;for(let k=0;k<N;k++){const[x,y,a,L,w,c,z0,z1,te]=f(k),dx=Math.cos(a),dy=Math.sin(a),b=v,m=((te*97)%1-.5)*.07;for(let s=0;s<4;s++){const u=s/3,X=x+dx*L*u-dy*c*L*u*u,Y=y+dy*L*u+dx*c*L*u*u,e=w*Math.pow(1-u*.88,.7),z=z0+(z1-z0)*Math.sin(u*2.2)/.81,o=v*3;P[o]=X-dy*e;P[o+1]=Y+dx*e;P[o+2]=z+m;P[o+3]=X+dy*e;P[o+4]=Y-dx*e;P[o+5]=z-m;A[v]=A[v+1]=te;v+=2;if(s){const i=b+s*2;I[q++]=i-2;I[q++]=i-1;I[q++]=i;I[q++]=i;I[q++]=i-1;I[q++]=i+1}}}return[P,A,I]};
// pierres : base à 5 à 8 pans, dessus plus petit et penché ; L : [[x, y, rayon, hauteur du dessus, teinte]…]
const pierres=(r,L,sol)=>{const P=[],A=[],I=[];for(const[x,y,R,z,te]of L){const m=R<.004?4:5+(r()*3.4|0),a0=r()*6.283,al=r()*3.1416,ca=Math.cos(al),sa=Math.sin(al),el=.62+.38*r(),s=.52+.26*r(),tx=(r()-.5)*.9*(z-sol)/R,ty=(r()-.5)*.9*(z-sol)/R,ox=(r()-.5)*.3*R,oy=(r()-.5)*.3*R,b=P.length/3;for(let q=0;q<2;q++)for(let k=0;k<m;k++){const a=a0+(k+(q?.12:0))*6.283/m+((k*7+q)%3-1)*.16,d=R*(.80+.28*((k*37%11)/11));let u=Math.cos(a)*d,w=Math.sin(a)*d*el;if(q){u=u*s+ox;w=w*s+oy}const X=u*ca-w*sa,Y=u*sa+w*ca;P.push(x+X,y+Y,q?z+X*tx+Y*ty:sol-.04);A.push(te)}P.push(x+ox*ca-oy*sa,y+ox*sa+oy*ca,z+(z-sol)*.10);A.push(te);for(let k=0;k<m;k++){const j=(k+1)%m;I.push(b+k,b+j,b+m+k,b+m+k,b+j,b+m+j,b+m+k,b+m+j,b+2*m)}}return[new Float32Array(P),new Float32Array(A),new Uint32Array(I)]};
const BR=`float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
float nb(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define HH(o) h1(mod(i+o,n)+5.7)
return mix(mix(HH(vec2(0.)),HH(vec2(1.,0.)),f.x),mix(HH(vec2(0.,1.)),HH(vec2(1.)),f.x),f.y);}
float fb(vec2 p,float n){return nb(p,n)*.5+nb(p,n*2.)*.27+nb(p,n*4.)*.15+nb(p,n*8.)*.08;}`;
async function tuiles(so){const ren=SE.ren,N=SE.mob?512:1024,M=N*2,r=alea(77),cam=new T.Camera(),sc=new T.Scene(),plan=new T.PlaneGeometry(2,2);
 const tu=new T.WebGLArrayRenderTarget(N,N,6,{depthBuffer:false}),x=tu.texture;x.wrapS=x.wrapT=T.RepeatWrapping;x.minFilter=T.LinearMipmapLinearFilter;x.magFilter=T.LinearFilter;x.generateMipmaps=true;x.anisotropy=SE.mob?4:12;
 const rt=new T.WebGLRenderTarget(M,M,{type:T.HalfFloatType,depthBuffer:true,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
 const pi=6.283,tf=[];for(let i=0;i<88;i++)tf.push([r(),r(),.35+.65*r(),r()]);const TF=[];for(let i=0;i<1700;i++){const a=r(),b=r();TF.push([a,b,.35+1.15*r()*r()+.25*Math.sin(a*pi*2+1)*Math.sin(b*pi*3),r()])}
 const semis=(l)=>{const o=[];for(const[n,a,b,f]of l)for(let i=0;i<n;i++){const R=a+(b-a)*Math.pow(r(),1.7);o.push([r(),r(),R,f(R),0])}return o};
 const F=[
  // brins : 1,9 m, hauteur 1 = 6 cm
  {P:1.9,Hs:.06,lod:7,kb:.75,ka:.9,g:()=>rubans(SE.mob?16000:42000,()=>{const T_=r()<.68?tf[r()*88|0]:null;if(T_){const a=r()*pi,q=.032*Math.sqrt(r())*(.6+T_[2]);return[T_[0]+Math.cos(a)*q,T_[1]+Math.sin(a)*q,a+(r()-.5)*1.2,(.040+.080*r())/1.9*(.6+.5*T_[2]),(.0011+.0012*r())/1.9,(r()-.5)*.9,.22+.2*r(),.35+.62*T_[2]*(.5+.5*r()),r()<.24?.72+.28*r():.10+.42*(T_[3]+r())/2]}
   return[r(),r(),r()*pi,(.05+.10*r())/1.9,(.0010+.0012*r())/1.9,(r()-.5)*.8,.05+.10*r(),.12+.22*r(),r()<.6?.66+.34*r():.18+.3*r()]})},
  // touffes : 11,3 m, hauteur 1 = 30 cm
  {P:11.3,Hs:.30,lod:8,kb:.85,ka:.9,g:()=>rubans(SE.mob?26000:70000,()=>{if(r()<.80){const T_=TF[r()*1700|0],a=r()*pi,q=(.02+.11*T_[2])*Math.sqrt(r())/11.3;return[T_[0]+Math.cos(a)*q,T_[1]+Math.sin(a)*q,a+(r()-.5)*1.1,(.10+.20*r())/11.3*(.5+.6*T_[2]),(.004+.0055*r())/11.3,(r()-.5)*.9,.10+.25*T_[2]*r(),.20+.50*T_[2]*(.45+.55*r()),r()<.22?.70+.3*r():.10+.5*(T_[3]*.7+r()*.3)]}
   return[r(),r(),r()*pi,(.18+.28*r())/11.3,(.004+.004*r())/11.3,(r()-.5)*.7,.02+.05*r(),.06+.10*r(),.60+.4*r()]})},
  // grave : 2,6 m, hauteur 1 = 5 cm
  {P:2.6,Hs:.05,lod:6,kb:.95,ka:0,sol:'.30+.12*fb(q,5.)+.03*nb(q,200.)',te:'.10+.34*nb(q,170.)+.22*nb(q,60.)',g:()=>pierres(r,semis([[SE.mob?5000:13000,.0025,.0055,0],[8600,.006,.013,0],[1500,.014,.030,0],[46,.032,.052,0]].map(a=>[a[0],a[1]/2.6,a[2]/2.6,R=>.37+R*2.6*.50/.05])).map(a=>(a[4]=.22+.78*Math.pow(r(),.8),a)),.36)},
  // pierraille : 4,7 m, hauteur 1 = 30 cm
  {P:4.7,Hs:.30,lod:8,kb:.95,ka:0,sol:'.12+.16*fb(q,4.)+.03*nb(q,90.)',te:'.02+.10*nb(q,120.)',g:()=>pierres(r,semis([[SE.mob?3000:7000,.008,.026,0],[1700,.030,.065,0],[340,.07,.15,0],[42,.16,.31,0]].map(a=>[a[0],a[1]/4.7,a[2]/4.7,R=>.22+R*4.7*.52/.30])).map(a=>(a[4]=.32+.68*r(),a)),.20)},
  // vieil enrobé : 7 m, fissures en longs cheminements
  {P:7,Hs:.03,lod:6,kb:.95,ka:0,sol:'.30+.10*fb(q,6.)+.04*nb(q,240.)',te:'.5*nb(q,260.)+.5*nb(q,120.)',g:()=>{const C=[],m=(x,y,a0,n,w,d)=>{let a=a0;for(let i=0;i<n;i++){const L=(.05+.03*r())/7;C.push([x-Math.floor(x),y-Math.floor(y),a,L*1.2,w*(.6+.8*r())/7,0,.86,.86,.5]);x+=Math.cos(a)*L;y+=Math.sin(a)*L;a+=(r()-.5)*1.1+(a0-a)*.22;if(d<2&&r()<.02)m(x,y,a0+(r()<.5?1:-1)*(1.1+.7*r()),n*(.25+.3*r())|0,w*.75,d+1)}};for(let i=0;i<15;i++)m(r(),r(),(i%2)*1.571+(r()-.5)*.7+.4,40+r()*90|0,.0026+.0022*r(),0);return rubans(C.length,k=>C[k])}},
  // aiguilles et brindilles : 1,4 m
  {P:1.4,Hs:.02,lod:7,kb:.8,ka:.8,g:()=>rubans(SE.mob?20000:52000,k=>k<260?[r(),r(),r()*pi,(.05+.17*r())/1.4,(.0011+.0014*r())/1.4,(r()-.5)*.6,.62,.80,r()<.5?.05:.95]:[r(),r(),r()*pi,(.016+.026*r())/1.4,(.0006+.0004*r())/1.4,(r()-.5)*.5,.05+.55*r(),.05+.55*r(),r()])}];
 const o={value:new T.Vector2()},tt={value:null},k={value:new T.Vector4()},V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 for(let i=0;i<F.length;i++){const f=F[i],[P,A,I]=f.g();await so();const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('a',new T.BufferAttribute(A,1));g.setIndex(new T.BufferAttribute(I,1));
  const mf=new T.ShaderMaterial({uniforms:{o},side:T.DoubleSide,vertexShader:'attribute float a;varying float t,z;varying vec2 q;uniform vec2 o;void main(){t=a;z=position.z;q=position.xy+o;gl_Position=vec4(q*2.-1.,.95-1.8*clamp(z,0.,1.),1.);}',fragmentShader:`varying float t,z;varying vec2 q;${BR}void main(){${f.sol?`if(z<${f.sol})discard;`:''}gl_FragColor=vec4(z,t,0.,1.);}`}),me=new T.Mesh(g,mf);me.frustumCulled=false;
  const mb=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:V,fragmentShader:`varying vec2 v;${BR}void main(){vec2 q=v;gl_FragColor=vec4(${f.sol||'.05*fb(q,40.)'},${f.te||'.30+.3*nb(q,90.)'},0.,1.);}`}),bg=new T.Mesh(plan,mb);bg.frustumCulled=false;
  const mr=new T.ShaderMaterial({uniforms:{t:tt,k},depthTest:false,depthWrite:false,vertexShader:V,fragmentShader:`varying vec2 v;uniform sampler2D t;uniform vec4 k;void main(){const float e=${(1.5/M).toFixed(8)};vec4 c=textureLod(t,v,0.),m=textureLod(t,v,k.y);vec2 g=vec2(textureLod(t,v+vec2(e,0.),0.).r-textureLod(t,v-vec2(e,0.),0.).r,textureLod(t,v+vec2(0.,e),0.).r-textureLod(t,v-vec2(0.,e),0.).r)*k.x;float n=textureLod(t,v,4.).r;gl_FragColor=vec4(.5+.5*clamp(g/1.6,-1.,1.),clamp(.5+(c.r-m.r)*k.z+(c.r-n)*k.z*.6,0.,1.),k.w>0.?clamp(.5+(c.g-m.g)*k.w,0.,1.):c.g);}`}),rs=new T.Mesh(plan,mr);rs.frustumCulled=false;
  const t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate,ac=ren.autoClear,pa=ren.patient;ren.shadowMap.autoUpdate=false;ren.patient=false;ren.autoClear=false;try{ren.setRenderTarget(rt);ren.clear();sc.add(bg);ren.render(sc,cam);sc.remove(bg);sc.add(me);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){o.value.set(a,b);ren.render(sc,cam)}sc.remove(me);tt.value=rt.texture;k.value.set(f.Hs*M/(3*f.P),f.lod-(SE.mob?1:0),f.kb,f.ka);ren.setRenderTarget(tu,i);sc.add(rs);ren.render(sc,cam);sc.remove(rs)}finally{ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;ren.patient=pa;ren.autoClear=ac}
  g.dispose();mf.dispose();mb.dispose();mr.dispose();await so()}
 rt.dispose();plan.dispose();SE.tu=x}

/* ---------- cartes de matière ---------- */
const lin=new Float32Array(256);for(let i=0;i<256;i++){const v=i/255;lin[i]=v<=.04045?v/12.92:((v+.055)/1.055)**2.4}
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// chaussées, parkings et chemins, élargis de m mètres
const voies=(g,RF,PI,niv)=>{g.lineCap=g.lineJoin='round';g.globalCompositeOperation='lighten';for(const[m,mp,c]of niv){g.strokeStyle=g.fillStyle=c;for(const C of RF.CH){const p=C.p;if(!p||p.length<2)continue;for(let i=1;i<p.length;){const w=p[i][3];let j=i;g.beginPath();g.moveTo(p[i-1][0],p[i-1][1]);while(j<p.length&&Math.abs(p[j][3]-w)<.6){g.lineTo(p[j][0],p[j][1]);j++}g.lineWidth=2*(w+m);g.stroke();i=j}}
  for(const l of RF.lots||[]){g.beginPath();if(l.r)l.r.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));else if(l.c)g.arc(l.c[0],l.c[1],l.R,0,7);g.closePath();g.lineWidth=2*m;g.fill();g.stroke()}
  for(const{l,w}of PI){g.lineWidth=w+2*mp;g.beginPath();l.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}}};
// trous comblés par les alentours, de proche en proche
const comble=(w,h,K,A)=>{const lv=[[w,h,K,A]];while(w>2&&h>2){const w2=(w+1)>>1,h2=(h+1)>>1,k=new Float32Array(w2*h2),[,,k0,a0]=lv.at(-1),B=A.map(()=>new Float32Array(w2*h2));for(let j=0;j<h;j++)for(let i=0;i<w;i++){const s=j*w+i,q=k0[s];if(!q)continue;const o=(j>>1)*w2+(i>>1);k[o]+=q;for(let c=0;c<B.length;c++)B[c][o]+=a0[c][s]*q}for(let o=0;o<k.length;o++)if(k[o]){for(const b of B)b[o]/=k[o];k[o]=Math.min(1,k[o]/2)}lv.push([w2,h2,k,B]);w=w2;h=h2}
 for(let l=lv.length-2;l>=0;l--){const[w,h,k,a]=lv[l],[w2,h2,,b]=lv[l+1];for(let j=0;j<h;j++){const y=Math.max(0,Math.min(h2-1,(j+.5)/2-.5)),j0=y|0,j1=Math.min(h2-1,j0+1),v=y-j0;for(let i=0;i<w;i++){const s=j*w+i,q=k[s];if(q>=1)continue;const x=Math.max(0,Math.min(w2-1,(i+.5)/2-.5)),i0=x|0,i1=Math.min(w2-1,i0+1),u=x-i0;for(let c=0;c<a.length;c++){const B=b[c],z=(B[j0*w2+i0]*(1-u)+B[j0*w2+i1]*u)*(1-v)+(B[j1*w2+i0]*(1-u)+B[j1*w2+i1]*u)*v;a[c][s]=a[c][s]*q+z*(1-q)}}}}};
// cours grises qui sont en gravier sur les photos de rue de 2026 (les autres sont en vieil enrobé) : [x, z, rayon]
const GRAV=[[-1235,-1624,15],[-1094,-1340,6.5],[-1176,-1357,8]];
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,w,h);return g};
export async function solEteCartes({O,RF,LYR,wood,so,chemins}){const ren=SE.ren,t0=performance.now();if(!SE.tu)await tuiles(so);const t1=performance.now();
 // bourgs : un pixel par mètre, chaussées et abords de maison effacés de la photo puis comblés
 for(let i=0;i<3;i++){const v=(O.solV||[])[i];if(!v)continue;const w=v.W,h=v.H,n=w*h,d=v.d,ax=w/v.w,az=h/v.h,g=toile(w,h);g.setTransform(ax,0,0,az,-v.x*ax,-v.z*az);voies(g,RF,chemins,[[1.5,.8,'#fff']]);const R=g.getImageData(0,0,w,h).data;await so();
  const D=new Float32Array(n).fill(4),pw=(w>>3)+1,pb=new Uint8Array(pw*((h>>3)+1));
  for(const b of O.builds){const q=b.L&&b.L.W||b.r;if(!q||q.length<3)continue;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of q){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}const i0=Math.max(0,Math.floor((x0-4-v.x)*ax)),i1=Math.min(w-1,Math.ceil((x1+4-v.x)*ax)),j0=Math.max(0,Math.floor((z0-4-v.z)*az)),j1=Math.min(h-1,Math.ceil((z1+4-v.z)*az));
   for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const x=v.x+(k+.5)/ax,z=v.z+(j+.5)/az;let m=16,c=false;for(let e=0,f=q.length-1;e<q.length;f=e++){const a=q[e],o=q[f],ex=o[0]-a[0],ez=o[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1))),X=x-a[0]-ex*t,Z=z-a[1]-ez*t,D2=X*X+Z*Z;if(D2<m)m=D2;if((a[1]>z)!==(o[1]>z)&&x<ex*(z-a[1])/ez+a[0])c=!c}m=Math.sqrt(m);if(c){m=-m;pb[(j>>3)*pw+(k>>3)]=1}const s=j*w+k;if(m<D[s])D[s]=m}}
  await so();const Mi=new Float32Array(n),To=new Float32Array(n),Cl=new Float32Array(n),K=new Float32Array(n);
  for(let s=0;s<n;s++){const r=lin[d[s*4]],e=lin[d[s*4+1]],b=lin[d[s*4+2]],mx=Math.max(r,e,b),mn=Math.min(r,e,b),l=r*.3+e*.6+b*.1,bl=ss(-.02,.16,(b-r)/Math.max(mx,.01)),co=d[s*4+3]<196&&!GRAV.some(c=>Math.hypot(v.x+(s%w+.5)/ax-c[0],v.z+((s/w|0)+.5)/az-c[1])<c[2]);let y=Math.max(.55,Math.min(1.6,Math.pow(Math.max(l,.01)/.17,.45)));y+=(Math.max(y,.92)-y)*bl*.8;const m=ss(.33,.52,l)*(1-ss(.26,.42,(mx-mn)/Math.max(mx,.01)));
   Mi[s]=co?1:(d[s*4+3]<196?.5:m*.5);let t=ss(-.03,.13,(e-r)/(e+r+.001));t+=(.62-t)*bl;To[s]=t;Cl[s]=(y-.5)/1.2;K[s]=R[s*4]>128?0:d[s*4+3]<196?1:D[s]<2.6?0:1}
  // l'enrobé et la grave n'ont pas de vigueur propre : elle vient de l'herbe voisine
  await so();const K2=K.map((k,s)=>Mi[s]>.12?0:k);comble(w,h,K,[Mi,Cl]);await so();comble(w,h,K2,[To]);await so();
  let pf=Float32Array.from(pb);const ph=pb.length/pw;for(let t=0;t<3;t++){const o=new Float32Array(pf.length);for(let j=1;j<ph-1;j++)for(let k=1;k<pw-1;k++){const s=j*pw+k;o[s]=pf[s]*.3+(pf[s-1]+pf[s+1]+pf[s-pw]+pf[s+pw])*.12+(pf[s-pw-1]+pf[s-pw+1]+pf[s+pw-1]+pf[s+pw+1])*.055}pf=o}const p=Uint8Array.from(pf,v=>v>.26?1:0);
  const q=new Uint8Array(n*4);for(let j=0;j<h;j++)for(let k=0;k<w;k++){const s=j*w+k;let m=Mi[s];if(j&&k&&j<h-1&&k<w-1)m=m*.4+(Mi[s-1]+Mi[s+1]+Mi[s-w]+Mi[s+w])*.15;const pX=Math.max(0,k/8-.5),pY=Math.max(0,j/8-.5),pi=Math.min(pw-2,pX|0),pj=Math.min(ph-2,pY|0),pu=pX-pi,pv=pY-pj,po=pj*pw+pi,pe=ss(.12,.45,(pf[po]*(1-pu)+pf[po+1]*pu)*(1-pv)+(pf[po+pw]*(1-pu)+pf[po+pw+1]*pu)*pv);q[s*4]=m*255;q[s*4+1]=(D[s]+1<0?0:D[s]+1)*51;q[s*4+2]=Math.min(1,To[s]*(1-.2*pe)+.26*pe)*255;q[s*4+3]=Math.max(0,Math.min(1,Cl[s]))*255}
  const t=new T.DataTexture(q,w,h,T.RGBAFormat,T.UnsignedByteType);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;SE.z[i]=t;SE.zc.push({x:v.x,z:v.z,W:w,H:h,ax,az,q,p,pw});await so()}
 // carte générale : photo sans les routes, couvert des vrais arbres, distance aux routes
 {const w=SE.mob?1024:2048,h=Math.round(w*H/W),g=toile(w,h);g.setTransform(w/W,0,0,h/H,w/2,h/2);voies(g,RF,chemins,[[14,5,'#282828'],[11,4,'#5a5a5a'],[8,3,'#969696'],[5.5,2.2,'#d2d2d2'],[3.5,1.4,'#fff']]);const R=g.getImageData(0,0,w,h).data;await so();
  const C=new Float32Array(w*h),tw=TREES.w,th=TREES.h/2,td=TREES.d,px=W/w;for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const v=td[j*tw+i];if(!v)continue;const s=td[(j+th)*tw+i],X=(i*4+(s>>2)+.5)/9600*W-W/2,Z=(j*4+(s&3)+.5)/8018*H-H/2;if(!wood(X,Z))continue;const rr=Math.min(3.4,Math.max(1.2,(v&63)*.17)),a=3.14*rr*rr/(px*px)*(v>>6?.75:1),x=(X+W/2)/px-.5,z=(Z+H/2)/px-.5,i0=Math.floor(x),j0=Math.floor(z),u=x-i0,f=z-j0;if(i0<0||j0<0||i0>w-2||j0>h-2)continue;const o=j0*w+i0;C[o]+=a*(1-u)*(1-f);C[o+1]+=a*u*(1-f);C[o+w]+=a*(1-u)*f;C[o+w+1]+=a*u*f}
  await so();const q=new Uint8Array(w*h*2);for(let s=0;s<w*h;s++){q[s*2]=R[s*4];q[s*2+1]=Math.min(1,C[s])*255}const mk=new T.DataTexture(q,w,h,T.RGFormat,T.UnsignedByteType);mk.minFilter=mk.magFilter=T.LinearFilter;mk.needsUpdate=true;
  const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',op={depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter},a=new T.WebGLRenderTarget(w,h,op),b=new T.WebGLRenderTarget(w,h,op),cam=new T.Camera(),sc=new T.Scene(),pl=new T.PlaneGeometry(2,2),u={ph:LYR.ph,mk:{value:mk},uV:LYR.uV,z0:{value:SE.z[0]},z1:{value:SE.z[1]},z2:{value:SE.z[2]},WH:{value:new T.Vector2(W,H)},A:{value:a.texture},sai:{value:0}};b.texture.anisotropy=4;
  const passe=(f,rt)=>{const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:V,fragmentShader:'varying vec2 v;uniform float sai;uniform sampler2D ph,mk,z0,z1,z2,A;uniform vec4 uV[3];uniform vec2 WH;'+SOLFN+f}),e=new T.Mesh(pl,m);e.frustumCulled=false;sc.add(e);const t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate,pa=ren.patient;ren.shadowMap.autoUpdate=false;ren.patient=false;try{ren.setRenderTarget(rt);ren.render(sc,cam)}finally{ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;ren.patient=pa;sc.remove(e);m.dispose()}};
  passe(`void main(){vec4 S=semP(textureLod(ph,v,1.).rgb);vec2 p=vec2(v.x-.5,.5-v.y)*WH;for(int i=0;i<3;i++){vec2 q=(p-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 z=i==0?textureLod(z0,q,1.5):i==1?textureLod(z1,q,1.5):textureLod(z2,q,1.5);S=vec4(z.b,z.a,0.,z.r);}}float w=1.-smoothstep(.55,.85,texture2D(mk,vec2(v.x,1.-v.y)).r);gl_FragColor=vec4(S.x,S.y,S.w,1.)*w;}`,a);
  passe(`void main(){vec4 c=vec4(0.);for(int l=0;l<9;l++){vec4 q=textureLod(A,v,float(l));c+=q*(1.-c.a);if(c.a>.98)break;}c/=max(c.a,.01);vec2 m=texture2D(mk,vec2(v.x,1.-v.y)).rg;gl_FragColor=vec4(c.r,c.g,clamp(.5-.5*m.g*(1.-smoothstep(.1,.3,c.b))+.5*c.b,0.,1.),m.r);}`,b);
  a.dispose();mk.dispose();pl.dispose();SE.gs=b.texture}
 console.log('sols d’été',Math.round(t1-t0),Math.round(performance.now()-t1),'ms')}
