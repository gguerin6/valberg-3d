// Réglages enregistrés sur l'appareil, écran de réglages, manette de jeu, qualité d'image adaptée à la machine
const DEF={q:'auto',sou:1,inv:0,vit:1,sec:1,ass:1,con:1,aide:0,boite:0,gli:0,nei:0,fan:1,vol:.8,tou:{u:'KeyW',b:'KeyS',l:'KeyA',r:'KeyD',j:'Space',t:'ShiftLeft',c:'KeyC',n:'KeyR',p:'KeyE',q:'KeyQ',f:'KeyX'}},CLE='valberg.reglages',cl=(v,a,b)=>Math.max(a,Math.min(b,v)),copie=o=>JSON.parse(JSON.stringify(o));
export const REG=copie(DEF);REG.pause=0;REG.heu=-1;REG.met=0;REG.sai=0;REG.tps=0;
try{const v=JSON.parse(localStorage.getItem(CLE)||'{}');for(const k in DEF)if(k!=='tou'&&typeof v[k]===typeof DEF[k]&&(k!=='q'||['auto','fluide','moyenne','fine'].includes(v.q)))REG[k]=v[k];for(const k in DEF.tou)if(typeof v.tou?.[k]==='string')REG.tou[k]=v.tou[k]}catch{}
const garde=()=>{const o={};for(const k in DEF)o[k]=REG[k];try{localStorage.setItem(CLE,JSON.stringify(o))}catch{}};
/* ---------- touches ---------- */
const FIXE={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'b',ShiftRight:'t'};
export const touche=c=>{for(const k in REG.tou)if(REG.tou[k]===c)return k;return FIXE[c]};
let plan=null;try{navigator.keyboard?.getLayoutMap?.().then(m=>{plan=m}).catch(()=>{})}catch{}
const FR={KeyW:'Z',KeyA:'Q',KeyZ:'W',KeyQ:'A',Semicolon:'M'},NOM={Space:'Espace',ShiftLeft:'Maj',ShiftRight:'Maj droite',ControlLeft:'Ctrl',AltLeft:'Alt',Enter:'Entrée',Tab:'Tab',Backspace:'Retour'};
export const nomTouche=c=>NOM[c]||(plan?.get(c)||(/^fr/i.test(navigator.language||'')&&FR[c])||c.replace(/^(Key|Digit|Numpad)/,'')).toUpperCase();
/* ---------- qualité : netteté de l'image réglée sur la fluidité mesurée ---------- */
export function qualite({mobile,pr,ao,eco}){const max=Math.min(devicePixelRatio||1,2),haut=Math.min(max,mobile?.8:.7),bas=mobile?haut:Math.min(max,.5),cible=mobile?36:20.5,Q={pr:max,ips:0,ao:1,eco:0};let min=haut,W=[],calme=0,plafond=max,bloc=0,av=null,vains=0,T0=0,tb=0;
 const met=(p,o=1)=>{p=cl(p,min,max);if(Math.abs(p-Q.pr)>.01){Q.pr=p;pr(p)}if(o!==Q.ao){Q.ao=o;ao(o)}W=[]};
 const palier=n=>{if(n===Q.eco)return;Q.eco=n;min=n>1?bas:haut;eco&&eco(n);W=[]};
 // après un décrochage : départ à mi-netteté, la mesure remonte si tout va bien
 Q.leger=()=>{if(REG.q!=='auto')return;plafond=Math.max(min,max*.7);palier(1);met(plafond,1);tb=performance.now()};
 Q.mode=()=>{calme=vains=bloc=0;av=null;plafond=max;palier(REG.q==='fluide'?1:0);met(REG.q==='fluide'?max*.55:REG.q==='moyenne'?max*.78:max,REG.q==='fluide'?0:1)};
 Q.mesure=(ms,now)=>{if(ms>400){W=[];return}T0||=now;W.push(ms);if(W.length<50)return;const m=[...W].sort((a,b)=>a-b)[25];W=[];Q.ips=Math.round(1000/m);if(REG.q!=='auto'||now-T0<2500||now<bloc)return;
  if(m>cible){calme=0;tb=now;if(!mobile&&!Q.eco)return palier(1);av??={m,p:Q.pr};
   if(Q.pr>min+.01||Q.ao){if(Q.pr>min+.01){plafond=Math.max(min,Q.pr*.97);return met(Q.pr*.84,Q.eco>1?0:1)}return met(min,0)}
   if(!mobile&&Q.eco<2&&m>27&&m<av.m*.90){return palier(2)}
   // au plus bas sans aucun gain : la carte graphique n'est pas en cause, on rend l'image nette
   if(m>av.m*.90){const p=av.p;bloc=now+45e3*2**Math.min(4,vains++);av=null;palier(1);plafond=max;met(p,1)}}
  else{av=null;if(m<cible*.88&&++calme>=5){calme=0;if(Q.eco>1){if(now-tb>3e4&&Q.pr>=haut-.01){palier(1);met(Q.pr,0)}else if(Q.pr<haut-.01)met(Math.min(haut,Q.pr*1.10),0)}else if(!Q.ao){if(now-tb>6e4)met(Q.pr,1)}else if(Q.pr<Math.min(max,plafond)-.01)met(Math.min(plafond,Q.pr*1.10),1);else if(plafond<max&&now-tb>3e4)plafond=Math.min(max,plafond*1.04)}}};
 return Q}
