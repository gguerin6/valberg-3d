// rues : RUV points de vue au bord des rues des bourgs ; RGARDE('nom'), RCOMP('a','b',[i])
(()=>{const w=t=>new Promise(r=>setTimeout(r,t));
window.RUL=()=>{const V=__v,N=V.ski.NET||V.NET,L=[];if(!N)return'NET ?';N.A.forEach((e,i)=>L.push([i,e.w,e.L]));return L.length};
window.RPOSE=async v=>{const V=__v,[x,z,a,h=1.7,p=-.12]=v;await PIED(x,z,a,10);V.cam.fov=62;V.cam.near=.1;V.cam.updateProjectionMatrix();const y=V.surf(x,z)+h;V.cam.position.set(x,y,z);V.cam.lookAt(x+Math.sin(a)*10,y+p*10,z+Math.cos(a)*10);V.cam.updateMatrixWorld();V.post.render()};
window.RGARDE=async(k,L)=>{const V=__v,d=await LBASE(),c=document.createElement('canvas');c.width=960;c.height=600;const g=c.getContext('2d'),s0=window.VSA??1;if((V.saison??0)!==s0)await V.setSaison(s0);HT(window.VHE??11);for(const i of L||RUV.map((_,i)=>i)){await RPOSE(RUV[i]);const s=V.ren.domElement,q=Math.max(960/s.width,600/s.height);g.drawImage(s,(s.width-960/q)/2,(s.height-600/q)/2,960/q,600/q,0,0,960,600);const u=c.toDataURL('image/jpeg',.93);await new Promise(r=>{const t=d.transaction('t','readwrite');t.objectStore('t').put(u,'vR'+k+i);t.oncomplete=r})}return'ok'};
window.RCOMP=(a,b,L)=>VCOMP('R'+a,b?'R'+b:null,L||RUV.map((_,i)=>i));
})();
window.RUV=[[-1298.16,-1460.27,-2.3],[-1334.09,-1509.18,-2.46],[-1360.37,-1562.61,-2.98],[-1541.15,-1601.45,0.91],[-1511.83,-1549.31,0.08],[3070.73,-1429.97,0.92],[3223.5,-1399.4,-2.27],[3172.72,-1432.03,-1.93],[1338.04,-948.13,2.23]];
// passages piétons bordés d'un trottoir abaissé : RPA(n) cadre le n-ième
window.RPL=()=>{const O=__v.O,L=[],c=__v.RB?.cross||__v.O.cross||[];for(const p of c)for(let a=0;a<6.28;a+=.3){let f=0;for(const d of[5,5.6,6.2]){const x=p[0]+Math.sin(a)*d,z=p[1]+Math.cos(a)*d;if(O.rue(x,z)!=null&&Math.min(Math.hypot(x+1455,z+1468),Math.hypot(x-3135,z+1390))<270){L.push([p,a,x,z]);f=1;break}}if(f)break}return L};
window.RCAM=(x,y,z,tx,ty,tz)=>{const V=__v;V.cam.position.set(x,y,z);V.cam.lookAt(tx,ty,tz);V.cam.updateMatrixWorld();V.post.render()};
window.RPA=async n=>{const L=RPL();if(!L.length)return'aucun';const[p,a,x,z]=L[n%L.length],y=__v.O.rue(x,z);await RPOSE([x,z,a+Math.PI]);RCAM(x+Math.sin(a+1.57)*4-Math.sin(a)*1.5,y+1.7,z+Math.cos(a+1.57)*4-Math.cos(a)*1.5,x,y,z);return L.length+' passages'};
window.RPR=async n=>{const[x,z,a]=RUV[n];await RPOSE(RUV[n]);const c=[x+Math.sin(a)*3+Math.cos(a)*2.9,z+Math.cos(a)*3-Math.sin(a)*2.9],y=__v.surf(...c);RCAM(c[0],y+1.5,c[1],c[0]+Math.sin(a)*4,y-.2,c[1]+Math.cos(a)*4)};
// escaliers et panneaux : RES(i) i-ième marche (0 à 1), RST(n) n-ième panneau
window.RES=async t=>{const M=__v.O.marches,o=M[Math.min(M.length-1,t*M.length|0)];await RPOSE([o.x,o.z,0]);const s=(__v.surf(o.x+o.dx*4,o.z+o.dz*4)<__v.surf(o.x-o.dx*4,o.z-o.dz*4))?1:-1;RCAM(o.x+o.dx*s*5,o.y+.9,o.z+o.dz*s*5,o.x-o.dx*s*2,o.y+.6,o.z-o.dz*s*2)};
window.RST=async n=>{const p=__v.O.panneaux[n],V=__v,a=p[3]+.25,x=p[0]+Math.sin(a)*7,z=p[1]+Math.cos(a)*7;await RPOSE([x,z,a+3.14]);const y=V.surf(p[0],p[1]);RCAM(x,V.surf(x,z)+1.7,z,p[0],y+1.5,p[1])};
