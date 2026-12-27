import re
p='./v8/app0.js';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:90];s=s.replace(a,b,n)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rep("import{POI,PARK,SPORT,PLACE}","import{POI,SPORT,PLACE}")
rep("import{BB,P,W,H,NX,NY,NF,FAR,D,PA,RN,FO,LL}from'./data.js';","import{BB,P,W,H,NX,NY,NF,FAR,D,PA,RN,LL,TREES,IMG,load,fine,picture}from'./data.js';")
rep("await new Promise(r=>setTimeout(r,60));","await load((a,b)=>$('msg').textContent=`Chargement des données IGN : ${a} sur ${b}`);$('msg').textContent='Construction de la montagne…';await new Promise(r=>setTimeout(r,60));\nconst PARK=D.park;")
# --- mailles fines
cut("{const X=u=>(u+.5)*cs-W/2,Zz=","const surf=(x,z)=>",'''{const X=u=>(u+.5)*cs-W/2,Zz=v=>(v+.5)/NY*H-H/2,cl=new Set(),fz=[],ft=new Set();for(const k of RF.map.keys()){const i0=((k%512)*24)/cs-.5,j0=(Math.floor(k/512)*24)/H*NY-.5;for(let j=Math.max(0,Math.floor(j0));j<=Math.min(NY-2,j0+24/cs+1);j++)for(let i=Math.max(0,Math.floor(i0));i<=Math.min(NX-2,i0+24/cs+1);i++)cl.add(j*NX+i)}
 const road=[...cl].filter(q=>{const i=q%NX,j=q/NX|0;return!inPA(i,j)&&RF.q(X(i+.5),Zz(j+.5)).sd<22}),rs=new Set(road);for(const q of road)ft.add(q);
 // torrents, pistes et ruptures de pente : relief laser à 5 m au lieu de 10 m
 const along=(l,r)=>{for(let k=1;k<l.length;k++){const a=l[k-1],b=l[k],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/6));for(let e=0;e<=n;e++)for(let u=-r;u<=r;u+=8)for(let v=-r;v<=r;v+=8){const i=Math.floor((a[0]+(b[0]-a[0])*e/n+u+W/2)/cs-.5),j=Math.floor((a[1]+(b[1]-a[1])*e/n+v+H/2)/H*NY-.5);if(i>=0&&j>=0&&i<NX-1&&j<NY-1&&!inPA(i,j))ft.add(j*NX+i)}}};
 for(const e of D.eau)if(e[0])along(e[2].map(c=>P(...c)),4);
 if(!mobile)for(const e of D.osm.d)if(e.tags?.['piste:type']==='downhill')along(e.geometry.map(c=>P(c.lon,c.lat)),8);
 {const lim=mobile?3.2:1.6;for(let j=1;j<NY-2;j++)for(let i=1;i<NX-2;i++){const q=j*NX+i;if(ft.has(q)||inPA(i,j))continue;let e=0;for(const[u,v]of[[.5,.5],[.25,.25],[.75,.25],[.25,.75],[.75,.75]])e=Math.max(e,Math.abs(fine(X(i+u),Zz(j+v))-((Z[q]*(1-u)+Z[q+1]*u)*(1-v)+(Z[q+NX]*(1-u)+Z[q+NX+1]*u)*v)));if(e>lim)ft.add(q)}}
 const cells=[...ft];
 for(const q of cells){const i=q%NX,j=q/NX|0,rd=rs.has(q),E=[ft.has(q-NX),ft.has(q+NX),ft.has(q-1),ft.has(q+1)];for(let b=0;b<4;b++)for(let c=0;c<4;c++){const x=X(i+c/3),z=Zz(j+b/3),s=c/3,t=b/3,edge=b===0?E[0]:b===3?E[1]:c===0?E[2]:c===3?E[3]:true,cor=(b===0||b===3)&&(c===0||c===3),h=edge&&!cor?fine(x,z):(Z[q]*(1-s)+Z[q+1]*s)*(1-t)+(Z[q+NX]*(1-s)+Z[q+NX+1]*s)*t;fz.push(RF.near(x,z)?RF.grade(x,z,h):h)}}
 const pz=PA.map(p=>{const o=new Float32Array(p.z.length);for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++)o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i]);return o});
 const nz=new Map();for(const q of cl)for(const o of[0,1,NX,NX+1])if(!nz.has(q+o))nz.set(q+o,RF.grade(X((q+o)%NX),Zz((q+o)/NX|0),Z[q+o]));
 for(const[k,v]of nz)Z[k]=v;PA.forEach((p,i)=>p.z=pz[i]);FZ=Float32Array.from(fz);cells.forEach((q,i)=>FI[q]=i+1);O_.fin=cells.length}
''')
rep("const FI=new Int32Array","const O_={};const FI=new Int32Array")
rep("const O={runs:[]","const O={...O_,runs:[]")
rep("if(D.bat)O.builds=D.bat.d.map(b=>({...b,","if(D.bat)O.builds=D.bat.map(b=>({...b,")
# --- masques
cut("const base=mk(NX,NY);","mg.scale(MX/TW,MY/TH);","const MX=1920,MY=Math.round(1920*H/W),mask=mk(MX,MY),mg=mask.getContext('2d',{willReadFrequently:true});mg.fillStyle='#fff';mg.fillRect(0,0,MX,MY);\n")
rep("mg.fillStyle='#fff';for(const f of O.forest){poly(mg,f);mg.fill('evenodd')}\n","")
rep("for(const w of O.water){poly(mg,w);mg.fill('evenodd')}\nfor(const r of O.runs)if(PW[r.type])stroke(mg,r.l,PW[r.type]+6,'#000');\nfor(const r of O.roads)stroke(mg,r.l,r.w+8,'#000');\nfor(const l of O.lifts)stroke(mg,l.l,l.k==='chair_lift'?16:9,'#000');",
"for(const w of O.water){poly(mg,w);mg.fill('evenodd')}\nfor(const r of O.runs)if(r.type==='downhill')stroke(mg,r.l,13,'#000');\nfor(const r of O.roads)stroke(mg,r.l,r.w+1.5,'#000');\nfor(const l of O.lifts)stroke(mg,l.l,l.k==='chair_lift'?7:5,'#000');")
cut("for(const q of[...PARK,...SPORT]){const p=q.map","for(const b of O.builds){poly(mg","for(const q of[...PARK,...SPORT]){const p=q.map(c=>P(...c));poly(mg,[p]);mg.fill()}\n")
rep("for(const b of O.builds){poly(mg,[b.r]);mg.fill();stroke(mg,b.r,24,'#000')}","for(const b of O.builds){poly(mg,[b.r]);mg.fill();stroke(mg,b.r,2,'#000')}")
rep("g.drawImage(base,0,0,TW,TH);","g.fillStyle='#f0f4fa';g.fillRect(0,0,TW,TH);")
rep("for(const s of O.streams)stroke(g,s,2.5,'#9db9cc');\n","")
rep("g.fillStyle='#a9cbe0';for(const w of O.water){poly(g,w);g.fill('evenodd')}","")
i=s.index("const shC=mk(OW") if "const shC=mk(OW" in s else s.index("shC=mk(OW")
rep("const shC=mk(OW,Math.round(OW*H/W)),shT=new T.CanvasTexture(shC);{const g=shC.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,shC.width,shC.height)}shT.anisotropy=8;",
"""
// couches IGN : une image 4096 px (2,3 m par pixel), réduite sur téléphone
const layer=(im,w,color)=>{let i=im;if(im.width>w){i=mk(w,Math.round(w*im.height/im.width));const g=i.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,i.width,i.height)}const t=new T.Texture(i);if(color)t.colorSpace=T.SRGBColorSpace;else t.format=T.RedFormat;t.anisotropy=8;t.needsUpdate=true;t.onUpdate=()=>{if(i!==im)i.width=i.height=0;if(im.src)URL.revokeObjectURL(im.src);t.onUpdate=null};return t};
const GW=mobile?3072:4096,blank=()=>{const t=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t};
const LYR={nx:{value:layer(IMG.nx,GW)},nz:{value:layer(IMG.nz,GW)},cov:{value:layer(IMG.cov,GW)},ph:{value:layer(IMG.ph,mobile?2048:4096,true)},uPh:{value:0},v0:{value:blank()},v1:{value:blank()},v2:{value:blank()},uV:{value:[0,1,2].map(()=>new T.Vector4(1e6,1e6,1,1))}},shT=layer(IMG.sh,GW);""")
rep("tex:texture,over:overT,data:dataT,shade:shT,tx,U:{uC,...uMap}","tex:texture,over:overT,data:dataT,shade:shT,tx,U:{uC,...uMap,...LYR}")
# --- lointain
cut("if(D.far){const F=D.far.d","const G={};","""if(D.far){const F=D.far.d,c=2*FAR/NF,pos=[],idx=[],g=new T.BufferGeometry(),X=i=>(i+.5)*c-FAR;
 for(let j=0;j<NF;j++)for(let i=0;i<NF;i++){const x=X(i),z=X(j),h=F[j*NF+i];pos.push(x,inside(x,z,0)?Math.min(h,hAt(x,z))-14:h,z)}
 const e=mobile?2:1;for(let j=0;j<NF-e;j+=e)for(let i=0;i<NF-e;i+=e){if([0,1].every(a=>[0,1].every(b=>inside(X(i+a*e),X(j+b*e),c*1.2))))continue;const a=j*NF+i,q=e*NF;idx.push(a,a+q,a+e,a+e,a+q,a+q+e)}
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const t=layer(IMG.farT,2048,true);sc.add(new T.Mesh(g,farMat(tx,t,FAR)))}
""")
# --- arbres
cut(" const cell=W/MX,dens=","O.nT=nT;const c=new T.Color()",""" const B=12,bk=Array.from({length:B*B*4},()=>[]),grid=new Map(),GS=40,key=(x,z)=>Math.floor((x+W/2)/GS)+1000*Math.floor((z+H/2)/GS);let nT=0;
 // chaque arbre vient de la carte des hauteurs LiDAR : cime, hauteur, feuillage d'hiver ; hors domaine, regroupés par carrés de 24 m
 const tw=TREES.w,th=TREES.h/2,td=TREES.d,at=(i,j)=>{const v=td[j*tw+i];if(!v)return null;const s=td[(j+th)*tw+i],x=(i*4+(s>>2)+rnd())/9600*W-W/2,z=(j*4+(s&3)+rnd())/8018*H-H/2;return inside(x,z,8)&&wood(x,z)?[x,z,(v&63)+rnd()-.5,v>>6]:null};
 const put=(x,z,h,la,k,wd)=>{const c=Math.min(B-1,Math.floor((z+H/2)/H*B))*B+Math.min(B-1,Math.floor((x+W/2)/W*B)),t=[x,hAt(x,z)-.25,z,h,rnd()*6.283,wd,la];bk[c*4+k*2+la].push(t);return t};
 for(let J=0;J<th;J+=6)for(let I=0;I<tw;I+=6){const cx=(I*4+12)/9600*W-W/2,cz=(J*4+12)/8018*H-H/2,Zn=inside(cx,cz)&&zone(cx,cz),l=[];
  for(let j=J;j<Math.min(th,J+6);j++)for(let i=I;i<Math.min(tw,I+6);i++){const t=at(i,j);if(t)l.push(t)}if(!l.length)continue;
  if(Zn){let m=l;if(mobile&&l.length>5){m=l.sort((a,b)=>b[2]-a[2]).slice(0,5+Math.floor((l.length-5)*.16))}for(const[x,z,h,la]of m){const y=put(x,z,h,la,0,Math.min(1.6,Math.max(.8,(.86+rnd()*.3)*(h<9?1.25:1))*(m.length<l.length?1.28:1))),q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);g[la].push(y);nT++}}
  else if(l.length<(mobile?4:5))for(const[x,z,h,la]of l){put(x,z,h,la,0,1);nT++}
  else{const n=l.length,a=k=>l.reduce((s,t)=>s+t[k],0)/n,x=a(0),z=a(1);if(inside(x,z,8)){if(n>10&&!mobile){const s=l.sort((p,q)=>p[0]+p[1]-q[0]-q[1]),h=n>>1;for(const g of[s.slice(0,h),s.slice(h)]){const b=k=>g.reduce((u,t)=>u+t[k],0)/g.length;put(b(0),b(1),b(2)*1.12,b(3)>.5?1:0,1,.72)}}else put(x,z,a(2)*1.12,a(3)>.5?1:0,1,Math.min(1.1,.62+n*.022))}nT+=n}}
 """)
