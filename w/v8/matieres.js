// Matières calculées par la carte graphique, partagées par les murs (immeuble.js, chalet.js, bords.js) : cinq appareils de pierre de 4 m de côté et ce que reflète une vitre.
// 0 : moellons noyés au nu du ciment ; 1 : pierres polygonales serrées ; 2 : moellons équarris en rangs irréguliers ; 3 : pierres polygonales à larges joints de ciment clair ; 4 : moellons bruts bombés de 20 à 40 cm, joints creux et sombres (murs de soutènement).
// Étage 2k : teinte relative (moyenne 1, racine de la valeur sur 2,2) et part de pierre ; étage 2k+1 : normale (rg), relief (b), tirage propre à chaque pierre (a). Aucune image : pavages et bruit.
import*as T from'three';import{SE}from'./solete.js';
export const TP={value:null};
const BASE=`precision highp float;varying vec2 v;const float M=4.;
float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
float nb(vec2 p,float n,float g){p*=n/M;vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);
#define H(o) h1(mod(i+o,n)+vec2(5.7+g,5.7+g*1.7))
return mix(mix(H(vec2(0.)),H(vec2(1.,0.)),f.x),mix(H(vec2(0.,1.)),H(vec2(1.)),f.x),f.y);}
float fb(vec2 p,float n,float g){return nb(p,n,g)*.5+nb(p,n*2.,g+3.)*.27+nb(p,n*4.,g+7.)*.15+nb(p,n*8.,g+11.)*.08;}`;
// découpe d'un rang de blocs en moellons de tailles mêlées : distance au bord (m), tirage ; q : place dans la pierre
const KD=`\n#define LR(j) ((j)+.55*(h1(vec2(mod(j,ra)+g,3.1+g))-.5))
#define LC(i) ((i)+.5*(h1(vec2(mod(i,co)+g*3.,jm+17.))-.5))
vec2 kd(vec2 p,float g,float ra,float co,float asp,float am,float aM,float sk,float ro,out vec2 q){float r=p.y/M*ra,j=floor(r);if(r<LR(j))j-=1.;else if(r>=LR(j+1.))j+=1.;
 float y0=LR(j)*M/ra,y1=LR(j+1.)*M/ra,jm=mod(j,ra),dc=h1(vec2(jm+g,9.7))*M,c=(p.x+dc)/M*co,i=floor(c);if(c<LC(i))i-=1.;else if(c>=LC(i+1.))i+=1.;
 float x0=LC(i)*M/co-dc,x1=LC(i+1.)*M/co-dc,a=mod(i,co)+g*1.3,b=jm+g*2.1,s=h1(vec2(a,b));
 for(int n=0;n<6;n++){float k=float(n),w=x1-x0,h=y1-y0;if(w*h<am+(aM-am)*pow(h1(vec2(s*91.7+k,b+k*3.)),1.6))break;float t=.32+.36*h1(vec2(s*57.3+k*1.7,a+7.));
  if(w>h*asp){float m=x0+w*t;bool o=p.x>m;s=h1(vec2(s*37.1+(o?5.3:0.),k+1.));if(o)x0=m;else x1=m;}else{float m=y0+h*t;bool o=p.y>m;s=h1(vec2(s*41.9+(o?8.7:0.),k+2.));if(o)y0=m;else y1=m;}}
 float w=x1-x0,h=y1-y0;q=p-.5*vec2(x0+x1,y0+y1);vec2 e=q+sk*vec2((h1(vec2(s*13.7,2.3))-.5)*q.y,(h1(vec2(s*17.9,4.1))-.5)*q.x);float R=ro*min(w,h);vec2 u=abs(e)-.5*vec2(w,h)+R;
 return vec2(R-length(max(u,0.))-min(max(u.x,u.y),0.),s);}`;
