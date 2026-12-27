# animaux en vue libre : visibles jusqu'à 650 m au-dessus du point visé ; arbres de la forêt profonde connus de la faune
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("O.nT=nT;TG=","O.nT=nT;O.gC=gridC;TG=")
R("VIE.maj(dt,p);else VIE.cache()}","VIE.maj(dt,p);else{VIE.cache();if(!ride&&cam.position.y-ctl.target.y<650)ski.FA.haut(dt,p)}}")
open(p,'w',encoding='utf8').write(s)
