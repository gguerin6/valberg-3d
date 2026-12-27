p='./v8/app.js';s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rep("O.builds=D.bat.map(b=>({...b,r:b.r.map(c=>P(c[0],c[1]))}))","O.builds=D.bat.map(b=>{const r=[];for(let i=0;i<b.w.length;i+=2)r.push([b.w[i]/100,b.w[i+1]/100]);return{...b,r}});O.pylons.push(...D.pyl.map(c=>P(...c)))")
# façades photographiées
rep("let r=b.r.slice(0,-1);r=r.filter(","let r=b.r.slice(0,-1);const Fm=b.F&&new Map(b.F.map(f=>[f[0],f]));if(!Fm)r=r.filter(")
rep("const pos=[],col=[],lay=[],C=(h,l=4)=>","const fpos=[],fuv=[],fv=(p,y,u,v)=>{fpos.push(p[0],y,p[1]);fuv.push(u/4096,1-v/D.ah)};const pos=[],col=[],lay=[],C=(h,l=4)=>")
rep("stoneUp=holy||","stoneUp=!b.wc&&holy||!b.wc&&")
rep("wall=M==='60'?","wall=b.wc?C('#'+b.wc,0):M==='60'?")
rep("upW=hasW?","upW=b.wc?wall:hasW?")
rep("const V=(p,y)=>[p[0],y,p[1]],FL=","if(b.wc)low=wall;const V=(p,y)=>[p[0],y,p[1]],FL=")
rep("low=M==='60'?(rnd()","sh=pick(shut);let low=M==='60'?(rnd()")
rep("pick(woods):wall,sh=pick(shut);","pick(woods):wall;")
rep("r.forEach((p,i)=>{const q=r[(i+1)%r.length],s=cutE(p,q);quad(V(p,y0)","""r.forEach((p,i)=>{const q=r[(i+1)%r.length],s=cutE(p,q);const F=Fm&&Fm.get(i);
   if(F){const[,fx,fy,fw,fh,yb,yt,nr=1]=F,L=Math.hypot(q[0]-p[0],q[1]-p[1]);quad(V(p,y0),V(q,y0),V(q,yb),V(p,yb),low);const G=y=>fy+fh*Math.max(.004,1-(y-yb)/(yt-yb));const T=[...new Set([...s.map(c=>Math.hypot(c[0]-p[0],c[1]-p[1])/L),...Array.from({length:nr+1},(_,k)=>k/nr)].map(t=>Math.round(t*1e4)/1e4))].sort((a,b)=>a-b);for(let k=1;k<T.length;k++){const t0=T[k-1],t1=T[k];if(t1-t0<.002)continue;const at=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],a=at(t0),c=at(t1),n0=Math.floor((t0+t1)/2*nr),U=m=>fx+.5+(fw-1)*Math.min(1,Math.max(0,(m===a?t0:t1)*nr-n0)),ya=Math.max(yb,yR(a)),yc=Math.max(yb,yR(c));for(const[m,y]of[[a,yb],[c,yb],[c,yc],[a,yb],[c,yc],[a,ya]])fv(m,y,U(m),G(y))}return}
   quad(V(p,y0)""")
