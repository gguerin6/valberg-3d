# pièces du vieux Beuil et motos de terrain d'Astra (lots 10 et 6)
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
ouvre('v8/app.js')
r("[...'srgabehk'].flatMap","[...'srgabehkl'].flatMap")
r("matArrays(IMG.mc,IMG.mn,mobile)","matArrays(IMG.mc,IMG.mn,mobile,IMG.mc2,IMG.mn2)")
r("O.PI=pieces({PV:O.PV,L:chalets.PI,gr:G.builds});","O.PI=pieces({PV:O.PV,L:chalets.PI,gr:G.builds});if(O.BE)for(const[k,n]of[['r','rampe_bois_fer'],['q','rampe_poteau'],['p','muret_pierre']])O.PV.semis(n,O.BE[k],G.deco,{V:0,k:1.6,fin:n==='muret_pierre'?1e4:700});")
# motos d'Astra chargées avec l'été ; en cas d'absence, celles dessinées par le code
r("const[route,motos,mo,env]=await","const[route,motos,mo,env,mj,ma]=await")
r("gray('motos.png'),planche('env.webp',1)]","gray('motos.png'),planche('env.webp',1),...location.hash==='#s6'?[]:[fetch('d/motos_a.json').then(r=>r.json()).catch(()=>null),gray('motos_a.png').catch(()=>null)]]")
r("J:{route,motos},IMG:{mo,env}","J:{route,motos,am:mj},IMG:{mo,env,am:ma}")
ferme()
