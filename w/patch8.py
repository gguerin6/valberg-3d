# version été : une bascule « ete » partagée par toutes les matières, le décor et les activités
p='./v8/gfx.js';s=open(p).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
R("export const HAZE=","export const ETE={value:0};const SUNS=[[-.30,.42,.94],[-.42,.95,.72]];export const setSun=e=>sun.set(...SUNS[e?1:0]).normalize();\nexport const HAZE=")
# --- sol
R("sh:{value:shade},sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},...U}","sh:shade,sn:{value:tx.snow},no:{value:tx.noise},sunD:{value:sun},ete:ETE,...U}")
R("uniform vec4 uV[3];float gRock,gGl;vec3 gN,gPh;`)","uniform vec4 uV[3];float gRock,gGl;vec3 gN,gPh;`+SOLETE)\n   .replace('#include <color_fragment>',`#include <color_fragment>\n if(ete>.5){vec3 c=gPh;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;c=i==0?texture2D(v0,q).rgb:i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;}}\n  c=solEte(c,vP.xz,dd,no);c=mix(c,oc.rgb/max(oc.a,.01),oc.a*.62*smoothstep(260.,1200.,dd));if(mapA>0.)c=mix(c,diffuseColor.rgb,mapA);diffuseColor.rgb=c*mix(vec3(1.),vColor,.25);gRock=1.;}`)")
R("// ---------- terrain ----------","""// ---------- terrain ----------
// prairie d'été : couleur de la photo aérienne, ombres d'arbres de la photo effacées, brins et touffes de près
export const SOLETE=`uniform float ete;vec3 solEte(vec3 ph,vec2 p,float dd,sampler2D no){float l=dot(ph,vec3(.3,.6,.1));vec3 a=ph*vec3(1.30,1.20,.72);vec3 k1=texture2D(no,p/23.).rgb,k2=texture2D(no,p/3.7).rgb;
 vec3 fl=mix(vec3(.105,.088,.044),vec3(.098,.118,.036),smoothstep(.35,.65,k1.r*.6+k2.g*.4));a=mix(fl,a,smoothstep(.028,.095,l));float gr=smoothstep(-.02,.06,min(a.g-a.b*1.12,a.g*1.25-a.r));
 float m=dot(a,vec3(.3,.6,.1));a=mix(vec3(m),a,1.12)*.92/(1.+2.4*max(m-.10,0.));float nr=1.-smoothstep(14.,90.,dd);vec3 g1=texture2D(no,p/.83).rgb,g2=texture2D(no,p.yx/.19).rgb;a*=mix(1.,.52+.62*g1.g+.42*g2.r-.0*k2.b,nr*mix(.45,1.,gr));a*=.86+.28*k2.b;
 return max(mix(a,a*vec3(1.30,1.10,.82),smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr),vec3(.004));}`;""")