rep("m.castShadow=m.receiveShadow=true;G.builds.add(m)}","""m.castShadow=m.receiveShadow=true;G.builds.add(m);
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fpos,3));g.setAttribute('uv',new T.Float32BufferAttribute(fuv,2));g.computeVertexNormals();const t=layer(IMG.fac,mobile?3072:4096,true),m=new T.Mesh(g,facadeMat(t,tx));m.castShadow=m.receiveShadow=true;G.builds.add(m)}}""")
rep("wallMat,waterMat","wallMat,facadeMat,waterMat")
# toits relevés au laser
rep("yL=p=>b.k===1?","gr=b.H&&(()=>{const[x,z,nx,nz,q]=b.H,u=atob(q);return p=>{const i=Math.min(nx-1.001,Math.max(0,(p[0]-x)/1.2)),j=Math.min(nz-1.001,Math.max(0,(p[1]-z)/1.2)),a=i|0,c=j|0,s=i-a,t=j-c,g=k=>u.charCodeAt(k),o=c*nx+a;return b.s+.15*((g(o)*(1-s)+g(o+1)*s)*(1-t)+(g(o+nx)*(1-s)+g(o+nx+1)*s)*t)}})(),yL=p=>gr?gr(p):b.k===1?")
rep("flat=lz?b.k===0:","flat=gr?false:lz?b.k===0:")
rep("(b.k===1?b.z:Math.max(...r.map(yL)))-top","(gr?Math.max(...r.map(yL))+.6:b.k===1?b.z:Math.max(...r.map(yL)))-top")
rep("const cutE=(p,q)=>{","const cutE=(p,q)=>{if(gr){const n=Math.max(1,Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/1.3));return Array.from({length:n+1},(_,k)=>[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])}")
rep("for(const pl of flat||mono?[big2]:","if(gr){const cut=(P,a,v,s)=>{const o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],d=(p[a]-v)*s,e=(q[a]-v)*s;if(d>=0)o.push(p);if(d*e<0){const t=d/(d-e);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o},xs=big2.map(p=>p[0]),zs=big2.map(p=>p[1]),X0=Math.min(...xs),X1=Math.max(...xs),Z0=Math.min(...zs),Z1=Math.max(...zs),S=mobile?2.4:1.3;for(let x=X0;x<X1;x+=S){const A=cut(cut(big2,0,x,1),0,x+S,-1);if(A.length<3)continue;for(let z=Z0;z<Z1;z+=S){const Q=cut(cut(A,1,z,1),1,z+S,-1);for(let k=1;k<Q.length-1;k++){const a=Q[0],c=Q[k],e=Q[k+1];if(Math.abs((c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0]))<1e-4)continue;{const A3=[a,c,e].map(p=>yR(p)+th),j=(c[0]-a[0])*(e[1]-a[1])-(c[1]-a[1])*(e[0]-a[0]),gx=((A3[1]-A3[0])*(e[1]-a[1])-(A3[2]-A3[0])*(c[1]-a[1]))/j,gz=((A3[2]-A3[0])*(c[0]-a[0])-(A3[1]-A3[0])*(e[0]-a[0]))/j;tri(V(a,A3[0]),V(c,A3[1]),V(e,A3[2]),Math.hypot(gx,gz)>1.5?wall:roofC)}}}}}\n  for(const pl of gr?[]:flat||mono?[big2]:")
rep("y-.5,top+rise+.9,brick,snow","y-.5,gr?y+1.5:top+rise+.9,brick,snow")
rep("tw(6.93149,44.09487,1.7,13,st,.5,0)","tw(6.932055,44.094881,1.7,13,st,.5,0)")
# damage réel
i=s.index("for(const pass of[0,1])for(const r of O.runs)");j=s.index("}}}\n",i)+3
s=s[:i]+"""for(const r of O.runs){const w=PW[r.type];if(!w||r.type==='hike'||r.type==='sled')continue;const N=r.type==='nordic';for(let i=1;i<r.l.length;i++){const p=r.l[i-1],q=r.l[i],t=2*Math.atan2(q[1]-p[1],q[0]-p[0]);stroke(g,[p,q],N?5:64,`rgb(${N?255:0},${Math.round(127.5+127*Math.cos(t))},${Math.round(127.5+127*Math.sin(t))})`)}}
 // surface damée : emprises relevées et couloirs sans arbres (laser)
 const k=mk(TW,TH),kg=k.getContext('2d');kg.drawImage(IMG.groom,0,0,TW,TH);const a=kg.getImageData(0,0,TW,TH).data,im=g.getImageData(0,0,TW,TH),d=im.data;for(let i=0;i<d.length;i+=4)d[i]=Math.max(d[i],a[i]);g.putImageData(im,0,0);k.width=k.height=0}"""+s[j:]
