# mobilier public fabriqué par Astra
import os
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
# moteur three.js : un programme pas encore prêt fait passer l'objet, au lieu d'arrêter le jeu pour l'attendre
# mobilier public d'Astra (lot 8) : deux planches de plus, bois (b) et services (e)
ouvre('v8/app.js')
r("[...'srga'].flatMap","[...'srgabe'].flatMap");r("for(const f of'srga')","for(const f of'srgabe')")
# une erreur isolée ne doit plus arrêter le jeu : l'image suivante est toujours demandée, l'erreur reste dans la console (une fois par message)
r("frame(n,Math.min(.05,e/1000));last=n;if(!window.__stop)","try{frame(n,Math.min(.05,e/1000))}catch(x){const m=String(x);if(!ERV.has(m)){ERV.add(m);console.error('image perdue',x)}ren.setRenderTarget(null);ren.shadowMap.autoUpdate=true}last=n;if(!window.__stop)")
r("const loop=()=>{","const ERV=new Set(),loop=()=>{")
ferme()
