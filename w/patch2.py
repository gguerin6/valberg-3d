p='./v8/app.js';s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rep("import{field}from'./roads.js';","import{field}from'./roads.js';import{makeSki}from'./ski.js';")
# altitude exactement sur les triangles affichés
i=s.index("const hRaw=(x,z)=>");j=s.index("/* le terrain est terrassé")
s=s[:i]+"""const tri=(a,b,c,d,s,t)=>s+t<1?a+(b-a)*s+(c-a)*t:d+(c-d)*(1-s)+(b-d)*(1-t);
const hRaw=(x,z)=>{for(const p of PA)if(x>=p.x0&&x<=p.x1&&z>=p.z0&&z<=p.z1){const u=Math.min(p.w-1.001,(x-p.x0)/p.dx),v=Math.min(p.h-1.001,(z-p.z0)/p.dz),a=u|0,b=v|0,q=b*p.w+a;return tri(p.z[q],p.z[q+1],p.z[q+p.w],p.z[q+p.w+1],u-a,v-b)}
 const u=Math.min(NX-1.001,Math.max(0,(x+W/2)/W*NX-.5)),v=Math.min(NY-1.001,Math.max(0,(z+H/2)/H*NY-.5)),a=u|0,b=v|0,s=u-a,t=v-b,q=b*NX+a;
 if(FI[q]){const U=s*3,V=t*3,i=U|0,j=V|0,o=(FI[q]-1)*16+j*4+i;return tri(FZ[o],FZ[o+1],FZ[o+4],FZ[o+5],U-i,V-j)}
 return tri(Z[q],Z[q+1],Z[q+NX],Z[q+NX+1],s,t)};
"""+s[j:]
rep("const TR=makeTrees(ren,tx,{uC},LYR);let refresh=()=>{};","const TR=makeTrees(ren,tx,{uC},LYR);let refresh=()=>{},TG=null;")
rep("O.nT=nT;const c=new T.Color()","O.nT=nT;TG={grid,GS,key};const c=new T.Color()")
rep("if(showLab&&!ride){","if(showLab&&!ride&&!ski.on){")
# zoom
rep("ctl.minDistance=25;","ctl.minDistance=2.5;ctl.zoomSpeed=1.3;")
rep("let fly=null,ride=null;","let fly=null,ride=null;const zoom=k=>{const t=ctl.target,b=fly?fly.p:cam.position,o=fly?fly.t:t,d=b.clone().sub(o);d.setLength(Math.min(ctl.maxDistance,Math.max(3,d.length()*k)));fly={a:cam.position.clone(),b:t.clone(),t:o.clone(),p:o.clone().add(d),s:performance.now(),T:420}};$('zp').onclick=()=>zoom(.5);$('zm').onclick=()=>zoom(2);")
rep("(now-fly.s)/1600","(now-fly.s)/(fly.T||1600)")
rep("ctl.update();if(inside(cam.position.x,cam.position.z)){const m=hAt(cam.position.x,cam.position.z)+4;","if(!fly){const y=(surf(ctl.target.x,ctl.target.z)-ctl.target.y)*Math.min(1,dt*8);ctl.target.y+=y;cam.position.y+=y}ctl.update();if(inside(cam.position.x,cam.position.z)){const m=surf(cam.position.x,cam.position.z)+Math.min(4,1.1+cam.position.distanceTo(ctl.target)*.03);")
# ski
rep("$('stop').onclick=endRide;addEventListener('keydown',e=>{if(e.key==='Escape')endRide()});","""
const SU=$('ski');let sayT=0;const ski=makeSki({sc,cam,surf,hAt,inside,...TG,O,inP:RF.inP,tx,paintG,DIF,COL,litAt,ui:{show(v){SU.hidden=!v;$('panel').hidden=v;$('nav').hidden=v;document.body.classList.toggle('skiing',v);if(v&&!mobile)this.say('← → tourner, ↓ freiner, ↑ pousser, espace sauter',6e3);else if(v)this.say('Glisse le doigt à gauche ou à droite pour tourner',5e3)},
 say(t,d=2200){$('skmsg').textContent=t;$('skmsg').hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>$('skmsg').hidden=true,d)},
 info(i){$('skv').textContent=Math.round(i.v);$('skn').textContent=i.name;$('skd').textContent=`${i.dif?'Piste '+i.dif+', ':''}${Math.round(i.y)} m, −${Math.round(i.down)} m`;$('ski').style.setProperty('--c',i.color);const l=$('sklift');l.hidden=!i.lift;if(i.lift)l.textContent='Prendre '+(i.lift.n||'la remontée');if(i.stuck&&!i.lift&&$('skmsg').hidden)this.say(mobile?'À l’arrêt : maintiens Pousser':'À l’arrêt : maintiens ↑ pour pousser',1500)}}});
const goSki=(x,z,yaw,n)=>{endRide();fly=null;ctl.enabled=false;ski.start(x,z,yaw,n)};
const skiRun=r=>{let k=0,m=-1e9;r.l.slice(0,-1).forEach((p,i)=>{const h=hAt(...p);if(h>m+1){m=h;k=i}});const a=r.l[k],b=r.l[k+1];goSki(a[0],a[1],Math.atan2(b[0]-a[0],b[1]-a[1]),r.name)};
const endSki=()=>{if(!ski.on)return;const{x,z,ca}=ski;ski.stop();ctl.enabled=true;cam.up.set(0,1,0);cam.fov=46;cam.updateProjectionMatrix();ctl.target.set(x,surf(x,z),z);goto(x,z,160,(ca||0)+Math.PI,.4)};
$('stop').onclick=endRide;$('skq').onclick=endSki;$('skr').onclick=()=>ski.again();$('skc').onclick=()=>{ski.first=!ski.first;$('skc').textContent=ski.first?'Vue de dos':'Vue skieur'};$('sklift').onclick=()=>ski.takeLift();
// départ : la piste la plus proche du centre de la vue, sinon tout droit dans la pente
$('go').onclick=()=>{const t=ctl.target,d=cam.position.distanceTo(t);if(d<900&&hAt(t.x,t.z)>1250)return goSki(t.x,t.z);let b=null,bd=1e9;for(const r of dh)if(r.len>400){const e=Math.hypot(r.l[0][0]-t.x,r.l[0][1]-t.z);if(e<bd){bd=e;b=r}}if(b)skiRun(b)};
const KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'b',KeyS:'b',Space:'j'};
for(const[t,v]of[['keydown',1],['keyup',0]])addEventListener(t,e=>{if(!ski.on)return;if(e.target.tagName==='BUTTON'&&e.code==='Space')e.target.blur();const k=KM[e.code];if(k){e.preventDefault();if(k!=='j'||v&&!e.repeat)ski.key(k,v)}else if(v&&e.code==='KeyC')$('skc').click();else if(v&&e.code==='KeyR')ski.again()});
addEventListener('keydown',e=>{if(e.key==='Escape'){endRide();endSki()}});addEventListener('blur',()=>{for(const k of'lrub')ski.key(k,0)});
for(const[i,k]of[['skb','b'],['sku','u'],['skj','j']]){const b=$(i);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);ski.key(k,1)};b.onpointerup=b.onpointercancel=()=>k!=='j'&&ski.key(k,0);b.oncontextmenu=e=>e.preventDefault()}
{let id=null,x0=0;const c=ren.domElement;c.addEventListener('pointerdown',e=>{if(ski.on&&id===null){id=e.pointerId;x0=e.clientX;c.setPointerCapture(id)}});c.addEventListener('pointermove',e=>{if(e.pointerId===id)ski.touch=Math.max(-1,Math.min(1,(e.clientX-x0)/70))});for(const t of['pointerup','pointercancel'])c.addEventListener(t,e=>{if(e.pointerId===id){id=null;ski.touch=0}})}""")
rep("function startRide(r){","function startRide(r){if(ski.on)ski.stop();")
rep("f:()=>startRide(r)","f:()=>skiRun(r)")
rep("if(ride)rideStep(dt);else{if(fly)","if(ride)rideStep(dt);else if(ski.on)ski.step(dt);else{if(fly)")
rep("refresh(ride||cam.position.distanceTo(ctl.target)>2500?cam.position.x:","const im=ride||ski.on;{const d=cam.position.distanceTo(ctl.target),n=im?(ski.on&&!ski.first?.9:.5):Math.min(2.4,Math.max(.3,d*.02));if(Math.abs(cam.near-n)>n*.08){cam.near=n;cam.updateProjectionMatrix()}}refresh(im||cam.position.distanceTo(ctl.target)>2500?cam.position.x:")
rep("ride||cam.position.distanceTo(ctl.target)>2500?cam.position.z:","im||cam.position.distanceTo(ctl.target)>2500?cam.position.z:")
rep("if(ride){cam.getWorldDirection(tv);tv.multiplyScalar(110).add(cam.position);lightTo(tv,170,1)}","if(im){cam.getWorldDirection(tv);tv.multiplyScalar(ride?110:62).add(cam.position);lightTo(tv,ride?170:90,1)}")
rep("Math.min(1100,Math.max(120,d*.75))","Math.min(1100,Math.max(40,d*.9))")
rep("ph=on=>{","ph=on=>{$('nav').hidden=on;")
rep("window.__v={","window.__v={ski,skiRun,goSki,endSki,zoom,surf,")
open(p,'w').write(s)
h=open('./v8/shell.html').read()
if 'id="ski"' not in h:
    h=h.replace('</style>','''
#nav{position:fixed;right:12px;bottom:44px;z-index:2;display:flex;flex-direction:column;gap:8px;align-items:flex-end}#nav button{background:#fffffff2;border-radius:8px;min-width:48px;height:48px;text-align:center;font-size:26px;font-weight:600;line-height:1}#nav #go{background:#c8202c;color:#fff;font-size:18px;font-weight:700;padding:0 22px}
.skiing #credit{display:none}#ski{position:fixed;inset:0;z-index:2;pointer-events:none;--c:#777}#ski button{pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
#sktop{position:absolute;left:12px;top:12px;display:flex;align-items:center;gap:14px;background:#14273de6;color:#fff;border-radius:10px;padding:8px 18px 8px 14px;border-left:10px solid var(--c)}#sktop strong{font-size:40px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;min-width:1.7em;text-align:right}#sktop b{display:block;font-size:17px;line-height:1.2}#sktop small{font-size:14px;color:#cfdbe8}
#skact{position:absolute;right:12px;top:12px;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}#sklift{position:absolute;left:50%;transform:translateX(-50%);bottom:24px;background:#ffd23f;color:#14273d;font-weight:700;border-radius:8px;padding:0 18px;height:50px;white-space:nowrap;max-width:60vw;overflow:hidden;text-overflow:ellipsis}
#skmsg{position:absolute;left:50%;top:24%;transform:translateX(-50%);background:#14273dcc;color:#fff;font-weight:600;border-radius:8px;padding:8px 16px;width:max-content;max-width:88vw;text-align:center}
#skpad button{position:absolute;bottom:24px;width:84px;height:84px;border-radius:50%;background:#ffffffd9;font-weight:700;text-align:center;font-size:15px}#skb{left:16px}#sku{right:16px}#skpad #skj{right:22px;bottom:122px;width:70px;height:70px}
@media(hover:hover) and (pointer:fine){#skpad{display:none}}@media(max-width:640px){#skact{top:92px}#sktop{right:12px}#sklift{bottom:118px;max-width:52vw}}</style>''')
    h=h.replace('<div id="credit">','''<div id="nav"><button id="zp" aria-label="Zoomer">+</button><button id="zm" aria-label="Dézoomer">−</button><button id="go">Skier</button></div>
<div id="ski" hidden><div id="sktop"><strong id="skv">0</strong><div><b id="skn"></b><small id="skd"></small></div></div><div id="skact"><button class="act alt" id="skc">Vue skieur</button><button class="act alt" id="skr">Recommencer</button><button class="act" id="skq">Quitter</button></div><p id="skmsg" role="status" hidden></p><button id="sklift" hidden></button><div id="skpad"><button id="skb">Freiner</button><button id="sku">Pousser</button><button id="skj">Sauter</button></div></div>
<div id="credit">''',1)
    h=h.replace('On se déplace sur la carte, on cherche une piste dans la liste et on la descend à skis.','On zoome jusqu’au sol, on choisit une piste ou un point de la carte et on la descend soi-même à skis, puis on reprend une remontée.')
    open('./v8/shell.html','w').write(h)