/* ---------- manette (disposition standard) ---------- */
export function manette({ski,clic,menu}){const E=[],P={on:false,nom:''},z=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;let sens=0,mien={};
 const cles=(k,v)=>{v=v?1:0;if(!!mien[k]===!!v)return;mien[k]=v;ski.key(k,v);if(k==='j')ski.key('h',v)};
 const visibles=()=>{const R=document.getElementById('regl'),M=document.getElementById('menu'),z=!R.hidden?R:!M.hidden?M:document.getElementById('nav');return[...z.querySelectorAll('button,input,select')].filter(e=>!e.disabled&&e.offsetParent!==null)};
 P.vibre=(f,d)=>{if(!P.on||!REG.sec)return;try{P.g?.vibrationActuator?.playEffect?.('dual-rumble',{duration:d,strongMagnitude:cl(f,0,1),weakMagnitude:cl(f*.7,0,1)})?.catch?.(()=>{})}catch{}};
 P.pas=dt=>{let g=null;try{for(const q of navigator.getGamepads?.()||[])if(q&&q.connected&&q.mapping==='standard'){g=q;break}}catch{}
  if(!g){if(P.on){P.on=false;P.g=null;ski.touch=ski.ga=ski.fa=0;for(const k in mien)cles(k,0);ski.orbite(0,0,1);if(ski.pied)ski.vise(0)}return}
  if(!P.on){P.on=true;P.nom=g.id.replace(/\(.*\)/,'').trim().slice(0,40)}P.g=g;const b=i=>g.buttons[i]?.value||0,neuf=i=>{const v=b(i)>.5,r=v&&!E[i];E[i]=v;return r},[lx,ly,rx,ry]=[0,1,2,3].map(i=>z(g.axes[i]||0));
  const act=ski.on&&!REG.pause,hit=[...Array(17).keys()].map(neuf);if(hit[9])menu();
  if(!act){const l=visibles(),d=(hit[13]||ly>.6&&!sens?1:0)-(hit[12]||ly<-.6&&!sens?1:0);sens=Math.abs(ly)>.6;let i=l.indexOf(document.activeElement);if(d&&l.length){i=(i+d+l.length)%l.length;l[i].focus({focusVisible:true})}const e=l[i];if(hit[0]&&e)e.click();if(e?.type==='range'&&(hit[14]||hit[15])){e[hit[15]?'stepUp':'stepDown']();e.dispatchEvent(new Event('input',{bubbles:true}))}if(hit[1]&&REG.pause)menu();for(const k in mien)cles(k,0);return}
  if(ski.pied){if(ski.cap==null)ski.vise(1);if(rx||ry)ski.regard(rx*dt*620,ry*dt*430,1);cles('u',ly<-.25||b(7)>.3);cles('b',ly>.25||b(6)>.3);cles('l',lx<-.35);cles('r',lx>.35);cles('t',b(10)>.5||b(1)>.5||b(7)>.6)}
  else{if(lx||mien.x)ski.touch=Math.sign(lx)*Math.abs(lx)**1.35;mien.x=lx?1:0;ski.orbite(rx,ry,dt);const mo=ski.mode==='moto',ro=mo&&ski.P?.geom==='roadster';ski.ga=mo?b(7):0;ski.fa=mo?b(6):0;if(ro){cles('f',b(1)>.5);if(hit[5])ski.MO.passe(1);if(hit[4])ski.MO.passe(-1)}cles('u',b(7)>(mo?.06:.2)||ly<-.75&&ski.mode!=='moto'||ski.mode==='accro'&&ly<-.3);cles('b',b(6)>(mo?.06:.2));cles('t',b(1)>.5)}
  cles('j',b(0)>.5);if(hit[2])clic('skc');if(hit[3])clic('sklift');if(hit[8])clic('skr');if(hit[5]&&ski.pied)clic('skporte')};return P}
