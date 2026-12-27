# routes refaites : largeur réelle (IGN), enrobé, accotements, peinture dans la matière, chemins de terre (sols.js)
import re
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/roads.js';s=open(p,encoding='utf8').read()
R("import{W,H,RD,RN}from'./data.js';","import{W,H,RD,RN,IMG}from'./data.js';")
R("return{p,e:[a[0],a[1]],w:","""{const n=p.length,q=IMG.pi.h[k];let s=0;p.forEach((c,i)=>{if(i)s+=Math.hypot(c[0]-p[i-1][0],c[1]-p[i-1][1]);c[4]=s;c[5]=q?Math.min(c[3],q[i]/100):c[3]});
  // sinuosité lissée : 1 dans les virages où la ligne d'axe devient continue
  const K=p.map((c,i)=>{let a=i,b=i;while(a>0&&c[4]-p[a][4]<14)a--;while(b<n-1&&p[b][4]-c[4]<14)b++;const u=Math.atan2(c[1]-p[a][1],c[0]-p[a][0]),v=Math.atan2(p[b][1]-c[1],p[b][0]-c[0]);return a===i||b===i?0:Math.abs(Math.atan2(Math.sin(v-u),Math.cos(v-u)))/Math.max(8,(p[b][4]-p[a][4])/2)});p.forEach((c,i)=>{let m=0;for(let j=i;j>=0&&c[4]-p[j][4]<22;j--)m=Math.max(m,K[j]);for(let j=i;j<n&&p[j][4]-c[4]<22;j++)m=Math.max(m,K[j]);c[6]=m>1/75?1:0})}
  return{p,e:[a[0],a[1]],w:""")
R("new Float64Array(n*10)","new Float64Array(n*15)")
R("a[3],b[3]-a[3]],k*10)","a[3],b[3]-a[3],a[4],a[5],b[5]-a[5],a[6],b[6]-a[6]],k*15)")
R("const o=s*10,","const o=s*15,")
R("Q.ch=SC[s]}}","Q.ch=SC[s];Q.s=S[o+10]+L*t;Q.hr=S[o+11]+S[o+12]*t;Q.k=S[o+13]+S[o+14]*t}}")
R("dx:1,dz:0,ch:-1}","dx:1,dz:0,ch:-1,s:0,hr:0,k:0}");R("Q.j=0;Q.ch=-1;","Q.j=0;Q.ch=-1;Q.s=0;Q.hr=0;Q.k=0;")
open(p,'w',encoding='utf8').write(s)

