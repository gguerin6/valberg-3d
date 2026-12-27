window.PJ=(x,z,ya,t,n=6)=>{S.promene(x,z,ya);for(let i=0;i<n;i++)__v.frame(performance.now(),.03);CB(t)};
window.VC=(i,d,a,t)=>{const l=__v.VIE.CO[i];S.promene(l.x+l.nx*(d+6),l.z+l.nz*(d+6),0);for(let k=0;k<5;k++)__v.frame(performance.now(),.03);const K=__v.cam;K.position.set(l.x+l.nx*d+l.hx*a*3,l.y1+1.7,l.z+l.nz*d+l.hz*a*3);K.lookAt(l.x+l.hx*a,l.y1+1.7,l.z+l.hz*a);K.updateMatrixWorld();__v.post.render();CB(t||i+' '+l.n)};
window.PZ=(x,z,L)=>{S.promene(x,z,0);for(let k=0;k<6;k++)__v.frame(performance.now(),.03);const K=__v.cam,X=S.x,Z=S.z,gy=S.y;for(const[a,d,h]of L){K.position.set(X+Math.sin(a)*d,gy+h+.1,Z+Math.cos(a)*d);K.lookAt(X,gy+h,Z);K.updateMatrixWorld();__v.post.render();CB('perso '+a)}};
window.FT=t=>{LT[0][1]();for(let k=0;k<6;k++)__v.frame(performance.now(),.03);CB(t||'foret')};
window.PRET=async(...L)=>{for(let i=0;i<80&&!window.__v?.TRA;i++)await new Promise(r=>setTimeout(r,400));await new Promise(r=>{const s=document.createElement('script');s.src='_u.js';s.onload=r;document.head.append(s)});await CHG(['_h','_b','_c',...L])};
// photo d'enseigne : de face, à hauteur d'œil, en reculant de d
window.EN=(i,d=8)=>VC(i,d,.6);
