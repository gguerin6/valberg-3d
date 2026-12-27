# lot 8 : Ars et sa route d'accès (ars.js)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{makeTemps}from'./temps.js';","import{makeTemps}from'./temps.js';import{ars,arsMaisons,ARS}from'./ars.js';import{mobilier,surTerrain}from'./mobilier.js';")
R("1816,2607].includes(i);","1816,2607,329,1419,1420,1422].includes(i);")
R(" for(const b of O.builds){if(b.L||b.PA)continue;let r="," arsMaisons(O.builds,LA,hAt);for(const i of[330,1423,1698]){const b=O.builds[i];b.L=LA[i];b.r=[];for(let k=0;k<8;k+=2)b.r.push([LA[i].r[k],LA[i].r[k+1]]);b.r.push(b.r[0])}\n for(const b of O.builds){if(b.L||b.PA)continue;let r=")
R("let ECR=null;","const HA=O.ARS=ars({sc:G.builds,hAt,mobile,ETE}),MB=O.MOB=mobilier({sc:G.builds,surf,RF,paintG,mobile});let ECR=null;")
R("labels();post.render()}","HA.maj(cam.position);MB.maj(cam.position,saison);labels();post.render()}")
R("for(const p of O.peaks)lab(","lab('Ars','peak',4374,-2536,30,6500,1);for(const p of O.peaks)lab(")
# arbres détaillés aussi le long des grandes routes et du chemin d'Ars ; aucun bosquet planté sur une chaussée
R("mobile?900:1500,'#fff');\n","mobile?900:1500,'#fff');for(const c of RF.CH)if(c.p[0][3]>3.4||c.w>3.4)stroke(zg,c.p,mobile?60:150,'#fff');stroke(zg,ARS.l,mobile?120:260,'#fff');\n")
R("const put=(x,z,h,la,k,wd)=>{","const put=(x,z,h,la,k,wd)=>{if(surTerrain(x,z)||k&&RF.q(x,z).sd<3)return;")
R("&&!pasArbre(x,z)&&!libre(x,z)&&","&&!pasArbre(x,z)&&!libre(x,z)&&!surTerrain(x,z)&&!(x>3700&&z<-1800&&RF.q(x,z).sd<1.5)&&")
# façades relevées d'après leur photo (facades.json) et construites en relief par chalet.js
R("const cen=O.builds.map(b=>b.r[0]);","const cen=O.builds.map(b=>b.r[0]),FD=new Map(),FL_={};for(const f of IMG.fd){const k=f[0];(FD.get(k)||FD.set(k,new Map()).get(k)).set(f[1],f)}")
R("let F=Fm&&Fm.get(i);if(F&&!seul(F))F=null;","let F=Fm&&Fm.get(i);if(F&&!seul(F))F=null;if(F){const d=FD.get(bid)?.get(i);if(d){const l=FL_['f'+bid]??={r:r.flat(),k:0,t:0,z:0,p:0,o:0,m:[['P','#ddd6c8',0]],i:r.map(()=>0),w:r.map(()=>null),g:r.map(()=>0),me:[],zo:[],A:40,c:'cccccc',sh:['#5a3a2a','#6a4630','#4a3026'][bid%3],q:bid*7+3,nr:1,yb:y0,yF:(x,z)=>yR([x,z])},g=d[2];l.g[i]=g;l.w[i]=d[4].map(([t,u,y,a,h,k])=>[t,u,g+y,a,h,k]);l.me[i]=d[3];l.zo[i]=d[5];return}F=null}")
R("layer(IMG.fac,mobile?3072:4096,true),m=new T.Mesh(g,facadeMat(t,tx,MA));m.castShadow=m.receiveShadow=true;G.builds.add(m)}}","0;O.FL=FL_}}")
R("O.chal=chalets({LA,hAt,mobile,mat:M,G:G.builds});","O.chal=chalets({LA:{...LA,...O.FL},hAt,mobile,mat:M,G:G.builds});")
R("LYR['v'+i].value=t;","LYR['v'+i].value=t;{const c=document.createElement('canvas');c.width=im.width>>1;c.height=im.height>>1;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);(O.solV??=[]).push({x:p.x0,z:p.z0,w:p.x1-p.x0,h:p.z1-p.z0,W:c.width,H:c.height,d:g.getImageData(0,0,c.width,c.height).data});c.width=c.height=0}")
R("...(O.fut||[])]","...(O.fut||[]),...MB.pot]")
R("$('paire').onclick=()=>{","$('ars').onclick=()=>{const po=innerWidth<innerHeight,X=4378,Z=-2536,y=surf(X,Z);cam.fov=po?72:50;cam.updateProjectionMatrix();fly={a:cam.position.clone(),b:ctl.target.clone(),t:new T.Vector3(X,y+3,Z),p:new T.Vector3(X-34,surf(X-34,Z+50)+22,Z+50),s:performance.now()};keepY=true;fold(true)};$('paire').onclick=()=>{")
R("}else ski.GL.cache();if(saison)","}else if(!(ski.on&&ski.mode==='moto'))ski.GL.cache();if(saison)")
R("$('skt').hidden=!tu&&m!=='ski';","$('skt').hidden=!tu&&m!=='ski'||t==='trial';if(t==='cross')$('skt').textContent='Figure';")
R("$('mot').hidden=!tu;","$('mot').hidden=!tu||t==='cross';")
# le terrain ne doit jamais percer la chaussée : on abaisse les nœuds fautifs
R("O_.fin=cells.length}","""O_.fin=cells.length;
 let mal=[];for(const c of RF.CH)for(let i=1;i<c.p.length;i++){const a=c.p[i-1],b=c.p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,w=(a[3]||2.5)+.25;for(let t=0;t<L;t+=1)for(const o of[-1,-.55,0,.55,1])mal.push([a[0]+ux*t-uz*o*w,a[1]+uz*t+ux*o*w])}
 for(let k=0;k<5&&mal.length;k++){const bas=new Map(),re=[];for(const m of mal){const[x,z]=m,r=RF.q(x,z);if(r.sd>.15)continue;const e=hRaw(x,z)-r.y+.07;if(e<=0||e>3||inQ(x,z,2))continue;re.push(m);let pa=null;for(const p of PA)if(x>=p.x0&&x<=p.x1&&z>=p.z0&&z<=p.z1){pa=p;break}
   if(pa){const u=Math.min(pa.w-2,(x-pa.x0)/pa.dx|0),v=Math.min(pa.h-2,(z-pa.z0)/pa.dz|0);if(u<1||v<1||u>pa.w-3||v>pa.h-3){(O_.bo??=[]).push([x,z,e]);continue}for(const o of[0,1,pa.w,pa.w+1]){const n=v*pa.w+u+o;pa.z[n]=Math.min(pa.z[n],hRaw(pa.x0+(n%pa.w)*pa.dx,pa.z0+(n/pa.w|0)*pa.dz)-e)}continue}
   const u=(x+W/2)/W*NX-.5,v=(z+H/2)/H*NY-.5,i=u|0,j=v|0;if(!FI[j*NX+i]){(O_.nf??=[]).push([x,z,e]);continue}const a=i*3+((u-i)*3|0),b=j*3+((v-j)*3|0);for(const[c,d]of[[0,0],[1,0],[0,1],[1,1]]){const n=(b+d)*(NX*3+1)+a+c;bas.set(n,Math.max(bas.get(n)||0,e))}}
  for(const[n,e]of bas){const a=n%(NX*3+1),b=n/(NX*3+1)|0;for(const di of a%3?[0]:[0,-1])for(const dj of b%3?[0]:[0,-1]){const i=(a/3|0)+di,j=(b/3|0)+dj,q=j*NX+i;if(i<0||j<0||!FI[q])continue;FZ[(FI[q]-1)*16+(b-j*3)*4+a-i*3]-=e}if(!(a%3)&&!(b%3))Z[(b/3)*NX+a/3]-=e}
  mal=re}O_.mal=mal}""")