p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R("import{inQ}from'./zoneq.js';","import{inQ}from'./zoneq.js';import{solsTex,SOL,UNSOL,VIL}from'./sols.js';import{NEIGE,NEI,LUN}from'./gfx.js';")
a=s.index(" // chaussée : enrobé");b=s.index(" // congères\n")
s=s[:a]+r""" // chaussée : enrobé, reprises, fissures, accotement en grave, peinture, sel, neige tassée vers les bords
 const route=bord=>{const road=new T.MeshLambertMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:bord?-1:-1.5,polygonOffsetUnits:bord?-2:-3,transparent:!!bord,depthWrite:!bord,side:bord?T.DoubleSide:T.FrontSide});road.customProgramCacheKey=()=>'route'+(bord?1:0);
 road.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV,mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL});head(s);s.vertexShader=s.vertexShader.replace('attribute vec4 aR;','attribute vec4 aR,aS;varying vec4 vS;').replace('vR=aR;','vR=aR;vS=aS;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;varying vec4 vS;float gLoc;vec2 gG;'+NZ+SOL+NB).replace('#include <map_fragment>',`
 float dd=length(vViewPosition),W=vR.z,al=abs(vR.y),hr=mix(vS.y,W,vS.w),lot=1.-smoothstep(.2,1.1,W);
 vec3 n0=texture2D(no,vP.xz/63.).rgb,n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb;
 // la distance le long de la voie saute d'une rue à l'autre : on la reconnaît à sa pente
 float ls=length(vec2(dFdx(vS.x),dFdy(vS.x))),lp=length(vec2(length(dFdx(vP.xz)),length(dFdy(vP.xz)))),ok=step(ls,lp*1.35+.0005)*step(vR.w,.02)*step(.9,W);
 float lis,hh;vec2 g;vec3 as=goudC(vP.xz,vR.y,vS.x,max(hr,W*lot),ok,dd,vS.w>.5?.34:.20,no,g,lis,hh);
 float rLoc=1.-smoothstep(30.,58.,distance(vP.xz,vec2(1506.,-1002.)));gLoc=rLoc;as=mix(as,as*vec3(1.30,1.17,.98),rLoc);
 float x=abs(al-step(2.0,hr)*hr*.5)-.74,rou=exp(-x*x/.14)*(1.-lot);rou=mix(rou,.55,vR.w);rou=mix(.5,rou,1.-smoothstep(45.,190.,dd));
 float pt=ok>.5?peinC(vR.y,vS.x,hr,vS.z,dd,hh,n3,no)*(1.-smoothstep(0.,.02,vR.w))*step(vS.w,.98+step(2.42,hr)):0.;as=mix(as,vec3(.60,.605,.595)*(.82+.3*hh),pt);
 // accotement : grave tassée, gagnée par l'herbe
 float ac=smoothstep(-.10,.10,al-hr+(n3.g-.5)*.34+(n2.r-.5)*.22)*(1.-lot)*(1.-vR.w)*(1.-vS.w);
 vec2 g2=vec2(0.);if(ac>.004||${bord?1:0}==1){float o2,h2;vec3 gr=terreC(vP.xz,9.,0.,dd,no,g2,o2,h2);gr=mix(gr,vec3(dot(gr,vec3(.33))),.45)*.92;
  ${bord?'float herb=0.;':'float herb=smoothstep(.55,.95,(al-hr)*.42+n2.b*.55+n3.r*.35)*(1.-smoothstep(1.2,2.4,al-hr)*0.);herb*=step(.25,W-vS.y);'}gr=mix(gr,mix(vec3(.080,.092,.034),vec3(.150,.150,.058),n2.g*.6+n3.b*.5)*(.52+.62*n3.g+.42*texture2D(no,vP.zx/.19).r),herb*.85*ete);
  as=mix(as,gr,ac);g=mix(g*.55,g2,ac);lis*=1.-ac;}
 float gv=step(3700.,vP.x)*step(vP.z,-1800.)*(1.-smoothstep(1.9,3.3,W+(n3.g-.5)*1.1+(n2.r-.5)*.9)),gvo=.5;
 // route empierrée puis chemin de terre d'Ars
 if(gv>.01){float ch=1.-smoothstep(1.36,1.50,W),o3,h3;vec2 g3;vec3 te=terreC(vP.xz,vR.y,ch,dd,no,g3,o3,h3);gvo=o3;float mi=(1.-smoothstep(.16,.42,al+(n3.r-.5)*.35))*smoothstep(mix(.52,.32,ch),mix(.68,.50,ch),n2.g*.6+n3.b*.4),bo=1.-smoothstep(.05,.50,vR.x+(n2.r-.5)*.45+(n3.g-.5)*.35);vec3 he=mix(vec3(.080,.092,.034),vec3(.160,.158,.062),n2.g*.6+n3.b*.5)*(.52+.62*n3.g+.42*texture2D(no,vP.zx/.19).r);as=mix(as,mix(te,he,max(mi*.9,bo)*ete),gv);g=mix(g,g3,gv);lis*=1.-gv;}
 // neige : bandes le long de la chaussée, là où les roues ne passent pas
 float fil=ok>.5?texture2D(no,vec2(vR.y*.21,vS.x*.019)).r*.6+texture2D(no,vec2(vR.y*.63+.3,vS.x*.047)).g*.4:n1.r;
 float two=smoothstep(2.0,2.4,hr),bare=mix(mix(.56+.34*rou,.90+.10*rou,two),.70,lot)+.10*vR.w,e=1.-smoothstep(.05,.80,vR.x+(n2.r-.5)*.7+(n3.g-.5)*.4),ho=smoothstep(-.35,.65,al-hr+(n2.g-.5)*.8)*(1.-lot)*(1.-vR.w)*(1.-vS.w);
 float cov=(1.-bare)*.95+(fil*.62+n2.g*.22+n3.r*.16)*.72+e*.55+ho*.42-.05-rLoc*(.40-.16*e);cov*=1.-ete;cov+=nev*(.10+.16*(1.-rou));gSnow=smoothstep(.54,.70,cov+(hh-.5)*.10);gSnow=mix(gSnow,max(gSnow,(1.-ete)*smoothstep(.12,.5,1.-gvo*.75+n3.g*.3)),gv);
 float slush=smoothstep(.40,.58,cov)*(1.-gSnow)*(1.-gv);
 as=mix(as,vec3(.27,.268,.262)*(.8+.4*hh),smoothstep(.35,.75,fil*.7+n0.b*.35)*.32*(1.-ete)*(1.-.7*rou)); // voile de sel
 gWet=smoothstep(.42,.70,fil*.5+rou*.30+n1.b*.15)*(1.-gSnow)*(1.-ete)*(1.-ac*.6)*(1.-gv);as*=1.-.38*gWet;{float fl=smoothstep(.42,.62,n1.g*.5+n2.r*.35+rou*.18);gWet=max(gWet,mou*(.40+.60*fl)*(1.-gSnow));as*=1.-.45*mou*(1.-gSnow);}
 gWet=max(gWet,lis*.45);
 vec3 sc=mix(vec3(.62,.65,.70),vec3(.84,.87,.92),clamp(n2.b*.5+n3.r*.5+e*.35,0.,1.));sc*=1.-.14*rou*(1.-e);sc=mix(sc,vec3(.50,.485,.46),.30*rou*two);
 diffuseColor.rgb=mix(as,vec3(.27,.275,.28)*(.65+.7*hh),slush*.70);diffuseColor.rgb=mix(diffuseColor.rgb,sc*(.90+.16*hh),gSnow);gG=g*(1.-gWet*.7)*(1.-gSnow*.8);gO=vec2(0.);gSh=gAo=1.;gCav=vec3(1.);gDa=0.;
 if(gSnow>.03&&dd<400.){vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,vec3(0.,1.,0.));
  // passages de roues : neige tassée et sculptures de pneus
  float tas=rou*(1.-e)*step(.9,W);gO*=mix(.75,.25,tas);if(ok>.5&&dd<16.&&tas>.2){float q=al-step(2.0,hr)*hr*.5;q=abs(q)-.74;float ch=sin((vS.x+abs(q)*.8)*6.28318/.052)*smoothstep(.13,.09,abs(q));gCav*=1.+ch*.085*(1.-smoothstep(5.,16.,dd));}
  // parkings : anciennes traces de roues, courbes comme les manœuvres
  if(W<.9&&dd<140.){float f0=textureLod(no,vP.xz/47.,3.).g;vec2 gr=vec2(textureLod(no,(vP.xz+vec2(1.,0.))/47.,3.).g,textureLod(no,(vP.xz+vec2(0.,1.))/47.,3.).g)-f0;float gl=max(length(gr),.004),q=1e3;for(int i=0;i<4;i++)q=min(q,abs(abs(f0-.34-.10*float(i))/gl-.74));float t=1.-smoothstep(.09,.13,q);gCav*=1.-.16*t;gO*=1.-.5*t;gO+=gr/gl*smoothstep(.06,.11,q)*(1.-smoothstep(.12,.19,q))*.5;}
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*gCav,gSnow);gSnow*=1.-smoothstep(.55,.9,uT.w>0.?textureLod(tr,vP.xz*uT.x,1.).b*gWt*(1.-smoothstep(.55,.85,cov)):0.)*.5;}
 ${bord?'float dh=-vR.x;diffuseColor.a=(1.-smoothstep(.25,1.25,dh+(n2.r-.5)*1.1+(n3.g-.5)*.6))*smoothstep(0.,.02,dh+.02);if(diffuseColor.a<.01)discard;':''}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 a=gG*.75*(1.-smoothstep(12.,70.,dd))-gO*.9*gSnow;vec3 N=vNw.y<0.?-vNw:vNw;gW=normalize(N+vec3(-a.x,0.,-a.y));normal=normalize(normalMatrix*gW);}`)
  .replace('#include <opaque_fragment>',`
 ${LUN('gSnow')}
 {vec3 V=normalize(vViewPosition),S=normalize((viewMatrix*vec4(sunD,0.)).xyz),Hh=normalize(V+S);float L=clamp(reflectedLight.directDiffuse.g*6.,0.,1.),F=pow(1.-max(dot(normal,V),0.),5.);
 outgoingLight+=vec3(1.,.92,.80)*pow(max(dot(normal,Hh),0.),mix(22.,140.,gWet))*mix(.045,1.0,gWet)*L*soC(sunD)*(1.-gSnow)+vec3(.42,.56,.78)*jrF(sunD)*F*mix(.05,.50,gWet)*(1.-gSnow);}
#include <opaque_fragment>`)};return road},road=route(0),bord=route(1);
"""+s[b:]
R("return{road,bank,paint}}","return{road,bord,bank,paint}}")
R("M.road.vertexColors=M.bank","M.road.vertexColors=M.bord.vertexColors=M.bank")
# attributs de la voie : distance parcourue, demi-largeur revêtue, sinuosité, bourg
a=s.index(" const HS=24,N=Math.round");b=s.index(" /* congères le long");t=s[a:b]
t=t.replace("*6,","*9,").replace("*6]","*9]").replace("*6)","*9)").replace("*6;","*9;").replace("*6+1]","*9+1]");assert "*6" not in t,t[t.index("*6")-60:t.index("*6")+20]
def Q(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80]);t=t.replace(a,b)
Q("val[o+4]=r.j;","val[o+4]=r.j;val[o+5]=r.s;val[o+6]=r.hr;val[o+7]=r.k;val[o+8]=0;")
Q("aR:[],idx:[]});const id","aR:[],aS:[],idx:[]});const ur=(x,z)=>{let m=0;for(const v of vil)m=Math.max(m,Math.min(1,Math.max(0,(v[2]*.62-Math.hypot(x-v[0],z-v[1]))/60+.5)));return inL(x,z)&&Math.hypot(x-1560,z+960)<330?1:m};const id")
Q("push=(x,y,z,n,a)=>{","push=(x,y,z,n,a,b)=>{");Q("t.aR.push(...a);","t.aR.push(...a);t.aS.push(b[0],b[1],b[2],ur(x,z));")
Q("[-val[o],val[o+2],val[o+3],val[o+4]])","[-val[o],val[o+2],val[o+3],val[o+4]],[val[o+5],val[o+6],val[o+7]])")
Q("m(4)]);id.set(k,v);return v}","m(4)],(()=>{const c=val[a]<0?a:b;return Math.abs(val[a+5]-val[b+5])<3?[m(5),m(6),m(7)]:[val[c+5],val[c+6],val[c+7]]})());id.set(k,v);return v}")
Q("['aR',t.aR,4]])","['aR',t.aR,4],...(t.aS?[['aS',t.aS,4]]:[])])")
s=s[:a]+t+s[b:]
# accotements d'été le long du bord extérieur
R("bankKm+=len/1000;const n=","acco(p,L,len);bankKm+=len/1000;const n=")
R(" const starts=[...edges.keys()]",""" const at=new Map(),acco=(p,L,len)=>{const n=Math.max(2,Math.round(len/(mobile?3.2:2)));let k=0,pr=null;for(let i=0;i<=n;i++){const d=len*i/n;while(k<p.length-2&&L[k+1]<d)k++;const f=(d-L[k])/Math.max(1e-6,L[k+1]-L[k]),A=p[k],B=p[k+1],x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f,g=grad(x,z),r=q(x,z),w=r.w,s=r.s,hr=r.hr,v=bd(x+g[0]*.9,z+g[1]*.9);if(v<.5||inQ(x,z,1.6)||x>1489&&x<1511&&z>-1021&&z<-1002){pr=null;continue}
   const wd=v<1.8?.55:1,tk=Math.floor((z+H/2)/384)*99+Math.floor((x+W/2)/384),pf=[0,.35,.85,1.45].map((o,m)=>{const X=x+g[0]*o*wd,Z=z+g[1]*o*wd,h=hAt(X,Z)+.03;return[X,m===0?y+.004:m===1?Math.max(h,y-.04):m===2?Math.max(h,y-.14):h,Z,o]});
   const pose=()=>{let t=at.get(tk);if(!t)at.set(tk,t={pos:[],nor:[],col:[],aR:[],aS:[],idx:[]});const b=t.pos.length/3;return[t,b]},ecr=(t,P,w,s,hr)=>P.forEach((c,m)=>{const a=P[Math.max(0,m-1)],b=P[Math.min(3,m+1)],sl=(b[1]-a[1])/(Math.hypot(b[0]-a[0],b[2]-a[2])||.1),l=Math.hypot(sl,1);t.pos.push(c[0],c[1],c[2]);t.nor.push(-g[0]*sl/l,1/l,-g[1]*sl/l);t.col.push(...shade(litAt(c[0],c[2])));t.aR.push(-c[3],w+c[3]+.4,w,0);t.aS.push(s,Math.min(hr,w-.1),0,0)});
   if(pr&&pr.tk!==tk){const[t,b]=pose();ecr(t,pr.pf,pr.w,pr.s,pr.hr);pr={...pr,b,tk}}const[t,b]=pose();ecr(t,pf,w,s,hr);if(pr)for(let m=0;m<3;m++){const a=pr.b+m,c=b+m;t.idx.push(a,c,a+1,a+1,c,c+1)}pr={tk,b,pf,w,s,hr}}};
 const starts=[...edges.keys()]""")
