# lot 7 : heure, nuit, météo, saisons intermédiaires (temps.js)
import re
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
# le soleil partagé porte aussi la nuit (hauteur) et les nuages (longueur < 1)
R("export const HAZE='#a9c6e6';","""export const HAZE='#a9c6e6';
export const LUM=new T.Vector3().copy(sun),OMB={value:1},MOU={value:0},NEV={value:0},SAI={value:0},BRU={value:0},BRC={value:new T.Color(HAZE)};
// jour : part de lumière du ciel ; soC : couleur et force du soleil ; nuF : nuit ; omF : validité des ombres précalculées
export const JR=`
float jrF(vec3 s){float l=max(length(s),.001);return mix(.05,1.,smoothstep(-.17,.22,s.y/l));}
float nuF(vec3 s){return 1.-smoothstep(-.10,.10,s.y/max(length(s),.001));}
float nuaF(vec3 s){return clamp((1.-length(s))*1.09-.002,0.,1.);}
vec3 soC(vec3 s){float e=s.y/max(length(s),.001),k=1.-smoothstep(.02,.32,e);return mix(vec3(1.),vec3(1.,.62,.32),k)*smoothstep(-.02,.05,e)*(1.-nuaF(s));}
float omF(vec3 s,float e){return pow(clamp(dot(normalize(s),e>.5?vec3(-.33218,.75136,.56945):vec3(-.27969,.39156,.87635))*.5+.5,0.,1.),60.);}`;""")
R("export const SKY=`\nvec3 skyCol(vec3 n,vec3 s){float t=max(n.y,0.);float a=max(dot(n,s),0.);","""export const SKY=JR+`
vec3 skyCol(vec3 n,vec3 s){float t=max(n.y,0.),cv=nuaF(s),el=s.y/max(length(s),.001),jr=smoothstep(-.17,.22,el);float a=max(dot(n,normalize(s)),0.);""")
R(" c+=vec3(1.,.80,.55)*(pow(a,6.)*.09+pow(a,42.)*.22);return c;}`;",""" c=c*mix(.0,1.,jr)+vec3(.0065,.0105,.023)*(1.-jr)*(1.+exp(-t*6.));
 {float w=smoothstep(.36,.04,el)*smoothstep(-.20,-.02,el),h=exp(-t*5.5),k=pow(max(dot(normalize(vec3(n.x,0.,n.z)+1e-5),normalize(vec3(s.x,0.,s.z)+1e-5))*.5+.5,0.),2.5);c=mix(c,mix(vec3(.62,.36,.40),vec3(1.05,.46,.16),k)*mix(.55,1.05,jr),w*h*(.22+.68*k));}
 c+=vec3(1.,.80,.55)*(pow(a,6.)*.09+pow(a,42.)*.22)*smoothstep(-.12,.10,el)*(1.-cv);
 c=mix(c,vec3(.50,.55,.62)*(.78+.30*t)*mix(.022,1.,jr),smoothstep(0.,.75,cv)*.96);return c;}`;""")
