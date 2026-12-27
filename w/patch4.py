p='./v8/app.js';s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rep("makeTrees,makePost}","makeTrees,makePost,carMat}")
rep("import{makeSki}","import{chalets,chaletMat,matArrays}from'./chalet.js';import{makeSki}")
rep("O.builds=D.bat.map(b=>{const r=[];","O.builds=D.bat.map((b,i)=>{b.L=LA[i];const r=[];")
rep("const PARK=D.park,","const LA=IMG.la;const PARK=D.park,")
rep("for(const b of O.builds){let r=b.r.slice(0,-1);","for(const b of O.builds){if(b.L)continue;let r=b.r.slice(0,-1);")
rep("tw(6.97054,44.09079,1.5,8.5,C('#d9cfbd',0),.8,1.8)","")if"tw(6.97054"in s else None
rep("const M=chaletMat(MA,tx.noise)" if 0 else "/* ---------- scène ---------- */","const MA=matArrays(IMG.mc,IMG.mn,mobile);LYR.mn={value:MA.N};\n/* ---------- scène ---------- */")
rep("new T.HemisphereLight('#aac2e8','#c6ccd6',1.05)","new T.HemisphereLight('#9db8e6','#c2c6cf',.95)")
rep("cm=new T.InstancedMesh(cg,mt,cars.length)","cm=new T.InstancedMesh(cg,carMat(),cars.length)")
rep("pal=['#b9bdc1','#14171a','#5a1515','#39434d','#8f959b','#1c2d45','#d5d6d4','#43474b','#26302a','#1d1f22','#a9adb1']","pal=['#e4e5e4','#c9ccce','#e9e9e6','#8c9297','#70767b','#3a4046','#7d1f1c','#2f4d78','#dfe0de','#4b5157','#a9adb1']")
rep("/* parkings, places, terrains de sport","{const M=chaletMat(MA,tx.noise);O.chal=chalets({LA,hAt,mobile,mat:M,G:G.builds})}\n/* parkings, places, terrains de sport")
open(p,'w').write(s)
# arbres photographiés
rep("const TR=makeTrees(ren,tx,{uC},LYR);","const TR=makeTrees(ren,tx,{uC},LYR,[IMG.tc,IMG.ta]);")
rep("near=TR.geo.map(g=>{","near=TR.geo.map(g=>{TR.nearM.colorWrite=TR.nearM.depthWrite=false;")
open(p,'w').write(s)
q='./v8/gfx.js';g=open(q).read()
g=g.replace("export function makeTrees(ren,tx,U,LY){","export function makeTrees(ren,tx,U,LY,PH){",1)
i=g.index("  const bill=k=>{");j=g.index("  return{geo,nearM,")
g=g[:i]+'''  // arbres : vraies photos détourées (épicéas et mélèzes de Valberg en hiver), toujours face à la vue
  const c=document.createElement('canvas');c.width=PH[0].width;c.height=PH[0].height;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(PH[0],0,0);const im=cx.getImageData(0,0,c.width,c.height);cx.drawImage(PH[1],0,0);const al=cx.getImageData(0,0,c.width,c.height).data;for(let i=0;i<al.length;i+=4)im.data[i+3]=al[i];
  const pt=new T.DataTexture(new Uint8Array(im.data.buffer),c.width,c.height);pt.colorSpace=T.SRGBColorSpace;pt.generateMipmaps=true;pt.minFilter=T.LinearMipmapLinearFilter;pt.magFilter=T.LinearFilter;pt.anisotropy=8;pt.needsUpdate=true;pt.onUpdate=()=>{pt.image.data=null;pt.onUpdate=null};c.width=c.height=0;
  const bill=k=>{const P=[],B=[],I=[];const one=(sp,ox,oz,h,v)=>{const b=P.length/3;for(const[e,y]of[[-1,0],[1,0],[-1,1],[1,1]]){P.push(e,y,sp);B.push(ox,oz,h,v)}I.push(b,b+1,b+2,b+2,b+1,b+3)};
   if(k<2)one(k,0,0,1,0);else for(let i=0;i<8;i++){const a=i*2.4,r=.42+Math.sqrt(i)*.36;one(k===3?(rn()<.6?1:0):(rn()<.2?1:0),Math.cos(a)*r,Math.sin(a)*r,.62+rn()*.42,i*.37)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('bs',new T.Float32BufferAttribute(B,4));g.setIndex(I);g.boundingSphere=new T.Sphere(new T.Vector3(0,.5,0),k<2?1:2);return g};
  const farMk=()=>{const m=new T.MeshBasicMaterial({map:pt,alphaTest:.5,alphaToCoverage:true,side:T.DoubleSide});m.defines={USE_UV:''};m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute vec4 bs;uniform vec3 sunD;varying float vH;varying float vS;').replace('#include <uv_vertex>',`float vr=floor(fract(sin(instanceMatrix[3].x*12.98+instanceMatrix[3].z*78.2+bs.w*9.1)*437.5)*4.),fl=step(.5,fract(instanceMatrix[3].x*3.7+bs.w));if(distance(cameraPosition,instanceMatrix[3].xyz)<4.)vr=vr;float ux=position.x*.5+.5;ux=mix(ux,1.-ux,fl);vMapUv=vec2((vr+.004+ux*.992)/4.,(position.z+.004+(1.-position.y)*.992)/2.);vH=position.y;`)
     .replace('#include <begin_vertex>',`vec3 bp=(modelMatrix*instanceMatrix*vec4(bs.x,0.,bs.y,1.)).xyz;float hh=length(instanceMatrix[1].xyz)*bs.z,ww=length(instanceMatrix[0].xyz)*bs.z*.667*(position.z>.5?.88:.92);vec3 tc=cameraPosition-bp;vec2 hz=normalize(tc.xz+1e-5);vec3 rt=vec3(hz.y,0.,-hz.x);float dn=clamp(tc.y/max(length(tc),.01),0.,1.);vec3 up=normalize(vec3(-hz.x*dn*.55,1.,-hz.y*dn*.55));vec3 transformed=bp+rt*position.x*.5*ww+up*(position.y*1.02-.02)*hh;vec3 nn=normalize(rt*position.x*.95+vec3(hz.x,.35,hz.y)*.75);vS=max(dot(nn,sunD),0.);`)
     .replace('#include <project_vertex>','vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying float vH;varying float vS;').replace('#include <map_fragment>',`{vec4 t=texture2D(map,vMapUv);vec2 tc=vMapUv*2048.;float ml=max(0.,.5*log2(max(dot(dFdx(tc),dFdx(tc)),dot(dFdy(tc),dFdy(tc)))));t.a*=1.+ml*.22;diffuseColor=vec4(t.rgb*(vec3(.40,.46,.58)+vec3(1.02,.95,.82)*vS)*mix(.62,1.,smoothstep(0.,.4,vH)),t.a);float sb=fract(sin(floor(vMapUv.x*170.)*12.9)*43.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.50,.66)+vec3(.45,.40,.28)*vS,smoothstep(.075,.03,vH+(sb-.5)*.03));}`)};return m};
'''+g[j:]
def rg(a,b):
    global g
    assert g.count(a)==1,(g.count(a),a[:80]);g=g.replace(a,b)
