# rue Napoléon III et place San-Bastia (Beuil), pavées d'un mur à l'autre : le terrain suit la chaussée du plan juste sous les pavés, au lieu d'être creusé de 24 cm, et rejoint le relief laser au pied des murs
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roads.js';s=open(p,encoding='utf8').read()
R("import{bourg}from'./rues.js';","import{bourg}from'./rues.js';import{pave}from'./ruelles.js';")
R("const bg=bourg(x,z)*Math.max(0,Math.min(1,(r.w-2.2)/.5)),","const pa_=fin&&r.ch===119&&pave(x,z),bg=bourg(x,z)*Math.max(0,Math.min(1,(r.w-2.2)/.5)),")
R("ty=r.y-.24+","ty=pa_?r.y+.02:r.y-.24+")
open(p,'w',encoding='utf8').write(s)
