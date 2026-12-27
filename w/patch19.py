# lot 5 : autres sports (sports.js) : faune, fantômes, records
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("setTimeout(vieNait,mobile?2500:1200);","setTimeout(vieNait,mobile?2500:1200);ski.RES=NET;$('drec').ontoggle=()=>{const L=[],N={slalom:'Slalom à skis',slalomS:'Slalom en snowboard',luge0:'Luge, piste 1',luge1:'Luge, piste 2'};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i),m=/^valberg\\.(ski|vtt|accro|defi|slalom|luge)(.*)$/.exec(k||''),v=+localStorage.getItem(k);if(m&&v>0)L.push([N[m[1]+m[2]]||{ski:'Ski, ',vtt:'VTT, ',accro:'Accrobranche, ',defi:'Défi, '}[m[1]]+(m[1]==='defi'&&VIE?.DEFIS.find(d=>d.k===m[2])?.n||m[2]),v])}}catch{}L.sort((a,b)=>a[0].localeCompare(b[0]));const d=$('drec').lastElementChild;d.textContent='';for(const[n,v]of L){const p=document.createElement('p');p.textContent=`${n} : ${Math.floor(v/60)}:${String(Math.floor(v%60)).padStart(2,'0')},${Math.floor(v*10%10)}`;d.append(p)}if(!L.length){const p=document.createElement('p');p.textContent='Pas encore de record. Termine une piste, un sentier ou un défi.';d.append(p)}};")
R("for(const p of v.l)lib(...p,1.7);const TR","for(const p of v.l)lib(...p,2.8);const TR")
open(p,'w',encoding='utf8').write(s)