# lumière et ciel d'après photo HDR d'hiver et vues de janvier
rg("mix(vec3(.36,.57,.88),vec3(.020,.095,.37),1.-exp(-t*3.4));c=mix(c,vec3(.54,.69,.87),exp(-t*13.)*.7);","mix(vec3(.30,.47,.72),vec3(.034,.088,.255),1.-exp(-t*2.9));c=mix(c,vec3(.52,.64,.79),exp(-t*11.)*.75);")
rg("mix(vec3(l),c,1.32)","mix(vec3(l),c,1.10)")
rg("uniform sampler2D nx,nz,cov,ph,v0,v1,v2;","precision highp sampler2DArray;uniform sampler2DArray mn;uniform sampler2D nx,nz,cov,ph,v0,v1,v2;")
rg(" // congères de vent, étirées,","t+=((texture(mn,vec3(vP.xz/3.7,5.)).rg-.5)*1.25*(1.-smoothstep(25.,170.,dd))+(texture(mn,vec3(vP.zx/14.3+.3,7.)).rg-.5)*1.15*(1.-smoothstep(90.,700.,dd))+(texture(mn,vec3(vP.xz/61.,5.)).rg-.5)*.8*(1.-smoothstep(400.,2600.,dd)))*(1.-.90*gr);\n // congères de vent, étirées,")
rg("c=film(c*.98)","c=film(c*.90)")
g=g.replace("bill:[0,1,2,3].map(bill),farM:farMk(true),clumpM:farMk(false)","bill:[0,1,2,3].map(bill),farM:farMk(),clumpM:farMk()")
g+='''
export function carMat(){const m=new T.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;uniform vec3 sunD;'+SKY).replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,n);float F=.05+.75*pow(1.-max(dot(V,n),0.),4.5);outgoingLight=mix(outgoingLight,(R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)),F)+vec3(1.,.95,.85)*pow(max(dot(R,sunD),0.),220.)*2.5;}\\n#include <opaque_fragment>`)};return m}
'''
open(q,'w').write(g)
d=open('./v8/data.js').read()
if 'launes' not in d:open('./v8/data.js','w').write(d.replace("fac:picture('facades.webp'),","fac:picture('facades.webp'),la:need('launes.json').then(r=>r.json()),mc:picture('mat_c.webp'),mn:picture('mat_n.webp'),"))
d=open('./v8/data.js').read()
if 'arbres_c' not in d:open('./v8/data.js','w').write(d.replace("mn:picture('mat_n.webp'),","mn:picture('mat_n.webp'),tc:picture('arbres_c.webp'),ta:picture('arbres_a.webp'),"))
