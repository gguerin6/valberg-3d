# modèles d'Astra : télésièges, canons, balises, jalons, rochers, épicéas morts, fourgon garé (astra.js)
def ouvre(q):
    global p,s
    p=q;s=open(p,encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(p,s.count(a),a[:80]);s=s.replace(a,b)
def ligne(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index('\n',i);s=s[:i]+b+s[j:]
def ferme():open(p,'w',encoding='utf8').write(s)
ouvre('v8/app.js')
r("import{pris}from'./urbain.js';","import{pris}from'./urbain.js';import{sieges,canons,balises,jalons,sauvage,rails}from'./astra.js';import{pistesDonnees}from'./sols.js';" if 'pistesDonnees' not in s else "import{pris}from'./urbain.js';import{sieges,canons,balises,jalons,sauvage,rails}from'./astra.js';")
r("/* jalons de piste, tous les 45 m de chaque côté */","""O.PV=modeles({J:IMG.aj,B:IMG.ab,I:{vc:IMG.avc,vn:IMG.avn,vm:IMG.avm,mc:IMG.amc,mn:IMG.amn,mm:IMG.amm,as:Object.fromEntries([...'srga'].flatMap(f=>[...'cnm'].map(q=>[f+q,IMG['a'+f+q]])))},mobile});const GAS={h:new T.Group(),t:new T.Group()};G.deco.add(GAS.h,GAS.t);G.hiver.push(GAS.h);
/* jalons de piste, tous les 45 m de chaque côté */""")
r("(by[COL[r.dif]||'#777']??=[]).push([x,z])","(by[COL[r.dif]||'#777']??=[]).push([x,z,Math.atan2(a[0]-b[0],a[1]-b[1])])")
ligne(" for(const[c,l]of Object.entries(by)){"," {const l=[];for(const[c,q]of Object.entries(by))for(const e of q){rnd();l.push([...e,c])}balises({PV:O.PV,hAt},l,GAS.h)}}")
i=s.index("{const l=O.canons=");j=s.index('\n',i);s=s[:i]+"{const l=O.canons=D.can.map(c=>P(...c)).filter(c=>inside(...c,20));l.forEach(()=>rnd());canons({PV:O.PV,O,hAt},l,GAS.t)}"+s[j:]
i=s.index("{const PV=O.PV=modeles(");j=s.index(",pal=[",i);s=s[:i]+"{const PV=O.PV"+s[j:]
r("VG={citadine:[],suv:[],break:[]}","VG={citadine:[],suv:[],break:[],fourgon:[]}")
r("h>.25&&h<.45?'break':'citadine'","h>.25&&h<.45?'break':h>.45&&h<.50?'fourgon':'citadine'")
r("const co=new T.Color(pal[rnd()*pal.length|0]);","const co=new T.Color(pal[rnd()*pal.length|0]);if(k==='fourgon'&&h<.485)co.set('#f0f1f0');")
r(" const cnt={chair:[],tow:[],cabin:[]};"," const cnt={chair:[],tow:[],cabin:[]},TS=O.TS=sieges({PV:O.PV,O,hAt,cam,S:()=>O.SK,ETE});")
r("    let m=[paintG(new T.CylinderGeometry(big?.32:.14","    if(isC){TS.appui({pts,i,a,sg,off,ko:ko[i?1:0],ouv:/Croix du Sapet|Les Éguilles/.test(L.n)});return}\n    let m=[paintG(new T.CylinderGeometry(big?.32:.14")
r(" if(parts.length){const m=new T.Mesh(mergeGeometries(parts),mat)"," for(const[x,y,z,a,w,l]of TS.socle)parts.push(box(w,2.2,l,0,-1.08,0,'#9b9a96').rotateY(a).translate(x,y,z));\n if(parts.length){const m=new T.Mesh(mergeGeometries(parts),mat)")
r("for(const[k,g]of[['chair',chair],['tow',tow]","if(cnt.chair.length){TS.fin(cnt.chair,G.lifts);G.hiver.push(TS.hiv);movers.push([null,cnt.chair])}for(const[k,g]of[['tow',tow]")
r("for(const[m,a]of movers){a.forEach((c,i)=>{","for(const[m,a]of movers){if(!m)O.TS.debut();a.forEach((c,i)=>{")
r("dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix)});m.instanceMatrix.needsUpdate=true}dummy.rotation.set(0,0,0,'XYZ')}","dummy.updateMatrix();m?m.setMatrixAt(i,dummy.matrix):O.TS.met(i,dummy.matrix)});m?m.instanceMatrix.needsUpdate=true:O.TS.fini(t)}dummy.rotation.set(0,0,0,'XYZ')}")
r("G.hiver.push(ski.GL.G);","O.SK=ski;G.hiver.push(ski.GL.G);")
r("/* ---------- étiquettes ---------- */","jalons({PV:O.PV},O.jal,GAS.h);rails({PV:O.PV},O.rails,GAS.t);sauvage({PV:O.PV,O,hAt,inside,wood,W,H,sd:(x,z)=>RF.q(x,z).sd,evite:[...O.runs.map(r=>r.l),...O.lifts.map(l=>l.l),...IMG.ej.vtt.map(v=>v.l),...IMG.ej.luge,...pistesDonnees().map(q=>q.l)]},GAS.t);\n/* ---------- étiquettes ---------- */")
r("for(const k of['nx','nz',","for(const f of'srga')for(const q of'cnm')delete IMG['a'+f+q];for(const k of['nx','nz',")
ferme()
ouvre('v8/roadmesh.js')
ligne(" inst(mergeGeometries([paintG(new T.CylinderGeometry(.035,.045,2.5,6)"," O.jal=sticks;")
ferme()