R(" wn=normalize(wn+vec3(-t.x,0.,-t.y));normal=normalize(normalMatrix*wn);"," if(ete>.5){vec2 h1=texture2D(sn,vP.xz/1.3).rg-.5,h2=texture2D(sn,vP.zx/6.1).rg-.5;t=h1*.75*(1.-smoothstep(10.,60.,dd))+h2.yx*.55*(1.-smoothstep(60.,420.,dd))+c*.25;}wn=normalize(wn+vec3(-t.x,0.,-t.y));normal=normalize(normalMatrix*wn);")
R("float hs=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453);vec3 vv=","float hs=fract(sin(dot(id,vec2(12.9898,78.233)))*43758.5453)*(1.-ete);vec3 vv=")
# damage moins marqué
R("/.21;t+=pd*sin(ph)*.34*","/.21;t+=pd*sin(ph)*.21*")
# --- montagnes au loin
R("rg:{value:tx.ridge},fm:{value:map}}","rg:{value:tx.ridge},fm:map,ete:ETE}")
R("uniform sampler2D sn,no,rg,fm;uniform mat3 normalMatrix;')","uniform sampler2D sn,no,rg,fm;uniform float ete;uniform mat3 normalMatrix;')")
R("smoothstep(.50,.66,texture2D(no,vP.zx/13.).r*.55+n3.b*.45)*.55),tr);`)","smoothstep(.50,.66,texture2D(no,vP.zx/13.).r*.55+n3.b*.45)*.55),tr);if(ete>.5){float l=dot(c,vec3(.3,.6,.1));c*=vec3(1.12,1.10,.82);diffuseColor.rgb=mix(vec3(.030,.040,.020)*(.6+.9*n3.r),c*(.8+.4*n1.b),smoothstep(.02,.07,l+(n3.r-.5)*.03));}`)")
# --- eau
R("no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});wv(s);","no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE});wv(s);")
R("uniform sampler2D no,sn;uniform vec3 sunD;uniform mat3 normalMatrix;float gI;'+SKY)","uniform sampler2D no,sn;uniform vec3 sunD;uniform float ete;uniform mat3 normalMatrix;float gI;'+SKY)")
R("gI=smoothstep(.55,.85,e+(c.r-.5)*1.3);","gI=smoothstep(.55,.85,e+(c.r-.5)*1.3)*(1.-ete);")
R("Object.assign(s.uniforms,{no:{value:tx.noise},sunD:{value:sun}});wv(s);","Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE});wv(s);")
R("uniform sampler2D no;uniform vec3 sunD;float gI;'+SKY)","uniform sampler2D no,sn;uniform vec3 sunD;uniform float ete;float gI;'+SKY)")
R("vec3(.90,.93,.97),gI);`)","vec3(.90,.93,.97),gI);if(ete>.5){gI=0.;diffuseColor.rgb=mix(vec3(.020,.055,.048),vec3(.045,.085,.060),b.g);}`)")
R("float f=.05+.7*pow(1.-max(V.y,0.),4.);outgoingLight=mix(outgoingLight,skyCol(reflect(-V,vec3(0.,1.,0.)),sunD)*.8,f*(1.-gI));}","float f=.05+.7*pow(1.-max(V.y,0.),4.);vec2 t=(texture2D(sn,vP.xz/3.1).rg-.5+texture2D(sn,vP.zx/.9).gr-.5)*ete*.10;vec3 n=normalize(vec3(t.x,1.,t.y));outgoingLight=mix(outgoingLight,skyCol(reflect(-V,n),sunD)*.8,f*(1.-gI));}")
# --- toits
R("sunD:{value:sun},uPh:LY.uPh});","sunD:{value:sun},uPh:LY.uPh,ete:ETE});")
R("uniform float uPh;uniform mat3 normalMatrix;${SKY}","uniform float uPh,ete;uniform mat3 normalMatrix;${SKY}")
R("-max(0.,.90-fn.y)*.12)*(1.-uPh);","-max(0.,.90-fn.y)*.12)*(1.-uPh)*(1.-ete);")
R("*mix(.50,1.35,uPh);","*mix(mix(.50,.92,ete),1.35,uPh);")
R("if(L==6){vec2 t=","if(L==6&&ete>.5)diffuseColor.rgb=vec3(.20,.17,.14)*(.8+.4*texture2D(no,vP.xz/1.7).r);else if(L==6){vec2 t=")
# --- arbres proches
R("diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(lg),diffuseColor.rgb,.36)*vec3(1.07,1.01,.93)*1.12,isL);","diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(vec3(lg),diffuseColor.rgb,.36)*vec3(1.07,1.01,.93)*1.12,(.35+1.25*lg/.12)*vec3(.047,.064,.022)*(.85+.4*vSd),ete),isL);diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.10,.80),ete*(1.-isL));")
R("clamp(sA,0.,.93)*(1.-uPh));}}`","clamp(sA,0.,.93)*(1.-uPh)*(1.-ete));}}`")
R("uniform sampler2D no;uniform float uPh;')};","uniform sampler2D no;uniform float uPh,ete;'+(inst?'varying vec2 vHy;':''))};")
R("s.uniforms.uPh=LY.uPh;snowV(s,true);","s.uniforms.uPh=LY.uPh;s.uniforms.ete=ETE;snowV(s,true);")
R("s.uniforms.uPh={value:0};snowV(s,false);","s.uniforms.uPh={value:0};s.uniforms.ete={value:0};snowV(s,false);")
R(".replace('#include <alphatest_fragment>','#include <alphatest_fragment>\\n'+SNOWT('cameraPosition-vW','1.'))",".replace('#include <alphatest_fragment>','if(ete>.5&&vMapUv.x<.667&&vHy.x<vHy.y)discard;diffuseColor.a*=1.+.75*ete*step(.334,vMapUv.x)*step(vMapUv.x,.666);if(ete>.5&&vMapUv.x<.334){float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),q=smoothstep(.10,.26,l);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.044,.018)*(.7+.6*vSd),q);}{float tr=step(.68,vMapUv.x),cd=length(vViewPosition),lr=mix(2.2,4.6,ete);diffuseColor.a=max(diffuseColor.a,tr);diffuseColor.rgb=mix(diffuseColor.rgb,(diffuseColor.rgb*1.4+.05)*vec3(1.12,1.,.86),tr*ete);if(tr<.5&&cd<lr&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>smoothstep(lr*.45,lr,cd))discard;}\\n#include <alphatest_fragment>\\n'+SNOWT('cameraPosition-vW','1.'))")
R("snowV(s,true);","snowV(s,true);s.uniforms.nr=NR3;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nuniform float nr;varying vec2 vHy;').replace('#include <project_vertex>','#include <project_vertex>\\nvHy=vec2(position.y,.40*smoothstep(18.,30.,length(instanceMatrix[1].xyz))*step(.334,uv.x));if(distance(cameraPosition.xz,instanceMatrix[3].xz)>nr)gl_Position=vec4(2.,2.,2.,1.);');")
R("export const ETE={value:0};","export const ETE={value:0},NR3={value:0};")
# --- silhouettes photographiées : neige ôtée, mélèzes reverdis
R("m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};\n","m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.uniforms.ete=ETE;\n")
R("attribute vec4 bs;uniform vec3 sunD;varying float vH;varying float vS;","attribute vec4 bs;uniform vec3 sunD;varying float vH;varying float vS;varying vec2 vK;")
R("vH=position.y;`)","vH=position.y;vK=vec2(position.z,fract(instanceMatrix[3].x*.73+instanceMatrix[3].z*.31+bs.w));`)")
R("'#include <common>\\nvarying float vH;varying float vS;')","'#include <common>\\nvarying float vH;varying float vS;varying vec2 vK;uniform float ete;')")
R("t.a*=1.+ml*.22;diffuseColor=","t.a*=1.+ml*.22;if(ete>.5){float l=dot(t.rgb,vec3(.3,.6,.1)),q=max(t.r,max(t.g,t.b))-min(t.r,min(t.g,t.b));float w=smoothstep(.10,.34,l);vec3 vert=mix(mix(vec3(.006,.012,.005),vec3(.050,.068,.026),smoothstep(0.,.30,l)),mix(vec3(.010,.020,.006),vec3(.080,.108,.036),smoothstep(0.,.34,l)),vK.x);t.rgb=mix(mix(t.rgb*vec3(.9,1.05,.75),vert,max(w,vK.x)),vert,.55)*(.82+.40*vK.y)*1.35;t.a*=mix(1.,1.45,vK.x);}diffuseColor=")
R("smoothstep(.075,.03,vH+(sb-.5)*.03));}`)","smoothstep(.075,.03,vH+(sb-.5)*.03)*(1.-ete));}`)")
R("s.uniforms.ete=ETE;\n","s.uniforms.ete=ETE;s.uniforms.nr=n0;\n")
R("'#include <common>\\nattribute vec4 bs;","'#include <common>\\nuniform float nr;attribute vec4 bs;")
R("vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;'","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;if(distance(cameraPosition.xz,instanceMatrix[3].xz)<nr&&position.z<9.)gl_Position=vec4(2.,2.,2.,1.);'")
R("const farMk=()=>{","const farMk=n0=>{");R("farM:farMk(),clumpM:farMk()","farM:farMk(NR3),clumpM:farMk({value:0})")
open(p,'w').write(s)

