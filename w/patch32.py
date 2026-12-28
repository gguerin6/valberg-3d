# bords de route, marquages et panneaux relevés sur photos : remplacent les glissières calculées et les lignes uniformes
exec(open('./patch31.py',encoding='utf8').read().split("ouvre('./v8/roads.js')")[0])
ouvre('./v8/roadmesh.js')
R("import{rues}from'./rues.js';","import{rues}from'./rues.js';import{batiBords,ligne}from'./bords.js';import{signaux}from'./signal.js';")
R("val[o+7]=r.k;","val[o+7]=ligne(r.ch,r.s,r.hr,r.k);")
R("peinC(vR.y,vS.x,mix(hr,min(hr,2.66),step(.5,vS.w)),vS.z,dd,hh,n3,no)*(1.-smoothstep(0.,.02,vR.w))*step(vS.w,.98+step(2.42,hr))","peinC(vR.y,vS.x,hr,vS.z,vR.x,dd,hh,n3,no)*(1.-smoothstep(0.,.02,vR.w))")
# enrobé un peu plus clair et plus chaud, comme sur les photos
R("float rLoc=1.-smoothstep(30.,58.,","as*=vec3(1.24,1.20,1.13);\n float rLoc=1.-smoothstep(30.,58.,")
R("as*vec3(1.30,1.17,.98)","as*vec3(1.05,.975,.87)")
a=s.index(" const rail={pos:");b=s.index("  walk(c,24,(x,z,ux,uz,h)=>{if(inV")
s=s[:a]+""" const poles=[],spans=[],sticks=[],lamps=[],segs=batiBords({RF,O,G,q,hAt,bd,inside,inV,shade,litAt,walk,RUE,cross});signaux({O,G,q,hAt,bd,RUE,inV,paintG,merge:mergeGeometries});\n // une voiture garée ne touche ni glissière, ni muret, ni mur
 {const g=new Map(),K=(x,z)=>Math.floor(x/8)*9999+Math.floor(z/8);for(const r of segs){const k=K((r[0]+r[2])/2,(r[1]+r[3])/2);let l=g.get(k);if(!l)g.set(k,l=[]);l.push(r)}O.gene=(x,z,a)=>{const sn=Math.sin(a),cs=Math.cos(a);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const r of g.get(K(x+u*8,z+v*8))||[])for(const t of[0,.5,1]){const X=r[0]+(r[2]-r[0])*t-x,Z=r[1]+(r[3]-r[1])*t-z;if(Math.abs(X*sn+Z*cs)<2.7&&Math.abs(X*cs-Z*sn)<1.12)return true}return false};for(let i=parkSpots.length;i--;){const[c,a]=parkSpots[i];if(O.gene(c[0],c[1],a))parkSpots.splice(i,1)}}
 for(const c of RF.CH){if(c.w<4.6)continue;\n"""+s[b:]
a=s.index(" if(rail.idx.length){");b=s.index(" const inst=(g,l,mat,hv)");s=s[:a]+s[b:]
R(" inst(paintG(new T.BoxGeometry(.09,1.5,.09).translate(0,.1,0),'#8d959b'),posts,vm);\n","")
R("rail:rail.idx.length/24*2.5|0,","")
ferme()
ouvre('./v8/roadmesh.js')
R(" // lignes de stop relevées"," {const L=[];for(let i=0;i<=40;i++)L.push([ILOT[0]+Math.sin(i*Math.PI/20)*5.1,ILOT[1]+Math.cos(i*Math.PI/20)*5.1]);strip(L,.2)}\n // lignes de stop relevées")
R("import{batiBords,ligne}from","import{batiBords,ligne,ILOT}from")
ferme()
# terrain retenu derrière les murs de soutènement ; place goudronnée autour du rond-point de Beuil
ouvre('./v8/app.js')
R("import{bourg}from'./rues.js';","import{bourg}from'./rues.js';import{bord,ILOT}from'./bords.js';")
R(" let mal=[];for(const c of RF.CH)for(let i=1;i<c.p.length;i++){"," const mur=(r,m=1.05)=>r.sd>.1&&r.sd<m&&r.ch>=0&&bord(r.ch,r.s,r.c>0?1:-1)==='w';let mal=[];for(const[ci,c]of RF.CH.entries())for(let i=1;i<c.p.length;i++){")
R("for(let t=0;t<L;t+=1){for(const o of[-1,-.55,0,.55,1])mal.push(","for(let t=0;t<L;t+=1){for(const g of[-1,1])if(bord(ci,a[4]+t,g)==='w')for(const k of[.15,.5,.8])mal.push([a[0]+ux*t-uz*g*(w+k-.25),a[1]+uz*t+ux*g*(w+k-.25)]);for(const o of[-1,-.55,0,.55,1])mal.push(")
R("if(r.sd>(r.w>2.5&&bourg(x,z)>.5?2.05:.15))continue;","const mu=mur(r);if(!mu&&r.sd>(r.w>2.5&&bourg(x,z)>.5?2.05:.15))continue;")
R("hRaw(x,z)-r.y+(r.sd>.15?-.05:.07)","hRaw(x,z)-r.y+(r.sd>.15&&!mu?-.05:.07)")
R("PLACE:PLACE.map(([x,y,r])=>[P(x,y),r]),hRaw","PLACE:PLACE.map(([x,y,r])=>[P(x,y),r]).concat([[[2899,-1546],13],[[2903,-1574],8.5]]),hRaw")
R("  cars.forEach(c=>{const[p,a]=c,h=","  for(let i=cars.length;i--;)if(O.gene(cars[i][0][0],cars[i][0][1],cars[i][1]))cars.splice(i,1);\n  cars.forEach(c=>{const[p,a]=c,h=")
# un panneau reste lisible : pas d'arbre contre le mât ni dans les 16 m devant lui
R(" const put=(x,z,h,la,k,wd)=>{if("," const VU_=new Map();for(const[x,z,,a]of O.signaux||[])for(let d=-1;d<17;d+=2)for(let e=-1;e<2;e++){const q=[x+Math.sin(a)*d+Math.cos(a)*e*1.2,z+Math.cos(a)*d-Math.sin(a)*e*1.2],k=Math.floor(q[0]/4)*9999+Math.floor(q[1]/4);let l=VU_.get(k);if(!l)VU_.set(k,l=[]);l.push(q)}\n const cache=(x,z)=>{const i=Math.floor(x/4),j=Math.floor(z/4);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(const q of VU_.get((i+u)*9999+j+v)||[])if(Math.hypot(q[0]-x,q[1]-z)<2.4)return true;return false};\n const put=(x,z,h,la,k,wd)=>{if(cache(x,z)||")
ferme()