R(" for(const t of bt.values())G.hiver.push(mesh(t,M.bank));"," for(const t of bt.values())G.hiver.push(mesh(t,M.bank));for(const t of at.values()){const m=mesh(t,M.bord);m.visible=false;(G.ete??=[]).push(m)}")
# axe et rives : désormais dans la matière
R("  for(let i=0;i+2<S.length;i++){const m=i%9;if(m===0&&ok[i]&&ok[i+2])strip([S[i],S[i+1],S[i+2]],.13);if(i%4===0&&ok[i]&&ok[i+2]&&E[i]&&E[i+2])for(const s of[-1,1])strip([0,1,2].map(k=>{const v=S[i+k];return[v[0]-v[3]*(v[4]-.42)*s,v[1]+v[2]*(v[4]-.42)*s]}),.15)}\n","")
R("const ok=S.map(s=>s[4]>2.35&&q(s[0],s[1]).j<=0),E=S.map(s=>s[4]>2.85);","")
# congères : la neige des pistes (vagues de vent, grain, traces), avec des mottes de déneigement
a=s.index(" vec2 qb=vP.xz+vP.y*vec2(.30,.22);");b=s.index("`)\n",a)
s=s[:a]+" vec4 mt=texture2D(tT,(vP.xz+vP.y*vec2(.30,.22))/3.4);float pr=1.-smoothstep(14.,60.,dd),mo=smoothstep(.34,.70,mt.b);vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;vec3 Nb=normalize(vNw);if(Nb.y<0.)Nb=-Nb;neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,Nb);gO-=(mt.rg-.5)*.8*pr*(1.-vR.x*.5);diffuseColor.rgb*=gCav*(1.-pr*.10*(1.-mo));"+s[b:]
a=s.index(" {vec3 N=normalize(vNw);vec2 a=(texture2D(sn,vP.xz/1.9");b=s.index("`)};",a)
s=s[:a]+" gW=normalize(Nb+vec3(gO.x,0.,gO.y));normal=normalize(normalMatrix*gW);`).replace('#include <opaque_fragment>',`${LUN('(1.-vR.x*.8)')}\n#include <opaque_fragment>`)};"+s[b+4:]
i=s.index("const bank=new")
a=s.index("Object.assign(s.uniforms,{no:",i);s=s[:a]+"Object.assign(s.uniforms,UNSOL(),{mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL,no:"+s[a+len("Object.assign(s.uniforms,{no:"):]
a=s.index("varying vec3 vNw;'+NZ)",i);s=s[:a]+"varying vec3 vNw;uniform sampler2D tT;'+NZ+NB)"+s[a+len("varying vec3 vNw;'+NZ)"):]
R("const NZ=`","const NB=`precision highp sampler2DArray;uniform sampler2DArray mn;uniform sampler2D tr;uniform vec4 uT;\n#define PASN ${matchMedia('(pointer:coarse)').matches?6:12}\n`+NEIGE;\nconst NZ=`")
R("export function roadMats(tx){","export function roadMats(tx,LYR){")
R("litAt,shade}){","litAt,shade,LYR}){");R("roadMats(tx)","roadMats(tx,LYR)")
R("const vil=[[...O.places[0].p,1150],[...O.places[1].p,520],[...O.places[2].p,560]],","const vil=[[...O.places[0].p,1150],[...O.places[1].p,520],[...O.places[2].p,560]],_v=[...vil,[1560,-960,330]].forEach((v,i)=>VIL.value[i].set(v[0],v[1],v[2]*.8)),")
open(p,'w',encoding='utf8').write(s)

