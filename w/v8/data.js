// Emprise et projection : Web Mercator ramené en mètres réels
import{arsRoute}from'./ars.js';import{RU}from'./ruelles_data.js';import{prepRuelles}from'./ruelles.js';
export const BB={w:6.890,s:44.046,e:7.010,n:44.118};
const R=6378137,rad=Math.PI/180;
export const mx=lon=>R*lon*rad, my=lat=>R*Math.log(Math.tan(Math.PI/4+lat*rad/2));
const M={x0:mx(BB.w),x1:mx(BB.e),y0:my(BB.s),y1:my(BB.n)};
const cx=(M.x0+M.x1)/2,cy=(M.y0+M.y1)/2,K=Math.cos((BB.s+BB.n)/2*rad);
export const W=(M.x1-M.x0)*K,H=(M.y1-M.y0)*K;
export const P=(lon,lat)=>[(mx(lon)-cx)*K,-(my(lat)-cy)*K];
export const LL=(x,z)=>[(x/K+cx)/R/rad,(2*Math.atan(Math.exp((cy-z/K)/R))-Math.PI/2)/rad];
export const FAR=22000; // demi-côté du décor lointain (m)
export const NX=960,NY=802,NF=512,HX=1920,HY=1604;
export let D,PA,RD,RN,Z5,TREES,IMG;
// fichiers du dossier d/, préparés à partir des données IGN
const need=async r=>{const a=await fetch('d/'+r);if(!a.ok)throw Error('fichier '+r+' : '+a.status);return a};
// ordinateur : images décodées par deux ou trois assistants (workers), en secours sur le fil principal
const MOB=matchMedia('(pointer:coarse)').matches||innerWidth<700;let OU=null,noT=0;const AT=new Map();
const code=`onmessage=async e=>{const[id,b,g]=e.data;try{const i=await createImageBitmap(b),w=g===2?i.width>>1:i.width,h=g===2?i.height>>1:i.height,c=new OffscreenCanvas(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,w,h);i.close();const d=x.getImageData(0,0,w,h).data;let o=new Uint8Array(d.buffer);if(g===1){o=new Uint8Array(w*h);for(let k=0;k<o.length;k++)o[k]=d[k*4]}postMessage([id,w,h,o],[o.buffer])}catch(r){postMessage([id,0])}}`;
const arret=()=>{if(OU)OU.forEach(o=>o.terminate());OU=[];for(const[,ko]of AT.values())ko();AT.clear()};
const lance=()=>{OU=[];try{const u=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));for(let k=0;k<Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-2));k++){const o=new Worker(u);o.onmessage=e=>{const[id,w,h,d]=e.data,t=AT.get(id);if(!t)return;AT.delete(id);w?t[0]({w,h,d}):t[1]()};o.onerror=e=>{e.preventDefault?.();arret()};OU.push(o)}}catch{arret()}};
const assiste=(b,g)=>new Promise((ok,ko)=>{if(!OU)lance();if(!OU.length)return ko();const id=++noT;AT.set(id,[ok,ko]);OU[id%OU.length].postMessage([id,b,g])});
// pixels RVBA prêts pour la carte graphique ; à défaut, l'image elle-même
export const pixels=async n=>{if(MOB)return picture(n);try{const b=await(await need(n)).blob(),{w,h,d}=await assiste(b,0);return{width:w,height:h,px:d}}catch{return picture(n)}};
// image décodée d'avance, retournée si la texture l'est
export const planche=async(n,flip)=>{if(MOB)return picture(n);try{const i=await createImageBitmap(await(await need(n)).blob(),{imageOrientation:flip?'flipY':'none',premultiplyAlpha:'none',colorSpaceConversion:'none'});i.retourne=!!flip;return i}catch{return picture(n)}};
export const picture=async n=>{const b=URL.createObjectURL(await(await need(n)).blob()),i=new Image;i.src=b;await i.decode();return i};
export const gray=async n=>{if(!MOB)try{return await assiste(await(await need(n)).blob(),1)}catch{}const i=await picture(n),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data,o=new Uint8Array(c.width*c.height);for(let k=0;k<o.length;k++)o[k]=d[k*4];const r={w:c.width,h:c.height,d:o};c.width=c.height=0;URL.revokeObjectURL(i.src);return r};
// image pour la carte graphique, et sa copie en demi-taille pour le calcul
export const photoEt=async n=>{if(!MOB)try{const b=await(await need(n)).blob(),[i,d]=await Promise.all([createImageBitmap(b,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}),assiste(b,2)]);i.retourne=true;return[i,d]}catch{}const im=await picture(n),c=document.createElement('canvas');c.width=im.width>>1;c.height=im.height>>1;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);const r={w:c.width,h:c.height,d:g.getImageData(0,0,c.width,c.height).data};c.width=c.height=0;return[im,r]};
// altitudes : écarts au plan des voisins, sur deux octets
const heights=async(n,u)=>{const{w,h:h2,d}=await gray(n),h=h2/2,o=new Float32Array(w*h),up=new Int32Array(w);for(let j=0;j<h;j++){let l=0,ul=0;for(let i=0;i<w;i++){const z=d[j*w+i]|d[(j+h)*w+i]<<8,r=z&1?-(z+1>>1):z>>1,v=r+l+up[i]-ul;ul=up[i];up[i]=l=v;o[j*w+i]=v/u}}return o};
export async function load(tell){
 const jobs={plan:need('plan.json').then(r=>r.json()),z5:heights('relief.png',10),far:heights('loin.png',2),trees:gray('arbres.png'),nx:planche('nx.webp',1),nz:planche('nz.webp',1),cov:planche('neige.webp',1),sh:planche('ombre.webp',1),ph:planche('photo.webp',1),farT:planche('loin.webp',1),groom:picture('damage.webp'),fac:picture('teintes.webp'),fd:need('facades.json').then(r=>r.json()),la:need('launes.json').then(r=>r.json()),mc:pixels('mat_c.webp'),mn:pixels('mat_n.webp'),mc2:pixels('toits_c.webp'),mn2:pixels('toits_n.webp'),tc:pixels('arbres_c.webp'),ej:need('ete.json').then(r=>r.json()),nn:pixels('neige_n.webp'),np:picture('neige_p.webp'),pi:need('pistes.json').then(r=>r.json()),pj:need('paire.json').then(r=>r.json()),pp:gray('paire.png'),qj:need('place.json').then(r=>r.json()),qp:gray('place.png'),qa:planche('ql_a.webp'),qs:planche('ql_s.webp'),qg:planche('qg.webp'),qm:planche('qm.webp'),pc:pixels('pm_c.webp'),pn:pixels('pm_n.webp'),pa:planche('pl_a.webp'),ps:planche('pl_s.webp'),pg:planche('pg.webp'),ta:pixels('arbres_a.webp'),cp:gray('corps.png'),aj:need('modeles.json').then(r=>r.json()),ab:gray('modeles.png'),avc:planche('voit_c.webp'),avn:planche('voit_n.webp'),avm:planche('voit_m.webp'),amc:planche('mob_c.webp'),amn:planche('mob_n.webp'),amm:planche('mob_m.webp'),ms:need('maison.json').then(r=>r.json()),v0:heights('village0.png',20),v1:heights('village1.png',20),v2:heights('village2.png',20),v3:heights('village3.png',20),v4:heights('village4.png',100),ru:gray('ruelles.png')};
 for(const f of'srgabehklfutwc')for(const q of'cnm')jobs['a'+f+q]=planche(`as_${f}_${q}.webp`);
 const k=Object.keys(jobs);let n=0;const v=await Promise.all(k.map(q=>jobs[q].then(r=>(tell(++n,k.length),r)))),o=Object.fromEntries(k.map((q,i)=>[q,v[i]])),J=o.plan;
 Z5=o.z5;const Z=new Float32Array(NX*NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=2*j*HX+2*i;Z[j*NX+i]=(Z5[a]+Z5[a+1]+Z5[a+HX]+Z5[a+HX+1])/4}
 D={dem:{d:Z},far:{d:o.far},osm:{d:J.osm},bat:J.bat,eau:J.eau,surf:J.surf,park:J.park,park2:J.park2,pyl:J.pyl,can:J.can,occ:J.occ,ah:J.ah};RD=J.rd;RN=J.rn;arsRoute(RD);TREES=o.trees;IMG=o;
 // sol des villages tous les 3,3 m, raccordé au relief général sur les bords
 const a=W/NX,b=H/NY;PA=[...J.pa.map((p,q)=>({...p,q})),{...J.core,q:3,n:6},{i:RU.i,j:RU.j,w:RU.cw*RU.n+1,h:RU.ch*RU.n+1,q:4,n:RU.n,fin:1}].map(({q,...p})=>{const N=p.n||3;const z=o['v'+q];if(q===4){for(let k=0;k<z.length;k++)z[k]+=1400;prepRuelles(o.ru)}const e=t=>{t=Math.min(1,t/9);return t*t*(3-2*t)};for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const m=e(Math.min(i,j,p.w-1-i,p.h-1-j));if(q!==4&&m<1){const u=p.i+i/N,v=p.j+j/N,x=Math.min(NX-2,u|0),y=Math.min(NY-2,v|0),s=u-x,t=v-y,k=y*NX+x,l=(Z[k]*(1-s)+Z[k+1]*s)*(1-t)+(Z[k+NX]*(1-s)+Z[k+NX+1]*s)*t;z[j*p.w+i]=l*(1-m)+z[j*p.w+i]*m}}
  return{...p,n:N,z,dx:a/N,dz:b/N,x0:(p.i+.5)*a-W/2,z0:(p.j+.5)*b-H/2,x1:(p.i+.5)*a-W/2+(p.w-1)*a/N,z1:(p.j+.5)*b-H/2+(p.h-1)*b/N}});{const b=PA.pop(),c=PA.pop();PA.unshift(c,b)}}
// relief mesuré au laser, tous les 5 m
export const fine=(x,z)=>{const u=Math.min(HX-1.001,Math.max(0,(x+W/2)/W*HX-.5)),v=Math.min(HY-1.001,Math.max(0,(z+H/2)/H*HY-.5)),a=u|0,b=v|0,s=u-a,t=v-b,q=b*HX+a;return(Z5[q]*(1-s)+Z5[q+1]*s)*(1-t)+(Z5[q+HX]*(1-s)+Z5[q+HX+1]*s)*t};
