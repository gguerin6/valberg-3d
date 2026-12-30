// Sols d'été : herbe, grave, pierraille, sous-bois, pied des murs, accotements.
// Tuiles (vraies formes dessinées à plat par la carte graphique) et cartes de matière calculées au passage à l'été ; elles prennent la place de textures qui ne servent que l'hiver.
import*as T from'three';import{ETE,SAI,sun}from'./gfx.js';import{W,H,TREES}from'./data.js';import{sect}from'./va_s_d.js';
export const SE={ren:null,no:null,mob:false,tu:null,gs:null,z:[null,null,null],zc:[],
 // terrain : seize textures au plus, les emplacements d'hiver (normales de neige, données de neige) servent aux tuiles et aux cartes d'été
 pose(u){const sw=(k,f)=>{const a=u[k];if(a)u[k]={get value(){return ETE.value>.5&&!(u.uPh&&u.uPh.value>.5)&&f()||a.value}}};sw('mn',()=>SE.tu);sw('dt',()=>SE.gs);for(let i=0;i<3;i++)sw('v'+i,()=>SE.z[i])},
 un:()=>({se:{get value(){return SE.tu}},gs:{get value(){return SE.gs}},WH:{value:new T.Vector2(W,H)},sai:SAI}),
 // matière lue au sol d'un bourg : [minéral (0 herbe, .5 grave, 1 enrobé), distance au mur (m, 4 au plus), vigueur, pelouse]
 sol(x,z){for(const v of SE.zc){const a=(x-v.x)*v.ax|0,b=(z-v.z)*v.az|0;if(x<v.x||z<v.z||a>=v.W||b>=v.H)continue;const i=(b*v.W+a)*4;return[v.q[i]/255,v.q[i+1]/51-1,v.q[i+2]/255,v.p[(b>>3)*v.pw+(a>>3)]]}return null}};

