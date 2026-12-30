# retouches de la réunion des secteurs de Valberg (30 décembre 2026)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
# route de Guillaumes (voie 70) : enrobé jusqu'à la glissière, pas d'accotement en herbe ; carrefour ouest : aucun « cédez le passage » peint sur les photos
R("estTrot(bord(ch,b[0],a[1]>0?1:-1))?1:ur(x,z)","estTrot(bord(ch,b[0],a[1]>0?1:-1))||ch===70&&b[0]<2461?1:ur(x,z)")
R("Math.hypot(x+1659,z+1615)>9&&","Math.hypot(x+1659,z+1615)>9&&!SANSCEDEZ.some(p=>Math.hypot(x-p[0],z-p[1])<p[2])&&")
R("const cross=[];","const cross=[],SANSCEDEZ=[[-1913,-1262,22],[-1638,-1660,9]];")
# route forestière du versant est (voie 26) : aucune voiture au bord sur les photos ; deux autres places étaient dans l'herbe
R("if(!inV(x,z)||rnd()>.055||","if(!inV(x,z)||rnd()>.055||c===RF.CH[26]||[[-1273,-1667,8],[-1312,-1657,8]].some(p=>Math.hypot(x-p[0],z-p[1])<p[2])||")
# enrobé ramené à la clarté des photos de rue (155 vues comparées : 131 contre 157 ; rue neuve 127 contre 106 et bleutée), l'été seulement, sauf devant le 1798
R("as=mix(as,as*vec3(1.05,.975,.87),rLoc);","as=mix(as,as*vec3(1.05,.975,.87),rLoc);if(ete>.5)as*=mix(mix(mix(vec3(.755,.75,.745),vec3(.80,.795,.785),clamp(vG.y,0.,1.)),vec3(1.24,1.21,1.12),neu),vec3(1.),rLoc);")
# bandes de couleur : les larges (trottoirs rouges) pleines, les petites (zébras) un peu moins usées, comme sur les photos ; 4e valeur : usure propre
R("for(const[l,w,te]of COULEURS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,w,te);","for(const[l,w,te,us]of COULEURS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,w,te,us??(w>1.4?.34:.07),w>1.4?.9:.7);")
# tracé des voies : plantes et blocs des talus (vie.js)
R("O.cross=cross;O.voies=q;","O.cross=cross;O.voies=q;O.RF=RF;")
open(p,'w',encoding='utf8',newline='\n').write(s)
