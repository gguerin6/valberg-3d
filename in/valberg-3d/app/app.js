import*as T from'three';import{MapControls}from'three/examples/jsm/controls/MapControls.js';
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{sun,HAZE,loadTex,skyDome,groundMat,farMat,wallMat,makeTrees,makePost}from'./gfx.js';
import{POI,PARK,SPORT,PLACE}from'./places.js';
import{BB,P,W,H,NX,NY,NF,FAR,D,PA,RN,FO,LL}from'./data.js';
import{field}from'./roads.js';import{roadMats,buildRoads}from'./roadmesh.js';
const $=i=>document.getElementById(i),mobile=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const rnd=(s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7);
const COL={novice:'#12a150',easy:'#1769e0',intermediate:'#dd2222',advanced:'#15171c',expert:'#15171c',freeride:'#e08a00'};
const DIF={novice:'verte',easy:'bleue',intermediate:'rouge',advanced:'noire',expert:'noire'};
const LIFT={chair_lift:'Télésiège',gondola:'Télécabine',cable_car:'Téléphérique',mixed_lift:'Télémix',drag_lift:'Téléski','t-bar':'Téléski','j-bar':'Téléski',platter:'Téléski',rope_tow:'Fil neige',magic_carpet:'Tapis'};

main().catch(e=>{console.error(e);$('msg').textContent='Erreur pendant la construction : '+e.message;$('load').hidden=false});
async function main(){
await new Promise(r=>setTimeout(r,60));

/* ---------- relief ---------- */
const Z=D.dem.d,cs=W/NX;
const hRaw=(x,z)=>{for(const p of PA)if(x>=p.x0&&x<=p.x1&&z>=p.z0&&z<=p.z1){const u=Math.min(p.w-1.001,(x-p.x0)/p.dx),v=Math.min(p.h-1.001,(z-p.z0)/p.dz),a=u|0,b=v|0,s=u-a,t=v-b,q=b*p.w+a;return(p.z[q]*(1-s)+p.z[q+1]*s)*(1-t)+(p.z[q+p.w]*(1-s)+p.z[q+p.w+1]*s)*t}
 const u=Math.min(NX-1.001,Math.max(0,(x+W/2)/W*NX-.5)),v=Math.min(NY-1.001,Math.max(0,(z+H/2)/H*NY-.5)),a=u|0,b=v|0,s=u-a,t=v-b,q=b*NX+a;
 if(FI[q]){const g=3,U=s*g,V=t*g,i=U|0,j=V|0,e=U-i,f=V-j,o=(FI[q]-1)*16+j*4+i;return(FZ[o]*(1-e)+FZ[o+1]*e)*(1-f)+(FZ[o+4]*(1-e)+FZ[o+5]*e)*f}
  return(Z[q]*(1-s)+Z[q+1]*s)*(1-t)+(Z[q+NX]*(1-s)+Z[q+NX+1]*s)*t};
/* le terrain est terrassé le long des routes ; mailles de 3,3 m dans tout le corridor */
const FI=new Int32Array(NX*NY);let FZ=new Float32Array(0);const inPA=(i,j)=>PA.some(p=>i>=p.i&&i<p.i+(p.w-1)/3&&j>=p.j&&j<p.j+(p.h-1)/3);
const RF=field({PARK:PARK.map(q=>q.map(c=>P(...c))),PLACE:PLACE.map(([x,y,r])=>[P(x,y),r]),hRaw}),hAt=hRaw;
{const X=u=>(u+.5)*cs-W/2,Zz=v=>(v+.5)/NY*H-H/2,cl=new Set(),fz=[];for(const k of RF.map.keys()){const i0=((k%512)*24)/cs-.5,j0=(Math.floor(k/512)*24)/H*NY-.5;for(let j=Math.max(0,Math.floor(j0));j<=Math.min(NY-2,j0+24/cs+1);j++)for(let i=Math.max(0,Math.floor(i0));i<=Math.min(NX-2,i0+24/cs+1);i++)cl.add(j*NX+i)}
 const cells=[...cl].filter(q=>{const i=q%NX,j=q/NX|0;return!inPA(i,j)&&RF.q(X(i+.5),Zz(j+.5)).sd<22});
 for(const q of cells){const i=q%NX,j=q/NX|0;for(let b=0;b<4;b++)for(let c=0;c<4;c++){const x=X(i+c/3),z=Zz(j+b/3),s=c/3,t=b/3;fz.push(RF.grade(x,z,(Z[q]*(1-s)+Z[q+1]*s)*(1-t)+(Z[q+NX]*(1-s)+Z[q+NX+1]*s)*t))}}
 const pz=PA.map(p=>{const o=new Float32Array(p.z.length);for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++)o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i]);return o});
 const nz=new Map();for(const q of cl)for(const o of[0,1,NX,NX+1])if(!nz.has(q+o))nz.set(q+o,RF.grade(X((q+o)%NX),Zz((q+o)/NX|0),Z[q+o]));
 for(const[k,v]of nz)Z[k]=v;PA.forEach((p,i)=>p.z=pz[i]);FZ=Float32Array.from(fz);cells.forEach((q,i)=>FI[q]=i+1)}
const surf=(x,z)=>{const r=RF.q(x,z);return r.sd<.3?r.y:hAt(x,z)};
const inside=(x,z,m=0)=>Math.abs(x)<W/2-m&&Math.abs(z)<H/2-m;
let zmax=0;for(const v of Z)if(v>zmax)zmax=v;
const lit=new Float32Array(NX*NY); // ombres portées du relief
{const sx=sun.x/cs,sz=sun.z/cs,L=30;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){let s=1;const h=Z[j*NX+i];
  for(let k=1;k<90;k++){const d=L*k*(1+k*.02),x=i+sx*d|0,y=j+sz*d|0;if(x<0||y<0||x>=NX||y>=NY)break;const r=h+3+sun.y*d;if(r>zmax)break;const o=Z[y*NX+x]-r;if(o>0){s=Math.min(s,Math.max(0,1-o/12));if(!s)break}}
  lit[j*NX+i]=s}}
const litAt=(x,z)=>lit[Math.min(NY-1,Math.max(0,(z+H/2)/H*NY|0))*NX+Math.min(NX-1,Math.max(0,(x+W/2)/W*NX|0))];

/* ---------- lecture OSM ---------- */
const line=g=>g.filter(Boolean).map(p=>P(p.lon,p.lat));
const closed=g=>g.length>3&&g[0].lon===g.at(-1).lon&&g[0].lat===g.at(-1).lat;
function rings(e){ // anneaux d'une relation, bouts recousus
  if(e.type==='way')return closed(e.geometry||[])?[line(e.geometry)]:[];
  const out=[];for(const role of['outer','inner']){let seg=(e.members||[]).filter(m=>m.geometry&&(m.role===role||(role==='outer'&&!m.role))).map(m=>m.geometry.filter(Boolean)).filter(s=>s.length>1);
    const eq=(a,b)=>a.lon===b.lon&&a.lat===b.lat;
    while(seg.length){let c=seg.shift().slice(),go=true;while(go&&!eq(c[0],c.at(-1))){go=false;for(let i=0;i<seg.length;i++){const s=seg[i];
      if(eq(c.at(-1),s[0]))c.push(...s.slice(1));else if(eq(c.at(-1),s.at(-1)))c.push(...s.slice(0,-1).reverse());else continue;seg.splice(i,1);go=true;break}}
      if(c.length>3)out.push(line(c))}}
  return out}
const O={runs:[],areas:[],lifts:[],pylons:[],roads:[],forest:[],water:[],streams:[],builds:[],places:[],peaks:[]};
for(const e of D.osm.d){const t=e.tags||{};
  if(e.type==='node'){const p=P(e.lon,e.lat);if(t.aerialway==='pylon')O.pylons.push(p);else if(t.place&&t.name)O.places.push({n:t.name,p,k:t.place});else if(t.natural&&t.name)O.peaks.push({n:t.name,p,e:t.ele});continue}
  if(t['piste:type']){const o={t,type:t['piste:type'].split(';')[0],dif:t['piste:difficulty'],name:t['piste:name']||t.name||(t['piste:ref']||t.ref?'Piste '+(t['piste:ref']||t.ref):'')};
    if(e.type==='relation'||(closed(e.geometry||[])&&t.area==='yes')){o.r=rings(e);if(o.r.length)O.areas.push(o)}else if(e.geometry){o.l=line(e.geometry);if(o.l.length>1)O.runs.push(o)}if(!t.highway)continue}
  if(t.aerialway){if(LIFT[t.aerialway]&&e.geometry){const l=line(e.geometry);if(l.length>1)O.lifts.push({l,k:t.aerialway,n:t.name||'',cap:t['aerialway:capacity']})}continue}
  if(t.building){for(const r of rings(e).slice(0,e.type==='way'?1:9))O.builds.push({r,h:parseFloat(t.height)||(+t['building:levels']||0)*3,u:t.building});continue}
  if(t.natural==='wood'||t.landuse==='forest'){O.forest.push(rings(e));continue}
  if(t.natural==='water'){O.water.push(rings(e));continue}
  if(t.waterway){if(e.geometry)O.streams.push(line(e.geometry));continue}
  if(t.highway&&e.geometry)O.roads.push({l:line(e.geometry),k:t.highway,tun:t.tunnel==='yes'})}
if(D.bat)O.builds=D.bat.d.map(b=>({...b,r:b.r.map(c=>P(c[0],c[1]))}));
O.builds=O.builds.filter(b=>b.r.length>3&&inside(...b.r[0],20));
O.roads=RF.CH.map(c=>({l:c.p,w:c.w}));