# --- bâtiments
rep("hs=r.map(p=>hAt(...p)),lo=Math.min(...hs),hi=Math.max(...hs),bh=b.g&&b.s?Math.max(2,b.g-b.s):b.f&&b.s?Math.max(2,(b.f-b.s)*.86):b.h||(A<40?3:6.5),top=Math.max(b.g||(b.s||lo)+bh,hi+1.6),y0=Math.min(lo,b.s||lo)-2",
"hs=r.map(p=>hAt(...p)),lo=Math.min(...hs),hi=Math.max(...hs),lz=b.k!==2,y0=Math.min(lo,b.s||lo)-2")
rep("const wOf=p=>-p[0]*uz+p[1]*ux,wm=(c0+c1)/2,","""if(lz&&b.k){ux=Math.cos(b.t);uz=Math.sin(b.t);a0=c0=1e9;a1=c1=-1e9;for(const m of r){const a=m[0]*ux+m[1]*uz,c=-m[0]*uz+m[1]*ux;a0=Math.min(a0,a);a1=Math.max(a1,a);c0=Math.min(c0,c);c1=Math.max(c1,c)}}
  const mono=b.k===3,wOf=p=>-p[0]*uz+p[1]*ux,w0=(c0+c1)/2,wm=mono?c0-50:w0+(b.k===1?b.o:0)*(c1-c0)/2,yL=p=>b.k===1?b.z-b.p*Math.abs(wOf(p)-wm):b.k===3?b.z+b.p*(wOf(p)-w0):b.z,top=lz?Math.max(Math.min(...r.map(yL)),lo+1.8):Math.max(b.g,hi+1.6),bh=Math.max(2,top-(b.s||lo)),""")
