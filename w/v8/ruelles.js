// Ruelles et places pavées du vieux Beuil : posées sur le relief laser de 0,83 m, tracé tiré d'OpenStreetMap et des murs relevés (w/ruelles.py)
import{surDome}from'./dome_sol.js';import{surRampe}from'./rampe.js';import*as T from'three';import{ETE,MOU,NEV,LUN,NEI,sun}from'./gfx.js';import{UNSOL,VIL}from'./sols.js';import{RU}from'./ruelles_data.js';
const cl=(v,a,b)=>v<a?a:v>b?b:v;let D=null;
export const prepRuelles=i=>{D=i.d};
const pic=(i,j,b)=>D[(b*RU.h+j)*RU.w+i];
// distance signée au bord du pavage (m, positive dedans), ou -9
export const bordRuelle=(x,z)=>{if(!D)return-9;const u=(x-RU.x)/RU.p-.5,v=(z-RU.z)/RU.p-.5;if(u<0||v<0||u>=RU.w-1||v>=RU.h-1)return-9;const i=u|0,j=v|0,s=u-i,t=v-j;return((pic(i,j,0)*(1-s)+pic(i+1,j,0)*s)*(1-t)+(pic(i,j+1,0)*(1-s)+pic(i+1,j+1,0)*s)*t-128)/80};
export const enRuelle=(x,z,m=0)=>{const d=bordRuelle(x,z);return d>-Math.min(m,1.4)&&d>-9};
// place Joseph Garnier : pavée d'un mur à l'autre, la chaussée du plan n'y existe pas en vrai
const PLJ=[[3207,-1375.6],[3203.3,-1369.6],[3205.2,-1367.6],[3201,-1359.2],[3212.77,-1355.36],[3212.03,-1353.12],[3218.13,-1351.08],[3220.17,-1351.42],[3232.27,-1341.45],[3233.1,-1349.9],[3233.2,-1355.8],[3226.6,-1361],[3226.6,-1363.2],[3224.6,-1364.4],[3222.8,-1361.9],[3210.4,-1372.3],[3208.6,-1376.2]];
// place San-Bastia et rue Napoléon III : pavées d'un mur à l'autre (vues à pied de 2015), jusqu'aux granges de l'ouest
const PSB=[[3094.3,-1367.2],[3096.9,-1371.2],[3098.3,-1369.6],[3102.2,-1366.6],[3103.6,-1366.2],[3107.2,-1364.6],[3118.1,-1361.1],[3118.6,-1360.4],[3128.5,-1360.6],[3133.4,-1360.4],[3139.3,-1359.2],[3142,-1358.4],[3150,-1358],[3158,-1357.5],[3157,-1347],[3150,-1345],[3137,-1348.8],[3136.6,-1355],[3129.4,-1356.1],[3118.6,-1356.6],[3111.5,-1357.4],[3106,-1358.8],[3106.8,-1360.6],[3101.2,-1362.7]];
const dansP=(P,x,z)=>{let c=0;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c^=1;return c};
// là, le terrain n'est pas creusé sous la chaussée du plan (patch73.py) : il porte les pavés
export const pave=(x,z)=>x>3092&&x<3160&&z<-1343&&z>-1373&&!!dansP(PSB,x,z);
const COURS=[[[-1514.1,-1795.1],[-1506.6,-1794.5],[-1505.2,-1793.2],[-1507.5,-1791.6],[-1515.5,-1792.6]],[[-1438.9,-1759.7],[-1426.2,-1755.0],[-1426.0,-1746.6],[-1428.4,-1745.0],[-1434.5,-1750.2],[-1440,-1754.9],[-1443.5,-1758]],[[-1424.2,-1746.9],[-1419.4,-1748.3],[-1416.6,-1750.8],[-1409.3,-1746.3],[-1411.8,-1740.3],[-1413.9,-1737.4],[-1414.5,-1734.2],[-1417.3,-1735],[-1422.3,-1739.2],[-1426.5,-1743.2]]];// devant les garages du 673 et cours des deux maisons neuves de la voie 27 : ni bas-côté, ni voiture garée, ni lampadaire
export const surPlace=(x,z)=>x<-1400&&z<-1730&&COURS.some(p=>dansP(p,x,z))||dansP(PLJ,x,z)||dansP(PSB,x,z)||surRampe(x,z)||surDome(x,z);
// hauteur des pavés : au-dessus de la chaussée là où le plan en met une, fondu d'un mètre autour
let PLH=null;const solP=(x,z,y)=>PLH?PLH(x,z,y):y;
export function ruelles({PA,hAt,shade,litAt,tx,LYR,NB,NZ,head,mesh,O,q,sc}){
 const p=PA.find(p=>p.fin);if(!p||!D)return;
 // image pour la carte graphique : distance au bord, distance aux murs, axe des pavés
 const px=new Uint8Array(RU.w*RU.h*4);for(let k=0;k<RU.w*RU.h;k++){px[k*4]=D[k];px[k*4+1]=D[RU.w*RU.h+k];px[k*4+2]=D[2*RU.w*RU.h+k];px[k*4+3]=255}
 const tR=new T.DataTexture(px,RU.w,RU.h);tR.magFilter=tR.minFilter=T.LinearFilter;tR.needsUpdate=true;
 PLH=(x,z,y)=>{const r=q(x,z),d=r.sd,h=r.y+.05;if(!surPlace(x,z)||d>1.5||h-y>.6)return y;const f=cl((1.5-d)/1.2,0,1);return y+Math.max(0,h-y)*f};
 const t={pos:[],nor:[],col:[],aR:[],idx:[]},N=new Map(),som=(i,j)=>{const k=j*p.w+i;let n=N.get(k);if(n!=null)return n;const x=p.x0+i*p.dx,z=p.z0+j*p.dz,e=.9,gx=(hAt(x-e,z)-hAt(x+e,z))/(2*e),gz=(hAt(x,z-e)-hAt(x,z+e))/(2*e),l=Math.hypot(gx,1,gz);n=t.pos.length/3;t.pos.push(x,solP(x,z,p.z[k]+.03),z);t.nor.push(gx/l,1/l,gz/l);t.col.push(...shade(litAt(x,z)));t.aR.push(0,0,0,0);N.set(k,n);return n};
 for(let j=0;j<p.h-1;j++)for(let i=0;i<p.w-1;i++){const x=p.x0+(i+.5)*p.dx,z=p.z0+(j+.5)*p.dz;const bR=bordRuelle(x,z);if(bR<-.65||q(x,z).sd<.1&&!surPlace(x,z))continue;if(bR<.15||surPlace(x,z)){const e=.42,H=[hAt(x-e,z-e),hAt(x+e,z-e),hAt(x-e,z+e),hAt(x+e,z+e)];if(Math.max(...H)-Math.min(...H)>(dansP(PLJ,x,z)?.5:1.25))continue}const a=som(i,j),b=som(i+1,j),c=som(i,j+1),d=som(i+1,j+1);t.idx.push(a,c,b,b,c,d)}
 const M=new T.MeshLambertMaterial({color:'#fff',vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1.2,polygonOffsetUnits:-3});M.customProgramCacheKey=()=>'ruelle';
 M.onBeforeCompile=s=>{Object.assign(s.uniforms,UNSOL(),{tR:{value:tR},uR:{value:new T.Vector4(RU.x,RU.z,RU.w*RU.p,RU.h*RU.p)},mn:LYR.mn,tr:NEI.tr,uT:NEI.uT,uVi:VIL,no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun},ete:ETE,mou:MOU,nev:NEV});head(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vNw;uniform sampler2D tG,tR;uniform vec4 uR;float gNe;vec2 gGr;float hs(float a){return fract(sin(a*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}'+NZ+NB).replace('#include <map_fragment>',`
 float dd=length(vViewPosition),px=max(dd*.0011,.0015),pr=1.-smoothstep(14.,46.,dd);
 vec3 n1=texture2D(no,vP.xz/17.).rgb,n2=texture2D(no,vP.xz/4.7).rgb,n3=texture2D(no,vP.xz/1.13).rgb,n4=texture2D(no,vP.zx/.31).rgb;vec4 gt=texture2D(tG,vP.xz/1.5);
 vec2 mU=(vP.xz-uR.xy)/uR.zw;vec4 R_=texture2D(tR,mU);float bo_=(R_.r*255.-128.)/80.,mur=R_.g*2.55;
 if(bo_+(n3.g-.5)*.10+.5*(1.-smoothstep(.55,1.05,mur))<0.)discard;bo_+=.5*(1.-smoothstep(.55,1.05,mur));
 float an=texelFetch(tR,ivec2(mU*vec2(textureSize(tR,0))),0).b*3.14159;vec2 A=vec2(cos(an),sin(an)),q=vec2(dot(vP.xz,A),dot(vP.xz,vec2(-A.y,A.x)));
 // pavés autobloquants à bords ondulés, 22 x 11 cm, posés en travers de la ruelle
 vec2 b=vec2(q.y,q.x)/vec2(.225,.1125);float on=.09*sin(b.x*12.566);float ro=floor(b.y+on);b.x+=.5*mod(ro,2.);vec2 id=vec2(floor(b.x+.10*sin((b.y+on)*6.283)),ro),f=vec2(fract(b.x+.10*sin((b.y+on)*6.283)),fract(b.y+on));
 vec2 e=min(f,1.-f)*vec2(.225,.1125);float jo=min(e.x,e.y),J=(1.-smoothstep(.003,.0045+px,jo));
 float hp=h2(id);vec3 c=mix(vec3(.300,.268,.236),vec3(.405,.366,.322),hp*pr+.5*(1.-pr));c=mix(c,vec3(.36,.285,.235),step(.86,h2(id+5.3))*.55*pr);c=mix(c,vec3(.245,.240,.232),step(.90,h2(id+9.1))*.6*pr);
 c*=(.80+.24*n1.g+.18*n2.g)*mix(1.,.72+.54*gt.a,pr);
 // passage poli au milieu, crasse et sable dans les joints, taches
 float pas_=smoothstep(.7,1.6,mur);c*=mix(.88,1.06,pas_);c=mix(c,mix(vec3(.13,.118,.098),vec3(.25,.225,.18),n3.r)*(.8+.4*n4.g),pr*J*(.72+.28*n2.r));c*=mix(.86,1.,pr);
 c*=1.-.26*smoothstep(.55,.70,n2.b*.55+n3.g*.45);c*=1.-.16*smoothstep(.50,.8,n4.r)*pr;
 // dalles de pierre en haut de San-Bastia et rue du Four, calade de galets devant la maison du Soleïaire
 {vec2 p=vP.xz-vec2(3149.2,-1357.75),s_=vec2(dot(p,vec2(.961,.276)),dot(p,vec2(-.276,.961)));float da=step(5.75,s_.x)*step(s_.x,13.)*step(-4.,s_.y)*step(s_.y,2.9)+step(0.,s_.x)*step(s_.x,5.75)*step(s_.y,-.2)*step(-6.,s_.y);
 float ca=0.;
 if(da+ca>.5){vec2 w=vP.xz*(ca>.5?8.5:1.55)+n3.rg*(ca>.5?.35:.25),g=floor(w);float a=9.,b2=9.,h=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=g+vec2(i,j),q_=o+.2+.6*vec2(h2(o),h2(o+3.7));float d=distance(q_,w);if(d<a){b2=a;a=d;h=h2(o+9.1);}else b2=min(b2,d);}float jt=smoothstep(.02,ca>.5?.22:.07,b2-a);
  c=ca>.5?mix(vec3(.20,.19,.17),mix(vec3(.30,.30,.30),vec3(.47,.46,.44),h),mix(.75,jt,pr)):mix(vec3(.29,.28,.255),mix(vec3(.37,.355,.33),vec3(.47,.45,.41),h),jt);c*=(.78+.22*n2.g+.16*n4.g);gGr=(gt.rg-.5)*.6;}}c=mix(c,c*vec3(1.05,.93,.84),smoothstep(.5,.75,n1.r*.6+n2.b*.4)*.6);
 gGr=(gt.rg-.5)*.8+(f-.5)*pow(max(abs(f.x-.5),abs(f.y-.5))*2.,6.)*1.3*(1.-smoothstep(5.,18.,dd))*vec2(1.);
 // reprises au ciment, plaques d'égout, salissures et herbe au pied des murs
 c=mix(c,vec3(.27,.265,.25)*(.8+.4*n3.g),smoothstep(.735,.75,n2.r*.55+n1.b*.45)*.85);
 {vec2 g=floor(vP.xz/vec2(13.,11.)),o=(g+.25+.5*vec2(h2(g),h2(g+7.3)))*vec2(13.,11.),w=vP.xz-o;w=vec2(dot(w,A),dot(w,vec2(-A.y,A.x)));float m=max(abs(w.x)-.36,abs(w.y)-.30);if(h2(g+2.1)>.45&&m<.04&&bo_>.7){float d=length(w),st=step(.5,fract((w.x+w.y)/.055))*.5+step(.5,fract((w.x-w.y)/.055))*.5;c=m>0.?vec3(.30,.295,.28):vec3(.085,.08,.075)*(.8+.5*st*pr)*(1.-.6*(1.-smoothstep(.006,.006+px,abs(d-.27)))*pr);gGr*=.3;}}
 float pi_=1.-smoothstep(.0,.42,mur+(n3.r-.5)*.35);c*=1.-.40*pi_;c*=1.-.20*smoothstep(.5,.85,n2.g*.5+n3.b*.5);
 c=mix(c,vec3(.055,.075,.024)*(.6+.9*n4.g),ete*max(pi_*smoothstep(.68,.76,n2.b*.5+n4.r*.5)*.6,(1.-smoothstep(.02,.14,bo_))*smoothstep(.50,.64,n3.b*.5+n4.r*.5)*.8*smoothstep(.3,.6,mur)));
 // trop raide pour des pavés : maçonnerie de moellons
 {float rd=smoothstep(.30,.42,1.-normalize(vNw).y);if(rd>.01){vec2 w=vec2(dot(vP.xz,normalize(vec2(-vNw.z,vNw.x)+1e-5)),vP.y)*vec2(3.2,4.6)+n3.rg*.6;vec2 g=floor(w);float a=9.,b2=9.,h=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 o=g+vec2(i,j),p=o+.2+.6*vec2(h2(o),h2(o+3.7));float d=distance(p,w);if(d<a){b2=a;a=d;h=h2(o+9.1);}else b2=min(b2,d);}float jt=smoothstep(.04,.16,b2-a);c=mix(c,mix(vec3(.27,.25,.22),mix(vec3(.24,.225,.20),vec3(.42,.385,.32),h),jt)*(.75+.5*n4.g),rd);}}
 c*=1.-.36*mou;gWet=mou*.5;
 // hiver : passage tassé au milieu, neige contre les murs
 vec3 u1=texture2D(no,vP.xz/190.).rgb,u2=texture2D(no,vP.xz/23.).rgb;vec3 Nb=normalize(vNw);gO=vec2(0.);gSh=gAo=1.;gCav=vec3(1.);gDa=0.;gNe=0.;
 if(ete<.5){float bo=max(1.-smoothstep(.10,.75,min(mur,bo_+.25)+(n3.g-.5)*.3),smoothstep(1.6,3.2,min(mur,bo_+1.))*.55),co=bo*.60+n2.g*.42+n1.r*.30+(n3.b-.5)*.22+.10+nev*.25;gNe=smoothstep(.54,.72,co);c=mix(c,vec3(.36,.36,.365)*(.7+.5*n3.g),smoothstep(.36,.56,co)*.75);neigeSol(vP.xz,dd,vec4(0.,.5,.5,0.),u1,u2,Nb);vec3 nc=mix(vec3(.60,.62,.66),vec3(.85,.88,.93),clamp(bo*.8+n3.r*.35,0.,1.));c=mix(c,nc*gCav*(.92+.14*n3.g),gNe);}
 diffuseColor.rgb=c;`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec2 a=gGr*.5*(1.-smoothstep(8.,40.,dd))*(1.-gNe);gW=normalize(Nb+vec3(gO.x*.9*gNe-a.x,0.,gO.y*.9*gNe-a.y));normal=normalize(normalMatrix*gW);}`).replace('#include <opaque_fragment>',`${LUN('gNe')}
#include <opaque_fragment>`)};
 const m=mesh(t,M);m.renderOrder=2.5;
 // garde-corps : lisse en bois sur barreaux de fer, comme sur les photos ; place supposée d'après la pente
 const S={murs:[],mesh:m,tris:t.idx.length/3},G=[],BE=O.BE??={r:[],q:[],m:[],p:[]},A10=location.hash!=='#s10',bx=(a,b,y0,y1,w,c)=>{const L=Math.hypot(b[0]-a[0],b[2]-a[2],b[1]-a[1]),g=new T.BoxGeometry(w,y1-y0,L+.02),X=(a[0]+b[0])/2,Y=(a[1]+b[1])/2,Z=(a[2]+b[2])/2;g.applyMatrix4(new T.Matrix4().lookAt(new T.Vector3(...a),new T.Vector3(...b),new T.Vector3(0,1,0)));g.translate(X,Y+(y0+y1)/2,Z);G.push([g,c])};
 const GC=[];for(const l of RU.gc){let c=[];const fin=()=>{let L=0;for(let i=1;i<c.length;i++)L+=Math.hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1]);if(L>=2.4)GC.push(c);c=[]};for(const p of l){if(q(p[0],p[1]).sd<.15)fin();else c.push(p)}fin()}
 for(const l of GC){const P=l.map(([x,z])=>[x,hAt(x,z)+.02,z]);{const y=P.map(p=>p[1]);for(let i=1;i<P.length-1;i++)P[i][1]=Math.max(y[i],Math.min(y[i]+.45,(y[i-1]+y[i+1])/2-.06))}for(let i=0;i<P.length;i++){const a=P[i];if(q(a[0],a[2]).sd<.15)continue;const b=P[i+1];{const v=b||P[i-1],t=Math.atan2(-(v[2]-a[2]),v[0]-a[0]);if(A10)BE.q.push({m:new T.Matrix4().makeRotationY(t).setPosition(a[0],a[1]-.03,a[2])});else G.push([new T.BoxGeometry(.05,1,.05).translate(a[0],a[1]+.45,a[2]),'#5b3a2c'])}if(!b||q(b[0],b[2]).sd<.15)continue;if(Math.abs(b[1]-a[1])>1.2)continue;
   if(A10){const D=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(D)),u=[(b[0]-a[0])/n,(b[1]-a[1])/n,(b[2]-a[2])/n],w=[-(b[2]-a[2])/D,(b[0]-a[0])/D];for(let k=0;k<n;k++){const f=k+.5;BE.r.push({m:new T.Matrix4().set(u[0],0,w[0],a[0]+u[0]*f,u[1],1,0,a[1]+u[1]*f,u[2],0,w[1],a[2]+u[2]*f,0,0,0,1)})}}else{bx(a,b,.94,1.03,.10,'#6b4630');bx(a,b,.86,.90,.03,'#5b3a2c');bx(a,b,.10,.14,.03,'#5b3a2c');const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(L/.13);for(let k=1;k<n;k++){const f=k/n;G.push([new T.BoxGeometry(.016,.76,.016).translate(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+.49,a[2]+(b[2]-a[2])*f),'#5b3a2c'])}}
   S.murs.push([a[0],a[2],b[0],b[2],Math.min(a[1],b[1])-.2,Math.max(a[1],b[1])+1.0])}}
 S.gc=G;O.RU=S;return S}
