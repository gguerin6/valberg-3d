// non-régression : tous les modes tournent quelques secondes, coût par pas et par image
window.NR=async()=>{const R={};const t=(n,f,k=240)=>{const a=performance.now();for(let i=0;i<k;i++)f();R[n]=((performance.now()-a)/k).toFixed(2)};
const run=n=>__v.dh.filter(r=>r.name===n).sort((a,b)=>b.len-a.len)[0];
__v.skiRun(run('Renards'));t('pas ski',()=>S.step(1/60));t('image ski',()=>F_(1),30);
for(const m of['luge','rando'])try{__v.joue(m,0);K.u=1;t('pas '+m,()=>S.step(1/60));K.u=0;R[m]=[S.mode,Math.hypot(S.vx,S.vz).toFixed(1),__v.O.solH?1:0]}catch(e){R[m]=''+e}
S.promene(0,0,0);K.u=1;t('pas à pied',()=>S.step(1/60));K.u=0;
await __v.setSaison(1);for(const m of['moto','vtt','rando','accro'])try{__v.joue(m,0);K.u=1;t('pas '+m,()=>S.step(1/60));K.u=0;R[m+' été']=[S.mode,Math.hypot(S.vx||0,S.vz||0).toFixed(1),S.GL.G.visible]}catch(e){R[m+' été']=''+e}
await __v.setSaison(0);R.visH=S.GL.G.visible;return R};
