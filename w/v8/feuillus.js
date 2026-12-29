// Arbres à feuilles des bourgs, un par un : place, hauteur et largeur du houppier mesurées sur le relevé laser de l'IGN, essence supposée (frênes sur les photos)
// feuilles l'été seulement ; tronc et branches toute l'année
import*as T from'three';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';import{VEN,SAI}from'./gfx.js';
// x, z, hauteur, rayon du houppier
export const FEU=[[3182.6,-1389.9,8.2,3.1],[3188.2,-1397.4,7,3.2],[3182.8,-1400.8,5.2,1.7],[3206.8,-1399.8,8.6,3],[3200.4,-1393.2,8.2,2.2],[3210.3,-1393.3,9,2.6],[3211.4,-1407.4,7.6,2.1],[3214.4,-1402.2,6,2.1],[3217.3,-1399,5.6,2.1]];
// massif de la jardinière, place Joseph Garnier (x, z, hauteur, rayon)
const HAIE=[[3214,-1357],[3212.7,-1357.4],[3211.4,-1357.9],[3210.7,-1358.6]].map(a=>[...a,1.75,.95]).concat([[3232.9,-1355],[3232.7,-1353.9],[3232.6,-1352.8],[3232.5,-1351.7],[3232.6,-1350.6]].map(a=>[...a,4.6,.85,1.35]));
export const presFeuillu=(x,z,m)=>FEU.some(a=>Math.hypot(a[0]-x,a[1]-z)<m);
// plantes des jardinières, remplies par placebeuil.js : x, z, altitude, hauteur, rayon, teinte
export const POTS=[];
const alea=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function arbre(s,mobile,nf){const r=alea(s),B=[],F={p:[],n:[],u:[],c:[]},Y=new T.Vector3(0,1,0),C=new T.Vector3(0,.62,0),fin=[];
 // houppier dans un cube : hauteur 1, rayon 1 (mis à l'échelle par arbre)
 const br=(a,d,l,e,n)=>{const m=new T.Vector3(a.x+d.x*l*.5+(r()-.5)*l*.12,a.y+d.y*l*.5,a.z+d.z*l*.5+(r()-.5)*l*.12),f=new T.Vector3(a.x+d.x*l,a.y+d.y*l+l*.05,a.z+d.z*l);
  for(const[p,q,x,y]of[[a,m,e,e*.82],[m,f,e*.82,e*.62]]){const v=q.clone().sub(p),L=v.length(),g=new T.CylinderGeometry(y,x,L*1.04,n>2?5:9,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,v.normalize()));g.translate((p.x+q.x)/2,(p.y+q.y)/2,(p.z+q.z)/2);B.push(g)}
  if(n>1)fin.push([f,d]);if(n>2)fin.push([m,d]);if(n<4){const k=n?3:5;for(let i=0;i<k;i++){const t=i/k*6.283+r()*1.1,o=n?.62+r()*.35:.52+r()*.4,w=new T.Vector3(Math.cos(t),0,Math.sin(t)).addScaledVector(d,-d.x*Math.cos(t)-d.z*Math.sin(t)).normalize(),h=d.clone().multiplyScalar(Math.cos(o)).addScaledVector(w,Math.sin(o)).normalize();h.y+=.12;br(f,h.normalize(),l*(n?.70:.62)*(.8+r()*.35),e*.62*.72,n+1)}if(!n)br(f,new T.Vector3((r()-.5)*.25,1,(r()-.5)*.25).normalize(),l*.62,e*.6,1)}};
 br(new T.Vector3(0,-.05,0),new T.Vector3((r()-.5)*.08,1,(r()-.5)*.08).normalize(),.30,.021,0);
 // ramené au gabarit mesuré : sommet à 1, bord du houppier à 1
 const bois=mergeGeometries(B),P=bois.attributes.position;let h=0,w=0;for(let i=0;i<P.count;i++){h=Math.max(h,P.getY(i));w=Math.max(w,Math.hypot(P.getX(i),P.getZ(i)))}h*=1.05;w*=1.08;
 for(let i=0;i<P.count;i++)P.setY(i,P.getY(i)/h);
 const N=nf||(mobile?420:1500),q=new T.Quaternion(),E=new T.Euler();
 for(let i=0;i<N;i++){const[f]=fin[(r()*fin.length)|0],o=new T.Vector3(f.x+(r()-.5)*.16,f.y/h+(r()-.5)*.13,f.z+(r()-.5)*.16),t=.5+r()*.55;E.set((r()-.5)*2.4,r()*6.283,(r()-.5)*2.4);q.setFromEuler(E);
  const n=new T.Vector3(o.x/w,(o.y-C.y)*1.7,o.z/w),cr=Math.min(1,n.length());n.y+=.25;n.normalize();const v=.42+.58*Math.pow(cr,1.4),l=v*(.82+r()*.3);
  for(const[a,b,c,d]of[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,-.5,0,0],[.5,.5,1,1],[-.5,.5,0,1]]){const k=new T.Vector3(a*t,b*t,0).applyQuaternion(q);F.p.push(k.x,k.y,k.z);F.n.push(n.x,n.y,n.z);F.u.push(c,d);F.c.push(o.x/w,Math.min(1,o.y),o.z/w,l)}}
 const fe=new T.BufferGeometry();fe.setAttribute('position',new T.Float32BufferAttribute(F.p,3));fe.setAttribute('normal',new T.Float32BufferAttribute(F.n,3));fe.setAttribute('uv',new T.Float32BufferAttribute(F.u,2));fe.setAttribute('ce',new T.Float32BufferAttribute(F.c,4));return{bois,fe,w}}
