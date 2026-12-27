# lot 2 : moto (rétroviseurs, vitesses au clavier, touches)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("IMG:{mo,env},RF,LYR,","IMG:{mo,env},ren,cacher:[G.trees,G.lifts,G.water,G.dessin],RF,LYR,")
R("if(k==='p'){if(v&&!e.repeat)MAI.action();return}","if(k==='p'||k==='q'){if(v&&!e.repeat)ski.mode==='moto'?ski.MO.passe(k==='p'?1:-1):k==='p'&&MAI.action();return}")
R("for(const k of'lrubht')ski.key(k,0)","for(const k of'lrubhtf')ski.key(k,0)")
R("ski.on&&!ski.first?.9:.5)","ski.on&&!ski.first?.9:ski.mode==='moto'?.15:.5)")
open(p,'w',encoding='utf8').write(s)
