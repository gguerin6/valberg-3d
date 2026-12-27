# lot 3 : circulation sur tout le réseau, en toute saison
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{maison}from'./maison.js';","import{maison}from'./maison.js';import{reseau}from'./reseau.js';import{makeTrafic}from'./trafic.js';")
R("for(const s of parkSpots)cars.push(s);","O.libres=[];parkSpots.forEach((s,i)=>{if(i%7===3)O.libres.push({x:s[0][0],z:s[0][1],a:s[1],pris:0});else cars.push(s)});")
R("if(saison&&ski.MO)cam.position.y-ctl.target.y<450?ski.MO.circule(dt,0,ctl.target):ski.MO.TK.cache();","if(!ski.on&&TRA)cam.position.y-ctl.target.y<450?TRA.maj(dt,ctl.target,ski.pietons,null,null,saison):TRA.cache();")
R("IMG:{mo,env},ren,","IMG:{mo,env},NET,TRA,ren,")
R('let MAI=null;','let MAI=null,NET=null,TRA=null;')
i=s.index("window.__v={MAI,");s=s[:i]+"NET=reseau({RF,RN});TRA=ski.TRA=makeTrafic({sc,paintG,surf,mobile,O,NET,places:O.libres});"+s[i:]
R("window.__v={MAI,","window.__v={MAI,NET,TRA,")
open(p,'w',encoding='utf8').write(s)
