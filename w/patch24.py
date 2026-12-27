# modèles d'Astra : voitures garées, circulation, bancs, corbeilles (modeles.js, données faites par modeles.py)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("import{allege,libere,majZones}from'./allege.js';","import{allege,libere,majZones}from'./allege.js';import{modeles,GAB}from'./modeles.js';")
# voitures garées : mêmes places, mêmes tirages ; un quart de SUV, jamais autour du 1798, un cinquième de breaks
i=s.index(" {const loft=(S,N,c)=>{if(mobile)N=N>>1;");f="O.nCars=cars.length;O.voit=cars}";j=s.index(f,i)+len(f)
s=s[:i]+""" {const PV=O.PV=modeles({J:IMG.aj,B:IMG.ab,I:{vc:IMG.avc,vn:IMG.avn,vm:IMG.avm,mc:IMG.amc,mn:IMG.amn,mm:IMG.amm},mobile}),pal=['#e4e5e4','#c9ccce','#e9e9e6','#8c9297','#70767b','#3a4046','#7d1f1c','#2f4d78','#dfe0de','#4b5157','#a9adb1'],VG={citadine:[],suv:[],break:[]},g=new T.Group();
  cars.forEach(c=>{const[p,a]=c,h=Math.abs(Math.sin(p[0]*12.9898+p[1]*78.233)*43758.5453)%1,k=h<.25&&Math.hypot(p[0]-1505,p[1]+1000)>170?'suv':h>.25&&h<.45?'break':'citadine',e=PV.J[k].e,v=PV.J[k].v,sn=Math.sin(a),cs=Math.cos(a),q=(u,w)=>surf(p[0]+cs*u+sn*w,p[1]-sn*u+cs*w),A=q(v,e),B=q(-v,e),C=q(v,-e),E=q(-v,-e);c[2]=GAB[k];dummy.position.set(p[0],(A+B+C+E)/4+.012,p[1]);dummy.rotation.set(-Math.atan2((A+B-C-E)/2,2*e),a,Math.atan2((A+C-B-E)/2,2*v),'YXZ');dummy.scale.setScalar(1);dummy.updateMatrix();const co=new T.Color(pal[rnd()*pal.length|0]);VG[k].push({m:dummy.matrix.clone(),c:co,e:rnd()<.55?1:.08+h*.5})});dummy.rotation.order='XYZ';
  for(const k in VG)PV.semis(k,VG[k],g,{fin:mobile?900:1500});G.deco.add(g);G.cars=[g];O.nCars=cars.length;O.voit=cars}"""+s[j:]
R("majZones(cam,ren.domElement.height);","majZones(cam,ren.domElement.height);O.PV.maj(cam);")
R("mobilier({sc:G.builds,surf,RF,paintG,mobile})","mobilier({sc:G.builds,surf,RF,paintG,mobile,PV:O.PV})")
R("makeTrafic({sc,paintG,surf,mobile,O,NET,places:O.libres})","makeTrafic({sc,paintG,surf,mobile,O,NET,places:O.libres,PV:O.PV,cam})")
R("'z5','far','plan'])delete IMG[k]","'z5','far','plan','aj','ab','avc','avn','avm','amc','amn','amm'])delete IMG[k]")
open(p,'w',encoding='utf8').write(s)
