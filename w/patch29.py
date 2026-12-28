# décor vivant : ombres de nuages et nuages du ciel qui dérivent, vent dans les arbres
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
# VEN : temps, force, direction (x, z) ; DRI : dérive des nuages en mètres ; OMN : force de leurs ombres
R("export const LUM=","export const VEN={value:new T.Vector4(0,.4,.9,.4)},DRI={value:new T.Vector2()},OMN={value:0};export const LUM=")
# ciel : cumulus de beau temps, éclairés côté soleil, base grise
R("uniforms:{s:{value:sun},n:{value:noise},bu:BRU,bc:BRC},","uniforms:{s:{value:sun},n:{value:noise},bu:BRU,bc:BRC,dr:DRI},")
R("varying vec3 d;uniform vec3 s,bc;uniform float bu;uniform sampler2D n;float hs(","""varying vec3 d;uniform vec3 s,bc;uniform float bu;uniform vec2 dr;uniform sampler2D n;
   float cu(vec2 p){vec2 q=mat2(.8,.6,-.6,.8)*p;return texture2D(n,p*.021,2.).r*.45+texture2D(n,q*.058,1.5).g*.29+texture2D(n,p*.15,1.5).r*.16+texture2D(n,q*.37,1.5).b*.10;}
   float hs(""")
R("vec2 p=v.xz/(v.y+.16);","vec2 p=v.xz/(v.y+.16)+dr*.00012;")
R("    c+=vec3(1.,.93,.80)*mix(vec3(1.),vec3(1.,.55,.22),smoothstep(.30,.02,el))*(smoothstep(.99985","""    if(v.y>.01&&cv<.9){vec2 p=v.xz/(v.y+.11)*4.2+dr*.0018;float k=cu(p),lo=texture2D(n,p*.0052+.37).g,th=mix(.65,.53,smoothstep(.35,.65,lo))+.07*smoothstep(.30,.85,v.y),m=smoothstep(th,th+.10,k)*smoothstep(.012,.075,v.y)*(1.-smoothstep(.25,.85,cv));
     if(m>.002){vec2 sd=normalize(s.xz+1e-5);float k2=cu(p+sd*.55),ep=smoothstep(th,th+.20,k),li=clamp(.62+(k-k2)*5.5,0.,1.);float du=smoothstep(.36,.06,el)*smoothstep(-.12,.02,el);
      vec3 ha=mix(vec3(1.10,1.08,1.04),vec3(1.25,.70,.48),du),om=mix(vec3(.50,.57,.68),vec3(.42,.36,.46),du);vec3 cc=mix(om,ha,li*(1.-.45*ep))+ha*pow(a,8.)*.5*(1.-ep);cc=mix(cc,c,.35*smoothstep(.16,.02,v.y));c=mix(c,cc*mix(.014,1.,smoothstep(.05,1.,jr)),m*.93);}}
    c+=vec3(1.,.93,.80)*mix(vec3(1.),vec3(1.,.55,.22),smoothstep(.30,.02,el))*(smoothstep(.99985""")
# ombres des nuages sur tout le décor, posées sur l'image finale à partir de la profondeur
R("uniform sampler2D t,a,b,le;uniform vec2 px,pa;uniform vec3 am;uniform float k,ex,nt;","uniform sampler2D t,a,b,le,nb;uniform mat4 cm;uniform vec3 sl;uniform vec2 dr;uniform float on;uniform vec2 px,pa;uniform vec3 am;uniform float k,ex,nt;")
R("c+=texture2D(b,v).rgb*.16;c*=ex;","""if(on>.01&&z<26000.){vec3 w=(cm*vec4((v*2.-1.)*cp.zw*z,-z,1.)).xyz;vec2 p=w.xz+sl.xz/max(sl.y,.25)*(2600.-w.y)+dr;float q=texture2D(nb,p/4300.).r*.50+texture2D(nb,mat2(.8,.6,-.6,.8)*p/1900.).g*.32+texture2D(nb,p/690.,1.).r*.18;float lc=dot(c,vec3(.3,.6,.1));c*=mix(vec3(1.),vec3(.24,.30,.41),on*(.35+.65*smoothstep(.02,.20,lc))*smoothstep(.555,.625,q)*(1.-.35*smoothstep(9000.,26000.,z)));}
    c+=texture2D(b,v).rgb*.16;c*=ex;""")
