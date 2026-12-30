# Rendu d'été recalé sur les photos de Valberg : lointains sans fausse neige, talus d'herbe sèche, roche moins tachetée, rameau de mélèze d'été
p='v8/gfx.js';s=open(p,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a));s=s.replace(a,b)
# montagnes lointaines : roche et alpages gris-ocre ; zone sans photo (blanche) : teinte moyenne
R("c*=vec3(1.12,1.10,.82);diffuseColor.rgb=mix(vec3(.030,.040,.020)",
  "{float bl=smoothstep(.72,.86,l);c=mix(c,vec3(.20,.20,.17)*(.7+.6*n1.b),bl);l=mix(l,.19,bl);}c=mix(vec3(l),c,.75)*vec3(1.10,1.04,.80)/(1.+4.6*max(l-.05,0.));diffuseColor.rgb=mix(vec3(.030,.040,.020)")
# sols de cour et goudron : jamais sur un talus
R("k=smoothstep(.47,.53,b0)*(1.-smoothstep(.13,.26,1.-gN.y));","k=smoothstep(.47,.53,b0)*(1.-smoothstep(.022,.060,1.-gN.y));")
R("float gVil=0.;vec3 solEte","float gVil=0.,gPn=0.;vec3 solEte")
R("vec3 a=ph*vec3(1.10,1.14,.80);vec3 k1=","mi*=1.-gPn;vec3 a=ph*vec3(1.10,1.14,.80);vec3 k1=")
R("c=solEte(c,vP.xz,dd,no);{float vz=0.;for(int i=0;i<4;i++)vz=max(vz,1.-smoothstep(1.6,2.6,distance(vP.xz,uVi[i].xy)/uVi[i].z));",
  "float vz=0.;for(int i=0;i<4;i++)vz=max(vz,1.-smoothstep(1.6,2.6,distance(vP.xz,uVi[i].xy)/uVi[i].z));gPn=vz*smoothstep(.022,.060,1.-gN.y);c=solEte(c,vP.xz,dd,no);{")
# roche des talus : moins contrastée, plus d'herbe sèche dessus
R("mix(vec3(.098,.080,.062),vec3(.292,.258,.212),bk)*(.42+.58*fi)","mix(vec3(.105,.090,.070),vec3(.205,.186,.156),bk)*(.52+.48*fi)")
R("float he=smoothstep(.46,.60,r1.r*.45","float he=smoothstep(.40,.53,r1.r*.45")
# herbe d'été un peu plus sèche et plus sombre, comme sur les photos
R("a=mix(a,a*vec3(1.27,.985,1.10)*.86,gr*(sai>.5?.4:1.));","a=mix(a,a*vec3(1.19,.845,.88)*.86,gr*(sai>.5?.4:1.));")
# rameau de mélèze d'été : dessiné (rosettes d'aiguilles sur des rameaux pendants), au lieu du rameau d'hiver épaissi
R("export function makeTrees(","""function rameauMel(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let q=77;const r=()=>{q=q*16807%2147483647;return q/2147483647};g.fillStyle='rgba(84,98,46,.004)';g.fillRect(0,0,512,512);g.lineCap='round';const ax=t=>[256+14*Math.sin(t*3.1),508-t*470],T=[];
 const tige=(x,y,a,L,w,d)=>{const n=Math.max(3,L/7|0);let u=x,v=y;for(let i=0;i<n;i++){const t=i/n;a+=(r()-.5)*.34;const X=u+Math.cos(a)*L/n,Y=v+Math.sin(a)*L/n;g.strokeStyle='#4d4030';g.lineWidth=w*(1-.7*t)+.5;g.beginPath();g.moveTo(u,v);g.lineTo(X,Y);g.stroke();u=X;v=Y;T.push([u,v]);if(d&&r()<.62)tige(u,v,a+(r()<.5?-1:1)*(.5+r()*.6),L*(.20+.22*r()),w*.5,0)}};
 for(let i=0;i<30;i++){const t=.05+.93*i/30,[x,y]=ax(t),e=i%2?1:-1,L=(205*Math.pow(1-t,.62)+26)*(.45+.75*r())*(t<.16?t/.16*.6+.4:1);tige(x,y,e>0?-.42-t*.55+(r()-.5)*.4:Math.PI+.42+t*.55+(r()-.5)*.4,L,2.6,1)}
 g.strokeStyle='#53442f';for(let i=0;i<24;i++){const[a,b]=ax(i/24),[x,y]=ax((i+1)/24);g.lineWidth=7*(1-i/26)+1;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}
 for(const[x,y]of T){const l=.62+.75*r(),n=4+r()*4|0;g.strokeStyle=`rgb(${92*l|0},${116*l|0},${50*l|0})`;g.lineWidth=1.5;for(let i=0;i<n;i++){const a=r()*6.283,k=3+r()*5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k+1.5);g.stroke()}}
 const t=new T_.CanvasTexture(c);t.colorSpace=T_.SRGBColorSpace;t.anisotropy=4;return t}
const T_=T;
export function makeTrees(""")
R("nearM=foliage(tx.atlas);nearM.onBeforeCompile=s=>{s.uniforms.no={value:tx.noise};","nearM=foliage(tx.atlas);const melE={value:rameauMel()};nearM.onBeforeCompile=s=>{s.uniforms.mel=melE;s.uniforms.no={value:tx.noise};")
R("diffuseColor.a*=1.+.75*ete*step(.334,vMapUv.x)*step(vMapUv.x,.666);if(ete>.5&&vMapUv.x<.334)",
  "{vec2 um=vec2((vMapUv.x-.33333)*3.,vMapUv.y);vec4 tm=texture2D(mel,um);if(ete>.5&&vMapUv.x>.334&&vMapUv.x<.666){tm.a*=1.+.15*smoothstep(8.,40.,length(vViewPosition));diffuseColor=vec4(tm.rgb*vColor,tm.a);}}if(ete>.5&&vMapUv.x<.334)")