/* ---------- texture drapée ---------- */
const TW=2048,OW=mobile?2048:4096,TH=Math.round(TW*H/W),pm=TW/W; // px par mètre
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const path=(g,l)=>{l.forEach((p,i)=>g[i?'lineTo':'moveTo']((p[0]+W/2)*pm,(p[1]+H/2)*pm))};
const poly=(g,rs)=>{g.beginPath();for(const r of rs){path(g,r);g.closePath()}};
const stroke=(g,l,w,c)=>{g.beginPath();path(g,l);g.lineWidth=w*pm;g.strokeStyle=c;g.stroke()};
const base=mk(NX,NY);{const g=base.getContext('2d'),im=g.createImageData(NX,NY),d=im.data;
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const q=j*NX+i,a=Z[j*NX+Math.max(0,i-1)],b=Z[j*NX+Math.min(NX-1,i+1)],c=Z[Math.max(0,j-1)*NX+i],e=Z[Math.min(NY-1,j+1)*NX+i];
    const sl=Math.hypot(b-a,e-c)/(2*cs),n=(Math.sin(i*.9+Math.sin(j*.7)*2)+Math.sin(j*1.3+i*.37))*.04;let r=Math.min(1,Math.max(0,(sl+n-1.12)/.6));
    d[q*4]=240;d[q*4+1]=244;d[q*4+2]=250;d[q*4+3]=255}
  g.putImageData(im,0,0)}
const MX=1920,MY=Math.round(1920*H/W),mask=mk(MX,MY),mg=mask.getContext('2d',{willReadFrequently:true});
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};
const FG=new Map();for(const o of FO)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=(Math.floor(o[0]/200)+i)*9999+Math.floor(o[1]/200)+j;let l=FG.get(k);if(!l)FG.set(k,l=[]);l.push(o)}
{const im=mg.createImageData(MX,MY),d=im.data;for(let j=0;j<MY;j++)for(let i=0;i<MX;i++){const x=(i+.5)/MX*W-W/2,z=(j+.5)/MY*H-H/2,h=hAt(x,z),gx=(hAt(x+30,z)-hAt(x-30,z))/60,gz=(hAt(x,z+30)-hAt(x,z-30))/60;
  const sl=Math.hypot(gx,gz),north=gz/(sl+.12),n=vn(x/330,z/330)*.5+vn(x/110,z/110)*.3+vn(x/38,z/38)*.2,e=(Math.min(1840,Math.max(1440,h))-1650)/150;
  // règle ajustée sur la hauteur des arbres mesurée au laser (IGN LiDAR HD), exacte aux points mesurés
  let s=-.535+.923*north+.452*sl+.134*e+.042*e*e+(n-.5)*9-Math.max(0,(h-1930)/420)*8-Math.max(0,(sl-1)*8);{const l=FG.get(Math.floor(x/200)*9999+Math.floor(z/200));if(l){let a=0,b=.35,c=0,w=0;for(const o of l){const d2=(o[0]-x)**2+(o[1]-z)**2,k=Math.exp(-d2/12800),k2=Math.exp(-d2/700),t=o[2]>=3?1:-1;a+=t*k;b+=k;c+=t*k2;w=Math.max(w,k2)}s=s*(1-w*.9)+a/b*2.2+c*5}}
  const v=s>0?255:0,q=(j*MX+i)*4;d[q]=d[q+1]=d[q+2]=v;d[q+3]=255}mg.putImageData(im,0,0)}
mg.scale(MX/TW,MY/TH);
mg.fillStyle='#fff';for(const f of O.forest){poly(mg,f);mg.fill('evenodd')}
mg.lineCap=mg.lineJoin='round';mg.fillStyle='#000';
const RW={motorway:9,trunk:8,primary:7.5,secondary:6.6,tertiary:6,residential:4.6,unclassified:5,service:4,living_street:5,pedestrian:5,track:3};
const PW={downhill:26,connection:10,nordic:6,sled:12,snow_park:20,hike:3};
for(const a of O.areas){poly(mg,a.r);mg.fill('evenodd')}
for(const w of O.water){poly(mg,w);mg.fill('evenodd')}
for(const r of O.runs)if(PW[r.type])stroke(mg,r.l,PW[r.type]+6,'#000');
for(const r of O.roads)stroke(mg,r.l,r.w+8,'#000');
for(const l of O.lifts)stroke(mg,l.l,l.k==='chair_lift'?16:9,'#000');
for(const q of[...PARK,...SPORT]){const p=q.map(c=>P(...c));poly(mg,[p]);mg.fill();stroke(mg,[...p,p[0]],8,'#000')}for(const[x,y,q]of PLACE){const c=P(x,y);stroke(mg,[c,[c[0]+.5,c[1]]],q*2+8,'#000')}
for(const b of O.builds){poly(mg,[b.r]);mg.fill();stroke(mg,b.r,24,'#000')}
const MK=mg.getImageData(0,0,MX,MY).data,wood=(x,z)=>MK[(((z+H/2)/H*MY|0)*MX+((x+W/2)/W*MX|0))*4]>128;

const tex=mk(TW,TH),texture=new T.CanvasTexture(tex);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
const over=mk(OW,Math.round(OW*H/W)),overT=new T.CanvasTexture(over);overT.colorSpace=T.SRGBColorSpace;overT.anisotropy=8;
const vis={runs:true,nordic:false};
function paint(){const g=tex.getContext('2d');g.drawImage(base,0,0,TW,TH);g.lineCap=g.lineJoin='round';
  
  for(const s of O.streams)stroke(g,s,2.5,'#9db9cc');
  g.fillStyle='#a9cbe0';for(const w of O.water){poly(g,w);g.fill('evenodd')}
  
  const dh=O.runs.filter(r=>r.type==='downhill'||r.type==='connection'),no=O.runs.filter(r=>r.type!=='downhill'&&r.type!=='connection');
  for(const r of dh)stroke(g,r.l,PW[r.type]+4,'#e9eef6');
  for(const r of dh)stroke(g,r.l,PW[r.type]-3,'#ffffff');
  for(const r of no)stroke(g,r.l,r.type==='nordic'?6:2.6,'#fbfdff');
  texture.needsUpdate=true;
  const o=over.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,over.width,over.height);o.setTransform(OW/TW,0,0,OW/TW,0,0);o.lineCap=o.lineJoin='round';
  if(vis.nordic)for(const r of no){o.setLineDash([12*pm,10*pm]);stroke(o,r.l,4,r.type==='hike'?'#d9822b':'#8a3fb5');o.setLineDash([])}
  for(const r of dh){o.globalCompositeOperation='destination-out';stroke(o,r.l,PW[r.type],'#000');o.globalCompositeOperation='source-over'}
  if(vis.runs)for(const r of dh)stroke(o,r.l,15,COL[r.dif]||'#777');
  overT.needsUpdate=true}
paint();

const dataC=mk(TW,TH),dataT=new T.CanvasTexture(dataC);{const g=dataC.getContext('2d');g.fillStyle='#008080';g.fillRect(0,0,TW,TH);g.lineCap='round';
 for(const pass of[0,1])for(const r of O.runs){const w=PW[r.type];if(!w||r.type==='hike'||r.type==='sled')continue;for(let i=1;i<r.l.length;i++){const p=r.l[i-1],q=r.l[i],t=2*Math.atan2(q[1]-p[1],q[0]-p[0]),c=[Math.round(127.5+127*Math.cos(t)),Math.round(127.5+127*Math.sin(t))];stroke(g,[p,q],pass?w-3:w+3,`rgb(${pass?255:0},${c[0]},${c[1]})`)}}}
dataT.anisotropy=4;const shC=mk(OW,Math.round(OW*H/W)),shT=new T.CanvasTexture(shC);{const g=shC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,shC.width,shC.height)}shT.anisotropy=8;
const uMap={mp:{value:new T.DataTexture(new Uint8Array([255,255,255,255]),1,1)},uM:{value:new T.Vector4(1,0,0,0)},uMo:{value:new T.Vector3(1,1,0)}};uMap.mp.value.needsUpdate=true;
const uC={value:new T.Vector4(1e6,1e6,1,1)},NR=mobile?85:190;
/* ---------- scène ---------- */
const ren=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.toneMapping=T.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(ren.domElement);
const tx=await loadTex(ren);const sc=new T.Scene();sc.fog=new T.Fog(HAZE,700,62000);
const cam=new T.PerspectiveCamera(46,1,1.2,60000);
sc.add(new T.HemisphereLight('#aac2e8','#c6ccd6',1.05));const dl=new T.DirectionalLight('#fff0dd',4.5);dl.castShadow=true;dl.shadow.mapSize.setScalar(mobile?1536:3072);dl.shadow.bias=-.0006;dl.shadow.normalBias=.6;sc.add(dl,dl.target);
let shS=0;function lightTo(p,S,k){const c=dl.shadow.camera,t=S*2/dl.shadow.mapSize.x;dl.shadow.intensity=k;ren.shadowMap.autoUpdate=k>0;
  const q=Math.round(S/40)*40;if(q!==shS){shS=q;c.left=c.bottom=-q;c.right=c.top=q;c.near=10;c.far=5200;c.updateProjectionMatrix()}
  dl.target.position.set(Math.round(p.x/t)*t,Math.round(p.y/t)*t,Math.round(p.z/t)*t);dl.position.copy(sun).multiplyScalar(2600).add(dl.target.position);dl.target.updateMatrixWorld()}
{const m=skyDome(tx.noise);m.renderOrder=-1;sc.add(m);sc.userData.sky=m}
const shade=(v)=>[.30+.70*v,.37+.63*v,.50+.50*v];
{const st=1,mat=groundMat({tex:texture,over:overT,data:dataT,shade:shT,tx,U:{uC,...uMap}}),CH=8,_=sc.userData.gm=mat,nx=Math.floor((NX-1)/st),ny=Math.floor((NY-1)/st);
 for(let cj=0;cj<CH;cj++)for(let ci=0;ci<CH;ci++){const a0=Math.floor(ci*nx/CH),a1=Math.floor((ci+1)*nx/CH),b0=Math.floor(cj*ny/CH),b1=Math.floor((cj+1)*ny/CH),w=a1-a0+1,h=b1-b0+1;
  const pos=new Float32Array(w*h*3),nor=new Float32Array(w*h*3),uv=new Float32Array(w*h*2),col=new Float32Array(w*h*3),idx=new Uint32Array((w-1)*(h-1)*6);
  let k=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++,k++){const I=(a0+i)*st,J=(b0+j)*st,q=J*NX+I,x=(I+.5)/NX*W-W/2,z=(J+.5)/NY*H-H/2;pos.set([x,Z[q],z],k*3);
    const gx=(Z[J*NX+Math.max(0,I-1)]-Z[J*NX+Math.min(NX-1,I+1)])/(2*cs),gz=(Z[Math.max(0,J-1)*NX+I]-Z[Math.min(NY-1,J+1)*NX+I])/(2*cs),l=Math.hypot(gx,1,gz);nor.set([gx/l,1/l,gz/l],k*3);uv.set([(x+W/2)/W,1-(z+H/2)/H],k*2);col.set(shade(lit[q]),k*3)}
  k=0;for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){const gi=a0+i,gj=b0+j;if(FI[gj*NX+gi]||inPA(gi,gj))continue;const a=j*w+i;idx[k++]=a;idx[k++]=a+w;idx[k++]=a+1;idx[k++]=a+1;idx[k++]=a+w;idx[k++]=a+w+1}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(idx,1));{const m=new T.Mesh(g,mat);m.receiveShadow=true;sc.add(m)}}}
