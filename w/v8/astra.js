// Placement des modèles d'Astra sur le domaine : télésièges, canons, balises, jalons, rochers, épicéas morts.
import*as T from'three';
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},Y=new T.Vector3(0,1,0);
const mat=(x,y,z,ya=0,rx=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ya,0,'YXZ')),new T.Vector3(sx,sy,sz));
/** point le plus proche sur des lignes, par cases de 40 m : [distance, x, z, dx, dz] */
export const proche=lignes=>{const M=new Map(),C=40;for(const l of lignes)for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/20)),vu=new Set();for(let k=0;k<=n;k++){const q=Math.floor((a[0]+(b[0]-a[0])*k/n)/C)*1e4+Math.floor((a[1]+(b[1]-a[1])*k/n)/C);if(vu.has(q))continue;vu.add(q);let t=M.get(q);if(!t)M.set(q,t=[]);t.push(a[0],a[1],b[0],b[1])}}
 return(x,z)=>{let r=[1e9];const u=Math.floor(x/C),v=Math.floor(z/C);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const t=M.get((u+i)*1e4+v+j);if(t)for(let k=0;k<t.length;k+=4){const dx=t[k+2]-t[k],dz=t[k+3]-t[k+1],L=dx*dx+dz*dz||1,s=Math.max(0,Math.min(1,((x-t[k])*dx+(z-t[k+1])*dz)/L)),X=t[k]+dx*s,Z=t[k+1]+dz*s,d=Math.hypot(x-X,z-Z);if(d<r[0]){const n=Math.sqrt(L);r=[d,X,Z,dx/n,dz/n]}}}return r}};
