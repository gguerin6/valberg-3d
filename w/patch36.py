# fluidité : aucun gel en cours de jeu (shaders jamais attendus, préparation par petites tranches)
import os
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
# moteur three.js : un programme pas encore prêt fait passer l'objet, au lieu d'arrêter le jeu pour l'attendre
ouvre('v8/node_modules/three/build/three.module.js')
import re
s=re.sub(r'\n\t\t\tif \( _this\.patient[^\n]*\n','',s).replace('\n\t\t\tif ( program === null ) return;\n','')
if 1:
    r("program = getProgram( material, scene, object );\n\n\t\t\t}\n","program = getProgram( material, scene, object );\n\n\t\t\t}\n\n\t\t\tif ( _this.patient === true && program.pret !== true ) { if ( program.vu !== info.render.frame ) { program.vu = info.render.frame; const t = performance.now(); if ( t - ( _this.debutQ || 0 ) > 14 ) { _this.debutQ = t; _this.quota = 5; } if ( _this.quota > 0 && program.isReady() ) { program.getUniforms(); program.getAttributes(); program.pret = true; } _this.quota -= performance.now() - t; } if ( program.pret !== true ) { _this.attente ++; return null; } }\n")
    r("const program = setProgram( camera, scene, geometry, material, object );","const program = setProgram( camera, scene, geometry, material, object );\n\n\t\t\tif ( program === null ) return;\n")
    ferme()
ouvre('v8/app.js')
r("ren.shadowMap.enabled=true;","ren.shadowMap.enabled=true;ren.debug.checkShaderErrors=!!window.__verif;")
r("fige,prechauffe,attends,plusTard}from'./allege.js';","fige,prechauffe,attends,plusTard}from'./allege.js';import{regle,prepare,images,so,ombres as ombres_,decor}from'./doux.js';")
r("import{BB,P,W,H,NX,NY,NF,FAR,D,PA,RN,LL,TREES,IMG,load,fine,picture,gray}","import{BB,P,W,H,NX,NY,NF,FAR,D,PA,RN,LL,TREES,IMG,load,fine,planche,photoEt,gray}")
r("};chauffe();post.chauffe();","};prechauffe(ren,sc,cam,RTx,[ski.man]);post.chauffe();")
r("await attends(ren,15000);","ren.patient=true;ren.attente=0;regle({ren,sc,cam,cible:RTx,lum:[hl,dl,dl.target]});ombres_(sc);await attends(ren,15000);")
# photos du sol des villages : décodage et copie de calcul hors du fil principal
a=s.index("try{const im=await picture(`photo${i}.webp`)");b=s.index("LYR.uV.value[i].set(p.x0",a)
s=s[:a]+"try{const[im,q]=await photoEt(`photo${i}.webp`),t=layer(im,mobile?2048:4096,true);await images([t]);LYR['v'+i].value=t;(O.solV??=[]).push({x:p.x0,z:p.z0,w:p.x1-p.x0,h:p.z1-p.z0,W:q.w,H:q.h,d:q.d});"+s[b:]
# le décor pas encore vu est envoyé pendant les temps morts, avant qu'on tourne la tête
r("plusTard(ren,sc,cam,RTx);","plusTard(ren,sc,cam,RTx);setTimeout(()=>decor([G.trees,G.builds,G.roads,G.deco,G.lifts,G.water,...sc.children.filter(o=>o.isMesh&&(o.renderOrder===2||o.renderOrder===3))]),4000);")
# l'été se construit et s'envoie par tranches pendant que l'hiver continue de tourner
r("const t=new T.Texture(i);t.flipY=false;t.generateMipmaps=false;","const t=new T.Texture(i);t.flipY=false;if(i.close)t.onUpdate=()=>{i.close();t.onUpdate=null};t.generateMipmaps=false;")
r("im=await Promise.all([...n.map(k=>picture(k+'.webp')),photos()])","im=await Promise.all([...n.map(k=>planche(k+'.webp',/ombre|loin|gari/.test(k))),photos()])")
r("EH=decorEte({J:EJ","EH=await decorEte({J:EJ");r("sc.add(EH.G);ski.E=EH;","EH.G.visible=false;sc.add(EH.G);ski.E=EH;")
r("picture('env.webp')]);ski.initMoto(","planche('env.webp',1)]);await ski.initMoto(")
r("TR.dans(x,z)&&(!!TR.A.pr(x,z,TR.HW+1.2)||!!TR.B.pr(x,z,2.6))}","TR.dans(x,z)&&(!!TR.A.pr(x,z,TR.HW+1.2)||!!TR.B.pr(x,z,2.6));\n const{on}=EL;await images([on.sh,on.far,on.a1,on.s1,on.g1,on.a2,on.s2,on.g2]);await prepare(...G.ete||[],EH.G,TR.G,...ski.MO.objets)}")
ferme()
# petites machines : carte d'ombre de 2048, puis une image sur deux et bords lissés deux fois au lieu de quatre
ouvre('v8/gfx.js')
r("   ao(v){aoV=v;aoN=0},render(){const au=ren.shadowMap.autoUpdate;","   eco(n){pasO=n>1?2:1;OMT(n?2048:0);const s=n>1?2:4;if(rt.samples!==s){rt.samples=s;rt.dispose()}},\n   ao(v){aoV=v;aoN=0},render(){const au=ren.shadowMap.autoUpdate;if(pasO>1&&++tO%pasO)ren.shadowMap.autoUpdate=false;")
r("let aoV=1,aoN=0;","let aoV=1,aoN=0,pasO=1,tO=0;const OMT=n=>sc.userData.ombre&&sc.userData.ombre(n);")
ferme()
ouvre('v8/app.js')
r("ao:v=>post.ao&&post.ao(v)}","ao:v=>post.ao&&post.ao(v),eco:n=>post.eco&&post.eco(n)}")
ferme()
ouvre('v8/app.js')
r("let shS=0;function lightTo(","{const o=dl.shadow,n0=o.mapSize.x;sc.userData.ombre=n=>{n=Math.min(n||n0,n0);if(o.mapSize.x===n)return;o.mapSize.set(n,n);if(o.map){o.map.dispose();o.map=null}}}\nlet shS=0;function lightTo(")
ferme()
