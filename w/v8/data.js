// Emprise et projection : Web Mercator ramené en mètres réels
import{arsRoute}from'./ars.js';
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
export const picture=async n=>{const b=URL.createObjectURL(await(await need(n)).blob()),i=new Image;i.src=b;await i.decode();return i};
export const gray=async n=>{const i=await picture(n),c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,c.width,c.height).data,o=new Uint8Array(c.width*c.height);for(let k=0;k<o.length;k++)o[k]=d[k*4];const r={w:c.width,h:c.height,d:o};c.width=c.height=0;URL.revokeObjectURL(i.src);return r};
// altitudes : écarts au plan des voisins, sur deux octets
const heights=async(n,u)=>{const{w,h:h2,d}=await gray(n),h=h2/2,o=new Float32Array(w*h),up=new Int32Array(w);for(let j=0;j<h;j++){let l=0,ul=0;for(let i=0;i<w;i++){const z=d[j*w+i]|d[(j+h)*w+i]<<8,r=z&1?-(z+1>>1):z>>1,v=r+l+up[i]-ul;ul=up[i];up[i]=l=v;o[j*w+i]=v/u}}return o};
export async function load(tell){
 const jobs={plan:need('plan.json').then(r=>r.json()),z5:heights('relief.png',10),far:heights('loin.png',2),trees:gray('arbres.png'),nx:picture('nx.webp'),nz:picture('nz.webp'),cov:picture('neige.webp'),sh:picture('ombre.webp'),ph:picture('photo.webp'),farT:picture('loin.webp'),groom:picture('damage.webp'),fac:picture('teintes.webp'),fd:need('facades.json').then(r=>r.json()),la:need('launes.json').then(r=>r.json()),mc:picture('mat_c.webp'),mn:picture('mat_n.webp'),tc:picture('arbres_c.webp'),ej:need('ete.json').then(r=>r.json()),nn:picture('neige_n.webp'),np:picture('neige_p.webp'),pi:need('pistes.json').then(r=>r.json()),pj:need('paire.json').then(r=>r.json()),pp:gray('paire.png'),qj:need('place.json').then(r=>r.json()),qp:gray('place.png'),qa:picture('ql_a.webp'),qs:picture('ql_s.webp'),qg:picture('qg.webp'),qm:picture('qm.webp'),pc:picture('pm_c.webp'),pn:picture('pm_n.webp'),pa:picture('pl_a.webp'),ps:picture('pl_s.webp'),pg:picture('pg.webp'),ta:picture('arbres_a.webp'),cp:gray('corps.png'),aj:need('modeles.json').then(r=>r.json()),ab:gray('modeles.png'),avc:picture('voit_c.webp'),avn:picture('voit_n.webp'),avm:picture('voit_m.webp'),amc:picture('mob_c.webp'),amn:picture('mob_n.webp'),amm:picture('mob_m.webp'),ms:need('maison.json').then(r=>r.json()),v0:heights('village0.png',20),v1:heights('village1.png',20),v2:heights('village2.png',20),v3:heights('village3.png',20)};
 const k=Object.keys(jobs);let n=0;const v=await Promise.all(k.map(q=>jobs[q].then(r=>(tell(++n,k.length),r)))),o=Object.fromEntries(k.map((q,i)=>[q,v[i]])),J=o.plan;
 Z5=o.z5;const Z=new Float32Array(NX*NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=2*j*HX+2*i;Z[j*NX+i]=(Z5[a]+Z5[a+1]+Z5[a+HX]+Z5[a+HX+1])/4}
 D={dem:{d:Z},far:{d:o.far},osm:{d:J.osm},bat:J.bat,eau:J.eau,surf:J.surf,park:J.park,park2:J.park2,pyl:J.pyl,can:J.can,occ:J.occ,ah:J.ah};RD=J.rd;RN=J.rn;arsRoute(RD);TREES=o.trees;IMG=o;
 // sol des villages tous les 3,3 m, raccordé au relief général sur les bords
 const a=W/NX,b=H/NY;PA=[...J.pa.map((p,q)=>({...p,q})),{...J.core,q:3,n:6}].map(({q,...p})=>{const N=p.n||3;const z=o['v'+q],e=t=>{t=Math.min(1,t/9);return t*t*(3-2*t)};for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const m=e(Math.min(i,j,p.w-1-i,p.h-1-j));if(m<1){const u=p.i+i/N,v=p.j+j/N,x=Math.min(NX-2,u|0),y=Math.min(NY-2,v|0),s=u-x,t=v-y,k=y*NX+x,l=(Z[k]*(1-s)+Z[k+1]*s)*(1-t)+(Z[k+NX]*(1-s)+Z[k+NX+1]*s)*t;z[j*p.w+i]=l*(1-m)+z[j*p.w+i]*m}}
  return{...p,n:N,z,dx:a/N,dz:b/N,x0:(p.i+.5)*a-W/2,z0:(p.j+.5)*b-H/2,x1:(p.i+.5)*a-W/2+(p.w-1)*a/N,z1:(p.j+.5)*b-H/2+(p.h-1)*b/N}});PA.unshift(PA.pop())}
// relief mesuré au laser, tous les 5 m
export const fine=(x,z)=>{const u=Math.min(HX-1.001,Math.max(0,(x+W/2)/W*HX-.5)),v=Math.min(HY-1.001,Math.max(0,(z+H/2)/H*HY-.5)),a=u|0,b=v|0,s=u-a,t=v-b,q=b*HX+a;return(Z5[q]*(1-s)+Z5[q+1]*s)*(1-t)+(Z5[q+HX]*(1-s)+Z5[q+HX+1]*s)*t};