/** télésièges : pylônes à modules empilés, gares, grandes poulies qui tournent, sièges et garde-corps articulés */
export function sieges({PV,O,hAt,cam,S,ETE}){const B={py_pied:[],py_mod:[],py_tete:[],gare_b:[],gare_h:[],gare_c:[],matelas_pylone:[]},RO=[],ete=new T.Group(),hiv=new T.Group(),pr=proche(O.runs.filter(r=>r.type==='downhill').map(r=>r.l));for(const k of['siege0','siege1','siege2','siege_b0','siege_b1','siege_b2'])PV.miroir(k);
 const socle=[];
 /** un appui de la ligne ; pts [x, câble, z, d] */
 const appui=({pts,i,a,sg,off,ko,ouv})=>{const p=pts[i],n=pts.length-1,g=hAt(p[0],p[2]),e=i===0||i===n;
  if(!e){const h=p[1]-g,u=pts[i-1],w=pts[i+1],pi=-Math.atan2(w[1]-u[1],w[3]-u[3]),k=Math.max(1,Math.round((h-1.102)/2)),q=(h-1.102)/(2*k);B.py_pied.push({m:mat(p[0],g,p[2],a)});for(let j=0;j<k;j++)B.py_mod.push({m:mat(p[0],g+.5+j*2*q,p[2],a,0,1,q,1)});B.py_tete.push({m:mat(p[0],p[1],p[2],a,pi)});if(pr(p[0],p[2])[0]<24)B.matelas_pylone.push({m:mat(p[0],g+.5,p[2],a+Math.PI)});return}
  const f=i?1:-1;B[i?'gare_h':'gare_b'].push({m:mat(p[0],g,p[2],a)});RO.push({x:p[0],y:g+3.3,z:p[2],ya:a,w:-sg*2.6/off,ouv});socle.push([p[0],g+.03,p[2],a,2.5,2.9]);
  if(!ko){const c=8*sg,x=p[0]-Math.cos(a)*c,z=p[2]+Math.sin(a)*c,y=Math.max(hAt(x,z),(hAt(x-1.4,z)+hAt(x+1.4,z)+hAt(x,z-1.4)+hAt(x,z+1.4))/4)+.05;B.gare_c.push({m:mat(x,y,z,sg>0?a:a+Math.PI)});socle.push([x,y,z,a,3.1,3.1])}};
 let L=[],ms=null,ro=null;const FR=new T.Frustum(),PM=new T.Matrix4(),SP=new T.Sphere(),MB=new T.Matrix4(),BR=new T.Matrix4(),ct=new Int32Array(6);let foc=1;
 const fin=(l,G)=>{L=l;for(const k in B)PV.semis(k,B[k],k==='matelas_pylone'?hiv:ete,{V:0,k:{gare_b:3,gare_h:3,gare_c:2.5}[k]||2.2,fin:k==='matelas_pylone'?500:1e4});
  ms=[0,1].map(m=>[0,1,2].map(q=>['siege','siege_b'].map(k=>{const o=PV.inst(k+q+(m?'m':''),q?l.length:40,0);ete.add(o);return o})));ro=[0,1].map(q=>{const o=PV.inst('gare_r'+q,RO.length,0);ete.add(o);return o});G.add(ete,hiv)};
 const met=(i,M)=>{const c=L[i],e=M.elements,x=e[12],y=e[13]-1.5,z=e[14],d=Math.hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z);if(d*foc>3500||S()&&S().on&&S().lift&&Math.hypot(x-S().x,z-S().z)<16)return;SP.center.set(x,y,z);SP.radius=3+d*.04;if(d>50&&!FR.intersectsSphere(SP))return;
  const m=c.nx*Math.cos(c.a)-c.nz*Math.sin(c.a)>0?0:1;let q=PV.niv(d,1.6);if(!q&&ct[m*3]>=40)q=1;const j=ct[m*3+q]++,[A,b]=ms[m][q];M.toArray(A.instanceMatrix.array,j*16);
  const o=1-sm(12,24,Math.min(c.d,c.len-c.d));BR.makeRotationX(-1.75*o).setPosition(0,-2.14,-.371);MB.multiplyMatrices(M,BR).toArray(b.instanceMatrix.array,j*16)};
 const debut=()=>{ct.fill(0);foc=Math.tan(cam.fov*Math.PI/360)/.4663;FR.setFromProjectionMatrix(PM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))};
 const fini=t=>{ms.forEach((l,m)=>l.forEach((p,q)=>p.forEach(o=>{const n=ct[m*3+q];o.count=n;o.visible=n>0;o.instanceMatrix.clearUpdateRanges();o.instanceMatrix.addUpdateRange(0,n*16);o.instanceMatrix.needsUpdate=true})));
  const c=[0,0];for(const r of RO){const q=Math.hypot(r.x-cam.position.x,r.y-cam.position.y,r.z-cam.position.z)*foc<45?0:1;mat(r.x,r.y,r.z,r.ya+(ETE.value&&!r.ouv?0:t*r.w)).toArray(ro[q].instanceMatrix.array,c[q]++*16)}ro.forEach((o,q)=>{o.count=c[q];o.visible=c[q]>0;o.instanceMatrix.needsUpdate=true})};
 return{appui,fin,met,debut,fini,socle,B,hiv}}