const rameau=()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=alea(77);g.fillStyle='rgba(74,104,40,.004)';g.fillRect(0,0,256,256);
 for(let i=0;i<9;i++){const a=i/9*6.283+r()*.6,l=70+r()*38;g.save();g.translate(128,128);g.rotate(a);g.strokeStyle='#4d5a2c';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(l,0);g.stroke();for(let k=0;k<6;k++)for(const s of[-1,1]){const v=92+r()*66;g.save();g.translate(16+k*(l-14)/6,0);g.rotate(s*(.75+r()*.35));g.fillStyle=`rgb(${v*.70|0},${v*.92|0},${v*.42|0})`;g.beginPath();g.ellipse(15,0,15,5.6,0,0,7);g.fill();g.restore()}g.restore()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const ecorce=()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d'),r=alea(5);g.fillStyle='#6b6458';g.fillRect(0,0,128,256);for(let i=0;i<900;i++){const v=62+r()*78;g.fillStyle=`rgba(${v},${v*.94|0},${v*.84|0},.55)`;g.fillRect(r()*128,r()*256-20,1.5+r()*4,10+r()*46)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,3);t.anisotropy=4;return t};
export function feuillus({hAt,G,GE,mobile}){const mB=new T.MeshLambertMaterial({map:ecorce()}),tx=rameau(),mF=new T.MeshLambertMaterial({map:tx,alphaTest:.4,side:T.DoubleSide});
 const place=`vec3 transformed=vec3(0.);{vec3 e=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vec2 p=instanceMatrix[3].xz;float on=sin(ven.x*1.7+p.x*.3+ce.x*3.+ce.y*4.)*.6+sin(ven.x*4.1+ce.z*7.+ce.x*5.)*.4;transformed=ce.xyz+position*min(1.,e.y*.5)/e+vec3(ven.z,0.,ven.w)*(on*.05*ven.y*ce.y)/e.x;}`;
 const brise=s=>{s.uniforms.ven=VEN;s.uniforms.sai=SAI;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 ce;uniform vec4 ven;varying float vO;').replace('#include <begin_vertex>','vO=ce.w;'+place)};
 mF.onBeforeCompile=s=>{brise(s);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vO;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vO*.92;\n#ifdef USE_COLOR\ndiffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(.33)))*2.6;\n#endif').replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};mF.customProgramCacheKey=()=>'feuillu';
 const mD=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tx,alphaTest:.4,side:T.DoubleSide});mD.onBeforeCompile=brise;mD.customProgramCacheKey=()=>'feuilluO';
 const M=new T.Matrix4(),Q=new T.Quaternion(),V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
 for(let k=0;k<3;k++){const L=[...FEU,...HAIE].filter((_,i)=>i%3===k);if(!L.length)continue;const A=arbre(1234+k*977,mobile),b=new T.InstancedMesh(A.bois,mB,L.length),f=new T.InstancedMesh(A.fe,mF,L.length);
  L.forEach(([x,z,h,R,e=0],i)=>{Q.setFromAxisAngle(Y,x*7%6.28);const y=hAt(x,z)-.1-e;M.compose(V(x,y,z),Q,V(R/A.w,h,R/A.w));b.setMatrixAt(i,M);M.compose(V(x,y,z),Q,V(R,h,R));f.setMatrixAt(i,M)});
  f.customDepthMaterial=mD;for(const m of[b,f]){m.castShadow=m.receiveShadow=true;m.userData.vif=1;m.computeBoundingSphere();m.boundingSphere.radius+=4}G.add(b);GE.add(f)}
 if(POTS.length){const A=arbre(4321,mobile,110),f=new T.InstancedMesh(A.fe,mF,POTS.length),c=new T.Color();POTS.forEach(([x,z,y,h,R,t],i)=>{Q.setFromAxisAngle(Y,i*2.4);M.compose(V(x,y-h*.3,z),Q,V(R,h,R));f.setMatrixAt(i,M);f.setColorAt(i,c.setRGB(...t))});f.receiveShadow=true;f.userData.vif=1;f.computeBoundingSphere();GE.add(f)}
 return{n:FEU.length,murs:FEU.map(([x,z,h])=>[x,z,.02*h])}}
