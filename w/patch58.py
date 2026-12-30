# Valberg : passages piétons dessinés à la main (ZEBRES, place_sol.js)
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
for a,b in [("import{DALG}from'./place_sol.js';","import{DALG,ZEBRES}from'./place_sol.js';"),
 ("!PAN.some(p=>{if(!p[0])return false;","Math.hypot(x+1659,z+1615)>9&&!PAN.some(p=>{if(!p[0])return false;"),
 (" for(const l of TRAITS)if("," for(const[ax,az,bx,bz,l]of ZEBRES){const L=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/L,uz=(bz-az)/L,nx=-uz*l/2,nz=ux*l/2;for(let d=.5;d<L;d+=1){const x=ax+ux*d,z=az+uz*d;strip([[x-nx,z-nz],[x,z],[x+nx,z+nz]],.5)}}\n for(const l of TRAITS)if(")]:
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8',newline='').write(s)
# épicéas isolés placés à la main (SAP, feuillus.js)
import re
p='v8/app.js';s=open(p,encoding='utf8').read()
a="for(const c of O.ACC)for(const[x,z,h]of c.a){const y=put(x,z,h,1,0,1)";assert s.count(a)==1
s=s.replace(a,"for(const[x,z,h,l]of SAP){const y=put(x,z,h,l,0,1),q=key(x,z);let g=grid.get(q);if(!g)grid.set(q,g=[[],[]]);if(y)g[l].push(y)}"+a)
m=re.search(r"import\{([^}]*)\}from'./feuillus.js'",s);s=s.replace(m[0],"import{"+m[1]+",SAP}from'./feuillus.js'") if m else "import{SAP}from'./feuillus.js';"+s
open(p,'w',encoding='utf8',newline='').write(s)
# sol d'été : restes bleutés de l'effacement des ombres ramenés au vert olive, moins de brun
p='v8/gfx.js';s=open(p,encoding='utf8').read()
for a,b in [("vec3 solEte(vec3 ph,vec2 p,float dd,sampler2D no){","vec3 solEte(vec3 ph,vec2 p,float dd,sampler2D no){{float mx=max(ph.g,ph.b),bl=smoothstep(-.02,.16,(ph.b-ph.r)/max(mx,.01));ph=mix(ph,vec3(.77,.98,.48)*dot(ph,vec3(.3,.6,.1)),bl);}"),
 ("smoothstep(.44,.62,k1.r*.5+k2.g*.5));a=mix(fl,a","smoothstep(.34,.54,k1.r*.5+k2.g*.5));a=mix(fl,a")]:
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8',newline='').write(s)
# voitures des places marquées : jamais sur l'axe d'une voie du réseau (le trafic y passe)
p='v8/app.js';s=open(p,encoding='utf8').read()
a="cars.push(...GAREES);";assert s.count(a)==1
s=s.replace(a,"cars.push(...GAREES);for(let i=cars.length;i--;){const[c,a]=cars[i];if(GX.some(e=>{const r=O.voies(c[0]+Math.sin(a)*e,c[1]+Math.cos(a)*e);return r.sr<-Math.max(.5,r.w-2.7)}))cars.splice(i,1)}")
s=s.replace("import{GAREES}from'./parvis.js';","import{GAREES}from'./parvis.js';const GX=[-2.1,-1,0,1,2.1];",1)
open(p,'w',encoding='utf8',newline='').write(s)