R("float fF=1.-exp(-fd*1.55);vec3 fC=mix(vec3(.23,.40,.72),fogColor,smoothstep(0.,.9,fF));","float fF=1.-exp(-fd*1.55);vec3 fC=mix(mix(vec3(.23,.40,.72)/vec3(.3968,.5647,.7913)*fogColor,fogColor,smoothstep(60000.,20000.,fogFar)),fogColor,smoothstep(0.,.9,fF));")
# dôme : étoiles, lune, voile nuageux, brume
R("uniforms:{s:{value:sun},n:{value:noise}},\n   vertexShader:'varying vec3 d;","uniforms:{s:{value:sun},n:{value:noise},bu:BRU,bc:BRC},\n   vertexShader:'varying vec3 d;")
R("fragmentShader:SKY+`varying vec3 d;uniform vec3 s;uniform sampler2D n;void main(){vec3 v=normalize(d);vec3 c=skyCol(v,s);float a=max(dot(v,s),0.);","fragmentShader:SKY+`varying vec3 d;uniform vec3 s,bc;uniform float bu;uniform sampler2D n;float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}void main(){vec3 v=normalize(d);vec3 c=skyCol(v,s);float a=max(dot(v,normalize(s)),0.),cv=nuaF(s),nu=nuF(s),jr=jrF(s),el=s.y/max(length(s),.001);\n    if(nu>0.&&v.y>0.){vec3 q=v*170.,i=floor(q);float h=hs(i);if(h>.991){vec3 o=vec3(hs(i+7.),hs(i+13.),hs(i+29.))*.5+.25;float r=length(q-i-o);c+=mix(vec3(.75,.85,1.),vec3(1.,.86,.68),hs(i+3.))*smoothstep(.20,.02,r)*pow(hs(i+51.),3.)*.9*nu*smoothstep(.0,.18,v.y);}\n     vec3 M=normalize(vec3(.42,.62,-.66));float m=dot(v,M);c+=vec3(.80,.86,1.)*(smoothstep(.99990,.99993,m)*(.62+.5*texture2D(n,v.xz*9.).r)+pow(max(m,0.),900.)*.05+pow(max(m,0.),40.)*.008)*nu;}")
R("float f=smoothstep(.60,.86,k*.72+w*.32)*smoothstep(.015,.16,v.y);c=mix(c,vec3(.93,.95,.98)+vec3(.35,.25,.12)*pow(a,5.),f*.62);}","float f=smoothstep(.60-.42*cv,.86-.22*cv,k*.72+w*.32)*smoothstep(.015,.16,v.y);float du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el);vec3 cc=(vec3(.93,.95,.98)+vec3(.35,.25,.12)*pow(a,5.)*(1.-cv))*mix(vec3(1.),vec3(1.15,.62,.46),du*(1.-cv));cc=mix(cc,vec3(.46,.50,.56)*(.72+.75*k),smoothstep(.1,.8,cv));c=mix(c,cc*mix(.014,1.,smoothstep(.05,1.,jr)),f*mix(.62,.85,cv));}")
R("c+=vec3(1.,.93,.80)*(smoothstep(.99985,.99994,a)*14.+pow(a,1400.)*1.6);","c+=vec3(1.,.93,.80)*mix(vec3(1.),vec3(1.,.55,.22),smoothstep(.30,.02,el))*(smoothstep(.99985,.99994,a)*14.+pow(a,1400.)*1.6)*pow(1.-cv,3.)*step(.0,v.y+.02);c=mix(c,bc,smoothstep(0.,1.,bu*(1.6-1.1*clamp(v.y*1.6,0.,1.))));")
# sol
R("uniform float ete;vec3 solEte(","uniform float ete,sai;vec3 solEte(")
R(" return max(mix(a,a*vec3(1.30,1.10,.82),smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr),vec3(.004));}`;"," a=mix(a,a*vec3(1.30,1.10,.82),smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr);if(sai>.5)a=mix(a,a*(sai<1.5?vec3(1.24,1.,.76):vec3(1.22,1.02,.78)),gr*(sai<1.5?.85:.7));return max(a,vec3(.004));}\n// fonte de printemps : névés dans les creux froids et en altitude\nfloat neve(vec3 p,vec3 n,sampler2D no){float a=texture2D(no,p.xz/190.).r*.5+texture2D(no,p.xz/23.).g*.33+texture2D(no,p.xz/4.3).r*.17;return smoothstep(.50,.60,a+clamp((p.y-1660.)/900.,-.16,.42)-n.z*.42-(1.-n.y)*.20-.05);}`;")
R("ete:ETE,tr:NEI.tr,uT:NEI.uT,...U});","ete:ETE,sai:SAI,mou:MOU,nev:NEV,omb:OMB,tr:NEI.tr,uT:NEI.uT,...U});")
R("uniform vec4 uV[3];float gRock,gGl;","uniform vec4 uV[3];uniform float mou,nev,omb;float gRock,gGl,gNv;")
R("diffuseColor.rgb=c*mix(vec3(1.),vColor,.25);gRock=1.;}`)","if(sai>1.5){gNv=neve(vP,gN,no);c=mix(c,vec3(.80,.83,.87)*(.86+.2*n2.r),gNv);}else gNv=0.;c*=1.-.34*mou*(1.-gNv);diffuseColor.rgb=c*mix(vec3(1.),vColor,.25);gRock=1.;}`)")
R("float tS=smoothstep(.12,.92,texture2D(sh,vMapUv).r)","float tS=mix(1.,smoothstep(.12,.92,texture2D(sh,vMapUv).r),omb)")
R("c=mix(c,o2.rgb/max(o2.a,.01)*1.6,o2.a*.6*smoothstep(220.,1100.,length(vViewPosition)));","c=mix(c,o2.rgb/max(o2.a,.01)*1.6,o2.a*.6*smoothstep(220.,1100.,length(vViewPosition)));c*=jrF(sunD);")
R("uniform float ete;uniform mat3 normalMatrix;').replace('#include <map_fragment>',`\n vec3 g1","uniform float ete,sai;uniform mat3 normalMatrix;').replace('#include <map_fragment>',`\n vec3 g1")
R("rg:{value:tx.ridge},fm:map,ete:ETE}","rg:{value:tx.ridge},fm:map,ete:ETE,sai:SAI}")
R("smoothstep(.02,.07,l+(n3.r-.5)*.03));}`)","smoothstep(.02,.07,l+(n3.r-.5)*.03));if(sai>.5&&sai<1.5)diffuseColor.rgb*=vec3(1.28,1.,.78);if(sai>1.5){vec3 N=normalize(vN2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.84,.90),smoothstep(.50,.60,n1.r*.45+n2.g*.35+n3.r*.2+clamp((vP.y-1750.)/900.,-.2,.5)-N.z*.4-.04)*step(.03,l));}}`)")
# sol : fonctions de jour
R("vec3 gN,gPh;`+SOLETE+NEIGE)","vec3 gN,gPh;`+JR+SOLETE+NEIGE)")
# arbres
s=re.sub(r"(s\.uniforms\.ete=ETE;)",r"\1s.uniforms.sai=SAI;",s)
R("uniform float uPh,ete;'+(inst?","uniform float uPh,ete,sai;'+(inst?")
R("(.35+1.25*lg/.12)*vec3(.047,.064,.022)*(.85+.4*vSd),ete)","(.35+1.25*lg/.12)*(sai<.5?vec3(.047,.064,.022):sai<1.5?vec3(.150,.082,.014):vec3(.060,.072,.026))*(.85+.4*vSd),ete)")
R("varying vec2 vK;uniform float ete;').replace('#include <map_fragment>'","varying vec2 vK;uniform float ete,sai;uniform vec3 sunD;'+JR).replace('#include <map_fragment>'")
R("vec3(.080,.108,.036),smoothstep(0.,.34,l)),vK.x);","sai>.5&&sai<1.5?vec3(.230,.135,.026):vec3(.080,.108,.036),smoothstep(0.,.34,l)),vK.x);")
R("(vec3(.40,.46,.58)+vec3(1.02,.95,.82)*vS)","(vec3(.40,.46,.58)*jrF(sunD)+vec3(1.02,.95,.82)*vS*soC(sunD)+vec3(.30,.32,.34)*nuaF(sunD)*jrF(sunD))")
R("vec3(.42,.50,.66)+vec3(.45,.40,.28)*vS","vec3(.42,.50,.66)*jrF(sunD)+vec3(.45,.40,.28)*vS*soC(sunD)")
R("vS=max(dot(nn,sunD),0.);","vS=max(dot(nn,sunD/max(length(sunD),.001)),0.);")
# murs, vitres éclairées
R("vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.24,.27,.26);","float NU=nuF(sunD);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.24,.27,.26)*jrF(sunD);")
R("ins=mix(ins,vec3(.42,.39,.34)*(.35+.4*max(dot(fn,sunD),0.)),ride);","ins*=mix(1.,jrF(sunD),1.);ins=mix(ins,vec3(.42,.39,.34)*(.35+.4*max(dot(fn,sunD),0.))*jrF(sunD),ride);if(NU>0.&&fract(piece*7.31)>.52)ins+=NU*mix(vec3(.62,.32,.10),vec3(.50,.36,.20),fract(piece*3.7))*(.35+.65*fract(piece*17.3))*mix(1.,.62,ride);")
R("vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.30,.34,.40);","float NU=nuF(sunD);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.30,.34,.40)*jrF(sunD);")
R("if(room>.985)ins=vec3(.50,.32,.15)*.5;","ins*=jrF(sunD);if(room>mix(.985,.56,NU))ins=vec3(.50,.32,.15)*(.35+.4*fract(room*13.));")
R("outgoingLight=mix(outgoingLight,fc.rgb*vec3(.72,.76,.86),.22);","outgoingLight=mix(outgoingLight,fc.rgb*vec3(.72,.76,.86)*jrF(sunD),.22);{float NU=nuF(sunD);if(NU>0.){vec2 q=vec2(dot(vP.xz,normalize(vec2(-fn.z,fn.x)+1e-5)),vP.y);float r=fract(sin(dot(floor(q/vec2(2.6,2.8)),vec2(12.99,78.2)))*43758.5);if(r>.62)outgoingLight+=vec3(.60,.33,.12)*(.1+.4*r)*NU*smoothstep(.45,.95,vNu);}}")
R("vit*=gros*.0;","vNu=vit*gros;vit*=gros*.0;")
R("if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 wn=fn;float vit=0.;","if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 wn=fn;float vit=0.,vNu=0.;")
# voitures
R("(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)),F)+vec3(1.,.95,.85)*pow(max(dot(R,sunD),0.),220.)*2.5;","(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)*jrF(sunD)),F)+vec3(1.,.95,.85)*soC(sunD)*pow(max(dot(R,sunD),0.),220.)*2.5;")
# image finale : lampes en différé, exposition, vision de nuit
R("  const run=(m,o)=>{q.material=m;","""  const NL=mobile?8:16,VL=()=>Array.from({length:NL},()=>new T.Vector4()),rl=new T.WebGLRenderTarget(4,4,{type:H,depthBuffer:false}),mL=mk({dp:{value:rt.depthTexture},cp,px:{value:new T.Vector2()},n:{value:0},P:{value:VL()},C:{value:VL()},D:{value:VL()}},LD+`uniform vec2 px;uniform int n;uniform vec4 P[${NL}],C[${NL}],D[${NL}];
   vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*cp.zw*z,-z);}
   void main(){float z=lin(v);gl_FragColor=vec4(0.,0.,0.,1.);if(z>240.)return;vec3 p=vp(v,z);vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);vec3 r=vp(v+a,lin(v+a))-p,l=p-vp(v-a,lin(v-a)),t=vp(v+b,lin(v+b))-p,d=p-vp(v-b,lin(v-b));vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(d.z)?t:d)),o=vec3(0.);
    for(int i=0;i<${NL};i++){if(i>=n)break;vec3 L=P[i].xyz-p;float e=length(L),w=1.-e/P[i].w;if(w<=0.)continue;L/=e;float g=pow(smoothstep(D[i].w-.04,mix(D[i].w,1.,.92),dot(-L,D[i].xyz)),1.6);o+=C[i].rgb*(g*min(1.,w*2.)*w/(1.+e*e*C[i].w)*(.18+.82*max(dot(N,L),0.)));}gl_FragColor=vec4(o,1.);}`);
  let Ln=0;const vm3=new T.Vector3(),am={value:new T.Vector3(1,1,1)};Object.assign(mF.uniforms,{le:{value:rl.texture},am,ex:{value:1},nt:{value:0}});
  const run=(m,o)=>{q.material=m;""")