/* ---------- shaders ---------- */
// S : x vigueur (0 paille, 1 vert), y clarté de la photo, z couvert des arbres, w minéral
export const SOLFN=`precision highp sampler2DArray;
float gOm=1.,gVil=0.,gPn=0.,gMu=9.,gMn=0.,gTy=0.;vec2 gT=vec2(0.);vec3 gX=vec3(0.),gY=vec3(0.);const mat2 RTE=mat2(.80,.60,-.60,.80);
vec4 tuE(sampler2DArray se,float l,vec2 p,float P,float k){vec4 a=texture(se,vec3(p/P,l)),b=texture(se,vec3(RTE*p/(P*1.37)+.37,l));a.rg=a.rg*2.-1.;b.rg=(b.rg*2.-1.)*RTE;return mix(a,b,k);}
vec4 tuG(sampler2DArray se,float l,vec2 p,float P,float k,vec2 X,vec2 Y){vec4 a=vec4(0.),b=a;float Q=P*1.37;if(k<.99){a=textureGrad(se,vec3(p/P,l),X/P,Y/P);a.rg=a.rg*2.-1.;}if(k>.01){b=textureGrad(se,vec3(RTE*p/Q+.37,l),RTE*X/Q,RTE*Y/Q);b.rg=(b.rg*2.-1.)*RTE;}return mix(a,b,k);}
vec3 noG(sampler2D no,vec2 p,float P,vec2 X,vec2 Y){return textureGrad(no,p/P,X/P,Y/P).rgb;}
// plan le plus proche de la pente : a plat, ou huit orientations a deux inclinaisons, choisi par taches (br)
void plaE(vec3 N,float br,out vec3 u,out vec3 w){float th=acos(clamp(N.y,0.,1.));u=vec3(1.,0.,0.);w=vec3(0.,0.,1.);if(th+br*.16>.32){float a=floor(atan(N.z,N.x)/.7854+.5+br*.8)*.7854,e=th+br*.2<.98?.62:1.25;vec3 h=vec3(cos(a),0.,sin(a));u=vec3(-h.z,0.,h.x);w=vec3(h.x*cos(e),-sin(e),h.z*cos(e));}}
// calcaire clair a l'ouest de Valberg (photos de la route de Guillaumes)
float calE(vec3 P){return 1.-smoothstep(-1850.,-1760.,P.x);}
vec3 ton(float t){t=clamp(t,0.,1.);return t<.5?mix(vec3(.126,.107,.061),vec3(.084,.082,.036),t*2.):mix(vec3(.084,.082,.036),vec3(.046,.069,.017),t*2.-1.);}
vec4 semP(vec3 ph){float mx=max(ph.r,max(ph.g,ph.b)),mi=min(ph.r,min(ph.g,ph.b)),l=dot(ph,vec3(.3,.6,.1)),bl=smoothstep(-.02,.16,(ph.b-ph.r)/max(mx,.01)),s=(mx-mi)/max(mx,.01);
 float v=mix(smoothstep(-.03,.13,(ph.g-ph.r)/(ph.g+ph.r+.001)),.62,bl),y=clamp(pow(max(l,.01)/.17,.45),.55,1.6);y=mix(y,max(y,.92),bl*.8);
 return vec4(v,(y-.5)/1.2,0.,smoothstep(.33,.52,l)*(1.-smoothstep(.26,.42,s))*.5);}
vec4 semG(vec4 g){return vec4(g.r,g.g,max(0.,1.-g.b*2.),max(0.,g.b*2.-1.));}
float vigE(vec4 S,float st,float su,vec3 n1,vec3 n2,float fn){float t=S.x*.74+.20+(n1.r-.5)*.8+(n2.g-.5)*.9+(fn-.5)*.55-su*.22-smoothstep(.03,.18,st)*.10;if(sai>.5)t=sai<1.5?t*.30-.04:t*.45+.02;else t=min(t,.40+(t-.40)*.34);return t;}
float cla(vec4 S){return mix(1.,.5+1.2*S.y,.65);}
// herbe : touffes (tuile de 11 m), brins de près (1,9 m) ; ras : herbe rase
vec3 herbC(vec4 b,vec2 p,vec2 X,vec2 Y,float dd,vec4 S,float t,float ras,float fn,sampler2DArray se,out vec2 g,out float hb){
 hb=b.b;float y=cla(S),q=1.-.55*ras,lo=1.-.62*smoothstep(5.,40.,dd);
 vec3 c=ton(t-(b.a-.5)*.60)*y*(1.+(b.b-.5)*1.0*q*lo);g=b.rg*.56*q*lo;c*=mix(1.,.80,smoothstep(10.,90.,dd));float nr=1.-smoothstep(14.,40.,dd);
 if(nr>.01){vec4 a=tuG(se,0.,p,1.9,smoothstep(.42,.58,fn),X,Y);vec3 d=ton(t-(a.a-.5)*.90)*y*(.50+1.0*a.b)*(1.+(b.b-.5)*.7*q);d=mix(d,vec3(.074,.057,.038)*(.6+.8*a.b),smoothstep(.36,.16,a.b)*.65);c=mix(c,d,nr*.85);g+=a.rg*.58*nr;}
 return c;}
float kE(vec3 n2,float fn,float dd){return smoothstep(.40,.60,n2.b*.5+fn*.5)*(1.-smoothstep(70.,95.,dd));}
vec3 herbE(vec2 p,float dd,vec4 S,float t,float ras,vec3 n2,float fn,sampler2DArray se,out vec2 g,out float hb){vec2 X=dFdx(p),Y=dFdy(p);vec4 b=texture(se,vec3(p/11.3,1.));b.rg=b.rg*2.-1.;float k=kE(n2,fn,dd);if(k>.01){vec4 a=textureGrad(se,vec3(RTE*p/15.481+.37,1.),RTE*X/15.481,RTE*Y/15.481);a.rg=(a.rg*2.-1.)*RTE;b=mix(b,a,k);}return herbC(b,p,X,Y,dd,S,t,ras,fn,se,g,hb);}
// la meme, a appeler dans un si
vec3 herbG(vec2 p,float dd,vec4 S,float t,float ras,vec3 n2,float fn,sampler2DArray se,out vec2 g,out float hb){vec2 X=dFdx(p),Y=dFdy(p);return herbC(tuG(se,1.,p,11.3,kE(n2,fn,dd),X,Y),p,X,Y,dd,S,t,ras,fn,se,g,hb);}
// grave compactée, cailloux visibles de près
vec3 gravE(vec2 p,float dd,float y,vec3 n2,float fn,sampler2DArray se,sampler2D no,out vec2 g,out float h){
 vec2 X=dFdx(p),Y=dFdy(p);vec4 a=tuG(se,2.,p,2.6,smoothstep(.42,.58,fn)*(1.-smoothstep(70.,95.,dd)),X,Y);vec3 m=noG(no,p.yx,8.3,X.yx,Y.yx);
 float f=smoothstep(.40,.62,m.g*.6+n2.g*.4+(fn-.5)*.3)*.75;a.a=mix(a.a,.42,f*.8);a.rg*=1.-.6*f;a.b=mix(a.b,.5,f*.6); // plages de fines, plages caillouteuses
 vec3 c=mix(vec3(.118,.115,.108),vec3(.180,.169,.149),clamp((m.r-.5)*1.7+(n2.r-.5)*1.5+.40+f*.25,0.,1.));
 c*=mix(.66,1.42,a.a)*(.50+1.*a.b)*mix(1.,.5+1.2*y,.25);h=a.b;g=a.rg*1.1;return c;}
// pierraille calcaire et terre : plaquée sur le plan le plus proche de la pente (à plat, ou huit orientations à deux inclinaisons), choisi par taches pour ne pas montrer de limite
vec3 rocE(vec3 P,vec3 N,float dd,float br,vec3 n2,sampler2DArray se,sampler2D no,out vec3 g,out vec4 r){vec3 u,w;plaE(N,br,u,w);float cal=calE(P);
 vec2 q=vec2(dot(P,u),dot(P,w)),x=vec2(dot(gX,u),dot(gX,w)),y=vec2(dot(gY,u),dot(gY,w));r=tuG(se,3.,q,4.7,smoothstep(-.08,.08,br)*(1.-smoothstep(60.,85.,dd)),x,y);
 float lo=1.-.85*smoothstep(22.,85.,dd),z=noG(no,q,9.,x,y).r,fi=smoothstep(.42,.58,z*.45+noG(no,q.yx,2.7,x.yx,y.yx).b*.55);r.b=mix(.5,r.b,lo);r.a=mix(.36,r.a,lo);float pi=smoothstep(.16+.22*fi,.30+.22*fi,r.a);
 vec3 c=mix(mix(vec3(.098,.076,.055),vec3(.128,.108,.082),cal),mix(vec3(.066,.060,.051),vec3(.138,.127,.108),clamp((r.a-.3)*1.5+(n2.g-.5)*.5,0.,1.))*mix(1.,1.35,cal),pi)*(.40+1.10*r.b)*(.72+.56*z);g=(r.x*u+r.y*w)*lo;return c;}
// bancs et blocs : lits à peu près horizontaux (l'altitude porte les lits), brisés en blocs, éclats et terre entre deux ; om : ombre portée du relief, L : vers le soleil
vec3 banE(vec3 P,vec3 N,float dd,float br,vec3 n1,vec3 n2,sampler2DArray se,sampler2D no,vec3 L,out vec3 g,out vec4 r,out float om){
 float a=floor(atan(N.z,N.x)/.7854+.5+(textureLod(no,P.xz/19.,5.).r-.5)*1.2)*.7854,cal=calE(P),pd=mix(.08+mix(.12,.50,cal)*pow(max(cos(a-2.356),0.),mix(6.,2.,cal)),cos(a)*mix(.24,.50,smoothstep(-1060.,-960.,P.x)),smoothstep(-1300.,-1160.,P.x)),ec=cos(a)>.3?.5:1.;vec3 e=vec3(-sin(a),0.,cos(a)),w=vec3(e.x*pd,-1.2,e.z*pd);
 vec2 q=vec2(dot(P,e),dot(P,w)),x=vec2(dot(gX,e),dot(gX,w)),y=vec2(dot(gY,e),dot(gY,w));vec3 m=textureLod(no,q/19.,5.).rgb;q+=(m.gb-.5)*vec2(.90,.50);
 vec2 s=vec2(step(.5,m.r)*-2.+1.,1.),k=s/(ec*(s.x>0.?14.4:17.1)),z=q*k+(s.x>0.?0.:.37);r=textureGrad(se,vec3(z,6.),x*k,y*k);r.rg=(r.rg*2.-1.)*s;
 vec3 U=normalize(vec3(-N.z,1e-5,N.x)),W=normalize(N*N.y-vec3(1e-5,1.,0.));om=1.;
 {float ln=dot(L,N);vec2 l=vec2(dot(L,U),dot(L,W));float ll=length(l)+1e-3,o=0.;if(dd<48.&&ln>.0){l/=ll;ln/=ll;for(int i=0;i<5;i++){float d=(.05+.09*float(i)*(1.+.42*float(i)))*ec,h=textureGrad(se,vec3(z+l*d*k,6.),x*k,y*k).b;o=max(o,((h-r.b)*.80*ec-d*ln)/(.02+.16*d));}om=1.-clamp(o,0.,1.)*.92*(1.-smoothstep(26.,48.,dd));}}
 float lo=1.-.72*smoothstep(60.,220.,dd),oc=smoothstep(.36,.62,n1.b*.55+n2.r*.45),f=noG(no,q.yx,.46,x.yx,y.yx).g;r.b=mix(.5,r.b,lo);r.a=mix(.40,r.a,lo);
 vec3 ro=mix(vec3(.058,.053,.047),vec3(.128,.118,.103),clamp((r.a-.22)*1.30+(m.r-.5)*.35,0.,1.))*mix(1.,1.45,cal)*mix(vec3(1.),vec3(1.10,1.,.84),oc*.75*(1.-.6*cal)),te=mix(mix(vec3(.082,.061,.044),vec3(.124,.095,.070),m.g),vec3(.136,.121,.098)*(.75+.5*m.g),cal*.75);
 vec3 c=mix(te,ro,smoothstep(.10,.20,r.a))*(.08+1.78*pow(r.b,1.35))*(1.+(f-.5)*.50*(1.-smoothstep(8.,30.,dd)));g=(r.x*U+r.y*W)*1.35*lo;return c;}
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
  vec3 w1=texture2D(no,p/1.3).rgb;float t=vigE(S,st,clamp(gN.z*2.2,-.4,1.),n1,n2,fn),mi=S.w*(1.-smoothstep(.028,.060,st)),em=mi+((fn-.5)*.34+(w1.g-.5)*.26+(n2.r-.5)*.10)*smoothstep(0.,.16,mi),ke=smoothstep(.70,.80,mi+(w1.g-.5)*.16+(n2.b-.5)*.06);
  float ras=smoothstep(.03,.22,em);vec3 c=herbE(p,dd,S,t-ras*.35,ras,n2,fn,mn,g,hb);gT=g;c*=mix(.80,1.,smoothstep(8.,27.,dd));// entre les touffes, près de la caméra, le sol est à l'ombre de l'herbe
  // pente raide : herbe et bruits lus dans le plan de la pente (a plat, ils s'etirent en trainees verticales)
  vec2 pX=gX.xz,pY=gY.xz;vec3 wS=w1;float fS=fn;gTy=0.;if(st>.10){vec3 u,w;float ks=smoothstep(.10,.20,st),h2;plaE(normalize(gN+normalize(vN2)),(fn-.5)*.9+(w1.r-.5)*.7,u,w);vec2 q=vec2(dot(vP,u),dot(vP,w)),X=vec2(dot(gX,u),dot(gX,w)),Y=vec2(dot(gY,u),dot(gY,w)),g2;wS=mix(w1,noG(no,q,1.3,X,Y),ks);fS=mix(fn,noG(no,q,4.3,X,Y).g,ks);
   vec4 tb=tuG(mn,1.,q,11.3,kE(n2,fS,dd),X,Y);tb.ba=mix(tb.ba,vec2(.5),.62*smoothstep(.16,.34,S.w));vec3 cs=herbC(tb,q,X,Y,dd,S,t-ras*.35,ras,fS,mn,g2,h2)*mix(.80,1.,smoothstep(8.,27.,dd)),gv=g2.x*u+g2.y*w;c=mix(c,cs,ks);hb=mix(hb,h2,ks);gT=mix(gT,gv.xz,ks);gTy=gv.y*ks;}
  // plantes basses et genevriers : taches sombres sur les pentes, au loin
  c*=mix(vec3(1.),vec3(.60,.74,.62),.75*smoothstep(.52,.61,fS*.58+n2.g*.42)*smoothstep(.035,.10,st)*smoothstep(5.,24.,dd)*(1.-smoothstep(.05,.3,mi)));
  // teinte propre à la photo : terres rouges, herbes sèches
  {float l=dot(gPh,vec3(.3,.6,.1));vec3 h=gPh/max(l,.02)/vec3(.99,1.03,.88);c*=mix(vec3(1.),clamp(h,vec3(.80,.85,.6),vec3(1.35,1.15,1.05)),.45*(1.-smoothstep(.35,.80,da.a))*(1.-smoothstep(0.,.10,(gPh.b-gPh.r)/max(l,.02))));}
  // terre et cailloux entre les herbes, par petites plages : bords de route et pentes sèches surtout
  if(dd<70.){float nu=smoothstep(.55,.70,fn*.42+w1.b*.33+n2.g*.25+.075*smoothstep(.30,.9,da.a)+.30*smoothstep(.03,.18,st)*clamp(1.-t,0.,1.)-.10*S.z)*(1.-smoothstep(45.,70.,dd))*(1.-.65*smoothstep(.35,.75,hb));if(nu>.01){vec2 g1;float h;vec3 go=gravE(p,dd,S.y,n2,fn,mn,no,g1,h)*vec3(.86,.74,.56);c=mix(c,go,nu*.75);gT=mix(gT,g1,nu*.75);}}
  // sous-bois : aiguilles, herbe clairsemée
  float ai=smoothstep(.30,.86,S.z*1.05+(fn-.5)*.9+(n2.r-.5)*.8)*smoothstep(.04,.24,S.z);if(ai>.01){vec4 a=tuG(mn,5.,p,1.4,smoothstep(.42,.58,fn),pX,pY);vec3 d=mix(vec3(.088,.064,.041),vec3(.222,.168,.108),clamp(a.b*.80+(a.a-.5)*.55+.06,0.,1.))*(1.+.7*(n2.g-.5)+.6*(w1.r-.5));float he=smoothstep(.40,.72,(hb-.5)*.4+w1.g*.55+fn*.45+(n2.b-.5)*.6);c=mix(c,d,ai*(1.-.62*he));gT=mix(gT,a.rg*.8,ai*(1.-.5*he));}
  // talus : pierraille et herbe maigre
  float rs=smoothstep(.085,.20,st+(n2.r-.5)*.17+(fn-.5)*.11)*max(vz,smoothstep(.02,.25,da.a));rs=max(rs,smoothstep(.16,.34,S.w)*smoothstep(.035,.11,st));
  if(rs>.01){vec3 g1=vec3(0.),ro=vec3(0.),NN=normalize(gN+normalize(vN2));vec4 r=vec4(.5);float bk=smoothstep(.60,.84,S.w+(n2.g-.5)*.22)*smoothstep(.045,.12,st)*smoothstep(.34,.48,fS*.50+n2.b*.50+(S.w-.80)*.55),om=1.,hq=(hb-.5)*.55+(n2.b-.5)*1.1+(fS-.5)*.8+(wS.g-.5)*.5+.06,he=0.;
   if(bk<.99){ro=rocE(vP,NN,dd,(fn-.5)*.9+(w1.r-.5)*.7,n2,mn,no,g1,r)*.90;he=smoothstep(-.10,.10,hq+.08-.42*smoothstep(.34,.52,S.w)-(min(st,.42)-.16)*mix(.35,.8,smoothstep(.15,.5,S.w))-(r.b-.5)*.35);}
   if(bk>.01){vec3 g2,rb;vec4 r2;rb=banE(vP,NN,dd,(fn-.5)*.9+(w1.r-.5)*.7,n1,n2,mn,no,sunD,g2,r2,om);float h2=smoothstep(-.09,.09,(hq-(min(st,.45)-.16)*.45)*.85-.05-1.1*max(S.w-.86,0.)-.08*calE(vP)-(r2.b-.5)*1.10);ro=mix(ro,rb,bk);g1=mix(g1,g2,bk);he=mix(he,h2,bk);om=mix(1.,om,bk);}
   float k=rs*(1.-he*.92);gOm=mix(1.,om,k);{vec3 cg=mix(c,dot(c,vec3(.3,.6,.1))*vec3(1.10,1.02,.72),.55)*vec3(.60,.60,.60)*(.78+.44*smoothstep(.30,.70,hb));c=mix(mix(c,cg,rs),ro,k);};gT=mix(gT,g1.xz,k);gTy=mix(gTy,g1.y,k);}
  // cours et abords en grave : traces de roues, herbes folles
  float kg=smoothstep(.17,.29,em-(hb-.5)*.12)*step(.005,mi);
  if(kg>.01&&ke<.99){vec2 g1;float h;vec3 go=gravE(p,dd,S.y,n2,fn,mn,no,g1,h);if(dd<90.){float o=ornE(p,no)*(1.-smoothstep(60.,90.,dd));go=mix(go,go*vec3(1.12,1.10,1.05),o*.8);g1*=1.-.45*o;}
   float hf=smoothstep(.60,.68,noG(no,p,5.1,pX,pY).b*.45+w1.r*.30+fn*.25+.10*(1.-smoothstep(.25,.42,mi)));c=mix(c,go,kg*(1.-hf*.75));gT=mix(gT,g1,kg);gMn=kg;}
  // vieil enrobé des cours
  if(ke>.01){vec3 g0=noG(no,p,6.3,pX,pY),g1=noG(no,p.yx,37.,pX.yx,pY.yx),g2=noG(no,p,.17,pX,pY),g3=noG(no,p.yx,.061,pX.yx,pY.yx);float pr=1.-smoothstep(5.,30.,dd);vec3 as=mix(vec3(.140,.138,.134),vec3(.196,.191,.182),clamp(g1.g*.8+g0.r*.4-.12,0.,1.))*(1.+pr*((g2.g-.5)*.34+(g3.r-.5)*.30))*(.90+.20*g0.b);as*=1.-.10*smoothstep(.56,.76,g0.g*.6+g1.r*.4);as*=vec3(.80,.795,.785);
   as*=vec3(1.04,1.,.95);{vec4 r=tuG(mn,4.,p,7.,smoothstep(.42,.58,fn),pX,pY);as*=(.88+.24*r.a)*(1.-.58*smoothstep(.72,.92,r.b)*(.25+.75*smoothstep(.38,.56,g1.b*.6+g0.r*.4)));}c=mix(c,as,ke);gT*=1.-ke;gMn=max(gMn,ke);}
  // pied des murs : poussière et gravillons
  float pf=(1.-smoothstep(.12,.46,gMu+(w1.g-.5)*.55+(fn-.5)*.3))*step(-.9,gMu)*(1.-ke)*(1.-smoothstep(.10,.25,st));if(pf>.01){vec2 g1;float h;c=mix(c,gravE(p,dd,.42,n2,fn,mn,no,g1,h)*vec3(1.06,1.,.92),pf*.88);gT=mix(gT,g1,pf);}
  gVil*=1.-smoothstep(.05,.13,st);gPn=vz*smoothstep(.022,.060,st);
  // herbe rasante et contre-jour
  {float gv=(1.-gMn)*(1.-rs)*(1.-ai);vec3 V=normalize(cameraPosition-vP);c*=1.+gv*(.12*pow(1.-max(dot(V,gN),0.),3.)+.14*pow(max(dot(-V.xz,normalize(sunD.xz+1e-5)),0.),3.)*(1.-V.y));}
  dalles(c,p,dd,n2);gE=vec2(0.);if(uT.w>0.&&dd<60.){float w=1.-smoothstep(.41,.485,max(abs(vP.x-uT.y),abs(vP.z-uT.z))*uT.x),lo=clamp(log2(dd*.055),0.,5.),ee=.03*exp2(lo);vec3 T_=textureLod(tr,p*uT.x,lo).rgb*w;c=mix(c,vec3(.150,.098,.058)*(.55+.9*noG(no,p,.31,pX,pY).g),smoothstep(.004,.022,T_.r+T_.b*.012)*.85);gE=(vec2(textureLod(tr,(p+vec2(ee,0.))*uT.x,lo).r-textureLod(tr,(p-vec2(ee,0.))*uT.x,lo).r,textureLod(tr,(p+vec2(0.,ee))*uT.x,lo).r-textureLod(tr,(p-vec2(0.,ee))*uT.x,lo).r))/(2.*ee)*w;}
  c=mix(c,oc.rgb/max(oc.a,.01),oc.a*.62*smoothstep(260.,1200.,dd));if(mapA>0.)c=mix(c,diffuseColor.rgb,mapA);if(sai>1.5){gNv=neve(vP,gN,no);c=mix(c,vec3(.80,.83,.87)*(.86+.2*n2.r),gNv);}else gNv=0.;c*=1.-.34*mou*(1.-gNv);diffuseColor.rgb=max(c,vec3(.004))*mix(vec3(1.),vColor,.25);gRock=1.;}`;
