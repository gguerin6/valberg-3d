# intérieur du 1798 route des Launes : collisions, portes, chargement à l'approche
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{makeSki}from'./ski.js'","import{maison}from'./maison.js';import{makeSki}from'./ski.js'")
R("voitures:O.voit};","voitures:O.voit,maison:MAI&&MAI.col};")
R("O.obst=()=>O._ob??=","let MAI=null;O.obst=()=>O._ob??=")
R("ui:{vib(f,d){","ui:{porte(t){const b=$('skporte');t=t&&(mobile?t:`${t} (${nomTouche(REG.tou.p)})`);if(b._t!==t){b._t=t;b.hidden=!t;if(t)b.textContent=t}if(t)$('sklift').hidden=true},vue(v){if(!!ski.first!==v)$('skc').click()},vib(f,d){")
R("$('sklift').onclick=()=>ski.takeLift();","$('sklift').onclick=()=>ski.takeLift();$('skporte').onclick=()=>{$('skporte').blur();MAI.action()};")
R("if(k==='c'||k==='n'){if(v&&!e.repeat)k==='c'?","if(k==='p'){if(v&&!e.repeat)MAI.action();return}if(k==='c'||k==='n'){if(v&&!e.repeat)k==='c'?")
R("else if(ski.on){if(!REG.pause)ski.step(dt)}else{if(fly)","else if(ski.on){if(!REG.pause)ski.step(dt)}else{if(fly)")
i=s.index("function frame(now,dt){T0+=dt;");s=s[:i]+s[i:].replace("function frame(now,dt){T0+=dt;","function frame(now,dt){T0+=dt;if(MAI)MAI.maj(dt,cam);",1)
R("window.__v={REG,","window.__v={MAI,REG,")
i=s.index("window.__v={MAI,");s=s[:i]+"MAI=maison({J:IMG.ms,sc,ren,mobile,U:O.U,S:ski,murs:()=>ski.murs(),ui:ski.ui});"+s[i:]
open(p,'w',encoding='utf8').write(s)