# --- routes
p='./v8/roadmesh.js';s=open(p).read()
if 'ETE' not in s:
    R("import{sun}from'./gfx.js';","import{sun,ETE}from'./gfx.js';")
    R("uniform mat3 normalMatrix;float gWet,gSnow;`;","uniform mat3 normalMatrix;uniform float ete;float gWet,gSnow;`;")
    R("Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});head(s);","Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE});head(s);",3)
    R("-rLoc*(.44-.16*e);gSnow=","-rLoc*(.44-.16*e);cov*=1.-ete;gSnow=")
    R("smoothstep(.40,.75,n0.b*.8+n2.r*.2)*.45);","smoothstep(.40,.75,n0.b*.8+n2.r*.2)*.45*(1.-.8*ete));")
    R("*(1.-gSnow);as*=1.-.42*gWet;","*(1.-gSnow)*(1.-ete);as*=1.-.42*gWet;")
    R("for(const t of bt.values())mesh(t,M.bank);","for(const t of bt.values())G.hiver.push(mesh(t,M.bank));")
    R("'#c5402a')]),sticks,vm);","'#c5402a')]),sticks,vm,1);")
    R("const inst=(g,l,mat,f)=>{","const inst=(g,l,mat,hv)=>{");R("m.computeBoundingSphere();G.deco.add(m);return m}","m.computeBoundingSphere();G.deco.add(m);if(hv)G.hiver.push(m);return m}")
    open(p,'w').write(s)
