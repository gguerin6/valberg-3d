// Modèles d'Astra (Blender) : voitures, banc, corbeille, piste et route (s), remontées (r), matériel de sport (g), arbre mort (a). Données d/modeles.* faites par w/modeles.py. Trois niveaux de détail choisis selon la taille à l'écran.
import*as T from'three';import{ETE,MOU,SKY,sun}from'./gfx.js';
/** accès aux modèles pour les fichiers qui n'ont pas `O` (personnages, décor d'été) */
export const MOD={PV:null};
export function modeles({J,B,I,mobile}){
 const D=B.d;let o=0;const GE={};
 const b2=(n,a)=>{for(let i=0;i<n;i++)a[i]=D[o+i]|D[o+n+i]<<8;o+=2*n;return a};
 for(const k in J){if(!Array.isArray(J[k]))continue;const[n,m,R]=J[k];const q=[0,1,2].map(()=>b2(n,new Uint16Array(n))),u=[0,1].map(()=>b2(n,new Uint16Array(n))),no=[0,1,2].map(()=>{const a=D.subarray(o,o+n);o+=n;return a}),pi=D.subarray(o,o+n);o+=n;const ne=D.subarray(o,o+n);o+=n;const ix=b2(m,new Uint16Array(m)),P=new Float32Array(n*3),N=new Int16Array(n*4),U=new Uint16Array(n*2),K=new Float32Array(n*2);
  for(let i=0;i<n;i++){for(let c=0;c<3;c++){P[i*3+c]=R?(q[c][i]/32767.5-1)*R:q[c][i]/8000-4;N[i*4+c]=Math.max(-32767,(no[c][i]-128)*258)}U[i*2]=u[0][i];U[i*2+1]=u[1][i];K[i*2]=pi[i];K[i*2+1]=ne[i]/255}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(U,2,true));g.setAttribute('pc',new T.BufferAttribute(K,2));g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();GE[k]=g}
 const tex=(i,srgb)=>{let s=i;const w=mobile?i.width>>1:i.width;if(w<i.width){s=document.createElement('canvas');s.width=w;s.height=i.height*w/i.width;const g=s.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,s.width,s.height)}const t=new T.Texture(s);if(srgb)t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=mobile?4:8;t.needsUpdate=true;if(i.close)t.onUpdate=()=>{i.close();t.onUpdate=null};return t};
 // V 1 voitures ; F famille : alpha découpé, pastille teintée (repère 7)
 const TOU={value:0},mat=(c,n,m,V,F='',al=0)=>{const a=new T.MeshLambertMaterial({map:tex(c,1),normalMap:tex(n),...al?{alphaTest:al,side:T.DoubleSide}:F==='c'?{side:T.DoubleSide}:{}}),om={value:tex(m)};a.customProgramCacheKey=()=>'astra'+V+F;a.userData.om=om;a.onBeforeCompile=s=>{Object.assign(s.uniforms,{om,tou:TOU,ete:ETE,mou:MOU,sunD:{value:sun}});
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec2 pc;varying vec3 vW,vL;varying float vU,vG;flat varying float vP;${V?'attribute vec4 et;flat varying vec4 vE;':''}uniform float ete,mou;${F==='w'?`uniform float tou;vec3 chP;
// barrettes de chenille : elles suivent la bande (deux droites de 4,18 m, deux demi-tours de 48 cm)
void tourneCh(inout vec3 n){const float A=2.09,R=.48,Y=.519,PI_=3.14159265,T_=4.*A+2.*PI_*R;vec2 q=vec2(position.z,position.y-Y);float s,d,a0,a1;
if(abs(q.x)<=A){d=abs(q.y);if(q.y>0.){s=q.x+A;a0=0.;}else{s=3.*A+PI_*R-q.x;a0=PI_;}}else{vec2 e=vec2(abs(q.x)-A,q.y);d=length(e);float g=atan(e.x,e.y);if(q.x>0.){s=2.*A+g*R;a0=g;}else{g=PI_-g;s=4.*A+PI_*R+g*R;a0=PI_+g;}}
s=mod(s+tou,T_);vec2 c;if(s<2.*A){c=vec2(s-A,0.);a1=0.;}else if(s<2.*A+PI_*R){a1=(s-2.*A)/R;c=vec2(A,0.);}else if(s<4.*A+PI_*R){a1=PI_;c=vec2(3.*A+PI_*R-s,0.);}else{a1=PI_+(s-4.*A-PI_*R)/R;c=vec2(-A,0.);}
chP=vec3(position.x,Y+cos(a1)*d,c.x+sin(a1)*d);float t=a1-a0,k=cos(t),w=sin(t);n=vec3(n.x,n.y*k-n.z*w,n.z*k+n.y*w);}`:''}`).replace('#include <beginnormal_vertex>',F==='w'?`#include <beginnormal_vertex>
if(pc.x>8.5)tourneCh(objectNormal);`:'#include <beginnormal_vertex>').replace('#include <begin_vertex>',`#include <begin_vertex>
${F==='w'?'if(pc.x>8.5)transformed=chP;':''}vP=pc.x;vL=position;${V?'vE=et;float ep=et.w;':'float ep=1.;'}vG=ep;vU=pc.y;
transformed.y+=vU*max(ep,0.)*${V?'.055':'.04'}*(1.-ete)*(1.-.75*mou);
#ifdef USE_INSTANCING
vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vW=(modelMatrix*vec4(transformed,1.)).xyz;
#endif`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW,vL;varying float vU,vG;flat varying float vP;${V?'flat varying vec4 vE;':''}uniform sampler2D om;uniform float ete,mou;uniform vec3 sunD;float Ne=0.;vec3 Om;${SKY}`).replace('#include <map_fragment>',`#include <map_fragment>
Om=texture2D(om,vMapUv).rgb;`).replace('#include <color_fragment>',`${V?`#ifdef USE_COLOR
{float pe=smoothstep(.72,.95,Om.b);diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb*${F==='w'?'1.62':'2.15'},vec3(1.))*vColor.rgb,pe);${F==='w'?'if(vP>8.5)diffuseColor.rgb*=.62;':''}}
#endif`:F==='s'?`#ifdef USE_COLOR
if(vP>6.5)diffuseColor.rgb=vColor.rgb*(.35+.75*dot(diffuseColor.rgb,vec3(.333)));
#endif`:F==='g'?`{float x_=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));if(diffuseColor.b<x_*.72&&diffuseColor.g>x_*.52)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3333))),diffuseColor.rgb,.34)*vec3(.80,.77,.74);} // rondins grisés par le temps
`:F==='h'?`#ifdef USE_COLOR
if(vMapUv.x<.752&&vColor.r<.995){float l_=dot(diffuseColor.rgb,vec3(.3333)),m_=dot(textureLod(map,vMapUv,6.).rgb,vec3(.3333));diffuseColor.rgb=vColor.rgb*mix(l_*2.2,min(2.2,l_/max(m_,.03)),vW.x<0.?.8:.3);}
else if(vMapUv.x>.752&&vMapUv.x<.873&&vMapUv.y>.745)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3333))),diffuseColor.rgb,.55)*1.1; // bouts de bûches moins orange
#endif`:F==='k'?`#ifdef USE_COLOR
if(vColor.r<.995)diffuseColor.rgb=vColor.rgb*dot(diffuseColor.rgb,vec3(.3333))*2.2;
else if(vMapUv.x<.752&&vMapUv.y>.33&&vMapUv.y<.5)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3333))),diffuseColor.rgb,.62)*.9; // terre cuite patinée
#endif`:F==='l'?`{vec3 fl=texture2D(map,vMapUv,3.5).rgb;float cl_=smoothstep(.14,.28,dot(fl,vec3(.333)));diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,fl,.62)*.84,cl_);} // pierre claire : piqûres adoucies
#ifdef USE_COLOR
if(vColor.r<.995)diffuseColor.rgb=vColor.rgb*dot(diffuseColor.rgb,vec3(.3333))*2.6;
#endif`:F==='f'?`#ifdef USE_COLOR
if((vMapUv.x<.752?vMapUv.y>.623:vMapUv.y>.875||vMapUv.y>.498&&vMapUv.y<.624)&&vColor.r<.995)diffuseColor.rgb=vColor.rgb*dot(diffuseColor.rgb,vec3(.3333))*1.95; // zones blanches de facade12_masque.png
#endif`:F==='u'?`#ifdef USE_COLOR
diffuseColor.rgb*=mix(vColor.rgb,vec3(.42),smoothstep(.16,.42,Om.b)*step(1.2,vColor.r)); // la teinte corrige le bois ; portes d'inox brossé des sanitaires : sombres, elles ne font que refléter
#endif`:''}
if(ete<.5){float bo=sin(vL.x*9.+vW.x*.7)*.5+sin(vL.z*7.+vL.x*5.+vW.z*.9)*.5;Ne=smoothstep(.10,.34,vU*(1.+bo*.25)-(1.-vG)*(.72+bo*.35)*(1.+mou))*step(.01,vG)*(1.-.45*mou);
${V?'float sa=smoothstep(.95,.15,vL.y+bo*.10)*(1.-Ne);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.29,.275),sa*.42);Om.g=mix(Om.g,.85,sa*.7);':''}
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.93),Ne);}`).replace('#include <normal_fragment_maps>',`vec3 n0=normal;
#include <normal_fragment_maps>
normal=normalize(mix(normal,n0,Ne));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${V?`if(vP>.5&&vP<4.5){vec3 t=diffuseColor.rgb;if(vP<1.5)totalEmissiveRadiance+=vec3(1.,.96,.86)*smoothstep(.25,.7,dot(t,vec3(.333)))*vE.x*2.2;else if(vP<2.5)totalEmissiveRadiance+=vec3(1.,.05,.02)*smoothstep(.12,.45,t.r-t.g)*(vE.x*.30+vE.y*2.2);else if((vP<3.5?vE.z:-vE.z)>.5)totalEmissiveRadiance+=vec3(1.,.36,.04)*2.4;}`:F==='k'||F==='l'?`#ifdef USE_COLOR
if(vColor.b<.6&&vColor.r>.995)totalEmissiveRadiance+=vec3(1.,.66,.30)*smoothstep(.32,.6,dot(diffuseColor.rgb,vec3(.333)))*nuF(sunD)*1.6; // verre de lanterne
#endif`:''}`).replace('#include <opaque_fragment>',`{float ro=clamp(Om.g,0.,1.),me=${V?'smoothstep(.35,.8,Om.r)':'smoothstep(.16,.42,Om.b)'},li=pow(1.-ro,1.6)*(1.-Ne);${V?'':'outgoingLight*=mix(1.,Om.r,.65);'}
vec3 V=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,n);float vi=step(4.5,vP)*step(vP,5.5),F=(mix(.045,.11,vi)+.72*pow(1.-max(dot(V,n),0.),4.5))*li;
vec3 ci=R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)*jrF(sunD);${F==='k'?'ci=mix(vec3(dot(ci,vec3(.30,.59,.11))),ci,.25);':F==='u'?'ci=mix(vec3(.26,.28,.27)*jrF(sunD),skyCol(normalize(vec3(R.x,max(R.y,.03),R.z)),sunD),smoothstep(-.06-.6*ro,.06+.6*ro,R.y));':''}${F==='w'?'if(vi>.5){ci*=mix(.42,1.,smoothstep(-.02,.30,R.y));F*=.75;}':''}outgoingLight=mix(outgoingLight,ci,F);outgoingLight+=ci*diffuseColor.rgb*me*(1.-Ne)*.55;outgoingLight+=vec3(1.,.95,.85)*soC(sunD)*pow(max(dot(R,sunD),0.),mix(260.,14.,ro))*mix(2.5,.06,sqrt(ro))*(1.-Ne);}
#include <opaque_fragment>`)};return a};
 // matière dérivée d'une famille : mêmes images, retouche de couleur avant la neige (glissières mates et grises, claveaux)
 const der=(a,nom,code)=>{const b=new T.MeshLambertMaterial({map:a.map,normalMap:a.normalMap,side:a.side,alphaTest:a.alphaTest});b.userData.om=a.userData.om;b.customProgramCacheKey=()=>'astra0'+nom;b.onBeforeCompile=s=>{a.onBeforeCompile(s);s.fragmentShader=s.fragmentShader.replace('if(ete<.5){float bo=sin(vL.x',code+'\nif(ete<.5){float bo=sin(vL.x')};return b};
 const M={v:mat(I.vc,I.vn,I.vm,1),m:mat(I.mc,I.mn,I.mm,0),...Object.fromEntries(['s','r','g','a','b','e','h','k','l','f','u','t','c'].map(f=>[f,mat(I.as[f+'c'],I.as[f+'n'],I.as[f+'m'],0,f==='b'||f==='e'?'s':f,{s:.42,a:.36}[f]||0)])),w:mat(I.as.wc,I.as.wn,I.as.wm,1,'w')},FA=[,,'s','r','g','a','b','e','h','k','l','f','u','t','w','c'],mt=(k,V)=>/^(glissiere|embout_m)/.test(k)?M.gl??=der(M.s,'gl','{float l_=dot(diffuseColor.rgb,vec3(.3333));diffuseColor.rgb=l_*vec3(.780,.742,.690);Om.g=max(Om.g,.84);Om.b*=.2;}'):/^arcade_pierre/.test(k)?M.ar??=der(M.f,'ar','{float l_=dot(diffuseColor.rgb,vec3(.3333));diffuseColor.rgb=mix(vec3(l_),diffuseColor.rgb,.45)*vec3(.84,.79,.73);}'):V?(J[k.replace(/(_[crq])?\d$/,'')]?.s||J[k]?.[3]===14?M.w:M.v):M[FA[(J[k]||J[k.slice(0,-1)]||J.glissiere0)[3]]]||M.m;
 // copie légère : mêmes sommets, attributs propres à l'objet instancié
 const jeu=(g,n,V)=>{const h=new T.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(g.index);h.boundingSphere=g.boundingSphere;if(V){const a=new T.InstancedBufferAttribute(new Float32Array(n*4),4);a.setUsage(T.DynamicDrawUsage);h.setAttribute('et',a)}return h};
 const inst=(k,n,V=1,om=true,co=V)=>{const m=new T.InstancedMesh(jeu(GE[k],n,V),mt(k,V),n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);if(co){m.setColorAt(0,new T.Color('#fff'));m.instanceColor.setUsage(T.DynamicDrawUsage)}m.count=0;m.frustumCulled=false;m.castShadow=om;m.receiveShadow=true;m.userData.vif=1;return m};
 // seuils en mètres pour un champ de 50° ; une longue focale rapproche d'autant
 const SE=mobile?[11,45]:[22,80],niv=(d,k=1)=>d<SE[0]*k?0:d<SE[1]*k?1:2;
 const L=[],FR=new T.Frustum(),PM=new T.Matrix4(),SP=new T.Sphere();let foc=1;
 /** objets fixes ; liste [{m:Matrix4,c:Color,e:épaisseur de neige}] ; k : échelle des distances ; fin : distance d'effacement */
 const semis=(nom,l,gr,{V=1,k=1,fin=1e4,co=V,om=true}={})=>{const n=l.length;if(!n)return[];const ms=[0,1,2].map(i=>{const q=inst(GE[nom+i]?nom+i:nom+'1',Math.max(1,i?n:Math.min(n,mobile?16:48)),V,om,co);q.name=nom;gr.add(q);return q}),r=GE[nom+'0'].boundingSphere.radius+.3;L.push({l,ms,V,co,k,fin,r,X:l.map(e=>new T.Vector3().setFromMatrixPosition(e.m)),sig:''});return ms};
 const maj=cam=>{foc=Math.tan(cam.fov*Math.PI/360)/.4663;const e=cam.matrixWorld.elements,s=[e[12],e[13],e[14]].map(v=>Math.round(v*2)).join()+[e[8],e[9],e[10],cam.fov/90,cam.aspect].map(v=>Math.round(v*160)).join();let pret=0;
  for(const S of L){if(S.sig===s)continue;let v=true;for(let p=S.ms[0].parent;p;p=p.parent)if(!p.visible)v=false;if(!v)continue;S.sig=s;if(!pret){pret=1;FR.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))}const c=[0,0,0];
   for(let i=0;i<S.l.length;i++){const p=S.X[i],d=p.distanceTo(cam.position),f=d*foc;if(f>S.fin)continue;if(d>60){SP.center.copy(p);SP.radius=S.r+2+d*.03;if(!FR.intersectsSphere(SP))continue}let q=niv(f,S.k);const m0=S.ms[0];if(!q&&c[0]>=m0.instanceMatrix.count)q=1;const m=S.ms[q],j=c[q]++,a=S.l[i];a.m.toArray(m.instanceMatrix.array,j*16);if(S.co)a.c.toArray(m.instanceColor.array,j*3);if(S.V){m.geometry.attributes.et.setXYZW(j,0,0,0,a.e)}}
   S.ms.forEach((m,q)=>{m.count=c[q];m.visible=c[q]>0;for(const a of[m.instanceMatrix,m.instanceColor,S.V&&m.geometry.attributes.et])if(a){a.clearUpdateRanges();a.addUpdateRange(0,c[q]*a.itemSize);a.needsUpdate=true}})}};
 /** pièce seule (matériel d'un personnage) */
 const piece=(k,...p)=>{const m=new T.Mesh(GE[k],mt(k,0));m.position.set(...(p.length?p:[0,0,0]));m.castShadow=true;m.userData.vif=1;return m};
 /** copie en miroir gauche-droite, sous le nom k+'m' */
 const miroir=k=>{if(GE[k+'m'])return;const g=GE[k].clone(),x=i=>{const p=g.attributes.position,n=g.attributes.normal;p.setX(i,-p.getX(i));n.array[i*4]*=-1};for(let i=0;i<g.attributes.position.count;i++)x(i);const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}g.computeBoundingSphere();GE[k+'m']=g};
 // bande des chenilles : neuf répétitions de l'image sur 11,34 m
 for(const t of[M.c.map,M.c.normalMap,M.c.userData.om.value]){t.wrapS=T.RepeatWrapping;t.repeat.set(9,1)}
 /** avance des chenilles, en mètres */
 const chenille=d=>{TOU.value=(TOU.value+d)%11.376;for(const t of[M.c.map,M.c.normalMap])t.offset.x=(TOU.value/11.376*9)%1};
 return MOD.PV={J,GE,M,piece,miroir,get foc(){return foc},chenille,inst,niv:(d,k)=>niv(d*foc,k),semis,maj,L}}
/** gabarit au sol de chaque voiture : demi-largeur sans rétroviseurs, demi-longueur */
export const GAB={citadine:[.87,2.03],suv:[.96,2.40],break:[.90,2.38],fourgon:[1.03,2.71],compacte:[.875,1.90]};
