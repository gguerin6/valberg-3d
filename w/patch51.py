# place Joseph Garnier, devant les W.C. : le terrain ne se cale pas sur la voie de la terrasse de l'église, 4 m plus haut
# (sinon des pointes de pavés sortaient du sol au pied du mur)
p='v8/app.js';s=open(p,encoding='utf8').read()
a="if(p.n>3)o[k]=sousQ(x,z,o[k])}";assert s.count(a)==1
s=s.replace(a,"if(p.n>3)o[k]=sousQ(x,z,o[k]);if(p.fin&&p.z[k]<1456.9&&x>3220.5&&x<3229.2&&z>-1367.8&&z<-1361.5)o[k]=Math.min(o[k],p.z[k])}")
open(p,'w',encoding='utf8',newline='').write(s)
