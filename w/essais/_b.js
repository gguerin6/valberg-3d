// modèles d'Astra : planches de contrôle (voitures garées, circulation, bancs, corbeilles)
{let c,g,i=0,N=3;const v=__v;
window.PLB=(n=3)=>{document.getElementById('plb')?.remove();c=document.createElement('canvas');c.id='plb';c.width=1500;c.height=1000;c.style.cssText='position:fixed;inset:0;z-index:99;width:100vw;height:100vh;object-fit:contain;background:#000';document.body.append(c);g=c.getContext('2d');i=0;N=n};
window.CB=t=>{const w=c.width/N,h=w*.66,s=v.ren.domElement,k=Math.max(w/s.width,h/s.height);g.drawImage(s,(s.width-w/k)/2,(s.height-h/k)/2,w/k,h/k,(i%N)*w,(i/N|0)*h,w-2,h-2);g.fillStyle='#ff0';g.font='15px Arial';g.fillText(t,(i%N)*w+6,(i/N|0)*h+17);i++};
// vue libre : le décor suit la cible, puis la caméra est posée exactement
window.VB=(X,Y,Z,x,y,z,t,fov=50)=>{if(v.ski.on)v.endSki();v.jump&&v.jump();v.ctl.minDistance=.5;v.ctl.target.set(x,y,z);v.cam.position.set(X,Y,Z);for(let k=0;k<3;k++)v.frame(performance.now(),.0001);const K=v.cam;K.fov=fov;K.near=.12;K.updateProjectionMatrix();K.position.set(X,Y,Z);K.lookAt(x,y,z);K.updateMatrixWorld();v.O.PV.maj(K);v.post.render();CB(t);K.fov=50;K.updateProjectionMatrix()};
window.AUTO=(S,j,a,d,h,t,f)=>{const p=S.X[j],e=S.l[j].m.elements,ya=Math.atan2(e[8],e[10])+a;const X=p.x+Math.sin(ya)*d,Z=p.z+Math.cos(ya)*d;VB(X,Math.max(p.y+h,v.surf(X,Z)+.4),Z,p.x,p.y+.65,p.z,t,f)};
window.SEM=n=>v.O.PV.L.find(s=>s.ms[0].geometry.index===v.O.PV.GE[n+'0'].index)}