/** canons à neige : la tête vise la piste la plus proche */
export function canons({PV,O,hAt},l,g){const pr=proche(O.runs.filter(r=>r.type==='downhill').map(r=>r.l));PV.semis('perche_neige',l.map(([x,z])=>{const p=pr(x,z),ya=p[0]>1?Math.atan2(p[1]-x,p[2]-z):x*7;return{m:mat(x,hAt(x,z)-.05,z,p[0]<200?ya:x*7)}}),g,{V:0,k:2,fin:2500})}
/** balises : disque à la couleur de la piste, face à la montée */
export function balises({PV,hAt},l,g){PV.semis('balise_piste',l.map(([x,z,ya,c])=>({m:mat(x,hAt(x,z)-.08,z,ya),c:new T.Color(c)})),g,{V:0,co:1,k:1.3,fin:900})}
export function jalons({PV},l,g){PV.semis('jalon',l.map(p=>({m:mat(p[0],p[1]-.02,p[2],p[0]*3)})),g,{V:0,fin:420})}
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
/** rochers posés dans les pentes raides et découvertes, par groupes ; épicéas morts en forêt */
export function sauvage({PV,O,hAt,inside,wood,evite,W,H,sd},g){// couché dans la pente
 const V=new T.Vector3(),QP=new T.Quaternion(),MP=new T.Matrix4(),couche=(m,x,z)=>{V.set(hAt(x-1.5,z)-hAt(x+1.5,z),3,hAt(x,z-1.5)-hAt(x,z+1.5)).normalize();const e=m.elements,a=e[12],b=e[13],c=e[14];MP.makeRotationFromQuaternion(QP.setFromUnitVectors(Y,V));m.setPosition(0,0,0).premultiply(MP).setPosition(a,b,c);return m};
 const R=[[],[],[],[],[]],N=[],pr=proche(evite);let n=0;
 for(let z=-H/2+40;z<H/2-40;z+=26)for(let x=-W/2+40;x<W/2-40;x+=26){const a=h2(x,z),b=h2(z+3,x);if(a>.34)continue;const X=x+(b-.5)*24,Z=z+(h2(x+9,z)-.5)*24;if(!inside(X,Z,20))continue;const y=hAt(X,Z),gx=(hAt(X+5,Z)-hAt(X-5,Z))/10,gz=(hAt(X,Z+5)-hAt(X,Z-5))/10,p=Math.hypot(gx,gz);
  if(wood(X,Z)){if(a<.012&&p<.9&&pr(X,Z)[0]>16&&sd(X,Z)>8){N.push({m:mat(X,y-.05,Z,b*6.28,0,.75+b*.45,.7+h2(x,z+1)*.5,.75+b*.45)})}}
  // plus c'est raide et haut, plus il y en a ; un peu en sous-bois
  const bo=wood(X,Z),f=bo?(p-.55)*.16:Math.min(.16,(p-.36)*.42)+(p>.3&&y>1950?.03:0);if(a>f||pr(X,Z)[0]<22||sd(X,Z)<8)continue;const k=2+(b*5|0);for(let i=0;i<k;i++){const t=h2(X+i,Z),u=h2(Z,X+i*3),dx=(t-.5)*9,dz=(u-.5)*9,q=Math.min(4,(t*7919%1)*(i?4:5)|0),e=.8+u*1.1;if(sd(X+dx,Z+dz)<4)continue;R[q].push({m:couche(mat(X+dx,hAt(X+dx,Z+dz)-.10*e,Z+dz,t*6.28,0,e,e*(.8+t*.4),e),X+dx,Z+dz)});n++}}
 R.forEach((l,i)=>PV.semis('rocher'+(i+1),l,g,{V:0,k:.8+i*.2,fin:160+i*110}));PV.semis('mort',N,g,{V:0,k:1.6,fin:700});console.log('rochers',n,'arbres morts',N.length);return{n,N}}
/** glissières : s sections [départ, arrivée], a et b embouts [bout, point voisin] */
export function rails({PV},{s,a,b},g){PV.miroir('glissiere_embout0');PV.miroir('glissiere_embout1');PV.miroir('glissiere_embout2');for(const i of[0,1,2])PV.GE['embout_m'+i]=PV.GE['glissiere_embout'+i+'m'];
 const f=([p,q],inv,k)=>{const dx=q[0]-p[0],dz=q[2]-p[2],h=Math.hypot(dx,dz)||1;return{m:mat(...p,Math.atan2(dx,dz)+(inv?Math.PI:0),(inv?1:-1)*Math.atan2(q[1]-p[1],h),1,1,k?Math.hypot(h,q[1]-p[1])/4:1)}};
 PV.semis('glissiere',s.map(e=>f(e,0,1)),g,{V:0,k:.8,fin:900});PV.semis('glissiere_embout',b.map(e=>f(e,1)),g,{V:0,k:.8,fin:300});PV.semis('embout_m',a.map(e=>f(e,1)),g,{V:0,k:.8,fin:300})}