rep("real=b.f?Math.max(0,b.f-top):-1,flat=real>=0?(real<.9&&half>4.5)||half>19:half>15||(bh>19&&half>8),rise=flat?0:real>=0?Math.min(Math.max(real,half*.12),8.5):Math.min(half*(old?.42:.5),6.5),yR=p=>top+rise*(1-Math.abs(wOf(p)-wm)/half);",
"flat=lz?b.k===0:b.f-top<.9,rise=lz?Math.max(0,(b.k===1?b.z:Math.max(...r.map(yL)))-top):Math.max(.6,b.f-top),yR=lz?(p=>Math.max(yL(p),lo+1.5)):p=>top+rise*(1-Math.abs(wOf(p)-wm)/half),roofC=C('#'+b.c,7);")
rep("const holy=[[","const holy=b.n==='Eg'||b.n==='Ch'||[[")
rep("if(flat||a*c>=0","if(flat||mono||a*c>=0")
rep("for(const pl of flat?[big2]:","for(const pl of flat||mono?[big2]:")
rep("tri(V(pl[a],yR(pl[a])+th),V(pl[q],yR(pl[q])+th),V(pl[c],yR(pl[c])+th),snow)","tri(V(pl[a],yR(pl[a])+th),V(pl[q],yR(pl[q])+th),V(pl[c],yR(pl[c])+th),roofC)")
rep("quad(V(a,ya+.16),V(c,yc+.16),V(c,yc+th),V(a,ya+th),snow)","quad(V(a,ya+.16),V(c,yc+.16),V(c,yc+th),V(a,ya+th),roofC)")
# maisons isolées : moins de détails sur téléphone
rep("if(L<2.6||bh<2.6)return;","if(L<2.6||bh<2.6||far)return;")
rep("  let best=null;r.forEach","  const far=!O.places.some(q=>Math.hypot(q.p[0]-r[0][0],q.p[1]-r[0][1])<(mobile?1300:2600));let best=null;r.forEach")
rep("wallMat(tx)","wallMat(tx,LYR)")
rep("return{c,u,w,y}};","return{c,u,w,y}};") if "return{c,u,w,y}};" in s else None
# parkings
rep(" for(const q of PARK){const r=pr(q);"," for(const q of[...PARK,...D.park2]){const r=pr(q);")
rep("for(let b=-90;b<90;b+=8.2)for(let a=-150;a<150;a+=2.75)","if(PARKSKIP(r))continue;for(let b=-90;b<90;b+=8.2)for(let a=-150;a<150;a+=2.75)")
rep("&&rnd()<.62)cars.push","&&rnd()<.55&&!O.builds.some(q=>Math.abs(q.r[0][0]-p[0])<60&&Math.abs(q.r[0][1]-p[1])<60&&inP(p,q.r)))cars.push")
rep("const PARK=D.park;","const PARK=D.park,PARKSKIP=()=>false;")
# --- eau
rep("/* jalons de piste","""/* torrents (IGN) : eau libre entre les rives enneigées ; retenues et lacs gelés */
{const pos=[],nor=[],uv=[],idx=[],wt=waterMat(tx,LYR);let km=0;for(const[perm,ord,g]of D.eau){if(!perm)continue;const l=g.map(c=>P(...c)),pt=[];for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/3.3));for(let k=i>1?1:0;k<=n;k++)pt.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  let run=-1,yy=1e9,d=0;const w0=.45+.32*ord;const seq=pt.length>1&&hAt(...pt[0])<hAt(...pt.at(-1))?pt.reverse():pt;seq.forEach((p,i)=>{const a=seq[Math.max(0,i-1)],b=seq[Math.min(seq.length-1,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,r=inside(...p,20)?RF.q(...p).sd:-1;if(r<1.2||!wood(...p)){run=-1;yy=1e9;return}
   const w=w0*(.7+.6*Math.abs(Math.sin(i*.37+ord)*Math.cos(i*.11))),h=[-1,-.5,0,.5,1].map(k=>hAt(p[0]+nx*w*k,p[1]+nz*w*k)),y=Math.max(...h)+.05;yy=y;d+=3.3;const k=pos.length/3;for(const e of[-1,1]){pos.push(p[0]+nx*w*e,y,p[1]+nz*w*e);nor.push(0,1,0);uv.push(e,d)}if(run>=0){idx.push(k-2,k-1,k,k,k-1,k+1);km+=.0033}run=k})}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=new T.Mesh(g,wt);m.receiveShadow=true;G.water.add(m);O.kmEau=km;
 const ip=[],ix=[];for(const[k,q]of D.surf){if(k==='Eco')continue;const r=q.map(c=>P(...c)).slice(0,-1);if(!r.every(p=>inside(...p,20)))continue;const ys=r.map(p=>hAt(...p)).sort((a,b)=>a-b),c=r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]),y=Math.max(ys[ys.length*.2|0],hAt(...c)+.15),b=ip.length/3;for(const p of r)ip.push(p[0],y,p[1]);for(const t of T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[]))ix.push(b+t[0],b+t[1],b+t[2])}
 const gi=new T.BufferGeometry();gi.setAttribute('position',new T.Float32BufferAttribute(ip,3));gi.setAttribute('normal',new T.Float32BufferAttribute(ip.map((_,i)=>i%3===1?1:0),3));gi.setAttribute('uv',new T.Float32BufferAttribute(new Array(ip.length/3*2).fill(0),2));gi.setIndex(ix);const mi=new T.Mesh(gi,iceMat(tx));mi.receiveShadow=true;G.water.add(mi)}

/* jalons de piste""")
rep("for(const k of['trees','builds','lifts','deco','roads'])","for(const k of['trees','builds','lifts','deco','roads','water'])")
rep("import{sun,HAZE,loadTex,skyDome,groundMat,farMat,wallMat,makeTrees,makePost}","import{sun,HAZE,loadTex,skyDome,groundMat,farMat,wallMat,waterMat,iceMat,makeTrees,makePost}")
rep("makeTrees(ren,tx,{uC})","makeTrees(ren,tx,{uC},LYR)")
rep("cm.castShadow=cm.receiveShadow=true;G.deco.add(cm,sm);","cm.castShadow=cm.receiveShadow=true;cm.frustumCulled=sm.frustumCulled=false;G.deco.add(cm,sm);G.cars=[cm,sm];")
rep("const loft=(S,N,c)=>{","const loft=(S,N,c)=>{if(mobile)N=N>>1;")
rep("labels();post.render()","{const y=cam.position.y-(inside(cam.position.x,cam.position.z)?hAt(cam.position.x,cam.position.z):1500);G.deco.visible=y<1100;for(const m of G.cars||[])m.visible=y<700}labels();post.render()")
rep("makeTrees(ren,tx,{uC}","makeTrees(ren,tx,{uC}")
rep('cap=mobile?700:3600','cap=mobile?500:3600')
# --- photo aérienne
rep("['Routes',v=>G.roads.visible=v]]","['Routes',v=>{roadsOn=v;G.roads.visible=v&&!LYR.uPh.value}],['Photo aérienne',v=>photoOn(v),false]]")
rep("const LY=[['Pistes'","""let roadsOn=true,vLoaded=false;const photoOn=async v=>{LYR.uPh.value=v?1:0;G.roads.visible=roadsOn&&!v;G.water.visible=!v;if(!v||vLoaded)return;vLoaded=true;
 for(const[i,p]of PA.entries())try{const im=await picture(`photo${i}.webp`),t=layer(im,mobile?2048:4096,true);LYR['v'+i].value=t;LYR.uV.value[i].set(p.x0,p.z0,p.x1-p.x0,p.z1-p.z0)}catch{vLoaded=false}};
const LY=[['Pistes'""")
rep("window.__v={P,","window.__v={photoOn,G,sc,O_,P,")
rep("matchMedia('(pointer:coarse)').matches||innerWidth<700","matchMedia('(pointer:coarse)').matches||innerWidth<700")
open('./v8/app.js','w').write(s)
# ---- roads.js : test rapide de proximité
q='./v8/roads.js';r=open('../in/valberg-3d/app/roads.js').read()
r=r.replace("return{q,grade,CH,map,lots,inP}}","const near=(x,z)=>{const k=Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS);return map.has(k)||lm.has(k)};\n return{q,grade,CH,map,lots,inP,near}}");assert 'near=(' in r;open(q,'w').write(r)
# ---- gfx.js
g=open('../in/valberg-3d/app/gfx.js').read()
def rg(a,b):
    global g
    assert g.count(a)==1,(g.count(a),a[:80]);g=g.replace(a,b)