# télésièges : vraie largeur ; canons à neige
rep("a,v:isC?2.6:isG?5:2.8})","a,v:isC?2.6:isG?5:2.8,sx:isC?(D.occ[L.n]||4)*.52/2.1:1})")
rep("dummy.rotation.set(0,c.a+(c.s>0?0:Math.PI),0);dummy.scale.setScalar(1);","dummy.rotation.set(0,c.a+(c.s>0?0:Math.PI),0);dummy.scale.set(c.sx,1,1);")
rep("/* arbres : modèles détaillés","""{const l=D.can.map(c=>P(...c)).filter(c=>inside(...c,20)),g=mergeGeometries([paintG(new T.CylinderGeometry(.05,.09,6.6,7).translate(0,3.3,0),'#9aa3aa'),paintG(new T.CylinderGeometry(.045,.055,1.7,6).rotateZ(1.05).translate(-.7,6.95,0),'#d8dde1'),paintG(new T.CylinderGeometry(.24,.24,1.5,10).translate(0,.75,0),'#e8b400'),paintG(new T.BoxGeometry(.5,.8,.35).translate(.42,.4,0),'#39444d')]),m=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true}),l.length);l.forEach(([x,z],i)=>{dummy.position.set(x,hAt(x,z)-.05,z);dummy.rotation.set(0,rnd()*6,0);dummy.scale.setScalar(1);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.castShadow=true;G.deco.add(m)}

/* arbres : modèles détaillés""")
open(p,'w').write(s)
g=open('./v8/gfx.js').read()
for a,b in (("mix(vec3(dot(gPh,vec3(.3,.5,.2))),gPh,.45)*vec3(.34,.345,.36),flt)","mix(vec3(.205,.20,.193),gPh*.42,.28),flt)"),("smoothstep(.50,.74,k*.72+w*.32)","smoothstep(.60,.86,k*.72+w*.32)"),("vec3(.40,.60,.88),vec3(.030,.125,.42)","vec3(.36,.57,.88),vec3(.020,.095,.37)"),("diffuseColor.rgb*=pow(h0/.8,1.5);","diffuseColor.rgb*=mix(1.,pow(h0/.8,1.5),L==0?.35:L==3?.6:1.);"),("room>.955)ins=vec3(.50,.32,.15)*.6","room>.985)ins=vec3(.50,.32,.15)*.5")):
    assert g.count(a)==1,a;g=g.replace(a,b)
g=g.replace("// ---------- arbres ----------","""export function facadeMat(t,tx){const m=new T.MeshLambertMaterial({map:t,side:T.DoubleSide,shadowSide:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vP;uniform sampler2D no;').replace('#include <map_fragment>',`vec4 fc=texture2D(map,vMapUv,-.6);float fl=dot(fc.rgb,vec3(.3,.59,.11));float gr=texture2D(no,vec2(vP.x+vP.z,vP.y)/.9).r-.5;diffuseColor.rgb=fc.rgb*(1.+gr*.16)*1.12;`)
 .replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,fc.rgb*vec3(.72,.76,.86),.22);\\n#include <opaque_fragment>')};return m}
// ---------- arbres ----------""",1);open('./v8/gfx.js','w').write(g)
r=open('./v8/roadmesh.js').read()
lamp=r[r.index("inst(mergeGeometries([paintG(new T.CylinderGeometry(.055,.09,5.4,8)"):r.index(",lamps,vm);")]
r=r.replace(lamp,"inst((()=>{const g=[paintG(new T.CylinderGeometry(.05,.085,6.6,8).translate(0,3.2,0),'#8f9698')];for(let k=0;k<6;k++){const a=k/6*2.3,b=(k+1)/6*2.3,f=t=>[.62-.62*Math.cos(t),6.5+.62*Math.sin(t)],p=f(a),q=f(b),L=Math.hypot(q[0]-p[0],q[1]-p[1]);g.push(paintG(new T.CylinderGeometry(.038,.038,L*1.08,6).rotateX(Math.atan2(q[0]-p[0],q[1]-p[1])).translate(0,(p[1]+q[1])/2,(p[0]+q[0])/2),'#8f9698'))}g.push(paintG(new T.CylinderGeometry(.07,.27,.26,12).translate(0,6.86,1.12),'#5d6466'),paintG(new T.SphereGeometry(.17,10,6).translate(0,6.72,1.12),'#f4ead2'));return mergeGeometries(g)})()")
for a,b in(("mix(1.,.62+.76*n4.g,near)","mix(1.,.86+.28*n4.g,near)"),("smoothstep(.46,.70,n0.b*.6+n2.r*.4)*.6","smoothstep(.40,.75,n0.b*.8+n2.r*.2)*.45"),("gWet=smoothstep(.42,.62,","gWet=smoothstep(.55,.78,"),("*(.10+.75*gSnow)","*(.022+.60*gSnow)"),(")>.56)h*=.12",")>.34)h*=.10"),("mix(vec3(.085,.088,.094),vec3(.17,.171,.173)","mix(vec3(.125,.122,.120),vec3(.225,.219,.212)"),("vec3(.27,.272,.275)","vec3(.34,.333,.322)"),("bare=mix(mix(.34+.44*tr,.80+.18*tr,two),.52,lot)","bare=mix(mix(.56+.34*tr,.88+.12*tr,two),.70,lot)"),("*(v?.85:1.1)","*(v?.34:.9)")):
    assert r.count(a)==1,a;r=r.replace(a,b)
open('./v8/roadmesh.js','w').write(r)