// pavage irrégulier de grandes et petites pierres : arête la plus proche (m), tirage
const VO=`vec3 si(vec2 o,vec2 I,vec2 f,vec2 c,vec2 n,float g,float ji,float vi,float po){vec2 k=mod(I+o,n)+vec2(g,g*1.7);return vec3((o+.5+ji*(vec2(h1(k),h1(k+vec2(71.7,0.)))-.5)-f)*c,po*(h1(k+vec2(13.1,0.))-.3)*c.x*c.y-step(h1(k+vec2(29.3,0.)),vi)*9.);}
vec2 vor(vec2 p,float g,vec2 n,float ji,float vi,float po,out vec2 q){vec2 c=M/n,u=p/c,I=floor(u),f=u-I,mo=vec2(0.);float D=1e9,e=9.;vec3 m=vec3(0.);
 for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 o=vec2(x,y);vec3 s=si(o,I,f,c,n,g,ji,vi,po);float d=dot(s.xy,s.xy)-s.z;if(d<D){D=d;m=s;mo=o;}}
 for(int y=-2;y<3;y++)for(int x=-2;x<3;x++){vec2 o=vec2(x,y);if(o==mo)continue;vec3 s=si(o,I,f,c,n,g,ji,vi,po);e=min(e,(dot(s.xy,s.xy)-s.z-D)/(2.*max(length(s.xy-m.xy),1e-4)));}
 q=-m.xy;return vec2(e,h1(mod(I+mo,n)+vec2(g+5.9,g*1.7+3.1)));}
// parement : plan incliné, cassures en facettes, grain
float face(vec2 p,float s,vec2 q,float g,float am){float a=6.283*h1(vec2(s*77.7,5.1)),u=q.x*cos(a)+q.y*sin(a),c=abs(u-.06*(h1(vec2(s*9.1,7.))-.5)),v=q.x*sin(a*1.7)+q.y*cos(a*1.7),z=fract(v*7.+2.*fb(p,10.,g+21.));
 return .09*((h1(vec2(s*31.3,1.7))-.5)*q.x+(h1(vec2(s*43.1,2.9))-.5)*q.y)-am*.42*c*(.3+h1(vec2(s*3.3,8.8)))+am*(.030*(fb(p,14.,g)-.5)+.017*(fb(p,40.,g+5.)-.5)+.006*(nb(p,190.,g+9.)-.5))+am*.006*min(z,.5);}`;
// relief (m), part de pierre, tirage, clarté
const POSE=`uniform int K;void main(){vec2 X=v*M,p,q,r;float j,bo,pr,am,ao;
 if(K==0){p=X+.16*(vec2(fb(X,13.,1.),fb(X,13.,4.))-.5)+.030*(vec2(fb(X,44.,2.),fb(X,44.,6.))-.5);r=kd(p,3.,6.,5.,1.45,.022,.15,.62,.20,q);r.x+=.016*(fb(X,60.,61.)-.5);j=.007+.022*pow(h1(vec2(r.y*7.7,3.3)),1.5);bo=.004;pr=.012;am=.95;}
 else if(K==1){p=X+.030*(vec2(fb(X,10.,1.),fb(X,10.,4.))-.5)+.012*(vec2(fb(X,40.,2.),fb(X,40.,6.))-.5);r=vor(p,5.,vec2(14.,17.),.86,.16,.55,q);r.x+=.007*(fb(X,60.,61.)-.5);j=.004+.007*nb(X,22.,3.);bo=.012;pr=.022;am=.50;}
 else if(K==2){p=X+.026*(vec2(fb(X,12.,1.),fb(X,12.,4.))-.5)+.012*(vec2(fb(X,44.,2.),fb(X,44.,6.))-.5);p.y+=.034*(nb(X,5.,71.)-.5)+.034*(nb(X,11.,73.)-.5);r=kd(p,11.,9.,5.,2.3,.024,.100,.16,.16,q);r.x+=.006*(fb(X,60.,61.)-.5);j=.005+.005*nb(X,22.,3.);bo=.011;pr=.020;am=.42;}
 else if(K==4){p=X+.17*(vec2(fb(X,9.,1.),fb(X,9.,4.))-.5)+.045*(vec2(fb(X,30.,2.),fb(X,30.,6.))-.5);r=kd(p,19.,12.,7.,1.32,.026,.115,.60,.36,q);r.x+=.014*(fb(X,60.,61.)-.5);j=.004+.011*h1(vec2(r.y*7.7,3.3));bo=.018;pr=.042;am=1.05;}
 else{p=X+.040*(vec2(fb(X,10.,1.),fb(X,10.,4.))-.5)+.012*(vec2(fb(X,40.,2.),fb(X,40.,6.))-.5);r=vor(p,5.,vec2(13.,15.),.86,.16,.55,q);r.x+=.008*(fb(X,60.,61.)-.5);j=.013+.011*nb(X,18.,3.);bo=.006;pr=.012;am=.55;}
 float d=r.x,s=r.y,m=smoothstep(j,j+.010,d),F=face(p,s,q,8.,am);
 ao=K==0?1.-.10*(1.-smoothstep(0.,.02,abs(d-j))):K==1?.46+.54*smoothstep(-.002,.016,d):K==2?.50+.50*smoothstep(-.002,.014,d):K==4?.56+.44*smoothstep(-.006,.018,d):1.;
 float l=mix((1.+.35*(fb(X,14.,51.)-.5)+.3*(nb(X,150.,53.)-.5)),(.80+.40*h1(vec2(s*61.,2.)))*(1.+.55*(fb(p,11.,41.)-.5)+.45*(fb(p,48.,43.)-.5)),m)*ao;
 gl_FragColor=vec4(m*bo+smoothstep(j-.002,j+pr,d)*bo*.8+F*m+(1.-m)*.004*(fb(X,60.,31.)-.5),m,s,l);}`;