// pente du grain, puis bosses de l'herbe
export const SOLNOR=`vec2 h2=texture2D(sn,vP.zx/6.1).rg-.5,c=texture2D(sn,vP.xz/97.).rg-.5;float q=1.-.8*gMn;wn.y-=gTy;t=gT+h2.yx*.42*q*(1.-smoothstep(90.,700.,dd))+(texture2D(sn,vP.xz/23.).rg-.5)*.34*q+c*.25*q-gE;`;
// bord de route : d = distance au revêtement (m) ; 0,3 à 1,5 m de gravier et de terre usée, herbes éparses, puis le terrain
export const SOLVO='uniform float sai;uniform sampler2DArray se;uniform sampler2D gs;uniform vec2 WH;'+SOLFN+`
vec3 accoE(vec2 p,float dd,float d,float ny,vec3 n3,sampler2D no,out vec2 g){vec2 X=dFdx(p),Y=dFdy(p);vec3 n1=noG(no,p,190.,X,Y),n2=noG(no,p,23.,X,Y);float fn=noG(no,p,4.3,X,Y).g,f=noG(no,p,.37,X,Y).r,hb;vec4 S=semG(textureGrad(gs,vec2(p.x/WH.x+.5,.5-p.y/WH.y),vec2(X.x,-X.y)/WH,vec2(Y.x,-Y.y)/WH));
 float la=mix(.30,1.55,smoothstep(.32,.66,n2.r*.62+n1.g*.38))*smoothstep(.76,.93,ny),e=d+(n3.g-.5)*.50+(fn-.5)*.42+(f-.5)*.18,ras=1.-smoothstep(la*.8,la+.9,e);vec3 c=herbG(p,dd,S,vigE(S,1.-ny,0.,n1,n2,fn)-ras*.20,ras,n2,fn,se,g,hb);
 float to=smoothstep(.55,.68,noG(no,p,2.3,X,Y).b*.55+n3.r*.45)*smoothstep(.10,.55,d),pu=max((1.-smoothstep(la*.45,la*.45+.55,e-(hb-.5)*.40))*(1.-.85*to),smoothstep(.17,.29,S.w+(fn-.5)*.34+(n3.g-.5)*.26));
 if(pu>.01){vec2 g1;float h;vec3 go=gravE(p,dd,S.y,n2,fn,se,no,g1,h)*mix(vec3(1.05,1.,.92),vec3(.98,.84,.65),smoothstep(.42,.64,n3.b*.4+fn*.6)*smoothstep(.05,.6,d));c=mix(c,go,pu);g=mix(g,g1,pu);}return c;}
`;