R("+(inst?'varying vec2 vHy;varying float vNr;varying float vTh;':'')","+(inst?'uniform sampler2D mel;varying vec2 vHy;varying float vNr;varying float vTh;':'')")
# affleurements : lits de blocs fendus, calcaire beige, roche plus présente quand le talus est raide
R("float he=smoothstep(.40,.53,","{float wr=ly*1.35+(r3.g-.5)*.5,ro_=floor(wr),hr=fract(sin(ro_*91.7)*437.5),wc=(rw>.5?rq.x:ra.x)*(.55+.7*hr)+hr*7.+(r2.r-.5)*1.6+(r3.b-.5)*.4,co=floor(wc),hb=fract(sin(ro_*12.9+co*78.2)*437.5),pw=1.-smoothstep(.10,.45,max(fwidth(wr),fwidth(wc)));vec2 fb=vec2(fract(wc),fract(wr));float cr=smoothstep(.0,.07,min(fb.x,1.-fb.x))*smoothstep(.0,.13,min(fb.y,1.-fb.y));vec3 bl=mix(vec3(.150,.126,.098),vec3(.262,.232,.188),hb)*(.72+.5*r3.r)*(.80+.34*fb.y);ro=mix(ro,mix(bl*.92,bl*mix(.34,1.,cr),pw),.72);}float he=smoothstep(.40,.53,-.075*smoothstep(.22,.45,1.-gN.y)+")
# mélèzes lointains en été : la photo d'hiver n'a que des branches nues, le houppier est rempli d'aiguilles
R("t.a*=1.+ml*.22;if(ete>.5){","t.a*=1.+ml*.22;if(ete>.5&&vK.x>.5){float sf=textureLod(map,vMapUv,3.7).a,gz=fract(sin(dot(floor(vMapUv*vec2(1900.,1300.)),vec2(12.9,78.2)))*437.5),gm=mix(gz,.5,clamp(ml*.6,0.,1.)),fe=smoothstep(.15,.42,sf+(gm-.5)*.34);if(t.a<.5)t.rgb=vec3((sai>.5&&sai<1.5?.17:.05)+.20*gm);t.a=max(t.a,fe);}if(ete>.5){")
open(p,'w',encoding='utf8',newline='').write(s)
# conifères proches d'un point (les buissons mesurés au laser ne doublent pas un arbre déjà posé)
p='v8/app.js';s=open(p,encoding='utf8').read()
R("TG={grid,GS,key};","TG={grid,GS,key};O.conif=(x,z,m)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const l of grid.get(key(x+a*GS,z+b*GS))||[])for(const t of l)if(Math.hypot(t[0]-x,t[1]-z)<m+t[3]*.07)return true;return false};")
# conifères plantés au ras d'une chaussée : houppier resserré, pour ne pas pendre au-dessus de la route
R("const c=Math.min(B-1,Math.floor((z+H/2)/H*B))*B","{const d=RF.q(x,z).sr;if(d<2.6&&h>5)wd*=d<1.4?.68:.82}const c=Math.min(B-1,Math.floor((z+H/2)/H*B))*B")
R("const y=put(x,z,h,l,0,1),q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);if(y)g[l]","const y=put(x,z,h,l,0,h>9?1.25:1),q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);if(y)g[l]")
open(p,'w',encoding='utf8',newline='').write(s)
