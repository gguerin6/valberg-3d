# Valberg, le Dôme : terrain de la place et de la pelouse (dome_sol.js), rien de l'ancien mobilier dessus, chaussée ramenée à sa vraie largeur. Lancé depuis w/, comme les autres patchs.
# degage.js, ruelles.js, feuillus.js et placebeuil.js sont édités à la main : voir vD_retraits.txt.
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/roads.js',[
 ("import{devant}from'./devant.js';","import{devant}from'./devant.js';import{solDome}from'./dome_sol.js';"),
 ("const grade=(x,z,h,fin)=>{","const grade=(x,z,h,fin)=>{const DO=solDome(x,z,h);if(DO!==null)return DO;"),
])
