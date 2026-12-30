# sous-bois : ombre des arbres proches conforme à l'arbre visible et trouée, troncs lointains fins et bruns, bas des arbres serrés à l'ombre, sol plus herbeux, œil qui s'habitue (sousbois.js)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R("return{geo,nearM,duo,farM:farMk(NR3)}}","return{geo,nearM,duo,mel:melE,farM:farMk(NR3)}}")
# arbres lointains : esp = essence + 2 × densité en centièmes
R("attribute float esp;uniform vec3 sunD;","attribute float esp;varying float vDen;uniform vec3 sunD;")
R("float pz=mix(position.z,b2.x,esp),bz=mix(bs.z,b2.y,esp);","float es=mod(esp,2.),pz=mix(position.z,b2.x,es),bz=mix(bs.z,b2.y,es);vDen=(esp-es)/200.*(1.-smoothstep(110.,240.,distance(cameraPosition,instanceMatrix[3].xyz)));")
R("varying float vNr;varying float vHm;varying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;","varying float vNr;varying float vHm;varying float vDen;varying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;")
# tronc du mélèze : deux fois moins large (la photo est resserrée autour de son axe, qui penche), sans feuillage de remplissage au pied, couleur d'écorce
R("{vec4 t=texture2D(map,vMapUv);vec2 tc=vMapUv*2048.;","{vec2 uT=vMapUv;float tK=0.,tX=0.;if(vK.x>.5){float vr=floor(uT.x*4.);vec4 A=vr<.5?vec4(.463,-.02,0.,0.):vr<1.5?vec4(.525,.078,0.,0.):vr<2.5?vec4(.463,.038,0.,0.):vec4(.527,.115,0.,0.);float uc=A.x+A.y*vH,d=fract(uT.x*4.)-uc;uT.x=(vr+clamp(uc+d*(1.+1.1*exp(-d*d/.0049)),.004,.996))*.25;tK=1.-smoothstep(.17,.235,vH);tX=max(tK,.75*(1.-smoothstep(.014,.030,abs(d)))*(1.-smoothstep(.35,.75,vH)));}vec4 t=texture2D(map,uT);vec2 tc=vMapUv*2048.;")
R("fe=smoothstep(.15,.42,sf+(gm-.5)*.34);","fe=smoothstep(.15,.42,sf+(gm-.5)*.34)*(1.-tK);")
R("t.a*=mix(1.,1.45,vK.x);}else{","t.rgb=mix(t.rgb,vec3(.132,.090,.058)*(.50+1.6*l),tX);t.a*=mix(1.,1.45,vK.x);}else{")
R("*mix(.62,1.,smoothstep(0.,.4,vH)),t.a);","*mix(mix(.62,.30,vDen),1.,smoothstep(0.,mix(.4,.95,vDen),vH)),t.a);")
# épicéas proches, l'été : la neige de la photo devient un feuillage piqueté du même vert, sans liseré clair ni tache unie
R("float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),q=smoothstep(.10,.26,l);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.037,.044,.020)*(.7+.6*vSd),q);","float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),gr=clamp((texture2D(no,vMapUv*vec2(7.3,1.9)).b-.5)*2.2+.5,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb*min(1.,.062/max(l,.01)),vec3(.033,.058,.020)*(.45+1.1*gr)*(.8+.4*vSd),smoothstep(.05,.15,l))*vec3(1.30,1.17,1.40);")
# mélèzes proches, l'hiver : rameaux nus gris-brun à l'ombre, et non bleu marine
R("+SNOWT('cameraPosition-vW','.80'))};","+SNOWT('cameraPosition-vW','.80')).replace('#include <opaque_fragment>','if(ete<.5&&vMapUv.x>.334&&vMapUv.x<.667){vec3 a=reflectedLight.indirectDiffuse;outgoingLight+=(vec3(dot(a,vec3(.25,.6,.15)))*vec3(1.06,1.,.96)-a)*.72;}\\n#include <opaque_fragment>')};")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tx.atlas,alphaTest:.42,side:T.DoubleSide});G.trees.add(m);return m});","m.customDepthMaterial=oA;G.trees.add(m);return m});")
R("const cap=mobile?500:3600,near=","const oA=ombreArbre(tx,TR.mel),cap=mobile?500:3600,near=")
R("a.forEach((t,i)=>setI(m,i,t,1));b.forEach((t,i)=>setI(m,a.length+i,t,1));","{const E=m.geometry.attributes.esp.array,de=t=>2*Math.round(100*(q%4>1?.7:densite((grid.get(key(t[0],t[2]))||[[],[]]).reduce((s,l)=>s+l.length,0))));a.forEach((t,i)=>{setI(m,i,t,1);E[i]+=de(t)});b.forEach((t,i)=>{setI(m,a.length+i,t,1);E[a.length+i]+=de(t)})}")
R("trier=()=>{const p=cam.position,","O.couvert=(x,y,z)=>couvert(TL,x,y,z);trier=()=>{const p=cam.position,")
s="import{ombreArbre,couvert,densite}from'./sousbois.js';"+s
open(p,'w',encoding='utf8').write(s)
