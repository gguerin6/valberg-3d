# le long d'un trottoir ou d'une bordure, le bitume va jusqu'au bord : pas d'accotement en herbe entre les deux
p='v8/roadmesh.js';s=open(p,encoding='utf8').read()
a="t.aS.push(b[0],b[1],b[2],ur(x,z));";assert s.count(a)==1
s=s.replace(a,"t.aS.push(b[0],b[1],b[2],estTrot(bord(ch,b[0],a[1]>0?1:-1))?1:ur(x,z));")
if 'bord,' not in s.split("from'./bords.js'")[0][-60:]:s="import{bord,estTrot}from'./bords.js';"+s
open(p,'w',encoding='utf8',newline='\n').write(s)