/* ---------- tuiles : brins, touffes, grave, pierraille ---------- */
const alea=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
// brins : rubans courbes ; f(k) → [x, y, angle, longueur, demi-largeur, courbure, hauteur au pied, hauteur en tête, teinte]
const rubans=(N,f)=>{const P=new Float32Array(N*24),A=new Float32Array(N*8),I=new Uint32Array(N*18);let v=0,q=0;for(let k=0;k<N;k++){const[x,y,a,L,w,c,z0,z1,te]=f(k),dx=Math.cos(a),dy=Math.sin(a),b=v,m=((te*97)%1-.5)*.07;for(let s=0;s<4;s++){const u=s/3,X=x+dx*L*u-dy*c*L*u*u,Y=y+dy*L*u+dx*c*L*u*u,e=w*Math.pow(1-u*.88,.7),z=z0+(z1-z0)*Math.sin(u*2.2)/.81,o=v*3;P[o]=X-dy*e;P[o+1]=Y+dx*e;P[o+2]=z+m;P[o+3]=X+dy*e;P[o+4]=Y-dx*e;P[o+5]=z-m;A[v]=A[v+1]=te;v+=2;if(s){const i=b+s*2;I[q++]=i-2;I[q++]=i-1;I[q++]=i;I[q++]=i;I[q++]=i-1;I[q++]=i+1}}}return[P,A,I]};
// pierres : base à 5 à 8 pans, dessus plus petit et penché ; L : [[x, y, rayon, hauteur du dessus, teinte]…]
const pierres=(r,L,sol)=>{const P=[],A=[],I=[];for(const[x,y,R,z,te]of L){const m=R<.004?4:5+(r()*3.4|0),a0=r()*6.283,al=r()*3.1416,ca=Math.cos(al),sa=Math.sin(al),el=.62+.38*r(),s=.52+.26*r(),tx=(r()-.5)*.9*(z-sol)/R,ty=(r()-.5)*.9*(z-sol)/R,ox=(r()-.5)*.3*R,oy=(r()-.5)*.3*R,b=P.length/3;for(let q=0;q<2;q++)for(let k=0;k<m;k++){const a=a0+(k+(q?.12:0))*6.283/m+((k*7+q)%3-1)*.16,d=R*(.80+.28*((k*37%11)/11));let u=Math.cos(a)*d,w=Math.sin(a)*d*el;if(q){u=u*s+ox;w=w*s+oy}const X=u*ca-w*sa,Y=u*sa+w*ca;P.push(x+X,y+Y,q?z+X*tx+Y*ty:sol-.04);A.push(te)}P.push(x+ox*ca-oy*sa,y+ox*sa+oy*ca,z+(z-sol)*.10);A.push(te);for(let k=0;k<m;k++){const j=(k+1)%m;I.push(b+k,b+j,b+m+k,b+m+k,b+j,b+m+j,b+m+k,b+m+j,b+2*m)}}return[new Float32Array(P),new Float32Array(A),new Uint32Array(I)]};
// bancs : lits à peu près horizontaux, brisés en blocs anguleux dont le bas avance puis tombe d'un coup, plus ou moins noyés dans la terre ; Pm côté de la tuile (m), Hs hauteur 1 (m) ; teinte + 2 : hauteur comptée depuis la terre
const bancs=(r,Pm,Hs)=>{const P=[],A=[],I=[],pi=6.2832,mi=(u,v,f)=>[u[0]+(v[0]-u[0])*f,u[1]+(v[1]-u[1])*f],ds=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
 const dalle=(q,h,tx,ty,te)=>{let xc=0,yc=0;for(const o of q){xc+=o[0]/q.length;yc+=o[1]/q.length}const p=[],m=q.length;for(let k=0;k<m;k++){const a=q[(k+m-1)%m],o=q[k],b=q[(k+1)%m],l=ds(o,b),e=Math.min(l,ds(o,a));if(r()<.42)p.push(mi(o,a,(.08+.24*r())*Math.min(1,e/ds(o,a))),mi(o,b,(.08+.24*r())*Math.min(1,e/l)));else p.push([o[0]+(r()-.5)*e*.14,o[1]+(r()-.5)*e*.14]);const n=Math.min(6,Math.floor(l/.16));for(let i=1;i<=n;i++){const j=mi(o,b,(i+(r()-.5)*.7)/(n+1)),d=(r()-.5)*Math.min(.055,l*.15)/l;p.push([j[0]-(b[1]-o[1])*d,j[1]+(b[0]-o[0])*d])}}
  // dessus cassé en facettes : un ou deux plans de rupture
  const n=p.length,b=P.length/3,R=Math.sqrt(ds(q[0],q[1])*ds(q[1],q[2])),F=[];for(let i=0;i<2;i++)if(r()<.62){const an=r()*pi;F.push([Math.cos(an),Math.sin(an),(r()-.35)*.42*R,.18+.85*r()])}const z=(x,y)=>{const X=x-xc,Y=y-yc;let v=h+tx*X+ty*Y;for(const[a,c,o,k]of F)v-=k*Math.max(0,X*a+Y*c-o);return v},g=.002+.006*r(),c1=Math.min(.05,R*.10)*(.4+r()),D=te>=2?0:-1;
  for(let k=0;k<3;k++)for(const o of p){const l=ds(o,[xc,yc])||1,f=k<2?Math.max(.4,1-(g+k*c1)/l):.46,x=xc+(o[0]-xc)*f,y=yc+(o[1]-yc)*f,w=z(x,y);P.push(x/Pm,y/Pm,(k>1?w:k?w-r()*Math.min(.012,R*.05):w-.03-c1*(.6+.6*r()))/Hs);A.push(te)}P.push(xc/Pm,yc/Pm,z(xc,yc)/Hs);A.push(te);
  for(let c=0;c<2;c++)for(let k=0;k<n;k++){const j=(k+1)%n,u=b+c*n;I.push(u+k,u+j,u+n+k,u+n+k,u+j,u+n+j)}for(let k=0;k<n;k++)I.push(b+2*n+k,b+2*n+(k+1)%n,b+3*n)};
 const casse=(a,b,c,d,h,tx,ty,t,niv,gros)=>{const w=(ds(a,b)+ds(d,c))/2,e=(ds(a,d)+ds(b,c))/2,v=()=>[(r()-.5)*.13*Math.min(1,.4+w),tx+(r()-.5)*.40,ty+(r()-.5)*.36,t+(r()-.5)*.24];
  if(niv<5&&w>.36&&(w>e*3.2||w>gros||r()<.24)){const f=.24+.52*r(),g=Math.max(.12,Math.min(.88,f+(r()-.5)*.8*Math.min(1,e/w))),m=mi(a,b,f),n=mi(d,c,g),A=v(),B=v();casse(a,m,n,d,h+A[0],A[1],A[2],A[3],niv+1,gros);casse(m,b,c,n,h+B[0],B[1],B[2],B[3],niv+1,gros);return}
  if(niv<5&&e>.40&&e>w*.45&&r()<.40){const f=.25+.5*r(),m=mi(a,d,f),n=mi(b,c,Math.max(.12,Math.min(.88,f+(r()-.5)*.35))),A=v(),B=v();casse(a,b,n,m,h-.02-.06*r(),A[1],A[2],A[3],niv+1,gros);casse(m,n,c,d,h+.01+.04*r(),B[1],B[2],B[3],niv+1,gros);return}
  if(r()<.07)return;dalle([a,b,c,d],h,tx,ty,Math.max(.24,Math.min(1,t)))};
 const E=[];let S=0;while(S<Pm*.95){const e=.24+.52*r();E.push(e);S+=e}const N=E.length;let y=0;
 const on=(x,j)=>.16*Math.sin(pi*x/Pm+j/N*pi)+.075*Math.sin(2*pi*x/Pm+2.1+2*j/N*pi)+.035*Math.sin(5*pi*x/Pm+j/N*pi*4);
 E.forEach((e0,k)=>{const e=e0*Pm/S,y0=y;y+=e;const fin=r(),H=.34+.22*r(),tb=.30+.44*r(),f1=r()*pi,f2=r()*pi,ty=Math.min(.62,.26+.40*r(),.34/e),L=[];let T=0;while(T<Pm*.94){const w=(.55+2.3*Math.pow(r(),1.4))*(.7+.6*fin);L.push(w);T+=w}
  let x=r()*Pm,sl=(r()-.5)*.6*e;const s0=sl;L.forEach((w0,i)=>{const w=w0*Pm/T,s1=i===L.length-1?s0:(r()-.5)*.6*e,X=x+w,pr=.12*Math.sin(pi*x/Pm+f1)+.09*Math.sin(3*pi*x/Pm+f2);casse([x,y0+on(x,k)],[X,y0+on(X,k)],[X+s1,y0+e+on(X,k+1)],[x+sl,y0+e+on(x,k+1)],H+pr+(r()-.5)*.20,(r()-.5)*.30,ty,tb,0,.8+1.3*fin);x=X;sl=s1})});
 // blocs tombés, de travers, puis éclats plats : sur la terre, une part sur les bancs
 for(let i=0;i<170;i++){const x=r()*Pm,y=r()*Pm,R=.07+.24*r()*r()*1.4,a=r()*pi,m=4+(r()*2|0),q=[];for(let k=0;k<m;k++){const b=a+(k+(r()-.5)*.5)*pi/m,d=R*(.75+.5*r());q.push([x+Math.cos(b)*d,y+Math.sin(b)*d*(.55+.45*r())])}dalle(q,R*.45+.01,(r()-.5)*.8,(r()-.5)*.8,2.28+.70*r())}
 const nE=SE.mob?6000:17000;for(let i=0;i<nE;i++){const R=(.012+.075*Math.pow(r(),2.6)),x=r()*Pm,y=r()*Pm,a=r()*pi,el=.35+.5*r(),h=r()<.20?(.22+.45*r()):0,te=(h?0:2)+.30+.70*r(),m=R<.020?4:5,z=h+R*(.18+.35*r()),tx=(r()-.5)*.7,ty=(r()-.5)*.7,ca=Math.cos(a),sa=Math.sin(a),b=P.length/3;for(let k=0;k<m;k++){const c=(k+(r()-.5)*.6)*pi/m,u=Math.cos(c)*R,v=Math.sin(c)*R*el;P.push((x+u*ca-v*sa)/Pm,(y+u*sa+v*ca)/Pm,(z+u*tx+v*ty)/Hs);A.push(te)}for(let k=2;k<m;k++)I.push(b,b+k-1,b+k)}
 return[new Float32Array(P),new Float32Array(A),new Uint32Array(I)]};
