// routes : vue depuis la chaussée, dans l'axe
window.RV=(x,z,n,h=1.7,o=0,av=14,fov=60)=>{const v=__v;if(S.on)v.endSki();const q={...v.RF.q(x,z)},y=v.surf(x,z),X=x-q.dz*o,Z=z+q.dx*o,tx=x+q.dx*av,tz=z+q.dz*av,L=v.surf(tx,tz),k=v.cam;v.jump();v.ctl.minDistance=1;v.ctl.target.set(tx,L+.6,tz);k.position.set(X,y+h,Z);k.fov=fov;k.updateProjectionMatrix();for(let i=0;i<2;i++)v.frame(performance.now(),.016);k.near=.3;k.updateProjectionMatrix();k.up.set(0,1,0);k.position.set(X,y+h,Z);k.lookAt(tx,L+.6,tz);k.updateMatrixWorld();v.post.render();CL(n+' w'+q.w.toFixed(1))};
window.PTR=()=>{const c=__v.RF.CH.at(-1),m=c.p[c.p.length*.5|0];return[['large',-2755.6,-297.7],['moy',-3016.6,353.8],['etroit',-4241.8,-3027.1],['valberg',-1440,-1440,2.2],['launes',1560,-990],['ars',m[0],m[1]]]};
window.RVS=(a=3,b=2,i0=0,i1=9)=>{PL(a,b);for(const p of PTR().slice(i0,i1))RV(p[1],p[2],p[0],p[3]);return[ERR,DEB()]};
window.PT2=async()=>{const J=await(await fetch('d/pistes.json')).json();const s=(t,k)=>{const l=J.p.filter(a=>a[0]===t).sort((a,b)=>b.length-a.length)[k];let x=0,z=0;const o=[];for(let i=2;i<l.length;i+=2){x+=l[i];z+=l[i+1];o.push([x/10,z/10])}const m=o.length>>1;return[o[m],o[m+1]]};return[s(0,0),s(0,3),s(1,0),s(1,4)]};
// vue le long d'une piste a→b
window.PV2=(a,b,n,h=1.7,av=10)=>{const v=__v,L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L,y=v.surf(...a),k=v.cam;if(S.on)v.endSki();v.jump();v.ctl.minDistance=1;const T=[a[0]+dx*av,a[1]+dz*av],Y=v.surf(...T);v.ctl.target.set(T[0],Y+.5,T[1]);k.position.set(a[0],y+h,a[1]);k.fov=60;k.updateProjectionMatrix();for(let i=0;i<2;i++)v.frame(performance.now(),.016);k.near=.3;k.updateProjectionMatrix();k.up.set(0,1,0);k.position.set(a[0],y+h,a[1]);k.lookAt(T[0],Y+.5,T[1]);k.updateMatrixWorld();v.post.render();CL(n)};
// neige : routes puis traces de pas
window.NEI1=async()=>{PL(3,3);const p=PTR();for(const i of[0,1,2,3,5])RV(p[i][1],p[i][2],p[i][0],p[i][3]);RV(-1380,-1450,'bourg');MARCHE(-1455,-1468,2.2,6);VU(2.6,4,2.2,.2,50);CL('pas route');MARCHE(-1500,-1300,2.2,6);VU(2.9,4,2.4,.1,50);CL('pas neige');VU(2.9,18,7,.1,50);CL('pas large');return[ERR,JSON.stringify(DEB()).slice(0,1500),S.mode]};
window.MARCHE=(x,z,y,s)=>{S.promene(x,z,y);K.u=1;for(let i=0;i<s*30;i++)S.step(1/30);K.u=0;S.step(1/30);__v.frame(performance.now(),.016)};
window.NEI2=async()=>{PL(3,2);const C=__v.O.commerces;MARCHE(-1500,-1385,1.2,7);VU(2.9,3.2,2.0,-.2,55);CL('pas près');VU(3.14,9,3.2,.0,55);CL('pas large');MARCHE(1516,-985,2.4,7);VU(2.9,4,2.2,0,55);CL('place Launes');
// voiture qui roule sur une route enneigée
const a=PTR()[1];S.promene(a[1]+3,a[2],0);const T=__v.TRA;let n=0,b=null;T.vide();const c=__v.RF.CH.filter(c=>c.w<4&&c.w>2.8)[0];
for(let i=0;i<900&&!b;i++){T.maj(1/30,{x:S.x,z:S.z,y:S.y},[],null,null,0);b=T.AU.find(q=>q.on&&q.x!=null&&q.v>3&&__v.RF.q(q.x,q.z).hr<3.6&&__v.RF.q(q.x,q.z).sd<0)}
if(b){for(let i=0;i<150&&b.on;i++){T.maj(1/30,{x:b.x,z:b.z,y:b.y},[],null,null,0);__v.O.NE.suit(b.x,b.z);__v.O.NE.rend()}const y=b.ya+Math.PI-.25,k=[b.x+Math.sin(y)*9,b.z+Math.cos(y)*9];VK(k[0],__v.surf(...k)+2.2,k[1],b.x,b.y+.3,b.z,'voiture',50);const y2=b.ya+Math.PI-.5,k2=[b.x+Math.sin(y2)*4.5,b.z+Math.cos(y2)*4.5];VK(k2[0],__v.surf(...k2)+1.4,k2[1],b.x-Math.sin(b.ya)*2.5,b.y,b.z-Math.cos(b.ya)*2.5,'pneus',50)}
VT([-1560,-1500,45,14,.9],'village');return[ERR,JSON.stringify(DEB()).slice(0,1500),!!b]};
// remontées : laisse tourner s secondes autour d'une gare puis vues (lat, haut, recul)
window.TT=window.TT||1e6;
window.TOUR=(x,z,s,pas=1/20)=>{const v=__v,g=v.ski.GL;for(let i=0;i<s/pas;i++){TT+=pas;v.moveLifts(TT,pas);g.files(TT,{x,z});g.autres(pas,{x,z,y:v.surf(x,z),t:TT,mode:'',vx:0,vz:0})}};
window.GA=(n,b=1)=>{const L=__v.O.lifts.find(l=>l.n===n),p=b?L.l[0]:L.l.at(-1),c=L.cab[0];return{L,p,f:[Math.sin(c.a),Math.cos(c.a)],n:[c.nx,c.nz]}};
window.VG_=(G,av,la,h,cv,cl_,ch,name,fov=50)=>{const P=(a,l)=>[G.p[0]+G.f[0]*a+G.n[0]*l,G.p[1]+G.f[1]*a+G.n[1]*l],k=P(av,la),c=P(cv,cl_);VK(k[0],__v.surf(...k)+h,k[1],c[0],__v.surf(...c)+ch,c[1],name,fov)};