// nuancier de chaque appareil : cinq pierres puis le joint, rapportés à leur moyenne
const NU=[['#77736c','#69655f','#80796c','#716b62','#84775f','#8b8374'],['#a29d94','#8f8b84','#b0a99c','#a69a84','#98938c','#8f8574'],['#b1a89b','#a39a90','#bbb0a0','#b09f88','#9e978f','#857a6c'],['#a09b93','#8d8a85','#aca598','#9b8f80','#96918a','#d6d0c4'],['#8e887e','#7f796f','#998d7b','#877e72','#766f66','#675f54']],
 PJ=[.30,.10,.14,.24,.20],AO=[.97,.93,.92,1.,.86];
const nuance=()=>'const vec3 C[30]=vec3[30]('+NU.flatMap((l,k)=>{const c=l.map(h=>{const q=new T.Color(h);return[q.r,q.g,q.b]}),m=[0,1,2].map(i=>c.slice(0,5).reduce((s,q)=>s+q[i],0)/5),t=[0,1,2].reduce((s,i)=>s+(1-PJ[k]+PJ[k]*c[5][i]/m[i])/3,0)*AO[k];return c.map(q=>'vec3('+q.map((v,i)=>(v/m[i]/t).toFixed(4)).join(',')+')')}).join(',')+');';
export function appareils(){if(TP.value||!SE.ren)return TP.value;const ren=SE.ren,N=SE.mob?512:1024,cam=new T.Camera(),sc=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
 const A=new T.WebGLRenderTarget(N,N,{type:T.HalfFloatType,depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.NearestFilter,magFilter:T.NearestFilter}),
  R=new T.WebGLArrayRenderTarget(N,N,10,{depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,anisotropy:SE.mob?4:12});
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',mt=(f,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false}),
  a=mt(BASE+KD+VO+POSE,{K:{value:0}}),
  b=mt(BASE+nuance()+'uniform sampler2D t;uniform int K;void main(){vec4 a=texture2D(t,v);vec3 c=mix(C[K*6+5],C[K*6+int(min(4.,floor(h1(vec2(a.b*23.3,6.1))*5.)))],a.g)*a.a;gl_FragColor=vec4(sqrt(clamp(c/2.2,0.,1.)),a.g);}',{K:a.uniforms.K,t:{value:A.texture}}),
  c=mt(`precision highp float;varying vec2 v;uniform sampler2D t;void main(){float e=${(1/N).toFixed(8)};vec4 a=texture2D(t,v);vec3 n=normalize(vec3(texture2D(t,v-vec2(e,0.)).r-texture2D(t,v+vec2(e,0.)).r,texture2D(t,v-vec2(0.,e)).r-texture2D(t,v+vec2(0.,e)).r,${(8/N).toFixed(6)}));gl_FragColor=vec4(n.xy*.5+.5,clamp(a.r*20.+.4,0.,1.),a.b);}`,{t:{value:A.texture}});
 const t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate,pa=ren.patient;ren.shadowMap.autoUpdate=false;ren.patient=false;
 for(let k=0;k<5;k++){a.uniforms.K.value=k;q.material=a;ren.setRenderTarget(A);ren.render(sc,cam);q.material=b;ren.setRenderTarget(R,2*k);ren.render(sc,cam);q.material=c;ren.setRenderTarget(R,2*k+1);ren.render(sc,cam)}
 ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;ren.patient=pa;for(const m of[a,b,c])m.dispose();A.dispose();q.geometry.dispose();return TP.value=R.texture}