for(const p of PA){const n=p.w*p.h,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=new Float32Array(n*3),idx=[];const lb=(x,z)=>{let s=0;for(const[a,b]of[[-4,-4],[4,-4],[-4,4],[4,4],[0,0]])s+=litAt(x+a,z+b);return s/5};
 for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const k=j*p.w+i,x=p.x0+i*p.dx,z=p.z0+j*p.dz,e=2.6;pos.set([x,p.z[k],z],k*3);const ed=i===0||j===0||i===p.w-1||j===p.h-1?10:e,gx=(hAt(x-ed,z)-hAt(x+ed,z))/(2*ed),gz=(hAt(x,z-ed)-hAt(x,z+ed))/(2*ed),l=Math.hypot(gx,1,gz);nor.set([gx/l,1/l,gz/l],k*3);uv.set([(x+W/2)/W,1-(z+H/2)/H],k*2);col.set(shade(lb(x,z)),k*3);if(i&&j){const a=k-p.w-1;idx.push(a,k-1,a+1,a+1,k-1,k)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(idx);const m=new T.Mesh(g,sc.userData.gm);m.receiveShadow=true;sc.add(m)}
{const T8=new Map();for(let q=0;q<FI.length;q++)if(FI[q]){const k=(q/NX/60|0)*99+(q%NX/60|0);let l=T8.get(k);if(!l)T8.set(k,l=[]);l.push(q)}
 for(const l of T8.values()){const n=l.length*16,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2),col=new Float32Array(n*3),idx=new Uint32Array(l.length*54);let k=0,m=0;
  for(const q of l){const i=q%NX,j=q/NX|0,o=(FI[q]-1)*16,b0=k;for(let b=0;b<4;b++)for(let c=0;c<4;c++,k++){const x=(i+c/3+.5)*cs-W/2,z=(j+b/3+.5)/NY*H-H/2,e=(c%3&&b%3)?3.4:7,gx=(hAt(x-e,z)-hAt(x+e,z))/(2*e),gz=(hAt(x,z-e)-hAt(x,z+e))/(2*e),L=Math.hypot(gx,1,gz),li=litAt(x,z);pos.set([x,FZ[o+b*4+c],z],k*3);nor.set([gx/L,1/L,gz/L],k*3);uv.set([(x+W/2)/W,1-(z+H/2)/H],k*2);col.set(shade(li),k*3);if(b&&c){const a=k-5;idx.set([a,k-1,a+1,a+1,k-1,k],m);m+=6}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(idx,1));const M=new T.Mesh(g,sc.userData.gm);M.receiveShadow=true;sc.add(M)}}
if(D.far){const F=D.far.d,c=2*FAR/NF,pos=[],col=[],idx=[],g=new T.BufferGeometry(),X=i=>(i+.5)*c-FAR;
 for(let j=0;j<NF;j++)for(let i=0;i<NF;i++){const x=X(i),z=X(j),h=F[j*NF+i],sl=Math.hypot(F[j*NF+Math.min(NF-1,i+1)]-F[j*NF+Math.max(0,i-1)],F[Math.min(NF-1,j+1)*NF+i]-F[Math.max(0,j-1)*NF+i])/(2*c);
  const inn=inside(x,z,c*.2);pos.push(x,inn?h-60:h,z);
  // sous ~1 900 m : versants boisés, plus sombres ; au-dessus : neige et rocher
  const f=Math.min(1,Math.max(0,(1950-h)/250))*(.45+.4*Math.abs(Math.sin(i*.31)*Math.cos(j*.27))),r=Math.min(1,Math.max(0,(sl-.75)/.5))*.7,m=(a,b,t)=>a+(b-a)*t;
  col.push(m(m(.93,.24,f),.3,r),m(m(.95,.31,f),.3,r),m(m(.98,.31,f),.32,r))}
 for(let j=0;j<NF-1;j++)for(let i=0;i<NF-1;i++){if([0,1].every(a=>[0,1].every(b=>inside(X(i+a),X(j+b),c*1.2))))continue;const a=j*NF+i;idx.push(a,a+NF,a+1,a+1,a+NF,a+NF+1)}
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();sc.add(new T.Mesh(g,farMat(tx)))}
const G={};for(const k of['trees','builds','lifts','deco','roads'])sc.add(G[k]=new T.Group());
const dummy=new T.Object3D(),paintG=(g,c)=>{g=g.index?g.toNonIndexed():g;g.deleteAttribute('uv');const n=g.attributes.position.count,a=new Float32Array(n*3),k=new T.Color(c);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g};
const box=(w,h,d,x,y,z,c)=>paintG(new T.BoxGeometry(w,h,d).translate(x,y,z),c);


/* routes, places, parkings, congères, marquage, glissières, éclairage */
const parkSpots=[];const RB=buildRoads({RF,O,sc:G.roads,G,tx,hAt,P,inside,rnd,mobile,dummy,paintG,mergeGeometries,parkSpots,W,H,RN,litAt,shade});

/* jalons de piste, tous les 45 m de chaque côté */
{const by={};for(const r of O.runs){if(r.type!=='downhill')continue;let acc=0;for(let i=1;i<r.l.length;i++){const a=r.l[i-1],b=r.l[i],s=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=45-acc;d<s;d+=45){const t=d/s,nx=-(b[1]-a[1])/s,nz=(b[0]-a[0])/s;for(const k of[-13,13]){const x=a[0]+(b[0]-a[0])*t+nx*k,z=a[1]+(b[1]-a[1])*t+nz*k;if(!O.runs.some(q=>q!==r&&q.type==='downhill'&&q.l.some(p=>Math.abs(p[0]-x)<9&&Math.abs(p[1]-z)<9)))(by[COL[r.dif]||'#777']??=[]).push([x,z])}}acc=(acc+s)%45}}
 for(const[c,l]of Object.entries(by)){const g=mergeGeometries([paintG(new T.CylinderGeometry(.05,.05,1.9,6).translate(0,.95,0),c),paintG(new T.CylinderGeometry(.17,.17,.34,12).rotateX(Math.PI/2).scale(1,1,.18).translate(0,1.75,0),c)]),m=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true}),l.length);l.forEach(([x,z],i)=>{dummy.position.set(x,hAt(x,z)-.1,z);dummy.rotation.set(0,rnd()*6,0);dummy.scale.setScalar(1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=true;G.deco.add(m)}}

/* arbres : modèles détaillés autour de la caméra, silhouettes photographiées au loin, bosquets hors domaine */
const TR=makeTrees(ren,tx,{uC});let refresh=()=>{};
{const zc=mk(480,Math.round(480*H/W)),zg=zc.getContext('2d',{willReadFrequently:true});zg.fillStyle='#000';zg.fillRect(0,0,480,zc.height);zg.scale(480/TW,480/TW);zg.lineCap=zg.lineJoin='round';for(const l of O.runs)if(l.type==='downhill')stroke(zg,l.l,mobile?330:560,'#fff');for(const l of O.lifts)stroke(zg,l.l,mobile?330:560,'#fff');for(const p of O.places)stroke(zg,[p.p,[p.p[0]+1,p.p[1]]],mobile?900:1500,'#fff');
 const ZD=zg.getImageData(0,0,480,zc.height).data,zone=(x,z)=>ZD[(Math.min(zc.height-1,(z+H/2)/H*zc.height|0)*480+Math.min(479,(x+W/2)/W*480|0))*4]>128;
 const cell=W/MX,dens=(mobile?.0085:.0225)*cell*cell,clD=(mobile?.0009:.0019)*cell*cell,B=12,bk=Array.from({length:B*B*4},()=>[]),grid=new Map(),GS=40,key=(x,z)=>Math.floor((x+W/2)/GS)+1000*Math.floor((z+H/2)/GS);let nT=0;
 const sg=shC.getContext('2d'),k=OW/W,sl=Math.hypot(sun.x,sun.z),sdx=-sun.x/sun.y,sdz=-sun.z/sun.y;sg.lineCap='round';
 for(let j=0;j<MY;j++)for(let i=0;i<MX;i++){if(MK[(j*MX+i)*4]<129)continue;const x=(i+rnd())/MX*W-W/2,z=(j+rnd())/MY*H-H/2;if(!inside(x,z,8)||!wood(x,z))continue;const Zn=zone(x,z);if(rnd()>(Zn?dens:clD))continue;
  const y=hAt(x,z),la=rnd()<Math.min(.62,Math.max(.18,(y-1450)/700))?1:0,h=(6+Math.pow(rnd(),1.25)*18)*(y>1900?.72:1),c=Math.floor(j/MY*B)*B+Math.floor(i/MX*B),t=[x,y-.25,z,h,rnd()*6.283,.82+rnd()*.36,la];
  if(Zn){bk[c*4+la].push(t);const q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);g[la].push(t);nT++}else{bk[c*4+2+la].push(t);nT+=8}
  const X=(x+W/2)*k,Zz=(z+H/2)*k,hh=Zn?h:h*.9,lit=litAt(x,z);if(lit>.3){sg.strokeStyle=`rgba(0,0,0,${(la?.34:.62)*lit})`;sg.lineWidth=(Zn?h*.26:h*1.3)*k;sg.beginPath();sg.moveTo(X,Zz);sg.lineTo(X+sdx*hh*.62*k,Zz+sdz*hh*.62*k);sg.stroke()}
  sg.fillStyle='rgba(0,0,0,.22)';sg.beginPath();sg.arc(X,Zz,(Zn?h*.24:h*1.1)*k,0,7);sg.fill()}
 shT.needsUpdate=true;O.nT=nT;const c=new T.Color(),setI=(m,i,t,w)=>{dummy.position.set(t[0],t[1],t[2]);dummy.rotation.set(0,t[4],0);dummy.scale.set(t[3]*t[5]*w,t[3],t[3]*t[5]*w);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);const s=(.74+((t[4]*7)%1)*.42)*(.42+.58*litAt(t[0],t[2]));m.setColorAt(i,t[6]&&!m.castShadow?c.setRGB(s*.98,s*1.12,s*1.22):c.setRGB(s*(.96+((t[4]*3)%1)*.1),s,s*(1.02+.1*(1-litAt(t[0],t[2])))))};
 bk.forEach((l,q)=>{if(!l.length)return;const ty=q%4,m=new T.InstancedMesh(TR.bill[ty],ty>1?TR.clumpM:TR.farM,l.length);l.forEach((t,i)=>setI(m,i,t,1));m.computeBoundingSphere();G.trees.add(m)});
 const cap=mobile?700:3600,near=TR.geo.map(g=>{const m=new T.InstancedMesh(g,TR.nearM,cap);m.setColorAt(0,c.set('#fff'));m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.count=0;m.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tx.atlas,alphaTest:.42,side:T.DoubleSide});G.trees.add(m);return m});
 let cx=1e9,cz=1e9;refresh=(x,z)=>{if(Math.hypot(x-cx,z-cz)<9)return;cx=x;cz=z;const l=[];const n=Math.ceil(NR/GS);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const g=grid.get(key(x+a*GS,z+b*GS));if(g)for(const s of g)for(const t of s){const d=Math.hypot(t[0]-x,t[2]-z);if(d<NR)l.push([d,t])}}
  l.sort((p,q)=>p[0]-q[0]);let R=NR;const ct=[0,0];for(const[d,t]of l){if(ct[t[6]]>=cap){R=d;break}setI(near[t[6]],ct[t[6]]++,t,1)}near.forEach((m,i)=>{m.count=ct[i];m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true});uC.value.set(x,z,Math.max(R,1),R)}}

