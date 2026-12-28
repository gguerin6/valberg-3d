# vitesse : mêmes images, démarrage plus court, moins de mémoire et moins d'ordres de dessin (tas.js, relief.js, allege.js, data.js)
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def bloc(a,z,b):
    global s
    assert s.count(a)==1,(p,s.count(a),a[:80]);i=s.index(a);j=s.index(z,i)+len(z);s=s[:i]+b+s[j:]
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
ouvre('v8/app.js')
r("import{allege,libere,majZones}from'./allege.js';","import{allege,libere,majZones,jumeaux,vides,fige}from'./allege.js';import{ruptures,ombres}from'./relief.js';")
bloc(" {const lim=mobile?3.2:1.6;for(","if(e>lim)ft.add(q)}}"," ruptures(Z,ft,PA,mobile?3.2:1.6);")
bloc("const lit=new Float32Array(NX*NY);","lit[j*NX+i]=s}}","const lit=ombres(Z,sun,zmax); // ombres portées du relief")
# tableaux d'images décodés hors du fil principal ; images de la carte graphique déjà retournées
r("const t=new T.DataArrayTexture(new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),S,S,n);c.width=c.height=0;t.wrapS","const t=new T.DataArrayTexture(IMG.nn.px||new Uint8Array(g.getImageData(0,0,S,S*n).data.buffer),S,S,n);c.width=c.height=0;t.wrapS")
r("n=6,S=mobile?512:1024,c=mk(S,S*n),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(IMG.nn,0,0,S,S*n);","n=6,S=mobile?512:1024,c=mk(IMG.nn.px?1:S,IMG.nn.px?1:S*n),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';if(!IMG.nn.px)g.drawImage(IMG.nn,0,0,S,S*n);")
r("const t=new T.Texture(i);if(color)t.colorSpace=T.SRGBColorSpace;else t.format=T.RedFormat;","const t=new T.Texture(i);if(im.retourne)t.flipY=false;if(color)t.colorSpace=T.SRGBColorSpace;else t.format=T.RedFormat;")
r("if(im.src)URL.revokeObjectURL(im.src);t.onUpdate=null","if(im.src)URL.revokeObjectURL(im.src);if(im.close)im.close();t.onUpdate=null")
# arbres lointains : épicéas et mélèzes d'un même carré dans un seul envoi
bloc(" bk.forEach((l,q)=>{if(!l.length)return;const ty=q%4,","G.trees.add(m)});",""" for(let q=0;q<bk.length;q+=2){const a=bk[q],b=bk[q+1],n=a.length+b.length;if(!n)continue;const m=new T.InstancedMesh(TR.duo(q%4>1?1:0,a.length,n),TR.farM,n);a.forEach((t,i)=>setI(m,i,t,1));b.forEach((t,i)=>setI(m,a.length+i,t,1));m.computeBoundingSphere();G.trees.add(m)}""")
# ciel en dernier : calculé seulement là où il se voit
r("m.renderOrder=-1;sc.add(m);sc.userData.sky=m","m.renderOrder=6;sc.add(m);sc.userData.sky=m")
r("for(const o of[...sc.children.filter(o=>o.isMesh&&(o.renderOrder===2||o.renderOrder===3)),G.builds,G.deco,G.roads,G.lifts,G.water])libere(o);","for(const o of[...sc.children.filter(o=>o.isMesh&&(o.renderOrder===2||o.renderOrder===3)),G.builds,G.deco,G.roads,G.lifts,G.water])libere(o);\nfige([G.trees,G.roads,G.water]);jumeaux(sc);vides(sc);")
ferme()
ouvre('v8/gfx.js')
r("  const farMk=n0=>","""  // deux essences dans un même modèle : l'instance dit laquelle (esp)
  const deux=[0,1].map(k=>{const a=bill(k*2),b=bill(k*2+1),P=b.attributes.position.array,Q=b.attributes.bs.array,n=P.length/3,d=new Float32Array(n*2);for(let i=0;i<n;i++){d[i*2]=P[i*3+2];d[i*2+1]=Q[i*4+2]}a.setAttribute('b2',new T.BufferAttribute(d,2));return a}),duo=(k,n0,n)=>{const g=new T.BufferGeometry(),e=new Uint8Array(n);e.fill(1,n0);for(const c in deux[k].attributes)g.setAttribute(c,deux[k].attributes[c]);g.setIndex(deux[k].index);g.boundingSphere=deux[k].boundingSphere;g.setAttribute('esp',new T.InstancedBufferAttribute(e,1));return g};
  const farMk=n0=>""")
