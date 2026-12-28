import*as T from'three';import{sun,ETE,JR,MOU,SAI,SOLETE}from'./gfx.js';import{IMG}from'./data.js';
// Matières de sol : enrobé et terre caillouteuse, fabriquées au démarrage par la carte graphique (normale xy, hauteur, teinte du grain)
let TX=null;
export function solsTex(ren,mobile){if(TX)return TX;const N=mobile?512:1024,cam=new T.Camera(),s=new T.Scene(),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;s.add(q);
 const rt=(t,m)=>new T.WebGLRenderTarget(N,N,{type:t,depthBuffer:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,minFilter:m?T.LinearMipmapLinearFilter:T.NearestFilter,magFilter:m?T.LinearFilter:T.NearestFilter,generateMipmaps:!!m,anisotropy:m?(mobile?4:12):1});
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',B=`varying vec2 v;float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
 vec3 vo(vec2 p,float n,float g){p*=n;vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),c=mod(i+o,n)+g;vec2 r=o+.12+.76*vec2(h1(c),h1(c+71.7))-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h1(c+19.3);}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),id,sqrt(a));}
 float nb(vec2 p,float n){p*=n;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 #define H(o) h1(mod(i+o,n)+5.7)
 return mix(mix(H(vec2(0.)),H(vec2(1.,0.)),f.x),mix(H(vec2(0.,1.)),H(vec2(1.)),f.x),f.y);}
 float fb(vec2 p,float n){return nb(p,n)*.5+nb(p,n*2.)*.27+nb(p,n*4.)*.15+nb(p,n*8.)*.08;}
 // cailloux : dôme aplati, seulement pour une part des cellules
 void pi(inout vec2 r,vec2 p,float n,float part,float ht,float g){vec3 c=vo(p,n,g);if(c.y<part){float k=smoothstep(.06,.42,c.x),h=r.x+ht*k*(.55+.45*fract(c.y*37.));if(k>.02&&h>r.x+ht*.12){r.x=h;r.y=mix(r.y,.08+.92*fract(c.y*91.7),smoothstep(.02,.20,c.x));}}}`;
 const F=[`void main(){float g=float(${mobile?96:176});vec3 a=vo(v,g,3.),b=vo(v,${mobile?'48.':'88.'},41.);float k=smoothstep(.02,.45,a.x),h=.30+.42*k*(.5+.5*a.y);float t=.25+.6*fract(a.y*13.7);if(b.y<.30){float q=smoothstep(.05,.40,b.x);h=mix(h,.55+.35*q,step(.05,b.x));t=mix(t,.35+.65*fract(b.y*57.),q);}h-=.06*smoothstep(.55,.72,fb(v,24.));gl_FragColor=vec4(h,mix(.12,t,smoothstep(.34,.52,h)),0.,1.);}`,
  `void main(){vec2 r=vec2(.62+.05*fb(v,20.),0.);for(int k=0;k<4;k++){float c=float(k),d=k==3?-1.:1.;vec2 q=k==1?v.yx:v;for(int m=-1;m<2;m++){float n=10.,i=floor(q.y*n)+float(m),y=(i+.5)/n,w=6.28318*y,x=.17+.24*c+.05*sin(w+c*1.9)+.028*sin(2.*w+c*4.1),dx=.05*6.28318*cos(w+c*1.9)+.028*12.566*cos(2.*w+c*4.1);float sg=mod(i,2.)<.5?1.:-1.;vec2 t=normalize(vec2(dx,1.)),l=vec2(t.y,-t.x),o=q-vec2(x,y+(h1(vec2(mod(i,n),c))-.5)*.012);o.x-=floor(o.x+.5);o-=l*sg*.018;vec2 u=vec2(dot(o,l),dot(o,t)*d)*6.;float e=min(length(u/vec2(.052,.092)-vec2(0.,.52)),length(u/vec2(.040,.062)+vec2(0.,1.02))),a=smoothstep(1.25,.80,e),b=exp(-pow((e-1.55)/.32,2.));float g=.5+.5*sin(u.y*6.28318/.022);r.x=mix(r.x,.20+.06*g,a);r.x+=b*.10*(1.-a);r.y=max(r.y,a);}}gl_FragColor=vec4(r,0.,1.);}`,
  `void main(){float so=fb(v,6.);vec2 r=vec2(.22+.26*so+.05*nb(v,150.),.5*nb(v,64.)+.5*nb(v,220.));float dn=smoothstep(.36,.58,fb(v+.31,4.));pi(r,v,${mobile?'70.':'120.'},.30+.45*dn,.07,9.);pi(r,v,52.,.16+.40*dn,.13,23.);pi(r,v,21.,.06+.16*dn,.22,57.);gl_FragColor=vec4(r,so,1.);}`];
 const o=F.map((f,i)=>{const a=rt(T.HalfFloatType),b=rt(T.UnsignedByteType,1),t0=ren.getRenderTarget(),au=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;q.material=new T.ShaderMaterial({vertexShader:V,fragmentShader:B+f,depthTest:false,depthWrite:false});ren.setRenderTarget(a);ren.render(s,cam);q.material.dispose();
  q.material=new T.ShaderMaterial({uniforms:{t:{value:a.texture}},vertexShader:V,fragmentShader:`varying vec2 v;uniform sampler2D t;void main(){float e=${(1/N).toFixed(8)};vec4 c=texture2D(t,v);vec2 g=vec2(texture2D(t,v+vec2(e,0.)).r-texture2D(t,v-vec2(e,0.)).r,texture2D(t,v+vec2(0.,e)).r-texture2D(t,v-vec2(0.,e)).r)*${([1.7,1.5,2.6][i]*N/512).toFixed(2)};gl_FragColor=vec4(clamp(.5+.5*g,0.,1.),c.r,c.g);}`,depthTest:false,depthWrite:false});ren.setRenderTarget(b);ren.render(s,cam);ren.setRenderTarget(t0);ren.shadowMap.autoUpdate=au;q.material.dispose();a.dispose();return b.texture});
 q.geometry.dispose();return TX={gou:o[0],pas:o[1],ter:o[2]}}
// bourgs : centre et rayon, pour les empreintes déjà là
export const VIL={value:[0,1,2,3].map(()=>new T.Vector3(1e6,1e6,1))};

// lat : écart à l'axe (m), s : distance le long de la voie (m), hr : demi-largeur revêtue, dd : distance à l'œil ; g reçoit la pente du grain
export const SOL=`uniform sampler2D tG,tT;
float ha2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
vec4 grT(vec2 p,sampler2D no){vec4 a=texture2D(tT,p/2.3),b=texture2D(tT,mat2(.8,.6,-.6,.8)*p/3.1+.37);b.rg=mat2(.8,-.6,.6,.8)*(b.rg-.5)+.5;return mix(a,b,smoothstep(.42,.58,texture2D(no,p/9.7).g));}
vec3 terreC(vec2 p,float lat,float ty,float dd,sampler2D no,out vec2 g,out float orn,out float hh){vec4 a=grT(p,no);vec3 k0=texture2D(no,p/37.).rgb,k1=texture2D(no,p/6.1).rgb;float r=abs(lat)-.70;orn=exp(-r*r/.075)*(1.-.35*smoothstep(.45,.70,k1.b));
 float pier=smoothstep(.40,.56,a.b-.10*orn+(k1.g-.5)*.16);vec3 te=mix(vec3(.205,.152,.100),vec3(.300,.240,.172),clamp(k0.r*.7+k1.g*.5-.1,0.,1.))*(.78+.44*a.a),pc=mix(vec3(.215,.200,.176),vec3(.430,.405,.360),a.a);
 vec3 c=mix(te,pc,pier*(ty>.5?.62:.85));c=mix(c,mix(vec3(.275,.232,.178),vec3(.345,.305,.245),k1.r)*(.86+.28*a.a),orn*.55);c*=mix(.70,1.,smoothstep(.16,.42,a.b));c*=.90+.20*k0.g;hh=a.b;g=(a.rg-.5)*2.*(1.-.45*orn);return c;}
