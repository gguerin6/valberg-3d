# Marquages au sol de couleur (COULEURS, parvis.js : zébra jaune, place bleue)
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
for a,b in [("import{TRAITS}from'./parvis.js';","import{TRAITS,COULEURS}from'./parvis.js';"),
 ("strip=(pts,w)=>{","strip=(pts,w,te)=>{"),
 ("pt.col.push(...shade(litAt(X,Z)))","{const c=shade(litAt(X,Z));pt.col.push(...(te?c.map((v,i)=>v*te[i]):c))}"),
 (" for(const l of TRAITS)if("," for(const[l,w,te]of COULEURS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,w,te);\n for(const l of TRAITS)if(")]:
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8',newline='').write(s)
# parvis dont les sommets portent une altitude [x,z,y] : plan donné (du 1er au 3e sommet) au lieu du plan moyen du terrain
p='v8/roads.js';s=open(p,encoding='utf8').read()
a="+B*(z-oz);put(lm,";assert s.count(a)==1
s=s.replace(a,"+B*(z-oz);if(l.r&&l.r[0].length>2){const[a,,b]=l.r,ux=b[0]-a[0],uz=b[1]-a[1],n=ux*ux+uz*uz;l.f=(x,z)=>a[2]+(b[2]-a[2])*((x-a[0])*ux+(z-a[1])*uz)/n}put(lm,")
open(p,'w',encoding='utf8').write(s)