p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R("export const NEIGE=`","export const NEIGE=`uniform sampler2D tP;uniform vec3 uVi[4];")
R("import*as T from'three';","import*as T from'three';import{UNSOL,VIL}from'./sols.js';")
# empreintes déjà là dans les bourgs, par plages irrégulières
R(" // neige retournée : bords émiettés et fond raclé"," // bourgs : allées et venues à pied\n if(pou>.01&&dd<120.){float vi=0.;for(int i=0;i<4;i++)vi=max(vi,1.-smoothstep(.75,1.,distance(p,uVi[i].xy)/uVi[i].z));vi*=smoothstep(.47,.60,n1.r*.45+n2.g*.55)*(1.-dans)*pou;if(vi>.01){vec4 a=textureGrad(tP,p/6.,gx1/6.,gx2/6.);vec2 p2=mat2(.6,.8,-.8,.6)*p/6.7+.31;vec4 b=textureGrad(tP,p2,gx1/6.7,gx2/6.7);b.rg=mat2(.6,-.8,.8,.6)*(b.rg-.5)+.5;float s2=smoothstep(.45,.60,n2.r);b=mix(vec4(.5,.5,.62,0.),b,s2);float q=(1.-smoothstep(60.,120.,dd))*vi;gO+=((a.rg-.5)+(b.rg-.5))*2.6*q;cav*=1.-.30*max(a.a,b.a)*q;gO*=1.-.4*max(a.a,b.a)*q;}}\n // neige retournée : bords émiettés et fond raclé")
i=s.index("export function groundMat");s=s[:i]+r"""// lumière de la neige, commune au terrain, aux congères et aux routes : ombre des creux, bleu diffus, éclats ; k : part de neige
export const LUN=k=>`
 #if NUM_DIR_LIGHTS > 0
 if(ete<.5){float kn=${k};vec3 d0=reflectedLight.directDiffuse,d1=d0*mix(1.,gSh,kn);outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight-=reflectedLight.indirectDiffuse*(1.-gAo)*kn;
  vec3 V=normalize(cameraPosition-vP),H=normalize(V+sunD);float nl=dot(gW,sunD),nv=max(dot(gW,V),0.),L=clamp(reflectedLight.directDiffuse.g*1.15,0.,1.);
  outgoingLight+=vec3(.16,.27,.44)*smoothstep(-.35,.25,nl)*(1.-smoothstep(.15,.6,nl))*gSh*.34*kn*smoothstep(0.,.12,L+.02);
  float sp=pow(max(dot(gW,H),0.),26.)*.17+pow(1.-nv,5.)*.16*smoothstep(.0,.6,dot(-V.xz,sunD.xz)+.35);outgoingLight+=vec3(1.,.93,.82)*sp*L*kn;
  if(dd<90.&&kn>.2)outgoingLight+=vec3(1.,.93,.82)*eclats(vP.xz,dd,gW,H)*(1.-smoothstep(45.,90.,dd))*5.*L*kn;}
 #endif`;
"""+s[i:]
# bourgs : sol plat bien enneigé, plus de plaques sombres
R("+(rk-.5)*.35*(1.-flt);gRock=","+(rk-.5)*.35*(1.-flt);{float vi=0.;for(int i=0;i<4;i++)vi=max(vi,1.-smoothstep(.85,1.25,distance(vP.xz,uVi[i].xy)/uVi[i].z));ed+=vi*mix(.12,.62,flt);}gRock=")
R("tr:NEI.tr,uT:NEI.uT,...U}","tr:NEI.tr,uT:NEI.uT,tP:UNSOL().tP,uVi:VIL,...U}")
open(p,'w',encoding='utf8').write(s)

