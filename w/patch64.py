# à placer en w/patch61.py et à ajouter à la boucle de b.sh : essence des conifères de Valberg (feuillus.js) et largeur mesurée des conifères isolés
p='v8/app.js';s=open(p,encoding='utf8').read()
for a,b in [("import{SAP}from'./feuillus.js';","import{SAP,essence}from'./feuillus.js';"),
 # place fixe, au centre de la case du laser (1 m) : le tirage au sort redistribuait tous les arbres à chaque changement de liste, et en plantait ou en ôtait au ras des murs et des routes
 ("x=(i*4+(s>>2)+rnd())/9600*W-W/2,z=(j*4+(s&3)+rnd())/8018*H-H/2","x=(i*4+(s>>2)+.5)/9600*W-W/2,z=(j*4+(s&3)+.5)/8018*H-H/2"),
 ("(v&63)+rnd()-.5,v>>6]:null","(v&63)+rnd()-.5,essence(x,z,v&63,v>>6)]:null"),
 ("{const d=RF.q(x,z).sr;if(d<2.6&&h>5)wd*=d<1.4?.68:.82}","if(wd<0)wd=-wd;else{const d=RF.q(x,z).sr;if(d<2.6&&h>5)wd*=d<1.4?.68:.82}"),
 ("for(const[x,z,h,l]of SAP){const y=put(x,z,h,l,0,h>9?1.25:1)","for(const[x,z,h,l,lg]of SAP){const y=put(x,z,h,l,0,lg?-lg:h>9?1.25:1)"),
 # O.conif (patch59) comparait l'altitude t[1] à z : aucun conifère trouvé, des boules feuillues dessinées dessus ; z est t[2]. Aller avec les retouches de feuillus.js : seule, elle retirerait 15 vrais feuillus
 ("for(const t of l)if(Math.hypot(t[0]-x,t[1]-z)<m+t[3]*.07)return true;return false};","for(const t of l)if(t&&Math.hypot(t[0]-x,t[2]-z)<m+t[3]*.07)return true;return false};")]:
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
open(p,'w',encoding='utf8').write(s)
