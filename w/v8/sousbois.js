// sousbois.js : lumière sous les arbres
// ombreArbre : ombre portée des arbres proches ; mêmes branches et même port que l'arbre visible (coniferes.js), et du soleil au travers du houppier
// couvert : part du ciel cachée par les arbres au-dessus d'un point (0 à 1) ; l'œil s'y habitue dans temps.js
// densite : arbres serrés autour d'un arbre lointain (0 à 1) ; le bas de son houppier est à l'ombre de ses voisins
import*as T from'three';import{ETE}from'./gfx.js';import{VARIE,LOCAL}from'./coniferes.js';
// trous : seuils sur un bruit de moyenne 0,50 et d'écart 0,146 ; épicéa et pin, mélèze l'été, mélèze l'hiver (il perd ses aiguilles). Les rameaux laissent déjà passer 20, 34 et 48 % ; avec ces trous, 22, 41 et 55 % en tout
const SE='.240',SME='.330',SMH='.342';
export const ombreArbre=(tx,TR)=>{const m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:TR.PLA,alphaTest:.42,side:T.DoubleSide});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},ete:ETE});
  // vLo : place dans le plan vu du soleil, décalée d'un arbre à l'autre ; un trou traverse ainsi tout l'arbre
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vEs;varying vec2 vLo;\n'+VARIE+LOCAL).replace('#include <begin_vertex>',`vec3 oA=instanceMatrix[3].xyz,nO=vec3(0.,1.,0.),transformed=varie(position,oA,nO);
   {vec2 pe=penche(oA)*position.y*length(instanceMatrix[1].xyz);transformed+=local(vec3(pe.x,0.,pe.y));vEs=vec2(floor(b.w*.25),b.w-floor(b.w*.25)*4.);}`).replace('#include <project_vertex>',`#include <project_vertex>
   vLo=(mat3(viewMatrix)*(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz).xy+fract(instanceMatrix[3].xz*vec2(.731,.317))*47.;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D no;uniform float ete;varying vec2 vEs;varying vec2 vLo;').replace('#include <map_fragment>',`if(vEs.y<1.5){bool l=vEs.x>.5&&vEs.x<1.5;
   if(texture2D(no,vLo/3.).g*.6+texture2D(no,vLo/4.1).r*.4<(l?mix(${SMH},${SME},ete):${SE}))discard;vec4 t=texture2D(map,vMapUv);diffuseColor.a=l?mix(t.g*2.2,t.a*1.35,ete):t.a*1.35;}`)};
 m.customProgramCacheKey=()=>'ombreArbre';return m};
// L : [{n,s}] arbres proches rangés du plus près au plus loin, s = x, milieu, z, rayon englobant
export const couvert=(L,x,y,z)=>{let c=0;for(const{n,s}of L)for(let i=0;i<n;i++){const d=Math.hypot(s[i*4]-x,s[i*4+2]-z);if(d>42)break;const h=(s[i*4+3]-1)/.62,r=h*.2+5;if(d<r&&s[i*4+1]+h*.5>y+3)c+=1-d/r}return Math.min(1,c/3)};
export const densite=n=>Math.max(0,Math.min(1,(n-10)/38));
