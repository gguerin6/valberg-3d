# Parvis : le plan d'une cour suit le sol creusé devant les garages (devant.js), et plus le talus du relevé laser.
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/roads.js',[("v=z-oz,y=hRaw(x,z);m++;","v=z-oz,y=l.pv?devant(x,z,hRaw(x,z)):hRaw(x,z);m++;")])
# grillages génériques du complexe sportif de Valberg : dessinés par va_w.js
rem('v8/app.js',[("for(const q of SPORT){const r=pr(q);","for(const[iq,q]of SPORT.entries()){if([0,1,2,9,10].includes(iq))continue;const r=pr(q);")])
