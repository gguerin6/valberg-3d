# commandes Z + clic droit, marche libre, collisions, circulation, façades nettes de près, toits redressés
def charge(p):
    return open(p,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=charge(p)
# ---- souris et clavier
i=s.index("{let id=null,x0=0;const c=ren.domElement;");j=s.index("\n",i)
s=s[:i]+"""{let id=null,x0=0,y0=0,vu=0;const c=ren.domElement,fin=()=>{id=null;if(vu)ski.vise(0);vu=0;ski.touch=0;c.style.cursor=''};
 c.addEventListener('pointerdown',e=>{if(!ski.on||id!==null&&!(e.pointerType==='mouse'&&e.button===2))return;if(e.pointerType==='mouse'&&!e.buttons)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;vu=e.pointerType==='mouse'&&e.button===2;ski.touch=0;if(vu){ski.vise(1);c.style.cursor='grabbing'}c.setPointerCapture(id)});
 c.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;if(vu){ski.regard(e.clientX-x0,e.clientY-y0);x0=e.clientX;y0=e.clientY}else ski.touch=Math.max(-1,Math.min(1,(e.clientX-x0)/70))});
 for(const t of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(t,e=>{if(e.pointerId===id)fin()});addEventListener('blur',fin);
 // sans cela, le clic droit ouvre le menu du navigateur en pleine activité
 addEventListener('contextmenu',e=>{if(ski.on)e.preventDefault()})}"""+s[j:]
R("const k=KM[e.code];if(k){","const k=KM[e.code]||!e.code&&KK[e.key?.toLowerCase()];if(k){if(e.ctrlKey||e.metaKey)return;")
R("const KM={","const KK={z:'u',q:'l',s:'b',d:'r'},KM={")
R("'← → tourner, ↓ freiner, ↑ se baisser et pousser, espace sauter'","'Z avancer, S freiner, clic droit + souris (ou Q et D) pour tourner, espace sauter'")
R("'À l’arrêt : maintiens ↑'","'À l’arrêt : maintiens Z'")
# ---- à pied
R("const endSki=()=>{if(!ski.on)return;const{x,z,ca}=ski;","const endSki=()=>{if(!ski.on)return;const{x,z,ca,pied}=ski;")
R("goto(x,z,160,(ca||0)+Math.PI,.4)};","goto(x,z,pied?26:160,(ca||0)+Math.PI,.4)};\nconst marche=()=>{endRide();const p=cam.position,t=ctl.target,pr=inside(p.x,p.z)&&p.y-surf(p.x,p.z)<14&&p.distanceTo(t)<90,x=pr?p.x:t.x,z=pr?p.z:t.z;fly=null;ctl.enabled=false;$('menu').hidden=true;ski.promene(x,z,Math.atan2(t.x-p.x,t.z-p.z))};$('apied').onclick=marche;")
R("ui:{show(v,m='ski',t){","ui:{pied(){for(const[k,n]of[['skb','Reculer'],['sku','Avancer'],['skj','Sauter'],['skt','Courir']]){$(k).textContent=n;$(k).hidden=false}},show(v,m='ski',t){$('skt').textContent='Turbo';")
R("ski.mode==='moto'","(ski.mode==='moto'||ski.pied)",3)
R("(ski.on&&!ski.first?.9:.5)","(ski.pied?.12:ski.on&&!ski.first?.9:.5)")
R("ctl.update();if(inside(","if(saison&&ski.MO)cam.position.y-ctl.target.y<450?ski.MO.circule(dt,0,ctl.target):ski.MO.TK.cache();ctl.update();if(inside(")
# ---- obstacles
R("O.nCars=cars.length}","O.nCars=cars.length;O.voit=cars}")
R("if(!isT){pts.forEach((p,i)=>{const e=","if(!isT){pts.forEach((p,i)=>{{const e=i===0||i===pts.length-1,b=isC||isG;(O.fut??=[]).push([p[0],p[2],b?.5:.2]);if(e){const k=b?off+5:off+3.2;O.fut.push([p[0]+Math.cos(a)*k,p[2]-Math.sin(a)*k,b?1.7:1.35])}}const e=")
R("const SU=$('ski');","O.obst=()=>O._ob??={geos:[O.U.geo,O.U2.geo],rails:RB.segs,poteaux:[...RB.poles.map(p=>[p[0],p[2],.16]),...RB.lamps.map(p=>[p[0],p[2],.10]),...(O.fut||[])],voitures:O.voit};const SU=$('ski');")
R("bx(m0,d,o,L-.4,D,gy-2.5,yT-.14,low[3]===3?low:st0,snow);","bx(m0,d,o,L-.4,D,gy-2.5,yT-.14,low[3]===3?low:st0,snow);{const f=(u,k)=>[m0[0]+d[0]*u+o[0]*k,m0[1]+d[1]*u+o[1]*k],A=f(0,0),B=f(0,D),E=f(L-.4,D),K=f(L-.4,0);for(const[a,b]of[[A,B],[B,E],[E,K]])(O.murs??=[]).push([...a,...b,gy-3,yT+.95])};")
# ---- toits issus du laser : les cellules de bord mélangent toit et sol, on prolonge l'intérieur
R("const[x,z,nx,nz,q]=b.H,u=atob(q);","const[x,z,nx,nz,q]=b.H,u=toit(b.H,r);")
R("g=k=>u.charCodeAt(k),","g=k=>u[k],")
R(" const cen=O.builds.map(b=>b.r[0]);",""" const toit=([x,z,nx,nz,q],r)=>{const t=atob(q),n=nx*nz,ok=new Uint8Array(n);let a=Float32Array.from({length:n},(_,k)=>t.charCodeAt(k));const dedans=(X,Z)=>{let k=false,m=1e9;for(let i=0,j=r.length-1;i<r.length;j=i++){const p=r[i],c=r[j];if(p[1]>Z!==c[1]>Z&&X<(c[0]-p[0])*(Z-p[1])/(c[1]-p[1])+p[0])k=!k;const ex=c[0]-p[0],ez=c[1]-p[1],s=Math.max(0,Math.min(1,((X-p[0])*ex+(Z-p[1])*ez)/(ex*ex+ez*ez||1)));m=Math.min(m,Math.hypot(X-p[0]-ex*s,Z-p[1]-ez*s))}return k?m:-m};
  for(const e of[1.0,.5,0]){let c=0;for(let k=0;k<n;k++){ok[k]=dedans(x+(k%nx)*1.2,z+(k/nx|0)*1.2)>e?1:0;c+=ok[k]}if(c>5)break}if(!ok.some(v=>v))return a;
  // bas aberrants à l'intérieur : cheminées et bords manqués
  for(let q=0;q<2;q++){const o=a.slice();for(let k=0;k<n;k++){if(!ok[k])continue;const i=k%nx,j=k/nx|0,l=[];for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const I=i+u,J=j+v;if(I>=0&&J>=0&&I<nx&&J<nz&&ok[J*nx+I])l.push(a[J*nx+I])}l.sort((p,q)=>p-q);o[k]=l[l.length>>1]}a=o}
  for(let g=0;g<60&&ok.some(v=>!v);g++){const nk=ok.slice(),o=a.slice();for(let k=0;k<n;k++){if(ok[k])continue;const i=k%nx,j=k/nx|0;let s=0,c=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const I=i+u,J=j+v,I2=i+2*u,J2=j+2*v;if((u||v)&&I>=0&&J>=0&&I<nx&&J<nz&&ok[J*nx+I]){const w=u&&v?.7:1,b=a[J*nx+I],e=I2>=0&&J2>=0&&I2<nx&&J2<nz&&ok[J2*nx+I2]?Math.max(-6,Math.min(6,b-a[J2*nx+I2])):0;s+=(b+e*.8)*w;c+=w}}if(c){o[k]=Math.max(0,s/c);nk[k]=1}}a=o;ok.set(nk)}
  return a};
 const cen=O.builds.map(b=>b.r[0]);""")
# fenêtres génériques : montant central et appui
R("rc(u-hw,u+hw,ya,yb,.08,glass);","rc(u-hw,u+hw,ya,yb,.08,glass);rc(u-.035,u+.035,ya,yb,.10,frame);if(!tall)rc(u-hw-.15,u+hw+.15,ya-.19,ya-.08,.13,low[3]===3?st0:edge);")
R("LYR.mn={value:t}}","LYR.mn={value:t}}LYR.MA=MA;")
R("facadeMat(t,tx)","facadeMat(t,tx,MA)")
open(p,'w',encoding='utf8').write(s)

p='./v8/roadmesh.js';s=charge(p)
R("sticks=[],lamps=[];","sticks=[],lamps=[],segs=[];")
R("if(i){for(let k=0;k<4;k++){const a=b+(i-1)*5+k","if(i){segs.push([run[i-1].x,run[i-1].z,r.x,r.z,r.y]);for(let k=0;k<4;k++){const a=b+(i-1)*5+k")
R("return{cross,lamps}}","return{cross,lamps,poles,segs}}")
open(p,'w',encoding='utf8').write(s)

p='./v8/gfx.js';s=charge(p)
# murs génériques : mêmes matières photographiées que les chalets, avec relief
R("sunD:{value:sun},uPh:LY.uPh,ete:ETE});\n  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute float lay;","sunD:{value:sun},uPh:LY.uPh,ete:ETE,ma:{value:LY.MA.A},mb:{value:LY.MA.N}});\n  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute float lay;")
R("uniform sampler2DArray wt;uniform sampler2D sn,no;","uniform sampler2DArray wt,ma,mb;uniform sampler2D sn,no;")
R(" if(L<5){float l=float(L);",""" if(L<4&&abs(fn.y)<.75){int K=L==0?0:L==3?1:L==1?3:2;float sc=K==0?2.2:K==1?2.4:1.9;vec2 u=vec2(dot(vP.xz,hz),vP.y)/sc;vec3 c=texture(ma,vec3(u,float(K))).rgb,g=texture(mb,vec3(u,float(K))).rgb;c=c*c*2.4;diffuseColor.rgb*=mix(vec3(1.),c,K==0?.55:.92);if(K>1)diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.66)*1.18;
  float a=texture2D(no,u*sc/vec2(9.,5.)).r*.6+texture2D(no,u*sc/vec2(1.7,6.)).g*.4;diffuseColor.rgb*=.80+.40*a;wn=normalize(fn+(vec3(hz.x,0.,hz.y)*(g.r*2.-1.)+vec3(0.,g.g*2.-1.,0.))*(K==0?.8:1.15)*(1.-smoothstep(60.,240.,dd)));}
 else if(L<5){float l=float(L);""")
# toits d'été : moins blancs, joints de tôle suivant la pente
R("*mix(mix(.50,.92,ete),1.35,uPh);","*mix(mix(.50,.60,ete),1.35,uPh);if(fn.y<.99&&dd<140.){float jo=fract(dot(vP.xz,hz)/.46);rf*=1.-.30*(1.-smoothstep(.03,.07,min(jo,1.-jo)))*(1.-smoothstep(40.,140.,dd));}")
# façades photographiées : lissage bicubique, contraste local, matière et reflets de près
i=s.index("export function facadeMat(");j=s.index("// ---------- arbres ----------")
s=s[:i]+"""export function facadeMat(t,tx,MA){const m=new T.MeshLambertMaterial({map:t,side:T.DoubleSide,shadowSide:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{no:{value:tx.noise},ma:{value:MA.A},mb:{value:MA.N},sunD:{value:sun}});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <map_pars_fragment>','').replace('#include <common>',`#include <common>
#include <map_pars_fragment>
precision highp sampler2DArray;varying vec3 vP;uniform sampler2D no;uniform sampler2DArray ma,mb;uniform vec3 sunD;uniform mat3 normalMatrix;${SKY}
vec3 cubi(vec2 u,vec2 S){vec2 p=u*S-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,a=(1.-f)*(1.-f)*(1.-f)/6.,b=(4.-6.*f2+3.*f3)/6.,c=(1.+3.*f+3.*f2-3.*f3)/6.,d=f3/6.,g0=a+b,g1=c+d,h0=(p-.5+b/g0)/S,h1=(p+1.5+d/g1)/S;return(textureLod(map,vec2(h0.x,h0.y),0.).rgb*g0.x+textureLod(map,vec2(h1.x,h0.y),0.).rgb*g1.x)*g0.y+(textureLod(map,vec2(h0.x,h1.y),0.).rgb*g0.x+textureLod(map,vec2(h1.x,h1.y),0.).rgb*g1.x)*g1.y;}`)
 .replace('#include <map_fragment>',`vec4 fc=texture2D(map,vMapUv,-.6);vec3 fn=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(fn,cameraPosition-vP)<0.)fn=-fn;vec3 wn=fn;float vit=0.;
 {vec2 S=vec2(textureSize(map,0)),e=fwidth(vMapUv*S);float gros=1.-smoothstep(.16,.75,max(e.x,e.y));if(gros>0.){
  vec3 b=cubi(vMapUv,S),m=textureLod(map,vMapUv,2.6).rgb;vec3 n=max(b+(b-m)*.38,b*.7);const vec3 Y=vec3(.3,.59,.11);float lb=dot(b,Y),ln=dot(n,Y);
  // vitre : sombre et peu colorée ; bois : chaud et saturé ; sinon enduit
  float sat=(max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b)))/max(.02,max(b.r,max(b.g,b.b)));vit=(1.-smoothstep(.035,.085,ln))*(1.-smoothstep(.38,.62,sat));float bois=smoothstep(.42,.60,sat)*step(b.b,b.r)*(1.-smoothstep(.30,.45,lb));
  vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5),u=vec2(dot(vP.xz,hz),vP.y);vec3 c0=texture(ma,vec3(u/2.2,0.)).rgb,g0=texture(mb,vec3(u/2.2,0.)).rgb,c2=texture(ma,vec3(u/1.9,2.)).rgb,g2=texture(mb,vec3(u/1.9,2.)).rgb;c0*=c0;c2*=c2;
  vec3 a0=textureLod(ma,vec3(.5,.5,0.),9.).rgb,a2=textureLod(ma,vec3(.5,.5,2.),9.).rgb;float d0=dot(c0,Y)/max(.02,dot(a0*a0,Y)),d2=dot(c2,Y)/max(.02,dot(a2*a2,Y));
  float det=mix(mix(1.,d0,.75),mix(1.,d2,.85),bois);n*=mix(clamp(det,.45,1.7),1.,vit);n*=.90+.20*texture2D(no,u/vec2(1.7,6.)).g;
  vec2 g=mix(g0.rg,g2.rg,bois)*2.-1.;wn=normalize(fn+(vec3(hz.x,0.,hz.y)*g.x+vec3(0.,g.y,0.))*gros*(1.-vit)*.95);fc.rgb=mix(fc.rgb,n,gros);vit*=gros*.0;}}
 float gr=texture2D(no,vec2(vP.x+vP.z,vP.y)/.9).r-.5;diffuseColor.rgb=fc.rgb*(1.+gr*.16)*1.12;`)
 .replace('#include <normal_fragment_maps>','normal=normalize(normalMatrix*wn);')
 .replace('#include <opaque_fragment>',`outgoingLight=mix(outgoingLight,fc.rgb*vec3(.72,.76,.86),.22);if(vit>0.){vec3 V=normalize(cameraPosition-vP),r=reflect(-V,fn);float f=.10+.9*pow(1.-max(dot(V,fn),0.),4.);outgoingLight=mix(outgoingLight,r.y>0.?skyCol(r,sunD)*.85:vec3(.26,.30,.33),f*vit);}
#include <opaque_fragment>`)};return m}
"""+s[j:]
open(p,'w',encoding='utf8').write(s)

h=charge('./v8/shell.html')
if 'id="apied"' not in h:
    a='<button id="ete">Été</button>';assert h.count(a)==1
    h=h.replace(a,'<button id="apied">À pied</button>'+a)
    a='#nav #ete:disabled';assert h.count(a)==1
    h=h.replace(a,'#nav #apied{background:#14273d;color:#fff;font-size:18px;font-weight:700;padding:0 22px}'+a)
    open('./v8/shell.html','w',encoding='utf8').write(h)
