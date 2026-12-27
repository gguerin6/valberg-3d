# neige : matières scannées, traces en relief, éclats, projections
p='./v8/gfx.js';s=open(p).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
R("NR3={value:0};","NR3={value:0},NEI={tr:{value:null},uT:{value:new T.Vector4(1,0,0,0)},cr:{value:0}};")
R("sunD:{value:sun},ete:ETE,...U}","sunD:{value:sun},ete:ETE,tr:NEI.tr,uT:NEI.uT,...U}")
R("uniform sampler2D nx,nz,cov,ph,v0,v1,v2;uniform float uPh;","uniform sampler2D rl,tr,ph,v0,v1,v2;uniform vec4 uT;uniform float uPh;")
R("float gRock,gGl;vec3 gN,gPh;`+SOLETE)","float gRock,gGl;vec3 gN,gPh;`+SOLETE+NEIGE)")
R("vec2 e=vec2(texture2D(nx,vMapUv).r,texture2D(nz,vMapUv).r)*2.-1.;","vec3 RL=texture2D(rl,vMapUv).rgb;vec2 e=RL.rg*2.-1.;")
R("float cv=texture2D(cov,vMapUv).r,","float cv=texture2D(rl,vMapUv).b,")
R("gRock*=1.-flt;\n","gRock*=1.-flt;\n if(ete<.5){neigeSol(vP.xz,dd,da,n1,n2,normalize(vN2));diffuseColor.rgb*=mix(gCav,vec3(1.),gRock);}\n")
i=s.index("   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n {vec3 wn=gN;");j=s.index("   .replace('#include <opaque_fragment>'",i)
s=s[:i]+"""   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 wn=gN;vec2 t;
 if(ete>.5){vec2 h1=texture2D(sn,vP.xz/1.3).rg-.5,h2=texture2D(sn,vP.zx/6.1).rg-.5,c=texture2D(sn,vP.xz/97.).rg-.5;t=h1*.75*(1.-smoothstep(10.,60.,dd))+h2.yx*.55*(1.-smoothstep(60.,420.,dd))+c*.25;}
 else t=mix(-gO,(texture2D(sn,vec2(vP.x+vP.z,vP.y*1.4)/14.).rg-.5)*2.2,gRock);
 wn=normalize(wn+vec3(-t.x,0.,-t.y));gW=wn;normal=normalize(normalMatrix*wn);}`)
"""+s[j:]
R("{float tS=smoothstep(.12,.92,","{if(ete<.5){vec3 d0=reflectedLight.directDiffuse,d1=d0*gSh;outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo);}\n float tS=smoothstep(.12,.92,")
a=s.index(" {vec3 V=normalize(vViewPosition),S=normalize((viewMatrix*vec4(sunD,0.)).xyz),H=normalize(V+S);float sp=");b=s.index("\n",a)
s=s[:a]+""" if(ete<.5){vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);vec3 K=vec3(1.,.93,.82);
  // la lumière traverse les arêtes et rebleuit les creux
  float tr_=smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh;outgoingLight+=vec3(.16,.27,.44)*tr_*.34*(1.-gRock)*(1.-uPh)*smoothstep(0.,.12,L+.02);
  float sp=pow(max(dot(gW,H),0.),26.)*.17+pow(max(dot(gW,H),0.),110.)*.22*gDa+pow(1.-nv,5.)*.16*smoothstep(.0,.6,dot(-V.xz,sunD.xz)+.35);outgoingLight+=K*sp*L*(1.-gRock)*(1.-uPh);
  gGl=(dd<90.)?eclats(gP,dd,gW,H)*(1.-smoothstep(45.,90.,dd))*(1.-gRock):0.;outgoingLight+=K*gGl*5.5*L*(1.-uPh);}"""+s[b:]