/* bâtiments : contour et hauteur IGN ; toit à deux pans calculé sur le vrai contour */
{const pos=[],col=[],lay=[],C=(h,l=4)=>{const c=new T.Color(h);return[c.r,c.g,c.b,l]},tri=(a,b,c,k)=>{pos.push(...a,...b,...c);for(let i=0;i<3;i++){col.push(k[0],k[1],k[2]);lay.push(k[3])}},quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 const woods=['#6f5341','#5d4636','#7c6550','#54402f','#857260'].map((c,i)=>C(c,i%3===1?2:1)),plas=['#e6d9c2','#d9c7aa','#efe7d8','#cfb694','#e3cdb0'].map(c=>C(c,0)),vil=['#cdbfa9','#b9a68c','#d6ccba','#b3a08a','#c4a98e','#c8bba6'].map((c,i)=>C(c,i===5?3:0)),stone=['#948b80','#a39a8d','#857d73'].map(c=>C(c,3)),snow=C('#eef3fa',6),edge=C('#4b362a',1),glass=C('#26394a',5),frame=C('#efe9df'),shut=['#4f3a2c','#46564b','#5f3a34','#4e5d6b','#6a5846'].map(c=>C(c,1)),brick=C('#8a7f74',3),pick=a=>a[rnd()*a.length|0];
 const bx=(o,u,w,L,D,y0,y1,k,ks)=>{const p=(a,b,y)=>[o[0]+u[0]*a+w[0]*b,y,o[1]+u[1]*a+w[1]*b];quad(p(0,D,y0),p(L,D,y0),p(L,D,y1),p(0,D,y1),k);quad(p(0,0,y0),p(0,D,y0),p(0,D,y1),p(0,0,y1),k);quad(p(L,0,y0),p(L,D,y0),p(L,D,y1),p(L,0,y1),k);quad(p(0,0,y1),p(L,0,y1),p(L,D,y1),p(0,D,y1),ks||k);quad(p(0,0,y0),p(L,0,y0),p(L,D,y0),p(0,D,y0),k)};
 const cen=O.builds.map(b=>b.r[0]);
 for(const b of O.builds){let r=b.r.slice(0,-1);r=r.filter((p,i)=>{const q=r[(i+1)%r.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>.7});if(r.length<3)continue;
  let A=0;r.forEach((p,i)=>{const q=r[(i+1)%r.length];A+=p[0]*q[1]-q[0]*p[1]});A/=2;if(Math.abs(A)<7)continue;if(A<0)r.reverse();A=Math.abs(A); // extérieur : (dz,-dx)
  const hs=r.map(p=>hAt(...p)),lo=Math.min(...hs),hi=Math.max(...hs),bh=b.g&&b.s?Math.max(2,b.g-b.s):b.f&&b.s?Math.max(2,(b.f-b.s)*.86):b.h||(A<40?3:6.5),top=Math.max(b.g||(b.s||lo)+bh,hi+1.6),y0=Math.min(lo,b.s||lo)-2,old=r[0][0]>P(6.982,44.09)[0];
  let best=null;r.forEach((p,i)=>{const q=r[(i+1)%r.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<1.2)return;const ux=(q[0]-p[0])/L,uz=(q[1]-p[1])/L;let a0=1e9,a1=-1e9,c0=1e9,c1=-1e9;for(const m of r){const a=m[0]*ux+m[1]*uz,c=-m[0]*uz+m[1]*ux;a0=Math.min(a0,a);a1=Math.max(a1,a);c0=Math.min(c0,c);c1=Math.max(c1,c)}const S=(a1-a0)*(c1-c0);if(!best||S<best.S*.98)best={S,ux,uz,a0,a1,c0,c1}});if(!best)continue;
  let{ux,uz,a0,a1,c0,c1}=best;if(a1-a0<c1-c0){[ux,uz]=[-uz,ux];[a0,a1,c0,c1]=[c0,c1,-a1,-a0]}
  const wOf=p=>-p[0]*uz+p[1]*ux,wm=(c0+c1)/2,half=(c1-c0)/2,real=b.f?Math.max(0,b.f-top):-1,flat=real>=0?(real<.9&&half>4.5)||half>19:half>15||(bh>19&&half>8),rise=flat?0:real>=0?Math.min(Math.max(real,half*.12),8.5):Math.min(half*(old?.42:.5),6.5),yR=p=>top+rise*(1-Math.abs(wOf(p)-wm)/half);
  const holy=[[6.93172,44.09493],[6.99055,44.09401],[6.99048,44.09431],[6.97056,44.09077],[6.93372,44.09431]].some(c=>{const q=P(...c);return r.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<(A>60?16:7))&&Math.hypot(r.reduce((s,p)=>s+p[0]/r.length,0)-q[0],r.reduce((s,p)=>s+p[1]/r.length,0)-q[1])<9}),big=!old&&!holy&&(A>420||bh>12),M=holy?'15':b.m||'',c0m=M[0],hasW=M.includes('6'),hasS=M[0]==='1'||M[0]==='2'||M[1]==='1',lime=C(['#cfc4b2','#c4b49c','#d8d0c2','#bfb09a','#cdb79c'][rnd()*5|0],0),st0=pick(stone),
   stoneUp=holy||old&&hasS&&!hasW&&rnd()<.42,wall=M==='60'?pick(woods):stoneUp?st0:old?lime:M&&M!=='00'&&M!=='90'?pick(plas):big?pick(plas):rnd()<.6?pick(woods):pick(plas),low=M==='60'?(rnd()<.5?st0:pick(woods)):hasS?(old&&!stoneUp&&rnd()<.6?lime:st0):M&&M!=='00'?(old?lime:pick(plas)):old?wall:big?wall:pick(rnd()<.5?stone:plas),upW=hasW?pick(woods):big&&!M&&rnd()<.6?pick(woods):wall,sh=pick(shut);
  // murs, découpés au faîtage pour monter jusqu'au toit
  const cutE=(p,q)=>{const a=wOf(p)-wm,c=wOf(q)-wm;if(flat||a*c>=0||Math.abs(a)<.05||Math.abs(c)<.05)return[p,q];const t=a/(a-c);return[p,[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],q]};
  const V=(p,y)=>[p[0],y,p[1]],FL=b.e?Math.min(3.4,Math.max(2.45,(top-lo)/b.e)):2.85,mid=Math.min(top-.8,hi+(bh>5?FL:.7)),up=big?Math.max(mid+.1,top-FL):hasW&&bh>5.5&&!old?Math.max(mid+.05,top-FL*.95):top;const two=big||up<top;
  r.forEach((p,i)=>{const q=r[(i+1)%r.length],s=cutE(p,q);quad(V(p,y0),V(q,y0),V(q,mid),V(p,mid),low);if(two)quad(V(p,mid),V(q,mid),V(q,up),V(p,up),wall);
   for(let k=1;k<s.length;k++)quad(V(s[k-1],two?up:mid),V(s[k],two?up:mid),V(s[k],yR(s[k])),V(s[k-1],yR(s[k-1])),two?upW:hasW&&k&&s.length>2?upW:wall);
   const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<2.6||bh<2.6)return;const d=[(q[0]-p[0])/L,(q[1]-p[1])/L],o=[d[1],-d[0]],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,gy=Math.max(hAt(mx+o[0],mz+o[1]),lo),south=o[1]>.25,n=Math.max(1,Math.min(30,Math.floor(L/(big?3.3:3)))),st=L/n;
   const f=(u,off,y)=>[p[0]+d[0]*u+o[0]*off,y,p[1]+d[1]*u+o[1]*off],rc=(u0,u1,ya,yb,off,k)=>quad(f(u0,off,ya),f(u1,off,ya),f(u1,off,yb),f(u0,off,yb),k);
   let fl=0;for(let y=gy+1;y+1.35<top+(s.length>2?rise*.35:0)&&fl<9;y+=FL,fl++){const bal=!old&&fl>0&&L>5.5&&(big?rnd()<.8:rnd()<.6)&&(south||rnd()<.3);
    for(let k=0;k<n;k++){const u=(k+.5)*st;if(rnd()<(holy?.45:.08))continue;const tall=bal&&k%2===0,yb=y+1.25,ya=tall?y-.75:y,hw=tall?.62:.5;if(yb>yR([p[0]+d[0]*u,p[1]+d[1]*u])-.25)continue;
     rc(u-hw-.09,u+hw+.09,ya-.09,yb+.09,.05,frame);rc(u-hw,u+hw,ya,yb,.08,glass);if(!big&&!holy&&!tall&&st>2.3){rc(u-hw-.62,u-hw-.12,ya,yb,.09,sh);rc(u+hw+.12,u+hw+.62,ya,yb,.09,sh)}}
    if(bal){const m=.35,w=pick(woods);bx([p[0]+d[0]*m,p[1]+d[1]*m],d,o,L-2*m,1.25,y-.95,y-.8,edge,snow);const q0=[p[0]+d[0]*m+o[0]*1.17,p[1]+d[1]*m+o[1]*1.17];bx(q0,d,o,L-2*m,.08,y-.68,y+.12,w)}}
   if(!old&&A>75&&L>6.5&&hi-gy>1.5&&hi-gy<6&&o[1]>-.6&&rnd()<.6){const yT=gy+Math.max(1.4,Math.min(hi-gy+.15,3.4)),D=2.4+rnd()*1.1,m0=[p[0]+d[0]*.2,p[1]+d[1]*.2];bx(m0,d,o,L-.4,D,gy-2.5,yT-.14,low[3]===3?low:st0,snow);const e0=[m0[0]+o[0]*(D-.1),m0[1]+o[1]*(D-.1)];bx(e0,d,o,L-.4,.07,yT+.9,yT+1,edge);for(let u=0;u<=L-.5;u+=1.5)bx([e0[0]+d[0]*u,e0[1]+d[1]*u],d,o,.08,.07,yT-.1,yT+.92,edge)}
   if(!old&&!big&&L>4&&rnd()<.3){const u=L*(.25+rnd()*.5);rc(u-.5,u+.5,gy-.1,gy+2,.1,edge)}});
  // toit : contour débordant, coupé au faîtage
  const n=r.length,ov=flat?.15:A<40?.4:.85,big2=r.map((p,i)=>{const a=r[(i+n-1)%n],c=r[(i+1)%n];let e0=[p[1]-a[1],a[0]-p[0]],e1=[c[1]-p[1],p[0]-c[0]];const l0=Math.hypot(...e0)||1,l1=Math.hypot(...e1)||1;e0=[e0[0]/l0,e0[1]/l0];e1=[e1[0]/l1,e1[1]/l1];const m=[e0[0]+e1[0],e0[1]+e1[1]],k=ov/Math.max(.45,(1+e0[0]*e1[0]+e0[1]*e1[1]));return[p[0]+m[0]*k,p[1]+m[1]*k]});
  const th=flat?.35:.42;
  const clip=s=>{const out=[];big2.forEach((p,i)=>{const q=big2[(i+1)%n],a=(wOf(p)-wm)*s,c=(wOf(q)-wm)*s;if(a>=0)out.push(p);if(a*c<0){const t=a/(a-c);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return out};
  for(const pl of flat?[big2]:[clip(1),clip(-1)]){if(pl.length<3)continue;const v=pl.map(p=>new T.Vector2(...p));for(const[a,q,c]of T.ShapeUtils.triangulateShape(v,[])){tri(V(pl[a],yR(pl[a])+th),V(pl[q],yR(pl[q])+th),V(pl[c],yR(pl[c])+th),snow);tri(V(pl[a],yR(pl[a])),V(pl[q],yR(pl[q])),V(pl[c],yR(pl[c])),edge)}}
  big2.forEach((p,i)=>{const s=cutE(p,big2[(i+1)%n]);for(let k=1;k<s.length;k++){const a=s[k-1],c=s[k],ya=yR(a),yc=yR(c);quad(V(a,ya-.02),V(c,yc-.02),V(c,yc+.16),V(a,ya+.16),edge);quad(V(a,ya+.16),V(c,yc+.16),V(c,yc+th),V(a,ya+th),snow)}});
  if(A>55&&!flat){const am=a0+(a1-a0)*(.3+rnd()*.4),wc=wm+half*.35*(rnd()<.5?-1:1),c=[am*ux-wc*uz,am*uz+wc*ux];let ins=false;for(let i=0,j=n-1;i<n;j=i++)if(r[i][1]>c[1]!==r[j][1]>c[1]&&c[0]<(r[j][0]-r[i][0])*(c[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])ins=!ins;if(ins){const y=yR(c);bx([c[0]-ux*.45+uz*.35,c[1]-uz*.45-ux*.35],[ux,uz],[-uz,ux],.9,.7,y-.5,top+rise+.9,brick,snow)}}}
 // clochers : signal détaché de 13 m à Valberg, tour romane à Beuil, clocheton aux Launes
 {const tw=(lon,lat,s,h,k,rot,cap)=>{const c=P(lon,lat),u=[Math.cos(rot),Math.sin(rot)],w=[-u[1],u[0]],y=hAt(...c),o=[c[0]-(u[0]+w[0])*s/2,c[1]-(u[1]+w[1])*s/2];bx(o,u,w,s,s,y-3,y+h,k);
   if(cap){const q=[[-.25,-.25],[s+.25,-.25],[s+.25,s+.25],[-.25,s+.25]].map(([a,b])=>[o[0]+u[0]*a+w[0]*b,y+h,o[1]+u[1]*a+w[1]*b]),t=[c[0],y+h+cap,c[1]];for(let i=0;i<4;i++)tri(q[i],q[(i+1)%4],t,snow);for(const f of[.62,.82])for(const[dx,dz]of[[1,0],[0,1],[-1,0],[0,-1]]){const n=[u[0]*dx+w[0]*dz,u[1]*dx+w[1]*dz],tt=[-n[1],n[0]];for(const e of[-.55,.55]){const b=[c[0]+n[0]*(s/2+.03)+tt[0]*(e-.36),c[1]+n[1]*(s/2+.03)+tt[1]*(e-.36)];quad([b[0],y+h*f,b[1]],[b[0]+tt[0]*.72,y+h*f,b[1]+tt[1]*.72],[b[0]+tt[0]*.72,y+h*f+2,b[1]+tt[1]*.72],[b[0],y+h*f+2,b[1]],[.03,.03,.035,4])}}}return{c,u,w,y}};
  const st=C('#a89b88',3),wd=C('#6a4329',1);const v=tw(6.93149,44.09487,1.7,13,st,.5,0);{const{c,u,w,y}=v;bx([c[0]-u[0]*.18-w[0]*.18,c[1]-u[1]*.18-w[1]*.18],u,w,.36,.36,y+13,y+17,wd);bx([c[0]-u[0]*1.25-w[0]*.17,c[1]-u[1]*1.25-w[1]*.17],u,w,2.5,.34,y+15.3,y+15.66,wd)}
  tw(6.99042,44.09409,4.6,20,C('#a3967f',3),.42,5.2);tw(6.97054,44.09079,1.5,8.5,C('#d9cfbd',0),.8,1.8)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('lay',new T.Float32BufferAttribute(lay,1));g.computeVertexNormals();const m=new T.Mesh(g,wallMat(tx));m.castShadow=m.receiveShadow=true;G.builds.add(m)}

/* parkings, places, terrains de sport, voitures, clochers et noms des lieux */
{const inP=(p,r)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if(r[i][1]>p[1]!==r[j][1]>p[1]&&p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k};
 const snap=(p,r)=>{let b=null,bd=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],c=r[i],dx=c[0]-a[0],dz=c[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1))),q=[a[0]+dx*t,a[1]+dz*t],d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<bd){bd=d;b=q}}return b};
 const pr=r=>r.map(c=>P(...c)),cars=[],posts=[];
 for(const q of PARK){const r=pr(q);let L=0,ax=[1,0];r.forEach((p,i)=>{const c=r[(i+1)%r.length],l=Math.hypot(c[0]-p[0],c[1]-p[1]);if(l>L){L=l;ax=[(c[0]-p[0])/l,(c[1]-p[1])/l]}});const w=[-ax[1],ax[0]],o=r[0];for(let b=-90;b<90;b+=8.2)for(let a=-150;a<150;a+=2.75){const p=[o[0]+ax[0]*a+w[0]*b,o[1]+ax[1]*a+w[1]*b];if([[-2.6,-1.2],[2.6,-1.2],[2.6,1.2],[-2.6,1.2]].every(([u,s])=>inP([p[0]+w[0]*u+ax[0]*s,p[1]+w[1]*u+ax[1]*s],r))&&rnd()<.62)cars.push([p,Math.atan2(w[0],w[1])+(rnd()<.5?Math.PI:0)+(rnd()-.5)*.06])}}
 for(const q of SPORT){const r=pr(q);r.forEach((p,i)=>{const c=r[(i+1)%r.length],l=Math.hypot(c[0]-p[0],c[1]-p[1]),n=Math.max(1,Math.round(l/3));for(let k=0;k<n;k++)posts.push([p[0]+(c[0]-p[0])*k/n,p[1]+(c[1]-p[1])*k/n,c,p,l/n])})}
 // clôtures
 const F=[],bar=(a,b,y)=>{const h0=hAt(...a)+y,h1=hAt(...b)+y;F.push(a[0],h0,a[1],b[0],h1,b[1])};const pg=new T.CylinderGeometry(.035,.035,3,5).translate(0,1.5,0),pm=new T.InstancedMesh(pg,new T.MeshLambertMaterial({color:'#3f5a4a'}),posts.length);posts.forEach((p,i)=>{dummy.position.set(p[0],hAt(p[0],p[1]),p[1]);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();pm.setMatrixAt(i,dummy.matrix);const d=[p[2][0]-p[3][0],p[2][1]-p[3][1]],l=Math.hypot(...d),e=[p[0]+d[0]/l*p[4],p[1]+d[1]/l*p[4]];for(const y of[.6,1.2,1.8,2.4,2.95])bar([p[0],p[1]],e,y)});pm.castShadow=true;G.deco.add(pm);const fg=new T.BufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute(F,3));G.deco.add(new T.LineSegments(fg,new T.LineBasicMaterial({color:'#5d7567',transparent:true,opacity:.55})));
 // voitures : profil extrudé, vitres sombres, neige sur le toit une fois sur deux ; aussi le long des rues
 for(const s of parkSpots)cars.push(s);
 {const loft=(S,N,c)=>{const p=[],ix=[];S.forEach(([z,w,y0,y1,e],s)=>{for(let k=0;k<=N;k++){const t=k/N*6.28318,C=Math.cos(t),D=Math.sin(t),f=v=>Math.sign(v)*Math.abs(v)**(2/e);p.push(f(C)*w,(y0+y1)/2+f(D)*(y1-y0)/2,z);if(s&&k){const b=s*(N+1)+k,a=b-N-1;ix.push(a-1,a,b-1,a,b,b-1)}}});for(const[s,fl]of[[0,1],[S.length-1,0]]){const o=p.length/3,[z,,y0,y1]=S[s];p.push(0,(y0+y1)/2,z);for(let k=0;k<N;k++){const b=s*(N+1)+k;fl?ix.push(o,b+1,b):ix.push(o,b,b+1)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(p.length/3*2).fill(0),2));g.setIndex(ix);g.computeVertexNormals();return paintG(g,c)},bx=(w,h,d,x,y,z,c)=>paintG(new T.BoxGeometry(w,h,d).translate(x,y,z),c);
  const lower=loft([[-2.06,.70,.42,.80,4],[-1.98,.82,.30,.93,5],[-1.5,.88,.24,.99,5],[-.6,.90,.22,.97,5],[.5,.90,.22,.95,5],[1.2,.88,.22,.90,5],[1.75,.83,.26,.80,5],[2.02,.72,.34,.70,4],[2.08,.55,.42,.62,4]],20,'#ffffff'),
  glass=loft([[-1.86,.66,.86,.98,4],[-1.45,.74,.84,1.36,4.5],[-.9,.75,.84,1.43,4.5],[0,.75,.84,1.43,4.5],[.45,.73,.84,1.33,4.5],[1.12,.66,.84,.93,4]],18,'#5a6a76'),
  roof=loft([[-1.52,.60,1.33,1.40,4],[-1.2,.665,1.37,1.455,4],[-.4,.68,1.39,1.475,4],[.15,.665,1.37,1.45,4],[.42,.60,1.33,1.385,4]],16,'#ffffff'),wh=[];
  for(const z of[-1.28,1.28])for(const x of[-.80,.80])wh.push(paintG(new T.CylinderGeometry(.325,.325,.21,18).rotateZ(Math.PI/2).translate(x,.325,z),'#101112'),paintG(new T.CylinderGeometry(.20,.20,.225,12).rotateZ(Math.PI/2).translate(x,.325,z),'#8b9095'),paintG(new T.CylinderGeometry(.39,.39,.02,18).rotateZ(Math.PI/2).translate(x*1.105,.35,z),'#0b0c0d'));
  for(const x of[-.745,.745])for(const z of[-1.0,-.28])wh.push(bx(.03,.46,.09,x,1.10,z,'#ffffff')); // montants
  for(const x of[-.56,.56])wh.push(bx(.34,.13,.10,x,.63,2.0,'#e9eef2'),bx(.30,.16,.08,x,.76,-2.0,'#8e1210'),bx(.14,.11,.16,x*1.72,.98,.72,'#ffffff'));
  wh.push(bx(1.1,.14,.08,0,.42,2.05,'#15171a'),bx(1.2,.14,.08,0,.42,-2.03,'#15171a'),bx(.5,.11,.03,0,.50,2.11,'#e6e6df'),bx(.5,.11,.03,0,.62,-2.08,'#e6e6df'));
  const cg=mergeGeometries([lower,glass,roof,...wh]),sg=mergeGeometries([loft([[-1.6,.50,1.36,1.45,3],[-1.3,.64,1.40,1.56,3],[-.5,.67,1.43,1.60,3],[.2,.62,1.41,1.54,3],[.44,.50,1.35,1.42,3]],16,'#f2f6fb'),loft([[.95,.50,.90,.96,3],[1.2,.70,.86,.965,3],[1.7,.62,.78,.87,3],[1.92,.45,.70,.76,3]],14,'#f2f6fb')]),mt=new T.MeshLambertMaterial({vertexColors:true}),cm=new T.InstancedMesh(cg,mt,cars.length),sm=new T.InstancedMesh(sg,mt,cars.length),pal=['#b9bdc1','#14171a','#5a1515','#39434d','#8f959b','#1c2d45','#d5d6d4','#43474b','#26302a','#1d1f22','#a9adb1'],cc=new T.Color();let ns=0;
  cars.forEach(([p,a],i)=>{const y=surf(...p)+.03,f=surf(p[0]+Math.sin(a)*1.3,p[1]+Math.cos(a)*1.3),b=surf(p[0]-Math.sin(a)*1.3,p[1]-Math.cos(a)*1.3);dummy.position.set(p[0],y,p[1]);dummy.rotation.set(-Math.atan2(f-b,2.6),a,0,'YXZ');dummy.scale.setScalar(1);dummy.updateMatrix();cm.setMatrixAt(i,dummy.matrix);cm.setColorAt(i,cc.set(pal[rnd()*pal.length|0]));if(rnd()<.55)sm.setMatrixAt(ns++,dummy.matrix)});dummy.rotation.order='XYZ';sm.count=ns;cm.castShadow=cm.receiveShadow=true;G.deco.add(cm,sm);O.nCars=cars.length}
}