# téléphone : vitesses et frein arrière quand les réglages les demandent
R("$('mov').textContent=m.g;","$('mov').textContent=m.g;$('skm').hidden=$('skpl').hidden=!ski.bm;$('skf').hidden=!(ski.ai>0);")
R("for(const[i,k]of[['skb','b'],['sku','u'],['skj','j'],['skt','t']]){","for(const[i,d]of[['skm',-1],['skpl',1]])$(i).onpointerdown=e=>{e.preventDefault();ski.mode==='moto'&&ski.MO.passe(d)};\nfor(const[i,k]of[['skb','b'],['sku','u'],['skj','j'],['skt','t'],['skf','f']]){")
R("$('skt').textContent='Turbo';SU.hidden=!v;","$('skt').textContent='Turbo';SU.hidden=!v;$('skm').hidden=$('skpl').hidden=$('skf').hidden=true;")
R("NET=reseau({RF,RN})","NET=reseau({RF,RN,bat:O.builds.filter(b=>b.r&&b.r.length>2),murs:()=>ski.murs().tous})")
open(p,'w',encoding='utf8').write(s)
p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R(" vec3 sc=mix(vec3(.60,.63,.68)"," // route empierrée puis chemin de terre d'Ars\n float gv=step(3700.,vP.x)*step(vP.z,-1800.)*(1.-smoothstep(1.9,3.3,W+(n3.g-.5)*1.1+(n2.r-.5)*.9));if(gv>.01){vec3 as0=as;float s0=gSnow,w0=gWet;float ch=1.-smoothstep(1.36,1.50,W),r=abs(vR.y)-.62,orn=exp(-r*r/.055),mi=1.-smoothstep(.18,.42,abs(vR.y)+(n4.g-.5)*.3),bo=1.-smoothstep(.0,.45,vR.x+(n3.g-.5)*.5);vec3 pi=mix(vec3(.30,.275,.235),vec3(.44,.415,.365),clamp(n3.b*.6+n4.g*.5-.05,0.,1.))*(.80+.4*n2.g);pi=mix(pi,vec3(.27,.215,.15)*(.8+.45*n4.g),ch*.75);pi*=1.-.18*orn;vec3 he=mix(vec3(.13,.14,.05),vec3(.25,.22,.09),n2.r)*(.6+.8*n4.r);float g=clamp(mi*mix(.35,.95,ch)*smoothstep(.30,.55,n2.b+n3.r*.3)+bo*.9,0.,1.);as=mix(pi,he,g);gWet=0.;float sn=1.-ete;gSnow=max(gSnow,sn*smoothstep(.12,.5,1.-orn*.75+n3.g*.3));slush*=1.-gv;as=mix(as0,as,gv);gSnow=mix(s0,gSnow,gv);gWet=mix(w0,gWet,gv);}\n vec3 sc=mix(vec3(.60,.63,.68)")
# bord de chaussée : distance à l'axe interpolée, sinon festons sur les chemins étroits
R("[0,val[a]<0?val[a+2]:val[b+2],","[0,Math.abs(val[b+2]-val[a+2])<2.2?m(2):val[a]<0?val[a+2]:val[b+2],")
# passages piétons : seulement les vrais, relevés dans OpenStreetMap
R("export function buildRoads(","import{MOB}from'./mobilier.js';\nexport function buildRoads(")
a=s.index("  for(let i=4;i<S.length-4;i++){const s=S[i],near=");b=s.index("cross.push([x,z]);",a)
s=s[:a]+"  for(const[X0,Z0]of MOB.pa){let i=-1,D=6;S.forEach((s,k)=>{const e=Math.hypot(s[0]-X0,s[1]-Z0);if(e<D){D=e;i=k}});if(i<0||cross.some(p=>Math.hypot(p[0]-X0,p[1]-Z0)<7))continue;const[x,z,ux,uz,h]=S[i];if(h<1.9)continue;"+s[b:]
# congères : bord retroussé par la lame, blocs et creux
R("SP=mobile?3.6:2.4;let bankKm","SP=mobile?3.6:1.7;let bankKm")
R("+.9*vn(x/6.5,z/6.5,1)+.35*vn(x/1.9,z/1.9,2))","+.8*vn(x/6.5,z/6.5,1)+.30*vn(x/2.6,z/2.6,2)+.34*vn(x/.9,z/.9,5))")
R("d*.8)*(.93+.12*n3.r);`)","d*.8)*(.93+.12*n3.r);\n vec2 qb=vP.xz+vP.y*vec2(.30,.22);float pr=1.-smoothstep(18.,70.,dd),mo=0.;vec2 gm=vec2(0.);if(pr>0.){\n#define BH(p) (smoothstep(.36,.64,texture2D(no,(p)/2.6,2.6).g)*.7+texture2D(no,(p).yx/1.1,3.).b*.45)\n mo=BH(qb);gm=vec2(BH(qb+vec2(.09,0.)),BH(qb+vec2(0.,.09)))-mo;diffuseColor.rgb*=1.-pr*.17*clamp(1.-mo*1.3,0.,1.);}`)")
R("normalize(N+vec3(-a.x,0.,-a.y)));}`)};","normalize(N+vec3(-a.x,0.,-a.y)));if(pr>0.){vec2 g2=gm*(.95*pr);normal=normalize(normal-(viewMatrix*vec4(g2.x,0.,g2.y,0.)).xyz);}}`)};")
open(p,'w',encoding='utf8').write(s)