# --- chalets et zones détaillées
p='./v8/chalet.js';s=open(p).read()
if 'ETE' not in s:
    R("import{sun,SKY}from","import{sun,SKY,ETE}from");R("sunD:{value:sun}});","sunD:{value:sun},ete:ETE});")
    R("uniform mat3 normalMatrix;float gR,gS;","uniform mat3 normalMatrix;uniform float ete;float gR,gS;")
    R("gR=.9;gS=.04;","gR=.9;gS=.04;if(L==5&&ete>.5){L=4;diffuseColor.rgb=vec3(.215,.185,.16);}")
    open(p,'w').write(s)
p='./v8/paire.js';s=open(p).read()
if 'ETE' not in s:
    R("import{sun,SKY}from","import{sun,SKY,ETE}from");R("sunD:{value:sun}};\n","sunD:{value:sun},ete:ETE};\n")
    R("uniform vec3 sunD;varying vec3 vP;","uniform vec3 sunD;uniform float ete;varying vec3 vP;")
    R("if(M==12){n=","if(M==12&&ete>.5)discard;if(M==12){n=")
    R("+.22-rb*.16);","+.22-rb*.16)*(1.-ete);")
    R("else if(M==17){vec3 q=al;","else if(M==17){if(ete>.5)al=vec3(.075,.115,.030)*(.7+.6*h2(floor(vP.xz*9.)));")
    R("float nb=m1.b+rag*.45*noir;","te=mix(te,mix(vec3(.072,.122,.040),vec3(.115,.140,.052),n1.g)*mix(vec3(1.),t2,.12)*(.62+.42*n2.r+.35*n3.g),ete);wet*=1.-ete;float nb=(m1.b+rag*.45*noir)*(1.-ete);")
    R("neige=smoothstep(.42,.56,m1.b+rag*.30);","neige=smoothstep(.42,.56,m1.b+rag*.30)*(1.-ete);")
    R("smoothstep(.55,.70,n1.g*.5+n2.r*.5)*.6);al=mix(al,te,herbe);","smoothstep(.55,.70,n1.g*.5+n2.r*.5)*.6);te=mix(te,mix(vec3(.072,.122,.040),vec3(.115,.140,.052),n1.g)*mix(vec3(1.),t2,.15)*(.62+.42*n2.r+.35*n3.g),ete);al=mix(al,te,herbe);")
    R("float ne2=smoothstep(.55,.85,m1.b+rag*.3);","float ne2=smoothstep(.55,.85,m1.b+rag*.3)*(1.-ete);")
    open(p,'w').write(s)