vec3 goudC(vec2 p,float lat,float s,float hr,float ok,float dd,float net,sampler2D no,out vec2 g,out float lis,out float hh){vec4 a=texture2D(tG,p/1.5);vec3 k0=texture2D(no,p/71.).rgb,k1=texture2D(no,p/7.3).rgb;float al=abs(lat),lk=min(al,hr);hh=a.b;g=(a.rg-.5)*2.;lis=0.;
 vec3 c=mix(vec3(.098,.097,.096),vec3(.150,.147,.142),clamp(k0.g*.8+k1.r*.35-.08,0.,1.));
 float two=smoothstep(2.0,2.4,hr),x=abs(al-two*hr*.5)-.74,tr=exp(-x*x/.10),hu=exp(-pow(al-two*hr*.5,2.)/.05);
 float fil=ok>.5?texture2D(no,vec2(lat*.33,s*.013)).r*.6+texture2D(no,vec2(lat*.9+.4,s*.031)).g*.4:k1.g;c*=.86+.28*fil;c*=1.+.13*tr*two-.10*hu*two;
 c*=mix(1.,.62+.76*a.a,1.-.3*tr*two);c*=mix(.66,1.,smoothstep(.22,.50,a.b));g*=1.-.35*tr;
 float px=max(dd*.0016,.002);
 if(ok>.5&&dd<130.){float fa=1.-smoothstep(70.,130.,dd);
  // reprises d'enrobé : rectangles plus sombres, joints au bitume
  float vo=lat<0.?1.:0.,ce=floor(s/19.),r0=ha2(vec2(ce,vo+3.));if(r0<net){float r1=ha2(vec2(ce,vo+11.)),r2=ha2(vec2(ce,vo+23.)),L=1.0+3.6*r1*r1,B=.45+r2*.55;vec2 q=vec2(abs(s-(ce+.5)*19.+(r2-.5)*7.)-L,abs(al-hr*(.30+.35*r1))-B*min(1.,hr*.45));float d=max(q.x,q.y)+(k1.b-.5)*.03;float f=(1.-smoothstep(-px,px,d))*fa;c=mix(c,vec3(.070,.070,.071)*(.74+.52*a.a)*(.9+.2*k1.g),f*.85);float jo=(1.-smoothstep(.018,.018+px*1.5,abs(d)))*fa;c=mix(c,vec3(.030),jo*.8);lis=max(lis,jo*.7);g*=1.-.4*f;}
  // fissures pontées au bitume, seulement par endroits
  float zo=smoothstep(.56,.66,texture2D(no,vec2(s/97.,.3+vo*.21)).g);if(zo>0.){float c1=abs(lat-hr*.62*(textureLod(no,vec2(s/61.,vo*.37+.11),3.).r*2.4-1.2)-(textureLod(no,vec2(s/7.,.7),2.).g-.5)*.45-(texture2D(no,vec2(s/1.9,.2)).r-.5)*.14),tv=abs(fract(s/8.7+(textureLod(no,vec2(lat*.13,floor(s/8.7)*.37),4.).r-.5)*.22)-.5)*8.7;float bi=max(1.-smoothstep(.022,.022+px*1.5,c1),(1.-smoothstep(.028,.028+px*1.5,tv))*step(.45,ha2(vec2(floor(s/8.7),7.))));bi*=zo*fa;c=mix(c,vec3(.026,.026,.028),bi*.85);lis=max(lis,bi*.8);g*=1.-.8*bi;}
  // joint d'axe entre les deux bandes posées
  c*=1.-.45*fa*two*(1.-smoothstep(.008,.008+px*1.3,abs(lat+.10+(k1.b-.5)*.05)));}
 // rive : bord usé, poussière et gravillons
 c=mix(c,vec3(.205,.190,.165)*(.7+.6*a.a),smoothstep(hr-.75,hr+.05,al+(k1.g-.5)*.5)*.40);
 return c;}
