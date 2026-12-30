# murs de soutènement des voies 70 et 92 (Valberg) : derrière le mur, le terrain reprend tout de suite la pente du laser au lieu d'un replat de 4 m ; le talus herbeux de bords.js (O.talus) porte les arbres, l'herbe et les pas
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roads.js';s=open(p,encoding='utf8').read()
R("const HS=24,HN=512;","import{bord}from'./bords.js';\nconst HS=24,HN=512;\n// côté d'un mur relevé (et la coupure de 20 m entre les deux murs de la route de l'ouest)\nconst derriereMur=r=>(r.ch===70||r.ch===92)&&r.sd>0&&r.sd<14&&(r.ch===70&&r.c>0&&r.s>1507&&r.s<1531?2:bord(r.ch,r.s,r.c>0?1:-1)==='w'?1:0);")
R("t0=(fin?.7:2.9)+(fin?1.6:0)*bg","mu=!fin&&derriereMur(r),t0=mu?mu>1?1.6:3.6:(fin?.7:2.9)+(fin?1.6:0)*bg")
R("B=fin?Math.max(1,","B=mu?mu>1?1.5:2.2:fin?Math.max(1,")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("const r=RF.q(x,z);return r.sd<.3?r.y:hAt(x,z)};","const r=RF.q(x,z);return r.sd<.3?r.y:hTal(x,z)},hTal=(x,z)=>{const h=hAt(x,z),t=O_.talus?O_.talus(x,z):h;return t>h?t:h};")
R("O.ete=()=>ETE.value>.5;","O_.talus=O.talus;O.ete=()=>ETE.value>.5;")
R("t=[x,hAt(x,z)-.25,z,h,rnd()*6.283,wd,la]","t=[x,hTal(x,z)-.25,z,h,rnd()*6.283,wd,la]")
R("l.push([d,[X,hAt(X,Z)-.25,Z,w[i+2]","l.push([d,[X,hTal(X,Z)-.25,Z,w[i+2]")
R("decorEte({J:EJ,hAt,surf","decorEte({J:EJ,hAt:hTal,surf")
open(p,'w',encoding='utf8').write(s)
