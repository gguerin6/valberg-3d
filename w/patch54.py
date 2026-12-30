# Valberg, place Charles Ginésy : sol de dalles (place_sol.js) dans la matière du terrain, ni herbe ni gravier dessus.
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
s=open('v8/gfx.js',encoding='utf8').read();i=s.index("import");s=s[:i]+"import{DALG}from'./place_sol.js';"+s[i:];open('v8/gfx.js','w',encoding='utf8',newline='').write(s)
rem('v8/gfx.js',[
 ("float gRock,gGl,gNv;vec3 gN,gPh;`+JR+SOLETE+NEIGE)","float gRock,gGl,gNv;vec3 gN,gPh;`+JR+SOLETE+NEIGE+DALG)"),
 ("gE=vec2(0.);if(uT.w>0.&&dd<60.){","dalles(c,vP.xz,dd,n2);gE=vec2(0.);if(uT.w>0.&&dd<60.){"),
])
# la chaussée et les bas-côtés qui traversent la place prennent les mêmes dalles
rem('v8/roadmesh.js',[
 ("import{inQ}from'./zoneq.js';","import{DALG}from'./place_sol.js';import{inQ}from'./zoneq.js';"),
 ("float gLoc;vec2 gG;'+NZ+SOL+NB)","float gLoc;vec2 gG;'+NZ+SOL+NB+DALG)"),
 (" // neige : bandes le long de la chaussée"," if(ete>.5)dalles(as,vP.xz,dd,n2);\n // neige : bandes le long de la chaussée"),
])