# --- application
p='./v8/app.js';s=open(p).read()
R("import{sun,HAZE,","import{sun,HAZE,ETE,NR3,setSun,");R("import{makeSki}from'./ski.js';","import{makeSki}from'./ski.js';import{decorEte,herbes}from'./ete.js';")
R("const mk=(w,h)=>{const c=document.createElement('canvas')","let EJ=null;const mk=(w,h)=>{const c=document.createElement('canvas')")
R("  if(vis.runs)for(const r of dh)stroke(o,r.l,15,COL[r.dif]||'#777');","  if(vis.runs&&!ETE.value)for(const r of dh)stroke(o,r.l,15,COL[r.dif]||'#777');\n  if(vis.runs&&ETE.value&&EJ){for(const r of EJ.rando)for(const l of r.l)stroke(o,l,13,'#f2c230');for(const r of EJ.vtt)stroke(o,r.l,17,COL[r.d]);for(const l of EJ.luge)stroke(o,l,7,'#19b5d8')}")
R("},shT=layer(IMG.sh,GW);","},shT={value:layer(IMG.sh,GW)};")
R("sc.add(new T.HemisphereLight('#9db8e6','#c2c6cf',.95));const dl=","const hl=new T.HemisphereLight('#9db8e6','#c2c6cf',.95);sc.add(hl);const dl=")
R("const t=layer(IMG.farT,2048,true);sc.add(new T.Mesh(g,farMat(tx,t,FAR)))}","sc.add(new T.Mesh(g,farMat(tx,farU,FAR)))}");R("if(D.far){","const farU={value:layer(IMG.farT,2048,true)};if(D.far){")
R("const G={};for(const k of","const G={hiver:[]};for(const k of")
R("m.castShadow=true;G.deco.add(m)}}\n\n{const l=D.can","m.castShadow=true;G.deco.add(m);G.hiver.push(m)}}\n\n{const l=D.can")
R("const U=O.U=paireU;paire({","const U=O.U=paireU;O.U2=paire({")
R("v:isC?2.6:isG?5:2.8,","v:isC?2.6:isG?5:2.8,ouv:/Croix du Sapet|Les Éguilles/.test(L.n),")
R("const d0=(c.o+t*c.v)%c.len","const d0=(c.o+(ETE.value&&!c.ouv?0:t*c.v))%c.len")
R("for(const m of G.cars||[])m.visible=y<700}","for(const[i,m]of(G.cars||[]).entries())m.visible=y<700&&!(i&&ETE.value)}if(EH)EH.step(cam,ETE.value);")
R("G.roads.visible=roadsOn&&!v;G.water.visible=!v;if(!v||vLoaded)return;","G.roads.visible=roadsOn&&!v;G.water.visible=!v;return v&&photos()};const photos=async()=>{if(vLoaded)return;")
# arbres porteurs de l'accrobranche, placés exactement
R("O.nT=nT;TG={grid,GS,key};","for(const c of O.ACC)for(const[x,z,h]of c.a){const y=put(x,z,h,1,0,1),q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);g[1].push(y)}O.nT=nT;TG={grid,GS,key};")
R("&&!pasArbre(x,z)?[x,z,","&&!pasArbre(x,z)&&!libre(x,z)?[x,z,")
R("const TR=makeTrees(","const LIB=new Map(),lib=(x,z,r)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=Math.floor(x/12+a)*9999+Math.floor(z/12+b);let l=LIB.get(k);if(!l)LIB.set(k,l=[]);l.push([x,z,r])}},libre=(x,z)=>{const l=LIB.get(Math.floor(x/12)*9999+Math.floor(z/12));return l&&l.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2])};O.ACC=IMG.ej.accro;for(const c of O.ACC){c.a.forEach((p,i)=>{lib(p[0],p[1],1.7);if(i){const q=c.a[i-1],n=Math.ceil(Math.hypot(p[0]-q[0],p[1]-q[1])/2);for(let k=1;k<n;k++)lib(q[0]+(p[0]-q[0])*k/n,q[1]+(p[1]-q[1])*k/n,1.5)}})}for(const l of IMG.ej.luge)for(let i=0;i<l.length;i+=3)lib(...l[i],2.2);for(const l of IMG.ej.tapis){const[a,b]=[l[0],l.at(-1)],n=60;for(let k=0;k<=n;k++)lib(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n,3)}for(const v of IMG.ej.vtt)for(const p of v.l)lib(...p,1.7);const TR=makeTrees(")
# saisons
R('TR.nearM.colorWrite=TR.nearM.depthWrite=false;','')
R("const goSki=(x,z,yaw,n)=>{endRide();","const goSki=(x,z,yaw,n)=>{if(ETE.value)return;endRide();")
R("const LY=[['Pistes',","let EH=null,EL=null,saison=0;"+r"""
const wait=t=>{$('sais').hidden=!t;$('saist').textContent=t||''};
const chargeEte=async()=>{EJ=IMG.ej;const t8=i=>{const t=new T.Texture(i);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t},n=['e_ombre','e_loin','e_pl_a','e_pl_s','e_pg','e_ql_a','e_ql_s','e_qg','e_gari'],im=await Promise.all([...n.map(k=>picture(k+'.webp')),photos()]),o=Object.fromEntries(n.map((k,i)=>[k,im[i]]));
 EL={on:{sh:layer(o.e_ombre,mobile?2048:GW),far:layer(o.e_loin,mobile?1024:2048,true),a1:t8(o.e_pl_a),s1:t8(o.e_pl_s),g1:t8(o.e_pg),a2:t8(o.e_ql_a),s2:t8(o.e_ql_s),g2:t8(o.e_qg)},off:{sh:shT.value,far:farU.value,a1:O.U.la.value,s1:O.U.ls.value,g1:O.U.lg.value,a2:O.U2.la.value,s2:O.U2.ls.value,g2:O.U2.lg.value}};
 const gt=layer(o.e_gari,mobile?1024:2048,true);EH=decorEte({J:EJ,hAt,surf,RF,inside,mobile,tx,paintG,COL,gt,feu:[...O.U.feu,...O.U2.feu],LYR,shT,wood,O,inP:RF.inP,P,dummy,inQ});sc.add(EH.G);ski.E=EH};
const setSaison=async v=>{if(v===saison)return;wait(v?'L’été arrive…':'La neige revient…');$('ete').disabled=true;await new Promise(r=>setTimeout(r,40));try{if(ski.on)endSki();endRide();if(v&&!EL)await chargeEte();saison=v;ETE.value=v;NR3.value=v?(mobile?20:30):0;setSun(v);const e=EL[v?'on':'off'];shT.value=e.sh;farU.value=e.far;O.U.la.value=e.a1;O.U.ls.value=e.s1;O.U.lg.value=e.g1;O.U2.la.value=e.a2;O.U2.ls.value=e.s2;O.U2.lg.value=e.g2;for(const m of G.hiver)m.visible=!v;EH.G.visible=!!v;
 hl.color.set(v?'#cbd8ea':'#9db8e6');hl.groundColor.set(v?'#8a8a58':'#c2c6cf');hl.intensity=v?1.7:.95;dl.color.set(v?'#fff3e0':'#fff0dd');dl.intensity=v?4.3:4.5;ski.ete=v;shS=0;paint();liste();$('ete').textContent=v?'Hiver':'Été';$('go').textContent=v?'Jouer':'Skier';$('menu').hidden=true;document.body.classList.toggle('ete',!!v);window.__v.saison=v}catch(x){console.error(x);wait('Chargement interrompu, réessaie');await new Promise(r=>setTimeout(r,2500))}wait('');$('ete').disabled=false};
const joue=(m,k,...a)=>{endRide();fly=null;ctl.enabled=false;$('menu').hidden=true;ski.play(m,k,...a)};
"""+"const LY=[['Pistes',")
R("const items=[...dh.map(","let items=[];const liste=()=>{items=saison?[...EJ.luge.map((l,i)=>({n:'Luge d’été, piste '+(i+1),c:'#19b5d8',s:Math.round(len(l))+' m',k:'luge garibeuil',f:()=>joue('luge',i),o:0})),...EJ.accro.map((c,i)=>({n:c.n,c:COL[c.d],s:'accrobranche',k:'accrobranche parcours',f:()=>joue('accro',i),o:1})),...EJ.vtt.map((c,i)=>({n:c.n,c:COL[c.d],s:(len(c.l)/1000).toFixed(1).replace('.',',')+' km, VTT',k:'vtt velo '+DIF[c.d],f:()=>joue('vtt',i),o:2})),...EJ.rando.map((c,i)=>({n:c.n,c:'#f2c230',s:(c.l.reduce((s,l)=>s+len(l),0)/1000).toFixed(1).replace('.',',')+' km, à pied',k:'randonnee marche',f:()=>joue('rando',i),o:3}))]:[...dh.map(")
R("].sort((a,b)=>a.o-b.o||a.n.localeCompare(b.n,'fr'));\nconst norm","].sort((a,b)=>a.o-b.o||a.n.localeCompare(b.n,'fr'));draw()};\nconst norm")
R("$('q').oninput=draw;draw();","$('q').oninput=draw;liste();$('ete').onclick=()=>setSaison(saison?0:1);for(const[b,m]of[['m1','luge'],['m2','vtt'],['m3','rando'],['m4','accro']])$(b).onclick=()=>joue(m,0);")
R("window.__v={ski,","window.__v={ski,setSaison,joue,sun,LYR,get EH(){return EH},")
open(p,'w').write(s)
d=open('./v8/data.js').read()
if 'ete.json' not in d:
    a="pj:need('paire.json').then(r=>r.json()),";assert a in d;open('./v8/data.js','w').write(d.replace(a,"ej:need('ete.json').then(r=>r.json()),"+a))