p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{ars,arsMaisons,ARS}from'./ars.js';","import{ars,arsMaisons,ARS}from'./ars.js';import{solsTex,surPiste}from'./sols.js';")
R("const tx=await loadTex(ren);","const tx=await loadTex(ren);solsTex(ren,mobile);")
R("W,H,RN,litAt,shade});","W,H,RN,litAt,shade,LYR});O.ete=()=>ETE.value>.5;O.enf=(x,z)=>RF.q(x,z).sd<0?.013:.026+.06*(ski.GL?ski.GL.neige(x,z).p:.5);")
# remontées : le siège passe à hauteur d'assise en gare, tourne autour de la poulie, la perche suit le skieur
R("+(e?Math.min(ch,4.6):ch)","+(e?Math.min(ch,isC?3.28:4.6):ch)")
R("box(1.6,ph+.4,2,0,(ph-.4)/2,-2,'#8d959c')","box(1.6,ph+.4,2,0,(ph-.4)/2,i?2:-2,'#8d959c')")
R("[box(off*2+2.4,2.2,9,0,ph+1.2,0,i?'#e9edf1':'#e9edf1'),box(off*2+2.6,.35,9.4,0,ph+2.45,0,'#f8fbff'),","[...gareTop(off,ph,i?-1:1),")
R("box(3,2.8,3,off+5,1.2,0,'#8a5a37'),box(3.6,.35,3.6,off+5,2.75,0,'#f8fbff')]","...cabane(off+5.4,3,2.6)]")
R("box(2.4,2.6,2.4,off+3.2,1.1,0,'#8a5a37'),box(3,.3,3,off+3.2,2.5,0,'#f8fbff')]","...cabane(off+3.6,2.4,2.4)]")
R(" const cnt={chair:[],tow:[],cabin:[]};",""" // carter de gare en coque arrondie : section constante, nez effilé côté ligne, neige sur le dessus
 const gareTop=(off,ph,s)=>{const w=off+.75,S=[[-w-1.1,.30,.30],[-w-.75,.72,.62],[-w*.5,1,.95],[0,1,1],[3.2,.96,.92],[4.9,.80,.62],[5.6,.62,.36]],n=22,m=(dy,ep,c,k)=>{const P=[],X=[];S.forEach(([z,a,h],i)=>{for(let j=0;j<=n;j++){const t=j/n*Math.PI*2,co=Math.cos(t),si=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**.55;P.push(f(co)*w*a*k,ph+dy+f(si)*ep*h,z*s);if(i&&j){const b=i*(n+1)+j,q=b-n-1;s<0?X.push(q-1,b-1,q,q,b-1,b):X.push(q-1,q,b-1,q,b,b-1)}}});for(const i of[0,S.length-1]){const o=P.length/3;P.push(0,ph+dy,S[i][0]*s);for(let j=0;j<n;j++){const b=i*(n+1)+j;(i>0)===(s>0)?X.push(o,b,b+1):X.push(o,b+1,b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(X);g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.computeVertexNormals();return paintG(g,c)};
  return[m(1.02,.62,'#d9dee3',1),m(.62,.30,'#39424b',.93),m(1.62,.14,'#f8fbff',.97),paintG(new T.CylinderGeometry(off,off,.16,28,1).translate(0,ph+.02,(-off*.42+.4)*s),'#2b333b')]};
 const cabane=(x,w,h)=>[box(w,h,w,x,h/2-.4,0,'#7a5236'),box(w+.06,.85,w*.72,x,h*.62-.2,0,'#1d2a35'),box(w*.72,.85,w+.06,x,h*.62-.2,0,'#1d2a35'),box(w+.8,.10,w+.8,x,h-.36,0,'#4a3426'),box(w+.7,.26,w+.7,x,h-.18,0,'#f8fbff')];
 const cnt={chair:[],tow:[],cabin:[]};""")
