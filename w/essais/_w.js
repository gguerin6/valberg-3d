// attend la fin du chargement (ou l'erreur affichée), puis charge les aides
window.PR=async L=>{const t=performance.now();while(!window.__v?.VIE){if(/Erreur/.test(document.body.innerText))throw Error(document.body.innerText.slice(0,300));if(performance.now()-t>38e3)return'encore';await new Promise(r=>setTimeout(r,200))}await new Promise(r=>{const s=document.createElement('script');s.src='_u.js?'+Date.now();s.onload=r;document.head.append(s)});await CHG(L);return'ok'};
// une image du mode à pied, n pas
window.PIED=async(x,z,y,n=40)=>{const S=__v.ski;S.promene(x,z,y);for(let i=0;i<n;i++){__v.REG.pause=0;__v.frame(performance.now(),.03);if(i%6==0)await new Promise(r=>setTimeout(r,15))}};
// tour du personnage du joueur, et marche de n pas de 16 ms avant de regarder
window.TOUR=async(nom,L,d=2.9,h=1.25)=>{const S=__v.ski,k=__v.cam,f=[Math.sin(S.yaw),Math.cos(S.yaw)];for(const a of L){const c=Math.cos(a),s=Math.sin(a),dx=f[0]*c+f[1]*s,dz=f[1]*c-f[0]*s;k.fov=40;k.near=.1;k.up.set(0,1,0);k.updateProjectionMatrix();k.position.set(S.x+dx*d,S.y+h,S.z+dz*d);k.lookAt(S.x,S.y+.92,S.z);k.updateMatrixWorld();__v.post.render();CB(nom+' '+a.toFixed(1))}};
window.MAR=async(x,z,y,n)=>{const S=__v.ski;S.promene(x,z,y);for(let i=0;i<30;i++)__v.frame(performance.now(),.03);K.u=n?1:0;for(let i=0;i<n;i++){__v.frame(performance.now(),.016);if(i%10==0)await new Promise(r=>setTimeout(r,4))}K.u=0};
