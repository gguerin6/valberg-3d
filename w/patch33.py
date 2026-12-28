# mobilier public relevé sur photos (urbain.js) : pas de voiture garée dessus, accès aux trottoirs et aux murs
p='v8/app.js';s=open(p,encoding='utf8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
r("if(O.gene(cars[i][0][0],cars[i][0][1],cars[i][1]))","if(O.gene(cars[i][0][0],cars[i][0][1],cars[i][1])||pris(cars[i][0][0],cars[i][0][1],1.6))")
r("import{makeNeige}from'./neige.js';","import{pris}from'./urbain.js';import{makeNeige}from'./neige.js';")
r("mobilier({sc:G.builds,surf,RF,paintG,mobile,PV:O.PV})","mobilier({sc:G.builds,surf,RF,paintG,mobile,PV:O.PV,O})")
open(p,'w',encoding='utf8').write(s)