# côté d'embarquement et cabane : du côté sans bâtiment réel
R("nx=Math.cos(a),nz=-Math.sin(a);\n","[sg,ko]=coteLibre(l,a,off),nx=Math.cos(a)*sg,nz=-Math.sin(a)*sg;\n")
R("if(e){const k=b?off+5:off+3.2;O.fut.push([p[0]+Math.cos(a)*k,p[2]-Math.sin(a)*k,b?1.7:1.35])}","if(e&&!ko[i?1:0]){const k=b?off+5.4:off+3.6;O.fut.push([p[0]-nx*k,p[2]-nz*k,b?1.7:1.35])}")
R("...cabane(off+5.4,3,2.6)]","...ko[i?1:0]?[]:cabane(-sg*(off+5.4),3,2.6)]")
R("...cabane(off+3.6,2.4,2.4)]","...ko[i?1:0]?[]:cabane(-sg*(off+3.6),2.4,2.4)]")
R(" const cabane=(x,w,h)=>",""" const batiPres=(x,z,m)=>{for(const b of O.builds){const r=b.r;if(!r||Math.abs(r[0][0]-x)>60||Math.abs(r[0][1]-z)>60)continue;let ins=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const p=r[i],q=r[j],ux=q[0]-p[0],uz=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*ux+(z-p[1])*uz)/(ux*ux+uz*uz||1)));if(Math.hypot(p[0]+ux*t-x,p[1]+uz*t-z)<m)return true;if((p[1]>z)!==(q[1]>z)&&x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0])ins=!ins}if(ins)return true}return false};
 const coteLibre=(l,a,off)=>{const fx=Math.sin(a),fz=Math.cos(a),nx=fz,nz=-fx,n=[0,0];[1,-1].forEach((s,k)=>{for(let d=-9;d<=11;d+=2)for(const w of[off,off+1.4,off+2.8])if(batiPres(l[0][0]+fx*d+nx*s*w,l[0][1]+fz*d+nz*s*w,.9))n[k]++;for(let d=-9;d<=3;d+=3)if(batiPres(l.at(-1)[0]+fx*d+nx*s*off,l.at(-1)[1]+fz*d+nz*s*off,1.2))n[k]++});const sg=n[1]<n[0]?-1:1,k=off+(off>2?5.4:3.6);return[sg,[l[0],l.at(-1)].map(p=>batiPres(p[0]-nx*sg*k,p[1]-nz*sg*k,3.2))]};
 const cabane=(x,w,h)=>""")
