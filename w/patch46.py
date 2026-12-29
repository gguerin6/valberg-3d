# lot 12 d'Astra : façades (f) et mobilier (u) de Valberg
p='v8/app.js';s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
r("[...'srgabehkl'].flatMap","[...'srgabehklfu'].flatMap")
open(p,'w',encoding='utf8',newline='').write(s)
