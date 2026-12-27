// réglage de l'heure et du temps, puis capture en jeu
window.HT=(h,m=0,s=0)=>{const R=__v.REG;R.heu=h;R.met=m;R.sai=s;for(let i=0;i<14;i++)__v.TPS.maj(1)};
window.CHG=async(l)=>{for(let i=0;i<70&&!window.__v?.TRA;i++)await new Promise(r=>setTimeout(r,500));for(const f of l)await new Promise(r=>{const s=document.createElement('script');s.src=f+'.js?'+Math.random();s.onload=r;document.head.append(s)});window.__stop=1;window.S=__v.ski;window.K=S.K;__v.vieNait&&__v.vieNait()};
