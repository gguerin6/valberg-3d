import{bord,estTrot}from'./bords.js';import{SE,SOLVO}from'./solete.js';import{DALG,ZEBRES}from'./place_sol.js';import{inQ}from'./zoneq.js';import{releve}from'./be_abords.js';import{zone as zoneR}from'./rampe.js';import{rues}from'./rues.js';import{rustines,age,TK}from'./rustines.js';import{ruelles,surPlace}from'./ruelles.js';import{PA}from'./data.js';import{batiBords,ligne,ILOT}from'./bords.js';import{signaux}from'./signal.js';import{PAN}from'./rues_data.js';import{solsTex,SOL,UNSOL,VIL}from'./sols.js';import{NEIGE,NEI,LUN}from'./gfx.js';import*as T from'three';import{sun,ETE,JR,MOU,NEV}from'./gfx.js';
const NB=`precision highp sampler2DArray;uniform sampler2DArray mn;uniform sampler2D tr;uniform vec4 uT;
#define PASN ${matchMedia('(pointer:coarse)').matches?6:12}
`+NEIGE;
const NZ=`varying vec3 vP;varying vec4 vR;uniform sampler2D no,sn;uniform vec3 sunD;uniform mat3 normalMatrix;uniform float ete,mou,nev;float gWet,gSnow;`+JR;
const head=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aR;varying vec3 vP;varying vec4 vR;varying vec3 vNw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vR=aR;vNw=normal;')};
const VIDE=new T.DataTexture(new Uint8Array(4),1,1);VIDE.needsUpdate=true;
export function roadMats(tx,LYR){
 // chaussée : enrobé, reprises, fissures, accotement en grave, peinture, sel, neige tassée vers les bords
 const route=bord=>{const road=new T.MeshLambertMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:bord?-1:-1.5,polygonOffsetUnits:bord?-2:-3,transparent:!!bord,depthWrite:!bord,side:bord?T.DoubleSide:T.FrontSide});road.customProgramCacheKey=()=>'route'+(bord?1:0);
 road.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV,mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL,tK:TK});Object.assign(s.uniforms,SE.un(),{vl0:{get value(){return SE.z[0]||VIDE}},uV0:{get value(){return LYR.uV.value[0]}}});head(s);s.vertexShader=s.vertexShader.replace('attribute vec4 aR;','attribute vec4 aR,aS;varying vec4 vS;').replace('vR=aR;','vR=aR;vS=aS;vG=vec2(aG.x,aG.y*.01);').replace('varying vec4 vS;','varying vec4 vS;attribute vec2 aG;varying vec2 vG;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;varying vec3 vNw;varying vec4 vS;float gLoc;vec2 gG;uniform sampler2D vl0;uniform vec4 uV0;'+SOLVO+NZ+SOL+NB+DALG).replace('#include <map_fragment>',`
 float sW=vS.w;{vec2 q=(vP.xz-uV0.xy)/uV0.zw;if(ete>.5&&min(q.x,q.y)>.01&&max(q.x,q.y)<.99)sW=max(sW,smoothstep(.60,.82,textureLod(vl0,q,0.).r));}
 float dd=length(vViewPosition),W=vR.z,al=abs(vR.y),hr=mix(vS.y,W,sW),lot=max(1.-smoothstep(.2,1.1,W),clamp(-vR.w*1.5,0.,1.)*smoothstep(-.15,.15,al-hr));
 vec3 n0=textureLod(no,vP.xz/63.,3.).rgb,n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb;
 // la distance le long de la voie saute d'une rue à l'autre : on la reconnaît à sa pente
 float ls=length(vec2(dFdx(vS.x),dFdy(vS.x))),lp=length(vec2(length(dFdx(vP.xz)),length(dFdy(vP.xz)))),ok=step(ls,lp*1.35+.0005)*step(max(vR.w,0.),.02)*step(.9,W)*step(length(vec2(dFdx(vR.y),dFdy(vR.y))),lp*1.35+.0005);
 float lis,hh;vec2 g;vec3 as=goudC(vP.xz,vR.y,vS.x,max(hr,W*lot),ok,lot,dd,vG.y,vG.x,n0,n1,n2,n3,g,lis,hh);float neu=1.-smoothstep(-.6,-.4,vG.y);
 float rLoc=1.-smoothstep(30.,58.,distance(vP.xz,vec2(1506.,-1002.)));gLoc=rLoc;as=mix(as,as*vec3(1.05,.975,.87),rLoc);if(ete>.5)as*=mix(mix(mix(vec3(.755,.75,.745),vec3(.80,.795,.785),clamp(vG.y,0.,1.)),vec3(1.24,1.21,1.12),neu),vec3(1.),rLoc);
 float x=abs(al-step(2.0,hr)*hr*.5)-.74,rou=exp(-x*x/.14)*(1.-lot);rou=mix(rou,.55,max(vR.w,0.));rou=mix(.5,rou,1.-smoothstep(45.,190.,dd));
 float pt=ok>.5?peinC(vR.y,vS.x,hr,vS.z,vR.x,dd,hh,neu-.35*clamp(vG.y,0.,1.),n2,n3)*(1.-smoothstep(0.,.02,max(vR.w,0.))):0.;as=mix(as,vec3(.575,.562,.525)*(.86+.16*n2.g+.12*hh),pt);
 if(ok>.5&&sW>.5&&hr>1.7&&dd<120.){float ce=floor(vS.x/41.),h0=fract(sin(ce*91.7+4.1)*4375.5),sx=vS.x-ce*41.-6.-28.*h0,r=length(vec2(sx,vR.y-(h0>.5?.36:-.36)*hr)),pp=max(dd*.0012,.003);if(r<.62){vec2 f=fract(vec2(sx,vR.y)/.058)-.5;float dm=mix(.5,step(length(f),.33),1.-smoothstep(4.,12.,dd));float h2=fract(h0*7.3);vec3 fo=mix(vec3(.128,.092,.080),vec3(.122,.117,.110),step(.45,h2))*(.80+.42*dm)*(.8+.4*n3.g);if(h2<.30){float c2=max(abs(sx),abs(vR.y-(h0>.5?.36:-.36)*hr))+(n3.b-.5)*.02;as=mix(as,vec3(.262,.250,.228)*(.82+.30*n3.g),1.-smoothstep(.46,.46+pp,c2));}else if(h2<.75)as=mix(as,as*.86,1.-smoothstep(.50,.50+pp,r+(n3.g-.5)*.16));as=mix(as,fo,1.-smoothstep(.33,.33+pp,r));as*=1.-.5*(1.-smoothstep(.006,.006+pp,abs(r-.335)));}}
 // accotement : grave tassée, gagnée par l'herbe
 float ac=smoothstep(-.10,.10,al-hr+(n3.g-.5)*.34+(n2.r-.5)*.22)*(1.-lot)*(1.-max(vR.w,0.))*(1.-sW);
 vec2 g2=vec2(0.);if(ac>.004||${bord?1:0}==1){float o2,h2;vec3 gr;if(ete>.5)gr=accoE(vP.xz,dd,${bord?'max(-vR.x,0.)+max(W-vS.y,0.)*(1.-min(vS.z*2.5,1.))':'al-hr'},abs(normalize(vNw).y),n3,no,g2);else{gr=terreC(vP.xz,9.,0.,dd,no,g2,o2,h2);gr=mix(gr,vec3(dot(gr,vec3(.33))),.45)*.92;}
  
  as=mix(as,gr,ac);g=mix(g*.55,g2,ac);lis*=1.-ac;}
 ${bord?'':'if(ete>.5&&vS.w>.01){float e=al-W+.05+(n3.g-.5)*.34+(n2.r-.5)*.16+(texture2D(no,vP.xz/.37).r-.5)*.12;as=mix(as,vec3(.160,.151,.134)*(.55+.9*hh),.8*vS.w*(1.-lot)*(1.-max(vR.w,0.))*smoothstep(-.015,.03,e));}'}
 float gv=step(3700.,vP.x)*step(vP.z,-1800.)*(1.-smoothstep(1.9,3.3,W+(n3.g-.5)*1.1+(n2.r-.5)*.9)),gvo=.5;
 // route empierrée puis chemin de terre d'Ars
 if(gv>.01){float ch=1.-smoothstep(1.36,1.50,W),o3,h3;vec2 g3;vec3 te=terreC(vP.xz,vR.y,ch,dd,no,g3,o3,h3);gvo=o3;float mi=(1.-smoothstep(.16,.42,al+(n3.r-.5)*.35))*smoothstep(mix(.52,.32,ch),mix(.68,.50,ch),n2.g*.6+n3.b*.4),bo=1.-smoothstep(.05,.50,vR.x+(n2.r-.5)*.45+(n3.g-.5)*.35);vec3 he=mix(vec3(.080,.092,.034),vec3(.160,.158,.062),n2.g*.6+n3.b*.5)*(.52+.62*n3.g+.42*texture2D(no,vP.zx/.19).r);as=mix(as,mix(te,he,max(mi*.9,bo)*ete),gv);g=mix(g,g3,gv);lis*=1.-gv;}
 if(ete>.5)dalles(as,vP.xz,dd,n2);
 // neige : bandes le long de la chaussée, là où les roues ne passent pas
 float fil=.5;if(ete<.5)fil=ok>.5?texture2D(no,vec2(vR.y*.15,vS.x*.036)).r*.55+texture2D(no,vec2(vR.y*.40+.3,vS.x*.12)).g*.45:n1.r*.55+n2.g*.45;
 float two=smoothstep(2.0,2.4,hr),bare=mix(mix(.56+.34*rou,.90+.10*rou,two)-two*(1.-smoothstep(2.5,2.8,hr))*(1.-rou)*(.05+.27*smoothstep(.40,.62,n1.r*.6+n2.b*.4)),.70,lot)+.10*max(vR.w,0.),e=1.-smoothstep(.05,.80,vR.x+(n2.r-.5)*.7+(n3.g-.5)*.4),ho=smoothstep(-.35,.65,al-hr+(n2.g-.5)*.8)*(1.-lot)*(1.-max(vR.w,0.))*(1.-sW);
 float cov=(1.-bare)*.95+(fil*.62+n2.g*.22+n3.r*.16)*.72+e*.55+ho*.42-.05-rLoc*(.40-.16*e);cov*=1.-ete;cov+=nev*(.10+.16*(1.-rou));gSnow=smoothstep(.54,.70,cov+(hh-.5)*.10);gSnow=mix(gSnow,max(gSnow,(1.-ete)*smoothstep(.12,.5,1.-gvo*.75+n3.g*.3)),gv);
 float slush=smoothstep(.40,.58,cov)*(1.-gSnow)*(1.-gv);
 if(ete<.5){float hu=smoothstep(.42,.58,fil*.30+n1.g*.32+n2.r*.16+rou*.20+(n3.g-.5)*.12-(hh-.46)*.30);as=mix(as,vec3(.335,.330,.322)*(.78+.44*n3.g),(1.-hu)*(.10+.56*smoothstep(.32,.70,n1.r*.45+n2.g*.35+n3.r*.20))*mix(1.05,.38,smoothstep(.36,.58,hh))*(1.-gv)*(1.-ac*.6));gWet=hu*(1.-gSnow)*(1.-ac*.6)*(1.-gv);as*=1.-.46*gWet;}else gWet=0.;{float fl=smoothstep(.42,.62,n1.g*.5+n2.r*.35+rou*.18);gWet=max(gWet,mou*(.40+.60*fl)*(1.-gSnow));as*=1.-.45*mou*(1.-gSnow);}
 gWet=max(gWet,lis*.45);
 vec3 sc=mix(vec3(.62,.65,.70),vec3(.84,.87,.92),clamp(n2.b*.5+n3.r*.5+e*.35,0.,1.));sc*=1.-.14*rou*(1.-e);sc=mix(sc,vec3(.50,.485,.46),.30*rou*two);
 diffuseColor.rgb=mix(as,vec3(.27,.275,.28)*(.65+.7*hh),slush*.70);diffuseColor.rgb=mix(diffuseColor.rgb,sc*(.90+.16*hh),gSnow);gG=g*(1.-gWet*.7)*(1.-gSnow*.8)*mix(.55,1.,ete);gO=vec2(0.);gSh=gAo=1.;gCav=vec3(1.);gDa=0.;
 if(gSnow>.03&&dd<400.){vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,vec3(0.,1.,0.));
  // passages de roues : neige tassée et sculptures de pneus
  float tas=rou*(1.-e)*step(.9,W);gO*=mix(.75,.25,tas);if(ok>.5&&dd<16.&&tas>.2){float q=al-step(2.0,hr)*hr*.5;q=abs(q)-.74;float ch=sin((vS.x+abs(q)*.8)*6.28318/.052)*smoothstep(.13,.09,abs(q));gCav*=1.+ch*.085*(1.-smoothstep(5.,16.,dd));}
  // parkings : anciennes traces de roues, courbes comme les manœuvres
  if((W<.9||lot>.9)&&dd<140.){float f0=textureLod(no,vP.xz/47.,3.).g;vec2 gr=vec2(textureLod(no,(vP.xz+vec2(1.,0.))/47.,3.).g,textureLod(no,(vP.xz+vec2(0.,1.))/47.,3.).g)-f0;float gl=max(length(gr),.004),q=1e3;for(int i=0;i<4;i++)q=min(q,abs(abs(f0-.34-.10*float(i))/gl-.74));float t=1.-smoothstep(.09,.13,q);gCav*=1.-.16*t;gO*=1.-.5*t;gO+=gr/gl*smoothstep(.06,.11,q)*(1.-smoothstep(.12,.19,q))*.5;}
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*gCav,gSnow);gSnow*=1.-smoothstep(.55,.9,uT.w>0.?textureLod(tr,vP.xz*uT.x,1.).b*gWt*(1.-smoothstep(.55,.85,cov)):0.)*.5;}
 {float ra=abs(normalize(vNw).y);if(ra<.93+(n2.r-.5)*.03+(n3.g-.5)*.03)discard;}
 ${bord?'float dh=-vR.x;diffuseColor.a=(1.-smoothstep(mix(.25,.95,ete),mix(1.25,2.05,ete),dh+(n2.r-.5)*1.1+(n3.g-.5)*.6))*smoothstep(0.,.02,dh+.02);if(diffuseColor.a<.01)discard;':''}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 a=gG*.75*(1.-smoothstep(12.,70.,dd))-gO*.9*gSnow;vec3 N=vNw.y<0.?-vNw:vNw;gW=normalize(N+vec3(-a.x,0.,-a.y));normal=normalize(normalMatrix*gW);}`)
  .replace('#include <opaque_fragment>',`
 ${LUN('gSnow')}
 {vec3 V=normalize(vViewPosition),S=normalize((viewMatrix*vec4(sunD,0.)).xyz),Hh=normalize(V+S);float L=clamp(reflectedLight.directDiffuse.g*6.,0.,1.),F=pow(1.-max(dot(normal,V),0.),5.);
 outgoingLight+=vec3(1.,.92,.80)*pow(max(dot(normal,Hh),0.),mix(16.,mix(46.,140.,mou),gWet))*mix(.030,mix(.20,1.0,mou),gWet)*L*soC(sunD)*(1.-gSnow)+vec3(.42,.56,.78)*jrF(sunD)*F*mix(.05,mix(.30,.50,mou),gWet)*(1.-gSnow);}
#include <opaque_fragment>`)};return road},road=route(0),bord=route(1);
 // congères
 const bank=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide});
 bank.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL,no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;uniform sampler2D tT;'+NZ+NB).replace('#include <map_fragment>',`
 float dd=length(vViewPosition);vec3 Nb=normalize(vNw);if(Nb.y<0.)Nb=-Nb;vec3 aN=abs(Nb);bool lx=aN.x>aN.z,ve=Nb.y<.76+.10*sin(vP.x*7.1+vP.z*5.3+vP.y*9.);vec3 dA=dFdx(vP),dB=dFdy(vP);vec2 pq=ve?(lx?vP.zy:vP.xy):vP.xz,eA=ve?(lx?dA.zy:dA.xy):dA.xz,eB=ve?(lx?dB.zy:dB.xy):dB.xz;vec3 n2=texture2D(no,vP.xz/5.1).rgb,n3=textureGrad(no,pq/.9,eA/.9,eB/.9).rgb,n4=textureGrad(no,pq.yx/.23,eA.yx/.23,eB.yx/.23).rgb;
 // le bourrelet s'émiette là où il s'amincit
 if(vR.y<(n3.g*.5+n4.r*.5-.36)*.10*(1.-smoothstep(50.,140.,dd)))discard;
 // blanc cassé dessus, gris-brun sali au pied et du côté de la route, gravillons
 float d=smoothstep(.05,1.,vR.x*1.05+(n2.r-.5)*.55+(n3.g-.5)*.40+(n4.g-.5)*.25)*smoothstep(0.,.2,vR.x);diffuseColor.rgb=mix(vec3(.885,.895,.915),mix(vec3(.58,.56,.53),vec3(.40,.38,.355),n3.b),d*.70)*(.92+.14*n3.r);
 if(dd<16.)diffuseColor.rgb*=1.-.42*smoothstep(.70,.80,textureGrad(no,pq/.085,eA/.085,eB/.085).g)*smoothstep(.12,.7,vR.x)*(1.-smoothstep(7.,16.,dd));
 vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,Nb);
 {float pr=1.-smoothstep(18.,90.,dd),mt=smoothstep(.02,.24,vR.y);vec2 g1=gx1,g2=gx2;gx1=eA;gx2=eB;vec3 b1=nn(2.,pq,1.35);gx1=eA.yx;gx2=eB.yx;vec3 b2=nn(2.,pq.yx,.46);gx1=g1;gx2=g2;vec2 sl=(b1.rg*.46+b2.gr*.24*pr)*(1.-.55*vR.z);if(ve)sl=(lx?vec2(0.,1.):vec2(1.,0.))*sl.x-normalize(Nb.xz+1e-4)*sl.y;gO=mix(gO,gO*.35+sl,mt);gCav*=mix(1.,.86+.18*b1.b,mt);}diffuseColor.rgb*=gCav;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 gW=normalize(Nb+vec3(gO.x,0.,gO.y));normal=normalize(normalMatrix*gW);`).replace('#include <opaque_fragment>',`${LUN('(1.-vR.x*.8)')}