R("ex:{value:1},nt:{value:0}});","ex:{value:1},nt:{value:0},nb:{value:null},cm:{value:cam.matrixWorld},sl:{value:sun},dr:DRI,on:OMN});")
R("return{NL,pr:1,expo(v,n){","return{NL,pr:1,nuages(t){mF.uniforms.nb.value=t},expo(v,n){")
# vent : le tronc plie un peu, les rameaux frémissent
VT="{float hW=length(instanceMatrix[1].xyz),ph=instanceMatrix[3].x*.031+instanceMatrix[3].z*.023,sW=ven.y*(.55+.45*sin(ven.x*.37+ph*1.7))*%s;"
R("s.uniforms.nr=NR3;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nuniform float nr,ete;","s.uniforms.nr=NR3;s.uniforms.ven=VEN;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nuniform vec4 ven;uniform float nr,ete;")
R("'#include <project_vertex>\\nfloat dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);","'"+VT%"position.y"+"float rW=length(position.xz)*hW;vec3 oW=vec3(ven.z,0.,ven.w)*position.y*hW*.011*(1.+.8*sin(ven.x*1.15+ph*9.))+vec3(sin(ven.x*3.1+position.y*23.+ph*40.),.7*sin(ven.x*3.9+position.x*31.+position.y*17.),cos(ven.x*2.7+position.z*29.))*.030*min(rW,2.5);transformed+=transpose(mat3(instanceMatrix))*(oW*sW)/(hW*hW);}\\n#include <project_vertex>\\nfloat dNr=distance(cameraPosition.xz,instanceMatrix[3].xz);")
R("s.uniforms.sai=SAI;s.uniforms.nr=n0;","s.uniforms.sai=SAI;s.uniforms.nr=n0;s.uniforms.ven=VEN;")
R("#include <common>\\nuniform float nr;attribute vec4 bs;","#include <common>\\nuniform float nr;uniform vec4 ven;attribute vec4 bs;")
R("+up*(position.y*1.02-.02)*hh;","+up*(position.y*1.02-.02)*hh+rt*(position.y*position.y*hh*.010*ven.y*sin(ven.x*1.15+bp.x*.28+bp.z*.21));")
# sol minéral de près : gravier fin au lieu de nuages gris ; herbe sans reflet turquoise
R("go*=.55+.55*s1.g+.38*s2.r;","go*=mix(1.02,.55+.55*s1.g+.38*s2.r,.25+.75*smoothstep(15.,80.,dd));{float nk=1.-smoothstep(9.,38.,dd);if(nk>0.){float g0=texture2D(no,p/.47).g,g3=texture2D(no,p.yx/.13).r,g4=texture2D(no,p/1.9).b;go*=mix(1.,(.62+.46*g0+.34*g3)*(.88+.24*g4),nk);go=mix(go,go*vec3(1.09,1.02,.90),nk*step(.60,g3)*.8);}}")
R("a=mix(a,go,mi);","a.b=min(a.b,(a.r+a.g)*.36);a=mix(a,go,mi);")
# pied des arbres en photo enfoncé dans le sol
R("(position.y*1.02-.02)*hh","(position.y*1.055-.055)*hh")
# neige des sapins de près : grain fin, bords fondus, creux bleutés ; mélèzes proches moins citron
R("float nz=texture2D(no,u*.30+vSd*3.1).g*.6+texture2D(no,u*.95+vSd).r*.4;","float nf=texture2D(no,u*3.1+vSd).g,nz=texture2D(no,u*.30+vSd*3.1).g*.40+texture2D(no,u*.95+vSd).r*.32+nf*.28;")
R("smoothstep(.47,.64,nz+(vSd-.5)*.22+lg*.25)","smoothstep(.41,.68,nz+(vSd-.5)*.18+lg*.45)*mix(smoothstep(1.02,.38,abs(vMapUv.x-.167)/.163+(nf-.5)*1.3+(nz-.5)*.7),1.,isL)")
R("diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.92),clamp(sA,0.,.93)","diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.),vec3(1.25,1.12,1.45),(1.-ete)*(1.-isL)*(1.-uPh)),mix(vec3(.50,.58,.72),vec3(.80,.85,.92),smoothstep(.25,.85,sA+(nf-.5)*.5)),clamp(sA,0.,.90)")
R("(.35+1.25*lg/.12)*(sai<.5?vec3(.058,.074,.025)","(.40+.95*min(lg,.2)/.12)*(sai<.5?vec3(.050,.070,.027)")
# mélèzes d'hiver au loin : brun chaud des rameaux nus au lieu du gris bleuté
R("t.a*=mix(1.,1.45,vK.x);}","t.a*=mix(1.,1.45,vK.x);}else{float lw=dot(t.rgb,vec3(.3,.6,.1));t.rgb=mix(t.rgb,mix(vec3(lw),t.rgb,.6)*vec3(1.22,1.03,.83)*(.92+.28*vK.y),vK.x);}")
# murs simples : remontées d'humidité, coulures, nez de dalle à chaque étage
R("diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.7,p.y))*step(-3.,p.y);","""{float hu=.18+.75*texture2D(no,vec2(p.x*.11+id*.31,.37)).r,s1=texture2D(no,vec2(p.x*.42+id*.17,p.y*.022)).g,s2=texture2D(no,p*vec2(.07,.05)+id*.13).b,pr_=1.-smoothstep(.02,.10,e.y),ja=abs(fract(p.y/vG.x+.5)-.5)*vG.x;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.63,.58),(1.-smoothstep(hu*.35,hu,p.y))*step(-3.,p.y)*.55);diffuseColor.rgb*=1.-.09*smoothstep(.46,.80,s1);diffuseColor.rgb*=.88+.26*s2;
   if(p.y>1.){diffuseColor.rgb*=1.-.20*bo(vec2(0.,ja-.10),vec2(1.,.012),e)*pr_;diffuseColor.rgb*=1.+.10*(1.-smoothstep(.085,.10,ja))*pr_;}}""")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("const post=makePost(ren,sc,cam,mobile);","const post=makePost(ren,sc,cam,mobile);post.nuages&&post.nuages(tx.noise);")
open(p,'w',encoding='utf8').write(s)
