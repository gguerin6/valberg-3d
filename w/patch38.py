# bâtiments relevés au laser : contours remplacés, bâtiments fondus
import os
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8',newline='').write(s)
# moteur three.js : un programme pas encore prêt fait passer l'objet, au lieu d'arrêter le jeu pour l'attendre
ouvre('v8/app.js')
r("if(D.bat)O.builds=D.bat.map(","const LAF=new Set(LA._f||[]);delete LA._f;if(D.bat&&LA._n)D.bat.push(...LA._n);delete LA._n;if(D.bat)O.builds=D.bat.map(")
r("2607,329,1419,1420,1422].includes(i);","2607,329,1419,1420,1422].includes(i)||LAF.has(i);")
r("r.push([b.w[i]/100,b.w[i+1]/100]);return{...b,r}","r.push([b.w[i]/100,b.w[i+1]/100]);if(b.L&&b.L.T){r.length=0;for(let i=0;i<b.L.r.length;i+=2)r.push([b.L.r[i],b.L.r[i+1]]);r.push(r[0])}return{...b,r}")
ferme()