const BR=`float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
float nb(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define HH(o) h1(mod(i+o,n)+5.7)
return mix(mix(HH(vec2(0.)),HH(vec2(1.,0.)),f.x),mix(HH(vec2(0.,1.)),HH(vec2(1.)),f.x),f.y);}
float fb(vec2 p,float n){return nb(p,n)*.5+nb(p,n*2.)*.27+nb(p,n*4.)*.15+nb(p,n*8.)*.08;}`;
export async function tuiles(so){const ren=SE.ren,N=SE.mob?512:1024,M=N*2,r=alea(77),cam=new T.Camera(),sc=new T.Scene(),plan=new T.PlaneGeometry(2,2);
 const tu=new T.WebGLArrayRenderTarget(N,N,7,{depthBuffer:false}),x=tu.texture;x.wrapS=x.wrapT=T.RepeatWrapping;x.minFilter=T.LinearMipmapLinearFilter;x.magFilter=T.LinearFilter;x.generateMipmaps=true;x.anisotropy=SE.mob?4:12;
 const rt=new T.WebGLRenderTarget(M,M,{type:T.HalfFloatType,depthBuffer:true,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true});
 const pi=6.283,tf=[];for(let i=0;i<88;i++)tf.push([r(),r(),.35+.65*r(),r()]);const TF=[];for(let i=0;i<1700;i++){const a=r(),b=r();TF.push([a,b,.35+1.15*r()*r()+.25*Math.sin(a*pi*2+1)*Math.sin(b*pi*3),r()])}
 const RZ=[];for(let i=0;i<44;i++)RZ.push([r(),r(),.022+.030*r(),r()]);
 const semis=(l)=>{const o=[];for(const[n,a,b,f]of l)for(let i=0;i<n;i++){const R=a+(b-a)*Math.pow(r(),1.7);o.push([r(),r(),R,f(R),0])}return o};
 const F=[
  // brins : 1,9 m, hauteur 1 = 6 cm
  {P:1.9,Hs:.06,lod:7,kb:.75,ka:.9,g:()=>rubans(SE.mob?16000:46000,k=>{if(k<1100){const o=RZ[k%44],a=(k/44|0)*2.4+o[3]*6;return[o[0],o[1],a+(r()-.5)*.3,o[2]*(.6+.6*r())/1.9,(.0040+.0042*r())/1.9,(r()-.5)*.5,.38,.58+.22*r(),.02+.20*r()]}const T_=r()<.68?tf[r()*88|0]:null;if(T_){const a=r()*pi,q=.032*Math.sqrt(r())*(.6+T_[2]);return[T_[0]+Math.cos(a)*q,T_[1]+Math.sin(a)*q,a+(r()-.5)*1.2,(.032+.062*r())/1.9*(.6+.5*T_[2]),(.0009+.0010*r())/1.9,(r()-.5)*.9,.22+.2*r(),.35+.62*T_[2]*(.5+.5*r()),r()<.24?.72+.28*r():.10+.42*(T_[3]+r())/2]}
   return[r(),r(),r()*pi,(.035+.070*r())/1.9,(.0008+.0010*r())/1.9,(r()-.5)*.8,.05+.10*r(),.12+.22*r(),r()<.6?.66+.34*r():.18+.3*r()]})},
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
  {P:1.4,Hs:.02,lod:7,kb:.8,ka:.8,g:()=>rubans(SE.mob?20000:52000,k=>k<260?[r(),r(),r()*pi,(.05+.17*r())/1.4,(.0011+.0014*r())/1.4,(r()-.5)*.6,.62,.80,r()<.5?.05:.95]:[r(),r(),r()*pi,(.016+.026*r())/1.4,(.0006+.0004*r())/1.4,(r()-.5)*.5,.05+.55*r(),.05+.55*r(),r()])},
  // bancs et blocs : 14,4 m, hauteur 1 = 80 cm
  {P:14.4,Hs:.80,lod:8,kb:.62,ka:0,sol:'.12+.60*fb(q,5.)+.04*nb(q,200.)',te:'.02+.10*nb(q,180.)',rug:'.034*(fb(q,80.)-.5)',g:()=>bancs(r,14.4,.80)}];
 const o={value:new T.Vector2()},tt={value:null},k={value:new T.Vector4()},V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
 for(let i=0;i<F.length;i++){const f=F[i],[P,A,I]=f.g();await so();const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('a',new T.BufferAttribute(A,1));g.setIndex(new T.BufferAttribute(I,1));
  const mf=new T.ShaderMaterial({uniforms:{o},side:T.DoubleSide,vertexShader:'attribute float a;varying float t,z;varying vec2 q;uniform vec2 o;'+(f.rug?BR:'')+'void main(){t=a;z=position.z;q=position.xy+o;'+(f.rug?`if(a>1.5){t=a-2.;z+=${f.sol};}`:'')+'gl_Position=vec4(q*2.-1.,.95-1.8*clamp(z,0.,1.),1.);}',fragmentShader:`varying float t,z;varying vec2 q;${BR}void main(){${f.sol?`if(z<${f.sol})discard;`:''}gl_FragColor=vec4(z${f.rug?'+'+f.rug:''},t,0.,1.);}`}),me=new T.Mesh(g,mf);me.frustumCulled=false;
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
const GRAV=[...sect('grav'),[-1428,-1787,15],[-1404,-1768,8],[-1424,-1818,11],[-1567,-1668,13],[-1325,-1698,16],[-1912,-1098,27],[-1885,-1080,28],[-1890,-1058,26],[-1235,-1624,15],[-1094,-1340,6.5],[-1176,-1357,8]];
// talus rocheux relevés sur les photos de rue de 2026 : [voie, côté (1 à droite, -1 à gauche dans le sens de la voie), début, fin, largeur depuis le goudron (m), force : .27 pierres dans l'herbe, .5 éboulis et terre, 1 bancs et blocs]
// prés et pentes d'herbe que la photo aérienne montre gris (ombre, voitures) : [x, z, rayon, vigueur : .56 sans indication, .95 pelouse]
const HERBE=[...sect('herbe'),[-765.8,-749.5,9.4,.40,1],[-1235,-1517.5,5.8,.7],[-1722,-1457,14,.95],[-1700,-1455,12,.95],[-934,-1535,10],[-945,-1513,9],[-1803.4,-1768.5,1.9,.62,1],[-1804.6,-1770.1,1.9,.62,1],[-1805.8,-1771.7,1.9,.62,1],[-1807.1,-1773.3,1.9,.62,1],[-1808.3,-1774.9,1.9,.62,1],[-1809.5,-1776.5,1.9,.62,1],[-1810.7,-1778.0,1.9,.62,1],[-1811.9,-1779.6,1.9,.62,1],[-1813.2,-1781.2,1.9,.62,1],[-1814.4,-1782.8,1.9,.62,1],[-1815.6,-1784.4,1.9,.62,1],[-927,-877.5,9.5],[-1413.5,-1395.7,6.5,.62],[-1617,-1667,11,.95]];
const TALUS=[...sect('talus'),
 [70,1,212,292,2.2,.70],[70,1,212,292,13,.22],[70,1,300,345,9,.42],[70,1,424,440,4,.5],[70,-1,1640,1705,9,.85],[70,1,1706,1745,10,1],[70,1,1746,1792,11,.5],
 [40,-1,2,24,5,.5],[40,1,176,200,5,.26],[40,1,238,270,6,.28],[40,1,370,398,5,.27],[40,1,420,451,15,1,0],[40,1,452,502,11,.92,0],[40,1,545,585,11,.28],[40,1,592,626,9,.62],[40,1,690,753,10,.40],
 [23,-1,0,24,13,1],[8,-1,2205,2246,11,.38],[8,1,2222,2250,11,.42],[8,1,2251,2286,9,.5],[8,1,2288,2318,6,.45],
 [27,1,40,76,7,.45],[27,1,104,141,9,.88,0],[27,-1,250,268,4,.5],[27,1,640,698,9,.55],[27,1,699,738,9,1],[27,1,739,786,9,.96],[27,1,1086,1110,5,.5],[27,-1,1648,1682,5,.5],[27,-1,2480,2521,7,.45],
 [32,1,204,236,9,.84,0],[32,-1,204,428,10,1,0],[32,-1,438,512,5,.92],[32,-1,512,531,4,.6],[32,-1,622,646,4,.5],[32,-1,658,692,6,1],
 [104,-1,190,228,9,.74],[104,-1,229,276,9,.55],[104,-1,277,318,8,.92],[104,-1,330,368,6,.5],[104,-1,388,410,4,.42],[104,1,532,553,5,.6],[104,-1,596,636,9,.92],[104,-1,637,671,10,.92],
 [24,1,266,327,10,.95,0],[24,1,541,642,10,1,0,3.2],[24,1,660,842,7,.28],[26,1,52,98,6,.28],[103,1,0,16,5,.55]];
// part de roche d'un tronçon, posée dans la carte des matières là où le terrain est raide : éboulis au pied, bancs au-dessus ; la largeur se compte depuis le pied du talus tel qu'il est dans le jeu (la chaussée l'a repoussé)
const suivi=(C,co,s0,s1,hAt)=>{const cl=x=>Math.max(0,Math.min(1,x)),e=.7,at=s=>{let i=1;while(i<C.p.length-1&&C.p[i][4]<s)i++;const a=C.p[i-1],b=C.p[i],t=cl((s-a[4])/((b[4]-a[4])||1)),dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[a[0]+dx*t,a[1]+dz*t,-dz/l*co,dx/l*co,a[3]+(b[3]-a[3])*t]};let F=[];
 for(let s=s0-4;s<=s1+4;s+=2){const[x,z,nx,nz,W]=at(s);let d=.2;for(;d<12;d+=.5){const X=x+nx*(W+d),Z=z+nz*(W+d);if(Math.hypot(hAt(X+e,Z)-hAt(X-e,Z),hAt(X,Z+e)-hAt(X,Z-e))/(2*e)>.36)break}F.push(d<12?d:3)}
 F=F.map((_,i)=>{let a=0,k=0;for(let j=Math.max(0,i-2);j<=Math.min(F.length-1,i+2);j++){a+=F[j];k++}return a/k});return{at,pied:s=>{const u=(s-s0+4)/2,i=Math.max(0,Math.min(F.length-2,u|0));return F[i]+(F[i+1]-F[i])*cl(u-i)}}};
// arbrisseaux et bancs des talus relevés : plantes [x, z, rayon, genre (0 genêt, 1 thym et lavande, 2 herbe sèche en touffe, 3 herbe verte du pied), pente x, pente z] ; bancs : files de blocs le long d'un même lit, blocs [matrice, clarté]
export const PENDAGE=x=>.05+(.24+.22*ss(-1060,-960,x))*ss(-1300,-1160,x); // les lits plongent vers le nord à l'est de Valberg
export function garniture(RF,hAt,libre){const r=alea(4177),p=[],b=[],hz=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)},br=(x,z,e)=>{x/=e;z/=e;const i=Math.floor(x),j=Math.floor(z),u=ss(0,1,x-i),v=ss(0,1,z-j);return(hz(i,j)*(1-u)+hz(i+1,j)*u)*(1-v)+(hz(i,j+1)*(1-u)+hz(i+1,j+1)*u)*v},X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3();
 for(const[ch,co,s0,s1,La,f,,mu=1]of TALUS){const C=RF.CH[ch];if(!C||!C.p)continue;const{at,pied}=suivi(C,co,s0,s1,hAt),A=(s1-s0)*(La+1),pen=(x,z)=>[(hAt(x+.7,z)-hAt(x-.7,z))/1.4,(hAt(x,z+.7)-hAt(x,z-.7))/1.4];
  const lieu=()=>{const s=s0+(s1-s0)*r(),[x0,z0,nx,nz,W]=at(s),t=r(),d=pied(s)-.4+t*(La+1),x=x0+nx*(W+d),z=z0+nz*(W+d),[gx,gz]=pen(x,z),q=Math.hypot(gx,gz);return q>.24&&q<3.4&&libre(x,z)?[x,z,t,gx,gz]:null};
  for(let i=Math.round(A*(f<.35?.50:f<.7?2.5:f<.97?1.45:.95));i--;){const l=lieu();if(!l)continue;const[x,z,t,gx,gz]=l,n=br(x,z,3.3)*.62+br(x+40,z,1.1)*.38;if(n<.50-.20*t)continue;const u=r()-.30*(t-.5),k=t<.14&&r()<.45?3:u<.38?2:u<.66?1:0;p.push([x,z,k===0?.30+.55*Math.pow(r(),1.6):k===1?.20+.28*r():.20+.24*r(),k,gx,gz])}
  // affleurements : un à trois lits superposés, chacun fait de blocs qui se touchent, brisés, plus ou moins avancés
  if(f>=.45)for(let i=Math.round(A*mu*(f<.7?.030:f<.97?.050:.075));i--;){const l=lieu();if(!l||l[2]>.93)continue;const[x,z,,gx0,gz0]=l,q0=Math.hypot(gx0,gz0),ex=-gz0/q0,ez=gx0/q0,y0=hAt(x,z),m=PENDAGE(x)*ez,nb=1+Math.floor(2.7*r()),n=2+Math.floor(5.5*r()),cl=.74+.42*r(),oc=r()*r();let v=0;
   for(let e=0;e<nb;e++){const gr_=f<.5?1:1.28*Math.sqrt(Math.min(mu,1.7)),H=(.10+.28*r()*r()+.05*r())*gr_;let u=-.9*r();for(let k=0;k<n;k++){const L=(.15+.55*Math.pow(r(),1.5))*gr_;u+=L*.5+.01+.07*r()*r();const uu=u;u+=L*.5;if(r()<.16)continue;let a=x+ex*uu,c=z+ez*uu;const y=y0+v+m*uu+(r()-.5)*.04;for(let o=0;o<2;o++){const[gx,gz]=pen(a,c),q=gx*gx+gz*gz;if(q<.05)break;const w=Math.max(-.8,Math.min(.8,(y-hAt(a,c))/q));a+=gx*w;c+=gz*w}
     const[gx,gz]=pen(a,c),q=Math.hypot(gx,gz);if(q<.25||q>3||!libre(a,c)||Math.abs(hAt(a,c)-y)>.25)continue;const D=.32+.30*r(),h=H*(.80+.35*r()),so=(.06+.26*r()*r()+.04*e)*gr_,ya=(r()-.5)*.46,to=(r()-.5)*.13,ba=(r()-.5)*.20;
     X.set(ex*Math.cos(ya)-ez*Math.sin(ya),m+to,ez*Math.cos(ya)+ex*Math.sin(ya)).normalize();Z.set(-gx/q,ba,-gz/q);Y.crossVectors(Z,X).normalize();Z.crossVectors(X,Y);const t=r()*4|0,M=new T.Matrix4().makeBasis(X.clone().multiplyScalar(t&1?-L:L),Y.clone().multiplyScalar(t&1^t>>1?-h:h),Z.clone().multiplyScalar(t&2?-D:D));M.setPosition(a+Z.x*(so-D*.5),y+Z.y*(so-D*.5),c+Z.z*(so-D*.5));b.push([M,cl*(.84+.32*r()),oc])}v+=H*(.9+.25*r())}}}
 return{p,b}}