/* remontées */
const movers=[];
{const steel='#7d8892',parts=[],cab=[],chair=mergeGeometries([box(.09,2.6,.09,0,-1.3,0,steel),box(2.1,.1,.55,0,-2.7,.1,'#22303d'),box(2.1,.75,.08,0,-2.3,-.2,'#c22a2a'),box(2.1,.06,.06,0,-2.05,.35,steel)]),
 tow=mergeGeometries([box(.05,2.7,.05,0,-1.35,0,steel),box(.45,.08,.08,0,-2.7,0,'#22303d')]),cabin=mergeGeometries([box(.09,1.6,.09,0,-.8,0,steel),box(1.8,2,1.8,0,-2.6,0,'#c22a2a')]),mat=new T.MeshLambertMaterial({vertexColors:true});
 const cnt={chair:[],tow:[],cabin:[]};
 for(const L of O.lifts){let l=L.l;if(!inside(...l[0],5)||!inside(...l.at(-1),5))continue;if(hAt(...l[0])>hAt(...l.at(-1)))l=l.slice().reverse();L.l=l;
  const isT=L.k==='magic_carpet',isC=L.k==='chair_lift',isG=/gondola|cable|mixed/.test(L.k),ch=isT?.4:isC?9.5:isG?13:5.2,off=isC?2.6:isG?3:1.1,gap=isC?110:isG?150:85;
  let len=0;for(let i=1;i<l.length;i++)len+=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);L.len=len;L.dz=hAt(...l.at(-1))-hAt(...l[0]);
  // appuis : pylônes OSM à moins de 12 m de la ligne, sinon répartis régulièrement
  const at=d=>{for(let i=1;i<l.length;i++){const s=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);if(d<=s||i===l.length-1){const t=Math.min(1,d/Math.max(s,1e-6));return[l[i-1][0]+(l[i][0]-l[i-1][0])*t,l[i-1][1]+(l[i][1]-l[i-1][1])*t]}d-=s}};
  let ds=[];if(!isT){let acc=0;for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],s=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const p of O.pylons){const t=((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/(s*s||1);if(t>0&&t<1&&Math.hypot(a[0]+(b[0]-a[0])*t-p[0],a[1]+(b[1]-a[1])*t-p[1])<12)ds.push(acc+t*s)}acc+=s}
   if(ds.length<2){const n=Math.max(1,Math.round(len/gap));ds=[];for(let i=1;i<n;i++)ds.push(i*len/n)}}
  else for(let d=8;d<len;d+=8)ds.push(d);
  ds=[...new Set([0,...ds,len].map(d=>Math.round(d*10)/10))].sort((a,b)=>a-b);
  const pts=ds.map((d,i)=>{const p=at(d),e=!isT&&(i===0||i===ds.length-1);return[p[0],hAt(...p)+(e?Math.min(ch,4.6):ch),p[1],d]});
  // le câble ne touche jamais la neige
  if(!isT)for(let i=1;i<pts.length;i++){let need=0;for(let t=.1;t<1;t+=.1){const x=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t,z=pts[i-1][2]+(pts[i][2]-pts[i-1][2])*t,y=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t;need=Math.max(need,hAt(x,z)+(isC?4.6:3.2)-y)}if(need>0){if(i<pts.length-1)pts[i][1]+=need;if(i>1)pts[i-1][1]+=need}}
  const a=Math.atan2(l.at(-1)[0]-l[0][0],l.at(-1)[1]-l[0][1]),nx=Math.cos(a),nz=-Math.sin(a);
  for(let i=1;i<pts.length;i++)for(const s of isT?[0]:[-1,1]){const A=pts[i-1],B=pts[i],v0=new T.Vector3(A[0]+nx*off*s,A[1],A[2]+nz*off*s),v1=new T.Vector3(B[0]+nx*off*s,B[1],B[2]+nz*off*s);
   if(isT){const m=box(1.2,.25,v0.distanceTo(v1),0,0,0,'#2b3138');dummy.position.copy(v0).lerp(v1,.5);dummy.scale.set(1,1,1);dummy.lookAt(v1);dummy.updateMatrix();m.applyMatrix4(dummy.matrix);parts.push(m)}else cab.push(v0.x,v0.y,v0.z,v1.x,v1.y,v1.z)}
  if(!isT){pts.forEach((p,i)=>{const e=i===0||i===pts.length-1,g=hAt(p[0],p[2]),ph=p[1]-g+.3,big=isC||isG;
    let m=[paintG(new T.CylinderGeometry(big?.32:.14,big?.5:.2,ph+1,8).translate(0,ph/2-.5,0),steel),box(off*2+1.2,.28,.4,0,ph,0,steel)];
    if(e)m=big?[box(off*2+2.4,2.2,9,0,ph+1.2,0,i?'#e9edf1':'#e9edf1'),box(off*2+2.6,.35,9.4,0,ph+2.45,0,'#f8fbff'),box(1.6,ph+.4,2,0,(ph-.4)/2,-2,'#8d959c'),box(3,2.8,3,off+5,1.2,0,'#8a5a37'),box(3.6,.35,3.6,off+5,2.75,0,'#f8fbff')]:[...m,box(2.4,2.6,2.4,off+3.2,1.1,0,'#8a5a37'),box(3,.3,3,off+3.2,2.5,0,'#f8fbff')];
    const M=new T.Matrix4().makeRotationY(a).setPosition(p[0],g,p[2]);for(const q of m)parts.push(q.applyMatrix4(M))});
   const kind=isC?'chair':isG?'cabin':'tow',sp=isC?26:isG?70:16,n=Math.floor(len/sp);for(const s of[-1,1])for(let i=0;i<n;i++)cnt[kind].push({pts,len,s,o:i*len/n,off,nx,nz,a,v:isC?2.6:isG?5:2.8})}}
 if(parts.length){const m=new T.Mesh(mergeGeometries(parts),mat);m.castShadow=m.receiveShadow=true;G.lifts.add(m)}
 const cg=new T.BufferGeometry();cg.setAttribute('position',new T.Float32BufferAttribute(cab,3));G.lifts.add(new T.LineSegments(cg,new T.LineBasicMaterial({color:'#2c353e'})));
 for(const[k,g]of[['chair',chair],['tow',tow],['cabin',cabin]])if(cnt[k].length){const m=new T.InstancedMesh(g,mat,cnt[k].length);m.frustumCulled=false;m.castShadow=true;G.lifts.add(m);movers.push([m,cnt[k]])}}