# une gare ne tombe jamais dans un bâtiment : le bout de ligne recule jusqu'au premier endroit libre
R("l=l.slice().reverse();L.l=l;","l=l.slice().reverse();l=degage(degage(l).reverse()).reverse();L.l=l;")
R(" const coteLibre=",""" const degage=l=>{l=l.map(p=>p.slice(0,2));const pris=(p,q)=>{const n=Math.hypot(q[0]-p[0],q[1]-p[1])||1,x=(q[0]-p[0])/n,z=(q[1]-p[1])/n;return[-4,0,4,8].some(d=>[-2.6,0,2.6].some(w=>batiPres(p[0]+x*d+z*w,p[1]+z*d-x*w,.8)))};const l0=l.map(p=>p.slice());for(let m=0;m<16&&pris(l[0],l[1]);m++){let r=3;while(r>0&&l.length>2){const n=Math.hypot(l[1][0]-l[0][0],l[1][1]-l[0][1]);if(n>r+4){l[0]=[l[0][0]+(l[1][0]-l[0][0])*r/n,l[0][1]+(l[1][1]-l[0][1])*r/n];r=0}else{r-=n;l.shift()}}if(m===15)return l0}return l};
 const coteLibre=""")
R("cnt[kind].push({pts,","(q=>{cnt[kind].push(q);if(s>0)(L.cab??=[]).push(q)})({d:0,x:0,y:0,z:0,ya:0,pts,")
R("sx:isC?(D.occ[L.n]||4)*.52/2.1:1})","sx:isC?(D.occ[L.n]||4)*.52/2.1:1})")
i=s.index("function moveLifts(t){");j=s.index("/* ---------- étiquettes",i)
s=s[:i]+"""O.ligne=(c,d)=>{const p=c.pts;let k=c.k||1;if(p[k-1][3]>d)k=1;while(k<p.length-1&&p[k][3]<d)k++;c.k=k;const A=p[k-1],B=p[k],f=(d-A[3])/Math.max(.01,B[3]-A[3]);return[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f]};
function moveLifts(t,dt=.016){if(!G.lifts.visible)return;for(const[m,a]of movers){a.forEach((c,i)=>{const d0=(c.o+(ETE.value&&!c.ouv?0:t*c.v))%c.len,d=c.s>0?d0:c.len-d0,E=c.off*1.5708,ha=d>c.len/2,e=Math.min(d,c.len-d),th=e<E?(1-e/E)*1.5708:0,co=Math.cos(th),si=Math.sin(th),l=th?ha?c.len-E+c.off*si:E-c.off*si:d,p=O.ligne(c,l),lat=c.off*c.s*co,u=O.ligne(c,Math.max(0,d-4)),w=O.ligne(c,Math.min(c.len,d+4)),un=Math.hypot(w[0]-u[0],w[2]-u[2])||1,fx=(w[0]-u[0])/un,fz=(w[2]-u[2])/un,q=(ha?-1:1)*si;
  c.d=d;c.x=p[0]+c.nx*lat;c.y=p[1];c.z=p[2]+c.nz*lat;c.ya=th?Math.atan2(c.s*co*fx+q*c.nx,c.s*co*fz+q*c.nz):Math.atan2(c.s*fx,c.s*fz);let sy=1,rx=0;
  if(c.off<2&&c.s>0){c.te=(c.te||0)+((c.oc&&c.oc[0]?1:0)-(c.te||0))*Math.min(1,dt*3.5);if(c.te>.01){const b=2.55,q=O.ligne(c,d-b),h=c.y-surf(q[0]+c.nx*c.off,q[2]+c.nz*c.off)-.78;rx=Math.atan2(b,h)*c.te;sy=1+(Math.hypot(b,h)/2.7-1)*c.te}}
  dummy.position.set(c.x,c.y,c.z);dummy.rotation.set(rx,c.ya,0,'YXZ');dummy.scale.set(c.sx,sy,1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true}dummy.rotation.set(0,0,0,'XYZ')}

"""+s[j:]
R("__v={TPS,","__v={moveLifts,TPS,")
R("moveLifts(T0);if(!saison)","moveLifts(T0,dt);if(!saison)")
R("ski.GL.files(T0,p)","ski.GL.files(T0,p,ski.on&&(ski.mode==='ski'||ski.mode==='rando'))")
R("for(const m of G.hiver)m.visible=!v;","for(const m of G.hiver)m.visible=!v;for(const m of G.ete||[])m.visible=!!v;")
R("&&!surTerrain(x,z)&&","&&!surTerrain(x,z)&&!surPiste(x,z)&&")
R("k&&RF.q(x,z).sd<3)return;","k&&(RF.q(x,z).sd<3||surPiste(x,z)))return;")
open(p,'w',encoding='utf8').write(s)
