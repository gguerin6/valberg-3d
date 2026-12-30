import*as T from'three';import{sun,ETE,JR,MOU,SAI,SOLETE}from'./gfx.js';import{IMG}from'./data.js';import{SE,SOLFN}from'./solete.js';
// Matières de sol : enrobé et terre caillouteuse, fabriquées au démarrage par la carte graphique (normale xy, hauteur, teinte du grain)
let TX=null;
export function solsTex(ren,mobile){SE.ren=ren;SE.mob=mobile;if(TX)return TX;const N=mobile?512:1024,cam=new T.Camera(),s=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;s.add(q);
 const rt=(t,m)=>new T.WebGLRenderTarget(N,N,{type:t,depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:m?T.LinearMipmapLinearFilter:T.NearestFilter,magFilter:m?T.LinearFilter:T.NearestFilter,generateMipmaps:!!m,anisotropy:m?(mobile?4:12):1});
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',B=`varying vec2 v;float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
 vec3 vo(vec2 p,float n,float g){p*=n;vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),c=mod(i+o,n)+g;vec2 r=o+.12+.76*vec2(h1(c),h1(c+71.7))-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h1(c+19.3);}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),id,sqrt(a));}
 float nb(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(o) h1(mod(i+o,n)+5.7)
 return mix(mix(H(vec2(0.)),H(vec2(1.,0.)),f.x),mix(H(vec2(0.,1.)),H(vec2(1.)),f.x),f.y);}
 float fb(vec2 p,float n){return nb(p,n)*.5+nb(p,n*2.)*.27+nb(p,n*4.)*.15+nb(p,n*8.)*.08;}
 // cailloux : dôme aplati, seulement pour une part des cellules
 void pi(inout vec2 r,vec2 p,float n,float part,float ht,float g){vec3 c=vo(p,n,g);if(c.y<part){float k=smoothstep(.06,.42,c.x),h=r.x+ht*k*(.55+.45*fract(c.y*37.));if(k>.02&&h>r.x+ht*.12){r.x=h;r.y=mix(r.y,.08+.92*fract(c.y*91.7),smoothstep(.02,.20,c.x));}}}`;
 // arête la plus proche d'un pavage irrégulier (en cases) et tirage propre à cette arête
 const AR=`vec2 ar(vec2 p,float n,float g){p*=n;vec2 i=floor(p),f=fract(p),mg=vec2(0.),mr=vec2(0.);float m=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),c=mod(i+o,n)+g,r=o+.10+.80*vec2(h1(c),h1(c+71.7))-f;float d=dot(r,r);if(d<m){m=d;mr=r;mg=o;}}
  float b=9.,id=0.,A=h1(mod(i+mg,n)+g+13.);for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 o=mg+vec2(x,y),c=mod(i+o,n)+g,r=o+.10+.80*vec2(h1(c),h1(c+71.7))-f;if(dot(mr-r,mr-r)>1e-5){float d=dot(.5*(mr+r),normalize(r-mr));if(d<b){b=d;float B=h1(c+13.);id=fract((A+B)*5.7+A*B*3.1);}}}return vec2(b,id);}`;
 const F=[`float te(float z){z=fract(z);return .31+.38*z+.31*smoothstep(.84,1.,z)-.11*smoothstep(.14,0.,z);}
 void main(){float h=.29+.12*nb(v,${mobile?'190.':'410.'}),t=.34+.24*nb(v,${mobile?'150.':'300.'});
  {vec3 c=vo(v,${mobile?'170.':'352.'},87.);float k=smoothstep(.05,.30,c.x)*step(c.y,.84);h=mix(h,.40+.13*fract(c.y*37.3),k);t=mix(t,te(c.y*71.3),k);}
  {vec3 c=vo(v,${mobile?'110.':'216.'},41.);float k=smoothstep(.05,.22,c.x)*step(c.y,.56);h=mix(h,.47+.15*fract(c.y*23.9),k);t=mix(t,te(c.y*53.7),k);}
  {vec3 c=vo(v,${mobile?'76.':'148.'},3.);float k=smoothstep(.04,.18,c.x)*step(c.y,.25);h=mix(h,.54+.16*fract(c.y*61.1),k);t=mix(t,te(c.y*97.1),k);}
  h-=.05*smoothstep(.55,.72,fb(v,24.));gl_FragColor=vec4(h,t,0.,1.);}`,
  `void main(){vec2 r=vec2(.62+.05*fb(v,20.),0.);for(int k=0;k<4;k++){float c=float(k),d=k==3?-1.:1.;vec2 q=k==1?v.yx:v;for(int m=-1;m<2;m++){float n=10.,i=floor(q.y*n)+float(m),y=(i+.5)/n,w=6.28318*y,x=.17+.24*c+.05*sin(w+c*1.9)+.028*sin(2.*w+c*4.1),dx=.05*6.28318*cos(w+c*1.9)+.028*12.566*cos(2.*w+c*4.1);float sg=mod(i,2.)<.5?1.:-1.;vec2 t=normalize(vec2(dx,1.)),l=vec2(t.y,-t.x),o=q-vec2(x,y+(h1(vec2(mod(i,n),c))-.5)*.012);o.x-=floor(o.x+.5);o-=l*sg*.018;vec2 u=vec2(dot(o,l),dot(o,t)*d)*6.;float e=min(length(u/vec2(.052,.092)-vec2(0.,.52)),length(u/vec2(.040,.062)+vec2(0.,1.02))),a=smoothstep(1.25,.80,e),b=exp(-pow((e-1.55)/.32,2.));float g=.5+.5*sin(u.y*6.28318/.022);r.x=mix(r.x,.20+.06*g,a);r.x+=b*.10*(1.-a);r.y=max(r.y,a);}}gl_FragColor=vec4(r,0.,1.);}`,
  `void main(){float so=fb(v,6.);vec2 r=vec2(.22+.26*so+.05*nb(v,150.),.5*nb(v,64.)+.5*nb(v,220.));float dn=smoothstep(.36,.58,fb(v+.31,4.));pi(r,v,${mobile?'70.':'120.'},.30+.45*dn,.07,9.);pi(r,v,52.,.16+.40*dn,.13,23.);pi(r,v,21.,.06+.16*dn,.22,57.);gl_FragColor=vec4(r,so,1.);}`,
  // fissures, 9 m de côté : distance à la ligne la plus proche (sur 16 cm) et son numéro (lignes dessinées ensuite, voir fentes), puis faïençage
  AR+`void main(){vec2 w2=v+(vec2(fb(v+.21,31.),fb(v+.63,31.))-.5)*.022,b=ar(w2,34.,57.);gl_FragColor=vec4(1.,1.,clamp(b.x*1.6544,0.,1.),b.y);}`];
 // lignes de fissures : longues (dans le sens de la voie), en travers, obliques ; elles errent, se cassent, se ramifient et meurent en pointe
 const fentes=()=>{let e=4177;const r=()=>(e=(e*16807)%2147483647)/2147483647,P=[],A=[],I=[],K=.16/9,ligne=(x,y,a0,n,id,niv)=>{const p=[],f1=r()*6,f2=r()*6,m=(.030+.030*r())/9;let a=a0;for(let i=0;i<=n;i++){const u=i/n,po=Math.max(0,1-Math.min(u,niv?1:1-u,1)*5)*(niv?0:1)+Math.max(0,(u-.62)/.38)*(niv?1:0);p.push([x,y,Math.min(1,po)*.11+(r()<.05?.03:0)]);a=a0+.34*Math.sin(i*.13+f1)+.22*Math.sin(i*.047+f2)+(r()-.5)*1.15;x+=Math.cos(a)*m;y+=Math.sin(a)*m;if(niv<2&&i>4&&i<n-6&&r()<(niv?.020:.038))ligne(x,y,a0+(r()<.5?-1:1)*(.45+.85*r()),Math.round((niv?5:9)+(niv?14:34)*r()*r()),Math.min(.99,id+.03+.30*r()),niv+1)}
   const b=P.length/3;p.forEach((c,i)=>{const q=p[Math.max(0,i-1)],o=p[Math.min(n,i+1)],L=Math.hypot(o[0]-q[0],o[1]-q[1])||1,X=-(o[1]-q[1])/L*K,Y=(o[0]-q[0])/L*K;P.push(c[0]+X,c[1]+Y,1,c[0],c[1],c[2],c[0]-X,c[1]-Y,1);A.push(id,id,id);if(i){const k=b+i*3;I.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2)}})};
  const N=17;for(let i=0;i<N;i++){const g=i%5,a=g<3?(r()-.5)*.26+(r()<.5?3.1416:0):g===3?1.5708+(r()-.5)*.5:(r()<.5?.75:-.75)+(r()-.5)*.4;ligne(r(),r(),a,Math.round(g<3?90+150*r():g===3?45+60*r():40+70*r()),((i*.618+.03)%1)*.92,0)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('a',new T.Float32BufferAttribute(A,1));g.setIndex(I);return g};
 const o=F.map((f,i)=>{const a=i<3&&rt(T.HalfFloatType),b=rt(T.UnsignedByteType,1);if(i>2)b.depthBuffer=true;const t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;q.material=new T.ShaderMaterial({vertexShader:V,fragmentShader:B+f,depthTest:false,depthWrite:false});ren.setRenderTarget(a||b);ren.render(s,cam);q.material.dispose();if(!a){const g=fentes(),d={value:new T.Vector2()},m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{d},side:T.DoubleSide,vertexShader:'attribute float a;varying float z,t;varying vec2 v;uniform vec2 d;void main(){z=position.z;t=a;v=position.xy+d;gl_Position=vec4(v*2.-1.,z*1.8-.9,1.);}',fragmentShader:'varying float z,t;'+B+AR+`void main(){vec2 q=fract(v),w2=q+(vec2(fb(q+.21,31.),fb(q+.63,31.))-.5)*.022,b=ar(w2,34.,57.);gl_FragColor=vec4(z,t,clamp(b.x*1.6544,0.,1.),b.y);}`})),s2=new T.Scene(),ac=ren.autoClear;m.frustumCulled=false;s2.add(m);ren.autoClear=false;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){d.value.set(i,j);ren.render(s2,cam)}ren.autoClear=ac;g.dispose();m.material.dispose();ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;return b.texture}
  q.material=new T.ShaderMaterial({uniforms:{t:{value:a.texture}},vertexShader:V,fragmentShader:`varying vec2 v;uniform sampler2D t;void main(){float e=${(1/N).toFixed(8)};vec4 c=texture2D(t,v);vec2 g=vec2(texture2D(t,v+vec2(e,0.)).r-texture2D(t,v-vec2(e,0.)).r,texture2D(t,v+vec2(0.,e)).r-texture2D(t,v-vec2(0.,e)).r)*${([1.7,1.5,2.6][i]*N/512).toFixed(2)};gl_FragColor=vec4(clamp(.5+.5*g,0.,1.),c.r,c.g);}`,depthTest:false,depthWrite:false});ren.setRenderTarget(b);ren.render(s,cam);ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;q.material.dispose();a.dispose();return b.texture});
 q.geometry.dispose();return TX={gou:o[0],pas:o[1],ter:o[2],fis:o[3]}}
// bourgs : centre et rayon, pour les empreintes déjà là
export const VIL={value:[0,1,2,3].map(()=>new T.Vector3(1e6,1e6,1))};

// lat : écart à l'axe (m), s : distance le long de la voie (m), hr : demi-largeur revêtue, dd : distance à l'œil ; g reçoit la pente du grain
export const SOL=`uniform sampler2D tG,tT,tF,tK;
float ha2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
vec4 grT(vec2 p,sampler2D no){vec4 a=texture2D(tT,p/2.3),b=texture2D(tT,mat2(.8,.6,-.6,.8)*p/3.1+.37);b.rg=mat2(.8,-.6,.6,.8)*(b.rg-.5)+.5;return mix(a,b,smoothstep(.42,.58,texture2D(no,p/9.7).g));}
vec3 terreC(vec2 p,float lat,float ty,float dd,sampler2D no,out vec2 g,out float orn,out float hh){vec4 a=grT(p,no);vec3 k0=texture2D(no,p/37.).rgb,k1=texture2D(no,p/6.1).rgb;float r=abs(lat)-.70;orn=exp(-r*r/.075)*(1.-.35*smoothstep(.45,.70,k1.b));
 float pier=smoothstep(.40,.56,a.b-.10*orn+(k1.g-.5)*.16);vec3 te=mix(vec3(.205,.152,.100),vec3(.300,.240,.172),clamp(k0.r*.7+k1.g*.5-.1,0.,1.))*(.78+.44*a.a),pc=mix(vec3(.215,.200,.176),vec3(.430,.405,.360),a.a);
 vec3 c=mix(te,pc,pier*(ty>.5?.62:.85));c=mix(c,mix(vec3(.275,.232,.178),vec3(.345,.305,.245),k1.r)*(.86+.28*a.a),orn*.55);c*=mix(.70,1.,smoothstep(.16,.42,a.b));c*=.90+.20*k0.g;hh=a.b;g=(a.rg-.5)*2.*(1.-.45*orn);return c;}