/* ---------- écran ---------- */
export function ecran({$,ski,Q,pad,mobile}){const R=$('regl'),L=[['u','Avancer, pousser'],['b','Freiner, reculer'],['l','Gauche'],['r','Droite'],['j','Sauter'],['t','Courir, turbo'],['c','Changer de vue'],['n','Recommencer'],['p','Ouvrir une porte, vitesse au-dessus'],['q','Vitesse en dessous'],['f','Frein arrière (moto)']],T=$('rtou');let att=null,av=null;
 for(const[k,n]of L){const b=document.createElement('button');b.type='button';b.innerHTML='<span></span><kbd></kbd>';b.firstChild.textContent=n;b.dataset.k=k;b.onclick=()=>{att=att===k?null:k;maj()};T.append(b)}
 const maj=()=>{for(const b of T.children){const k=b.dataset.k;b.lastChild.textContent=att===k?'Appuie sur une touche':nomTouche(REG.tou[k]);b.classList.toggle('att',att===k)}for(const b of $('rq').children)b.setAttribute('aria-pressed',b.dataset.q===REG.q);for(const i of['raide','rboite','rgli','rnei','rfan'])for(const b of $(i).children)b.setAttribute('aria-pressed',+b.dataset.v===REG[i.slice(1)]);for(const[i,k]of[['rsou','sou'],['rvit','vit'],['rvol','vol']]){$(i).value=REG[k];$(i+'v').textContent=Math.round(REG[k]*100)+' %'}for(const[i,k]of[['rinv','inv'],['rsec','sec'],['rass','ass'],['rcon','con']])$(i).checked=!!REG[k];$('rpad').textContent=pad.on?`Branchée : ${pad.nom||'manette'}`:'Aucune manette détectée. Branche-la puis appuie sur un bouton.'};
 for(const b of $('rq').children)b.onclick=()=>{REG.q=b.dataset.q;Q.mode();garde();maj()};
 for(const i of['raide','rboite','rgli','rnei','rfan'])for(const b of $(i).children)b.onclick=()=>{REG[i.slice(1)]=+b.dataset.v;garde();maj()};
 for(const[i,k]of[['rsou','sou'],['rvit','vit'],['rvol','vol']])$(i).oninput=e=>{REG[k]=+e.target.value;garde();maj()};
 for(const[i,k]of[['rinv','inv'],['rsec','sec'],['rass','ass'],['rcon','con']])$(i).onchange=e=>{REG[k]=e.target.checked?1:0;garde()};
 $('rdef').onclick=()=>{Object.assign(REG,copie(DEF));Q.mode();garde();maj()};
 const ouvre=v=>{if(v===!R.hidden)return;R.hidden=!v;REG.pause=v?1:0;att=null;ski.vol(v?0:REG.vol);if(v){av=document.activeElement;for(const k of'lrubhtjf')ski.key(k,0);ski.touch=0;maj();$('rfin').focus({preventScroll:true})}else av?.focus?.()};
 $('rfin').onclick=()=>ouvre(false);R.onclick=e=>{if(e.target===R)ouvre(false)};
 // avant les commandes de jeu : saisie d'une touche, Échap ferme seulement l'écran
 addEventListener('keydown',e=>{if(R.hidden)return;if(att){e.preventDefault();e.stopImmediatePropagation();if(e.code&&e.code!=='Escape'&&!FIXE[e.code]){for(const k in REG.tou)if(REG.tou[k]===e.code)REG.tou[k]=REG.tou[att];REG.tou[att]=e.code;garde()}att=null;maj()}else if(e.key==='Escape'){e.stopImmediatePropagation();ouvre(false)}else if(e.key==='Tab'){const l=[...R.querySelectorAll('button,input')],i=l.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===l.length-1){e.preventDefault();l[e.shiftKey?l.length-1:0].focus()}}},true);
 setInterval(()=>{if(!R.hidden){$('rips').textContent=Q.ips?`${Q.ips} images par seconde, netteté ${Math.round(Q.pr/Math.min(devicePixelRatio||1,2)*100)} %`:'Mesure en cours';$('rpad').textContent=pad.on?`Branchée : ${pad.nom||'manette'}`:'Aucune manette détectée. Branche-la puis appuie sur un bouton.'}},500);
 ski.vol(REG.vol);return{ouvre,bascule:()=>ouvre(R.hidden)}}