// peinture : axe et rives, tirets réglementaires (3 m puis 10 m ; rives 3 m puis 3,5 m), ligne continue dans les virages serrés
float peinC(float lat,float s,float hr,float k,float bo,float dd,float hh,vec3 k3,sampler2D no){float al=abs(lat),px=max(dd*.0011,.0025),a=0.,c=floor(k+.5);if(c<.5)return 0.; // code relevé : axe + 3 × rive gauche + 12 × rive droite
 float ax=mod(c,3.),e=lat>0.?floor(c/12.):mod(floor(c/3.),4.);if(ax>.5){float d=mod(s,13.);a=(1.-smoothstep(.06,.06+px,al))*max(smoothstep(0.,px*2.,d)*(1.-smoothstep(3.,3.+px*2.,d)),step(1.5,ax));}
 if(e>.5&&hr>1.5&&bo<1.5){float d=mod(s,6.5),tz=smoothstep(0.,px*2.,d)*(1.-smoothstep(3.,3.+px*2.,d));if(e<1.5)a=max(a,(1.-smoothstep(.085,.085+px,abs(al-hr+.32)))*tz);else a=max(a,1.-smoothstep(.07,.07+px,abs(al-hr+.20)));if(e>2.5)a=max(a,(1.-smoothstep(.085,.085+px,abs(al-hr+1.35)))*tz);}
 float us=smoothstep(.20,.62,hh*.75+k3.g*.55);return a*mix(.92,.30+.70*us,1.-smoothstep(15.,60.,dd))*(.80+.2*k3.r);}