r("bill:[0,1,2,3].map(bill),farM:farMk(NR3),clumpM:farMk(NR3)}}","duo,farM:farMk(NR3)}}")
i=s.index("const farMk=n0=>");j=s.index("s.fragmentShader=",i);t=s[i:j]
t=t.replace("attribute vec4 bs;","attribute vec4 bs;attribute vec2 b2;attribute float esp;",1).replace("`float vr=","`float pz=mix(position.z,b2.x,esp),bz=mix(bs.z,b2.y,esp);float vr=",1)
k=t.index("bz=mix(bs.z,b2.y,esp);")+len("bz=mix(bs.z,b2.y,esp);");u=t[k:];assert u.count("position.z")==4 and u.count("bs.z")==2,(u.count("position.z"),u.count("bs.z"));t=t[:k]+u.replace("position.z","pz").replace("bs.z","bz")
s=s[:i]+t+s[j:]
r("const c=document.createElement('canvas');c.width=PH[0].width;c.height=PH[0].height;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(PH[0],0,0);const im=cx.getImageData(0,0,c.width,c.height);cx.drawImage(PH[1],0,0);const al=cx.getImageData(0,0,c.width,c.height).data;","const c=document.createElement('canvas');c.width=PH[0].width;c.height=PH[0].height;const cx=c.getContext('2d',{willReadFrequently:true}),lit_=i=>{if(i.px)return i.px;cx.drawImage(i,0,0);return cx.getImageData(0,0,c.width,c.height).data},im={data:lit_(PH[0])},al=lit_(PH[1]);")
ferme()
ouvre('v8/roads.js')
bloc(" const q=(x,z)=>{const key=","Q.j=Math.max(Q.j,amb);return Q};",""" // cases en tableaux simples ; l'exponentielle est sautée quand elle est sous la précision du calcul
 const cases=m=>{const a=new Array(HN*HN).fill(null);for(const[k,l]of m)a[k]=l;return a},aM=cases(map),aL=cases(lm),aN=cases(nm);
 const q=(x,z)=>{const key=Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS),l=aM[key],m=aL[key];Q.sd=1e3;Q.w=0;Q.c=9;Q.j=0;Q.ch=-1;Q.s=0;Q.hr=0;Q.k=0;if(!l&&!m)return Q;
  let sw=0,sy=0,b1=1e9,b2=1e9,cb=1e9,bd=1e9,tot=1e3,cs=1e3,cur=-1,B=-1,Bt=0,Bh=0;
  if(l)for(let i=0,n=l.length;i<n;i++){const s=l[i],o=s*15,ax=x-S[o],az=z-S[o+1],dx=S[o+2],dz=S[o+3],t0=(ax*dx+az*dz)*S[o+4],t=t0<0?0:t0>1?1:t0,ex=ax-dx*t,ez=az-dz*t,d2=ex*ex+ez*ez,d=Math.sqrt(d2),h=S[o+8]+S[o+9]*t,L=S[o+5],e=SE[s],c=SC[s];let v=d-h;
   if(t0<0&&e&1)v+=1.6*-t0*L;else if(t0>1&&e&2)v+=1.6*(t0-1)*L;
   if(c!==cur){if(cur>=0){tot=tot>900?cs:smin(tot,cs,3.4);if(cb<b2)b2=cb;if(b2<b1){const t=b1;b1=b2;b2=t}}cur=c;cs=1e3;cb=1e9}if(v<cs)cs=v;if(d<cb&&v<1.5)cb=d;
   const w=L*((d2>700?0:Math.exp(-d2/9))+1e-6/(1+d2*d2));sw+=w;sy+=w*(S[o+6]+S[o+7]*t);
   if(d<bd){bd=d;B=s;Bt=t;Bh=h}}
  if(B>=0){const o=B*15,L=S[o+5],dx=S[o+2],dz=S[o+3];Q.c=((x-S[o])*dz-(z-S[o+1])*dx)/L>0?-bd:bd;Q.w=Bh;Q.dx=dx/L;Q.dz=dz/L;Q.ch=SC[B];Q.s=S[o+10]+L*Bt;Q.hr=S[o+11]+S[o+12]*Bt;Q.k=S[o+13]+S[o+14]*Bt}
  if(cur>=0)tot=tot>900?cs:smin(tot,cs,3.4);if(cb<b2){b2=cb}if(b2<b1){const t=b1;b1=b2;b2=t}const amb=b2<1e8?Math.max(0,Math.min(1,1.6-(b2-b1)/1.6)):0;
  if(m)for(const i of m){const v=lsd(lots[i],x,z),g=Math.max(0,v+1),w=3*(Math.exp(-g*g/14)+1e-6/(1+g**4));tot=tot>900?v:smin(tot,v,2.5);sw+=w;sy+=w*lots[i].f(x,z);if(v<0&&bd>Q.w)Q.w=Math.max(0,Q.w*(1-(bd-Q.w)/1.2))}
  Q.sd=tot;Q.y=sy/sw;const nl=aN[key];if(nl)for(const i of nl){const d=Math.hypot(x-RN[i][0],z-RN[i][1]);Q.j=Math.max(Q.j,1-Math.max(0,Math.min(1,(d-3)/6)))}Q.j=Math.max(Q.j,amb);return Q};""")
