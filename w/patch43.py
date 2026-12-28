# parvis et parkings goudronnés, places marquées et voitures garées (parvis.js)
q='v8/roadmesh.js';t=open(q,encoding='utf8').read().replace('vR.w','max(vR.w,0.)');open(q,'w',encoding='utf8',newline='\n').write(t)
def r(p,*l):
    s=open(p,encoding='utf8').read()
    for a,b in l:assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='\n').write(s)
r('v8/roads.js',("import{devant}from'./devant.js';","import{devant}from'./devant.js';import{PARVIS}from'./parvis.js';"),("lots=[...PARK.map(r=>({r})),","lots=[...PARK.map(r=>({r})),...PARVIS.map(r=>({r,pv:1})),"),
 # sr : distance aux seules chaussées, sans les parvis (mobilier, glissières, lampadaires et panneaux restent au bord de la route) ; le parvis rejoint la chaussée quand il en est à moins de 2 m
 ("const Q={sd:1e3,","const Q={sr:1e3,sd:1e3,"),("Q.sd=1e3;","Q.sd=Q.sr=1e3;"),
 ("  if(m)for(const i of m){const v=lsd(lots[i],x,z),","  let sr=tot;if(m)for(const i of m){const pv=lots[i].pv,v=lsd(lots[i],x,z)-(pv?2*Math.max(0,Math.min(1,1-(bd-Bh)/2.5)):0),"),
 ("tot=tot>900?v:smin(tot,v,2.5);sw+=w;sy+=w*lots[i].f(x,z);if(v<0","tot=tot>900?v:smin(tot,v,2.5);if(!pv)sr=sr>900?v:smin(sr,v,2.5);sw+=w;sy+=w*lots[i].f(x,z);if(!pv&&v<0"),
 ("Q.sd=tot;","Q.sd=tot;Q.sr=sr;"),
 (" const near=(x,z)=>{"," const pv=(x,z)=>{const m=lm.get(Math.floor((z+H/2)/HS)*HN+Math.floor((x+W/2)/HS));return!!m&&m.some(i=>lots[i].pv&&lsd(lots[i],x,z)<3)};\n const near=(x,z)=>{"),("return{q,grade,","return{q,pv,grade,"))
r('v8/roadmesh.js',("t.aR.push(...a);","t.aR.push(RF.pv(x,z)?Math.min(a[0],1.2):a[0],a[1],a[2],a[3]>.02||!RF.pv(x,z)?a[3]:-1);"),
 # vR.w négatif : parvis ; au-delà du bord de la chaussée, même enrobé que les parkings au lieu de l'accotement
 ("lot=1.-smoothstep(.2,1.1,W);","lot=max(1.-smoothstep(.2,1.1,W),clamp(-vR.w*1.5,0.,1.)*smoothstep(-.15,.15,al-hr));"),("if(W<.9&&dd","if((W<.9||lot>.9)&&dd"),("if(q(X,Z).sd<1||inQ(X,Z,0)||bd(X,Z)<1.2","if(q(X,Z).sr<1||inQ(X,Z,0)||bd(X,Z)<1.2"),("if(r.sd<.45||inQ(X,Z,0)","if(r.sr<.45||inQ(X,Z,0)"),(" // lignes de stop relevées\n"," for(const l of TRAITS)if(l.every(p=>q(p[0],p[1]).sd<-.1))strip(l,.11);\n // lignes de stop relevées\n"),("\nexport function buildRoads(","\nimport{TRAITS}from'./parvis.js';\nexport function buildRoads("))
r('v8/app.js',("import{POI,SPORT,PLACE}from'./places.js';","import{POI,SPORT,PLACE}from'./places.js';import{GAREES}from'./parvis.js';")," O.libres=[];parkSpots.forEach(".join(['','']) and (" O.libres=[];parkSpots.forEach("," cars.push(...GAREES);O.libres=[];parkSpots.forEach("))