// ag : âge (-1 neuf, 0 moyen, 1 vieux), pi : numéro de la reprise la plus proche (rustines.js), m0 : bruit doux de 63 m, n1 n2 n3 : 17, 4,7 et 1,13 m
vec3 goudC(vec2 p,float lat,float s,float hr,float ok,float lot,float dd,float ag,float pi,vec3 m0,vec3 n1,vec3 n2,vec3 n3,out vec2 g,out float lis,out float hh){
 vec4 a=texture2D(tG,p/1.5);vec2 b=texture2D(tG,mat2(.8,.6,-.6,.8)*p/4.3+.37).ba;float al=abs(lat),ne=1.-smoothstep(-.55,-.45,ag+(n3.g-.5)*.12),vi=clamp(ag,0.,1.),px=max(dd*.0011,.0012),fp=fwidth(pi);hh=a.b;lis=0.;g=(a.rg-.5)*2.;
 // gris clair délavé, grandes plages, salissures ; bandes de roulement à peine lissées
 vec3 c=mix(mix(vec3(.177,.169,.158),vec3(.199,.190,.176),vi),vec3(.079,.077,.079),ne);c*=1.+((n1.r-.5)*.24+(m0.g-.5)*.20+(n2.g-.5)*.13)*mix(1.,.4,ne);
 c*=1.-(.06+.04*lot)*(1.-ne)*smoothstep(.52,.86,n2.r*.60+n1.g*.40);
 float two=smoothstep(2.,2.4,hr),q=al-two*hr*.5,x=abs(q)-.76,tr=exp(-x*x/.09)*ok*smoothstep(.15,.65,n2.r*.5+n1.g*.5);c*=1.+.060*tr-.075*two*ok*exp(-q*q/.07)*(1.-ne);
 // gravillons : teinte de chacun, creux un peu sombres
 float gr=mix(1.,.55,ne);c*=1.+(a.a-.5)*1.10*gr+(b.y-.5)*.15;c*=mix(vec3(1.),mix(vec3(.95,1.,1.07),vec3(1.04,1.,.945),a.a),.8*gr);c*=mix(1.,smoothstep(.14,.42,a.b),.34*gr);g*=.42*(1.-.3*tr);
 float fa=1.-smoothstep(60.,110.,dd);
 if(fa>0.&&ne<.99){vec4 f=texture2D(tF,(ok>.5&&lot<.5?mat2(.9925,.1219,-.1219,.9925)*vec2(s,lat)+(n1.rg-.5)*.5:mat2(.92,.39,-.39,.92)*p+(m0.rg-.5)*3.)/9.);
  // fissures de 2 à 8 mm : nombreuses par plages, rares ailleurs ; gris foncé, à peine plus sombres que le bitume ; sur les vieux enrobés, une part est comblée de poussière claire
  float zo=smoothstep(.60,.72,m0.r*.8+n1.b*.2),th=(.05+.13*vi+zo*(.18+.52*vi)+lot*.07*vi)*(1.-ne),pr=smoothstep(0.,.04,th-f.g)*fa,d=f.r*.16,w=(.0016+.0024*fract(f.g*17.))*(.6+.6*vi)*(.55+.9*n3.g),us=smoothstep(-.05,.30,n3.r+.25*vi),l=(1.-smoothstep(w,w+px,d))*min(1.,w*1.8/px)*pr*us,ds=step(fract(f.g*29.),.8*vi);
  c*=1.-mix(.58,.26,ds)*l;c=mix(c,vec3(.212,.190,.158)*(.72+.56*a.a),.62*ds*pr*us*(1.-smoothstep(.002,.015+px,d+(n3.b-.5)*.014))*min(1.,.014/px));c*=1.-.08*pr*(1.-ds)*(1.-smoothstep(.004,.035,d));
  // faïençage des vieux enrobés
  float t2=vi*smoothstep(.60,.70,m0.g*.5+m0.r*.3+n1.g*.2);if(t2>0.){float w2=.0010+.0012*fract(f.a*23.),e=smoothstep(0.,.10,t2*1.5-f.a)*fa;c*=1.-.50*e*(1.-smoothstep(w2,w2+px,f.b*.16))*min(1.,w2*1.8/px);}
  // joint entre les deux bandes posées, par endroits
  c*=1.-.40*fa*two*ok*step(.52,ha2(vec2(floor(s/43.),5.)))*(1.-smoothstep(.0025,.0025+px,abs(lat+.10+(n3.b-.5)*.03)))*min(1.,.0045/px)*smoothstep(.25,.6,n3.g);}
 // rive : poussière et gravillons
 c=mix(c,vec3(.225,.206,.178)*(.62+.76*a.a),smoothstep(hr-.75,hr+.05,al+(n2.g-.5)*.5)*.38*(1.-ne)*(1.-lot));
 // reprises : sciées, irrégulières ou en tranchée ; plus sombres, presque semblables ou plus claires
 if(pi>.5&&fp<.02&&dd<240.){int k=int(pi+.5)*2;vec4 A=texelFetch(tK,ivec2(k&255,k>>8),0),B=texelFetch(tK,ivec2((k+1)&255,k>>8),0);vec2 u=B.y>2.5?mat2(cos(B.w),-sin(B.w),sin(B.w),cos(B.w))*(p-A.xy):vec2(s-A.x,lat-A.y);
  if(B.y>2.5||ok>.5){float e=fract(B.y*.5)>.4?(length(u/A.zw)-1.)*min(A.z,A.w)+(n2.r-.5)*.30*A.w+(n3.r-.5)*.16*min(1.,A.w*2.):max(abs(u.x)-A.z,abs(u.y)-A.w)+(n3.b-.5)*.012;
   float f=1.-smoothstep(-px,px,e),t=B.x;vec3 r=mix(vec3(.196,.189,.178),vec3(.196,.192,.188),smoothstep(.8,.6,t))*t;r*=1.+(n1.g-.5)*.16+(n2.g-.5)*.14;r*=1.+((a.a-.5)*.75+(b.y-.5)*.35)*smoothstep(.1,.9,t);c=mix(c,r,f*(1.-smoothstep(150.,240.,dd)));g*=1.-.35*f;
   float j=abs(e);c*=1.-.32*fa*(1.-smoothstep(.0025,.0025+px,j))*min(1.,.0045/px)*smoothstep(.30,.60,n3.g+.2*B.z);
   if(B.z>.93){float k=(1.-smoothstep(.010,.014+px,j+(n3.b-.5)*.014))*min(1.,.02/px)*fa*smoothstep(.30,.60,n2.g+.1);c=mix(c,vec3(.080,.078,.077),k*.55);lis=max(lis,k*.3);g*=1.-.5*k;}}}
 return c;}
