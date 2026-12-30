# la scène, recalculée à chaque image, obligeait tous ses objets fixes (17 000 environ) à l'être aussi : scène, bâtiments, décor et terrain sont figés (allege.js, gele)
p='./v8/app.js';s=open(p,encoding='utf8').read()
a="fige([G.trees,G.roads,G.water]);jumeaux(sc);vides(sc);"
assert s.count(a)==1;s=s.replace(a,a+"gele(sc,[G.builds,G.deco]);")
a="import{allege,libere,majZones,jumeaux,vides,fige,"
assert s.count(a)==1;s=s.replace(a,"import{allege,libere,majZones,jumeaux,vides,fige,gele,")
open(p,'w',encoding='utf8',newline='\n').write(s)