rg("uniform vec4 uM;uniform vec3 uMo;float gRock,gGl;","uniform vec4 uM;uniform vec3 uMo;uniform sampler2D nx,nz,cov,ph,v0,v1,v2;uniform float uPh;uniform vec4 uV[3];float gRock,gGl;vec3 gN,gPh;")
rg(""" float st=1.-normalize(vN2).y;gRock=smoothstep(.30,.42,st+(n1.r-.5)*.16+(n2.g-.5)*.12+(rk-.5)*.10)*(1.-da.r);
 vec3 rc=mix(vec3(.15,.145,.14),vec3(.44,.42,.39),smoothstep(.25,.85,rk))*mix(vec3(1.),vec3(1.12,1.,.86),n1.g);
""",""" // relief laser fin, couverture neigeuse et couleurs réelles du sol (photo aérienne)
 {vec2 e=vec2(texture2D(nx,vMapUv).r,texture2D(nz,vMapUv).r)*2.-1.;e*=abs(e);gN=normalize(mix(vec3(e.x,sqrt(max(.02,1.-dot(e,e))),e.y),normalize(vN2),.25*(1.-smoothstep(40.,260.,dd))));}
 gPh=texture2D(ph,vMapUv).rgb;
 float st=1.-gN.y,flt=1.-smoothstep(.06,.20,st);float cv=texture2D(cov,vMapUv).r,fn=texture2D(no,vP.xz/4.3).g;
 float ed=cv+(n2.g*.5+fn*.5-.5)*mix(.55,.75,flt)+(rk-.5)*.35*(1.-flt);gRock=(1.-smoothstep(.34,.60,ed));
 vec3 rc=mix(gPh*vec3(1.05,1.,.95),mix(vec3(dot(gPh,vec3(.3,.5,.2))),gPh,.45)*vec3(.34,.345,.36),flt)*(.62+.85*mix(rk,fn,flt));
""")
rg("diffuseColor.rgb=mix(diffuseColor.rgb,rc*vColor,gRock);","diffuseColor.rgb=mix(diffuseColor.rgb,rc*vColor,gRock);gRock*=1.-flt;")
rg("float tS=texture2D(sh,vMapUv).r;float inR=smoothstep(uC.z*.72,uC.z,distance(vP.xz,uC.xy));diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.27,.34,.46),vec3(1.),tS),inR);","")
rg(""" {vec3 wn=normalize(vN2);float gr=da.r;""",""" {vec3 wn=gN;float gr=da.r;""")
rg(""" // neige : lumière diffuse sous la surface et reflet rasant
""",""" // ombres des arbres et des maisons calculées sur le relief laser, relayées de près par les ombres en direct
 #if NUM_DIR_LIGHTS > 0
 {float tS=smoothstep(.12,.92,texture2D(sh,vMapUv).r),inR=smoothstep(uC.z*.72,uC.z,distance(vP.xz,uC.xy));float un=max(dot(normal,directionalLights[0].direction),0.)*directionalLights[0].color.g*RECIPROCAL_PI*diffuseColor.g;
  float r=clamp(reflectedLight.directDiffuse.g/max(un,1e-4),0.,1.),f=min(r,mix(1.,tS,inR));vec3 d0=reflectedLight.directDiffuse,d1=d0*(f/max(r,1e-3));outgoingLight+=d1-d0;reflectedLight.directDiffuse=d1;outgoingLight*=mix(1.,.80+.20*tS,inR);}
 #endif
 // neige : lumière diffuse sous la surface et reflet rasant
""")
rg("""outgoingLight+=vec3(1.,.93,.82)*(sp+gGl*3.2)*L;}
""","""outgoingLight+=vec3(1.,.93,.82)*(sp+gGl*3.2)*L*(1.-uPh);}
 if(uPh>.5){vec3 c=gPh;for(int i=0;i<3;i++){vec2 q=(vP.xz-uV[i].xy)/uV[i].zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){q.y=1.-q.y;c=i==0?texture2D(v0,q).rgb:i==1?texture2D(v1,q).rgb:texture2D(v2,q).rgb;}}
  vec4 o2=texture2D(ov,vMapUv);c=mix(c,o2.rgb/max(o2.a,.01)*1.6,o2.a*.6*smoothstep(220.,1100.,length(vViewPosition)));if(uMo.z>0.)c=mix(c,diffuseColor.rgb*1.8,mapA);outgoingLight=c*.44;}
""")
i=g.index("export function farMat(tx)");j=g.index("// ---------- façades")
g=g[:i]+'''export function farMat(tx,map,FAR){const m=new T.MeshLambertMaterial({color:'#ffffff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{sn:{value:tx.snow},no:{value:tx.noise},rg:{value:tx.ridge},fm:{value:map}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;varying vec3 vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvP=position;vN2=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;varying vec3 vN2;uniform sampler2D sn,no,rg,fm;uniform mat3 normalMatrix;').replace('#include <map_fragment>',`
 vec3 g1=texture2D(rg,vP.xz/1700.+.31).rgb,n1=texture2D(no,vP.xz/310.).rgb,n2=texture2D(no,vP.xz/95.).rgb;vec2 gt=(g1.gb-.5)*.55;
 vec3 c=texture2D(fm,vec2(vP.x/${(2*FAR).toFixed(1)}+.5,.5-vP.z/${(2*FAR).toFixed(1)})).rgb;float k=1.-smoothstep(.16,.72,c.g);vec3 n3=texture2D(no,vP.xz/37.).rgb;float tr=smoothstep(-.10,.10,k-.5+(n2.r*.4+n3.g*.4+n1.b*.2-.5)*1.5)*smoothstep(.03,.2,k);diffuseColor.rgb=mix(mix(c,vec3(.80,.85,.93),k*.55),mix(min(c,vec3(.075,.088,.078))*(.5+1.1*n3.r),vec3(.42,.47,.54),smoothstep(.50,.66,texture2D(no,vP.zx/13.).r*.55+n3.b*.45)*.55),tr);`)
  .replace('#include <normal_fragment_maps>',`{vec3 wn=normalize(vN2);vec2 t=gt+(texture2D(sn,vP.zx/420.).gr-.5)*.35;wn=normalize(wn+vec3(-t.x,0.,-t.y)*.6);normal=normalize(normalMatrix*wn);}`)};return m}
// ---------- torrents et glace ----------
const wv=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;varying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvP=position;vQ=uv;')};
export function waterMat(tx,L){const m=new T.MeshLambertMaterial({color:'#fff',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sn:{value:tx.snow},sunD:{value:sun}});wv(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;varying vec2 vQ;uniform sampler2D no,sn;uniform vec3 sunD;uniform mat3 normalMatrix;float gI;'+SKY).replace('#include <map_fragment>',`
 vec3 a=texture2D(no,vP.xz/3.1).rgb,b=texture2D(no,vP.xz/.8).rgb,c=texture2D(no,vP.xz/29.).rgb;float e=abs(vQ.x)+(a.r-.5)*.9+(b.g-.5)*.35;if(e>.98)discard;
 gI=smoothstep(.55,.85,e+(c.r-.5)*1.3);float fo=smoothstep(.60,.80,texture2D(no,vec2(vQ.x*.4,vQ.y*.12)).g*.6+b.r*.4);diffuseColor.rgb=mix(mix(vec3(.035,.055,.055),vec3(.13,.13,.105),a.g),vec3(.60,.66,.68),fo*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.82,.88),gI);`)
  .replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vP);vec2 t=texture2D(sn,vec2(vP.x,vP.z)/1.7).rg-.5;vec3 n=normalize(vec3(-t.x*.5,1.,-t.y*.5));float f=.04+.8*pow(1.-max(dot(V,n),0.),4.);outgoingLight=mix(outgoingLight,skyCol(reflect(-V,n),sunD)*.8,f*(1.-gI*.7));}
 #include <opaque_fragment>`)};return m}
export function iceMat(tx){const m=new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},sunD:{value:sun}});wv(s);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;varying vec2 vQ;uniform sampler2D no;uniform vec3 sunD;float gI;'+SKY).replace('#include <map_fragment>',`
 vec3 a=texture2D(no,vP.xz/9.).rgb,b=texture2D(no,vP.xz/61.).rgb,c=texture2D(no,vP.xz/vec2(2.4,17.)).rgb;gI=smoothstep(.42,.60,a.r*.35+b.g*.45+c.r*.2);diffuseColor.rgb=mix(vec3(.36,.52,.60)*(.8+.4*a.g),vec3(.90,.93,.97),gI);`)
  .replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vP);float f=.05+.7*pow(1.-max(V.y,0.),4.);outgoingLight=mix(outgoingLight,skyCol(reflect(-V,vec3(0.,1.,0.)),sunD)*.8,f*(1.-gI));}
 #include <opaque_fragment>`)};return m}
'''+g[j:]
rg("export function wallMat(tx){","export function wallMat(tx,LY){")
rg("no:{value:tx.noise},sunD:{value:sun}});\n  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute float lay;","no:{value:tx.noise},sunD:{value:sun},uPh:LY.uPh});\n  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute float lay;")
rg("uniform sampler2DArray wt;uniform sampler2D sn,no;uniform vec3 sunD;uniform mat3 normalMatrix;${SKY}","uniform sampler2DArray wt;uniform sampler2D sn,no;uniform vec3 sunD;uniform float uPh;uniform mat3 normalMatrix;${SKY}")
rg(" if(L==6){"," if(L==7){ // toit : couleur relevée sur la photo aérienne, sous la neige\n  float a=texture2D(no,vP.xz/7.3).r,b=texture2D(no,vP.xz/1.9).g,h=texture2D(no,vP.xz/83.).b;float s=smoothstep(.17,.25,a*.22+b*.08+h*.2+.5*fract(sin(dot(vColor,vec3(91.7,47.3,63.1)))*4375.5)-max(0.,.90-fn.y)*.12)*(1.-uPh);vec3 rf=mix(vec3(dot(vColor,vec3(.3,.6,.1))),vColor,.85)*vec3(1.06,1.,.86)*(.60+.3*b)*mix(.50,1.35,uPh);rf*=1.-.12*step(.86,fract(vP.y*2.6))*step(fn.y,.985);diffuseColor.rgb=mix(rf,vec3(.86,.90,.96),s)/max(vColor,vec3(.02));if(s>.4)L=6;}\n if(L==6){")
rg("export function makeTrees(ren,tx,U){","export function makeTrees(ren,tx,U,LY){")
rg("const geo=[build(0),build(1)],nearM=foliage(tx.atlas);nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};","const geo=[build(0),build(1)],nearM=foliage(tx.atlas);nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};")
rg("mix(vec3(lg),diffuseColor.rgb,.45)*vec3(1.12,1.02,.90)*1.15","mix(vec3(lg),diffuseColor.rgb,.36)*vec3(1.07,1.01,.93)*1.12")
g=g.replace("varying float vSd;uniform sampler2D no;'","varying float vSd;uniform sampler2D no;uniform float uPh;'").replace("clamp(sA,0.,.93)","clamp(sA,0.,.93)*(1.-uPh)");assert g.count('uniform float uPh;')>=3
g=g.replace("nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};","nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.uniforms.uPh=LY.uPh;").replace("bm.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};","bm.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.uniforms.uPh={value:0};")
rg('t+=pd*(k*.75+k2*.6*','t+=pd*(k*.32+k2*.26*')
rg('if(k<2)one(k,0,0,1,0,3);','if(k<2)one(k,0,0,1,0,matchMedia("(pointer:coarse)").matches?2:3);')
open('./v8/gfx.js','w').write(g)
t=open('../in/valberg-3d/app/roadmesh.js').read();a="mix(vec3(.050,.053,.058),vec3(.112,.113,.115)";assert a in t
t=t.replace(a,"mix(vec3(.085,.088,.094),vec3(.17,.171,.173)").replace("vec3(.185,.187,.19),smoothstep(.50,.72,n0.b*.6+n2.r*.4)*.55","vec3(.27,.272,.275),smoothstep(.46,.70,n0.b*.6+n2.r*.4)*.6");open('./v8/roadmesh.js','w').write(t)
