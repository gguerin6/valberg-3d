window.VK=(X,Y,Z,tx,ty,tz,n,fov=50)=>{const k=__v.cam;k.fov=fov;k.near=.15;k.updateProjectionMatrix();k.up.set(0,1,0);k.position.set(X,Y,Z);k.lookAt(tx,ty,tz);k.updateMatrixWorld();S.F.fin();__v.post.render();CL(n)};
// commerce i vu de la rue
window.VCO=(c,n,d=9,s=3)=>{S.promene(c.x+c.nx*3,c.z+c.nz*3,0);S.first=0;F_(40);const X=c.x+c.nx*d+c.hx*s,Z=c.z+c.nz*d+c.hz*s;VK(X,__v.surf(X,Z)+1.7,Z,c.x,c.y1+1.3,c.z,n)};