R("uniform sampler2D t,a,b;uniform vec2 px,pa;uniform float k;","uniform sampler2D t,a,b,le;uniform vec2 px,pa;uniform vec3 am;uniform float k,ex,nt;")
R("s/=w;\n","s/=w;if(nt>0.&&z<240.){vec3 li=vec3(0.);float W=1e-4;for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec2 u=v+(vec2(float(i),float(j))-1.)*pa;float q=1./(1.+abs(lin(u)-z)*28./z);li+=texture2D(le,u).rgb*q;W+=q;}c+=min(c/am,vec3(.95))*li/W;}\n")
R("c=film(c*1.0);c=pow(c,vec3(1./2.2));","c=film(c*ex);if(nt>0.){float g=dot(c,vec3(.2126,.7152,.0722));c=mix(c,g*vec3(.72,.92,1.38),nt*.55*(1.-smoothstep(.02,.16,g)));}c=pow(c,vec3(1./2.2));")
R("c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85,1.9,l),1.);","c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.85*sb,1.9*sb,l)*mix(1.,2.2,nb),1.);")
R("const mB=mk({t:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 px;","const mB=mk({t:{value:null},px:{value:new T.Vector2()},sb:{value:1},nb:{value:0}},`uniform sampler2D t;uniform vec2 px;uniform float sb,nb;")
R("  return{ao(v){aoV=v;aoN=0},render(){","""  return{NL,pr:1,expo(v,n){mF.uniforms.ex.value=v;mF.uniforms.nt.value=n<.02?0:n;mB.uniforms.sb.value=1-.72*n;mB.uniforms.nb.value=n},
   lampes(l,amb,n,ca){Ln=l.length;mL.uniforms.n.value=Ln;if(!Ln)return;am.value.set(Math.max(.002,amb.r),Math.max(.002,amb.g),Math.max(.002,amb.b));ca.updateMatrixWorld();const V=ca.matrixWorldInverse;l.forEach((o,i)=>{vm3.set(o.x,o.y,o.z).applyMatrix4(V);mL.uniforms.P.value[i].set(vm3.x,vm3.y,vm3.z,o.R);mL.uniforms.C.value[i].set(o.co[0]*o.k*n,o.co[1]*o.k*n,o.co[2]*o.k*n,o.r??.05);vm3.set(...o.d).normalize().transformDirection(V);mL.uniforms.D.value[i].set(vm3.x,vm3.y,vm3.z,o.an)})},
   ao(v){aoV=v;aoN=0},render(){""")