// bloc de 1 x 1 x 1 : boîte aux arêtes cassées, coins décalés, facettes plates
const bloc=s=>{const r=alea(s),P=[],N=[],K=[],c=[];for(let i=0;i<8;i++){const g=[i&1?1:-1,i&2?1:-1,i&4?1:-1],q=[.05+.13*r()*r()*2,.06+.14*r(),.05+.13*r()*r()*2],j=g.map(()=>(r()-.5)*.12);c.push([0,1,2].map(a=>g.map((v,k)=>v*(.5-(k===a?0:q[k]))*(1+j[k]*.5))))}
 const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),tri=(a,b,d)=>{A.set(...a);B.set(...b);C.set(...d);const n=B.clone().sub(A).cross(C.clone().sub(A));if(n.lengthSq()<1e-9)return;n.normalize();if(n.dot(A.clone().add(B).add(C))<0){n.negate();[b,d]=[d,b]}for(const q of[a,b,d]){P.push(...q);N.push(n.x,n.y,n.z)}},qd=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
 for(let a=0;a<3;a++)for(const s of[0,1]){const u=(a+1)%3,v=(a+2)%3,i=s<<a;qd(c[i][a],c[i|1<<u][a],c[i|1<<u|1<<v][a],c[i|1<<v][a])}
 for(let a=0;a<3;a++){const u=(a+1)%3,v=(a+2)%3;for(const s of[0,1])for(const t of[0,1]){const i=s<<u|t<<v,j=i|1<<a;qd(c[i][u],c[j][u],c[j][v],c[i][v])}}for(let i=0;i<8;i++)tri(...c[i]);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g};