`;
export const UNSOL=()=>({tG:{value:TX.gou},tT:{value:TX.ter},tP:{value:TX.pas}});

/* ---------- pistes empierrées, chemins et sentiers d'été : tracés réels, rubans posés sur le terrain ---------- */
// L : [{l:[[x,z]…], w: largeur, t: 0 empierrée 1 chemin 2 sentier}]
export function pistesDonnees(){const o=[];for(const a of IMG.pi.p){let x=0,z=0;const l=[];for(let i=2;i<a.length;i+=2){x+=a[i];z+=a[i+1];l.push([x/10,z/10])}o.push({l,w:a[1]/10,t:a[0]})}return o}
const lisse=(l,pas)=>{let p=l;for(let k=0;k<2;k++){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(p.at(-1));p=q}const r=[p[0]];let acc=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;for(let d=pas-acc;d<=L;d+=pas)r.push([a[0]+(b[0]-a[0])*d/L,a[1]+(b[1]-a[1])*d/L]);acc=(acc+L)%pas}if(acc>.4)r.push(p.at(-1));return r};
export function pistes({hAt,RF,inside,mobile,tx,evite}){const G=new T.Group(),TU=new Map(),CS=new Map(),pas=mobile?3.2:2,K=mobile?4:6,TA=300;
 const m=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-70});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{no:{value:tx.noise},sunD:{value:sun},ete:ETE,sai:SAI,mou:MOU});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aP;attribute vec2 aD;varying vec3 vP,vNw;varying vec4 vA;varying vec2 vD;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vA=aP;vD=aD;vNw=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP,vNw;varying vec4 vA;varying vec2 vD;uniform sampler2D no;uniform vec3 sunD;uniform float mou;uniform mat3 normalMatrix;float gW_;vec2 gG;'+JR+SOL).replace('#include <map_fragment>',`
 float dd=length(vViewPosition),lat=vA.x,hw=vA.y,ty=vA.w;vec3 b1=texture2D(no,vP.xz/5.3).rgb,b2=texture2D(no,vP.xz/1.3).rgb,b3=texture2D(no,vP.zx/.37).rgb;float orn,hh;vec2 g;vec3 c;float al=abs(lat),br=(b1.r-.5)*.9+(b2.g-.5)*.65+(b3.r-.5)*.30;
 if(ty>1.5){c=terreC(vP.xz,.70,1.,dd,no,g,orn,hh);float cr=exp(-pow(al/(hw*.62),2.));c*=mix(1.,.93,cr);c=mix(c*.86,c,cr);diffuseColor.a=1.-smoothstep(hw*.55,hw*1.02,al+br*hw*.75);gG=g*.9+vD*sign(lat)*-.35*smoothstep(.1,.8,al/hw)*(1.-smoothstep(.8,1.,al/hw));}
 else{c=terreC(vP.xz,lat,ty,dd,no,g,orn,hh);
  // deux ornières tassées, bande d'herbe au milieu, bords mangés par la végétation
  float mi=(1.-smoothstep(.16,.44,al+(b2.r-.5)*.35))*smoothstep(ty>.5?.34:.52,ty>.5?.50:.66,b1.g*.65+b2.b*.35);float bo=smoothstep(hw-.42,hw+.06,al+br*.62);diffuseColor.a=(1.-bo)*(1.-mi*(ty>.5?.92:.75));
  float r=al-.70;c*=1.-.16*exp(-pow((abs(r)-.24)/.09,2.));gG=g*.95+vD*sign(lat)*(r/.24)*exp(-r*r/.09)*.42;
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
