# arbres proches en volume l'hiver aussi (tronc rond, écorce, branches), fondu avec les photos ; pied enneigé en mètres
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
TR="fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))"
# modèle en volume : branches basses élaguées, fondu sur 2,5 m
R("'#include <common>\\nuniform float nr;varying vec2 vHy;'","'#include <common>\\nuniform float nr,ete;varying vec2 vHy;varying float vNr;'")
R("vHy=vec2(position.y,.40*smoothstep(18.,30.,length(instanceMatrix[1].xyz))*step(.334,uv.x));if(distance(cameraPosition.xz,instanceMatrix[3].xz)>nr)","float dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);vNr=(dNr-nr+2.5)/2.5;vHy=vec2(position.y,.40*smoothstep(18.,30.,length(instanceMatrix[1].xyz))*step(.334,uv.x));if(ete<.5)vHy.y=max(vHy.y,step(.334,uv.x)*min(.42,3.4/length(instanceMatrix[1].xyz)));if(dNr>nr)")
R("'if(ete>.5&&vMapUv.x<.667&&vHy.x<vHy.y)discard;","'if(vMapUv.x<.667&&vHy.x<vHy.y)discard;if("+TR+"<vNr)discard;")
R("'varying vec2 vHy;':'')","'varying vec2 vHy;varying float vNr;':'')")
# mélèze d'hiver : gris-brun, plus d'orangé au soleil
R("mix(mix(vec3(lg),diffuseColor.rgb,.36)*vec3(1.07,1.01,.93)*1.12,","mix(mix(vec3(lg),diffuseColor.rgb,.22)*vec3(1.03,1.,.96)*.74,")
# neige des épicéas : paquets plus gros, pas de coupure entre le bas et le haut de l'arbre
R("float nz=texture2D(no,u*.6+vSd*3.1).g*.6+texture2D(no,u*2.3+vSd).r*.4;","float nz=texture2D(no,u*.30+vSd*3.1).g*.6+texture2D(no,u*.95+vSd).r*.4;")
R("smoothstep(.18,.95,f.y+(nz-.5)*1.3)","smoothstep(.18,.95,max(f.y*.82,abs(f.y)*.70)+(nz-.5)*1.3)")
R("SNOWT('cameraPosition-vW','1.')","SNOWT('cameraPosition-vW','.80')")
# écorce à l'échelle (une tuile = 2 m, elle était étirée six fois), moins jaune l'été
R("nr,ete;varying vec2 vHy;varying float vNr;'","nr,ete;varying vec2 vHy;varying float vNr;varying float vTh;'")
R("'varying vec2 vHy;varying float vNr;':'')","'varying vec2 vHy;varying float vNr;varying float vTh;':'')")
R("vNr=(dNr-nr+2.5)/2.5;vHy=","vNr=(dNr-nr+2.5)/2.5;vTh=position.y*length(instanceMatrix[1].xyz)/2.;vHy=")
R("diffuseColor.a=max(diffuseColor.a,tr);","diffuseColor.a=max(diffuseColor.a,tr);{vec2 te=vec2(vMapUv.x,vTh),tx=dFdx(te),ty=dFdy(te);if(tr>.5){vec3 ec=textureGrad(map,vec2(te.x,.02+.96*fract(te.y)),tx,ty).rgb;diffuseColor.rgb=ec*vColor*mix(1.05,1.25,ete)*(.55+.45*smoothstep(0.,.35,vTh));}}")
R("(diffuseColor.rgb*1.4+.05)*vec3(1.12,1.,.86)","diffuseColor.rgb*vec3(1.06,1.,.92)")
# sous-bois d'été : litière d'aiguilles entre les plaques vertes
R("vec3 fl=mix(vec3(.088,.090,.042),vec3(.082,.112,.036),smoothstep(.35,.65,k1.r*.6+k2.g*.4));","vec3 fl=mix(vec3(.104,.080,.047),vec3(.082,.104,.038),smoothstep(.44,.62,k1.r*.5+k2.g*.5));")
# photos : même fondu, et neige au pied sur 35 cm au lieu de 7 % de la hauteur
R("uniform float nr;attribute vec4 bs;uniform vec3 sunD;varying float vH;","uniform float nr;attribute vec4 bs;uniform vec3 sunD;varying float vNr;varying float vHm;varying float vH;")
R("gl_Position=projectionMatrix*mvPosition;if(distance(cameraPosition.xz,instanceMatrix[3].xz)<nr&&position.z<9.)","gl_Position=projectionMatrix*mvPosition;float dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);vNr=(dNr-nr+2.5)/2.5;vHm=position.y*hh;if(vNr<=0.)")
R("#include <common>\\nvarying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;","#include <common>\\nvarying float vNr;varying float vHm;varying float vH;varying float vS;varying vec2 vK;uniform float ete,sai;")
R("'#include <map_fragment>',`{vec4 t=texture2D(map,vMapUv);","'#include <map_fragment>',`if("+TR+">=vNr)discard;{vec4 t=texture2D(map,vMapUv);")
R("smoothstep(.075,.03,vH+(sb-.5)*.03)*(1.-ete)","smoothstep(.62,.38,vHm+(sb-.5)*.16)*(1.-ete)")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("NR3.value=v?(mobile?20:30):0;","NR3.value=v?(mobile?20:30):mobile?24:26;")
R("const TR=makeTrees(","NR3.value=mobile?24:26;const TR=makeTrees(")
open(p,'w',encoding='utf8').write(s)