R("mB.uniforms.t.value=rt.texture;run(mB,b1);","if(mF.uniforms.nt.value>0)run(mL,rl);mB.uniforms.t.value=rt.texture;run(mB,b1);")
R("size(w,h,p){aoN=0;","size(w,h,p){aoN=0;this.pr=p;")
R("ao.setSize(...a);","ao.setSize(...a);rl.setSize(...a);mL.uniforms.px.value.set(1/a[0],1/a[1]);")
open(p,'w',encoding='utf8').write(s)

p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{sun,HAZE,ETE,","import{makeTemps}from'./temps.js';import{sun,LUM,HAZE,ETE,")
R("dl.position.copy(sun).multiplyScalar(2600)","dl.position.copy(LUM).multiplyScalar(2600)")
R("labels();post.render()}","if(TPS)TPS.maj(dt);labels();post.render()}")
R("const VUE_={vx:0,","const TPS=makeTemps({sc,hl,dl,post,cam,O,S:ski,mobile,RB,SN:ski.sons,surf,saison:()=>saison,tra:()=>TRA,vie:()=>VIE});$('bheu').onclick=()=>$('regb').click();const VUE_={vx:0,")
R("window.__v={get VIE(){return VIE},","window.__v={TPS,get VIE(){return VIE},")
open(p,'w',encoding='utf8').write(s)

p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R("import{sun,ETE}from'./gfx.js'","import{sun,ETE,JR,MOU,NEV}from'./gfx.js'")
s=s.replace("sunD:{value:sun},ete:ETE});head(s);","sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV});head(s);")
R("uniform float ete;float gWet,gSnow;`;","uniform float ete,mou,nev;float gWet,gSnow;`+JR;")
R("cov*=1.-ete;","cov*=1.-ete;cov+=nev*(.10+.16*(1.-tr));")
R("as*=1.-.42*gWet;","as*=1.-.42*gWet;{float fl=smoothstep(.42,.62,n1.g*.5+n2.r*.35+tr*.18);gWet=max(gWet,mou*(.40+.60*fl)*(1.-gSnow));as*=1.-.45*mou*(1.-gSnow);}")
R("*L*(1.-gSnow)+mix(vec3(.42,.56,.78),vec3(.34,.37,.42)*.5,gLoc)*F","*L*soC(sunD)*(1.-gSnow)+mix(vec3(.42,.56,.78),vec3(.34,.37,.42)*.5,gLoc)*jrF(sunD)*F")
open(p,'w',encoding='utf8').write(s)