ferme()
ouvre('v8/roadmesh.js')
r(" return{cross,lamps,poles,segs}}"," for(const m of[tiles,edges,bt,at,done])m.clear();\n return{cross,lamps,poles,segs}}")
ferme()
ouvre('v8/app.js')
# programmes de la carte graphique : lancés tous ensemble pendant la construction, au lieu d'être attendus un par un
r("jumeaux,vides,fige}","jumeaux,vides,fige,prechauffe,attends,plusTard}")
r("/* routes, places, parkings, congères, marquage, glissières, éclairage */","const RTx=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}),chauffe=()=>prechauffe(ren,sc,cam,RTx);chauffe();\n/* routes, places, parkings, congères, marquage, glissières, éclairage */")
r("/* parkings, places, terrains de sport, voitures, clochers et noms des lieux */","chauffe();\n/* parkings, places, terrains de sport, voitures, clochers et noms des lieux */")
r("$('load').hidden=true;$('panel').hidden=false;","$('panel').hidden=false;")
r("if(!window.__stop)requestAnimationFrame(loop)};loop();","if(!window.__stop)requestAnimationFrame(loop)};chauffe();post.chauffe();")
assert s.rstrip().endswith('}');s=s.rstrip()[:-1]+"await attends(ren,15000);last=performance.now();loop();$('load').hidden=true;plusTard(ren,sc,cam,RTx);\n}\n"
# remplissage du terrain sans petits tableaux intermédiaires
s=s.replace("pos.set([x,Z[q],z],k*3)","v3(pos,k*3,x,Z[q],z)").replace("nor.set([gx/l,1/l,gz/l],k*3)","v3(nor,k*3,gx/l,1/l,gz/l)").replace("uv.set([(x+W/2)/W,1-(z+H/2)/H],k*2)","v2(uv,k*2,(x+W/2)/W,1-(z+H/2)/H)").replace("col.set(shade(lit[q]),k*3)","vS(col,k*3,lit[q])").replace("col.set(shade(lb(x,z)),k*3)","vS(col,k*3,lb(x,z))")
r("pos.set([x,FZ[o+b*4+c],z],k*3)","v3(pos,k*3,x,FZ[o+b*4+c],z)");r("nor.set([gx/L,1/L,gz/L],k*3)","v3(nor,k*3,gx/L,1/L,gz/L)");r("col.set(shade(li),k*3)","vS(col,k*3,li)");r("idx.set([a,k-1,a+1,a+1,k-1,k],m);","v3(idx,m,a,k-1,a+1);v3(idx,m+3,a+1,k-1,k);")
r("pos.set([x,p.z[k],z],k*3)","v3(pos,k*3,x,p.z[k],z)")
r("const shade=(v)=>[","const v2=(A,o,x,y)=>{A[o]=x;A[o+1]=y},v3=(A,o,x,y,z)=>{A[o]=x;A[o+1]=y;A[o+2]=z},vS=(A,o,v)=>{A[o]=.30+.70*v;A[o+1]=.37+.63*v;A[o+2]=.50+.50*v};\nconst shade=(v)=>[")
# sièges au-delà de 700 m : place recalculée une image sur quatre (moins d'un demi-pixel)
r("function moveLifts(t,dt=.016){if(!G.lifts.visible)return;for(const[m,a]of movers){if(!m)O.TS.debut();a.forEach((c,i)=>{","let NIM=0;function moveLifts(t,dt=.016){if(!G.lifts.visible)return;NIM++;const vt=dt<.1&&!(ski.on&&ski.lift);for(const[m,a]of movers){if(!m)O.TS.debut();a.forEach((c,i)=>{if(vt&&c.M&&c.lo&&(NIM+i&3)){if(!m)O.TS.met(i,c.M);return}")
r("dummy.updateMatrix();m?m.setMatrixAt(i,dummy.matrix):O.TS.met(i,dummy.matrix)});","dummy.updateMatrix();(c.M??=new T.Matrix4()).copy(dummy.matrix);{const x=c.x-cam.position.x,z=c.z-cam.position.z;c.lo=x*x+z*z>490000}m?m.setMatrixAt(i,dummy.matrix):O.TS.met(i,dummy.matrix)});")
ferme()
ouvre('v8/gfx.js')
r("   ao(v){aoV=v;aoN=0},render(){","   chauffe(){const o=ren.getRenderTarget();for(const m of[mA,mB,mG,mL,mF]){q.material=m;ren.setRenderTarget(m===mF?null:b1);ren.compile(qs,qc)}ren.setRenderTarget(o)},\n   ao(v){aoV=v;aoN=0},render(){")
ferme()