function moveLifts(t){if(!G.lifts.visible)return;for(const[m,a]of movers){a.forEach((c,i)=>{const d0=(c.o+t*c.v)%c.len,d=c.s>0?d0:c.len-d0,p=c.pts;let k=1;while(k<p.length-1&&p[k][3]<d)k++;const A=p[k-1],B=p[k],f=(d-A[3])/Math.max(.01,B[3]-A[3]);
  dummy.position.set(A[0]+(B[0]-A[0])*f+c.nx*c.off*c.s,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f+c.nz*c.off*c.s);dummy.rotation.set(0,c.a+(c.s>0?0:Math.PI),0);dummy.scale.setScalar(1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true}}

/* ---------- étiquettes ---------- */
const labs=[];const lab=(n,c,x,z,up,max,pr)=>{if(!inside(x,z))return;const e=document.createElement('span');e.className=c;e.textContent=n;e.style.display='none';$('labels').append(e);labs.push({e,v:new T.Vector3(x,hAt(x,z)+up,z),max,pr,w:n.length*8+16})};
for(const p of O.places)lab(p.n,/town|village/.test(p.k)?'place':'peak',...p.p,45,/town|village/.test(p.k)?20000:4500,/town|village/.test(p.k)?0:3);
for(const p of O.peaks)lab(p.n+(p.e?' '+Math.round(parseFloat(p.e))+' m':''),'peak',...p.p,25,9000,1);
for(const l of O.lifts)if(l.n&&l.len){const m=l.l.at(-1);lab(l.n,'lift',...m,16,3800,2)}
for(const[n,x,y]of POI)lab(n,'poi',...P(x,y),/Église|Chapelle/.test(n)?17:11,850,3);
labs.sort((a,b)=>a.pr-b.pr);let showLab=true;const tv=new T.Vector3();
function labels(){const used=[];for(const l of labs){let on=false;if(showLab&&!ride){const d=cam.position.distanceTo(l.v);if(d<l.max){tv.copy(l.v).project(cam);if(tv.z<1&&Math.abs(tv.x)<1&&Math.abs(tv.y)<1){const x=(tv.x+1)/2*innerWidth,y=(1-tv.y)/2*innerHeight;
  on=true;for(let k=1;k<14&&on;k++){const f=k/14,X=cam.position.x+(l.v.x-cam.position.x)*f,Zz=cam.position.z+(l.v.z-cam.position.z)*f;if(inside(X,Zz)&&hAt(X,Zz)>cam.position.y+(l.v.y-cam.position.y)*f+4)on=false}
  if(on&&used.some(u=>Math.abs(u[0]-x)<(u[2]+l.w)/2&&Math.abs(u[1]-y)<26))on=false;if(on){used.push([x,y,l.w]);l.e.style.transform=`translate(${x|0}px,${y|0}px) translate(-50%,-100%)`}}}}l.e.style.display=on?'':'none'}}

/* ---------- navigation ---------- */
const ctl=new MapControls(cam,ren.domElement);ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.maxPolarAngle=1.5;ctl.minDistance=25;ctl.maxDistance=16000;ctl.zoomToCursor=!mobile;
let fly=null,ride=null;
const goto=(x,z,d,yaw=.4,el=.55)=>{const t=new T.Vector3(x,hAt(x,z),z),p=new T.Vector3(x+Math.sin(yaw)*Math.cos(el)*d,t.y+Math.sin(el)*d,z+Math.cos(yaw)*Math.cos(el)*d);p.y=Math.max(p.y,inside(p.x,p.z)?hAt(p.x,p.z)+30:p.y);fly={a:cam.position.clone(),b:ctl.target.clone(),p,t,s:performance.now()};};
const home=()=>{const all=[...O.lifts.filter(l=>l.len).flatMap(l=>l.l)],c=all.length?all.reduce((s,p)=>[s[0]+p[0]/all.length,s[1]+p[1]/all.length],[0,0]):[0,0];goto(c[0],c[1],innerWidth<innerHeight?9500:6800,-.35,.5)};
ren.domElement.addEventListener('pointerdown',()=>fly=null);ren.domElement.addEventListener('wheel',()=>fly=null,{passive:true});

const len=l=>{let s=0;for(let i=1;i<l.length;i++)s+=Math.hypot(l[i][0]-l[i-1][0],l[i][1]-l[i-1][1]);return s};
for(const r of O.runs){if(r.type!=='downhill')continue;if(hAt(...r.l[0])<hAt(...r.l.at(-1)))r.l=r.l.slice().reverse();r.len=len(r.l);r.dz=hAt(...r.l[0])-hAt(...r.l.at(-1))}
const dh=O.runs.filter(r=>r.type==='downhill'&&inside(...r.l[0])&&inside(...r.l.at(-1))&&r.len>30);
function startRide(r){ // enchaîne avec la piste qui repart le plus près de l'arrivée
  const seq=[r],l=r.l.map(p=>[...p]);let cur=r;while(seq.length<12){const e=cur.l.at(-1);let b=null,bd=35;for(const q of dh){if(seq.includes(q))continue;const d=Math.hypot(q.l[0][0]-e[0],q.l[0][1]-e[1]);if(d<bd){bd=d;b=q}}if(!b)break;seq.push(b);l.push(...b.l.map(p=>[...p]));cur=b}
  const pt=[new T.Vector3(l[0][0],0,l[0][1])];for(const p of l){const q=pt.at(-1);if(Math.hypot(p[0]-q.x,p[1]-q.z)>8)pt.push(new T.Vector3(p[0],0,p[1]))}if(pt.length<2)return;
  const curve=new T.CatmullRomCurve3(pt,false,'centripetal');curve.arcLengthDivisions=pt.length*12;ride={curve,L:curve.getLength(),d:0,v:6,n:seq[0].name||'Piste '+(DIF[r.dif]||'')};fly=null;ctl.enabled=false;cam.up.set(0,1,0);$('hud').hidden=false;$('panel').hidden=true;$('hn').textContent=ride.n;cam.userData.y=null;}
function endRide(){if(!ride)return;const p=ride.curve.getPointAt(Math.min(1,ride.d/ride.L));ride=null;ctl.enabled=true;$('hud').hidden=true;$('panel').hidden=false;ctl.target.set(p.x,hAt(p.x,p.z),p.z);goto(p.x,p.z,500)}
$('stop').onclick=endRide;addEventListener('keydown',e=>{if(e.key==='Escape')endRide()});
function rideStep(dt){const R=ride,u=d=>R.curve.getPointAt(Math.min(1,Math.max(0,d/R.L))),p=u(R.d),q=u(R.d+22),h=hAt(p.x,p.z),h2=hAt(q.x,q.z),sl=(h-h2)/22;
  R.v+=(Math.min(24,Math.max(5,7+sl*48))-R.v)*Math.min(1,dt*.7);R.d+=R.v*dt;const sw=Math.sin(R.d/19)*4.5,dx=q.x-p.x,dz=q.z-p.z,n=Math.hypot(dx,dz)||1;
  const x=p.x-dz/n*sw,z=p.z+dx/n*sw,y=Math.max(hAt(x,z)+2.1,(cam.userData.y??h+2.1)-dt*30);cam.userData.y=y;cam.position.set(x,y,z);
  const k=u(R.d+38);tv.set(k.x,hAt(k.x,k.z)+1.2,k.z);R.look=R.look?R.look.lerp(tv,Math.min(1,dt*3)):tv.clone();cam.lookAt(R.look);cam.rotateZ(-Math.cos(R.d/19)*.05);
  $('hs').textContent=Math.round(R.v*3.6)+' km/h, '+Math.round(h)+' m';if(R.d>=R.L-30)endRide()}

/* ---------- panneau ---------- */
const names=new Set(dh.map(r=>r.name).filter(Boolean));
$('stats').textContent=`${names.size} pistes nommées, ${O.lifts.length} remontées et ${O.builds.length} bâtiments à leur vraie place.`;
const LY=[['Pistes',v=>{vis.runs=v;paint()}],['Nordique',v=>{vis.nordic=v;paint()},false],['Remontées',v=>G.lifts.visible=v],['Bâtiments',v=>G.builds.visible=v],['Forêt',v=>G.trees.visible=v],['Noms',v=>showLab=v],['Routes',v=>G.roads.visible=v]];
LY.forEach(([n,f,on=true],i)=>{const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=on;c.id='ly'+i;c.onchange=()=>f(c.checked);l.append(c,n);$('layers').append(l)});
const items=[...dh.map(r=>({n:r.name||'Liaison sans nom',c:COL[r.dif]||'#777',s:`${Math.round(r.len)} m, −${Math.round(r.dz)} m`,k:'piste '+(DIF[r.dif]||''),f:()=>startRide(r),o:r.name?0:2})),...O.lifts.filter(l=>l.len).map(l=>({n:l.n||LIFT[l.k],c:'#ffb800',s:`${LIFT[l.k]}, +${Math.round(l.dz)} m`,k:LIFT[l.k],f:()=>{const a=l.l[0],b=l.l.at(-1);goto((a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(350,l.len*1.2),Math.atan2(a[0]-b[0],a[1]-b[1])+.5,.45);fold(innerWidth<700)},o:1}))].sort((a,b)=>a.o-b.o||a.n.localeCompare(b.n,'fr'));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function draw(){const q=norm($('q').value);$('list').replaceChildren(...items.filter(i=>norm(i.n+' '+i.k).includes(q)).map(i=>{const b=document.createElement('button'),d=document.createElement('i'),n=document.createElement('b'),s=document.createElement('small');d.style.background=i.c;n.textContent=i.n;s.textContent=i.s;b.append(d,n,s);b.onclick=i.f;return b}))}
$('q').oninput=draw;draw();$('home').onclick=home;
const fold=v=>{$('body').hidden=v;$('fold').textContent=v?'Ouvrir':'Réduire';$('fold').setAttribute('aria-expanded',!v)};$('fold').onclick=()=>fold(!$('body').hidden);
/* comparer avec une vraie carte */
const topView=()=>{const t=ctl.target,d=Math.min(2500,Math.max(260,cam.position.distanceTo(t)));fly={a:cam.position.clone(),b:t.clone(),t:t.clone(),p:new T.Vector3(t.x,t.y+d,t.z+d*.002),s:performance.now()}};$('top').onclick=topView;
const where=()=>{const[lo,la]=LL(ctl.target.x,ctl.target.z);$('pos').textContent=`Centre de la vue : ${la.toFixed(5).replace('.',',')} N, ${lo.toFixed(5).replace('.',',')} E, ${Math.round(hAt(ctl.target.x,ctl.target.z))} m`;$('osm').href=`https://www.openstreetmap.org/?mlat=${la.toFixed(5)}&mlon=${lo.toFixed(5)}#map=17/${la.toFixed(5)}/${lo.toFixed(5)}`;$('sat').href=`https://www.google.com/maps/@${la.toFixed(6)},${lo.toFixed(6)},600m/data=!3m1!1e3`};setInterval(where,400);
let cal=null;const mc=$('mapc'),say=t=>{$('tip').hidden=!t;$('tipt').textContent=t||''};
const showImg=n=>{$('mapdlg').hidden=false;$('mapt').textContent=n?'Touche un second repère, le plus loin possible du premier':'Touche un repère facile à retrouver : carrefour, angle de bâtiment, rond-point';say('')};
const stopCal=()=>{cal=null;$('mapdlg').hidden=true;say('')};
$('mapf').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let im;try{im=await createImageBitmap(f)}catch{im=await new Promise((r,j)=>{const q=new FileReader();q.onload=()=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=q.result};q.onerror=j;q.readAsDataURL(f)}).catch(()=>null)}
 if(!im){say('Image illisible. Essaie avec une capture d’écran.');setTimeout(()=>say(''),4000);return}
 const k=Math.min(1,(mobile?3072:4096)/Math.max(im.width,im.height));mc.width=Math.round(im.width*k);mc.height=Math.round(im.height*k);mc.getContext('2d').drawImage(im,0,0,mc.width,mc.height);cal={pts:[]};zoomC=1;fitC();showImg(0);if(innerWidth<700)fold(true)};
let zoomC=1;const fitC=()=>{const b=$('maps'),k=Math.min((innerWidth-16)/mc.width,(innerHeight-130)/mc.height)*zoomC;mc.style.width=mc.width*k+'px';mc.style.height=mc.height*k+'px'};
$('zin').onclick=()=>{const b=$('maps'),x=(b.scrollLeft+b.clientWidth/2)/b.scrollWidth,y=(b.scrollTop+b.clientHeight/2)/b.scrollHeight;zoomC=zoomC>=8?1:zoomC*2;fitC();b.scrollLeft=x*b.scrollWidth-b.clientWidth/2;b.scrollTop=y*b.scrollHeight-b.clientHeight/2};$('mapx').onclick=$('tipx').onclick=stopCal;
mc.onclick=e=>{if(!cal)return;const r=mc.getBoundingClientRect();cal.im=[(e.clientX-r.left)/r.width*mc.width,(e.clientY-r.top)/r.height*mc.height];$('mapdlg').hidden=true;say('Touche maintenant le même endroit sur la 3D')};
const pick=(X,Y)=>{const o=cam.position,d=new T.Vector3(X/innerWidth*2-1,1-Y/innerHeight*2,.5).unproject(cam).sub(o).normalize();let t=1,p=0;for(let i=0;i<4000;i++){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(!inside(x,z,2)&&t>12000)return null;const h=inside(x,z,2)?y-surf(x,z):1e3;if(h<=0){let a=p,b=t;for(let k=0;k<24;k++){const m=(a+b)/2;o.y+d.y*m-surf(o.x+d.x*m,o.z+d.z*m)<0?b=m:a=m}return[o.x+d.x*b,o.z+d.z*b]}p=t;t+=Math.max(.4,Math.min(40,h*.35))}return null};
let dn=null;ren.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);ren.domElement.addEventListener('pointerup',e=>{if(!cal||!cal.im||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>7)return;const w=pick(e.clientX,e.clientY);if(!w)return;cal.pts.push([cal.im,w]);cal.im=null;
 if(cal.pts.length<2)return showImg(1);const[[a,A],[b,B]]=cal.pts,ix=b[0]-a[0],iy=b[1]-a[1],wx=B[0]-A[0],wz=B[1]-A[1],n=ix*ix+iy*iy;if(n<400){cal.pts.pop();return showImg(1)}
 const c=(wx*ix+wz*iy)/n,s=(wz*ix-wx*iy)/n;uMap.uM.value.set(c,s,A[0]-(c*a[0]-s*a[1]),A[1]-(s*a[0]+c*a[1]));const t=new T.CanvasTexture(mc);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;uMap.mp.value.dispose();uMap.mp.value=t;uMap.uMo.value.set(mc.width,mc.height,+$('mapo').value);$('mapctl').hidden=false;stopCal();fold(false);
 const g=Math.abs(Math.atan2(s,c)*57.3);$('mapinfo').textContent=g>4?`Carte posée, tournée de ${Math.round(g)}°. Si ta carte a le nord en haut, un des repères est faux : recommence.`:`Carte posée. Échelle : ${Math.hypot(c,s).toFixed(2).replace('.',',')} m par pixel.`});
$('mapo').oninput=e=>uMap.uMo.value.z=+e.target.value;$('mapdel').onclick=()=>{uMap.uMo.value.z=0;$('mapctl').hidden=true};
{let was;const ph=on=>{if(on)was=[vis.runs,showLab];vis.runs=on?false:was[0];showLab=on?false:was[1];paint();$('panel').hidden=on;$('credit').style.opacity=on?.55:'';$('unphoto').hidden=!on};$('photo').onclick=()=>ph(true);$('unphoto').onclick=()=>ph(false)}
const post=makePost(ren,sc,cam,mobile);let PRs=ren.getPixelRatio();
const size=()=>{ren.setPixelRatio(PRs);ren.setSize(innerWidth,innerHeight);post.size(innerWidth,innerHeight,PRs);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
{const p=P(6.9318,44.0935);cam.position.set(0,0,0);goto(p[0]+(innerWidth<innerHeight?750:500),p[1]+900,innerWidth<innerHeight?5600:3300,-.25+Math.PI*0,.38)}cam.position.copy(fly.p);ctl.target.copy(fly.t);fly=null;
$('load').hidden=true;$('panel').hidden=false;fold(innerWidth<700);
let last=performance.now(),T0=0;
function frame(now,dt){T0+=dt;if(ride)rideStep(dt);else{if(fly){let t=Math.min(1,(now-fly.s)/1600);t=t*t*(3-2*t);cam.position.lerpVectors(fly.a,fly.p,t);ctl.target.lerpVectors(fly.b,fly.t,t);if(t>=1)fly=null}
   ctl.target.x=Math.max(-W/2,Math.min(W/2,ctl.target.x));ctl.target.z=Math.max(-H/2,Math.min(H/2,ctl.target.z));ctl.update();if(inside(cam.position.x,cam.position.z)){const m=hAt(cam.position.x,cam.position.z)+4;if(cam.position.y<m)cam.position.y=m}}
  sc.userData.sky.position.copy(cam.position);moveLifts(T0);cam.updateMatrixWorld();refresh(ride||cam.position.distanceTo(ctl.target)>2500?cam.position.x:cam.position.x*.45+ctl.target.x*.55,ride||cam.position.distanceTo(ctl.target)>2500?cam.position.z:cam.position.z*.45+ctl.target.z*.55);if(ride){cam.getWorldDirection(tv);tv.multiplyScalar(110).add(cam.position);lightTo(tv,170,1)}else{const d=cam.position.distanceTo(ctl.target);lightTo(ctl.target,Math.min(1100,Math.max(120,d*.75)),1-Math.min(1,Math.max(0,(d-1700)/900)))}labels();post.render()}
let fa=0,fc=0;const loop=()=>{const n=performance.now();if(document.visibilityState==='visible'&&n-last<400){fa+=n-last;if(++fc===45){const f=fa/45;if(f>36&&PRs>.75){PRs=Math.max(.75,PRs*.82);size()}fa=fc=0}}frame(n,Math.min(.05,(n-last)/1000));last=n;if(!window.__stop)requestAnimationFrame(loop)};loop();
window.__v={P,LL,RF,uMap,topView,wood,look(lo,la,d,yaw,h){const p=P(lo,la),t=hAt(...p),x=p[0]+Math.sin(yaw)*d,z=p[1]+Math.cos(yaw)*d;fly=null;ctl.minDistance=2;ctl.target.set(p[0],t+1.5,p[1]);cam.position.set(x,Math.max(hAt(x,z)+4.1,t+h),z)},hAt,post,uC,goto,startRide,dh,O,frame,ren,cam,ctl,home,get ride(){return ride},jump(){if(fly){cam.position.copy(fly.p);ctl.target.copy(fly.t);fly=null}}};
}
