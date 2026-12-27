# lot 1 : personnage d'un seul tenant, écran de réglages, manette, qualité adaptée à la machine
def charge(p):
    return open(p,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=charge(p)
R("picture,gray}from'./data.js'","picture,gray}from'./data.js';import{REG,touche,nomTouche,qualite,manette,ecran}from'./reglages.js'")
R("makeSki({NE,","makeSki({CP:IMG.cp.d,NE,")
R("ui:{pied(){","ui:{vib(f,d){PAD&&PAD.vibre(f,d)},pied(){")
R("const SU=$('ski');let sayT=0;","const SU=$('ski');let sayT=0,PAD=null;")
R("say(t,d=2200){","say(t,d=2200){if(!REG.con&&d>4e3)return;")
R("$('sks').onclick=()=>{$('sks').textContent=ski.mute()?'Son':'Son coupé'};","$('sks').onclick=$('regb').onclick=()=>ECR.bascule();")
R("'Z avancer, S freiner, clic droit + souris (ou Q et D) pour tourner, espace sauter'","`${nomTouche(REG.tou.u)} avancer, ${nomTouche(REG.tou.b)} freiner, clic droit + souris (ou ${nomTouche(REG.tou.l)} et ${nomTouche(REG.tou.r)}) pour tourner, ${nomTouche(REG.tou.j).toLowerCase()} sauter`")
R("'À l’arrêt : maintiens Z'","`À l’arrêt : maintiens ${nomTouche(REG.tou.u)}`")
i=s.index("const KK={z:'u'");j=s.index("addEventListener('keydown',e=>{if(e.key==='Escape')",i)
s=s[:i]+"""const KK={z:'u',q:'l',s:'b',d:'r'};
for(const[t,v]of[['keydown',1],['keyup',0]])addEventListener(t,e=>{if(!ski.on||REG.pause)return;const k=touche(e.code)||!e.code&&KK[e.key?.toLowerCase()];if(!k||e.ctrlKey&&e.code!=='ControlLeft'||e.metaKey)return;if(e.target.tagName==='BUTTON'&&k==='j')e.target.blur();if(k==='c'||k==='n'){if(v&&!e.repeat)k==='c'?$('skc').click():ski.again();return}e.preventDefault();if(k!=='j'||v&&!e.repeat)ski.key(k,v);if(k==='j')ski.key('h',v)});
"""+s[j:]
R("addEventListener('keydown',e=>{if(e.key==='Escape'){","addEventListener('keydown',e=>{if(e.key==='Escape'&&!REG.pause){")
# réglages, manette, netteté
R("addEventListener('resize',size);size();","addEventListener('resize',size);size();const QU=qualite({mobile,pr:v=>{PRs=v;size()},ao:v=>post.ao&&post.ao(v)});PAD=manette({ski,clic:i=>{const b=$(i);if(!b.hidden)b.click()},menu:()=>ECR.bascule()});ECR=ecran({$,ski,Q:QU,pad:PAD,mobile});if(REG.q!=='auto')QU.mode();")
R("const post=makePost(","let ECR=null;const post=makePost(")
R("else if(ski.on)ski.step(dt);else{if(fly)","else if(ski.on){if(!REG.pause)ski.step(dt)}else{if(fly)")
i=s.index("let fa=0,fc=0;const loop=");j=s.index("requestAnimationFrame(loop)};loop();",i)
s=s[:i]+"""const loop=()=>{const n=performance.now(),e=n-last;if(document.visibilityState==='visible')QU.mesure(e,n);PAD.pas(Math.min(.05,e/1000));frame(n,Math.min(.05,e/1000));last=n;if(!window.__stop)"""+s[j:]
R("window.__v={ski,","window.__v={REG,QU,PAD,ski,")
open(p,'w',encoding='utf8').write(s)
p='./v8/gfx.js';s=charge(p)
R("  return{render(){const au=","  let aoV=1,aoN=0;const cb=new T.Color();\n  return{ao(v){aoV=v;aoN=0},render(){const au=")
R("     run(mA,ao);mB","     if(aoV)run(mA,ao);else if(!aoN){aoN=1;ren.getClearColor(cb);const a=ren.getClearAlpha();ren.setRenderTarget(ao);ren.setClearColor('#fff',1);ren.clear();ren.setClearColor(cb,a)}mB")
R("size(w,h,p){const W=","size(w,h,p){aoN=0;const W=")
open(p,'w',encoding='utf8').write(s)
