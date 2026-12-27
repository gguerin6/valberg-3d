// Modèles d'Astra (Blender) : voitures, banc, corbeille. Données d/modeles.* faites par w/modeles.py. Trois niveaux de détail choisis selon la taille à l'écran.
import*as T from'three';import{ETE,MOU,SKY,sun}from'./gfx.js';
const ident=new T.Matrix4();
export function modeles({J,B,I,mobile}){
 const D=B.d;let o=0;const GE={};
 const b2=(n,a)=>{for(let i=0;i<n;i++)a[i]=D[o+i]|D[o+n+i]<<8;o+=2*n;return a};
 for(const k in J){if(!Array.isArray(J[k]))continue;const[n,m]=J[k];const q=[0,1,2].map(()=>b2(n,new Uint16Array(n))),u=[0,1].map(()=>b2(n,new Uint16Array(n))),no=[0,1,2].map(()=>{const a=D.subarray(o,o+n);o+=n;return a}),pi=D.subarray(o,o+n);o+=n;const ne=D.subarray(o,o+n);o+=n;const ix=b2(m,new Uint16Array(m)),P=new Float32Array(n*3),N=new Int16Array(n*4),U=new Uint16Array(n*2),K=new Float32Array(n*2);
  for(let i=0;i<n;i++){for(let c=0;c<3;c++){P[i*3+c]=q[c][i]/8000-4;N[i*4+c]=Math.max(-32767,(no[c][i]-128)*258)}U[i*2]=u[0][i];U[i*2+1]=u[1][i];K[i*2]=pi[i];K[i*2+1]=ne[i]/255}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(U,2,true));g.setAttribute('pc',new T.BufferAttribute(K,2));g.setIndex(new T.BufferAttribute(ix,1));g.computeBoundingSphere();GE[k]=g}
 const tex=(i,srgb)=>{let s=i;const w=mobile?i.width>>1:i.width;if(w<i.width){s=document.createElement('canvas');s.width=w;s.height=i.height*w/i.width;const g=s.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,s.width,s.height)}const t=new T.Texture(s);if(srgb)t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=mobile?4:8;t.needsUpdate=true;return t};
 const mat=(c,n,m,V)=>{const a=new T.MeshLambertMaterial({map:tex(c,1),normalMap:tex(n)}),om={value:tex(m)};a.customProgramCacheKey=()=>'astra'+V;a.onBeforeCompile=s=>{Object.assign(s.uniforms,{om,ete:ETE,mou:MOU,sunD:{value:sun}});
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec2 pc;varying vec3 vW,vL;varying float vU,vG;flat varying float vP;${V?'attribute vec4 et;flat varying vec4 vE;':''}uniform float ete,mou;`).replace('#include <begin_vertex>',`#include <begin_vertex>
vP=pc.x;vL=position;${V?'vE=et;float ep=et.w;':'float ep=1.;'}vG=ep;vU=pc.y;
transformed.y+=vU*max(ep,0.)*${V?'.055':'.04'}*(1.-ete)*(1.-.75*mou);vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW,vL;varying float vU,vG;flat varying float vP;${V?'flat varying vec4 vE;':''}uniform sampler2D om;uniform float ete,mou;uniform vec3 sunD;float Ne=0.;vec3 Om;${SKY}`).replace('#include <map_fragment>',`#include <map_fragment>
Om=texture2D(om,vMapUv).rgb;`).replace('#include <color_fragment>',`${V?`#ifdef USE_COLOR
{float pe=smoothstep(.72,.95,Om.b);diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb*2.15,vec3(1.))*vColor.rgb,pe);}
#endif`:''}
if(ete<.5){float bo=sin(vL.x*9.+vW.x*.7)*.5+sin(vL.z*7.+vL.x*5.+vW.z*.9)*.5;Ne=smoothstep(.10,.34,vU*(1.+bo*.25)-(1.-vG)*(.72+bo*.35)*(1.+mou))*step(.01,vG)*(1.-.45*mou);
${V?'float sa=smoothstep(.95,.15,vL.y+bo*.10)*(1.-Ne);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.29,.275),sa*.42);Om.g=mix(Om.g,.85,sa*.7);':''}
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.93),Ne);}`).replace('#include <normal_fragment_maps>',`vec3 n0=normal;
#include <normal_fragment_maps>
normal=normalize(mix(normal,n0,Ne));`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
${V?`if(vP>.5&&vP<4.5){vec3 t=diffuseColor.rgb;if(vP<1.5)totalEmissiveRadiance+=vec3(1.,.96,.86)*smoothstep(.25,.7,dot(t,vec3(.333)))*vE.x*2.2;else if(vP<2.5)totalEmissiveRadiance+=vec3(1.,.05,.02)*smoothstep(.12,.45,t.r-t.g)*(vE.x*.30+vE.y*2.2);else if((vP<3.5?vE.z:-vE.z)>.5)totalEmissiveRadiance+=vec3(1.,.36,.04)*2.4;}`:''}`).replace('#include <opaque_fragment>',`{float ro=clamp(Om.g,0.,1.),me=${V?'smoothstep(.35,.8,Om.r)':'smoothstep(.16,.42,Om.b)'},li=pow(1.-ro,1.6)*(1.-Ne);${V?'':'outgoingLight*=mix(1.,Om.r,.65);'}
vec3 V=normalize(cameraPosition-vW),n=inverseTransformDirection(normal,viewMatrix),R=reflect(-V,n);float vi=step(4.5,vP)*step(vP,5.5),F=(mix(.045,.11,vi)+.72*pow(1.-max(dot(V,n),0.),4.5))*li;
vec3 ci=R.y>0.?skyCol(R,sunD):vec3(.5,.54,.6)*(1.+R.y*.6)*jrF(sunD);outgoingLight=mix(outgoingLight,ci,F);outgoingLight+=ci*diffuseColor.rgb*me*(1.-Ne)*.55;outgoingLight+=vec3(1.,.95,.85)*soC(sunD)*pow(max(dot(R,sunD),0.),mix(260.,14.,ro))*mix(2.5,.06,sqrt(ro))*(1.-Ne);}
#include <opaque_fragment>`)};return a};
 const M={v:mat(I.vc,I.vn,I.vm,1),m:mat(I.mc,I.mn,I.mm,0)};
 // copie légère : mêmes sommets, attributs propres à l'objet instancié
 const jeu=(g,n,V)=>{const h=new T.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(g.index);h.boundingSphere=g.boundingSphere;if(V){const a=new T.InstancedBufferAttribute(new Float32Array(n*4),4);a.setUsage(T.DynamicDrawUsage);h.setAttribute('et',a)}return h};
 const inst=(k,n,V=1,om=true)=>{const m=new T.InstancedMesh(jeu(GE[k],n,V),V?M.v:M.m,n);m.instanceMatrix.setUsage(T.DynamicDrawUsage);if(V){m.setColorAt(0,new T.Color('#fff'));m.instanceColor.setUsage(T.DynamicDrawUsage)}m.count=0;m.frustumCulled=false;m.castShadow=om;m.receiveShadow=true;m.userData.vif=1;return m};
 // seuils en mètres pour un champ de 50° ; une longue focale rapproche d'autant
 const SE=mobile?[11,45]:[22,80],niv=(d,k=1)=>d<SE[0]*k?0:d<SE[1]*k?1:2;
 const L=[],FR=new T.Frustum(),PM=new T.Matrix4(),SP=new T.Sphere();let foc=1;
 /** objets fixes ; liste [{m:Matrix4,c:Color,e:épaisseur de neige}] ; k : échelle des distances ; fin : distance d'effacement */
 const semis=(nom,l,gr,{V=1,k=1,fin=1e4}={})=>{const n=l.length,ms=[0,1,2].map(i=>{const q=inst(nom+i,Math.max(1,i?n:Math.min(n,mobile?16:48)),V);gr.add(q);return q}),r=GE[nom+'0'].boundingSphere.radius+.3;L.push({l,ms,V,k,fin,r,X:l.map(e=>new T.Vector3().setFromMatrixPosition(e.m)),sig:''});return ms};
 const maj=cam=>{foc=Math.tan(cam.fov*Math.PI/360)/.4663;const e=cam.matrixWorld.elements,s=[e[12],e[13],e[14]].map(v=>Math.round(v*2)).join()+[e[8],e[9],e[10],cam.fov/90,cam.aspect].map(v=>Math.round(v*160)).join();let pret=0;
  for(const S of L){if(S.sig===s)continue;let v=true;for(let p=S.ms[0].parent;p;p=p.parent)if(!p.visible)v=false;if(!v)continue;S.sig=s;if(!pret){pret=1;FR.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))}const c=[0,0,0];
   for(let i=0;i<S.l.length;i++){const p=S.X[i],d=p.distanceTo(cam.position),f=d*foc;if(f>S.fin)continue;if(d>60){SP.center.copy(p);SP.radius=S.r+2+d*.03;if(!FR.intersectsSphere(SP))continue}let q=niv(f,S.k);const m0=S.ms[0];if(!q&&c[0]>=m0.instanceMatrix.count)q=1;const m=S.ms[q],j=c[q]++,a=S.l[i];a.m.toArray(m.instanceMatrix.array,j*16);if(S.V){a.c.toArray(m.instanceColor.array,j*3);m.geometry.attributes.et.setXYZW(j,0,0,0,a.e)}}
   S.ms.forEach((m,q)=>{m.count=c[q];m.visible=c[q]>0;for(const a of[m.instanceMatrix,m.instanceColor,S.V&&m.geometry.attributes.et])if(a){a.clearUpdateRanges();a.addUpdateRange(0,c[q]*a.itemSize);a.needsUpdate=true}})}};
 return{J,GE,M,inst,niv:(d,k)=>niv(d*foc,k),semis,maj,L}}
/** gabarit au sol de chaque voiture : demi-largeur sans rétroviseurs, demi-longueur */
export const GAB={citadine:[.87,2.03],suv:[.96,2.40],break:[.90,2.38]};
