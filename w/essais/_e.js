// faune : gros plan d'un animal ; journal des sons ; k espèce, o {ya, c hauteur visée, a mouvement, t avancée, ec échelle, n nombre, dx écart}
window.AF=async(k,o={},d=2.5,h=.3,titre=k,w=.9)=>{const A=S.AN,K=__v.cam,E=A.E;A.ouvre();for(let i=0;i<80&&!A.J;i++)await new Promise(r=>setTimeout(r,50));A.charge(k);for(let i=0;i<120&&!E[k]?.pret;i++)await new Promise(r=>setTimeout(r,50));
 const x=S.x+(o.px??3),z=S.z+(o.pz??3),y=__v.surf(x,z)+(o.y||0),j=A.J[k],c=y+(o.c??j.h*.5),f=K.fov,n=K.near;K.fov=o.fov||35;K.near=.02;K.position.set(x+Math.sin(w)*d,c+h*d,z+Math.cos(w)*d);K.updateProjectionMatrix();K.lookAt(x,c,z);K.updateMatrixWorld();A.debut();const a=o.a||(j.c.find(q=>q[0]==='guet')||j.c[0])[0];
 for(let i=0;i<(o.n||1);i++)A.met(k,x+(i%4)*(o.dx||1),y,z-(i>>2)*(o.dx||1),o.ya||0,o.pi||0,o.ro||0,o.ec||1,[a,(o.t||0)+i*(o.dt??.23)]);A.fin();__v.post.render();CB(titre);K.fov=f;K.near=n;K.updateProjectionMatrix()};
// fait vivre la scène n secondes de temps simulé sans rendre l'image
window.VIT=(s,p=1/30)=>{const c=S.on?S:__v.ctl.target;for(let i=0;i<s/p;i++){S.FA.maj(p,c);S.AN.fin()}};