// appareil K au point p (m) d'un mur : teinte relative ; g : pente du relief, m : part de pierre. D'une répétition à l'autre, les pierres changent de ton.
export const APPA=`uniform sampler2DArray tp;
vec3 appa(float K,vec2 p,float dd,sampler2D no,out vec2 g,out float m){vec4 a=texture(tp,vec3(p/4.,K*2.)),b=texture(tp,vec3(p/4.,K*2.+1.));vec3 c=a.rgb*a.rgb*2.2,n=texture2D(no,p/vec2(23.7,17.1)).rgb;m=a.a;
 float pr=1.-smoothstep(10.,28.,dd),r=mix(fract(b.a*17.3),fract(b.a*31.7),smoothstep(.40,.60,n.r));c*=mix(1.,.80+.40*r,m*pr);c*=.86+.28*n.g;g=(b.rg*2.-1.)*(1.-smoothstep(45.,160.,dd));return c;}`;
// reflet d'une vitre : ciel au-dessus des toits et des arbres d'en face, façades et feuillages à hauteur d'œil, chaussée (ou neige) en dessous
export const REFLET=`vec3 reflet(vec3 R,vec3 P,sampler2D no,vec3 s,float et){float a=atan(R.x,R.z)*.62+dot(P.xz,vec2(.0021,.0033));vec3 n=texture2D(no,vec2(a,.37)).rgb,m=texture2D(no,vec2(a*3.7,.71)).rgb,l=texture2D(no,vec2(a*2.9+.3,R.y*1.9+.13)).rgb;
 float h=.05+.26*n.r+.07*(m.g-.5);vec3 c=mix(mix(vec3(.21,.20,.18),vec3(.085,.062,.045),smoothstep(.48,.54,m.r))*(.55+.9*l.r),mix(vec3(.022,.034,.014),vec3(.060,.080,.032),l.g),smoothstep(.42,.54,n.g));
 c=mix(et>.5?vec3(.105,.102,.096):vec3(.42,.44,.48),c,smoothstep(-.05,.015,R.y))*jrF(s);return mix(c,skyCol(vec3(R.x,abs(R.y)+.02,R.z),s)*.92,smoothstep(h-.02,h+.02,R.y));}`;
// planches : p.x en travers, p.y dans le fil (m) ; pw largeur d'une planche ; sx < 0 : mur de planches, sinon tirage d'une pièce seule. Rend la clarté (moyenne 1), g la pente, la la part délavée.
// joints fins, un ton par planche, fil et cernes de la tuile de bois d'immeuble.js ; tout s'efface avec la distance sans papilloter
export const BOISG=`float hpl(float a){return fract(sin(a*127.1+3.7)*43758.5453);}
#define EB(q) ((q)+.34*(hpl(q)-.5))
float bois(vec2 p,float dd,float pw,float sx,sampler2D no,sampler2DArray ti,out vec2 g,out float la){vec2 px=dFdx(p),py=dFdy(p);float w=max(abs(px.x)+abs(py.x),1e-4),wy=max(abs(px.y)+abs(py.y),1e-4),de=1.,fe=1.,hs=sx,sg=0.,pr=1.-smoothstep(8.,30.,dd),vi=.45;
 if(sx<0.){float r=p.x/pw,j=floor(r);if(r<EB(j))j-=1.;else if(r>=EB(j+1.))j+=1.;float a=r-EB(j),b=EB(j+1.)-r,al=p.y/4.8+hpl(j+.5)*9.,s=floor(al);de=min(a,b)*pw;sg=a<b?-1.:1.;hs=hpl(j*1.7+s*31.3);fe=min(fract(al),1.-fract(al))*4.8;vi=1.-smoothstep(.12,.45,w/pw);}
 vec4 t=textureGrad(ti,vec3(p.x/.8+hs*7.3,p.y/1.7+hs*3.1,2.),vec2(px.x/.8,px.y/1.7),vec2(py.x/.8,py.y/1.7));vec3 k=texture2D(no,p/vec2(3.1,4.3)).rgb;
 g=(t.rg*2.-1.)*.55*pr;g.x+=sg*(1.-smoothstep(.003,.012,de))*.6*pr;la=smoothstep(.40,.72,k.g*.65+hs*.35);
 return 1.11*mix(1.,t.b*1.85,.40+.35*pr)*(1.+.24*vi*(hs-.5))*(.90+.20*k.r)*(1.-.74*(1.-smoothstep(.0018,.004+w*.8,de))*min(1.,.0055/w))*(1.-.6*(1.-smoothstep(.0012,.003+wy*.8,fe))*min(1.,.004/wy));}`;