// peinture : axe et rives, tirets réglementaires (3 m puis 10 m ; rives 3 m puis 3,5 m), ligne continue dans les virages serrés
// us : ce qui reste de peinture (0,3 presque rien, 0,75 neuve) ; de loin, la moyenne de ce qu'on verrait de près
float peinU(float us,float hh,vec3 k3,float dd){return mix(1.-smoothstep(us-.10,us+.10,hh+(k3.g-.5)*.10+(k3.b-.5)*.08),smoothstep(.36,.62,us),smoothstep(9.,32.,dd));}
float peinC(float lat,float s,float hr,float k,float bo,float dd,float hh,float ne,vec3 k2,vec3 k3){float ir=(hh-.5)*.022+(k3.b-.5)*.012,al=abs(lat),px=max(dd*.0011,.0025),a=0.,c=floor(k+.5);if(c<.5)return 0.; // code relevé : axe + 3 × rive gauche + 12 × rive droite
 float ax=mod(c,3.),e=lat>0.?floor(c/12.):mod(floor(c/3.),4.);if(ax>.5){float d=mod(s,13.)+ir;a=(1.-smoothstep(.06,.06+px,al+ir))*max(smoothstep(0.,px*2.,d)*(1.-smoothstep(3.,3.+px*2.,d)),step(1.5,ax));}
 if(e>.5&&hr>1.5&&bo<1.5){float d=mod(s,6.5)+ir,tz=smoothstep(0.,px*2.,d)*(1.-smoothstep(3.,3.+px*2.,d));if(e<1.5)a=max(a,(1.-smoothstep(.085,.085+px,abs(al-hr+.32)+ir))*tz);else a=max(a,1.-smoothstep(.07,.07+px,abs(al-hr+.20)+ir));if(e>2.5)a=max(a,(1.-smoothstep(.085,.085+px,abs(al-hr+1.35)+ir))*tz);}
 return a>0.?a*peinU(.57+.20*ne+(k2.r-.5)*.34,hh,k3,dd):0.;}
