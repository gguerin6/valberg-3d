# bourg de Valberg, l'été : l'accotement d'une route est goudronné là où la photo aérienne montre du goudron (cours, parkings au bord de la rue) ; plus de liseré d'herbe entre la chaussée et la cour
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R("Object.assign(s.uniforms,SE.un());head(s);","Object.assign(s.uniforms,SE.un(),{vl0:{get value(){return SE.z[0]||VIDE}},uV0:{get value(){return LYR.uV.value[0]}}});head(s);")
R("export function roadMats(tx,LYR){","const VIDE=new T.DataTexture(new Uint8Array(4),1,1);VIDE.needsUpdate=true;\nexport function roadMats(tx,LYR){")
R("varying vec4 vS;float gLoc;vec2 gG;'+SOLVO","varying vec4 vS;float gLoc;vec2 gG;uniform sampler2D vl0;uniform vec4 uV0;'+SOLVO")
i=s.index("float dd=length(vViewPosition),W=vR.z");j=s.index("export",i) if "export" in s[i:] else len(s)
t=s[i:j];k=t.index("' : 'if(ete>.5&&vS.w>.01)") if "' : 'if(ete>.5&&vS.w>.01)" in t else -1
t=t.replace("if(ete>.5&&vS.w>.01)","if(ete>.5&&@@>.01)").replace(".8*vS.w*(1.-lot)",".8*@@*(1.-lot)").replace("vS.w","sW").replace("@@","vS.w")
s=s[:i]+"float sW=vS.w;{vec2 q=(vP.xz-uV0.xy)/uV0.zw;if(ete>.5&&min(q.x,q.y)>.01&&max(q.x,q.y)<.99)sW=max(sW,smoothstep(.60,.82,textureLod(vl0,q,0.).r));}\n "+t+s[j:]
open(p,'w',encoding='utf8',newline='\n').write(s)
# voitures au bord d'une rue retirées : contre un mur (D9), traversée par un poteau (H5)
p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R("[-1312,-1657,8]].some(","[-1312,-1657,8],[-826.3,-811.5,5.6],[-1518.8,-1795.4,5.6]].some(")
open(p,'w',encoding='utf8',newline='\n').write(s)
# arbres placés à la main d'après photo : gardés même devant un panneau
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("const put=(x,z,h,la,k,wd)=>{if(cache(x,z)||","const put=(x,z,h,la,k,wd,mi)=>{if(!mi&&cache(x,z)||")
R("put(x,z,h,l,0,lg?-lg:h>9?1.25:1)","put(x,z,h,l,0,lg?-lg:h>9?1.25:1,1)")
open(p,'w',encoding='utf8',newline='\n').write(s)
