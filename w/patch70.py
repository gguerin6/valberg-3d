# patch 70 : matières des bâtiments : murs génériques (wallMat) sans coulures verticales répétées, dessous éclairés par le sol. Le reste est dans matieres.js, chalet.js, immeuble.js, bords.js
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R("float a=texture2D(no,u*sc/vec2(9.,5.)).r*.6+texture2D(no,u*sc/vec2(1.7,6.)).g*.4;diffuseColor.rgb*=.80+.40*a;","float a=texture2D(no,u*sc/vec2(7.3,6.1)).r*.6+texture2D(no,u*sc/2.3).g*.4;diffuseColor.rgb*=K==0?.95+.10*a:.86+.28*a;")
R("diffuseColor.rgb*=1.-.09*smoothstep(.46,.80,s1);","diffuseColor.rgb*=1.-.035*smoothstep(.46,.80,s1);")
R("outgoingLight=mix(ins,sk*.85,clamp(f+.16,0.,1.));}\n outgoingLight+=diffuseColor.rgb*vec3(.115,.120,.130)*jrF(sunD);","outgoingLight=mix(ins,sk*.85,clamp(f+.16,0.,1.));}\n outgoingLight+=diffuseColor.rgb*(vec3(.115,.120,.130)+mix(vec3(.34,.37,.42),vec3(.24,.21,.17),ete)*max(-wn.y,0.))*jrF(sunD);")
open(p,'w',encoding='utf8').write(s)
