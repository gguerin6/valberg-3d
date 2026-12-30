# mur de blocs du 580 (Valberg, voie 27) : terre-plein à la hauteur du laser juste derrière le mur, herbe qui monte jusqu'à son pied
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roads.js';s=open(p,encoding='utf8').read()
R("const derriereMur=","// [voie, côté, début, fin, recul du mur] ; poids 0 à 1, adouci sur 3 m aux deux bouts\nconst plate=r=>r.ch===27&&r.c<0&&r.sd>0&&r.sd<14&&r.s>1698&&r.s<1721?Math.min(1,(r.s-1698)/3,(1721-r.s)/3):0;\nconst derriereMur=")
R("mu=!fin&&derriereMur(r),","mu=!fin&&derriereMur(r),pl=fin?0:plate(r),")
R("ty=pa_?r.y+.02:r.y-.24+","ty=pa_?r.y+.02:r.y-.24+(pl?pl*Math.min(1,r.sd/2.2)*Math.min(Math.max(0,h-r.y+.24),.6+.7*Math.max(0,Math.min(1,(1709-r.s)/8))):0)+")
R("t=Math.max(0,Math.min(1,(r.sd-t0)/B)),","t=Math.max(0,Math.min(1,(r.sd-t0-(3.2-t0)*pl)/(B+(1.1-B)*pl))),")
open(p,'w',encoding='utf8').write(s)