# --- commandes et affichage selon l'activité
s=open(p).read()
i=s.index("ui:{show(v){SU.hidden");j=s.index("const goSki=");s=s[:i]+r"""ui:{show(v,m='ski'){SU.hidden=!v;$('panel').hidden=v;$('nav').hidden=v;document.body.classList.toggle('skiing',v);$('skbal').hidden=true;if(!v)return;const N={ski:['Freiner','Pousser','Sauter'],luge:['Freiner','',''],vtt:['Freiner','Pédaler','Sauter'],rando:['Stop','Courir',''],accro:['','Avancer','']}[m];['skb','sku','skj'].forEach((k,i)=>{$(k).textContent=N[i];$(k).hidden=!N[i]});if(m==='ski')this.say(mobile?'Glisse le doigt à gauche ou à droite pour tourner':'← → tourner, ↓ freiner, ↑ se baisser et pousser, espace sauter',5e3)},
 say(t,d=2200){$('skmsg').textContent=t;$('skmsg').hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>$('skmsg').hidden=true,d)},
 info(i){$('skv').textContent=Math.round(i.v);$('skn').textContent=i.name;$('skd').textContent=i.sub;$('ski').style.setProperty('--c',i.color);const l=$('sklift');l.hidden=!i.lift;if(i.lift)l.textContent=i.mode==='luge'?'Remonter par le tapis':'Prendre '+i.lift;const b=$('skbal');b.hidden=i.bal==null;if(i.bal!=null){b.firstElementChild.style.left=50+i.bal*46+'%';b.classList.toggle('mal',Math.abs(i.bal)>.6)}if(i.stuck&&!i.lift&&$('skmsg').hidden)this.say(mobile?'À l’arrêt : maintiens le bouton de droite':'À l’arrêt : maintiens ↑',1500)}}});
"""+s[j:]
R("$('skq').onclick=endSki;","$('skq').onclick=endSki;$('sks').onclick=()=>{$('sks').textContent=ski.mute()?'Son':'Son coupé'};")
R("ski.first?'Vue de dos':'Vue skieur'","ski.first?'Vue de dos':'Vue joueur'")
R("$('go').onclick=()=>{const t=","$('go').onclick=()=>{if(saison){$('menu').hidden=!$('menu').hidden;return}const t=")
R("if(ski.on&&id===null){","if(ski.on&&id===null&&(e.pointerType!=='mouse'||e.buttons)){")
R("O.roads=RF.CH.map(","O.W=W;O.H=H;O.roads=RF.CH.map(")
open(p,'w').write(s)
h=open('./v8/shell.html').read()
if 'id="ete"' not in h:
    def H(a,b):
        global h;assert h.count(a)==1,(h.count(a),a[:80]);h=h.replace(a,b)
    H('<div id="nav">','<div id="sais" role="status" hidden><p id="saist"></p></div>\n<div id="menu" hidden><button id="m1"><i style="background:#19b5d8"></i>Luge d’été</button><button id="m2"><i style="background:#2c9a5b"></i>VTT de descente</button><button id="m3"><i style="background:#f2c230"></i>Randonnée</button><button id="m4"><i style="background:#c8202c"></i>Accrobranche</button></div>\n<div id="nav">')
    H('<button id="go">Skier</button>','<button id="ete">Été</button><button id="go">Skier</button>')
    H('<button class="act alt" id="skc">Vue skieur</button>','<button class="act alt" id="sks">Son</button><button class="act alt" id="skc">Vue joueur</button>')
    H('<button id="sklift" hidden></button>','<div id="skbal" hidden><i></i></div><button id="sklift" hidden></button>')
    H('.skiing #credit{display:none}','#nav #ete{background:#1f7a45;color:#fff;font-size:18px;font-weight:700;padding:0 22px}.ete #nav #ete{background:#e4edf6;color:#14273d}#nav #ete:disabled{opacity:.6}#menu{position:fixed;right:12px;bottom:160px;z-index:3;background:#fffffff7;border-radius:10px;padding:6px 0;min-width:230px}#menu button{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:0 18px;font-weight:600;font-size:17px}#menu button:hover{background:#e4edf6}#menu i{width:14px;height:14px;border-radius:50%}#sais{position:fixed;inset:0;z-index:6;background:#dceaf6e6;display:grid;place-items:center;font-size:26px;font-weight:700}#skbal{position:absolute;left:50%;bottom:92px;width:min(300px,56vw);height:14px;transform:translateX(-50%);border-radius:7px;background:linear-gradient(90deg,#c8202c,#ffd23f 22%,#2c9a5b 40%,#2c9a5b 60%,#ffd23f 78%,#c8202c);border:2px solid #fff}#skbal i{position:absolute;top:-7px;width:8px;height:24px;margin-left:-4px;border-radius:4px;background:#14273d;border:2px solid #fff}#skbal.mal i{background:#c8202c}.skiing #credit{display:none}')
    H('@media(max-width:640px){#nav{bottom:76px}','@media(max-width:640px){#nav{bottom:76px}#menu{bottom:192px}#skbal{bottom:130px}')
    H('placeholder="Piste ou remontée" aria-label="Chercher une piste ou une remontée"','placeholder="Piste, remontée ou activité" aria-label="Chercher une piste, une remontée ou une activité"')
    H('<details><summary>Ce qui est réel, ce qui est approché</summary>','<details><summary>Ce qui est réel, ce qui est approché</summary><p>Version été. Réels : les deux pistes de luge de Garibeuil et leur tapis couvert (axes OpenStreetMap recalés sur la photo aérienne IGN), quatre pistes de VTT des Éguilles, le Sentier planétaire et la Balade des Marmottes (OpenStreetMap), le sol (photo aérienne IGN). L’accrobranche porte les vrais noms et niveaux des cinq parcours, dans la vraie forêt du Parc des Sports, mais le trajet d’arbre en arbre et les ateliers sont inventés. Approchés aussi : hauteur des pistes de luge au-dessus du sol, vitesses, herbe, balises, feuillage d’été.</p>')
    H('puis on reprend une remontée.">','puis on reprend une remontée. Version été : luge de Garibeuil, VTT, randonnée et accrobranche.">')
    open('./v8/shell.html','w').write(h)