R("// ---------- terrain ----------","""export const NEIGE=`uniform float uMob;vec2 gO,gP;float gSh,gAo,gDa;vec3 gCav,gW;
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
 // neige retournée : bords émiettés et fond raclé
 if(T.b>.01){vec3 k=nn(2.,p,.92),k2=nn(2.,p.yx,.37);gO+=(k.rg*1.0+k2.rg*.45)*T.b*(1.-.55*dans);cav*=mix(1.,.80+.28*k.b,T.b);}
 float cr=smoothstep(.0,.26,D);gCav=vec3(cav)*mix(vec3(1.),vec3(.80,.895,.985),cr*.75);gDa*=1.-T.b;}`;
// ---------- terrain ----------""")
R("const m=new T.MeshLambertMaterial({map:tex,vertexColors:true});","const m=new T.MeshLambertMaterial({map:tex,vertexColors:true});m.defines={PASN:(matchMedia('(pointer:coarse)').matches?8:18)};")
R("uniform float uMob;","")
open(p,'w').write(s)

p='./v8/app.js';s=open(p).read()
R("import{sun,HAZE,ETE,NR3,setSun,","import{makeNeige}from'./neige.js';import{sun,HAZE,ETE,NR3,NEI,setSun,")
R("d[i]=Math.max(d[i],a[i]);g.putImageData(im,0,0);k.width=k.height=0}","d[i]=Math.max(d[i],a[i]);g.putImageData(im,0,0);k.width=k.height=0;const o=new Uint8Array(TW*TH);for(let i=0;i<o.length;i++)o[i]=d[i*4];O.dam=(x,z)=>{const u=Math.max(0,Math.min(TW-1.01,(x+W/2)*pm-.5)),v=Math.max(0,Math.min(TH-1.01,(z+H/2)*pm-.5)),A=u|0,B=v|0,s=u-A,t=v-B,q=B*TW+A;return((o[q]*(1-s)+o[q+1]*s)*(1-t)+(o[q+TW]*(1-s)+o[q+TW+1]*s)*t)/255}}")
R("const LYR={nx:{value:layer(IMG.nx,GW)},nz:{value:layer(IMG.nz,GW)},cov:{value:layer(IMG.cov,GW)},ph:","const LYR={rl:{value:null},ph:")
R("LYR.mn={value:MA.N};","{const n=6,S=mobile?512:1024,c=mk(S,S*n),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(IMG.nn,0,0,S,S*n);const t=new T.DataArrayTexture(new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),S,S,n);c.width=c.height=0;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=mobile?8:16;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};LYR.mn={value:t}}")
R("const tx=await loadTex(ren);","""// trois cartes du terrain réunies en une seule texture, sur la carte graphique
{const w=mobile?2560:GW,h=Math.round(w*IMG.nx.height/IMG.nx.width),a=[IMG.nx,IMG.nz,IMG.cov].map(i=>layer(i,w)),rt=new T.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,anisotropy:8}),m=new T.ShaderMaterial({depthTest:false,uniforms:{a:{value:a[0]},b:{value:a[1]},c:{value:a[2]}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;uniform sampler2D a,b,c;void main(){gl_FragColor=vec4(texture2D(a,v).r,texture2D(b,v).r,texture2D(c,v).r,1.);}'}),q=new T.Mesh(new T.PlaneGeometry(2,2),m),s=new T.Scene();q.frustumCulled=false;s.add(q);ren.setRenderTarget(rt);ren.render(s,new T.Camera());ren.setRenderTarget(null);for(const t of a)t.dispose();LYR.rl.value=rt.texture}
const tx=await loadTex(ren);""")
R("const ski=makeSki({","const NE=O.NE=makeNeige({ren,sc,mobile,planche:IMG.np,surf});const ski=makeSki({NE,")
open(p,'w').write(s)
d=open('./v8/data.js').read()
if 'neige_n' not in d:
    a="pj:need('paire.json').then(r=>r.json()),";assert a in d;open('./v8/data.js','w').write(d.replace(a,"nn:picture('neige_n.webp'),np:picture('neige_p.webp'),"+a))