#include <opaque_fragment>`)};
 // peinture usée
 const paint=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-8});
 paint.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{tK:TK,no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;'+NZ+SOL).replace('#include <map_fragment>',`
 float dd=length(vViewPosition);vec3 n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb;float hh=texture2D(tG,vP.xz/1.5).b,al=abs(vR.x),px=max(dd*.0011,.0025);
 diffuseColor.rgb=vec3(.575,.562,.525)*(.86+.16*n2.g+.12*hh);diffuseColor.a=peinU(.56+vR.y+(n2.r-.5)*.26+(n1.r-.5)*.18,hh,n3,dd)*(1.-smoothstep(-px,px*.5,al-vR.z+(hh-.5)*.022+(n3.b-.5)*.014))*(1.-smoothstep(170.,420.,dd))*mix(vR.w,1.,ete);`)};
 return{road,bord,bank,paint}}

import{MOB}from'./mobilier.js';
import{TRAITS,COULEURS}from'./parvis.js';
export function buildRoads({RF,O,sc,G,tx,hAt,P,inside,rnd,mobile,dummy,paintG,mergeGeometries,parkSpots,W,H,RN,litAt,shade,LYR}){
 const M=roadMats(tx,LYR),ST=mobile?2:1.5,q=RF.q;
 const vil=[[...O.places[0].p,1150],[...O.places[1].p,520],[...O.places[2].p,560]],_v=[...vil,[1560,-960,330]].forEach((v,i)=>VIL.value[i].set(v[0],v[1],v[2]*.8)),inL=(x,z)=>x>575&&x<1935&&z>-1335&&z<-277,bd2=(x,z)=>{let d=1e9;for(const b of O.builds){const p=b.r[0];d=Math.min(d,Math.hypot(p[0]-x,p[1]-z))}return d},inV=(x,z)=>vil.some(v=>Math.hypot(x-v[0],z-v[1])<v[2]);
 // bâtiments proches, par cases
 const bm=new Map(),BS=30;for(const b of O.builds){const xs=b.r.map(p=>p[0]),zs=b.r.map(p=>p[1]);for(let i=Math.floor((Math.min(...xs)-8)/BS);i<=Math.floor((Math.max(...xs)+8)/BS);i++)for(let j=Math.floor((Math.min(...zs)-8)/BS);j<=Math.floor((Math.max(...zs)+8)/BS);j++){const k=i*9999+j;let l=bm.get(k);if(!l)bm.set(k,l=[]);l.push(b.r)}}
 const bd=(x,z)=>{const l=bm.get(Math.floor(x/BS)*9999+Math.floor(z/BS));let d=8;if(l)for(const r of l){if(RF.inP(x,z,r))return-1;for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));d=Math.min(d,Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t))}}return d};
 const walk=(c,step,f,o=0)=>{let acc=o;for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;for(let d=step-acc;d<=L;d+=step){const t=d/L;f(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/L,(b[1]-a[1])/L,a[3]+(b[3]-a[3])*t)}acc=(acc+L)%step}};
 /* voitures garées le long des rues, hors chaussée */
 const pk=new Map(),pkey=(x,z)=>Math.floor(x/8)*9999+Math.floor(z/8);
 for(const c of RF.CH)for(const s of[-1,1])walk(c,6.2,(x,z,ux,uz,h)=>{if(!inV(x,z)||rnd()>.055||c===RF.CH[26]||[[-1273,-1667,8],[-1312,-1657,8],[-826.3,-811.5,5.6],[-1518.8,-1795.4,5.6]].some(p=>Math.hypot(x-p[0],z-p[1])<p[2])||inQ(x,z,-1))return;if(inL(x,z)&&(bd2(x,z)>16||x>1486&&x<1519&&z>-1012&&z<-990))return;const o=h+1.12,X=x-uz*o*s,Z=z+ux*o*s,r=q(X,Z);if(r.sd<.85||r.sd>1.5||r.j>0||surPlace(X,Z)||bd(X,Z)<1.5||bd(X+ux*2,Z+uz*2)<1.1||bd(X-ux*2,Z-uz*2)<1.1)return;const p=[X,Z];parkSpots.push([p,Math.atan2(ux,uz)+(s>0?0:Math.PI)]);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=pkey(X+a*8,Z+b*8);let l=pk.get(k);if(!l)pk.set(k,l=[]);l.push(p)}},s*1.5+1.5);
 const PIE=rustines({RF,q,inside,inQ,surPlace,inV});
 /* surface d'un seul tenant : découpe exacte du bord sur une grille fine */
 const HS=24,N=Math.round(HS/ST),st=HS/N,F=N+3,val=new Float64Array(F*F*9),edges=new Map(),tiles=new Map();let nTri=0;
 for(const key of new Set([...RF.map.keys()])){const ci=key%512,cj=Math.floor(key/512),x0=ci*HS-W/2,z0=cj*HS-H/2;if(!inside(x0+12,z0+12,16)||q(x0+12,z0+12).sd>17.5)continue;
  let any=false;for(let j=0;j<F;j++)for(let i=0;i<F;i++){const r=q(x0+(i-1)*st,z0+(j-1)*st),o=(j*F+i)*9;val[o]=r.sd;val[o+1]=r.y;val[o+2]=r.c;val[o+3]=r.w;val[o+4]=r.j;val[o+5]=r.s;val[o+6]=r.hr;val[o+7]=ligne(r.ch,r.s,r.hr,r.k);val[o+8]=r.ch;if(r.sd<0)any=true}if(!any)continue;
  const tk=(cj/16|0)*99+(ci/16|0);let t=tiles.get(tk);if(!t)tiles.set(tk,t={pos:[],nor:[],col:[],aR:[],aS:[],aG:[],idx:[]});const ur=(x,z)=>{let m=0;for(const v of vil)m=Math.max(m,Math.min(1,Math.max(0,(v[2]*.62-Math.hypot(x-v[0],z-v[1]))/60+.5)));return inL(x,z)&&Math.hypot(x-1560,z+960)<330?1:m};const id=new Map();
  const base=(i,j)=>(j+1)*F+i+1,nrm=(i,j)=>{const g=(a,b)=>val[base(a,b)*9+1],pe=(a,b)=>{const c=g(i,j);let u=a-c,v=c-b;if(Math.abs(u-v)>.5&&zoneR(x0+i*st,z0+j*st)){if(Math.abs(u)>.5)u=Math.abs(v)>.5?0:v;else if(Math.abs(v)>.5)v=u}return(u+v)/(2*st)},gx=pe(g(i-1,j),g(i+1,j)),gz=pe(g(i,j-1),g(i,j+1)),l=Math.hypot(gx,1,gz);return[gx/l,1/l,gz/l]};
  const push=(x,y,z,n,a,b,ch)=>{t.aG.push(PIE(ch,b[0],a[1],x,z),Math.round(age(ch,b[0])*100));t.pos.push(x,y,z);t.nor.push(...n);t.col.push(...shade(litAt(x,z)));t.aR.push(RF.pv(x,z)?Math.min(a[0],1.2):a[0],a[1],a[2],a[3]>.02||!RF.pv(x,z)?a[3]:-1);t.aS.push(b[0],b[1],b[2],estTrot(bord(ch,b[0],a[1]>0?1:-1))||ch===70&&b[0]<2461?1:ur(x,z));return t.pos.length/3-1};
  const vtx=(i,j)=>{const k=j*1000+i;let v=id.get(k);if(v===undefined){const o=base(i,j)*9;v=push(x0+i*st,val[o+1],z0+j*st,nrm(i,j),[-val[o],val[o+2],val[o+3],val[o+4]],[val[o+5],val[o+6],val[o+7]],val[o+8]);id.set(k,v)}return v};
  const cut=(i,j,e)=>{ // e=0 : arête vers +x ; e=1 : vers +z
   const k=1e6+e*1e6+j*1000+i;let v=id.get(k);if(v!==undefined)return v;const i2=i+(e?0:1),j2=j+(e?1:0),a=base(i,j)*9,b=base(i2,j2)*9,f=val[a]/(val[a]-val[b]),m=n=>val[a+n]+(val[b+n]-val[a+n])*f,n1=nrm(i,j),n2=nrm(i2,j2),x=x0+(i+(e?0:f))*st,z=z0+(j+(e?f:0))*st;
   v=push(x,Math.abs(val[a+1]-val[b+1])>.4&&zoneR(x,z)?val[(val[a]<0?a:b)+1]:m(1),z,n1.map((u,q)=>u+(n2[q]-u)*f),[0,Math.abs(val[b+2]-val[a+2])<2.2?m(2):val[a]<0?val[a+2]:val[b+2],val[a]<0?val[a+3]:val[b+3],m(4)],(()=>{const c=val[a]<0?a:b;return Math.abs(val[a+5]-val[b+5])<3?[m(5),m(6),m(7)]:[val[c+5],val[c+6],val[c+7]]})(),val[(val[a]<0?a:b)+8]);id.set(k,v);return v};
  const gk=(i,j,e)=>((cj*N+j)*20000+ci*N+i)*2+e,GP=(i,j,e)=>{const v=cut(i,j,e),p=t.pos;return[p[v*3],p[v*3+1],p[v*3+2]]},seg=(A,B)=>{for(const[u,w]of[[A,B],[B,A]]){const k=gk(...u);let l=edges.get(k);if(!l)edges.set(k,l={p:GP(...u),n:[]});l.n.push(gk(...w))}};
  const tri=(a,b,c)=>{t.idx.push(a,b,c);nTri++};
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const s=(a,b)=>val[base(i+a,j+b)*9]<0?1:0,A=s(0,0),B=s(1,0),C=s(1,1),D=s(0,1),m=A|B<<1|C<<2|D<<3;if(!m)continue;
   if(m===15){const a=vtx(i,j),b=vtx(i+1,j),c=vtx(i+1,j+1),d=vtx(i,j+1);tri(a,d,b);tri(b,d,c);continue}
   // parcours du tour de la case, sommets intérieurs et points de coupe
   const cor=[[A,()=>vtx(i,j)],[B,()=>vtx(i+1,j)],[C,()=>vtx(i+1,j+1)],[D,()=>vtx(i,j+1)]],eg=[[i,j,0],[i+1,j,1],[i,j+1,0],[i,j,1]],ring=[],cr=[];
   if(m===5||m===10){for(let k=0;k<4;k++)if(cor[k][0]){const p=eg[(k+3)%4],n=eg[k];const a=cut(...p),b=cor[k][1](),c=cut(...n);tri(c,b,a);seg(p,n)}continue}
   for(let k=0;k<4;k++){if(cor[k][0])ring.push(cor[k][1]());if(cor[k][0]!==cor[(k+1)%4][0]){ring.push(cut(...eg[k]));cr.push(eg[k])}}
   for(let k=1;k<ring.length-1;k++)tri(ring[0],ring[k+1],ring[k]);if(cr.length===2)seg(cr[0],cr[1])}}
 const mesh=(t,m,sh)=>{const g=new T.BufferGeometry();for(const[k,a,n]of[['position',t.pos,3],['normal',t.nor,3],['color',t.col,3],['aR',t.aR,4],...(t.aS?[['aS',t.aS,4]]:[])])g.setAttribute(k,new T.Float32BufferAttribute(a,n));if(t.aG)g.setAttribute('aG',new T.Int16BufferAttribute(t.aG,2));const coupeT=k=>{const x=t.pos[k*3],z=t.pos[k*3+2];return x>1489.5&&x<1510.5&&z>-1021&&z<-1011.1||inQ(x,z,1.6)},ix=[];for(let i=0;i<t.idx.length;i+=3)if(!(coupeT(t.idx[i])||coupeT(t.idx[i+1])||coupeT(t.idx[i+2])))ix.push(t.idx[i],t.idx[i+1],t.idx[i+2]);g.setIndex(ix);const o=new T.Mesh(g,m);o.receiveShadow=true;if(sh)o.castShadow=false;sc.add(o);return o};
 M.road.vertexColors=M.bord.vertexColors=M.bank.vertexColors=M.paint.vertexColors=true;
 // la teinte d'ombre du relief est appliquée après la couleur
 for(const t of tiles.values())mesh(t,M.road);
 const RUE=rues({q,O,hAt,bd,inP:RF.inP,shade,litAt,tx,LYR,W,H,mobile,NB,NZ,head,mesh});
 /* congères le long du bord extérieur, interrompues devant les façades, les voitures et les entrées */
 const vn=(x,z,s)=>{const h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+s)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v};
 const CONG=[],done=new Set(),bt=new Map(),SP=mobile?3.6:1.7;let bankKm=0;
 const grad=(x,z)=>{const e=.7,gx=q(x+e,z).sd-q(x-e,z).sd,gz=q(x,z+e).sd-q(x,z-e).sd,l=Math.hypot(gx,gz)||1;return[gx/l,gz/l]};
 const chain=(s0)=>{const l=[s0];done.add(s0);for(const dir of[0,1]){let c=s0;for(;;){const n=edges.get(c).n.find(k=>!done.has(k));if(n===undefined)break;done.add(n);dir?l.unshift(n):l.push(n);c=n}}const cl=l.length>3&&edges.get(l[0]).n.includes(l.at(-1));if(cl)l.push(l[0]);return l};
 const urB=(x,z)=>{let m=0;for(const v of vil)m=Math.max(m,Math.min(1,Math.max(0,(v[2]*.62-Math.hypot(x-v[0],z-v[1]))/60+.5)));return inL(x,z)&&Math.hypot(x-1560,z+960)<330?1:m};const at=new Map(),acco=(p,L,len)=>{const n=Math.max(2,Math.round(len/(mobile?3.2:2)));let k=0,pr=null;for(let i=0;i<=n;i++){const d=len*i/n;while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]),A=p[k],B=p[k+1],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f,g=grad(x,z),r=q(x,z),w=r.w,s=r.s,hr=r.hr,v=bd(x+g[0]*.9,z+g[1]*.9);if(v<.5||RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null||surPlace(x,z)||inQ(x,z,1.6)||x>1489&&x<1511&&z>-1021&&z<-1002){pr=null;continue}
   const wd=v<1.8?.55:1,tk=Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384),pf=[0,.35,.85,1.45,2.2].map((o,m)=>{const X=x+g[0]*o*wd,Z=z+g[1]*o*wd,h=Math.min(y+.7,hAt(X,Z)+.03);return[X,m===0?y+.004:m===1?Math.max(h,y-.04):m===2?Math.max(h,y-.14):h,Z,o]});
   const pose=()=>{let t=at.get(tk);if(!t)at.set(tk,t={pos:[],nor:[],col:[],aR:[],aS:[],idx:[]});const b=t.pos.length/3;return[t,b]},ecr=(t,P,w,s,hr)=>P.forEach((c,m)=>{const a=P[Math.max(0,m-1)],b=P[Math.min(4,m+1)],sl=(b[1]-a[1])/(Math.hypot(b[0]-a[0],b[2]-a[2])||.1),l=Math.hypot(sl,1);t.pos.push(c[0],c[1],c[2]);t.nor.push(-g[0]*sl/l,1/l,-g[1]*sl/l);t.col.push(...shade(litAt(c[0],c[2])));t.aR.push(-c[3],w+c[3]+.4,w,0);t.aS.push(s,Math.min(hr,w-.1),.4*urB(c[0],c[2]),0)});
   if(pr&&pr.tk!==tk){const[t,b]=pose();ecr(t,pr.pf,pr.w,pr.s,pr.hr);pr={...pr,b,tk}}const[t,b]=pose();ecr(t,pf,w,s,hr);if(pr)for(let m=0;m<4;m++){const a=pr.b+m,c=b+m;t.idx.push(a,c,a+1,a+1,c,c+1)}pr={tk,b,pf,w,s,hr}}};
 const starts=[...edges.keys()].filter(k=>edges.get(k).n.length===1).concat([...edges.keys()]);
 for(const s0 of starts){if(done.has(s0))continue;const p=chain(s0).map(k=>edges.get(k).p),L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][2]-p[i-1][2]));const len=L.at(-1);if(len<3)continue;RUE.chaine(p,L,len);acco(p,L,len);bankKm+=len/1000;CONG.push([p,L,len])}
 // bourrelet du chasse-neige : pied irrégulier hors de la chaussée, crête bosselée, blocs ; ouvert devant les portes, garages, chemins et passages, contenu par les murets et glissières
 const CG={},congeres=segs=>{const K=(x,z)=>Math.floor(x/6)*9999+Math.floor(z/6),MU=new Map(),OU=new Map(),met=(M,x,z,o)=>{const k=K(x,z);let l=M.get(k);if(!l)M.set(k,l=[]);if(l.at(-1)!==o)l.push(o)},pres=(M,x,z,f)=>{for(let i=-6;i<7;i+=6)for(let j=-6;j<7;j+=6)for(const o of M.get(K(x+i,z+j))||[])f(o)};
  for(const r of segs){const n=Math.ceil(Math.hypot(r[2]-r[0],r[3]-r[1])/4)||1;for(let i=0;i<=n;i++)met(MU,r[0]+(r[2]-r[0])*i/n,r[1]+(r[3]-r[1])*i/n,r)}
  for(const f of[...O.pas_?.fins||[],...MOB.pa.map(c=>[c[0],c[1],4.6]),...ZEBRES.flatMap(c=>[[c[0],c[1],2.4],[c[2],c[3],2.4]])])met(OU,f[0],f[1],f);
  CG.OU=OU;CG.pres=pres;let gr=11;const al=()=>(gr=gr*16807%2147483647)/2147483647;let nb=0;
  // bloc de neige : cinq points en bas, quatre en haut, à demi enfoncé
  const TB=[0,1,5,1,2,6,2,3,7,3,4,8,4,0,8,1,6,5,2,7,6,3,8,7,0,5,8,5,6,7,5,7,8],bloc=(tk,X,Y,Z,r,di)=>{const t=bt.get(tk);if(!t)return;const b=t.pos.length/3,a0=al()*6.28,ex=.7+al()*.7,ez=.7+al()*.7,h=r*(.45+.6*al()),tx=(al()-.5)*.6,tz=(al()-.5)*.6,c=shade(litAt(X,Z));for(let j=0;j<9;j++){const B=j<5,u=a0+(B?j/5:(j-5)/4+.1)*6.283,q=r*(B?1:.64)*(.76+.48*al()),cx=Math.cos(u),cz=Math.sin(u),px=cx*q*ex,pz=cz*q*ez,n=B?[cx*.92,.39,cz*.92]:[cx*.55,.84,cz*.55];t.pos.push(X+px,Y+(B?-r*.45:h*.8+px*tx+pz*tz),Z+pz);t.nor.push(...n);t.col.push(...c);t.aR.push(B?di:di*.45,.5,1,0)}for(const i of TB)t.idx.push(b+i);nb++};
  const pose=CG.pose=R=>{if(R.length<2)return;const Q=R[0].s.length-1,N=R.map((r,i)=>{const a=R[Math.max(0,i-1)].s,b=R[Math.min(R.length-1,i+1)].s,s=r.s;return s.map((c,m)=>{const e=s[Math.max(0,m-1)],f=s[Math.min(Q,m+1)],ax=b[m][0]-a[m][0],ay=b[m][1]-a[m][1],az=b[m][2]-a[m][2],bx=f[0]-e[0],by=f[1]-e[1],bz=f[2]-e[2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=(Math.hypot(x,y,z)||1)*(y<0?-1:1);return[x/l,y/l,z/l]})});let pb=-1;
   R.forEach((r,i)=>{if(i&&R[i-1].tk!==r.tk)pb=add(r.tk,R[i-1].s,N[i-1]);const b=add(r.tk,r.s,N[i]);if(i){const t=bt.get(r.tk);for(let m=0;m<Q;m++){const a=pb+m,c=b+m;t.idx.push(a,c,a+1,a+1,c,c+1)}
     if(!mobile&&r.h>.16&&al()<(r.v?.36:.07))for(let q=al()<.25?2:1;q--;){const f=al(),m=f<.3?0:f<.5?1:f<.8?2:3,e=al(),A=r.s[m],B=r.s[m+1],R0=(.07+.20*al()*al())*(.6+r.h*.7),D0=m?0:R0*1.35;/* au pied : jamais sur la chaussée */bloc(r.tk,A[0]+(B[0]-A[0])*e+(al()-.5)*.3*r.g[1]+r.g[0]*D0,A[1]+(B[1]-A[1])*e+D0*.3,A[2]+(B[2]-A[2])*e-(al()-.5)*.3*r.g[0]+r.g[1]*D0,R0,A[3]*.8)}}pb=b})};
  for(const[p,L,len]of CONG){let k=0,R=[];const fin=()=>{pose(R);R=[]};
   for(let d=0,pas=2.1,f_=0;!f_;d+=pas){if(d>=len){d=len;f_=1}while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]),A=p[k],B=p[k+1];let x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f;const g=grad(x,z),r=q(x,z),w=r.w,lot=w<1,v=inV(x,z);pas=mobile?3.6:v?1:2.1;if(surPlace(x,z)){fin();continue}let ru=0;if(RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null){for(let t=.8,l=null;t<4.4;t+=.3){const e=RUE.rue(x+g[0]*t,z+g[1]*t,.1);if(e==null){ru=t;if(l!=null)y=l;break}l=e}if(!ru||surPlace(x+g[0]*ru,z+g[1]*ru)){fin();continue}x+=g[0]*ru;z+=g[1]*ru}if(R.length&&Math.hypot(R.at(-1).x-x,R.at(-1).z-z)>pas*2.2)fin();
    let h=(ru?.42:lot?.80:w>2.4?.68:.46)*(.45+.8*vn(x/6.5,z/6.5,1)+.30*vn(x/2.6,z/2.6,2)+.34*vn(x/.9,z/.9,5))*(v?.74:.92),wd=1;const D=bd(x+g[0]*1.3,z+g[1]*1.3),dG=bd(x+g[0]*4,z+g[1]*4);
    if(ru)wd=.7;if(D<1.7){const u=Math.max(0,(D-.3)/1.4);h*=u;wd=.25+.75*u}else if(dG<4.5){const u=Math.max(0,Math.min(1,(vn(x/5,z/5,7)-.52)/.24));h*=1-.88*u*u*(3-2*u)}
    // jamais sur une autre chaussée : la place libre jusqu'au goudron d'en face
    if(ru||lot||v||r.j>0)for(let t=.5;t<3.3;t+=.55)if(q(x+g[0]*t,z+g[1]*t).sd<.12){wd=Math.min(wd,(t-.5)/3.1);h*=Math.min(1,Math.max(0,t-.5)/1.5);break}
    if(x>1487.5&&x<1518&&z<-1002.6&&z>-1011)h=0;const pl=pk.get(pkey(x,z));if(pl&&pl.some(c=>Math.hypot(c[0]-x-g[0]*1.1,c[1]-z-g[1]*1.1)<3.2))h=.03;
    pres(OU,x,z,c=>{const u=Math.max(0,Math.min(1,(Math.hypot(c[0]-x,c[1]-z)-c[2]/2-.35)/.9));h*=u*u*(3-2*u)});
    pres(MU,x,z,s=>{const ex=s[2]-s[0],ez=s[3]-s[1],a=s[0]-x,b=s[1]-z,D_=ex*g[1]-g[0]*ez;if(Math.abs(D_)<1e-6)return;const t=(ex*b-a*ez)/D_,u=(g[0]*b-g[1]*a)/D_;if(t>-.2&&t<2.9&&u>-.1&&u<1.1){wd=Math.min(wd,Math.max(.12,(t-.05)/2.8));h=Math.min(h,Math.max(.08,(s[4]+s[5]-y)*.8))}});
    if(R.length&&Math.abs(R.at(-1).y-y)>.5)fin();
    const plat=h<.05,j0=.03+.26*vn(x/1.1,z/1.1,9),cr=.85+.35*vn(x/2.1,z/2.1,11),O6=[[0,.012,1],[.13,h*.56,.8],[.42,h*.98,.36],[.95,h*.92,.08],[1.55,h*.50,0],[2.25,h*.15+.015,0],[3.1,-1,0]];
    const s=O6.map(([o,u,dirt],m)=>{const O_=j0+o*wd*cr,X=x+g[0]*O_,Z=z+g[1]*O_,T_=hAt(X,Z),bo=m>0&&m<4?(vn(X/.55,Z/.55,3)-.5)*.42*h:0,Y=u<-.5?Math.min(y+.35,T_-.05):o>1.2?Math.min(y+h+.15,Math.max(T_+.02+u*.5,y-.10+u*.9+bo)):y+u+bo;return[X,Y,Z,dirt*(ru?.35:w>1.9||lot?1:.6),u<-.5?-.2:m?Math.max(0,Y-Math.max(T_,y-.05)):.0]});
    const o={s,x,z,y,h,g,v,tk:Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384)};if(plat){if(R.length)R.push(o);fin();continue}R.push(o)}fin()}
  console.log('congères : blocs',nb,'sommets',[...bt.values()].reduce((a,t)=>a+t.pos.length/3,0))};
 // pied des murs : la neige s'entasse au nord, s'amincit contre les murs au soleil, s'ouvre devant les portes ; appelé une fois les maisons construites (b.W : murs)
 const pieds=LA=>{if(mobile||!CG.pose||!O.pas_)return;const dans=O.pas_.dans;let km=0;for(const b of Object.values(LA)){const w=b&&b.W;if(!w||b.te||b.ru||b.se||!inV(w[0][0],w[0][1]))continue;const n=w.length;
   for(let i=0;i<n;i++){const a=w[i],c=w[(i+1)%n],l=Math.hypot(c[0]-a[0],c[1]-a[1]);if(l<.8)continue;const ux=(c[0]-a[0])/l,uz=(c[1]-a[1])/l,ox=uz,oz=-ux,no=Math.max(0,Math.min(1,.5-.75*oz)),av=(b.i&&b.i[i]||0)+1.1;let R=[];const fin=()=>{CG.pose(R);R=[]};km+=l/1000;
    for(let t=0,f_=0;!f_;t+=.95){if(t>=l){t=l;f_=1}const x=a[0]+ux*t,z=a[1]+uz*t;if(dans(x+ox*av,z+oz*av)||q(x+ox*.45,z+oz*.45).sd<.1||RUE.rue(x+ox*.4,z+oz*.4,.1)!=null||surPlace(x,z)){fin();continue}
     const v=vn(x/1.7,z/1.7,21),v2=vn(x/.6,z/.6,22);let h=(.045+.30*no)*(.35+1.1*v+.35*v2),L_=.20+.62*no+.25*v;CG.pres(CG.OU,x+ox*.4,z+oz*.4,c=>{const u=Math.max(0,Math.min(1,(Math.hypot(c[0]-x-ox*.4,c[1]-z-oz*.4)-c[2]/2)/.8));h*=u*u*(3-2*u)});
     const s=[[-.07,h,1],[.26,h*.70,1],[.62,h*.24,1],[1,-.05,0]].map(([o,u,g])=>{const X=x+ox*(o<0?o:o*L_),Z=z+oz*(o<0?o:o*L_);return[X,hAt(X+(o<0?ox*.2:0),Z+(o<0?oz*.2:0))+u,Z,0,g?Math.max(0,u):-.05]});if(R.length&&Math.abs(R.at(-1).s[1][1]-s[1][1])>.6)fin();const o={s,x,z,y:s[0][1],h:0,g:[ox,oz],v:1,tk:Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384)};if(h<.012){if(R.length)R.push(o);fin();continue}R.push(o)}fin()}}
  for(const t of bt.values())G.hiver.push(mesh(t,M.bank));console.log('pieds de murs km',+km.toFixed(1),'sommets',[...bt.values()].reduce((a,t)=>a+t.pos.length/3,0));bt.clear();O.pas_=null};
 function add(tk,s,nn){let t=bt.get(tk);if(!t)bt.set(tk,t={pos:[],nor:[],col:[],aR:[],idx:[]});const b=t.pos.length/3;s.forEach((c,m)=>{t.pos.push(c[0],c[1],c[2]);t.nor.push(...nn[m]);t.col.push(...shade(litAt(c[0],c[2])));t.aR.push(c[3],c[4],0,0)});return b}
 RUE.fini();ruelles({PA,hAt,shade,litAt,tx,LYR,NB,NZ,head,mesh,O,q});for(let i=parkSpots.length;i--;){const[c,a]=parkSpots[i],s=Math.sin(a),o=Math.cos(a);if([[0,0],[.85,1.9],[-.85,1.9],[.85,-1.9],[-.85,-1.9]].some(([u,v])=>RUE.rue(c[0]+o*u+s*v,c[1]-s*u+o*v)!=null)||Math.abs(hAt(c[0]+o,c[1]-s)-hAt(c[0]-o,c[1]+s))>.42)parkSpots.splice(i,1)}
 for(const t of at.values()){const m=mesh(t,M.bord);m.visible=false;(G.ete??=[]).push(m)}
 /* marquage */
 const pt={pos:[],nor:[],col:[],aR:[],idx:[]},strip=(pts,w,te,us=0,hi=.7)=>{let b0=-1;pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,k=pt.pos.length/3;for(const s of[-1,1]){const o=w/2+.02,X=p[0]+nx*o*s,Z=p[1]+nz*o*s,r=q(X,Z),A=age(r.ch,r.s),nf=A<-.5?.17:us-.07*Math.max(0,A);pt.pos.push(X,r.y+.018,Z);pt.nor.push(0,1,0);{const c=shade(litAt(X,Z));pt.col.push(...(te?c.map((v,i)=>v*te[i]):c))};pt.aR.push(s*o,nf,w/2,hi)}if(i)pt.idx.push(k-2,k-1,k,k,k-1,k+1)})};
 const cross=[],SANSCEDEZ=[[-1913,-1262,22],[-1638,-1660,9]];
 for(const c of RF.CH){let d=0;const S=[];walk(c,1.5,(x,z,ux,uz,h)=>S.push([x,z,ux,uz,h]));
  // passages piétons dans les bourgs
  for(const[X0,Z0]of MOB.pa){let i=-1,D=6;S.forEach((s,k)=>{const e=Math.hypot(s[0]-X0,s[1]-Z0);if(e<D){D=e;i=k}});if(i<0||cross.some(p=>Math.hypot(p[0]-X0,p[1]-Z0)<7))continue;const[x,z,ux,uz,h]=S[i];if(h<1.9)continue;cross.push([x,z]);
   for(let o=-h+.55;o<=h-.5;o+=1.0){const X=x-uz*o,Z=z+ux*o;if(q(X-ux,Z-uz).sd>-.34||q(X+ux,Z+uz).sd>-.34)continue;strip([[X-ux*1.4,Z-uz*1.4],[X,Z],[X+ux*1.4,Z+uz*1.4]],.5)}}
  // cédez-le-passage au débouché sur une voie plus importante
  for(const e of[0,1]){if(!c.e[e])continue;const l=e?c.p.slice().reverse():c.p;let acc=0;for(let i=1;i<l.length&&acc<14;i++){const a=l[i-1],b=l[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let hit=false;for(let t=0;t<L;t+=.4){const x=a[0]+(b[0]-a[0])*t/L,z=a[1]+(b[1]-a[1])*t/L;let on=false;for(const o of RF.CH){if(o===c||o.w<4.9)continue;for(let k=1;k<o.p.length;k++){const A=o.p[k-1],B=o.p[k];if(Math.abs(A[0]-x)>14||Math.abs(A[1]-z)>14)continue;const ex=B[0]-A[0],ez=B[1]-A[1],u=Math.max(0,Math.min(1,((x-A[0])*ex+(z-A[1])*ez)/(ex*ex+ez*ez)));if(Math.hypot(x-A[0]-ex*u,z-A[1]-ez*u)<A[3]+.75)on=true}}
     if(!on){if(acc+t<1.2||a[3]<1.9){hit=true;break}const ux=-(b[0]-a[0])/L,uz=-(b[1]-a[1])/L,h=a[3];if(Math.hypot(x+1659,z+1615)>9&&!SANSCEDEZ.some(p=>Math.hypot(x-p[0],z-p[1])<p[2])&&!PAN.some(p=>{if(!p[0])return false;const c=P(p[1],p[2]);return Math.hypot(c[0]-x,c[1]-z)<10}))for(let o=.25;o<h-.3;o+=1){const X=x-uz*o,Z=z+ux*o,X2=x-uz*(o+.5),Z2=z+ux*(o+.5);strip([[X,Z],[X2,Z2]],.45)}hit=true;break}}if(hit)break;acc+=L}}}
 {const L=[];for(let i=0;i<=40;i++)L.push([ILOT[0]+Math.sin(i*Math.PI/20)*5.1,ILOT[1]+Math.cos(i*Math.PI/20)*5.1]);strip(L,.2)}
 for(const[ax,az,bx,bz,l]of ZEBRES){const L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,nx=-uz*l/2,nz=ux*l/2;for(let d=.5;d<L;d+=1){const x=ax+ux*d,z=az+uz*d;strip([[x-nx,z-nz],[x,z],[x+nx,z+nz]],.5)}}
 for(const[l,w,te,us]of COULEURS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,w,te,us??(w>1.4?.34:.07),w>1.4?.9:.7);
 for(const l of TRAITS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,.10,null,-.05,.12);
 // lignes de stop relevées
 for(const[st,lo,la,u,v]of PAN){if(!st)continue;const[x,z]=P(lo,la),b=P(lo+u,la+v),l=Math.hypot(b[0]-x,b[1]-z)||1,dx=(b[0]-x)/l,dz=(b[1]-z)/l,L=[];for(let k=.12;k<4.4;k+=.35){const X=x-dz*k,Z=z+dx*k;if(q(X,Z).sd>-.28)break;L.push([X,Z])}if(L.length>2)strip(L,.5)}
 if(pt.idx.length)mesh(pt,M.paint);
 /* glissières côté vide, jalons à neige, éclairage public */
 const nH=G.hiver.length,poles=[],spans=[],sticks=[],lamps=[],segs=batiBords({RF,O,G,q,hAt,bd,inside,inV,shade,litAt,walk,RUE,cross,tx});signaux({O,G,q,hAt,bd,RUE,inV,paintG,merge:mergeGeometries});for(const o of G.hiver.slice(nH)){const g=o.isMesh&&o.geometry.attributes;if(!g||!g.color||g.uv||o.castShadow)continue;const a=new Float32Array(g.position.count*4);for(let i=1;i<a.length;i+=4)a[i]=.13;o.geometry.setAttribute('aR',new T.BufferAttribute(a,4));o.material=M.bank}congeres(segs);for(const t of bt.values())G.hiver.push(mesh(t,M.bank));
 // une voiture garée ne touche ni glissière, ni muret, ni mur
 {const g=new Map(),K=(x,z)=>Math.floor(x/8)*9999+Math.floor(z/8);for(const r of segs){const k=K((r[0]+r[2])/2,(r[1]+r[3])/2);let l=g.get(k);if(!l)g.set(k,l=[]);l.push(r)}O.gene=(x,z,a)=>{const sn=Math.sin(a),cs=Math.cos(a);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const r of g.get(K(x+u*8,z+v*8))||[])for(const t of[0,.5,1]){const X=r[0]+(r[2]-r[0])*t-x,Z=r[1]+(r[3]-r[1])*t-z;if(Math.abs(X*sn+Z*cs)<2.7&&Math.abs(X*cs-Z*sn)<1.12)return true}return false};for(let i=parkSpots.length;i--;){const[c,a]=parkSpots[i];if(O.gene(c[0],c[1],a))parkSpots.splice(i,1)}}
 for(const c of RF.CH){if(c.w<4.6)continue;
  walk(c,24,(x,z,ux,uz,h)=>{if(inV(x,z))return;for(const s of[-1,1]){const X=x-uz*(h+1.05)*s,Z=z+ux*(h+1.05)*s,r=q(X,Z);if(r.sd>.6&&r.j<=0&&inside(X,Z,16)&&!inQ(X,Z,0))sticks.push([X,r.y,Z])}})}
 for(const c of RF.CH){let sd=1;{const pl=[];walk(c,41,(x,z,ux,uz,h)=>{if(!inL(x,z)||h>3.3)return;for(const s of[1,-1]){const X=x-uz*(h+1.7)*s,Z=z+ux*(h+1.7)*s;if(q(X,Z).sr<1||inQ(X,Z,0)||surPlace(X,Z)||releve(X,Z)||bd(X,Z)<1.2||poles.some(l=>Math.hypot(l[0]-X,l[2]-Z)<24))continue;pl.push([X,hAt(X,Z),Z,Math.atan2(ux,uz)]);poles.push(pl.at(-1));break}},12);for(let i=1;i<pl.length;i++)if(Math.hypot(pl[i][0]-pl[i-1][0],pl[i][2]-pl[i-1][2])<75&&!inQ((pl[i][0]+pl[i-1][0])/2,(pl[i][2]+pl[i-1][2])/2,0))spans.push([pl[i-1],pl[i]])}walk(c,27,(x,z,ux,uz,h)=>{if(!inV(x,z)||h<1.9||inL(x,z)&&h<=3.3)return;for(const s of[sd,-sd]){const la=RUE.rue(x-uz*(h+.75)*s,z+ux*(h+.75)*s)!=null?1.38:.75,X=x-uz*(h+la)*s,Z=z+ux*(h+la)*s,r=q(X,Z);if(r.sr<.45||inQ(X,Z,0)||surPlace(X,Z)||releve(X,Z)||r.j>0||bd(X,Z)<.5||lamps.some(l=>Math.hypot(l[0]-X,l[2]-Z)<19)||parkSpots.some(p=>Math.hypot(p[0][0]-X,p[0][1]-Z)<2.7))continue;if(bd(X,Z)>7.9&&rnd()<.5)break;lamps.push([X,r.y,Z,Math.atan2(uz*s,-ux*s)]);break}},9)}
 const inst=(g,l,mat,hv)=>{if(!l.length)return;const m=new T.InstancedMesh(g,mat,l.length);l.forEach((p,i)=>{dummy.position.set(p[0],p[1],p[2]);dummy.rotation.set(0,p[3]||0,0);dummy.scale.setScalar(1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=true;m.computeBoundingSphere();G.deco.add(m);if(hv)G.hiver.push(m);return m};
 const vm=new T.MeshLambertMaterial({vertexColors:true});
 O.jal=sticks;
 inst((()=>{const g=[paintG(new T.CylinderGeometry(.05,.085,6.6,8).translate(0,3.2,0),'#8f9698')];for(let k=0;k<6;k++){const a=k/6*2.3,b=(k+1)/6*2.3,f=t=>[.62-.62*Math.cos(t),6.5+.62*Math.sin(t)],p=f(a),q=f(b),L=Math.hypot(q[0]-p[0],q[1]-p[1]);g.push(paintG(new T.CylinderGeometry(.038,.038,L*1.08,6).rotateX(Math.atan2(q[0]-p[0],q[1]-p[1])).translate(0,(p[1]+q[1])/2,(p[0]+q[0])/2),'#8f9698'))}g.push(paintG(new T.CylinderGeometry(.07,.27,.26,12).translate(0,6.86,1.12),'#5d6466'),paintG(new T.SphereGeometry(.17,10,6).translate(0,6.72,1.12),'#f4ead2'));return mergeGeometries(g)})(),lamps,vm);
 {const w=[];for(const[a,b]of spans)for(const[dy,o]of[[8.0,-.35],[8.0,.35],[6.9,0]]){const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=10,sg=L*L*(dy>7?.00026:.0004),f=t=>[a[0]+(b[0]-a[0])*t+Math.cos(a[3])*o,a[1]+(b[1]-a[1])*t+dy-sg*4*t*(1-t),a[2]+(b[2]-a[2])*t-Math.sin(a[3])*o];for(let k=0;k<n;k++)w.push(...f(k/n),...f((k+1)/n))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(w,3));G.deco.add(new T.LineSegments(g,new T.LineBasicMaterial({color:'#1c1f22',transparent:true,opacity:.8})));inst(mergeGeometries([paintG(new T.CylinderGeometry(.10,.155,9.4,9).translate(0,3.6,0),'#5d4a3a'),paintG(new T.BoxGeometry(1.0,.08,.08).translate(0,8.0,0),'#6e757a'),...[-.35,.35].map(x=>paintG(new T.CylinderGeometry(.035,.05,.13,8).translate(x,8.1,0),'#c9ced0')),paintG(new T.CylinderGeometry(.11,.09,.07,9).translate(0,8.33,0),'#f2f6fb')]),poles,vm)}
 O.cross=cross;O.voies=q;O.RF=RF;console.log('trottoirs km',O.rueKm);console.log('poteaux',poles.length,'routes',JSON.stringify({tri:nTri,congeresKm:+bankKm.toFixed(1),jalons:sticks.length,lamp:lamps.length,gare:parkSpots.length,passages:cross.length}));
 for(const m of[tiles,edges,bt,at,done])m.clear();
 return{cross,lamps,poles,segs,pieds}}
