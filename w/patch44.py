# murs : coordonnées des textures prises sur la vraie normale du mur ; celle des dérivées, bruitée, donnait des stries verticales loin de l'origine
p='v8/gfx.js';s=open(p,encoding='utf8').read()
for a in("vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5);","vec2 hz=normalize(vec2(-fn.z,fn.x)+1e-5),"):
    assert s.count(a)==1,a;s=s.replace(a,"vec3 gN=normalize((vec4(vNormal,0.)*viewMatrix).xyz);"+a.replace('fn.','gN.'))
open(p,'w',encoding='utf8',newline='\n').write(s)