# sol d'été : goudron et gravier là où la photo n'est pas verte, prairie moins jaune ; façades à l'ombre éclairées par le ciel et le sol
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R("vec3 a=ph*vec3(1.30,1.20,.72);","float mxp=max(ph.r,max(ph.g,ph.b)),mnp=min(ph.r,min(ph.g,ph.b)),mi=smoothstep(.33,.52,l)*(1.-smoothstep(.26,.42,(mxp-mnp)/max(mxp,.01)));vec3 a=ph*vec3(1.17,1.19,.73);")
R("vec3(.105,.088,.044),vec3(.098,.118,.036)","vec3(.088,.090,.042),vec3(.082,.112,.036)")
R("return max(a,vec3(.004));}","if(mi>.01){vec3 h1=texture2D(no,p/.31).rgb;vec3 go=mix(vec3(.150,.146,.140),vec3(.262,.250,.232),clamp(smoothstep(.35,.95,l)*.6+k1.g*.5-.05,0.,1.))*(.80+.22*g1.g+.24*h1.r*nr)*(.88+.24*k2.b);go*=1.-.22*smoothstep(.56,.66,k1.r*.5+k2.g*.5);a=mix(a,go,mi);}return max(a,vec3(.004));}")
i=s.index(" #include <opaque_fragment>`)};return m}",s.index("ins=vec3(.50,.32,.15)"));s=s[:i]+" outgoingLight+=diffuseColor.rgb*vec3(.115,.120,.130)*jrF(sunD);\n"+s[i:]
# neige sur les toits et capots des voitures qui roulent
R("export function carMat(){","export function carMat(ro){")
R("m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;')","if(ro)m.customProgramCacheKey=()=>'carN';m.onBeforeCompile=s=>{s.uniforms.sunD={value:sun};if(ro){s.uniforms.ete=ETE;s.uniforms.mou=MOU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec4 vCn;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvCn=vec4(position,0.);\\n#ifdef USE_INSTANCING_COLOR\\nvCn.w=fract(dot(instanceColor,vec3(17.3,41.7,29.1)));\\n#endif');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec4 vCn;uniform float ete,mou;').replace('#include <color_fragment>','#include <color_fragment>\\nif(ete<.5){vec3 nw=inverseTransformDirection(normalize(vNormal),viewMatrix);float bo=sin(vCn.x*9.+vCn.w*40.)*.5+sin(vCn.z*7.+vCn.x*5.+vCn.w*17.)*.5,q=(vCn.w*1.25-.15+bo*.16-abs(vCn.x)*.12)*(1.-.8*mou);float sn=smoothstep(.80,.93,nw.y)*step(1.25,vCn.y)*smoothstep(.12,.30,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.87,.93),sn);}')}s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;')")
open(p,'w',encoding='utf8').write(s)
