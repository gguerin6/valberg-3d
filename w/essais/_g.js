window.TT0=performance.now();
window.GARE=(n,b,s,re=20)=>{const G=GA(n,b);const v=__v;if(v.ski.on)v.endSki();v.jump();v.ctl.target.set(G.p[0],v.surf(...G.p)+1.5,G.p[1]);v.cam.position.set(G.p[0]-G.f[0]*re+G.n[0]*re*.7,v.surf(...G.p)+12,G.p[1]-G.f[1]*re+G.n[1]*re*.7);v.cam.lookAt(v.ctl.target);v.cam.updateMatrixWorld();v.frame(TT0+=16,.016);TOUR(G.p[0],G.p[1],s);return G};
window.ETATG=()=>{const g=__v.ski.GL;return[g.NP.filter(n=>n.on).length,g.NP.filter(n=>n.on&&n.va).length,g.RM.LI.filter(l=>l.on).map(l=>[l.n,l.q.length,l.pr.length])]};
window.REM1=async(n1='Croix du Sapet',n2='Raton')=>{const er=[];try{PL(3,3);
let G=GARE(n1,1,60);er.push(ETATG());VG_(G,-14,-9,5,0,2,1.2,'gare chaise');FILE(G);VG_(G,17,5.2,1.8,6,3,1.3,'portillon');VG_(G,30,11,3.5,16,2.6,3.5,'sièges');
G=GARE(n1,0,40);er.push(ETATG());VG_(G,14,-8,4,-6,2,1.2,'arrivée haut');
G=GARE(n2,1,60);er.push(ETATG());VG_(G,18,7,2.4,3,1.5,1.3,'téléski');VG_(G,-14,7,3,0,2,1.1,'file téléski');PER(G,34);G=GARE(n2,0,30);er.push(ETATG());VG_(G,12,-7,3,-6,1,1.2,'haut téléski')}catch(e){er.push(e.stack)}
return[ERR,JSON.stringify(DEB()).slice(0,600),er]};

window.PER=(G,d)=>{const O=__v.O,c=G.L.cab.filter(c=>c.oc&&c.oc[0]&&c.d>d).sort((a,b)=>a.d-b.d)[0]||G.L.cab[0],q=O.ligne(c,c.d-2.7),p=[q[0]+c.nx*c.off,q[2]+c.nz*c.off],k=[p[0]+c.nx*4+Math.sin(c.a)*2.6,p[1]+c.nz*4+Math.cos(c.a)*2.6];VK(k[0],__v.surf(...k)+1.7,k[1],p[0],__v.surf(...p)+1.6,p[1],'perche',50)};
window.RESEAU=()=>{const R=__v.ski.GL.RM;return R.LI.map(L=>L.n+' haut:'+(R.depuis(L).length)+' cab:'+L.cab.length+' f:'+(L.fi?L.fi.max:'-'))};
window.FILE=G=>{const L=G.L,q=L.q,a=q[0]||L.pr[0],b=q.at(-1)||a,m=[(a.x+b.x)/2,(a.z+b.z)/2],n=[a.z-b.z,b.x-a.x],l=Math.hypot(...n)||1,k=[m[0]+n[0]/l*8,m[1]+n[1]/l*8];VK(k[0],__v.surf(...k)+2.4,k[1],m[0],__v.surf(...m)+1,m[1],'file',55)};
// coût : image complète et part des skieurs / remontées
window.COUT=(x,z,h=6,r=22)=>{const v=__v,g=v.ren.getContext(),b=new Uint8Array(4),c=[],p=[];v.jump();v.ctl.target.set(x,v.surf(x,z)+1.5,z);v.cam.position.set(x+r,v.surf(x+r,z+r)+h,z+r);v.cam.lookAt(v.ctl.target);const O=[];let T=performance.now();for(let i=0;i<40;i++){const a=performance.now();v.frame(T+=16,.016);const m=performance.now();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);c.push(performance.now()-a);p.push(m-a)}const md=a=>+a.slice(10).sort((x,y)=>x-y)[15].toFixed(1),R=v.ren.info.render;return[md(c),md(p),R.calls,(R.triangles/1e6).toFixed(2)]};
window.COUTS=()=>{const r={};for(const[k,x,z]of[['valberg',-1455,-1468],['launes',1505,-1012],['route',PTR()[1][1],PTR()[1][2]]])r[k]=COUT(x,z);for(const n of['Croix du Sapet','Raton']){const p=__v.O.lifts.find(l=>l.n===n).l[0];r[n]=COUT(...p)}return r};
// chaque file : passe-t-elle dans un mur, un pylône ?
window.FILES=()=>{const R=__v.ski.GL.RM,M=__v.ski.murs(),r=[];for(const L of R.LI){TT+=.05;__v.moveLifts(TT,.05);R.maj(TT,{x:L.l[0][0],z:L.l[0][1],cr:0},()=>{},()=>{});let b=0;for(let u=0;u<L.fi.R.length;u++){const[x,z]=L.fi.R[u],q=M.libre(x,z,__v.surf,.35);if(Math.hypot(q[0]-x,q[1]-z)>.05)b++}r.push(L.n+' '+b+'/'+L.fi.R.length+' q'+L.q.length+'/'+L.fi.max)}return r};