`;
export const UNSOL=()=>({tG:{value:TX.gou},tT:{value:TX.ter},tP:{value:TX.pas},tF:{value:TX.fis}});

/* ---------- pistes empierrées, chemins et sentiers d'été : tracés réels, rubans posés sur le terrain ---------- */
// L : [{l:[[x,z]…], w: largeur, t: 0 empierrée 1 chemin 2 sentier}]
export function pistesDonnees(){const o=[];for(const a of IMG.pi.p){let x=0,z=0;const l=[];for(let i=2;i<a.length;i+=2){x+=a[i];z+=a[i+1];l.push([x/10,z/10])}o.push({l,w:a[1]/10,t:a[0]})}return o}
const lisse=(l,pas)=>{let p=l;for(let k=0;k<2;k++){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p.at(-1));p=q}const r=[p[0]];let acc=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;for(let d=pas-acc;d<=L;d+=pas)r.push([a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L]);acc=(acc+L)%pas}if(acc>.4)r.push(p.at(-1));return r};
export function pistes({hAt,RF,inside,mobile,tx,evite}){const G=new T.Group(),TU=new Map(),CS=new Map(),pas=mobile?3.2:2,K=mobile?4:6,TA=300;
 const m=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-70});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{no:{value:tx.noise},sunD:{value:sun},ete:ETE,sai:SAI,mou:MOU},SE.un());s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aP;attribute vec2 aD;varying vec3 vP,vNw;varying vec4 vA;varying vec2 vD;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vA=aP;vD=aD;vNw=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vNw;varying vec4 vA;varying vec2 vD;uniform sampler2D no;uniform vec3 sunD;uniform float mou,sai;uniform mat3 normalMatrix;float gW_;vec2 gG;'+JR+SOL+SOLFN+'uniform sampler2DArray se;uniform sampler2D gs;uniform vec2 WH;').replace('#include <map_fragment>',`
 float dd=length(vViewPosition),lat=vA.x,hw=vA.y,ty=vA.w;vec3 b1=texture2D(no,vP.xz/5.3).rgb,b2=texture2D(no,vP.xz/1.3).rgb,b3=texture2D(no,vP.zx/.37).rgb;float orn,hh;vec2 g;vec3 c;float al=abs(lat),br=(b1.r-.5)*.9+(b2.g-.5)*.65+(b3.r-.5)*.30;
 if(ty>1.5){c=terreC(vP.xz,.70,1.,dd,no,g,orn,hh);float cr=exp(-pow(al/(hw*.62),2.));c*=mix(1.,.93,cr);c=mix(c*.86,c,cr);diffuseColor.a=1.-smoothstep(hw*.55,hw*1.02,al+br*hw*.75);gG=g*.9+vD*sign(lat)*-.35*smoothstep(.1,.8,al/hw)*(1.-smoothstep(.8,1.,al/hw));}
 else{vec3 k2=texture2D(no,vP.xz/23.).rgb;float kf=texture2D(no,vP.xz/4.3).g,ch=step(.5,ty);c=gravE(vP.xz,dd,.42,k2,kf,se,no,g,hh)*mix(vec3(1.05,1.,.92),vec3(1.05,.93,.78),ch);
  // roulement : deux bandes tassées, plus claires, cailloux repoussés sur les côtés
  {float r=al-.72+(b1.g-.5)*.16;orn=exp(-r*r/.055);c=mix(c,mix(vec3(.212,.194,.160),vec3(.200,.170,.128),ch)*(.80+.40*hh)*(.88+.24*b2.r),orn*.62);g*=1.-.55*orn;}
  // deux ornières tassées, bande d'herbe au milieu, bords mangés par la végétation
  float mi=(1.-smoothstep(.12,.40,al+(b2.r-.5)*.45+(b3.g-.5)*.25))*smoothstep(ty>.5?.30:.50,ty>.5?.46:.64,b1.g*.65+b2.b*.35);float bo=smoothstep(hw-.50,hw-.02,al+br*.70);diffuseColor.a=(1.-bo)*(1.-mi*(ty>.5?.92:.75));
  float r=al-.70;c*=1.-.10*exp(-pow((abs(r)-.24)/.09,2.));gG=g*.95+vD*sign(lat)*(r/.24)*exp(-r*r/.09)*.42;
  float fl=mou*smoothstep(.55,.62,b1.r*.5+orn*.32);gW_=fl;c=mix(c,vec3(.075,.062,.048),fl*.75);gG*=1.-fl;}
 c*=1.-.32*mou;diffuseColor.rgb=c;diffuseColor.a*=vA.z*(1.-smoothstep(700.,1200.,dd));if(diffuseColor.a<.01)discard;`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normalMatrix*normalize((vNw.y<0.?-vNw:vNw)+vec3(-gG.x,0.,-gG.y)*(1.-smoothstep(40.,160.,dd))));`).replace('#include <opaque_fragment>',`{vec3 V=normalize(vViewPosition);float F=pow(1.-max(dot(normal,V),0.),4.);outgoingLight+=vec3(.42,.52,.66)*jrF(sunD)*F*gW_*.6;outgoingLight+=diffuseColor.rgb*vec3(.05,.055,.06)*jrF(sunD);}
#include <opaque_fragment>`)};
 const add=(L)=>{for(const{l,w,t}of L){const p=lisse(l,t>1?1.5:pas),n=p.length,hw=t>1?w/2:Math.max(1.25,w/2+.05);if(n<2)continue;let av=null;for(let i=0;i<n;i++){const[x,z]=p[i],a=p[Math.max(0,i-1)],b=p[Math.min(n-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,sd=RF.q(x,z).sd;
    if(!inside(x,z,20)||sd<-.5||evite&&evite(x,z)){av=null;continue}{const c=Math.floor(x/4)*20000+Math.floor(z/4);let q=CS.get(c);if(!q)CS.set(c,q=[]);q.push(x,z,nx,nz,hw,t)}
    const tk=Math.floor(x/TA)*999+Math.floor(z/TA);let u=TU.get(tk);if(!u)TU.set(tk,u={p:[],n:[],a:[],d:[],i:[]});const rang=u=>{const k=u.p.length/3,al=Math.min(1,(t>1?1:Math.min(1,(Math.min(i,n-1-i)*pas)/2.5))*Math.min(1,(sd+.5)/.8));for(let q=0;q<=K;q++){const o=(q/K*2-1)*(hw+(t>1?.05:.28)),X=x+nx*o,Z=z+nz*o,e=.6,gx=(hAt(X+e,Z)-hAt(X-e,Z))/(2*e),gz=(hAt(X,Z+e)-hAt(X,Z-e))/(2*e),l=Math.hypot(gx,1,gz);u.p.push(X,hAt(X,Z)+.045,Z);u.n.push(-gx/l,1/l,-gz/l);u.a.push(o,hw,al,t);u.d.push(nx,nz)}return k};
    if(av&&av.tk!==tk)av={k:av.re(u),tk};
    const k=rang(u);if(av)for(let q=0;q<K;q++)u.i.push(av.k+q,av.k+q+1,k+q,k+q,av.k+q+1,k+q+1);const k0=k,src=u;av={k,tk,re:u2=>{const c=u2.p.length/3;for(let q=0;q<=K;q++){for(let e=0;e<3;e++){u2.p.push(src.p[(k0+q)*3+e]);u2.n.push(src.n[(k0+q)*3+e])}for(let e=0;e<4;e++)u2.a.push(src.a[(k0+q)*4+e]);u2.d.push(src.d[(k0+q)*2],src.d[(k0+q)*2+1])}return c}}}}};
 const fin=()=>{let n=0;for(const u of TU.values()){if(!u.i.length)continue;const g=new T.BufferGeometry();for(const[k,a,c]of[['position',u.p,3],['normal',u.n,3],['aP',u.a,4],['aD',u.d,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,c));g.setIndex(u.i);const e=new T.Mesh(g,m);e.receiveShadow=true;g.computeBoundingSphere();n+=u.i.length/3;G.add(e)}TU.clear();return n};
 const maj=c=>{for(const e of G.children){const b=e.geometry.boundingSphere;e.visible=Math.hypot(b.center.x-c.x,b.center.y-c.y,b.center.z-c.z)-b.radius<1200}};
  // position en travers de la piste la plus proche : [écart à l'axe, demi-largeur, genre]
 const trav=(x,z)=>{const i=Math.floor(x/4),j=Math.floor(z/4);let b=null,bd=12;for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const q=CS.get((i+a)*20000+j+c);if(q)for(let k=0;k<q.length;k+=6){const dx=x-q[k],dz=z-q[k+1],d=dx*dx+dz*dz;if(d<bd){bd=d;b=[dx*q[k+2]+dz*q[k+3],q[k+4],q[k+5]]}}}return b};
 return{G,add,fin,maj,trav}}
// aucun arbre au milieu d'une piste
let SP=null;export const surPiste=(x,z)=>{if(!SP){SP=new Set();for(const{l,w}of pistesDonnees())for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,n=Math.ceil(L);for(let k=0;k<n;k++)for(const o of[-1,0,1])SP.add(Math.floor((a[0]+(b[0]-a[0])*k/n-(b[1]-a[1])/L*o)/2)*20000+Math.floor((a[1]+(b[1]-a[1])*k/n+(b[0]-a[0])/L*o)/2))}}return SP.has(Math.floor(x/2)*20000+Math.floor(z/2))};