export function bancsTalus(l,G){if(!l.length)return;const g=[11,23,37,51].map(bloc),m=new T.MeshLambertMaterial(),C=new Map(),co=new T.Color();m.onBeforeCompile=s=>{s.uniforms.no={get value(){return SE.no}};s.uniforms.sunD={value:sun};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;vW=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vW;uniform sampler2D no;uniform vec3 sunD;').replace('#include <color_fragment>',`#include <color_fragment>
  {vec3 w=abs(vW);vec2 q=w.y>max(w.x,w.z)?vP.xz:w.x>w.z?vP.zy:vP.xy;vec3 a=texture2D(no,q/3.1).rgb,b=texture2D(no,q.yx/.83).rgb;float c=texture2D(no,q*vec2(1.,2.6)/.61).g,k=1.-smoothstep(.0,.045,abs(b.b*.55+a.b*.45-.5));diffuseColor.rgb*=(.60+.80*a.g)*(.70+.60*b.r)*(.90+.20*c)*(1.-.34*k);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.104,.088,.062)*(.6+.8*c),.38*smoothstep(.50,.66,a.r*.55+b.g*.45)*smoothstep(-.1,.6,vW.y));}`)
  // lumière renvoyée par la route et le talus : sans elle, les faces à l'ombre sont noires
  .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*(vec3(.20,.195,.18)+vec3(.20,.17,.13)*max(-vW.y,0.))*mix(.05,1.,smoothstep(-.17,.22,sunD.y/max(length(sunD),.001)));\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'bancT';
 for(const e of l){const p=e[0].elements,k=Math.floor(p[12]/40)+'_'+Math.floor(p[14]/40);(C.get(k)||C.set(k,[]).get(k)).push(e)}const M=new T.Matrix4();let nc=0;
 // un maillage instancié par case de 40 m ; quatre orientations du même bloc suffisent à le varier
 for(const v of C.values()){const O=new T.Vector3().setFromMatrixPosition(v[0][0]),L=new T.LOD(),D=new T.Matrix4().makeTranslation(-O.x,-O.y,-O.z),I=new T.InstancedMesh(g[nc++%4],m,v.length);let R=0;L.position.copy(O);v.forEach(([X,c,o],i)=>{I.setMatrixAt(i,M.multiplyMatrices(D,X));I.setColorAt(i,co.setRGB((.098+.034*o)*c,(.092+.018*o)*c,(.081-.004*o)*c));const p=M.elements;R=Math.max(R,Math.hypot(p[12],p[13],p[14]))});I.castShadow=I.receiveShadow=true;I.userData.vif=1;I.boundingSphere=new T.Sphere(new T.Vector3(),R+1);L.addLevel(I,0);L.addLevel(new T.Object3D(),190,.04);L.updateMatrix();L.matrixAutoUpdate=false;G.add(L)}}
const pose=(v,w,h,ax,az,Mi,RF,hAt,pl=0)=>{const lisse=(a,b,x)=>ss(a,b,x),pen=(x,z,e=.7)=>Math.hypot(hAt(x+e,z)-hAt(x-e,z),hAt(x,z+e)-hAt(x,z-e))/(2*e),cl=x=>Math.max(0,Math.min(1,x));for(const[ch,co,s0,s1,La0,f]of TALUS){const C=RF.CH[ch],La=La0+pl;if(!C||!C.p)continue;let n=0;
   const{pied}=suivi(C,co,s0,s1,hAt);
   const vu=new Map();for(let i=1;i<C.p.length;i++){const a=C.p[i-1],b=C.p[i];if(b[4]<s0-1||a[4]>s1+1)continue;const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1,W_=Math.max(a[3],b[3]),m=W_+La+13,i0=Math.max(0,Math.floor((Math.min(a[0],b[0])-m-v.x)*ax)),i1=Math.min(w-1,Math.ceil((Math.max(a[0],b[0])+m-v.x)*ax)),j0=Math.max(0,Math.floor((Math.min(a[1],b[1])-m-v.z)*az)),j1=Math.min(h-1,Math.ceil((Math.max(a[1],b[1])+m-v.z)*az));
   for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const x=v.x+(k+.5)/ax,z=v.z+(j+.5)/az,t=((x-a[0])*dx+(z-a[1])*dz)/(L*L);if(t<-.25||t>1.25)continue;const u=cl(t),o=(x-a[0]-dx*u)*(-dz/L)+(z-a[1]-dz*u)*(dx/L),d=o*co-(a[3]+(b[3]-a[3])*u);if(d<.2||d>La+12)continue;const s=a[4]+(b[4]-a[4])*u,c=j*w+k,p=vu.get(c);if(!p||d<p[0])vu.set(c,[d,s,x,z])}}
  for(const[c,[d0,s,x,z]]of vu){const d=d0-pied(s);if(d<-1.2-pl||d>La)continue;const g=lisse(.30,.50,pen(x,z,pl?2:.7))*lisse(s0-2,s0+3,s)*(1-lisse(s1-3,s1+2,s))*(1-lisse(La-2.4,La,d))*(.52*lisse(-1.2-pl,-.2,d)+.48*lisse(.2,1.6,d));if(g*f>Mi[c]){Mi[c]=g*f;n+=g}}
  if(self.__verif)(self.__tal??=[]).push([ch,co,s0,Math.round(n)])}};
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#000';g.fillRect(0,0,w,h);return g};
export async function solEteCartes({O,RF,LYR,wood,so,chemins,hAt}){const ren=SE.ren,t0=performance.now();if(!SE.tu)await tuiles(so);const t1=performance.now();
 // bourgs : un pixel par mètre, chaussées et abords de maison effacés de la photo puis comblés
 for(let i=0;i<3;i++){const v=(O.solV||[])[i];if(!v)continue;const w=v.W,h=v.H,n=w*h,d=v.d,ax=w/v.w,az=h/v.h,g=toile(w,h);g.setTransform(ax,0,0,az,-v.x*ax,-v.z*az);voies(g,RF,chemins,[[1.5,.8,'#fff']]);const R=g.getImageData(0,0,w,h).data;await so();
  const D=new Float32Array(n).fill(4),pw=(w>>3)+1,pb=new Uint8Array(pw*((h>>3)+1));
  for(const b of O.builds){const q=b.L&&b.L.W||b.r;if(!q||q.length<3)continue;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of q){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}const i0=Math.max(0,Math.floor((x0-4-v.x)*ax)),i1=Math.min(w-1,Math.ceil((x1+4-v.x)*ax)),j0=Math.max(0,Math.floor((z0-4-v.z)*az)),j1=Math.min(h-1,Math.ceil((z1+4-v.z)*az));
   for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const x=v.x+(k+.5)/ax,z=v.z+(j+.5)/az;let m=16,c=false;for(let e=0,f=q.length-1;e<q.length;f=e++){const a=q[e],o=q[f],ex=o[0]-a[0],ez=o[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1))),X=x-a[0]-ex*t,Z=z-a[1]-ez*t,D2=X*X+Z*Z;if(D2<m)m=D2;if((a[1]>z)!==(o[1]>z)&&x<ex*(z-a[1])/ez+a[0])c=!c}m=Math.sqrt(m);if(c){m=-m;pb[(j>>3)*pw+(k>>3)]=1}const s=j*w+k;if(m<D[s])D[s]=m}}
  await so();const Mi=new Float32Array(n),To=new Float32Array(n),Cl=new Float32Array(n),K=new Float32Array(n);
  for(let s=0;s<n;s++){const r=lin[d[s*4]],e=lin[d[s*4+1]],b=lin[d[s*4+2]],mx=Math.max(r,e,b),mn=Math.min(r,e,b),l=r*.3+e*.6+b*.1,bl=ss(-.02,.16,(b-r)/Math.max(mx,.01)),co=d[s*4+3]<196&&!GRAV.some(c=>Math.hypot(v.x+(s%w+.5)/ax-c[0],v.z+((s/w|0)+.5)/az-c[1])<c[2]);let y=Math.max(.55,Math.min(1.6,Math.pow(Math.max(l,.01)/.17,.45)));y+=(Math.max(y,.92)-y)*bl*.8;const m=ss(.33,.52,l)*(1-ss(.26,.42,(mx-mn)/Math.max(mx,.01)));
   Mi[s]=co?1:(d[s*4+3]<196?.5:m*.5);let t=ss(-.03,.13,(e-r)/(e+r+.001));t+=(.62-t)*bl;To[s]=t;Cl[s]=(y-.5)/1.2;K[s]=R[s*4]>128?0:d[s*4+3]<196?1:D[s]<2.6?0:1;const hE=HERBE.find(c=>Math.hypot(v.x+(s%w+.5)/ax-c[0],v.z+((s/w|0)+.5)/az-c[1])<c[2]);if(hE){Mi[s]=0;To[s]=hE[3]??.56;Cl[s]=.42;if(K[s]||hE[4])K[s]=1}}
  // l'enrobé et la grave n'ont pas de vigueur propre : elle vient de l'herbe voisine
  await so();const K2=K.map((k,s)=>Mi[s]>.12?0:k),Go=new Uint8Array(n),rg=Math.round(2.9*ax);for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const s=j*w+i;if(!K[s]||Mi[s]<.99||K[s-1]&&K[s+1]&&K[s-w]&&K[s+w])continue;for(let b=-rg;b<=rg;b++)for(let a=-rg;a<=rg;a++){const u=i+a,v_=j+b;if(a*a+b*b<=rg*rg&&u>=0&&v_>=0&&u<w&&v_<h&&!K[v_*w+u])Go[v_*w+u]=1}}comble(w,h,K,[Mi,Cl]);for(let s=0;s<n;s++)if(Go[s])Mi[s]=1;await so();comble(w,h,K2,[To]);if(hAt)pose(v,w,h,ax,az,Mi,RF,hAt);await so();
  let pf=Float32Array.from(pb);const ph=pb.length/pw;for(let t=0;t<3;t++){const o=new Float32Array(pf.length);for(let j=1;j<ph-1;j++)for(let k=1;k<pw-1;k++){const s=j*pw+k;o[s]=pf[s]*.3+(pf[s-1]+pf[s+1]+pf[s-pw]+pf[s+pw])*.12+(pf[s-pw-1]+pf[s-pw+1]+pf[s+pw-1]+pf[s+pw+1])*.055}pf=o}const p=Uint8Array.from(pf,v=>v>.26?1:0);
  const q=new Uint8Array(n*4);for(let j=0;j<h;j++)for(let k=0;k<w;k++){const s=j*w+k;let m=Mi[s];if(j&&k&&j<h-1&&k<w-1)m=m*.4+(Mi[s-1]+Mi[s+1]+Mi[s-w]+Mi[s+w])*.15;const pX=Math.max(0,k/8-.5),pY=Math.max(0,j/8-.5),pi=Math.min(pw-2,pX|0),pj=Math.min(ph-2,pY|0),pu=pX-pi,pv=pY-pj,po=pj*pw+pi,pe=ss(.12,.45,(pf[po]*(1-pu)+pf[po+1]*pu)*(1-pv)+(pf[po+pw]*(1-pu)+pf[po+pw+1]*pu)*pv);q[s*4]=m*255;q[s*4+1]=(D[s]+1<0?0:D[s]+1)*51;q[s*4+2]=Math.min(1,To[s]*(1-.2*pe)+.40*pe)*255;q[s*4+3]=Math.max(0,Math.min(1,Cl[s]))*255}
  const t=new T.DataTexture(q,w,h,T.RGBAFormat,T.UnsignedByteType);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;SE.z[i]=t;SE.zc.push({x:v.x,z:v.z,W:w,H:h,ax,az,q,p,pw});await so()}
 // carte générale : photo sans les routes, couvert des vrais arbres, distance aux routes
 {const w=SE.mob?1024:2048,h=Math.round(w*H/W),g=toile(w,h);g.setTransform(w/W,0,0,h/H,w/2,h/2);voies(g,RF,chemins,[[14,5,'#282828'],[11,4,'#5a5a5a'],[8,3,'#969696'],[5.5,2.2,'#d2d2d2'],[3.5,1.4,'#fff']]);const R=g.getImageData(0,0,w,h).data;await so();
  const C=new Float32Array(w*h),tw=TREES.w,th=TREES.h/2,td=TREES.d,px=W/w;for(let j=0;j<th;j++)for(let i=0;i<tw;i++){const v=td[j*tw+i];if(!v)continue;const s=td[(j+th)*tw+i],X=(i*4+(s>>2)+.5)/9600*W-W/2,Z=(j*4+(s&3)+.5)/8018*H-H/2;if(!wood(X,Z))continue;const rr=Math.min(3.4,Math.max(1.2,(v&63)*.17)),a=3.14*rr*rr/(px*px)*(v>>6?.75:1),x=(X+W/2)/px-.5,z=(Z+H/2)/px-.5,i0=Math.floor(x),j0=Math.floor(z),u=x-i0,f=z-j0;if(i0<0||j0<0||i0>w-2||j0>h-2)continue;const o=j0*w+i0;C[o]+=a*(1-u)*(1-f);C[o+1]+=a*u*(1-f);C[o+w]+=a*(1-u)*f;C[o+w+1]+=a*u*f}
  await so();const Ta=new Float32Array(w*h);if(hAt)pose({x:-W/2,z:-H/2},w,h,w/W,h/H,Ta,RF,hAt,2.5);SE.tal=(x,z)=>{const i=Math.floor((x/W+.5)*w),j=Math.floor((z/H+.5)*h);return i<0||j<0||i>=w||j>=h?0:Ta[j*w+i]};const q=new Uint8Array(w*h*4);for(let s=0;s<w*h;s++){q[s*4]=R[s*4];q[s*4+1]=Math.min(1,C[s])*255;q[s*4+2]=Math.min(1,Ta[s])*255}const mk=new T.DataTexture(q,w,h,T.RGBAFormat,T.UnsignedByteType);mk.minFilter=mk.magFilter=T.LinearFilter;mk.needsUpdate=true;
  const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',op={depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter},a=new T.WebGLRenderTarget(w,h,op),b=new T.WebGLRenderTarget(w,h,op),cam=new T.Camera(),sc=new T.Scene(),pl=new T.PlaneGeometry(2,2),u={ph:LYR.ph,mk:{value:mk},uV:LYR.uV,z0:{value:SE.z[0]},z1:{value:SE.z[1]},z2:{value:SE.z[2]},WH:{value:new T.Vector2(W,H)},A:{value:a.texture},sai:{value:0}};b.texture.anisotropy=4;
  const passe=(f,rt)=>{const m=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:V,fragmentShader:'varying vec2 v;uniform float sai;uniform sampler2D ph,mk,z0,z1,z2,A;uniform vec4 uV[3];uniform vec2 WH;'+SOLFN+f}),e=new T.Mesh(pl,m);e.frustumCulled=false;sc.add(e);const t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate,pa=ren.patient;ren.shadowMap.autoUpdate=false;ren.patient=false;try{ren.setRenderTarget(rt);ren.render(sc,cam)}finally{ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;ren.patient=pa;sc.remove(e);m.dispose()}};
  passe(`void main(){vec4 S=semP(textureLod(ph,v,1.).rgb);vec2 p=vec2(v.x-.5,.5-v.y)*WH;for(int i=0;i<3;i++){vec2 q=(p-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 z=i==0?textureLod(z0,q,1.5):i==1?textureLod(z1,q,1.5):textureLod(z2,q,1.5);S=vec4(z.b,z.a,0.,z.r);}}vec4 k=texture2D(mk,vec2(v.x,1.-v.y));float w=max(1.-smoothstep(.55,.85,k.r),step(.12,k.b));gl_FragColor=vec4(S.x,S.y,max(S.w,k.b),1.)*w;}`,a);
  passe(`void main(){vec4 c=vec4(0.);for(int l=0;l<9;l++){vec4 q=textureLod(A,v,float(l));c+=q*(1.-c.a);if(c.a>.98)break;}c/=max(c.a,.01);vec3 m=texture2D(mk,vec2(v.x,1.-v.y)).rgb;m.r=max(m.r,.85*smoothstep(.05,.3,m.b));m.g*=1.-smoothstep(.1,.4,m.b);gl_FragColor=vec4(c.r,c.g,clamp(.5-.5*m.g*(1.-smoothstep(.1,.3,c.b))+.5*c.b,0.,1.),m.r);}`,b);
  a.dispose();mk.dispose();pl.dispose();SE.gs=b.texture}
 console.log('sols d’été',Math.round(t1-t0),Math.round(performance.now()-t1),'ms')}
