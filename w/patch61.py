# Chaussée vue sur les photos de 2026 : enrobé gris clair à gravillons, âges, reprises (rustines.js), peinture usée au grain, hiver mat
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:90],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/roadmesh.js',[
 ("import{rues}from'./rues.js';","import{rues}from'./rues.js';import{rustines,age,TK}from'./rustines.js';"),
 # chaque sommet porte le numéro de la reprise voisine et l'âge de l'enrobé
 ("attribute vec4 aR,aS;varying vec4 vS;').replace('vR=aR;','vR=aR;vS=aS;');","attribute vec4 aR,aS;varying vec4 vS;').replace('vR=aR;','vR=aR;vS=aS;vG=vec2(aG.x,aG.y*.01);').replace('varying vec4 vS;','varying vec4 vS;attribute vec2 aG;varying vec2 vG;');"),
 ("varying vec3 vNw;varying vec4 vS;float gLoc;","varying vec2 vG;varying vec3 vNw;varying vec4 vS;float gLoc;"),
 ("uT:NEI.uT,uVi:VIL});head(s);s.vertexShader","uT:NEI.uT,uVi:VIL,tK:TK});head(s);s.vertexShader"),
 (" /* surface d'un seul tenant : découpe"," const PIE=rustines({RF,q,inside,inQ,surPlace,inV});\n /* surface d'un seul tenant : découpe"),
 ("val[o+7]=ligne(r.ch,r.s,r.hr,r.k);val[o+8]=0;","val[o+7]=ligne(r.ch,r.s,r.hr,r.k);val[o+8]=r.ch;"),
 ("t={pos:[],nor:[],col:[],aR:[],aS:[],idx:[]});const ur=","t={pos:[],nor:[],col:[],aR:[],aS:[],aG:[],idx:[]});const ur="),
 ("const push=(x,y,z,n,a,b)=>{","const push=(x,y,z,n,a,b,ch)=>{t.aG.push(PIE(ch,b[0],a[1],x,z),Math.round(age(ch,b[0])*100));"),
 ("[val[o+5],val[o+6],val[o+7]]);id.set(k,v)}return v};","[val[o+5],val[o+6],val[o+7]],val[o+8]);id.set(k,v)}return v};"),
 ("[val[c+5],val[c+6],val[c+7]]})());id.set(k,v);return v};","[val[c+5],val[c+6],val[c+7]]})(),val[(val[a]<0?a:b)+8]);id.set(k,v);return v};"),
 ("g.setAttribute(k,new T.Float32BufferAttribute(a,n));const coupeT=","g.setAttribute(k,new T.Float32BufferAttribute(a,n));if(t.aG)g.setAttribute('aG',new T.Int16BufferAttribute(t.aG,2));const coupeT="),
 # matière
 ("vec3 n0=texture2D(no,vP.xz/63.).rgb,n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb;\n // la distance","vec3 n0=textureLod(no,vP.xz/63.,3.).rgb,n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb;\n // la distance"),
 ("vec3 as=goudC(vP.xz,vR.y,vS.x,max(hr,W*lot),ok,dd,vS.w>.5?.34:.20,no,g,lis,hh);\n as*=vec3(1.24,1.20,1.13);","vec3 as=goudC(vP.xz,vR.y,vS.x,max(hr,W*lot),ok,lot,dd,vG.y,vG.x,n0,n1,n2,n3,g,lis,hh);float neu=1.-smoothstep(-.6,-.4,vG.y);"),
 ("peinC(vR.y,vS.x,hr,vS.z,vR.x,dd,hh,n3,no)*(1.-smoothstep(0.,.02,max(vR.w,0.))):0.;as=mix(as,vec3(.60,.605,.595)*(.82+.3*hh),pt);","peinC(vR.y,vS.x,hr,vS.z,vR.x,dd,hh,neu-.35*clamp(vG.y,0.,1.),n2,n3)*(1.-smoothstep(0.,.02,max(vR.w,0.))):0.;as=mix(as,vec3(.575,.562,.525)*(.86+.16*n2.g+.12*hh),pt);"),
 # la voie change au milieu d'une maille quand l'écart à l'axe saute aussi
 ("*step(max(vR.w,0.),.02)*step(.9,W);","*step(max(vR.w,0.),.02)*step(.9,W)*step(length(vec2(dFdx(vR.y),dFdy(vR.y))),lp*1.35+.0005);"),
 # tampons : tirage par tronçon seulement (la largeur varie d'un pixel à l'autre : points isolés)
 ("h0=fract(sin(ce*91.7+vS.y*13.)*4375.5),","h0=fract(sin(ce*91.7+4.1)*4375.5),"),
 # tampons : fonte rouillée ou grise, scellée dans un carré de béton ou une couronne d'enrobé
 ("vec3 fo=vec3(.082,.078,.074)*(.75+.55*dm)*(.8+.4*n3.g);as=mix(as,as*.82,1.-smoothstep(.56,.56+pp,r));as=mix(as,fo,1.-smoothstep(.33,.33+pp,r));as*=1.-.6*(1.-smoothstep(.008,.008+pp,abs(r-.335)));}}",
  "float h2=fract(h0*7.3);vec3 fo=mix(vec3(.128,.092,.080),vec3(.122,.117,.110),step(.45,h2))*(.80+.42*dm)*(.8+.4*n3.g);if(h2<.30){float c2=max(abs(sx),abs(vR.y-(h0>.5?.36:-.36)*hr))+(n3.b-.5)*.02;as=mix(as,vec3(.262,.250,.228)*(.82+.30*n3.g),1.-smoothstep(.46,.46+pp,c2));}else if(h2<.75)as=mix(as,as*.86,1.-smoothstep(.50,.50+pp,r+(n3.g-.5)*.16));as=mix(as,fo,1.-smoothstep(.33,.33+pp,r));as*=1.-.5*(1.-smoothstep(.006,.006+pp,abs(r-.335)));}}"),
 # petites rues : névé tassé par plaques entre les traces de roues
 ("bare=mix(mix(.56+.34*rou,.90+.10*rou,two),.70,lot)","bare=mix(mix(.56+.34*rou,.90+.10*rou,two)-two*(1.-smoothstep(2.5,2.8,hr))*(1.-rou)*(.05+.27*smoothstep(.40,.62,n1.r*.6+n2.b*.4)),.70,lot)"),
 # hiver : bitume mouillé sombre et mat dans les traces, plaques séchées blanchies par le sel, névé tassé entre les roues
 ("float fil=ok>.5?texture2D(no,vec2(vR.y*.21,vS.x*.019)).r*.6+texture2D(no,vec2(vR.y*.63+.3,vS.x*.047)).g*.4:n1.r;","float fil=.5;if(ete<.5)fil=ok>.5?texture2D(no,vec2(vR.y*.15,vS.x*.036)).r*.55+texture2D(no,vec2(vR.y*.40+.3,vS.x*.12)).g*.45:n1.r*.55+n2.g*.45;"),
 (" as=mix(as,vec3(.27,.268,.262)*(.8+.4*hh),smoothstep(.35,.75,fil*.7+n0.b*.35)*.32*(1.-ete)*(1.-.7*rou)); // voile de sel\n gWet=smoothstep(.42,.70,fil*.5+rou*.30+n1.b*.15)*(1.-gSnow)*(1.-ete)*(1.-ac*.6)*(1.-gv);as*=1.-.38*gWet;",
  " if(ete<.5){float hu=smoothstep(.42,.58,fil*.30+n1.g*.32+n2.r*.16+rou*.20+(n3.g-.5)*.12-(hh-.46)*.30);as=mix(as,vec3(.335,.330,.322)*(.78+.44*n3.g),(1.-hu)*(.10+.56*smoothstep(.32,.70,n1.r*.45+n2.g*.35+n3.r*.20))*mix(1.05,.38,smoothstep(.36,.58,hh))*(1.-gv)*(1.-ac*.6));gWet=hu*(1.-gSnow)*(1.-ac*.6)*(1.-gv);as*=1.-.46*gWet;}else gWet=0.;"),
 ("pow(max(dot(normal,Hh),0.),mix(22.,140.,gWet))*mix(.045,1.0,gWet)*L","pow(max(dot(normal,Hh),0.),mix(16.,mix(46.,140.,mou),gWet))*mix(.030,mix(.20,1.0,mou),gWet)*L"),
 ("*F*mix(.05,.50,gWet)*(1.-gSnow);}","*F*mix(.05,mix(.30,.50,mou),gWet)*(1.-gSnow);}"),
 ("gG=g*(1.-gWet*.7)*(1.-gSnow*.8);","gG=g*(1.-gWet*.7)*(1.-gSnow*.8)*mix(.55,1.,ete);"),
 # peinture posée (passages, places, stops) : même usure au grain
 ("paint.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise}","paint.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{tK:TK,no:{value:tx.noise}"),
 ("'#include <common>\\nvarying vec3 vNw;'+NZ).replace('#include <map_fragment>',`","'#include <common>\\nvarying vec3 vNw;'+NZ+SOL).replace('#include <map_fragment>',`"),
 ("n3=texture2D(no,vP.xz/1.13).rgb,n4=texture2D(no,vP.zx/.31).rgb;\n diffuseColor.rgb=vec3(.62,.625,.62)*(.8+.35*n3.b);diffuseColor.a=smoothstep(.70,.40,n1.r*.3+n2.g*.35+n3.r*.35)*(.55+.5*n4.g)*(1.-smoothstep(170.,420.,dd))*.9;",
  "n3=texture2D(no,vP.xz/1.13).rgb;float hh=texture2D(tG,vP.xz/1.5).b,al=abs(vR.x),px=max(dd*.0011,.0025);\n diffuseColor.rgb=vec3(.575,.562,.525)*(.86+.16*n2.g+.12*hh);diffuseColor.a=peinU(.56+vR.y+(n2.r-.5)*.26+(n1.r-.5)*.18,hh,n3,dd)*(1.-smoothstep(-px,px*.5,al-vR.z+(hh-.5)*.022+(n3.b-.5)*.014))*(1.-smoothstep(170.,420.,dd))*mix(vR.w,1.,ete);"),
 ("strip=(pts,w,te)=>{","strip=(pts,w,te,us=0,hi=.7)=>{"),
 ("const X=p[0]+nx*w*s/2,Z=p[1]+nz*w*s/2;pt.pos.push(X,q(X,Z).y+.018,Z);","const o=w/2+.02,X=p[0]+nx*o*s,Z=p[1]+nz*o*s,r=q(X,Z),A=age(r.ch,r.s),nf=A<-.5?.17:us-.07*Math.max(0,A);pt.pos.push(X,r.y+.018,Z);"),
 ("pt.aR.push(0,0,0,0)}if(i)pt.idx.push(k-2","pt.aR.push(s*o,nf,w/2,hi)}if(i)pt.idx.push(k-2"),
 ("strip(l,.11);","strip(l,.10,null,-.05,.12);"),
 ("litAt,walk,RUE,cross});signaux(","litAt,walk,RUE,cross,tx});signaux("),
])
# cours et parkings peints sur le terrain : même enrobé que la chaussée
rem('v8/gfx.js',[
 ("vec3 as=mix(vec3(.140,.138,.134),vec3(.196,.191,.182),clamp(g1.g*.8+g0.r*.4-.12,0.,1.))*(1.+pr*((g2.g-.5)*.34+(g3.r-.5)*.30))*(.90+.20*g0.b);","vec3 as=mix(vec3(.172,.166,.157),vec3(.226,.217,.204),clamp(g1.g*.8+g0.r*.4-.12,0.,1.))*(1.+pr*((g2.g-.5)*.60+(g3.r-.5)*.46))*(.90+.20*g0.b);"),
 # une cour goudronnée est lisse : sans le relief froissé des prés
 ("varying vec3 vN2;uniform sampler2D ov,","varying vec3 vN2;float gCo=0.;uniform sampler2D ov,"),
 ("c=mix(c,as,k);}","c=mix(c,as,k);gCo=k;}"),
 ("wn=normalize(wn+vec3(-t.x,0.,-t.y));gW=wn;","wn=normalize(wn+vec3(-t.x,0.,-t.y)*(1.-.88*gCo));gW=wn;"),
])
