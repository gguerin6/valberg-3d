# portes ramenées au sol réel : chalets reçoit la hauteur du sol, trottoirs et chaussée compris
p='v8/app.js';s=open(p,encoding='utf8').read()
a='route:(x,z)=>RF.q(x,z).sd})';assert s.count(a)==1
s=s.replace(a,'route:(x,z)=>RF.q(x,z).sd,sol:(x,z)=>Math.max(surf(x,z),O.rue?.(x,z,.1)??-1e9)})')
open(p,'w',encoding='utf8',newline='').write(s)
