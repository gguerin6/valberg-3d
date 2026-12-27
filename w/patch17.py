# lot 4 : ski, snowboard, bosses, snowpark, slalom, skieurs, files et télésièges occupés
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("tx,paintG,DIF,COL,litAt,ui:{","tx,paintG,DIF,COL,litAt,shade,W,H,mobile,ui:{")
R("const goSki=(x,z,yaw,n)=>","G.hiver.push(ski.GL.G);O.mobiles=movers;const jeuSki=k=>{if(ETE.value)return;endRide();fly=null;ctl.enabled=false;ski.jeu(k)};const goSki=(x,z,yaw,n)=>")
R("$('skt').hidden=!tu;","$('skt').hidden=!tu&&m!=='ski';if(m==='ski')$('skt').textContent='Figure';")
R("moveLifts(T0);cam.updateMatrixWorld();","moveLifts(T0);if(!saison){const p=ski.on?ski:ctl.target,b=ski.on||cam.position.y-ctl.target.y<420;if(b)ski.GL.files(T0,p);if(!ski.on&&b)ski.GL.autres(Math.min(dt,.05),Object.assign(VUE_,{x:p.x,y:p.y,z:p.z}))}else ski.GL.cache();if(saison)ski.F.vide(1);cam.updateMatrixWorld();ski.F.fin();")
R("let last=performance.now(),T0=0;","const VUE_={vx:0,vz:0,t:9,mode:'vue'};let last=performance.now(),T0=0;")
R("]:[...dh.map(r=>","]:[...[['slalom','Slalom chronométré','Stade KL'],['park','Snowpark, trois tremplins','Dreccia'],['bosses','Champ de bosses','La Noire']].filter(j=>ski.GL.J[j[0]]).map(([k,n,s])=>({n,c:'#7a3fd0',s,k:'jeu ski snowboard figures '+s,f:()=>jeuSki(k),o:-1})),{n:REG.gli?'Repasser à skis':'Passer en snowboard',c:'#7a3fd0',s:REG.gli?'snowboard en cours':'skis en cours',k:'snowboard ski',f:()=>{$('rgli').children[REG.gli?0:1].click();liste()},o:-2},...dh.map(r=>")
R("{const l=D.can.map(c=>P(...c)).filter(c=>inside(...c,20)),","{const l=O.canons=D.can.map(c=>P(...c)).filter(c=>inside(...c,20)),")
open(p,'w',encoding='utf8').write(s)
