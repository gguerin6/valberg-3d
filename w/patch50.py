# talus raide entre deux rues de niveaux différents : pas de goudron dessus, le terrain (herbe, neige) reste visible
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
a=" ${bord?'float dh=-vR.x;";assert s.count(a)==1
s=s.replace(a," {float ra=abs(normalize(vNw).y);if(ra<.93+(n2.r-.5)*.03+(n3.g-.5)*.03)discard;}\n"+a)
open(p,'w',encoding='utf8',newline='').write(s)
# relief fin de Beuil et de la place des Launes : bords recousus à leur voisin après les corrections près des routes
# (sinon une fente laissait voir le ciel dans le talus, sous le vieux village)
p='v8/app.js';s=open(p,encoding='utf8').read()
a="for(let i=0;i<c.w;i++)for(const j of[0,c.h-1])c.z[j*c.w+i]=f(i,j);for(let j=0;j<c.h;j++)for(const i of[0,c.w-1])c.z[j*c.w+i]=f(i,j)}FZ=";assert s.count(a)==1
s=s.replace(a,"(c.coud=()=>{"+a[:-4]+"})()}FZ=")
a=" for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const k=j*p.w+i,x=p.x0+i*p.dx,z=p.z0+j*p.dz,e=p.fin?1.2:2.6;";assert s.count(a)==1
s=s.replace(a," p.coud?.();\n"+a)
open(p,'w',encoding='utf8',newline='').write(s)
